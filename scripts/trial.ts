/**
 * Tries a model on a few busier stops before a whole round, and measures what it costs: the
 * tokens each call really used, what the guards refused, each draft beside the prose kept now,
 * and the round those stops stand for, scaled from them. Nothing is stored; the narration store
 * is only read, so the stops' neighbours' prose is sent as a round would send it.
 *   SNAPSHOT_PATH=data/snapshots/croydon-2026-10-29.json.gz NARRATION_PATH=data/narration/addiscombe.json \
 *   GEMINI_MODEL=… GEMINI_API_KEY=… GEMINI_PRICE_INPUT=… GEMINI_PRICE_OUTPUT=… npm run narrate:trial
 * TRIAL_COUNT stops (default 5, at most 5), nearest START_AT; NARRATE_AREA narrows them to an area,
 * NARRATE_ONLY=all widens them past the busier ones. Without GEMINI_API_KEY it asks nothing, and
 * reports only the prompts' sizes. Prices (dollars per million tokens) come from the environment
 * alone, as the price page gives them on the day; without them, tokens alone are reported.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { isBusier } from '../src/lib/core/busier';
import { narrateWorld } from '../src/lib/core/narration';
import { buildPrompt, promptKey } from '../src/lib/core/render/prompt';
import { chooseTrial } from '../src/lib/core/trial';
import {
	costOf,
	estimateRound,
	pricesFrom,
	totalOf,
	type TokenUsage
} from '../src/lib/server/cost';
import { GeminiProse } from '../src/lib/server/gemini';
import { loadNarration, loadNarrator, readConfig, startStop } from '../src/lib/server/narrator';
import { narrationWithin } from '../src/lib/server/only';

const MAX = 5;
const config = readConfig();
if (!config) {
	console.error('Set SNAPSHOT_PATH to the snapshot to try');
	process.exit(1);
}
const count = Math.min(MAX, Math.max(1, Number(process.env.TRIAL_COUNT ?? MAX) || MAX));
const kept = loadNarration(config.narrationPath ?? 'data/narration/addiscombe.json');
const narrator = loadNarrator(config);
const from = startStop(narrator, config).id;
// Busier stops, as a round writes, unless NARRATE_ONLY=all.
const only = process.env.NARRATE_ONLY === 'all' ? undefined : isBusier;
const within = narrationWithin(process.env, config.recordsDir);
const trial = chooseTrial(narrator, kept, {
	count,
	from,
	...(only ? { only } : {}),
	...(within ? { within } : {})
});

const out = [
	'# Trial drafting',
	'',
	`${trial.stops.length} stops nearest the start${process.env.NARRATE_AREA ? ` in ${process.env.NARRATE_AREA}` : ''}, ${only ? 'busier ones' : 'all'}. A round of these would write ${trial.round.stops} stops, ${trial.round.chars.toLocaleString('en-GB')} characters of prompts before what the neighbours say.`,
	'',
	'| Stop | Prompt characters |',
	'|---|---|',
	...trial.stops.map((id) => {
		const visit = narrator.visit(id)!;
		const p = buildPrompt(visit.scene);
		return `| ${visit.room.title} (${id}) | ${p.system.length + p.user.length} |`;
	}),
	''
];

if (!process.env.GEMINI_API_KEY) {
	out.push('No GEMINI_API_KEY: nothing was asked.');
	finish();
	process.exit(0);
}

const gemini = new GeminiProse();
// The prompts as sent, with the neighbours' prose, so the round's input can be scaled from them.
let sentChars = 0;
const result = await narrateWorld(
	narrator,
	{
		name: gemini.name,
		async write(prompt) {
			sentChars += prompt.system.length + prompt.user.length;
			return gemini.write(prompt);
		}
	},
	trial.store,
	{ limit: count, from, only: trial.only, ...(within ? { within } : {}) }
);

const prices = pricesFrom(process.env);
const total = totalOf(gemini.usage);
// The neighbours' prose makes each prompt as sent longer than its key; the round is scaled alike.
const round = estimateRound({
	trial: gemini.usage,
	trialChars: sentChars,
	roundChars: trial.chars ? (trial.round.chars * sentChars) / trial.chars : 0,
	roundStops: trial.round.stops
});
const n = (x: number) => x.toLocaleString('en-GB');
const tokens = (u: TokenUsage) => `${n(u.input)} in, ${n(u.output)} out, ${n(u.thinking)} thinking`;
const dollars = (u: TokenUsage[]) =>
	prices
		? `$${costOf(u, prices).toFixed(4)}`
		: 'unpriced (set GEMINI_PRICE_INPUT and GEMINI_PRICE_OUTPUT)';

out.push(
	`## ${gemini.name}`,
	'',
	`Wrote ${result.written}; the guards refused ${result.rejected.length}; declined (cut off, blocked or no answer) ${result.declined.length}.`,
	'',
	'| Call | Tokens |',
	'|---|---|',
	...gemini.usage.map((u, i) => `| ${i + 1} | ${tokens(u)} |`),
	`| All | ${tokens(total)} |`,
	'',
	`The trial cost ${dollars(gemini.usage)}.`,
	'',
	`A round of ${n(trial.round.stops)} stops, scaled from it: ${tokens(round)}, ${dollars([round])}${prices ? ` at ${prices.input} and ${prices.output} dollars a million tokens in and out, as set` : ''}. A batch, where the provider discounts one, costs less; pieces the guards refuse are asked again in a later run, and cost again.`,
	''
);
for (const { stop, words } of result.unfounded)
	out.push(`- ${stop}: said what its facts do not: ${words.join(', ')}`);
for (const { stop, phrase } of result.repeated)
	out.push(`- ${stop}: reused a turn of phrase: “${phrase}”`);
out.push('');
for (const id of trial.stops) {
	const visit = narrator.visit(id)!;
	const key = promptKey(buildPrompt(visit.scene));
	const draft = trial.store[key]?.paragraphs;
	const now = kept[key];
	out.push(
		`### ${visit.room.title}`,
		'',
		`**Now** (${now ? now.model : 'the template'})`,
		'',
		...(now?.paragraphs ?? visit.room.paragraphs).map((p) => `> ${p}`),
		'',
		`**${gemini.name}**`,
		'',
		...(draft ? draft.map((p) => `> ${p}`) : ['_(refused or declined; the template stands)_']),
		''
	);
}
finish();

function finish() {
	const path = process.env.TRIAL_PATH ?? 'build/trial/report.md';
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, out.join('\n') + '\n');
	console.log(out.join('\n'));
	console.log(`Report written to ${path}`);
}

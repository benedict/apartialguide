import type { NarrationStore } from './render/cached';
import { buildPrompt, promptKey } from './render/prompt';
import type { Narrator } from './narrator';
import type { Scene } from './scene';
import type { Stop, StopId } from './stops';
import { distance } from './geo';

export interface TrialOptions {
	/** How many stops to ask about. */
	count: number;
	/** Take the stops nearest this one. */
	from?: StopId;
	/** Which stops a round would write (busier ones, say); all, if not given. */
	only?: (scene: Scene) => boolean;
	/** The stops to look at at all, such as one area's. */
	within?: (stop: Stop) => boolean;
}

export interface Trial {
	/** The stops to ask about, nearest the start first. */
	stops: StopId[];
	/** A copy of the kept prose without the trial's stops, so they are asked again and their neighbours' prose is still sent. */
	store: NarrationStore;
	/** For `narrateWorld`: the trial's stops alone. */
	only: (scene: Scene) => boolean;
	/** The characters of the trial's prompts, without what the neighbours say. */
	chars: number;
	/** The round the trial stands for: how many stops it would write, and the characters of their prompts. */
	round: { stops: number; chars: number };
}

const charsOf = (scene: Scene) => {
	const p = buildPrompt(scene);
	return p.system.length + p.user.length;
};

/**
 * A few stops to try a model on before a whole round: those nearest the start that the round would
 * write, each of its own facts. Nothing is written to the store given.
 */
export function chooseTrial(
	narrator: Narrator,
	store: NarrationStore,
	{ count, from, only = () => true, within = () => true }: TrialOptions
): Trial {
	const origin = from ? narrator.graph.get(from)?.position : undefined;
	const candidates = narrator.graph
		.all()
		.filter(within)
		.map((s) => ({ s, d: origin ? distance(origin, s.position) : 0 }))
		.sort((a, b) => a.d - b.d);
	const round = new Map<string, number>();
	const stops: StopId[] = [];
	const keys = new Set<string>();
	let chars = 0;
	for (const { s } of candidates) {
		const scene = narrator.visit(s.id)?.scene;
		if (!scene || !only(scene)) continue;
		const key = promptKey(buildPrompt(scene));
		if (round.has(key)) continue;
		round.set(key, charsOf(scene));
		if (stops.length < count) {
			stops.push(s.id);
			keys.add(key);
			chars += charsOf(scene);
		}
	}
	return {
		stops,
		store: Object.fromEntries(Object.entries(store).filter(([key]) => !keys.has(key))),
		only: (scene) => keys.has(promptKey(buildPrompt(scene))),
		chars,
		round: { stops: round.size, chars: [...round.values()].reduce((a, b) => a + b, 0) }
	};
}

import { describe, expect, it } from 'vitest';
import { fixedClock } from './facts';
import { destination } from './geo';
import { Narrator } from './narrator';
import type { NarrationStore } from './render/cached';
import type { Scene } from './scene';
import { buildPrompt, promptKey } from './render/prompt';
import { junctionId } from './stops';
import { SyntheticMap } from './testing/synthetic';
import { chooseTrial } from './trial';

const O = SyntheticMap.ORIGIN;

/** An invented street of several stops, a bakery of its own name at each but the last. */
function longStreet() {
	const m = new SyntheticMap();
	const west = m.node(O);
	m.way([west, m.nodeFrom(O, 90, 600)], { highway: 'residential', name: 'Long Street' });
	['Alder', 'Birch', 'Cedar', 'Damson'].forEach((name, i) =>
		m.node(destination(destination(O, 90, i * 150), 0, 8), { shop: 'bakery', name })
	);
	return {
		n: Narrator.fromOsm(m.toData(), { clock: fixedClock('2026-10-24') }),
		west: junctionId(west)
	};
}

const keyOf = (n: Narrator, id: string) => promptKey(buildPrompt(n.visit(id)!.scene));
const withBakery = (scene: Scene) => buildPrompt(scene).user.includes('bakery');

describe('chooseTrial', () => {
	it('takes the stops nearest the start that a round would write, at most as many as asked', () => {
		const { n, west } = longStreet();
		const trial = chooseTrial(n, {}, { count: 2, from: west, only: withBakery });
		expect(trial.stops).toHaveLength(2);
		const byDistance = n.graph
			.all()
			.filter((s) => withBakery(n.visit(s.id)!.scene))
			.map((s) => s.id);
		expect(byDistance.slice(0, 2)).toEqual(trial.stops);
	});

	it('leaves the kept prose untouched, and asks again for the trial’s stops in a copy, so their neighbours’ prose is still sent', () => {
		const { n, west } = longStreet();
		const everyKey = n.graph.all().map((s) => keyOf(n, s.id));
		const store: NarrationStore = Object.fromEntries(
			everyKey.map((k) => [k, { paragraphs: ['Kept.'], model: 'x', written: '2026-10-24' }])
		);
		const trial = chooseTrial(n, store, { count: 2, from: west });
		for (const id of trial.stops) {
			expect(trial.store[keyOf(n, id)]).toBeUndefined();
			expect(store[keyOf(n, id)]).toBeDefined();
		}
		expect(Object.keys(trial.store)).toHaveLength(Object.keys(store).length - 2);
		// Only the trial's stops are asked about.
		expect(trial.only(n.visit(trial.stops[0])!.scene)).toBe(true);
		const other = n.graph.all().find((s) => !trial.stops.includes(s.id))!;
		expect(trial.only(n.visit(other.id)!.scene)).toBe(false);
	});

	it('measures the round it stands for: every stop a round would write, once for stops with the same facts, and the characters of their prompts', () => {
		const { n, west } = longStreet();
		const trial = chooseTrial(n, {}, { count: 1, from: west, only: withBakery });
		const keys = new Set(
			n.graph
				.all()
				.filter((s) => withBakery(n.visit(s.id)!.scene))
				.map((s) => keyOf(n, s.id))
		);
		expect(trial.round.stops).toBe(keys.size);
		expect(trial.round.chars).toBeGreaterThan(0);
		const one = buildPrompt(n.visit(trial.stops[0])!.scene);
		expect(trial.chars).toBe(one.system.length + one.user.length);
	});
});

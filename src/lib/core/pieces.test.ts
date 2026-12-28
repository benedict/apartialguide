import { describe, expect, it } from 'vitest';
import { fixedClock } from './facts';
import { destination } from './geo';
import { Narrator } from './narrator';
import { junctionId } from './stops';
import { SyntheticMap } from './testing/synthetic';

const O = SyntheticMap.ORIGIN;

describe('a wood in several pieces', () => {
	it('is the nearest name by whichever piece lies nearest', () => {
		const m = new SyntheticMap();
		const west = m.node(O);
		m.way([west, m.nodeFrom(O, 90, 120)], { highway: 'track', name: 'Inventa Lane' });
		m.nodeFrom(O, 180, 6, { natural: 'tree' });
		const near = m.building(destination(O, 0, 200), 20, {});
		const far = m.building(destination(O, 180, 900), 40, {});
		m.relation(
			[far, near].map((way) => ({ way, role: 'outer' as const })),
			{ natural: 'wood', name: 'Inventa Wood' }
		);
		const n = Narrator.fromOsm(m.toData(), { clock: fixedClock('2026-12-22') });
		const nearest = n.visit(junctionId(west))!.scene.nearest;
		expect(nearest?.tags.name).toBe('Inventa Wood');
		expect(nearest?.metres).toBeCloseTo(190, -1);
	});
});

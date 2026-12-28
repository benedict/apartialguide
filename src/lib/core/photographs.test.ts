import { describe, expect, it } from 'vitest';
import { doorsFor } from './adventure/open';
import { goalsFor, routeIndex } from './adventure/route';
import { compileWorld } from './adventure/world';
import { fixedClock } from './facts';
import { Narrator } from './narrator';
import { junctionId } from './stops';
import { SyntheticMap } from './testing/synthetic';

const O = SyntheticMap.ORIGIN;

/** An invented lane, a hall at its far end, and a photograph near its start titled as you say. */
function lane(title: string) {
	const m = new SyntheticMap();
	const west = m.node(O);
	const east = m.nodeFrom(O, 90, 400);
	m.way([west, east], { highway: 'residential', name: 'Long Street' });
	m.nodeFrom(O, 90, 395, { amenity: 'community_centre', name: 'Inventa Hall' });
	const n = Narrator.fromOsm(m.toData(), {
		clock: fixedClock('2026-12-22'),
		records: [
			{
				source: 'Geograph',
				prefix: 'geograph',
				retrieved: '2026-12-22',
				records: [
					{
						id: '9',
						at: [O[0] + 0.00005, O[1]],
						observed: '2020-05-01',
						claims: { name: title, kind: 'photograph', taken: '2020-05', by: 'Ann Example' }
					}
				]
			}
		]
	});
	return {
		world: compileWorld(n, junctionId(west)),
		west: junctionId(west),
		east: junctionId(east)
	};
}

describe('a photograph’s title', () => {
	it('is not the place it names: no way is planned to where it was taken', () => {
		const { world, west, east } = lane('Inventa');
		const photo = world.stops[west].things.find((t) => t.id === 'geograph/9');
		expect(photo?.description).toContain('Taken in May 2020 by Ann Example.');
		const goals = goalsFor(routeIndex(world), 'Inventa');
		expect([...goals.keys()]).toContain(east);
		expect([...goals.keys()]).not.toContain(west);
	});

	it('takes no area’s door from the place its start names', () => {
		const { world, west, east } = lane('Inventa');
		world.stops[west].area = { name: 'Elsewhere', kind: 'ward' };
		world.stops[east].area = { name: 'Inventa East', kind: 'ward' };
		const doors = doorsFor(
			world,
			[{ name: 'Inventa', wards: ['Inventa East'], open: true, start: 'Inventa' }],
			(ward) => (ward === 'Inventa East' ? 'Inventa' : undefined)
		);
		expect(doors).toEqual([{ name: 'Inventa', stop: east }]);
	});
});

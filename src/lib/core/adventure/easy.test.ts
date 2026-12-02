import { describe, expect, it } from 'vitest';
import { fixedClock } from '../facts';
import { Narrator } from '../narrator';
import { PICTURES } from '../render/easyread';
import { SyntheticMap } from '../testing/synthetic';
import { Adventure } from './engine';
import { parse } from './parser';
import { compileWorld, type AdventureWorld } from './world';

// Invented places: no real place.
const O = SyntheticMap.ORIGIN;

describe('Easy Read, compiled', () => {
	it('gives every place its Easy Read, a way line to each exit, saying what the way comes to', () => {
		const map = new SyntheticMap();
		const a = map.node(O, { highway: 'turning_circle' });
		const b = map.nodeFrom(O, 90, 120);
		const c = map.nodeFrom(O, 90, 240);
		map.way([a, b], { highway: 'residential', name: 'Inventa Road' });
		const d = map.nodeFrom(O, 90, 360);
		map.way([b, c], { highway: 'residential', name: 'Other Lane' });
		map.way([c, d], { highway: 'residential', name: 'Far Row' });
		map.nodeFrom(O, 0, 10, { amenity: 'pub', name: 'The Invented Arms' });
		const n = Narrator.fromOsm(map.toData(), { clock: fixedClock('2026-12-01') });
		const world = compileWorld(n, n.graph.all()[0].id);
		for (const stop of Object.values(world.stops)) {
			expect(stop.easy?.lines[0].picture).toBeTruthy();
			expect(stop.easy?.ways).toHaveLength(stop.exits.length);
		}
		const said = Object.values(world.stops).flatMap((s) => s.easy!.ways.map((w) => w.text));
		expect(said.some((t) => /^East\. Along Other Lane\. You will come to Far Row\.$/.test(t))).toBe(
			true
		);
		expect(said.some((t) => /ends there\./.test(t))).toBe(true);
	});
});

const easyStop = (title: string, exits: AdventureWorld['stops'][string]['exits']) => ({
	title,
	paragraphs: [`You are standing on ${title}.`],
	exits,
	things: [],
	easy: {
		lines: [
			{ text: `You are on ${title}.`, picture: PICTURES.where },
			{ text: 'You can go:', picture: PICTURES.ways }
		],
		ways: exits.map((e) => ({ text: `${e.label}.`, picture: PICTURES.ways }))
	}
});

const world: AdventureWorld = {
	start: 'a',
	stops: {
		a: easyStop('Mill Parade', [
			{ label: 'north-east', to: 'b', street: 'Cross Row' },
			{ label: 'north-east (Weir Steps)', to: 'c', street: 'Weir Steps' },
			{ label: 'west', to: 'd', street: 'Mill Parade' }
		]),
		b: easyStop('Cross Row', [{ label: 'south-west', to: 'a', street: 'Cross Row' }]),
		c: easyStop('Weir Steps', [{ label: 'south-west', to: 'a', street: 'Weir Steps' }]),
		d: easyStop('Mill Parade west', [{ label: 'east', to: 'a', street: 'Mill Parade' }])
	}
};

describe('Easy Read, played', () => {
	it('is asked for in plain words, and let go the same way', () => {
		for (const words of ['easy read', 'Easy Read', 'easy read on', 'easy'])
			expect(parse(words)).toEqual({ verb: 'easy', on: true });
		for (const words of ['easy read off', 'easy off'])
			expect(parse(words)).toEqual({ verb: 'easy', on: false });
	});

	it('tells the place in Easy Read once asked, and tells the page to keep it', () => {
		const game = new Adventure(world);
		const reply = game.respond('easy read');
		expect(reply.easyRead).toBe(true);
		expect(reply.lines).toEqual(['Easy Read on.']);
		expect(reply.title).toBe('Mill Parade');
		expect(reply.easy?.map((l) => l.text)).toEqual([
			'You are on Mill Parade.',
			'You can go:',
			'north-east.',
			'north-east (Weir Steps).',
			'west.'
		]);
	});

	it('makes each way a button that goes that way, its arrow pointing along it', () => {
		const game = new Adventure(world);
		const goes = game.respond('easy read').easy!.flatMap((l) => (l.go ? [l.go] : []));
		expect(goes).toEqual([
			{ command: 'go north-east', arrow: 45 },
			{ command: 'go north-east (Weir Steps)', arrow: 45 },
			{ command: 'go west', arrow: 270 }
		]);
		for (const { command } of goes) {
			const step = new Adventure(world);
			step.easyRead = true;
			expect(step.respond(command).title).not.toBe('Mill Parade');
		}
	});

	it('tells each place come to in Easy Read, on return too, and on looking', () => {
		const game = new Adventure(world);
		game.easyRead = true;
		expect(game.respond('go west').easy?.[0].text).toBe('You are on Mill Parade west.');
		expect(game.respond('east').easy?.[0].text).toBe('You are on Mill Parade.');
		expect(game.respond('look').easy?.[0].text).toBe('You are on Mill Parade.');
		expect(game.look().easy?.[0].text).toBe('You are on Mill Parade.');
	});

	it('goes back to Guide once let go', () => {
		const game = new Adventure(world);
		game.easyRead = true;
		const off = game.respond('easy read off');
		expect(off).toMatchObject({ lines: ['Easy Read off.'], easyRead: false });
		expect(off.easy).toBeUndefined();
		const look = game.respond('look');
		expect(look.easy).toBeUndefined();
		expect(look.lines).toContain('You are standing on Mill Parade.');
	});

	it('is kept before the walk begins, and tells no place until there is one', () => {
		const game = new Adventure(world);
		game.begin();
		const reply = game.respond('easy read');
		expect(reply).toMatchObject({ lines: ['Easy Read on.'], easyRead: true });
		expect(reply.easy).toBeUndefined();
		expect(game.respond('take the tour').easy?.[0].text).toBe('You are on Mill Parade.');
	});

	it('falls back to Guide at a place compiled without Easy Read', () => {
		const plain: AdventureWorld = {
			start: 'a',
			stops: {
				a: {
					title: 'Plain Row',
					paragraphs: ['You are standing on Plain Row.'],
					exits: [],
					things: []
				}
			}
		};
		const game = new Adventure(plain);
		game.easyRead = true;
		expect(game.look().lines).toEqual(['You are standing on Plain Row.']);
	});
});

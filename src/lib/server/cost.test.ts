import { describe, expect, it } from 'vitest';
import { costOf, estimateRound, pricesFrom, totalOf } from './cost';

const usage = [
	{ input: 2000, output: 300, thinking: 100 },
	{ input: 4000, output: 500, thinking: 0 }
];

describe('what drafting costs', () => {
	it('adds up the tokens', () => {
		expect(totalOf(usage)).toEqual({ input: 6000, output: 800, thinking: 100 });
	});

	it('prices thinking as output, by the million', () => {
		// 6000 in at $2/M, 900 out at $10/M.
		expect(costOf(usage, { input: 2, output: 10 })).toBeCloseTo(0.012 + 0.009, 10);
	});

	it('takes prices from the environment alone, and none when they are not set', () => {
		expect(pricesFrom({ GEMINI_PRICE_INPUT: '1.25', GEMINI_PRICE_OUTPUT: '10' })).toEqual({
			input: 1.25,
			output: 10
		});
		expect(pricesFrom({ GEMINI_PRICE_INPUT: '1.25' })).toBeUndefined();
		expect(pricesFrom({ GEMINI_PRICE_INPUT: 'cheap', GEMINI_PRICE_OUTPUT: '10' })).toBeUndefined();
	});

	it('scales a trial to a full round by the size of every prompt, and its answers by the number of stops', () => {
		const round = estimateRound({
			trial: usage,
			trialChars: 12000, // so two characters a token
			roundChars: 1_200_000,
			roundStops: 200
		});
		expect(round.input).toBe(600_000);
		// 400 tokens out and 50 thinking a stop, on average.
		expect(round.output).toBe(80_000);
		expect(round.thinking).toBe(10_000);
	});

	it('estimates nothing from a trial that asked nothing', () => {
		expect(estimateRound({ trial: [], trialChars: 0, roundChars: 1000, roundStops: 5 })).toEqual({
			input: 0,
			output: 0,
			thinking: 0
		});
	});
});

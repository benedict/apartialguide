import { describe, expect, it } from 'vitest';
import { loadEasyRead, saveEasyRead } from './easyread';

const memory = () => {
	const kept = new Map<string, string>();
	return {
		getItem: (k: string) => kept.get(k) ?? null,
		setItem: (k: string, v: string) => void kept.set(k, v)
	};
};

describe('the reader’s Easy Read', () => {
	it('is off until the reader asks for it, and kept as they left it', () => {
		const store = memory();
		expect(loadEasyRead(store)).toBe(false);
		saveEasyRead(true, store);
		expect(loadEasyRead(store)).toBe(true);
		saveEasyRead(false, store);
		expect(loadEasyRead(store)).toBe(false);
	});

	it('is off in a browser that keeps nothing, and never throws there', () => {
		expect(loadEasyRead(undefined)).toBe(false);
		expect(() => saveEasyRead(true, undefined)).not.toThrow();
		const refusing = {
			getItem: () => {
				throw new Error('no');
			},
			setItem: () => {
				throw new Error('no');
			}
		};
		expect(loadEasyRead(refusing)).toBe(false);
		expect(() => saveEasyRead(true, refusing)).not.toThrow();
	});
});

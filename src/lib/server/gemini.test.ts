import { describe, expect, it } from 'vitest';
import { GeminiProse } from './gemini';

const prompt = { system: 'Invented voice.', user: 'Invented facts.' };
const answer = (
	parts: { text: string; thought?: boolean }[],
	finishReason = 'STOP',
	usage = { promptTokenCount: 1200, candidatesTokenCount: 150, thoughtsTokenCount: 40 }
) =>
	new Response(
		JSON.stringify({ candidates: [{ content: { parts }, finishReason }], usageMetadata: usage })
	);

describe('GeminiProse (Google’s models, asked directly)', () => {
	it('sends the voice as the system instruction and the facts as the user’s turn, with the key in a header', async () => {
		const sent: { url: string; init: RequestInit }[] = [];
		const model = new GeminiProse('invented-model', 'key-123', async (url, init) => {
			sent.push({ url: String(url), init: init! });
			return answer([{ text: '  Invented prose.  ' }]);
		});
		expect(await model.write(prompt)).toBe('Invented prose.');
		expect(sent[0].url).toBe(
			'https://generativelanguage.googleapis.com/v1beta/models/invented-model:generateContent'
		);
		const headers = sent[0].init.headers as Record<string, string>;
		expect(headers['x-goog-api-key']).toBe('key-123');
		// Never in the address, where it would be logged.
		expect(sent[0].url).not.toContain('key-123');
		expect(JSON.parse(String(sent[0].init.body))).toMatchObject({
			systemInstruction: { parts: [{ text: 'Invented voice.' }] },
			contents: [{ role: 'user', parts: [{ text: 'Invented facts.' }] }]
		});
		expect(model.name).toBe('invented-model (via the Gemini API)');
	});

	it('leaves out the model’s thinking and joins the rest', async () => {
		const model = new GeminiProse('m', 'k', async () =>
			answer([{ text: 'Musing.', thought: true }, { text: 'First.' }, { text: ' Second.' }])
		);
		expect(await model.write(prompt)).toBe('First. Second.');
	});

	it('keeps the tokens each call used, whether or not its answer was kept', async () => {
		const replies = [answer([{ text: 'Prose.' }]), answer([{ text: 'Half a sen' }], 'MAX_TOKENS')];
		const model = new GeminiProse('m', 'k', async () => replies.shift()!);
		await model.write(prompt);
		await model.write(prompt);
		expect(model.usage).toEqual([
			{ input: 1200, output: 150, thinking: 40 },
			{ input: 1200, output: 150, thinking: 40 }
		]);
	});

	it('declines when the answer was cut off, blocked, refused, or never came', async () => {
		const declines = [
			async () => answer([{ text: 'Half a sen' }], 'MAX_TOKENS'),
			async () => answer([{ text: 'Prose.' }], 'SAFETY'),
			async () => new Response(JSON.stringify({ promptFeedback: { blockReason: 'OTHER' } })),
			async () => new Response('busy', { status: 429 }),
			async () => answer([{ text: '   ' }]),
			async () => {
				throw new Error('offline');
			}
		];
		for (const post of declines)
			expect(await new GeminiProse('m', 'k', post).write(prompt)).toBeUndefined();
	});

	it('counts nothing it was not told', async () => {
		const model = new GeminiProse(
			'm',
			'k',
			async () =>
				new Response(
					JSON.stringify({
						candidates: [{ content: { parts: [{ text: 'P.' }] }, finishReason: 'STOP' }]
					})
				)
		);
		await model.write(prompt);
		expect(model.usage).toEqual([{ input: 0, output: 0, thinking: 0 }]);
	});

	it('needs a key and a model', () => {
		expect(() => new GeminiProse('m', '')).toThrow(/GEMINI_API_KEY/);
		expect(() => new GeminiProse('', 'k')).toThrow(/GEMINI_MODEL/);
	});
});

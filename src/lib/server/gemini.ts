import type { ProseModel } from '../core/narration';
import type { Prompt } from '../core/render/prompt';
import type { TokenUsage } from './cost';

const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models';

interface GeminiAnswer {
	candidates?: {
		content?: { parts?: { text?: string; thought?: boolean }[] };
		finishReason?: string;
	}[];
	promptFeedback?: { blockReason?: string };
	usageMetadata?: {
		promptTokenCount?: number;
		candidatesTokenCount?: number;
		thoughtsTokenCount?: number;
	};
}

/**
 * Writes a stop's prose with one of Google's Gemini models, asked directly, for trying it against
 * the same guards (`npm run compare`, `npm run narrate:trial`). A cut-off, blocked or missing answer
 * returns nothing, so the stop keeps its template text. It keeps the tokens every call used
 * (`usage`), kept or not, as each is paid for. The key is the environment's (`GEMINI_API_KEY`),
 * sent in a header, never in the address.
 */
export class GeminiProse implements ProseModel {
	readonly name: string;
	readonly usage: TokenUsage[] = [];

	constructor(
		private readonly model: string = process.env.GEMINI_MODEL ?? '',
		private readonly key: string = process.env.GEMINI_API_KEY ?? '',
		private readonly post: typeof fetch = fetch,
		private readonly maxOutputTokens = 4000
	) {
		if (!model) throw new Error('GeminiProse needs a model: set GEMINI_MODEL');
		if (!key) throw new Error('GeminiProse needs GEMINI_API_KEY');
		this.name = `${model} (via the Gemini API)`;
	}

	async write(prompt: Prompt): Promise<string | undefined> {
		try {
			const res = await this.post(`${ENDPOINT}/${encodeURIComponent(this.model)}:generateContent`, {
				method: 'POST',
				headers: { 'x-goog-api-key': this.key, 'Content-Type': 'application/json' },
				body: JSON.stringify({
					systemInstruction: { parts: [{ text: prompt.system }] },
					contents: [{ role: 'user', parts: [{ text: prompt.user }] }],
					generationConfig: { maxOutputTokens: this.maxOutputTokens }
				})
			});
			if (!res.ok) return undefined;
			const answer = (await res.json()) as GeminiAnswer;
			const used = answer.usageMetadata;
			this.usage.push({
				input: used?.promptTokenCount ?? 0,
				output: used?.candidatesTokenCount ?? 0,
				thinking: used?.thoughtsTokenCount ?? 0
			});
			const candidate = answer.candidates?.[0];
			if (answer.promptFeedback?.blockReason || candidate?.finishReason !== 'STOP')
				return undefined;
			const text = (candidate.content?.parts ?? [])
				.filter((part) => !part.thought)
				.map((part) => part.text ?? '')
				.join('')
				.trim();
			return text || undefined;
		} catch {
			return undefined;
		}
	}
}

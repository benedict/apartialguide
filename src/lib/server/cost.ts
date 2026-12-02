/** The tokens one model call used. Thinking is billed as output. */
export interface TokenUsage {
	input: number;
	output: number;
	thinking: number;
}

/** US dollars per million tokens. */
export interface Prices {
	input: number;
	output: number;
}

export const totalOf = (usage: readonly TokenUsage[]): TokenUsage =>
	usage.reduce(
		(sum, u) => ({
			input: sum.input + u.input,
			output: sum.output + u.output,
			thinking: sum.thinking + u.thinking
		}),
		{ input: 0, output: 0, thinking: 0 }
	);

/** What the calls cost, in US dollars, thinking priced as output. */
export function costOf(usage: readonly TokenUsage[], prices: Prices): number {
	const { input, output, thinking } = totalOf(usage);
	return (input * prices.input + (output + thinking) * prices.output) / 1_000_000;
}

/**
 * The prices to cost a run at, from the environment alone (GEMINI_PRICE_INPUT and
 * GEMINI_PRICE_OUTPUT, dollars per million tokens, as the provider's price page gives them on
 * the day), so none goes stale in the code. None, unless both are numbers.
 */
export function pricesFrom(env: Record<string, string | undefined>): Prices | undefined {
	const input = Number(env.GEMINI_PRICE_INPUT);
	const output = Number(env.GEMINI_PRICE_OUTPUT);
	if (!env.GEMINI_PRICE_INPUT || !env.GEMINI_PRICE_OUTPUT) return undefined;
	if (!Number.isFinite(input) || !Number.isFinite(output)) return undefined;
	return { input, output };
}

/**
 * A full round's tokens, from a trial's: input by the characters of every prompt the round would
 * send, at the trial's tokens a character; answers and thinking by the number of stops, at the
 * trial's average a stop.
 */
export function estimateRound({
	trial,
	trialChars,
	roundChars,
	roundStops
}: {
	trial: readonly TokenUsage[];
	trialChars: number;
	roundChars: number;
	roundStops: number;
}): TokenUsage {
	if (!trial.length || !trialChars) return { input: 0, output: 0, thinking: 0 };
	const t = totalOf(trial);
	return {
		input: Math.round((t.input / trialChars) * roundChars),
		output: Math.round((t.output / trial.length) * roundStops),
		thinking: Math.round((t.thinking / trial.length) * roundStops)
	};
}

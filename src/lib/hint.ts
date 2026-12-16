/**
 * Letter-by-letter hints for typed answers.
 *
 * The answer may hold alternatives ("to realise / to realize") and parenthesised notes
 * ("l'occhio (m.)"), split the same way `grade()` splits them. A hint follows the
 * alternative that the learner's input matches best.
 */

/** The answers a hint can spell out: each alternative without its parenthesised notes. */
export function hintTargets(answer: string): string[] {
	const targets = answer
		.replace(/\([^)]*\)/g, ' ')
		.split(/\s*[;/]\s*|\s*,\s+/)
		.map((t) => t.replace(/\s+/g, ' ').trim())
		.filter(Boolean);
	return targets.length ? targets : [answer.trim()];
}

const same = (a: string, b: string) =>
	a.toLocaleLowerCase() === b.toLocaleLowerCase() || (/['’`´]/.test(a) && /['’`´]/.test(b));

function matchLength(value: string, target: string) {
	let n = 0;
	while (n < value.length && n < target.length && same(value[n], target[n])) n++;
	return n;
}

/** Characters that come free with the letter after them: spaces, apostrophes, hyphens… */
const isGap = (char: string) => !/[\p{L}\p{N}]/u.test(char);

/**
 * The input after one more hint: the correct start of what was typed plus the next letter
 * of the best-matching alternative. Returns `null` when only the last letter is missing
 * (or more): the learner always types that one.
 */
export function nextHint(value: string, answer: string): string | null {
	let target = '';
	let matched = -1;
	for (const t of hintTargets(answer)) {
		const n = matchLength(value, t);
		if (n > matched) [target, matched] = [t, n];
	}
	let end = matched + 1;
	// Reveal a gap together with the letter after it ("la" → "la c", "l" → "l'o").
	while (end < target.length && isGap(target[end - 1])) end++;
	if (end >= target.length) return null;
	return target.slice(0, end);
}

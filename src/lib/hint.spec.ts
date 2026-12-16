import { describe, expect, it } from 'vitest';
import { hintTargets, nextHint } from './hint';

describe('hintTargets', () => {
	it('splits alternatives and drops parenthesised notes', () => {
		expect(hintTargets("l'occhio (m.) (pl. gli occhi)")).toEqual(["l'occhio"]);
		expect(hintTargets('to realise / to realize')).toEqual(['to realise', 'to realize']);
		expect(hintTargets('prescription; recipe')).toEqual(['prescription', 'recipe']);
		expect(hintTargets('first course (pasta, rice or soup)')).toEqual(['first course']);
	});
});

describe('nextHint', () => {
	it('adds one letter at a time', () => {
		expect(nextHint('', 'casa')).toBe('c');
		expect(nextHint('c', 'casa')).toBe('ca');
		expect(nextHint('ca', 'casa')).toBe('cas');
	});

	it('never gives away the last letter', () => {
		expect(nextHint('cas', 'casa')).toBeNull();
		expect(nextHint('', 'a')).toBeNull();
	});

	it('keeps the correct start of the input and replaces the rest', () => {
		expect(nextHint('cxz', 'casa')).toBe('ca');
		expect(nextHint('CA', 'casa')).toBe('cas');
	});

	it('treats accents as different letters', () => {
		expect(nextHint('citt', 'città')).toBeNull();
		expect(nextHint('cit', 'città')).toBe('citt');
		expect(nextHint('perche', 'perché')).toBeNull();
		expect(nextHint('perc', 'perché')).toBe('perch');
	});

	it('reveals spaces and apostrophes along with the next letter', () => {
		expect(nextHint('la', 'la casa')).toBe('la c');
		expect(nextHint('l', "l'occhio (m.)")).toBe("l'o");
		expect(nextHint('l’', "l'occhio (m.)")).toBe("l'o");
	});

	it('follows the alternative the input matches best', () => {
		expect(nextHint('to realiz', 'to realise / to realize')).toBeNull();
		expect(nextHint('to real', 'to realise / to realize')).toBe('to reali');
		expect(nextHint('pr', 'recipe; prescription')).toBe('pre');
		expect(nextHint('', 'recipe; prescription')).toBe('r');
	});
});

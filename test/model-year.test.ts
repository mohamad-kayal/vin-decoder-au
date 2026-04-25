import { describe, expect, it } from 'vitest';
import { modelYearCandidates } from '../src/model-year.js';

describe('modelYearCandidates', () => {
  it('returns both 30-year cycle candidates for A', () => {
    expect(modelYearCandidates('A')).toEqual([1980, 2010]);
  });

  it('handles digit codes (2001+)', () => {
    expect(modelYearCandidates('1')).toEqual([2001, 2031]);
    expect(modelYearCandidates('9')).toEqual([2009, 2039]);
  });

  it('handles letters that skip the gaps (I, O, Q, U, Z)', () => {
    expect(modelYearCandidates('H')).toEqual([1987, 2017]);
    expect(modelYearCandidates('J')).toEqual([1988, 2018]);
    expect(modelYearCandidates('Y')).toEqual([2000, 2030]);
  });

  it('returns empty array for invalid model-year codes', () => {
    expect(modelYearCandidates('I')).toEqual([]);
    expect(modelYearCandidates('O')).toEqual([]);
    expect(modelYearCandidates('Q')).toEqual([]);
    expect(modelYearCandidates('U')).toEqual([]);
    expect(modelYearCandidates('Z')).toEqual([]);
    expect(modelYearCandidates('0')).toEqual([]);
  });

  it('is case-insensitive', () => {
    expect(modelYearCandidates('a')).toEqual([1980, 2010]);
  });
});

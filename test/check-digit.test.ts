import { describe, expect, it } from 'vitest';
import { computeCheckDigit, validateCheckDigit } from '../src/check-digit.js';

describe('computeCheckDigit', () => {
  // 1HGBH41JXMN109186 is the canonical example from the ISO 3779 docs.
  it('produces the canonical example', () => {
    expect(computeCheckDigit('1HGBH41JXMN109186')).toBe('X');
  });

  it('validates a known-good VIN', () => {
    expect(validateCheckDigit('1HGBH41JXMN109186')).toBe(true);
  });

  it('detects a corrupted check digit', () => {
    // Flip position-9 from X to 0
    expect(validateCheckDigit('1HGBH41J0MN109186')).toBe(false);
  });

  it('produces digits 0-9 or X for any valid VIN structure', () => {
    const cd = computeCheckDigit('JM1BL1S58A1234567');
    expect(/^[0-9X]$/.test(cd)).toBe(true);
  });

  it('returns ? for unexpected characters (defensive)', () => {
    // ! isn't in the transliteration table.
    expect(computeCheckDigit('1HGBH41J!MN109186')).toBe('?');
  });
});

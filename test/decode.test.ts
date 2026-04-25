import { describe, expect, it } from 'vitest';
import { decodeVin } from '../src/decode.js';

describe('decodeVin', () => {
  it('decodes the canonical Honda Accord US VIN', () => {
    const r = decodeVin('1HGBH41JXMN109186');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.wmi).toBe('1HG');
    expect(r.vds).toBe('BH41JX');
    expect(r.vis).toBe('MN109186');
    expect(r.manufacturer?.name).toBe('Honda (USA)');
    expect(r.checkDigit.present).toBe(true);
    expect(r.checkDigit.valid).toBe(true);
    expect(r.checkDigit.computed).toBe('X');
    expect(r.modelYearLetter).toBe('M');
    expect(r.modelYearCandidates).toEqual([1991, 2021]);
    expect(r.plantCode).toBe('N');
    expect(r.serialNumber).toBe('109186');
    expect(r.au.isLikelyJdmImport).toBe(false);
    expect(r.au.isLikelyRhdMarket).toBe(false);
  });

  it('decodes a JDM Toyota VIN and flags it as JDM', () => {
    const r = decodeVin('JTDBR32E830012345');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.wmi).toBe('JTD');
    expect(r.manufacturer?.country).toBe('JP');
    expect(r.au.isLikelyJdmImport).toBe(true);
    expect(r.au.isLikelyRhdMarket).toBe(true);
    // JDM VINs don't generally use the ISO 3779 check digit.
    expect(r.checkDigit.present).toBe(false);
    expect(r.checkDigit.valid).toBeNull();
  });

  it('decodes an LDV (Chinese import) VIN', () => {
    const r = decodeVin('LVSFCAAE5MD123456');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.manufacturer?.country).toBe('CN');
    expect(r.au.isAuAssembled).toBe(false);
    expect(r.au.isLikelyJdmImport).toBe(false);
  });

  it('reports check-digit mismatch for North-American VIN', () => {
    // Flip M → 0 in position 9 of canonical Honda — invalid check digit
    const r = decodeVin('1HGBH41J0MN109186');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.checkDigit.present).toBe(true);
    expect(r.checkDigit.valid).toBe(false);
  });

  it('returns DecodeError for invalid input', () => {
    const r = decodeVin('not-a-vin');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe('INVALID_LENGTH');
  });

  it('returns DecodeError for forbidden chars', () => {
    const r = decodeVin('IHGBH41JXMN109186');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe('INVALID_CHARACTERS');
  });

  it('still decodes when WMI is unknown', () => {
    const r = decodeVin('ZZZBR32E830012345');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.manufacturer).toBeNull();
    expect(r.wmi).toBe('ZZZ');
  });

  it('handles a BMW (German) VIN with no check digit requirement', () => {
    const r = decodeVin('WBADT43483G023456');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.manufacturer?.name).toBe('BMW');
    expect(r.checkDigit.present).toBe(false);
  });
});

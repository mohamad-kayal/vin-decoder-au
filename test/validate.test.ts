import { describe, expect, it } from 'vitest';
import { validateVin, normaliseVin } from '../src/validate.js';

describe('validateVin', () => {
  it('accepts a well-formed VIN', () => {
    expect(validateVin('1HGBH41JXMN109186')).toEqual({ ok: true });
  });

  it('rejects null/undefined', () => {
    // @ts-expect-error testing runtime guard
    expect(validateVin(null).ok).toBe(false);
    // @ts-expect-error testing runtime guard
    expect(validateVin(undefined).ok).toBe(false);
  });

  it('rejects empty / whitespace-only', () => {
    const r = validateVin('   ');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe('EMPTY_INPUT');
  });

  it('rejects too-short VIN', () => {
    const r = validateVin('1HGBH41J');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe('INVALID_LENGTH');
  });

  it('rejects too-long VIN', () => {
    const r = validateVin('1HGBH41JXMN1091860');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe('INVALID_LENGTH');
  });

  it('rejects VINs containing I, O, or Q', () => {
    expect(validateVin('IHGBH41JXMN109186').ok).toBe(false);
    expect(validateVin('1OGBH41JXMN109186').ok).toBe(false);
    expect(validateVin('1HQBH41JXMN109186').ok).toBe(false);
  });

  it('rejects non-alphanumerics', () => {
    expect(validateVin('1HGBH41JXMN10918!').ok).toBe(false);
    expect(validateVin('1HGBH41JXMN-09186').ok).toBe(false);
  });

  it('upper-cases lowercase input', () => {
    expect(validateVin('1hgbh41jxmn109186')).toEqual({ ok: true });
  });

  it('trims whitespace', () => {
    expect(validateVin('  1HGBH41JXMN109186  ')).toEqual({ ok: true });
  });
});

describe('normaliseVin', () => {
  it('trims and upper-cases', () => {
    expect(normaliseVin('  1hgbh41jxmn109186 ')).toBe('1HGBH41JXMN109186');
  });
});

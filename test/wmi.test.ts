import { describe, expect, it } from 'vitest';
import { getWmi, getWmiStrict } from '../src/wmi/index.js';

describe('getWmi', () => {
  it('finds Toyota JDM via 3-char code', () => {
    const r = getWmi('JTD');
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.manufacturer.name).toBe('Toyota');
      expect(r.manufacturer.country).toBe('JP');
      expect(r.manufacturer.marketHint).toBe('jdm');
    }
  });

  it('finds Toyota Australia via 6T1', () => {
    const r = getWmi('6T1');
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.manufacturer.country).toBe('AU');
      expect(r.manufacturer.marketHint).toBe('au-assembled');
    }
  });

  it('finds Honda US via 1HG', () => {
    const r = getWmi('1HG');
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.manufacturer.country).toBe('US');
  });

  it('finds LDV (Chinese AU import wave)', () => {
    const r = getWmi('LVS');
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.manufacturer.name).toMatch(/SAIC|LDV/);
  });

  it('falls back to region inference for unknown WMI', () => {
    const r = getWmi('ZZZ');
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.manufacturer.name).toBe('Unknown');
      expect(r.manufacturer.region).toBe('europe');
    }
  });

  it('returns error for too-short input', () => {
    const r = getWmi('A');
    expect(r.ok).toBe(false);
  });

  it('returns error for empty input', () => {
    const r = getWmi('');
    expect(r.ok).toBe(false);
  });

  it('lower-case input is normalised', () => {
    const r = getWmi('jtd');
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.manufacturer.name).toBe('Toyota');
  });
});

describe('getWmiStrict', () => {
  it('returns null for unknown WMI', () => {
    expect(getWmiStrict('ZZZ')).toBeNull();
  });

  it('returns the manufacturer for a known WMI', () => {
    const m = getWmiStrict('WBA');
    expect(m?.name).toBe('BMW');
  });
});

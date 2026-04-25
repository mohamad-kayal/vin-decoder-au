import { describe, expect, it } from 'vitest';
import {
  buildAuContext,
  isAuAssembled,
  isLikelyJdmImport,
  isLikelyRhdMarket,
} from '../src/au.js';
import { getWmiStrict } from '../src/wmi/index.js';

describe('AU helpers', () => {
  it('flags a JDM Toyota correctly', () => {
    const m = getWmiStrict('JTD');
    expect(isLikelyJdmImport(m)).toBe(true);
    expect(isLikelyRhdMarket(m)).toBe(true);
    expect(isAuAssembled(m)).toBe(false);
  });

  it('flags an AU-assembled Toyota correctly', () => {
    const m = getWmiStrict('6T1');
    expect(isAuAssembled(m)).toBe(true);
    expect(isLikelyRhdMarket(m)).toBe(true);
    expect(isLikelyJdmImport(m)).toBe(false);
  });

  it('flags a US Ford as not RHD, not JDM, not AU-assembled', () => {
    const m = getWmiStrict('1FA');
    const ctx = buildAuContext(m);
    expect(ctx.isLikelyJdmImport).toBe(false);
    expect(ctx.isLikelyRhdMarket).toBe(false);
    expect(ctx.isAuAssembled).toBe(false);
  });

  it('flags a UK BMW Mini as RHD market source', () => {
    const m = getWmiStrict('WMW');
    expect(isLikelyRhdMarket(m)).toBe(true);
  });

  it('returns all-false for null manufacturer', () => {
    const ctx = buildAuContext(null);
    expect(ctx).toEqual({
      isLikelyJdmImport: false,
      isLikelyRhdMarket: false,
      isAuAssembled: false,
    });
  });

  it('flags an Indian-built vehicle as RHD source', () => {
    const m = getWmiStrict('MAT');
    expect(isLikelyRhdMarket(m)).toBe(true);
  });
});

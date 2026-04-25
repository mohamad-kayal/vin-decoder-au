import type { AuContext, Manufacturer } from './types.js';

/**
 * Right-hand-drive markets where vehicles built locally are typically RHD.
 * Used as a hint, not a fact — many manufacturers build LHD and RHD on the
 * same line.
 */
const RHD_COUNTRIES: ReadonlySet<string> = new Set([
  'JP', // Japan
  'GB', // United Kingdom
  'AU', // Australia
  'NZ', // New Zealand
  'IN', // India
  'ZA', // South Africa
  'TH', // Thailand
  'MY', // Malaysia
  'SG', // Singapore
  'IE', // Ireland
  'HK', // Hong Kong
]);

/**
 * Builds the AU-specific context block for a decoded VIN.
 *
 * All values are *hints*. They derive from the WMI alone — they cannot
 * account for the destination market a vehicle was built for, JDM imports
 * later converted to LHD, or grey-market re-exports. Useful as defaults in
 * a UI; not legal advice.
 */
export function buildAuContext(manufacturer: Manufacturer | null): AuContext {
  if (!manufacturer) {
    return {
      isLikelyJdmImport: false,
      isLikelyRhdMarket: false,
      isAuAssembled: false,
    };
  }
  return {
    isLikelyJdmImport: manufacturer.country === 'JP' && manufacturer.marketHint === 'jdm',
    isLikelyRhdMarket: RHD_COUNTRIES.has(manufacturer.country),
    isAuAssembled: manufacturer.marketHint === 'au-assembled',
  };
}

export function isLikelyJdmImport(manufacturer: Manufacturer | null): boolean {
  return buildAuContext(manufacturer).isLikelyJdmImport;
}

export function isLikelyRhdMarket(manufacturer: Manufacturer | null): boolean {
  return buildAuContext(manufacturer).isLikelyRhdMarket;
}

export function isAuAssembled(manufacturer: Manufacturer | null): boolean {
  return buildAuContext(manufacturer).isAuAssembled;
}

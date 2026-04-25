/**
 * @moekayal/vin-decoder-au — public API.
 *
 * Zero-dependency, ESM-only TypeScript library that parses a Vehicle
 * Identification Number (VIN), validates the ISO 3779 check digit, and
 * resolves the World Manufacturer Identifier (WMI) — with first-class
 * Australian-market context (JDM-import detection, AU-assembly flags,
 * RHD inference).
 *
 * Every function returns a discriminated union — no thrown errors for
 * invalid input.
 */

export { decodeVin } from './decode.js';
export { validateVin } from './validate.js';
export { computeCheckDigit, validateCheckDigit } from './check-digit.js';
export { modelYearCandidates } from './model-year.js';
export { getWmi, getWmiStrict } from './wmi/index.js';
export {
  buildAuContext,
  isAuAssembled,
  isLikelyJdmImport,
  isLikelyRhdMarket,
} from './au.js';
export { WMI_TABLE } from './wmi/data.js';

export type {
  AuContext,
  CheckDigitInfo,
  CountryCode,
  DecodeError,
  DecodeResult,
  DecodeSuccess,
  ErrorCode,
  Manufacturer,
  MarketHint,
  Region,
  ValidateResult,
  WmiLookupResult,
} from './types.js';

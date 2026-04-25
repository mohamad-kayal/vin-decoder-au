/**
 * Public types for @moekayal/vin-decoder-au.
 *
 * The library never throws on invalid input. Every public function returns a
 * discriminated union — `{ ok: true, ... }` for success or `{ ok: false, reason }`
 * for failure — so consumers handle both branches at the type level.
 */

export type Region =
  | 'na' // North America
  | 'sa' // South America
  | 'europe'
  | 'asia'
  | 'oceania'
  | 'africa'
  | 'me'; // Middle East

/** ISO 3166-1 alpha-2 country code, or 'XX' for unknown. */
export type CountryCode = string;

export type MarketHint =
  | 'au-assembled' // built in Australia
  | 'jdm' // Japan domestic market
  | 'us-built'
  | 'eu-built'
  | 'kr-built'
  | 'cn-built'
  | 'in-built'
  | 'th-built'
  | 'historical'; // manufacturer no longer producing under this WMI

export interface Manufacturer {
  /** WMI prefix this entry matched (3 chars, or 2 chars for small manufacturers). */
  readonly code: string;
  readonly name: string;
  readonly country: CountryCode;
  readonly region: Region;
  readonly marketHint?: MarketHint;
}

export interface AuContext {
  /** True when the WMI is registered to a Japanese manufacturer location. */
  readonly isLikelyJdmImport: boolean;
  /** True when the manufacturer's country of origin is a right-hand-drive market. */
  readonly isLikelyRhdMarket: boolean;
  /** True when the WMI is registered to an Australian assembly plant. */
  readonly isAuAssembled: boolean;
}

export interface CheckDigitInfo {
  /**
   * Whether the VIN has a position-9 check digit per ISO 3779. North American
   * (and Chinese) VINs always do; many JDM, EU, and AU VINs do not — so a
   * "missing" check digit is not, on its own, evidence of an invalid VIN.
   */
  readonly present: boolean;
  /**
   * `true` if the check digit matches the computed value, `false` if it does
   * not, `null` when we cannot determine validity (manufacturer does not use
   * the standard).
   */
  readonly valid: boolean | null;
  /** The check digit value computed from the rest of the VIN (always present). */
  readonly computed: string;
}

export type ErrorCode =
  | 'INVALID_LENGTH'
  | 'INVALID_CHARACTERS'
  | 'UNKNOWN_WMI'
  | 'EMPTY_INPUT';

export interface DecodeError {
  readonly ok: false;
  readonly reason: ErrorCode;
  readonly message: string;
}

export interface DecodeSuccess {
  readonly ok: true;
  readonly vin: string;
  readonly wmi: string;
  readonly vds: string;
  readonly vis: string;
  readonly checkDigit: CheckDigitInfo;
  readonly modelYearLetter: string;
  /**
   * Two candidate years. The ISO 3779 model-year code repeats every 30 years
   * (e.g. `3` could be 2003 or 2033) and cannot be disambiguated from the VIN
   * alone — callers should narrow using the compliance plate or build date.
   */
  readonly modelYearCandidates: readonly number[];
  readonly plantCode: string;
  readonly serialNumber: string;
  readonly manufacturer: Manufacturer | null;
  readonly au: AuContext;
}

export type DecodeResult = DecodeSuccess | DecodeError;

export interface ValidateSuccess {
  readonly ok: true;
}
export type ValidateResult = ValidateSuccess | DecodeError;

export interface WmiSuccess {
  readonly ok: true;
  readonly manufacturer: Manufacturer;
}
export type WmiLookupResult = WmiSuccess | DecodeError;

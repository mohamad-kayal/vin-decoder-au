import type { Manufacturer, WmiLookupResult } from '../types.js';
import { err } from '../validate.js';
import { WMI_TABLE } from './data.js';

const THREE_CHAR_INDEX: ReadonlyMap<string, Manufacturer> = new Map(
  WMI_TABLE.filter((m) => m.code.length === 3).map((m) => [m.code, m]),
);

const TWO_CHAR_INDEX: ReadonlyMap<string, Manufacturer> = new Map(
  WMI_TABLE.filter((m) => m.code.length === 2).map((m) => [m.code, m]),
);

/**
 * Looks up a manufacturer by WMI prefix.
 *
 * Tries an exact 3-character match first (the standard for medium-to-large
 * manufacturers). Falls back to a 2-character prefix match for small-volume
 * manufacturers, who share a 2-char WMI and use position 12–14 of the VIN
 * as a sub-identifier.
 */
export function getWmi(code: string): WmiLookupResult {
  if (!code || code.length < 2) {
    return err('UNKNOWN_WMI', `WMI '${code}' is too short`);
  }
  const upper = code.toUpperCase();

  const three = THREE_CHAR_INDEX.get(upper.slice(0, 3));
  if (three) return { ok: true, manufacturer: three };

  const two = TWO_CHAR_INDEX.get(upper.slice(0, 2));
  if (two) return { ok: true, manufacturer: two };

  return { ok: true, manufacturer: { code: upper.slice(0, 3), name: 'Unknown', country: 'XX', region: regionFromFirstChar(upper[0]) } };
}

/**
 * Best-effort region inference from the first character of the WMI per
 * ISO 3779 region prefixes. Used as a fallback when the WMI is not in our
 * curated table — better than returning nothing.
 */
function regionFromFirstChar(ch: string | undefined): Manufacturer['region'] {
  if (!ch) return 'asia';
  if (ch >= 'A' && ch <= 'H') return 'africa';
  if (ch >= 'J' && ch <= 'R') return 'asia';
  if (ch >= 'S' && ch <= 'Z') return 'europe';
  if (ch >= '1' && ch <= '5') return 'na';
  if (ch === '6' || ch === '7') return 'oceania';
  if (ch === '8' || ch === '9') return 'sa';
  return 'asia';
}

/** Strict variant: returns null when the WMI is unknown rather than a synthetic entry. */
export function getWmiStrict(code: string): Manufacturer | null {
  const upper = code.toUpperCase();
  return (
    THREE_CHAR_INDEX.get(upper.slice(0, 3)) ??
    TWO_CHAR_INDEX.get(upper.slice(0, 2)) ??
    null
  );
}

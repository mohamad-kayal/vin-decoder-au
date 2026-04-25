import type { DecodeError, ValidateResult } from './types.js';

/** Allowed VIN characters per ISO 3779 — no I, O, or Q. */
export const VIN_CHAR_RE = /^[A-HJ-NPR-Z0-9]{17}$/;
const ALLOWED_CHARS_RE = /^[A-HJ-NPR-Z0-9]+$/;

export function err(reason: DecodeError['reason'], message: string): DecodeError {
  return { ok: false, reason, message };
}

/**
 * Validates the structural shape of a VIN: 17 characters, only allowed
 * characters (A–Z digits 0–9 minus I, O, Q). Input is upper-cased and trimmed
 * before validation. Does not validate the check digit (see
 * {@link ./check-digit.ts}) — many manufacturers don't comply with it.
 */
export function validateVin(input: string): ValidateResult {
  if (input == null) {
    return err('EMPTY_INPUT', 'VIN is required');
  }
  const cleaned = input.trim().toUpperCase();

  if (cleaned.length === 0) {
    return err('EMPTY_INPUT', 'VIN is required');
  }
  if (cleaned.length !== 17) {
    return err('INVALID_LENGTH', `VIN must be 17 characters (got ${cleaned.length})`);
  }
  if (!ALLOWED_CHARS_RE.test(cleaned)) {
    return err(
      'INVALID_CHARACTERS',
      'VIN contains invalid characters (I, O, Q and non-alphanumerics are not allowed)',
    );
  }
  return { ok: true };
}

/** Normalises a VIN for processing: trim and upper-case. Use only after validation. */
export function normaliseVin(input: string): string {
  return input.trim().toUpperCase();
}

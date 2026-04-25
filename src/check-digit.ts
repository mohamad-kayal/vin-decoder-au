/**
 * ISO 3779 check-digit calculation.
 *
 * The check digit lives at position 9 (0-indexed: 8). It is computed as a
 * weighted sum of the other 16 characters, modulo 11, where 10 maps to 'X'.
 * Each letter is transliterated to a digit per the ISO 3779 table.
 *
 * Important: the check digit is mandatory for vehicles destined for the US
 * and China. Many JDM, EU, AU and other markets do not populate it. A
 * mismatch is therefore *not*, by itself, proof of an invalid VIN.
 */

const TRANSLITERATION: Readonly<Record<string, number>> = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8,
  J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9,
  S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9,
  '0': 0, '1': 1, '2': 2, '3': 3, '4': 4,
  '5': 5, '6': 6, '7': 7, '8': 8, '9': 9,
};

/** Position weights, position 1 → index 0. Position 9 (index 8) is weighted 0. */
const WEIGHTS: readonly number[] = [
  8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2,
];

export function computeCheckDigit(vin: string): string {
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const ch = vin[i];
    if (ch === undefined) continue;
    const value = TRANSLITERATION[ch];
    if (value === undefined) {
      // Should never happen post-validation, but stay defensive.
      return '?';
    }
    const weight = WEIGHTS[i] ?? 0;
    sum += value * weight;
  }
  const remainder = sum % 11;
  return remainder === 10 ? 'X' : String(remainder);
}

export function validateCheckDigit(vin: string): boolean {
  return vin[8] === computeCheckDigit(vin);
}

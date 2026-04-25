import { computeCheckDigit } from './check-digit.js';
import { modelYearCandidates } from './model-year.js';
import type { DecodeResult } from './types.js';
import { normaliseVin, validateVin } from './validate.js';
import { getWmiStrict } from './wmi/index.js';
import { buildAuContext } from './au.js';

/**
 * Decodes a VIN into its constituent parts.
 *
 * Returns a discriminated union — never throws. Even when the WMI is unknown,
 * decoding still proceeds (manufacturer is `null`), because the structural
 * parts of a VIN are well-defined regardless of the manufacturer prefix.
 */
export function decodeVin(input: string): DecodeResult {
  const validation = validateVin(input);
  if (!validation.ok) {
    return validation;
  }

  const vin = normaliseVin(input);
  const wmi = vin.slice(0, 3);
  const vds = vin.slice(3, 9);
  const vis = vin.slice(9, 17);
  const checkDigitChar = vin[8] as string;
  const modelYearLetter = vin[9] as string;
  const plantCode = vin[10] as string;
  const serialNumber = vin.slice(11, 17);

  const computed = computeCheckDigit(vin);
  // The check digit is mandatory only for vehicles destined for North America
  // and China. Many JDM, EU, and AU VINs put a non-significant character at
  // position 9. We report `valid: null` in those cases rather than `false`.
  const manufacturer = getWmiStrict(wmi);
  const checkDigitMandatory =
    manufacturer?.country === 'US' ||
    manufacturer?.country === 'CA' ||
    manufacturer?.country === 'MX' ||
    manufacturer?.country === 'CN';

  const valid = checkDigitMandatory ? checkDigitChar === computed : null;

  return {
    ok: true,
    vin,
    wmi,
    vds,
    vis,
    checkDigit: {
      present: checkDigitMandatory,
      valid,
      computed,
    },
    modelYearLetter,
    modelYearCandidates: modelYearCandidates(modelYearLetter),
    plantCode,
    serialNumber,
    manufacturer,
    au: buildAuContext(manufacturer),
  };
}

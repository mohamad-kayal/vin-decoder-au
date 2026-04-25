/**
 * ISO 3779 model-year letter, position 10 of the VIN.
 *
 * The encoding cycles every 30 years (with I, O, Q, U, Z, and 0 excluded
 * historically). 1980 = A; 2009 = 9; 2010 = A again; 2039 = 9. The encoding
 * therefore *cannot* disambiguate between a 2003 and a 2033 vehicle on its
 * own — callers should narrow using the AU compliance plate or the build
 * date sticker.
 *
 * We return both candidates and let the caller choose.
 */

const CYCLE: readonly string[] = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K',
  'L', 'M', 'N', 'P', 'R', 'S', 'T', 'V', 'W', 'X',
  'Y', '1', '2', '3', '4', '5', '6', '7', '8', '9',
];

const FIRST_CYCLE_START = 1980;
const SECOND_CYCLE_START = 2010;

const LETTER_TO_OFFSETS: ReadonlyMap<string, number> = new Map(
  CYCLE.map((ch, i) => [ch, i]),
);

/**
 * Returns the candidate model years for a position-10 letter. Returns an
 * empty array if the letter is not a valid model-year code (e.g. 'I', 'O',
 * 'Q', 'U', 'Z', '0').
 */
export function modelYearCandidates(letter: string): number[] {
  const offset = LETTER_TO_OFFSETS.get(letter.toUpperCase());
  if (offset === undefined) return [];
  return [FIRST_CYCLE_START + offset, SECOND_CYCLE_START + offset];
}

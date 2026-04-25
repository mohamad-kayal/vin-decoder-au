/**
 * vin-decode-au — CLI entry point.
 *
 * Usage:
 *   vin-decode-au <vin>            # human-readable summary
 *   vin-decode-au --json <vin>     # machine-readable JSON
 *   echo <vin> | vin-decode-au     # read from stdin
 *   vin-decode-au --help
 *
 * Exits 0 on a successfully-parsed VIN, 1 on a decode error, 2 on a usage error.
 */

import { decodeVin } from './decode.js';
import type { DecodeResult } from './types.js';

const HELP = `vin-decode-au — decode a Vehicle Identification Number

Usage:
  vin-decode-au <VIN>
  vin-decode-au --json <VIN>
  echo <VIN> | vin-decode-au

Options:
  --json        Emit machine-readable JSON instead of a human summary
  -h, --help    Show this help
  -v, --version Show version

Examples:
  vin-decode-au JTDBR32E830012345
  vin-decode-au --json 1HGBH41JXMN109186
`;

function readStdinSync(): string {
  // Read up to 4 KiB of synchronous stdin. Sufficient for one VIN.
  try {
    const fs = require('node:fs') as typeof import('node:fs');
    const buf = Buffer.alloc(4096);
    const n = fs.readSync(0, buf, 0, buf.length, null);
    return buf.subarray(0, n).toString('utf8').trim();
  } catch {
    return '';
  }
}

function formatHuman(result: DecodeResult): string {
  if (!result.ok) {
    return `✗ ${result.reason}: ${result.message}`;
  }
  const m = result.manufacturer;
  const cd = result.checkDigit;
  const cdLine =
    cd.valid === true
      ? `✓ valid (${cd.computed})`
      : cd.valid === false
        ? `✗ INVALID — expected ${cd.computed}, got ${result.vin[8]}`
        : `n/a (manufacturer does not require ISO 3779 check digit) — would be ${cd.computed}`;

  const lines = [
    `VIN          ${result.vin}`,
    `WMI          ${result.wmi}`,
    `VDS          ${result.vds}`,
    `VIS          ${result.vis}`,
    `Manufacturer ${m ? `${m.name} (${m.country}, ${m.region})` : 'Unknown'}`,
    m?.marketHint ? `Market hint  ${m.marketHint}` : '',
    `Model year   ${result.modelYearLetter} → ${result.modelYearCandidates.join(' or ')}`,
    `Plant code   ${result.plantCode}`,
    `Serial       ${result.serialNumber}`,
    `Check digit  ${cdLine}`,
    '',
    'Australian context:',
    `  Likely JDM import : ${result.au.isLikelyJdmImport}`,
    `  RHD market source : ${result.au.isLikelyRhdMarket}`,
    `  AU assembled      : ${result.au.isAuAssembled}`,
  ];
  return lines.filter(Boolean).join('\n');
}

function main(argv: readonly string[]): number {
  const args = argv.slice(2);

  if (args.includes('-h') || args.includes('--help')) {
    process.stdout.write(HELP);
    return 0;
  }

  if (args.includes('-v') || args.includes('--version')) {
    process.stdout.write('0.1.0\n');
    return 0;
  }

  const json = args.includes('--json');
  const positional = args.filter((a) => !a.startsWith('-'));

  let vin = positional[0];
  if (!vin) {
    vin = readStdinSync();
  }

  if (!vin) {
    process.stderr.write(HELP);
    return 2;
  }

  const result = decodeVin(vin);

  if (json) {
    process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  } else {
    process.stdout.write(formatHuman(result) + '\n');
  }

  return result.ok ? 0 : 1;
}

process.exit(main(process.argv));

import type { Manufacturer } from '../types.js';

/**
 * Curated WMI (World Manufacturer Identifier) table.
 *
 * Coverage is intentionally weighted toward the Australian market:
 *   - All majors with significant AU presence
 *   - Both the home-country and AU-assembled WMIs where applicable
 *   - Historical AU manufacturers (Holden, Ford Australia)
 *   - The new wave of AU imports (LDV, Great Wall, Haval, BYD, Chery, MG, Polestar)
 *   - Common JDM-import sources (Toyota JT, Nissan JN, Mazda JM, Subaru JF)
 *
 * Entries support 3-character (full WMI) and 2-character (small-volume
 * manufacturer) prefixes. Lookup tries 3-char first, then 2-char fallback.
 *
 * Not exhaustive. PRs welcome.
 */
export const WMI_TABLE: readonly Manufacturer[] = [
  // ─── Toyota ───────────────────────────────────────────────────────────────
  { code: 'JTD', name: 'Toyota', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JTE', name: 'Toyota', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JTF', name: 'Toyota', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JTG', name: 'Toyota', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JTH', name: 'Lexus', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JTJ', name: 'Lexus', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JTK', name: 'Toyota', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JTL', name: 'Toyota', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JTM', name: 'Toyota', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JTN', name: 'Toyota', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: '6T1', name: 'Toyota Australia', country: 'AU', region: 'oceania', marketHint: 'au-assembled' },
  { code: '4T1', name: 'Toyota (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '5TD', name: 'Toyota (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '5TF', name: 'Toyota (USA)', country: 'US', region: 'na', marketHint: 'us-built' },

  // ─── Mazda ────────────────────────────────────────────────────────────────
  { code: 'JM1', name: 'Mazda', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JM3', name: 'Mazda', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JMZ', name: 'Mazda', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: '6Z1', name: 'Mazda Australia', country: 'AU', region: 'oceania', marketHint: 'au-assembled' },

  // ─── Honda ────────────────────────────────────────────────────────────────
  { code: 'JHM', name: 'Honda', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JHL', name: 'Honda', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JHN', name: 'Honda', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: '1HG', name: 'Honda (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '2HG', name: 'Honda (Canada)', country: 'CA', region: 'na' },
  { code: '5FN', name: 'Honda (USA)', country: 'US', region: 'na', marketHint: 'us-built' },

  // ─── Nissan ───────────────────────────────────────────────────────────────
  { code: 'JN1', name: 'Nissan', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JN6', name: 'Nissan', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JN8', name: 'Nissan', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JNK', name: 'Infiniti', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: '1N4', name: 'Nissan (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1N6', name: 'Nissan (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: 'MNT', name: 'Nissan (Thailand)', country: 'TH', region: 'asia', marketHint: 'th-built' },

  // ─── Subaru ───────────────────────────────────────────────────────────────
  { code: 'JF1', name: 'Subaru', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JF2', name: 'Subaru', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JF3', name: 'Subaru', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: '4S3', name: 'Subaru (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '4S4', name: 'Subaru (USA)', country: 'US', region: 'na', marketHint: 'us-built' },

  // ─── Mitsubishi ───────────────────────────────────────────────────────────
  { code: 'JA3', name: 'Mitsubishi', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JA4', name: 'Mitsubishi', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JMB', name: 'Mitsubishi', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JMY', name: 'Mitsubishi', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: '6MM', name: 'Mitsubishi Australia', country: 'AU', region: 'oceania', marketHint: 'au-assembled' },
  { code: 'MMB', name: 'Mitsubishi (Thailand)', country: 'TH', region: 'asia', marketHint: 'th-built' },

  // ─── Suzuki ───────────────────────────────────────────────────────────────
  { code: 'JS1', name: 'Suzuki', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JS2', name: 'Suzuki', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JS3', name: 'Suzuki', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JSA', name: 'Suzuki', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'MA3', name: 'Suzuki (India)', country: 'IN', region: 'asia', marketHint: 'in-built' },

  // ─── Isuzu ────────────────────────────────────────────────────────────────
  { code: 'JAA', name: 'Isuzu', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JAB', name: 'Isuzu', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'JAC', name: 'Isuzu', country: 'JP', region: 'asia', marketHint: 'jdm' },
  { code: 'MPA', name: 'Isuzu (Thailand)', country: 'TH', region: 'asia', marketHint: 'th-built' },
  { code: 'MPB', name: 'Isuzu (Thailand)', country: 'TH', region: 'asia', marketHint: 'th-built' },

  // ─── Hyundai / Kia / Genesis ─────────────────────────────────────────────
  { code: 'KMH', name: 'Hyundai', country: 'KR', region: 'asia', marketHint: 'kr-built' },
  { code: 'KMF', name: 'Hyundai', country: 'KR', region: 'asia', marketHint: 'kr-built' },
  { code: 'KM8', name: 'Hyundai', country: 'KR', region: 'asia', marketHint: 'kr-built' },
  { code: 'KNA', name: 'Kia', country: 'KR', region: 'asia', marketHint: 'kr-built' },
  { code: 'KNB', name: 'Kia', country: 'KR', region: 'asia', marketHint: 'kr-built' },
  { code: 'KND', name: 'Kia', country: 'KR', region: 'asia', marketHint: 'kr-built' },
  { code: 'KNE', name: 'Kia', country: 'KR', region: 'asia', marketHint: 'kr-built' },
  { code: 'KMT', name: 'Genesis', country: 'KR', region: 'asia', marketHint: 'kr-built' },

  // ─── Ford ─────────────────────────────────────────────────────────────────
  { code: '1FA', name: 'Ford (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1FB', name: 'Ford (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1FC', name: 'Ford (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1FD', name: 'Ford (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1FM', name: 'Ford (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1FT', name: 'Ford (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '2FA', name: 'Ford (Canada)', country: 'CA', region: 'na' },
  { code: '3FA', name: 'Ford (Mexico)', country: 'MX', region: 'na' },
  { code: 'WF0', name: 'Ford (Germany)', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'MAJ', name: 'Ford (India)', country: 'IN', region: 'asia', marketHint: 'in-built' },
  { code: '6FP', name: 'Ford Australia', country: 'AU', region: 'oceania', marketHint: 'au-assembled' },
  { code: 'MNB', name: 'Ford (Thailand)', country: 'TH', region: 'asia', marketHint: 'th-built' },

  // ─── Holden / GM ──────────────────────────────────────────────────────────
  { code: '6G1', name: 'Holden / GM Australia', country: 'AU', region: 'oceania', marketHint: 'au-assembled' },
  { code: '6H8', name: 'Holden Australia', country: 'AU', region: 'oceania', marketHint: 'historical' },
  { code: '1G1', name: 'Chevrolet (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1G6', name: 'Cadillac (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1GC', name: 'Chevrolet Truck (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1GN', name: 'Chevrolet (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '2G1', name: 'Chevrolet (Canada)', country: 'CA', region: 'na' },
  { code: 'KL1', name: 'GM Korea (Holden Cruze, Spark)', country: 'KR', region: 'asia', marketHint: 'kr-built' },

  // ─── Chrysler / Jeep / Dodge / Ram ───────────────────────────────────────
  { code: '1C3', name: 'Chrysler (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1C4', name: 'Chrysler / Jeep (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1C6', name: 'Ram Trucks (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1J4', name: 'Jeep (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '1J8', name: 'Jeep (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '2C3', name: 'Chrysler (Canada)', country: 'CA', region: 'na' },

  // ─── Volkswagen Group (VW / Audi / Skoda / SEAT / Cupra) ─────────────────
  { code: 'WVW', name: 'Volkswagen', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'WV1', name: 'Volkswagen (commercial)', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'WV2', name: 'Volkswagen (commercial)', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: '3VW', name: 'Volkswagen (Mexico)', country: 'MX', region: 'na' },
  { code: 'WAU', name: 'Audi', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'WA1', name: 'Audi (SUV)', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'TMB', name: 'Skoda', country: 'CZ', region: 'europe', marketHint: 'eu-built' },
  { code: 'VSS', name: 'SEAT', country: 'ES', region: 'europe', marketHint: 'eu-built' },

  // ─── BMW / Mercedes / Smart ──────────────────────────────────────────────
  { code: 'WBA', name: 'BMW', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'WBS', name: 'BMW M', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'WBY', name: 'BMW i', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: '4US', name: 'BMW (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '5UX', name: 'BMW (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: 'WMI', name: 'Mini', country: 'GB', region: 'europe', marketHint: 'eu-built' },
  { code: 'WMW', name: 'Mini', country: 'GB', region: 'europe', marketHint: 'eu-built' },
  { code: 'WDB', name: 'Mercedes-Benz', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'WDC', name: 'Mercedes-Benz (SUV)', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'WDD', name: 'Mercedes-Benz', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'WDF', name: 'Mercedes-Benz Vans', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: '4JG', name: 'Mercedes-Benz (USA)', country: 'US', region: 'na', marketHint: 'us-built' },

  // ─── Volvo / Polestar ─────────────────────────────────────────────────────
  { code: 'YV1', name: 'Volvo', country: 'SE', region: 'europe', marketHint: 'eu-built' },
  { code: 'YV4', name: 'Volvo (SUV)', country: 'SE', region: 'europe', marketHint: 'eu-built' },
  { code: 'LPS', name: 'Polestar', country: 'CN', region: 'asia', marketHint: 'cn-built' },

  // ─── Porsche / Jaguar / Land Rover / Aston Martin / Bentley / RR ─────────
  { code: 'WP0', name: 'Porsche', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'WP1', name: 'Porsche (SUV)', country: 'DE', region: 'europe', marketHint: 'eu-built' },
  { code: 'SAJ', name: 'Jaguar', country: 'GB', region: 'europe', marketHint: 'eu-built' },
  { code: 'SAL', name: 'Land Rover', country: 'GB', region: 'europe', marketHint: 'eu-built' },
  { code: 'SCF', name: 'Aston Martin', country: 'GB', region: 'europe', marketHint: 'eu-built' },
  { code: 'SCB', name: 'Bentley', country: 'GB', region: 'europe', marketHint: 'eu-built' },
  { code: 'SCA', name: 'Rolls-Royce', country: 'GB', region: 'europe', marketHint: 'eu-built' },

  // ─── Italian ─────────────────────────────────────────────────────────────
  { code: 'ZFA', name: 'Fiat', country: 'IT', region: 'europe', marketHint: 'eu-built' },
  { code: 'ZFF', name: 'Ferrari', country: 'IT', region: 'europe', marketHint: 'eu-built' },
  { code: 'ZAR', name: 'Alfa Romeo', country: 'IT', region: 'europe', marketHint: 'eu-built' },
  { code: 'ZAM', name: 'Maserati', country: 'IT', region: 'europe', marketHint: 'eu-built' },
  { code: 'ZHW', name: 'Lamborghini', country: 'IT', region: 'europe', marketHint: 'eu-built' },

  // ─── French ──────────────────────────────────────────────────────────────
  { code: 'VF1', name: 'Renault', country: 'FR', region: 'europe', marketHint: 'eu-built' },
  { code: 'VF3', name: 'Peugeot', country: 'FR', region: 'europe', marketHint: 'eu-built' },
  { code: 'VF7', name: 'Citroën', country: 'FR', region: 'europe', marketHint: 'eu-built' },

  // ─── Tesla ───────────────────────────────────────────────────────────────
  { code: '5YJ', name: 'Tesla (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: '7SA', name: 'Tesla (USA)', country: 'US', region: 'na', marketHint: 'us-built' },
  { code: 'LRW', name: 'Tesla (China)', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'XP7', name: 'Tesla (Germany)', country: 'DE', region: 'europe', marketHint: 'eu-built' },

  // ─── New AU import wave: Chinese OEMs ────────────────────────────────────
  { code: 'LVS', name: 'SAIC / LDV', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LSV', name: 'SAIC Volkswagen', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LDC', name: 'Dongfeng', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LGW', name: 'Great Wall / Haval', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LGX', name: 'BYD', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LGB', name: 'BYD', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LBV', name: 'BMW Brilliance (China)', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LSG', name: 'SAIC GM', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LJ1', name: 'JAC', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LFV', name: 'FAW Volkswagen', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LVV', name: 'Chery', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LMV', name: 'MG / SAIC', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LE4', name: 'Beijing Hyundai', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LNB', name: 'NIO', country: 'CN', region: 'asia', marketHint: 'cn-built' },
  { code: 'LXG', name: 'XPeng', country: 'CN', region: 'asia', marketHint: 'cn-built' },

  // ─── Indian (Tata, Mahindra) ─────────────────────────────────────────────
  { code: 'MAT', name: 'Tata Motors', country: 'IN', region: 'asia', marketHint: 'in-built' },
  { code: 'MA1', name: 'Mahindra', country: 'IN', region: 'asia', marketHint: 'in-built' },

  // ─── Misc European ───────────────────────────────────────────────────────
  { code: 'TRU', name: 'Audi (Hungary)', country: 'HU', region: 'europe', marketHint: 'eu-built' },
  { code: 'VS6', name: 'Ford (Spain)', country: 'ES', region: 'europe', marketHint: 'eu-built' },
];

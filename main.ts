// One Line: The Fridge at Midnight
// make.fun bounty entry — one sentence (gate: 1-280 characters).
// Writes the line, with no trailing newline, to entry.txt in
// MAKEFUN_OUTPUT_DIR (default /output), the judged artifact.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'At midnight I opened the fridge and the hot sauce, the ranch, and a pickle jar from March all looked up like tenants who had been told the landlord never actually visits.';

console.log(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');

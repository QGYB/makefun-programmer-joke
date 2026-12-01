import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// No trailing newline: every character counts toward the 140-character limit.
const LINE = 'Our billing system is documented in exactly one place: Gary. Gary retires Friday.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Omit the trailing newline because every character counts toward the 140-character limit.
const joke = "We automated rollbacks. A deploy now takes eleven seconds, including the ten where it gets to believe in itself.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), joke, 'utf8');

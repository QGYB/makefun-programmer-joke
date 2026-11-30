import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Omit the trailing newline because every character counts toward the 140-character limit.
const joke = "The bug only shows up for users who click Save twice, which is everyone who's ever clicked Save once.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), joke, 'utf8');

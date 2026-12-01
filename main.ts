import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// No trailing newline: the gate counts every character (1 to 140).
const line =
  "We finally hit 100% test coverage. None of the tests assert anything, but they're all very supportive.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);

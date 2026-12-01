import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Finally fixed our flaky test. It now fails every single time. Management is calling it our biggest reliability win of the year.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);

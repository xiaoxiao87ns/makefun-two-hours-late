import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text: string =
  "So sorry, dreamed I got fired for being late, woke relieved, went back to sleep. Relief was a trap. Just woke up, ETA 25.";

const outputDir: string =
  process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");

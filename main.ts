import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I ran them in a previous session, but my context got compacted and the results were summarized as 'probably fine.'";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error("entry must be 1-140 non-whitespace characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);

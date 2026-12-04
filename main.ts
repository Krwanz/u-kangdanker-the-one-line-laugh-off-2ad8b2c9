import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "My screen-time report just filed for custody of my evenings.";

// Self-check against the bounty gate: UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry violates the 1-200 character gate (${LINE.length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

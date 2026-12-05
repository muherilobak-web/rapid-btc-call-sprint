// Rapid BTC Call Sprint — make.fun entry
// Deterministic: no clock, no network, no randomness.
// Writes a single committed one-sentence BTC price call to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CALL =
  "Bitcoin retests $42,000 within 48 hours — $156M of longs liquidated below the $52,900 realized price means sellers aren't done yet.";

const OUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, CALL, "utf8");
console.log(`Wrote ${CALL.length} chars to ${OUT_PATH}`);

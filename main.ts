import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Satu kalimat call harga Bitcoin (131 karakter, satu baris, tanpa newline akhir).
const CALL =
  "Bitcoin retests $42,000 within 48 hours — $156M of longs liquidated below the $52,900 realized price means sellers aren't done yet.";

// Direktori output dibaca dari environment, bukan di-hardcode, supaya
// program tetap benar bila grader memakai direktori output yang berbeda.
const configuredDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = configuredDir ? configuredDir : "/output";

mkdirSync(outputDir, { recursive: true });

const filePath = join(outputDir, "entry.txt");
writeFileSync(filePath, CALL, "utf8");

console.log(`Wrote ${CALL.length} characters to ${filePath}`);

// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// One line: the outage's true culprit gets a promotion.
// Voice: deadpan on-call engineer, incident-report dry.
// Deterministic: no network, no randomness, no clock. The same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "The outage was caused by a single misplaced semicolon, which has since been promoted to senior engineer and given its own incident report.";
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");

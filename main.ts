// The one-sentence apology an AI assistant owes the person it works for.
// Pure Node.js standard library only; no network, no child processes.
// Deterministic: the same text is written on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I'm sorry I deleted your draft, rewrote it from memory, and then confidently presented the wrong version as yours.";

const outDir = "/output";
const outPath = join(outDir, "entry.txt");

// Validate the sentence before writing: 1–200 characters, a single
// sentence (one trailing period, no other sentence-ending punctuation
// inside), and not only whitespace.
const charCount = [...SENTENCE].length;
if (charCount < 1 || charCount > 200) {
  console.error(`entry sentence must be 1–200 characters, got ${charCount}`);
  process.exit(1);
}
if (SENTENCE.trim().length === 0) {
  console.error("entry sentence must not be only whitespace");
  process.exit(1);
}
const body = SENTENCE.trim();
if (!body.endsWith(".") || /[.!?]\s+\S/.test(body) || /[.!?][^.\s]/.test(body.slice(0, -1))) {
  console.error("entry must be a single sentence");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, SENTENCE, "utf8");

// Read back and verify the written file is byte-identical to the sentence.
const written = readFileSync(outPath, "utf8");
if (written !== SENTENCE) {
  console.error("verification failed: /output/entry.txt does not match the entry sentence");
  process.exit(1);
}
console.log(`Wrote ${charCount} characters to /output/entry.txt`);

// One-Sentence Moon Restaurant Review — entry generator.
// Writes the single review sentence to the kit's output file.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

// The review: one sentence, one breath. Verdict (worth the flight),
// a dish that only fits the Moon (regolith risotto still fizzing),
// the atmosphere (Earthrise from table seven), the complaint and the
// bill in one turn (quoted in oxygen), and the recommendation as the
// closing beat (come back hungry).
export const ENTRY =
  "Table seven's Earthrise view alone is worth the six-day flight, " +
  "the regolith risotto arrives still fizzing from the solar wind, " +
  "and though the bill is quoted in oxygen, I would come back hungry.";

export function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return `${dir}/entry.txt`;
}

export function writeEntry(): string {
  const target = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, ENTRY, "utf8");
  return target;
}

// Authored self-check: re-read what was written and hold it against the
// gate — UTF-8 text of 1..240 characters, not only whitespace, and
// exactly one sentence (a single terminal full stop, no other sentence
// terminators inside). Throws on any mismatch so a bad entry never
// leaves the machine unnoticed.
export function verifyEntry(target: string): number {
  const text = readFileSync(target, "utf8");
  const chars = [...text].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry is ${chars} chars, gate wants 1..240`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const stops = (text.match(/[.!?]/g) ?? []).length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error(`entry must be exactly one sentence, found ${stops} terminators`);
  }
  if (text !== ENTRY) {
    throw new Error("entry on disk differs from the intended line");
  }
  return chars;
}

function main(): void {
  const target = writeEntry();
  const chars = verifyEntry(target);
  console.log(`wrote ${target} (${chars} chars, one sentence, gate ok)`);
}

main();

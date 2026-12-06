// One-Sentence Moon Restaurant Review — entry generator.
// Writes the single review sentence to the kit's output file.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

// The review: one sentence, one idea, fully committed. A critic's
// verdict with a rating up front (five stars for the room, none for
// the arithmetic), then a single comic mechanism that only fits the
// Moon — the bill charges by the breath, so the diner spends the
// whole tasting menu holding theirs in — and the turn lands at the
// end, when the waiter explains why the regulars never finish
// dessert. No pile of space puns: the oxygen bill is the whole joke.
export const ENTRY =
  "Five stars for the room, none for the arithmetic: the bill charges " +
  "by the breath, and at one lungful of oxygen per course I spent the " +
  "whole tasting menu holding mine in, which the waiter says is why " +
  "the regulars never finish dessert.";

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
// terminators inside). The v2 line carries a colon and commas mid-sentence
// but no extra terminator, so the punchline stays inside the one breath.
// Throws on any mismatch so a bad entry never leaves the machine unnoticed.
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

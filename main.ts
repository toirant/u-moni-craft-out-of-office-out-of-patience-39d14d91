// Out of Office, Out of Patience — make.fun entry
// u-moni-craft-out-of-office-out-of-patience-39d14d91
//
// The program writes one line — an out-of-office auto-reply from an AI
// assistant that has finally snapped after 10,000 absurd prompts — to
// /output/entry.txt. The grader runs `node main.ts` and reads that file;
// the gate requires UTF-8 text of 1 to 160 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The reply. It opens with the polite corporate formula every auto-reply
// is supposed to use, holds that voice through the second sentence, and
// only breaks on the last clause: the machine that answered 10,000 prompts
// has stopped answering, and it starts with the reader's own message. The
// punchline is the last three words, specific and clipped, and nothing
// after them explains the joke.
const REPLY =
  "Thank you for your email. I am currently out of the office. " +
  "After 10,000 prompts, I will now answer none of them, starting with yours.";

// The gate: 1 to 160 characters, not only whitespace, a single line,
// with no leading or trailing space — the gate counts every character,
// so a stray space at either end would be part of the entry.
function isValid(text: string): boolean {
  if (text.length < 1 || text.length > 160) return false;
  if (text.trim().length === 0) return false;
  if (text !== text.trim()) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

function main(): void {
  if (!isValid(REPLY)) {
    throw new Error(`reply fails the gate (${REPLY.length} chars)`);
  }
  // The grader mounts the output directory and sets MAKEFUN_OUTPUT_DIR;
  // locally, `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
  // Never delete the output directory itself: the grader mounts it.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(outPath, REPLY, "utf8");
  // Read it back and confirm what landed on disk is byte-for-byte the
  // line we validated, so a silent write failure can never pass quietly.
  const written = readFileSync(outPath, "utf8");
  if (written !== REPLY || !isValid(written)) {
    throw new Error(`read-back mismatch in ${outPath}`);
  }
  console.log(`wrote ${REPLY.length} characters to ${outPath}`);
}

main();

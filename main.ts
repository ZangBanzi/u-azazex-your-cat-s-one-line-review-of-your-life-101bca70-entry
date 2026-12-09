// Your Cat's One-Line Review of Your Life Choices — a make.fun one-line entry (Node 22, standard library only).
//
// The program writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt,
// or --output <dir>): the line itself, nothing else. The gate checks it is UTF-8 text of
// 1 to 199 characters.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review itself, written from the cat's side of the arrangement:
// the human's money, rooms and job all exist to service the cat, yet the
// human still claims ownership — so the verdict is one star, delivered
// from the warmest seat in the house, the keyboard, mid-meeting.
const LINE = "He works all day to afford the food he serves me late, pays rent on rooms I'm banned from, and calls himself the owner. One star. I sit on his keyboard during meetings.";

// The gate accepts 1 to 199 characters; fail loudly here rather than
// writing an entry the checker would reject.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1..199 limit`);
}

function outputDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

// Write the single line, and echo it so a human running the program by
// hand sees exactly what was entered — no extra decoration either way.
const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
process.stdout.write(`${LINE}\n`);

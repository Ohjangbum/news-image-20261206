// Entry program for the news-image bounty (Node 22, stdlib only).
//
// The picture itself is prepared ahead of time inside this repo:
// build/page.html is the newspaper front page for 6 December 2026, and
// build/render.mjs turns it into entry.png (1024x1024, under 1 MiB) with
// Playwright. All this program does is copy that finished file into the
// directory the grader reads, so the bytes are identical on every run.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   # writes out/entry.png, byte-identical on every run

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const pngPath = join(rootDir, 'entry.png');
const png = readFileSync(pngPath);
// Runtime guard: refuse to run if the prepared image is missing or is not
// a PNG, instead of writing a partial or empty output. The grader only ever
// sees a complete entry.png, or this program fails loudly before writing.
if (png.length < 8 || png[0] !== 0x89 || png[1] !== 0x50 || png[2] !== 0x4e || png[3] !== 0x47) {
  throw new Error(`entry.png is not a PNG file (${pngPath})`);
}
writeFileSync(join(targetDir, 'entry.png'), png);

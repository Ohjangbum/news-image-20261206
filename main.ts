// news-image-20261206 — copy the rendered front page to the output folder.
// Node 22, standard library only. No network access, fully deterministic:
// the bytes written are exactly the bytes of entry.png beside this file.
import { copyFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const target = resolve(outDir, 'entry.png');

if (!existsSync(source)) {
  console.error(`entry.png not found next to main.ts: ${source}`);
  process.exit(1);
}

// Runtime guard: refuse to ship anything that is not really a PNG.
// A valid PNG always starts with the 8-byte signature 89 50 4E 47 0D 0A 1A 0A.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const head = readFileSync(source).subarray(0, 8);
if (!head.equals(PNG_MAGIC)) {
  console.error('entry.png does not start with the PNG magic bytes — refusing to copy');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target}`);

// Render build/page.html to entry.png at exactly 1024x1024.
// Uses the installed playwright-core package when it can be found,
// otherwise falls back to the cached Chromium binary's headless screenshot.
// Usage: node build/render.mjs [out-path]  (default: entry.png next to repo root)
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs';
import path from 'node:path';

const run = promisify(execFile);
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const pageFile = path.join(here, 'page.html');
const outFile = path.resolve(process.argv[2] || path.join(root, 'entry.png'));

const CORE_CANDIDATES = [
  '/home/hatch/workspace/makefun/survival-shots/node_modules/playwright-core',
  '/home/hatch/workspace/lemo-opuscar/node_modules/playwright-core',
  '/home/hatch/.npm/_npx/fd3bca3c548369c0/node_modules/playwright-core',
];

const CHROME_BIN =
  '/home/hatch/.cache/ms-playwright/chromium-1187/chrome-linux/chrome';

async function renderWithCore(core) {
  const browser = await core.chromium.launch({
    executablePath: CHROME_BIN,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=1'],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
    await page.goto('file://' + pageFile, { waitUntil: 'load' });
    const dims = await page.evaluate(() => ({
      scrollH: document.documentElement.scrollHeight,
      clientH: document.documentElement.clientHeight,
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
    }));
    console.log('page dims:', JSON.stringify(dims));
    if (dims.scrollH !== 1024 || dims.clientH !== 1024 ||
        dims.scrollW !== 1024 || dims.clientW !== 1024) {
      throw new Error('page does not fit 1024x1024: ' + JSON.stringify(dims));
    }
    await page.screenshot({ path: outFile });
  } finally {
    await browser.close();
  }
}

async function renderWithCli() {
  await run(CHROME_BIN, [
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1024,1024',
    '--screenshot=' + outFile,
    'file://' + pageFile,
  ]);
}

let core = null;
try {
  const { createRequire } = await import('node:module');
  const localRequire = createRequire(import.meta.url);
  for (const base of CORE_CANDIDATES) {
    try {
      core = localRequire(base);
      break;
    } catch {
      // keep looking
    }
  }
} catch {
  core = null;
}

if (core) {
  console.log('rendering with playwright-core');
  await renderWithCore(core);
} else {
  console.log('playwright-core not found, rendering with chromium CLI');
  await renderWithCli();
}

const size = fs.statSync(outFile).size;
console.log('wrote', outFile, size, 'bytes');
if (size >= 1024 * 1024) throw new Error('entry.png is >= 1 MiB');

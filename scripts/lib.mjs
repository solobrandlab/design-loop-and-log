// Shared helpers for the scripts in this folder. Works on macOS and Windows.
import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Arguments: positional values in `_`; `--flag` is true; `--key value` or `--key=value` collects
// into an array, so options can repeat (`--mark a --mark b`). `valued` lists options that take a value.
export function parseArgs(argv, valued = []) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { out._.push(a); continue; }
    let [k, v] = a.slice(2).split(/=(.*)/s);
    if (v === undefined && valued.includes(k)) v = argv[++i];
    if (v === undefined) { out[k] = true; continue; }
    (out[k] ||= []).push(v);
  }
  out.one = (k, def) => (Array.isArray(out[k]) ? out[k][out[k].length - 1] : def);
  out.all = k => (Array.isArray(out[k]) ? out[k] : []);
  return out;
}

// A local file path or a web address, as something a browser can open.
export function toTarget(input, query = '') {
  if (/^https?:\/\//i.test(input)) return input + query;
  const p = resolve(process.cwd(), input);
  if (!existsSync(p)) fail(`File not found: ${input}`);
  return pathToFileURL(p).href + query;
}

// Reads KEY=value lines from .env in the project root into process.env (existing values win).
export function loadEnv() {
  const f = resolve(ROOT, '.env');
  if (!existsSync(f)) return false;
  for (const line of readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const val = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (val && !process.env[m[1]]) process.env[m[1]] = val;
  }
  return true;
}

export function fail(msg, code = 1) {
  console.error(`\n  ${msg}\n`);
  process.exit(code);
}

// The browsers tried for renders, measurements and captures, in order: the one setup downloads,
// then Google Chrome or Microsoft Edge if already installed. The fallbacks matter on work
// computers, where the download is often blocked but Chrome or Edge is usually there.
export const CHROMIUM_OPTIONS = [
  { label: 'Headless browser from setup', opts: {} },
  { label: 'Google Chrome (already installed)', opts: { channel: 'chrome' } },
  { label: 'Microsoft Edge (already installed)', opts: { channel: 'msedge' } },
];

// Starts Chromium from the first option that works. Returns { browser, label } or { error }.
export async function startChromium() {
  let pw;
  try { pw = await import('playwright'); }
  catch { return { error: 'packages' }; }
  for (const o of CHROMIUM_OPTIONS) {
    try { return { browser: await pw.chromium.launch(o.opts), label: o.label }; }
    catch {}
  }
  return { error: 'browser' };
}

// Starts a headless browser, with a plain-English message if setup has not been run.
export async function launch(name = 'chromium') {
  let pw;
  try { pw = await import('playwright'); }
  catch { fail('Playwright is not installed. Run:  npm run setup'); }
  if (name === 'chromium') {
    const r = await startChromium();
    if (r.browser) return r.browser;
    fail('No browser to render with. Setup could not download its headless browser, and Google\n' +
      '  Chrome and Microsoft Edge were not found. Run:  npm run doctor  (it says what to try).');
  }
  const type = pw[name];
  if (!type) fail(`Unknown browser "${name}". Use chromium, webkit or firefox.`);
  try { return await type.launch(); }
  catch (e) {
    if (/Executable doesn't exist|install/i.test(String(e))) {
      fail(`The ${name} browser is not installed yet. Run:  npx playwright install ${name}`);
    }
    throw e;
  }
}

// Phone widths get a phone-like browser (touch, mobile layout). Desktop widths do not.
export function contextFor(width, { dpr = 1, browser = 'chromium' } = {}) {
  const phone = width < 768;
  const opts = {
    viewport: { width, height: phone ? 844 : 900 },
    deviceScaleFactor: dpr,
  };
  if (phone && browser !== 'firefox') Object.assign(opts, { isMobile: true, hasTouch: true });
  return opts;
}

// Scrolls to the bottom in steps so lazy images and scroll effects load, then back to the top.
export async function scrollThrough(page, pause = 250) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = await page.evaluate(() => Math.max(400, Math.floor(innerHeight * 0.8)));
  for (let y = 0; y < height; y += step) {
    await page.evaluate(v => window.scrollTo(0, v), y);
    await page.waitForTimeout(pause);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
}

export function slug(s) {
  return s.toLowerCase().replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'page';
}

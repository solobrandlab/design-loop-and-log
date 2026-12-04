// Measure a rendered page instead of guessing from a picture. The system critic uses this.
//
//   npm run measure -- 12_design/v1/page.html                  (390 wide)
//   npm run measure -- 12_design/v1/page.html 1440
//   npm run measure -- 12_design/v1/page.html 390 --mark "#signup" --mark ".hero .btn"
//   npm run measure -- 12_design/specimen.html 390 --query "?clean=1" --json
//   npm run measure -- 12_design/ads/spring/v1/4x5.html --size 1080x1350      (an ad)
//
// Reports: tokens loaded, fonts used, type sizes (whole page and first screen), how far down each
// --mark element starts, page height, sideways scrolling, tap targets under 44px, controls nearer
// than 16px to the screen edge, text that fails contrast, and images without alt text or size.
// Section 13 of 12_design/design-system.md says what passes.
//
// With --size (ads and other fixed-size pieces) it skips tap targets and instead reports the
// smallest and largest text and how big each looks in a phone feed, how much of the image is
// text, anything cut off at the edges, and, for 9:16, anything in the margins Meta covers
// (from ad-formats.json). Section 19 of the design system says what passes.
//
// Elements marked data-spec (labels on the specimen) and anything inside them are ignored.
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs, toTarget, launch, contextFor, scrollThrough, fail, ROOT } from './lib.mjs';

const args = parseArgs(process.argv.slice(2), ['mark', 'query', 'browser', 'prefix', 'size']);
const [input, w] = args._;
if (!input) fail('Usage: npm run measure -- <page.html or URL> [width] [--mark "<css selector>"] [--query "?x=1"] [--json]\n       npm run measure -- <ad.html> --size 1080x1350');
let ad = null;
if (args.one('size')) {
  const m = /^(\d+)x(\d+)$/i.exec(args.one('size'));
  if (!m) fail('--size needs width x height in pixels, for example --size 1080x1350');
  ad = { w: Number(m[1]), h: Number(m[2]), zone: null, defaults: { headlineMinPx: 80, textMinPx: 36, textCoverMaxPct: 25 } };
  const formats = resolve(ROOT, 'ad-formats.json');
  if (existsSync(formats)) {
    try { const f = JSON.parse(readFileSync(formats, 'utf8')); ad.defaults = { ...ad.defaults, ...f.defaults }; if (ad.h / ad.w > 1.7) ad.zone = f.meta.vertical.safeZone; } catch {}
  }
  if (ad.h / ad.w > 1.7 && !ad.zone) ad.zone = { topPct: 14, bottomPct: 35, sidesPct: 6 };
}
const width = ad ? ad.w : Number(w || 390);
const url = toTarget(input, /^https?:/i.test(input) ? '' : args.one('query', ''));
const browserName = args.one('browser', 'chromium');

const browser = await launch(browserName);
let r;
try {
  const ctx = await browser.newContext(ad ? { viewport: { width: ad.w, height: ad.h } } : contextFor(width, { browser: browserName }));
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await scrollThrough(page, 120);
  r = await page.evaluate(({ marks, prefix, ad }) => {
    const vw = innerWidth, vh = innerHeight;
    const ignored = el => !!el.closest('[data-spec]');
    const visible = el => {
      const b = el.getBoundingClientRect(), s = getComputedStyle(el);
      return b.width > 0 && b.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0;
    };
    const top = el => Math.round(el.getBoundingClientRect().top + scrollY);
    const label = el => ((el.innerText || el.value || el.getAttribute('aria-label') || el.alt || el.tagName) + '').trim().replace(/\s+/g, ' ').slice(0, 32);

    // Any CSS color to [r, g, b, a] via a 1px canvas, so oklch, hsl and named colors all work.
    const cv = document.createElement('canvas'); cv.width = cv.height = 1;
    const cx = cv.getContext('2d', { willReadFrequently: true });
    const rgba = c => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
    const over = (f, b) => [0, 1, 2].map(i => f[i] * f[3] + b[i] * (1 - f[3])).concat(1);
    const lum = c => { const v = c.slice(0, 3).map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    const hex = c => '#' + c.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, '0')).join('').toUpperCase();
    // The color behind an element: stack every ancestor's background. Images and gradients make it unknown.
    // Layers that aren't ancestors (an absolutely placed photo, a ::after fade) also count: if one
    // sits behind the text, the color is unknown and goes on the "check by eye" list.
    const paints = e => ['::before', '::after'].some(p => { const ps = getComputedStyle(e, p); return ps.content !== 'none' && (ps.backgroundImage !== 'none' || rgba(ps.backgroundColor)[3] > 0); });
    const layerBehind = el => {
      const b = el.getBoundingClientRect();
      const x = b.left + b.width / 2, y = b.top + Math.min(b.height / 2, 20);
      if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) return false;
      const stack = document.elementsFromPoint(x, y), i = stack.indexOf(el);
      if (i < 0) return false;
      for (const e of stack.slice(i + 1)) {
        const s = getComputedStyle(e);
        // An ancestor with a solid background hides everything below it.
        if (e.contains(el)) { if (rgba(s.backgroundColor)[3] >= 1) return false; continue; }
        if (s.backgroundImage !== 'none' || /^(IMG|VIDEO|CANVAS|PICTURE|SVG)$/i.test(e.tagName) || paints(e) || rgba(s.backgroundColor)[3] > 0) return true;
      }
      return false;
    };
    const backdrop = el => {
      if (layerBehind(el)) return null;
      const layers = [];
      for (let e = el; e; e = e.parentElement) {
        const s = getComputedStyle(e);
        if (s.backgroundImage !== 'none' || (e !== el && paints(e))) return null;
        const c = rgba(s.backgroundColor);
        if (c[3] > 0) layers.push(c);
        if (c[3] >= 1) break;
      }
      return layers.reverse().reduce((acc, c) => over(c, acc), [255, 255, 255, 1]);
    };

    const all = [...document.querySelectorAll('body *')].filter(e => !ignored(e) && visible(e));
    const textEls = all.filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));

    // Tokens: custom properties on :root that start with the prefix.
    const rootStyle = getComputedStyle(document.documentElement);
    // Read from the computed style, which works for local files too (their stylesheets can't be read directly).
    let tokenCount = 0;
    for (const p of rootStyle) if (p.startsWith(prefix)) tokenCount++;

    const fonts = {}, sizes = {}, firstSizes = {};
    for (const e of textEls) {
      const s = getComputedStyle(e);
      const n = [...e.childNodes].filter(x => x.nodeType === 3).map(x => x.textContent.trim()).join('').length;
      const fam = s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
      fonts[fam] = (fonts[fam] || 0) + n;
      const fs = Math.round(parseFloat(s.fontSize) * 10) / 10 + 'px';
      sizes[fs] = (sizes[fs] || 0) + 1;
      if (e.getBoundingClientRect().top + scrollY < vh) firstSizes[fs] = (firstSizes[fs] || 0) + 1;
    }
    const byCount = m => Object.entries(m).sort((a, b) => b[1] - a[1]);
    const bySize = m => Object.keys(m).sort((a, b) => parseFloat(b) - parseFloat(a));

    const roles = {};
    for (const sel of ['h1', 'h2', 'h3', 'p', '.lead', 'button', 'a', 'label', 'input']) {
      const e = all.find(x => x.matches(sel));
      if (e) { const s = getComputedStyle(e); roles[sel] = `${s.fontSize} ${s.fontWeight} / ${s.lineHeight} ${s.fontFamily.split(',')[0].replace(/["']/g, '')}`; }
    }

    const interactive = all.filter(e => e.matches('a[href],button,summary,input:not([type=hidden]),select,textarea,[role=button],[tabindex]:not([tabindex="-1"])'));
    const inSentence = e => e.matches('a') && e.closest('p,li,small,figcaption') && !e.matches('[class*=btn],[class*=button]');
    const small = [], edge = [];
    for (const e of interactive) {
      const b = e.getBoundingClientRect();
      if (b.height < 44 && !inSentence(e) && !e.matches('input[type=checkbox],input[type=radio]')) small.push(`${label(e)} (${Math.round(b.height)}px tall)`);
      if (b.left < 16 || vw - b.right < 16) if (b.width < vw - 1) edge.push(`${label(e)} (${Math.round(b.left)}px left, ${Math.round(vw - b.right)}px right)`);
    }

    const contrastFails = [], contrastUnknown = [];
    const seen = new Set();
    for (const e of textEls) {
      const s = getComputedStyle(e);
      const bg = backdrop(e);
      const key = s.color + '|' + (bg ? bg.join() : 'img') + '|' + s.fontSize + s.fontWeight;
      if (seen.has(key)) continue; seen.add(key);
      if (!bg) { contrastUnknown.push(label(e)); continue; }
      const fg = over(rgba(s.color), bg);
      const px = parseFloat(s.fontSize), large = px >= 24 || (px >= 18.66 && Number(s.fontWeight) >= 700);
      const need = large ? 3 : 4.5, got = ratio(fg, bg);
      if (got < need) contrastFails.push(`"${label(e)}" ${hex(fg)} on ${hex(bg)} = ${got.toFixed(2)}:1, needs ${need}:1`);
    }

    const imgs = all.filter(e => e.tagName === 'IMG');
    const noAlt = imgs.filter(i => !i.hasAttribute('alt')).map(i => (i.currentSrc || i.src).split('/').pop().slice(0, 40));
    const noSize = imgs.filter(i => !(i.getAttribute('width') && i.getAttribute('height')) && getComputedStyle(i).aspectRatio === 'auto').map(i => (i.currentSrc || i.src).split('/').pop().slice(0, 40));

    // Ads: text size at feed size, how much of the image is text, cut-off edges, safe zones.
    let adReport = null;
    if (ad) {
      const feed = 390 / ad.w;
      const px = textEls.map(e => parseFloat(getComputedStyle(e).fontSize));
      const smallest = Math.min(...px), largest = Math.max(...px);
      const boxes = [];
      for (const e of textEls) for (const n of e.childNodes) {
        if (n.nodeType !== 3 || !n.textContent.trim()) continue;
        const range = document.createRange(); range.selectNodeContents(n);
        for (const b of range.getClientRects()) if (b.width && b.height) boxes.push({ b, e });
      }
      const cell = 10, cols = Math.ceil(ad.w / cell), rows = Math.ceil(ad.h / cell), grid = new Uint8Array(cols * rows);
      for (const { b } of boxes) {
        for (let y = Math.max(0, Math.floor(b.top / cell)); y < Math.min(rows, Math.ceil(b.bottom / cell)); y++)
          for (let x = Math.max(0, Math.floor(b.left / cell)); x < Math.min(cols, Math.ceil(b.right / cell)); x++) grid[y * cols + x] = 1;
      }
      const cover = Math.round(grid.reduce((a, v) => a + v, 0) / grid.length * 100);
      const cutOff = [];
      for (const e of all) {
        const b = e.getBoundingClientRect();
        if ((b.left < -1 || b.top < -1 || b.right > ad.w + 1 || b.bottom > ad.h + 1) && (textEls.includes(e) || e.matches('img,svg,[class*=logo],[class*=btn],[class*=cta]')))
          cutOff.push(`${label(e)} (${Math.round(b.left)}, ${Math.round(b.top)} to ${Math.round(b.right)}, ${Math.round(b.bottom)})`);
      }
      const tooSmall = [...new Set(textEls.filter(e => parseFloat(getComputedStyle(e).fontSize) < ad.defaults.textMinPx).map(e => `"${label(e)}" ${getComputedStyle(e).fontSize} (${(parseFloat(getComputedStyle(e).fontSize) * feed).toFixed(1)}px in the feed)`))];
      const inZone = [];
      if (ad.zone) {
        const safe = { top: ad.h * ad.zone.topPct / 100, bottom: ad.h * (1 - ad.zone.bottomPct / 100), left: ad.w * ad.zone.sidesPct / 100, right: ad.w * (1 - ad.zone.sidesPct / 100) };
        const outside = b => b.top < safe.top || b.bottom > safe.bottom || b.left < safe.left || b.right > safe.right;
        const hits = new Set();
        for (const { b, e } of boxes) if (outside(b)) hits.add(`"${label(e)}" (text)`);
        for (const e of all.filter(x => x.matches('[class*=logo],[class*=btn],[class*=cta],[class*=badge]'))) if (outside(e.getBoundingClientRect())) hits.add(`${label(e)} (${e.className.toString().split(' ')[0]})`);
        inZone.push(...hits);
      }
      adReport = {
        size: `${ad.w} x ${ad.h}`, feedScale: feed,
        largestText: `${largest}px (${(largest * feed).toFixed(1)}px in the feed)`, headlineOk: largest >= ad.defaults.headlineMinPx,
        smallestText: `${smallest}px (${(smallest * feed).toFixed(1)}px in the feed)`,
        textCoverPct: cover, textCoverOk: cover <= ad.defaults.textCoverMaxPct,
        tooSmall, cutOff, inZone, zone: ad.zone, defaults: ad.defaults,
      };
    }

    const markTops = {};
    for (const m of marks) { const e = document.querySelector(m); markTops[m] = e ? top(e) : 'not found'; }

    return {
      width: vw, screenHeight: vh, pageHeight: document.documentElement.scrollHeight,
      sidewaysScroll: document.documentElement.scrollWidth > vw ? `${document.documentElement.scrollWidth - vw}px too wide` : 'none',
      tokens: tokenCount ? `${tokenCount} ${prefix}* tokens on :root` : `no ${prefix}* tokens found (tokens.css not loaded?)`,
      fonts: byCount(fonts).map(([f, n]) => `${f} (${n} chars)`),
      typeSizes: bySize(sizes), firstScreenTypeSizes: bySize(firstSizes), roles, marks: markTops,
      tapTargetsUnder44: small, nearEdge: edge, contrastFails, contrastOnImageCheckByEye: contrastUnknown.slice(0, 12),
      imagesWithoutAlt: noAlt, imagesWithoutSize: noSize, ad: adReport,
    };
  }, { marks: args.all('mark'), prefix: args.one('prefix', '--ds-'), ad });
  await ctx.close();
} finally {
  await browser.close();
}

if (args.json) { console.log(JSON.stringify(r, null, 1)); process.exit(0); }

const list = (title, items, good = 'none') => {
  console.log(`\n${title}: ${items.length ? '' : good}`);
  for (const i of items) console.log(`  - ${i}`);
};
console.log(`\nMeasured ${input} at ${r.width} wide (screen ${r.screenHeight}px)`);
console.log(`Page height: ${r.pageHeight}px   Sideways scroll: ${r.sidewaysScroll}`);
console.log(`Tokens: ${r.tokens}`);
console.log(`Fonts used: ${r.fonts.join(', ') || 'none'}`);
console.log(`Type sizes on the page (${r.typeSizes.length}): ${r.typeSizes.join(', ')}`);
console.log(`Type sizes on the first screen (${r.firstScreenTypeSizes.length}): ${r.firstScreenTypeSizes.join(', ')}`);
console.log('Roles:'); for (const [k, v] of Object.entries(r.roles)) console.log(`  ${k.padEnd(7)} ${v}`);
if (Object.keys(r.marks).length) { console.log('Starts at (px from page top):'); for (const [k, v] of Object.entries(r.marks)) console.log(`  ${k}  ${v}`); }
if (r.ad) {
  const a = r.ad;
  console.log(`\nAd checks (${a.size}, shown about ${Math.round(a.feedScale * 100)}% size in a phone feed):`);
  console.log(`  Largest text: ${a.largestText}${a.headlineOk ? '' : `  << under the ${a.defaults.headlineMinPx}px headline default`}`);
  console.log(`  Smallest text: ${a.smallestText}`);
  console.log(`  Text covers ${a.textCoverPct}% of the image${a.textCoverOk ? '' : `  << over the ${a.defaults.textCoverMaxPct}% default`}`);
  a.overflow = r.pageHeight > ad.h + 1 ? [`The content is ${r.pageHeight - ad.h}px taller than the ad, so something is squeezed or cut off`] : [];
  list('Fits the canvas', a.overflow, 'yes');
  list(`Text under ${a.defaults.textMinPx}px (hard to read in the feed)`, a.tooSmall);
  list('Cut off at the edges', a.cutOff);
  if (a.zone) list(`In the margins Meta covers (top ${a.zone.topPct}%, bottom ${a.zone.bottomPct}%, sides ${a.zone.sidesPct}%)`, a.inZone);
  r.tapTargetsUnder44 = []; r.nearEdge = [];
} else {
  list('Tap targets under 44px tall', r.tapTargetsUnder44);
  list('Controls nearer than 16px to the screen edge', r.nearEdge);
}
list('Text that fails contrast', r.contrastFails);
list('Text on an image or gradient (check contrast by eye)', r.contrastOnImageCheckByEye);
list('Images without alt text', r.imagesWithoutAlt);
list('Images without width/height (may jump while loading)', r.imagesWithoutSize);
let problems = r.tapTargetsUnder44.length + r.nearEdge.length + r.contrastFails.length + r.imagesWithoutAlt.length + (r.sidewaysScroll === 'none' ? 0 : 1);
if (r.ad) problems += r.ad.overflow.length + r.ad.tooSmall.length + r.ad.cutOff.length + r.ad.inZone.length + (r.ad.headlineOk ? 0 : 1) + (r.ad.textCoverOk ? 0 : 1);
console.log(`\n${problems ? `${problems} thing(s) to fix.` : 'No automatic problems found.'} Compare the rest with section ${r.ad ? '19' : '13'} of 12_design/design-system.md.\n`);

// Render a page to full-length PNGs at real phone and desktop widths.
//
//   npm run render -- 12_design/v1/page.html                 (390 and 1440 wide)
//   npm run render -- 12_design/v1/page.html 390 768 1440
//   npm run render -- 12_design/specimen.html --query "?clean=1"
//   npm run render -- https://example.com --out 11_design_direction/screenshots
//   npm run render -- 12_design/ads/spring/v1/4x5.html --size 1080x1350 --feed
//
// Options:
//   --out <folder>      where the PNGs go (default 12_design/screens)
//   --name <text>       file name start (default: the page's file name)
//   --dpr 2             sharper, Retina-style images (the PNG is twice as wide)
//   --first-screen      only the first screen, not the whole page (fixed bars shown where they sit)
//   --keep-fixed        leave fixed bars in place on full-page shots (by default they move to the end)
//   --browser webkit    render in Safari's engine (run `npx playwright install webkit` once)
//   --wait <ms>         extra wait before the shot (default 600)
//   --query "?a=b"      added to the address (local files only)
//
// Ads and other fixed-size pieces:
//   --size 1080x1350    one image at exactly this size (no scrolling page), ready to upload
//   --feed              also a phone-sized preview: the ad in a mock feed post, light and dark
//                       (a 9:16 ad gets a mock Story with Meta's covered margins shaded instead)
//   --brand "Name"      the name shown on the mock post (default "Your brand")
//   --button "Book now" the button shown under the mock post (default "Learn more")
//
// Writes <out>/<name>_<width>.png (or <name>_<W>x<H>.png) and prints each path.
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve, basename, extname, relative } from 'node:path';
import { parseArgs, toTarget, launch, contextFor, scrollThrough, slug, fail, ROOT } from './lib.mjs';

const args = parseArgs(process.argv.slice(2), ['out', 'name', 'dpr', 'browser', 'wait', 'query', 'size', 'brand', 'button']);
const [input, ...w] = args._;
if (!input) fail('Usage: npm run render -- <page.html or URL> [widths...] [--out folder] [--dpr 2] [--first-screen]\n   or: npm run render -- <ad.html> --size 1080x1350 [--feed]');

const widths = (w.length ? w : ['390', '1440']).map(Number);
const out = resolve(process.cwd(), args.one('out', resolve(ROOT, '12_design/screens')));
const browserName = args.one('browser', 'chromium');
const dpr = Number(args.one('dpr', 1));
const wait = Number(args.one('wait', 600));
const isUrl = /^https?:/i.test(input);
// Files in 12_design are named by their path, so v1 and v2 (or two ad campaigns) never overwrite
// each other: 12_design/home/v2/page.html -> home_v2_page, 12_design/ads/spring/v1/4x5.html -> ads_spring_v1_4x5.
const local = isUrl ? '' : relative(resolve(ROOT, '12_design'), resolve(process.cwd(), input)).split('\\').join('/');
const name = args.one('name', isUrl ? slug(input) : (!local.startsWith('..') && !/^[a-z]:/i.test(local) && local.includes('/') ? local.replace(/\.html?$/i, '').split('/').join('_') : basename(input, extname(input))));
const url = toTarget(input, isUrl ? '' : args.one('query', ''));
mkdirSync(out, { recursive: true });

const sizeArg = args.one('size', '');
let size = null;
if (sizeArg) {
  const m = /^(\d+)x(\d+)$/i.exec(sizeArg);
  if (!m) fail('--size needs width x height in pixels, for example --size 1080x1350');
  size = { w: Number(m[1]), h: Number(m[2]) };
}
if (args.feed && !size) fail('--feed works with --size, for example --size 1080x1350 --feed');

const browser = await launch(browserName);
try {
  if (size) {
    await renderFixed();
  } else for (const width of widths) {
    const ctx = await browser.newContext(contextFor(width, { dpr, browser: browserName }));
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    if (!args['first-screen']) {
      await scrollThrough(page);
      // A full-page shot would paint fixed bars (sticky headers, phone buy bars) mid-page.
      // Move them to the end of the page instead, so each shows once. --keep-fixed turns this off.
      if (!args['keep-fixed']) await page.evaluate(() => {
        for (const el of document.querySelectorAll('body *')) {
          if (getComputedStyle(el).position === 'fixed' && el.getBoundingClientRect().height) { el.style.position = 'static'; document.body.appendChild(el); }
        }
      });
    }
    await page.waitForTimeout(wait);
    const suffix = browserName === 'chromium' ? '' : `_${browserName}`;
    const file = resolve(out, `${name}_${width}${args['first-screen'] ? '_first' : ''}${suffix}.png`);
    await page.screenshot({ path: file, fullPage: !args['first-screen'] });
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    console.log(`${relative(process.cwd(), file)}  (${width} wide, page ${h}px tall)`);
    await ctx.close();
  }
} finally {
  await browser.close();
}

// One image at an exact size (an ad, a social post, a banner), plus optional feed previews.
async function renderFixed() {
  const ctx = await browser.newContext({ viewport: { width: size.w, height: size.h }, deviceScaleFactor: dpr });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.waitForTimeout(wait);
  const file = resolve(out, `${name}_${size.w}x${size.h}.png`);
  const png = await page.screenshot({ path: file, clip: { x: 0, y: 0, width: size.w, height: size.h } });
  console.log(`${relative(process.cwd(), file)}  (${size.w} x ${size.h}, upload-ready)`);
  await ctx.close();
  if (!args.feed) return;

  const img = `data:image/png;base64,${png.toString('base64')}`;
  const brand = esc(args.one('brand', 'Your brand'));
  const button = esc(args.one('button', 'Learn more'));
  const phone = contextFor(390);
  if (size.h / size.w > 1.7) {
    // A Story or Reel fills the phone screen. Shade the margins Meta's own interface covers.
    let zone = { topPct: 14, bottomPct: 35, sidesPct: 6 };
    const formats = resolve(ROOT, 'ad-formats.json');
    if (existsSync(formats)) { try { zone = JSON.parse(readFileSync(formats, 'utf8')).meta.vertical.safeZone || zone; } catch {} }
    const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
      html,body{margin:0;background:#000;font:600 13px/1.3 -apple-system,system-ui,sans-serif;color:#fff}
      .s{position:relative;width:390px;aspect-ratio:${size.w}/${size.h}}
      .s img{display:block;width:100%;height:100%}
      .z{position:absolute;left:0;right:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;text-align:center;padding:0 12px;box-sizing:border-box}
      .t{top:0;height:${zone.topPct}%}.b{bottom:0;height:${zone.bottomPct}%}
      .side{position:absolute;top:${zone.topPct}%;bottom:${zone.bottomPct}%;width:${zone.sidesPct}%;background:rgba(0,0,0,.3)}
      .l{left:0}.r{right:0}
      .p{position:absolute;top:14px;left:14px;display:flex;gap:8px;align-items:center}
      .p i{width:30px;height:30px;border-radius:50%;background:#ddd;display:block}
      .btn{position:absolute;bottom:22px;left:14px;right:14px;background:#fff;color:#000;border-radius:8px;padding:11px;text-align:center}
    </style><div class="s" id="shot"><img src="${img}" alt="">
      <div class="z t">Covered by Meta: profile and progress bar</div>
      <div class="z b">Covered by Meta: caption and button</div>
      <div class="side l"></div><div class="side r"></div>
      <div class="p"><i></i>${brand} · Sponsored</div><div class="btn">${button}</div></div>`;
    await shoot(phone, html, resolve(out, `${name}_${size.w}x${size.h}_story.png`), 'phone-sized Story preview, covered margins shaded');
    return;
  }
  for (const dark of [false, true]) {
    const fg = dark ? '#E4E6EB' : '#050505', bg = dark ? '#18191A' : '#FFFFFF', bar = dark ? '#3A3B3C' : '#E4E6EB', sub = dark ? '#B0B3B8' : '#65676B';
    const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
      html,body{margin:0;background:${bg};color:${fg};font:15px/1.35 -apple-system,system-ui,"Segoe UI",sans-serif}
      .h{display:flex;gap:10px;align-items:center;padding:12px 12px 8px}
      .h i{width:40px;height:40px;border-radius:50%;background:${bar};display:block}
      .h b{display:block;font-weight:600}.h small{color:${sub};font-size:13px}
      .tx{padding:0 12px 10px}.ln{height:10px;border-radius:5px;background:${bar};margin:6px 0}
      img{display:block;width:390px;height:auto}
      .f{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 12px;background:${dark ? '#242526' : '#F0F2F5'}}
      .f .ln{width:180px}.f span{background:${bar};color:${fg};font-weight:600;font-size:14px;padding:8px 14px;border-radius:6px;white-space:nowrap}
      .r{display:flex;justify-content:space-around;padding:10px 0;color:${sub};font-size:14px;border-bottom:1px solid ${bar}}
      .next{padding:12px}.next .ln{width:60%}
    </style>
    <main id="shot"><div class="h"><i></i><div><b>${brand}</b><small>Sponsored</small></div></div>
    <div class="tx"><div class="ln" style="width:92%"></div><div class="ln" style="width:64%"></div></div>
    <img src="${img}" alt="">
    <div class="f"><div><div class="ln"></div><div class="ln" style="width:120px"></div></div><span>${button}</span></div>
    <div class="r"><span>Like</span><span>Comment</span><span>Share</span></div>
    <div class="next"><div class="ln"></div><div class="ln" style="width:40%"></div></div></main>`;
    await shoot(phone, html, resolve(out, `${name}_${size.w}x${size.h}_feed${dark ? '-dark' : ''}.png`), `phone feed preview, ${dark ? 'dark' : 'light'} mode`);
  }
}

async function shoot(ctxOpts, html, file, note) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.locator('#shot').screenshot({ path: file });
  console.log(`${relative(process.cwd(), file)}  (${note})`);
  await ctx.close();
}

function esc(t) { return String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

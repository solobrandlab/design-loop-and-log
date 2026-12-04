// Capture a live page: screenshots at phone and desktop widths, its text and structure, and its
// visual identity (fonts, colors, type sizes, buttons, corner radii, shadows, CSS variables).
// Use it on your own site to seed the design system, and on references to write the bar.
//
//   npm run capture -- https://example.com
//   npm run capture -- https://example.com/pricing --name competitor-pricing
//   npm run capture -- https://example.com --widths "390,768,1440"
//
// Writes to 11_design_direction/captures/<name>/:
//   summary.md               read this first: the identity in plain tables
//   brand.json               everything measured, for the agent
//   <width>/page.png         the full page          <width>/first-screen.png   what shows before scrolling
//   <width>/text.md          the visible words      <width>/page.json          headings, buttons, links, forms
//
// Ad and analytics scripts are blocked so captures do not count as visits in anyone's ad data.
// Cookie banners are left as they are. No clicks are made.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve, join, relative } from 'node:path';
import { parseArgs, launch, contextFor, scrollThrough, slug, fail, ROOT } from './lib.mjs';

const args = parseArgs(process.argv.slice(2), ['name', 'widths', 'out']);
const [url] = args._;
if (!url || !/^https?:\/\//i.test(url)) fail('Usage: npm run capture -- https://example.com [--name label] [--widths 390,1440]');
const widths = args.one('widths', '390,1440').split(',').map(Number).sort((a, b) => a - b);
const name = args.one('name', slug(url));
const out = resolve(process.cwd(), args.one('out', resolve(ROOT, '11_design_direction/captures', name)));
const TRACKERS = /facebook\.(net|com)\/(tr|signals|en_US\/fbevents)|connect\.facebook|google-analytics\.com|googletagmanager\.com\/gtag|doubleclick\.net|hotjar\.com|clarity\.ms|analytics\.tiktok|snap\.licdn|px\.ads\.linkedin/i;

// Signs that a site showed a bot check or blocked the visit instead of its real page.
const BOT_CHECK = /verify (that )?you are (a )?human|just a moment|checking your browser|attention required|access denied|are you a robot|unusual traffic|enable javascript and cookies|request blocked|pardon our interruption/i;
let blocked = false;

const browser = await launch();
let brand = null;
try {
  for (const width of widths) {
    const dir = join(out, String(width));
    mkdirSync(dir, { recursive: true });
    const ctx = await browser.newContext(contextFor(width));
    await ctx.route('**/*', r => (TRACKERS.test(r.request().url()) ? r.abort() : r.continue()));
    const page = await ctx.newPage();
    let resp = null;
    try { resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }); }
    catch { await page.waitForTimeout(3000); }
    const seen = await page.evaluate(() => ({ title: document.title, text: (document.body?.innerText || '').slice(0, 3000) }));
    if ([401, 403, 429].includes(resp?.status()) || (seen.text.length < 1500 && BOT_CHECK.test(seen.title + ' ' + seen.text))) blocked = true;
    await page.screenshot({ path: join(dir, 'first-screen.png') });
    await scrollThrough(page, 450);
    await page.waitForTimeout(800);
    await page.screenshot({ path: join(dir, 'page.png'), fullPage: true });

    const info = await page.evaluate(() => {
      const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
      const t = e => (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 90);
      const y = e => Math.round(e.getBoundingClientRect().top + scrollY);
      return {
        title: document.title,
        description: document.querySelector('meta[name=description]')?.content || null,
        pageHeight: document.documentElement.scrollHeight,
        headings: [...document.querySelectorAll('h1,h2,h3')].filter(vis).map(h => ({ tag: h.tagName, text: t(h), size: getComputedStyle(h).fontSize, y: y(h) })),
        buttons: [...document.querySelectorAll('button,a[class*=btn],a[class*=button],[role=button],input[type=submit]')].filter(vis).map(b => ({ text: t(b) || b.value, y: y(b) })).slice(0, 40),
        links: [...document.querySelectorAll('a[href]')].filter(vis).map(a => ({ text: t(a), href: a.href })).filter(a => a.text).slice(0, 80),
        forms: [...document.querySelectorAll('form')].filter(vis).map(f => ({ y: y(f), fields: [...f.querySelectorAll('input,select,textarea')].filter(vis).map(i => i.name || i.placeholder || i.type) })),
        text: document.body.innerText,
      };
    });
    writeFileSync(join(dir, 'text.md'), `# ${info.title}\n\n${url}\n\n${info.text}\n`);
    delete info.text;
    writeFileSync(join(dir, 'page.json'), JSON.stringify(info, null, 1));

    if (width === widths[widths.length - 1]) {
      brand = await page.evaluate(() => {
        const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0; };
        const tally = (m, k, n = 1) => { if (k) m[k] = (m[k] || 0) + n; };
        const top = (m, n = 12) => Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n);
        const clear = c => /rgba\(0, 0, 0, 0\)|transparent/.test(c);
        const fonts = {}, styles = {}, text = {}, bg = {}, border = {}, radii = {}, shadows = {}, sizes = {};
        const els = [...document.querySelectorAll('body *')].filter(vis);
        for (const e of els) {
          const s = getComputedStyle(e);
          const own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join('').length;
          if (own) {
            const f = s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
            tally(fonts, f, own); tally(text, s.color, own);
            tally(sizes, Math.round(parseFloat(s.fontSize)) + 'px', own);
            tally(styles, `${f} ${s.fontWeight} ${Math.round(parseFloat(s.fontSize))}px / ${s.lineHeight}${s.textTransform !== 'none' ? ' ' + s.textTransform : ''}${s.letterSpacing !== 'normal' ? ' ls ' + s.letterSpacing : ''}`, own);
          }
          const r = e.getBoundingClientRect();
          if (!clear(s.backgroundColor)) tally(bg, s.backgroundColor, Math.min(r.width * r.height, innerWidth * innerHeight));
          if (parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none') tally(border, `${s.borderTopWidth} ${s.borderTopStyle} ${s.borderTopColor}`);
          if (s.borderRadius !== '0px') tally(radii, s.borderRadius);
          if (s.boxShadow !== 'none') tally(shadows, s.boxShadow);
        }
        const buttons = [...document.querySelectorAll('a,button,input[type=submit]')].filter(vis).filter(e => { const s = getComputedStyle(e); return !clear(s.backgroundColor) || parseFloat(s.borderTopWidth) > 0; })
          .map(e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return { text: (e.innerText || e.value || '').trim().slice(0, 40), background: s.backgroundColor, color: s.color, border: `${s.borderTopWidth} ${s.borderTopColor}`, radius: s.borderRadius, font: `${s.fontFamily.split(',')[0].replace(/["']/g, '')} ${s.fontWeight} ${s.fontSize}`, transform: s.textTransform, padding: s.padding, height: Math.round(r.height) }; })
          .filter(b => b.text).slice(0, 15);
        const vars = {};
        for (const sh of document.styleSheets) { try { for (const r of sh.cssRules) if (r.selectorText === ':root' && r.style) for (const p of r.style) if (p.startsWith('--')) vars[p] = r.style.getPropertyValue(p).trim(); } catch {} }
        const rootCs = getComputedStyle(document.documentElement);
        for (const p of rootCs) if (p.startsWith('--') && !(p in vars)) vars[p] = rootCs.getPropertyValue(p).trim();
        const imgs = [...document.images].filter(vis);
        const logo = imgs.map(i => ({ src: i.currentSrc || i.src, alt: i.alt, y: Math.round(i.getBoundingClientRect().top + scrollY), h: Math.round(i.getBoundingClientRect().height) })).filter(i => i.y < 200).sort((a, b) => a.y - b.y)[0] || null;
        const fontLinks = [...document.querySelectorAll('link[href*="font"],link[rel=icon],link[rel="shortcut icon"],link[rel=apple-touch-icon]')].map(l => l.href);
        return { fonts: top(fonts), typeStyles: top(styles, 20), typeSizes: top(sizes, 16), textColors: top(text), backgrounds: top(bg), borders: top(border, 8), radii: top(radii, 10), shadows: top(shadows, 6), buttons, cssVariables: vars, logo, fontAndIconLinks: fontLinks, ogImage: document.querySelector('meta[property="og:image"]')?.content || null, imageCount: imgs.length };
      });
      brand.url = url; brand.capturedAt = new Date().toISOString().slice(0, 10); brand.width = width;
    }
    await ctx.close();
    console.log(`${relative(process.cwd(), dir)}  (${width} wide, page ${info.pageHeight}px tall)`);
  }
} finally {
  await browser.close();
}

const toHex = c => { const m = String(c).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/); if (!m) return c; const h = '#' + [m[1], m[2], m[3]].map(v => Number(v).toString(16).padStart(2, '0')).join('').toUpperCase(); return m[4] !== undefined && m[4] !== '1' ? `${h} at ${Math.round(m[4] * 100)}%` : h; };
const rows = (pairs, f = v => v) => pairs.map(([k, n]) => `| ${f(k)} | ${Math.round(n)} |`).join('\n');
writeFileSync(join(out, 'brand.json'), JSON.stringify(brand, null, 1));
const BLOCKED_NOTE = 'This site showed a bot check or blocked the visit, so these screenshots and values are probably of that page, not the real one. Ask the person to take screenshots in their own browser and put them in 11_design_direction/screenshots/.';
writeFileSync(join(out, 'summary.md'), `# Capture: ${name}
${blocked ? `\n> **Warning:** ${BLOCKED_NOTE}\n` : ''}
${url}, captured ${brand.capturedAt} at ${brand.width} wide by \`npm run capture\`. Values come from the
page's computed styles, not from a screenshot. Full detail in \`brand.json\`; screenshots in the width folders.

## Fonts (by amount of text set in them)

| Font | Characters |
|---|---|
${rows(brand.fonts)}

Font files and icons linked: ${brand.fontAndIconLinks.length ? brand.fontAndIconLinks.map(l => '`' + l + '`').join(', ') : 'none found'}

## Type styles in use (most text first)

| Style | Characters |
|---|---|
${rows(brand.typeStyles)}

## Text colors

| Color | Characters |
|---|---|
${rows(brand.textColors, toHex)}

## Background colors (by area)

| Color | Area weight |
|---|---|
${rows(brand.backgrounds, toHex)}

## Borders, corner radii, shadows

| Border | Count |
|---|---|
${rows(brand.borders)}

| Radius | Count |
|---|---|
${rows(brand.radii)}

| Shadow | Count |
|---|---|
${rows(brand.shadows)}

## Buttons

| Text | Background | Text color | Radius | Font | Height |
|---|---|---|---|---|---|
${brand.buttons.map(b => `| ${b.text.replace(/\|/g, '/')} | ${toHex(b.background)} | ${toHex(b.color)} | ${b.radius} | ${b.font}${b.transform !== 'none' ? ' ' + b.transform : ''} | ${b.height}px |`).join('\n')}

## CSS variables on :root (${Object.keys(brand.cssVariables).length})

${Object.entries(brand.cssVariables).slice(0, 60).map(([k, v]) => `- \`${k}: ${v}\``).join('\n') || 'None. The site does not name its tokens.'}

## Logo

${brand.logo ? `\`${brand.logo.src}\` (${brand.logo.h}px tall, alt "${brand.logo.alt}")` : 'Not found near the top of the page.'}
`);
console.log(`${relative(process.cwd(), join(out, 'summary.md'))}  <- read this first`);
if (blocked) console.log(`\n  Warning: ${BLOCKED_NOTE}\n`);

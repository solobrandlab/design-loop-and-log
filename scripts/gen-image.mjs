// Optional: generate images for mockups with the OpenAI image API. Billed per image to your own
// OpenAI API account. Setup and costs: playbooks/images.md.
//
//   npm run image -- --test                                   (cheap check that the key works)
//   npm run image -- --list-models                            (image models on your account, newest first)
//   npm run image -- hero "a ceramic mug on an oak table, morning light"
//   npm run image -- hero "..." --quality low --size 1024x1024
//   npm run image -- team "..." --style people                (uses image_style/people/)
//   npm run image -- hero "..." --ref 12_design/references/mood.png
//
// Consistency: if 11_design_direction/image_style/style-lock.md exists, its text goes in front of
// every prompt. If anchor.png or ref-*.png sit beside it, they are sent as reference images.
// Output: 11_design_direction/generated_images/<name>.png plus <name>.txt (prompt, model, settings).
// Never overwrites: a second "hero" becomes hero-2.png.
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { resolve, join, relative, basename, extname } from 'node:path';
import { parseArgs, loadEnv, fail, ROOT } from './lib.mjs';

const args = parseArgs(process.argv.slice(2), ['style', 'size', 'quality', 'ref', 'model', 'out']);
loadEnv();
const KEY = process.env.OPENAI_API_KEY;
if (!KEY) fail('No OpenAI key found. Image generation is optional; to turn it on, follow playbooks/images.md.\n  (The key goes in the .env file in this folder, never in a chat.)');
const API = 'https://api.openai.com/v1';
const headers = { Authorization: `Bearer ${KEY}` };

async function explain(res) {
  let body = '';
  try { body = await res.text(); } catch {}
  let msg = body;
  try { msg = JSON.parse(body).error?.message || body; } catch {}
  if (res.status === 401) return 'OpenAI did not accept the key. Check that the whole key is pasted into .env after OPENAI_API_KEY= with no spaces.';
  if (res.status === 429 || /quota|billing/i.test(msg)) return `OpenAI says: ${msg}\n  Usually this means the API account has no credit. Add a payment method at https://platform.openai.com/settings/organization/billing`;
  if (res.status === 403 && /verif/i.test(msg)) return `OpenAI says: ${msg}\n  Some image models need the organisation to be verified: https://platform.openai.com/settings/organization/general`;
  if (/model/i.test(msg)) return `OpenAI says: ${msg}\n  Run: npm run image -- --list-models   and put one of those names in .env as IMAGE_MODEL=`;
  return `OpenAI error ${res.status}: ${msg}`;
}

async function imageModels() {
  const res = await fetch(`${API}/models`, { headers });
  if (!res.ok) fail(await explain(res));
  const { data } = await res.json();
  return data.filter(m => /image/i.test(m.id) && !/dall-e/i.test(m.id)).sort((a, b) => b.created - a.created);
}

if (args['list-models']) {
  const models = await imageModels();
  if (!models.length) fail('No image models are available on this account.');
  console.log('\nImage models on your account, newest first:\n');
  for (const m of models) console.log(`  ${m.id.padEnd(32)} added ${new Date(m.created * 1000).toISOString().slice(0, 10)}`);
  console.log('\nLeave IMAGE_MODEL blank in .env to always use the newest, or set it to one of these.\n');
  process.exit(0);
}

let model = args.one('model', process.env.IMAGE_MODEL);
if (!model) {
  const models = await imageModels();
  if (!models.length) fail('No image models are available on this account.');
  model = models[0].id;
}

let [name, ...words] = args._;
let prompt = words.join(' ');
let quality = args.one('quality', 'high');
let size = args.one('size', '1536x1024');
if (args.test) { name = 'test'; prompt = 'A plain white ceramic mug on a wooden table, soft daylight. Photograph.'; quality = 'low'; size = '1024x1024'; }
if (!name || !prompt) fail('Usage: npm run image -- <name> "<what the image shows>" [--quality low|medium|high] [--size 1536x1024|1024x1024|1024x1536|auto] [--style name] [--ref file]');

const style = args.one('style');
const styleDir = resolve(ROOT, '11_design_direction/image_style', style || '');
if (style && !existsSync(styleDir)) fail(`No style folder at ${relative(ROOT, styleDir)}. Create it with a style-lock.md inside.`);
const lockFile = join(styleDir, 'style-lock.md');
const lock = existsSync(lockFile) && !args.test ? readFileSync(lockFile, 'utf8').replace(/<!--[\s\S]*?-->/g, '').trim() : '';
const refs = args.test ? [] : [
  ...(existsSync(styleDir) ? readdirSync(styleDir).filter(f => /^(anchor|ref-\d+)\.(png|jpe?g|webp)$/i.test(f)).sort().map(f => join(styleDir, f)) : []),
  ...args.all('ref').map(f => resolve(process.cwd(), f)),
];
for (const r of refs) if (!existsSync(r)) fail(`Reference image not found: ${r}`);
const fullPrompt = lock ? `${lock}\n\n${prompt}` : prompt;

console.log(`Generating "${name}" with ${model}, ${quality} quality, ${size}${lock ? ', style lock on' : ''}${refs.length ? `, ${refs.length} reference image(s)` : ''}...`);
let res;
if (refs.length) {
  const form = new FormData();
  form.append('model', model); form.append('prompt', fullPrompt); form.append('size', size); form.append('quality', quality);
  const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };
  for (const r of refs) form.append('image[]', new Blob([readFileSync(r)], { type: mime[extname(r).toLowerCase()] }), basename(r));
  res = await fetch(`${API}/images/edits`, { method: 'POST', headers, body: form });
} else {
  res = await fetch(`${API}/images/generations`, { method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ model, prompt: fullPrompt, size, quality, n: 1 }) });
}
if (!res.ok) fail(await explain(res));
const item = (await res.json()).data?.[0];
let bytes;
if (item?.b64_json) bytes = Buffer.from(item.b64_json, 'base64');
else if (item?.url) bytes = Buffer.from(await (await fetch(item.url)).arrayBuffer());
else fail('OpenAI returned no image.');

const outDir = resolve(process.cwd(), args.one('out', resolve(ROOT, '11_design_direction/generated_images')));
mkdirSync(outDir, { recursive: true });
let file = join(outDir, `${name}.png`);
for (let i = 2; existsSync(file); i++) file = join(outDir, `${name}-${i}.png`);
writeFileSync(file, bytes);
writeFileSync(file.replace(/\.png$/, '.txt'), `Model: ${model}\nQuality: ${quality}\nSize: ${size}\nStyle: ${style || 'default'}${lock ? ' (style lock on)' : ''}\nReferences: ${refs.map(r => relative(ROOT, r)).join(', ') || 'none'}\nMade: ${new Date().toISOString().slice(0, 16).replace('T', ' ')}\n\nPrompt:\n${prompt}\n`);
console.log(`Saved ${relative(process.cwd(), file)}`);

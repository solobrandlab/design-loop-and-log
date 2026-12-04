// Serve this folder at http://127.0.0.1:8765 so designs can be opened in any browser or on a phone
// on the same Wi-Fi (start with --lan for that). Stop with Ctrl+C.
//
//   npm run serve
//   npm run serve -- --port 9000
//   npm run serve -- --lan          (also reachable from other devices on your network)
import { createServer } from 'node:http';
import { createReadStream, existsSync, readdirSync, statSync } from 'node:fs';
import { resolve, extname, sep, join } from 'node:path';
import { networkInterfaces } from 'node:os';
import { parseArgs, ROOT } from './lib.mjs';

const args = parseArgs(process.argv.slice(2), ['port']);
const port = Number(args.one('port', 8765));
const host = args.lan ? '0.0.0.0' : '127.0.0.1';
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.md': 'text/plain', '.txt': 'text/plain', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff': 'font/woff', '.woff2': 'font/woff2' };

createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = resolve(ROOT, '.' + p);
  if (!file.startsWith(ROOT + sep) && file !== ROOT) { res.writeHead(403).end('Forbidden'); return; }
  // Hidden files and folders (.env keys, .git history) are never served.
  if (p.split('/').some(s => s.startsWith('.'))) { res.writeHead(403).end('Forbidden'); return; }
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!existsSync(join(file, 'index.html'))) {
      // No index page: list the folder so designs can be clicked through (the root opens here).
      const base = p.endsWith('/') ? p : p + '/';
      const items = readdirSync(file, { withFileTypes: true })
        .filter(d => !d.name.startsWith('.') && d.name !== 'node_modules')
        .sort((a, b) => (b.isDirectory() - a.isDirectory()) || a.name.localeCompare(b.name))
        .map(d => { const n = d.name + (d.isDirectory() ? '/' : ''); return `<li><a href="${encodeURI(base + n)}">${n.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</a></li>`; });
      const up = base === '/' ? '' : '<li><a href="../">../</a></li>';
      const tip = base === '/' ? '<p>Sample page: <a href="/12_design/specimen.html">12_design/specimen.html</a></p>' : '';
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
      res.end(`<!doctype html><meta charset="utf-8"><title>${base}</title><body style="font:16px/1.6 system-ui;margin:2rem"><h1 style="font-size:1.25rem">${base}</h1>${tip}<ul>${up}${items.join('')}</ul>`);
      return;
    }
    file = join(file, 'index.html');
  }
  if (!existsSync(file)) { res.writeHead(404, { 'content-type': 'text/plain' }).end(`Not found: ${p}`); return; }
  res.writeHead(200, { 'content-type': (TYPES[extname(file).toLowerCase()] || 'application/octet-stream') + '; charset=utf-8', 'cache-control': 'no-store' });
  createReadStream(file).pipe(res);
}).listen(port, host, () => {
  console.log(`Serving this project at http://127.0.0.1:${port}/`);
  console.log(`  Sample page: http://127.0.0.1:${port}/12_design/specimen.html`);
  if (args.lan) for (const list of Object.values(networkInterfaces())) for (const n of list) if (n.family === 'IPv4' && !n.internal) console.log(`  On your phone (same Wi-Fi): http://${n.address}:${port}/12_design/specimen.html`);
  console.log('Stop with Ctrl+C.');
});

// Local preview of dist/ with the same group-invite rule as vercel.json. Forms are not sent from here.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = path.join(import.meta.dirname, 'dist'), port = process.env.PORT || 4173;
const type = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', json: 'application/json', webmanifest: 'application/manifest+json', xml: 'application/xml', txt: 'text/plain' };
http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (p.startsWith('/api/')) { r.writeHead(503, { 'content-type': 'application/json' }); return r.end('{"success":false,"message":"Not sent: local preview"}'); }
  if (p.startsWith('/group/join/')) p = '/group/join/';
  let f = path.join(root, p); if (!f.startsWith(root)) f = root;
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  const ok = fs.existsSync(f); if (!ok) f = path.join(root, '404.html');
  r.writeHead(ok ? 200 : 404, { 'content-type': type[f.split('.').pop()] || 'application/json', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(r);
}).listen(port, () => console.log(`http://localhost:${port}`));

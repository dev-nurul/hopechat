// Builds the site into dist/. No packages needed: `npm run build`.
import fs from 'node:fs'; import path from 'node:path';
import { SITE, PLAY, APP_STORE } from './site/config.mjs';
import { landing } from './site/landing.mjs';
import { docs, solo, DOC_PATHS } from './site/pages.mjs';

const out = new URL('./dist/', import.meta.url).pathname;
fs.cpSync(new URL('./static/', import.meta.url).pathname, out, { recursive: true, filter: f => !f.endsWith('.DS_Store') });
const write = (p, s) => { const f = path.join(out, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const body = s => s.replace('<body ', `<body data-play="${PLAY}" data-ios="${APP_STORE}" `);

for (const lang of ['en', 'bn']) {
  const dir = lang === 'bn' ? 'bn/' : '';
  write(`${dir}index.html`, body(landing(lang)));
  for (const [p, html] of docs(lang)) write(`${dir}${p}/index.html`, body(html));
}
for (const [p, html] of solo()) write(p, body(html));
const urls = ['', ...DOC_PATHS].flatMap(p => ['/', '/bn/'].map(l => `${SITE}${l}${p ? `${p}/` : ''}`));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${u}</loc></url>`).join('')}</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`dist/ ready: ${urls.length} pages`);

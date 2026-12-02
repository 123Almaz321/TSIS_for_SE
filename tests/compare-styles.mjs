import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';
const D = process.argv[2], OUT = process.argv[3];
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const s = createServer((q, r) => { let p = q.url.split('?')[0]; if (p.endsWith('/')) p += 'index.html'; const f = join(D, p); if (!existsSync(f)) { r.writeHead(404, {'Content-Type': T['.html']}); return r.end(readFileSync(join(D,'404.html'))); } r.writeHead(200, { 'Content-Type': T[extname(f)] }); r.end(readFileSync(f)); }).listen(8793);
const b = await chromium.launch({ args: ['--no-sandbox'] });
const snap = {};
const pages = ['/404.html', '/index.html?choose', ...['kk','ru','en'].flatMap(l => ['index','education','projects','about','contact'].map(p => `/${l}/${p}.html`))];
for (const scheme of ['light', 'dark']) for (const w of [375, 800, 1280]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  for (const u of pages) {
    await p.goto('http://127.0.0.1:8793' + u);
    if (u.includes('contact')) { await p.click('#contact-form button[type=submit]'); await p.mouse.move(0, 0); }
    snap[`${scheme}|${w}|${u}`] = await p.evaluate(() => {
      const props = ['display','position','color','background-color','font-size','font-weight','padding-top','padding-left','margin-top','margin-bottom','border-top-color','border-top-width','border-radius','width','height','opacity','white-space','outline-style','grid-template-columns','gap','flex-direction','visibility','clip'];
      return [...document.querySelectorAll('body *')].map((el) => { const cs = getComputedStyle(el); return el.tagName + ':' + props.map((k) => cs.getPropertyValue(k)).join(';'); });
    });
  }
  await ctx.close();
}
await b.close(); s.close();
writeFileSync(OUT, JSON.stringify(snap));
console.log('snapshot', Object.keys(snap).length, 'page states,', Object.values(snap).reduce((n, a) => n + a.length, 0), 'elements');

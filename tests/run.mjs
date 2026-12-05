import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, extname, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const out = join(root, 'docs', 'evidence', 'tests');
mkdirSync(join(out, 'screenshots'), { recursive: true });
const config = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const content = Object.fromEntries(config.languages.map((l) => [l, JSON.parse(readFileSync(join(root, 'content', `${l}.json`), 'utf8'))]));
const LANGS = config.languages;
const PAGES = config.pages;
const file = (p) => `${p}.html`;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8' };

const server = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = join(dist, p);
  if (!f.startsWith(dist) || !existsSync(f) || statSync(f).isDirectory()) {
    res.writeHead(404, { 'Content-Type': TYPES['.html'] });
    return res.end(readFileSync(join(dist, '404.html')));
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' });
  res.end(readFileSync(f));
}).listen(8791, '127.0.0.1');
const BASE = 'http://127.0.0.1:8791';

const engines = [
  ['chromium', chromium],
  ['firefox', firefox],
  ['webkit', webkit],
].filter(([, t]) => existsSync(t.executablePath()));
const skipped = ['chromium', 'firefox', 'webkit'].filter((n) => !engines.find(([e]) => e === n));

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

const tests = [];
const test = (id, title, ac, fn) => tests.push({ id, title, ac, fn });

test('T01', 'Navigation: every nav link opens the right page and marks it current', 'AC-01, FR-01, NFR-02', async ({ page }) => {
  for (const l of LANGS) {
    for (const from of PAGES) {
      await page.goto(`${BASE}/${l}/${file(from)}`);
      for (const to of PAGES) {
        const href = await page.locator(`.nav-list a:has-text("${content[l].nav[to]}")`).first().getAttribute('href');
        assert(href === file(to), `${l}/${from}: link to ${to} is ${href}`);
      }
      const current = await page.locator('.nav-list a[aria-current="page"]').textContent();
      assert(current.trim() === content[l].nav[from], `${l}/${from}: aria-current on "${current}"`);
    }
    await page.goto(`${BASE}/${l}/index.html`);
    for (const to of PAGES.slice(1)) {
      await page.locator(`.nav-list a[href="${file(to)}"]`).click();
      await page.waitForURL(`**/${l}/${file(to)}`);
      await page.goBack();
    }
  }
});

test('T02', 'Home: name, university, major and goal visible on the first screen (1280 and 375 px)', 'AC-01, US-01', async ({ browser }) => {
  for (const [w, h] of [[1280, 800], [375, 667]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    for (const l of LANGS) {
      await page.goto(`${BASE}/${l}/`);
      for (const sel of ['h1', '.lead', '.hero > p:not(.eyebrow):not(.lead):not(.actions)']) {
        const box = await page.locator(sel).first().boundingBox();
        assert(box && box.y + Math.min(box.height, 40) <= h, `${l} ${w}px: ${sel} not on first screen (y=${box && box.y})`);
      }
      const lead = await page.locator('.lead').innerText();
      assert(/KBTU|КБТУ|ҚБТУ/.test(lead), `${l}: university missing in lead`);
    }
    await page.close();
  }
});

test('T03', 'Language switcher keeps the same page and changes lang, navigation and headings', 'AC-02, FR-02, US-02', async ({ page }) => {
  for (const pg of PAGES) {
    for (const from of LANGS) {
      for (const to of LANGS.filter((x) => x !== from)) {
        await page.goto(`${BASE}/${from}/${file(pg)}`);
        await page.locator(`.lang-switch a[data-lang="${to}"]`).click();
        await page.waitForURL(`**/${to}/${file(pg)}`);
        const lang = await page.getAttribute('html', 'lang');
        assert(lang === to, `${from}->${to} ${pg}: html lang=${lang}`);
        const nav = await page.locator('.nav-list a').first().textContent();
        assert(nav.trim() === content[to].nav.index, `${to} ${pg}: nav label "${nav}"`);
      }
    }
  }
});

test('T04', 'Metadata: translated title and description, UTF-8, hreflang alternates on every page', 'AC-02, NFR-07', async ({ page }) => {
  for (const l of LANGS) {
    for (const pg of PAGES) {
      await page.goto(`${BASE}/${l}/${file(pg)}`);
      const title = await page.title();
      assert(title === content[l][pg].title, `${l}/${pg}: title "${title}"`);
      const desc = await page.getAttribute('meta[name="description"]', 'content');
      assert(desc === content[l][pg].description, `${l}/${pg}: description mismatch`);
      const charset = await page.locator('meta[charset]').getAttribute('charset');
      assert(charset.toLowerCase() === 'utf-8', `${l}/${pg}: charset ${charset}`);
      const alts = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) => els.map((e) => e.getAttribute('hreflang')).sort().join(','));
      assert(alts === 'en,kk,ru,x-default', `${l}/${pg}: hreflang ${alts}`);
    }
  }
  await page.goto(`${BASE}/kk/education.html`);
  const kk = await page.locator('main').innerText();
  assert(/[әғқңөұүһі]/.test(kk), 'Kazakh-specific letters not rendered on kk page');
});

test('T05', 'Language memory and browser-language fallback on the root address', 'AC-03, FR-03', async ({ browser }) => {
  const ctx = await browser.newContext({ locale: 'en-US' });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/en/about.html`);
  await page.locator('.lang-switch a[data-lang="kk"]').click();
  await page.waitForURL('**/kk/about.html');
  await page.goto(`${BASE}/`);
  await page.waitForURL('**/kk/');
  await ctx.close();
  for (const [locale, expect] of [['ru-RU', 'ru'], ['kk-KZ', 'kk'], ['de-DE', 'en']]) {
    const c = await browser.newContext({ locale });
    const p = await c.newPage();
    await p.goto(`${BASE}/`);
    await p.waitForURL(`**/${expect}/`);
    await c.close();
  }
});

test('T06', 'Education: KBTU, major, Lyceum No. 166 and at least 7 completed subjects in every language', 'AC-04, FR-04, FR-05', async ({ page }) => {
  for (const l of LANGS) {
    await page.goto(`${BASE}/${l}/education.html`);
    const text = await page.locator('main').innerText();
    assert(/KBTU|КБТУ|ҚБТУ/.test(text), `${l}: KBTU missing`);
    assert(/166/.test(text), `${l}: Lyceum 166 missing`);
    const names = await page.locator('#subjects-title + .cards h3').allTextContents();
    const count = names.reduce((n, s) => n + (/(and|и|және) (2|II)(\s|$)/.test(s) ? 2 : 1), 0);
    assert(count >= 7, `${l}: only ${count} subjects`);
  }
});

test('T07', 'Projects: technologies and status on every card; external links are safe', 'AC-05, FR-06', async ({ page }) => {
  for (const l of LANGS) {
    await page.goto(`${BASE}/${l}/projects.html`);
    const cards = page.locator('.project');
    const n = await cards.count();
    assert(n === 4, `${l}: ${n} project cards`);
    for (let i = 0; i < n; i++) {
      assert((await cards.nth(i).locator('.tags li').count()) > 0, `${l}: card ${i} has no technologies`);
      assert((await cards.nth(i).locator('dd').last().innerText()).trim().length > 0, `${l}: card ${i} has no status`);
    }
    const ext = await page.locator('a[target="_blank"]').evaluateAll((els) => els.map((e) => [e.href, e.rel]));
    for (const [href, rel] of ext) {
      assert(href.startsWith('https://github.com/123Almaz321'), `${l}: unexpected external link ${href}`);
      assert(rel.includes('noopener') && rel.includes('noreferrer'), `${l}: ${href} without noopener`);
    }
  }
});

test('T08', 'Links and assets: every internal link, stylesheet, script and icon on all pages resolves', 'AC-05, Definition of done', async ({ page }) => {
  const pages = ['/', '/404.html', ...LANGS.flatMap((l) => PAGES.map((p) => `/${l}/${file(p)}`))];
  const seen = new Set();
  for (const u of pages) {
    const resp = await page.goto(`${BASE}${u}?choose`);
    assert(resp.status() === (u === '/404.html' ? 200 : 200), `${u}: status ${resp.status()}`);
    const refs = await page.evaluate(() =>
      [...document.querySelectorAll('a[href], link[href], script[src]')].map((e) => e.href || e.src)
    );
    for (const r of refs) {
      const url = new URL(r);
      if (url.origin !== new URL(page.url()).origin) continue;
      const key = url.pathname;
      if (seen.has(key)) continue;
      seen.add(key);
      const f = join(dist, key.endsWith('/') ? `${key}index.html` : key);
      assert(existsSync(f), `${u}: broken internal reference ${key}`);
    }
  }
  assert(seen.size >= 20, `only ${seen.size} internal references checked`);
});

test('T09', 'Contact form: empty, invalid email and short message show errors in the page language', 'AC-06, FR-09, NFR-03', async ({ page }) => {
  for (const l of LANGS) {
    const e = content[l].contact.errors;
    await page.goto(`${BASE}/${l}/contact.html`);
    await page.click('#contact-form button[type="submit"]');
    assert((await page.innerText('#name-error')) === e.nameRequired, `${l}: name error`);
    assert((await page.innerText('#email-error')) === e.emailRequired, `${l}: email error`);
    assert((await page.innerText('#message-error')) === e.messageRequired, `${l}: message error`);
    assert((await page.getAttribute('#name', 'aria-invalid')) === 'true', `${l}: aria-invalid missing`);
    assert((await page.evaluate(() => document.activeElement.id)) === 'name', `${l}: focus not on first invalid field`);
    assert((await page.innerText('.form-summary')) === e.summary, `${l}: summary`);
    await page.fill('#name', 'Test');
    await page.fill('#email', 'not-an-email');
    await page.fill('#message', 'short');
    await page.click('#contact-form button[type="submit"]');
    assert((await page.innerText('#email-error')) === e.emailInvalid, `${l}: invalid email message`);
    assert((await page.innerText('#message-error')) === e.messageShort, `${l}: short message`);
    assert(await page.locator('#name-error').isHidden(), `${l}: valid name still shows error`);
    assert((await page.getAttribute('#contact-form', 'data-last-mailto')) === null, `${l}: mailto opened despite errors`);
  }
});

test('T10', 'Contact form: valid input prepares a mailto message to the university email', 'AC-07, FR-09', async ({ page }) => {
  for (const l of LANGS) {
    await page.goto(`${BASE}/${l}/contact.html`);
    await page.fill('#name', 'Айгерім Тест');
    await page.fill('#email', 'friend@example.com');
    await page.fill('#message', 'Сәлем! This is a test message.');
    const href = await page.evaluate(() => new Promise((resolve) => {
      const form = document.getElementById('contact-form');
      const obs = new MutationObserver(() => {
        const v = form.getAttribute('data-last-mailto');
        if (v) resolve(v);
      });
      obs.observe(form, { attributes: true });
      form.requestSubmit();
      setTimeout(() => resolve(form.getAttribute('data-last-mailto')), 1500);
    }));
    assert(href && href.startsWith(`mailto:${config.email}?subject=`), `${l}: mailto ${href}`);
    const body = decodeURIComponent(href.split('&body=')[1]);
    assert(body.includes('friend@example.com') && body.includes('Сәлем!'), `${l}: body does not contain the input`);
    assert((await page.innerText('.form-status')) === content[l].contact.success, `${l}: success message`);
  }
});

test('T11', 'Responsive: no horizontal scroll at 375/768/1280 px; mobile menu opens and closes', 'AC-08, NFR-01, US-06', async ({ browser }) => {
  for (const w of [375, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    for (const l of LANGS) {
      for (const pg of PAGES) {
        await page.goto(`${BASE}/${l}/${file(pg)}`);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        assert(over <= 0, `${l}/${pg} at ${w}px: horizontal overflow ${over}px`);
      }
    }
    await page.goto(`${BASE}/ru/education.html`);
    const toggle = page.locator('.menu-toggle');
    if (w < 760) {
      assert(await toggle.isVisible(), `${w}px: menu button hidden`);
      assert(await page.locator('.lang-switch').isVisible(), `${w}px: language switcher hidden behind the menu (RV-09)`);
      assert(await page.locator('.nav-list').isHidden(), `${w}px: nav visible before opening`);
      await toggle.click();
      assert(await page.locator('.nav-list').isVisible(), `${w}px: nav did not open`);
      assert((await toggle.getAttribute('aria-expanded')) === 'true', `${w}px: aria-expanded not true`);
      await page.keyboard.press('Escape');
      assert(await page.locator('.nav-list').isHidden(), `${w}px: Escape did not close menu`);
    } else {
      assert(await toggle.isHidden(), `${w}px: menu button visible on wide screen`);
      assert(await page.locator('.nav-list').isVisible(), `${w}px: nav hidden on wide screen`);
    }
    await page.screenshot({ path: join(out, 'screenshots', `responsive-${w}.png`), fullPage: false });
    await page.close();
  }
});

test('T12', 'Accessibility basics: lang, one h1, labelled fields, hidden decorative SVG, skip link first, visible focus', 'AC-09, NFR-03, US-07', async ({ page }) => {
  for (const l of LANGS) {
    for (const pg of PAGES) {
      await page.goto(`${BASE}/${l}/${file(pg)}`);
      assert((await page.getAttribute('html', 'lang')) === l, `${l}/${pg}: lang`);
      assert((await page.locator('h1').count()) === 1, `${l}/${pg}: h1 count`);
      assert((await page.locator('main#main').count()) === 1, `${l}/${pg}: main landmark`);
      const unlabeled = await page.evaluate(() =>
        [...document.querySelectorAll('input, textarea, select')].filter((el) => !document.querySelector(`label[for="${el.id}"]`)).length
      );
      assert(unlabeled === 0, `${l}/${pg}: ${unlabeled} unlabelled fields`);
      const svgs = await page.evaluate(() => [...document.querySelectorAll('svg')].filter((s) => s.getAttribute('aria-hidden') !== 'true').length);
      assert(svgs === 0, `${l}/${pg}: ${svgs} SVG without aria-hidden`);
      const imgs = await page.evaluate(() => [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length);
      assert(imgs === 0, `${l}/${pg}: img without alt`);
      const heads = await page.evaluate(() => [...document.querySelectorAll('h1,h2,h3')].map((h) => Number(h.tagName[1])));
      for (let i = 1; i < heads.length; i++) assert(heads[i] - heads[i - 1] <= 1, `${l}/${pg}: heading level jumps ${heads[i - 1]}→${heads[i]}`);
    }
    await page.goto(`${BASE}/${l}/index.html`);
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => ({ cls: document.activeElement.className, top: document.activeElement.getBoundingClientRect().top }));
    assert(first.cls === 'skip-link' && first.top >= 0, `${l}: first Tab is not a visible skip link`);
    await page.keyboard.press('Enter');
    assert((await page.evaluate(() => location.hash)) === '#main', `${l}: skip link does not jump to main`);
    await page.keyboard.press('Tab');
    const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
    assert(outline !== 'none', `${l}: no visible focus outline`);
  }
});

test('T13', 'Contrast: body text, muted text, links and buttons reach WCAG AA 4.5:1 in light and dark mode', 'AC-09, NFR-03', async ({ browser }) => {
  for (const scheme of ['light', 'dark']) {
    const page = await browser.newPage({ colorScheme: scheme });
    await page.goto(`${BASE}/en/projects.html`);
    const results = await page.evaluate(() => {
      const parse = (c) => c.match(/[\d.]+/g).slice(0, 3).map(Number);
      const lum = ([r, g, b]) => {
        const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
      const bgOf = (el) => {
        while (el) {
          const c = getComputedStyle(el).backgroundColor;
          if (c && !c.endsWith(', 0)') && c !== 'transparent') return parse(c);
          el = el.parentElement;
        }
        return [255, 255, 255];
      };
      return ['body', '.lead', '.facts dt', '.tags li', 'a', '.site-footer p'].map((sel) => {
        const el = document.querySelector(sel);
        return [sel, ratio(parse(getComputedStyle(el).color), bgOf(el))];
      });
    });
    for (const [sel, r] of results) assert(r >= 4.5, `${scheme}: ${sel} contrast ${r.toFixed(2)}`);
    await page.close();
  }
});

test('T14', '404: unknown address shows the 404 page with links to the three home pages', 'FR-11', async ({ page }) => {
  const resp = await page.goto(`${BASE}/kk/no-such-page.html`);
  assert(resp.status() === 404, `status ${resp.status()}`);
  assert((await page.locator('h1').innerText()) === '404', '404 heading missing');
  for (const l of LANGS) {
    const href = await page.locator(`a[data-lang="${l}"]`).getAttribute('href');
    assert(href === `/${l}/`, `404 link for ${l}: ${href}`);
  }
  assert((await page.evaluate(() => getComputedStyle(document.body).fontFamily)).length > 0 && (await page.evaluate(() => document.styleSheets.length)) === 1, '404 stylesheet not loaded from nested path');
});

test('T15', 'Privacy and CSP: CSP meta on every page, no external requests, no cookies, only "lang" in storage', 'AC-10, NFR-04, NFR-05', async ({ browser }) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const external = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (!['127.0.0.1'].includes(u.hostname) && u.protocol.startsWith('http')) external.push(r.url()); });
  for (const l of LANGS) {
    for (const pg of PAGES) {
      await page.goto(`${BASE}/${l}/${file(pg)}`);
      const csp = await page.getAttribute('meta[http-equiv="Content-Security-Policy"]', 'content');
      assert(csp && csp.includes("default-src 'self'") && csp.includes("script-src 'self'") && !csp.includes('unsafe'), `${l}/${pg}: CSP ${csp}`);
      assert((await page.locator('script:not([src])').count()) === 0, `${l}/${pg}: inline script`);
      assert((await page.locator('[style]').count()) === 0, `${l}/${pg}: inline style attribute`);
    }
  }
  assert(external.length === 0, `external requests: ${external.join(', ')}`);
  assert((await ctx.cookies()).length === 0, 'cookies were set');
  const keys = await page.evaluate(() => Object.keys(localStorage));
  assert(keys.length === 1 && keys[0] === 'lang', `localStorage keys: ${keys}`);
  const ht = readFileSync(join(dist, '.htaccess'), 'utf8');
  for (const need of ['X-Forwarded-Proto', 'R=301', 'ErrorDocument 404', 'Content-Security-Policy', 'X-Content-Type-Options', 'Options -Indexes']) {
    assert(ht.includes(need), `.htaccess misses ${need}`);
  }
  await ctx.close();
});

test('T16', 'Content quality: same keys in kk/ru/en, no empty strings, no placeholder text, no private identifiers', 'NFR-07, Task 04', async () => {
  const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? flat(v, `${p}${k}.`) : [[`${p}${k}`, v]]));
  const en = flat(content.en).map(([k]) => k).join('|');
  for (const l of LANGS) {
    const f = flat(content[l]);
    assert(f.map(([k]) => k).join('|') === en, `${l}: keys differ from en`);
    const empty = f.filter(([, v]) => typeof v === 'string' && !v.trim());
    assert(empty.length === 0, `${l}: empty strings ${empty.map(([k]) => k)}`);
  }
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
  for (const f of walk(dist).filter((f) => /\.(html|js|css)$/.test(f))) {
    const t = readFileSync(f, 'utf8').split(new URL(config.url).host).join('SITE-HOST');
    assert(!/lorem|ipsum|TODO|FIXME|placeholder text|example\.org/i.test(t), `${relative(dist, f)}: placeholder text`);
    assert(!/24B031055|\+7\s?\(?7\d{2}|almazkurakov@gmail/i.test(t), `${relative(dist, f)}: private identifier`);
  }
});

test('T17', 'Graceful failure: without JavaScript all pages, navigation and the language chooser still work', 'NFR-01, NFR-05', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`);
  assert((await page.locator('.chooser-list a').count()) === 3, 'root chooser links missing without JS');
  await page.goto(`${BASE}/ru/projects.html`);
  assert(await page.locator('.nav-list').isVisible(), 'navigation hidden without JS');
  assert(await page.locator('.project').first().isVisible(), 'content hidden without JS');
  await ctx.close();
});

test('T18', 'Motion and print: reduced motion shows content immediately; print shows all content (regression D-01)', 'NFR-03, D-01', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 375, height: 700 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/en/projects.html`);
  const op = await page.locator('.project').last().evaluate((e) => getComputedStyle(e).opacity);
  assert(op === '1', `reduced motion: last card opacity ${op}`);
  await ctx.close();
  const p2 = await browser.newPage({ viewport: { width: 375, height: 700 } });
  await p2.goto(`${BASE}/en/projects.html`);
  await p2.emulateMedia({ media: 'print' });
  const op2 = await p2.locator('.project').last().evaluate((e) => getComputedStyle(e).opacity);
  assert(op2 === '1', `print: last card opacity ${op2}`);
  await p2.close();
});

const results = [];
for (const [name, type] of engines) {
  const browser = await type.launch({ args: ['--no-sandbox'] });
  for (const t of tests) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    const start = Date.now();
    let status = 'PASS';
    let error = '';
    try {
      await t.fn({ browser, page, context });
    } catch (e) {
      status = 'FAIL';
      error = String(e.message).split('\n')[0];
    }
    results.push({ engine: name, id: t.id, title: t.title, ac: t.ac, status, error, ms: Date.now() - start });
    console.log(`${status}  ${name}  ${t.id}  ${t.title}${error ? `\n      → ${error}` : ''}`);
    await context.close();
  }
  await browser.close();
}
server.close();

const passed = results.filter((r) => r.status === 'PASS').length;
const summary = `${passed}/${results.length} passed · engines run: ${engines.map(([n]) => n).join(', ') || 'none'} · not run: ${skipped.join(', ') || 'none'} (browser not installed)`;
console.log(`\n${summary}`);
writeFileSync(join(out, 'results.json'), JSON.stringify({ date: new Date().toISOString(), summary, results }, null, 2));
process.exitCode = passed === results.length ? 0 : 1;

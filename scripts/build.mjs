import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const dist = join(root, 'dist');
const asset = (p) => `${p}?v=${createHash('sha256').update(readFileSync(join(root, 'src', p))).digest('hex').slice(0, 8)}`;
const content = Object.fromEntries(
  config.languages.map((l) => [l, JSON.parse(readFileSync(join(root, 'content', `${l}.json`), 'utf8'))])
);

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const file = (page) => `${page}.html`;
const pageUrl = (lang, page) => `${config.url}/${lang}/${page === 'index' ? '' : file(page)}`;

const logo = `<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><rect width="40" height="40" rx="10"/><text x="20" y="26" text-anchor="middle">AK</text></svg>`;
const extIcon = `<svg class="ext" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M9 2h5v5M14 2 7 9M12 9v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4"/></svg>`;

const langAttrs = (l) => `hreflang="${l}" lang="${l}" data-lang="${l}"`;
const alternatesFor = (page) => config.languages.map((l) => [l, pageUrl(l, page)]);
const cardList = (items, cls, inner) =>
  `<ul class="${cls}" role="list">${items.map((i) => `<li class="card reveal">${inner(i)}</li>`).join('')}</ul>`;

function external(href, text, c) {
  return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(text)}${extIcon}<span class="visually-hidden"> (${esc(c.site.external)})</span></a>`;
}

function header(lang, page) {
  const c = content[lang];
  const nav = config.pages
    .map((p) => `<li><a href="${file(p)}"${p === page ? ' aria-current="page"' : ''}>${esc(c.nav[p])}</a></li>`)
    .join('');
  const langs = config.languages
    .map((l) => {
      const o = content[l];
      const current = l === lang ? ' aria-current="true"' : '';
      return `<li><a href="../${l}/${file(page)}" ${langAttrs(l)}${current}><span aria-hidden="true">${o.label}</span><span class="visually-hidden">${esc(o.native)}</span></a></li>`;
    })
    .join('');
  return `<a class="skip-link" href="#main">${esc(c.site.skip)}</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="index.html">${logo}<span>${esc(c.site.owner)}</span></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">${esc(c.site.menu)}</button>
    <div class="nav-wrap" id="site-nav">
      <nav aria-label="${esc(c.site.navLabel)}"><ul class="nav-list">${nav}</ul></nav>
    </div>
    <nav class="lang-switch" aria-label="${esc(c.site.langLabel)}"><ul>${langs}</ul></nav>
  </div>
</header>`;
}

function footer(lang, page) {
  const c = content[lang];
  const langs = config.languages
    .map((l) => `<a href="../${l}/${file(page)}" ${langAttrs(l)}>${esc(content[l].native)}</a>`)
    .join(' · ');
  return `<footer class="site-footer">
  <div class="container footer-inner">
    <p>© 2026 ${esc(c.site.footer)} · ${esc(c.site.updated)}</p>
    <p><a href="contact.html#privacy">${esc(c.site.privacyLink)}</a> · ${external(config.github, 'GitHub', c)}</p>
    <p class="footer-langs">${langs}</p>
  </div>
</footer>`;
}

function head({ lang, title, description, canonical, alternates, assets }) {
  const alt = alternates
    ? alternates.map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${esc(href)}">`).join('\n  ') +
      `\n  <link rel="alternate" hreflang="x-default" href="${esc(config.url)}/">`
    : '';
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="color-scheme" content="light dark">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${canonical ? `<link rel="canonical" href="${esc(canonical)}">` : ''}
  ${alt}
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <link rel="icon" href="${assets}${asset('assets/img/favicon.svg')}" type="image/svg+xml">
  <link rel="stylesheet" href="${assets}${asset('assets/css/style.css')}">
  <script src="${assets}${asset('assets/js/main.js')}" defer></script>
</head>`;
}

const list = (items) => `<ul class="bullets">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

const renderers = {
  index(c) {
    const p = c.index;
    return `<section class="hero">
  <p class="eyebrow">${esc(p.eyebrow)}</p>
  <h1>${esc(p.h1)}</h1>
  <p class="lead">${esc(p.lead)}</p>
  <p>${esc(p.text)}</p>
  <p class="actions"><a class="button" href="projects.html">${esc(p.cta1)}</a><a class="button button-ghost" href="contact.html">${esc(p.cta2)}</a></p>
</section>
<figure class="photo-frame">
  <img src="../${asset('assets/img/photo.jpg')}" alt="${esc(p.photoAlt)}" width="720" height="1113" decoding="async">
</figure>
<section class="panel reveal" aria-labelledby="now-title">
  <h2 id="now-title">${esc(p.nowTitle)}</h2>
  ${list(p.now)}
</section>
${cardList(p.cards, 'cards', (k) => `<h3><a href="${file(k.page)}">${esc(k.title)}</a></h3><p>${esc(k.text)}</p>`)}`;
  },
  education(c) {
    const p = c.education;
    const items = p.items
      .map((i) => `<li class="timeline-item reveal"><h2 class="timeline-title">${esc(i.title)}</h2><p class="meta">${esc(i.meta)}</p><p>${esc(i.text)}</p></li>`)
      .join('');
    return `<h1>${esc(p.h1)}</h1>
<p class="lead">${esc(p.intro)}</p>
<ol class="timeline">${items}</ol>
<section aria-labelledby="subjects-title">
  <h2 id="subjects-title">${esc(p.subjectsTitle)}</h2>
  ${cardList(p.subjects, 'cards cards-2', (k) => `<h3>${esc(k.name)}</h3><p>${esc(k.text)}</p>`)}
</section>
<section class="panel reveal" aria-labelledby="current-title">
  <h2 id="current-title">${esc(p.currentTitle)}</h2>
  ${list(p.current)}
</section>`;
  },
  projects(c) {
    const p = c.projects;
    const items = p.items
      .map(
        (i) => `<li class="card project reveal">
  <h2>${esc(i.title)}</h2>
  <p>${esc(i.text)}</p>
  <dl class="facts"><div><dt>${esc(p.techLabel)}</dt><dd><ul class="tags">${i.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></dd></div><div><dt>${esc(p.statusLabel)}</dt><dd>${esc(i.status)}</dd></div></dl>
</li>`
      )
      .join('');
    return `<h1>${esc(p.h1)}</h1>
<p class="lead">${esc(p.intro)}</p>
<ul class="cards cards-2" role="list">${items}</ul>
<p class="more">${external(config.github, p.github, c)}</p>`;
  },
  about(c) {
    const p = c.about;
    const acts = p.activities.map((a) => `<h3>${esc(a.title)}</h3><p>${esc(a.text)}</p>`).join('');
    return `<h1>${esc(p.h1)}</h1>
<div class="grid-2">
  <section class="panel reveal" aria-labelledby="hobbies-title"><h2 id="hobbies-title">${esc(p.hobbiesTitle)}</h2>${list(p.hobbies)}</section>
  <section class="panel reveal" aria-labelledby="milestones-title"><h2 id="milestones-title">${esc(p.milestonesTitle)}</h2>${list(p.milestones)}</section>
</div>
<section class="panel reveal" aria-labelledby="activities-title"><h2 id="activities-title">${esc(p.activitiesTitle)}</h2>${acts}</section>
<section class="panel reveal" aria-labelledby="plans-title"><h2 id="plans-title">${esc(p.plansTitle)}</h2>${list(p.plans)}</section>`;
  },
  contact(c) {
    const p = c.contact;
    const e = p.errors;
    const data = [
      ['name-required', e.nameRequired], ['email-required', e.emailRequired], ['email-invalid', e.emailInvalid],
      ['message-required', e.messageRequired], ['message-short', e.messageShort], ['too-long', e.tooLong],
      ['summary', e.summary], ['success', p.success], ['subject', p.subject], ['to', config.email],
      ['label-name', p.name], ['label-email', p.email]
    ].map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ');
    const field = (id, label, type, extra) =>
      `<div class="field"><label for="${id}">${esc(label)}</label>${
        type === 'textarea'
          ? `<textarea id="${id}" name="${id}" rows="6" ${extra} aria-describedby="${id}-error"></textarea>`
          : `<input id="${id}" name="${id}" type="${type}" ${extra} aria-describedby="${id}-error">`
      }<p class="error" id="${id}-error" hidden></p></div>`;
    return `<h1>${esc(p.h1)}</h1>
<p class="lead">${esc(p.intro)}</p>
<div class="grid-2">
  <section class="panel reveal" aria-labelledby="direct-title">
    <h2 id="direct-title" class="visually-hidden">${esc(p.emailLabel)} · ${esc(p.githubLabel)}</h2>
    <dl class="facts contacts">
      <div><dt>${esc(p.emailLabel)}</dt><dd><a href="mailto:${esc(config.email)}">${esc(config.email)}</a></dd></div>
      <div><dt>${esc(p.githubLabel)}</dt><dd>${external(config.github, 'github.com/123Almaz321', c)}</dd></div>
    </dl>
  </section>
  <section class="panel reveal" aria-labelledby="form-title">
    <h2 id="form-title">${esc(p.formTitle)}</h2>
    <form id="contact-form" novalidate ${data}>
      <p class="form-summary" role="alert" hidden></p>
      ${field('name', p.name, 'text', 'autocomplete="name" maxlength="80" required')}
      ${field('email', p.email, 'email', 'autocomplete="email" maxlength="120" required')}
      ${field('message', p.message, 'textarea', 'maxlength="2000" required')}
      <p class="hint">${esc(p.hint)}</p>
      <button class="button" type="submit">${esc(p.submit)}</button>
      <p class="form-status" role="status" hidden></p>
    </form>
  </section>
</div>
<section class="panel reveal" id="privacy" aria-labelledby="privacy-title">
  <h2 id="privacy-title">${esc(p.privacyTitle)}</h2>
  ${list(p.privacy)}
</section>`;
  }
};

function buildPage(lang, page) {
  const c = content[lang];
  const meta = c[page];
  const html = `${head({ lang, title: meta.title, description: meta.description, canonical: pageUrl(lang, page), alternates: alternatesFor(page), assets: '../' })}
<body data-lang="${lang}" data-page="${page}">
${header(lang, page)}
<main id="main" class="container" tabindex="-1">
${renderers[page](c)}
</main>
${footer(lang, page)}
</body>
</html>
`;
  writeFileSync(join(dist, lang, file(page)), html);
}

function buildRoot() {
  const links = config.languages
    .map((l) => `<li><a class="button" href="${l}/" ${langAttrs(l)}>${esc(content[l].native)}</a></li>`)
    .join('');
  const texts = config.languages.map((l) => `<p lang="${l}">${esc(content[l].root.text)}</p>`).join('');
  const html = `${head({ lang: 'kk', title: `${content.kk.root.title} · ${content.ru.root.title} · ${content.en.root.title}`, description: content.en.index.description, canonical: `${config.url}/`, alternates: alternatesFor('index'), assets: '' })}
<body data-page="root" class="center-page">
<main id="main" class="container chooser">
  ${logo}
  <h1>Алмаз Кураков · Almaz Kurakov</h1>
  ${texts}
  <ul class="chooser-list">${links}</ul>
</main>
</body>
</html>
`;
  writeFileSync(join(dist, 'index.html'), html);
}

function build404() {
  const blocks = config.languages
    .map((l) => `<section lang="${l}"><h2>${esc(content[l].notFound.title)}</h2><p>${esc(content[l].notFound.text)} <a href="/${l}/" hreflang="${l}" data-lang="${l}">${esc(content[l].nav.index)}</a></p></section>`)
    .join('');
  const html = `${head({ lang: 'kk', title: `404 · ${content.kk.notFound.title} · ${content.ru.notFound.title} · ${content.en.notFound.title}`, description: content.en.notFound.text, assets: '/' })}
<body data-page="404" class="center-page">
<main id="main" class="container chooser">
  ${logo}
  <h1>404</h1>
  ${blocks}
</main>
</body>
</html>
`;
  writeFileSync(join(dist, '404.html'), html);
}

function checkKeys() {
  const keys = (o, p = '') =>
    Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
  const base = keys(content.en).sort().join('|');
  for (const l of config.languages) {
    if (keys(content[l]).sort().join('|') !== base) throw new Error(`Content keys of ${l}.json differ from en.json`);
  }
}

checkKeys();
if (existsSync(dist)) rmSync(dist, { recursive: true });
for (const l of config.languages) mkdirSync(join(dist, l), { recursive: true });
cpSync(join(root, 'src'), dist, { recursive: true });
for (const l of config.languages) for (const p of config.pages) buildPage(l, p);
buildRoot();
build404();
console.log(`Built ${config.languages.length * config.pages.length + 2} pages into dist/`);

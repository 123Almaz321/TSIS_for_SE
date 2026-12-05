# Software design

## Architecture
A static multi-page website. All text lives in three content files (`content/kk.json`, `content/ru.json`, `content/en.json`). One Node script (`scripts/build.mjs`, no dependencies) combines the content with page templates and writes plain HTML to `dist/`. The `dist/` folder is uploaded unchanged to InfinityFree `htdocs`. The server only serves files; there is no database and no server code.

## Page and component structure
| Page | File (per language) | Sections |
| --- | --- | --- |
| Home | `index.html` | Hero (name, intro, current focus), cards to the other pages |
| Education | `education.html` | KBTU and major, previous school, extra courses, completed subjects |
| Projects | `projects.html` | Project cards: description, technologies, status, safe link |
| About | `about.html` | Hobbies, milestones, extracurricular activities, future plans |
| Contact | `contact.html` | Contacts, contact form, privacy statement |
| Root | `/index.html` | Language chooser + redirect to remembered language |
| Not found | `/404.html` | Message and links to the three home pages |

Shared components rendered by the build script on every page: header with logo and navigation, language switcher, skip link, footer.

## Navigation
Five items in the header on every page; the current page has `aria-current="page"`. Below 760 px the items collapse behind a Menu button (`aria-expanded`). Without JavaScript the menu stays open, so navigation never depends on scripts.

## Language switching
Each page exists in three folders: `/kk/`, `/ru/`, `/en/`, with the same file name. The switcher links to the same file name in another folder, so the visitor stays on the same page. Every page declares `<html lang>`, a translated `<title>`, `meta description` and `hreflang` alternates. `main.js` saves the chosen code in `localStorage` (`lang`), and the root page redirects to it; without a saved value it uses `navigator.language` (kk → ru → en fallback).

## Storage approach
No server storage. The browser keeps one value, `localStorage.lang`. The contact form keeps nothing: on valid submit it builds a `mailto:` link and the visitor's own email app sends the message.

## Design decisions and trade-offs
| ID | Decision | Alternatives | Trade-off |
| --- | --- | --- | --- |
| DD-01 | Pre-generated pages per language (`/kk/`, `/ru/`, `/en/`) | One page with JavaScript replacing texts | + correct `lang`, titles and metadata per language, works without JS, shareable links per language; − a build step and 15 HTML files instead of 5 |
| DD-02 | Contact form opens the visitor's email app (`mailto:`) | PHP `mail()` on InfinityFree; third-party form service | + no personal data stored or sent to third parties, works on free hosting where PHP mail is disabled; − needs an email app on the visitor's device, so the email address is also shown as a fallback |
| DD-03 | Own CSS, no framework | Bootstrap / Tailwind via CDN | + under 20 KB CSS, strict CSP (`'self'` only), no external requests; − layout and components written by hand |
| DD-04 | Visual redesign (v1.1, 5 Dec): black background, white text, uppercase navigation with wide letter spacing, underlined current page, square white and outline buttons that invert on hover, inverted square tags; headings in a self-hosted angular display font "Almaz Block" | Web fonts from Google Fonts or another CDN; keeping system fonts | + one bold look the owner chose, fonts served from the site itself, so CSP stays `'self'` and no visitor data goes to a font service; Kazakh letters covered; − about 125 KB of fonts on first visit, dark theme only |

## Reuse and licences
| Reused item | Licence | Where |
| --- | --- | --- |
| Node.js built-in modules (`fs`, `path`) | MIT (Node.js) | build script |
| Playwright (test tool only, not deployed) | Apache-2.0 | `tests/` |
| Inter (Regular, SemiBold), subset to Latin and Cyrillic | SIL OFL 1.1 | `assets/fonts/`, body and UI text |
| "Almaz Block": Inter Display Black with curves replaced by straight chamfered segments, renamed as the licence requires | SIL OFL 1.1 (modified version) | `assets/fonts/`, headings; licence in `assets/fonts/OFL.txt` |
| No third-party CSS, JS or images are deployed | — | — |

Own code is published under the MIT licence (`LICENSE`); the personal texts are © Almaz Kurakov.

## Diagrams (editable Mermaid source in `docs/diagrams/`)
- `sitemap.mmd` — sitemap
- `sequence-language-switch.mmd` — sequence diagram: opening the site and switching language
- `components.mmd` — component diagram: content, build script, deployed files, browser script
- `wireframes.svg` — low-fidelity wireframes, desktop and mobile

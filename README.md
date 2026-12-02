# Almaz Kurakov — personal website (TSIS #01)

A static personal website in Kazakh, Russian and English, built through a documented vibe-coding workflow for Software Engineering, KBTU.

- Public URL: https://almazkurakov.infinityfree.me (InfinityFree, HTTPS)
- Vibe-coding assistant: Claude (Anthropic), model Claude Opus 5.5, claude.ai

## Structure
| Path | Role |
| --- | --- |
| `content/kk.json`, `content/ru.json`, `content/en.json` | All texts of the site, one file per language |
| `scripts/build.mjs` | Generates `dist/` from the content files (Node.js 20+, no dependencies) |
| `src/assets/css/style.css` | Styles, responsive layout, dark mode, reduced motion |
| `src/assets/js/main.js` | Language memory, mobile menu, reveal animation, contact form validation |
| `src/.htaccess`, `src/robots.txt` | HTTPS redirect, 404 page, security headers |
| `site.config.json` | Public URL, contacts, languages, pages |
| `tests/` | Automated tests (Playwright) |
| `docs/` | Requirements, privacy review, design, diagrams (Mermaid), tests, AI evidence |
| `dist/` | Build output uploaded to InfinityFree `htdocs` |

## Commands
```bash
npm run build      # generate dist/
npm test           # build + automated tests (needs Playwright and Chrome)
```

## Deploy
Upload the **contents** of `dist/` (including `.htaccess`) into `htdocs` on InfinityFree with the File Manager or FTP.

## Licence
Code: MIT (see `LICENSE`). Personal texts: © 2026 Almaz Kurakov, all rights reserved.

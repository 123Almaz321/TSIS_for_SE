# AGENTS.md

## Scope
Personal website of Almaz Kurakov (KBTU). Five pages (Home, Education, Projects, About, Contact) in Kazakh, Russian and English, plus a root language chooser and a 404 page. Static files only, hosted on InfinityFree.

## Repository map
`content/*.json` texts · `scripts/build.mjs` generator · `src/assets/` CSS, JS, icon · `src/.htaccess` server rules · `tests/` Playwright tests · `docs/` requirements, design, evidence · `dist/` build output.

## Commands
- `npm run build` — regenerate `dist/`
- `npm test` — build and run all automated tests

## Conventions
- Every visible text goes into all three content files with the same keys; the build fails if keys differ.
- No comments in code (owner's preference); explain decisions in `docs/`.
- Semantic HTML, one `h1` per page, text output only through the escaping function in `build.mjs`.
- No external requests: no CDNs, fonts, analytics or trackers. CSP allows only `'self'`.
- No secrets, passwords or personal data beyond `docs/02_content_privacy.md` (Public items only).
- No invented achievements; unfinished work is labelled as in progress.

## Acceptance criteria
AC-01 … AC-10 in `docs/01_requirements.md`. A change is done only when `npm test` passes and the change is reviewed by the owner.

## Forbidden
Publishing grades, student ID in page content, phone, address or documents; adding dependencies without approval; deploying without the owner.

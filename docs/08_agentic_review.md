# Agentic code review and decisions

Reviewer: Claude (Anthropic), model Claude Opus 5.5, read-only (working tree unchanged during review, `git status` empty). Scope: whole repository against `docs/01_requirements.md`, security, WCAG 2.1 AA basics and maintainability. Exact prompt and full answer: `03_AI_Evidence.pdf`, exchange 6.

| ID | Severity | File:line (at review) | Finding | Owner decision | Verification after decision |
| --- | --- | --- | --- | --- | --- |
| RV-01 | High | `content/en.json:72` (+ ru, kk) | Personal website marked "Live" before deployment — false claim | **Accepted**: status "Launching in December 2026" until the public URL is verified | Text changed in 3 languages; after the live checks on 2 Dec 2026 (Section 8 of the report) set to "Live since December 2026" / «Опубликован в декабре 2026» / «2026 жылғы желтоқсаннан бастап жарияланған» |
| RV-02 | Medium | `content/en.json:49, 55` | Start year 2024 derived from the student ID; English major name and subject descriptions not checked against official sources | **Accepted**: checked by the owner against the official KBTU transcript (only course names used; grades not published) | Start year 2024 confirmed (first term Fall 2024–2025); English major corrected to "Computer Systems and Software", Kazakh to «Есептеу техникасы және бағдарламалық қамтамасыз ету»; completed and current subjects renamed to their official names in 3 languages; 18/18 tests pass |
| RV-03 | Medium | `site.config.json:2` | Domain hard-coded before hosting exists (canonical, hreflang on 17 pages) | **Accepted**: URL set to `https://almazkurakov.infinityfree.me` in `site.config.json`, rebuilt | canonical/hreflang updated on all pages; 18/18 tests pass |
| RV-04 | Medium | `src/.htaccess:11–17` | No HSTS header | **Corrected**: instead of a long HSTS (or preload) a short `max-age=86400` (1 day) is used, so a misconfigured host cannot lock visitors out for long; the first version sent it only for HTTPS requests (`<If>`), which did not match on InfinityFree (D-09), so it is now sent on every response (ignored by browsers over HTTP) | `.htaccess` lines 17–19; to be confirmed with response headers on the public URL |
| RV-05 | Low | `scripts/build.mjs:79`, `src/.htaccess:16` | CSP allows `img-src data:` with no data images | **Accepted**: `img-src 'self'` in both | T15 passes |
| RV-06 | Low | same | CSP defined in two places | Not addressed in this iteration (kept in the backlog) | — |
| RV-07 | Low | `scripts/build.mjs:185–187`, `main.js:6, 103` | Field limits duplicated in HTML and JS | **Accepted**: JS reads the `maxlength` attribute; `LIMITS` removed | T09, T10 pass |
| RV-08 | Low | `content/*.json` success text | Email written in 4 places | Not addressed in this iteration (backlog) | — |
| RV-09 | Low | `style.css:613` | Language switcher hidden inside the closed mobile menu | **Accepted**: switcher moved out of the menu and shown next to the Menu button; brand name visually hidden below 480 px so the header fits one row | T11 extended: switcher visible at 375 px; 0 px overflow at 320/360/375/768 px |
| RV-10 | Low | `style.css:20` | No `color-scheme`, form controls stay light in dark mode | **Accepted**: `color-scheme: light dark` in `:root` and `<meta name="color-scheme">` | visual check; T13 contrast passes |
| RV-11 | Low | `dist/` in git, no lockfile | Build output tracked with sources | **Rejected**: `dist/` is tracked on purpose — it is exactly the release uploaded to InfinityFree and makes the submitted release reviewable without running Node; documented in README. `npm test` always rebuilds it before testing, so a stale `dist/` is caught | — |

Summary: 7 accepted (RV-01, RV-02, RV-03, RV-05, RV-07, RV-09, RV-10), 1 corrected (RV-04), 1 rejected (RV-11), 2 kept in the backlog (RV-06, RV-08).

Tests after the changes: run 6 — **18 / 18** (`docs/evidence/tests/run-6-output.txt`).

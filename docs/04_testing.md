# Testing and traceability

## Run 1 — 2 December 2026, before fixes
Command: `npm test` (builds `dist/`, serves it on a local server, runs `tests/run.mjs` with Playwright). Full output: `docs/evidence/tests/run-1-output.txt`, machine-readable results: `docs/evidence/tests/results.json`.

**Result: 15 / 18 passed in Chromium.** Firefox and WebKit were **not run**: their Playwright builds are not installed in the test environment, and no network was available to install them. Cross-browser checks on the deployed site are planned manually (Chrome, Firefox and Safari or a phone browser).

| Test | What it checks | Engine | Result (run 1) |
| --- | --- | --- | --- |
| T01 | Every nav link on 15 pages points to the right page; current page marked; clicks open pages | Chromium | PASS |
| T02 | Name, university, major and goal on the first screen at 1280 px and 375 px, 3 languages | Chromium | PASS |
| T03 | Switcher on every page (5 × 3 × 2 = 30 switches) keeps the page, changes `lang` and navigation | Chromium | PASS |
| T04 | Translated title and description, UTF-8, `hreflang` alternates on 15 pages; Kazakh letters rendered | Chromium | PASS |
| T05 | Chosen language remembered on the root; browser language fallback ru-RU → ru, kk-KZ → kk, de-DE → en | Chromium | PASS |
| T06 | KBTU, major, Lyceum No. 166 and ≥ 7 subjects in all languages | Chromium | PASS |
| T07 | 4 project cards with technologies and status; external links only to GitHub with `noopener noreferrer` | Chromium | PASS |
| T08 | All internal links, styles, scripts and icons on 17 pages resolve (≥ 20 references) | Chromium | PASS |
| T09 | Empty form, invalid email, short message → correct error texts in kk/ru/en, `aria-invalid`, focus on first error, no mailto | Chromium | PASS |
| T10 | Valid form → `mailto:a_kurakov@kbtu.kz` with subject and body containing the input; success message in each language | Chromium | PASS |
| T11 | No horizontal scroll at 375/768/1280 px on 15 pages; mobile menu opens, `aria-expanded`, Escape closes | Chromium | **FAIL** → D-02 |
| T12 | `lang`, one `h1`, `main`, labelled fields, decorative SVG hidden, heading order, skip link first, focus outline | Chromium | **FAIL** → D-03 |
| T13 | Contrast ≥ 4.5:1 for body text, muted text, labels, tags, links, footer — light and dark mode | Chromium | PASS |
| T14 | Unknown URL → status 404, 404 page with links to `/kk/`, `/ru/`, `/en/`, styles load from nested path | Chromium | PASS |
| T15 | CSP meta on 15 pages, no inline scripts/styles, no external requests, no cookies, only `lang` in storage, `.htaccess` rules present | Chromium | PASS |
| T16 | Same keys in kk/ru/en, no empty strings, no placeholder text, no private identifiers in `dist/` | Chromium | **FAIL** → D-04 |
| T17 | Without JavaScript: root chooser, navigation and content visible | Chromium | PASS |
| T18 | Reduced motion and print show all content (regression test for D-01) | Chromium | PASS |

## Run 2 and run 3 — after fixing D-02, D-03, D-04
- Run 2: 17 / 18 — D-02, D-03, D-04 fixed; T18 failed (new defect D-05, timing-dependent). Output: `run-2-output.txt`.
- Run 3: **18 / 18 passed, three consecutive runs** after fixing D-05. Output: `run-3-output.txt`, results: `results-run-3.json`.

- Run 4: **18 / 18** after fixing D-06 (visual wrap found on the D-02 screenshot). Output: `run-4-output.txt`.

## Traceability: acceptance criteria → tests → result
| Acceptance criterion | Requirement / story | Tests | Result |
| --- | --- | --- | --- |
| AC-01 First screen shows name, university, major, goal | FR-01, US-01 | T01, T02 | Pass |
| AC-02 Same page opens in chosen language with `lang`, navigation, metadata | FR-02, US-02 | T03, T04 | Pass |
| AC-03 Root opens remembered language | FR-03, US-02 | T05 | Pass |
| AC-04 KBTU, major, school, ≥ 7 subjects | FR-04, FR-05, US-03 | T06 | Pass |
| AC-05 Projects show technologies and status; links work and are safe | FR-06, US-04 | T07, T08 | Pass |
| AC-06 Invalid form input → error in current language, nothing opened | FR-09, US-05 | T09 | Pass |
| AC-07 Valid form → email app with pre-filled message | FR-09, US-05 | T10 | Pass (mailto link generated; opening a real email app checked manually) |
| AC-08 375 px: no horizontal scroll, menu button works | NFR-01, US-06 | T11 | Fail in run 1 (D-02) → **Pass** in run 3 |
| AC-09 Skip link, focus, labels, alt, `lang` | NFR-03, US-07 | T12, T13, T18 | Fail in run 1 (D-03) → **Pass** in run 3 |
| AC-10 Privacy statement; no cookies, analytics or third-party requests | FR-10, NFR-04, US-08 | T15 | Pass |
| FR-11 404 page | FR-11 | T14 | Pass |
| NFR-05 Security (CSP, no inline code, HTTPS rules) | NFR-05 | T15 | Pass locally; live headers and HTTPS to be checked on the deployed site |
| NFR-07 Maintainability (content parity) | NFR-07 | T16 | Fail in run 1 (test defect D-04) → **Pass** in run 3 |
| Graceful failure | NFR-05 | T17, T18 | Pass |

## Not yet executed
- Firefox and WebKit runs (browsers not installed).
- Deployed-site checks: HTTPS, real security headers, Kazakh/Cyrillic on the host, every page and asset on the public URL.

## Manual user test with another person
| Tester | Device | Tasks | Findings | Corrections |
| --- | --- | --- | --- | --- |
| Classmate (KBTU student, not involved in the project), 2 Dec 2026 | Google Pixel 9 Pro, Chrome (Android) | On the public site: switch KK / RU / EN, open every page, submit the contact form empty, then filled | All tasks completed; empty form showed the error messages, filled form opened the email app with the message prepared; no problems or confusing places reported | None needed |

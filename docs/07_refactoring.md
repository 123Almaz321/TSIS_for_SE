# Refactoring step (behaviour-preserving)

## Proposals
| ID | File | Change | Reason | Decision |
| --- | --- | --- | --- | --- |
| R-01 | `scripts/build.mjs` | `head()` takes an explicit asset path (`''`, `'../'`, `'/'`) instead of `depth`; the 404 page no longer rewrites finished HTML with regular expressions | fragile post-processing of generated HTML | applied |
| R-02 | `scripts/build.mjs` | `langAttrs(l)` builds `hreflang`, `lang`, `data-lang` once | the same attributes were written in four places | applied |
| R-03 | `scripts/build.mjs` | `cardList()` renders card lists | identical card markup on Home and Education | applied |
| R-04 | `scripts/build.mjs` | `alternatesFor(page)` | the hreflang list was built twice | applied |
| R-05 | `src/assets/js/main.js` | one 150-line function with early `return`s split into `redirectFromRoot`, `rememberLanguage`, `initMenu`, `initReveal`, `initContactForm` (form logic further split into `problemOf`, `check`, `mailtoHref`) | five unrelated features mixed in one block | applied |
| R-06 | `src/assets/js/main.js` | `storage()` wraps `localStorage` with one try/catch | two duplicated try/catch blocks | applied |
| R-07 | `src/assets/css/style.css` | `--on-accent` variable per colour scheme replaces 5 × `#fff` and a separate dark-mode block for 5 selectors | text colour on accent backgrounds was defined in two places | applied |
| R-08 | `src/assets/css/style.css` | `--radius-sm`, `--radius-md` replace 6 hard-coded radii | magic numbers | applied |
| R-09 | `src/assets/css/style.css` | reuse `.visually-hidden` for the brand name at 761–900 px | needs an HTML change, so generated pages would no longer be identical | rejected for this step |
| R-10 | `scripts/build.mjs` | split into several modules | 269 lines; more risk than benefit now | rejected |

## Proof that behaviour is unchanged
| Check | Before refactor | After refactor |
| --- | --- | --- |
| Generated HTML (17 pages), `.htaccess`, `robots.txt`, icon | `diff -r` | **identical**; only `style.css` and `main.js` differ (`docs/evidence/tests/refactor-dist-diff.txt`) |
| Computed styles: 17 pages × 375/800/1280 px × light/dark (102 states), 8 220 elements, 23 properties each | snapshot | **0 differences** (`tests/compare-styles.mjs`) |
| Automated tests | 18 / 18 (run 4) | **18 / 18** (run 5, `run-5-output.txt`) |

Note on the first style comparison: it reported a different background on the contact submit button in 2 states. Comparing the old code with itself gave 4 such differences, so the cause was the comparison method (the mouse stayed over the clicked button, a hover state), not the refactor. The script now moves the mouse away after clicking; the rerun gave 0 differences.

## Size
| File | Lines before | Lines after |
| --- | --- | --- |
| `scripts/build.mjs` | 274 | 269 |
| `src/assets/js/main.js` | 149 | 154 (5 named functions instead of one block) |
| `src/assets/css/style.css` | 643 | 638 |

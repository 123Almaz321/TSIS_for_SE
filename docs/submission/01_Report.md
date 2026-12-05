---
title: "TSIS #01 — Vibe-Coded Personal Website"
subtitle: "01_Report · Software Engineering, KBTU"
author: "Kurakov Almaz"
date: "December 2026"
---

# Summary

| Item | Value |
| --- | --- |
| Student | Kurakov Almaz |
| Vibe-coding platform | Claude (Anthropic), model Claude Opus 5.5, claude.ai |
| Public URL | https://almazkurakov.infinityfree.me/ |
| Repository | https://github.com/123Almaz321/TSIS_for_SE |
| Release | launched 2 December 2026 (`v1.0`); design update `v1.1` and font fix `v1.2` on 5 December; final commit recorded in `04_Demo.txt` |
| Languages | Kazakh, Russian, English (5 pages each + language chooser + 404) |
| Tests | 18 automated tests, **18 / 18 passed** (final run, Chromium); 11 defects found and fixed; user test with a classmate on a real phone; live checks on the public URL |
| Engineering trail | requirements and design committed before code (`a7ccfc7`) → first output (`v0.1-first-output`) → testing → debugging → refactoring → agentic review |

# 1. Requirements baseline and Agile plan (T1)

Written before any code was generated (commit history shows docs first).

### Target audience and goals
| Audience | Goal on the site |
| --- | --- |
| Internship / junior IT recruiters (Kazakhstan) | See education, skills, projects and a way to contact in under a minute |
| KBTU teachers and teaching assistants | Check education, completed subjects and course projects |
| Fellow students and friends | Learn about interests and projects |

### Scope
In scope: a static personal website in Kazakh, Russian and English with five main pages (Home, Education, Projects, About, Contact), a language switcher on every page, a contact form that opens the visitor's own email app, a privacy statement, a 404 page, deployment on InfinityFree over HTTPS.

### Constraints
- Free InfinityFree hosting and free subdomain only; no purchased host, domain or subscription.
- Static files (HTML, CSS, JavaScript); no database; no build step needed on the server.
- Truthful information only; no private identifiers, home address, phone number, grades or documents.
- Work individually; AI assistant used for generation, every line reviewed by the student.
- Deadline: 6 December 2026.

### Exclusions
No authentication or private area (nothing private is published, so no login is needed), no blog, no analytics, no cookies, no server-side email sending, no photographs of other people.

### Risks
| ID | Risk | Response |
| --- | --- | --- |
| RK-01 | Oversharing personal data | Content classification in `02_content_privacy.md`; only university email and GitHub as contacts |
| RK-02 | Wrong or unnatural Kazakh translation | Student reviews every Kazakh string; consistent terminology table |
| RK-03 | InfinityFree limits (no PHP mail, file limits, SSL delay) | Static site; mailto form; SSL issued in the panel before launch |
| RK-04 | AI-generated false claims | No achievements invented; "in progress" labels where true |
| RK-05 | Copyright of images | Own icons and text; the only image is the owner's parody poster of a book cover, published at his decision and replaceable at once (see Section 2) |

### Functional requirements
| ID | Requirement |
| --- | --- |
| FR-01 | The Home page shows a short introduction, the student's name, current study and links to the other pages. |
| FR-02 | Every main page has a language selector (Қазақша, Русский, English) that opens the same page in the chosen language. |
| FR-03 | The chosen language is remembered for the next visit; the root address opens the remembered or browser language. |
| FR-04 | The Education page shows KBTU, the major, the year of study and the previous school (Lyceum No. 166, Almaty). |
| FR-05 | The Education page lists completed subjects with accurate short descriptions. |
| FR-06 | The Projects page lists projects with technology, status and safe links only. |
| FR-07 | The About page shows hobbies, milestones, extracurricular activities and future plans. |
| FR-08 | The Contact page shows the university email and GitHub link and a contact form. |
| FR-09 | The contact form validates name, email and message in the current language and opens the visitor's email app with the message; nothing is stored or sent by the site. |
| FR-10 | A privacy statement explains what data the site does and does not collect. |
| FR-11 | An unknown address shows a 404 page with links back to the home page in all three languages. |

### Non-functional requirements
| ID | Category | Requirement |
| --- | --- | --- |
| NFR-01 | Responsiveness | Layout works from 320 px to 1920 px wide without horizontal scrolling; navigation collapses into a menu button below 760 px. |
| NFR-02 | Usability | Any page is reachable from any other page in one click; the current page and language are visibly marked. |
| NFR-03 | Accessibility | Semantic landmarks, one `h1` per page, correct `lang` attribute, labels for form fields, visible focus, colour contrast ≥ 4.5:1, alt text for images, skip link, reduced-motion support. |
| NFR-04 | Privacy | No cookies, analytics, trackers or third-party requests; `localStorage` stores only the language code. |
| NFR-05 | Security | HTTPS only; Content-Security-Policy allows only same-origin resources; no inline scripts; no secrets in the repository; user input is never inserted as HTML. |
| NFR-06 | Performance | Each page under 100 KB without the photo; no external fonts or frameworks; loads in under 2 s on the deployed site. |
| NFR-07 | Maintainability | All texts live in `content/kk.json`, `content/ru.json`, `content/en.json`; pages are generated by one build script; README and AGENTS.md describe commands and conventions. |
| NFR-08 | Compatibility | Works in current Chrome, Firefox and Safari engines (Chromium, Gecko, WebKit). |

### User stories and acceptance criteria
| Story | Acceptance criteria (Given / When / Then) |
| --- | --- |
| US-01 As a recruiter, I want to see who Almaz is on the first screen, so that I can decide whether to read further. | AC-01 Given the Home page in any language, when it loads, then the name, university, major and a one-line goal are visible without scrolling on desktop and mobile. |
| US-02 As a Kazakh-speaking visitor, I want to read the whole site in Kazakh, so that I understand it fully. | AC-02 Given any main page, when I choose Қазақша, then the same page opens with `lang="kk"`, Kazakh navigation, headings, buttons and metadata. AC-03 Given I chose a language, when I come back to the root address, then the site opens in that language. |
| US-03 As a teacher, I want to see the education and completed subjects, so that I can check the student's background. | AC-04 Given the Education page, when it loads, then KBTU, the major, the previous school and at least 7 completed subjects with descriptions are shown. |
| US-04 As a recruiter, I want to see projects with technologies, so that I can judge practical skills. | AC-05 Given the Projects page, when it loads, then each project shows its technologies and status, and every link opens a working, safe page. |
| US-05 As a visitor, I want to contact Almaz without exposing more data than needed, so that I can reach him safely. | AC-06 Given the Contact form, when I submit it with an empty or invalid field, then an error message in the current language appears next to that field and nothing is opened. AC-07 Given valid fields, when I submit, then my email app opens with a pre-filled message to a_kurakov@kbtu.kz. |
| US-06 As a mobile user, I want the site to work on my phone, so that I can read it on the go. | AC-08 Given a 375 px wide screen, when I open any page, then there is no horizontal scroll and the menu button opens the navigation. |
| US-07 As a keyboard or screen-reader user, I want accessible navigation, so that I can use the site without a mouse. | AC-09 Given any page, when I press Tab, then the skip link appears first and every link and button shows a visible focus outline; automated checks report no missing labels, alt texts or `lang` attributes. |
| US-08 As a privacy-aware visitor, I want to know what the site collects, so that I can trust it. | AC-10 Given any page, when I open the privacy statement, then it explains that no cookies, analytics or form storage are used; the browser shows no third-party requests. |

### Prioritized backlog
| Priority | Item | Requirements | Iteration |
| --- | --- | --- | --- |
| 1 | Content in three languages, page structure, language switcher | FR-01–FR-07, US-01–US-04 | 1 |
| 2 | Responsive layout and mobile menu | NFR-01, US-06 | 1 |
| 3 | Contact page with validated mailto form, privacy statement | FR-08–FR-10, US-05, US-08 | 1 |
| 4 | Accessibility pass, reduced motion, 404 page | NFR-03, FR-11, US-07 | 2 |
| 5 | Security headers, CSP, HTTPS redirect | NFR-05 | 2 |
| 6 | Automated tests, agentic review fixes, user test fixes | all | 2 |
| 7 | Deployment on InfinityFree and hosted checks | Definition of done | 2 |

### Iterations
| Iteration | Goal | Result |
| --- | --- | --- |
| 1 — First usable version | Generate the site from these requirements and the design; all three languages | See "Iterations" in `01_Report.pdf` (Section 1) |
| 2 — Quality and launch | Review findings, user test findings, deployment | See "Iterations" in `01_Report.pdf` (Section 1) |
| 3 — Design update (5 Dec) | New visual style requested by the owner (DD-04): black theme, uppercase tracked navigation, square inverting buttons, self-hosted display font; 0 px overflow at 320–1280 px in all 15 pages | Three text checks read CSS-uppercased text (D-10); the owner found wide letter gaps on Windows (D-11); both fixed; releases `v1.1` and `v1.2` |

## Teacher supervision checkpoints
No supervision meetings with the teacher were held for this TSIS, so no teacher feedback was received and nothing was changed because of it. The checkpoints were replaced by self-checks against the brief and by the agentic review:

| Checkpoint | Held with teacher | Substitute check actually done | What changed |
| --- | --- | --- | --- |
| #01 Requirements | No | Requirements checked against the brief (≥8 FR, ≥6 NFR, ≥6 user stories with Given/When/Then) | — |
| #02 Design | No | Sitemap, sequence and component diagrams and wireframes reviewed before coding | — |
| #03 Prototype | No | First output reviewed visually (tag `v0.1-first-output`) | D-01 found and fixed |
| #04 Quality | No | 18 automated tests, agentic review RV-01…RV-11, user test with a classmate | D-02…D-08 fixed; 7 review findings accepted, 1 corrected, 1 rejected |
| #05 Launch | No | Owner's checks on the public URL (Section 8) | Real URL set (RV-03), facts checked against the transcript (RV-02) |

## Iterations
| Iteration | Done | Changes after review |
| --- | --- | --- |
| 1 — First usable version (2 Dec) | Requirements, privacy review, design, UML, site in 3 languages, first output tagged `v0.1-first-output` | D-01 found on the first screenshot and fixed |
| 2 — Quality and launch (2 Dec →) | 18 tests, D-02…D-07 fixed, refactoring R-01…R-08, agentic review (7 accepted, 1 corrected, 1 rejected), facts checked against the transcript, deployment and live checks | "Live" claim removed until launch (RV-01); mobile language switcher visible (RV-09); stricter CSP (RV-05) |
| 3 — Design update (5 Dec) | New visual style requested by the owner (DD-04): black theme, uppercase tracked navigation, square inverting buttons, self-hosted display font; 0 px overflow at 320–1280 px in all 15 pages | Three text checks read CSS-uppercased text (D-10); the owner found wide letter gaps on Windows (D-11); both fixed; releases `v1.1` and `v1.2` |

# 2. Content, privacy and ethics (T2)

### Content inventory (all three languages)
| Item | Pages | kk | ru | en | Source and owner |
| --- | --- | --- | --- | --- | --- |
| Name, introduction, goal | Home | ✓ | ✓ | ✓ | Written by Almaz Kurakov |
| KBTU, major, year of study | Education | ✓ | ✓ | ✓ | Almaz Kurakov (own study record, no documents published) |
| Previous school: Lyceum No. 166, Almaty | Education | ✓ | ✓ | ✓ | Almaz Kurakov |
| Completed subjects (7) and descriptions | Education | ✓ | ✓ | ✓ | Almaz Kurakov; descriptions written in own words |
| STEP Academy iOS courses | Education | ✓ | ✓ | ✓ | Almaz Kurakov (no certificate image published) |
| Projects (4) | Projects | ✓ | ✓ | ✓ | Almaz Kurakov; group project credited as team work |
| Hobbies (dioramas, gym), Work and Travel USA | About | ✓ | ✓ | ✓ | Almaz Kurakov |
| Future plans | About | ✓ | ✓ | ✓ | Almaz Kurakov |
| Contact: a_kurakov@kbtu.kz, GitHub profile | Contact | ✓ | ✓ | ✓ | Almaz Kurakov |
| Privacy statement | Contact | ✓ | ✓ | ✓ | Almaz Kurakov |
| Icons (menu, external link, initials logo) | all | — | — | — | Own inline SVG, created for this site |
| Fonts | all | — | — | — | System fonts of the visitor's device; nothing downloaded |
| Photograph (parody poster, alt text) | Home | ✓ | ✓ | ✓ | Almaz Kurakov: own face (all three figures); metadata removed; owner consent (see decision below) |

### Classification of personal details
| Detail | Class | Reason |
| --- | --- | --- |
| Full name | Public | Needed to identify the site owner |
| University, major, year | Public | Core content required by the brief |
| Previous school (name and city) | Public | Required by the brief; no class, dates or teacher names |
| Completed subject names | Public | Required by the brief |
| Grades, GPA, project scores | Omitted | The brief forbids publishing grades |
| Student ID | Omitted from content | Private identifier; used only in the subdomain name as the brief allows |
| University email | Public | Professional contact, can be changed or filtered by the university |
| Personal email, phone, home address, date of birth | Omitted | Unnecessary personal data |
| Work and Travel employer name and location | Omitted | Not needed; only the type of work is described |
| Photographs of other people | Omitted | No permission requested; none needed |
| GitHub profile | Public | Owner's choice; contains only public repositories |

### Photo decision
A stylised poster made by the owner from a film-book cover (title replaced with “Almaz”) was proposed. The first review assumed it showed two other people; the owner confirmed that all three faces are his own (face-swapped). A cropped version without the cover text was published first; the owner then chose to publish the whole poster as a personal parody. It is shown on the Home page at a modest size (360 px wide, centred, in a frame), re-encoded as a 720×1113 JPEG with all metadata removed (no GPS, device or date), with alt text in all three languages that describes it as a parody, and published with the owner's consent. Remaining risk: the cover design, names and publisher logo belong to their owners (see risk table); the image is replaced with a plain photo if a takedown request arrives.

### Privacy and ethical risk assessment
| Risk | Assessment | Control |
| --- | --- | --- |
| Oversharing | Medium: a public site is indexed and copied | Only the classes above marked Public are published; review before each release |
| Copyright | Medium | Own text, own SVG icons, OFL fonts served from the site, MIT code by the author; the Home image is the owner's parody of a published book cover (cover design, names and logo are third-party) — shown small, described as a parody, replaced with a plain photo if a takedown request arrives |
| False claims | Medium: AI text tends to exaggerate | No awards are listed because there are none; unfinished work is labelled "in progress"; subject descriptions checked by the owner |
| Bias in generated text | Low–medium: AI may produce stereotyped or overly promotional language, or unnatural Kazakh | Plain factual tone; owner reviews all three languages; no comparisons with other people |
| Account security | Medium: hosting, GitHub and email accounts control the site | Strong unique passwords and 2FA on GitHub and email; no passwords in the repository or report; FTP password only in the hosting panel |
| Contact abuse / spam | Low | No email address is collected by the site; the form opens the visitor's own mail app; university email has spam filtering |

### Contact method
University email `a_kurakov@kbtu.kz` and GitHub profile `github.com/123Almaz321`. The contact form does not send or store anything; it prepares a message in the visitor's email app.

# 3. Software design and UML (T3)

### Architecture
A static multi-page website. All text lives in three content files (`content/kk.json`, `content/ru.json`, `content/en.json`). One Node script (`scripts/build.mjs`, no dependencies) combines the content with page templates and writes plain HTML to `dist/`. The `dist/` folder is uploaded unchanged to InfinityFree `htdocs`. The server only serves files; there is no database and no server code.

### Page and component structure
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

### Navigation
Five items in the header on every page; the current page has `aria-current="page"`. Below 760 px the items collapse behind a Menu button (`aria-expanded`). Without JavaScript the menu stays open, so navigation never depends on scripts.

### Language switching
Each page exists in three folders: `/kk/`, `/ru/`, `/en/`, with the same file name. The switcher links to the same file name in another folder, so the visitor stays on the same page. Every page declares `<html lang>`, a translated `<title>`, `meta description` and `hreflang` alternates. `main.js` saves the chosen code in `localStorage` (`lang`), and the root page redirects to it; without a saved value it uses `navigator.language` (kk → ru → en fallback).

### Storage approach
No server storage. The browser keeps one value, `localStorage.lang`. The contact form keeps nothing: on valid submit it builds a `mailto:` link and the visitor's own email app sends the message.

### Design decisions and trade-offs
| ID | Decision | Alternatives | Trade-off |
| --- | --- | --- | --- |
| DD-01 | Pre-generated pages per language (`/kk/`, `/ru/`, `/en/`) | One page with JavaScript replacing texts | + correct `lang`, titles and metadata per language, works without JS, shareable links per language; − a build step and 15 HTML files instead of 5 |
| DD-02 | Contact form opens the visitor's email app (`mailto:`) | PHP `mail()` on InfinityFree; third-party form service | + no personal data stored or sent to third parties, works on free hosting where PHP mail is disabled; − needs an email app on the visitor's device, so the email address is also shown as a fallback |
| DD-03 | Own CSS, no framework | Bootstrap / Tailwind via CDN | + under 20 KB CSS, strict CSP (`'self'` only), no external requests; − layout and components written by hand |
| DD-04 | Visual redesign (v1.1, 5 Dec): black background, white text, uppercase navigation with wide letter spacing, underlined current page, square white and outline buttons that invert on hover, inverted square tags; headings in a self-hosted angular display font "Almaz Block" | Web fonts from Google Fonts or another CDN; keeping system fonts | + one bold look the owner chose, fonts served from the site itself, so CSP stays `'self'` and no visitor data goes to a font service; Kazakh letters covered; − about 125 KB of fonts on first visit, dark theme only |

### Reuse and licences
| Reused item | Licence | Where |
| --- | --- | --- |
| Node.js built-in modules (`fs`, `path`) | MIT (Node.js) | build script |
| Playwright (test tool only, not deployed) | Apache-2.0 | `tests/` |
| Inter (Regular, SemiBold), subset to Latin and Cyrillic | SIL OFL 1.1 | `assets/fonts/`, body and UI text |
| "Almaz Block": Inter Display Black with curves replaced by straight chamfered segments, renamed as the licence requires | SIL OFL 1.1 (modified version) | `assets/fonts/`, headings; licence in `assets/fonts/OFL.txt` |
| No third-party CSS, JS or images are deployed | — | — |

Own code is published under the MIT licence (`LICENSE`); the personal texts are © Almaz Kurakov.

### Diagrams (editable Mermaid source in `docs/diagrams/`)
- `sitemap.mmd` — sitemap
- `sequence-language-switch.mmd` — sequence diagram: opening the site and switching language
- `components.mmd` — component diagram: content, build script, deployed files, browser script
- `wireframes.svg` — low-fidelity wireframes, desktop and mobile

![Sitemap](img/sitemap.png){width=70%}

![Sequence diagram: opening the site and switching language](img/sequence-language-switch.png){width=100%}

![Component diagram](img/components.png){width=100%}

![Low-fidelity wireframes: desktop and mobile](img/wireframes.png){width=100%}

# 4. Vibe-coded implementation (T4)

**Initial prompt and first output.** The exact initial prompts are saved in `docs/ai/00_initial_prompt.md` and reproduced in `03_AI_Evidence.pdf` (exchanges 1–2). The first usable output is the git tag `v0.1-first-output` (commit `c866776`). The requirements and design were committed before it (`a7ccfc7`).

![First output — Home (kk), desktop](img/kk-home-desktop.png){width=70%}

**Implementation.** Semantic HTML is generated by `scripts/build.mjs` from `content/kk.json`, `content/ru.json` and `content/en.json`, so content is separate from presentation. The rest of the code:

- `src/assets/css/style.css`: responsive layout, dark mode, reduced motion, print;
- `src/assets/js/main.js`: language memory, mobile menu, reveal animation, form validation;
- `src/.htaccess`: HTTPS redirect, 404, security headers.

Following the owner's request, there are no comments in the code. Decisions are documented in `docs/`.

**Repository.** GitHub repository with meaningful commits (history below), `README.md`, `AGENTS.md` (scope, map, commands, conventions, acceptance criteria), `LICENSE` (MIT for code, texts © owner).

| Commit | Change |
| --- | --- |
| `a7ccfc7` | Requirements, privacy review, design, UML — before code |
| `c866776` | First usable output (tag `v0.1-first-output`) |
| `24bf6b6` | Fix D-01 |
| `704e671` | Testing step: 18 tests, traceability, run 1 = 15/18 |
| `6e80023`, `c7d3e9d` | Debugging: D-02…D-06 |
| `c2a3797` | Refactoring R-01…R-08 |
| `b9d2195` | Agentic review decisions |
| `e3acbbe` | Fix D-07 |

**Inspection of generated files:**

| Checked | Result |
| --- | --- |
| Unused code | Removed `LIMITS` duplication (RV-07) and the regex post-processing of the 404 page (R-01) |
| Placeholder text | None; test T16 checks every page |
| Fabricated claims | "Live" status removed until launch (RV-01); no invented awards; unfinished Unity game labelled "in progress"; facts written by the AI (year 2024, name of the major, subject names) checked by the owner against the official transcript and corrected (RV-02) |
| Exposed secrets | None (grep in review; no keys exist) |
| Unnecessary packages | Zero runtime dependencies; Playwright is a test-only dev dependency |
| Third-party content | The poster proposed by the owner was not published (copyright, other people) |

# 5. Three-language experience (T5)

Every page exists in `/kk/`, `/ru/` and `/en/` with:

- translated navigation, headings, buttons, form labels and validation messages;
- translated `<title>`, meta description, `lang` attribute and `hreflang` alternates.

The switcher on every page (and in the footer) opens the same page in the other language (test T03: 30 switches). The chosen language is remembered for the root address (T05). Pages are UTF-8; Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) render correctly in tests (T04) and on the deployed site (Section 8).

The build fails if the three content files do not have identical keys, so nothing can stay untranslated by accident.

**Translation review:** the owner read the Kazakh and Russian pages on the deployed site; course and major names are taken from his official transcript in each language. Terminology is kept consistent, for example «Есептеу техникасы және бағдарламалық қамтамасыз ету» / «Вычислительная техника и программное обеспечение» / "Computer Systems and Software" (official names from the transcript).

![Home — Kazakh](img/home-kk-desktop.png){width=49%} ![Home — Russian](img/home-ru-desktop.png){width=49%}

![Home — English](img/home-en-desktop.png){width=49%} ![404 page in three languages](img/404.png){width=49%}

![Education (kk), mobile](img/edu-kk-mobile.png){width=30%} ![Projects (en), mobile, dark mode](img/projects-en-mobile-dark.png){width=30%} ![About (ru), mobile menu open](img/about-ru-mobile-menu.png){width=30%}

![Contact (ru): validation messages in Russian](img/contact-ru-errors.png){width=80%}

# 6. Testing, security and quality (T6)

### Run 1 — 2 December 2026, before fixes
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
| T13 | Contrast ≥ 4.5:1 for body text, muted text, labels, tags, links, footer — light and dark system setting (the site is dark in both since v1.1) | Chromium | PASS |
| T14 | Unknown URL → status 404, 404 page with links to `/kk/`, `/ru/`, `/en/`, styles load from nested path | Chromium | PASS |
| T15 | CSP meta on 15 pages, no inline scripts/styles, no external requests, no cookies, only `lang` in storage, `.htaccess` rules present | Chromium | PASS |
| T16 | Same keys in kk/ru/en, no empty strings, no placeholder text, no private identifiers in `dist/` | Chromium | **FAIL** → D-04 |
| T17 | Without JavaScript: root chooser, navigation and content visible | Chromium | PASS |
| T18 | Reduced motion and print show all content (regression test for D-01) | Chromium | PASS |

### Run 2 and run 3 — after fixing D-02, D-03, D-04
- Run 2: 17 / 18 — D-02, D-03, D-04 fixed; T18 failed (new defect D-05, timing-dependent). Output: `run-2-output.txt`.
- Run 3: **18 / 18 passed, three consecutive runs** after fixing D-05. Output: `run-3-output.txt`, results: `results-run-3.json`.

- Run 4: **18 / 18** after fixing D-06 (visual wrap found on the D-02 screenshot). Output: `run-4-output.txt`.

### Traceability: acceptance criteria → tests → result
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
| NFR-05 Security (CSP, no inline code, HTTPS rules) | NFR-05 | T15 + live header check | Pass locally; on the deployed site HSTS was missing (D-09) → **Pass** after the fix |
| NFR-07 Maintainability (content parity) | NFR-07 | T16 | Fail in run 1 (test defect D-04) → **Pass** in run 3 |
| Graceful failure | NFR-05 | T17, T18 | Pass |

### Not yet executed
- Firefox and WebKit runs (browsers not installed).

## Defect log

| ID | Found by | Defect | Fix | Commit |
| --- | --- | --- | --- | --- |
| D-01 | Visual check of the first output (full-page screenshot, 375 px) | Cards below the first screen stay invisible until scrolled into view, so printing or a failed observer hides content | Root cause: `.reveal` starts at opacity 0 and only the IntersectionObserver reveals it. Fix: print styles show all reveal elements; `beforeprint` handler and a 2.5 s fallback reveal everything | fixed, `24bf6b6` |
| D-02 | T11 (run 1) | Russian pages overflow horizontally by 26–33 px at 761–799 px wide (kk and en fit) | Root cause: the header is one non-wrapping row sized for the shorter kk/en labels; the menu collapses only below 760 px (NFR-01). Fix: between 761 and 900 px the link padding is 0.45rem and the gaps 0.6rem; breakpoint unchanged. Re-run: T11 PASS; widths 761/768/800/860/900/960 px → 0 px overflow in all languages | fixed, run 2 |
| D-03 | T12 (run 1) | Education page jumps from `h1` to `h3` in all languages; heading navigation skips a level | Root cause: `build.mjs` rendered timeline item titles as `h3` with no `h2` above them. Fix: the titles are `h2` with class `timeline-title` (same visual size). Re-run: T12 PASS | fixed, run 2 |
| D-04 | T16 (run 1) | **Test defect**: the private-identifier check flagged the student ID inside the site address `24b031055.freedev.app` (canonical and hreflang links) | Root cause: the regex did not exclude the configured host, which the brief explicitly allows. Fix: the test replaces only `site.config.json` host before checking; the ID anywhere else still fails the test. The site was not changed. Re-run: T16 PASS | fixed, run 2 |
| D-05 | T18 (run 2) | Print mode showed the last project card almost transparent (opacity 0.015) | Root cause: the print rule set opacity 1 but kept the 0.6 s transition, so the change was animated; run 1 passed only because of timing. Fix: `transition: none` in the print rule. Re-run: 18/18 in three consecutive runs | fixed, run 3 |
| D-06 | Visual check of the D-02 fix (screenshot ru, 768 px) | After D-02 the header fitted, but "Алмаз Кураков" and "Обо мне" wrapped onto two lines; tests did not catch it | Root cause: narrower padding left the brand name and labels free to wrap. Fix: at 761–900 px the brand name is visually hidden (still read by screen readers, logo link keeps its name) and nav labels use `nowrap`. Re-run: 18/18; overflow 0 px at 761–960 px | fixed, run 4 |
| D-07 | Report screenshot of the Contact page (1280 px) | The contacts panel stretched to the height of the form panel and looked empty | Root cause: grid items stretch by default. Fix: `align-items: start` on `.grid-2`. Re-run: 18/18 | fixed, run 7 |
| D-08 | T06 (after RV-02 renaming) | **Test defect**: T06 counted a paired subject as two only when its name ended in "1 and 2"; the official transcript name "Programming Principles I and II" (and «... I және II», «... I и II») was counted as one, so kk failed with 6 of 7 subjects | Root cause: counting rule tied to one spelling. Fix: the rule accepts "2" or "II" followed by a space or the end of the name. Subjects on the site were not changed. Re-run: 18/18 PASS | fixed |
| D-09 | Owner's header check on the public site (DevTools, 2 Dec 2026) | CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy and Permissions-Policy were present, but **Strict-Transport-Security was missing**; HTML pages were also served with `Cache-Control: max-age=2592000` (30 days), so visitors could keep seeing an old page with new images (seen by the owner during deployment) | Root cause: the `<If>` condition for HTTPS did not match behind the InfinityFree proxy, and the host adds a 30-day cache to every file. Fix: HSTS (`max-age=86400`) is sent on every response — browsers ignore it over plain HTTP, so this is safe; `.html` files get `Cache-Control: no-cache`; CSS, JS and images are versioned by content hash (`?v=`), so a long cache for them is harmless. Re-run: 18/18; live headers re-checked by the owner | fixed |
| D-10 | Run after the redesign (5 Dec) | **Test defect**: T01, T03 and T06 failed after the redesign although the pages were correct — they compared `innerText`, which returns text after CSS `text-transform: uppercase` ("ГЛАВНАЯ" ≠ "Главная") | Root cause: the tests read rendered text instead of the text in the page. Fix: these three checks use `textContent`; nothing else in the tests changed. Re-run: 18/18 PASS |
| D-11 | Owner's check on Windows, Chrome (5 Dec) | Headings in "Almaz Block" had huge gaps between letters ("A B O U T  M E") and the "AK" logo was cut off; on Linux Chrome the same page looked correct, so the tests and the AI's screenshots missed it | Root cause: when the font was generated, glyph widths inside the CFF outlines were written without subtracting `nominalWidthX` (1297 units), so every letter was about 1297 units too wide for renderers that read CFF widths (Windows); Linux reads the `hmtx` table, which was correct. Fix: widths written relative to `nominalWidthX`; all 633 glyphs of the three fonts checked: CFF width = `hmtx` width; file renamed (`almaz-block-v2.woff`) so cached copies are not reused. Release `v1.2` | fixed |

![D-02 before: Russian header overflows at 768 px](img/defect-D02-ru-768.png){width=49%} ![D-02 after](img/after-D02-ru-768.png){width=49%}

## Manual user test with another person
| Tester | Device | Tasks | Findings | Corrections |
| --- | --- | --- | --- | --- |
| Classmate (KBTU student, not involved in the project), 2 Dec 2026 | Google Pixel 9 Pro, Chrome (Android) | On the public site: switch KK / RU / EN, open every page, submit the contact form empty, then filled | All tasks completed; empty form showed the error messages, filled form opened the email app with the message prepared; no problems or confusing places reported | None needed |

## Security and dependability review
| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Free SSL certificate; `.htaccess` redirects HTTP → HTTPS behind the InfinityFree proxy; HSTS for 1 day (RV-04, D-09) | live response headers (Section 8) |
| Input validation | Contact form: required fields, email pattern, length limits from `maxlength`, messages in 3 languages; input never inserted as HTML; mailto parameters URL-encoded | T09, T10 |
| Output safety | All text escaped by `esc()` in the build; no `innerHTML`, `eval`, inline scripts or inline styles; CSP `default-src 'self'` | T15, review |
| Secret handling | No secrets exist; no passwords in repository or report; hosting/FTP credentials only in the hosting panel | review grep |
| Authentication | Not used: nothing private is published (documented exclusion) | `01_requirements.md` |
| Privacy | The site sets no cookies and makes no analytics or third-party requests; only `localStorage.lang`. The host adds one anti-bot cookie `__test`, disclosed in the privacy text | T15, live check |
| Graceful failure | Works without JavaScript; custom 404; reveal animation cannot hide content | T14, T17, T18 |
| Backup of source files | Git history on GitHub + local clone + release archive (`site-upload.zip`) | repository |

## Refactoring

### Proposals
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

### Proof that behaviour is unchanged
| Check | Before refactor | After refactor |
| --- | --- | --- |
| Generated HTML (17 pages), `.htaccess`, `robots.txt`, icon | `diff -r` | **identical**; only `style.css` and `main.js` differ (`docs/evidence/tests/refactor-dist-diff.txt`) |
| Computed styles: 17 pages × 375/800/1280 px × light/dark (102 states), 8 220 elements, 23 properties each | snapshot | **0 differences** (`tests/compare-styles.mjs`) |
| Automated tests | 18 / 18 (run 4) | **18 / 18** (run 5, `run-5-output.txt`) |

Note on the first style comparison: it reported a different background on the contact submit button in 2 states. Comparing the old code with itself gave 4 such differences, so the cause was the comparison method (the mouse stayed over the clicked button, a hover state), not the refactor. The script now moves the mouse away after clicking; the rerun gave 0 differences.

### Size
| File | Lines before | Lines after |
| --- | --- | --- |
| `scripts/build.mjs` | 274 | 269 |
| `src/assets/js/main.js` | 149 | 154 (5 named functions instead of one block) |
| `src/assets/css/style.css` | 643 | 638 |

# 7. AI workflow and agentic code review (T7)

The 6 meaningful exchanges (planning, implementation, testing, debugging, refactoring, review) with exact prompts, complete responses and my evaluation are in **`03_AI_Evidence.pdf`**. The tool is Claude (Anthropic), model Claude Opus 5.5.

Context engineering: prompts 3–6 point the assistant to `AGENTS.md` (repository map, commands, conventions), `docs/01_requirements.md` (FR, NFR, AC) and the constraints.

Reviewer: Claude (Anthropic), model Claude Opus 5.5, read-only (working tree unchanged during review, `git status` empty). Scope: whole repository against `docs/01_requirements.md`, security, WCAG 2.1 AA basics and maintainability. Exact prompt and full answer: `03_AI_Evidence.pdf`, exchange 6.

| ID | Severity | File:line (at review) | Finding | Owner decision | Verification after decision |
| --- | --- | --- | --- | --- | --- |
| RV-01 | High | `content/en.json:72` (+ ru, kk) | Personal website marked "Live" before deployment — false claim | **Accepted**: status "Launching in December 2026" until the public URL is verified | Text changed in 3 languages; after the live checks on 2 Dec 2026 (Section 8 of the report) set to "Live since December 2026" / «Опубликован в декабре 2026» / «2026 жылғы желтоқсаннан бастап жарияланған» |
| RV-02 | Medium | `content/en.json:49, 55` | Start year 2024 derived from the student ID; English major name and subject descriptions not checked against official sources | **Accepted**: checked by the owner against the official KBTU transcript (only course names used; grades not published) | Start year 2024 confirmed (first term Fall 2024–2025); English major corrected to "Computer Systems and Software", Kazakh to «Есептеу техникасы және бағдарламалық қамтамасыз ету»; completed and current subjects renamed to their official names in 3 languages; 18/18 tests pass |
| RV-03 | Medium | `site.config.json:2` | Domain hard-coded before hosting exists (canonical, hreflang on 17 pages) | **Accepted**: URL set to `https://almazkurakov.infinityfree.me` in `site.config.json`, rebuilt | canonical/hreflang updated on all pages; 18/18 tests pass |
| RV-04 | Medium | `src/.htaccess:11–17` | No HSTS header | **Corrected**: instead of a long HSTS (or preload) a short `max-age=86400` (1 day) is used, so a misconfigured host cannot lock visitors out for long; the first version sent it only for HTTPS requests (`<If>`), which did not match on InfinityFree (D-09), so it is now sent on every response (ignored by browsers over HTTP) | live response header `Strict-Transport-Security: max-age=86400` seen by the owner after D-09 |
| RV-05 | Low | `scripts/build.mjs:79`, `src/.htaccess:16` | CSP allows `img-src data:` with no data images | **Accepted**: `img-src 'self'` in both | T15 passes |
| RV-06 | Low | same | CSP defined in two places | Not addressed in this iteration (kept in the backlog) | — |
| RV-07 | Low | `scripts/build.mjs:185–187`, `main.js:6, 103` | Field limits duplicated in HTML and JS | **Accepted**: JS reads the `maxlength` attribute; `LIMITS` removed | T09, T10 pass |
| RV-08 | Low | `content/*.json` success text | Email written in 4 places | Not addressed in this iteration (backlog) | — |
| RV-09 | Low | `style.css:613` | Language switcher hidden inside the closed mobile menu | **Accepted**: switcher moved out of the menu and shown next to the Menu button; brand name visually hidden below 480 px so the header fits one row | T11 extended: switcher visible at 375 px; 0 px overflow at 320/360/375/768 px |
| RV-10 | Low | `style.css:20` | No `color-scheme`, form controls stay light in dark mode | **Accepted**: `color-scheme: light dark` in `:root` and `<meta name="color-scheme">` | visual check; T13 contrast passes |
| RV-11 | Low | `dist/` in git, no lockfile | Build output tracked with sources | **Rejected**: `dist/` is tracked on purpose — it is exactly the release uploaded to InfinityFree and makes the submitted release reviewable without running Node; documented in README. `npm test` always rebuilds it before testing, so a stale `dist/` is caught | — |

Summary: 7 accepted (RV-01, RV-02, RV-03, RV-05, RV-07, RV-09, RV-10), 1 corrected (RV-04), 1 rejected (RV-11), 2 kept in the backlog (RV-06, RV-08).

Tests after the changes: run 6 — **18 / 18** (`docs/evidence/tests/run-6-output.txt`).

# 8. Deployment and launch (T8)

| Item | Value |
| --- | --- |
| Hosting | InfinityFree free plan; nothing purchased |
| Public URL | https://almazkurakov.infinityfree.me/ (free subdomain, free SSL certificate) |
| Launch date | 2 December 2026 |
| Release | tag `v1.0` at launch; design update tagged `v1.1` and font fix `v1.2` (5 December); final commit recorded in `04_Demo.txt` |
| Upload method | `npm test` (builds `dist/` and runs 18 tests) → contents of `dist/` packed as `site-upload.zip` → InfinityFree File Manager, *Upload & Unzip* into `htdocs` (host placeholder files removed) |

**Problems during deployment and what was done:**

- **Wrong folder uploaded.** The first upload put the whole repository folder into `htdocs`, which would have published all documentation and tests. It was deleted; only the contents of `dist/` are on the host.
- **Old and new files mixed.** After re-uploading, the browser showed new pages with the old image and old stylesheet, so the photo was stretched and had no frame. CSS, JS and image addresses now carry a content hash (`style.css?v=…`), so a page can never load an older asset.
- **Host headers (D-09).** The owner's DevTools check showed that HSTS was missing and that the host caches HTML for 30 days. Both were fixed in `.htaccess` and re-checked on the live site.

| Hosted check (owner: Chrome on Windows, DevTools; classmate: Pixel 9 Pro, Chrome) | Result |
| --- | --- |
| HTTPS opens with a valid certificate (padlock) | Pass |
| HTTP redirects to HTTPS | Pass — `http://almazkurakov.infinityfree.me` typed by hand opens the HTTPS site with the padlock |
| Every page in KK / RU / EN opens; no broken assets | Pass — all requests 200, no console errors (Network and Console panels) |
| Kazakh and Cyrillic characters display correctly | Pass |
| Mobile layout on a real phone | Pass — Pixel 9 Pro (user test) and DevTools at 400 px |
| Contact form: empty form shows errors, filled form opens the email app | Pass — Pixel 9 Pro (user test) |
| Security headers | Pass after D-09: `Content-Security-Policy`, `Strict-Transport-Security: max-age=86400`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` |
| Caching | Pass after D-09: HTML `Cache-Control: no-cache`; assets versioned |
| Cookies | The site sets none; the host sets one technical cookie `__test` (anti-bot check), now stated in the privacy text |

**Hosting limitations:**

- The free subdomain and SSL certificate depend on InfinityFree.
- The host shows a JavaScript bot check to non-browser clients, so automated tools (and the AI assistant) cannot read the live site; the live checks above were done by people in a browser.
- There is no server-side email: the form opens the visitor's email app.
- The free plan has daily traffic limits.

![Home page after launch](img/home-ru-desktop.png){width=80%}

# 9. Reflection

My first prompt was short and vague: "do it like Practice 12". The assistant did not start generating a website from that. It first asked for the facts the brief requires: school, subjects, hobbies, achievements, plans and a safe contact. That changed how I saw the task. A personal website is not mainly a coding task: the content has to be true, and only I can supply it. Because I answered "no achievements", the site shows none, and my unfinished Unity game is labelled "in progress".

The second change was the order of work. Requirements, the privacy classification and the design were committed before any code (`a7ccfc7`), and the first generated version is tagged `v0.1-first-output`, so the way from the first output to the release can be checked in the repository.

Testing showed me that generated code is not finished code. The first run passed 15 of 18 tests. The Russian menu overflowed at tablet width, the Education page skipped a heading level, and one test was itself wrong. Fixing these revealed more problems, and one of them (wrapped header labels) was visible only on a screenshot. Tests and looking at the page complement each other. The refactoring step taught me to prove "behaviour unchanged": all generated pages were byte-identical before and after.

The agentic review was the most useful exchange. It found that the site called itself "Live" before it existed, and that some facts had been written by the AI and never confirmed by me. Later I checked them against my official transcript. The English name of my major was wrong ("Computer Engineering and Software" instead of "Computer Systems and Software"), and the Kazakh name had a wrong word. I also replaced the AI's subject names with the official ones in all three languages. Without that check the site would have published an invented fact about me.

Launch was where I made my own mistakes. First I uploaded the whole repository folder into `htdocs`, which would have published all the documentation; it was removed and only the built site was uploaded. Then my browser showed new pages with old images, so the layout looked broken. In the response headers I found that the host caches every file for 30 days and that the HSTS rule never fired behind the InfinityFree proxy (D-09). Both were fixed. Every asset now has a version in its address, and HTML is not cached. I also learned that the host sets its own anti-bot cookie, so the privacy statement now says so instead of claiming "no cookies" in general.

About the photo: at first it was left out, because the poster seemed to show two other people. In fact all three faces are mine. I chose to publish it as a parody. The report records the remaining copyright risk, and the photo can be replaced at once if needed.

Three days after launch I changed the look to a black, poster-like style. The redesign broke three tests that compared upper-case rendered text (D-10), and my own font looked broken only on Windows (D-11). Tests should check meaning, and a design must be seen on the visitor's system.

A classmate tested the public site on a Pixel 9 Pro and completed every task without problems. Remaining limitations:

- automated tests ran only in Chromium;
- the form depends on the visitor's email app;
- automated tools cannot read the site because of the host's bot check.

The next improvements are to keep the Content-Security-Policy in one place (RV-06) and to generate the email address into the texts (RV-08).

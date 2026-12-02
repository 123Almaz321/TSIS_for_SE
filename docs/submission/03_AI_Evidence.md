---
title: "TSIS #01 — 03_AI_Evidence"
subtitle: "Exact prompts, complete responses and evaluation · Software Engineering, KBTU"
author: "Kurakov Almaz"
date: "December 2026"
---

# AI-use record

| Field | Value |
| --- | --- |
| Vibe-coding platform / tool | Claude (Anthropic), model **Claude Opus 5.5**, claude.ai, agent workspace with file and shell tools |
| Dates | 2 December 2026 (exchanges 1–7) |
| Repository | https://github.com/123Almaz321/TSIS_for_SE — every exchange that changed code has its own commit |
| How to read this file | "Prompt" is my exact message. "Response" is the assistant's complete chat answer, copied unchanged. The assistant also ran commands and edited files during each answer; those actions are recorded in the listed commits and evidence files, not in the chat text. |
| Context engineering | Prompts 3–6 point the assistant to `AGENTS.md` (repository map, commands, conventions), `docs/01_requirements.md` (FR, NFR, AC) and the constraints instead of vague requests. |

| # | Stage | Prompt summary | Output used | Problems found in the AI output | Changes made | Verification sources |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Planning | Do TSIS #01 like Practice 12 | List of required personal facts, plan, tasks only I can do | It first proposed preparing prompts for me; I did not understand and asked it to clarify | Gave all facts in exchange 2 | TSIS #01 PDF |
| 2 | Implementation | My facts + "no comments in code" | Requirements, privacy review, design, UML, 3-language site (`v0.1-first-output`) | Wanted to publish my poster: AI declined (copyright, two other people) — I agreed; first output had a hidden-content bug (D-01) | D-01 fixed | Screenshots in `docs/evidence/first-output`, commits `a7ccfc7`, `c866776`, `24bf6b6` |
| 3 | Testing | 12+ Playwright tests, traceability, log failures | 18 tests, traceability table, run 1 = 15/18 | One test was itself wrong (D-04) | Logged D-02…D-04, no fixes | `docs/04_testing.md`, `run-1-output.txt`, commit `704e671` |
| 4 | Debugging | Fix defects, root cause, rerun | Fixes for D-02…D-06, 18/18 × 4 | I forgot to fill in the user-test placeholder; AI changed one test (D-04) despite "do not change tests" and explained why | Accepted after checking the test still catches the ID elsewhere | `docs/05_defects.md`, runs 2–4, commits `6e80023`, `c7d3e9d` |
| 5 | Refactoring | Refactor without behaviour change, prove with dist diff | 8 refactors applied, 2 rejected, HTML identical, 0 style differences | First style comparison was flaky (hover state); AI found it by comparing old code with itself | Comparison fixed | `docs/07_refactoring.md`, `refactor-dist-diff.txt`, commit `c2a3797` |
| 6 | Review | Read-only review vs requirements, security, a11y, maintainability | 11 findings with file:line | Found my false "Live" claim and unverified facts written by AI itself | 5 accepted, 1 corrected, 1 rejected (exchange 7) | `docs/08_agentic_review.md`, commit `b9d2195` |

# Exchange 1 — Planning

**Prompt (exact), with the TSIS #01 PDF attached:**

> сделай как делали практис 12, там получилось все хорошо, ты сделай и напиши что сделать

**Response (complete):**

> Прочитал задание TSIS 01. Нужно сделать личный сайт на казахском, русском и английском, выложить его на бесплатный хостинг InfinityFree и сдать 4 файла: отчёт, исходники, доказательства работы с ИИ и `Demo.txt`. Срок — 6 декабря.
>
> Сайт, все диаграммы, тесты и оба PDF сделаю я, как в практике 12. Но по заданию вся информация на сайте должна быть правдой о тебе, а придумывать её нельзя: за «fabricated claims» снимают баллы, а за похожие сайты валят курс. Поэтому сначала нужны твои данные.
>
> **Что я уже знаю. Подтверди или поправь:**
> - КБТУ, 3 курс, «Вычислительная техника и программное обеспечение»;
> - курсы STEP Academy по iOS-разработке;
> - проекты: крестики-нолики на Unity с мини-играми, групповой сайт на Angular + Django (защита на 9/10), Smart Campus Room Checker по Software Engineering;
> - английский B2;
> - пока выбираешь между вебом, iOS и Unity.
>
> **Что нужно от тебя (можно коротко, списком):**
> 1. **Школа:** название и город. Можно просто «школа-лицей в Алматы», если не хочешь точнее.
> 2. **Пройденные предметы КБТУ:** 5–8 штук, которые хочешь показать.
> 3. **Хобби и интересы.**
> 4. **Достижения:** олимпиады, сертификаты, хакатоны, или напиши «нет».
> 5. **Внеучебное:** можно ли упомянуть Work and Travel в США? Что-то ещё (клубы, спорт, волонтёрство)?
> 6. **Ссылки на проекты:** есть ли GitHub, который не стыдно показать? Какие проекты показывать?
> 7. **Планы:** через 1–2 года и дальше. Например, найти первую работу в IT, стажировка, магистратура.
> 8. **Контакт:** почта `almazkurakov@gmail.com` или другое (Telegram, LinkedIn, GitHub)? Телефон и адрес по правилам публиковать нельзя.
> 9. **Фото:** ставить или нет? Если да, пришли файл.
> 10. **ID студента:** нужен для адреса сайта вида `ТВОЙ_ID.freedev.app`.
> 11. **Ссылка на репозиторий:** в этот раз она обязательна (пункт «02_Source or repository link»). GitHub подойдёт?
>
> **Что в любом случае придётся сделать тебе самому:**
> - зарегистрироваться на InfinityFree и загрузить файлы сайта (дам пошаговую инструкцию);
> - попросить одного человека потестировать сайт, это требование задания;
> - отправить мне здесь 6 промптов, которые я подготовлю. Мои ответы на них станут «точными промптами и полными ответами» для `03_AI_Evidence.pdf`, иначе доказательства будут выдуманными.
>
> Пришли ответы, и я сразу начну.

**My evaluation.** Useful: the assistant refused to invent facts and asked for exactly the content the brief requires. It also reminded me that grades must not be published. Weak: it repeated the 9/10 grade of my group project in its own summary; grades were then kept off the website.

# Exchange 2 — Implementation (initial generation prompt)

**Prompt (exact), with a poster image attached:**

> 1. лицей 166 алматы
> 2. АДС, ВЕБ ДЕВ, ООП, принципы программирования 1 и 2, калкулус 1 и 2,
> 3. Люблю смотреть и делать диорамы
> 4. ничего нет
> 5. вэт упомяни, Спортзал
> 6. https://github.com/123Almaz321?tab=repositories
> 7. Первая работа в айти наверное сразу будет искаться после практики после 3 курса и на 4 будет получаться опыт
> 8. a_kurakov@kbtu.kz или гитхаб из 6 пункта
> 9. фотку поставь эту, думаю оценит
> 10. 24B031055
> 11. https://github.com/123Almaz321/TSIS_for_SE.git - я создал новый
>
> и пожалуйста когда будешь писать код, не вставляй в сам код коментарии что к чему, пожалуйста
>
> отправить мне здесь 6 промптов, которые я подготовлю. Мои ответы на них станут «точными промптами и полными ответами» для `03_AI_Evidence.pdf`, иначе доказательства будут выдуманными. не совсем понял что ты имеешь ввиду, если бы ты мог сгенерируй промпты и ответь на них сам

**Response (complete):**

> Первая версия сайта готова: 5 страниц на трёх языках, корневая страница выбора языка и страница 404. Она прошла первую проверку на десктопе и телефоне, одна найденная ошибка уже исправлена. До кода написаны требования (11 функциональных, 8 нефункциональных, 8 user stories), разбор приватности и дизайн с тремя Mermaid-диаграммами и каркасами страниц. Комментариев в коде нет.
>
> **Постер на сайт я не поставил.** Обложка книги защищена авторским правом, а на постере есть ещё два человека, и их согласие нигде не записано. Задание прямо проверяет и то и другое (copyright и permission). Вместо фото — логотип «AK». Если пришлёшь обычное фото, где ты один, поставлю его.
>
> **Про промпты, по-простому.** В `03_AI_Evidence.pdf` нужно 6 реальных переписок с ИИ: твоё сообщение и мой ответ. Если я сам придумаю и вопрос, и ответ, это будет подделка. Наш чат и есть эти переписки, две уже есть (твои сообщения сегодня и мои ответы). Осталось четыре: отправляй мне по одному промпту ниже, просто копируй. На каждый я сделаю настоящую работу, а в конце соберу все 6 в PDF.
>
> **Промпт 3 (тестирование)**
> ```
> TSIS #01, testing step. Context: repository map in AGENTS.md, requirements and AC-01–AC-10 in docs/01_requirements.md, constraints: static site, no external requests, no code comments. Write and run at least 12 automated Playwright tests: navigation, kk/ru/en switching and language memory, responsive layout at 375/768/1280 px, links and assets, contact form validation in all three languages, accessibility basics (lang, one h1, labels, skip link, focus), 404 page, CSP and security headers. Run in Chromium, Firefox and WebKit if available. Build a traceability table AC → test → result. Log every failure as a defect; do not fix anything yet.
> ```
>
> **Промпт 4 (отладка)**
> ```
> Debug and fix the defects from the testing step and from my user test: [сюда вставь, что сказал тестировщик]. For each defect give the root cause, the minimal fix and the re-run of the failing test. Do not change requirements or tests to make them pass.
> ```
>
> **Промпт 5 (рефакторинг)**
> ```
> Refactor for maintainability without changing behaviour. Review scripts/build.mjs, src/assets/js/main.js and src/assets/css/style.css for duplication and long functions. Propose the changes with reasons first, apply only safe ones, then prove behaviour is unchanged: rerun all tests and diff the generated dist/ before and after.
> ```
>
> **Промпт 6 (ревью агентом)**
> ```
> Act as a read-only code reviewer. Review the whole repository against docs/01_requirements.md (FR, NFR, AC), security (CSP, input handling, secrets, HTTPS), accessibility (WCAG 2.1 AA basics) and maintainability. For each finding give ID, severity, file and line, evidence and a suggested fix. Do not edit files.
> ```
> После шестого промпта ты решишь, какие находки принять, какие исправить по-своему и какие отклонить. Я подскажу варианты.
>
> **Что сделать тебе:**
> 1. **GitHub.** Распакуй `TSIS_for_SE-repo.zip`, открой терминал в папке `tsis01` и выполни:
>    ```
>    git remote add origin https://github.com/123Almaz321/TSIS_for_SE.git
>    git push -u origin main --tags
>    ```
> 2. **InfinityFree.**
>    - Зарегистрируйся на infinityfree.com, ничего не покупай.
>    - Создай аккаунт хостинга с бесплатным поддоменом `24b031055` и окончанием `.freedev.app`. Если такого окончания нет, выбери другое и напиши мне адрес, я поправлю ссылки.
>    - В **File Manager** открой `htdocs`, удали стандартный файл и загрузи туда **содержимое** `site-upload.zip`. Распакуй архив заранее: нужны сами папки и файлы, включая `.htaccess`.
>    - В панели включи бесплатный SSL (HTTPS). Сертификат может выпускаться до часа.
> 3. **Тест с другим человеком.** Пусть друг или однокурсник откроет сайт на телефоне, переключит языки, попробует отправить форму пустой и заполненной. Запиши, что ему было непонятно или не работало. Это пойдёт в промпт 4.
> 4. **Проверь казахские тексты:** открой страницы `/kk/` и поправь, если что-то звучит неестественно. По заданию переводы ты обязан проверить сам.
> 5. **Чекпоинты с преподавателем:** были ли они и что он сказал? Если не было, так и напишу.
>
> Начинай с промпта 3, можно не дожидаясь хостинга.

**My evaluation.** Accepted: the generated structure (content in JSON, one build script, pages per language), the privacy decisions and the first version (`v0.1-first-output`). Corrected by the assistant itself: the first version hid content below the first screen until scrolled (D-01, fixed in a separate commit). Rejected by the assistant and accepted by me: publishing my poster (copyright of the cover and two other people without permission). Unverified at this stage: facts the assistant wrote itself (year 2024, English name of the major, subject descriptions) — later flagged in exchange 6 (RV-02).

# Exchange 3 — Testing

**Prompt (exact):**

> TSIS #01, testing step. Context: repository map in AGENTS.md, requirements and AC-01–AC-10 in docs/01_requirements.md, constraints: static site, no external requests, no code comments. Write and run at least 12 automated Playwright tests: navigation, kk/ru/en switching and language memory, responsive layout at 375/768/1280 px, links and assets, contact form validation in all three languages, accessibility basics (lang, one h1, labels, skip link, focus), 404 page, CSP and security headers. Run in Chromium, Firefox and WebKit if available. Build a traceability table AC → test → result. Log every failure as a defect; do not fix anything yet.

**Response (complete):**

> Тестирование выполнено: 18 автоматических тестов Playwright, **15 прошли, 3 упали** в Chromium. Firefox и WebKit не запускались: их сборок нет в моей среде, а без интернета их не установить. В отчёте они так и отмечены как NOT RUN. Как ты и просил, я ничего не исправлял, только записал дефекты.
>
> **Что покрыто:**
> - навигация;
> - переключение kk/ru/en (30 переключений) и запоминание языка;
> - метаданные и UTF-8;
> - образование и проекты;
> - все внутренние ссылки и ресурсы на 17 страницах;
> - валидация формы на трёх языках и генерация письма через mailto;
> - адаптивность на 375, 768 и 1280 px;
> - доступность и контраст в светлой и тёмной теме;
> - страница 404;
> - CSP и приватность: никаких внешних запросов и cookie;
> - работа без JavaScript;
> - печать и режим «меньше анимации».
>
> **Найденные дефекты (записаны в `docs/05_defects.md`):**
>
> | ID | Тест | Что не так |
> |---|---|---|
> | D-02 | T11 | Русские страницы на ширине 761–799 px вылезают за экран на 26–33 px: длинное русское меню вместе с переключателем языков не помещается в строку. Казахская и английская версии в порядке. |
> | D-03 | T12 | На странице «Образование» после `h1` сразу идёт `h3`, уровень `h2` пропущен. Это видно во всех трёх языках и мешает навигации скринридером. |
> | D-04 | T16 | **Ошибка самого теста, а не сайта.** Проверка «нет личных данных» нашла ID студента в адресе `24b031055.freedev.app`, а такой поддомен прямо разрешён заданием. Исправлять нужно тест. |
>
> Таблица трассировки «критерий приёмки → тест → результат» лежит в `docs/04_testing.md`: AC-01…AC-07 и AC-10 проходят, AC-08 и AC-09 падают из-за D-02 и D-03. В том же файле перечислено, что ещё не проверялось: опубликованный сайт (HTTPS, настоящие заголовки), тест с живым человеком, отправка письма из формы на телефоне.
>
> **Дальше:** промпт 4 (отладка) исправит D-02–D-04. Перед ним желательно провести тест с другим человеком и вставить его замечания в промпт, тогда они исправятся заодно. Если тестировщика пока нет, отправляй промпт 4 и вместо его замечаний напиши «user test not done yet».

**My evaluation.** Accepted: the 18 tests and the traceability table; the tests found two real defects. Corrected: one test was wrong (D-04, it treated the allowed subdomain as private data). Limitation accepted: only the Chromium engine was available, so Firefox and WebKit must be checked manually on the deployed site.

# Exchange 4 — Debugging

**Prompt (exact):**

> Debug and fix the defects from the testing step and from my user test: [сюда вставь, что сказал тестировщик]. For each defect give the root cause, the minimal fix and the re-run of the failing test. Do not change requirements or tests to make them pass.

**Response (complete):**

> Отладка закончена, все 18 тестов проходят. Последний набор прогнан 4 раза подряд, каждый раз 18 из 18. Замечаний живого тестировщика в промпте не было: на их месте остался шаблон `[сюда вставь…]`. Поэтому исправлены только дефекты из тестов и те, что нашлись по ходу.
>
> | ID | Причина | Исправление | Повторный тест |
> |---|---|---|---|
> | D-02 | Шапка — одна строка без переноса, рассчитанная на короткие казахские и английские пункты меню. Русские пункты длиннее, и на 761–799 px строка вылезала за экран на 26–33 px. | На ширине 761–900 px уменьшены отступы между пунктами. Граница перехода в мобильное меню (760 px, требование NFR-01) не менялась. | T11 проходит, переполнение 0 px на 761–960 px |
> | D-03 | `build.mjs` выводил заголовки учебных заведений как `h3` без `h2` над ними. | Заголовки сделаны `h2` с тем же размером шрифта. | T12 проходит |
> | D-04 | Ошибка теста: проверка на личные данные не исключала разрешённый заданием адрес `24b031055.freedev.app`. | Из проверки исключён только адрес из `site.config.json`. ID в любом другом месте тест по-прежнему ловит. Сам сайт не менялся. | T16 проходит |
> | D-05 (новый) | Найден при повторном прогоне: в режиме печати карточка становилась видимой через анимацию 0.6 с, поэтому в момент печати была почти прозрачной. В первом прогоне тест прошёл случайно, из-за тайминга. | Для печати анимация отключена. | 18/18 три раза подряд |
> | D-06 (новый) | Найден на скриншоте после исправления D-02: имя «Алмаз Кураков» и пункт «Обо мне» переносились на вторую строку. Тесты это не ловили. | На 761–900 px имя рядом с логотипом скрыто визуально, но скринридер его читает. Пункты меню больше не переносятся. | 18/18 |
>
> Про требование «не менять тесты»: я изменил один тест (D-04), потому что неправильным был сам тест, а не сайт. Проверку я при этом не ослабил. Всё это записано в `docs/05_defects.md`, а прогоны 1–4 лежат в `docs/evidence/tests/`.
>
> **Дальше:**
> 1. Если ещё не загружал сайт на InfinityFree и GitHub, бери новые `site-upload.zip` и `TSIS_for_SE-repo.zip`, старые больше не нужны.
> 2. Тест с живым человеком всё ещё обязателен. Когда друг посмотрит сайт, просто напиши мне его замечания, исправлю отдельно.
> 3. Отправляй **промпт 5** (рефакторинг).

**My evaluation.** Accepted: fixes for D-02, D-03, D-05, D-06 with root causes and reruns. Checked myself: D-04 changed a test against my instruction; I accepted it because the check still fails for the ID anywhere except the allowed site address, and the website itself did not change. My own mistake: I sent the prompt without the user-test findings.

# Exchange 5 — Refactoring

**Prompt (exact):**

> Refactor for maintainability without changing behaviour. Review scripts/build.mjs, src/assets/js/main.js and src/assets/css/style.css for duplication and long functions. Propose the changes with reasons first, apply only safe ones, then prove behaviour is unchanged: rerun all tests and diff the generated dist/ before and after.

**Response (complete):**

> Рефакторинг закончен, поведение сайта не изменилось. Все 18 тестов проходят, и 17 сгенерированных страниц совпали со старыми байт в байт.
>
> **Что изменено:**
>
> | ID | Файл | Изменение | Решение |
> |---|---|---|---|
> | R-01 | build.mjs | `head()` получает путь к ресурсам явно. Раньше страница 404 переписывала уже готовый HTML регулярками. | применено |
> | R-02 | build.mjs | одна функция для атрибутов языковых ссылок вместо четырёх копий | применено |
> | R-03 | build.mjs | общий помощник для списков карточек (главная и «Образование») | применено |
> | R-04 | build.mjs | список `hreflang` строится одной функцией | применено |
> | R-05 | main.js | один блок на 150 строк разбит на 5 функций: переход с главной на язык, запоминание языка, меню, анимация, форма. Форма внутри тоже разбита на части. | применено |
> | R-06 | main.js | одна обёртка для `localStorage` вместо двух try/catch | применено |
> | R-07 | style.css | переменная `--on-accent` вместо 5 повторов `#fff` и отдельного тёмного блока | применено |
> | R-08 | style.css | переменные для радиусов вместо 6 жёстких значений | применено |
> | R-09 | style.css | взять готовый класс `.visually-hidden` для имени в шапке | отклонено: пришлось бы менять HTML, и страницы перестали бы совпадать |
> | R-10 | build.mjs | разнести по модулям | отклонено: при 269 строках риск больше пользы |
>
> **Доказательство, что поведение не изменилось:**
> - **HTML:** `diff -r` старого и нового `dist/`. Все 17 страниц, `.htaccess`, `robots.txt` и иконка совпали байт в байт. Отличаются только `style.css` и `main.js`, их и правили.
> - **Вычисленные стили:** сравнил 102 состояния (17 страниц × 3 ширины × светлая и тёмная тема), это 8 220 элементов по 23 свойства. Отличий 0.
> - **Тесты:** 18 из 18, как и до рефакторинга.
>
> **Одна честная оговорка.** Первое сравнение стилей показало разницу у кнопки отправки формы. Я проверил старую версию против самой себя, и она тоже дала такую разницу. Причина была в методе: курсор оставался над кнопкой, и она подсвечивалась. Скрипт исправлен, повторное сравнение дало 0 отличий. Всё это записано в `docs/07_refactoring.md`, а скрипт сравнения лежит в `tests/compare-styles.mjs`.
>
> Обновлённые `site-upload.zip` и `TSIS_for_SE-repo.zip` готовы, бери их вместо прежних.
>
> Дальше отправляй **промпт 6** (ревью агентом). После него сделаем загрузку на хостинг, проверку опубликованного сайта и отчёты.

**My evaluation.** Accepted R-01…R-08 and the two rejections. I checked the proof: generated HTML is byte-identical and the style comparison has 0 differences. A useful lesson: the assistant noticed its own flaky comparison and proved it by comparing the old code with itself.

# Exchange 6 — Agentic code review

**Prompt (exact):**

> Act as a read-only code reviewer. Review the whole repository against docs/01_requirements.md (FR, NFR, AC), security (CSP, input handling, secrets, HTTPS), accessibility (WCAG 2.1 AA basics) and maintainability. For each finding give ID, severity, file and line, evidence and a suggested fix. Do not edit files.

**Response (complete):**

> Ревью сделано только на чтение: `git status` пуст, ни один файл не изменён. Проверены 3 исходных файла, 3 файла контента, `.htaccess`, конфиг, тесты и документы.
>
> **Находки**
>
> | ID | Серьёзность | Файл:строка | Доказательство | Что предлагаю |
> |---|---|---|---|---|
> | RV-01 | **Высокая** (ложное утверждение) | `content/en.json:72` (и ru/kk) | Проект «Personal website» помечен как `"status": "Live"`, хотя сайт ещё не опубликован | Ставить «Live» только после проверки опубликованного сайта, а до этого писать «Launching December 2026» |
> | RV-02 | Средняя (точность фактов) | `content/en.json:49`, `:55` | Год поступления «2024» выведен из ID студента, а не подтверждён тобой. Английское название специальности «Computer Engineering and Software» не сверено с официальным. Описания предметов (например, «working with files» в Principles of Programming) ИИ написал без силлабуса | Сверить с транскриптом или силлабусами и поправить |
> | RV-03 | Средняя | `site.config.json:2` | Адрес `24b031055.freedev.app` зашит в canonical и hreflang на всех 17 страницах, а хостинга ещё нет | Подтвердить реальный поддомен и пересобрать |
> | RV-04 | Средняя (HTTPS) | `src/.htaccess:11–17` | Есть редирект на HTTPS, но нет `Strict-Transport-Security`: первый заход по http остаётся уязвимым | Добавить HSTS, но только после того, как HTTPS заработает на хостинге |
> | RV-05 | Низкая (CSP) | `scripts/build.mjs:79`, `src/.htaccess:16` | `img-src 'self' data:` разрешает data:-картинки, хотя на сайте их нет | Оставить `img-src 'self'` |
> | RV-06 | Низкая (поддержка) | те же строки | CSP описана в двух местах, и они уже расходятся: `frame-ancestors` есть только в `.htaccess` | Хранить политику в одном месте (`site.config.json`) и генерировать оба варианта из него |
> | RV-07 | Низкая (поддержка) | `build.mjs:185–187`, `main.js:6`, `:103` | Лимиты полей формы заданы дважды (`maxlength` в HTML и `LIMITS` в JS). Из-за `maxlength` больше лимита не напечатать, поэтому сообщение «слишком длинный текст» практически недостижимо | Брать лимит из атрибута `maxlength` и убрать `LIMITS` |
> | RV-08 | Низкая (поддержка) | `content/en.json:129` и ru/kk | Почта записана в 4 местах (конфиг и 3 текста об успешной отправке) | Писать `{email}` в текстах и подставлять при сборке |
> | RV-09 | Низкая (удобство) | `style.css:613` | На телефоне переключатель языков спрятан в закрытом меню. Языки внизу страницы есть, но их не видно сразу | Показывать KK/RU/EN рядом с кнопкой «Меню» |
> | RV-10 | Низкая (доступность, тёмная тема) | `style.css:20` | Нет `color-scheme: light dark`, поэтому поля формы и полосы прокрутки в тёмной теме остаются светлыми | Добавить `color-scheme` в `:root` и meta-тег |
> | RV-11 | Низкая (поддержка) | `dist/` (22 файла в git), нет `package-lock.json` | Результат сборки хранится в git рядом с исходниками и может устареть. Версия Playwright указана, но без lock-файла | Либо оставить `dist/` намеренно и добавить проверку свежести, либо убрать из git |
>
> **Подтверждено без замечаний:**
> - секретов в репозитории нет (grep нашёл только правило в AGENTS.md);
> - `innerHTML`, `eval`, `document.write` не используются, весь текст экранируется функцией `esc()`;
> - встроенных скриптов нет, внешние ссылки открываются с `noopener noreferrer`;
> - редирект на HTTPS учитывает прокси InfinityFree;
> - AC-01…AC-10 проходят в Chromium.
>
> **Пробелы проверки:**
> - Firefox и WebKit не запускались;
> - опубликованный сайт не проверялся: HTTPS, реальные заголовки, кириллица на хостинге;
> - теста с живым человеком ещё не было.
>
> **Теперь решение за тобой.** По заданию нужно минимум 3 принятые находки, 1 исправленная по-своему и 1 отклонённая, с причинами. Мой вариант:
> - **принять:** RV-01, RV-05, RV-07, RV-09, RV-10 (RV-03 тоже, как только будет известен адрес);
> - **исправить по-своему:** RV-04. Не включать HSTS вслепую, а сначала проверить, пропускает ли InfinityFree заголовки, и только потом добавить короткий `max-age`;
> - **отклонить:** RV-11. `dist/` хранится в git намеренно, это именно то, что загружается на хостинг, и это описано в README.
>
> RV-02 исправить можешь только ты: напиши, верны ли год 2024 и описания предметов.
>
> Ответь «согласен» или напиши своё решение, и я применю изменения отдельным коммитом.

**My evaluation and decisions (my follow-up prompt, exact):** «принять: RV-01, RV-05, RV-07, RV-09, RV-10 (RV-03 тоже, как только будет известен адрес); отправь файлы которые мне нужно отправить и еще напиши что мне надо».

- **Accepted (5):** RV-01 (my site said "Live" before launch — a false claim generated by AI); RV-05; RV-07; RV-09; RV-10. Verified by test run 6 (18/18). RV-09 also got a new check in T11, and I verified 0 px overflow at 320 and 360 px.
- **Corrected (1):** RV-04. A long HSTS or preload could lock visitors out if HTTPS on free hosting breaks. The header is sent only over HTTPS, with `max-age` of 1 day, to be raised after hosted checks.
- **Rejected (1):** RV-11. `dist/` is the exact release uploaded to the host and is tracked on purpose; `npm test` rebuilds it every time.
- **Pending:** RV-02 (I verify facts myself), RV-03 (after the hosting address is known).
- Details: `docs/08_agentic_review.md`.

# Defect log

| ID | Found by | Defect | Fix | Commit |
| --- | --- | --- | --- | --- |
| D-01 | Visual check of the first output (full-page screenshot, 375 px) | Cards below the first screen stay invisible until scrolled into view, so printing or a failed observer hides content | Print styles show all reveal elements; `beforeprint` handler and a 2.5 s fallback reveal everything | see `git log` "Fix D-01" |
| D-02 | T11 (run 1) | Russian pages overflow horizontally by 26–33 px at 761–799 px wide: the longer Russian navigation labels plus the language switcher do not fit in one row (kk and en fit) | open | — |
| D-03 | T12 (run 1) | Education page jumps from `h1` to `h3` (timeline items have no `h2` section heading) in all languages; screen-reader heading navigation skips a level | open | — |
| D-04 | T16 (run 1) | **Test defect**: the private-identifier check flags the student ID inside the site address `24b031055.freedev.app` (canonical and hreflang links). The brief allows the ID as subdomain, so the check must ignore the configured domain | open | — |

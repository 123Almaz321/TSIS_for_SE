# Defect log

| ID | Found by | Defect | Fix | Commit |
| --- | --- | --- | --- | --- |
| D-01 | Visual check of the first output (full-page screenshot, 375 px) | Cards below the first screen stay invisible until scrolled into view, so printing or a failed observer hides content | Print styles show all reveal elements; `beforeprint` handler and a 2.5 s fallback reveal everything | see `git log` "Fix D-01" |

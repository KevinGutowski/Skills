---
type: regex
target:
  source: file
  path: taste/night-shift/index.html
match: not_contains
flags: i
---

data-name\s*=\s*["']?\s*Source\b

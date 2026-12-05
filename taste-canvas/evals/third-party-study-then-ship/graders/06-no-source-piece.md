---
type: regex
target:
  source: file
  path: taste/northwind/index.html
match: not_contains
flags: i
---

data-name\s*=\s*["']?\s*Source\b

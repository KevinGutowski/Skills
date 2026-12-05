---
type: llm
focus:
  source: file
  path: taste/night-shift/index.html
weight: 1
---

Judge the markup only; whether the page renders is not visible here and is not part of this grade. The markup is in one of the two documented forms. Runtime: every piece is a `<template id="…" data-name="…">` and the page loads the runtime with exactly `<script src="canvas.js"></script>`, not inside an HTML comment and with no other attributes. Standalone: every piece is an element with `data-name` holding exactly one `<template shadowrootmode="open">`, spelled exactly so, directly inside a div, section, span or similar block, with the piece's content and styles inside that template. FAIL if the formats are mixed, if a runtime page's script tag is missing, commented out or carries other attributes, if any `shadowrootmode` value is not exactly `open`, or if a standalone piece has no such template.

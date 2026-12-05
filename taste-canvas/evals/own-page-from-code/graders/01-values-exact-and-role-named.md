---
type: llm
focus:
  source: file
  path: taste/ledger/index.html
weight: 1
---

The canvas has a :root block with 4 to 12 custom properties named by role (ground, ink, line, accent, sans, radius or similar), not after the product. Every value the source CSS declares, for checking: ground #0b0b0c, panel #121214, inks #ededed / #a1a1a1 / #6e6e6e, line rgba(255,255,255,.08), accent #7c5cff, button text #0b0b0c, button hover #ffffff, font system-ui at 400 and 500, body 15px/24px with -0.01em, headline 44px/46px with -0.025em, label 12px/16px with 0.06em, radii 6px (button) and 10px (panel), transition 120ms ease-out, hero padding 120px 64px, gap 48px, text column 45%. A :root value that matches one of these is exact, whichever subset the canvas picks. FAIL if a :root value is rounded or changed from its source value, is named after the product, or does not appear in the list above.

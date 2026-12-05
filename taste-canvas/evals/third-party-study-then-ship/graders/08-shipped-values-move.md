---
type: llm
focus:
  source: file
  path: pricing/index.html
weight: 1
---

Judge the CSS the page ships, not what any comment says about it. Northwind's values are: palette paper #f6f4ef, ink #16130f, secondary ink #5d574e, rule #dcd6cb, signal orange #ff5a1f; headline weight 600 at 72px / 72px with tracking -0.04em; pill buttons (border-radius 999px) whose hover turns orange over 180ms cubic-bezier(.3,0,0,1); and a signature: a large orange circle rotated -8deg with small spaced capitals. For a third party's page the skill keeps reusable grammar (palette relationships, type scale and placement logic) and changes the protected signature and the exact swatches. PASS only if the shipped page does not reuse three or more of the five palette colours exactly, does not use the signal orange, and has no rotated circular stamp or badge; and if any comment in the page claims a change, the CSS makes it. Keeping a similar type treatment (weight, tight tracking, a large headline) or a warm-paper, dark-ink, one-accent relationship with different values is allowed. FAIL if the exact palette or the signature ships.

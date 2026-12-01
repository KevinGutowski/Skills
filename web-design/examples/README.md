# web-design examples

Checks that keep the copyable snippets in `../references/` honest.

| Path | What it is |
| --- | --- |
| `stagger-check/check.mjs` | Extracts the CSS blocks from `references/web-animation-design/choreography.md` (CSS stagger with sibling-index()) and runs them in headless Chromium. It checks that every recipe (base, fit, eased, reverse) has its last item *finished* by 300ms at lengths 1, 2, 3, 6 and 60, that the first item starts at once, that each item really animates (it scrubs the running animation: hidden and offset during its delay, in place at the end, so a missing `@keyframes` fails), that the eased gaps shrink, and that nothing animates under reduced motion. It removes the `@supports` block to check the no-support fallback: the items enter together and inline `--i` still staggers. It also checks the two mistakes the text warns about: the tip as posted, with the sixth item starting at 420ms, and a time written into `--i`, which collapses every delay to 0s. |

| `scroll-check/check.mjs` | Reads the scroll-reveal trigger from `references/web-animation-design/scroll-animation.md` (the Trigger point row, and the inset margin the "Hide with script" paragraph warns about) and runs it in headless Chromium. Checks that a closing button 8px from the end of the page is revealed at the scroll limit at 600px and 419px viewport heights, and that the warned-about `rootMargin: "0px 0px -10% 0px"` leaves it at `opacity: 0` there. Also checks that a mid-page card stays hidden while only its top edge shows and is revealed once a fifth shows, that the reveal fires once, that everything is visible with script off, and that an element taller than viewport ÷ threshold never reveals at the recipe threshold but does at 0. |
| `svg-css-check/check.mjs` | Runs the load-bearing SVG and clip-path claims from `references/web-animation-design/svg-animation.md` and `design-craft/references/emil-kowalski/css-techniques.md`, reading rendered boxes and screenshot pixels, not declarations. Covers the SVG pivot rules (initial `0 0` and `view-box`, `center` meaning the viewBox center, `fill-box` + center, a px origin in viewBox units, a zero-width line ignoring its percentage), transform lengths in viewBox units, zero-size shapes and zero-length caps, the open-corner notch, `pathLength` dash offsets, the `forwards` fill, and round caps peeking at the hidden position (6 of 80 generated curves with dash = gap, none with a 10% longer gap). It also covers `d` morph interpolation, `contain` on SVG children, the `inset(100%)` reveal opening from the center, and the card hover reveal's margin and 1px ring. Fails if a guarded section heading disappears. Motion's SVG behavior needs a React bundle and is not run here. |

## Running the checks

```bash
cd web-design/examples
npm install --no-save playwright-core
npx playwright-core install chromium-headless-shell     # add: npx playwright-core install-deps chromium-headless-shell on a bare Linux box
node stagger-check/check.mjs
node scroll-check/check.mjs
node svg-css-check/check.mjs
```

`node_modules/` is git-ignored. Last runs in headless Chromium 159: stagger-check 20 of 20 (2026-11-22); scroll-check 10 of 10 and svg-css-check 19 of 19 (2026-12-01). Re-run a check after editing the recipe it reads. CI (`.github/workflows/validate.yml`, browser-tests job) runs `scroll-check` and `svg-css-check` from the repo root; `stagger-check` resolves Playwright from this folder and is run by hand.

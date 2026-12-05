# Sources

## Primary

- *Julien Thibeaut (ibelick), `extract-taste` skill — https://github.com/ibelick/skills, `skills/extract-taste/` at commit `aa3806d` (2026-12-04), MIT.* Read in full: `SKILL.md`, `measure.mjs` (625 lines), `canvas/index.html` (the template), and the first part of `canvas/canvas.js` plus a grep of the rest for network, storage and code-evaluation calls. Paraphrased; nothing vendored. Listed at https://www.ui-skills.com/skills/ibelick.
- Upstream's `create-canvas` skill (same repo and commit) is the basis of the canvas runtime; its general rules were folded into `design-prototyping` (methods, comparison canvas), not here.

## What was run here (2026-12-04 and 2026-12-05)

Chromium from Playwright 1.49.1 (build 1148), Node 24, local files only. On 2026-12-04 the browser ran as root through a wrapper that adds `--no-sandbox` (`measure.mjs` does not pass the flag, and Chromium will not start sandboxed as root). On 2026-12-05 `site` was re-run as an ordinary user with the sandbox on, which worked without any flag and reproduced the hover-fill blind spot below; that is the setup SKILL.md asks for on public URLs.

- `site` on a local fixture page (known type, colours, one used and one unused `@keyframes`, a hover transition, a `<canvas>` covering 44% of the first screen). Held: type rows weighted by characters, used vs unused keyframes separated, the canvas/video warning, root variables, rest and hover shots, two phone screens. Did not hold: the button's resting `#111` fill was missing and its `#ff4f00` hover colour was tallied instead (the digest runs right after the hover shots). Recorded as a blind spot in [measuring.md](measuring.md).
- `image` on the repo's 2400 × 600 cover: palette with shares and `grid.png`.
- `check` on the unmodified template (failed on placeholders, the example pieces and the missing Application piece) and on a copy seeded with faults (caught a coordinate in a rule, motion without reduced motion, a duplicated large line, a stray picture file; warned on text touching the frame).
- `shot` of the template canvas: no console errors.
- Cap-height ratios of six local sans faces with fontTools (0.688-0.739), against upstream's ÷ 0.7 / ÷ 0.66 rule.
- `check` on a copy with `canvas.js` removed: the gate rendered zero pieces (it failed here only on the resulting console error; a QA review saw the same case exit 0). `preflight.mjs --shots` on that copy reported 0 of 7 pieces shot. That gap is why preflight exists.
- Declarative shadow DOM for the standalone format: a piece in a `<template shadowrootmode="open">` rendered with its scoped styles, `:host` ground and inherited `:root` values, with no script.
- Which declarative shadow roots attach (Chromium 1148, as an ordinary user with the sandbox on, 2026-12-05): `open` quoted or unquoted, `OPEN`, and `closed` on a custom element attached; `shadowrootmode="opened"` left the template inert and the host 0px tall; a template inside a `<button>` stayed inert. `preflight.mjs` is stricter: it accepts only `shadowrootmode="open"` spelled exactly, after a QA review found `" open "` left a piece blank while the earlier, browser-mirroring check passed it.

## This skill's own script

`scripts/preflight.mjs`, written here, not from upstream. Unit and CLI tests in `scripts/preflight.test.mjs` (run in CI), including each failure a QA review reproduced on 2026-12-05: a commented-out runtime script tag, shots left from an earlier run, `shadowrootmode="opened"`, longhand `transition-duration`, and an unquoted `src=source.png` outside the Source piece. It parses the HTML into elements rather than matching text, because each of those failures came from a text match that a comment, a longhand property or a missing quote got past. It reads the header with the same rule as upstream's gate (a rule is a line starting with `- `), so the two cannot disagree on the rule count.

Evals (2026-12-05): the three cases in `evals/` through `claude plugin eval`, one run per arm; results in [coverage-gaps.md](coverage-gaps.md). The runner's sandbox needed `bubblewrap` and `socat` installed.

Not run: `site` against a real third-party website, `crop`, `pick`, `grid` on its own, the video path, and a full canvas built end to end from a real source.

## Corroborating sources already in this library

- Reference-derived constraints beat adjectives; rules bound to visible evidence: Jaytel's Taste (`docs/taste-source-mining-2026-06.md`), folded in `creating-skills` (converting-visual-references-to-skills).
- "Would an agent get this wrong without it?" as the test for a line: this repo's Encode vs Link Out rule (`docs/skill-library-ops.md`); here, the test for a rule.
- Limits of extracting a third party's system from one public page: `extract-design-system`, in `design-systems` (field-notes).
- Reference boundary, similarity dial, protected signature: Meng To's skills in `working-with-ai` (reference-to-build-prompt). This skill's exact-values position is the opposite school; the routing rule is in SKILL.md.

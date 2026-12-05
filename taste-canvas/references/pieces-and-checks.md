# Pieces, build rules and the check gate

*Scope: steps 3-6 of a taste canvas: which pieces to make for each medium, how each piece is built, what the upstream `check` gate catches and misses, and how to compare against the source. Triggers: palette piece, type scale piece, signature piece, application piece, template, data-w, check failed, compare with source.*

## Contents

- The piece set
- Pieces come from the medium
- Two formats
- Building a piece
- The source: working copy only
- The check gate
- Preflight: what the gate does not check
- Compare, then stop
- The canvas runtime

## The piece set

Each piece is one element at real size, small enough to read when the whole canvas fits: 200-720 wide. Named kind first, then content: `Button · primary, hover and press`. No piece repeats another: each drawn object and each headline appears once on the whole canvas, and the type scale uses its own copy.

| Piece | Always? | What it holds |
|---|---|---|
| `Palette · …` | yes, first | One strip of every colour the source really uses, each band as wide as its share; below it, each colour's hex, role and where it appears. Light and dark modes both shown when the source has both. |
| `Fonts · …` | yes (a source with no lettering: `Fonts · none in the source, chosen for the application`, showing the faces the Application uses, the choice recorded under `Swaps`; the gate fails without the piece) | One specimen per family, set in the face: a large "Aa", alphabet and digits, one line per weight in use and what it is for, the family name and its swap. |
| `Type scale · …` | yes (no lettering: the Application's styles, labelled as chosen) | Every text style in use, largest first, each a line of real copy at real size, labelled `role · weight · size/line · tracking`. |
| `Signature · …` | yes, one, up to 960 wide | The moment people remember, rebuilt at full fidelity: the product under the giant headline, the moving gradient, the illustration style. Pictures drawn in CSS, SVG or `<canvas>` with the source's light, material and colour; never their photos, never a grey box. |
| Elements | 2-3 or more | The source's own elements with their states side by side. |
| `Layout · …` | at most one | Rhythm and proportion; wider than 720 only if the rhythm needs it. No other piece is a section or a page. |
| `Application · …` | yes, one, ≤ 640 wide | The taste on something the source does not have, in the same medium, built only from the values and rules. A site → a settings card, an empty state, a dialog. A cover → a ticket, a tote, a gig poster. A photo → another scene in its light. |

Typical sets: a website is Palette, Fonts, Type scale, Signature, a button, two or three other elements, Motion if it moves beyond its states, Application. An image is Palette, Fonts and Type scale (for one with no lettering, the faces chosen for the Application, labelled as chosen), Signature, two or three of its marks, Application: 6-9 pieces. A page that switches to dark bands puts at least one element on the dark ground the way the source sets it.

The Application piece is the canvas's held-out test. If the values and rules cannot produce a convincing element the source never drew, the rules are describing the source, not its taste: go back to step 2.

## Pieces come from the medium

Name only things the source is made of. A poster has no buttons; a site has no brush strokes it does not show.

- **Interface** (site, app): elements with states side by side (rest, hover, press, focus, selected, disabled): buttons and links, pills, inputs, a card, a list row, tabs, toggles, icons, a menu. Corners and depth as one piece of small tiles. **Motion:** each signature movement seen on the page, as a small loop. A hover already shown in an element's states needs no piece of its own.
- **Image** (cover, poster, photo, painting, print): its marks: shapes and line, lettering, grain or paper, the crop and how a picture sits in the frame. No states, no motion.
- **Video:** its cuts, moves and timing, each as a small loop; its stills as an image.
- **Object:** materials and finishes at a size where they read (metal, glass, fabric; not dots), and its proportions.

## Two formats

**Runtime (default).** Each piece is a `<template id data-name data-w>` in `index.html`, mounted by upstream's `canvas.js` beside it (copied from the installed skill's `canvas/`, with upstream's `LICENSE` copied as `canvas.LICENSE`) and loaded by `<script src="canvas.js"></script>` exactly as the template has it: `type="module"` is blocked when the page is opened from a file, and `nomodule` or `async` change when or whether it runs. This gives pan and zoom, copyable names, saved layout, `?solo=<id>`, and upstream's `check` gate. Without `canvas.js` the page is blank, because a `<template>` never renders by itself.

**Standalone (fallback, when the runtime cannot be installed).** No script: each piece is an element carrying `data-id` and `data-name`, holding one `<template shadowrootmode="open">` (declarative shadow DOM). The browser attaches the shadow root while parsing, so scoped styles and `:host` work exactly as in the runtime format, and `:root` values inherit into every piece (checked here in Chromium 131). Lay the pieces out with plain CSS (`display: flex; flex-wrap: wrap; gap: 64px`) and put each name in a `<p>` above its frame. A piece that needs a script reaches its root with `document.querySelector('[data-id="reveal"] .frame').shadowRoot`.

```html
<section class="piece" data-id="primary-action" data-name="Button · primary, hover and press">
  <p>Button · primary, hover and press</p>
  <div class="frame" style="width: 420px">
    <template shadowrootmode="open">
      <style>:host { display: grid; place-items: center; padding: 40px; background: var(--taste-ground); } …</style>
      <button type="button">…</button>
    </template>
  </div>
</section>
```

Upstream's `check` does not read this format; `preflight.mjs` does, and fails on a piece whose template is not exactly `shadowrootmode="open"` directly inside a block that can host a shadow root: any other value leaves the template inert and the piece blank. Run it, take a screenshot of the page in any browser, and run the rest of the gate's list by hand. Say in the report which format was used and that the upstream gate did not run.

Building with either format is the same: values in `:root`, the header comment, one self-contained piece per element.

## Building a piece

```html
<template id="primary-action" data-name="Button · primary, hover and press" data-w="420" data-h="200">
  <style>:host { display: grid; place-items: center; height: 100%; background: var(--taste-ground); } …</style>
  <button type="button">…</button>
</template>
<script>taste.setup('primary-action', (root) => { /* optional; return a cleanup */ })</script>
```

- Each template is self-contained: its `<style>` is scoped and `:host` paints the source's ground. Fonts load once, by `<link>` in `<head>`.
- Values exactly as measured (`-0.025em`, `510`, `rgba(255,255,255,.08)`), through the `:root` values where one exists. A piece at another scale than the source scales every value, and the header says so.
- `data-w` is the element plus a little of its ground, so no text touches the frame. Omit `data-h` to fit content; omit `data-x`/`data-y` to pack in order.
- Real elements with `:hover`, `:active`, `:focus-visible`. To show states side by side, upstream's template adds state classes (`.is-hover`) alongside the real pseudo-classes, so each state is visible at rest and still works under the pointer. `white-space: pre` for code.
- Motion plays on its own in a calm loop with a pause between runs, has a Pause button, and has a `prefers-reduced-motion` rule that shows the end state, still. A script that drives motion (a `taste.setup` callback) checks `matchMedia('(prefers-reduced-motion: reduce)')` and shows the end state itself. Motion values come from the source here; for product motion values in general → `web-design` (web-animation-design).
- A `<canvas>` sizes from `clientWidth`/`clientHeight` (never `getBoundingClientRect`, which the zoom scales) and redraws in a `ResizeObserver`.
- Original content only, in every piece including Signature: new copy in the source's voice, an invented product name, pictures drawn in its colours and light. Search the pieces for the source's headline, name and dates before handing over; preflight cannot, since it does not know the source.

## The source: working copy only

While building, copy an image source (for a URL, the first desktop screen) as `source.<ext>` beside the canvas and show it in a `Source · …` piece placed first, with its size and where it came from. It is the only place the source's pictures, names and logos appear: no crops in other pieces, no other picture files. Add a `.gitignore` beside it containing `source.*`. Crops and working captures stay in the temp folder.

The git-ignored file is missing from every clone, so a Source piece left in `index.html` shows a broken image there; and a folder that is copied or zipped instead carries the file with it. Before committing or sending, delete the Source piece, move `source.*` back to the capture folder, run `preflight.mjs <canvas>` without `--local` (it fails while the piece, any reference to `source.*` in an attribute, CSS or script, or the file itself remains), and open the file again. For a later comparison, put the file and the piece back in the working copy.

## The check gate

`M check taste/<slug>/index.html <tmp>` exits non-zero on problems, then shoots every piece alone at 1:1 (2×) for comparison.

**Fails on:** template placeholders left in the header or title; example pieces left in; fewer than 3 or more than 6 rules; a rule without a number, over 130 characters, or pinned to a position (`x = 752`, `(120, 40)`, `at x`); fewer than 4 `:root` values; a missing Palette, Fonts, Type scale, Signature or Application piece; fewer than 6 or more than 14 pieces; pieces wider than 720 other than one Layout and one Signature (≤ 960); the same large line (28px or more) in two pieces; picture files beside the canvas other than `source.*`, a source without its `.gitignore`, or the source used outside the Source piece or from a script; duplicate ids or names; a font that falls back; motion without a reduced-motion rule; an interactive piece with no `:focus-visible`; console errors.

**Warns on:** remote files a piece loads, content cut off by `data-h`, text touching the frame edge, a `:host` with no background, and a flat grey box standing in for a picture.

**It can pass a canvas that rendered nothing.** It counts and shoots only the pieces the runtime mounted, so a missing `canvas.js` or a script error before mount leaves it with nothing to fail on (QA saw exit 0 and zero pieces; here, the same canvas also failed on its console error). A reused output folder makes it worse: shots from an earlier run sit there looking like a pass. Run it into a new, empty folder each time; `preflight.mjs --shots` fails on a missing shot and on one older than `index.html`.

Seen here: on the unmodified template it failed on placeholders, the six example pieces, and the missing Application piece. On a copy seeded with faults it caught a coordinate in a rule, motion with the reduced-motion rule removed, the same headline in two pieces, and a stray picture file, and warned on text touching the frame.

**What it cannot see.** The motion and focus checks test that the text `prefers-reduced-motion` or `:focus-visible` appears in the piece, not that the rule works or is visible. The grey-box warning keys on class and label words (`photo`, `image`, `hero`, …), so an unnamed grey `div` passes. Nothing checks that values are *right*: a canvas can pass with every number wrong. That is what the comparison is for.

## Preflight: what the gate does not check

`node <this skill>/scripts/preflight.mjs <taste/slug/> [--local] [--shots <dir>]` reads the file without a browser. It parses the HTML into elements the way a browser does for these purposes: a tag inside a comment is not there, template contents belong to their template, attributes count quoted or not. Tested in `scripts/preflight.test.mjs`.

- **The header as the gate parses it:** a comment among `<body>`'s children with `Feels`, `Rules`, `Swaps`, `Avoid`; 3-6 rules, each on a line starting with `- ` (a line written `1.` is reported, because the gate counts it as nothing), each with a number, ≤ 130 characters, no coordinates; no template placeholders.
- **The format, in the documented forms only** (stricter than a browser, so a spelling a browser may or may not accept never passes): runtime pieces with `canvas.js` beside the file, exactly `<script src="canvas.js"></script>` (not commented out, no other attributes) and a licence notice; or standalone pieces, each with exactly one `<template shadowrootmode="open">` (that spelling only) directly inside a div, section, span or other element that can host a shadow root. Never a mix.
- **The pieces:** Palette, Fonts, Type scale, Signature and Application present; 6-14 pieces; no duplicate ids or names; no upstream example left in; 4-12 `:root` values.
- **Inside each piece**, read from its own template or shadow root only (a rule in `<head>` does not reach a shadow root): a button, link, input or other focusable element needs a `:focus-visible` style. Advisory only: CSS that looks like motion (`transition` or `animation`, shorthand or longhand, in a `<style>` or a `style` attribute; `@keyframes`) with no `prefers-reduced-motion: reduce` rule in the piece, and not declared only under `no-preference`, gets a warning. A `0s` transition looks the same as a real one in the text, so the browser's reduced-motion pass decides. CSS comments do not count.
- **Scripts, advisory only:** a page script or `taste.setup('<id>', …)` callback, each read on its own, that calls `requestAnimationFrame`, `.animate(`, `setInterval(` or `setTimeout(` and never mentions `prefers-reduced-motion` gets a warning. A timer may drive motion or only reset a label, and the text cannot tell which; the reduced-motion pass in the browser (SKILL.md, step 5) decides. A script that does move something checks `matchMedia('(prefers-reduced-motion: reduce)')` itself, as upstream's `reveal` callback does: a CSS media rule does not stop a script. Scripts inside a runtime `<template>` are not read; the runtime removes them before mounting.
- **`--shots <dir>`:** every piece id has `<id>.png` in the gate's output folder, written after `index.html` last changed; shots for ids not in the canvas are reported as leftovers.
- **The source.** By default it checks the folder as it will be handed over: no Source piece, no `source.*` referenced from any attribute, CSS or script, and no `source.*` file in the folder (ignored or not). With `--local`, the working copy: at most one Source piece, the only place `source.*` may be referenced, its file present and covered by `.gitignore`.

It exits 1 on any problem (warnings never fail it) and prints "static checks only" every time. What it cannot establish: that pieces render or look right, that motion stops under reduced motion, or that values match the source. The browser step and the comparison do that.

## Compare, then stop

Put each solo shot beside the same part of the source and fix the first difference you see, then the next, in this order: size and weight of the largest type; line height and tracking; ink levels; hairlines and radii; spacing; states and timing. Stop when, apart from the words, the two are interchangeable. The Application piece has no source: check it against each rule and each Avoid, one by one.

## The canvas runtime

Upstream's `canvas.js` (plain script, no build, works from `file://`) follows its `create-canvas` skill: names above pieces copy on click, move handles (drag or arrows), pan by dragging empty space, Space-drag, middle-drag or two-finger scroll, zoom with ⌘/Ctrl-scroll, pinch, `+` `−`, `1` fits, `0` resets. Layout is saved per page; pieces, names and sizes always come from the file. `?solo=<id>` shows one piece alone. No theme switch: each piece carries the source's theme. For a dark source, set `--canvas`, `--canvas-ink`, `--canvas-ink-strong`, `--canvas-panel` and `--canvas-line` in `<head>`. The general rules for agent-built comparison canvases → `design-prototyping` (methods, comparison canvas).

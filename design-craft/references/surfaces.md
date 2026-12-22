# Surfaces

## Contents
- Concentric Border Radius
- Optical Alignment (blur test, ink-centroid measurement)
- Shadows Instead of Borders
- Natural Shadow Stacks
- Dark Mode Edge Highlights
- Elevation Systems & Light-Source Shadows
- Eased Gradients (incl. fading over texture: add blur)
- Translucent Materials on the Web
- Backdrop Blur × mix-blend-mode (Chrome Gotcha)
- Image Outlines
- Noise / Grain Overlay
- Document Canvas Background
- Scroll Fades
- Minimum Hit Area (incl. contiguous rows: no dead zones in menus and lists)

Border radius, optical alignment, shadows, eased gradients, backdrop blur, image outlines, grain, the document canvas, scroll fades, and hit areas.

## Concentric Border Radius

When nesting rounded elements, the outer radius must equal the inner radius plus the padding between them:

```
outerRadius = innerRadius + padding
```

This rule is most useful when nested surfaces are close together. If padding is larger than `24px`, treat the layers as separate surfaces and choose each radius independently instead of forcing strict concentric math.

*Practical UI*'s fixed radius tokens — 8/16/32pt for small, medium, and large elements — can set the *base* sizes, but when surfaces nest, the concentric formula wins: derive the outer radius from inner + padding rather than picking both from the token set.

### Example

```css
/* Good — concentric radii */
.card {
  border-radius: 20px; /* 12 + 8 */
  padding: 8px;
}
.card-inner {
  border-radius: 12px;
}

/* Bad — same radius on both */
.card {
  border-radius: 12px;
  padding: 8px;
}
.card-inner {
  border-radius: 12px;
}
```

### Tailwind Example

```tsx
// Good — outer radius accounts for padding
<div className="rounded-2xl p-2">       {/* 16px radius, 8px padding */}
  <div className="rounded-lg">          {/* 8px radius = 16 - 8 ✓ */}
    ...
  </div>
</div>

// Bad — same radius on both
<div className="rounded-xl p-2">
  <div className="rounded-xl">          {/* same radius, looks off */}
    ...
  </div>
</div>
```

Mismatched border radii on nested elements is one of the most common things that makes interfaces feel off. Always calculate concentrically.

### Inset, not just padding — and the zero floor

The inset is the distance between the two *edges*, which is the parent's padding **plus its border**: "If the parent has a border, include its width too." (Gustavo Fior, *Craft*, craft.gustavofior.com/nested-border-radius.) Design systems usually fix the outer radius first, so run the formula backwards — `inner = outer − inset` — and clamp it: "The inner radius cannot go below zero." When the inset exceeds the outer radius, the inner corner is square.

```css
.card { --r: 16px; --inset: calc(var(--pad) + var(--border-w)); border-radius: var(--r); }
.card > .media { border-radius: max(0px, calc(var(--r) - var(--inset))); }
```

Fior's worked values: card 16px outer / 8px inset → 8px media; menu 12px outer / 4px inset → 8px highlighted item. Tune by eye rather than by formula when the inset changes around the component, the inner element does not reach the corner, or the two surfaces use different corner shapes (e.g. squircle outside, circular inside).

## Optical Alignment

When geometric centering looks off, align optically instead.

See also:
- `swiftui` (sf-symbols) → "Glyph craft". Apple's WWDC 2017 rule for optical positioning: asymmetric glyphs that are perfectly centred "just look off", so nudge a play triangle right and a share arrow up, and bake the offset into the asset so the code only has to centre it. That is the same preference as the SVG-path fix below.
- [alignment-pass.md](alignment-pass.md) when the problem is edges, not one icon's centre: rows whose labels, icons or counts miss a shared line.
- `design-systems` (icon-systems) → "Optical adjustments" and keylines. These are corrections made while drawing the set: circles drawn larger than squares, notches where lines meet, thinner strokes where lines converge, dots sized by role, and separate drawings per size. They come before any placement nudge.

> "Junior designer: This is not aligned. Senior designer: It's optically aligned." — Stammy, https://x.com/stammy/status/1276602518693445637

Optical alignment "means nudging things until they look right, then keeping the nudge" (Gustavo Fior, *Craft*, craft.gustavofior.com/optical-alignment). The nudge is per icon: "The amounts are tiny and specific to each icon, so this is a per icon decision, not a global rule." Don't turn one icon's 1px offset into a token applied to the whole set.

### Finding the Nudge: The Blur Test

To *measure* an optical offset instead of guessing, blur the icon: add a heavy `filter: blur()` to it in the inspector (or squint), and the glyph collapses into a soft blob of ink. The blob sits at the icon's visual weight, not its bounding box, so if it lands off the center of the button, the nudge you need is the distance back. "Sharp edges hide this, because your eye reads the outline and trusts it. Blur removes the outline and leaves only the weight." (Fior)

```css
/* Temporary diagnostic — never ship */
.icon-under-test { filter: blur(6px); }
```

Then encode the result as the smallest stable unit (`translate-x-px`, `transform: translateX(1px)`, a quarter-pixel `translate` for small icons, or a viewBox fix in the SVG) and keep it. To get the number instead of eyeballing it, use the script in the next subsection.

### Measuring the Nudge: Ink Centroid

The blur test, done with numbers. Nil.Dev's demo (X 2124194975571230845, 2026-11-21) puts an edit (pencil-in-square) icon and a trash icon in round buttons. Both are "Centred by its box": box centre `12.00, 12.00` in a 24-unit viewBox. Then a dot marks each glyph's visual weight ("But the eye weighs the shape"):

| Icon | Box centre | Weight (ink centroid) | Off by (rendered px) | Nudge |
|---|---|---|---|---|
| Edit | 12.00, 12.00 | 11.29, 12.66 | 0.41px left, 0.38px low | x +0.50, y −0.50 px |
| Trash | 12.00, 12.00 | 11.97, 12.29 | 0.17px low | x 0.00, y −0.25 px |

Rules the demo shows:

- **Centre the weight, not the box.** Find the ink centroid and move the icon until it sits on the container's centre: nudge = container centre − centroid, in rendered pixels. The ink centroid is the mean position of the icon's painted pixels, each weighted by how strongly it is painted. The video shows its weight point but not how it computes it.
- **Check each axis on its own.** A mirror-symmetric icon still needs a vertical check. The trash can is symmetric left to right, but its open body puts more ink low, so it takes a y-only nudge. "It's symmetric, so geometric centering is fine" is true only on the axis of symmetry.
- **Offsets shrink with render size.** ViewBox offsets scale by rendered size ÷ viewBox size. The demo's px offsets match a 24-unit icon drawn at about 14px; that is our inference from 0.71 × 14/24 ≈ 0.41, since the video does not state the size. The demo's two icons, at about 14px, took 0.25–0.5px, and a filled play triangle at 14px takes 0.75px (below). The 1–2px rule of thumb is for triangles and arrows at ~24px. Measure your own icons rather than reusing either range.
- **Snap to a grid and keep the numbers.** The demo rounds to 0.25px steps (0.41 → 0.50, 0.17 → 0.25) and prints the nudge under each icon. Keep one nudge per icon (see Fior above) and store it with the icon's definition, so the value is explained and can be reviewed.
- **Review with an overlay and a switch.** The video draws the box centre as a red crosshair and the weight as a blue dot, then flips an "Optical centring" switch. Before/after on the same screen shows a sub-pixel change that a lone screenshot hides.

Measure, don't assume. Lucide's `square-pen` and `trash-2` measure within 0.1px of centre at 14px (script below, 2026-11-22), so those two need no nudge. The demo's set differs. Some sets build optical balance into the drawing; SF Symbols do it with margins (`swiftui` (sf-symbols)).

**Measuring from rendered pixels: `design-craft/scripts/optical-nudge.mjs`.** This is an optional Node script that drives headless Chromium (Playwright). It works by observation, not by modelling the page:
- **Where the ink is.** It screenshots each container (button, chip, avatar) with the icon shown and with the icon at `opacity: 0`. Each pixel's weight is how much its colour changes. For a one-colour icon on a flat background that matches the ink centroid above. A multicolour icon, or one on a gradient or image, is weighted by contrast with what is behind it, which can differ from its coverage.
- **How CSS px map to the screen.** It moves the icon 4 CSS px on each axis and watches where the ink goes, so scaled, mirrored and rotated ancestors are measured rather than computed.
- **The answer.** It solves for the nudge, snaps it to 0.25px, applies it, and measures again.

```bash
# from the repo root (Node must be able to resolve playwright-core from design-craft/scripts)
npm i --no-save playwright-core && npx playwright-core install chromium-headless-shell
npx playwright-core install-deps chromium-headless-shell   # bare Linux only: Chromium's system libraries (needs root)
node design-craft/scripts/optical-nudge.mjs http://localhost:3000/settings 'button.icon-button'
# {"i":0,"offX":-0.78,"offY":0,"nudgeX":0.75,"nudgeY":0,"translate":"0.75px 0px","afterX":-0.03,"afterY":0,"centred":true}
```

- **Pass the container, not the icon.** The script measures against the element the icon should sit centred in, and only the icon moves. `--icon <selector>` picks the icon inside each container (default `svg`).
- **Put the printed `translate` in the icon's CSS.** It is the icon's existing `translate` with the nudge added. `-50% -50%` and nested math are kept as written: `-50% -50%` becomes `calc(-50% + 0.75px) -50%`. Don't write the bare nudge over an existing offset: that drops the old offset.
- **Trust it only when `centred: true`.** `afterX`/`afterY` are measured with the value applied, and `centred` means each axis is within half a grid step. The script exits 1 if any container failed or did not end up centred, so it can gate CI. It restores the page unless you pass `--apply`, and never writes to disk.
- **Once the value is settled, move the paths** in the SVG for icons you own, so the component code only has to centre it. On 1x screens a fractional translate can soften thin strokes, so check there.

What it covers is fixed. Cases outside this list are out of scope; use the blur test there.
- **Supported:** what one element paints in its resting state. That includes stylesheet paint, sprites, clipping, filters, descendants that set their own visibility, positioning and margins, and the element's own transforms. Scaled, mirrored or rotated ancestors are supported too, as is an existing `translate` in any unit.
- **Refused with an error:** an icon that paints nothing visible (or only in the colour behind it), one whose ink does not move when nudged, one whose measured ink falls outside its own box, and a container outside the viewport.
- **Not measured:** hover, focus and animated states. The pointer never enters the page and animations are disabled.

`design-craft/scripts/optical-nudge.test.mjs` is the regression check. Re-run it after editing the script. Each case is measured, nudged and measured again from rendered pixels. It passed 47/47 on 2026-11-22.
- **Checks on the measurement itself.**
  - A filled square drawn 2px right of centre measures 2.000, 0.000.
  - A square button at the viewport's (0, 0) with a hover style needs 0. This catches capture-origin and hover errors, which also fool a second measurement.
  - An icon whose second dot sets `visibility: visible` needs 0. This catches a hidden frame that still paints.
- **Shape.** A filled play triangle at 14px needs 0.75, the same rightward nudge as Play Button Triangles below. The same holds through a sprite `<use>`, inside a `scaleX(-1)` ancestor, and on x inside a `rotate(90deg)` ancestor. Mirrored by the icon's own transform, it needs −0.75.
- **Placement.**
  - A circle pushed 3px left, by `position: relative` or by margin, needs 3.
  - 1px left inside a `scale(2)` ancestor needs 1 CSS px.
  - `translate: 1px 0` composes to `0px 0px`.
  - `-50% -50%` and `calc(-50% + min(20%, 1px)) -50%` are kept.
- **Paint and clipping.** A stroke painted from a stylesheet matches its attribute-painted twin. Ink clipped by `preserveAspectRatio="slice"` does not count.
- **Command line.** It works on a strict-CSP page, and exits 1 when a measurement fails.

### Buttons with Text + Icon

Use slightly less padding on the icon side to make the button feel balanced. A reliable rule of thumb is:
`icon-side padding = text-side padding - 2px`.

```css
/* Good — less padding on icon side */
.button-with-icon {
  padding-left: 16px;
  padding-right: 14px; /* icon side = text side - 2px */
}

/* Bad — equal padding looks like icon is pushed too far right */
.button-with-icon {
  padding: 0 16px;
}
```

```tsx
// Tailwind
<button className="pl-4 pr-3.5 flex items-center gap-2">
  <span>Continue</span>
  <ArrowRightIcon />
</button>
```

### Play Button Triangles

Play icons are triangular and their geometric center is not their visual center. Shift slightly right. The 2px below suits a ~24px icon; at 14px a filled triangle measured 0.75px, so scale the nudge with the size or measure it:

```css
/* Good — optically centered */
.play-button svg {
  margin-left: 2px; /* shift right to account for triangle shape */
}

/* Bad — geometrically centered but looks off */
.play-button svg {
  /* no adjustment */
}
```

### Asymmetric Icons (Stars, Arrows, Carets)

Some icons have uneven visual weight. The best fix is adjusting the SVG directly so no extra margin/padding is needed in the component code.

```tsx
// Best — fix in the SVG itself
// Adjust the viewBox or path to visually center the icon

// Fallback — adjust with margin
<span className="ml-px">
  <StarIcon />
</span>
```

### Shape Weight

Different silhouettes carry different visual weight at the same box size: "when a circle or triangle is drawn inside the same box as a square, it appears smaller to the eye" (Fior). When an icon set or avatar/badge system mixes silhouettes, let circles and triangles overshoot the square's box slightly so they read as equal mass — the same reason icon keylines draw the circle larger than the square (`design-systems` (icon-systems) holds the per-size keyline method). Equal geometric size is the wrong target; equal perceived mass is.

### Chrome 13px Baseline Gotcha

"If you use 13px font size for your flex-centered button content spans, chrome seems to render its baseline 1px off (lower). If you use 13.01px it aligns correctly. Because browsers." — "Yes 1px off matters. It always matters." (Briggs)

> ⚠️ Staleness: Chrome behavior observed March 2023 — verify the 1px-low baseline still reproduces before shipping the `.01` workaround.

## Shadows Instead of Borders

For **buttons, cards, and containers** that use a border for depth or elevation, prefer replacing it with a subtle `box-shadow`. Shadows adapt to any background since they use transparency; solid borders don't. This also helps when using images or multiple colors as backgrounds — solid border colors don't work well on backgrounds other than the ones they were designed for.

**Do not apply this to dividers** (`border-b`, `border-t`, side borders) or any border whose purpose is layout separation rather than element depth. Those should stay as borders.

### Shadow as Border (Light Mode)

The shadow is comprised of three layers. The first acts as a 1px border ring, the second adds subtle lift, and the third provides ambient depth:

```css
:root {
  --shadow-border:
    0px 0px 0px 1px rgba(0, 0, 0, 0.06),
    0px 1px 2px -1px rgba(0, 0, 0, 0.06),
    0px 2px 4px 0px rgba(0, 0, 0, 0.04);
  --shadow-border-hover:
    0px 0px 0px 1px rgba(0, 0, 0, 0.08),
    0px 1px 2px -1px rgba(0, 0, 0, 0.08),
    0px 2px 4px 0px rgba(0, 0, 0, 0.06);
}
```

### Shadow as Border (Dark Mode)

In dark mode, simplify to a single white ring — layered depth shadows aren't visible on dark backgrounds:

```css
/* Dark mode — adapt to whatever setup the project uses
   (prefers-color-scheme, class, data attribute, etc.) */
--shadow-border: 0 0 0 1px rgba(255, 255, 255, 0.08);
--shadow-border-hover: 0 0 0 1px rgba(255, 255, 255, 0.13);
```

**Alternate school: lighter fill, solid outline, black drop** (Kosta, [tactile-design.md](tactile-design.md)). A translucent white ring is one dark-mode answer. The tactile theme uses a different one: a raised thing is one or two neutral steps *lighter* than its parent, has one *solid* 0.5px outline about three steps above its fill, and keeps a tight black `0 1px 2px` drop. Without the drop, grey controls look printed on the surface. The fill, edge and drop are derived from the parent surface rather than fixed. Note that a CSS variable built from another variable resolves where it is declared, so redeclare such tokens on every surface class or the edge stops following its parent. Pick one dark-edge school per project.

### Usage with Hover Transition

Apply the variable and add `transition-[box-shadow]` for a smooth hover:

```css
.card {
  box-shadow: var(--shadow-border);
  transition-property: box-shadow;
  transition-duration: 150ms;
  transition-timing-function: ease-out;
}

.card:hover {
  box-shadow: var(--shadow-border-hover);
}
```

### Gradient Border for Free (Briggs)

On elements that already cast a shadow, the 1px shadow-ring beats a CSS border for a second reason: "use a 1px slightly transparent box shadow as a border instead of a traditional css border on elements with shadows to get a gradient border on the element for free. The box shadow blends with the element's shadow as it gets darker towards the bottom." (Briggs; thread + CodePen in [references/sources.md](sources.md))

Two gotchas — box shadows paint *outside* the box:

1. **Alignment**: "Because of the shadow being on the outside, it causes the alignment to appear 1px off."
2. **Sizing**: "Your design system says form items should be 48px tall... the button element actually appears as 50px tall now because of the borders on the outside."

When those matter (form controls in a sized design system), keep a real border and blend it over the shadows instead: "Elements with borders can utilize background-clip: padding-box to prevent the background from showing under the border. This allows the border to blend on top of the shadows as long as your shadows have a negative value of spread equal to the border width so that they overlap."

Production values from his "Contrast borders" CodePen (sources.md):

```css
.bordered-control {
  border: 1px solid var(--border-color);
  background-clip: padding-box; /* background stops under the border */
  border-radius: 8px;
  /* every layer: negative spread ≥ border width, one shared color */
  box-shadow:
    0px 1px 0px -1px var(--shadow-color),
    0px 1px 1px -1px var(--shadow-color),
    0px 1px 2px -1px var(--shadow-color),
    0px 2px 4px -2px var(--shadow-color),
    0px 3px 6px -3px var(--shadow-color);
  /* --shadow-color: black/5 light mode, black/10 dark mode */
}
.bordered-control::after {
  /* inner highlight: 1px inside the element, concentric radius 7px
     (inner 7 / element 8 / focus ring 11) */
  inset: 1px;
  border-radius: 7px;
  box-shadow:
    inset 0px 0px 0px 1px var(--highlight-color),
    inset 0px 1px 0px var(--highlight-color);
}
.bordered-control:focus-visible::before {
  /* focus ring: ::before at -inset-1, 2px ring (blue-500/20), radius 11px */
  inset: -4px;
  border-radius: 11px;
  box-shadow: 0 0 0 2px var(--focus-ring-color);
}
```

"Users don't see your Figma design files, so they're only as good as their implementations. Sweat the details in the code too." (Briggs)

### When to Use Shadows vs. Borders

| Use shadows | Use borders |
| --- | --- |
| Cards, containers with depth | Dividers between list items |
| Buttons with bordered styles | Table cell boundaries |
| Elevated elements (dropdowns, modals) | Form input outlines (for accessibility) |
| Elements on varied backgrounds | Hairline separators in dense UI |
| Hover/focus states for lift effect | |

For a **decorative outer edge** in the translucent ring style (Karasakal), compare the same card over white, tinted and dark backgrounds with elevation on and off. Try translucent dark ink on light surfaces and light ink on dark ones. Put the edge first in the shadow stack and change the lift layers on hover. If trying a half-pixel hairline, compare 1× and 2× output and use a full pixel where the edge disappears. Check for clipping on the outer wrapper. Keep the focus indicator and any required field boundary independent of this decoration.

## Natural Shadow Stacks

When a surface needs richer elevation than a single shadow, build a stack with internally consistent geometry. Briggs' production recipe (CodePen in [references/sources.md](sources.md)):

- A 0-offset 1px ring layer anchors the stack (shadow-as-border, see above).
- Y offsets follow a geometric progression (1/3/6/12/24); each layer's `blur` equals its `y` offset; negative spread equals half the `y` offset.
- One shared color/alpha across all layers.
- A subtle top-lit gradient on the surface itself.

```css
.elevated-card {
  --shadow-color: rgb(0 0 0 / 0.06);
  box-shadow: 0px 0px 0px 1px var(--shadow-color),
    0px 1px 1px -0.5px var(--shadow-color),
    0px 3px 3px -1.5px var(--shadow-color),
    0px 6px 6px -3px var(--shadow-color),
    0px 12px 12px -6px var(--shadow-color),
    0px 24px 24px -12px var(--shadow-color);
  background: linear-gradient(#fff, rgb(0 0 0 / 0.02));
}
```

The framing: "In Figma, and css, you're stacking shadow values to blend them as the final shadow." (Briggs) — the stack should read as one natural falloff, not six visible bands. The rationale is formula over plugin output (Briggs, Dive Club S4): shadow-plugin values pasted as CSS are arbitrary; a UI engineer turns them into "arbitrary values that came out of a formula" — evening out the numbers, creating a pattern between them — so stacks stay uniform across the product.

Tune the alpha to the product, but keep the relationship stable. On low-contrast fills, reduce or remove the outer shadow first; shadowing a muddy button makes the whole control look dirty.

**Complementary school:** "Elevation Systems & Light-Source Shadows" below (Refactoring UI) gives the 5-step elevation *scale* and ambient-decay rule; Briggs gives the per-stack geometric *recipe* — pick one consistently within a project.

## Dark Mode Edge Highlights

Dark mode surfaces often need light, not more darkness. Add tiny inner highlights and local reflections to sharpen edges and imply material.

Briggs' dark-container rule: "Dark mode outline borders that are darker than the background create an even nicer edge contrast. Kick up the contrast and elevation a bit to add some highlight detail and falloff shadows. Using the trick of sharing the same alpha for all makes them easier to code too." (Briggs; sources in [references/sources.md](sources.md))

The lighting model is top-light: white highlight on the top edge, accent/reflected color on the underside — light hits the top, environmental reflection comes from below (Briggs, Shape FM ep. 3). Two more material rules from the same conversation:

- **Half-pixel strokes**: for tiny highlights on high-DPI, go sub-pixel — "to use a a half pixel stroke just to get like a super crisp edge" (and 0.5px blur values on inner shadows).
- **Sub-pixel radius on "square" elements**: "you can't machine anything at that tolerance" — give even square elements 0.5–1px border-radius; hard 90° corners read unnaturally surgical on high-DPI.

The CSS below is illustrative (composed for this skill), not Briggs' shipped values. His own description of the Campsite switch: "There's the component gray/blue background and the background gradient on the switch thumb and then just box shadows for the rest." — "With the switch thumb being white next to dark we can have it emit reflections on the sides of it too 💅" (Briggs)

```css
.dark-panel {
  background: #11161d;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.08),
    inset 0 0 0 1px rgb(255 255 255 / 0.05),
    0 12px 24px -12px rgb(0 0 0 / 0.7);
}

.dark-toggle-thumb {
  background:
    radial-gradient(100% 100% at 50% 0%, rgb(255 255 255 / 0.9), rgb(255 255 255 / 0.72)),
    #f8fafc;
  box-shadow:
    0 0 0 1px rgb(255 255 255 / 0.16),
    0 1px 2px rgb(0 0 0 / 0.5),
    -6px 0 10px -8px rgb(255 255 255 / 0.45),
    6px 0 10px -8px rgb(255 255 255 / 0.35);
}
```

Use these as optical details, not decorative chrome: a 1px top inset can be enough. Check at 100% zoom on the actual background; if the highlight is visible as a line before it is felt as crispness, lower the alpha.

**Counter-school: no lit top edge.** The tactile theme ([tactile-design.md](tactile-design.md)) bans the top inset highlight in dark mode, along with any second line under the outline. Its reasoning: on a dark ground, a lit top line plus an edge reads as a gradient outline rather than as light. It also requires every dark drop to be darker than its parent, because a hue's light text colour used as a blurred shadow reads as a glow. This is a fork, not a correction. Briggs' top-light model suits material-rich, glossy components. The tactile rule suits quiet, dense product UI. Don't combine the two on one surface.

## Elevation Systems & Light-Source Shadows

(Wathan & Schoger, *Refactoring UI*; Adham Dannaway, *Practical UI* 2nd ed.)

### A fixed shadow scale with ambient decay (RUI)

Define shadows like spacing: "You don't need a ton of different shadows — five options is usually plenty." Define the smallest and largest, fill the middle linearly. Good shadows have two parts: a larger, softer cast shadow (big blur, big vertical offset — direct light) and a tighter, darker shadow hugging the bottom edge (where "even ambient light has a hard time reaching"). The rule that makes a 5-step elevation system coherent: as elevation rises, the ambient part fades — "make that shadow more subtle for shadows that represent a higher elevation. It should be quite distinct for your lowest elevation, and almost (or completely) invisible at your highest elevation." Assign shadows by z-position, not by looks: "Don't think about the shadow itself, think about where you want the element to sit on the z-axis." Interaction follows the same axis: a grabbed list item gains shadow (pops forward); a pressed button shrinks or loses its shadow (pushed in).

### Light-source recipes (RUI)

People look slightly downward at screens — simulate an overhead light:

- **Raised elements** (buttons): reveal a sliver of the lighter top edge via a top border or inset shadow with a slight vertical offset, plus a small dark drop shadow below with only a couple of pixels of blur (sharp, like a wall outlet's shadow). "Choose the lighter color by hand instead of using a semi-transparent white for best results — simply overlaying white can suck the saturation out of the underlying color."
- **Inset wells** (text inputs, checkboxes, wells): the *bottom* lip faces the light — lighter bottom border or inset shadow with a *negative* vertical offset, plus a small dark **inset** shadow with a slight *positive* vertical offset so the page above blocks light at the top.

### Dark-mode elevation is colour, not shadow (PUI)

"Shadows can be difficult to see in dark interfaces, so you mostly need to rely on colour to indicate depth." Use "3 background colours to indicate elevation": **Base** (darkest, main background), **Raised**, **Overlay** — three small lightness steps (PUI uses HSB brightness 10/15/20). Keep foregrounds consistently prominent across all three with a transparent foreground palette — see `web-design` (oklch-skill) → Palette Roles & State Layers.

### Shadow value-systems menu

Three coherent systems — pick **one** per project, don't blend:

1. **MIB layered recipes** — this file's three-layer `--shadow-border` values (shadow-as-border + lift + ambient).
2. **RUI 5-step decay scale** — the elevation system above.
3. **PUI minimalist two** — "You'll generally need 2 shadow options (raised and overlay)."

## Eased Gradients

A plain two-stop `linear-gradient(A, B)` interpolates linearly, which leaves a visible edge where the gradient starts and stops — the eye picks up the abrupt change in rate. It's most obvious on fade-to-transparent scrims and on gradients with significant color changes (e.g. a brand color melting into a dark background). Ease the gradient instead: add intermediate stops that follow an easing curve so the transition starts and ends gently.

> "designers, please use eased gradients. 🙏 especially with significant color changes." — Stammy (Paul Stamatiou), Jun 2026: https://x.com/Stammy/status/2064496431214575671

This is a long-standing pro habit, not a one-off: asked "what's a design thing you do that is so subtle most people won't notice," his answer was "I almost always add easing to any gradients. Lots of figma plugins for this." (Apr 2022: https://x.com/Stammy/status/1519091644385136644) — so apply it in design files too, not just CSS.

### Scrim / Fade Example

```css
/* Bad — linear fade, visible line where the gradient ends */
.scrim {
  background: linear-gradient(to bottom, rgb(0 0 0 / 0.6), transparent);
}

/* Good — eased fade: alpha follows (1 − t)³ instead of a straight line */
.scrim {
  background: linear-gradient(
    to bottom,
    rgb(0 0 0 / 0.6) 0%,
    rgb(0 0 0 / 0.4) 12.5%,
    rgb(0 0 0 / 0.25) 25%,
    rgb(0 0 0 / 0.15) 37.5%,
    rgb(0 0 0 / 0.075) 50%,
    rgb(0 0 0 / 0.03) 62.5%,
    rgb(0 0 0 / 0.009) 75%,
    rgb(0 0 0 / 0.001) 87.5%,
    rgb(0 0 0 / 0) 100%
  );
}
```

Any smooth curve works — sample your preferred easing at 6–12 points and use those as stops. Generators exist (search "easing gradients"; `postcss-easing-gradients` automates it), and the same technique applies to native platforms by converting the stops (e.g. to a `CAGradientLayer` — neither UIKit nor SwiftUI eases gradients for you). Inspect the result at real size: the gradient should do its contrast job without becoming the first thing the eye notices.

### Color-to-Color Gradients

Two separate problems, two separate fixes — large color jumps often need both:

- **Muddy gray midpoints** come from interpolating in sRGB. Use a better interpolation space: `linear-gradient(in oklab, blue, hotpink)`. (See `web-design` (oklch-skill) for color-space details.)
- **Hard start/end edges** come from linear stop spacing. Only eased stops fix this — interpolation space doesn't.

### Fading Over Texture: Add Blur

When an eased fade sits over a busy image — halftone, grain, photo detail, a shader — so text can sit on it, add a slight blur in the same zone. The fade lightens the texture but keeps every dot; the blur melts the dots into their colour, so the bottom reads as smooth colour and the top stays crisp.

> "adding a slight blur to an eased gradient looks so nice" — Sunnie Kapar, Nov 2026: https://x.com/sunniekapar/status/2124231120938029373 (halftone card, "eased fade" vs "eased fade + blur")

Easing makes this matter more. An eased fade lets more of the image through in its middle than a linear one, so more texture is left under the label. Measured on a 7px halftone card (headless Chromium, mean neighbouring-pixel difference in the label band, labels hidden): linear fade 1.57, eased fade 3.36, eased fade + blur 0.32. The crisp top band was unchanged in all three (11.39).

```css
.card  { position: relative; isolation: isolate; overflow: hidden; }
.art   { position: absolute; inset: 0; }        /* the image, canvas or shader */
.blur  {                                        /* between the art and the fade */
  position: absolute; inset: auto 0 0 0; height: 70%;
  -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
  --m: linear-gradient(to top, #000 0%, #000 35%, rgb(0 0 0 / .8) 50%,
       rgb(0 0 0 / .5) 65%, rgb(0 0 0 / .2) 80%, rgb(0 0 0 / .05) 92%, transparent 100%);
  -webkit-mask-image: var(--m); mask-image: var(--m);
}
.fade  { position: absolute; inset: auto 0 0 0; height: 70%; background: /* eased stops, as above */; }
```

- **The blur leads the fade.** Give the blur mask its own, gentler curve that is fully on by the time the label starts. Reusing the colour fade's eased curve as the blur mask left most of the dots (2.29 against 0.32): the eased curve is nearly transparent until the very bottom.
- **Slight means about half the texture's pitch.** On the 7px grid, 2px left dots (0.70); 3px, 4px and 8px all measured about the same (0.31–0.34). Past that, a bigger radius only costs more to paint.
- **Same box as the fade.** Keep the blur layer the same height as the fade so there is no second edge.
- **Static art:** bake the blur and fade into the asset or do it in the shader, and skip the live `backdrop-filter`. Use the layer when the art moves or is generated. Several stacked layers for a deep blur are in `ui-fx` (surface-recipes → Progressive blur); one slight layer is enough here.
- **Check from rendered pixels.** In our run Playwright's `clip` screenshots dropped the `backdrop-filter`; crop a full-page screenshot instead. The blur also does not change the text contrast arithmetic: still measure the label against the lightest and darkest pixels behind it.

### Dark Mode Note

Don't fake a dark-mode variant by overlaying a gradient on a light-mode hero asset — the seam where the gradient meets the asset is exactly where banding shows. Ideally produce both a dedicated dark-mode version of the asset *and* an eased gradient:

```html
<picture>
  <source srcset="/hero-dark.avif" media="(prefers-color-scheme: dark)" />
  <img src="/hero-light.avif" alt="" />
</picture>
```

If a separate asset isn't available, use an eased overlay and verify the image still looks intentional rather than dimmed.

## Translucent Materials on the Web

Web port of Apple's material rules, for floating chrome built with `backdrop-filter` (toolbars, sticky headers, sheets). The native material system itself is `apple-design` (liquid-glass-design-system); these are the parts that survive translation to CSS (source: the `apple-design` skill in Emil Kowalski's open skills (https://github.com/emilkowalski/skills, MIT, rev `715c180`, indexed at https://aiforui.dev/skills)).

- **Weight encodes hierarchy.** Heavier, darker materials separate structural regions (sidebars); lighter ones mark interactive elements. Never stack one light translucent surface on another: legibility collapses.
- **Bigger surfaces read as thicker.** A sheet gets more blur and a deeper shadow than a chip. Shadow can be heavier over busy content and lighter over plain backgrounds.
- **Scrim means modal.** A blocking task pairs the surface with a dimming scrim and pushes the background back. A parallel, non-blocking panel uses translucency and offset with no scrim. Stacked sheets dim and push back each parent in turn.
- **Text over blur needs help.** Flat gray text washes out over changing content: raise contrast and weight slightly, and put color on a solid layer rather than the translucent one.
  - **Stress the backdrop** (Karasakal). For a liquid glass effect, keep refraction behind the controls. Scroll a bright patch, a dark image and a hard light–dark edge under the same label. Inspect contrast under the letters at the weakest point. An average tint across the pane can miss a bright patch under a single word. Use the opaque fallback if the content behind it is unpredictable and legibility cannot be established.
- **Scroll-edge fade instead of a hard divider.** Where content passes under floating chrome, fade a small blur or gradient mask at the overlap instead of drawing a 1px border, and only where chrome actually overlaps content.
- **Materialize, don't just fade.** Animate blur radius and scale together on enter and exit so the surface arrives as a material. Blur is paint-heavy; check the cost in `web-design` (web-animation-design)'s animation-performance member before animating it on large surfaces.
- **Honor the preference queries.** Under `prefers-reduced-transparency: reduce`, raise the background opacity and drop the blur; under `prefers-contrast: more`, go near-solid with a defined border. See `web-design` (web-accessibility).
- **Make the opaque fallback a token swap.** Give each translucent fill token an opaque twin per theme and switch them inside the reduced-transparency query, with `backdrop-filter: none`. Keep the edge highlight, hairline, and shadow: they carry most of the material, so the surface still reads as itself. A per-region opt-out attribute that only drops the blur is a useful second lever for performance (pattern from Solid Glass, [solid-glass.md](solid-glass.md)).

### Edge-drawing traps on translucent panes

Recorded in the comments of the Solid Glass stylesheet (deeplethe/solid-glass, MIT, `6e8903e`), the first two were shipped and taken back, per its contributing guide. The first three follow from how CSS paints borders and shadows and hold on any pane; only what shows in the gap differs between a translucent and an opaque fill. All seven were re-run in Chromium 159 on 2026-11-23 (the autofill row in Chromium only).

| Trap | Why it happens | Do instead |
|---|---|---|
| A lit top edge made with a brighter `border-top-color` breaks at rounded corners | Two border colors meet on a diagonal join at each corner | One border color all round (or none), and the highlight as `inset 0 1px 0` |
| A second ring appears round the pane | Inset shadows paint inside the padding edge and outer shadows outside the border edge, so a border left between them, even a transparent one, is a 1px band neither line covers: bare fill, or, where the fill is clipped to the padding box, the page (translucent fill) or a doubled outer line (opaque fill, as Chromium paints it) | Set `border-width: 0` and draw both lines as shadows. Where a component needs its border for layout (a button in a group, a tab), make the border the hairline and draw nothing outside it; `background-clip` decides whether the fill runs under it |
| A highlight drawn inside a kept border sits one pixel in and reads as a second edge | Same cause: the inset line starts at the padding edge | Drop the border on small filled parts such as badges. Where the border must stay for layout (a switch, checkbox, radio), make the border itself the two lines: transparent sides, the top in the highlight color, the bottom in the shade, with `background-clip: border-box` |
| A hairline mixed toward gray comes out the wrong hue (a green button with a brown edge) | `color-mix(in oklch, …)` interpolates hue, and a neutral written with an explicit hue of 0 can pull the result round the hue wheel | Mix toward a neutral `in oklab`, which has no hue axis. Not re-tested here across browsers; the source hit it in practice |
| SVG chart bars cannot take the inset highlight | `box-shadow` does not apply to SVG shapes | `filter: drop-shadow(0 -1px 0 <highlight>)` on the shape, with opacity applied to the whole mark rather than the fill. The source found an inner-shadow filter made bars vanish when an ancestor was zoomed |
| A "text in the middle of a rule" separator shows a mismatched patch | The label hides the rule with a patch of page color, and no patch can match a see-through pane | No patch: draw two rules, one each side of the label, as pseudo-elements, and clip the container |
| Browser autofill paints a pale lit rectangle on a dark pane | Chromium and WebKit force their own autofill background, which cannot be turned off | Outlast it: `transition: background-color 99999s, color 99999s` on `:-webkit-autofill`, with `-webkit-text-fill-color` and `caret-color` set to the text color |

## Backdrop Blur × mix-blend-mode (Chrome Gotcha)

A `backdrop-filter: blur()` on one element can silently stop rendering when a completely different element on the page — not a parent, not a sibling — uses `mix-blend-mode`. If a backdrop blur mysteriously disappears, search the page for `mix-blend-mode`.

```css
/* Fix — isolate the blend-mode element behind its own backdrop context */
.blend-wrapper {
  backdrop-filter: opacity(1);
}
```

Wrap the `mix-blend-mode` element in a div carrying that no-op `backdrop-filter`. (Source: https://x.com/Stammy/status/1777719861306679322)

> ⚠️ Staleness: Chrome behavior observed April 2024 — verify the bug still reproduces in current Chrome before adding the workaround.

## Image Outlines

Add a subtle `1px` outline with low opacity to images. This creates consistent depth, especially in design systems where other elements use borders or shadows.

### Color rules (non-negotiable)

- **Light mode**: pure black — `rgba(0, 0, 0, 0.1)`. Exact values: R=0, G=0, B=0.
- **Dark mode**: pure white — `rgba(255, 255, 255, 0.1)`. Exact values: R=255, G=255, B=255.
- Never use a near-black or near-white from the project palette (e.g. slate-900, zinc-900, `#0a0a0a`, `#111827`, `#f5f5f7`). Tinted outlines pick up the surrounding surface color and read as dirt on the image edge.
- Never match the outline to the project's accent or ink color. The outline is a neutral separator, not a themed element.
- Scope note: *Practical UI*'s "avoid pure black" rule is about long-form *text* on white (eye strain) — it doesn't apply to these outlines, nor to OLED true-black backgrounds; don't generalize it into "never #000".

### Light Mode

```css
img {
  outline: 1px solid rgba(0, 0, 0, 0.1);
  outline-offset: -1px; /* inset so it doesn't add to layout */
}
```

### Dark Mode

```css
img {
  outline: 1px solid rgba(255, 255, 255, 0.1);
  outline-offset: -1px;
}
```

### Tailwind with Dark Mode

```tsx
<img
  className="outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
  src={src}
  alt={alt}
/>
```

Use `outline-black/10` and `outline-white/10` specifically — not `outline-slate-*`, `outline-zinc-*`, `outline-neutral-*`, or any tinted scale.

**Why outline instead of border?** `outline` doesn't affect layout (no added width/height), and `outline-offset: -1px` keeps it inset so images stay their intended size. Paint the line *over* the outermost pixels, not around them — an inset `box-shadow` is the equivalent when you need it to follow rounded corners in older engines.

### How strong

Ten percent is the default; the working band is roughly 5–20%. "Below about 5% the line disappears against the pale sky. Above about 20% it starts to look like a frame, and the eye reads it as a design element instead of a fix." (Fior, *Craft*, craft.gustavofior.com/image-outlines.) The test for the right value: "The line is too faint to read as a border. What you notice instead is that every image suddenly has a shape." Tune light and dark separately if one mode needs more.

**Avatars are where this matters most.** Small, round, and often mostly white (an initial on a light background, a pale logo, a photo against a wall): "Without an edge they float on the surface." Apply the same inset outline to every avatar, not only to content images.

## Noise / Grain Overlay

"Grain hides banding and adds texture" (Fior, *Craft*, craft.gustavofior.com/noise): a layer of random light/dark pixels over a flat or gradient surface breaks up color steps and de-sterilizes vector-flat UI (same instinct as Hampton's anti-sterile blur in [polish-principles.md](polish-principles.md) §19; rendering mechanics in Hollick's blurs-and-noise chapter cited there).

**Recipe.** One SVG filter anywhere in the page, referenced from an empty overlay element inside a positioned, isolated container:

```html
<svg class="absolute size-0" aria-hidden="true">
  <filter id="grain">
    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
    <feColorMatrix type="saturate" values="0" />
  </filter>
</svg>
```

```css
.surface { position: relative; isolation: isolate; overflow: hidden; }
.surface::after {
  content: ""; position: absolute; inset: 0;
  filter: url(#grain);
  opacity: 0.08;
  mix-blend-mode: overlay;
  pointer-events: none;
}
```

- `baseFrequency` sets grain size: low values give big soft blobs, high values (~0.8) the tight speckle of film grain. `saturate 0` keeps the grain neutral so it doesn't tint the surface.
- **`isolation: isolate` on the container is not optional.** "Without it, `mix-blend-mode` blends the grain with everything behind the card, including the page background, and the effect changes depending on where the card sits."
- Start at `opacity: 0.08` with `overlay`; grain should be felt as texture, never seen as dots.

**Performance rule.** `feTurbulence` is generated per pixel and re-rendered on every repaint — fine on a card, a frame-rate killer on a full-screen hero that scrolls or animates on a phone. "Use the live filter on small surfaces and in demos where you want to tweak the grain. Use a tiled image anywhere the overlay is large or the page is expected to move." The tile needs no asset: put the same filter in an SVG data URI, set `background-size: 200px 200px; background-repeat: repeat`, and the browser rasterizes it once. 200px is small enough to be cheap and large enough that the repeat hides under the blend; if seams show, export the tile as a 2× PNG instead. The trade: `baseFrequency` is baked into the tile, so tune it with the live filter first.

## Document Canvas Background

Pull past the top of a dark page in Safari and a white strip appears: the app is dark, but the **document canvas** (the surface the browser paints behind the page) is still white. "A wrapper only paints its own box. When it moves during overscroll, the canvas shows through." (Fior, *Craft*, craft.gustavofior.com/html-background.)

```css
html { background-color: var(--background); }   /* same token the app surface uses */
```

- Set it on `html`, not only `body` or an app wrapper. Browsers do propagate `body`'s background to the canvas when `html` is transparent, but painting the root directly states the intent and does not depend on that fallback.
- The root background must follow the active theme, or the flash returns in one mode. Use the same token for root and app so a theme switch changes both.
- Keep `<meta name="theme-color">` in sync so browser chrome matches (per-theme `media` variants; standalone/installed-web-app specifics in `web-design` (apple-installed-web-apps)).
- `overscroll-behavior: none` removes the bounce and scroll chaining, but use it sparingly — "The bounce is a familiar part of the platform." Fixing the canvas color is the fix; killing the bounce is a separate decision.

## Scroll Fades

"A scroll container with a hard edge looks like a list that ends." A scroll fade dissolves the rows at an edge into the background so the reader sees there is more (Fior, *Craft*, craft.gustavofior.com/scroll-fades; the page follows shadcn/ui's scroll-fade utility).

**Use a mask, not an overlay.** `mask-image` with a linear gradient sets how visible each part of the element is. "Because it is a mask and not an overlay, it works over any background, including images and gradients, and it never blocks clicks." A gradient pseudo-element painted in the page color breaks over anything that is not that flat color, and needs `pointer-events: none`.

**Only fade the side that can still scroll.** A static mask on both ends fades the first row at the top and the last row at the bottom. "At the bottom this is actively misleading. The final item looks half hidden, as if something is still below it." Drive the two fade sizes from the scroll position instead: two registered custom properties, moved by a scroll-driven animation.

```css
/* Registered so the lengths can animate. */
@property --fade-start { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --fade-end   { syntax: "<length>"; inherits: false; initial-value: 0px; }

@keyframes fade-start { from { --fade-start: 0px; }    to { --fade-start: 2.5rem; } }
@keyframes fade-end   { from { --fade-end: 2.5rem; }   to { --fade-end: 0px; } }

.scroll-fade-y {
  --fade-direction: to bottom; /* `to right` for a horizontal row */
  mask-image: linear-gradient(
    var(--fade-direction),
    transparent,
    black var(--fade-start),
    black calc(100% - var(--fade-end)),
    transparent
  );
}

@supports (animation-timeline: scroll()) {
  .scroll-fade-y {
    animation: fade-start 1ms linear both, fade-end 1ms linear both;
    animation-range: 0 3rem, calc(100% - 3rem) 100%;
    animation-timeline: scroll(self y); /* `scroll(self x)` for a row */
  }
}
```

The start fade grows from `0` over the first `3rem` of scrolling; the end fade shrinks to `0` over the last `3rem`.

A second source (@gkurttech, "Scroll-driven animations, Part 5: scroll fade", x.com/gkurttech/status/2124450831303090459) independently uses the same pattern: two registered lengths, `scroll(self)`, and ranges `0 48px, calc(100% - 48px) 100%`. Its shorter version leaves out the duration and the `from` keyframe (`@keyframes start { to { --start: 48px; } }`, `@keyframes end { from { --end: 48px; } }`), and both work, because the property's `0px` initial value fills the missing keyframe. Its claim that "a list that doesn't scroll gets no fade" holds: in Chromium 159 and Firefox 159 a list that does not overflow kept both lengths at `0px`, because a scroller that cannot scroll has no active timeline. The general mechanics (`scroll()` vs `view()`, range names, the order of the shorthand) are in `ui-fx` (platform-techniques → Scroll-driven animation). Traps:

- **Declare `animation-timeline` and `animation-range` after the `animation` shorthand.** The shorthand resets both, so the order above is load-bearing. A range placed before it silently reverts to `normal`.
- **Without `@property` the fade snaps.** An unregistered custom property cannot interpolate.
- **Fall back to no fade, not a static one.** Without scroll timelines both properties stay at `0px` and the list keeps a plain hard edge and its scrollbar. The source instead adds an `@supports not (animation-timeline: scroll())` branch that sets both fades to `2.5rem` permanently. That reintroduces the misleading fade above, dims the first and last rows at rest, and fades lists that do not overflow at all, so it is left out here. If the hint must exist everywhere, set the two properties from a small scroll listener instead.
- **The mask covers the scrollbar too.** A visible scrollbar fades out at both ends. Hide it, or keep it and accept that. The source also suggests moving the mask to an inner wrapper; that variant was not tested here.

**Horizontal rows.** A chip or tab row that overflows fades at the edge that can still scroll, which also hints at the gesture. Fior hides the scrollbar there and names the cost: "we lose the indication of how much is left to scroll". That is a taste call scoped to short decorative rows. A fade is a hint, never the only way to reach content: the row must still scroll by keyboard and touch, and anything longer than a few chips needs the controls and semantics in `web-design` (web-layout-design → Discoverable overflow). Vertical lists keep their scrollbar.

Related: where content passes under floating chrome, the scroll-edge fade in Translucent Materials above is the same idea applied to a toolbar edge.

## Minimum Hit Area

Interactive elements should have a minimum hit area of 44×44px (WCAG) or at least 40×40px. If the visible element is smaller (e.g., a 20×20 checkbox), extend the hit area with a pseudo-element.

### CSS Example

```css
/* Small checkbox with expanded hit area */
.checkbox {
  position: relative;
  width: 20px;
  height: 20px;
}

.checkbox::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
}
```

### Tailwind Example

```tsx
<button className="relative size-5 after:absolute after:top-1/2 after:left-1/2 after:size-10 after:-translate-1/2">
  <CheckIcon />
</button>
```

### Collision Rule

If the extended hit area overlaps another interactive element, shrink the pseudo-element — but make it as large as possible without colliding. Two interactive elements should never have overlapping hit areas.

### Contiguous Rows: No Dead Zones

The collision rule has a twin (the rest of a menu's build, width and rows, is in [component-details.md](component-details.md)): in a stack the pointer sweeps through, hit areas must not *gap* either. This covers menus, listboxes, select options, sidebar nav, command-palette results, and table rows. When rows are separated by `margin` or by a flex/grid `gap`, the pixels in between belong to the container, not to any row. Nothing is hovered there, so the highlight drops out and comes back on every row boundary (the "hover flicker" in a menu), and a click that lands in the gap does nothing.

The fix is to separate the hit box from the painted fill. Rows sit flush and own the full pitch; only the highlight is inset, so the visual gap survives.

```css
/* Bad: 4px between rows that no row owns */
.menu-item { height: 32px; margin-block: 2px; border-radius: 6px; }
.menu-item:hover { background: var(--hover); }
```

```css
/* Good: rows touch; the fill is inset by half the visual gap */
.menu-item {
  position: relative;
  isolation: isolate;      /* keeps the z-index: -1 fill inside the row */
  box-sizing: border-box;
  width: 100%;             /* a native <button> row otherwise shrinks to its label */
  height: 36px;            /* 32px fill + the 4px that used to be margin */
}
.menu-item::before {
  content: "";
  position: absolute;
  inset: 2px 0;            /* half the gap, top and bottom */
  z-index: -1;
  border-radius: 6px;
}
.menu-item:hover::before,
.menu-item[data-highlighted]::before { background: var(--hover); }
```

```tsx
<button className="relative isolate h-9 w-full px-2 before:absolute before:inset-x-0 before:inset-y-0.5 before:-z-10 before:rounded-md hover:before:bg-hover">
  Copy link
</button>
```

- **The same bug hides behind padding.** A padded `<li>` wrapping a smaller `<a>` or `<button>` has the same dead pixels. The element that carries `:hover`, the click handler, and the highlight state must be the one that fills the row.
- **The fill is drawn, the row is the target.** Radius, hover, selected, and keyboard-highlight fills all go on the pseudo-element. A focus ring drawn as `outline` on the row would follow the taller hit box, so draw it on the pseudo-element (or use the highlight fill for arrow-key lists).
- **Shorter alternative** when the fill needs no layering: `border-block: 2px solid transparent; background-clip: padding-box` on the row. The corner radius then applies to the border box, so the visible fill's corners come out slightly tighter.
- **Check it** by moving the pointer slowly down the stack: some row is highlighted at every pixel, and the highlight never blinks off between rows. In DevTools, the hovered element between two rows should be a row, not the list.
- **Where a gap is right:** separate controls that should not be hit by accident (toolbar buttons, cards in a grid, a destructive action set apart). Dead space between those is protection. The rule is for one list of sibling options that reads as a single surface. Group separators and section labels are also fine as inert space.

Source: Pratik (@maybepratikk), X 2122963896042713492, a 12s demo toggling one menu between Margin ("4px dead zone", "Nothing hovered") and Inset ("No dead zone"). The padding, focus-ring, alternative, and exception notes are ours.

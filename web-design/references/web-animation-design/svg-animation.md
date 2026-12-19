# SVG Animation — coordinates, strokes, pivots, morphs

*Scope: moving parts of an SVG that already exists — drawing a stroke on, rotating or shaking a part, morphing a path, idle "life" in an illustration, and what reduced motion does to it. Easing, duration, and spring values stay in [web-animation-design](../web-animation-design.md); several parts answering one event (a box, then its check) is [choreography.md](choreography.md); dropped frames are [animation-performance.md](animation-performance.md). Drawing the illustration itself is `frontend-design` (svg-illustration); SVG filters and their Safari cost are `ui-fx` (platform-techniques); Motion's SVG props are the `motion` skill.*

Source: the animations.dev installer skill `animate` and its `svg-animation` companion (Emil Kowalski, `@animationsdev/install` v0.2.3, fetched 2026-12-01; paid course material, paraphrased). The course's hero-illustration walkthrough and interviews supplied the group and debug notes (2026-06 sweep). The CSS and SVG behavior below was run in headless Chromium 159, Firefox 159 and WebKit 27.2 (Playwright 1.65.1, 2026-12-05), and the text names the engines where they differed; [examples/svg-css-check/check.mjs](../../examples/svg-css-check/check.mjs) re-runs it in all three. The Motion points were run in headless Chromium 159 only (Motion 14.14.0, 2026-12-01). Not run: the cost notes (what repaints, what runs on the main thread).

## Contents

- The coordinate model
- Shapes that vanish
- Line drawing
- The pivot trap
- Shakes and multi-step keyframes
- Path morphing
- Ambient life
- Busy scenes
- Reduced motion
- Checklist

## The coordinate model

- **Nothing flows.** SVG children have no layout; anything without coordinates sits at the origin (0,0) of the coordinate system. Position by attributes or transforms, not by expecting siblings to push each other.
- **The `viewBox` is the camera.** Author motion on the parts inside the SVG, in viewBox units, and it scales with the drawing at any rendered size: a lift of 12 units stays proportionate on a phone and a monitor. Lengths in a CSS transform on a part inside the SVG are read in those units: `translateX(12px)` on a part of a 100-unit viewBox drawn 400px wide moves it 48 screen pixels. Motion applied to the outer `<svg>` or an HTML wrapper is in screen pixels and does not scale with the drawing.
- **Let motion leave the box.** Overshoot, a scale-up, or a round stroke cap near the edge gets cut off at the SVG's bounds; set `overflow: visible` on the `<svg>` when parts move near the edge.
- **Animate groups, not raw paths.** Wrap each moving part in a `<g>` and transform the group: the bounding box is cleaner, the pivot is controllable, and nested decorations (a bell's clapper, a hand's shadow) move with their parent for free. Nest groups to stack independent motions on one part (an outer group floats, an inner one rotates). Parts that must start together but live in different groups get matched delays rather than a regroup, because regrouping merges their pivots (course interviews).
- **See what you are targeting.** Keep a throwaway `debug-svg` class that outlines or recolors the group a selector hits (course interviews).

## Shapes that vanish

A shape can stop existing, not just become invisible, and that changes what an animation from zero looks like:

- A `<rect>` with zero width or height, a `<circle>` with `r="0"`, and an `<ellipse>` with a zero radius are not rendered at all, stroke included. An animation that starts at zero shows nothing on its first frame, unlike `opacity: 0`, where the shape is present but transparent.
- A zero-length line or path segment depends on its cap. With the default `butt` cap it draws nothing; with `round` or `square` caps it draws a dot or square one stroke-width wide. This holds for a `<line>` whose ends coincide, `M x y L x y`, and `M x y Z`. So a line that grows from a point with round caps starts as a visible dot. The installer skill says a zero-length line always vanishes, which holds only for `butt`.
- **Close a path that ends where it starts** with `Z`. Without it, Chromium 159 and WebKit 27.2 draw the two ends as two caps instead of a join: with the default `butt` cap the corner shows a square notch, and round caps leave it rounded where the other corners are sharp. Firefox 159 joins them and draws that corner like the others. With `Z` all three draw the same corner, so close the path rather than rely on either.

## Line drawing

The stroke appears to draw itself because one dash is as long as the whole path, the gap after it is at least as long, and the dash offset starts by one full length (hidden) and animates to zero (drawn).

- **Normalize the length.** `pathLength` on the path makes the browser treat its length as that number, so the dash and offset values are round and the same across paths of different real lengths. Use `pathLength="1"` or `"100"`; either works if every value uses the same scale.
- **Hold the end state.** A keyframe draw needs `animation-fill-mode: forwards` (or `both`), or the stroke snaps back to hidden when it ends.
- **Round caps peek.** At the hidden position the next dash begins exactly where the path ends. Rounding can leave a sliver of it on the path, and a round cap turns that sliver into a full dot. Make the gap slightly longer than the dash (the source uses a gap 10% longer). In Chromium 159, with the dash equal to the gap and `pathLength="100"`, 6 of 80 generated curves showed a dot at the hidden position; in Firefox 159 and WebKit 27.2 none did. With the longer gap, none did in any of the three.
- **Sequence parts by delay.** A checkbox draws its box, then its check; the overlap between them is in [choreography.md](choreography.md) (When to sequence, cause and effect in drawing). The installer skill starts the check when the box finishes; choreography overlaps them by about 0.1s, from the later open-skills revision. Use choreography's timing.
- **Motion alternative.** Motion animates `pathLength` (with `pathOffset` and `pathSpacing`) as 0–1 progress values on paths and basic shapes, and handles the dash arithmetic itself (motion.dev "SVG animation", read 2026-12-01; on a path and a circle it wrote `pathLength="1"` and the dash attributes).
- **Cost.** `stroke-dashoffset` repaints each frame; it is not a composited property. Fine for a short draw on a small icon; for many strokes at once, see Busy scenes.

## The pivot trap

An SVG part rotated with CSS spins around the wrong point. Two initial values cause it: `transform-origin` starts at `0 0` for SVG elements other than an outer `<svg>`, and `transform-box` starts at `view-box`, so both `0 0` and `center` refer to the viewBox, not the part.

- **Pivot on the part itself:** `transform-box: fill-box` with `transform-origin: center` on the wrapping group. This is the default fix (the parent's Practical Tips row).
- **Pivot on a point elsewhere:** keep `view-box` and give `transform-origin` in viewBox units. A clock hand turns about the dial's center; bells swing about a point above them. This is the one case where `fill-box` is wrong.
- **A part with zero width or height** (a straight vertical or horizontal line) has a zero-size box on that axis, so the percentage on that axis has no effect; aim the other axis at the end you want to pivot on (`50% 100%` pivots a vertical line on its bottom end).
- **In Motion,** SVG transforms already pivot on the part's own center; set `transformBox: "view-box"` in `style` to get the native behavior back (motion.dev "SVG animation", read 2026-12-01). A plain `transformOrigin` written in `style` does not survive: when Motion renders a transform on an SVG part it writes its own origin (from its animated values, else `50% 50%`) over the raw style, while a `transformBox` in `style` is kept. Give the origin in `initial` instead, as the installer skill says (read in the Motion 14.14.0 source, `buildSVGAttrs` and `useSVGProps`, then run: a `transformOrigin` in `style` rendered as `50% 50%`, the same origin in `initial` was kept, and so was `transformBox: "view-box"`; the docs do not mention it).

## Shakes and multi-step keyframes

Shakes, nudges, and press bounces are keyframe sequences, not easings:

- **Shake:** alternate the sign each step and shrink the amplitude toward zero, ending exactly at rest. A bell rings from about 20° down to nothing over ten or so steps.
- **Press with life:** compress slightly, overshoot slightly past rest, settle. The installer skill overshoots to 1.01; the course interview figure in [PRACTICAL-TIPS.md](PRACTICAL-TIPS.md) (Springs in practice) is about 1.005 for fast elements. Both are one or two pixels; keep it that small.
- **Hover jitter:** a pixel or two of horizontal movement, `linear`, repeating on a short period (the source loops a quarter second) while the pointer stays.
- Put the rotation on the wrapping group so everything attached to the part shakes with it.

These are personality, so they follow the frequency tiers in the parent: a shake on a control used dozens of times a day is a tax.

## Path morphing

Interpolating a path's `d` works only when both shapes have the same commands in the same order with the same number of points; otherwise the browser or library cannot pair the points and the shape jumps or tangles.

**Native `d` animation is not in every engine.** Chromium 161, Firefox 162 and WebKit 27.2 as Playwright 1.66.1 builds it animate `d` from CSS or WAAPI; released Safari does not, and the path keeps its first shape (MDN compatibility data, read 2026-12-19, not run; the WebKit build in Playwright 1.65.1 behaved that way two weeks earlier). Gate the native morph on `CSS.supports('d', 'path("M0 0")')`, which was false in the build that did not animate. MDN also notes that Safari parses the property without applying it, so where the morph has to work in Safari, look at the result there and do not rely on the gate alone. Where it is false, set the end shape on the `d` attribute without animating, or morph with a JavaScript library that writes the attribute each frame (attribute changes render in all three engines).

Where `d` does animate natively, an animation between mismatched paths does not interpolate at all: it holds the first shape and swaps at the halfway point. Redraw both shapes with matching structure, or use an interpolation library (the source names flubber; GSAP's MorphSVG is in `ui-fx` (effect-libraries)). Animating `d` repaints the path each frame and runs on the main thread in JavaScript libraries, so keep morphs short and few.

## Ambient life

Idle illustrations feel alive with motion the eye barely registers:

- **Desynced periods.** Float the group a pixel or two over about 3s and rotate a background part a degree or two over about 4s, each easing in and out and reversing. Because the periods differ, the layers never line up and the scene reads as organic rather than mechanical.
- **Attention loops** (an idle tap or wiggle that invites interaction) wait before the first run, repeat rarely, stop on interaction, and resume only after every reset has finished. Timings and caps: [choreography.md](choreography.md) (Attention loops). The installer skill's first delay is about 2s; choreography's 2.5s stands.

## Busy scenes

Many parts animating at once, especially filtered ones, can drop frames. Diagnose first ([animation-performance.md](animation-performance.md)); the SVG-specific points:

- **Promote only what moves, after you see jank.** Target the animated parts (a `data-animate` attribute), never every node; `will-change` rules are in animation-performance.
- **`contain` does nothing on SVG children.** CSS containment applies only to SVG elements with a CSS layout box, which in practice means the outer `<svg>` (CSS Containment Level 2, read 2026-12-01; run: `contain: paint` on the outer `<svg>` clipped a shape drawn past its edge, on a group it changed nothing). The installer skill puts `contain: layout style paint` on animated parts inside the SVG; that has no effect there. Put containment on the outer `<svg>` or its HTML wrapper if you want it.
- **Filters are the expensive part,** especially in Safari: `ui-fx` (platform-techniques → SVG filter recipes).

## Reduced motion

For a decorative scene, reduced motion means fully static: no float, no rotation, and no hover or click animation either. Leaving an idle float running implies the illustration is interactive when it is not (installer skill; this is the "decorative motion goes" half of the parent's Reduced Motion Guidelines). A line drawing shows its drawn end state. An explanatory drawing whose motion carries the meaning shows a chosen still instead: `design-craft` (construction-drawings → Animating a drawing).

## Checklist

- [ ] Every moving part is a group with an explicit pivot (`fill-box` + center, or a viewBox point)
- [ ] Values in viewBox units; `overflow: visible` where motion nears the edge
- [ ] Line draws hold their end state; round caps have a longer gap; `pathLength` normalized
- [ ] No animation starts from a zero-size shape unless its first frame is meant to be empty (or a dot, with round caps)
- [ ] Morph paths share structure, or a library interpolates them; a native `d` morph is gated on `CSS.supports` with a static or library fallback
- [ ] Idle loops on different periods, capped, off under reduced motion
- [ ] Decorative scene fully static under `prefers-reduced-motion: reduce`

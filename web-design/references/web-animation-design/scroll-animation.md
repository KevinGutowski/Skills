# Scroll Animation — Reveals, Scrubbing, Parallax, Pinned Sections

*Scope: deciding whether a web page gets scroll-linked motion, which kind, and the values and limits for it: scroll reveals, scroll-driven (scrubbed) animation, parallax, pinned story sections, smooth scrolling, and their reduced-motion variants. Timeline and range mechanics (`scroll()`, `view()`, `animation-range`, the traps) live in `ui-fx` (platform-techniques → Scroll-driven animation); the pinned-scene and marquee recipes in `ui-fx` (control-patterns → Page-level reveals); the library ladder for scroll work in the parent's Build Order; stagger budgets in [choreography.md](choreography.md); removing scroll reveals from an existing app in [motion-audit.md](motion-audit.md); frame drops in [animation-performance.md](animation-performance.md). Native scroll effects are `swiftui` (swiftui-lazy-stacks).*

Source: the paid animations.dev installer skill `scroll-animations` (v0.2.3 by Emil Kowalski, fetched 2026-12-01), paraphrased and reconciled with the files above. Numbers marked "installer" are that skill's single-source values. Browser facts say what they were checked against.

## Contents

- Gate: should it exist
- Two kinds
- Scroll reveals
- Scrubbed animation
- Parallax
- Pinned story sections
- Scrolling belongs to the user
- Reduced motion
- Scoped conflicts
- Checklist

## Gate: should it exist

Answer in order; stop at the first "no".

1. **Is the page promotional or editorial** (landing, launch, blog post, docs)? Product UI is scrolled many times a session, and content that arrives late there reads as lag. No scroll reveals in product UI unless the user asked for one (the parent's Scope rule). This matches the frequency tiers in the parent and [motion-audit.md](motion-audit.md).
2. **Is the element below the first viewport?** What is visible on load never waits for a scroll event: give it a one-time intro or nothing.
3. **Is it one of a few chosen moments?** Revealing every section makes each reveal worth less. The installer caps it at roughly two to four per page.
4. **Does it carry meaning** — show a relationship, set the reading pace, or point at one thing? "It looks good" is not a reason; leave it still.

## Two kinds

Pick the kind first; no tuning fixes the wrong one. Names: [animation-vocabulary.md](animation-vocabulary.md).

| Kind | What drives progress | Easing and duration | Use for |
| --- | --- | --- | --- |
| **Scroll reveal** (triggered) | Crossing a threshold starts an ordinary animation that then plays out on its own timing | Normal ones: ease-out, a fixed duration | Content that settles into place as it arrives |
| **Scroll-driven** (scrubbed) | The scroll offset itself is the timeline; scrolling back plays it backwards | None. `linear`, no duration: the hand supplies both | Progress bars, parallax, pinned sequences |

On a scroll timeline a curve adds no delay but makes the element's progress disagree with the scrollbar's: it trails at one end and rushes at the other, and a time duration there is ignored (headless Chromium 159, Firefox 159 and WebKit 27.2, 2026-12-05: a quarter of the way down, an opacity fade on `ease-in` read 0.09 where `linear` read 0.25; a 5s duration changed nothing). Real lag comes from smoothing the scroll value, such as `useSpring` on `scrollYProgress`, which falls behind the scrollbar the way a spring falls behind a dragging finger ([gestures.md](gestures.md)).

## Scroll reveals

| Setting | Use | Why |
| --- | --- | --- |
| Motion | From opacity 0 and 10–16px low, on ease-out over 400–600ms (installer); marketing surfaces only, product UI follows the parent's Duration Guidelines | A page seen rarely earns the longer clock; on a landing page, a product-speed 200ms looks nervous |
| Trigger point | When about a fifth of the element is showing: `threshold: 0.2` on an `IntersectionObserver`, or `amount: 0.2` in Motion's `useInView`, with no root margin | The motion plays while the reader is arriving, not once they have paused in front of a blank space; unlike a line inset into the viewport, it is still reachable at the end of the page (below) |
| Repeats | None: unobserve after the first reveal (Motion `useInView` with `once: true`) | A replay on every pass makes content flicker during ordinary reading (also PRACTICAL-TIPS) |
| Images | `clip-path`, `inset(0 0 100% 0)` → `inset(0)`, not `height` | The image keeps its box, so nothing below it moves: `design-craft` (emil-kowalski/css-techniques → Image reveals on scroll) |
| Stagger | One entrance per container; no uniform `index × step` delays; steps, caps, and treatment by importance in [choreography.md](choreography.md) | The installer's 80–120ms steps sit at the low end of its marketing row |
| Detector | Motion's `useInView` if Motion is already in the project, otherwise an `IntersectionObserver` toggling a class; never a `scroll` listener | A listener runs script on every scroll event; the observer calls back only when a threshold is crossed (Chromium 159, Firefox 159 and WebKit 27.2, one element over the same 80-step scroll: 80 scroll events, 3 observer callbacks) |

**Hide with script, never with markup, and only what the trigger can reach.** If the hidden start state lives in the served markup and the script fails, every section stays at `opacity: 0`, the worst result a reveal can produce. Serve the content visible and let script apply the hidden state immediately before it starts observing; the CSS-timeline form of this rule (`@supports`) is in `ui-fx`. The same failure comes from a trigger the content cannot reach. The installer's trigger is a line inset from the viewport's bottom (`rootMargin: "0px 0px -10% 0px"`, or a negative `margin` in `useInView`), and the last stretch of a page never scrolls past it: at the scroll limit a closing button whose top sat below the line stayed at `opacity: 0` for good (headless Chromium 159, Firefox 159 and WebKit 27.2, 2026-12-05). A fraction of the element is reachable by anything no taller than the viewport divided by that fraction (five viewports at 0.2); give a taller element `threshold: 0`. **Observe a wrapper that does not move, and animate its child.** The observer measures the element with its hidden-state offset applied, so inside a clipping container (`overflow: hidden`) a small element parked below the clip edge may never show the fraction the trigger needs: an 18px closing link flush with the bottom of a clipped footer, parked 16px low, stayed at `opacity: 0` at the scroll limit, while observing its stationary wrapper revealed it (headless Chromium 159, Firefox 159 and WebKit 27.2, 2026-12-05). **Focus reveals at once.** A keyboard user can tab into content the trigger has not revealed yet, or never will; a focused control must not be hidden or mid-fade. Cancel the hidden state when focus enters it, with no transition: `:focus-within { opacity: 1; transform: none; transition: none }` on the hidden state's selector (tabbing to a link in a hidden block: fully visible on the first frame with the rule, about 0.05–0.35 opacity without it; headless Chromium 159, Firefox 159 and WebKit 27.2, 2026-12-05). Firing once and the reduced-motion fade both start from this trigger, so they need no separate rule. Checked by `web-design/examples/scroll-check/check.mjs`.

## Scrubbed animation

Preference order:

1. **CSS scroll-driven animation** (`animation-timeline: scroll()` or `view()`), progressively enhanced inside `@supports (animation-timeline: view())`. No script, and Chrome documents that these can run off the main thread, so they stay attached to the scrollbar while the page is busy (developer.chrome.com, "Animate elements on scroll with Scroll-driven animations", read 2026-12-01; not measured here). Mechanics and traps: `ui-fx`.
2. **Motion's `useScroll` with `useTransform`** when React logic needs the progress value, or it has to combine with springs or gestures. The installer says this always runs on the main thread; at Motion 14.14.0 some bindings run on a native scroll timeline instead, under the conditions in the next section.
3. **Never** a `scroll` listener that sets React state: a render per scroll event.

A pinning or multi-element handoff library (GSAP ScrollTrigger and similar) comes in only where the parent's scroll ladder says so.

### When Motion's `useScroll` runs on a native timeline

Where the browser has scroll and view timelines, Motion 14.14.0 hands a `useScroll` style binding to a native `ScrollTimeline` or `ViewTimeline` when all four conditions hold (read in source, then run in headless Chromium 159, 2026-12-01: a native binding showed a timeline animation on the element and no inline style writes while scrolling; a fallback showed the reverse).

- **Offset.** Page or container progress (no `target`): no `offset` at all. Any offset, even `["start start", "end end"]`, falls back. Element progress (`target`): the default, or exactly two points, each pairing an element edge or percentage with the container's `start` or `end` and no pixel, `vw`, or `vh` term. `["start end", "end start"]` and `["center end", "end start"]` stay native; `["start 80%", "end 20%"]`, `["center center", "end start"]`, `["start 100px", "end start"]`, and three-point offsets fall back.
- **Mapping.** The progress value bound directly, or through one `useTransform` with array ranges (the form tested here; other input forms were not run). A function transform, a second `useTransform` chained on the first, `clamp: false`, or `useSpring` falls back; so does a custom `mixer` (source only). Two traps stay on the native path but behave differently from the documented `useTransform`, so keep to the safe form: an input range inside `[0, 1]` and ascending, with one easing per segment when there are several stops.
  - **The input range.** A range outside `[0, 1]` (such as `[-0.2, 1.2]`) or a descending one (such as `[1, 0]`) does not fall back: it throws inside `element.animate()`, and React removes the subtree. To reverse the effect, keep `[0, 1]` and reverse the output.
  - **Easing with several stops.** A single `ease` is applied across the whole range, not per segment, so intermediate stops move: with `[0, 0.5, 1]` → `[0, 0.5, 1]` and `easeIn`, progress 0.5 gave 0.315. Pass one easing per segment (`ease: [easeIn, easeIn]`) when the stops must line up.
  - Run 2026-12-05 in headless Chromium 159, Firefox 159 and WebKit 27.2; the ascending, in-range forms ran on the native timeline in all three.
- **Binding.** In `style`, to `opacity`, `transform`, `clipPath`, or `filter`, on an HTML element. `x`, `y`, `scale`, `scaleX` and the other shorthands fall back, and so do SVG elements. The common progress bar, `style={{ scaleX: scrollYProgress }}`, therefore runs on the main thread; a `useTransform` to a `transform` string (`["scaleX(0)", "scaleX(1)"]`) keeps it native.
- **Listeners do not matter.** Reading the progress value in `useMotionValueEvent` or `.on("change")` keeps the native binding: `useScroll` tracks scroll in script for the value either way, and only the style binding moves to the timeline.

Anything that falls back is written to inline style from script every frame, so it stalls whenever the main thread is busy (the mechanism; frame drops not measured here) ([animation-performance.md](animation-performance.md) → Where it runs).

## Parallax

Parallax belongs only on decorative layers, moved by `transform` alone and scrubbed; body text and anything the reader needs never moves with it. Within that:

| Limit | Value | Reason |
| --- | --- | --- |
| Speed difference between layers | Small: about 15% of the scroll distance at most (installer) | Past that, the content looks like it is floating loose. `ui-fx`'s `view()` recipe, an image drifting 80px against its card over the card's trip through the viewport, sits well inside the cap |
| Under `prefers-reduced-motion: reduce` | Off entirely | `ui-fx` platform-techniques names parallax and multi-speed motion as vestibular triggers, and the layer carries no information, so removing it costs nothing that a toned-down version would keep |
| Phones (installer, single-source) | Consider dropping it | A short viewport plus momentum scrolling can turn a slight offset into jitter; check on a device before deciding either way |

## Pinned story sections

A pinned section exists to explain something step by step; the extra scroll distance is justified only if every stretch of it moves the story forward.

- **Scroll position fully determines the frame**, so reversing direction plays the story backwards.
- **Short pins.** The installer's ceiling is about two to three viewport heights for the whole section; `ui-fx` budgets 100–150vh per beat. Read them together: about two beats per pin, and split a longer story into several pins with ordinary content between them.
- **Skippable by scrolling.** Continuing to scroll always leaves the section; nothing slows or blocks the scrollbar to make the reader watch.
- **Under reduced motion**, show the end state unpinned (`ui-fx` control-patterns).

## Scrolling belongs to the user

- **No scroll hijacking.** Do not rewrite wheel or touch deltas, snap one wheel tick to a full-screen slide, or slow the page to stage an effect. Native scroll snap for paged content is fine: [web-layout-design.md](../web-layout-design.md) → Scroll snap.
- **Smooth-scroll engines** only when the choreography depends on one, and one per site at most (the parent's ladder). Script-driven scrolling gives up native response, and many readers perceive the glide as lag. Lenis caveats: `ui-fx` (effect-libraries).
- **`scroll-behavior: smooth`** for anchor jumps goes inside `@media (prefers-reduced-motion: no-preference)`. Opting in this way keeps the instant jump for anyone with `reduce` and in any browser that does not support the query.

## Reduced motion

Reduce, do not delete, except where the motion is purely decorative:

| Under `reduce` | Becomes |
| --- | --- |
| Scroll reveal | Opacity fade only; the rise is gone |
| Parallax, floating decoration | Off |
| Scrubbed progress indicator (reading bar) | Usually keep: it reports position and moves only with the user's own scrolling. Remove any decorative travel bundled with it; where a project applies WCAG 2.3.3 (AAA) strictly, a static position readout is the alternative |
| Pinned sequence | End state, unpinned |
| Smooth anchor scrolling | Instant jump |

The progress-bar row is this library's call; the installer does not address it. To show that a specific movement is gone under reduced motion, use `browser-verification` (guidance-then-verify → Reduced motion); to find animations still running off screen, `web-design/scripts/offscreen-animations.js` ([animation-performance.md](animation-performance.md) → Work that runs off screen).

## Scoped conflicts

- **Pinned length.** Installer: about two to three viewport heights per section. `ui-fx`: 100–150vh per beat. Not contradictory once read as "few beats per pin" (above); when a story needs more, split it rather than stretching one pin.
- **Stagger step.** Installer reveals use about 80–120ms steps; [choreography.md](choreography.md)'s marketing row says 100–150ms. Use the choreography budgets; the installer's range is a marketing-surface value, not a product-UI one.
- **Performance rules** (transform and opacity, `will-change` only after a measured problem, animated blur under 20px) are the same in the installer and here; their owner is [animation-performance.md](animation-performance.md).

## Checklist

- [ ] Marketing surface, below the first viewport, one of a few chosen moments, with a reason
- [ ] Reveal or scrubbed chosen deliberately; scrubbed uses `linear` and no duration
- [ ] Reveals fire once, trigger on a fraction of the element (not an inset root margin, which the end of the page never crosses), and stagger per [choreography.md](choreography.md)
- [ ] Content visible with script off; hidden start state applied by script or inside `@supports`; nothing hidden that its trigger cannot reach
- [ ] No `scroll` listener for thresholds or React state; CSS timeline before `useScroll`
- [ ] Parallax decorative, small, transform-only, off under reduced motion
- [ ] Pinned sections short, rewindable, and skippable by scrolling
- [ ] No hijacked wheel or touch; smooth scrolling opted into under `no-preference`
- [ ] Reduced-motion table applied and checked with the motion probe

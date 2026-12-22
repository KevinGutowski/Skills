# Web Gestures — drag, swipe, sheets

*Scope: building or repairing anything dragged, swiped, flung, held, or dismissed by gesture on the **web** (Pointer Events, CSS, Motion). The principles (why 1:1 tracking, interruptibility, rubber-banding, and momentum projection matter) are Apple's and live in `swiftui` (touch-interaction-design); this file is only the web implementation. Values here do not cross back to native. Part of [../web-animation-design.md](../web-animation-design.md).*

**Sources:** Emil Kowalski's public `gestures` and `apple-design` skills (MIT, rev `715c180`, https://github.com/emilkowalski/skills) — the second is a web port of WWDC 2018 *Designing Fluid Interfaces*. Delta pass 2026-12-01: the open `gestures` skill at `cdc447a` (Base UI Drawer) and the paid animations.dev installer skill `gesture-ui` (v0.2.3, paraphrased: hold-to-confirm construction, reduced-motion branches). Library facts (Vaul, Sonner, Base UI, Motion props) are dated; each says what it was checked against. Check current docs before quoting an API.

## Contents

- Decide first: build or adopt
- The two-phase rule
- Track phase
- Release phase
- Choosing the release animation: spring vs transition
- Interrupting and reversing
- Linked values
- Intent detection and `touch-action`
- Every gesture has a non-gesture path
- Sheets without a spring library
- Hold gestures
- Reduced motion
- Diagnosis table
- Checklist

## Decide first: build or adopt

A correct sheet is momentum dragging, progress-linked overlay, velocity-aware dismissal, scroll-vs-drag arbitration, focus trapping, and Escape — weeks of edge cases. For a bottom sheet or drawer, adopt a maintained primitive (Vaul is the reference implementation these rules were extracted from) and hand-roll only when the interaction is different in kind: swipe cards, bespoke drag surfaces, a signature gesture. React Aria's Sheet (2026-10) is a second reference built the other way: the sheet is a scroll container with snap points, and `view-timeline` drives the overlay. Swipe, momentum and elastic edges are native scrolling, so they run at the display's full rate even on iOS, where JS-driven drags are held to 60 Hz. The overlay animations linked to them follow WebKit's own frame-rate rules ([web-performance.md](../web-performance.md#ios-safaris-60-hz-cap)). If the project already uses React Aria, prefer it; otherwise Vaul's rules below still apply. Kowalski's open `gestures` skill (from `3fea8f7`, at `cdc447a`) now defaults new drawers to Base UI's Drawer and keeps Vaul where a project already has it; the paid installer skill (v0.2.3) still names Vaul. Base UI's drawer is unstyled, so its motion is yours: its docs (read 2026-12-01) mark the popup with `data-swiping` while a swipe is moving it, which is where the CSS transition must be off, and expose a swipe-strength scalar (0.1–1, `--drawer-swipe-strength`) that their examples multiply into the release transition's duration, so the closing time follows the throw's velocity. Its examples also move the popup through a custom property (`--drawer-swipe-movement-y`), the pattern behind Vaul's long-list lag below. Base UI 1.9.0 under a touch drag in headless Chromium 159 (2026-12-01) set `data-swiping` and wrote `--drawer-swipe-movement-y` inline on the popup during the drag; the lag itself is not measured here, so if a long drawer lags only while dragged, check that first ([animation-performance.md](animation-performance.md) → Two traps that look correct). The library pick itself belongs to `frontend-design` (ui-library-picks). If content merely pages horizontally, native scroll with `scroll-snap` beats any JS gesture — the browser's physics are already right (settings: [web-layout-design.md](../web-layout-design.md) → Scroll snap).

## The two-phase rule

Every gesture has two phases, and most "feels wrong" reports come from applying one phase's tool to the other:

| Pointer | Phase | What drives position |
| --- | --- | --- |
| Down | **Track** | The pointer, 1:1. No easing, no duration, no spring. |
| Up | **Release** | An animation that starts from the live position and, when the element was thrown, the live velocity. |

A spring or transition during tracking makes the element trail the finger. A fixed keyframe on release makes every fling land identically.

## Track phase

- **Capture the pointer.** `pointerdown` → `el.setPointerCapture(e.pointerId)`, so tracking survives the pointer leaving the element. Ignore additional pointers once a drag has started.
- **Keep the grab offset.** Record where inside the element the pointer landed and preserve it; never recentre the element under the finger.
- **Keep a short history.** Store the last few `pointermove` positions with timestamps. Release velocity comes from that window, not from total distance ÷ total time (which under-reports a drag that paused and then flicked).
  - **Try two opposite releases** (Karasakal). Flick, hold still, then lift. Age the samples at release so a pause cannot replay an old throw. For projected snap points, drag past the midpoint then flick back and release immediately. A strong enough reverse velocity should bring the projected landing back across the midpoint.
- **Write `transform` straight onto the dragged element** (or a Motion value bound to it). Two things to avoid, both measured failures in Vaul/Sonner: a React state update per move event (a render per frame), and a CSS variable set on an ancestor (inherited, so every descendant restyles — the drag went laggy past roughly 20 list rows).
- **Rubber-band past limits.** Either a library constant (Motion `dragElastic` ≈ 0.2) or progressive resistance, where each extra pixel of overshoot moves the element less:

```js
// c ≈ 0.55 is the commonly cited iOS scroll constant; dimension = the element/viewport extent
const rubberband = (overshoot, dimension, c = 0.55) =>
  (overshoot * dimension * c) / (dimension + c * Math.abs(overshoot));
```

## Release phase

- **Dismiss on distance *or* velocity.** A distance-only threshold ignores flicks. Three working forms, pick one per component rather than stacking them:
  - simple: past ~40–50% of travel, or speed above a flick threshold (Sonner uses ~0.11 px/ms; a Motion `onDragEnd` check of `info.velocity` around 500 px/s is the same idea at a stricter setting);
  - **projected** (best for snap points and corners): estimate where the throw would come to rest and choose the target nearest *that* point:

```js
// Exponential-decay projection from Apple's Fluid Interfaces sample; velocity in px/s.
// 0.998 ≈ normal scroll feel, 0.99 lands shorter.
const project = (velocity, rate = 0.998) => ((velocity / 1000) * rate) / (1 - rate);

const target = nearestSnapPoint(current + project(releaseVelocity));
```

  - decide commit-vs-reverse with the same projection: snap to whichever end (open or closed) is nearest the projected landing point, not to whichever side of the midpoint the element sits on. A sheet past halfway that is flung back up stays open. A nearly closed sheet released with a tiny upward velocity still closes, because its projection barely moves.
- **Hand the velocity to the animation.** Motion takes absolute px/s (`velocity`). An API that expects relative velocity wants `gestureVelocity / (target − current)`.
- **Bounce only when force was applied.** A small overshoot suits a flung element; the same element closed by a button or Escape gets none. Smaller elements need proportionally more bounce to read the same.
- **Clamp overshoot on exits.** A dismiss spring that overshoots past the screen edge flashes a gap; use a critically damped or clamped spring for the way out.
- **Snap back quickly** when the threshold is not met. A slow return reads as the UI arguing.
- **Dismiss along the entry axis.** A toast that rose from the bottom swipes down; a panel that came from the right leaves right. A reversed entrance is discoverable without instruction.
- **Animate 2D throws as two independent axes.** One spring on the diagonal distance desynchronises when X and Y velocities differ.

## Choosing the release animation: spring vs transition

The two upstream skills disagree on wording (one bans CSS transitions for gesture-driven elements, the other allows "transitions and springs only"). They are scoped, not contradictory:

| Release behaviour needed | Use | Why |
| --- | --- | --- |
| Element was thrown and the throw should show (cards, PiP, snap points) | Spring seeded with release velocity | Only a spring continues at the finger's speed |
| Element settles to open/closed and may be re-grabbed (sheet, drawer, toast) | CSS **transition** on `transform` is acceptable | A transition retargets from the current computed position, but always restarts at zero velocity |
| Anything a pointer can touch | Never `@keyframes` | A keyframe animation restarts from its first frame and cannot be caught or retargeted |

Default spring for non-thrown UI stays critically damped (Motion `bounce: 0`); see the spring section of [../web-animation-design.md](../web-animation-design.md) for values.

## Interrupting and reversing

- **Never lock input during the release animation.** A closing sheet that is grabbed again follows the finger immediately.
- **Start from what is on screen.** On re-grab, read the live transform (`getComputedStyle(el).transform`, or the Motion value) and begin tracking from there. Starting from the logical open/closed value produces the jump people report as "it teleports when I catch it."
- **Retarget, don't replace.** On a reversal, change the running spring's target so it carries its velocity through. Cancelling it and starting a fresh animation creates a visible stall at the turn.

## Linked values

Overlay opacity, background scale, and corner radius belong to the drag, so derive them from drag progress instead of running parallel animations:

```jsx
const y = useMotionValue(0);
const overlayOpacity = useTransform(y, [0, sheetHeight], [1, 0]);
```

One source of truth stays correct mid-gesture and on reversal; two animations drift the first time one is interrupted.

## Intent detection and `touch-action`

- **Wait ~10px before committing to an axis**, then lock it and track 1:1. That slop is what lets a vertical page scroll and a horizontal swipe coexist.
- **Declare the axis the browser keeps.** `touch-action` names what the *browser* may still do: `pan-y pinch-zoom` on a horizontal swipe surface, `pan-x pinch-zoom` on a vertically dragged handle, `none` only on a surface that truly owns both axes (otherwise the page cannot scroll past it). Keep `pinch-zoom` in the value: bare `pan-y`/`pan-x` also blocks browser pinch zoom for touches starting on the surface, which removes magnification for people who need it. Drop it only when the surface handles pinch itself. Without it the browser claims the touch for scrolling and fires `pointercancel` mid-drag. Never substitute a non-passive `touchmove` + `preventDefault()`. **Motion's `drag` prop writes this for you, without `pinch-zoom`:** it sets an inline `touch-action` of bare `pan-y` for `drag="x"`, `pan-x` for `drag="y"`, and `none` for both axes, overwriting any `touchAction` passed in `style` (framer-motion 14.14.0 `useHTMLProps`; read in source, then run in headless Chromium 159, 2026-12-01). To keep pinch zoom on a one-axis Motion drag, set `touch-action: pan-y pinch-zoom` (or `pan-x pinch-zoom`) in a stylesheet rule marked `!important`, which beats the inline value (checked in headless Chromium 159, Firefox 159 and WebKit 27.2, 2026-12-05), or start drags from a separate handle (`dragListener={false}` with drag controls; Motion then writes no `touch-action`, so set it on the handle yourself).
- **Do not use end-only swipe events.** A "swipeleft"-style callback discards the continuous position the track phase needs.
- **Protect interactive children.** A button inside a draggable surface must not start a drag (Vaul: `data-vaul-no-drag`; Base UI: `data-base-ui-swipe-ignore`, which also takes `x` or `y` so a one-axis child such as a carousel still lets the other axis move the drawer by touch (Base UI 1.9.0, headless Chromium 159: on a bottom drawer, a vertical touch drag from an `x` child moved it, from a bare or `y` child did not; a mouse or pen drag is ignored whatever the value, read in source); hand-rolled: check `e.target.closest('button, a, input, [data-no-drag]')` on `pointerdown`).
- **Respond on `pointerdown`, commit on release**, and let dragging off a control cancel it. Platform-level fixes for laggy taps and stuck hovers live in [../mobile-web-native-feel.md](../mobile-web-native-feel.md).

## Every gesture has a non-gesture path

A gesture is an accelerator, never the only way to do something.

- **Dragging needs a single-pointer alternative.** WCAG 2.2 SC 2.5.7 (AA) requires that anything done by dragging can also be done without it, unless dragging is essential: a close button beside swipe-to-dismiss, move up/down controls beside drag-to-reorder, tappable snap points or a handle button on a sheet, steppers or an input beside a slider. SC 2.5.1 asks the same for path-based and multipoint gestures.
- **Keyboard reaches the same result.** Escape closes what a swipe closes; arrow keys or explicit buttons reorder; the handle is a focusable control with a name. Screen-reader users get the buttons, not the drag.
- **Hold gestures get an alternative too.** Press-and-hold excludes people who cannot sustain a press, and many assistive technologies activate with a single click. Offer a confirm step or a second explicit action alongside it, and make sure Enter/Space on the focused control can complete the action.
- **A gesture-revealed action must be discoverable without the gesture** (row actions behind a swipe also live in a menu).

Requirements and testing: `web-design` (web-accessibility).

## Sheets without a spring library

Vaul reproduces the iOS sheet with one CSS transition: `cubic-bezier(0.32, 0.72, 0, 1)` at 500ms. The curve is steep at the start, which is why half a second still feels immediate (the curve-buys-duration rule is in PRACTICAL-TIPS). Two scoping rules from it:

- The 500ms timing fits a **full-width, edge-attached** sheet. A small floating drawer wants roughly 200ms on the theme's `--ease-out` curve; the long timing reads as sluggish on a small surface.
- Height changes and content crossfades inside the sheet stay in the same timing family as the sheet itself, or the component stops reading as one object.

## Hold gestures

Press-and-hold confirmation is asymmetric by design. The fill runs `linear` while held, because it is showing elapsed time and any curve misreports how long is left. Releasing early snaps back fast with ease-out. Equal timing in both directions is a bug.

Construction (installer skill `gesture-ui`; values in `design-craft` (emil-kowalski/css-techniques → Hold-to-delete), which uses 2s where the installer uses 1.5s):

- **Fill with a clipped copy, not a bar.** Put a tinted copy of the button's content in an absolutely positioned overlay and reveal it with `clip-path: inset(0 100% 0 0)` → `inset(0)`. A `width` or `scaleX` bar sits behind the label and cannot change the label's colour as it passes; the copy can.
- **Each state carries the transition that runs on entering it.** The slow `linear` transition goes on the held (`:active`) rule and the short ease-out on the resting rule. With one shared transition, letting go takes as long as holding did (checked in headless Chromium 159, Firefox 159 and WebKit 27.2, 2026-12-05: entering the held state ran the held rule's 1.5s `linear`; letting go at 750ms ran the resting rule's ease-out, cut to about 100ms because a transition reversed partway is shortened in proportion; with one shared 1.5s `linear` transition the same release took about 730–750ms).
- **Press feedback is separate:** a small `scale` on the button with its own short transition.
- The overlay copy is decoration: hide it from assistive technology, and keep the non-hold path from "Every gesture has a non-gesture path" above.

## Reduced motion

Tracking stays: the user is producing that motion. Under `prefers-reduced-motion: reduce`, every movement the finger did not directly cause loses its travel, which covers more than the bounce (installer skill `gesture-ui`):

- **Entrance and dismissal** become an opacity change in place: the sheet fades in, and a swipe that commits fades the element out where the finger left it instead of flying it off screen.
- **Cancelled drag** returns to its origin without a spring: a direct set or a very short tween.
- **Fling and momentum** are off; the element stops where it was released or settles to the target without overshoot.
- **Motion's app-wide setting does not cover drag.** `MotionConfig reducedMotion="user"` snaps transform and position values animated through `animate`, but Motion's drag controls start their momentum and snap-back animations directly, outside that check (motion-dom 14.14.0, `VisualElementDragControls`; read in source, then run in headless Chromium 159 with reduced motion emulated, 2026-12-01: an `animate` to `x: 200` landed within 50ms, while a flung drag kept travelling about 180px after release and `dragSnapToOrigin` still sprang back over about 250ms). Branch the drag props yourself (`dragMomentum`, your own `onDragEnd` animation) on `useReducedMotion()`.

General policy: [../web-animation-design.md](../web-animation-design.md); other preference queries (transparency, contrast) belong to `web-design` (web-accessibility). To check that a specific movement is gone, use `browser-verification` (guidance-then-verify → Reduced motion) rather than watching it.

## Diagnosis table

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Element trails the finger | Spring/transition active while tracking | Disable animation during track; write transform directly |
| Jumps when grabbed mid-animation | Tracking restarts from the logical value | Start from the live transform |
| Jumps on release | Release animation starts from a stale value, or a keyframe restarts | Animate from the current position; no `@keyframes` |
| Quick flick is ignored | Distance-only threshold | Add a velocity or projection test |
| Past-halfway sheet closes while being dragged back up | Position decides | Snap to the point nearest the projected endpoint (above) |
| Drag dies after a few pixels on touch | Browser claimed the touch (`pointercancel`) | `touch-action` for the axis |
| Page scrolls while swiping a carousel | No axis declared | `touch-action: pan-y pinch-zoom` on the track |
| Cannot pinch-zoom when starting on the swipe surface | Bare `pan-y`/`pan-x` | Add `pinch-zoom` |
| Drag lags only with long content | Ancestor CSS variable or per-move re-render | Transform on the element; no state per move |
| Dead stop at the edge | Hard clamp | Rubber-band |
| Stall when reversing direction | New animation replaced the old | Retarget the running spring |
| Tapping a button inside starts a drag | No drag exclusion | Exclude interactive children |
| Springy but "weird" | Under-damped | Raise damping before touching anything else |

## Checklist

- [ ] Adopted a primitive unless the gesture is custom in kind
- [ ] Pointer captured; grab offset kept; second pointer ignored
- [ ] No animation, React state, or ancestor CSS variable in the track path
- [ ] Limits rubber-band
- [ ] Dismissal accepts a flick (velocity or projection); reverse-vs-commit uses the projected endpoint, not the raw position
- [ ] Release starts from the live position; thrown elements inherit velocity
- [ ] Re-grab works at any point of the release animation
- [ ] Overlay and background derive from drag progress
- [ ] `touch-action` matches the axis and keeps `pinch-zoom` (Motion's `drag` drops it unless overridden); interactive children excluded
- [ ] Every drag, swipe, and hold has a button and keyboard path to the same result
- [ ] Dismiss direction matches entry direction
- [ ] Reduced-motion path keeps tracking; entrance, dismissal, snap-back, fling, and bounce lose their travel, including Motion drag props
- [ ] Tried on a real phone: flick it, catch it mid-flight, reverse it. Trackpad emulation hides touch behaviour and a 60Hz monitor hides roughness a 120Hz phone shows. On iOS Safari a JS-driven drag runs at 60 Hz while native scrolling beside it runs at 120 Hz: compare against a native scroller, or film both in 240 fps slow motion

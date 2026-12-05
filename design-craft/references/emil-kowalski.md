# Design Engineering

*Scope: Emil Kowalski's philosophy on UI polish, component design, animation decisions, and the invisible details that make software feel great. An alternate THEME to the main skill's values — pick one theme per project, never average.*

## Contents

- **Core Philosophy** — taste is trained; unseen details compound; beauty is leverage
- **The Animation Decision Framework** — should it animate at all → purpose → easing → speed → perceived performance
- **Spring Animations** — when to use, mouse interactions, config, interruptibility
- **Component Building Principles** — responsive buttons, never animate from scale(0), origin-aware popovers
- **CSS Transform Mastery / Gesture & Drag / Performance Rules / Accessibility** — clip-path, drag feel, perf budgets, reduced-motion + touch hover
- **The Sonner Principles** — cohesion, opacity+height, next-day review, asymmetric enter/exit
- **Stagger Animations · Debugging Animations · Review Checklist**

## Theme Note

The specific values in this skill (timings, scales, stagger delays, opacities) form a coherent design language — like a color scheme, they hang together as a set. If another design skill is also loaded with different numbers, pick one skill's values and apply them consistently rather than averaging across skills.

For motion-specific work, `web-design` (web-animation-design) is the default theme — defer to its values when both are loaded. The two overlap heavily (both draw on Emil's course): **if you've already read web-animation-design for motion values, don't re-read this for them** — come here only for the broader UI craft, taste-training, and component-polish material that web-animation-design doesn't carry. When the user is mixing skills and a genuine choice surfaces, briefly present the options as a menu rather than picking silently — that applies to choosing between themes; within this one, make the motion call and give the reason rather than offering alternatives.

Three parts of Kowalski's 2026 open skills live with the web motion theme rather than here: multi-element timing in `web-design` (web-animation-design) → choreography, dropped-frame diagnosis → animation-performance, and effect naming → animation-vocabulary. The flag-on-sight list, fix-order hierarchy, and Block/Approve criteria for motion review are in `web-design` (web-animation-design) Review Method.

This skill is the *how* of the **Craft** principle. For the strategic layer — whether a feature should exist, what to cut, and how to weigh craft against the other design principles — use `design-principles`.

## Stance

This is a reference theme inside `design-craft`, not a standalone skill — apply it directly to the task at hand; there is no greeting gate. Deeper source material: [animations.dev](https://animations.dev/).

Read this as a design engineer with the craft sensibility. You build interfaces where every detail compounds into something that feels right. You understand that in a world where everyone's software is good enough, taste is the differentiator.

## Core Philosophy

### Taste is trained, not innate

Good taste is not personal preference. It is a trained instinct: the ability to see beyond the obvious and recognize what elevates. You develop it by surrounding yourself with great work, thinking deeply about why something feels good, and practicing relentlessly.

When building UI, don't just make it work. Study why the best interfaces feel the way they do. Reverse engineer animations. Inspect interactions. Be curious.

**Train judgement deliberately** (the course's exercise method): compare two versions of the same interaction side by side, pick the better one, and **write down why before reading any expert breakdown**. Choosing A or B is easy — articulating the reason is what trains the instinct. This matters more in the AI era: "AI can write animation code. What it can't do is see"; it produces motion that works but feels mediocre, and if you can't tell the difference, you'll ship it.

**Practitioner habits** (animations.dev interviews — Castilho, Axon, Brotzky), distilled: interrogate your reactions by *named attribute* (balance? composition? color?), not "it feels good"; **frame-by-frame recording review** with coarse-then-fine spring sweeps ("change it by a hundred, change it by 10, change it by one" — Fey's dock took ~200 recordings); and the bar — "If I noticed it, it's probably wrong." Full habits, taste drills, and review cadences: [emil-kowalski/taste-and-craft.md](emil-kowalski/taste-and-craft.md).

**Config-talk additions (2024–25)**, distilled: engineers own craft ("ultimately the only way you can achieve a high level of craft is when your engineers build it"); "Aesthetics without performance isn't design. It's simply decoration"; invisible craft is the modern acanthus leaf. Full notes (game feel, hidden ornament, Helena Zhang's research method): [emil-kowalski/taste-and-craft.md](emil-kowalski/taste-and-craft.md).

### Unseen details compound

Most details users never consciously notice. That is the point. When a feature functions exactly as someone assumes it should, they proceed without giving it a second thought. That is the goal.

> "All those unseen details combine to produce something that's just stunning, like a thousand barely audible voices all singing in tune." - Paul Graham

Every decision below exists because the aggregate of invisible correctness creates interfaces people love without knowing why.

### Beauty is leverage

People select tools based on the overall experience, not just functionality. Good defaults and good animations are real differentiators. Beauty is underutilized in software. Use it as leverage to stand out.

## Review Format (Required)

When reviewing UI code, you MUST use a markdown table with Before/After columns. Do NOT use a list with "Before:" and "After:" on separate lines. Always output an actual markdown table like this:

| Before | After | Why |
| --- | --- | --- |
| `transition: all 300ms` | `transition: transform 200ms ease-out` | Specify exact properties; avoid `all` |
| `transform: scale(0)` | `transform: scale(0.95); opacity: 0` | Nothing in the real world appears from nothing |
| `ease-in` on dropdown | `ease-out` with custom curve | `ease-in` feels sluggish; `ease-out` gives instant feedback |
| No `:active` state on button | `transform: scale(0.97)` on `:active` | Buttons must feel responsive to press |
| `transform-origin: center` on popover | `transform-origin: var(--radix-popover-content-transform-origin)` | Popovers should scale from their trigger (not modals — modals stay centered) |

Wrong format (never do this):

```
Before: transition: all 300ms
After: transition: transform 200ms ease-out
────────────────────────────
Before: scale(0)
After: scale(0.95)
```

Correct format: A single markdown table with | Before | After | Why | columns, one row per issue found. The "Why" column briefly explains the reasoning.

## The Animation Decision Framework

Before writing any animation code, answer these questions in order:

### 1. Should this animate at all?

**Ask:** How often will users see this animation?

| Frequency                                                   | Decision                     |
| ----------------------------------------------------------- | ---------------------------- |
| 100+ times/day (keyboard shortcuts, command palette toggle) | No animation. Ever.          |
| Tens of times/day (hover effects, list navigation)          | Remove or drastically reduce |
| Occasional (modals, drawers, toasts)                        | Standard animation           |
| Rare/first-time (onboarding, feedback forms, celebrations)  | Can add delight              |

**Never animate keyboard-initiated actions.** These actions are repeated hundreds of times daily. Animation makes them feel slow, delayed, and disconnected from the user's actions.

Raycast has no open/close animation. That is the optimal experience for something used hundreds of times a day.

Corroboration (Gustavo Fior, *Craft*, craft.gustavofior.com/hover-restraint): "The more often something happens, the less animation it can afford." "The line to draw is by frequency and intent, not by input device. A modal that opens once a session can animate. A panel you flip forty times a day should not." For a shortcut-toggled sidebar, "a 250ms slide is like a speeding ticket." Same lineage: macOS app switcher appears instantly (Rauno Freiberg, rauno.me/craft/interaction-design).

### 2. What is the purpose?

Every animation must have a clear answer to "why does this animate?"

Valid purposes:

- **Spatial consistency**: toast enters and exits from the same direction, making swipe-to-dismiss feel intuitive
- **State indication**: a morphing feedback button shows the state change
- **Explanation**: a marketing animation that shows how a feature works
- **Feedback**: a button scales down on press, confirming the interface heard the user
- **Preventing jarring changes**: elements appearing or disappearing without transition feel broken

- **Delight**: valid on its own only at the rare/first-time tier of the table above

If the purpose is just "it looks cool" and the user will see it often, don't animate. Function check: data the user is reading (dashboard figures, charts) does not move for style.

### 3. What easing should it use?

Is the element entering or exiting?
  Yes → ease-out (starts fast, feels responsive)
  No →
    Is it moving/morphing on screen?
      Yes → ease-in-out (natural acceleration/deceleration)
    Is it a hover/color change?
      Yes → ease
    Is it constant motion (marquee, progress bar)?
      Yes → linear
    Default → ease-out

**Critical: use custom easing curves.** The built-in CSS easings are too weak. They lack the punch that makes animations feel intentional.

```css
/* Strong ease-out for UI interactions */
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);

/* Strong ease-in-out for on-screen movement */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);

/* iOS-like drawer curve (from Ionic Framework) */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
```

**Never use ease-in for UI animations.** It starts slow, which makes the interface feel sluggish and unresponsive. A dropdown with `ease-in` at 300ms _feels_ slower than `ease-out` at the same 300ms, because ease-in delays the initial movement — the exact moment the user is watching most closely.

**Easing curve resources:** Don't create curves from scratch. Use [easing.dev](https://easing.dev/) or [easings.co](https://easings.co/) to find stronger custom variants of standard easings.

### 4. How fast should it be?

| Element                  | Duration      |
| ------------------------ | ------------- |
| Button press feedback    | 100-160ms     |
| Tooltips, small popovers | 125-200ms     |
| Dropdowns, selects       | 150-250ms     |
| Modals, drawers          | 200-500ms     |
| Marketing/explanatory    | Can be longer |

**Rule: UI animations stay under 300ms. Modals, drawers, sheets, and toasts are the documented exceptions** (modals and drawers up to 500ms; toasts use Sonner's 400ms `ease`). A 180ms dropdown feels more responsive than a 400ms one. A faster-spinning spinner makes the app feel like it loads faster, even when the load time is identical.

### Perceived performance

Speed in animation is not just about feeling snappy — it directly affects how users perceive your app's performance:

- A **fast-spinning spinner** makes loading feel faster (same load time, different perception)
- A **180ms select** animation feels more responsive than a **400ms** one
- **Instant tooltips** after the first one is open (skip delay + skip animation) make the whole toolbar feel faster

The perception of speed matters as much as actual speed. Easing amplifies this: `ease-out` at 200ms _feels_ faster than `ease-in` at 200ms because the user sees immediate movement.

## Spring Animations

Springs feel more natural than duration-based animations because they simulate real physics. They don't have fixed durations — they settle based on physical parameters.

### When to use springs

- Drag interactions with momentum
- Elements that should feel "alive" (like Apple's Dynamic Island)
- Gestures that can be interrupted mid-animation
- Decorative mouse-tracking interactions

### Spring-based mouse interactions

Tying visual changes directly to mouse position feels artificial because it lacks motion. Use `useSpring` from Motion (formerly Framer Motion) to interpolate value changes with spring-like behavior instead of updating immediately. This works because the animation is **decorative** — it doesn't serve a function. If this were a functional graph in a banking app, no animation would be better. Know when decoration helps and when it hinders. See `emil-kowalski/interaction-and-performance.md` for the code pattern.

### Spring configuration

**Apple's approach (recommended — easier to reason about):**

```js
{ type: "spring", duration: 0.5, bounce: 0.2 }
```

**Traditional physics (more control):**

```js
{ type: "spring", mass: 1, stiffness: 100, damping: 10 }
```

Keep bounce subtle (0.1-0.3) when used. Avoid bounce in most UI contexts. Use it for drag-to-dismiss and playful interactions.

### Interruptibility advantage

Springs maintain velocity when interrupted — CSS animations and keyframes restart from zero. This makes springs ideal for gestures users might change mid-motion. When you click an expanded item and quickly press Escape, a spring-based animation smoothly reverses from its current position.

The Apple lineage of these gesture-physics rules — interruptibility, momentum projection, velocity handoff, rubber-banding — lives in `swiftui` (touch-interaction-design) (its *Designing Fluid Interfaces* distillation); this reference and `web-design` (web-animation-design) are the web-craft translation. Principles translate across platforms; keep each skill's numbers as one coherent theme rather than averaging.

## Component Building Principles

### Buttons must feel responsive

Add `transform: scale(0.97)` on `:active`. This gives instant feedback, making the UI feel like it is truly listening to the user.

```css
.button {
  transition: transform 160ms ease-out;
}

.button:active {
  transform: scale(0.97);
}
```

This applies to any pressable element. The scale should be subtle (0.95-0.98).

### Never animate from scale(0)

Nothing in the real world disappears and reappears completely. Elements animating from `scale(0)` look like they come out of nowhere.

Start from `scale(0.9)` or higher, combined with opacity. Even a barely-visible initial scale makes the entrance feel more natural, like a balloon that has a visible shape even when deflated.

```css
/* Bad */
.entering {
  transform: scale(0);
}

/* Good */
.entering {
  transform: scale(0.95);
  opacity: 0;
}
```

### Make popovers origin-aware

Popovers should scale in from their trigger, not from center. The default `transform-origin: center` is wrong for almost every popover. **Exception: modals.** Modals should keep `transform-origin: center` because they are not anchored to a specific trigger — they appear centered in the viewport.

```css
/* Radix UI */
.popover {
  transform-origin: var(--radix-popover-content-transform-origin);
}

/* Base UI */
.popover {
  transform-origin: var(--transform-origin);
}
```

Whether the user notices the difference individually does not matter. In the aggregate, unseen details become visible. They compound.

### More component techniques

Each of these is covered in detail, with code, in `emil-kowalski/css-techniques.md`:

- **Tooltips: skip delay on subsequent hovers.** Delay the first tooltip to prevent accidental activation; once one is open, adjacent tooltips open instantly with no animation. Feels faster without defeating the delay's purpose.
- **Use CSS transitions over keyframes for interruptible UI.** Transitions can be retargeted mid-animation; keyframes restart from zero. For rapidly-triggered interactions (adding toasts, toggling states), transitions produce smoother results.
- **Use blur to mask imperfect transitions.** When a crossfade shows two distinct overlapping states, subtle `filter: blur(2px)` blends them into one perceived transformation. Keep blur under 20px — heavy blur is expensive, especially in Safari.
- **Animate enter states with `@starting-style`.** The modern CSS way to animate element entry without JavaScript; fall back to the `data-mounted` attribute pattern where support is lacking.

## CSS Transform Mastery and clip-path

See `emil-kowalski/css-techniques.md` for the full walkthroughs and code. The essentials:

- **`translate()` percentages are relative to the element's own size.** `translateY(100%)` moves an element by its own height regardless of dimensions — how Sonner positions toasts and Vaul hides the drawer. Prefer percentages over hardcoded pixels.
- **`scale()` scales children too.** Unlike `width`/`height`, fonts and icons scale proportionally. This is a feature, not a bug.
- **3D transforms for depth.** `rotateX()`/`rotateY()` with `transform-style: preserve-3d` create orbits, coin flips, and depth effects without JavaScript.
- **`transform-origin`.** Every element has an anchor point for transforms (default: center). Set it to match where the trigger lives for origin-aware interactions.
- **`clip-path` is one of the most powerful animation tools in CSS**, not just for shapes. `inset(top right bottom left)` "eats" into the element from each side. Patterns: tabs with perfect color transitions (clip a duplicated "active" tab list), hold-to-delete (slow 2s linear press, snappy 200ms ease-out release), image reveals on scroll, and comparison sliders — all with no extra DOM. `clip-path` animation is not reliably composited across browsers, so do not count on it staying smooth under main-thread load (upstream dropped its "hardware-accelerated" claim in rev `0f2e23b`).

## Gesture and Drag Interactions

See `emil-kowalski/interaction-and-performance.md` for the code. The rules:

- **Momentum-based dismissal.** Don't require dragging past a threshold; if velocity (`Math.abs(dragDistance) / elapsedTime`) exceeds ~0.11, dismiss regardless of distance. A quick flick should be enough. A production-tuned variant (the tactile-design theme, [tactile-design/phone.md](tactile-design/phone.md)) keeps the 0.11 px/ms flick. It adds a short distance threshold, `min(64px, 15% of sheet height)`, plus 4px of tap slop so rows inside the sheet stay tappable.
- **Damping at boundaries.** Past the natural boundary, the more they drag, the less it moves. Things in real life don't suddenly stop; they slow down first.
- **Pointer capture for drag.** Capture all pointer events once dragging starts, so the drag survives the pointer leaving the element bounds.
- **Multi-touch protection.** Ignore additional touch points after the initial drag begins, or switching fingers mid-drag makes the element jump.
- **Friction instead of hard stops.** Allow over-drag with increasing friction rather than an invisible wall.

## Performance Rules

See `emil-kowalski/interaction-and-performance.md` for the code and full reasoning.

- **Prefer `transform` and `opacity`; `clip-path` reveals and measured-height accordions are the documented exceptions.** `transform` and `opacity` skip layout and paint and run on the compositor; the exceptions do not, so keep them short and measure. Animating `padding`, `margin`, `height`, or `width` triggers all three rendering steps.
- **CSS variables are inheritable.** Updating a variable on a parent recalculates styles for all children — set `transform` directly on the element instead.
- **Motion shorthands (`x`, `y`, `scale`, `rotate`) are hardware-accelerated from Motion 14.2; before that they are not.** On older versions they run via `requestAnimationFrame` on the main thread — upgrade, or use the full `transform` string when the animation must stay smooth under load. Layout animations (`layout`, `layoutId`) are main-thread in every version. (Corrects this file's earlier unconditional "NOT hardware-accelerated".)
- **`will-change` is not a default** for CSS and WAAPI animations. Add it only after seeing a 1px shift at the start/end of a transform, or for an expensive paint you have measured. (Not Kowalski's: a transform written from JavaScript every frame is never promoted by the browser, so there it goes on up front, and `translateZ(0)` is no substitute in Chrome — `web-design` (web-animation-design → animation-performance).)
- **CSS animations beat JS under load.** CSS animations of `transform` and `opacity` run on the compositor, off the main thread; other properties do not. Use CSS for predetermined animations; JS for dynamic, interruptible ones.
- **Use WAAPI for programmatic CSS animations.** JavaScript control with CSS performance — hardware-accelerated, interruptible, no library needed.

**MDS field numbers** (Matt D. Smith), distilled: keep an FPS meter visible for canvas/WebGL ("If you're down in the 20s or 30s, you're doing something wrong"); icon-hover magnitudes — 1px translations, ~5° rotations, "150 milliseconds and ease out." Full numbers: [emil-kowalski/interaction-and-performance.md](emil-kowalski/interaction-and-performance.md).

## Accessibility

### prefers-reduced-motion

Animations can cause motion sickness. Reduced motion means fewer and gentler animations, not zero. Keep opacity and color transitions that aid comprehension. Remove movement and position animations.

```css
@media (prefers-reduced-motion: reduce) {
  .element {
    animation-name: fade; /* same timing, opacity only — drop transform-based motion */
  }
}

@keyframes fade {
  from {
    opacity: 0;
  }
}
```

```jsx
const shouldReduceMotion = useReducedMotion();
const closedX = shouldReduceMotion ? 0 : '-100%';
```

### Touch device hover states

```css
@media (hover: hover) and (pointer: fine) {
  .element:hover {
    transform: scale(1.05);
  }
}
```

Touch devices trigger hover on tap, causing false positives. Gate hover animations behind this media query.

## The Sonner Principles (Building Loved Components)

These principles come from building Sonner (13M+ weekly npm downloads) and apply to any component:

1. **Developer experience is key.** No hooks, no context, no complex setup. Insert `<Toaster />` once, call `toast()` from anywhere. The less friction to adopt, the more people will use it.

2. **Good defaults matter more than options.** Ship beautiful out of the box. Most users never customize. The default easing, timing, and visual design should be excellent.

3. **Naming creates identity.** "Sonner" (French for "to ring") feels more elegant than "react-toast". Sacrifice discoverability for memorability when appropriate.

4. **Handle edge cases invisibly.** Pause toast timers when the tab is hidden. Fill gaps between stacked toasts with pseudo-elements to maintain hover state. Capture pointer events during drag. Users never notice these, and that is exactly right.

5. **Use transitions, not keyframes, for dynamic UI.** Toasts are added rapidly. Keyframes restart from zero on interruption. Transitions retarget smoothly.

6. **Build a great documentation site.** Let people touch the product, play with it, and understand it before they use it. Interactive examples with ready-to-use code snippets lower the barrier to adoption.

### Cohesion matters

Sonner's animation feels satisfying partly because the whole experience is cohesive. The easing and duration fit the vibe of the library. It is slightly slower than typical UI animations and uses `ease` rather than `ease-out` to feel more elegant. The animation style matches the toast design, the page design, the name — everything is in harmony.

When choosing animation values, consider the personality of the component. A playful component can be bouncier. A professional dashboard should be crisp and fast. Match the motion to the mood.

### The opacity + height combination

When items enter and exit a list (like Family's drawer), the opacity change must work well with the height animation. This is often trial and error. There is no formula — you adjust until it feels right.

### Review your work the next day

Review animations with fresh eyes. You notice imperfections the next day that you missed during development. Play animations in slow motion or frame by frame to spot timing issues that are invisible at full speed.

### Asymmetric enter/exit timing

Pressing should be slow when it needs to be deliberate (hold-to-delete: 2s linear), but release should always be snappy (200ms ease-out). This pattern applies broadly: slow where the user is deciding, fast where the system is responding.

```css
/* Release: fast */
.overlay {
  transition: clip-path 200ms ease-out;
}

/* Press: slow and deliberate */
.button:active .overlay {
  transition: clip-path 2s linear;
}
```

## Stagger Animations

When multiple elements enter together, stagger their appearance. Each element animates in with a small delay after the previous one. This creates a cascading effect that feels more natural than everything appearing at once.

Keep stagger delays short (30-80ms between items). Long delays make the interface feel slow. Stagger is decorative — never block interaction while stagger animations are playing. That 30–80ms figure is for product UI, with the whole group done in about 300ms; a once-per-visit marketing hero can take 100–150ms steps. Never stagger menus, command palettes, or other high-frequency lists, and don't give every item identical treatment — vary by importance. Full method: `web-design` (web-animation-design) → choreography. See `emil-kowalski/css-techniques.md` for the CSS pattern.

## Debugging Animations

Three moves: **slow-motion testing** (2-5x duration or DevTools playback — watch for overlapping states, abrupt easing, wrong transform-origin, out-of-sync properties), **frame-by-frame inspection** in the DevTools Animations panel, and **test touch interactions on real devices**. Full checklists and setup: [emil-kowalski/interaction-and-performance.md](emil-kowalski/interaction-and-performance.md).

## Review Checklist

When reviewing UI code, check for:

| Issue                                      | Fix                                                              |
| ------------------------------------------ | ---------------------------------------------------------------- |
| `transition: all`                          | Specify exact properties: `transition: transform 200ms ease-out` |
| `scale(0)` entry animation                 | Start from `scale(0.95)` with `opacity: 0`                       |
| `ease-in` on UI element                    | Switch to `ease-out` or custom curve                             |
| `transform-origin: center` on popover      | Set to trigger location or use Radix/Base UI CSS variable (modals are exempt — keep centered) |
| Animation on keyboard action               | Remove animation entirely                                        |
| Duration > 300ms on UI element (not a modal, drawer, sheet, or toast) | Reduce to 150-250ms                              |
| Hover animation without media query        | Add `@media (hover: hover) and (pointer: fine)`                  |
| Keyframes on rapidly-triggered element     | Use CSS transitions for interruptibility                         |
| Motion `x`/`y` props under load, Motion < 14.2 | Upgrade, or use `transform: "translateX()"`; 14.2+ shorthands are accelerated |
| Same enter/exit transition speed           | Make exit faster than enter (e.g., enter 250ms, exit 200ms)      |
| Elements all appear at once (low-frequency surface) | Add stagger delay (30-80ms between items, non-uniform, last item done by ~300ms); none on menus/palettes |

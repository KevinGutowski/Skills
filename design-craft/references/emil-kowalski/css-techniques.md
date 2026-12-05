# CSS Techniques

## Contents
- Component Techniques
- CSS Transform Mastery
- clip-path for Animation
- Stagger Animations


Detailed walkthroughs and code for the CSS-level component and animation techniques. Part of the Emil Kowalski theme inside `design-craft` — see [../emil-kowalski.md](../emil-kowalski.md) for the core philosophy and decision rules.

## Component Techniques

### Tooltips: skip delay on subsequent hovers

Tooltips should delay before appearing to prevent accidental activation. But once one tooltip is open, hovering over adjacent tooltips should open them instantly with no animation. This feels faster without defeating the purpose of the initial delay. Delay values, the warm window, and closing: [component-details.md](../component-details.md) → Tooltips.

```css
.tooltip {
  transition: transform 125ms ease-out, opacity 125ms ease-out;
  transform-origin: var(--transform-origin);
}

.tooltip[data-starting-style],
.tooltip[data-ending-style] {
  opacity: 0;
  transform: scale(0.97);
}

/* Skip animation on subsequent tooltips */
.tooltip[data-instant] {
  transition-duration: 0ms;
}
```

### Card hover reveal

A description parked below a card slides up on hover. Three details carry it (animations.dev installer skill `css-animations`, recipes, 2026-12):

- **The card clips** (`overflow: hidden`); otherwise the parked description shows outside it.
- **Park it by its own height plus whatever surrounds it.** A percentage translate covers only the element's own height, so add its margin: `translateY(calc(100% + var(--margin)))`. The course adds one more pixel for a shadow ring used as a border. That pixel matters when the ring is on the description, since a box shadow sits outside the box the percentage measures; a ring on the card itself is outside the clip and needs nothing (run in Chromium 159, Firefox 159 and WebKit 27.2: without the margin a strip showed; with it, a 1px ring on the description still showed until the extra pixel). One custom property feeds both the margin and the offset, so they cannot drift apart.
- **Keyboard users get it too:** the same rule under `:focus-visible` on a focusable card, because the description is information, not decoration.

The course runs it at 500ms on `ease-out-expo`, which front-loads nearly all the movement, so the long tail is felt as settling, not waiting. That is a reveal of hidden content, closer to an entrance. The control's own hover feedback (color, lift) stays at the `web-design` theme's 100–150ms (web-animation-design → PRACTICAL-TIPS, Hover States).

### Use CSS transitions over keyframes for interruptible UI

CSS transitions can be interrupted and retargeted mid-animation. Keyframes restart from zero. For any interaction that can be triggered rapidly (adding toasts, toggling states), transitions produce smoother results.

```css
/* Interruptible - good for UI */
.toast {
  transition: transform 400ms ease;
}

/* Not interruptible - avoid for dynamic UI */
@keyframes slideIn {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}
```

### Use blur to mask imperfect transitions

When a crossfade between two states feels off despite trying different easings and durations, add subtle `filter: blur(2px)` during the transition.

**Why blur works:** Without blur, you see two distinct objects during a crossfade — the old state and the new state overlapping. This looks unnatural. Blur bridges the visual gap by blending the two states together, tricking the eye into perceiving a single smooth transformation instead of two objects swapping.

Combine blur with scale-on-press (`scale(0.97)`) for a polished button state transition:

```css
.button {
  transition: transform 160ms ease-out;
}

.button:active {
  transform: scale(0.97);
}

.button-content {
  transition: filter 200ms ease, opacity 200ms ease;
}

.button-content.transitioning {
  filter: blur(2px);
  opacity: 0.7;
}
```

Keep blur under 20px. Heavy blur is expensive, especially in Safari.

### Animate enter states with @starting-style

The modern CSS way to animate element entry without JavaScript:

```css
.toast {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 400ms ease, transform 400ms ease;

  @starting-style {
    opacity: 0;
    transform: translateY(100%);
  }
}
```

This replaces the common React pattern of using `useEffect` to set `mounted: true` after initial render. Use `@starting-style` when browser support allows; fall back to the `data-mounted` attribute pattern otherwise.

```jsx
// Legacy pattern (still works everywhere)
useEffect(() => {
  setMounted(true);
}, []);
// <div data-mounted={mounted}>
```

## CSS Transform Mastery

### translateY with percentages

Percentage values in `translate()` are relative to the element's own size. Use `translateY(100%)` to move an element by its own height, regardless of actual dimensions. This is how Sonner positions toasts and how Vaul hides the drawer before animating in.

```css
/* Works regardless of drawer height */
.drawer-hidden {
  transform: translateY(100%);
}

/* Works regardless of toast height */
.toast-enter {
  transform: translateY(-100%);
}
```

Prefer percentages over hardcoded pixel values. They are less error-prone and adapt to content.

The percentage is of the element, not of the container that clips it. When a small part must clear a larger clipping parent, 100% is not enough: add the gap with `calc()` (see Card hover reveal) or overshoot. The course's download-button arrow is smaller than its button, so it travels 150% to leave, while a second arrow stacked in the same grid cell arrives from the other side.

**Toast stacks.** A CSS-only stack anchors every toast to the bottom and lifts each by a multiple of one toast-plus-gap, with the index reversed in the markup so the newest toast is 0 and sits lowest. The `100%` in that offset means each toast's own height, so the arithmetic holds for uniform toasts only. Toasts of different heights need measured heights: lift each one by the total height of the toasts below it, as Sonner does (installer `css-animations` recipes, 2026-12). Keep it a transition: a new toast retargets the others mid-move.

**Stacked cards.** Give each card one index custom property, inverted in the markup so the front card is 0, and compute both the scale and the upward shift from it (the course steps 5% smaller and 13% higher per card). The rule then takes any number of cards without new CSS, which an `nth-child` ladder cannot. The value is set once per card, not written per frame, so the inherited-variable cost in `web-design` (web-animation-design → animation-performance) does not apply.

### scale() scales children too

Unlike `width`/`height`, `scale()` also scales an element's children. When scaling a button on press, the font size, icons, and content scale proportionally. This is a feature, not a bug.

### 3D transforms for depth

`rotateX()`, `rotateY()` with `transform-style: preserve-3d` create real 3D effects in CSS. Orbiting animations, coin flips, and depth effects are all possible without JavaScript.

- `rotateY` turns around the vertical axis (a revolving door); `rotateX` around the horizontal one (a spit).
- `translateZ` shows no depth without a perspective: `perspective` on the parent, or `perspective()` first in the element's own transform. A smaller value exaggerates depth.
- Without `preserve-3d` on the parent, children are flattened into its plane and stack in document order, not by depth, so an orbiting child never passes behind a sibling.

```css
.wrapper {
  transform-style: preserve-3d;
}

@keyframes orbit {
  from {
    transform: translate(-50%, -50%) rotateY(0deg) translateZ(72px) rotateY(360deg);
  }
  to {
    transform: translate(-50%, -50%) rotateY(360deg) translateZ(72px) rotateY(0deg);
  }
}
```

Reading the orbit keyframes left to right: rotate the frame, push the element out along z to set the orbit's size, then rotate it back by the same angle so its face stays toward the viewer while it travels. Keep orbits `linear` and, as background motion, slow enough not to pull attention.

**Coin flip.** Two faces, each with `backface-visibility: hidden`, pushed a few pixels apart on z (the back one also turned 180°), plus a thin rim turned 90° to stand on edge; then spin the parent with a `linear` loop (installer `css-animations` recipes, 2026-12).

### transform-origin

Every element has an anchor point from which transforms execute. The default is center. Set it to match where the trigger lives for origin-aware interactions.

## clip-path for Animation

`clip-path` is not just for shapes. It is one of the most powerful animation tools in CSS.

### The inset shape

`clip-path: inset(top right bottom left)` defines a rectangular clipping region. Each value "eats" into the element from that side.

```css
/* Fully hidden from right */
.hidden {
  clip-path: inset(0 100% 0 0);
}

/* Fully visible */
.visible {
  clip-path: inset(0 0 0 0);
}

/* Reveal from left to right */
.overlay {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 200ms ease-out;
}
.button:active .overlay {
  clip-path: inset(0 0 0 0);
  transition: clip-path 2s linear;
}
```

### Tabs with perfect color transitions

Duplicate the tab list. Style the copy as "active" (different background, different text color). Clip the copy so only the active tab is visible. Animate the clip on tab change. This creates a seamless color transition that timing individual color transitions can never achieve.

### Hold-to-delete pattern

Use `clip-path: inset(0 100% 0 0)` on a colored overlay. On `:active`, transition to `inset(0 0 0 0)` over 2s with linear timing. On release, snap back with 200ms ease-out. Add `scale(0.97)` on the button for press feedback.

The overlay is absolutely positioned over the whole button and carries its own copy of the label and icon in the danger colors, so the wipe reveals a red version of the same button rather than a bare fill. Keep the hold and the release as separate transitions; with one timing for both, letting go would crawl back as slowly as the hold filled. Duration differs by source: the open skill (and this file) hold for 2s, the course recipe for 1.5s (installer `css-animations`, 2026-12). The hold is the confirmation cost; neither source gives a rule for choosing, so pick one per product and use it everywhere.

### Image reveals on scroll

Start with `clip-path: inset(0 0 100% 0)` (hidden from bottom). Animate to `inset(0 0 0 0)` when the element enters the viewport. Use `IntersectionObserver` or Motion's `useInView` with `once: true` and the trigger in `web-design` (web-animation-design → scroll-animation, Trigger point). Not a negative margin such as `margin: "-100px"`: an image near the end of the page can never cross the inset line and stays hidden at the scroll limit (checked by `web-design/examples/scroll-check/check.mjs`).

Hide from one side, not all four. The course writes the reveal as `inset(100%)` to `inset(0)`, but when two opposite insets add up to 100% or more the clip encloses nothing. Until the animation's progress passes halfway, top plus bottom stays at or above 100%, so nothing shows; then the image opens from the center outward (run in Chromium 159, Firefox 159 and WebKit 27.2, linear timing: nothing at 25% and 49%; a centered square at 60% and 75%).

### Comparison sliders

Overlay two images. Clip the top one with `clip-path: inset(0 50% 0 0)`. Adjust the right inset value based on drag position. No extra DOM elements needed. (`clip-path` animation is not reliably composited across browsers; upstream removed the "fully hardware-accelerated" claim in rev `0f2e23b`.)

## Stagger Animations

When multiple elements enter together, stagger their appearance. Each element animates in with a small delay after the previous one. This creates a cascading effect that feels more natural than everything appearing at once.

```css
.item {
  opacity: 0;
  transform: translateY(8px);
  animation: fadeIn 300ms ease-out forwards;
}

.item:nth-child(1) {
  animation-delay: 0ms;
}
.item:nth-child(2) {
  animation-delay: 50ms;
}
.item:nth-child(3) {
  animation-delay: 90ms;
}
.item:nth-child(4) {
  animation-delay: 120ms;
}

@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

Where `sibling-index()` is supported, one rule replaces the `:nth-child` ladder: `animation-delay: calc(pow(min(sibling-index(), 4) - 1, 0.8) * 50ms)` gives 0, 50, 87, and 120ms, close to the four rules above. It counts from 1, `pow()` below 1 shrinks the gaps down the list, and `min()` holds later items at the fourth step. The budget counts the last item's duration as well as its delay. This ladder's last item ends at 120 + 300 = 420ms, so for a product list, shorten the entrance or stagger fewer items. Recipe with the arithmetic, fallback and checks: `web-design` (web-animation-design → choreography, CSS stagger with sibling-index()).

**Text reveals.** For a heading whose pieces rise into place one after another, check four settings; missing any one shows up as a visible bug. Spans need a box before they can move, so make them `inline-block`. Clip the line, or the pieces waiting below it are on screen. Use `backwards` fill, or each piece shows at rest and then jumps down when its delay starts. Keep the per-piece step tiny, since the last piece waits for the sum of all steps (installer `css-animations` recipes, 2026-12). The course splits a word into letters at 30ms each on a 1.3s expo curve, a marketing-hero value. Split by word or line instead: letter splitting breaks how screen readers read the heading, and the usual `aria-label` repair is unreliable (`ui-fx` (platform-techniques → Text effects)).

Keep stagger delays short (30-80ms between items). Long delays make the interface feel slow. Stagger is decorative — never block interaction while stagger animations are playing. Delays shrink as the list goes on (0, 50, 90, 120ms) so the group does not read as a metronome (Kowalski rev `0f2e23b`); group-entrance method → `web-design` (web-animation-design) choreography.

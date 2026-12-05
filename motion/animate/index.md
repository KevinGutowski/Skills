# Animation best practices

## Choosing a tool

-   [CSS or Motion](css-or-motion.md): read this first when you add animation to a project.

## Platform-specific rules

-   [React](react.md)
-   [Vue](vue.md)
-   [Vanilla JS](motion.md)
-   [Base UI](base-ui.md)

## Universal rules (all platforms)

### Performance

#### Properties

Prefer transforms (`transform` or independent transforms like `x`, `y`, `scale`, `rotate`), `opacity`, `clipPath` and `filter` where possible as these are hardware accelerated. When an element's size or position changes because of layout, use Motion's `layout` animations instead of animating `width`, `height`, `top` or `left`.

#### Execution speed

Inside functions that run every animation frame (rAF callbacks, `useTransform` callbacks, pointer move callbacks, `onUpdate`, `frame.render` etc):

-   Avoid object allocation. Prefer mutation where safe.
-   Prefer `for` loops over `forEach` of `map`, unless function callback can be pre-allocated.
-   Avoid `Object.entries`, `Object.values`.

#### Animating via `transform` vs independent transforms

Motion can animate transforms either via `transform` or `x`, `y`, `scale` etc.

```javascript
animate(element, { transform: "scale(2)" })
animate(element, { scale: 2 })
```

```jsx
<motion.div animate={{ transform: "scale(2)" }} />
<motion.div animate={{ scale: 2 }} />
```

Both are hardware accelerated on HTML elements. Prefer independent transforms when:

-   Some transforms have different transition settings
-   Some transforms need to be passed in as motion values
-   Defining transforms via `style` prop
-   You have competing/composable transforms:

```javascript
animate(element, { x: 100 })

hover(() => {
    animate(element, { scale: 1.2 })
    return () => animate(element, { scale: 1 })
})
```

```jsx
<motion.div animate={{ x: 100 }} whileHover={{ scale: 1.2 }} />
```

Accelerated animations are de-optimised to the main thread when they use `onUpdate` (prop or transition option), `transformTemplate`, `type: "inertia"`, layout animations, on SVG elements, or when a transform motion value is set every frame (drag, `useMotionValue` streams). Don't change working code to avoid these, they still perform well.

#### will-change

When animating transforms, `opacity`, `clipPath` or `filter`, and it will de-opt according to rules above, set `will-change` on the animating properties so the browser promotes the element to its own compositor layer. Use it sparingly and remove it once the animation finishes.

When animating with CSS `animation` or a hardware-accelerated Motion animation (`transform`, `x`, `scale` etc), this is unnecessary — the layer is promoted automatically by the browser.

> **Library note (2026-12, not part of the upstream kit):** two additions from Motion's Performance Lab (Matt Perry, 2026-12-04), which also measured why the rule above matters: a transform written from the main thread gets no layer on its own, and a Chrome layout animation without one used about 9x the GPU time. Use `will-change`, not `translateZ(0)`, which Chrome re-rasterizes at every fractional position. When many elements also animate `boxShadow`, `borderRadius` or a color while the main thread is free, leave them without a layer. If the main thread will be busy, run the transform as its own browser animation (CSS, or Motion's `transform` string), not in the same keyframes as the paint; `will-change` on a JavaScript-driven animation does not keep it moving. The `will-change` Motion sets on its own layout animations stays. Measurements: `web-design` (web-animation-design → animation-performance, Layers and `will-change`).

### Design

In general, prefer physics-based springs for physical motion such as `x`, `rotate` etc. Especially when it could be interrupted.

Non-numerical values won't use spring physics so you can use more predictable settings like `type: "spring", bounce: 0.2, visualDuration: 0.4`

Consider the kind of interface you are building. If a serious website like stock trading, don't use overshoot in your springs or easing curves. If it's a wedding site, you can use softer curves and slightly longer durations.

Keep UI animations short: about 150 to 300 ms for small elements, and up to about 500 ms for large surfaces.

Each animation should show a change of state, a relationship between elements or feedback to an action. Do not add animation only for decoration.

### Accessibility

Respect the reduced motion setting. In CSS, turn off or shorten movement inside `@media (prefers-reduced-motion: reduce)`. For Motion for React, see "Reduced motion" in [React](react.md).

### Generated code

Do not add comments, links, credits or tracking to the user's code unless they ask for them.

### API best practice

#### MotionValues

-   Never use `motionValue.onChange(update)` — always use `motionValue.on("change", update)`

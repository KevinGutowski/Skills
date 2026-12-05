# Animation best practices

## Platform-specific rules

-   [React](react.md)
-   [Vue](vue.md)
-   [Vanilla JS](motion.md)
-   [Base UI](base-ui.md)

## Universal rules (all platforms)

### Performance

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

Prefer `transform` as these animations will run via WAAPI. Use independent transforms when:

> **Library note (2026-11, not part of the upstream kit):** Motion 14.2.0 (2026-10-13) added hardware-accelerated independent transforms (`x`, `y`, `scaleX`, …) per its changelog. On 14.2+ the acceleration reason for preferring `transform` no longer applies to plain shorthand animations; the cases below still decide the choice, and on earlier versions this guidance stands as written. Check the installed version.


-   Some transforms have different transition settings
-   Some transforms need to be passed in as motion values
    Note: Passing `transform` in as a motion value will also disable WAAPI animations, so no need to prefer it if you would resort to this.
-   Defining transforms via `style` prop
-   Use independent transforms when you have competing/composable transforms:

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

#### will-change

When animating with CSS `transition` or Motion independent transforms `x`, `y`, `scale` etc, set `will-change` on the animating properties so the browser promotes the element to its own compositor layer. Use it sparingly and remove it once the animation finishes.

When animating with CSS `animation` or Motion via `transform`, this is unnecessary — the layer is promoted automatically by the browser.

> **Library note (2026-11, not part of the upstream kit):** on Motion 14.2+ accelerated shorthands fall under the same "unnecessary" case. For hand-written CSS, `web-design` (web-animation-design)'s animation-performance member takes a stricter observe-first position (add `will-change` only after seeing a 1px shift or measuring drops); the two positions are recorded there as scoped schools.

> **Library note (2026-12, not part of the upstream kit):** two additions from Motion's Performance Lab (Matt Perry, 2026-12-04), which also measured why the rule above matters: a transform written from the main thread gets no layer on its own, and a Chrome layout animation without one used about 9x the GPU time. Use `will-change`, not `translateZ(0)`, which Chrome re-rasterizes at every fractional position. When many elements also animate `boxShadow`, `borderRadius` or a color while the main thread is free, leave them without a layer. If the main thread will be busy, run the transform as its own browser animation (CSS, or Motion's `transform` string), not in the same keyframes as the paint; `will-change` on a JavaScript-driven animation does not keep it moving. The `will-change` Motion sets on its own layout animations stays. Measurements: `web-design` (web-animation-design → animation-performance, Layers and `will-change`).

### Design

In general, prefer physics-based springs for physical motion such as `x`, `rotate` etc. Especially when it could be interrupted.

Non-numerical values won't use spring physics so you can use more predictable settings like `type: "spring", bounce: 0.2, visualDuration: 0.4`

Consider the kind of interface you are building. If a serious website like stock trading, don't use overshoot in your springs or easing curves. If it's a wedding site, you can use softer curves and slightly longer durations.

### API best practice

#### MotionValues

-   Never use `motionValue.onChange(update)` — always use `motionValue.on("change", update)`

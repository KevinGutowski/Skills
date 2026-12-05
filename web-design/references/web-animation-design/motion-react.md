# Motion for React — Traps When the Magic Misfires

*Scope: failures of Motion for React (`motion/react`, formerly Framer Motion) that an agent hits even with the docs open: an exit that never plays, a direction-aware slide that leaves the wrong way, a morph that warps or jumps, an auto height that freezes, a pointer effect that re-renders. Whether to use the library at all is the tool ladder in [web-animation-design](../web-animation-design.md) (Build Order and Tool Ladder); the library pick is `frontend-design` (ui-library-picks). Values (easing, duration, bounce) stay in the parent; several elements on one event in [choreography.md](choreography.md); drag mechanics in [gestures.md](gestures.md); frame drops in [animation-performance.md](animation-performance.md). Imports, the rule against reading motion values in render, Radix and Base UI wiring, and API lookup belong to `motion`: `motion/animate/react.md` (React rules, including Radix, `AnimatePresence`, and `useTransform`), `motion/animate/base-ui.md`, and `motion/docs/index.md` (docs search); this file does not repeat them.*

Source: the animations.dev installer skills `motion-react` (SKILL and RECIPES) and `animate` (its Framer Motion reference), installer v0.2.3 by Emil Kowalski, fetched 2026-12-01. That is paid course material: everything here is paraphrased, and the course's component code is described, not reproduced. Statements about what Motion does were first read in Motion's published source at **14.14.0**, then run on 2026-12-01 against the published `motion@14.14.0` with React 19 in headless Chromium 159, measuring rendered boxes and computed style frame by frame. They are marked "(14.14.0)"; one marked "(14.14.0 types)" was read in the type declarations, not run. Recheck against the installed version before citing one.

## Contents

- The cost of the magic
- Symptom table
- What makes an exit fire
- Auto height
- Pointer-driven values
- Shared-element builds
- Drag
- Reduced motion
- Checklist
- Look it up

## The cost of the magic

A few Motion props buy what would take days by hand: physical springs, layout animation of properties CSS cannot interpolate, shared-element morphs, and exits for components React has already removed. The course counts two prices. Bundle size is the visible one. The real one is opacity: once a morph distorts or an exit never runs, you are inside the library's internals, with docs that mostly cover the working case. Most failures below are structural, which is why the table comes before any value tuning: no easing change fixes them.

How layout animation works underneath (FLIP and per-frame scale correction): [PRACTICAL-TIPS.md](PRACTICAL-TIPS.md), Layout Animation Internals.

## Symptom table

| Symptom | Usual cause | Fix |
| --- | --- | --- |
| Exit animation never plays | The element never left `AnimatePresence`'s direct children: the presence wrapper unmounted along with it, or the content changed under the same `key` | Keep `AnimatePresence` mounted and put the condition inside it; give each state of a swap its own `key` (next section) |
| Exit plays but the swap looks broken: both visible, stacked, or a dead pause | Wrong `mode` for the job | Change `mode` before touching values. Mode semantics: [choreography.md](choreography.md), "Together, by default" |
| With `popLayout`, the leaving element jumps to the wrong spot, or the new one lands offset | The leaving element is popped out as `position: absolute` and pinned where it was. In 14.14.0 it held its place even inside a `static` container (plain, centered flex, bottom-anchored); what displaced things was a direct child that does not forward its ref and wraps its `motion` element in a plain one, which stays in the flow (next section) | Make the direct child forward its ref to its outermost element. The docs also ask for a container positioned other than `static`; 14.14.0 did not need it, and it costs nothing |
| Direction-aware slide always leaves the same way | An exiting element keeps the props it had when it was removed, so it never sees the new direction | Pass `custom` to `AnimatePresence` as well as to the element, write the variants as functions of it, and set the direction in the same handler that changes the step |
| A state swap animates on first paint | Presence animates initial children by default | `initial={false}` on `AnimatePresence`, unless the first entrance is the point (`design-craft` (animations) has the exception) |
| Corners warp, or a shadow smears, during a `layout` or `layoutId` morph | Layout animation scales the box. Motion counter-scales `borderRadius`, the four corner radii, and `boxShadow` only when Motion is rendering that value itself (from `style` or `animate`); a single number or `px` length is converted, a percentage passes through and grows with the box, and `rem`, `em`, a multi-value string (`'20px 20px 20px 20px'`), or a value from a class stays uncorrected and warps (14.14.0) | Set the radius through `style` as one number or `px` value (a percentage also scales consistently), on every rounded element in the morph, both ends, images included |
| Neighbors snap while one element glides | Only the animating element has `layout` | Add `layout` to the siblings that move because of it, and to a footer or action row under a resizing region |
| A `layout` element jumps instead of morphing, or tweens raw `width`/`height` | The change went through the `animate` prop: there `position` switches at once and sizes tween as layout work every frame; `layout` plays no part (14.14.0) | Layout animation reads real layout. Change the class or the style (a card opening to a full-screen detail is a real switch to fixed positioning, not an animated value) |
| A shared-element path needs an extra drop, lift, or delay | `layoutId` paths cannot be steered | Move the parent instead; the children are carried with it: [choreography.md](choreography.md), Carry |
| Auto height freezes, or jumps on first render | See Auto height | Measure an inner element, animate an outer one, skip the first zero |
| A `clip-path`, `filter`, or other composed string never updates | A plain template literal reads the motion value once, at render | Compose it with `useMotionTemplate` |
| Spring jitters, overshoots oddly, or looks wild | Under-damped | Raise `damping` first; the course finds that settles most cases |
| A follower trails the pointer too far | The spring's `mass` is too high for tracking | Lower `mass` (the course's cursor follower uses 0.1) and tune to the surroundings; there is no universal config |
| A move with no `transition` overshoots, or two elements arrive differently | Motion picks a default per value when none is given (14.14.0): `x`/`y`/`rotate` get a spring that overshot about 12% and settled near 0.4s, `scale` a stiffer one that still overshot about 7% (none when scaling to 0), other values a 0.3s ease, and arrays of more than two keyframes 0.8s | Set the transition explicitly, once per component, in a `MotionConfig` so the parts share it |
| The component re-renders on every pointer move | Pointer-driven values live in React state | Motion values; see Pointer-driven values |

## What makes an exit fire

`AnimatePresence` watches its **direct** children. An exit runs when one of them leaves the tree: removed by a condition, or replaced by an element with a different `key` (Motion's AnimatePresence docs; 14.14.0). Consequences:

- **Every direct child gets a unique, stable key.** The docs require it; an index key makes the wrong item leave when a list reorders or shrinks.
- **For a state swap, the key is the trigger.** Same key means React updates the same element in place, and nothing exits. Key each state (`idle`, `loading`, `success`) separately.
- **Under `popLayout`, a custom component as a direct child forwards its ref** to the DOM node being popped out (the docs' warning). Without it, 14.14.0 falls back to the component's outermost `motion` element; a plain wrapper around that element stays in the flow, and its padding pushed the entering element down.

A component that is itself unmounted with its presence wrapper cannot animate out; lift the wrapper above the condition. Nested `motion` elements with their own `exit` props all finish before the child is removed.

Mode choice by job, from the course:

- **Label or content swap inside a button, step transitions, view swaps:** `popLayout`, so the old one leaves while the new one takes its place. The container takes the new size in the first frame; it animates the resize only if it carries `layout` itself (14.14.0). A label that enters from above and exits below reads as one continuous move.
- **Two-state icon swap (copy → check):** the course uses `wait`, so the check never appears over the copy icon. `design-craft` (animations) crossfades the same swap in place with scale and blur under `popLayout`. Both are valid; pick one per product and keep it across the icon set.
- **Steps that slide sideways:** offset the entering and leaving steps a little past 100% of the container (the course uses 110%) so the leaving one clears it completely.

## Auto height

Content that changes size needs `auto` → `auto`, which Motion cannot tween (from a number to `auto` it can), so a wrapper animates to a measured number instead. The setup is two elements, and each piece has one home:

| Piece | Goes on | Otherwise |
| --- | --- | --- |
| Animated `height` | The outer wrapper | Measuring and animating one element feeds the animation back into the measurement, and the wrapper stops following its content |
| Measuring ref, and the padding | The inner element | Padding outside the measured box is missing from the number; under `box-sizing: border-box` (Tailwind's default) the wrapper then clips that much content |
| A footer or action row below the changing part | Inside the inner element, made a `motion` element carrying `layout` with the height's transition (the course's choice); or below the wrapper, where it rides the animated edge frame by frame | Inside the inner element without `layout`, it jumps to its new place at once: hidden under the clip while the wrapper grows, sitting over the closing gap while it shrinks (14.14.0) |

**Skip the first zero.** The measuring hook's first value is 0. Fed straight to `animate`, it collapses the first paint to 0 and grows from there when `initial={false}`; without an `initial`, 14.14.0 starts at natural height and dips toward 0 for a frame or two until the measurement retargets it, moving everything below. Hold the wrapper at its natural height until a real value arrives (the course falls back to `null` on that render; `auto` works too). The measuring hook is only a `ResizeObserver` wrapper: the course uses `react-use-measure`, and a few lines of your own do the same (dependency note: `frontend-design` (ui-library-picks)).

Height is layout work on every frame. It is the parent's tolerated exception only while it stays short; the content swap inside it uses the adaptive-duration and shared-curve rules in [PRACTICAL-TIPS.md](PRACTICAL-TIPS.md) and [choreography.md](choreography.md).

## Pointer-driven values

Pointer input arrives about sixty times a second. Kept in React state, each update is a render; kept in a motion value, none is, because React never sees those updates. Rules from the course's cursor follower and graph scrub:

- **Everything the pointer drives is a motion value, including the fade.** Showing the follower on pointer enter belongs in `opacity.set(1)`, not in a state boolean that re-renders the tree.
- **Raw value or spring.** A raw value moves instantly and suits anything that must stay locked to a finger (a scale or overlay coupled to a drag; [gestures.md](gestures.md)). A follower or scrub that the pointer leads but does not hold reads as lifeless without a spring; the course treats `useSpring` as the default there and says the difference is the whole feel of the effect.
- **Derived values.** Ranges map through `useTransform`. For a function, follow `motion/animate/react.md`: it prefers the range form or the no-argument function form and calls the two-argument function form deprecated. The 14.14.0 types still accept that form without a deprecation tag (14.14.0 types), and all three forms gave the same output when run; the kit's rule is the house rule here. Strings go through `useMotionTemplate` (table above).
- **Reset after the pointer leaves**, because a graph or follower stranded mid-state looks broken. The course's timing: wait about a second, cancel if the pointer returns in time, and travel home on a softer spring than the tracking one (at tracking stiffness the return feels abrupt).
- **Motion values driven per frame run on the main thread** in every version: [animation-performance.md](animation-performance.md).

## Shared-element builds

A morph happens when an element mounts carrying the `layoutId` of an element that has just left the tree; Motion animates from the old box to the new one. Rules from the course's builds:

- **Pair every piece.** A card that opens into a detail view gives the container, image, title, description, and button each their own id, scoped by item (`image-<id>`), and inline pixel radii on all of them.
- **Get the extras out of the way.** Anything present only when open is a `layout` element with an opacity fade of its own and a near-instant exit, so nothing of it hangs around during the shrink. The overlay gets a presence wrapper apart from the card's for the same reason: it can disappear almost at once while the card is still on its way back.
- **A button that becomes a popover** shares one id for the container and one for its label. Inside the popover, a decorative copy of the label takes the label's id and plays the field's placeholder, so the button's text appears to settle into the field. That copy is `aria-hidden`; the field keeps its real accessible name and its real placeholder, hidden visually (labels: `web-design` (web-accessibility)). Escape closes it; the course also wires Cmd/Ctrl+Enter to submit.
- **Items thrown into a container** (the course's trash) share ids with their copies inside it. Items not selected leave on a very fast exit rather than vanishing in one frame. If the arriving items have to disappear behind the container's front panel, skip z-index juggling: show that panel instantly (zero duration) with a delay matched to when they land.
- **A tab or nav highlight** is one element rendered only under the active item, with a shared id. Move it on focus as well as on pointer hover so keyboard users see it. `layoutId` runs on the main thread; a highlight that moves while a page is loading drops frames, and the course reports Vercel's tab highlight was fixed by moving it to CSS ([animation-performance.md](animation-performance.md)).

## Drag

Released drags coast by default, which is right for things meant to be thrown. When the drag only repositions something, set `dragMomentum={false}`; it then stops where released. To bound it, pass `dragConstraints` a ref to the bounding element; a drag past the edge springs back inside after release (14.14.0). Neither changes under reduced motion, even with `MotionConfig reducedMotion="user"`. Release, velocity, rubber-banding, and the build-or-adopt decision for sheets are in [gestures.md](gestures.md).

## Reduced motion

The parent's rules apply (drop the movement, keep the fade, `MotionConfig reducedMotion="user"` as the safety net). Two Motion-specific notes from the course: `layout` and a measured height are movement too, so gate them on `useReducedMotion()` (`layout` off when the preference is on); and give direction-aware variants an opacity-only set for that case. Run in 14.14.0: inside the safety net, `layout` and an animated `height` already snap, so the gate matters for components outside it; the opacity-only set matters either way, because the net snaps an exiting `x` to its exit offset while the fade runs, a visible jump.

## Checklist

- [ ] The presence wrapper stays mounted; every direct child has a unique, stable `key`, one per swapped state
- [ ] `mode` chosen for the job; under `popLayout` custom children forward their ref to their outermost element
- [ ] Direction-aware variants receive `custom` on both the wrapper and the element
- [ ] Every rounded element in a morph has its `borderRadius` in `style`, as one number, `px` value, or percentage, on both ends
- [ ] Siblings and trailing rows that move because of a layout change carry `layout`
- [ ] Auto height: inner element measured, outer animated, first zero skipped
- [ ] Pointer-driven values, including the enter/leave fade, are motion values; strings composed with `useMotionTemplate`
- [ ] Transitions set once per component in `MotionConfig`, not left to per-value defaults
- [ ] Shared-element decoys are `aria-hidden`; the real field keeps its name; highlight follows focus
- [ ] `layout` and height animation gated under reduced motion

## Look it up

Prop names and signatures move between Motion releases; fetch the page (or use `motion`'s docs search) before writing an option you have not used in this project.

- AnimatePresence: <https://motion.dev/docs/react-animate-presence>
- Layout and shared-element animation: <https://motion.dev/docs/react-layout-animations>
- Motion values, `useSpring`, `useTransform`, `useMotionTemplate`: <https://motion.dev/docs/react-motion-value>
- Drag: <https://motion.dev/docs/react-drag>
- Changelog, for any behavior marked (14.14.0) above: <https://motion.dev/changelog>

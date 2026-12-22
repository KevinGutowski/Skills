# Choreography — Several Elements, One Motion

*Scope: the relationships between animations that answer the same event — what moves, in what order, how much they overlap, and what stays still. Use for staggered lists, hero entrances, view swaps inside a container, multi-step flows, removals where siblings close a gap, morphs between rich states, and icon/background/accent sequences. A single animation's easing, duration, and origin stay in [web-animation-design](../web-animation-design.md); the file-structure pattern for sequenced code (storyboard comment, `TIMING` object, `stage` integer) stays in [PRACTICAL-TIPS.md](PRACTICAL-TIPS.md).*

Adapted from Emil Kowalski's `choreograph` skill and its recipes (emilkowalski/skills, MIT, rev `715c180`, 2026-11). The surface morph, page transition, list update and changing text examples draw on [Batuhan Karasakal’s skills](../sources.md). Motion values follow the Kowalski theme.

## Contents

- The default: cut and parallelize
- Hard limits
- Step 1 — Cast every element
- Step 2 — Pick a relationship per pair
- Stagger budgets
- When to sequence
- Step 3 — Hook secondary motion to a moment
- Step 4 — Scale timing to the size of the change
- Step 5 — Direction and exits
- Page transitions and scroll restoration
- List updates and changing text
- Worked example: a gesture-driven card carousel (Briggs)
- Interruption checks
- Attention loops
- Reduced motion
- Tool choice
- Implementation notes
- CSS stagger with sibling-index()
- Deliverable: the timeline
- Scoped conflict: stagger step size

## The default: cut and parallelize

The agent failure is choreographing by addition: every child gets `delay: i * 0.1`, the panel slides and then its rows trickle in, the old view politely waits for the new one. Each piece is smooth; together the user waits for the interface to finish performing.

Good choreography mostly removes moving parts and runs the survivors at the same time. Sequence only when order *means* something — reading order, cause then effect, one thing physically arriving before another. The test in upstream's words: a sequence that works "reads as one gesture, a wave"; one that fails "reads as a queue."

## Hard limits

1. **One entrance per container.** If the panel animates in, its contents are already there. Parent entrance plus child stagger is two waits.
2. **No stagger on high-frequency or keyboard-triggered UI.** Dropdown items, menu rows, command palettes, tab content, and rows opened many times a day arrive together or without animation. A cascade is pleasant once and a tax every time after.
3. **No uniform stagger.** Identical delay, distance, duration, and easing on every item is to a group what `linear` is to a single element — a metronome. Vary by importance.
4. **Choreography never blocks input.** Anything visible is clickable; a delayed item must not hold back a button the user is already reaching for.
5. **A sequence must survive being re-triggered mid-flight** (see Interruption checks). If it breaks or replays out of order, it is not finished.

## Step 1 — Cast every element

Before writing any timing, list everything that moves on the event and assign a role:

| Role | What it is | Treatment |
| --- | --- | --- |
| Lead | The one thing the user must notice: the title, the new view, the item acted on | Moves first, travels furthest, stays in motion longest |
| Support | Content that follows the lead: subtitle, CTAs, the rest of a list | Follows with shorter, smaller motion |
| Decoration | Pills, badges, dividers, background accents | Fade only, or nothing |
| Static | Everything else, including containers whose content animates | No animation |

Two candidates for Lead is a hierarchy problem in the design; motion cannot fix it — say so instead of animating both. Most groups shrink at this step: a side panel with eight menu items becomes one move (the panel), with the items simply present.

## Step 2 — Pick a relationship per pair

Any two moving parts relate in one of four ways. Decide in this order:

| Question | Answer | Relationship |
| --- | --- | --- |
| Same visual object or same moment? (drawer height + its content; a chip leaving + siblings closing the gap) | Yes | **Together** — same start, same timing family |
| Does the order carry meaning? | No | **Together** — order without meaning is only delay |
| Would showing both at once look broken (overlap, pass-through, two dense views fighting)? | No | **Overlap** — a stagger; the second starts while the first still moves |
| Same question | Yes | **Sequence** — the second starts as the first finishes, or a beat before |

A fifth option is not a timing: **Carry.** When a child's path is out of your control (shared-layout / `layoutId` motion), animate the *parent* and let the children ride along. Items "dropping into" a bin drop because the container they belong to moves, not because each one was tuned.

**Together, by default:**

- **A leaving element gives up its space at once.** Pull it out of flow at the moment of removal so siblings close the gap *while* it fades. Otherwise the gap closes only after the exit ends: two smooth moves with a dead pause between them. Motion: `AnimatePresence mode="popLayout"`. No library: read its offset, set `position: absolute` at that spot (parent `position: relative`), then run the exit; siblings reflow or FLIP.
- **A view swap inside one container is a crossfade** — old exits while new enters. In Motion, the default `sync` mode already starts the enter and the exit at the same moment, but both elements stay in flow, so they sit side by side or stacked unless you overlay them yourself; `popLayout` takes the exiting one out of flow so the new one occupies its place, and `wait` is the mode that plays them back to back (use it only when order means something).
- **Sub-animations of one component share a timing family.** A drawer that opens in 500ms and then resizes in 200ms reads as two objects. Inner motion may use a *lighter* curve than the container (a slower content fade keeps the swap legible) but must stay in the same easing family — an ease-in-out body inside an ease-out shell drifts out of sync. Set the family once (`MotionConfig`, or one shared custom property). This extends the Paired Elements rule in [web-animation-design](../web-animation-design.md).

## Stagger budgets

| Surface | Step between items | Budget |
| --- | --- | --- |
| Product UI | 30–80ms | Whole group done in roughly 300ms: the last staggered item *finishes* by then, so (items − 1) × step + duration ≤ ~300ms |
| Marketing hero, first-run, personal site | 100–150ms steps on 0.5–0.6s entrances | Seen once per visit; the wave is part of the message. It plays a single time; returning via the Back button does not restart it (animations.dev installer `find-animation-opportunities`, 2026-12) |

- **Long lists:** stagger only the first handful (as many as the budget allows, about six at most; Kowalski's corrected rule caps it at five); the rest share the last delay. Item 20 never waits 20× the step. If the budget leaves under ~30ms per step, fade the group as one.
- **Order follows importance, not DOM order.** Usually the same; check. Two items can share one beat (title and first paragraph both at step 0).
- **Vary treatment, not only delay.** Lead slides furthest, Support less, Decoration fades in place. Delays that shrink across the group (an eased stagger) read organic; equal gaps read mechanical.
- **Direction follows reading order or cause** — top to bottom for content; outward from the point of interaction for things the user triggered.

## When to sequence

Only where overlap would look wrong:

- **Two dense states in a container that changes both width and height** (a Dynamic Island-style morph): both visible at once is chaos. Old content leaves first (`mode="wait"`). To keep a crossfade anyway, render the active view twice — one copy owns the enter, an absolutely positioned copy sits at opacity 0 and becomes visible only as the exit — and give the exiting copy a scale toward where the container is headed (up if the next state is larger, down and pulled toward center if narrower so it does not bleed past the edges). The duplicate is a picture, not a second view: an opacity-0 copy is still focusable, clickable, and read by assistive technology, so keep it `inert` and `aria-hidden` for its whole lifetime (plus `pointer-events: none` where `inert` support is a concern), give it no ids or form names that collide with the live copy, and leave focus and interaction with the live view. Unmount it when the exit ends.
- **One element would visibly pass through another.** Items flying into a container whose front face draws above them: reveal the front with a *delay* timed to the items nearly landing, not a full sequence.
- **Cause and effect in drawing.** A checkbox square draws, then the checkmark; the second starts about 0.1s before the first ends (a 0.6s square, checkmark at 0.5s) and both hold their end state (`forwards` or `both`).

Let the handoff overlap slightly: starting the second move just before the first ends is what turns a queue into one gesture.

## Step 3 — Hook secondary motion to a moment

A supporting animation attaches to a named moment of the lead — its start, its impact, or its settle — not to a delay that happened to look right.

- **Sync to the cause, not to the trigger before it.** In a hover-then-click interaction, the background pulse belongs to the click, landing with the press, not to the hover.
- **Accents land with the lead.** Motion lines or sparkles around an icon finish as the main shape finishes: a short burst in roughly the last 20% of the timeline (keyframe `times` near `[0.7, 0.9]`), the most important line first and the others about 40ms behind.
- **A repeat action skips the buildup.** Once the hover state is in place, a click plays at once — same internal proportions, shifted earlier.

## Step 4 — Scale timing to the size of the change

Fixed timing is wrong when the size of the change varies.

- **Duration by distance.** A container resizing between views needs the full fade for a big jump; the same fade on a tiny jump is a flicker. Derive the content-fade duration from the height delta and clamp it — upstream's working numbers are delta ÷ 500 clamped to 0.15–0.27s, with the container height on a fixed 0.27s strong ease-out. (Corroborates the Family-drawer note in PRACTICAL-TIPS.)
- **Bounce by size.** Small elements need more bounce to read as alive; the same bounce on a large view settles slowly and looks heavier than its neighbors. Tune per state.
- **Few states → hardcode per transition.** A dozen hand-tuned pairs beat a formula you cannot fine-tune. Use a formula only when the state count makes hand-tuning impossible.

## Step 5 — Direction and exits

- **Direction follows the mental model.** Forward: new content enters from the right, old leaves left. Back: the reverse. Sibling-menu content enters from the side of the trigger the user came from.
- **Exits read their direction when they start.** In Motion, pass direction through `custom` on *both* `AnimatePresence` and the child, or the leaving element uses the direction it mounted with.
- **Exits are simultaneous, shorter, simpler.** Never reverse-stagger a group out; the user already decided to leave. Demos that stagger the exit in reverse (`ui-fx` control-patterns, the `sibling-count()` tip [above](#css-stagger-with-sibling-index)) are showing an effect. In product UI the exit stays simultaneous.
- **An exit matches its entry** when the spatial relationship still holds. For a surface morph, measure the trigger again on close. If it moved, return to its current position. If it disappeared or scrolled out of sight, fade in place and choose a visible focus destination ([web-accessibility.md](../web-accessibility.md)).
- For small containers or similar views, replace a full-width slide with a crossfade plus an ~8px shift and light blur: the eye barely travels and the change still reads.

## Page transitions and scroll restoration

When a route change warrants motion, match the parts that persist (Karasakal). Test the same task with movement removed.

- **Direction.** Keep shared chrome still. Skip the slide if the browser already animates navigation. A breadcrumb up the hierarchy can be a return even when it adds history. For sibling tabs use their visual order. In a split view swap the detail pane alone.
- **Shared elements.** If sharing an avatar between list and detail, pair the opened record alone when both endpoints are visible. On Back restore scroll for that history entry before capturing the destination and return focus to the originating item if available without undoing the scroll restoration. Keep focus on a tab for tab changes. On a slow route favor a ready page over a delayed slide. Try A → B → C with B arriving last. It should neither replace C nor claim focus.

## List updates and changing text

- **Live lists.** When the reader has scrolled away from the newest edge, queue incoming items behind a count button. If inserting above them, save a visible row's ID and offset within the scroller. After layout correct any remaining offset difference so the same line stays put. Test variable-height rows. Undo during exit should cancel removal for that ID and leave one interactive row. Avoid moving the whole feed for each new item.
- **Changing numbers.** If a counter warrants motion, align by place value from the decimal separator, keeping signs, units and grouping separate. In 99 → 109 the units digit stays put. Reserve the larger width and expose the actual result once, without announcing intermediate frames. Keep dashboard conventions in `data-viz` (editorial-interaction).
- **Streaming text.** Keep completed blocks stable. Update the unfinished tail in readable chunks and flush at completion. Test a long URL and scripts without spaces so waiting for a word boundary cannot stall the reply. Let people scroll away, select and copy earlier text without being pulled back to the bottom.

## Worked example: a gesture-driven card carousel (Briggs)

Derek Briggs's rebuild of the shop.com merchant carousel (Dive Club "Scaling craft at Shopify", Nov 2026, ~9:00–12:45 and ~42:40). It shows the steps above under a drag, where the user scrubs the timeline by hand. His summary: "Different things moves at different speeds based on the weight of its value."

- **The Lead settles last.** The merchant logo is the most substantial thing on the card, so it is "the last thing that settles". Step 1 gives the Lead the longest motion; here that means its resolve is visibly later than everything around it. The interviewer noticed the delay before anything else.
- **One progress value drives every child.** Each element's motion is derived from the card's own movement, so dragging the card back plays every child in reverse, mid-flight, with nothing to re-trigger. This is Carry (Step 2) made scrubbable. In Motion that is `useTransform` off one shared motion value (our mapping; he did not name the API). Avoid per-child timers, and avoid a CSS variable inherited down the tree (Implementation notes).
- **Stagger order is a decision.** He tried several orders and settled on top-left, bottom-left, top-right, bottom-right, mirrored when the swipe goes the other way. Under a gesture the order follows the drag direction; this is not the reverse-stagger exit that Step 5 rules out.
- **Secondary detail rides the same timeline.** The rating counts up subtly as the card arrives. A canvas behind the carousel paints each video frame (or the image) blurred, as ambient light that matches the card. The glass button uses an SVG displacement-map filter rather than an image.
- **Frame rate is part of the spec.** He swapped Swiper for Motion's carousel engine and held 60fps while flinging through cards. A choreography that drops frames under drag is not finished.

## Interruption checks

A sequence has more states than a single animation. Test each:

- **Re-trigger mid-sequence** — hover out halfway, click Next twice quickly, switch menus while the first is opening. Each run stops the in-flight animations before starting new ones; never stack.
- **Chain only after completion.** An idle loop that resumes after hover-out waits for *all* reset animations (`await Promise.all(...)`); awaiting one is safe only when all share a duration.
- **Never gate an action on a decorative sequence.** A click, tap, or key press works at once, even mid-buildup. Keyboard and touch users may never complete a hover sequence, and fast clicks would be discarded. The action interrupts or retargets the running animations instead of waiting for them. (Kowalski's rev `0f2e23b` removed his earlier "click works only after the hover buildup finished" recipe and its readiness flag.)
- **Rapid view switching** can leave two presence children mounted. Check it, and give each child a stable unique `key` — a missing key is also the first suspect when an exit does not play.

## Attention loops

An idle animation that invites interaction (a hand that occasionally taps, an icon that wiggles) waits a few seconds before its first run (about 2.5s), repeats rarely (about every 6s), stops while the user is interacting, and resumes only after the interaction's reset has finished. Cap it: stop after a few repeats or once the user has interacted, and do not run it at all under `prefers-reduced-motion: reduce`. Motion that starts on its own, runs longer than five seconds, and sits beside other content needs a way to pause or stop it (WCAG 2.2.2).

## Reduced motion

Collapse the choreography; do not merely shorten it. Under `prefers-reduced-motion: reduce`, drop the delays and the movement, keep opacity, and let the group appear together. Where the sequence *is* the explanation (a step-by-step illustration), jump between its frames instead of animating between them. For a looping explanatory drawing, show one deliberately chosen still: `design-craft` (construction-drawings → Animating a drawing).

## Tool choice

| Need | Tool |
| --- | --- |
| One-shot entrance | CSS keyframe with `sibling-index()` × a step ([below](#css-stagger-with-sibling-index)), or a per-item index custom property where support is missing |
| Group that enters/exits with React state | Motion variants with `delayChildren: stagger(...)` on the parent; `stagger` accepts `from` and `ease`, giving non-uniform delays for free (older versions: `staggerChildren`) |
| Several elements coordinating across several events (hover, click, idle timer) with awaited completion | Motion `useAnimate` — more powerful, much harder to maintain; not for a plain stagger |

API details: `motion/animate/index.md` and `motion/docs/index.md`.

## Implementation notes

- **CSS stagger with a per-item delay:** set `--delay` on each item (`0ms`, `0ms` for a title and first paragraph sharing a beat, then `120ms`, `200ms`: gaps that shrink) and use `animation-delay: var(--delay, 0ms)` with `animation-fill-mode: both` — the `backwards` half applies the first keyframe during the delay so later items do not flash their final state. Omitting the `to` keyframe animates to the element's own styles. A computed `calc(var(--step) * var(--i))` gives equal gaps; vary the treatment by role (rule 3) or ease the gaps (the `.eased` recipe below). Where `sibling-index()` is supported, CSS supplies the index itself (next section).
- **Custom-property caution:** changing a variable on a parent recalculates style for every descendant. Fine for a one-shot entrance; never drive per-frame values (a drag) through an inherited variable on a large tree — see [animation-performance.md](animation-performance.md).
- **One variant per role** (distance, duration); the stagger only sets *when* each starts. `from: "center"` radiates from the middle; a numeric index radiates from the item the user touched.
- **Imperative orchestration:** target parts with data-attribute selectors inside the scope instead of a ref per element; keep the running animations in a ref and stop them all before each new run.
- **SVG draw sequences:** `pathLength="100"` on each path makes dash array/offset values round numbers. Line-drawing mechanics and traps: [svg-animation.md](svg-animation.md).

## CSS stagger with sibling-index()

`sibling-index()` returns an element's position among its parent's element children as an integer, and `sibling-count()` returns how many there are. Both can go inside `calc()`, so a stagger needs no `:nth-child` ladder and no `--i` written on every item. The tip as posted (gokhan, @gkurttech, 2026-11-03):

```css
li {
  animation-delay: calc(sibling-index() * 70ms);
}
```

Its demo enters with `sibling-index() × 70ms` and leaves in reverse with `(sibling-count() - sibling-index()) × 70ms`. That one line is the mechanism. It is not yet the stagger this file asks for. Applied as written, the first item waits a full step, the sixth starts at 420ms and is still moving well after that, and item 40 waits 2.8s.

**The budget is a finish time.** The group is done when the last staggered item *finishes*:

> (staggered items − 1) × step + item duration ≤ ~300ms

Duration counts. A 200ms entrance leaves 100ms for the whole spread: four items at 30ms. The version to ship:

```css
.list > * {
  --step: 30ms;
  --dur: 200ms;
  animation: rise var(--dur) var(--ease-out) both;
  animation-delay: calc(var(--i, 0) * var(--step));   /* --i is a plain number; this rule owns the unit */
}
@supports (order: sibling-index()) {
  .list > * { --i: calc(min(sibling-index(), 4) - 1); }   /* 0, 1, 2, 3, then held: last ends at 90 + 200 = 290ms */
}
@keyframes rise { from { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .list > * { animation: none; } }
```

Variants. Each one changes only `--i` or `--step`, so the delay rule, the fallback and reduced motion stay as above:

```css
@supports (order: sibling-index()) {
  /* Fit: short lists of varying length get up to 60ms steps; the step shrinks so the last item still ends by 300ms. */
  .list.fit > * { --i: calc(sibling-index() - 1); --step: min(60ms, (300ms - var(--dur)) / max(sibling-count() - 1, 1)); }
  /* Eased: gaps of 40, 25 and 21ms shrink down the list ("no uniform stagger"); last ends at 286ms. */
  .list.eased > * { --step: 40ms; --i: pow(min(sibling-index(), 4) - 1, 0.7); }
  /* Reverse: builds from the end, e.g. a stack whose newest item is last in the DOM. */
  .list.reverse > * { --i: min(sibling-count() - sibling-index(), 3); }
}
```

- **It counts from 1.** Subtract 1 so the first item starts at once.
- **`--i` stays unitless.** Write the time into `--i` (`--i: calc(… * 40ms)`) under a rule that multiplies it by a step, and the result is ms × ms. That is invalid, and every delay computes to 0s with no error. Index in `--i`, time in `--step`, and only the delay rule multiplies them.
- **Cap it with `min()`, at what the budget allows.** The "stagger only the first handful" rule becomes one function, and the budget sets the handful: with 30ms steps, four items for a 200ms entrance and five for 180ms. The cap also covers items appended later (infinite scroll, "load more"). An appended item starts its animation when it is inserted, with a delay set by its index, so without the cap, item 60 sits invisible for seconds.
- **When the budget leaves less than about 30ms per step, drop the stagger** and fade the group as one. On a long list, `.fit` reaches that point (60 items get under 2ms steps), so use it on short lists of varying length and the capped version everywhere else.
- **What it counts:** every element child of the same parent, whatever its type. That includes a heading before the items and siblings with `hidden` or `display: none`; text nodes are not counted. Nested lists start again at 1. Put the animated items in a wrapper of their own, or the heading shifts every delay by one step. It counts the way `:nth-child()` does, not `:nth-of-type()`.
- **Descendants re-evaluate it.** `--i` inherits as the unevaluated `sibling-index()` expression, so a child that also reads `var(--i)` gets its own index among its own siblings, not its parent's. Give nested animated parts their own variable.
- **Support:** Chrome and Edge 138, Safari 26.2 (macOS and iOS) and Firefox 154. MDN marks it Baseline 2026, newly available. Older browsers skip the `@supports` block, so `--i` falls back to 0 and the items enter together. That is a safe result. An inline `style="--i: 2"` beats the stylesheet in every browser: use it to hand-order a few items, or to stagger in browsers without support.
- **Leaving:** see the conflict note in Step 5. In product UI the group exits together.

Checked by [examples/stagger-check/check.mjs](../../examples/stagger-check/check.mjs), which extracts the CSS blocks above and runs them in headless Chromium. It checks the computed delays, that every recipe finishes by 300ms at lengths 1, 2, 3, 6 and 60, the eased gaps, reduced motion, and the fallback with the `@supports` block removed, including inline `--i` still applying. It also checks that the tip as posted puts the sixth item at 420ms, and that a time written into `--i` collapses every delay to 0s. Counting (headings, `hidden` siblings, nested lists) was checked by hand in Chromium 159 on 2026-11-22.

## Deliverable: the timeline

Write the timeline before the code, one row per moving element in start order — element, role, start, duration, motion, relationship — then check it against the budgets. Follow with two short lists:

- **What does not move, and why** (2–5 items: "menu rows — one entrance per container; the panel carries them").
- **Feel check** — what cannot be judged from code (does the stagger read as a wave, does the crossfade read as one object) and the exact moment to scrub on a recording. A wave and a queue look alike in your head and different frame by frame. Then imagine the 50th use of the day; if you would skip it, cut it.

## Scoped conflict: stagger step size

`design-craft` (animations) — the Krehel theme — staggers enter groups at ~100ms and title words at ~80ms. That matches this file's *marketing/first-run* row, not its product-UI row. Do not average: on product surfaces under this theme use 30–80ms within a ~300ms group budget; adopt the 100ms figure only where the Krehel theme is the one in force or the surface is seen once.

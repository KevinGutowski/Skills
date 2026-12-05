# Web Animation Design

*Scope: Designs web animations that feel natural — easing, duration, springs, performance and accessibility. The DEFAULT theme for web motion values: when design skills overlap on easing/duration/spring choices, route here. Use when animating UI elements or handling motion accessibility. Triggers: easing, cubic-bezier, spring physics, microinteractions, stagger, prefers-reduced-motion.*

A comprehensive guide for creating animations that feel right, based on Emil Kowalski's "Animations on the Web" course.

## Contents

- Scope: requested effects are exempt
- Theme Note
- Quick Start
- Review Format (Required)
- Review Method: Flag Triggers, Fix Order, Verdict
- The Easing Blueprint
- Timing and Duration / Duration Guidelines
- Why Animation Works (Perception)
- Animation's Purpose: Five Patterns (Nabors, ch. 2)
- When to Animate
- Build Order and Tool Ladder
- Spring Animations
- Performance
- Accessibility
- Practical Tips
- Easing Decision Flowchart
- Communicating Motion to Engineers (Briggs)
- Reference Files

## Scope: requested effects are exempt

Everything below (the review triggers, the frequency tiers, "when to animate", the Block and Delete verdicts) governs **everyday interface motion**: the transitions and feedback a UI has by default.

An effect the user asked for, subtle or showy, or one chosen through `ui-fx` for an effects request (a sweep, beam, shader, wave, burst, material, at any intensity), is a different thing and is **not** flagged, blocked or deleted under these rules, even when it is keyboard-triggered, high-frequency, or has no purpose beyond delight. When you meet one while building or reviewing:

- Record it as "requested effect" and leave it in.
- Check it against the `ui-fx` shipping floor instead: honest about results and fired on click, a reduced-motion path, no rapid flashing, automatic motion that stops within five seconds or has a visible, keyboard-operable pause, stop or hide control, a visible still cue and a status announcement for any state it conveys, legible text, a fallback, focus not clipped or covered, holds frame rate.
- If it is frequent or keyboard-triggered, or longer than this file's duration ceilings, you may *suggest* a shorter or smaller version. That is advice, not a finding; do not shorten it yourself.
- Reduced-motion and performance rules in this file still apply to it when it ships.

If you cannot tell whether an animation was requested, ask or check the change description before applying a Delete or Block.

## Theme Note

The specific values in this skill (durations, easings, scale magnitudes, stagger delays) are tuned to work as a coherent set — like a color scheme, they look best when committed to as a whole. If another design skill or theme (e.g. `design-craft`, or its Emil Kowalski reference) is also loaded with different numbers, pick one theme's values and apply them consistently rather than averaging.

**This skill is the default theme for motion-related work.** When motion questions arise and multiple skills could apply, prefer these values unless the user opts into another. If the user is mixing skills and a genuine choice surfaces, briefly present the options as a menu rather than picking silently. That menu is for a choice *between themes* only. Inside one theme, make the call: do not hand the user three easings or two durations to pick from — choose, state the reason in a clause, and move on (Kowalski's skills are explicit that motion options are not a menu).

**Two scoped schools that are not this theme.** Keep them where they belong rather than averaging them in:

- *Authored marketing demos.* A faux-UI illustration that a visitor watches (a cursor walkthrough, a looping product shot) uses slow storytelling curves and 0.8–1s arrivals so the story can be read. Those values live in `faux-ui` (demo-motion) and are never product values; inside such a demo, press and hover feedback still uses this file's speeds.
- *Cinematic scroll sites.* Meng To's open skills (MIT, `3cc9345`) set section entrances at 300–700ms, reveals at 0.75–1.1s, and scroll scrub lag of 0.8–1.4 for editorial, portfolio, and Awwwards-style pages. Treat that as an Experience-mode school for marketing surfaces only (surface modes: `frontend-design` (surface-modes)). On Operate and Read surfaces, the 300ms flag below stands.

These values and techniques are for **web/CSS/JS** motion. On **iOS/SwiftUI**, animations/transitions/effects are covered by `swiftui` (swiftui-animation), scroll-driven motion by `swiftui` (swiftui-lazy-stacks), and brand-through-motion by `apple-design` (ios-brand-identity) — don't cross-apply CSS specifics there.

## Quick Start

Every animation decision starts with these questions:

1. **Is this element entering or exiting?** → Use `ease-out`
2. **Is an on-screen element moving?** → Use `ease-in-out`
3. **Is this a hover/color transition?** → Use `ease`
4. **Will users see this 100+ times daily?** → Don't animate it

**Keyword vs custom curve (one rule for this file and its sub-references).** `ease-out` and `ease-in-out` above name the curve *family*. On a deliberate animation — an entrance, exit, or on-screen move of a modal, drawer, popover, dropdown, tooltip, or page element — ship the family's custom curve from the Easing Blueprint as a token (`--ease-out`, `--ease-in-out`), because the bare CSS keywords are too weak. The bare keyword is correct in three places only: `ease` on hover and colour/opacity transitions, `linear` on constant-rate motion and time visualisation, and the toast's tuned 400ms `ease` (Build Order). A review flags a bare keyword outside those cases and does not flag it inside them. `ease-in` is flagged everywhere on UI.

Naming an effect someone can only describe → [animation-vocabulary.md](web-animation-design/animation-vocabulary.md). More than one element moving on the same event → [choreography.md](web-animation-design/choreography.md). Dropped frames → [animation-performance.md](web-animation-design/animation-performance.md).

## Review Format (Required)

When reviewing animations, you MUST use a markdown table. Do NOT use a list with "Before:" and "After:" on separate lines. Always output an actual markdown table like this:

| Before                            | After                                           |
| --------------------------------- | ----------------------------------------------- |
| `transform: scale(0)`             | `transform: scale(0.95)`                        |
| `animation: fadeIn 400ms ease-in` | `animation: fadeIn 200ms var(--ease-out)`       |
| No reduced motion support         | `@media (prefers-reduced-motion: reduce) {...}` |

Wrong format (never do this):

```
Before: transform: scale(0)
After: transform: scale(0.95)
────────────────────────────
Before: 400ms duration
After: 200ms
```

Correct format: A single markdown table with | Before | After | columns, one row per issue. Add a third **Why** column when the reader needs the reason (one clause per row), and cite `file:line`.

## Review Method: Flag Triggers, Fix Order, Verdict

Review posture: a transition that runs but feels sluggish, lands from the wrong origin, fires too often, or drops frames is a regression, not a pass. Approval is earned. (Method from Kowalski's `review-animations` skill; values are this file's.)

**Flag on sight** (everyday interface motion only; requested effects are exempt, see Scope above):

- `transition: all`
- `scale(0)` entrances; `ease-in` on any UI interaction; a bare keyword easing (`ease-out`, `ease-in-out`, `ease`, `linear`) on an entrance, exit, or on-screen move — not on hover/colour/opacity (`ease`), constant-rate motion (`linear`), or the toast default (see the keyword rule in Quick Start)
- Hover scale above 1.02 on a card or control
- Any animation on a keyboard shortcut, command-palette toggle, or other 100+/day action
- UI duration over 300ms with no stated reason (the Briggs soft-close set, adopted as the theme, is a stated reason; check its perceived duration instead)
- `transform-origin: center` on a trigger-anchored popover, dropdown, or tooltip (modals are exempt — they are viewport-centered)
- Keyframes on toasts, toggles, or anything triggered rapidly (they restart from zero; transitions retarget)
- Animated layout properties; a parent CSS variable written per frame to drive child transforms
- Movement with no `prefers-reduced-motion` handling; ungated `:hover` motion
- Identical enter/exit timing on a press-and-release or hold interaction
- A group entrance that staggers uniformly, or staggers at all on high-frequency UI (see [choreography.md](web-animation-design/choreography.md)); a parent entrance that also staggers its children
- A hover lift on the hovered element itself (the lift moves it out from under the pointer and flickers; lift a child)
- A presence wrapper inside the conditional, or a swap that changes content under one `key` (its exit never plays); index or unstable keys on presence children (the wrong item leaves, or every item exits and re-enters on each render). A lone conditional child without a key still exits. See [motion-react.md](web-animation-design/motion-react.md)

**Do not flag** the items in the "Not findings" list of [motion-audit.md](web-animation-design/motion-audit.md); it applies to reviews as well as audits.

**Fix order — prefer the earlier move:**

1. Delete the animation (high-frequency, keyboard-triggered, or purposeless), unless it is a requested effect
2. Reduce it — shorter, smaller transform, fewer properties
3. Fix the easing
4. Fix origin and physicality (`transform-origin`; `scale(0)` → `scale(0.95)` + opacity)
5. Make it interruptible — keyframes → transitions, or a spring for gesture-driven motion
6. Move it to compositor properties (see [animation-performance.md](web-animation-design/animation-performance.md))
7. Make timing asymmetric — slow the deliberate phase, snap the response
8. Polish — blur to bridge a crossfade, a budgeted stagger, `@starting-style` entry
9. Accessibility and cohesion — reduced-motion and hover gating, tune to the component's personality

Most agent reviews start at step 8. Start at step 1.

**Verdict after the table**, grouped by impact, empty tiers omitted: feel-breaking regressions → animations that should be removed or reduced → performance → interruptibility and timing → origin, physicality, cohesion → accessibility. Close with an explicit decision:

- **Block** — any feel-breaking regression; everyday animation on a keyboard or high-frequency action (a requested effect there is not a Block; check it against the `ui-fx` floor); `scale(0)` or `ease-in` on UI; a layout-property animation with an easy compositor swap.
- **Approve** — none of the above, nothing that obviously should be deleted, durations and easing in bounds, interruptibility handled where needed, reduced motion respected.

When feel cannot be judged from code, say so and name what to watch: play it at 2–5× duration or step it in the DevTools Animations panel, test gestures on a real phone, and look again the next day. To find the cause of motion that feels wrong, run the symptom → suspect loop in [motion-diagnosis.md](web-animation-design/motion-diagnosis.md).

**Reviewing from captures.** When the motion can be recorded, review frames, not a single settled screenshot and not the code. (Method from Impeccable's motion reviewer, `d41d986`; its capture CLI is tool-specific and not used here.)

- **Pair the captures.** Record the same interaction over the same region twice: normally, and with reduced motion emulated. Capture entrance and exit separately.
- **Five frames minimum per capture:** before, first animated, middle, last animated, settled. Compare before against first, each middle against its neighbors, and last against settled; most defects sit at those two boundaries.
- **Check five continuity failures by name:**
  - *Entrance replay* — content that was already on screen plays its entrance again.
  - *Crossfade dip* — during a crossfade the region dims or flashes at the midpoint. Judge it from the rendered middle frame, not from the opacity values: with normal (source-over) compositing two stacked layers at 50% opacity cover only 75% of what is behind them, so a symmetric crossfade whose opacities sum to 1 still lets the background through and dips (gray over white, for example). The upstream check that the two opacities sum to about 1 (roughly 0.95–1.05) is valid only where the layers are composited additively: `mix-blend-mode: plus-lighter` inside an `isolation: isolate` wrapper (without the wrapper the layers also add to the page behind them and blow out to white), or a view transition's old and new images, which get both by default. Elsewhere, hold the outgoing layer opaque while the incoming one fades in over it, or blend additively inside an isolated group.
  - *Orphan linger* — something that exists only in the old or only in the new state keeps animating after the motion around it has finished.
  - *End paint swap* — the item on top changes on the frame where transition layers are removed.
  - *Shadow jump* — a `box-shadow` switches off on the first frame or on at the last, even though the boxes line up.
- **Reduced motion is judged by distance, not duration.** A shorter run of the same full-length travel is not a reduced-motion path. Compare matching frames: spatial movement should be gone or much smaller while state, feedback, and meaning stay visible.
- **Bad evidence means recapture, never approve.** Blank, half-loaded, wrong-region, stale, or missing frames bind no verdict. Anything the capture could not measure is an unmeasured check, not a pass.

## The Easing Blueprint

### ease-out (Most Common)

Use for **user-initiated interactions**: dropdowns, modals, tooltips, any element entering or exiting the screen.

```css
/* Theme defaults used by every snippet in this cluster (Kowalski's tokens) */
--ease-out: cubic-bezier(0.23, 1, 0.32, 1); /* = ease-out-quint */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1); /* = ease-in-out-quart */

/* Sorted weak to strong */
--ease-out-quad: cubic-bezier(0.25, 0.46, 0.45, 0.94);
--ease-out-cubic: cubic-bezier(0.215, 0.61, 0.355, 1);
--ease-out-quart: cubic-bezier(0.165, 0.84, 0.44, 1);
--ease-out-quint: cubic-bezier(0.23, 1, 0.32, 1);
--ease-out-expo: cubic-bezier(0.19, 1, 0.22, 1);
--ease-out-circ: cubic-bezier(0.075, 0.82, 0.165, 1);
```

Why it works: Acceleration at the start creates an instant, responsive feeling. The element "jumps" toward its destination then settles in.

### ease-in-out (For Movement)

Use when **elements already on screen need to move or morph**. Mimics natural motion like a car accelerating then braking.

```css
/* Sorted weak to strong */
--ease-in-out-quad: cubic-bezier(0.455, 0.03, 0.515, 0.955);
--ease-in-out-cubic: cubic-bezier(0.645, 0.045, 0.355, 1);
--ease-in-out-quart: cubic-bezier(0.77, 0, 0.175, 1);
--ease-in-out-quint: cubic-bezier(0.86, 0, 0.07, 1);
--ease-in-out-expo: cubic-bezier(1, 0, 0, 1);
--ease-in-out-circ: cubic-bezier(0.785, 0.135, 0.15, 0.86);
```

### ease (For Hover Effects)

Use for **hover states and color transitions**. The asymmetrical curve (faster start, slower end) feels elegant for gentle animations. This is the keyword the theme ships as-is; it is not the curve for entrances or movement.

```css
transition: background-color 150ms ease;
```

### linear (Avoid in UI)

Only use for:

- Constant-speed animations (marquees, tickers)
- Time visualization (hold-to-delete progress indicators)

Linear feels robotic and unnatural for interactive elements.

### ease-in (Almost Never)

**Avoid for UI animations.** Makes interfaces feel sluggish because the slow start delays visual feedback.

### Physical-reference easing (Briggs school)

Derek Briggs is stricter than the keyword rule in Quick Start, which still allows `ease` on hover: never ship the default CSS keyword easings — "they're not accurate," robotic at start and end (Briggs, Shape FM ep. 3). His method: derive a motion's character from a physical analogue — a fan settling back on its ball bearing, the body lurch of a stopping car, sliding a phone across a table. Compatible with the named cubic-beziers above; Briggs adds:

- **Front-load the velocity peak**: "do not want it to evenly ease into a center point of a top speed and then ease out" — peak early so the ease-out feels natural; a late peak only reads right when the element is "coming up against something" (an edge or container).
- **Tooling**: motion.dev for nearly everything; CSS `linear()` for tiny things only.
- **Perceived duration vs clock duration — the soft-close set** (Briggs, Dive Club "Scaling craft at Shopify", Nov 2026, ~13:40–19:45; values from X 2123512999810089444). The movement system he built for the Shopify admin redesign. Write a clock duration longer than what the eye should register, on a curve steep enough to arrive early, so the rest is a long cushioned settle. The plain curves run about 2× their perceived time; the spring rows run much longer (5× and 3.75×) because the overshoot-and-return needs room. Perceived time is his label; time to 95% of travel (the last column) is our diagnostic for checking it, not a definition. His team calls it the "soft close drawer": the element "still operates at visually 200 milliseconds" but "reserves 200 milliseconds for that last ending bit." The first row is his default for everything, in plain CSS with no JS; he pitches it as "a 200 millisecond baseline for your product's UI movement":

  | Token | Use | Curve | Clock | Perceived | Measured (95% of travel; overshoot) |
  |---|---|---|---|---|---|
  | `--ease-out` | default; anything stopping against something | `cubic-bezier(0.2, 0.8, 0, 1)` | 400ms | 200ms | ~170ms; none |
  | `--ease-out-spring` | arriving into free air | `cubic-bezier(0.1, 1.25, 0, 1)` | 1000ms | 200ms | ~145ms; ~2% peak near 380ms, then settles |
  | `--ease-in-out` | gentler arrivals such as a toast | `cubic-bezier(0.2, 0.2, 0, 1)` | 800ms | 400ms | ~500ms (90% at 400ms); none |
  | `--ease-in-out-spring` | the same, into free air | `cubic-bezier(0.25, 1.25, 0.1, 1)` | 1500ms | 400ms | ~360ms; ~2% peak near 680ms, then settles |

  Measured columns are ours, sampled from the bezier math, not Briggs's. How he chooses and what an agent gets wrong:
  - **Bounce into free air; stop soft against anything hard.** "If it's going up against something hard, I like to just have it come in soft and just stop. If it's coming into free air, I'll let it bounce." The reason is layout, not taste: his admin sidebar slides in beside content that could be a table, and a few pixels of overshoot there "might cause like a text wrap", or a truncation flicker, in the neighbours, so it gets the plain ease-out. The floating Sidekick input rises "into free air over everything", touches nothing, and gets the spring. The physical model for the spring tail is a car braking to a stop: it settles, then rolls back slightly.
  - **Carry momentum across linked elements.** This is the exception to the Paired Elements Rule below. The sidebar has its own ease-out tuned so its entry reads as a continuation of the Sidekick input's downward motion, and on close the pair finishes upward. Two elements caused by one action should feel like one movement, not two transitions that happen to overlap (see [choreography.md](web-animation-design/choreography.md)).
  - **Judge the perceived column, not the clock.** A review that flags "400ms > 300ms" on `--ease-out` is reading the clock. The set is the written reason the 300ms rule asks for, but only when adopted as a whole theme: never pair Briggs's 400ms with the Kowalski `--ease-out` above, whose 200ms quint already reaches 95% at ~90ms. The token names collide, so a codebase holds one set or the other.
  - **Bezier "springs" overshoot once.** A y-value above 1 gives a single ~2% overshoot and return, not an oscillating spring. For bounce, real physics, or gesture velocity, use a spring (Spring Animations below; `motion` css-spring for `linear()`).
  - **His `ease-in-out` is not the blueprint's symmetric curve.** It launches already moving, at about an eighth of his ease-out's speed over the same distance (the curve's starting slope is a quarter of the ease-out's, spread over twice the duration; the CSS keyword starts from rest), accelerates for roughly the first 90ms, then spends the rest decelerating. He describes it as "subtle movement to get started and then a nice soft" landing. Use it for gentle arrivals, not where a true in/out balance is the point.
  - **End events fire on the clock** (ours, from how transitions work). `transitionend`, unmount after exit, and focus moves wait the full 400–1500ms. Do not hang input, focus, or DOM removal on them; the element looks done at the perceived time. On exits, prefer the plain `--ease-out` row, or a shorter clock, over the spring rows.

  In his side-by-side demo the browser `ease` and `ease-out` keywords at 200ms read "robotic", "a hard start and a hard stop": they arrive at the same moment with no tail. His rule of thumb: "When in doubt, ease out." Ridd, the interviewer, had been capping all of his own motion at 200ms for snappiness, and said he would change his rules after seeing this.
- **House curves beat vague adjectives** (Kevin Kold, 2026): define a small named easing set as tokens and reuse it everywhere. Example values from his article: `--ease-smooth: cubic-bezier(0.22, 1, 0.36, 1)` for most transitions, `--ease-spring: cubic-bezier(0.35, 1.55, 0.65, 1)` only for tiny pop/overshoot moments, and a symmetric curve for moves that truly need in/out balance. The lesson is tokenized consistency more than those exact numbers; do not mix them into another motion theme unless you adopt the set as a whole.

### Paired Elements Rule

Elements that move as one unit must use the same easing and duration. Modal + overlay, tooltip + arrow, drawer + backdrop—if they move as a unit, they should feel like a unit. The rule does not cover separate elements that one action sets moving in turn, such as Briggs's Sidekick input and the sidebar it opens: there, tune each curve on purpose so the second picks up the first's momentum (see Carry momentum above), and write that reason down.

```css
/* Both use the same timing */
.modal {
  transition: transform 200ms var(--ease-out);
}
.overlay {
  transition: opacity 200ms var(--ease-out);
}
```

## Timing and Duration

## Duration Guidelines

| Element Type                      | Duration  |
| --------------------------------- | --------- |
| Micro-interactions                | 100-150ms |
| Standard UI (tooltips, dropdowns) | 150-250ms |
| Modals, drawers, sheets           | 200-300ms (see exceptions below) |

**Rules:**

- UI animations should stay under 300ms. The stated exceptions are the edge-attached drawer or sheet (up to 500ms on its steep curve) and the toast (400ms) in Build Order; anything else over 300ms needs a reason written down. Kowalski's skills at `64eb3de` now state the exception list as modals, drawers, sheets, and toasts, with modals and drawers both allowed up to 500ms. This theme keeps a centered modal at 200–300ms: it travels almost no distance, and the field corroboration below points faster, not slower. Read upstream's 500ms as a ceiling for large edge-attached surfaces, not a target for dialogs. The paid animations.dev installer skills (v0.2.3, 2026-12) side with this theme: their review and audit standards keep modals at 200–300ms. A curve that arrives early and settles long (Briggs's soft-close set, above) is a reason when that set is the adopted theme: judge its *perceived* duration (time to ~95% of travel) against this table, not its clock duration
- Larger elements animate slower than smaller ones
- Exit animations can be ~20% faster than entrance
- **Field corroboration (Linear's stylesheet, via performance.dev 2026):** tokens of `0.1s` quick / `0.25s` regular / `0.35s` slow, hover highlight fade-in `0s` and fade-out `0.15s` — popovers and panels "appear instantly when you summon them, then fade out over 150ms when you dismiss them," and list rows get no transitions at all. Defaulting below Material's 200 ms is one of the cheapest ways to make an app feel faster.
- Match duration to distance - longer travel = longer duration
- **Modulate by Cone of Vision** (Nabors, *Animation at Work*, ch. 3): "animations in the center of the user's Cone of Vision do better with shorter durations (closer to the 70-200 ms spectrum)"; animations "on the edge of the Cone of Vision benefit from additional time… in the 300-700 ms spectrum"
- **Halve your durations** (Nabors, ch. 3): long exposure warps your sense of speed — "Whatever your pre-production duration is, halve it. Then halve it again!"

### The Frequency

Determine how often users will see the animation:

- **100+ times/day** (keyboard shortcuts, command palette, toggles) → No animation by default. A requested effect here is kept and made brief (Scope above)
- **Tens of times/day** (hover effects, list navigation) → Remove, or reduce to near-imperceptible
- **Occasional** (modals, drawers, toasts) → Standard animation
- **Rare/first-time** (onboarding, success moments) → Can be more special; the only tier where delight alone is a valid purpose

**Example:** Raycast never animates because users open it hundreds of times a day.

## Why Animation Works (Perception)

From Rachel Nabors, *Animation at Work* (A Book Apart, 2017); fuller quotes in [references/animation-at-work.md](web-animation-design/animation-at-work.md).

- **Where vs. What systems** (ch. 1): Margaret Livingstone's terms — shape and color tickle the newer What System; "when we design with motion, too, we tap into the older Where System. We can use motion to orient users in an information space."
- **The brain's GPU** (ch. 1): "Using animation to explicitly show users the in-betweening keeps those processes on the brain's visual cortex instead" — "a shortcut through the brain's GPU." Hudson & Stasko: animation "allows the user to continue thinking about the task domain, with no need to shift contexts to the interface domain."
- **Animacy habituates** (ch. 1): a little motion defeats change blindness, but "much like New Yorkers don't notice the huge flashing LCD signs" on Broadway, "users quickly become blind to unimportant change."
- Her caveat (Conclusion): "be wary of outdated research… most of this research is very old and needs to be revisited."

## Animation's Purpose: Five Patterns (Nabors, ch. 2)

"Transitions take users from place to place in the information space… Supplements bring information on or off the page… Feedback indicates causation… Demonstrations explain how something works… Decorations do not convey new information and are purely aesthetic."

- **The context test** (complements the story test below): "That is animation's true purpose: to add context" — "use your words to describe what benefit or new information it supplies." If you can't, it's a decoration.
- **Prioritize on a 2×2**: justification (nice-to-have → necessary) × ease of implementation; justified-and-easy first. Animations fulfilling multiple patterns rank higher.
- **Cognitive-bottleneck smells**: "flashes of white" on page loads; content insertion/removal; "Wordy descriptions can indicate something being told instead of shown. Can a demonstration do it better?"

## When to Animate

**Do animate:**

- Enter/exit transitions for spatial consistency
- State changes that benefit from visual continuity
- Responses to user actions (feedback)
- Rarely-used interactions where delight adds value

**Don't animate** (by default; a requested effect is exempt, see Scope near the top):

- Keyboard-initiated actions
- Hover effects on frequently-used elements
- Anything users interact with 100+ times daily
- When speed matters more than smoothness
- Data the user is trying to read — a dashboard's numbers and charts do not move for style

**Purpose gate:** before writing any motion, name what it does — spatial consistency, state indication, feedback, explanation, preventing a jarring change, or (rare/first-time tier only) delight. No purpose from that list means no animation, and "none" is a complete answer to "animate this."

**Marketing vs. Product:**

- Marketing: More elaborate, longer durations allowed
- Product: Fast, purposeful, never frivolous

**Animation is brand voice** (course's "big little details" lesson): timing and curves carry the same brand signal as type and color. Stripe's marketing animations are deliberately slow — "we are not in a hurry, we are here for you" (premium, reliable); Vercel's product animations are fast or absent because the brand *is* speed; a slower ease-in-out over ease-out reads elegant instead of snappy. Convey feeling on marketing surfaces; in the product itself, default to speed. Orchestrated entrances ("wave" stagger — Apple's nav columns) are trial-and-error until right; there's no formula. Two interview corollaries: when showing app animations on the marketing site, don't copy them 1:1 — slow them down into a *flourish* (the app optimizes for the result; the site showcases the process) yet keep the site slightly **less** extravagant than the product, so expectations aren't set higher than the app delivers (Lochie Axon, Family). And gate every marketing animation with the story test: "How do I tell a story with this animation? Is it even contributing to that story?" — sometimes the best animation is no animation (Henry Heffernan, Vercel).

**Per-primitive identity, not a rigid motion system** (Briggs, Shape FM ep. 3): "there's just all these design system primitives that should have their own sort of styling and visual details based on what their responsibility is" — a tooltip shouldn't enter like a dialog; a toast shouldn't exit like a popover. Consistency lives at the brand level (a shared spring/easing character), not in a small uniform animation taxonomy. Corroborates the brand-voice point above: brand sets the character, each primitive's responsibility sets the move.

**Never slow anyone down** (Briggs, Shape FM ep. 3): "The worst thing you can do with a transition or an animation within a product is slow anybody down" — the most important legitimate reason to animate is "where to draw somebody's eyes." Hover and button states default to NO transition: "just let it be instant, snappy, fast." Reserve animated entrances for acknowledgement containers (dialog, popover, toast): nothing physical is instant — even a light-bulb filament takes time to glow — so a minimal entry transition there beats a frame-pop; that argues for subtle entrances, not animated hovers. Exits carry valence: delete/cancel slips away slowly; acceptance exits quick and bouncy. Corroborates the Frequency rule and Emil's Raycast example.

**Motion only when earned** (Ryo Lu, Cursor — YC-website roast, 2025): "I don't like moving things when I'm not moving" — ambient motion steals attention from reading. Fire animation when the user arrives at the element, not before (hide a CTA "until say you're here and then it kind of animates in… you pay attention to it"), and "don't hijack the scroll."

**The overcooking hazard** (Andy Madrick + Ridd, Dive Club podcast): when you polish interactions in isolation (a single bug, a single component), "you run the risk of zooming out and you realize every single piece of the interface is overcooked." Two study prompts as the antidote — "where are the best products *not* using any interactions? Where are instant transitions applied?" (e.g. where Linear ships instant) — and the no-decoration baseline: "the default is, what does this thing look like with no decoration? With the same size typeface, with no animations. Take that and say, okay, where can I add a little flourish of delight here, and how does that help the user instead of detract?"

**Anti-spring-default + physical semantics** (Karl Koch, DuckDuckGo — Dive Club podcast): AI-generated motion "springs everything. Everything's a spring" — boing is wrong when the user clicked to *read*; the animation "needs to not be overly gratuitous." This skill's spring section agrees: springs are for gestures and alive elements, not default. And derive direction/character from the physical meaning of the act: inserting an item slides in because "I'm inserting it. I'm pushing it — in real life that's what we would do"; discarding is "more of a just poof and go away" because you've lost interest in it.

### Consistency rules (Nabors, *Animation at Work*, ch. 5)

- **Entrance/exit symmetry**: "When a piece of information animates onto the screen, it should also animate as it leaves" — entrance-only alerts that cut out feel "unfinished, unreliable."
- **Avoid FOULS — always be loading**: "the default state of content in a JavaScript-enabled environment is a loading state"; users see loading → loaded, never the unloaded state.
- **Consistency beats peak frame rate**: "A 30 FPS animation that consistently runs will appear smoother than a 60 FPS animation that dips from time to time." For fast long-distance moves, fade the object out mid-trajectory, back in at the destination.
- **Anticipatory signaling**: hover can foreshadow motion — her menu bar "lifts up" on hover: "if you click me, expect me to slide further up."
- **Waitstaff red flag** (reinforces the overcooking hazard above): a tester's "Oh, that's delightful!" "could be a red flag" — they *noticed* it, spending cognition on it.

## Build Order and Tool Ladder

Decide in this order; each step can end the work:

1. **Should it animate at all?** Frequency tier and purpose gate above.
2. **What does the codebase already do?** Reuse its motion tokens (duration and easing variables, a `MotionConfig`) and its installed library. Extend that vocabulary; never fork a second one. For a whole component with solved motion (toast, drawer, dialog), prefer a maintained library over hand-rolling — interruption, focus, and gesture edge cases are the expensive part.
3. **Which tool?** Reach for the first that fits:

| Need | Tool |
| --- | --- |
| A state change (hover, open/closed, toggle) | CSS transition — retargets cleanly when interrupted |
| Entry on mount | Transition plus `@starting-style` (older browsers: a mounted data attribute) |
| Loops, multi-step, or run-once sequences | CSS keyframe animation — restarts from zero when re-triggered, so not for rapid triggers |
| Programmatic values with compositor performance | Web Animations API (`element.animate()`) |
| Springs, gestures, shared layout, exit of unmounting components | Motion — only if the project already has it or the user asked |
| Progress tied to scroll position (reading bar, per-card progress, parallax) | CSS scroll-driven animation: `animation-timeline: scroll()` / `view()` with `linear` easing. Mechanics and traps are in `ui-fx` (platform-techniques → Scroll-driven animation); whether and how much: [scroll-animation.md](web-animation-design/scroll-animation.md) |

   Scroll-linked work has its own short ladder (from Meng To's `html-to-interaction-prompts`, `3cc9345`; prefer the project's existing stack at every step):

   - CSS `position: sticky` before any pinning library; CSS scroll-snap before a carousel library.
   - `IntersectionObserver` or the Web Animations API for a reveal that needs no timeline.
   - A scroll-timeline library (GSAP ScrollTrigger and similar) only when a section needs pinning, scrubbed values, or a multi-element handoff. It writes inline styles from JavaScript on scroll, so it runs on the main thread ([animation-performance.md](web-animation-design/animation-performance.md)).
   - A smooth-scroll engine only when the choreography depends on it, never as general polish, and **at most one per site**: never install or initialise two.

4. **Values** from the Easing and Duration sections.
5. **Reduced-motion variant and hover gating ship in the same change**, not as a follow-up.
6. **State what cannot be verified from code** — if no browser was run, say what to watch for.

Tuned defaults that differ by component (all Kowalski theme): modal `scale(0.96)` + opacity with the backdrop on the same timing; drawer `translateY(100%)` on the iOS-style `cubic-bezier(0.32, 0.72, 0, 1)` at up to 500ms; toast on a 400ms `ease` transition with `@starting-style`; scroll reveals on marketing surfaces only, fired once; hold-to-confirm fill is `linear` because it visualizes elapsed time. Implementations: [PRACTICAL-TIPS.md](web-animation-design/PRACTICAL-TIPS.md), `design-craft` (emil-kowalski).

## Spring Animations

Springs feel more natural because they don't have fixed durations—they simulate real physics.

### When to Use Springs

- Drag interactions with momentum
- Elements that should feel "alive" (Dynamic Island)
- Gestures that can be interrupted mid-animation
- Organic, playful interfaces

### Configuration

**Apple's approach (recommended):**

```js
// Duration + bounce (easier to understand)
{ type: "spring", duration: 0.5, bounce: 0.2 }
```

**Traditional physics:**

```js
// Mass, stiffness, damping (more complex)
{ type: "spring", mass: 1, stiffness: 100, damping: 10 }
```

### Bounce Guidelines

- **Avoid bounce** in most UI contexts
- **Use bounce** for drag-to-dismiss, playful interactions
- Keep bounce subtle (0.1-0.3) when used

### Interruptibility

Springs maintain velocity when interrupted—CSS animations restart from zero. This makes springs ideal for gestures users might change mid-motion.

These gesture-physics rules — interruptibility, 1:1 tracking, velocity handoff on release, momentum projection, rubber-banding — are the web translation of Apple's *Designing Fluid Interfaces* (WWDC 2018). The native articulation, the projection math, and the drag→spring velocity-handoff formula live in `swiftui` (touch-interaction-design). The *principles* port across platforms; the CSS/spring *values* in this file don't cross back to iOS. For the broader component-craft version (press scale, origin-aware popovers), see `design-craft` (emil-kowalski).

## Performance

### The Golden Rule

Animate `transform` and `opacity` by default. They skip layout and paint and can run on the compositor; any other property needs a reason.

**Avoid animating:**

- `padding`, `margin`, `height`, `width`, `top`, `left` (trigger layout; one growing element can move its neighbors)
- `box-shadow`, `border-radius` (no layout, but a repaint every frame — the tier reviewers miss; next to a `transform` animation they also repaint and re-upload the element's layer every frame, which on many elements can make CSS slower than a JS animation with no layer)
- `blur` filters above 20px (expensive, especially Safari)
- CSS variables that descendants inherit, written per frame (style recalculation for every child)
- Anything via `transition: all`

Tolerated exception: accordion `height`, kept short and animated to a measured value.

Frame budget: 16.7ms at 60Hz, about 8ms at 120Hz — design against the smaller.

### Optimization Techniques

**`will-change` is a last step for CSS and WAAPI animations, and a first step for JavaScript-driven transforms.** Elements animating `transform`/`opacity` through CSS or WAAPI are already promoted, so adding it usually does nothing but spend GPU memory: add `will-change: transform` only after you have seen a 1px shift at the start or end of the motion, or measured dropped frames on an expensive paint. A `requestAnimationFrame` loop (GSAP, Motion layout animations, drag) is invisible to the browser, so the element repaints every frame until it gets `will-change: transform`. `translateZ(0)` is not a substitute in Chrome. Exception: when many elements also animate a shadow, radius, or color while the main thread is free, leave them without a layer. If the main thread will be busy, run the transform as its own CSS or WAAPI animation instead, not in the same keyframes as the paint; `will-change` on a JavaScript loop does not keep it moving. The `will-change` Motion sets on its own layout animations stays. Measurements and the benchmarking method: [animation-performance.md](web-animation-design/animation-performance.md) (Layers; `will-change`).

**React-specific:**

- Animate outside React's render cycle when possible
- Use refs to update styles directly instead of state
- Re-renders on every frame = dropped frames

**Motion (Framer Motion) — version-scoped:**

```jsx
// Accelerated in every version (transform as string)
<motion.div animate={{ transform: "translateX(100px)" }} />

// Motion 14.2+: accelerated. Earlier versions: main-thread rAF, drops frames under load
<motion.div animate={{ x: 100 }} />
```

An earlier revision of this file said the shorthands are never hardware accelerated; per Kowalski's 2026 skills that stopped being true at Motion 14.2. Check the installed version before flagging it. Layout animations (`layout`, `layoutId`), `onUpdate`, and drag-driven motion values stay on the main thread in every version.

### CSS vs. JavaScript

- CSS transitions/keyframes and the Web Animations API can run off the main thread (smooth while the page is busy)
- `requestAnimationFrame`-driven animation always runs on the main thread — "JS" and "main thread" are not the same thing, since a library that hands off to WAAPI can be accelerated
- CSS better for simple, predetermined animations and anything that plays during navigation, loading, or hydration
- JS better for dynamic, interruptible, gesture-driven animations

Symptom table, cost tiers, when a layer helps or hurts, the inherited-variable trap, the ordered diagnosis, and how to benchmark a change: [animation-performance.md](web-animation-design/animation-performance.md).

## Accessibility

Animations can cause motion sickness or distraction for some users.

### prefers-reduced-motion

Whenever you add an animation, write its reduced-motion variant in the same change. Remove the movement; keep a fade that carries meaning (see the guidelines below):

```css
.modal {
  animation: slideUp 200ms var(--ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .modal {
    animation: fadeIn 200ms var(--ease-out);
  }
}
```

### Reduced Motion Guidelines

- Every animated element needs its own `prefers-reduced-motion` media query, written in the same change as the animation
- Show play buttons instead of autoplay videos
- **Reduce does not mean none** (per the course's accessibility lesson, which is more nuanced than this skill's original "disable all" stance): disable *movement* — anything translating, scaling, or changing layout — but keep non-moving animations (`opacity`, `color`, `blur`) that convey meaning. A modal can still fade; it shouldn't slide or scale. For explanatory motion visuals, jump between keyframe states instead of animating — removing them entirely would reduce understandability.
- **Why this matters** (Nabors, *Animation at Work*, ch. 5): "as many as 35% of Americans aged 40 years or older have experienced vestibular dysfunction"; WCAG advises "elements flash no more than twice per second"; fades "do not trigger vestibular disorders" — why reduce-motion-to-fades (not to nothing) works. Her 2017 mechanics predate `prefers-reduced-motion` — use the facts, not her plumbing.
- App-wide safety net in Motion: `<MotionConfig reducedMotion="user">` (the default is `"never"`; set it yourself). Run against Motion 14.14.0 in headless Chromium with emulated reduced motion: under the preference it snaps the transform shorthands (`x`, `y`, `scale`, `rotate`, `skew`…), `width`/`height`/`top`/`left`/`right`/`bottom`, and layout animations, while opacity, color, `filter`, `clipPath`, and a `transform` *string* still animate. It cannot see CSS animations, `useSpring`/`useTransform` values bound to `style`, or drag momentum and the constraint bounce, so those need their own branch ([gestures.md](web-animation-design/gestures.md) → Reduced motion). Both it and Motion's `useReducedMotion` read the preference once, when the element or component mounts: an element mounted before the user switches it on keeps moving, re-renders included, and the hook returns `null` during server rendering (14.14.0, run).
- One reduced-motion flag rarely covers a whole component. Movement can come from a translate, an animated height, and a layout animation at once, and each needs its own branch. A hand-rolled hook starts `false` during server rendering, so branch *values* on it, never whether something mounts.
- Workflow: build the animation → test with DevTools' emulated `prefers-reduced-motion` → ship two variants.

### Motion (React) Implementation

Library failure modes (exits that never fire, stale direction, warped layout morphs, auto height, pointer-driven values): [motion-react.md](web-animation-design/motion-react.md).

```jsx
import { motion, useReducedMotion } from "motion/react";

function Component() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      // Reduced motion drops the movement and keeps the fade
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
    />
  );
}
```

### Motion Specification for AI Builds

When directing an agent, provide the motion spec as a variable block plus usage rules. "Make it smooth" invites defaults; "entrance = opacity 0->1, translateY 6px->0, blur 2px->0, 280-320ms on the smooth curve" is buildable (the numbers show the level of specificity; take real values from the Duration Guidelines — product UI stays under 300ms). Include reduced-motion behavior in the same prompt: movement and scale collapse; opacity/color/blur can remain when they carry meaning. When the motion itself is undecided, interview for it first: the motion brief in [motion-diagnosis.md](web-animation-design/motion-diagnosis.md).

### Touch Device Considerations

```css
/* Disable hover animations on touch devices */
@media (hover: hover) and (pointer: fine) {
  .element:hover {
    transform: scale(1.02);
  }
}
```

Touch devices trigger hover on tap, causing false positives. `:active` press feedback needs no such gate — a press is real on every device.

## Practical Tips

Quick reference for common scenarios. See [PRACTICAL-TIPS.md](web-animation-design/PRACTICAL-TIPS.md) for detailed implementations.

| Scenario                        | Solution                                        |
| ------------------------------- | ----------------------------------------------- |
| Make buttons feel responsive    | Add `transform: scale(0.97)` on `:active`       |
| Element appears from nowhere    | Start from `scale(0.95)`, not `scale(0)`        |
| Element shifts 1px at start/end | Add `will-change: transform` (only once seen)   |
| JS loop moves an element with `transform` | `will-change: transform` up front, not `translateZ(0)` (exception under Optimization Techniques) |
| Hover causes flicker            | Animate child element, not parent               |
| Popover scales from wrong point | Set `transform-origin` to trigger location      |
| SVG part rotates or scales around the wrong point | Transform a wrapping `<g>` with `transform-box: fill-box; transform-origin: center` (Vercel WIG); other pivots and SVG traps → [svg-animation.md](web-animation-design/svg-animation.md) |
| Sequential tooltips feel slow   | Skip delay/animation after first tooltip        |
| Small buttons hard to tap       | 44px hit area via pseudo-element (theme target; WCAG 2.2 AA floor is 24×24 CSS px) |
| Something still feels off       | Add subtle blur (under 20px) to mask it         |
| Hover triggers on mobile        | Use `@media (hover: hover) and (pointer: fine)` |
| Hover card feels inflated       | Cap hover scale at 1.01–1.02, 100–150ms         |
| Removed item leaves a dead gap  | Take it out of flow at once (`popLayout`)       |
| List cascade feels slow         | 30–80ms steps, last item done by ~300ms, or no stagger |

## Easing Decision Flowchart

Is the element entering or exiting the viewport?
├── Yes → ease-out (custom curve: `--ease-out`)
└── No
├── Is it moving/morphing on screen?
│ └── Yes → ease-in-out (custom curve: `--ease-in-out`)
└── Is it a hover change?
├── Yes → ease (bare keyword is fine)
└── Is it constant motion?
├── Yes → linear
└── Default → ease-out (custom curve: `--ease-out`)

## Communicating Motion to Engineers (Briggs)

Designers specifying motion "should just use black and white shapes," get the movement dialed in, and "hand that over like as a video" — a blueprint for the engineer, never a full After Effects redesign of the screen (Briggs, Shape FM ep. 3). The motion study communicates timing and character only.

## Reference Files

Visual effects beyond interface motion, subtle or showy (border beams, shader materials, distortion or wave transitions, particle bursts) and the libraries for them → `ui-fx`; see "Scope: requested effects are exempt" near the top of this file.

- [PRACTICAL-TIPS.md](web-animation-design/PRACTICAL-TIPS.md) - Detailed implementations for common animation scenarios
- [references/animation-at-work.md](web-animation-design/animation-at-work.md) - Fuller verified quotes from Nabors
- [choreography.md](web-animation-design/choreography.md) - Several elements on one event: role casting, together/overlap/sequence, stagger budgets, exits, interruption, timeline deliverable
- [animation-performance.md](web-animation-design/animation-performance.md) - Diagnosing dropped frames: symptom table, property cost tiers, driver/thread model, layers (transform + paint, `translateZ(0)` vs `will-change`), ordered diagnosis, benchmarking method
- [animation-vocabulary.md](web-animation-design/animation-vocabulary.md) - Reverse lookup from a described effect to its precise name
- [motion-audit.md](web-animation-design/motion-audit.md) - Auditing an app's motion: find opportunities, remove unneeded animation, write handoff plans
- [gestures.md](web-animation-design/gestures.md) - Drag/swipe/sheet gesture mechanics on the web
- [scroll-animation.md](web-animation-design/scroll-animation.md) - Scroll reveals, scrubbed animation, parallax, pinned sections: whether, which kind, limits, reduced motion
- [svg-animation.md](web-animation-design/svg-animation.md) - Animating SVG parts: viewBox units, line drawing, pivots (`transform-box`/origin), shakes, path morphs, idle life, reduced motion
- [motion-react.md](web-animation-design/motion-react.md) - Motion for React traps: exits that never fire, stale direction, warped morphs, auto height, pointer-driven motion values
- [motion-diagnosis.md](web-animation-design/motion-diagnosis.md) - One animation: the motion brief interview before building; the symptom → suspect loop when it feels wrong

**Sources**: Emil Kowalski's animations.dev course (primary values and techniques); Rachel Nabors, *Animation at Work* (A Book Apart, 2017) for the perception grounding, pattern taxonomy, and ch. 3/5 craft rules; Derek Briggs (PixelJanitor) via Shape FM for the physical-reference easing school and speed rules; Emil Kowalski's open skills repo (emilkowalski/skills, MIT, 2026-11) for the review method, build order, version-scoped performance rules, and the choreography / performance / vocabulary sub-references; the paid animations.dev installer skills (`@animationsdev/install` v0.2.3, 2026-12, paraphrased) for the scroll, SVG, Motion-for-React, and diagnosis/brief sub-references. Staleness: the 2017 book's perceptual/taxonomic layer is durable; its tooling and browser-feature mentions are dated. Full bibliography (video IDs, URLs, dates): [references/sources.md](web-animation-design/sources.md).

---

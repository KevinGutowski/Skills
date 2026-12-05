# Motion Diagnosis — Decide Before Building, Diagnose After

*Scope: one animation, before and after it exists. Before: interview the person asking for it until a short motion brief has no blanks, or until the answer is to cut it. After: when it feels wrong, find the cause by name before changing anything, then change as little as will remove it. Values (curves, durations, springs) come from the active theme, [web-animation-design](../web-animation-design.md) by default. Several elements answering one event → [choreography.md](choreography.md). Dropped frames → [animation-performance.md](animation-performance.md). A diff or a finished animation to judge → the parent's Review Method. A whole app → [motion-audit.md](motion-audit.md).*

Source: the animations.dev installer skills `motion-brief` and `debug-animation` (Emil Kowalski, `@animationsdev/install` v0.2.3, fetched 2026-12-01), adapted. The installer is paid and unlicensed, so the method is restated here in this library's words; its question wording, brief template, and defaults table are not reproduced.

## Contents

- Part 1: the motion brief
  - Interview rules
  - Recon first
  - Question order
  - The brief
  - When the person stalls
- Part 2: diagnosing an animation that feels wrong
  - The loop
  - Symptom → suspects, in order
  - When nothing matches
  - Reporting

## Part 1: the motion brief

The brief settles motion before any code exists. Reach for it when someone asks how a thing should move, when an agent is about to write motion with no spec, or when one animation has gone through rebuild after rebuild without converging; that last pattern usually means its purpose was never decided, which no code fix supplies. The brief is the deliverable, and building waits until the person confirms it. It is the motion case of the one-question-at-a-time grilling in `design-prototyping` (agents-field-notes, Pocock /grilling), which independently lands on the same first two rules.

### Interview rules

| Rule | Because |
| --- | --- |
| Each turn asks one question and carries the answer you would pick | What gets asked next depends on this answer; a ready proposal can be accepted in one word |
| Ask for decisions only; read the facts (component, trigger, stack, existing tokens) from the repository | Every question about something you could have read costs the person patience |
| Offer the number yourself, from the theme; ask for a feel or a product that does it right | People judge a proposed value ("too slow") far more reliably than they produce one |
| Build each question on what recon turned up | A question about real code gets a real answer, e.g. "The sidebar collapses with a 250ms `width` transition. If collapse is clicked again before it finishes, should it reverse from where it is?" An abstract question gets a guess |

### Recon first

Recon settles five points before the first question, recording each as found or as absent: how reduced motion is handled across the app, if at all; which motion tools are installed; the easing and duration tokens already defined, and how neighboring components use them; what sets the motion off (pointer, key, navigation, incoming data, a drag); and the start and end state. Summarize them in a few lines; the first question comes next.

### Question order

Rows 1 and 2 can end the interview with a cut, and a cut counts as success. An agent left alone almost never proposes "don't animate this," so the order puts that answer first. A cut is recorded with its reason and ends the questions; something that failed frequency or purpose gets no softened variant.

| # | Decide | Notes |
| --- | --- | --- |
| 1 | Frequency: how often one person sees it | Any keyboard trigger, or 100+/day: cut. Tens/day: reduce. Tiers: the parent's "The Frequency". |
| 2 | Purpose: what the motion says that the static change does not | The answer has to be one of the purpose-gate words in the parent's "When to Animate"; no fit, cut. |
| 3 | Which properties actually differ between the two states | The property list is the diff between the states as the person describes each; `transition: all` rarely survives it, and the diff is often shorter than first assumed. |
| 4 | Origin and direction | Anchored at the trigger or centered; whether the exit retraces the entrance; which way counts as forward. |
| 5 | What happens mid-flight | Re-triggered or reversed halfway through. Settles the tool: motion that can be caught partway needs one that retargets (transition, spring), not keyframes, which restart. |
| 6 | Personality, by reference | A product the person admires can be stepped through frame by frame. If they name none, give them a choice between restrained-and-quick and loose-with-slight-overshoot, not an open prompt. |
| 7 | Easing and duration, as one pair | Pick the curve, then fit the duration to it: steep curves tolerate longer clocks, weak ones do not. |
| 8 | Reduced motion | What remains when movement goes, per the parent's Reduced Motion Guidelines. |
| 9 | Scale and load | Skip unless recon turned up lists, drags, filters, or blur. Then ask how it holds up with hundreds of items instead of a handful, mid-range phone hardware, and data that has not arrived yet. |

### The brief

The brief is the question table filled in: one answer per row, plus the trigger from recon and three entries the table does not ask for. Those are the **verdict** (animate or cut), the **route** (transition, `@starting-style`, spring, or layout animation, per the parent's Build Order and Tool Ladder), and the **open risk** paired with the check that would settle it. Rows with a required shape: frequency states why its tier allows motion; purpose fits in one sentence; properties are written from → to for enter and for exit (an exit that is the entrance reversed can just say so); easing and duration are theme values; mid-flight covers both re-firing and reversing; reduced motion names what is left.

Only a blank-free brief ends the interview. Neither the person seeming content nor your own readiness to build counts. Present it and wait for a yes; no code or diff before that. When an agent will build it, hand the brief over in the shape of the parent's "Motion Specification for AI Builds". When several elements move on the event, each brief becomes a row in the [choreography timeline](choreography.md#deliverable-the-timeline).

### When the person stalls

**"Just make it nice" returns the decision to you, so return a choice, not another question.** Name two options with their feel in a clause each, put yours first, and justify it from something the person has already said. No pick after that: use the theme default, label the entry **assumed**, and continue. The reason is that a written assumption can be reopened later, while a question never asked silently turns into a default nobody chose.

## Part 2: diagnosing an animation that feels wrong

Diagnosis ends in a named cause and the smallest change that removes it. Unaimed tweaks yield a different animation rather than a better one, and leave no trace of which edit mattered.

### The loop

1. **Reproduce on the target.** Match the device, refresh rate, and load of the complaint; for a phone, open the dev server on the phone over the local network instead of judging on a laptop. Refresh rate cuts both ways: 60Hz can hide roughness that 120Hz exposes ([gestures.md](gestures.md)), while the source reports opacity crossfades going rough at 60Hz and clean at 120Hz. Test at the rate it ships on.
2. **Watch it slowed.** DevTools Animations panel at 25% or 10%, stepping, or a recording scrubbed frame by frame. This step finds the most: late fades, scaling from the wrong point, and two states that never fuse into one object all hide at full speed.
3. **Look up the symptom** in the table below; take its suspects in order.
4. **Change one thing per recording, easing before duration.** The right duration is a function of the curve, so a clock tuned on a curve about to change is wasted.
5. **Sign off at full speed, and again a day later.** Full speed is what ships ([PRACTICAL-TIPS.md](PRACTICAL-TIPS.md), Take Breaks).

No recording available: label the diagnosis as read from code, still give one suspected cause per symptom, and hand over a sequence rather than a batch of simultaneous edits: easing → re-check → duration → anything else.

### Symptom → suspects, in order

This table orders the suspects. Fixes and values stay with their owners.

| They say | Check, in this order | Where the fix lives |
| --- | --- | --- |
| "Slow", "sluggish" | `ease-in` anywhere on UI · a bare keyword curve on an entrance, exit, or move: no duration rescues it · product UI past ~300ms, except the parent's stated cases: an edge-attached drawer or sheet up to 500ms on its steep curve, a toast at 400ms, and a steep curve that arrives early (Briggs's soft-close set), where you judge perceived time, not the clock · a keyboard-driven or 100+/day action: remove the motion rather than retune it · a delay ahead of an interactive response | Parent: Easing Blueprint, Duration Guidelines (exceptions and perceived duration), The Frequency |
| "Robotic", "flat", "lifeless" | `linear` where speed should not be constant · a curve that is not steep enough (suspect it before the duration) · a tween standing in for a spring, on a drag release or a morph meant to feel alive; a spring that already feels odd usually wants more damping (source's rule of thumb) · every item staggered by the same step | Parent: Easing Blueprint, Spring Animations; [choreography.md](choreography.md) |
| "Cheap", "off", can't say why | starting at `scale(0)`, or fading in with no transform at all · `transform-origin` in the wrong place (obvious once slowed) · parts of one component on separate clocks · an exit that does not retrace the entrance, or is not shorter and plainer than it · motion out of character for the product · last: a crossfade that still shows two objects once curve and duration are right, where a small blur bridges it | [PRACTICAL-TIPS.md](PRACTICAL-TIPS.md); [choreography.md](choreography.md); parent: Paired Elements Rule |
| "Janky", "stutters", "drops frames" | Diagnose in the performance member, not here | [animation-performance.md](animation-performance.md): Symptom → first move, Diagnosis order |
| "Jumps", "snaps", "shifts" | end state flashes for a frame before the animation: the hidden start values land after first paint, so set them in CSS or `@starting-style` (with `backwards` fill on delayed items) · exit skipped: the content changed under the same `key` (or none), or the conditional wraps the presence component when the presence component should wrap the conditional · wrong item leaves a list: index keys · jumps on rapid re-trigger: keyframes start over from zero · height snaps: content changing under an `auto` height does not tween, in CSS or in Motion (Motion does tween from a number to `auto`); animate to a measured height, read from an inner wrapper that holds the padding (reading the animated element returns its own in-flight height) · 1px shift at start or end: `will-change: transform`, once seen | Parent: Interruptibility, Build Order; [choreography.md](choreography.md): Interruption checks, Implementation notes; [PRACTICAL-TIPS.md](PRACTICAL-TIPS.md); exit and height fixes in Motion: [motion-react.md](motion-react.md) |
| "Fires when it shouldn't", "flickers" | hover stuck after a tap on a phone: `:hover` not gated · a hover that oscillates: its transform carries the element away from the pointer, which ends the hover · a row of tooltips each animating as the pointer runs along it · an intro or reveal that plays again whenever it re-enters the viewport or the reader navigates back | [PRACTICAL-TIPS.md](PRACTICAL-TIPS.md): Fix Hover Flicker, Disable Hover on Touch Devices, Skip Animation on Subsequent Tooltips; reveals fire once |

### When nothing matches

The build most likely matches its spec and the spec is what is wrong, so re-derive the spec top-down: the animate-or-cut call (frequency, purpose), then the easing family for this kind of motion, then a duration fitted to that curve and to the element's size and travel. A working reference outranks first principles: when another product gets it right, put a recording of theirs next to yours and scrub the two together. Blur across a crossfade stays the last resort, because it hides what a better curve would have fixed.

### Reporting

Report each symptom as cause → change → result. The result is one of: **fixed** (seen in the before recording and not in the after, same device and speed), **not observed** under the stated conditions, or **unverified** (judged from code, no recording). Never a bare "looks fine now".

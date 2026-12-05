# animations.dev installer skills source mining — 2026-12

Source: `npx @animationsdev/install` (npm `@animationsdev/install` v0.2.3, author Emil Kowalski, license `UNLICENSED`). The CLI ships no skill content. It asks `animations.dev/api/install` for a per-member manifest, which needs a course member's install token, and writes the files into each detected agent's skills folder. The manifest was fetched once over HTTPS on 2026-12-01 and unpacked to a scratch directory outside the repo. The installer was not run, so nothing was written to any agent's skills folder. The token is not recorded anywhere in this repo.

Ticket: "please fold these skills in". This is paid course material and the repository is public. Every fold paraphrases in this library's words. No skill body, template, or recipe code was copied. No quotes from the paid text ship, except one four-word fragment in `design-prototyping` (methods), verified with `scripts/verify_quotes.py`. The library already carried the course (sweep 2026-06, `docs/mining-ledger.md`) and Kowalski's open MIT skills (`docs/emilkowalski-skills-source-mining-2026-11.md`, read at `715c180`). So this pass covers deltas only, diffed against the open repo at `cdc447a` (2026-11-29). No new top-level skill was created and no skill description changed.

## Manifest and coverage

The manifest has 15 skills and 24 files, all read in full. "Open" means a skill with the same name in the MIT repo.

| Skill (files) | Open counterpart | Density | Decision |
| --- | --- | --- | --- |
| `animate` (SKILL) | Rewritten (similarity 0.28) | Low | About 90% already local. Delta: CSS enter/exit on Radix and Base UI, larger surfaces entering near 0.98 → PRACTICAL-TIPS. |
| `animate` (css-techniques) | None | Medium | Overlaps `css-animations`; mechanics only. |
| `animate` (svg-animation) | None | High, nearly all new | New member `svg-animation`. |
| `animate` (framer-motion) | None | Low | Mostly duplicates `motion-react`. Took two items: reduced-motion gating of `layout`, and radius/shadow distortion (narrowed). |
| `css-animations` (SKILL, RECIPES) | None | Medium | PRACTICAL-TIPS "Transitions and Keyframes (CSS mechanics)"; recipe lessons → `design-craft` (emil-kowalski/css-techniques). |
| `motion-react` (SKILL, RECIPES) | None | High for traps and debugging | New member `motion-react`. Basics left to the vendored `motion` skill. |
| `pick-ui-library` | Different list (0.07) | Medium | `frontend-design` (ui-library-picks): the course's list as a separate school, an animation-library section, and the weigh-the-dependency rule. |
| `animation-accessibility` (SKILL, SNIPPETS) | None | Medium | Moving-media gating → `web-design` (web-accessibility) Rich media. The `MotionConfig` coverage and the SSR hook trap → the parent's Reduced Motion Guidelines. Smooth scroll → `scroll-animation`. |
| `animation-performance` | Updated (0.51) | Low | Five small deltas → `animation-performance`. Its stale claims were not carried (see Conflicts). |
| `scroll-animations` | None | High | New member `scroll-animation`. |
| `gesture-ui` | Rewritten from `gestures` | Medium | Hold-to-confirm construction, reduced-motion branches, Motion's `touch-action` override, Base UI Drawer attributes → `gestures`. |
| `review-animations` (SKILL, STANDARDS) | Updated | Low–medium | "Not findings" list → `motion-audit`; three flag triggers → the parent's Review Method. |
| `improve-animations` (SKILL, AUDIT, PLAN-TEMPLATE) | Updated | Medium | Completion rule, shared-token ranking, consumer check, severity moves, per-category signals, three plan rules → `motion-audit`. Template not copied. |
| `find-animation-opportunities` | Updated (0.28) | Medium | Press-feedback exception, stricter tens-per-day rule, no partial credit, new seams → `motion-audit`. Intro-replay rule → `choreography`. |
| `animation-vocabulary` | Updated (0.35) | Medium | About 25 terms, four close pairs, and a "name it, don't fix it" rule → `animation-vocabulary`. |
| `debug-animation` | None | High | New member `motion-diagnosis`, part 2 (diagnosis loop, symptom → suspects with owner pointers). |
| `motion-brief` | None | High | `motion-diagnosis`, part 1 (brief interview). A pointer from methods' storyboard section leads there. |
| `prototype` (SKILL, PICKER) | Same (0.87 / 0.98) | Low | Four deltas → `design-prototyping` (methods). The PICKER copy is behind open HEAD; skipped. |

## Fold map

- **`web-design` (web-animation-design)**
  - New members: `scroll-animation`, `svg-animation`, `motion-react`, `motion-diagnosis`.
  - Changed members: PRACTICAL-TIPS, animation-performance, gestures, motion-audit, animation-vocabulary, choreography.
  - Parent reference:
    - Three Review Method triggers and a "do not flag" pointer.
    - A diagnosis pointer.
    - The installer's modal stance.
    - A scroll pointer in Build Order.
    - The `MotionConfig` bullet rewritten from the 14.14.0 source, plus a reduced-motion opt-out line.
    - A brief pointer in the AI-spec section.
    - Links to the new members.
- **`web-design` (web-accessibility)**: video, GIF, and loop gating under reduced motion.
- **`design-craft` (emil-kowalski/css-techniques)**: card hover reveal, text reveals, translate-percent and uniform-height stack traps, 3D depth and coin flip, hold-to-delete overlay, the `inset(100%)` trap.
- **`frontend-design` (ui-library-picks)**: the course's list, animation libraries, rule 7, and the drawer row moved to Base UI Drawer. `frontend-design` (svg-illustration) gets one routing line.
- **`design-prototyping` (methods)**:
  - worst-case content in every variant
  - a reduced-motion treatment per variant
  - nothing animating on the stage
  - tune the pick live
  - a pointer to the motion brief
- **Routers**:
  - `web-design` SKILL second-hop list
  - `motion` boundary line
  - `interface-review` hand-off line
  - README rows
  - sources files in `web-design`, `frontend-design`, and `design-craft`
  - `web-design` coverage gaps

## Corrections and conflicts

- **The paid set is staler than local on performance.**
  - It says Motion's `x`/`y`/`scale` are never hardware-accelerated. Local keeps the 14.2 version scope.
  - It calls `filter`, `clip-path`, and `background-color` composite-only. Local keeps the narrower tier.
  - It says JS-driven animation is always on the main thread. Local keeps the version-scoped WAAPI rule.
  - It says `useScroll` is always on the main thread. Motion 14.14.0 runs an array-range `useTransform` bound to `opacity`, `transform`, `clipPath`, or `filter` on a native scroll timeline (read in source).
- **Modal duration.** The installer's standards keep modals at 200–300ms, which agrees with this theme. Its brief-defaults table says 200–500ms, so the source contradicts itself; the table was not carried.
- **Motion claims checked in the 14.14.0 source.**
  - Radius correction is not px-only, and layout distortion of `box-shadow` is narrowed.
  - A plain `transformOrigin` in `style` on an SVG part is overwritten (`buildSVGAttrs` and `useSVGProps`). The installer's claim stands.
  - `useReducedMotion` reads the preference once, at mount.
  - `MotionConfig` defaults to `"never"`.
- **Two-argument `useTransform`.** The vendored `motion` kit calls it deprecated; the 14.14.0 types do not tag it. `motion-react` follows the kit. The `design-craft` (emil-kowalski/interaction-and-performance) example was left as is.
- **Schools kept apart, not blended.**
  - Hover duration: 150–200ms in `css-animations` vs 100–150ms here.
  - Hold-to-confirm: 1.5s in the course vs 2s in the open skill and `design-craft`.
  - Icon swap: `wait` in the course vs a `popLayout` crossfade in `design-craft`.
  - Primitives: Radix and Vaul in the course vs Base UI and Base UI Drawer in the open skill at `cdc447a`. The installed choice wins.
  - Reveal stagger: 80–120ms in the installer vs choreography's 100–150ms marketing row. Choreography governs.
  - Pinned length: two to three viewport heights in the installer vs 100–150vh per beat in `ui-fx`.
- **Rules kept local.**
  - Entry scale: the source allows 0.5–0.97. Local keeps 0.95, with 0.98 for large surfaces.
  - Letter-split text reveals: scoped to words or lines, per `ui-fx`.
  - Press feedback is a scoped exception to the strict frequency tier; Briggs's instant-button school is noted beside it.
- **Source errors corrected against MDN or the specs.**
  - Zero-length lines with `round` or `square` caps draw a dot.
  - `contain` has no effect on SVG children.
  - An `inset(100%)` reveal shows nothing until halfway.

## Parked or skipped

- Prompt scaffolding: "Initial Response" blocks, personas, invocation variants, subagent counts, plan and brief templates, the "quote the glossary verbatim" rule.
- All recipe code: toast, orbit, multi-step, popover, trash, cursor follower, App Store card, snippet hooks. These are described as behavior.
- The AnimatePresence fast-switch bug and its advice to pin 11.0.10. Unverified, and the advice amounts to a downgrade.
- Dynamic Island per-state bounce values. Specific to one build.
- The Tailwind v4 hover-gating claim. Narrowed to "applies on hover-capable devices" and not otherwise relied on.
- "Skip parallax on mobile." Softened to "consider it, and check on a device" because it is single-source.
- A `useTransform` rewrite in `design-craft` (emil-kowalski/interaction-and-performance). Not a defect at 14.14.0.

## Verification

- **Quotes:** one new four-word fragment (methods) and one existing quote (motion-audit), both OK with `verify_quotes.py`.
- **Copy check:** word n-gram overlap scans against the paid text by the folding agents and by a fresh reader. Flagged runs were rewritten.
- **Browser runs:** five claims were run in headless Chromium 159, recorded in the gestures, web-accessibility, and animation-performance folds:
  - An `!important` stylesheet `touch-action` beats the inline value.
  - A paused loop with a negative delay holds its frame.
  - `<picture>` loads only the still under reduced motion.
  - The transition on the entered state is the one that runs.
  - `clip-path: inset(round)` clips the element's shadow and outline.
- **Not run in a browser at first:** the SVG mechanics (read on MDN and in the specs) and every Motion claim (read in the 14.14.0 source).
- **QA follow-up (2026-12-01): every browser-testable claim the fold added was run.** QA ran two scroll claims in Chromium and both were wrong:
  - a negative `rootMargin` trigger can never reveal page-end content;
  - the `useScroll` native-timeline rule ignored offset and binding conditions.
  The whole class was then run in headless Chromium 159, using Motion 14.14.0 and React 19 for the Motion claims:
  - **CSS/SVG files:** 2 wrong, 4 imprecise.
  - **Motion for React files:** 5 wrong, 11 imprecise. Among them: a keyless lone presence child does exit; the `popLayout` jump comes from an un-forwarded ref, not a static container; `MotionConfig` reads the preference once, at mount.
  - **Scroll, performance, and gestures files:** the two QA claims, plus scrubbed easing (it does not make a CSS scroll timeline lag), and several imprecise ones.
  All were fixed in place. The same page-end bug was also fixed in an older `design-craft` (emil-kowalski/css-techniques) recipe.
  New fixtures: `web-design/examples/scroll-check` and `svg-css-check`. Each reads its recipes from the docs and runs in Chromium 159, Firefox 159 and WebKit 27.2 (third QA round, 2026-12-05). Mutating a recipe in a scratch copy fails them. The third round also found engine differences, now stated in `svg-animation.md`: WebKit has no CSS `d` morph (gated on `CSS.supports`, with a fallback), and Firefox fills the open-path corner. It widened the CSS claims that agreed in all three engines.
  Fourth QA round (2026-12-05): the scroll guide now observes a stationary wrapper (a translated link in a clipped footer never revealed when observed directly) and keeps Motion's native-timeline input range ascending (a descending `[1, 0]` throws in all three engines). The card-ring rule is read from the doc. Both checks fail rather than skip when engines are named and Playwright is missing.
  Fifth QA round (2026-12-05): Motion's native scroll mapping is narrowed to the safe form, verified in all three engines: an input range inside `[0, 1]`, ascending, with one easing per segment. A single `ease` moves intermediate stops, and a range outside `[0, 1]` throws. The scroll check also fails when the row's `threshold` and `useInView` `amount` disagree.
  Seventh QA round (2026-12-05): a reveal must not hide keyboard focus. A `:focus-within` override with no transition shows a tabbed-to control at once in all three engines, and the scroll check has a Tab case with a negative control.
- **Validators:** `validate_all`, `check_xrefs`, `check_reference_hygiene`, `check_vercel_overhaul`, `check_vercel_routing_probes`, `check_routing_probe_fixtures`, `check_skill_smoke_tests`, `check_application_fixtures`, the `interface-review` and `browser-verification` unit tests, and `git diff --check`.
- **Routing probes:** not run, because no description changed. The new members are reached through the `web-design` body's second-hop list.

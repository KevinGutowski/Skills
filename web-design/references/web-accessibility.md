# Web Accessibility

*Scope: Accessible-web practice — semantic HTML first, keyboard/focus, contrast, testing. Use for building or auditing accessible sites. Apple → apple-design; type → web-typography; error copy → ux-writing; disabled-participant research → user-research. Triggers: web accessibility, WCAG, a11y audit, screen reader, keyboard navigation, ARIA, alt text, focus management.*

**Sources:** [references/sources.md](web-accessibility/sources.md) — Kalbag's Accessibility for Everyone + Writing Is Designing ch. 5 + Practical UI/Refactoring UI.

The durable practice layer for accessible websites. Standards-era warning up front: Kalbag wrote against **WCAG 2.0**; current is **WCAG 2.2** (2.x success criteria are additive, so her criteria still hold) and EAA enforcement began June 2025 — **verify every standards, tooling, or legal specific against current WAI/MDN docs** (see Staleness appendix). Extended passages: [references/source-extracts.md](web-accessibility/source-extracts.md).

## Contents

- 1. Framing: universal, not bolted-on
- 2. Assistive-technology discipline
- 3. Priority order (the lesson, not the mechanics)
- 4. Keyboard & focus mechanics
- 5. Contrast nuance (+ 5b. Contrast metrics & compliance tactics)
- 6. Forms & errors
- Stacked toasts and timers
- 7. Writing accessibly (Writing Is Designing, ch. 5)
- 8. Rich media
- 9. The testing program (layered, in order)
- 10. Org layer
- Checklist
- Staleness appendix
- Relationship to other skills

## 1. Framing: universal, not bolted-on

- Ron Mace (architect, wheelchair user): "Universal design is the design of products and environments to be **usable by all people, to the greatest extent possible, without the need for adaptation or specialized design**." Accessible design adds the wheelchair ramp on the far side of the building; universal design builds combined ramp-stairs no one has to go out of their way to choose.
- The web translation: a text-resize button is accessible design — "yet another element crowding a page layout, and people have to go out of their way to find it" (Kalbag's NYT example). The universal move is **making all the body text bigger** (her counter-example: New Republic's 20px default, "instantly more inviting"). Build the inclusive default, not the bolt-on.
- The culture goal: "My one wish for the web is that **people consider accessibility in the same way they think about web performance**" — mentioned in every blog post about a new technique, not a separate workstream.
- **Context and environment are impairments too**: bright sunlight, one-handed phone use, slow connections. And don't infer context from device — BBDO found **64% of users browse the web on mobile while at home** on their sofas and Wi-Fi; "on the go" is a fiction.
- **Design for anyone, not an abstract everyone** (Sten): treat permanent, temporary, and situational limits as one continuum. Captions help deaf users and anyone watching without audio; contrast helps low-vision users and anyone in bright light; large targets help motor impairments and one-handed distracted use. Start with concrete human situations, not a mythical average user.
- **Run the situational quick checks:** one-handed/thumb-only use; bright and dark environment; no audio; tired or stressed reading; first-time use; distracted task completion. For interactions, ask whether the next action and its result are obvious without full attention.
- The analytics caveat: "**There are no user agent strings for these assistive technologies**, leaving us with no idea of how many people are accessing the web with assistive hardware or software." You cannot measure your way out — build for the unknown and test widely.

## 2. Assistive-technology discipline

- Léonie Watson's warning (via Kalbag): designers "often **conflate a particular assistive technology with a particular disability** — for example, assuming that everyone using a screen reader is blind." Screen readers serve dyslexic, low-vision, and cognitively fatigued users too; magnifier users often run them alongside.
- Method consequence: **separate user requirements (user analysis) from technology needs (workflow analysis)**. The AT is part of the research, not a proxy for the person.
- Don't generalize from one user: "What works for one person might not work for everyone with that disability or for people with other disabilities."

## 3. Priority order (the lesson, not the mechanics)

1. **Semantic HTML first.** "**Well-structured HTML is the secret weapon of web accessibility.**" Browsers map correct markup to the OS accessibility layer for free — headings, landmarks, `button`, `label`, lists.
2. **Keep structure and style separate.** Heading levels by document outline, never by font size; if it looks like a button, it is a `<button>`, and if it goes somewhere it is an `<a href>` — a click handler that calls the router loses Cmd/Ctrl-click, middle-click, and copy-link. Making `div`s/`span`s interactive "create[s] confusion for those using screen readers and keyboard navigation."
3. **ARIA last.** "ARIA should never be used to replace well-structured HTML. **It should be your last resort.**" ARIA only touches the accessibility layer — no styles, no behaviors — and "won't make an unusable website more accessible." When unsure, follow W3C's Using ARIA in HTML (verify current edition).

The same robustness argument covers view state (Vercel, Web Interface Guidelines): filters, the selected tab, pagination, and an expanded panel belong in the URL (query params), so reload, Back, and a shared link restore what the person was looking at. Component-only state for a view someone would bookmark is the defect; ephemeral state (a hover, an open tooltip) stays local.

## 4. Keyboard & focus mechanics

- **Make skip links visible.** "Screen reader users rarely use skip links because screen readers have more sophisticated navigation to skip to content." Hiding them for everyone-but-screen-readers "**excludes the people who may benefit the most** from skip links — sighted people using keyboard navigation." Best option: "**make the skip links visible to all users so that all users benefit**."
- **Keyboard focus ≠ visual focus.** Kalbag's era-bug: following a skip link scrolled the view but left keyboard focus on the nav, making skip links "utterly useless… they're not actually skipping at all." The durable fix (Scott Vinkle): **`tabindex="-1"` on the skip-link target** — removed from the tab order, but able to receive programmatic focus. Same pattern for moving focus into dialogs, error summaries, and SPA route changes.
- **Never reorder the tab index** with positive `tabindex` values: Tab honors it, cursor/virtual navigation ignores it — "altering the tab index is generally not advisable." Fix the source order instead. `tabindex="0"` only for genuinely interactive custom elements.
- **Never remove focus styles** ("Just go put them back now") — replace browser defaults with branded focus *and* hover styles if you must, but keyboard users navigate by them. Style **`:focus-visible`, not `:focus`** (Krehel, Interfaces Cheat Sheet): the ring then appears for keyboard focus and stays out of the way on mouse clicks. `outline: none` without a replacement is never acceptable.
- **Icon-only controls and hidden-but-focusable traps.** Give a button that only has an icon a descriptive `aria-label`. Never put `aria-hidden="true"` on anything that can receive focus — the keyboard lands on a stop the screen reader can't name (Krehel).
- **Native controls carry behavior; ARIA does not.** WAI's Authoring Practices Guide notes that browsers provide keyboard behavior for native HTML controls, while custom ARIA widgets must implement it. Start with the native element. If a composite widget is genuinely necessary, follow its APG pattern: Tab enters/leaves the composite; arrow keys move within it; keep one item in the tab sequence and manage the active descendant or roving `tabindex` deliberately.
- **Before removing a focused row** (Karasakal), locate the equivalent control on the next surviving row, then the previous one, then the empty view's heading or action. Move focus before removal when possible. If the successor needs rendering, retain its ID and focus it on mount. Test the last row, bulk deletion and a failed optimistic removal. Avoid stealing focus back on rollback if the person moved on.
- **Scope shortcuts to the active surface.** Keep list commands out of typing, composition and nested widgets. A held key may keep moving the selection, but holding Archive should act once. For shortcuts made solely of printable characters, [WCAG 2.1.4](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html) calls for a way to disable them, remap them to include a non-printable key, or activate them only while the relevant component has focus.
- **Hover-revealed popups are extras, never the only route** (Base UI docs, 2026). A tooltip is a visual label for sighted mouse and keyboard users: it is unavailable on touch and unreliable for screen readers, so a trigger with no accessible name of its own (an icon-only button) still needs an `aria-label` that matches the tooltip. Leave a trigger with a visible text label alone: an `aria-label` carrying the tooltip's description would override that label and fail WCAG 2.5.3 Label in Name. Anything a user must know goes in inline text or a popover. Decide by the trigger's purpose: if it exists to open the popup (an info icon), it is a popover; if it does something else, the hint is a tooltip. The same holds for context menus (every action also has a visible control) and link preview cards (nothing in the preview that the destination lacks).
- **A button that disables itself while loading must keep focus.** A natively `disabled` button drops out of the tab order and strands the keyboard user. Keep it focusable (`aria-disabled`, or the component library's focusable-when-disabled option) and ignore activation while busy. Keep the control and its width stable across pending, success and retry. Try a fast response, a rejection and repeated activation from the keyboard. Check that the control still has a meaningful name while its visible label is replaced.
- **Current focus floor:** WCAG 2.2 AA requires visible focus and that author-created content does not entirely obscure the focused component. Focus Appearance's simplest strong treatment—an indicator with area equivalent to a 2 CSS px perimeter and 3:1 change contrast—is AAA, not the AA baseline. Treat it as a robust design target, not a false AA compliance claim.
- **Current pointer-target floor:** WCAG 2.2 AA Target Size (Minimum) is `24×24 CSS px`, with defined spacing, inline, equivalent-control, and user-agent exceptions. Larger product targets may be preferable, but `40` or `44` px is a design-system/platform target, not the WCAG 2.2 AA minimum. Krehel's product rule, labeled as such: aim for `44×44` on touch screens and `40×40` on desktop where possible, and **hit areas must never overlap** — an enlarged target that steals its neighbor's clicks is worse than a small one.
- **Every drag has a single-pointer alternative** (WCAG 2.2 SC 2.5.7 Dragging Movements, AA). Reorder, resize, slider, and drag-to-select need buttons, a menu, or tap-to-pick-then-tap-to-place, unless dragging is essential. Keyboard operation is a separate requirement (2.1.1); a keyboard path alone does not satisfy 2.5.7 for touch and head-pointer users.
- **Help stays in the same place** (WCAG 2.2 SC 3.2.6 Consistent Help, A). Contact details, a help link, a chat widget, or self-help repeated across pages keep the same relative order on each page.
- **Modal dialogs follow the APG pattern.** On open, focus moves inside (to the first focusable element, or to the content when it starts with long text). Tab and Shift+Tab stay inside while it is open, Escape closes it, and on close focus returns to the control that opened it, or to the next logical element if that control is gone. Native `<dialog>` with `showModal()` handles containment and Escape; verify where focus lands on close rather than assuming it (WAI-ARIA APG, Dialog (Modal) pattern).

## 5. Contrast nuance

- High contrast is the default aim, but **too-high contrast harms too**: "if the contrast between text and background is too high, the text can appear to dance on screen. … **People with SSS find that high-contrast text appears to shimmer or wobble on the screen**" (scotopic sensitivity syndrome). Near-black on near-white usually beats pure #000-on-#fff.
- **Big or bold type buys contrast headroom**: size and weight "will do some of the work of distinguishing text from background," freeing slightly lower-contrast palettes.
- **Grayscale check** (Geri Coady, via Kalbag): work in or convert to grayscale to verify text survives without hue — also catches color-only meaning. Ratio math, bands, and APCA → `apple-design` (apple-visual-accessibility) §contrast and [`web-typography`](web-typography.md).

### 5b. Contrast metrics & compliance tactics

(Adham Dannaway, *Practical UI* 2nd ed., 2024; Wathan & Schoger, *Refactoring UI*.)

- **APCA thresholds** (WCAG 3 draft; signed Lc scores, not ratios — "Smaller and thinner text gets a lower score"). Dannaway's table:

  | Lc | Minimum for |
  | --- | --- |
  | 90 | "Preferred for body text (14px regular and above)" |
  | 75 | "Minimum for body text (18px regular and above)" |
  | 60 | "Minimum for other text (24px regular or 16px bold and above)" |
  | 45 | "Minimum for large text (36px regular or 24px bold and above) and interface elements" |
  | 30 | "Absolute minimum for text like form field placeholder text and disabled button text" |
  | 15 | "Minimum for non-text elements" |

- **Polarity matters in APCA** — swapping foreground and background changes the score: "white text on a blue background passes, while blue text on a white background doesn't." WCAG 2 treats both the same, and "WCAG 2 contrast requirements don't work well for interfaces with dark backgrounds."
- **Adoption rule:** personal projects — use APCA. "For commercial projects, where accessibility compliance is a requirement, it's safest to stick with WCAG 2 until WCAG 3 is released" — and try to pass both.
- **Flip the contrast** (RUI) — when white-on-color needs a background so dark it hijacks hierarchy, invert: "Instead of using light text on a dark colored background, use dark colored text on a light colored background." The color still supports the text but "doesn't interfere as much with other actions on the page" — compliance without promoting every labeled element to primary.
- **Colored-on-colored text** (RUI): adjusting only lightness drags secondary text toward pure white before it passes. RUI's HSL-era tactic: "rotate the hue towards a brighter color, like cyan, magenta, or yellow." The durable intent — perceived brightness varies by hue, so a small hue shift buys contrast without washing out; in OKLCH you can also just raise L honestly. Mechanics → [`oklch-skill`](oklch-skill.md) (accessibility-contrast.md, plus its Palette Roles & State Layers section, which bakes per-role contrast floors into the palette itself).

## 6. Forms & errors

- Format conversion is the developer's job: "that's not a user error—**that's the site developers' fault**. Formatting the content of an input field should not be a burden placed on the user; **the burden should be on the developers to convert user input into the necessary format**." Strip spaces from card numbers; accept varied phone and date formats, resolving ambiguous dates with the person ([form-design.md](form-design.md) §2). Then give reassuring feedback on the product's chosen validation timing (submit, blur, or as-you-type), not on the first keystroke. As-you-type feedback is for fields built for it (password rules, username availability, character limits) and for re-checking a field that already shows an error ([form-design.md](form-design.md) §3).
- **"(required)" in the label, not an asterisk** — the asterisk is a convention only seasoned form-fillers know; the word works "for sighted or screen reader users… or for first-time web users." (Pair every input with a `label for=`/`id` — structural, not just visual.)
- **Status messages carry their context** (WCAG 2.2 SC 4.1.3 Status Messages requires that status changes be programmatically determinable, usually through a live region, without moving focus). Good practice beyond the criterion: a badge or count that changes announces one meaningful message ("3 items in cart"), not a bare number. Use one live region for the update rather than making every badge a competing live region.
- **Dynamic alerts via `aria-live`**: `polite` for most updates (announced at the next graceful interval), `assertive` only for errors/alerts relevant to the user's current action — it's obtrusive. The role shorthands map the same way: `role="status"` announces routine updates ("Copied", "Saved"); save `role="alert"` for urgent errors (Krehel).
- **The submit-error chain** (Krehel, corroborating Dannaway's enable-and-validate rule in `form-design`): keep the submit button enabled until the request actually starts; check for errors on submit; mark each failing field `aria-invalid="true"`; connect its message with `aria-describedby`; then **move focus to the first invalid field**. Without the focus move, a keyboard or screen-reader user submits into silence. On a long form with an error summary, GOV.UK's school moves focus to the summary instead, each item linking to its field (schools: [form-design.md](form-design.md) §3).
- **Authentication and repeated entry** (WCAG 2.2 SC 3.3.8 Accessible Authentication (Minimum), AA, and 3.3.7 Redundant Entry, A) are form-level rules; the mechanics live in [form-design.md](form-design.md) §1–2.
- The error copy itself (tone, blame, what-now) → `ux-writing` (error-messages).

## Stacked toasts and timers

When a stack conceals queued messages (Karasakal), start a message's timer when it becomes readable. Pause the timer when a newer toast covers it, during hover or focus within the stack, and while the tab is hidden. Resume the remaining time when those conditions clear. Keep concealed actions out of the tab sequence and provide a way to reach visible actions without moving focus on arrival. Test a burst of three messages while reading the first. If a focused toast is dismissed, move focus to the next available action or back to the previous task. Update a pending message in place and announce its outcome. Keep actionable failures available until resolved or dismissed. See `interface-review` (behaviour-traps) for timer checks and `ux-writing` (error-messages) for wording.

## 7. Writing accessibly (Writing Is Designing, ch. 5)

- **Write chronologically, not spatially**: screen readers read instructions to people who can't see spatial relationships. Not "Click the OK button below to continue" but "**Next, select OK to continue.**" Not "Go to top" but "Go to beginning."
- **Critical info before the action point.** Screen readers parse top-to-bottom, left-to-right: anything required to act or decide (password rules, fees, conditions) must appear **before** the button or field it governs — a hint below the password field "won't help someone using a screen reader who hasn't made it there yet."
- **Device-agnostic verbs**: not click/tap/press/see but **choose/select/view** — users may be on voice or adaptive devices. Exception: when teaching a gesture itself ("Pinch to zoom out").
- **Screen-reader pacing**: sighted readers average 2–5 words/sec; "**Screen-reader users can comprehend text being read at an average of 35 syllables per second**" — so "don't be afraid to sacrifice brevity for clarity" when context helps. Still structure for skimming: headers, short paragraphs.
- **Color and icon meaning varies culturally**: PlayStation's ✕ means "no/wrong" (batsu) and ◯ "yes" (maru) in Japan — reversed for most Western players. Don't let a glyph or color carry meaning alone or globally.
- **Inclusive language**: "**Don't ask for 'preferred' pronouns. They are a statement of fact, not a request.**" Ask pronouns separately from gender (if you need either at all); keep them editable; use singular *they* in interface copy.

## 8. Rich media

- **Transcripts are the cheap universal alternative**: they serve deaf users, skimmers, search engines, slow connections, and translators. Publish as plain well-structured HTML with headings and links. **Clean verbatim** (irrelevant noises removed) vs **true verbatim** (every um/er — costlier, more human): choose per content; "[Jessica coughs]" rarely aids understanding, but hesitations can.
- Include relevant non-speech information in brackets, script-style, with speakers named.
- **Captions**: WebVTT (`.vtt`) files work for HTML video and YouTube/Vimeo — timestamps, ≤2 lines, break at phrase boundaries (watch TV captions for the craft). Don't trust auto-captioning unedited.
- **Custom media controls** (Karasakal). Keep a usable player while enhancements load. Tie progress to playback time and distinguish the hover preview from the actual playhead. If dragging pauses playback, remember whether it was playing and resume on release only if appropriate. Scrub a paused clip and try an unbuffered seek. Keep auto-hidden controls keyboard reachable and reveal them on focus. Keep them visible while paused, hovered or focused, or while a menu is open or a seek is in progress. Check captions with controls visible, keyboard seeking, spoken elapsed time and a touch screen reader. See [WAI player guidance](https://www.w3.org/WAI/media/av/player/) and the [APG seek slider example](https://www.w3.org/WAI/ARIA/apg/patterns/slider/examples/slider-seek/).
- **Moving media under reduced motion** (paid animations.dev installer skill `animation-accessibility` and its snippets, v0.2.3, 2026-12; paraphrased). This is the media side; reduced-motion variants for interface animation are implemented per [`web-animation-design`](web-animation-design.md) → Accessibility.
  - **Autoplaying video:** decide autoplay in script from `matchMedia("(prefers-reduced-motion: no-preference)")`, so the markup alone never autoplays. Under `reduce` the video waits behind a visible, named play control; the play/pause control exists in both modes. Show a custom control only once the script has wired it, so a dead button never flashes on load.
  - **Animated GIF or AVIF:** put the animated file in a `<picture>` `<source>` limited to `media="(prefers-reduced-motion: no-preference)"` with a still `<img>` as the fallback. Under `reduce` the still shows and the animated file is not requested (checked in headless Chromium 159, Firefox 159 and WebKit 27.2 with emulated reduced motion, 2026-12-05). That answers the preference only: for everyone else, an animation that starts on its own, runs past five seconds, and sits beside other content still needs a way to pause, stop, or hide it unless the motion is essential (WCAG 2.2.2). `interface-review` (code-pass-checklist) prefers a muted inline video with a still fallback to a GIF in the first place.
  - **CSS loops:** under `reduce`, pause on a chosen frame rather than frame 0, which is often the emptiest state. `animation-play-state: paused` plus a negative `animation-delay` starts the paused loop partway through (a −0.4s delay held a 1s linear loop at 40% in Chromium 159, Firefox 159 and WebKit 27.2). For explanatory drawings, show a designed still instead: `design-craft` (construction-drawings).
  - **Smooth scrolling** is opted into under `no-preference`, not out of under `reduce`: [`web-animation-design/scroll-animation.md`](web-animation-design/scroll-animation.md).
- **Avoid bitmap text** (Kalbag, *Accessibility for Everyone*, ch. 4): text baked into JPG/GIF/PNG cannot resize cleanly, be read by screen readers, be indexed, be translated, or be revised cheaply. The real exception is a logo. If text must be part of a graphic, SVG text can stay scalable and stylable, but informative graphics still need an accessible name/description or adjacent explanation.

## 9. The testing program (layered, in order)

1. **Heuristic walkthroughs** — earliest and cheapest: heuristic evaluations against WCAG/your policy; cognitive walkthroughs of real tasks, optionally emulating an AT setup.
   - For a visual explanation, try Chrome DevTools → Rendering → Emulate vision deficiencies. Check whether two states still differ under colour vision changes, blurred vision and reduced contrast. Reset emulation between checks. Add a label or shape where the distinction disappears. Simulation can flag trouble but cannot establish contrast compliance.
2. **Code review** — catches structure problems users never see directly.
3. **Automated tests in CI** — run near production-readiness, but wired into the build: at Twitter, "if a developer's code breaks the accessibility of the product, the automated test will fail and the developer is unable to deploy" — and every failure was a teaching moment (Todd Kloots). Automated checks can't verify most experience-level criteria — necessary, never sufficient.
4. **Device/browser/AT matrix** — Anne Gibson's method: "**a testing matrix with a list of outputs along the top and inputs along the side**," filling each cell. Test screen reader output and keyboard input **together and separately**. Justify every device/AT choice from research, not what was lying around.
   - Inspect the accessibility tree for reading order, control names and values. Then operate a control with a screen reader such as VoiceOver and listen for the result. A value present in the tree can still go unheard when it changes away from focus.
5. **Usability tests with disabled participants** — the closest to truth. Recruit people **skilled with their own AT** (else you test their comfort, not your product), never project insiders; include disabled participants in every round, not a special one. Full method, recruiting, facilitation → `user-research`.

Then keep testing after launch (feedback channel, regression suite) — "Accessibility isn't about passing a test or ticking a box; **it's about making great experiences**."

## 10. Org layer

- **Write an accessibility policy** that is "clear and simply written… **hierarchical**, so needs are prioritized… and **testable**, so you can easily determine whether your site is sufficiently accessible" — anything from a compliance document to a casual statement of intent (UK Post Office is Kalbag's exemplar).
- **Product managers own accessibility** (Henny Swan): legal duties, business benefits, priorities — while everyone keeps it in their own specialism.
- **Never a budget line item**: "Accessibility isn't a line item in an estimate or a budget—it's an underlying practice… **You wouldn't add a line item to make a site performant, so don't do it for accessibility either.**" On small budgets, prefer the cheapest option serving the widest audience (drop the carousel rather than gold-plate it).
- **SEO alignment, with a rule**: good structure and alt text help search — but "**accessibility requirements should always trump search engine optimization**" (Simon Cox, HSBC); never stuff alt text with keywords. "Normally a good compromise can be found… then everybody is happy."

## Checklist

- [ ] Inclusive default chosen over bolt-on control (bigger text, simpler layout)?
- [ ] Situational checks run: one hand, no audio, bright/dark environment, stress/hurry, first-time use?
- [ ] Semantic HTML doing the work; ARIA only where HTML can't?
- [ ] Skip link present and **visible**; target has `tabindex="-1"`?
- [ ] Whole flow works keyboard-only; focus styles visible via `:focus-visible`; no positive `tabindex`?
- [ ] Icon-only buttons carry an `aria-label`; nothing focusable is `aria-hidden`?
- [ ] Nothing essential lives only in a tooltip, context menu, or hover preview; loading buttons keep focus?
- [ ] Custom composite widgets follow the relevant APG keyboard pattern; focused controls stay visible beneath sticky/fixed content?
- [ ] Pointer targets meet WCAG 2.2's 24×24 CSS px minimum or a documented exception; any larger local target is labeled as a product rule?
- [ ] Every drag has a single-pointer alternative (2.5.7); repeated help stays in the same place (3.2.6); modals move focus in, contain Tab, close on Escape, and return focus to the opener?
- [ ] Contrast passes current WCAG — but not glare-level; survives grayscale?
- [ ] Forms: labels say "(required)", inputs forgive formats, errors use `aria-live`?
- [ ] On submit: button stayed enabled, `aria-invalid` + `aria-describedby` set, focus moved to the error summary if the form has one, otherwise to the first invalid field; `role="status"` vs `role="alert"` chosen deliberately?
- [ ] Copy: chronological, device-agnostic verbs, critical info before the action?
- [ ] Media: transcript published as HTML; captions human-checked?
- [ ] Moving media: video autoplays only under `no-preference` and has a play/pause control; animated images have a still for reduced motion; automatic motion past five seconds can be paused (2.2.2)?
- [ ] CI fails on accessibility regressions; AT matrix maintained?
- [ ] Tested with disabled participants using their own AT?
- [ ] Policy testable + hierarchical; a PM owns it; no a11y line item?

## Staleness appendix (book era: 2017/2020 — verify all specifics against current WAI/MDN docs)

Durable: everything above. Decayed:
- **WCAG 2.0 → 2.2** (2023; adds 2.4.11 Focus Not Obscured, 2.4.13 Focus Appearance (AAA), 2.5.7 Dragging Movements, 2.5.8 Target Size (Minimum), 3.2.6 Consistent Help, 3.3.7 Redundant Entry, 3.3.8 Accessible Authentication (Minimum)); WCAG 3 in draft. "Level AA" remains the common legal bar — but check current statute.
- **Legal landscape moved**: EU's **European Accessibility Act enforcement began June 2025** (private-sector scope); US ADA Title II web rule (2024) sets WCAG 2.1 AA deadlines for government entities. Kalbag's law chapter is historical — get current counsel.
- **Motion**: her era predates `prefers-reduced-motion` — use it (plus `prefers-contrast`, `forced-colors`); ignore any pre-media-query workaround patterns.
- **Three independent preference signals** (from the `apple-design` skill in Emil Kowalski's open skills, github.com/emilkowalski/skills, 2026-11; check current support on MDN): `prefers-reduced-motion: reduce` means a gentler equivalent, not no feedback — swap slides, springs, and parallax for short opacity cross-fades and keep the color/opacity changes that aid comprehension; `prefers-reduced-transparency: reduce` means raise background opacity and drop blur on translucent surfaces; `prefers-contrast: more` means near-solid backgrounds with a defined, contrasting border. Bake all three into components rather than patching per page. Also avoid full-viewport moving backgrounds, slow looping oscillation, and abrupt dark↔light brightness jumps.
- **Tooling churn**: Tenon API is gone (axe-core, Lighthouse, Pa11y are today's CI equivalents — the failing-build *pattern* is the durable part). Window-Eyes discontinued; "NVDU" is the book's typo for **NVDA**. IE/Opera Mini/Flash-based caption editors: dead. Today's AT matrix: NVDA + JAWS + Narrator (Windows), VoiceOver (macOS/iOS), TalkBack (Android).
- **`<dialog>` is real now** — native modal focus management shipped in all engines; don't hand-roll focus traps where it serves.
- **WCAG 2.2 additions matter** — check Focus Not Obscured (2.4.11), Dragging Movements (2.5.7), Target Size Minimum (2.5.8), Consistent Help (3.2.6), Redundant Entry (3.3.7), and Accessible Authentication (3.3.8); do not mislabel the AAA Focus Appearance criterion (2.4.13) as AA.
- The Safari/Chrome skip-link focus bug is largely fixed, but `tabindex="-1"` on targets remains correct practice.
- Screen readers + browsers update monthly; re-verify any specific keystroke, support claim, or quirk before citing it.

## Relationship to other skills

- **`apple-design` (apple-visual-accessibility)** — Apple-platform counterpart (settings, VoiceOver, contrast math/APCA mechanism); platform split mirrors apple-/web-typography.
- **[`web-typography`](web-typography.md)** — owns type-specific contrast, sizing, and measure; this skill owns the broader practice around it.
- **`ux-writing` (error-messages)** — the error copy itself; this skill owns the delivery mechanics (`aria-live`, placement).
- **`user-research`** — full method for research/testing with disabled participants; this skill carries only the recruiting discipline.
- **`ux-writing` (ui-voice-and-tone)** — voice/tone system the accessible-writing rules slot into.
- **[`web-animation-design`](web-animation-design.md)** — motion accessibility (`prefers-reduced-motion`) implementation.
- **[`web-performance`](web-performance.md)** — the sibling practice; slow connections are an accessibility context.

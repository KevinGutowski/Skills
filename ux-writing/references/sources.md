# UX Writing Sources

Use this as provenance for the `ux-writing` router and its references. It is not a quote bank.

## Core Voice And Microcopy

- Riley Hennigh, [Better Microcopy](https://github.com/rileycx/better-microcopy/blob/f9b2acd00367720aee73ebc77cc2619f1fd75f0e/skills/better-microcopy/SKILL.md) (0BSD, read 2026-12-29). The [paired cases and criteria](https://github.com/rileycx/better-microcopy/blob/f9b2acd00367720aee73ebc77cc2619f1fd75f0e/benchmark/rubric.json) inform the [decision checks](ui-voice-and-tone.md#what-would-change-the-decision), command labels, settings permissions and save conflicts. The [handler and localization exercise](https://github.com/rileycx/better-microcopy/tree/f9b2acd00367720aee73ebc77cc2619f1fd75f0e/benchmark/implementation) informs in-place editing and paused uploads. Examples are adaptations with illustrative product facts.
  - Cross-checks from the reading list (2026-12-29) include [Microsoft’s legacy confirmation guide](https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-confirm) on removing repetition while keeping unexpected consequences and [GOV.UK’s error guidance](https://design-system.service.gov.uk/components/error-message/) on distinguishing invalid input from problems a user can’t fix there.
  - Product comparisons include [Linear invitations](https://linear.app/docs/invite-members) for actions before acceptance, [Stripe cancellation](https://docs.stripe.com/billing/subscriptions/cancel) for timing and refund choices, [Gmail undo send](https://support.google.com/mail/answer/2819488?hl=en) for a configurable cancellation period and [VS Code save conflicts](https://code.visualstudio.com/docs/editing/getting-started/tips-and-tricks) for comparing versions. Check the target product for its own behavior.
- [gokhan (@gkurttech), *How to unslop your UI, part 1*](https://x.com/gkurttech/status/2136014514784989589) (X, 2026-12-24, 0:18–0:23). The change from slogans to task labels informs the [row example](ui-voice-and-tone.md#scan-a-list-by-its-headings). The status details and actions are illustrative.
- [gwevans, *Deslop UI*, Text](https://github.com/gwevans/skills/blob/245764e1c96afdbc2876e6caf2bfa5d4bef48848/skills/deslop-ui/SKILL.md#text) (read 2026-12-24). Customer terminology, redundant sublabels, task headings and separator-heavy metadata inform the contact import example in [ui-voice-and-tone.md](ui-voice-and-tone.md). The example and file limit are illustrative. Required hints follow `web-design` (form-design, web-accessibility).
- [Batuhan Karasakal’s skills](https://github.com/batuhankarasakal/Skills/tree/63f63a8ae0d8cafcf26c31509aab0cf95c485395/skills) (MIT, screened 2026-12-22). The ui-casing role audit and ux-writing terminology fixture inform the consistency pass in [ui-voice-and-tone.md](ui-voice-and-tone.md). The local product's language guide takes precedence.

- Apple WWDC 2024 session 10140, "Add personality to your app through UX writing" — product voice, personality, and voice documentation.
- Apple WWDC 2022 session 10037, "Writing for interfaces" — PACE, interface-writing clarity, tone, and small-screen wording.
- Apple WWDC 2025 session 404, "Make a big impact with small writing changes" — small copy changes, simplification, and screen-level editing.
- Apple WWDC 2017 session 819, "Designing for a Global Audience" — localization-ready writing. Session is no longer available from Apple's main video pages; kept via WWDC Index/archive notes.
- Michael J. Metts and Andy Welfle, *Writing Is Designing* (Rosenfeld Media, 2020) — voice, tone, inclusive language, error-message structure, and content-as-design framing.
- Aarron Walter, *Designing for Emotion* (A Book Apart, 2011) — design persona, delight layer, and incident communication.
- Anton Sten, *Products People Actually Want* (2025 ebook, local attachment) — writing before pixels, words as a design-thinking tool, problem/feeling/scenario prewriting prompts, and business/design storytelling. Folded lightly here; long-form craft routes to `write-clear-prose`, stakeholder selling to `design-org-influence`.
- Jakub Krehel, *Interfaces* Cheat Sheet, Writing section (https://interfaces.dev/cheat-sheet, Sep 2026) — three microcopy defaults folded into `ui-voice-and-tone.md`: one advance label per flow, toggles labeled by their on state, address the reader as "you". Button-verb, confirmation-label, sentence-case, empty-state, and link-text rules were already covered here and in `web-design` (form-design).

- Vercel, Web Interface Guidelines (https://github.com/vercel-labs/web-interface-guidelines, Content & Copy and Typography families) and Writing Guidelines (https://github.com/vercel-labs/writing-guidelines, Punctuation & typography), both command.md on `main`, unversioned, read 2026-11-18 — three microcopy defaults folded into `ui-voice-and-tone.md`: numerals for counts, in-progress labels ending in `…`, `&` only where space is tight. Active voice, second person, specific button labels, and errors that give the next step were already covered here. Their Title Case rule for headings and buttons conflicts with the local sentence-case convention and is recorded in `coverage-gaps.md` instead of adopted. The full rule-family map lives in `interface-review` (code-pass-checklist); the docs-writing material went to `write-clear-prose` (technical-docs).

## Error Messages And Failure States

- Wix UX error-message rules — practical failure-copy anti-patterns and recovery mechanics.
- Metts and Welfle, *Writing Is Designing*, chapter 4 — Avoid -> Explain -> Resolve; error testing; business case for content quality.
- Laura Kalbag, *Accessibility for Everyone* — form formatting burden belongs to the product, not the user.
- Eric Meyer and Sara Wachter-Boettcher, *Design for Real Life* — stress cases and emotional context around failure.
- Lidwell, Holden, and Butler, *Universal Principles of Design* — slips vs mistakes, accident prevention, and design-error framing.
- Apple WWDC 2017 session 813, "Writing Great Alerts" — alert necessity, title/message/button jobs, and ambiguity checks. Session is treated as archived/lost-session material.
- Paul Stamatiou, "Crypto design challenges" (2021) — cost-of-failure visibility for high-stakes transaction errors.
- John Phamous (Vercel), "we updated all toasts across the vercel dashboard", https://x.com/johnphamous/status/2128191222561067359 (2026-12-02): post text and its one image (six before/after rows of the audit table) → the toast-audit worked example in `error-messages.md`.
- Vercel, Geist Toast, Best Practices (https://vercel.com/geist/toast, unversioned, read 2026-12-04): the published toast standard the audit's rewrites are checked against, in form only (four fit; rows 1 and 3, in the screenshot's order, depart). Eight of its rules are quoted word for word in `error-messages.md` (toast worked example) and checked with `scripts/verify_quotes.py`; other references point there instead of restating them. The rest of the page (when to use a toast instead of an inline or persistent surface, accessibility, async flows, and the rest of the method bullet) is not quoted; read it at the source.
- Sonner `src/state.ts` and `src/types.ts` (https://github.com/emilkowalski/sonner rev `8e4662b`, read 2026-12-04/05): entry-point names and examples of toast content that is not a literal at the call site (an `action` component with no `label`; a promise that resolves to a React element, or to a non-OK HTTP response). The inventory step tells readers to read the library's own types rather than listing fields. Ledger for all three: `docs/mining-ledger.md` (2026-12-02).

## Naming And Labels

- Apple WWDC 2026 session 290, "Craft clear names for features and labels in your app" — belongs / sets expectation / works everywhere criteria, Think-Feel-Do exercise, and Apple naming examples.
- Matt D. Smith, Shift Nudge field videos — CTA grammar: action labels should name the user's outcome, not the mechanism.
- Lisa Maria Martin, *Everyday Information Architecture* (A Book Apart, 2019), chapter 3 — category labels, scope, parallel structure, possessives, and no catch-all buckets.
- Jon Yablonski, *Laws of UX*, chapter 4 — working-memory myth around visible navigation labels.
- Allan Peters, *Logos that Last* — noun-metaphor technique used as a naming generation aid.

## Copy volume

- Luke Wroblewski / @LukeW, X 2122727731389685951 (2026-11-17), a Frontier AI vs Human Designer share-sheet comparison, quoting his X 2122490348337565697. Folded as the "ask whether the line should exist" step in `ui-voice-and-tone.md`; the rule itself is owned by `frontend-design` (anti-slop-catalog).

## Settings Copy

- Linear settings surfaces audit, summarized in `linear-settings-copy/linear-settings-copy-ia.md` — sidebar IA, page archetypes, row anatomy, option labels, action labels, and settings-home education patterns.

## Reference Map

- `ui-voice-and-tone.md`: voice, tone, microcopy, localization-ready writing.
- `error-messages.md`: failure-state copy, alerts, validation, recovery, incident communication.
- `naming-features-and-labels.md`: feature names, labels, button grammar, plan names, setting names.
- `linear-settings-copy.md`: settings IA and row copy.
- `coverage-gaps.md`: candidate copy standards that need more evidence or accepted examples before promotion.

## skills.sh Design topic (2026-11-22)

- Leon's tasteskill 2.5.1 (https://github.com/Leonxlnx/taste-skill, MIT, rev `f6b7657`): copy method → `ui-voice-and-tone/marketing-page-copy.md`.
- Vercel Writing Guidelines (https://github.com/vercel-labs/writing-guidelines rev `83e2316`, via vercel-labs/agent-skills `5a37a63`): unit-format convention → `ui-voice-and-tone.md` (Simplify, word list). Ledger: `docs/skills-sh-design-topic-source-mining-2026-11.md`.

# UI Voice and Tone

*Scope: Defines an app's writing voice, adapts tone per situation, and crafts the microcopy. Use when establishing a product's voice, dialing tone, or writing or reviewing UI microcopy. Defers naming to naming-features-and-labels, failure copy to error-messages, long-form to write-clear-prose. Triggers: voice and tone, UX writing, microcopy, copy review, empty state copy, dial up tone.*

**Sources:** [Voice and tone](ui-voice-and-tone/sources.md) and [microcopy](sources.md#core-voice-and-microcopy).

Writing is a design discipline, not decoration — when words work seamlessly with the design, you barely notice them, yet they carry every part of the experience. Every app already has a personality whether or not you chose it. This skill **defines the voice, adapts the tone per moment, and writes the microcopy** that expresses both. It owns overall voice/tone and general in-product copy; it routes naming, failure copy, and long-form prose to the skills below.

Sten adds the designer-process reason: writing is also a way to think before UI hardens. If you cannot explain a feature's problem, desired feeling, user scenario, and decision rationale in plain words and a rough sketch, the interface is probably hiding unresolved complexity behind visuals.

## Contents

- Voice vs. tone — the spine
- Define your voice
- Document the voice — and know where it recedes
- Dial the tone for the moment
- Write the screen — PACE
- Write before pixels when the product is unclear
- Compose the words in place
- Deslop UI copy on task screens
  - What would change the decision?
- Scan a list by its headings
- Simplify — four small edits with big impact (2025)
- UI casing and terminology audit
- Localization-ready writing (2017 global-audience layer)
- Keep it useful (the guardrail both talks share)
- Checklist
- Relationship to other skills

## Voice vs. tone — the spine

- **Voice** = the expression of your brand and values through words — the things that *don't* change. (Apple's own working set: clarity, simplicity, friendliness, helpfulness.)
- **Tone** = how that voice flexes to the situation — the things that *should* change moment to moment.

The kids'-savings app's voice stays *kind / fun / encouraging* throughout, but its tone goes punchier on a win and gentler on a setback. The 2022 talk and the 2024 talk converge here: **develop the voice first, then vary the tone.**

**Tone is a channel switcher, not a volume knob** (Metts & Welfle ch. 7). Marketing style guides map content types to *how much* brand voice to pour in; that hierarchy doesn't fit product UI, where the user's situation — not the content type — drives the change. Switch channels per moment instead of dialing brand infusion up and down. And tone is present even when neutral: "When you write in a short, neutral, terse style, that's a tone decision. Choosing not to emphasize the emotional aspects of an interface is also a tone choice" — fine for 70–80% of interface writing, but it should be chosen, not defaulted. The stakes, per researcher Melanie Polkosky: tone is "the thing that kills most interfaces" — the same social skills that tell you within seconds whether someone is a jerk or respectful "govern our perception of technology, as well as humans."

## Define your voice

The sticky-note exercise (one idea per note, don't filter):
1. **Imagine the app as a person** — who are they? Write every adjective that fits.
2. **Group into themes** — alike words cluster (e.g. *smart / articulate / sharp* → "smart"). Off-theme words you like (e.g. *quick-witted*) can still inform word choice later.
3. **Land on ~3–4 attributes** — these become the definition of your voice.

> The voice attributes you land on **are the names of your tone dials** — this is the hinge into the next section.

*Defer:* choosing the actual word on a button/feature/value is naming, not voice → [`naming-features-and-labels`](naming-features-and-labels.md). Here you're defining the felt character of the prose, not the noun.

## Document the voice — and know where it recedes

- **Brand voice ≠ product voice.** Derive the product voice from the brand; don't paste marketing's register into the UI.
- **This-but-not-that.** Two sources converge on the format. Mailchimp via Metts & Welfle: "Fun but not childish … Weird but not inappropriate" — the first word sets a baseline, the second (the first word taken to the extreme) sets a hard outer limit. Walter's design-persona document (ch. 3) uses the same move for Freddie: "Brand traits: Fun, but not childish. Funny, but not goofy. Powerful, but not complicated. Hip, but not alienating. Easy, but not simplistic. Trustworthy, but not stodgy. Informal, but not sloppy." Define every attribute with its failure mode attached. (Full lists → references.)
- **Declarative statements** are the other documentation format (Mailchimp's 2018 rebrand) — flat assertions of what the voice is.
- **Tie voice to strategy — Pickard's priority stack** (Slack): "'Clear' makes work simpler. 'Concise' makes work productive. And 'human' makes work pleasant." Each principle earns its place by connecting to the mission, and the order resolves conflicts.
- **Voice recedes in urgent flows.** Geico's app is gecko-friendly throughout — until accident reporting and roadside assistance, where "the friendly phrases and exclamation marks drop away" and the app acts like an emergency dispatcher.
- **Plan the surface taper** (Walter ch. 3; Dave Gorum of Carbonmade): "We lay it on pretty thick in our marketing site, dial it back a bit in our admin tools, and remove it all together on the product." Decide personality density per surface, deliberately. For the loud end (a landing page, company site, or product page), use [ui-voice-and-tone/marketing-page-copy.md](ui-voice-and-tone/marketing-page-copy.md): a fact sheet from the brief before any sentence, a voice card with one chosen register, page shape from the reader's questions, moves for each part of the page, a per-page device budget, and the rival-name swap test.

## Dial the tone for the moment

Apple's four qualities sit in gentle tension (more friendliness costs some simplicity, and vice versa) — that tension is the control surface. Four steps:
1. Pick four qualities that describe your voice.
2. Place them on a spectrum.
3. Decide the balance the **situation** needs.
4. Write to that balance.

**The rule: never turn a dial all the way down — adjust the balance.** (And some qualities, like *smart*, are always on; you don't dial them.)

| Situation | Dial up | Dial down (not off) |
|---|---|---|
| Celebration (hit a goal) | friendliness | simplicity, helpfulness |
| Health / security alert | clarity | friendliness |
| Connectivity / blocking error | helpfulness + clarity | friendliness |
| New-feature intro | friendliness + helpfulness | simplicity |

**Scale it with tone profiles** (Metts & Welfle ch. 7) when intuition stops covering the product: **audit** the workflows → **inventory** the messages (capture examples; even one- or two-word labels make tone choices) → **flag** anything that fails the four questions (*Is this message contextual? empathetic? inclusive? ready for translation?*) → **group** by scenario and write a profile per group — using the Facebook Content Strategy questions (what is someone likely *doing* when they hit this message? their likely *mindset*? our *intention* in the UI? how *receptive* are they?) plus the user-side factors per profile (emotion, receptiveness, stress) → give each profile **tactical rules** ("lead with the value of performing this action," "be respectful of the user's time"). "Tone profiles give you and your team a framework that you can use to evaluate tone decisions." Revisit the framework quarterly — gaps, dead profiles. Drafting drill (one password-reset message in four tones, read back, eliminate what sounds ridiculous) → references.

*Defer:* failure-state tone has its own ruleset (no "Oops!", reassure what's safe, don't blame, give a way out) → [`error-messages`](error-messages.md). This skill sets where the serious/clinical dial sits in general; that skill owns what to say when something breaks.

## Write the screen — PACE

The 2022 framework is the screen-level craft that carries the voice:

- **Purpose** — name the single most important thing on the screen; use information hierarchy; **know what to leave out**; give every screen (and the whole flow) a purpose.
- **Anticipate** — treat the app as a conversation; develop voice first, vary tone; keep a list of common terms; always answer *"what comes next?"* — and use **one label to advance through a whole flow** ("Continue" *or* "Next", never a Continue/Next/Proceed mix across steps; Krehel).
- **Context** — write for where/how the person is (driving, at an airport, mid-task); use alerts only for a real confirm/choice; make button labels specific and self-explanatory (not Yes/No, not Confirm/Cancel); write useful empty states.
- **Empathy** — write for everyone in plain language; avoid idioms/humor that won't translate; respect localization (length, vertical space, RTL); make VoiceOver/accessibility text carry *intention and context*, not just appearance, and avoid unnecessary gender.

*Defer:* sentence-level prose mechanics (rhythm, paragraphing, cutting clutter in long copy) → `write-clear-prose`.

## Write before pixels when the product is unclear

Use this short Sten-inspired prewriting pass before opening Figma for a new flow, navigation system, or concept:

- One sentence per feature: what problem does this solve?
- Known vs assumed: what do we know about users, and what are we guessing?
- Key moments: how should people feel at the anxious, uncertain, celebratory, or high-commitment points?
- Navigation goals: what should be easy to find, fun to explore, and easy to recover from?
- User scenario: "A person opens this because..." and "They leave able to..."

This is not documentation theater. It is a cheap coherence test. If the brain dump cannot become a coherent narrative, users will likely struggle to understand the product too.

## Compose the words in place

**`copy-in-layout`** applies to visible UI copy, from a headline to a single row. Use the actual typeface, size and available space. Judge the words twice.

1. **Look first.** Let your eye move across the screen before reading closely. Which words stand out? Give the decision or result the strongest position. Keep its explanation close. Compare the rhythm of adjacent labels and the space around them. Parallel phrasing makes options easier to scan. Let their lengths differ.
2. **Read next.** Does the emphasis match the meaning? Look for a break that splits a phrase, a qualification that looks detached from its claim, or a row where the distinguishing word disappears. Read the full sequence aloud.

Try changing the wording and the layout separately. Two rows labeled “Choose who can view this file” and “Choose who can edit this file” bury the difference. Under “File permissions”, try “Who can view” and “Who can edit”. The verbs now line up near the start of each row. Keep the group name available to people navigating by control.

Sometimes the words are right. Compare the same headline at the same width and type size.

| A place name split across lines | A break between phrases |
| --- | --- |
| Life drawing classes in East<br>London | Life drawing classes<br>in East London |

The second version gives the class and its location a line each. Try changing the measure or balancing the heading. Let it reflow elsewhere. A deliberate short line can carry emphasis. Avoid forcing a break, shrinking type or cutting a fact to match one screenshot. For supplied wording, adjust the setting and propose any copy edits separately.

Recheck the result in narrow and wide containers, with enlarged text and longer translations. If the render is unavailable, distinguish intended emphasis from observed wrapping. Type and layout details live in `web-design` (web-typography, web-layout-design) and `apple-design` (apple-typography).

## Deslop UI copy on task screens

**Check the outcome (`action-outcome`).** Start with the task and the surrounding UI. Follow the existing strings, handler, request and state changes as far as the evidence allows. A screenshot can show a selection without telling you which records the server exports. Ask one focused question about a missing fact that could change the decision, or flag the gap outside the copy. For instance, “Does access end immediately or at the end of the paid period?”

**Write the [controls](naming-features-and-labels.md#cta-and-button-grammar-mds) first.** Cover the body. With the title, current values and controls visible, what would a first-time user enter or expect to happen? Restore missing consequences beside the choice. A rename dialog with the current name selected and a clear Rename button can lose the instructions. Leave it alone if it already works. Apply `copy-budget` in `frontend-design` (anti-slop-catalog) across the page, including its exceptions for supplied copy and high-stakes decisions.

Read the actual strings for the action, confirmation, progress, result and [recovery](error-messages.md) together. Keep the object and scope consistent. If only part succeeded, say what changed and what the person can still do. Skip messages that merely repeat a visible result.

### What would change the decision?

Use the relevant checks below (Hennigh, *Better Microcopy*, [sources.md](sources.md)). The examples assume the behavior stated.

| Moment | Check before cutting |
| --- | --- |
| Bulk action | Which records does it affect — checked rows, this page, all matches or the whole workspace? Check what an empty filter includes. For exports verify the file format, unexpected fields, recipient, delivery method and link expiry. |
| Invitation | Identify the account and destination. Who can see what on request, and what waits for approval? “Members see your name as soon as you request access. You can enter once an admin approves.” Check [role and cost](linear-settings-copy.md) separately. |
| Cancellation | State what happens to renewal, access, refunds and unpaid charges, with the applicable dates and amounts. “Pro won’t renew. You keep access through May 31. There’s no refund. Your $8 usage bill is still due June 3.” An earlier cutoff changes the access sentence even if the invoice stays the same. |
| Removal | What survives elsewhere? Distinguish removing a download from deleting the original. For Trash, say who can restore the item and until when, if known. “Until Trash is emptied” leaves open who empties it. Make permanent loss and effects on related items explicit before confirmation. |
| Empty view | Check loading and failure first. Name the empty tab or filtered set. If filters hide existing projects, use “No projects match these filters” with “Clear filters” when available. Reserve first-use guidance for a genuinely new collection. |
| Feedback | Distinguish queued, sent and confirmed delivery. State the verified undo window while the action works. Check when it starts and ends independently of toast duration. Keep dismissal distinct from reversal. |

**Test one changed fact.** A table shows 3 checked orders among 38 matches across several pages. Change just the set the handler submits.

| Handler | Title | Actions |
| --- | --- | --- |
| Checked IDs | Export 3 selected orders to CSV? | Cancel · Export selected orders |
| Full filtered set | Export all 38 matching orders to CSV, including the 3 selected? | Cancel · Export all matches |

“Ignores selected orders” could mean those orders are excluded. Keep the shared facts in both versions — “The CSV includes the hidden customer email column. We’ll email you a download link that expires 2 days after delivery.” Ask a reader which orders and fields will leave the app and how they’ll get the file. Compare their prediction with the handler before asking which version reads better.

**Return the requested work.** For copy alone, give one version in screen order in the requested format, omitting commentary and unused optional slots. For a review, explain what can go and which misunderstanding each retained detail prevents. Keep redesign suggestions separate. For an implementation, [edit the strings in place](#localization-ready-writing-2017-global-audience-layer). Check the result against the original facts, including exceptions and recovery, before removing duplicates.

### Contact import example

This example applies the Text section of gwevans’ *Deslop UI* ([sources.md](sources.md)). Assume the importer accepts CSV files up to 10 MB and opens a preview before adding contacts.

| Part | Draft | Revision |
| --- | --- | --- |
| Eyebrow and heading | “01 · DATA TOOLS” above “Give your network a boost” | “Import contacts” |
| Field label | “Ingestion source” | “Contacts file” |
| Sublabel | “Choose the file you want to import” | Delete. The file picker already says this. |
| Requirements | “CSV · 10 MB” in a tooltip | “CSV files up to 10 MB” beside the field |
| Button | “Submit” | “Review contacts” on the first step, “Import contacts” on the step that adds them |

Suppose 18 of 20 contacts were added and the importer lets you correct the other two. “Import complete” hides the problem. Show “18 contacts imported. 2 need corrections.” with “Review 2 contacts”. Check that the action opens just those two records.

### What to keep when editing UI copy

- **Use the customer's vocabulary.** Keep CSV because the person has to choose a file type. Drop an internal job name they never see elsewhere. Check the same noun in the picker, preview, confirmation and recovery message.
- **Remove repeated sublabels.** Start with one clear field label. Keep a hint visible before input if it prevents a predictable mistake. A tooltip can carry optional background. If a file is too large, say how to fix it (“This file is 12 MB. Choose a file up to 10 MB.”). See `web-design` (web-accessibility) for tooltip limits and [error-messages.md](error-messages.md) for recovery.
- **Name the task directly.** Replace slogans, cute headings and rhetorical contrasts with the action or outcome. Keep meaningful distinctions such as who can view a file and who can edit it. Marketing copy has its own [voice and device guidance](ui-voice-and-tone/marketing-page-copy.md).
- **Let layout separate independent facts.** If a row reads “contacts.csv · 8 MB | Ready”, give the filename, size and status separate slots that can wrap. Preserve punctuation in filenames, numbering that shows a real sequence, and the casing of acronyms and IDs. Drop decorative numbering and all-caps labels unless the product specifies them.

## Scan a list by its headings

Cover the descriptions and buttons. Can someone find the right row from the headings alone? Then uncover the buttons. Read down each column and across each row. This example adapts gokhan’s file manager comparison ([sources.md](sources.md)).

| Draft heading | Heading | Detail worth keeping | Action |
| --- | --- | --- | --- |
| A place for everything | Storage | 8 GB of 10 GB used | Manage storage |
| Peace of mind | Backups | Last backup failed | View backup errors |
| Teamwork made easy | Shared folders | 3 shared outside your team | Review sharing |

The headings name destinations. The buttons name actions. Restore the details, emphasize the failed backup and check that wrapped text stays visually grouped with its row.

## Simplify — four small edits with big impact (2025)

"UX writing is all about economy of language." Fast passes over existing copy:
1. **Remove fillers** — adverbs like *easily/quickly/simply* (test: does each word add value?), interjections (*oops/hooray*), empty pleasantries (*we're sorry* in an alert "sounds insincere"), decorative punctuation. Keep a modifier only when it clarifies behavior ("feed your pets **automatically**").
2. **Avoid repetition** — don't restate the headline in the body; combine. ("Uh oh. We're running late…" collapsed to **"Delivery delayed 10 minutes. Check the app for your driver's location."**)
3. **Lead with the why** — "To get reservation updates, enter your phone number," not the reverse. Especially for errors, notifications, and tips.
4. **Keep a word list** — words you use / words you avoid / definitions ("alias," not Handle/User Name); button labels belong on it; seed from the Apple Style Guide. "Consistency helps provide clarity." Metts & Welfle's case for it: **one term per action** — label an action "Delete" in one place and "Erase" in another and "the user will have to pause whatever they are doing and think about it." Choosing the one word (with rationale) is naming → [`naming-features-and-labels`](naming-features-and-labels.md). Put number formats on the list too: one convention for units (Vercel's writing guidelines: a space and an uppercase unit, `64 KB`, `200 ms`, joined by a non-breaking space so they never wrap apart), applied everywhere so readers can scan.

Two boundaries on the simplify pass (Metts & Welfle ch. 3):
- **When words can't fix it, the module is wrong.** From Welfle's impasse over an overloaded notification string: "We either need to be concise, or we need to simplify the functionality." Escalate to design/product rather than writing around complexity.
- **Strategy before writing.** Kristina Halvorson: "strategy tells you what to do . . . and, by default, what not to do" — align on a directional statement first; it's the cheapest copy-review filter you'll ever get.

## UI casing and terminology audit

For a consistency pass, take the word list into the product (Karasakal, [sources.md](sources.md)).

1. Group visible strings by **locale and role**. Compare buttons with buttons, page titles with page titles. Sample multiword labels. “Export” alone gives no evidence for sentence case versus title case. For a shared string, inspect where it appears before changing it.
2. Record the split, representative exceptions and proposed fix. If nine buttons read like “Export report” and one reads “Import Report”, check the product guide and whether Report is a name. A majority is a lead. On the web the fallback here is sentence case. Respect the platform, locale and protected names.
3. For each concept list its meaning, preferred term, variants to review and exclusions. “Team” and “workspace” might have different permissions. Compare what each controls before merging the names. Exclude quoted customer text, legal language and generated files from automatic changes.
4. Correct the authored string in its source locale. Treat visual styling separately. Recheck the initiating action, confirmation, success and recovery together. “Remove member” followed by “Account deleted” may reveal a different operation, even if both labels follow the casing rule.

## Localization-ready writing (2017 global-audience layer)

Extends PACE's Empathy point — write so the copy survives translation, partial or full:

- **When editing in place**, preserve behavior, required wording, confirmations, shortcuts and accessible names. Keep localization keys, placeholders and plural branches intact. Omit an optional body only if the component and string format support it. Render with the app’s formatter using long names, empty values, zero, one and multiple items. Check meaning too — a perfectly formatted “Send 3 reminders” still misleads if the handler opens a preview.
- **When near-synonyms exist, pick the term that travels.** Picture vs photo are interchangeable in English, but across languages "Photo is the clear winner for multilingual clarity" — check key terms against your target languages before they ossify into the word list.
- **If you can't translate everything, prioritize**: headings/titles (orientation), the important information in instructions, commonly used terms — and "make sure that users can read error messages just in case something goes wrong."
- **Slang and figures of speech aren't banned** — they add character — but offense-check them and "offer contextual clues" so someone who doesn't parse the idiom can still figure out the meaning. (Stricter than PACE's avoid-idioms default: allowed, with a safety net.)
- Plan: have translations for key terms *before* you need them; batch second-market artwork in one pass; check iTunes Connect/App Store analytics — your audience map may surprise you.
- Cheap research paths: informal focus groups recruited by language/cultural background, language-learning and travel references, libraries. Visual/cultural symbol choices (gestures, iconography, associations) → `apple-design` (apple-visual-accessibility).

## Keep it useful (the guardrail both talks share)

Personality serves the experience, never the reverse — look for the **special moments** where it can shine, and don't trade away usefulness for it. Then **read it aloud** and ask: *does this sound like the best version of this app?* Use the audience’s terms, including specialist words they need for the task. Write inclusively.

**Delight-layer ground rules** (Walter ch. 4 — Freddie the mascot, designed as the anti-Clippy): the personality layer never carries function. "He's not there to help. He's simply a layer of fun that enhances a usable workflow, and above all, he has to stay out of the way" — no feedback, no stats, no error delivery through the fun layer. And "Blocking a busy user's workflow is always a bad idea."

**Defend a defined voice with an opt-out plus measurement** (Walter ch. 7): when stakeholders fear the personality will alienate users, ship a toggle and count — Mailchimp's "party pooper mode" settled the argument: "only 0.007% of users actually turn on party pooper mode."

**Inclusive-language rules** (Metts & Welfle ch. 5): use the singular "they" — "It's okay to use the singular 'they.' And, in fact, it's preferred"; avoid language that assigns value (positive or negative) to traits, especially around disability; describe what the product helps people *do*, not which kinds of people it's "for." Deeper reference: the Conscious Style Guide — recommended by both Metts & Welfle and Kalbag's *Accessibility for Everyone*.

From Andy Welfle's "Writing is designing" (Config 2025):
- **The take-the-words-away test** (via Mig Reyes): strip all text from a screen — the brand survives, usability dies. The fastest demonstration that words are design.
- **The button-copy question set** — "what should this button say?" is never answerable alone: where did the user enter from? what happens immediately after? is a button even the right component? what's the inverse action? will it truncate in Norwegian? does it match voice and tone?
- **Voice run amok kills usability**: Caviar's "Eat a salad cuz sure" — brand personality applied where a person just needs to order food. The triad to balance: *usable* (helps do), *useful* (does what's wanted), *responsible* (serves stress cases — "content designers are the connective tissue").
- **Research the language itself**: harvest users' own words from interviews for terms and actions; run card sorts for taxonomy and mental models; usability-test for language gaps. Vocabulary should come from users, not the org chart (cautionary tale: a transit kiosk's "Accept an e-cash upgrade" meaning "add $20").
- **Three microcopy defaults from Krehel's Interfaces Cheat Sheet** (web-scoped, consistent with the Apple guidance above): **label toggles by what happens when they're on** ("Send read receipts", never "Disable read receipts" — a negated label makes the on state mean off); **address the reader as "you"**, never "the user"; **describe where a link goes** ("Read the docs", not "Click here"). Button verb grammar → `naming-features-and-labels` (CTA and button grammar); capitalization consistency → `web-design` (form-design) for web, `apple-design` (hig) on Apple platforms.
- **Three mechanical defaults from Vercel's guidelines** (Web Interface Guidelines and Writing Guidelines, 2026-11; web-scoped): **counts are numerals** ("8 deployments", not "eight deployments"); **an in-progress label ends with a real ellipsis** ("Saving…", "Loading…", one `…` character, never three dots); **`&` only where space is tight** (nav labels, buttons) and "and" in sentences. Their specific-button-label and error-names-the-next-step rules are already the PACE Context rule above and `error-messages`. One rule is not adopted: Vercel sets headings and buttons in Title Case; the web default here stays sentence case.
- **Toast copy follows the product's toast standard when it has one.** Vercel's Geist is one published example (completion toasts as `{Noun} {past-participle}`, such as "Domain added"). Its rules are quoted, with Vercel's 2026-12 dashboard audit as a before/after example, in [`error-messages`](error-messages.md) (Worked example: auditing every toast in a product).

## Checklist

- [ ] Voice defined as ~3–4 attributes, consistent across screens?
- [ ] For unclear flows, did you write the problem, assumptions, key feelings, and scenario before polishing screens?
- [ ] Tone dialed to the moment — and **no dial fully off**?
- [ ] Each screen has one clear purpose; everything else cut or moved?
- [ ] Do the most prominent words deserve the attention? Do line breaks, spacing and adjacent labels still read well as the layout changes?
- [ ] Repeated sublabels cut, required hints visible without hover, and the next action clear from its label?
- [ ] Buttons specific and understandable on their own (no Yes/No, no Confirm/Cancel)?
- [ ] Alerts reserved for a real choice; destructive action clearly marked?
- [ ] Empty states educate or guide (not just decorate)?
- [ ] Personality density decided per surface (marketing → admin → product taper), and voice receding in urgent flows?
- [ ] Marketing page: fact sheet written before copy, one register chosen, devices within budget, and every heading survives the rival-name swap?
- [ ] One term per action everywhere (no Delete/Erase splits); one advance label per flow (Continue *or* Next)?
- [ ] Toggles labeled by their on state; reader addressed as "you"; links say where they go?
- [ ] Counts as numerals; in-progress labels end in `…`; `&` only in tight labels?
- [ ] Plain language; no untranslatable idioms; localization-safe?
- [ ] Accessibility text conveys intention + context; no unnecessary gender?
- [ ] Read aloud — sounds conversational and like *us*?

## Relationship to other skills

This skill owns the app's **overall voice and tone** and the general microcopy that carries them. It sits beneath `design-principles` and serves *Delight* (the feeling you want) and *Familiarity* (sounding like one coherent, trustworthy product). Compose with the skills below; defer the specialized units to them.

- **[`naming-features-and-labels`](naming-features-and-labels.md)** — names the individual *thing* (feature, label, value, button, plan). Voice is the felt character of prose; a name is one chosen word judged on belongs / sets-expectation / travels. Define the voice here; pick and defend the word there. The exercises rhyme (adjective-clustering vs. Think/Feel/Do) but produce different outputs — run the right one.
- **[`error-messages`](error-messages.md)** — owns failure-state copy and its tone rules. This skill sets the general serious/clinical dial; route any "write/review an error" task there.
- **`write-clear-prose`** — long-form nonfiction craft (sentence rhythm, structure, cutting clutter). UI microcopy is a different unit; share the read-aloud instinct, route essays/articles there.
- **`apple-design` (ios-brand-identity)** — places brand in the iOS content layer and names this skill as the voice/tone arm. Decide *where* brand belongs there; define and write the voice here.
- **`user-onboarding`** / **[`linear-settings-copy`](linear-settings-copy.md)** — voice applied to specific surfaces (first-run, empty/welcome states; settings IA/rows). Set the voice here; structure and write the surface there.
- **`apple-design` (app-intents-design)** — Siri dialog and snippets are voice-only microcopy with their own constraints (full dialog for AirPods, ≤5 disambiguation options); set the voice here, apply the intent patterns there.
- **`notification-design`** — owns notification *strategy and anatomy* (when to send, grouping, rich content); this skill writes the notification's words in the right tone.

See [ui-voice-and-tone/voice-and-tone-examples.md](ui-voice-and-tone/voice-and-tone-examples.md) for the worked voice-definition exercise, the welcome-screen before→best ladders, the tone-dial notification set, the PACE before/afters, the full this-but-not-that lists (Mailchimp + Walter's design persona), the four-tone password-reset drill, and the tone-profile worksheet.

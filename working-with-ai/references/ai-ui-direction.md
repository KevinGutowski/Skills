# AI UI Direction

*Scope: Direct and fix AI-generated UI — diagnose layout bugs in primitive vocabulary (fixed/fill/hug, padding vs gap, nesting), prompt surgically, choose prompt-vs-edit, run the independent-judge loop. Use when AI UI output looks wrong. Generation itself → frontend-design; agent mechanics → agentic-coding. Triggers: AI generated UI, fix this layout, vibe coded UI, AI slop, v0 output.*

**Sources:** [ai-ui-direction/sources.md](ai-ui-direction/sources.md) — MDS's layout-primitive essays + Cursor/Notion practitioners + 11 Dive Club interviews.

The task shape: an AI produced UI and you have to make it *right* — which is a directing job, not a generating job. The thesis (MDS): **layout-primitive literacy is the prompting skill.** If you can't name what's wrong in the layout system's own vocabulary, "sometimes not having the knowledge makes it where you don't even know what questions to ask" — you prompt into the ether and iterate blindly. The master frame (Brian Lovin, Dive Club podcast, dvEwb1Ajkwo): "we just need to make our intent legible to AI" — primitive vocabulary, named layers, reference URLs, and codified taste are all intent-legibility moves. Independent corroboration from the critique tradition (Katarina Batina, Dive Club podcast, 0YjO7wShTkQ): "our material language for building is now becoming words. We now have to give critique to our agents… The higher fidelity that designers can have in the language they use to make their work better, the better off they're going to be in an agentic era" — vague language ("this doesn't feel right") means "you're probably not going to one-shot something." Two lineages, same skill.

## Contents
- Speak in primitives
- Recognize the failure modes
- Name the tell, then pick the move
- Deslop a busy product screen
- Escape the model's defaults
- Ask before building only when the answer changes the build
- Direct the loop (generate and prompt · prompt vs edit · when words are the wrong tool · evaluate, apply review, and finish)
- Borrow, codify, and merge techniques
- Turn corrections into standing rules
- Checklist
- Relationship to other skills

## Speak in primitives

- **The three sizing behaviors** — fixed width, fill container, hug contents — are the diagnostic vocabulary (identical in Figma auto layout and CSS): "like a jacket hugging a body… if your jacket was set to fixed and your shirt was set to hug." Fill is only meaningful inside a nested container; hug suits vertical content (it can scroll), fill suits horizontal. Width and height are set *independently* — half of "broken" AI layouts are one axis on the wrong behavior.
- **Decompose before you prompt.** Real dashboards are "about three levels" of nested containers. Name the level the bug lives at (component-internal padding vs parent gap vs grid track) and address the instruction there — not "make it look better."
- **Derive constraints empirically, late.** Resize until it breaks, note the number ("minimum width on these of 184"), and only add min/max constraints "as you need them" — premature constraints in root components are how systems rot.
- **Know the framework axioms, skip the depths**: "the base pixels in Tailwind are 4 pixels. I don't need to know why." The floor for directing code is primitive fluency, not CSS mastery.

## Recognize the failure modes

- **Class-name litter**: when you can't name what you want, the model starts "littering the code with a bunch of class names" and "could just inject a bunch of random code that might make you struggle with your layout" — wrapper divs breeding wrappers. The fix is a more primitive-precise instruction, not another vague retry.
- **Token substitution**: models silently swap your values for framework defaults (Jin Park's pipeline: the AI used Tailwind's default colors — "pull the hex values and apply them as custom arbitrary values"). Diff exact colors, radii, spacing against the source design.
- **Detail loss in translation**: hand an agent a Figma mock and you lose the invisible specifics — "you want this easing curve to be exactly this value with like 0.2 like seconds" (Ryo). Carry motion and micro-detail as explicit specs, or do them yourself and hand the result over: "you do it. And then you can give it over and say, 'This is what I'm talking about'" (MDS).
- **The named-failure catalog** (Karl Koch, Dive Club podcast, 7_VEb9iDW2c) — keep a list of recurring AI bugs *with names*, so you can catch them on sight:
  - *useEffect-wraps-everything*: "The AI will go on this huge rampage of trying to like solve the Flash, but not understand that it created the Flash." Remedy: keep React's "You Might Not Need an Effect" as a repo reference doc and point the agent at it — "refer to this document" — and it finds its own unnecessary effects.
  - *Index-as-key* on list items — fine-looking until reorder/insert breaks identity.
  - *Spring-everything*: "it springs everything. Everything's a spring." Steer with named motion vocabulary instead — say "clip path," "morph" — don't accept the spring default.
  - Triage in DevTools before re-prompting: "the best place to debug a problem is is just in the browser." And accept Karpathy-style two-and-done: "it took you to know that it didn't look right to prompt it to then fix it" — the second prompt is the skill, not a failure.
- **Wrong reference point** (Kyle Xantos, Dive Club podcast, oYc_dF95VAE): when output ignores instructions, diagnose the model's anchor, not its effort — "If you thought you did what I asked you to, your reference point is wrong." The repair script displaces the old state explicitly ("completely change what you have for the matchups tab, *not what you had before*") and hands it the correct reference (he screenshots the current state and pastes it in).
- **Probe the vision model like a printer calibration sheet** (Louis Healey, Atlassian, Dive Club podcast, CqMZTg7L-wE): "I want to calibrate your computer vision model… add the image in and then create bounding boxes" — make it name what it sees before trusting screenshot-driven prompts. Finding: "the more complex the screenshot, the less it picked up — and actually it truncated and missed a bunch of elements" (low side-nav items; small icon tiles whose color "it didn't pick up at all" → hallucination). The user-facing rule: "upload a smaller screenshot or a zoomed-in screenshot… and update it piecemeal."
- **Reference-corpus overfit** (Jaytel Taste): if an auditor or repair prompt uses a taste skill, check whether the rules came from the current corpus or from a famous example skill. A neutral dashboard skill should not ban serif/editorial/fashion treatments for a poster corpus; a luxury corpus should not import beige-commerce defaults unless the source images actually show them. Ask: "Which visible evidence supports this rule?"
- **Jelly-bean-factory under-specification** (Andy Madrick, Dive Club podcast, IfPK0LwbX_0): vague style prompts yield "a million gradients and like a million tags… a jelly bean factory" — trim down, or pre-constrain with your design system (remixing legacy components through it: "we had all the pieces here").
- **Over-explained surfaces** (Luke Wroblewski, X 2122727731389685951, 2026-11-17): the output works and looks tidy, but every surface carries an intro paragraph, a helper line, a footer note, an icon in each button, and one action nobody asked for. His exhibit sets a generated share sheet (39 words of supporting copy, three actions) beside a designer's (11 words, two actions). Each sentence is true, so asking the model "is this copy good?" keeps all of it. Count supporting messages and actions per surface. The repair is under "Name the tell, then pick the move".
- **Box-centred icons** (Nil.Dev, X 2123777217994072186 → 2124194975571230845, 2026-11-20/21): the author posted an Opus 5.5 (high) payment card that looked finished and challenged readers to find two issues. The screenshot alone does not show how the card centres its icons. The follow-up demo rebuilds its edit and trash buttons centred by bounding box and measures each glyph's ink off centre by 0.17–0.41px on a single axis (the edit icon on both). It then nudges each by quarter pixels. Centring the layout box is the default in hand-written and generated code alike, and a screenshot review rarely catches a sub-pixel miss. Measure it, or ask for it by name: "optically center each icon in its button: compute the ink centroid and nudge per icon." Method and measuring script: `design-craft` (surfaces → Optical Alignment).
- The element-by-element diff checklist for mock-to-code output (type weights/sizes, exact colors, corner radii, spacing, completeness, gradient scale) lives in `design-prototyping`'s agents tier.

## Name the tell, then pick the move

Diagnosis has a second vocabulary beside layout primitives: **named generation tells** and **directional moves**. The two map onto each other.

- **Name the tell.** Generated UI clusters on recognizable defaults: tracked kicker labels above every heading, side-stripe card borders, gradient text, purple or neon-on-dark palettes, reflex cream grounds, glow halos, icon tiles above headings, nested cards, identical card grids, bounce easing, fake "live" pulsing dots, buzzword copy, and aphoristic "Not X. Y." cadence. `frontend-design` (anti-slop-catalog) lists the tells and, where available, Impeccable's detector IDs (`npx impeccable detect`), so "it looks AI-made" becomes "`side-tab` ×6, `kicker-above-heading` ×4, `cream-palette`". The brief still wins: a tell the user pinned is not a defect.
- **Pick the move, and name it.** "Make it pop" is not an instruction, but "bolder on the pricing cards, everything else stays" is. The verbs, each with its own playbook in `design-craft` (refinement-moves): *bolder* (amplify the system's own strongest moves, not more effects), *quieter* (restraint that is not generic gray-on-white), *distill*, *delight*, *polish* (classify drift, then triage), *harden*. Scope is sovereign: name the target and what must stay untouched.
- **For over-explained output, subtract to zero and re-admit.** Wroblewski's own prompt was "remove the 75% of this UI that's agent slop." That works when the agent can tell which 75%. A scoped version is more reliable than "simplify" or "make it cleaner", which tend to restyle the same content:
  1. "On [surface], remove all supporting copy: descriptions, helper text, captions, footnotes, tooltips, and icons inside labeled buttons. Keep the title and the actions I asked for. Remove actions I did not ask for and list them."
  2. "If anything is now unclear, fix the title or label, not by adding a sentence."
  3. "Restore essential instructions and consequences beside the relevant control. Aim for one short message per small surface and let it wrap. Keep required formats, costs, limits, expiry and access details exact."
  4. "List every message and action you removed, so I can restore any I need."

  Prevent it at generation with the same order in the brief: "no supporting copy in the first pass; I will ask for additions." The full rule (`copy-budget`), cut list, and exceptions live in `frontend-design` (anti-slop-catalog). Copy the user supplied is out of scope unless they name it.
- **Know which outputs are refinement and which are redesign.** A refinement keeps identity, copy, and everything out of scope. If the concept itself is wrong, redesign through `frontend-design`; never polish a look you meant to discard.

## Deslop a busy product screen

Check the wording and its visual hierarchy together with `ux-writing` (ui-voice-and-tone). Try a different measure or grouping if a clear phrase looks awkward in place. When a generated screen still feels busy after the copy pass, try the task again with less UI (adapted from gwevans’ `deslop-ui`). Start with the project's shared components and respect the brief.

1. **Name the decision.** On an import history page, the job might be to find and retry failures. Use the checks for redundant metrics and badges in `frontend-design` (anti-slop-catalog). Put Retry beside the failed run. Can you find it before hovering?
2. **Check the space before shortening the data.** If a filename truncates beside a wide blank gutter, trace the wrappers back to the shared page container. Remove a redundant inner width cap or doubled padding. Keep reading measure and deliberate limits on short forms and standalone cards. Try a long filename at laptop and narrow widths.
3. **Separate irrelevant from empty.** Drop a generated sidebar about schedules if this import type cannot run on a schedule. Keep a relevant first-use prompt, a way to clear a filter or a permission explanation (`user-onboarding` (empty-states)). For an intentional upsell, the locked feature can stay visible, use color and repeat an upgrade action. Explain the benefit and the access requirement. Show a setup button only when the viewer can actually start setup.
4. **Follow the deletion into the code.** Trace a removed tile through its props, calculation and data request. Delete code that no longer has a consumer. If the failure filter still uses the count, keep it. Check sibling pages using the shared component and rerun the task. Can someone still filter to failures, retry one and see the result?

## Escape the model's defaults

Impeccable's evaluation campaign ("The model can't roll its own dice", https://impeccable.style/research, July 2026) found that model variety is limited by *selection*, not imagination:

- **Pep talks don't add range.** 30 of 35 responses to sixteen different creative framings proposed the same concept. Changing the prompt's adjectives changes the wording, not the idea.
- **"Discard your first ideas" yields the second default.** Rejection moves the model one step along a predictable path.
- **Let something else pick.** A model ranking its own varied shortlist picked option one 27 of 30 times. Have the agent propose a grounded shortlist, then let the user, a random draw, or a seeded script assign the direction.
- **Commit first, then clarify.** Piling on cautionary rules ("don't be gaudy, keep it accessible, avoid X…") produced timid output. Ask for full commitment to the assigned concept, then a separate clarity pass.
- **Skeleton, not clothes.** A borrowed style can sit on the same template grid. Check the structure with the styling mentally removed. If it is a split hero over a row of cards, the concept has not reached the layout.
- **Review against a written promise, from fresh eyes.** Have the builder write a short direction contract (thesis, own-world palette and components, first viewport, primary action). An independent reviewer then compares the screenshots with each promise. Generic "make it better" reviews tended to make pages busier, not better.

These are one project's results on its own briefs. Treat them as strong defaults for direction prompts, not laws.

## Ask before building only when the answer changes the build

"Commit first, then clarify" above is about the *design*: commit to the concept, then run a clarity pass on the output. This section is about *questions to the person*, and the default is the same shape: build on stated assumptions unless a missing answer would change the direction, the content structure, or the delivery format. From Open Design's discovery prompt (nexu-io/open-design, Apache-2.0, `0725880`; the file says it is distilled from alchaincyf/huashu-design, which was not read directly):

- **A new project is not a reason to ask.** Neither is a first turn or an empty metadata field. A missing fact is something to infer a default for. Skip questions for local tweaks and for "just build it".
- **One batch, hard cap of five questions, then stop the turn.** Count the draft; cut the least build-critical until five or fewer remain. A second short batch later beats a fixed checklist now. No code, no tool calls, no "I'll wait" after asking.
- **Prefill every answer** with the recommendation inferred from the brief, so the person can accept it unchanged and still get a sensible build. At most six or seven options per question, labeled in the person's own words and language.
- **Never re-ask what the brief, the repo, or an attached file already answers.**
- **Do not put the visual direction to a vote here.** Naming looks in a question anchors the answer, and a model's own shortlist is not a fair draw (above). If there is no brand source, pick one direction, say it in one sentence, and build.
- **A brand source means extract, never guess.** Given a brand guide, site, or screenshot: fetch the real CSS, pull the actual color values out of it (search for the hex and color functions; do not recall a brand's colors from memory), read type from the rendered page, and write a small brand spec: six color roles (background, surface, text, muted, border, accent), three font stacks, and three to five posture rules. If the person says they have a spec but none is attached, ask for it and stop; do not invent a domain or tokens. Extracting a whole system from shipped UI → `design-systems`.
- **Say the system back in one sentence before building** ("deep navy canvas, one cyan accent, geometric display over system body"). It is the cheapest redirect the person will get.

## Direct the loop

Ten numbered moves in working order, grouped by what they are for. The numbers run across the groups; the three borrow-and-codify techniques sit in their own unnumbered section after the loop because they are optional inputs to it, not steps in it.

### Generate and prompt

1. **Substrate first** (Ryo): generate onto a constrained base — shadcn/Radix-grade primitives and "a really robust like foundational set of tokens and components" — because AI "is really good at composing patterns that exist." Then theme by hand. (Full de-slop rules → `frontend-design`.)
2. **Prompt surgically, in primitive vocabulary**, scoped to the right container level. Batch-generate options and cull ("five vastly different hover effects" → keep one, ask for five more in its direction).
   - **For polish, prompt buildable values, not adjectives** (Kevin Kold, X Article 2064972712729292800): "smooth/premium/polished" is not an instruction. Give the actual motion curve, duration, offset, blur, shadow stack, radius token, state list, and allowed variables. Start with the token block and say "use only these tokens, no one-off values." Then isolate each polish pass: "only tune the shadow stack," "only tune the entrance," "only tune pressed state." One variable at a time prevents the agent from compensating in unrelated places.
   - **Brief a design generator with a committed style direction** (Sleek's `design-mobile-apps` skill, 2026): when the user gave anything to ground it (reference images, apps they like, adjectives, things to avoid), or when you want variations, write one paragraph per direction. Cover mood in two or three adjectives, the color *strategy* (its logic, not hex values), the type feel, the layout philosophy, the component style (radii, borders vs shadows, nav treatment), imagery, and one or two distinctive details. A paragraph that only sets a mood reads as a hint, so commit to a palette, a type direction, and a feel. On app screens, put the personality in color, type, and imagery rather than in unusual layout or navigation. The generator sees only what you pass it, so describe local references in the paragraph, borrow their patterns, and leave their branding, content, and names behind. Pass a bare request through unchanged.
   - **Hand Figma properties over explicitly.** When using Figma/MCP context, do not assume the bridge preserves every relevant style. Point at the current selection and list the properties the agent must read: padding, gaps, token names, colors, radii, type sizes/weights, shadows, motion notes, and known variants. Treat the file as a hypothesis for the build, not the final state system.

### Prompt vs edit

3. **Prompt vs edit**: don't prompt "change P8 to P4" when you can edit the value directly (MDS's named anti-pattern) — prompting is for structure and behavior; direct edits are for values you can already see. Lovin's version: "Why are you spending money to nudge something in code? Just like go change the class" — with the **batch exception**: "I'm okay saying nudge this four pixels to the left if I can bundle that with like six other prompts" (one agent run amortizes many nudges; lone nudges get hand-edited). Third path (Kyle Santos, Dive Club podcast, HcLz3ikw-n0): a visual editor where you tweak values directly then "hit apply" to write them back through the agent — "keeping you out of the prompt loop." The end-state role: "AI pilots" — "there's still going to be the need for someone to understand what they're doing and what makes it good."

### When words are the wrong tool

4. **Prompt the symptom outside your wheelhouse** (Ryan Moshi, Dive Club podcast, onQY0PrUulw): when you can't name the right mechanism, prescribing one is risky — telling it "just use transform scale or just like scale up the canvas size, that might have been bad direction. Instead, just telling it like here's what's happening. It's blurry. Can you make it sharp?" Two failed tries → "dig in and try to learn it myself." (Inside your wheelhouse, primitive vocabulary still wins — this is the fallback, not the default.)
5. **Sketch beats words for spatial intent** (Ron Goldin, Dive Club podcast, UkQpgslyR3A): "when something is off in Claude, I could back and forth with it in words for like 10 minutes or I could go to Figma and sketch it out in 5 minutes" — dual-task between the agent building and a sketch surface. Same family as Madrick's labeled keyframe sketch (under "Borrow, codify, and merge techniques"). And have the agent reflect rambles back (Marvin Schwaibold, Dive Club podcast, KpJs7mZYErg): "ask me clarifying questions if you're unsure of my prompt cuz I'll ramble or send a voice note" — then it spits "basically my idea back to me" for confirmation before building.

### Evaluate, apply review, and finish

6. **Evaluate agents by how they drive** (Tommy Geoco, Dive Club podcast, OYNoy468kS8): don't judge a model/tool on one-shot output — "you have to drive them for a little while. When you drive it with intent and you're just like… that's wrong fix, that's wrong fix, and you do that a few iterations, I think then you have a good feel." (Turning those corrections into standing rules → "Turn corrections into standing rules" below; mining a whole session for the corrections worth keeping, including silent edits and reverts → `design-systems` field notes, "Capturing session corrections as rules".)
7. **Build once, then discover missing states by touching it.** A static mock rarely names every state. After implementation, operate the component and add the states the live thing reveals: idle, hover, pressed, loading/working, disabled, success/error, empty/overflow, snap-caught, drag-release, and reduced-motion. If a number hard-cuts, make it roll or cross-fade; if a task is working, prefer a calm state treatment over a default spinner when the wait is short and controlled. The user feels the state system, not the screenshot.
8. **Apply review notes the way the reviewer works** (Kosta, tactile-design, distilled from hundreds of pixel-level review notes). A designer's note is usually one element and one change, so:
   - read it literally, and ask one short question only if it is ambiguous;
   - find the neighbour and the existing recipe (role constants, a sibling component) and match it exactly before inventing a value;
   - make the smallest change in the system's units (2px, one ink or token step, 5% of opacity or scale), and don't bundle unrequested changes;
   - apply an agreed system rule to matching instances in scope. For a local request, check sibling pages for side effects and leave unrelated instances alone.
   - leave the other theme alone unless it is named, and never let a theme change alter sizes;
   - preview empty, loading, error, shortest and longest data in both themes, at 4–8× zoom;
   - report in plain bullets: what changed, where, and anything that conflicts with an earlier rule.
9. **Judge in a fresh context**: have an independent judge with its own context window evaluate the output against explicit criteria. When a deterministic detector runs too, form the design judgment *before* reading its output, then reconcile the two (`interface-review` owns the two-pass critique) (the pattern, loadout, and rationale live in `design-prototyping`'s agents tier #4; criteria sources: `design-principles`, `design-craft`).
10. **Fundamentals gate the polish stage** (MDS's skateboard maxim): "Have fun dropping into the bowl" — speed is real, but output you can't diagnose is output you can't finish.

## Borrow, codify, and merge techniques

Three ways to bring outside taste or a diverged build into the loop above. None is a prompt-vs-edit question; use them when a reference, a taste corpus, or a second build exists.

- **Rip techniques from reference URLs** (Santos): "I dropped in this URL and I said, 'This technique is awesome. I want it applied to our components. Go do that'" — then extrapolate the theory, not the snippet: "take the same theory but make it stronger. Maybe do like five layers." When the reference is a whole page or a recording rather than one technique, capture it properly and write a full build prompt with a reference boundary: [reference-to-build-prompt.md](reference-to-build-prompt.md).
- **Codify taste as an auditor** (Santos): curate ~15–20 CodePens/posts/tweets from designers you admire into a skill that runs as a "visual design interaction design auditor" subagent. Iterate by re-synthesizing, not stacking: zoom "back to the source material and think about what the general philosophy becomes" when adding a perspective. Caution: "don't don't create one skill that is every designer you've ever thought was cool." When the source is a visual reference corpus rather than posts/code examples, use `creating-skills` (converting-visual-references-to-skills) to extract the taste rules; this reference owns applying those rules as an auditor or repair loop.
- **Style-transfer merge** (Madrick): when a designer build and an engineer build diverge, don't reconcile by hand — "Can you keep all the functionality of the engineer's version and give it all the styling that I have here." For motion, prompt with a labeled keyframe sketch — "a picture's literally worth a thousand words" — labeling each state in the drawing.

## Turn corrections into standing rules

Every design correction the user makes is taste the agent lacked. Unless it is written down where the next session reads it, the next session repeats the mistake. This is the method from Emil Kowalski's `learn-taste` skill (MIT, rev `64eb3de`), paraphrased.

- **Only the user's taste.** Every rule traces to something the user said, edited, or confirmed. Never add one because it seems like good practice: your own taste is what the user was correcting.
- **Collect all five signals, not just explicit corrections:** a stated correction ("shadow, not a border"), a silent edit (the user changed `400` to `200` in a file you wrote), a run of nudges (record where they landed, not each step), a revert or a variant picked over another, and a confirmed non-obvious choice a fresh agent would plausibly not repeat. Skip functional bugs, one-screen content, and corrections to your understanding of the task.
- **Filter.** Would a fresh agent building a *different* component here make the same mistake? If not, skip it. If an existing rule already says the same thing, that rule failed: make it stricter (a number, a token, "never") instead of adding a duplicate. If an existing rule contradicts it, show both and let the user pick.
- **Generalize to the class level.** "The pricing card gets a shadow" is too narrow, and "never use borders" breaks inputs and tables. "Raised surfaces (cards, popovers, menus) use `shadow-raised`, never a solid border" is the right level. Two components corrected the same way is evidence for the class level.
- **Never invent the why.** Use the user's reason in their words. Otherwise propose one marked *inferred* and get it confirmed, because the next agent extends a wrong reason to cases it does not fit.
- **A check beats a sentence.** When a violation is matchable in code (a banned value, a raw hex, a forbidden property), propose a lint rule, token restriction, or test, and keep a one-line rule so the why is recorded. A sentence in a long file gets skipped when context is full.
- **Write it where it will be read.** The default is DESIGN.md under a matching section, with a comment holding the date and the user's words so later conflicts show which rule is newer. A section that grows past about 40 lines and matters only to some tasks moves into a project skill. If neither CLAUDE.md nor AGENTS.md points to DESIGN.md, propose adding the line "Before building or changing UI, read DESIGN.md." Do not edit those files without approval. DESIGN.md structure → `design-systems`.
- **Propose, then stop.** Present each candidate (what the user said, the rule, the why, where it goes) and write only what the user approves. Never fix existing violations a new check finds without asking. Same human-acceptance gate as the library's agent-standard governance (`docs/skill-library-ops.md`).

## Checklist

- [ ] Complaint translated into primitive vocabulary (which container, which axis, which behavior) before prompting?
- [ ] Generation running on a constrained substrate (real tokens + primitive components), not from scratch?
- [ ] Output diffed against source for token substitution and detail loss (colors, radii, spacing, motion values)?
- [ ] Polish prompts use exact values/tokens and one isolated concern, not adjectives like "premium" or "smooth"?
- [ ] Known Figma properties and component states were listed explicitly, and live use surfaced any missing states?
- [ ] Taste/auditor rules traced to visible source evidence, not borrowed from a different reference corpus?
- [ ] Value tweaks edited directly; prompts reserved for structure/behavior?
- [ ] Review notes applied literally, matched to the existing recipe, in the smallest unit, to matching instances in scope, and reported with any rule conflicts?
- [ ] Generation tells named, with catalog IDs where available, and each fix chosen as a named move (bolder/quieter/distill/polish/harden) with an explicit scope?
- [ ] Supporting copy and actions justified, essential instructions still visible, and removed UI checked for orphaned code and shared consumers?
- [ ] For a new direction, did something other than the generating model pick from its shortlist, and was the concept committed before the clarity pass?
- [ ] Questions asked only where the answer changes direction, structure, or format: one batch of five or fewer, defaults prefilled, brand values extracted from the source and said back in one sentence?
- [ ] Independent fresh-context judge run before calling it done?
- [ ] Session corrections proposed as class-level rules with the user's why (or an *inferred* one awaiting confirmation), and written only after approval?

## Relationship to other skills

- **`frontend-design`** — generates the UI well (de-slop substrate, distinctive aesthetics); this reference takes over when output needs direction and repair.
- **`design-prototyping`** — the agents tier owns the broader prototyping workflow, the mock-diff checklist, and the judge pattern; this reference is its layout-diagnosis sharp end.
- **[reference-to-build-prompt.md](reference-to-build-prompt.md)** — building from someone's page, recording, or HTML: evidence capture, the spec, the reference boundary, the originality audit.
- **[agentic-coding.md](agentic-coding.md)** — agent workflow mechanics (plan mode, prompt protocol, topology); this reference is UI-specific direction.
- **`creating-skills` (converting-visual-references-to-skills)** — turns a curated image corpus into reusable visual-taste criteria; this reference uses those criteria to steer, audit, and repair generated UI.
- **`design-systems`** — the bricks/DS-as-AI-context doctrine that makes step 1 possible.
- **`design-craft`** (incl. its `emil-kowalski` reference) — the polish criteria the judge enforces.
- **`frontend-design`** (anti-slop-catalog, surface-modes) — the named tells with detector IDs, the craft floor, surface modes, and the direction contract; **`design-craft`** (refinement-moves) — the playbook behind each directional verb.

> **Staleness note:** Tailwind/Figma specifics (4px base, auto-layout terms) are 2025–26-era tooling; the primitive-literacy thesis, failure-mode taxonomy, and direct-the-loop discipline are the durable layer.

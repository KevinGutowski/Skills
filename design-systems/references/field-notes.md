# Design Systems — Field Notes

Depth moved out of SKILL.md: full source list, worked examples, outcome numbers, and playbook specifics. SKILL.md keeps the rules and one load-bearing quote per lesson; this file keeps everything else.

## Contents

- [Full source list](#full-source-list)
- [Intuit: the token death spiral](#intuit-the-token-death-spiral)
- [Zalando: multi-sub-brand worked example](#zalando-multi-sub-brand-worked-example)
- [Field operations details (Atlassian, Booking, GitHub, Back Market — Config 2024)](#field-operations-details-atlassian-booking-github-back-market--config-2024)
- [MDS: handoff mechanics](#mds-handoff-mechanics)
- [Apple WWDC 2017 session 809: the designer↔engineer layer](#apple-wwdc-2017-session-809-the-designerengineer-layer)
- [Atlassian: the DS-as-AI-context playbook](#atlassian-the-ds-as-ai-context-playbook)
- [Worboys counter-position details](#worboys-counter-position-details)
- [MDS: systems are a dial details](#mds-systems-are-a-dial-details)
- [Dive Club deltas — full quotes](#dive-club-deltas--full-quotes)
- [Motion as a design-system layer (Nabors)](#motion-as-a-design-system-layer-rachel-nabors-animation-at-work-a-book-apart-2017)
- [MailChimp pattern-library prework](#mailchimp-pattern-library-prework-the-ux-reader-2014)
- [Linear theme tooling and redesign substrate](#linear-theme-tooling-and-redesign-substrate)
- [Soleio: UFI, Canon, and the Dropbox illustration strip-out](#soleio-ufi-canon-and-the-dropbox-illustration-strip-out)
- [Impeccable: PRODUCT.md / DESIGN.md / surface brief](#impeccable-productmd--designmd--surface-brief)
- [Capturing session corrections as rules (Kowalski)](#capturing-session-corrections-as-rules-kowalski)
- [Tactile design: neutral roles and derived tokens](#tactile-design-neutral-roles-and-derived-tokens)
- [skills.sh Design topic: code-side composition, persisted systems, third-party extraction](#skillssh-design-topic-code-side-composition-persisted-systems-third-party-extraction)
- [Sten: meaningful systems](#sten-meaningful-systems)
- [AI-context inputs: polish tokens and taste separation](#ai-context-inputs-polish-tokens-and-taste-separation)
- [Words and living standards](#words-and-living-standards)
- [Misc details](#misc-details)

## Full source list

Moved to [sources.md](sources.md).

## Intuit: the token death spiral

(Nate Baldwin, Intuit, Config 2024)

- The math: **1,347 component tokens × 13 themes × light/dark ≈ 35,000 tokens**. Teams imported all of them to reference one value.
- Cure: a **minimal semantic set** "reusable across the widest range of use cases, named with enough specificity to be useful," plus a formalized taxonomy.
- Payoff: TurboTax's full visual refresh shipped "in weeks rather than months."
- Companion failure: Intuit's "20% of a product may be uniquely styled" rule died because nobody could measure it — rules must be actionable and enforceable or they're vibes. Contrast Uber's ~80% adoption target, which works because dashboards measure it per screen.
- "We were so loosey-goosey it's hard to say if we had a design system" — internal customers "wanted us to tell them no from time to time."
- Theming workshops deadlocked on abstract constraints; building a live theming editor first let designers react to something real — "opinions should be rooted in a vision."

## Zalando: multi-sub-brand worked example

(Config 2024)

- **Token refinement**: pure-semantic also fails ("we would have ended up with a huge list") — keep component tokens, but rationed: a carefully assessed, limited set, **kept private/unpublished** so consumers never see them.
- Their whole color system: **~35 semantic tokens** — one shared hover token, one pressed token, one disabled-opacity token (transparent works on any background).
- Token system and first theme were built **in parallel**; governance principles were written only after theme #1 shipped.
- Theming frame: "how much variation can we allow without breaking the experience, and what level of brand integrity do we want to maintain?" Often what looks like sub-brands is *distinct categories of one product* needing graded distinction.
- Themes explored on an **incremental / evolutionary / revolutionary** spectrum; each theme's personality derived by **re-weighting existing brand character traits** (luxury = more values-driven, less playful) so themes extend brand architecture rather than fork it.
- Scope rules that held: theme everything **except major layout, motion, and new features**; theme display/headline type only (body styles are too widely embedded); tactical colors (error/success) identical across all themes.
- Governance principles after theme #1: "**one page, one theme**" and "prioritize coherence — no theme steals the spotlight."
- **Outcomes**: engagement doubled; 40+ luxury brands onboarded the next month; 120+ components themed.

## Field operations details (Atlassian, Booking, GitHub, Back Market — Config 2024)

- **Atlassian — adoption as a ratio**: adopted ÷ (adopted + native/custom/third-party/hard-coded), per offering (buttons 67% vs color tokens 98% in Jira); split existing code vs new code (50% existing, "80% of all new development," target ~90% of new dev). **Not all adoption is good adoption**: 33% of Jira's buttons were detached/overridden instances — high numbers don't make sweeping changes safe.
- **Atlassian — sell developer productivity** while the visual refresh isn't ready: "saving about 130 engineering years this year… building layouts about 35% faster with up to 80% less code." Primitives beat the 20th card component — help developers compose instead ("90% of all new layouts use our primitives").
- **Atlassian — shift enforcement left**: ~100 ESLint rules + codemods surface DS guidance in the IDE; migrations needing product decisions auto-generate tracked issues; for big changes the **DS team does the migration itself** (feature-flagged, dogfooded) — months → days, at the cost of owning unknown product code ("a fine line between defining what good is… and policing everyone").
- **Booking — release discipline**: breaking changes **once a year** with a one-month preview + automated migration scripts; monthly role-scoped changelogs; a **design API** enforcing cross-component prop-name consistency ("it's called a start icon in buttons *and* in input fields"); **slots over opinionated components** ("product teams evolve faster than we can support — flexible containers + strict guidelines"); build *integrations* before features (the icon pipeline generalizes to illustrations). Their study: most user time is lost in **documentation** — docs quality is the highest-leverage multiplier.
- **GitHub — dark mode as adoption trojan horse**: a wildly popular feature that *visibly exposes* non-compliant UI.
- **GitHub — the values oasis**: an autonomous DS team drifting from how the org works — "the longer you've been working in a branch without pulling from main, the more conflicts you'll experience." DS is "a shared responsibility between engineering, product and design"; org placement (design org vs eng org) is a real lever. The oasis concept is Will Larson's (lethain.com/values-oasis); his durable rule: "**lead through ambiguity, and advocate through disagreement**" — model solutions where process is *missing*; where values *conflict*, advocate for org-wide change rather than modeling a private alternative, or the oasis dries up when you leave.
- **Tension to hold**: Atlassian says adoption "needs to be ground up — if your designers don't like it, it's not going to make it into your product"; GitHub's survival story is all leadership alignment. Both, scale-dependent.
- **Back Market — A/B test the system**: DS teams "make decisions without fully understanding the business implications" — test component changes *product-wide* (a focus improvement helps on one page, pays off on the next; single-page tests misread it). Architecture: per-component bundle splits + a proxy component that picks A/B from a feature flag — no app-code changes, no throwaway code. Humility datum: their expert-intuition star-icon refinement **decreased** conversion — "we want evidence to protect us from ourselves."

## MDS: handoff mechanics

(Matt D. Smith, Shift Nudge — youtube 4p5LzrAYN30 · PFi9WfNUlps)

- "The term handoff is not even really a great way to look at it" — Andy Ingram: the concept "has a strong smell of waterfall." It's an ongoing conversation, not a deliverable.
- Declare your grid as an error-correcting code: "if you see something that's like 27 pixels you know go ahead and feel free to make that 28 or 32" — the stated system lets developers fix your slips.
- Ship at "about 90 complete" with a wiggle-room map: tell developers "which parts of the design are set in stone and which are flexible" — the last 10–20% "is going to have to happen in the browser."
- Cover the four forgotten states — "error empty loading overflow" — plus an interactive-state pack: hover/focus/disabled, motion references, tab order.
- Follow up on a 1/3/5-day cadence, and check the ego at the door: "i need to lose my ego about my great design and and actually listen to the person who's going to be coding it up."

## Apple WWDC 2017 session 809: the designer↔engineer layer

(*"Communication Between Designers and Engineers"*, lost session, via WWDC Index archive)

- **Same terminology** — use platform-correct names (that "pop-up/modal" is an *Alert*; it's a *Navigation Bar*, a *Tool Bar*, a *Switch* — not header/drawer/toggle); the HIG and API reference docs are the shared dictionary. Cheap fixes: a 30-minute terms-only postmortem, or a report of breakdowns caused by terminology confusion.
- **One source of truth** — agree up front on the "single place where all of the approved deliverables can be accessed"; no mockups-on-a-server + strings-on-a-wiki + assets-by-email.
- **Thoughtful focus before custom UI** — write down all use cases together, start from "standard patterns and resources you get for free in the SDK" (free accessibility, stable implementations), and "build accessibility considerations up front"; *then* ask whether custom is worth it.
- **"Show more than tell"** — an animation spec = curve graphics + parameter value pairs + "the exact API reference," coupled with a video; designers opening Xcode (asset catalog, storyboards, the object library's real control names) pays twice: "Using the same tool helps build empathy, keeps you informed, and thereby build credibility." Review face-to-face while in context — "grab your designer or engineer teammate while your project is still open and before you're about to check in your work." (Prototyping tiers and tooling → `design-prototyping`.)

## Atlassian: the DS-as-AI-context playbook

(Louis Healey & Kyler Hall, Dive Club, CqMZTg7L-wE — the most complete field implementation of DS-as-AI-context to date)

- **Pre-coded template hybrid — hand-code the chrome, let AI modify.** Don't make the model generate your shell from instructions; give it a working template: "the agent… is actually very, very good at just changing the code that already exists, when before… it was taking nothing and trying to build everything." Error rate "from maybe half of the prototypes [having navigation issues] to probably nearly zero." Chrome fidelity is what the template buys: before it, "people were spending like maybe two or three hours just trying to get that topnav and side navigation pixel perfect, because that's what makes you feel like you're in an Atlassian experience" — and customer tests need that frame to read as real.
- **Config-object constants kill recurring hallucinations.** The model's pre-trained knowledge "would just pull in a really old Jira logo" — fixed by "a configuration object of just some hard constants" (logos, brand values) the agent reads instead of remembers.
- **Recipes for add-ons:** "a code blob with some instructions" per modification (e.g. paste-in dark-mode switch) — packaged moves for the things the template doesn't cover.
- **AI legibility is now a naming criterion.** Every component doc carries "a translating from Tailwind section — if you see these class names, actually it should be this React code" (Healey). And the naming question has a new judge: "why do we call it a lozenge component if the industry doesn't have a lozenge component, or why do we call our prop appearance versus variant" (Hall) — idiosyncratic names the model can't predict are a tax you now pay per generation.
- **Curate, don't dump.** "We try and describe, I guess, the 80% mark for most of these components… if you give it all of those different types, it will hallucinate more and more" and start cross-breeding props. Their context file: ~5,000 lines vibe-coded at first, "settled on something more 2 to 3,000 lines" covering 20–30 components — not the full library.
- **Generate docs from the monorepo.** The old failure: "if we want to document something, [we] document in five different places." Docs now derive from the code source of truth, so the AI context can't drift from the components.
- **The remit explosion.** "The design system remit has just blown up into like anyone in the organization can essentially ship" — the DS team's surface is no longer "just this 1% box that is the design system" but everyone whose agent emits UI. Plan headcount and docs for that audience.
- Enablement and adoption mechanics around all this (pilot teams, distribution, training) → `working-with-ai` (ai-enablement).

## Worboys counter-position details

(Cam Worboys, Cash App — Dive Club, KH9GBasDTI8)

- Components don't guarantee quality — he built the worst possible screen entirely within the system; "a poor quality product is the result of bad decisions, not a bad system." The missing layers: **patterns (rules) + product primitives + governance** — a *recipe book*, "quality as an outcome of doing the right things… ingredients alone are not enough to make you a good cook."
- **The speed paradox**: a DS screen took 12 minutes vs 2 hours freehand — but the slow version "designed new and exciting ways." "Great ideas never start with a system, they start with a sketch."
- Create-then-lint at scale: Wise built plugins translating whole screens into compliance.
- Expression examples: Wise spent 700 hours on its headline typography; Cash themes the app hot-pink when you buy a hot-pink card. "Be deliberately different… because what's different gets remembered and what's remembered wins."
- AI extension (Superside): store the DS **plus unstructured brand data** in one knowledge graph — graph RAG gives token-exact retrieval *and* brand-level abstraction; fine-tune image models (LoRA) on brand art and bring generation back inside the design tool. "That ground truth of your design data is the most valuable thing there is."

## MDS: systems are a dial details

- Size the investment to the pain: "is this design system solving a legitimate problem? And if it is, how deep do we need to go?" Sometimes "maybe everybody just Pinky promises we're going to use four" and multiples of four beats building a spacer component.
- "It's almost critical that you don't have a system when you're when you're exploring new ideas" — and "Sometimes it's nice to just break the system completely and then rebuild it in a way that makes more sense to you."
- Loop back: re-evaluate early components as the system grows around them rather than letting them ossify.
- Career warning: designers who've only ever assembled from a DS lose generative craft — "I'm not even sure where to begin. I've just always used this design system… I just don't even know how to inject any craft."

## Dive Club deltas — full quotes

- **Primitives once, extrapolated forever** (Brian Lovin, Notion, dvEwb1Ajkwo): "if you spend the time really really really sweating the details on a good set of primitives once, AI's so good at not only reusing, but also extrapolating" — e.g. "take that general idea and just extrapolate it" when a tertiary button moves to a taller card. The economics of DS investment flip: hand-sweat the primitive set, let agents do the long tail.
- **The landfill warning** (Luis Ouriach, Figma, Pn2G7JhxNKc): "the less we invest in a system, the more we're going to generate just honestly rubbish into our systems that will just pile up like a landfill over the next couple of years, and somebody's going to have to fix it." The alternative: "treat those systems as a centerpiece for change" or budget for the consultant who shovels it later.
- **Drop the label** (Ouriach): "taking the label of design system off what we're doing is going to help. It's going to bring you out of the corner and out of the silo and to the center of an organization's change" — reframe from "what is a component" to "the company's system of approaching acceleration."
- **Over-tokenization** (Ouriach): "an over-tokenization of something can mean it's so robust we can't deviate from it." Place yourself on the experimentation↔commitment line per product stage — and re-ask the question now that agents read raw values in seconds: "does the tokenization actually help you at that point?" (Complements Baldwin's opinions-are-the-product: tokens encode opinions; too many encode paralysis.)
- **Siblings, not twins** (Cam Worboys, KH9GBasDTI8): multi-brand DNA done right is "shared foundations that make it feel like it's a block designed product, whether that's type, some shared like base tokens, approach to the grid, and then there are these unique personalities that get put on top of it that allow each of the brands to shine."
- **Peak library?** (Steven Haney, Y0n6F9VlLVc): "is this peak library?… because everyone's building with them, the AI trains on them more. It gets better at them" — established stacks have AI-gravity; weigh that lock-in when planning a DS's underlying stack.
- **Codify late** (Derek Briggs, PixelJanitor — Dive Club S4 "Creating a design culture of craft"): build a component, use it in a few places, and "allow the API [to] create itself based on the usage" (bracket fixes a caption garble) — only then document it into the system. Codifying on first use freezes a guessed API; usage reveals the real one.
- **Build bricks** (Ryo Lu, Cursor, Dive Club + Dialectic '25): "because AI is really good at composing parts… we need to like build bricks. Really good bricks" — suck the core patterns out of shipped product into the system so agents compose instead of reinvent. The DS/design team's emerging job: "help people like D slop" — engineers throw a Figma mock at an agent and lose exactly the details the mock encoded ("you want this easing curve to be exactly this value… the AI won't know what that is"). The designers' edge to build on: "AI really sucks at the things you all are good at. It's like all the details that we care about."

## Motion as a design-system layer (Rachel Nabors, *Animation at Work*, A Book Apart, 2017)

- **Timing scales as tokens** (ch. 3, "Anatomy of a Web Animation"): "Just as with easings, durations can be arranged into reusable sets, with different durations for color changes, localized reactions like button presses, and large movements… we can use timing scales. The concept is similar to modular scales in typography: all values are related, and if you combine them with a vertical rhythm, a piece exhibits overall harmony." "You can generate a timing scale the same way you generate a typographic scale" — her example is Fibonacci-inspired (100 + 300 = 400, 300 + 400 = 700), which makes it "easy to line overlapping animations up to end at the same time." Salesforce's Lightning Design System "uses timing scales to let developers tokenize their timing values."
- **The orchestra metaphor** (Amy Lee, "prototyper at Salesforce by day and musician by night," who first introduced Nabors to interlocking timing values on Lightning): a timing scale "is about an agreed-upon synchronization of animation choreography. Imagine how an orchestra might play together. Without a common timing system, each player would drift through the score at their own rate. However, if we agree that a quarter note is 400ms long, then we all can play together at a peppy tempo of 150 beats per minute."
- **Microanimation vocabularies** (ch. 4, "Communicating Animation"): combine easing + duration + properties "to create microanimations with descriptive names like 'pop,' 'fade,' and 'slide.'" Microanimations compose into macroanimations — "a modal that fades onto the screen then pops to grab user attention. We might then label that combined animation as an 'alert,' and use it over and over again." Codified, they "form animation vocabularies that yield huge benefits when it comes time to document visual deliverables with text." Lightning ships these as composable presets — "Salesforce engenders brand compliance by providing easy-to-reach-for defaults," choosing "to lead by examples and easy, composable presets, providing a path of least resistance" over lengthy rationale docs.
- **Pave the onomatopoeia cowpaths**: "Many of these microanimation names start as friendly onomatopoeias around a meeting room table: swoosh, zoom, plonk, boom." People "hold a sound longer to indicate extended duration: 'Can you make it more like *voooooosh* and less like *voosh*?' It makes sense to 'pave the cowpaths' and adopt the words your company is using already."

## MailChimp pattern-library prework (*The UX Reader*, 2014)

- **Refactor before the redesign screenshot exists.** MailChimp started months before seeing the new look, combining repeated CSS into reusable patterns so the redesign had a substrate. Their proxy metric was total CSS size; before launch they "managed to cut about 120k from our CSS."
- **Pattern library as shortcut + test page.** The first internal "cheat sheet" gave front-end developers a faster way to use shared classes and a page that exposed whether pattern CSS changes broke app screens.
- **Systemize the boring surfaces.** The slat pattern began on high-traffic dashboards, then generalized to Segments, Conversations, and Exports. The payoff was speed plus quality: "Adapting our slat system to the Exports dashboard took me all of 45 minutes," including mobile.
- **Parallelize foundation and interior.** One group refined the slat pattern while others worked forms, page structure, and navigation; the shared system let them work independently from "a common place."

## Linear theme tooling and redesign substrate

- **Minimal inputs, generated aliases.** Linear's redesign moved theme creation toward three knobs: base color, accent color, and contrast. The system then generated aliases for surfaces, text, icons, controls, elevated layers, and translucent parts. This keeps theme variation coherent because teams adjust relationships, not dozens of independent swatches.
- **Contrast as a product token.** Contrast is not only an accessibility audit after the fact; it is an input that can generate higher-contrast themes and make light/dark modes more legible without forking the palette.
- **Live product as the color editor.** During the 2026 refresh, Linear used an internal dev-toolbar color picker exposing hue, chroma, lightness, contrast, and individual design tokens. People could experiment in the actual app, share recipes, copy token JSON, and import it into Figma. This inverts the usual laggy loop of Figma mock → PR → preview → review.
- **Chrome chroma budget.** The refresh limited how much Linear's blue influenced chrome calculations so the product felt more neutral and timeless. Treat brand color in dense tools as a scarce resource: too much tint makes the workbench feel saturated and competes with content.
- **The pattern in one line.** define a few intent inputs (base color, accent color, contrast), generate aliases for surfaces/text/icons/controls in LCH/OKLCH, and expose contrast as a user/system axis. For redesign work, tune tokens inside the live product with an internal color tool, then sync landed JSON values back to Figma so the system follows reality.

## Soleio: UFI, Canon, and the Dropbox illustration strip-out

Soleio Cuervo (early Facebook design, Dropbox Head of Design); quotes are verbatim auto-caption text, garble fixed in [brackets]; video IDs in [sources.md](sources.md).

- **Ship the controversial feature as a rider on consolidation** (Soleio, Design MBA): the Like button reached production inside a platform-consolidation project — "we staffed a project that we called the ufi the universal feedback interface… we had years of commenting code across all the different products and features that we had built that needed to be standardized we needed to have one component for how it appeared to the end user one point of integration into privacy into Newsfeed into all the algorithms and ideally like a an interface that could be hot swappable across different contexts." The DS lesson cuts both ways: standardizing scattered implementations into one component is real system work — and the consolidation project is also how a years-blocked feature gets to ship.
- **Icon choices are brand decisions** (Soleio, Design MBA): thumbs-up beat heart/star "because of poke and because of the universality of the hand as a visual symbol it just felt very face Booky to use a hand" [Facebooky].
- **Facebook's first UI library was named Canon** (Soleio, Cults & Culture): "we had our our first UI Library we called Canon" — naming the library is part of making the system an institution rather than a folder.
- **The Dropbox illustration strip-out** (Soleio, Cults & Culture): "we had gone through a short work Sprint where we stripped out all the illustrations from Dropbox and it felt cold and utilitarian and… we sort of lost the soul of of the business." The reversal's rationale: "we are visual communicators we can convey really abstract Concepts visually in a manner that like no 10 or 12 or 15 words can really capture" (e.g. the laptop-on-fire support illustration) — and it led to "an official illustration team." Expression layers (illustration, motion, icons) are system content, not decoration; cf. the expression-team rule in SKILL.md's Team design section.

## Impeccable: PRODUCT.md / DESIGN.md / surface brief

Paul Bakaus, Impeccable (https://github.com/pbakaus/impeccable, Apache-2.0, screened at `b3ced85`, 2026-11-09), paraphrased:

- **Split the agent-facing record by authority** **PRODUCT.md** holds product truth (audience, job, constraints, platform). **DESIGN.md** holds durable visual decisions as YAML tokens plus prose, in the portable section order of Google's design.md spec (https://github.com/google-labs-code/design.md): Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts. A small **per-surface brief** holds one route's strategy (visitor mode, direction, open decisions). Tokens are normative and prose explains how to apply them. Values the spec's component sub-tokens cannot carry (shadows, motion, focus rings) go in a sidecar, not invented fields. Never overwrite an existing DESIGN.md silently: offer refresh, overwrite, or merge.
- **Write the system record from the built world, not before it.** In Impeccable's account, a rulebook written before the build gets defended against reality and gives drift checks an unstable target. Document after the first build lands. A missing DESIGN.md does not mean there is no system: document the coherent identity already in code instead of inventing a new one.
- **Make off-system values checkable.** Once the record exists, a font, color, radius, or font-size outside it is drift until shown to be intentional. Impeccable's detector flags these as `design-system-font/color/radius/font-size`. Treat each finding as a question: use the documented value, or add the value to the system on purpose. Named generation tells → `frontend-design` (anti-slop-catalog).
- **Extract by intent, not resemblance.** Promote a pattern after about three uses *with the same intent*. Two buttons that look alike but serve different purposes stay separate, and visual similarity alone is no reason to merge behaviors. Premature abstraction is worse than duplication. Tokens need semantic meaning; a token for every value is noise.

### Writing a DESIGN.md from evidence: repo mode vs URL mode

Julien Thibeaut, `create-design-md` skill (https://github.com/ibelick/skills, MIT, `aa3806d`, read 2026-12-04), paraphrased. It adds the evidence rules the Impeccable bullets above leave open: what each kind of evidence is allowed to establish, and how to keep the frontmatter valid.

- **The evidence decides what the document may claim.** With the repository at hand, use it; a live URL can confirm how things render but does not replace the source. Repository evidence can establish values, token names, which component owns what, and stated rationale. A source counts only if the product in question imports or renders it, so proposals, migrations, examples, legacy code and similarly named packages are excluded. A public URL alone establishes only what renders: computed values and visible patterns. It cannot establish internal token names (keep an exposed custom-property name only when its declaration and its use are both observable), ownership, rationale, or whether a pattern is intended. Label that output a *reconstructed draft*, and let its Overview state only the site's visible purpose.
- **Record each candidate as role, value, source, scope, recurrence, confidence.** Drop the uncertain ones, local styling with no contract behind it, and anything that changes no implementation choice.
- **URL mode: three proofs per claim, or omit it.** *Observation*: it is visible or computed on the rendered page. *Basis*: the computed value matches a loaded declaration or custom property, or recurs for the same role across the samples (the source samples the page plus up to three same-origin pages of distinct templates, at desktop and mobile widths). *Consequence*: it changes an implementation choice. A rule recurring on only one template is scoped to that page, not the site. A screenshot alone never sets an exact value.
- **A Don't needs a source that states the prohibition.** Outside the Overview, every sentence must change an implementation choice; component inventories and generic advice are deleted.
- **Map to the schema before writing prose.** Order: evidence, export target, schema mapping, reject invalid shapes, then Markdown. Prose drafted first and YAML retrofitted afterwards is how invented token names get in. Do not derive `sm`/`md`/`lg` steps from utility classes: a source with only `--radius` becomes `rounded.base`.
- **Lint passing does not prove the frontmatter is usable** (checked here with `@google/design.md` v0.4.0, 2026-12-04). Typography entries must be named scales with schema fields (`fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFeature`, `fontVariation`). A scalar `sans: Geist` produced only lint warnings with exit 0, and `export --format css-tailwind` then emitted an empty `@theme`, also with exit 0. After `npx @google/design.md lint DESIGN.md`, run one export (`--format` takes `css-tailwind`, `json-tailwind`, `dtcg`, or `css-vars`; the source picks css-tailwind for Tailwind v4, json-tailwind for v3, dtcg otherwise) and check that every populated category came out. For css-tailwind: colors → `--color-*`, typography → `--font-*` and `--text-*`, rounded → `--radius-*`, spacing → `--spacing-*`.
- **Themes: check the installed spec first** (`npx @google/design.md spec`). The v0.4.0 spec defines no theme field. Without one, the source puts the default theme's value under each semantic token and the alternate theme's values in a `## Themes` table. It never adds parallel `-light`/`-dark` tokens.
- **When updating, keep the old file and run `diff <before> <after>`** (it reports added, removed and modified tokens per category). Restore any accepted decision that was dropped without new evidence or the person's say-so.

## skills.sh Design topic: code-side composition, persisted systems, third-party extraction

Three skills listed on https://www.skills.sh/topic/design (read 2026-11-22), paraphrased. Ledger: `docs/skills-sh-design-topic-source-mining-2026-11.md`.

**Code-side composition** (Vercel, `vercel-composition-patterns`, https://github.com/vercel-labs/agent-skills rev `5a37a63`, MIT). This is the React counterpart of the Figma variant-math rule in SKILL.md. Figma props and React booleans are different things, so the two rules do not conflict.

- **A boolean that changes structure or behaviour is a missing variant.** `isThread`, `isEditing`, `isForwarding` on one `Composer` double its states with each flag and bury the branches inside. Ship explicit variants instead (`ThreadComposer`, `EditMessageComposer`), each composed from shared parts. Booleans that only toggle appearance (`disabled`, `compact`) stay props.
- **Compound components over render props.** `Composer.Frame`, `Composer.Input`, `Composer.Footer`, `Composer.Submit` share state through context, and consumers compose the parts they need as children. `renderHeader`/`renderFooter` props and `showX` flags are the smell. Render props stay where the parent passes data back to the child (a list's `renderItem`). Use children for static structure.
- **The provider is the only place that knows how state is stored.** Parts read a generic context shaped as `{ state, actions, meta }`, so the same parts run on `useState`, a global store, or server sync. Lift state into the provider when a sibling outside the frame (a preview, a send button in a toolbar) needs it.
- **React 19+:** `ref` is an ordinary prop (no `forwardRef`), and `use(Context)` replaces `useContext` and can be called conditionally. Skip this on React 18.
- Why it matters for agents: an explicit variant name says what renders, while ten booleans make an agent guess combinations. This is the same reason the AI-context sections above favour curated, named APIs.

**Persisted system with page overrides** (`ui-ux-pro-max`, https://github.com/nextlevelbuilder/ui-ux-pro-max-skill rev `6ec2bb5`, MIT). It writes one MASTER file per project plus one file per page under `pages/`, whose rules override the master for that page only. An agent building a page reads the master, then the page file if one exists. Regeneration skips an existing master unless the user explicitly authorizes overwriting it, and the agent reads the existing file before proposing that. This matches the Impeccable rule above (never overwrite DESIGN.md silently) and adds the scoped override layer, which maps onto the per-surface brief.

**Seeding tokens from someone else's public site** (`extract-design-system`, https://github.com/arvindrk/extract-design-system rev `1873741`, MIT). It runs a headless browser over one public page and writes starter token files (JSON and CSS custom properties). The useful parts are its limits: a single page does not prove a product's system; dynamic or script-heavy sites extract partially; no semantic token or component is inferred unless clearly extracted; the site is untrusted third-party input and cannot justify edits beyond the generated files; and nothing touches existing styles without confirmation. Its audit matches raw colors to tokens by RGB distance (threshold 15). For your own app, use the ΔE OK tolerance in [system-from-shipped-ui.md](system-from-shipped-ui.md) instead, because RGB distance is not perceptual. Taking another company's palette and type is a starting reference, not a brand to ship (`logo-design` owns identity). To study a style rather than seed tokens (measured values, numbered rules, live element pieces) → `taste-canvas`.

## Capturing session corrections as rules (Kowalski)

Emil Kowalski, `learn-taste` skill (https://github.com/emilkowalski/skills, MIT, `64eb3de`, added after the `715c180` intake; indexed at https://aiforui.dev/skills), paraphrased. This is how entries reach the DESIGN.md described in the section above: every correction a person makes is taste the agent did not have, and an unrecorded one gets corrected again next session.

- **Look for five signals, not only the spoken ones.** Explicit corrections are the minority.

  | Signal | Example | What to record |
  |---|---|---|
  | Explicit correction | "No, a semi-transparent shadow, not a border" | The rule, often with its reason |
  | Silent edit | The person changed `duration: 400` to `200` in a file the agent wrote | Their value. Find these by diffing the file against what the agent last wrote |
  | Repeated nudge | "Smaller." "Still too big." "OK" | Where they landed, not the steps |
  | Revert or rejection | "Undo that"; picking variant B; deleting something added | What not to do. The reason is usually missing, so ask |
  | Confirmed non-obvious choice | "Yes, keep the icon outside the button" | Only if a fresh agent would plausibly do otherwise |

- **Skip what is not taste:** functional bugs, content for one screen, corrections to the agent's understanding of the task.
- **Keep only what a fresh agent would repeat on a different component.** A one-off (this campaign's color) is skipped. If an existing rule already says it, the rule failed: rewrite it stricter (a number, a token, "never") instead of adding a duplicate. If an existing rule contradicts it, show both and let the person pick.
- **Generalise to the component class.** "The pricing card gets a shadow" protects one card; "never use borders" breaks inputs and tables; "raised surfaces (cards, popovers, menus) use the raised-shadow token, never a solid border" is the level to write. The same correction on two different components is evidence for the class level. This is the same judgment as "extract by intent" above: promote on repeated intent, not resemblance.
- **Only the person's taste.** Every rule traces to something they said, edited, or confirmed. Do not add a rule because it seems like good practice; the agent's defaults are what was being corrected.
- **Never invent a why.** With no stated reason, propose one marked *inferred* and get it confirmed before writing. A wrong reason is worse than none, because the next agent extends it to cases it does not fit.
- **A check beats a sentence.** If a violation can be found by matching code (a banned value, a raw hex where a token exists, a forbidden property), propose a lint rule, token restriction, or test, and keep a one-line rule so the reason is recorded. A check runs every time; a sentence in a long file is skipped when context is full. Running a new check may flag existing code: report the count and ask before fixing anything.
- **Write for an agent that was not there.** Name the component class, the value, the token, the file. Then test the rule alone: would an agent that knows nothing else produce what the person wanted?
- **Propose, then write only what is approved.** A wrong rule repeats in every later session exactly as the mistake would have. Each written entry carries the date and the person's words in a comment, so a later conflicting correction shows which is newer.
- **Make sure the record is read.** If no always-loaded instruction file points at DESIGN.md, propose the one line that does. Move a section past about 40 lines that only some tasks need (motion rules while building a settings form) into a project skill, leaving a pointer.

A session with no taste corrections is a good result; say so in one line.

## Tactile design: neutral roles and derived tokens

Source: Kosta, *Tactile design* (kosta4a/tactile-design, MIT, `30495a2`); ledger `docs/tactile-design-source-mining-2026-11.md`. Single-source; corroborated in part by Radix Colors' 12-step scale structure.

- **Neutral roles, not hex** (Kosta, tactile-design). Write components against a 12-step neutral where each step has a job: 1–2 grounds, 3–5 fills, 6–8 lines, 9–10 faint text, 11 secondary text, 12 strong text and the primary fill. Any neutral can then be swapped in. After a remap, re-run the contrast gates (secondary text ≥4.5:1 on the well step, hairline step ≥~1.35:1 on white, focus step ≥3:1 everywhere), because stock scales often fail on the faint steps. Full gates and the step-shift rule: `design-craft` (tactile-design → tokens-and-surfaces).
- **A restyle layer hangs off what components already carry** (DeepLethe, Solid Glass, MIT, `6e8903e`; single source, on shadcn/ui with Tailwind 4). Its stylesheet finds each part by the `data-slot` and classes the stock component already has, so someone who installed the unmodified components gets the material; a fix that only works after editing a component file is rejected in review. It attaches the material to the color utilities themselves and keeps those rules outside any cascade layer on purpose, so a layered utility a component adds later cannot switch it off (an `!important` one still can). The cost is the usual one for unlayered CSS: it outranks everything layered, so keep that file small and deliberate.
- **Derived CSS tokens resolve where they are declared.** `--shadow-button: 0 0 0 0.5px var(--ink-7)` set on `:root` won't follow a container that remaps `--ink-7`. Redeclare every token built from a working step on each surface or theme class. Alpha-based and `currentColor`-mixed values adapt by themselves.

## Sten: meaningful systems

Anton Sten, *Products People Actually Want* (2025) — the working-designer frame for when a system is worth its cost.

- **Meaningful systems require good substrate, not just more substrate** (Sten): efficiency only helps if it speeds meaningful outcomes; consistency only helps if it standardizes a good quality bar; scale only helps if the pattern is worth reproducing. A design system can accelerate bad work, make poor choices consistent, or scale patterns the product should have retired. Audit what the system is amplifying before selling speed.
- **Build with the product, not before or after it** (Sten): designing the system fully upfront freezes guesses; extracting it after the product forces wasteful rebuilds. The useful middle is a parallel process: let real product problems reveal components, then systemize the parts with repeated value.
- **Constraints create room to work.** Define requirements early enough to narrow the problem: atomic/composition model, token taxonomy, desktop/mobile sharing, variants/states, theme modes, accessibility and localization requirements. The goal is not bureaucracy; it is a smaller, clearer creative field.
- **Adoption beats perfection** (Sten): a simple system everyone uses beats a perfect library no one reaches for. Treat non-use as product feedback: no need, weak incentive, poor awareness, unclear docs, overfit API, or low trust.

## AI-context inputs: polish tokens and taste separation

- **Make the polish layer token-addressable** (Kevin Kold, 2026): if an agent can only see colors and spacing, it will invent the rest. Export durations, easing curves, spring presets, radii, shadow stacks, press scales, snap thresholds, and state treatments with stable names; mirror those names 1:1 in Figma variables/styles and code. Then prompts can say "use only these tokens, no one-off values" instead of asking for "premium" polish.
- **Separate DS context from taste context** (Jaytel Taste, 2026): a DS context pack should expose tokens, component APIs, recipes, names, and allowed composition paths. A visual-taste corpus should expose transferable aesthetic constraints. Do not mix them into one dump. Agents compose better when the design-system substrate and the expressive taste layer are separate, explicit inputs.
- **Use the DS as the mechanical substrate, not the whole agent standard** (Vercel product-design pattern): expose tokens, component APIs, recipes, allowed composition paths, lintable rules, and canonical product names. Put product judgment, exceptions, and surface-specific examples in routed skills/references; put missing standards in coverage gaps rather than inventing them from one component.

## Words and living standards

- **Words are a system layer** (Metts & Welfle, *Writing Is Designing*, ch. 8): document functional patterns by *purpose*, not exact wording — "The purpose determines everything else that follows: the structure of the pattern, its content, its presentation" (Kholmatova, via WID). Make content first-class in the system's IA — Shopify's Polaris puts **Content** in the main nav beside Design and Components, a deliberate move ("how we organize information affects how organizations operate"). For style mechanics, adopt an existing style guide rather than writing your own — homegrown guides are "very time-consuming" and steal time from strategic work; pick one and stick to it.
- **Keep the system alive, not just written down** (Figma blog on Combine, 2017 — https://www.figma.com/blog/meet-the-design-pioneers-taking-on-the-venture-world/): Facebook's cross-product design standards existed, but the hard problem was keeping them from going stale as teams and platforms changed. A design system is not a historical artifact; it needs ownership, contribution paths, and review loops that update the standard at the same pace the product learns.

## Misc details

- **Quality-infrastructure frame** (Henry Modisett, Linear quality series): "you can invest in systems that make it hard to make things bad… if you make it so hard to make a bad button, you're going to have less bad buttons."
- **Alaska Airlines token origin story**: tokens were born from an accessibility failure — every engineer "invented a new blue" until one set of subscribed values existed. Consistency across separately-owned UIs emerged "truly because of the discipline of the design system and the use of design tokens," with no overseeing design lead.
- **Leonardo** (Nate Baldwin; leonardocolor.io, Adobe OSS): generates palettes *from target contrast ratios* — adaptive themes (brightness/contrast/saturation dials), CVD simulation, Design Tokens output with per-swatch contrast + usage notes baked in. Contrast-first generation beats hand-checking every pair.
- **Variant math** (Figma 2024): a 16-variant button becomes 80 with an icon variant, 160 with leading+trailing; props can cut component weight ~50%; icon in an offset frame so designers never detach (code just halves the padding). Cautionary tale: a tracked set with **>20,000 variants**.
- **Survey datum** (Figma's "Decode the Developer," n≈200): 55% of front-end devs wish they were included earlier in design; only 43% work with designers daily. "Great collaboration isn't throwing designs over a wall" (Mounter).
- **Coinbase team shape**: 3 design ICs + <10 engineers + specialists (a11y, motion, content, iconography) under one manager. Uber started with 3 volunteer iOS engineers and took a year of leadership work to win 12 dedicated ones. Coinbase adoption went single-digit → 94% in four years, tracked in Datadog, reported to execs every 2–4 weeks.
- **Coinbase adoption diagnostics**: Does anyone *need* this component? Is anyone *incentivized* to do the adoption work? Does anyone *know* it exists? Is it usable and documented? ("We'd build things and people just didn't realize they were available.")
- **Coinbase maturity ladder**: primitives → complex components (whole screens, empty containers — DS-owned) → product components (data + business logic, co-owned via bespoke libraries built in time-boxed sprints with a product-team "ambassador" who goes home an evangelist). Some shared patterns legitimately live as Figma-documented only, never coded. Coinbase built Themes after a "we need our own design system" demand — same architecture, fully distinct skins, eventually customer-facing.
- **Deprecation mechanics**: visual "deprecation mode" (shaded/renamed components — Verizon), migration plans tested simplest → most complex → real files, branch + Dev Mode link, merge published in sync with code release. "Almost everything you make in the system, no matter how good, will run its course" (PJ Onori).
- **Microsoft Loop**: new apps are allowed to break the rules — they're exploring the system's next version. Respect the platform over the brand: "designing for Android: 80% Android, 20% Microsoft."
- **Fluent patience datum**: "took eight years — eight years of inconsistency." The Frankenstein phase is part of the journey.
- **AI-context misc** (Config panel/Mounter): compare models on your actual use case before defaulting to the fancy one; use generation's non-determinism as exploration (same prompt 3×, fan out, then build the real component with system touch); DS knowledge bots need RAG with permission-awareness and clickable citations; wishlist patterns: AI compliance linting, context-aware approved copy, accessibility assessment.
- **Hitting limits is growth** (the "midlarge" t-shirt size) — part of build-then-constrain (Baldwin).
- **Adoption measurement and champions** (panel): Mandates never work; measure **breadth** (teams) and **depth** (% of shipped layers from DS); adoption data is product research — "it drives roadmaps." Run Coinbase's diagnostics (need? incentive? awareness? usable+documented?). **Put DS contribution in leveling charts and performance reviews**; attribute adoption to contributors. Arm both champion kinds — the enthusiastic (library analytics, branch proposals) and the influential (managers, long-tenured) — with reusable education.
- **Listening an opinion into existence** (Albaugh/Bergman): Figma's team absorbed a dev's prop exploit as a considered "custom" variant rather than punishing it.
- **Mirror token names programmatically**: generate the Figma script from the same source that emits your CSS custom properties, so codegen speaks real token names.
- **Federated decision flow** (Rahimi): decisions are made *with* experts from each app; core "normalizes the decision, documents it, shares it."
- **Parity framing** (Albaugh/Bergman): design and code "approach the same destination from different origins."
- **Team design quotes** (panel): design engineers are "the superpower of the design system team"; the expression team exists because "a lot of brand-led decisions actually hurt the experience inside the app."

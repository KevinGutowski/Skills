# Anti-slop catalog and craft floor

## Contents

- How to use this catalog
- Craft floor: checks on the rendered result
- Copy budget for supporting messages
- Redundant metrics and status badges
- Worked example for a task screen
- Page-scaffold tells
- Surface and material tells
- Type and copy tells
- Copy tells, second generation
- Motion tells
- Quality failures that are not taste
- Design-system drift
- Invented proof, filler, and leftover scaffolding
- Saturated looks: the calibration check
- Running a deterministic pass

Use this catalog with `frontend-design` when building and with `working-with-ai` (ai-ui-direction) or `interface-review` when diagnosing. Most checks come from Impeccable (Paul Bakaus, Apache-2.0). Its `craft-floor` and 62-rule detector (`npx impeccable detect`) supply the baseline. The detector columns give rule IDs where a check exists.

Other sources include Luke Wroblewski’s November 2026 exhibit for the copy budget and gwevans for the task-screen pass across text, layout, controls and states. Rows marked *OD* come from Open Design's artifact lint (Apache-2.0, adapted from refero_skill, MIT). Rows marked (A) come from Anthropic's `frontend-design` skill and (T) from the `copy-tells` reference in Leon's tasteskill 2.5.1. Both were screened from the skills.sh Design topic in November 2026. See [sources.md](sources.md).

## How to use this catalog

- **These are defaults, not bans, unless marked.** A tell is something models reach for when the axis is left open. A pinned brief, the product's existing world, or a deliberate direction can earn any of them back. Choosing one should always be a decision you can name.
- **The brief wins.** Honor any aesthetic, era, material, font, or palette the user has pinned, even when it matches a tell below. Steering a clear brief toward your own taste is a failure.
- **Precedence, stated once.** (1) An explicit user brief or supplied brand/design system wins on the specific item it pins, including a row marked **Ban**. (2) The ban and the other defaults stay in force for everything the brief did not pin; a pinned gradient headline does not also license glow halos. (3) An inferred preference ("this category usually has kickers") is not a pin. (4) The craft floor and "Quality failures that are not taste" are never overridden by a pin; report the conflict instead of silently changing the pinned value. One exception: an effect the user asked for, or one chosen through `ui-fx` in answer to an effects request ("add some dazzle" counts), is a pin under (1) even though the user did not name it. The tell list, the Depth line's halo check as applied to the effect's own light, and the Motion line do not apply to it, and it is held to the `ui-fx` shipping floor instead. Contrast, states and the other floor checks still apply. When a review meets a pinned tell, record it as "pinned by brief" and do not count it as a finding.
- **Fix by rewriting the element, not by softening it.** A gradient headline toned down to a subtler gradient is still the tell. Replace the device with one that does the job (weight, scale, structure, real content).
- **The floor does not pick the direction.** With every check green, spend the remaining effort on the concept. If torn between refined and committed, commit.

## Craft floor: checks on the rendered result

Verify these on the render, all in one batched look rather than one screenshot per tweak:

- **Contrast:** body and placeholder text at least 4.5:1, large text at least 3:1. On colored surfaces, derive secondary text from that hue or the foreground. Do not use generic gray (`gray-on-color`, `low-contrast`).
- **Depth:** a shadow has an offset and a soft blur. A zero-offset colored halo is decoration, not elevation (`dark-glow`).
- **Spacing:** tight inside groups, generous between them. Put more space above a heading than below it (`monotonous-spacing`, `heading-rhythm`). Read the computed values instead of trusting the class names.
- **Type:** body measure 65–75ch, display type no larger than ~6rem, tracking no tighter than −0.04em (−0.02 to −0.03em usually reads better). Use visible scale and weight steps. Run the real copy at every breakpoint.
- **Motion:** one authored moment, not the same entrance on every section (effects pinned through `ui-fx` are counted separately, see Precedence). Content stays visible by default, so a failed script cannot hide the page.
- **States:** hover, focus, active, disabled, loading, error, empty, all with real content and working controls.
- **Browser surfaces:** theme the parts you did not draw: text selection, caret, scrollbars, focus rings, underline offset, tabular numerals. Agents skip these most reliably, and doing them is the cheapest sign the page was built rather than assembled.
- **Copy and hierarchy.** Scan the page first. Does the strongest text deserve its weight? Check the shape of headings and the spacing between labels, controls and hints. Read the heading, fields and buttons aloud in order. Can you predict the next step without the helper text? Do the same terms carry through confirmation and recovery? Run the copy budget and page-wide checks below. For product screens, also check [Operate depth](surface-modes.md) at rest and during interaction.
- **Coverage:** a visitor can find every requirement in the brief within seconds.

## Copy budget for supporting messages

The most common generated-UI failure is not a visual tell. It is volume: a model explains every surface it builds. Luke Wroblewski's exhibit (X, 2026-11-17, "why designers still have jobs.") shows the same Share Workspace sheet twice, and his repair prompt for this class of output was "remove the 75% of this UI that's agent slop."

| | Frontier AI | Human designer |
| --- | --- | --- |
| Supporting copy | 39 words in three blocks: an intro restating the title and explaining how links work, the link rule, a footer pointing to another app | 11 words in one caption: "Anyone with the link can join. Expires in 7 days." |
| Actions | Three: "Send Invite Link" with an icon, "Copied" (a transient state left as the button's label), "Create Another Link" | Two: "Send Link", "Copy Link" |
| Sheet | Tall enough to cover the conversation behind it | About half the height |

The surviving caption is the only one stating something the controls cannot show (who can join, when it expires), and it got more exact ("7 days", not "next week"). Everything cut was true. That is why this failure survives self-review: check each line for whether it is needed, not whether it is accurate.

**Rule `copy-budget`** applies by default on every surface this skill builds. Count a caption or hint once, however many lines it takes to render.

1. **Build the first pass with no supporting copy.** Title, content, and controls only. No subtitle, intro paragraph, description under a heading, helper text, caption, footnote, tooltip, badge, or icon inside a labeled button, and no action the brief did not ask for.
2. **Fix clarity in the labels first.** If a sentence explains a control, try changing its label, order or grouping. Use one customer term per concept. Keep technical terms the reader acts on, such as CSV in a file picker. Drop implementation details such as the name of the background job. Inside "Share Workspace", "Send Link" beats "Send Invite Link".
3. **Then add a little.** Add one message at a time for a consequence, limit, cost, expiry, permission, required format or other fact needed before acting. Put the exact value beside the control. A field gets a clear label. Keep a hint visible if it prevents a predictable mistake, then give a specific correction if validation fails. Test without hover.
4. **Hold the budget.** A small surface (sheet, dialog, popover, card, form section, empty state, settings group) gets at most one supporting message by default. Add another when it carries a distinct fact the person needs.
5. **Run the cover test before finishing.** Hide each supporting message in turn. If a first-time user could still complete the task and predict the result, delete the message. See the export dialog below. For a field-by-field rewrite, see `ux-writing` (ui-voice-and-tone).

**Cut on sight:**

- a line that restates the title or the button ("Invite people to…" under "Share Workspace");
- a line that explains how a standard control works ("They join by opening the link you send them");
- a pointer to a feature that lives somewhere else ("To remove people…, use … on your Mac");
- reassurance, welcome, and benefit sentences on a task surface;
- a description under every card, row, tab, or section heading because the template had a slot for one;
- a status shown as a permanent label ("Copied" belongs in a brief confirmation, then the label returns to "Copy Link");
- secondary and tertiary actions added "in case" (see Distill in `design-craft` (refinement-moves)).

**Exceptions:**

- **The copy is the content.** Persuade and Read surfaces exist to be read. The budget applies to their chrome and to repeated slots (a subtitle under every section heading), not to the argument or the article.
- **High-stakes moments keep their explanation.** Destructive actions, payments, permissions, legal consent, and errors need the consequence and the recovery stated. Failure copy → `ux-writing` (error-messages).
- **Empty states and first-run** may teach in one or two short sentences. Explain what goes here and how to start when the person can act. A deliberate feature preview or upgrade offer can show the benefit before access and repeat an action. Make the restriction clear. See `user-onboarding` for the full flow.
- **Accessible names are not supporting copy.** Never cut a label, `alt`, or `aria-label` to meet the budget. Icon-only buttons still need names.
- **Supplied copy is not yours to cut.** A refinement preserves the user's copy. Propose the cuts and list them. The budget governs copy you author.

Why models do this is our reading, not Wroblewski's: the model writes for the person who prompted it, so the brief's explanation leaks into the product, and each sentence looks harmless alone. Hence the budget is counted per surface rather than judged line by line. The numeric budget is a local default. The subtraction method draws on the exhibit, gwevans and the library's existing economy rules (`ux-writing` (ui-voice-and-tone): PACE "know what to leave out" and the Simplify pass). The brief still wins.

## Redundant metrics and status badges

On task screens, extend the cover test across the page (gwevans). These checks need judgment.

- **Check the remaining controls at realistic volume.** Four bookings can make a status filter look expendable. Try finding a cancelled booking among a month of records before dropping the filter. Cut the redundant greeting and keep the filter if it helps.
- **Remove duplicate facts.** A summary tile, tab count and sentence above a list can all say how many imports failed. Keep the count on the filter if it helps people decide to open it. Retain repetition where it serves a separate decision, such as confirming what will be deleted.
- **Question standalone numbers.** What does the reader do differently after seeing the count or timestamp? Keep the last sync time when freshness matters. Drop a generated KPI tile that answers no question.
- **Remove unnecessary badges.** Use plain text for routine metadata. If the ordinary state is unambiguous, emphasize the exception in words, such as “Failed” on an import. If users compare states or a blank could mean unknown, label both.

## Worked example for a task screen

Suppose an export dialog lets a team owner filter orders and download matching rows as a CSV. The filter selects 38 orders. The file includes customer email addresses. Build from those facts.

| Decision | What to ship |
| --- | --- |
| Heading and action | “Export orders” and “Download CSV” if the click downloads the file. If it queues work instead, use “Start export” and explain where the file will arrive when known. |
| Scope | Show “38 orders” beside the filter. Drop the duplicate total card and the subtitle explaining how filters work. If the table also has checked rows, use the paired export example in `ux-writing` (ui-voice-and-tone) to check which count belongs here. |
| Consequence | Keep “Includes customer email addresses” visible before download. Removing it makes the dialog shorter but leaves the owner unable to predict what they will share. |
| Composition | On a narrow dialog, let “Includes customer email addresses” wrap beside the decision. If the buttons crowd the message, stack the actions. Keep “Download CSV” intact. |
| Hierarchy | Use the existing dialog and one filled action. Leave Cancel secondary. Skip the sparkle, the all-caps category label and the extra bordered panel around the count. |
| Check | Change the filter. Does the count still describe the download? Try zero matches, a slow response and a failed export. Keep recovery beside the failure. |

For the immediate download, report one caption explaining what the file contains. Count the order total as data and check error copy separately in the failure state.

## Page-scaffold tells

| Tell | Detector ID | Do instead |
| --- | --- | --- |
| Same-size cards of icon + heading + text as the page structure | — | Derive structure from the content. Cards are the lazy container. |
| Cards nested in cards | `nested-cards` | Use spacing, type, and dividers. Nesting is always wrong. |
| Small rounded-square icon tile stacked above every heading | `icon-tile-stack` | Put the icon beside the heading or in the flow, with no tile. |
| Hero-metric template: big number, small label, supporting stats, accent | — | Show the number in context with a comparison or trend, or drop it. |
| Tiny tracked uppercase kicker/eyebrow above a heading or hero | `kicker-above-heading`, `hero-eyebrow-chip` | **Ban.** Delete the label. The heading carries its own weight, and a kicker that is really navigation becomes a breadcrumb. |
| Numbered section labels (01 / 02 / 03) | `numbered-section-labels` | Keep numbering when the sequence itself matters. Skip decorative zero padding and all-caps section labels. |
| A long sentence set at display size, filling the first viewport | `oversized-h1` | Display size is for one or two words. Set long headlines smaller. |
| One column of a split opening running far past the fold | `first-viewport-column-overflow` | Balance the columns, cap the tall one, or move the long content down. |
| Modal for a task that needs neither interruption nor protected focus | — | Inline or progressive disclosure first. |
| Hairline border plus wide soft shadow on every card in a row (the "ghost card") | `gpt-thin-border-wide-shadow` | Declare elevation once: a border *or* a shadow. One floating panel may earn both. |
| The SaaS-card kit (A): content chopped into identical rounded cards, one radius on every container whatever its rank, the same faint grey shadow (`rgba(0,0,0,.1)`) under each, gradient washes as decoration | `nested-cards`, `gpt-thin-border-wide-shadow` (partial) | Radius and elevation follow hierarchy: the page, a panel, and a chip do not share one radius. Most content needs no container at all. |

## Surface and material tells

| Tell | Detector ID | Do instead |
| --- | --- | --- |
| Thick colored `border-left`/`border-right` on cards, list items, alerts | `side-tab`, `border-accent-on-rounded` | Remove it, or carry the accent another way. Above 1px it is the most recognizable tell. |
| Gradient text on headings or metrics | `gradient-text` | Solid color. Emphasis comes from weight or size. |
| Purple/violet gradients; cyan or neon on dark | `ai-color-palette` | A palette derived from the product's world (see [surface-modes.md](surface-modes.md)). |
| A stock framework indigo or violet as the solid accent: exactly `#6366f1`, `#4f46e5`, `#4338ca`, `#3730a3`, `#8b5cf6`, `#7c3aed`, `#a855f7` (Tailwind's indigo, violet, and purple steps) | *OD* `ai-default-indigo` | The project's accent token. These seven values are greppable, which makes this the cheapest tell to check mechanically. |
| Two-stop "trust" gradient on a hero (purple to blue, blue to cyan, indigo to pink) | *OD* `trust-gradient` | A flat ground and deliberate type. |
| The accent color on many elements of one screen | *OD* `accent-overuse` | Open Design caps the accent at about two visible uses per screen and lints at six or more token uses. Compatible with the Restrained color strategy in [surface-modes.md](surface-modes.md); a Committed or Drenched strategy is a chosen exception. |
| Warm cream/beige page ground chosen by reflex | `cream-palette` | A ground chosen from the use scene and the world's materials. |
| Colored glow shadows; radial-gradient halos or spotlights behind a hero | `dark-glow`, `radial-halo`, `radial-spotlight-glow` | Neutral elevation and solid, subtly shifted grounds. |
| Glassmorphism and blur as decoration | — | Use blur only as a specific effect with a job. Scoped exception: a project that has committed to a glass material system as its theme (see `design-craft` (solid-glass)) applies that theme's own rules instead; the tell is glass as a reflex, not glass as a system. |
| Hard offset block shadow (`4px 4px 0`) outside a world that is really neobrutalist | `hard-offset-shadow` | A review prompt, not an automatic removal: keep it when the world chose it. |
| Repeating-gradient stripes; hairline grid-paper backgrounds | `repeating-stripes-gradient`, `codex-grid-background` | Grids belong on real canvases, maps, blueprints, and measuring tools. Elsewhere, leave the surface plain or use a texture from the subject's world. When a pattern is earned, build it with the tile rules in [visual-execution.md](visual-execution.md) (Repeating SVG patterns). |
| Sketch-style SVG scenes, "doodle" illustration, `feTurbulence` grain | `shape-assembled-illustration` | Real illustration, photography, or none. SVG doing geometry (diagrams, linework, data) stays first-class; for a flat construction-drawing illustration system, see `design-craft` (construction-drawings). If an illustration must be drawn in code, it needs a named style, exemplars, and a render loop: [svg-illustration.md](svg-illustration.md). |
| Many-vertex `clip-path` polygons or circles approximating an organic edge | `organic-clip-path` | Derive a matte from the actual image, or produce a cut-out asset. |
| A photo or texture buried under a near-opaque wash or at near-zero opacity | `buried-raster` | Let the material show, or remove it. |
| Unicode glyphs or emoji standing in for an icon system | *OD* `emoji-icon` | One real icon family, consistent stroke and weight. |
| Monospace as a costume for "technical" | — | Mono is for code, data, and measurement. |
| Sparklines, progress rings, or soft rounded rectangles standing in for content | — | Real content, or nothing. |
| Light vs dark picked by category ("dev tool = dark") | — | Write one sentence about the physical scene (who, where, what light) and let it decide. |

## Type and copy tells

| Tell | Detector ID | Do instead |
| --- | --- | --- |
| Inter/Roboto/Geist/Space Grotesk/Plus Jakarta/Fraunces as an unexamined default | `overused-font` | See the reflex-face list in [surface-modes.md](surface-modes.md). On Operate/Read surfaces a workhorse sans or system stack is fine. |
| Oversized italic serif hero headline | `italic-serif-display` | Roman, or a non-serif display face, unless the world really is editorial. |
| A system display face (Impact, Arial Black, the platform sans) as the voice of an own-world page | — | Source and self-host a face with the right character. "Closest installed font" is a failure, not a fallback. |
| Flat hierarchy: heading/body steps under 1.25× | `flat-type-hierarchy` | At least one strong size step. |
| Crushed tracking; wide tracking on body | `extreme-negative-tracking`, `wide-tracking` | Tighten display type optically. Reserve wide tracking for short uppercase labels. |
| Uppercase text with no added tracking | *OD* `all-caps-no-tracking` | Open Design lints below 0.06em. Tracking values → `web-design` (web-typography), which starts caps at 0.05em. |
| Marketing buzzwords (streamline, empower, supercharge, world-class, next-generation) | `marketing-buzzword` | A specific verb and noun for what the product literally does. A word that is literal for the trade (a seamless knit, bespoke tailoring) and the client's own name stay. |
| Aphoristic cadence ("Not a feature. A platform.", "X. No Y.") repeated across sections | `aphoristic-cadence` | On task screens name the job directly. In marketing copy, one instance can be voice. |
| "…is just theater" framing | `theater-slop-phrase` | Say plainly what the thing does or does not do. |
| Em-dash saturation in body copy | `em-dash-overuse` | Advisory only. It fires on density, never on a single dash. |
| Same literal text repeated 3+ times in one card or panel | `repeated-container-text` | Say it once, in the slot where it matters. |
| Explanatory copy on every surface, from heading intros to field sublabels | — | Apply `copy-budget` above, including its exceptions. |
| A sentence explaining how a standard control works, or pointing to a feature elsewhere | — | Delete it. Fix the label if the control is unclear. |
| Leading icon on every labeled button | — | Text label alone. An icon earns its place where it is the only label or distinguishes siblings. |
| One word or phrase in a headline picked out in italic, bold, or an accent color (A) | — | Set the headline in one voice. If a word matters that much, the sentence should be built around it. |
| Template chrome strings (A, T): meta joined with middle dots (`A · B · C`), labels built as `WORD — fragment` with a spaced em dash, `→` appended to every link and button label | `em-dash-overuse` (partial) | Use layout to separate independent values, including those joined with pipes (gwevans). Use plain labels. An arrow belongs only on a link that really moves the reader somewhere (next page, external site), and then consistently. |
| Tinted near-black (`#0B0B0B`, `#111`) standing in for black by reflex (A) | — | Pick the dark from the palette's own hue, or use black. Either is fine when it is a choice. |

## Copy tells, second generation

The first-generation words (delve, seamless, unlock, "In today's fast-paced world") are mostly gone from current models, and the buzzword row above still catches them. What survives review now looks like good copy. The numeric caps below apply to marketing prose. Use literal headings and actions on task screens. The examples are paraphrased from tasteskill's `copy-tells` (dated November 2026, and it says itself the list moves with each model generation). One instance proves little; a cluster, or the same device on every section, is the signal. A **ban** flags a single instance. A **cap** gives the limit for the page.

| Tell | Severity | Do instead |
| --- | --- | --- |
| **Invented specifics** produced as decoration: a time of day, a batch number, a percentage nobody measured | Ban | Only details the brief supplies. Without them, write a plainer line. Same rule as Truth in the SKILL.md fast path. |
| **The figure strip**: three or four numbers over one-word labels under the hero | Ban unless the brief gives the figures | Put each number in the sentence it proves. Prices, hours, and timetables are content, not strips. |
| **Two-fragment headings** ("Twelve rooms. Three ways to stay.") and number-pair headings ("Four projects, four problems") | Cap 1 | A name with a claim under it, a verb and its object, or a plain sentence. |
| **Contrast frames** ("X isn't a slogan here", "not X but Y") and their substitutes ("rather than", "instead of", "without the") | Cap 2 together | State the positive fact on its own. A buyer's question in an FAQ is not this device. |
| **Virtue words about ourselves**: honest, calm, thoughtful, genuinely, intentional, carefully | Ban | Show it with a fact or an admission. A page never calls itself honest. |
| **The house voice**: warm, wry, modest, a little literary, whatever the client | Ban | Pick a register for this client (`ux-writing` (ui-voice-and-tone)). |
| **The dry closer** on every paragraph, and the footer sign-off ("Made in Rotterdam, fired at 1,260°") | Cap 1 | End on information. Spend humour in microcopy. The footer holds the legal row. |
| **The origin template** ("In 2019, two friends found an old hardware store…") and polished testimonials (three, each with a number and a punchline) | Ban unless supplied | The brief's real story and real quotes, word for word, or no section. |
| **The default cast**: the same handful of first names and coined company names on every mock (Priya, Marcus, Acme, Northwind, Lumen…) | Ban | Names from the brief. Mock names that fit the place and generation of the audience. |
| **Process talk**: "Below, you'll find", "Here are 3 reasons", "This section shows" | Ban | The page never talks about itself. |
| **Perfect evenness**: every card the same length, every paragraph the same arc | Context | Spend words where the brief knows most. One section can run long and another can be two lines. |
| **Stale year** in the copyright line; unwritten microcopy under a hand-tuned hero (stock errors, stock thank-you) | Defect | Current year; write the errors and confirmations in the same register (`ux-writing` (error-messages)). |

**Placeholder facts are not decoration.** On a page for a real or realistic business, do not invent a street number, phone in a real format, register number, opening hours that drive an "open now" line, or a form that thanks the user without a real send. Use the district, an `.example` contact, and a labelled placeholder (T, house rules and system reference).

**Banning a habit breeds its substitute.** Every ban needs a positive move beside it, or the model reaches for the nearest neighbour (T):

| Rule applied | Habit it breeds | Counter |
| --- | --- | --- |
| No em dashes | Comma splices, all full stops | Colons, brackets, semicolons where natural |
| No "not X but Y" | "rather than", "instead of" | Count them together; state the positive |
| No hype words | Calm vocabulary (quietly, steady, practical) | A fact in place of the adjective |
| Avoid threes | Everything in pairs | As many items as there are |
| Be specific | Invented numbers and anecdotes | The brief's facts, or a plainer line |
| Add personality | A joke in every section | A humour budget, spent in microcopy |
| One rule pack on every page | A new uniform house style | Compare several builds side by side for sameness |

**Not tells:** perfect grammar, plain "is" and "has", a list of three when there are three things, title case when it is the client's house style, copy the client wrote, and persuasion on a sales page when it stands on facts.

## Motion tells

| Tell | Detector ID | Do instead |
| --- | --- | --- |
| Bounce or elastic easing by reflex | `bounce-easing` | Exponential ease-out (quart/quint/expo). |
| Identical fade-and-rise on every section | — | One authored focal sequence. Supporting motion explains state. |
| Pulsing "live" dot on data that is not live | `pulsing-dot` | A static, labeled indicator. Pulse only for genuinely changing data. |
| Fake blinking cursor in a hero | `blinking-cursor` | Real inputs draw their own caret. |
| Auto-scrolling marquee | `marquee` | Let readers move at their own pace. |

Motion values and reduced-motion handling live in `web-design` (web-animation-design).

## Quality failures that are not taste

These are defects in any world. Fix them before judging anything else:

- `script-error` and `content-hidden-at-rest`: an uncaught error or a reveal that never fired leaves the page invisible. Content must be visible by default.
- `broken-image`: an empty or placeholder `src`.
- `text-occlusion`, `text-overflow`, `clipped-overflow-container`, `edge-flush-cards`: text under another layer, spilling its box, popovers cut off by an `overflow` ancestor (use `<dialog>`, the popover API, `position: fixed`, or a portal), cards cut off at a scroller edge.
- `line-length` (over ~80ch), `tight-leading` (under 1.3), `tiny-text` (body under 12px; 16px is the web floor), `undersized-ui-text` (functional text under 11px), `all-caps-body`, `justified-text` without hyphenation.
- `cramped-padding`, `body-text-viewport-edge` (under 16px from the edge, 12px at ≤480px).
- `skipped-heading`: heading levels that skip break screen-reader navigation.
- `straggler`, `unbalanced-heading`: use `text-wrap: pretty` / `balance`. These are advisory, because a deliberate break can carry weight.

Accessibility depth stays with `web-design` (web-accessibility). Layout and reflow stay with `web-design` (web-layout-design).

## Design-system drift

When the project has a DESIGN.md or token file, a font, color, radius, or font-size outside it is drift until shown to be intentional (`design-system-font`, `design-system-color`, `design-system-radius`, `design-system-font-size`). Treat a finding as a question: either use the documented value, or record the addition in the system. Ownership of the system file → `design-systems`.

## Invented proof, filler, and leftover scaffolding

These come from Open Design's `lint-artifact` (rows marked *OD*; provenance in [sources.md](sources.md)). The first two restate this skill's Truth rule as things a script can grep. They are review prompts with regex-level precision, so expect false positives and confirm each hit by reading it.

| Tell | Rule | Do instead |
| --- | --- | --- |
| A round performance claim with no source: "10× faster", "99.9% uptime", "3× more productive" | *OD* `invented-metric` | A sourced figure, a clearly labeled placeholder, or no number. Never perturb an invented number to make it look measured. |
| `lorem ipsum`, "Feature one / two / three", "placeholder text", "sample content" | *OD* `filler-copy` | Real, brief-derived words. An empty section is a composition problem, not a reason to invent copy. |
| Images hot-linked from placeholder or stock CDNs (`placehold.co`, `picsum.photos`, `placekitten.com`, `unsplash.com` URLs) | *OD* `external-image` | A local asset, or a styled placeholder block that is honest about being one. Hot-links break and look fake when they 404. |
| More than about 12 raw hex values outside the token block | *OD* `raw-hex` | Use the tokens. The count is Open Design's threshold; treat a high count as the drift question in the section above. |
| Designer or demo controls left in a product artifact: a floating tweaks panel, theme knobs, viewport or platform toggles, generation metadata | — | Remove them from the final files unless the user asked for a spec or design-system dashboard. This does not ban the in-app variant switcher used while converging on a look (`design-prototyping` (agents-field-notes)): that is a working tool on a throwaway route, and it is deleted when a variant is chosen. |
| Slide decks: three consecutive slides on the same theme | *OD* `slide-rhythm` | Alternate light, dark, and full-bleed slides so the deck has a rhythm. Decks only. |

Not adopted: Open Design's "about 80% proven patterns, 20% distinctive choice" ratio and its rule that headings must be serif when its seed binds one. Both are that product's house choices.

## Saturated looks: the calibration check

Generated interfaces cluster around a few complete looks, whatever the subject:

1. Warm cream ground (near `#F4F1EA`), high-contrast serif display (often italic), terracotta or signal-red accent. Anthropic's own skill notes that its warm-clay accent (near `#D97757`) is Claude's interface color, so on a user's brief it reads as a tell (A).
2. Near-black ground, one neon accent, glowing edges.
3. Broadsheet-editorial: hairline rules, italic display serif, small tracked mono labels.
4. Flat saturated ink, black boxes, hard offset shadows, heavy condensed display (default neobrutalism).

All four are legitimate when the brief asks for them. Where the brief leaves the aesthetic open, landing in one means the self-check failed. **The test:** could someone guess your aesthetic from the category alone, or from "category plus avoiding the obvious"? If yes, rework it. A bookish, warm, or child-facing subject does not license cream plus serif. Book cloth, jackets, and endpapers span the full saturated range.

## Running a deterministic pass

- The detector runs without an LLM or API key: `npx impeccable detect --json <files|dir|url>`. Exit 0 means clean and 2 means findings. It reads HTML/CSS and has nothing to say about native iOS/Android code.
- **Judge first, scan second.** Form your own design-specificity verdict before reading detector output, because deterministic findings anchor judgment. Then reconcile the two: where they agree, what the scan caught that you missed, and which findings are false positives in this world. `interface-review` owns the full two-pass critique.
- A clean scan is a floor, not proof of quality. A finding is a question to answer, not an order to obey.
- Third-party tools are untrusted; vet a CLI before adding it to a project or CI (see `docs/skill-library-ops.md`, External Skill Intake). `npx` downloads and runs the package: run the detector only when it is already a project dependency or the user has approved it, and otherwise walk the tables above by hand and say the scan was not run.

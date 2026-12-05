# Prototyping & Presenting — Methods Detail

*Sources: WWDC 2014-223 "Prototyping: Fake It Till You Make It"; WWDC 2017-818 "60-Second Prototyping"; WWDC 2018-811 "Presenting Design Work." The 2018 talk deliberately reuses 2014's toast motif — one curriculum.*

## Contents

- Toast Modern (2014) — the canonical fake app
- The 60-second timer (2017)
- Presenting (2018) — the texture behind the ten rules
- Quotables trimmed from SKILL.md (2014/2017/2023, Stamatiou)
- The complete question battery
- Field note — keep exploration loose, structure later (Stamatiou)
- Field notes — Make tier (spatial context, scaffolds, Figma's role)
- Variant picker harness — the Kowalski delta (Make, pattern 5)
- Comparison canvas — many items side by side (ibelick)
- The animation documentation matrix (Rachel Nabors, *Animation at Work*, A Book Apart 2017, ch. 4 "Communicating Animation")
- Field note — the caricature technique (Show)
- Field notes — Polygon at scale (Vox Media team, Valio Con 2013 — Drew Wilson's conference)
- The prototyping team's 2022 Q&A (Learn)
- Concept car → crash test → flag (Linear)
- Team-of-one prototyping (Leah Buley, *The User Experience Team of One*, Rosenfeld 2013)

## Toast Modern (2014) — the canonical fake app

An artisanal-toast discovery app demoed convincingly on stage: "Except it's not. None of this is real. It's just a prototype." Built by faking:
- Screens in **Keynote**: screenshot the Music app, block out areas with shapes, color-pick the real nav bar, reuse **three photos of toast for every screen**, invent the text ("toast with goat butter and trout... not a thing"), Special Characters palette as icons (★ for ratings), a text-box "+" as a button — "you've designed an icon in five seconds." Orange theme "because it's the toastiest color of the rainbow."
- **Animation via Magic Move**: slides as keyframes; identical shapes on both slides prevent cross-fades; stagger list items horizontally so they animate at different speeds and "feel like distinct items"; duplicate the first slide as the third for the free reverse animation. Keynote runs on iPhone; taps advance — fake interactivity.
- **Interaction by hacking**: a `Layer` convenience class over UIImageView; the "list" is one tall screenshot moved by touch deltas (constrain to y); the map is an oversized screenshot with pins "sprinkled in an artisanal way"; typing is a slideshow of keyboard images (an image sequence fakes a keyboard). "Don't engineer it, just hack it together as quick as you can."
- The payoff lesson: the grid-view concept was killed by **a drawing** — "would've taken a whole bunch of real code. For our prototype, we just made a quick drawing, which was enough to realize that this concept sucked."

Marching orders by role: company devs — tell management prototyping saves time and money; solo devs — "draw, animate and hack before you go and build something"; designers — "don't just draw pictures, also make animated and interactive things"; managers — "make time for your designers and engineers to prototype."

## The 60-second timer (2017)

The 60-second bar: a working-feeling Keynote timer "in less time than it took you to brush your teeth." Speed buys *breadth* — many parallel explorations across a diverse team.

Keynote doc at iPhone size; shapes for the clock face and Start button; the **rotation-pivot trick** — copy the clock hand, paste an invisible mirrored twin below, group them so rotation pivots on the clock's center; rotate with **no easing** "to make it look just like a real clock." On-device tests in context: a coworker timing a pH test; David solving a Rubik's Cube (verdicts: Start button too small, wants a countdown, wants digital time). v2: bold red face, white hand, whole lower half as the tap region, a "Timer Done" slide. Parallel explorations followed — film-developing timer, steak timer, a tooth-brushing timer for a kid. Triage: "a few things won't work at all, and it is great when that happens. You've just learned something very valuable… and you're not going to be spending designing time or programming time building things that would not have worked out."

## Presenting (2018) — the texture behind the ten rules

- The audience caricature: "detectives of design crime, guardians of good sense, Draculas of deadlines, and captains of code."
- On stubborn problems: "When you have exhausted all possibilities, remember this: you really haven't."
- Recaps work "like that 30-second refresher" before a TV episode; assert when you'd like feedback ("it almost certainly won't work that way but still do try").
- Relatability demo: "ding, a handy reminder it's time for breakfast… just one swipe down and we're toasting" — first-person narrative; flow diagrams suit engineers but disconnect for concepts; a live prototype is strongest.
- Duarte structure applied: "Today, people are frustrated — cold, joyless toast. It's an epidemic. But imagine happy, flawless toast at the top of the button on your iPhone."
- "If I had more time, I would have written a shorter letter."

The ten rules in full — "Design is hard but design presentations are way harder" — present badly and the ideas die.

1. **Know your objectives** — imagine success, work backwards; state goals and needed questions up front.
2. **Embrace feedback** — "there is no failure, only feedback"; an unworkable offered solution usually wraps a valid *problem* — clarify it; never pretend to understand unclear feedback.
3. **Seek advice** — sense-check the deck; full practice run; "do not deliver it blind."
4. **Use your own voice** — genuine, opinionated ("you are the expert here"), never arrogant.
5. **Respect your audience** — agenda, recap, their prior feedback visibly integrated, no working files.
6. **Make it relatable** — first-person narrative, not users as "a distant third party"; a prototype demo beats a flow diagram.
7. **Engage in dialogue** — design for the aha moment; "do not deliver a monologue."
8. **Explain why** — "define each problem in a single sentence" and get agreement; evidence, never "because I like it."
9. **Storytelling** — "people won't remember your slides. They'll remember how your story made them feel." Contrast today with the better future (Duarte).
10. **Keep it simple** — "keep the main thing the main thing"; summarize.

## Quotables trimmed from SKILL.md (2014/2017/2023, Stamatiou)

- On Magic Move vs code: "It's so much easier to pare down… when you don't have to throw away code." (2014)
- On hacking interactions: "It doesn't have to be good code or reusable code." (2014)
- On parallel exploration: a diverse team "will let you stumble upon things you never would have on your own." (2017)
- The 2023 framing that supersedes "never real code": "common things should be easy and complex things should be possible" — SwiftUI "lowers the floor for simple tasks and raises the ceiling" (non-engineer Maps designers).
- The elevation bug texture: hilly San Francisco data hid a Y-axis bug that flat New York routes exposed — "as if you were hiking a mountain"; "I can get carried away designing for ideal scenarios… it's important to find out where my designs break." (2023)
- On demos leading reviews: "No slide deck in the world can compare with one spectacular demo." (2023)
- Stammy on mocks (Craft, 2022): "Figma is where initial hunches live; a starting point. Not final designs. It's not until I start building and really using it that I get more signal to understand what aspects of the design feel good." And: "never treat design as something you just handoff to engineers… Treat it more like a conversation between design and engineering."

## The complete question battery

Before making: what needs to be more real? · what can we fake? · where will they use it?
While showing: do you know how to do X? · is it easy? · how can we make this better?
After: what's working? · what's not? · what other ideas does this give us?

## Field note — keep exploration loose, structure later (Stamatiou)

**Keep exploration loose — structure later.** Field note (Paul Stamatiou, 2022 — https://x.com/Stammy/status/1488310850008104960): "figma auto layout is great when you have mature designs, ready to scale / componentize. but auto layout is the worst thing when you're quickly exploring wildly different concepts and you spend most of your time fighting it." The same defer-the-engineering ethic as "hack it, don't engineer it" — don't pay the systemization tax during divergence. His "Craft" essay extends it to design systems and a divergence prompt (https://paulstamatiou.com/craft/): for new products don't start from the design system — "applying your design systems thinking… all too eagerly may prevent you from noticing the obvious"; to break your own aesthetic tendencies, ask **"how would [another company] design this?"** and mock up their answer — "I may hate it, but it will get me thinking."

## Field notes — Make tier (spatial context, scaffolds, Figma's role)

- **Prototype at true spatial context** (Jae Park, Config 2025): for anything viewed off-desk, fake it at real distance/angle — his foam-core Echo Show model with a 7-inch tablet, evaluated from 10 feet across a conference table ("it was two Kleenex boxes short"), beat a PRD spec'd at desk distance. Full physical-tier methods (mockups, rigs, jigs) → `hardware-product-design`.
- **Scaffold, don't script, for collaborators** (PBJ article): hand a collaborator structure that frames the problem (10 acts of storyboards — "a scaffold") while leaving the craft decisions theirs. **Prototype the core loop before the app exists** (CapWords): they validated photo→cutout→LLM-naming by manually feeding VisionKit cutouts into ChatGPT — "we didn't even have an app yet."
- **Figma diverges, code decides** (Mariana Castilho, poolside/Vercel): use the drawing tool only for fast divergent exploration and flow communication — "most of the times I don't even finish my designs in Figma… 99% of the times the final output in code looks nothing like my initial sketch." Component motion and interaction feel are *never* prototyped in Figma — always tuned in code where the real parameters live.

## Variant picker harness — the Kowalski delta (Make, pattern 5)

The converging variant loop (3–5 structurally different variants, floating switcher, arrow keys, URL-stable selection, judged in context) is documented in [agents-field-notes.md](agents-field-notes.md) from Pocock and Ness. Emil Kowalski's `prototype` skill (github.com/emilkowalski/skills, MIT, rev `715c180`, 2026-11) independently lands on the same shape, which corroborates it, and adds these mechanics. The animations.dev installer ships a later copy of the same skill (`@animationsdev/install` v0.2.3, 2026-12, paid; diffed against the open repo, deltas paraphrased): worst content in every variant, reduced motion per variant, no transition on the stage, and live tuning of the pick.

- **Name each variant and its axis before writing code.** Axes: layout, density, personality, motion, interaction model. Names describe the direction (Quiet, Editorial, Dense), never Option A/B/C. Two directions that differ only in accent color or copy are one direction; in his words, "three tints of the same idea waste the picker". If two converge during the build, cut one and say so: two distinct directions beat a padded three.
- **Shared tokens are not convergence.** Every variant uses the project's colors, radii, type, and easing, so each looks shippable in this product tomorrow. The product's personality bounds how far the boldest one may go.
- **One thing per run.** "The dashboard" narrows to its single highest-leverage piece; the rest become follow-up runs.
- **Every variant fully works and meets the craft bar.** Real interactions, product-shaped copy, plausible names and numbers. A sloppy variant loses on execution and teaches nothing about its direction. The bar includes a reduced-motion treatment written for each variant, following the active motion theme (`web-design` (web-animation-design), Accessibility), never a blanket `animation: none`; in the source's words for what survives, a fill that shows how much time is left stays "because it conveys information".
- **Every variant shows its worst content.** Load each with the hardest data it could really get (an overlong name, a title that wraps, a long list), either as its sample data or behind a switch inside the variant. Judged on tidy samples, most directions look fine; real data is what separates them. The catalogue of cases is `design-craft` (worst-case-data).
- **One variant at a time, full size.** Side-by-side thumbnails distort spacing and scale. Give the piece its surroundings: a toast gets a page behind it, a card gets siblings, a button gets a form.
- **The picker is harness chrome with a fixed look.** Keep it identical across projects (he specifies a dark translucent pill, system font, bottom-center) and never restyle it with project tokens, so it can't be mistaken for part of the design. Move it to the top only when a variant occupies bottom-center (toast stack, bottom sheet, dock).
- **Switching is instant; switching re-mounts.** Flipping happens a hundred times a session, so the variant swap gets no transition. Nothing on the harness stage or the variant's outer wrapper animates; only the component's own motion replays. Re-mount the variant on every switch so entrance animations replay, and add a replay control (`R`) only when some variant has motion worth re-triggering. Number keys `1–N` jump directly; ignore keys while a text field is focused or a modifier is held. Validate the URL's variant index: an out-of-range or non-numeric `?v=` falls back to the first variant instead of rendering nothing. Gate the picker's own hover styles behind `(hover: hover) and (pointer: fine)` (rev `0f2e23b` fixes).
- **Flip through every variant yourself first.** Confirm each renders, each interaction responds, and the console is clean before handing off.
- **Hand off with tradeoffs, no favorite.** A table of variant, axis, when it is the right choice, and its cost. If asked which you would pick, reason from the product's personality and how often the piece is used.
- **Another round diverges around the pick.** Keep the harness and generate a fresh set near the direction the user gravitated to.
- **Or tune the pick live.** Keep the harness and bind the chosen variant's motion values (offsets, duration, curve, spring) to on-screen controls, so adjustments happen by dragging rather than by a round trip per change; report the values the user settles on. Panel discipline and control ranges: `web-design` (web-animation-design, PRACTICAL-TIPS → Live Tuning Panels).
- **Done means integrated, not picked.** The winner renders in its production location on the project's tokens, the project's checks pass, and nothing imports from the prototype surface (Kowalski's completion criterion, rev `64eb3de`).

**Scoped differences from Pocock.** Host: Pocock mounts variants on the *existing* route behind a URL parameter; Kowalski uses an isolated prototype route (or one standalone HTML file) and rebuilds realistic context inside it. Use the existing route when judging a piece inside a real screen, and the isolated surface for a self-contained component or when no project exists. Disposal: Pocock archives the full set on a throwaway branch; Kowalski deletes the prototype surface once the winner is integrated, unless asked to keep it. Both agree that nothing in production imports from the prototype surface and that the winner is re-integrated following project conventions. Archive when the losing variants carry design reasoning worth citing later; otherwise delete.

## Comparison canvas — many items side by side (ibelick)

Julien Thibeaut's `create-canvas` and `component-canvas` skills (https://github.com/ibelick/skills, MIT, `aa3806d`, read 2026-12-04) build a pan-and-zoom page where an agent lays out live previews: variants of one idea, or a component's existing variants and states. **Use it for a different job than the picker above.** The picker chooses a direction, one variant at a time at full size inside real context, because thumbnails side by side distort scale (Kowalski). The canvas is for coverage and reference: seeing every state of a component at once, keeping a history of tries, or naming one item precisely in conversation. Each preview keeps its intended dimensions; zoom is the only thing that scales them.

- **Content lives in source; the browser saves layout only.** A registry in code lists each item's stable id, a unique readable name (`Pricing card · compact`), its data, and its size. Browser storage keeps the camera, the theme preference, and positions keyed by id. It never adds, hides, renames, or resizes items, and it never stores form contents or anything executable. Ignore stale ids and always show new entries.
- **"Try another version" and "change this version" are different edits.** The first adds an item with a new id and name and keeps the original. The second edits that item in place and keeps its name. Removing an item removes only its registry entry, not the shared component.
- **Names are the shared vocabulary.** Each name sits above its preview and copies on click or keyboard activation, so the person can paste the exact name back into chat. Copy the name, not an id or a URL. Hover alone never copies.
- **Compare one thing at a time.** A size row changes only `size`: same style, label, icon, data, theme. A style row changes only the variant. Show the component's named variants and useful states, not every prop combination, and list what was left out and why.
- **Wrap, never modify.** Production components do not import canvas code and are not edited to fit it. States are reached through real pointer and keyboard input, not forced classes. If a case cannot be shown without changing the component, say so.
- **Make a preview safe before it mounts.** Use mock providers, test data, or the component's own callbacks so nothing makes a real request or write. An iframe or a separate document does not by itself isolate anything. If safe isolation is not possible, leave the preview out and say why.
- **Canvas gestures must not take input from the previews.** Pan from empty space, or with Space-drag or middle-drag anywhere; zoom with modifier+wheel or pinch around the pointer. Clicking, typing, text selection, nested scrolling, and the preview's own keys (Space, arrows, Escape) keep working. Moving items or the camera must not re-mount previews or lose what was typed.
- **Report only what was run.** Compiling and reading the code do not show that the canvas works in a browser. List untested devices and gestures, such as touch or a real trackpad.

## The animation documentation matrix (Rachel Nabors, *Animation at Work*, A Book Apart 2017, ch. 4 "Communicating Animation")

Three artifacts document animation, and each carries only part of what a team needs:

- **Storyboards** — values + reasoning, no feel. "Storyboards are useful because they put words, even values, next to snapshots of an animation… a great place to document *why* a decision was made." But "you can't demonstrate or test an animation's look and feel with them, and they are clunky to integrate with existing online design guidelines. But, as far as quantifying what changes when, tried and true storyboards can't be beat."
- **Animatics** — feel, no values. "Where storyboards excel at providing deliverable values and inline reasoning, they fall short at conveying an animation's 'mouthfeel'… If a picture is worth a thousand words, then an animatic must be worth a thousand meetings." Yet "animatics are terrible for developers to work from because they don't provide values for an animation's easing, duration, and properties."
- **Prototypes** — testable, unarchivable. "Prototypes give us the chance to observe real people doing real things with our animations" — but "prototypes, unlike storyboards, are terrible for documentation: only code-savvy team members can read them, and the files must be organized and sometimes compiled or served before inspection."

The rule that falls out — always couple verbal + visual: "The best approach to get both deliverables and archival information is to combine two of these approaches: coupling animatics with storyboards, or adding live microinteractions to design systems along with the values necessary to reproduce them. The former works great on smaller teams and projects on a shoestring budget, while the latter reinforces the authority of a larger enterprise." (DS-side counterpart — timing tokens, microanimation vocabularies → `design-systems`.)

For a single interface animation, the storyboard half (values plus reasons, decided before any code) can come out of an interview: the motion brief in `web-design` (web-animation-design → motion-diagnosis).

## Field note — the caricature technique (Show)

**When words fail on visual nits, draw a caricature** (type-designer technique, 2018-801): redraw the shape "with exaggerated features… through that drawing, usually the other people can start seeing that much more toned down but existing feature." Finding "the joint gaze… is the key of a successful collaboration in design." And budget patience: "you can't hire more people to get there faster. You just have to sit with it."

## Field notes — Polygon at scale (Vox Media team, Valio Con 2013 — Drew Wilson's conference)

The Polygon launch (Ted Irvine, Ryan Gantz, Brent Laverty, Georgia Cali, Warren Schultes — 25 key screens × 3 breakpoints, tens of thousands of pages at launch):

- **The decoy mood board:** stakeholders said they *didn't* want a video-game-looking site, so the team "did put together a mood board… that was everything that they said they didn't want… just to make sure… we showed that first and i remember he was he was just like nope." Cheap insurance: prototype the rejected direction to confirm the rejection — and to make the chosen spectrum legible by contrast.
- **"Get real as early as possible":** the lead front-end developer "was kind of actively present in campfire and in a collaborative mode with designers as they were working through things" — embedded in exploration, not waiting at handoff, "able to get ahead of stuff to anticipate what was coming." (Same lesson as Stammy's design-as-conversation, learned at publishing scale.)
- **Plan for polish at the end:** with responsive work, "so much of the detail is in how things fall across break points or the interaction that you don't really experience until you get into a touch environment… you have to plan for polish at the end and not the beginning" — budget a designer+front-end refinement phase as a *scheduled* stage, not leftover time.
- **The production-dependency test:** SB Nation "had based a ton of design around knockout and there was no screen smart of knockout" (Hoefler's Knockout had no screen-optimized version) — "we had gone really far down the road" before discovering it, forcing a radical shift to Gotham Narrow. Verify every production dependency renders in the target medium *before* designing around it; "until the thing is actually on production and turned on and exist it's not done."
- **Real content always:** "gut checking… every choice that we were making with… real content" their editors "were publishing on the verge… every choice along the way" — 20 type boards, three meetings with editorial stakeholders, zero lorem ipsum.

Tier-1 digest of these field notes: prototype at true spatial context (Jae Park; physical tier → `hardware-product-design`); scaffold, don't script, for collaborators (PBJ); prototype the core loop before the app exists (CapWords); at publishing scale (Vox/Polygon): real content gut-checks everything, embed the front-end dev in exploration, plan polish as an end stage, the decoy mood board, verify production dependencies early.

## The prototyping team's 2022 Q&A (Learn)

From the team's 2022 Q&A:
- **No hole-in-ones:** "If we're not getting feedback on something, we're just not showing it to the right people."
- **Keep multiple directions alive** — several prototypes, or one with sliders/preferences; when feedback conflicts with the current direction, "we keep both around to let people compare."
- **Phrase feedback as the experience, not taste:** not "I don't like this color" but "I think blue instead of red would better communicate what the experience is about."
- **Let the creators scope the feedback** (Metts & Welfle, *Writing Is Designing*, ch. 8): before someone presents, ask "What sort of feedback are you looking for?" — "It empowers them to control the conversation and avoids a feeling of vulnerability, like they've been thrown to the wolves." Same chapter's facilitation move: worksheets/canvases make "the thing… asking for information," shifting you from interrogator to facilitator.
- **Refocus on what wins hearts:** with dozens of ideas competing, advance the two or three people loved; "no one true winner" is fine — the rest recycle into future work. And the recurring trap: "we sometimes get caught up in trying for a perfectly polished prototype" — always remember the question the prototype exists to answer.

## Concept car → crash test → flag (Linear)

- **Concept car → crash test → flag** (Linear): a bold concept makes the future easier to say yes to, but it earns implementation only after focused crash tests. Test the environment (native shells, browser, platform controls), appearance (light/dark/custom themes, contrast), and hierarchy (every major view type and state). Then ship behind a feature flag with old/new toggles so dogfood feedback compares reality, not memory.

## Team-of-one prototyping (Leah Buley, *The User Experience Team of One*, Rosenfeld 2013)

When you need buy-in as much as answers, make the artifact participatory:

- **Turn any meeting into a design session.** Sketch live and invite non-designers to sketch — "people love it when ideas start to become tangible." The imperfect, in-progress artifact is the invitation; it makes the work less threatening and turns spectators into co-authors.
- **Avoid the prototype drop.** "Don't just release the prototypes into the wild and ask people to send feedback." Review synchronously; if testing, "invite the team to observe" so learning transfers to the room rather than landing in an unread doc.

The influence stance around these methods (listening tours, pyramid evangelism, size-not-permission negotiation) lives in `design-org-influence`.

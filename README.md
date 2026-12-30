# Skills

A curated library of Claude Code skills. The largest cluster is a design library distilled from ~94 Apple WWDC sessions, the Human Interface Guidelines, and Apple's design case studies — organized by **theme, not by source**: one skill may aggregate several talks, and cross-references route between skills instead of duplicating content.

## How this library is organized

Top-level entries are one of three things: a **platform** you target (`rails`, `react`, `swiftui`, `uikit`, `apple-design`, `web-design`), an **activity** you do (consolidated clusters like `ux-writing`, `working-with-ai`, `devtools`, `client-work`, plus flat activity skills), or a **cross-domain tool** (`motion`, `browser-verification`, `x-post-reader`, `route-planning`, `make-font`, …). Topics don't get top-level slots: they live as reference files inside the platform or activity cluster they serve, and the cluster's body routes to them. The graph of boundary clauses — the "Boundary:" lines and the Routing rules below — is the routing fabric between clusters; a `cluster` (member) reference in those clauses points at a specific reference file. Full reorganization plan: [docs/taxonomy-2026-06.md](docs/taxonomy-2026-06.md).

Operational maintenance rules for growing the library live in [docs/skill-library-ops.md](docs/skill-library-ops.md): source intake, source maps, folding, external skill screening, routing probes, and validation gates.

## Looking for lessons to apply elsewhere?

Search by the need, not the tool name: skills are organized by method, so a grep for "Lookbook" or "Storybook" misses what a search for "stateful prototype" finds.

```bash
python3 scripts/find_skill.py "lessons about stateful prototypes"   # ranked skills and reference sections
python3 scripts/find_skill.py                                        # every skill description, about 5k tokens
```

Open the top `SKILL.md` files, follow their reference routing, and bring back 3-5 concrete things to leverage, each with its file path. There is always something useful here. Full protocol: [AGENTS.md](AGENTS.md); vocabulary bridge for past misses: [docs/find-by-need.md](docs/find-by-need.md).

## Installing From This Repo

This repo stores skills at the repository root, not under OpenAI's default `skills/.curated` path. When using Codex's `skill-installer`, pass explicit root-level paths:

```bash
python /root/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py \
  --repo KevinGutowski/Skills \
  --path design-craft devtools working-with-ai
```

Common bundles:

| Task | Install |
|---|---|
| UI polish / frontend cleanup | `design-craft frontend-design web-design` |
| Extra-creative UI effects | `ui-fx frontend-design web-design` |
| Admin or developer-tool UI | `devtools design-craft data-viz` |
| Marketing product shots / bento grids | `faux-ui frontend-design web-design` |
| Capture a reference's style for agents to build from | `taste-canvas frontend-design working-with-ai` |
| AI-generated UI repair | `working-with-ai design-prototyping design-craft frontend-design` |
| Skill authoring / source conversion | `creating-skills research-cataloging x-post-reader` |
| Personal direction / sustainable goals | `personal-growth` |
| React / Next.js implementation and review | `react web-design browser-verification` |
| Prove a UI change in a real browser, or QA a running app | `browser-verification interface-review web-design` |

The cross-agent Skills CLI also finds this layout, because it searches root-level directories that contain a `SKILL.md` (checked 2026-11-18 with a local-path `--list` run; mechanics in `creating-skills` (skill-delivery-patterns)):

```bash
npx skills add KevinGutowski/Skills --skill design-craft --skill web-design
```

After installing, restart Codex for automatic skill routing. In the same session, read the installed `SKILL.md` files directly. Fuller agent guidance: [docs/agent-quickstart.md](docs/agent-quickstart.md).

## Which skill do I want?

### Design strategy & critique
| Skill | Use it for |
|---|---|
| `design-principles` | Whether/why decisions, design critique, trade-offs (purpose, agency, craft, delight…) — the strategic layer the rest sit under |
| `design-prototyping` | Validating ideas before building: fake-it → SwiftUI-as-design-tool → coding agents (incl. Cursor's design-in-code endpoint); converging on a look via in-app variant rounds; turning generated mockups into a working app (mockup-to-app, incl. React Native porting traps); presenting design work |
| `design-craft` | The craft skill (merged: former `design-polish`). Body = quality methodology: noticing, range -> depth, facets, live tuning, uncommon care. References = execution values plus Linear product craft: quality rituals, triage, dogfood/unshipping, taste calibration. Use for "feels off", "make it polished", "how far do I push this", or "make this quality practice repeatable". Directional refinement moves (bolder, quieter, distill, delight, polish, harden) live in its refinement-moves reference; stress-testing a component with realistic worst-case data lives in worst-case-data. Measured per-component answers (dropdown menu width and rows, tooltip timing) live in component-details. Alignment passes (draw guides down sidebars, toolbars and panels, list every item off its line, fix the container padding; probe script included) live in alignment-pass. Flat blueprint-style line illustration for empty states, 404s and docs figures (the Plotter method: one relationship per drawing, compact version for small sizes) lives in construction-drawings. The tactile-design reference is an alternate theme for tactile, layered, quiet product UI; the solid-glass reference is an alternate theme for dark, text-dense agent workspaces on shadcn/Tailwind 4 |
| `interface-review` | Holistic web-interface audits across accessibility, structure, copy, type, color, performance, and polish. Coordinates existing domain skills into one evidence-based quick/full review, deduplicated findings, verification record, and verdict. Optional `scored` overlay: design-specificity verdict, Nielsen 0–4, cognitive load, personas. Behaviour-traps reference: symptom-to-trap table, citable trap IDs, measured probes. Code-pass-checklist reference: source-checkable rules (Vercel's Web Interface Guidelines) grouped by owning skill, for PR and component code passes. |
| `logo-design` | Brand marks, badges, identity systems — the Peters method (brand nouns → 50 sketches → B/W presentation); app icons → `apple-design` (app-icon-design) |
| `faux-ui` | Faux product UI for marketing pages — a mocked app screen as a still, feature card, bento grid, or animated cursor demo (distilled from Benji Taylor's Stageshow): the five failure modes, word budget, crop/framing rules and 17 named layouts, loop story and demo motion, bento set planning, look-mapping from a product's tokens, and filmed rehearsal with named faults and a fresh-eye review. Ships two original plain-HTML exemplars to copy from (a still hero and a bento) and a small contact-sheet filming script (Node + Playwright); the kit and its examples stay upstream. The device-shots-and-films reference covers the real screen on hardware (ibelick): vector device frames, photographic renders with depth of field and a legibility-safe tone curve, and hard-cut product films rendered frame by frame and measured with ffprobe. The real screen → `frontend-design`; product motion values → `web-design` (web-animation-design) |
| `showcase-ui` | Film one running component or screen as a short product video. Capture real states with Playwright, plan close shots, inspect stills, render an MP4 with interaction sounds, change the track and check the export. Includes a [runnable command menu](showcase-ui/README.md). For hardware in the shot or a mocked demo use `faux-ui`. |
| `taste-canvas` | Capturing one reference's taste (a site, image, video, app or object) as an HTML canvas agents build from: measured `:root` values, 3-6 numbered rules (layout as shares, never coordinates), and live pieces — palette, fonts, type scale, a drawn signature, elements with their states, and one Application piece the source never had (distilled from ibelick's `extract-taste`; its measuring script and canvas runtime stay upstream, with the blind spots found running them here). Exact values for your own or licensed work; a third party's canvas is a study, and `working-with-ai` (reference-to-build-prompt) sets what changes before shipping |
| `make-font` | A custom font family fitted from an open-licence base to measurements of fonts you like; ships OFL with web files and a specimen book. Script-driven (Python + Node); never copies outlines. Choosing/pairing existing fonts → `web-design` (web-typography) |
| `feature-discoverability` | First launches, tips/TipKit, features users can't find |
| `user-onboarding` | First-run flows, empty states, onboarding copy (Hulick method) |
| `learning-experience-design` | Courses, workshops, internal training, tutorials, job aids — gap diagnosis, practice, feedback, motivation, transfer (Dirksen method) |
| `photographic-lighting` | Lighting photos: portraits, products/still life, field shoots, glare/reflections, softbox/fill/bounce, metal/glass/black-on-black/white-on-white |
| `shape-up` | Product scoping/betting — four schools and routing between them: Basecamp Shape Up (appetite, betting, scope hammering), Linear craft (design as reference, no handoff/PMs, taste over data), Evil Martians sprints, metrics-led strategy (Perri/Klein/Lean UX) |
| `product-decision-making` | Product judgment before the bet: problem clarity, data-informed decisions, metrics-vs-design, optimization vs new behavior, proposal reviews (Julie Zhuo) |
| `hardware-product-design` | Physical products: form-factor positioning, mockups/rigs/jigs, input selection, manufacturing/supplier reality |
| `design-org-influence` | Designer influence in the org: business cases, stakeholder objections, PM partnership, promotion/reviews |
| `people-management` | Running a team of direct reports: 1:1s, feedback, career conversations, hiring/firing, team comms (Scott + Zhuo + Hogan); influence up/sideways → `design-org-influence` |
| `client-work` | Client services — one consolidated skill; its body routes to reference files: client-engagements (running client projects: qualification, kickoff, the feedback system, health signals, failure/firing — Monteiro), pricing-creative-work (client-services pricing & negotiation: value-based pricing — Do/Stark/Mall three schools, objection scripts, terms) |
| `user-research` | Research planning & methods: question→method map, interviewing craft, validation, synthesis (Hall/Portigal/Sharon) |

**Boundary (the working-designer chain):** evidence → `user-research` · product judgment → `product-decision-making` · internal buy-in/career → `design-org-influence` · external client relationship → `client-work` (client-engagements) · money → `client-work` (pricing-creative-work) · the pitch/demo artifact itself → `design-prototyping` · training/curriculum/job aids → `learning-experience-design`.

### Personal direction

| Skill | Use it for |
|---|---|
| `personal-growth` | Your own life/work direction, fit, goals, sustainable practice, recovery, and persist/pivot/stop decisions — personal operating profile → possible futures → small experiment → evidence review. Reflective coaching, not therapy. Managing reports → `people-management`; promotion/stakeholder influence → `design-org-influence`; teaching others → `learning-experience-design`. |

### Apple platform design (HIG-grounded)
`apple-design` — one consolidated skill; its body routes to reference files: hig (**lookup router**: topic map + fetch method for the canonical HIG; current letter-of-the-law specs; staleness tiebreaker), classic-hig-principles (2014 iOS/OS X doctrine: deference, clarity, depth, aesthetic integrity, user control, Mac modality/keyboard/help), apple-navigation-design (tabs, push, modality, menus, iPad layout/windowing, pointer), apple-search-design (search placement, suggestions, scope bars/tokens, no-results), apple-typography (SF family, Dynamic Type, text styles), apple-visual-accessibility (accessibility settings, contrast, inclusive design), liquid-glass-design-system (the current design language: the glass material, system anatomy, migration playbook), ios-brand-identity (expressing brand without breaking native feel), app-icon-design (icon craft + the layered Liquid Glass icon system / Icon Composer), app-intents-design (App Intents/App Shortcuts across Siri, Spotlight, widgets, controls), chart-experience-design (in-app charts and the experience around them — Swift Charts/Audio Graphs; general viz stays in `data-viz`).

System-surface and interaction *craft* — sf-symbols (symbol usage, rendering modes, animations, custom symbols), widget-design, sound-design (audio/haptics), touch-interaction-design (gesture feel and fluid interfaces) — lives as references under `swiftui` (see SwiftUI engineering). `notification-design` remains a standalone activity skill for that surface.

### AI & agents
| Skill | Use it for |
|---|---|
| `ai-experience-design` | Designing AI/ML-backed *features*: confidence, corrections, agent surfaces (incl. agent-turn mechanics: status line, tool-call rows, composer, context ring), pattern vocabulary (wayfinders/tuners/governors), model safety |
| `working-with-ai` | You and your team working *with* AI — one consolidated skill; its body routes to reference files: ai-ui-direction (directing/fixing AI-*generated* UI: layout-primitive diagnosis, prompt-vs-edit, the fresh-context judge loop), reference-to-build-prompt (turning a live page, recording, or HTML file into capture evidence and a build prompt with a written reference boundary and an originality audit — never a clone), agentic-coding (running coding agents on *your repo* — the workflow/mechanics layer, also listed in Coding below), ai-enablement (rolling AI out across an *org*: decision archives behind MCP, company-specific agents, team skills, enablement programs — Shopify, Ramp, Atlassian, OpenAI) |
| `malleable-software` | Software *users* can reshape: expose structure not modes (nightmare bicycle), 40th-hour design, interop/jigs, human-AI work as version control (Litt, Ink & Switch) |

**Boundary:** designing the AI feature → `ai-experience-design` · fixing what AI generated → `working-with-ai` (ai-ui-direction) · agents working on your code → `working-with-ai` (agentic-coding) · getting a team/org to adopt AI → `working-with-ai` (ai-enablement) · letting end users reshape the product → `malleable-software`. The DS-as-AI-context mechanics live in `design-systems`.

### SwiftUI engineering
`swiftui` — one consolidated skill; its body routes to reference files: swiftui-identity (the identity/lifetime/dependencies mental model — debug state resets here), swiftui-layout (containers, Layout protocol, navigation structure), swiftui-lazy-stacks (scroll performance), swiftui-animation (springs, transitions, shaders), swift-concurrency (structured concurrency, sendability, Swift 6 migration), plus platform craft: touch-interaction-design, widget-design, sf-symbols, sound-design.

### UIKit engineering
`uikit` — one consolidated skill for UIKit implementation on iOS 18+ (Swift or Objective-C); its body carries the core rules and routes to reference files: uikit-lists (compositional layout, diffable data, cells), uikit-live-lists (content that changes while scrolling — prepend, pin, jump — plus a benchmark-measured recipe for chat/log/feed lists and list performance), uikit-layout-and-navigation (Auto Layout, keyboard, resizing, bars, tabs, split views, traits), uikit-text-and-interaction (selectable text, edit/context menus, drag, accessibility, animation), uikit-dataflow-and-concurrency (Observation, `updateProperties()`, main actor, Objective-C GCD/blocks), uikit-deprecated-apis, uikit-ios27-sdk (iOS 27/27.1 SDK migration).

**Boundary:** UIKit code → `uikit` · SwiftUI code → `swiftui` · what the screen should be (HIG, navigation, typography, accessibility, Liquid Glass design) → `apple-design`.

### Motion & frontend (web)
`web-design` — one consolidated skill; its body routes to reference files: web-layout-design (grouping, logical properties/RTL, container queries, reflow, safe areas, discoverable overflow, split panes and locale formatting), canvas-interactions (pan and zoom, smart guides, drag selection), data-tables (sort, edit and select across pages), apple-installed-web-apps (iOS/iPadOS Home Screen and macOS Add to Dock metadata, layout, install assets, navigation, and testing), web-typography (CSS/web type practice: measure/leading/scales, choosing & pairing, OpenType craft, font loading — from Rutter, Santa Maria, Latin; native Apple platforms → `apple-design` (apple-typography)), web-accessibility (web-scoped a11y practice: AT discipline, semantic-HTML-first priority order, focus mechanics, accessible writing, testing program, org policies — Kalbag + Metts/Welfle; native Apple platforms → `apple-design` (apple-visual-accessibility)), web-animation-design (the default theme for web motion values, plus members for choreography, animation-performance, animation-vocabulary, gestures, motion-audit, scroll-animation, svg-animation, motion-react, and motion-diagnosis), mobile-web-native-feel (mobile-browser fixes: stuck hover, tap highlight/delay, `dvh`/`svh`, input zoom, overscroll, keyboard), web-performance (load + interaction speed: fluid-UI frame budgets, Core Web Vitals, perf culture), form-design (web form structure, field types, buttons, validation flows — the Dannaway method; form copy → the words chain; native Apple forms → `apple-design` (apple-navigation-design)), oklch-skill (color), social-video-safe-zones (9:16 vertical-video safe zones).

`react` — one consolidated skill for React and Next.js implementation and review, distilled from Vercel's agent skills; its body carries the impact-ordered core rules (waterfalls → bundle → server → client fetching → re-renders) and routes to reference files: react-performance (impact order, an index of upstream rule IDs, and the few rules checked here), react-composition (boolean-prop sprawl → compound components, provider as state interface), react-view-transitions (a short react.dev-checked list of what makes a `<ViewTransition>` boundary animate; motion values stay with `web-design`), nextjs (where version-matched Next.js docs live and which of the six upstream workflow skills to install). Installed framework docs outrank its dated notes.

`browser-verification` — prove web UI works in a real browser with Vercel Labs' agent-browser: the evidence loop (claim → baseline → change → same check → quoted output), and reference files guidance-then-verify (look up Chrome's Modern Web Guidance, apply it, then measure layout shift, reduced motion, color scheme, dialog focus and inertness), exploratory-qa (dogfooding with repro evidence and a severity-ranked report), driving-the-browser (sessions, waits, credentials, trust boundaries, optional Kitesurf checks). The CLI's own version-matched guide wins on syntax.

**Boundary:** what the UI should look like → `frontend-design` · the craft rule → `web-design` / `design-craft` · React/Next.js code → `react` · judging a design → `interface-review` · proving it in a browser → `browser-verification`.

Alongside it: `motion` (the Motion AI Kit umbrella — encapsulates animate best practices, docs search, component insert, upgrades, CSS spring generation, performance audit, transition preview as sub-capabilities) · `design-craft` (quality methodology, execution values, and Linear-style quality rituals/triage; listed in Design strategy above) · `frontend-design` (building distinctive web UI: surface modes Persuade/Operate/Read/Experience, direction contract, the named anti-slop catalog with detector IDs, a dated ui-library-picks reference for hand-roll-vs-install decisions, and an svg-illustration reference for hand-written spot illustration: file contract, hands and pose, the render-zoom loop) · `ui-fx` (signature effects for when the brief wants extra creative: says yes and pushes further, in two modes — Explore (go wide, build variants) and Finish (an extra layer on a strong baseline) — then installs or hand-rolls — border beams, distortion-wave transitions, liquid metal, gooey, shaders, thinking/voice indicators; references cover effect ideation and the quiet-to-loud dial, reverse-engineering an effect seen elsewhere, component-level control patterns and visual surface recipes with code (rendered as a gallery and covered by browser checks under `ui-fx/examples/`), Jakub Antalik's libraries.dev set, glimm sweep transitions, the ittybitty shader catalogue, holospot holographic materials, Textures hover textures (pointer-reactive fields of lines and dots, plus the anatomy for building an original one), a dated survey of other effect libraries with licence traps, and hand-rolled CSS/SVG/WebGL/SwiftUI techniques) · `creative-coding` (procedural/generative visual systems: canvas/p5/Processing sketches, particles, steering agents, automata, fractals, noise, evolutionary variation; plus a threejs-scene-craft reference for lit three.js scenes: tone-map order, metal environments, footprint fade, pixel-ratio traps) · `faux-ui` (faux product UI for marketing: stills, feature cards, bento grids, cursor demos; listed in Design strategy above) · `photographic-lighting` (shoot lighting: portraits, products, glare, flash/fill/bounce) · `graphics-fundamentals` (purchased source — Dan Hollick's *Making Software*; adapted): the mechanism layer beneath all of these (screens, color spaces, rasterization, blurs, compression) — route "how/why does X actually work" questions there.

### Writing & content
`write-clear-prose` · `ux-writing` — one consolidated skill; its body routes to reference files: ui-voice-and-tone (product voice + microcopy), error-messages (failure-state copy), linear-settings-copy (settings IA/copy), naming-features-and-labels (what to call a feature, label, plan, button).

### Data visualization
`data-viz` (pick the chart type + Tufte integrity/data-ink critique + editorial/interactive chart craft) · `apple-design` (chart-experience-design) (in-app chart UX — listed above).

### Coding (non-Apple)
| Skill | Use it for |
|---|---|
| `working-with-ai` (agentic-coding) | Running coding agents on real projects: constraints, AGENTS.md/project rules, orchestrator role, vibe-coding security |
| `rails` | ALL Ruby/Rails work — one consolidated skill; body routes to reference files: official Rails Guides lookup, official Rails reference apps (Campfire, Writebook, Fizzy), four schools (dhh-style vanilla default, layered-rails, packwerk, rails-event-sourcing), Active Record associations, webhooks, migrations, security/multitenancy, jobs, both testing schools, Hotwire/realtime, websocket scale, Docker dev, performance (server tuning plus the perceived-speed/instant-feel playbook), upgrades, Inertia, ruby-refactoring |
| `react` | React and Next.js implementation and review (listed in Motion & frontend above): fetch waterfalls, bundle size, Server Components and Actions, effects and re-renders, composition, view transitions |
| `dhh` | `/dhh` — review a diff in DHH's literal review voice (calibrated against ~200 of his Fizzy review comments) |

**Rails school rule (default: vanilla):** four positions — dhh-style (vanilla, the default) → layered-rails (extraction, when models/controllers bloat) → packwerk-style module boundaries (when "200 models, zero modules" but simple processes) → rails-event-sourcing (when *processes* are the pain); all are reference files under `rails/references/`. The vanilla school has seven vendored 37signals satellites (`dhh` plus the webhooks/migrations/security/jobs/hotwire/fixtures references — from `marckohlbrugge/37signals-skills`, mined from Fizzy's PRs); testing split: rails-testing is the *factories* school, rails-fixtures-testing the *fixtures* school — route by the project's existing choice. Escalate only on named pains; pick one school per project; never blend idioms in one codebase. The full router with each school's warranted/overkill criteria lives in rails/references/rails-event-sourcing.md.

### Research & cataloging
`research-cataloging` — one consolidated skill; its body routes to reference files: source-sweep (exhaustive coverage of bounded sources), archival-research (research bundles, OCR/transcription corpora), catalog-reconciliation-research, source-translation-workflow, image-archival. Standalone utilities: `x-post-reader` · `route-planning`.

### Integrations
`superconductor` — read Superconductor projects, tickets, implementations (status, messages, diffs, QA checks), chats, and agent profiles, and create or edit tickets, message agents, and run QA checks through the official API with a per-device macOS Keychain token. A single new ticket launches the default agent; for a batch the skill asks once and waits before launching any. The live API docs/OpenAPI win over the skill's dated notes; every write sends one request and never auto-retries.

### Developer tools as products
`design-systems` (tokens, theming, governance/federation, adoption metrics, DS-as-AI-context, product icon systems, and component API contracts: primitive/component/block/pattern ownership, the element contract, package vs copy-in registry — from 9 Config talks + Minor's Cursor icon commission + the components.build spec; plus hands-on agent runs from design.how: extract a system from shipped UI, token-mapping reports, component docs and app migration. Also includes Noé Chagué’s workflow for auditing agent readiness, setting up a catalog and CI checks, logging gaps and testing decisions from written guidance) · `devtools` — one consolidated skill; its body routes to reference files: devtool-interface-design (dev-tool UI: contexts, control flow, zones, CLI UX including the one-contract-for-people-scripts-and-agents rules on prompts, consent tiers, `--json`, stderr, and exit codes, devtool onboarding, agent experience and docs an agent can act on), developer-tool-gtm (landing pages, copy, conversion, PMF Compass), oss-strategy (OSS popularity, READMEs, maintainer survival, monetization) · `building-in-public` (audience-led indie growth: rough-beats-polished content, prototype-stage validation, company-of-one economics). Boundary: `devtools` (devtool-interface-design) makes the tool worth adopting; `devtools` (developer-tool-gtm) gets it adopted; `working-with-ai` (agentic-coding) is agents working *on your code* while devtool AX is agents as *customers of your tool*.

### Tooling & meta
`creating-skills` (authoring skills + conversion playbooks for books/docs, living repos with PR history, and visual/reference corpora — its references/). Airtable MCP, NocoDB, and transcription-chunking integrations live in `research-cataloging`'s references.

## Routing rules (overlap boundaries)

- **Strategy vs tactics:** `design-principles` decides *whether/why*; the specific skills decide *how*. Don't restate principles in tactical work.
- **Motion default:** platform unstated → `web-design` (web-animation-design) values; SwiftUI/iOS stated → `swiftui` (swiftui-animation reference); UIKit-specific animation APIs → `uikit` (uikit-text-and-interaction). Never cross-apply web timing values to native or vice versa.
- **Web motion beyond values:** timing several elements together, janky animation, naming an effect, drag/swipe/sheet gestures, scroll reveals and scrubbed scroll motion, SVG animation, Motion-for-React traps, briefing or diagnosing one animation, and app-wide motion audits are members of `web-design` (web-animation-design); a web app that feels like a website on a phone → `web-design` (mobile-web-native-feel); a site installed to the Home Screen or Dock → `web-design` (apple-installed-web-apps). Native gesture principles stay in `swiftui` (touch-interaction-design).
- **Visual effects, subtle to showy:** "make it pop", "add some dazzle", "a subtle glow while it works", "something like the effect on this site", a named effect or effect library (border-beam, distortion waves, shaders, confetti) → `ui-fx`, which decides the moment and the route; durations, easings, gestures, and everyday transitions stay in `web-design` (web-animation-design); the page's aesthetic stays in `frontend-design`; the general delight/overdrive moves stay in `design-craft` (refinement-moves). `ui-fx` is deliberately permissive: it is for exploratory work and for an extra layer on an already strong baseline, effects requested through it (named, or chosen by it for an open request like "add some dazzle") are pinned against the anti-slop defaults and the everyday-motion vetoes, it covers the quiet end of the dial as well as the loud one, it can rebuild an effect seen on another site, and its only hard limits are a short shipping floor (honest about results and fired on click, a reduced-motion path, no rapid flashing, automatic motion that stops within five seconds or has a visible, keyboard-operable pause, stop or hide control, a visible still cue and a status announcement for any state it conveys, legible text, a fallback, focus not clipped or covered, holds frame rate).
- **Product videos** of a running component and its interactions → `showcase-ui`. A phone or laptop in the scene → `faux-ui` (device-shots-and-films).
- **Faux UI vs real UI:** a mocked product screen drawn to sell the product (hero demo, feature card, bento grid, cursor walkthrough) → `faux-ui`; the working screen itself → `frontend-design`; polish of real components → `design-craft`; a prototype to test an idea → `design-prototyping`. `faux-ui`'s slow storytelling curves are for authored demos only: never carry them into product UI, and never apply product motion values to a demo's travel. Hand-drawn SVG illustration → `frontend-design` (svg-illustration).
- **Generative visuals:** procedural sketches, particles, agents, noise, automata, fractals, and evolutionary visual systems → `creative-coding`; production UI layout/SVG hygiene/accessibility → `frontend-design`/`web-design`; end-user-resculptable tools → `malleable-software`.
- **Typography split:** web/CSS → `web-design` (web-typography); Apple platforms → `apple-design` (apple-typography); rendering internals (why fonts look different) → `graphics-fundamentals`. Never cross-apply platform conventions.
- **AI chain:** design the AI feature → `ai-experience-design`; fix AI-generated UI → `working-with-ai` (ai-ui-direction); agents on your repo → `working-with-ai` (agentic-coding); org rollout/context sharing → `working-with-ai` (ai-enablement); users reshaping the product → `malleable-software`.
- **Overlapping polish themes** (`design-craft` and its Emil Kowalski, tactile-design, and solid-glass references, `web-design` (web-animation-design)) are *themes*: pick one theme's values and apply them consistently; when a genuine choice surfaces, present a menu rather than silently mixing aesthetics. Linear product craft inside `design-craft` is an operating model for quality programs and dense-app refreshes, not a visual theme.
- **Words:** name the thing in `ux-writing` (naming-features-and-labels) → set the voice in `ux-writing` (ui-voice-and-tone) → failure copy in `ux-writing` (error-messages) → settings rows in `ux-writing` (linear-settings-copy).
- **Personal direction vs workplace systems:** your own direction, fit, goals, recovery, and course correction → `personal-growth`; managing a direct report's growth → `people-management`; your promotion, manager relationship, or stakeholder buy-in → `design-org-influence`; teaching a group → `learning-experience-design`. Crisis support and clinical care are outside the skill library.
- **Claim vs proof (web):** a rule followed in code is a claim; `browser-verification` supplies the measurement (before/after in a real browser) and marks what could not be run as unverified. `interface-review` decides what is wrong; the domain owner (`web-design`, `design-craft`, `react`) decides the fix. Static scans, including `interface-review` (code-pass-checklist and its code-compliance-sweep commands), never count as runtime proof.
- **Charts:** type + integrity critique in `data-viz` → in-app experience in `apple-design` (chart-experience-design).
- **Apple specifics vs current truth:** talk-derived skills carry reasoning and craft; the `apple-design` (hig) skill fetches the canonical current spec. When they disagree, the live HIG wins (skills carry ⚠️ supersession notes where this has already happened).

## Conventions

- **Frontmatter:** `name` + single-line `description` (quoted — descriptions contain `:` characters), ≤450 chars (house cap, enforced by `scripts/check_vercel_overhaul.py`; the platform allows 1024), written as *what + when + boundaries to neighbors + trigger keywords*. Descriptions are the always-loaded routing surface; bodies load on demand.
- **Progressive disclosure:** SKILL.md stays under 500 lines and under the ~5k-token body budget; deep material lives in `references/`. Keep the body to routing rules, durable operating moves, and one load-bearing quote per point; move quote banks, examples, and source texture to references even when the validator is clean. A reference may push deep material one more hop into a same-named subdirectory, provided the parent reference links every file, the SKILL.md bullet names the members, and SKILL.md declares the pattern (see docs/skill-library-ops.md).
- **Decision rules go high in the file.** Consumers paginate (a real agent trace read only lines 1–220 and missed a tail section) — put the core framework and decision rules before checklists and appendices; when extending a skill, merge into the relevant section rather than appending at the end.
- **Source fidelity:** WWDC-derived skills cite sessions with URLs; code samples are Apple's verbatim, year-tagged.
- **Staleness policy:** principles are stable; API/platform specifics are dated and carry staleness notes ("verify against current docs"). ⚠️ markers flag where newer guidance supersedes a talk. The HIG what's-new page (https://developer.apple.com/design/whats-new/) drives periodic audits.

## Validation

```
bash scripts/check.sh              # the gate: validators and tests that need no browser; CI runs this file
python3 scripts/validate_all.py    # one part of it, for quick iteration
```

`validate_all.py` runs the repo validator plus strict skill-creator-compatible frontmatter checks. It verifies every `*/SKILL.md` for strict-YAML frontmatter, required `name`/`description`, description ≤1024 chars, body ≤500 lines, resolvable local references, allowed frontmatter keys, and descriptions that avoid angle brackets. Runs in CI on every push.

It also runs the **cross-reference guard** (`scripts/check_xrefs.py`), which catches the routing-fabric bug a 2026-06 manual audit found by hand: a reference *file* cited in prose as if it were a top-level skill (e.g. `` `oklch-skill` `` instead of `` `web-design` (oklch-skill) ``), or a `` `cluster (member)` `` whose cluster isn't a real skill. Reference names are distinctive, so false positives stay near zero; descriptive prose that names the owning skill on the same line is exempt. Run it alone with `python3 scripts/check_xrefs.py` (add `--strict` to also fail on advisory warnings).

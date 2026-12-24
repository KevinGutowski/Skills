# Sources

Bibliography for material cited by name-tag in SKILL.md, surfaces.md, animations.md,
and reference files. Other inline-cited sources (Stammy, Practical UI, MDS,
Hollick, Jhey Tompkins, etc.) carry their citations in the body files.

## Contents
- gwevans
- Batuhan Karasakal
- Adam Wathan and Steve Schoger
- Impeccable (Paul Bakaus)
- Kosta — *Tactile design*
- Pasquale Vitiello — *Plotter*
- Pritam Paul — *gridlines*
- DeepLethe — *Solid Glass*
- Anton Sten
- Derek Briggs (PixelJanitor)
- Gustavo Fior — *Craft*
- Jakub Krehel — *Interfaces* Cheat Sheet
- Marek Minor (Minor Adventures)
- Linear product-craft articles
- Linear Conversations on Quality
- Kevin Kold / @kvnkld
- Emil Kowalski — open skills (aiforui.dev)
- Emil Kowalski — animations.dev installer skills

## gwevans

- [gwevans, *Deslop UI*](https://github.com/gwevans/skills/blob/245764e1c96afdbc2876e6caf2bfa5d4bef48848/skills/deslop-ui/SKILL.md) (2026-12-24). Row affordances, skeleton changes and selection stability in [polish-principles.md](polish-principles.md) §§16–17. The delayed requests and tab checks are local examples.

## Batuhan Karasakal

- [Batuhan Karasakal’s skills](https://github.com/batuhankarasakal/Skills/tree/63f63a8ae0d8cafcf26c31509aab0cf95c485395/skills) (MIT, screened 2026-12-22). Blended strokes and liquid glass inform [surfaces.md](surfaces.md). Hover intent, hover picture-in-picture and editor craft inform [component-details.md](component-details.md). The in-page preview is a separate control from a destination link.

## Adam Wathan and Steve Schoger

- *Refactoring UI* (PDF v10, local Apple Books file). Visual refactor method folded
  to [refactoring-ui.md](refactoring-ui.md); local page renders used only as
  references for [../examples/refactoring-ui-gallery.html](../examples/refactoring-ui-gallery.html),
  not committed.

## Impeccable (Paul Bakaus)

- https://impeccable.style · https://github.com/pbakaus/impeccable (Apache-2.0), screened at commit `b3ced85` (2026-11-09). Command references `bolder`, `quieter`, `distill`, `delight`, `overdrive`, `polish`, `harden` were paraphrased and merged into [refinement-moves.md](refinement-moves.md). Ledger: `docs/impeccable-source-mining-2026-11.md`. Rechecked at `d41d986` (2026-11-16, skill 4.9.2): two corrections applied to refinement-moves (no transparency for text on a colored ground; the 1–2 color limit excludes semantic colors).

## Kosta — *Tactile design*

- https://kosta.fyi/skills/tactile-design (landing page with before/after demos; `/md` export) · https://github.com/kosta4a/tactile-design (MIT), read at commit `30495a2` (2026-11-02). Its SKILL.md and all seven references (tokens, buttons-and-controls, surfaces-and-layering, layout-and-hierarchy, motion, mobile, decisions) were paraphrased into [tactile-design.md](tactile-design.md) and its second hop `tactile-design/`, with dark-mode counter-school notes in [surfaces.md](surfaces.md) and the Theme Note in [polish-principles.md](polish-principles.md). Credits inside the source: Emil Kowalski (motion, sheet drag), Radix Colors (12-step scales), Apple HIG (touch and sheet sizes). Ledger: `docs/tactile-design-source-mining-2026-11.md`.

## Pasquale Vitiello — *Plotter*

- https://plotter.pasqualevitiello.com · https://github.com/pasqualevitiello/plotter (MIT), read at commit `01df092` (2026-11-15). The `skills/plotter` package (SKILL.md and its drawing, motion, direction, visual-grammar, drafting-standard, approved-references and motion-examples references, the catalogue index, `check.py`) plus the repo's cold-run eval briefs and site docs were paraphrased into [construction-drawings.md](construction-drawings.md), with a pointer from [component-details.md](component-details.md) (Empty states). Not vendored: the 109-drawing catalogue, scripts, role CSS and the bundled Cal Sans font; the reference says how to install the upstream package. The example in [../examples/construction-drawing-empty-state.html](../examples/construction-drawing-empty-state.html) is an original drawing. Ledger: `docs/mining-ledger.md` (2026-11-18).

## Pritam Paul — *gridlines*

- https://github.com/pritamux/gridlines (MIT), read at commit `20d0944` (2026-11-21). The SKILL.md process and rules were paraphrased into [alignment-pass.md](alignment-pass.md). `probe.js`, `audit.mjs` and `LICENSE` are vendored unchanged (plus a provenance header) in `design-craft/scripts/gridlines/`, with a local regression check in `design-craft/scripts/gridlines.test.mjs`, and the planted-miss sidebar is in [../examples/gridlines-sidebar.html](../examples/gridlines-sidebar.html). The source credits Karri Saarinen's Linear sidebar redraw and Apple's HIG layout chapter; the redraw was not located. The README media (before/after video and images) were not read. Ledger: `docs/gridlines-source-mining-2026-11.md`.

## DeepLethe — *Solid Glass*

- https://github.com/deeplethe/solid-glass (MIT) · https://deeplethe.github.io/solid-glass, read at commit `6e8903e` (2026-11-18). Read in full: `src/solid-glass.css` (1,409 lines, with its why-comments), the Introduction, Material, and Theming pages under `content/docs/`, and the contributing guide. Paraphrased into [solid-glass.md](solid-glass.md); the edge-drawing traps and the opaque token swap went into [surfaces.md](surfaces.md) (Translucent Materials on the Web). The agent components' behavior rules went to `ai-experience-design` (patterns). Not used: the stock components, examples, and component docs, which are shadcn/ui's per the repo's notice file. The repo has no tests and names its origin product only as "the product this material comes from".

## Anton Sten

- *Products People Actually Want* (2025 ebook, local attachment `ppaw-ebook.zip`) — corroborates problem-first craft, off-screen touchpoint care, whole-journey UX, visual design as clarity rather than decoration, and the function/reliability/usability/pleasure hierarchy.

## Derek Briggs (PixelJanitor)

Ex-PlanetScale/Campsite/Clerk/Notion; Design+Code at Shopify. Course: *UI Engineering 101 for Designers* (Maven, with Mariana Castilho) — https://maven.com/pixeljanitor/uiengineering-101-for-designers

X posts (x.com/PixelJanitor/status/`id`):

- Shadow-borders thread (gradient border for free, alignment/sizing gotchas, `background-clip: padding-box` fix) — thread root 1623358514440859649, Feb 2023. Production CodePen "Contrast borders": https://codepen.io/DerekBriggs/pen/QWBPPyr
- Natural shadow stack production CSS — 1736834112223109411, Dec 2023; CodePen: https://codepen.io/DerekBriggs/pen/bGzXmvL; visualization framing 1735813718406013418; original recipe 1735758919509684360
- Dark-mode outline borders / shared alpha — 1756003198152724605 (thread 1756003193236938880), Feb 2024
- Chrome 13px baseline bug — 1633925955218702337, Mar 2023
- Campsite switch thread (middle-state swap, thumb gradient + side reflections) — thread root 1628068543261732864, Feb 2023
- Modal stack polish (opacity duration offset + movement stagger) — 1793369802066759897, May 2024
- Pill dot swap indicator (Reorder, drag disabled) — 1848611632802361578, Oct 2024
- Soft-close easing set (four curves, clock vs perceived durations, demo video; quotes Ridd's Dive Club clip 2123484229543854351) — 2123512999810089444, Nov 2026; full episode below → `web-design` (web-animation-design, Physical-reference easing)
- Figma community file for component lighting — 1630311965951422467: https://www.figma.com/community/file/1212115961000525565

Video:

- *Shape FM* ep. 3, "Motion and animation with intent" (with James McDonald, 2025) — YouTube sHVKuJuseYo. Cited as (Briggs, Shape FM ep. 3): top-light model, half-pixel strokes, sub-pixel radius.
- *Dive Club* S4, "Creating a design culture of craft" (Jan 2024, Clerk era) — YouTube z4hP80tzBL4. Cited as (Briggs, Dive Club S4): formula-izing plugin shadows.
- *Dive Club*, "Scaling craft at Shopify" (2026-11-03) — YouTube r4IW73e6tE4; podcast audio transcribed locally. Folded outside `design-craft`: easing and carousel choreography → `web-design`; taste-as-skill-files and agent profile → `working-with-ai`; post-ship agent loops → `user-research`; principal-IC influence → `design-org-influence`.

## Gustavo Fior — *Craft*

Design-engineering concept site (craft.gustavofior.com, Jul 2026; every page has a Markdown mirror at `/<slug>.md`; source `gustavo-fior/craft` `content/**/*.mdx`). Seven pages were live as of 2026-09-18 and four more by 2026-11-18 (all dated 2026-10-14; repo read at commit `586e23b`); the 23 others are "Soon" placeholders, which the author says are AI drafts in the repo, so they were not mined. All eleven read and folded; quotes verified against the mirrors and the `.mdx`.

- *Optical Alignment* — blur test for measuring an optical nudge, per-icon (not global) offsets, shape-weight compensation → [surfaces.md](surfaces.md) Optical Alignment, [polish-principles.md](polish-principles.md) §2; `font-optical-sizing` and the `text-indent` hanging-punctuation fallback → `web-design` (web-typography → opentype-and-micro).
- *Tabular Numbers* — proportional in prose vs tabular in slots, don't reach for monospace, verify `tnum` with Wakamai Fondue → [typography.md](typography.md), polish-principles §9.
- *Noise* — `feTurbulence` grain recipe, `isolation: isolate` rule, live-filter vs tiled data-URI performance rule → [surfaces.md](surfaces.md) Noise / Grain Overlay, polish-principles §19 + Common Mistakes.
- *Image Outlines* — 5–20% strength band, avatars first, paint over not around → [surfaces.md](surfaces.md) Image Outlines, polish-principles §11.
- *Nested Border Radius* — inset = padding + border, reverse formula with `max(0, …)` clamp, when to tune by eye → [surfaces.md](surfaces.md) Concentric Border Radius.
- *HTML Background* — paint the document canvas on `html`, theme-token sync, `theme-color`, overscroll caution → [surfaces.md](surfaces.md) Document Canvas Background, Common Mistakes.
- *Hover Restraint* — instant hover for sweep-through highlights, frequency-and-intent not input device, tooltip first-delay then instant neighbors → [emil-kowalski.md](emil-kowalski.md) decision framework (corroboration); `web-design` (web-animation-design → PRACTICAL-TIPS, Hover States).
- *Button Press* — `0.97`–`0.98` as a second source for the restrained press alternate, 100–150ms, larger surfaces shrink less, disabled controls do not press, iOS tap-highlight and `:active` notes → [animations.md](animations.md) Scale on Press, polish-principles §12.
- *Interruptibility* — recording vs destination, never gate input on an animation, transition vs spring, retargeting when siblings join → [animations.md](animations.md) Interruptible Animations, polish-principles §4 + Common Mistakes.
- *Font Smoothing* — the case for the root-application school, dark mode as the trigger, thin-weight risk, `subpixel-antialiased` opt-out, Firefox 128, macOS-only review → [typography.md](typography.md) Font Smoothing, polish-principles §8. The scoped default stands; recorded as a school, not blended.
- *Scroll Fades* — mask over overlay, fade only the edge that can scroll, scroll-driven `@property` recipe and its traps → [surfaces.md](surfaces.md) Scroll Fades, polish-principles Common Mistakes; pointer in `web-design` (web-layout-design). Second source for the recipe: @gkurttech, X 2124450831303090459 (2026-11-22), with the same shape at 48px. Its no-overflow, no-fade claim was checked in Chromium and Firefox.

Companion installable skill `skills/craft-design-engineering` mirrors the live pages verbatim; not imported. Ledger: `docs/mining-ledger.md` 2026-09-18 and 2026-11-18.

## Jakub Krehel — *Interfaces* Cheat Sheet

Interface Cheat Sheet on Krehel's design-engineering magazine site (https://interfaces.dev/cheat-sheet; announced with live examples for every item at https://x.com/jakubkrehel/status/2100605819238621632, Sep 17 2026). 61 one-line rules in seven sections; the page has no `.md` mirror (the markdown is embedded in the page payload; `interfaces.dev/index.md` is the site index). The UI and Animation sections restate the "Details that make interfaces feel better" material already encoded as polish-principles Core Principles 1–22; only the deltas were folded.

- Exit-only animation for frequently opened menus → [animations.md](animations.md) Exit-Only for Frequent Menus, [polish-principles.md](polish-principles.md) §6.
- Disable all transitions during a light/dark switch → [animations.md](animations.md) No Transitions on Theme Switch, polish-principles §13.
- 1–2px jitter (esp. Safari iOS) as the `will-change: transform` trigger → [performance.md](performance.md) When to Skip, polish-principles §15.
- `pointer-events: none` on decorative layers → polish-principles §16 + Common Mistakes.
- Color, typography, accessibility, layout, and writing rules → `web-design` (oklch-skill Token discipline; web-typography → opentype-and-micro §13; web-accessibility §4/§6; form-design §2/§4; web-layout-design safe areas) and `ux-writing` (ui-voice-and-tone). Ledger: `docs/mining-ledger.md` 2026-09-18.

## Matt Perry — Motion Performance Lab

"The surprising findings of Motion Performance Lab" (motion.dev magazine, 2026-12-04). Owned by `web-design` (web-animation-design → animation-performance), which carries the numbers and the headless Chromium re-run; only the `will-change` deltas were reconciled here: JS-driven transforms get it up front, `translateZ(0)` is not a substitute in Chrome, no layer on an element whose paint animates → [performance.md](performance.md) When It Is the Default, polish-principles §15, [emil-kowalski.md](emil-kowalski.md) Performance Rules. Ledger: `docs/mining-ledger.md` 2026-12-05.

## Marek Minor (Minor Adventures)

- *"The making of Cursor's icons"* (minoradventures.co/blog/the-making-of-cursors-icons, Jul 2026) — icon-craft depth notes in [field-notes.md](field-notes.md): exploration volume (156 hamburger attempts), 0.25px felt differences, eye-decides/number-records, true-size device review, below-noticing corrections. The icon-system method itself is folded to `design-systems` (icon-systems).

## Linear product-craft articles

- *A design reset (part I)* — Karri Saarinen, 2024. https://linear.app/now/a-design-reset
- *How we redesigned the Linear UI (part II)* — Karri Saarinen, Yann-Edern Gillet, Andreas Eldh, Romain Cascino, 2024. https://linear.app/now/how-we-redesigned-the-linear-ui
- *A calmer interface for a product in motion* — Charlie Aufmann and Maxime Heckel, 2026. https://linear.app/now/behind-the-latest-design-refresh
- *Why is quality so rare?* — Karri Saarinen, 2025. https://linear.app/now/why-is-quality-so-rare
- *Quality Wednesdays: How we trained our team to see what doesn't work* — Tuomas Artman, 2025. https://linear.app/now/quality-wednesdays
- *A Linear spin on Liquid Glass* — Robb Bohnke, 2025. https://linear.app/now/linear-liquid-glass
- *Invisible details - Building contextual menus* — Andreas Eldh, 2020. https://linear.app/now/invisible-details

## Linear Conversations on Quality

Transcript access: YouTube `en` captions fetched with `yt-dlp --skip-download --write-auto-subs --write-subs --sub-langs en --sub-format vtt` on 2026-06-17 and normalized locally under `/tmp/linear-quality-captions`. `yt-dlp` reported them as `en` subtitles rather than clearly labeling them auto-generated; treat caption wording as transcript evidence and avoid long verbatim quotes.

- Episode 01: Dick Costolo (01 Advisors) — YouTube `4H02CfUT8sY`, 23:21.
- Episode 02: Karri Saarinen (Linear) — YouTube `R1bwdtQL5uU`, 15:24.
- Episode 03: Jeff Weinstein (Stripe) — YouTube `MJAmliXAGLg`, 24:10.
- Episode 04: Henry Modisett (Perplexity) — YouTube `T8NWvs99qFY`, 22:03.
- Episode 05: Adena Nadler (The Browser Company) — YouTube `2Q7nROEZp-c`, 18:34.
- Episode 06: Tara Feener (The Browser Company) — YouTube `j-gjKi-yfmU`, 18:25.
- Episode 07: Basheer Tome (Fellow) — YouTube `6DmkIHEHBlw`, 16:50.
- Episode 08: Kevin Twohy — YouTube `KkmdK6al0dE`, 22:13.
- Episode 09: Ethan Eismann — YouTube `BIS78fq1zs8`, 17:30.

## Kevin Kold / @kvnkld

- X Article 2064972712729292800, "The 10 rules to ship truly polished UI with Claude" (2026-06-16). Folded for magnetic snap zones, state-driven microinteractions, tokenized easing, numeric AI prompting, and the `0.98` restrained press-scale alternate.

## Emil Kowalski — open skills (aiforui.dev)

- https://aiforui.dev/skills · https://github.com/emilkowalski/skills (MIT), read at rev `715c1807e08c497cfd1dc4feb450a2a3300ef2a9` (2026-11-10). `break-ui` and its catalog were paraphrased into [worst-case-data.md](worst-case-data.md) with a pointer from the harden move in [refinement-moves.md](refinement-moves.md); `emil-design-eng` deltas (Motion 14.2 shorthand acceleration, `will-change` rule, delight and function checks, stagger scoping) were merged into [emil-kowalski.md](emil-kowalski.md); the materials section of `apple-design` was folded into [surfaces.md](surfaces.md). Full screening ledger: `docs/emilkowalski-skills-source-mining-2026-11.md`. Rechecked at rev `64eb3de` (2026-11-15) from the skills.sh Design topic: upstream commit `0f2e23b` ("Fix wrong APIs and cross-skill contradictions") was applied to the Emil Kowalski files (the 300ms rule's modal/drawer/sheet/toast exceptions, the enter-250ms/exit-200ms example, compositor-only wording for CSS animations, the dropped `clip-path` acceleration claim, non-uniform stagger delays, and the `motion/react` `useSpring` + `useTransform` example). Ledger: `docs/skills-sh-design-topic-source-mining-2026-11.md`. The same recheck also took `break-ui`'s rule that initials skip name suffixes, applied to worst-case-data.

## Emil Kowalski — animations.dev installer skills

- `npx @animationsdev/install` (package v0.2.3, UNLICENSED), the paid course's 15-skill manifest, fetched 2026-12-01. `css-animations` RECIPES and `animate` (css-techniques) were paraphrased, without code, into [emil-kowalski/css-techniques.md](emil-kowalski/css-techniques.md): card hover reveal, word/line text reveals, translate-percent and uniform-height stack traps, 3D depth and coin flip, hold-to-delete overlay, the `inset(100%)` trap. Ledger: `docs/animationsdev-installer-source-mining-2026-12.md`.

## Luke Wroblewski — copy volume in generated UI

- X 2122727731389685951 (2026-11-17), quoting X 2122490348337565697. Folded as the Copy bullet under Distill in [refinement-moves.md](refinement-moves.md); the rule is owned by `frontend-design` (anti-slop-catalog).

## Pratik / @maybepratikk — menu hover dead zones

- X 2122963896042713492 (2026-11-18), text plus a 12.4s video. Folded as "Contiguous Rows: No Dead Zones" under Minimum Hit Area in [surfaces.md](surfaces.md), with pointers from [polish-principles.md](polish-principles.md) (#16, common mistakes, checklist), [linear-product-craft.md](linear-product-craft.md) (Interaction Details), and the tactile-design menu and choice-row lines.

## Kevin Dukkon / @keviduk — component reads

- *Sizing dropdown menus* (https://www.kevdu.co/reads/sizing-dropdown-menus, 2026-11-04; X 2117975138541146303) and *Timing tooltips* (https://www.kevdu.co/reads/tooltip-delay, 2026-11-06), read 2026-11-18. Both folded into the new [component-details.md](component-details.md). Two further reads were "Coming soon" on that date.
- *How to design empty states* (https://www.kevdu.co/reads/empty-states, 2026-11-18), read the same day. Component rules folded into [component-details.md](component-details.md) → Empty states; causes and copy into `user-onboarding` (empty-states); missing-is-not-zero into `data-viz` (editorial-interaction).

## Matter — *The new Matter for Web* (launch post)

- https://www.getmatter.com/web-app/ (November 2026), read 2026-11-23: text, the three stills and all twelve demo videos (contact sheets, then full-resolution frames). The app at web.getmatter.com was not used. Folded into [component-details.md](component-details.md) (Selecting many rows, Text selection toolbar, Position marks on the scroll edge, Command palette, and a loading example) and a corroboration bullet in [linear-product-craft.md](linear-product-craft.md) → Dense App Chrome. Typography went to `web-design` (web-typography), print to `web-design` (web-layout-design), importers to `user-onboarding` (selling-the-dream). Ledger: `docs/mining-ledger.md` (2026-11-23).

## Nil.Dev / @Nil_phy_dreamer — optical icon centring

- X 2124194975571230845 (2026-11-21): text plus a 25.2s video (3024×2160), read frame by frame. It quotes X 2123777217994072186, an Opus 5.5 (high) card-design challenge (image read). Folded as "Measuring the Nudge: Ink Centroid" under Optical Alignment in [surfaces.md](surfaces.md), with the §2 rule of thumb and the checklist line in [polish-principles.md](polish-principles.md) reconciled. The generated-UI tell is in `working-with-ai` (ai-ui-direction).

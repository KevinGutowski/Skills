---
name: motion
description: "Implement animation with Motion (prev Framer Motion) and CSS: best practices for JS, React, Vue, Base UI, Radix; CSS-or-Motion choice; docs search; ready-made components; framer-motion/GSAP upgrades; CSS springs; MotionScore (Performance Doctor) audits. Use when code uses or should use motion/react or motion-v. What to animate, timing, gestures, choreography → web-design; SwiftUI → swiftui. Triggers: Motion, framer-motion, linear(), MotionScore."
---

# Motion

Implementation toolkit for web animation with the Motion library (vanilla JS, `motion/react`, `motion-v`) and CSS, vendored from the Motion AI Kit: platform best practices, the CSS-or-Motion choice, docs and example search, ready-made components, upgrades, CSS `linear()` springs, MotionScore audits, and transition previews. Route the request to one capability below.

Argument examples: `audit src/Modal.tsx`, `spring bounce 0.3`, `add a pricing section`, `upgrade`, `how do I animate a list`.

## Check the installed version first

The vendored files, like the served ones, describe current Motion (15.x at kit 8.0.0). Before applying a rule, read the resolved version of `motion`, `framer-motion` or `motion-v` from the lockfile (or `package.json`). If you cannot see it (a pasted snippet), give the answer for both sides of the gate and ask.

| Installed | What changes |
| --- | --- |
| `framer-motion`, any version | Old package name. Imports become `motion/react`; migrating is the [upgrade](upgrade/index.md) path. Its version numbers track `motion`'s (both were 15.0.1 on npm on 2026-12-05), so the gates below apply to its version too. |
| `motion` below 14.2.0 | Independent transforms (`x`, `y`, `scale`, `rotate`) run on the main thread, so best practices' "both are hardware accelerated" does not hold. Where an animation must stay smooth while the page is busy, animate the full `transform` string (a browser animation on these versions) or move it to CSS. `will-change` is not a fix for that: it gives the element a layer and cuts raster work, but JavaScript still drives every frame, so a busy main thread still stalls it. The audit grades these shorthands A-tier. Checked here in Chromium: `animate(el, { x: 100 })` created no browser animation on 14.1.0 and one on 14.2.0 and 15.0.1. |
| `motion` below 15.0.0 | No adaptive acceleration, and `animateLayout` does not set `will-change` on its nodes, so set it yourself per the main-thread rule in best practices. `AnimatePresence` does not add `inert` to exiting elements. (Motion changelog, 15.0.0.) |
| `motion-v` | Its own version numbers do not map to the gates. It runs on `framer-motion` and `motion-dom` (2.13.0 depends on `~14.14.0` of both, per npm), so apply the gates above to the resolved `framer-motion` version in the lockfile. |

## Served skills come first

Since kit 8.0.0 (2026-11-28) Motion serves these skills from its MCP server, so the served copy is always current. When a `motion` MCP server is connected:

1. If the host lists a fitting `motion:<name>` skill (`motion:animate`, `motion:performance-audit`, `motion:modal`, …), load it and follow it.
2. Otherwise read the resource `motion://skills` (in Claude Code, with ReadMcpResourceTool). It lists each skill with a `skill://` URI; read the one that fits and every file it names.
3. If nothing fits, follow `skill://motion/animate/SKILL.md`.
4. If a served skill calls a tool you do not have (the free server serves `css-spring` but not `generate-css-easing`), use that capability's row under "When a tool or served skill is missing".

Served text wins on API and tool details. Two things here apply on top of any served skill, because upstream's text does not carry them: the version table above, and the dated library notes in the vendored files for the same capability. Read those files too, including the platform file that matches the code (such as `best-practices/base-ui.md` for Base UI); for upgrades that is [upgrade](upgrade/index.md) (section order and direct dependencies). A served skill invoked directly, without this router, does not get these notes.

Without the server, or when a read fails, use the vendored files below (upstream names in brackets) and the fallbacks under "When a tool or served skill is missing".

-   [Animation best practices](best-practices/index.md) [`animate`]: "Animate this button", "Fade this layer in", "Animate this Vue component". Start new animation work with [CSS or Motion](best-practices/css-or-motion.md); platform files for vanilla JS, React (reduced motion, `AnimatePresence`, layout, height to `auto`), Vue, Base UI and Radix.
-   [Documentation, examples and Motion UI search](codex/index.md) [`docs`]: "What options does X have", "How does X work", "Show me an example of X". Search before writing drag, scroll, gesture, layout or `useTransform` code from memory.
-   [Add a component](add-component/index.md) [`add-component`]: "Build a carousel", "Add a pricing section", "/motion insert". Opens Motion's insert panel for the user to pick from. Modals and dialogs go to the served `modal` skill (a Motion+ recipe with no public source; without it, use best practices).
-   [Upgrade or migrate](upgrade/index.md) [`upgrade`]: "Migrate from framer-motion", "Upgrade to Motion 12", "Move from GSAP". Read the installed version, then follow the docs' upgrade guide in order.
-   [CSS spring and bounce generation](css-spring/index.md) [`css-spring`]: "Generate a CSS spring with a bounce of 0.3", "Make this drop like it hits the floor".
-   [Performance Doctor (MotionScore audit)](performance-audit/index.md) [`performance-audit`]: "Audit src/Modal.tsx for jank", "Fix animation performance on the homepage", "Runtime audit of [URL]". The current methodology is Motion+ content fetched from the server; the file says how, and carries an older vendored methodology as a labelled offline fallback.
-   [Transition preview](transition-preview/index.md) [`transition-preview`]: "Let me tune this spring", "Show me the curve for easeOut".

## When a tool or served skill is missing

What each capability needs, and what to do without it: the server is missing or failing, or a served skill loaded but its tool is not in your tool list. Say which route you took, so the user knows the answer may lag the served version or lacks a Motion+ feature. Never reconstruct Motion+ source from a description.

| Capability | Needs | Without it |
| --- | --- | --- |
| Served skills | `motion` server connected | If `motion://skills` or a `skill://` read errors, is refused, or is blocked, use the vendored file here. |
| Docs search (`search-motion-docs`) | Free server | Fetch the page as Markdown: add `.md` to a motion.dev docs URL. Find pages in https://motion.dev/llms.txt. |
| Example and Motion UI source (`search-motion-source`) | Motion+ | Name the matching examples, link their public demos, mention https://motion.dev/plus once, and build what was asked from best practices and the docs. |
| Insert panel (`insert-motion-component`, `insert-motion-plus-component`) | Free server; Motion+ unlocks every item | Take the thing the user named, or ask what to build, then build it from best practices and the docs. Locked items as in the row above. |
| Upgrade | Docs | Follow [upgrade](upgrade/index.md), including its note on section order and dependencies, with the guide fetched directly: https://motion.dev/docs/react-upgrade-guide.md (React), https://motion.dev/docs/upgrade-guide.md (JavaScript), https://motion.dev/docs/migrate-from-gsap-to-motion.md (GSAP). |
| CSS spring (`generate-css-easing`) | Motion+ | The free `motion` package does it, from 11.12.0 (the release that added `spring(visualDuration, bounce)`; 11.11.16 throws). In a project with 11.12.0 or later installed, `node -e 'console.log(String(require("motion").spring(0.3, 0.2)))'` prints `<duration> linear(...)` (checked here on 11.12.0, 14.1.0 and 15.0.1). The arguments are visual duration in seconds and bounce. Without `motion` in the project, or with an older version, generate it in a scratch directory so the project is untouched: `cd "$(mktemp -d)" && npm init -y >/dev/null && npm i motion >/dev/null && node -e 'console.log(String(require("motion").spring(0.3, 0.2)))'` (checked here). The bouncing-ball `bounce` kind has no free equivalent; say it needs Motion+. |
| Transition editor (`open-transition-editor`, `save-transition`) | Motion+, a host that renders MCP Apps | Give the curve as text (the cubic-bezier table in [transition-preview](transition-preview/index.md), or a spring string as above). For a spring set by `stiffness`, `damping` and `mass`, keep those values: `String(spring({ keyframes: [0, 1], stiffness, damping, mass }))` (checked here on 11.12.0 and 15.0.1). Put it in the reply when the user only wants to see it; write it into the file when they ask to apply it. |
| Curve images (`visualise-spring`, `visualise-cubic-bezier`) | Older kit installs only | Use the text curve above. |
| Performance Doctor (MotionScore) | Motion+ | The vendored methodology in [performance-audit](performance-audit/index.md), labelled as described there. |
| `modal` recipe | Motion+ (served only) | Build the dialog from best practices (`AnimatePresence`, exit animations); focus, inert background and dismissal from `web-design` (web-accessibility). |

## Boundaries

- This skill owns web animation *implementation and tooling*: Motion-library and CSS animation code, perf audits, spring/easing generation and previews, component insertion, upgrades.
- Web motion *values and taste* (what to animate, durations/easing choices as design decisions) → `web-design` (web-animation-design), the default when platform is unstated.
- Native Apple animation → `swiftui` (swiftui-animation). Never cross-apply web timing values to native or vice versa.

## If the Motion MCP server is unavailable

Tell the user it is not connected (or that a read failed) and point them at **https://motion.dev/docs/ai-kit**: `npx motion-ai` installs the free server (docs search and the insert panel), `npx motion-ai --plus` the Motion+ server (CSS easing generation, MotionScore audits, the transition editor, example and Motion UI source), signed in from the editor's MCP settings. Re-run `npx motion-ai@latest` to upgrade. An older install that runs a local `motion` server with a Motion+ token is retired: remove it. Then help from the vendored files.

> **Staleness note:** vendor-imported from `github.com/motiondivision/ai-kit` (MIT) at `293de53`, kit 8.0.0 / `motion-ai` 14.5.0, 2026-11-28, synced 2026-12-05. Hosted servers: `https://mcp.motion.dev` (free) and `https://mcp.motion.dev/plus`. Tool names at that revision: `search-motion-docs`, `search-motion-source`, `insert-motion-component`, `insert-motion-plus-component`, `generate-css-easing`, `open-transition-editor`, `save-transition`, `open-performance-report`, `update-performance-report`; CLI `npx motionscore <url> --agent`. Earlier names (`search-motion-codex`, `generate-css-spring`, `visualise-spring`, `visualise-cubic-bezier`) belong to older installs. The served skills update without a release, so trust them, the live docs, and the Motion changelog over this copy. Dated "library notes" in these files are this library's additions, not upstream's.

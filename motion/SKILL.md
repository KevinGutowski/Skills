---
name: motion
description: "Implement animation with the Motion library (prev Framer Motion): best practices for vanilla JS, React, Vue, Base UI, Radix; docs search; CSS springs; MotionScore perf audit. Use when code uses or should use motion/react or motion-v, or for CSS linear() springs and jank audits. What to animate, timing, gestures, choreography → web-design; SwiftUI → swiftui. Triggers: Motion, framer-motion, motion/react, CSS spring, linear(), MotionScore."
---

# Motion

Implementation toolkit for web animation with the Motion library (vanilla JS, `motion/react`, `motion-v`) and CSS: platform-specific best practices, official docs/example search, ready-made components, upgrades and migrations, CSS `linear()` spring generation, MotionScore performance audits, and transition previews. Route the request to one capability below.

Argument examples: `audit src/Modal.tsx`, `spring bounce 0.3`, `see easeOut`, `how do I animate a list`, `add a carousel`, `migrate from framer-motion`.

-   [Animate](animate/index.md): "Animate this button", "Fade this layer in", "Animate this Vue component". Start with [CSS or Motion](animate/css-or-motion.md) when choosing a tool; platform rules for React (incl. Radix), Vue, vanilla JS and Base UI.
-   [Docs and examples search](docs/index.md): "What options does X have", "How does X work", "Use X (specific Motion API) to do Y", "Show me an example of X". Use before writing non-trivial animation from memory.
-   [Add a component](add-component/index.md): "Add a carousel / accordion / pricing section", "/motion insert". Opens Motion's insert panel.
-   [Upgrade](upgrade/index.md): "Migrate from framer-motion", "Upgrade to Motion 12", "Move from GSAP".
-   [CSS spring generation](css-spring/index.md): "Generate a CSS spring for a bounce of 0.5 and duration of 0.3s", "Make a bouncy spring [in a CSS context]". Motion+.
-   [MotionScore performance audit](performance-audit/index.md): "Audit src/Modal.tsx for jank", "Runtime audit of homepage", "Grade the performance of this site: [URL]". A frozen mid-2026 copy; its opening note gives the current Motion+ route, which wins when signed in.
-   [Transition preview](transition-preview/index.md): "Show me the curve for easeOut", "Let me tune this spring". The visual editor is Motion+.

Modals and dialogs: Motion serves a `modal` recipe to signed-in Motion+ members only; it is not in this folder. Without it, build from [animate](animate/index.md) and [docs](docs/index.md).

## How these files relate to Motion's MCP server

These files are the free skills from Motion's AI Kit (see the staleness note). Upstream serves them from the `motion` MCP server and refers to them as `skill://motion/<name>/SKILL.md`; here that is `<name>/index.md` in this folder (for example `skill://motion/docs/SKILL.md` → [docs/index.md](docs/index.md)). Which copy to follow:

| Capability | Follow |
| --- | --- |
| `animate`, `docs`, `add-component`, `upgrade`, `css-spring`, `transition-preview` | The served copy when the `motion` server is connected (it is newer); otherwise the local file. |
| `performance-audit` | The served **methodology** only when it can be read: try `skill://motion/performance-audit/plus/methodology.md` from the server. If that read succeeds, follow it. If it is refused (the free server, or no Motion+), or no server is connected, use the local frozen copy in [performance-audit/index.md](performance-audit/index.md) and say the grades come from a mid-2026 copy of the method, not Motion's current scoring. The served `performance-audit` stub's instruction to decline grading does not apply here, because a dated local method is available. |
| `modal` | Served only, Motion+ only. Without it, build from `animate` and `docs`. |

## Boundaries

- This skill owns web animation *implementation and tooling*: Motion-library and CSS animation code, perf audits, spring/easing generation and visuals.
- Web motion *values and taste* (what to animate, durations/easing choices as design decisions) → `web-design` (web-animation-design), the default when platform is unstated. Motion's own duration and overshoot remarks in `animate` are the vendor's defaults; the web-design theme decides when they differ.
- Motion-for-React failure modes as taught by the animations.dev course (exits that never fire, `layoutId` morphs, auto height, pointer-driven values) → `web-design` (motion-react); API lookup and code-shape rules stay here.
- Native Apple animation → `swiftui` (swiftui-animation). Never cross-apply web timing values to native or vice versa.

## MCP servers and Motion+

Motion hosts two MCP servers; nothing runs locally and no API key is used.

| Server | Who | Tools |
| --- | --- | --- |
| Motion (`https://mcp.motion.dev`) | Everyone, no account | `search-motion-docs`, `insert-motion-component` |
| Motion+ (`https://mcp.motion.dev/plus`) | Motion+ members, after signing in | Adds `search-motion-source`, `insert-motion-plus-component`, `generate-css-easing`, `open-transition-editor`, `save-transition`, the MotionScore methodology and report card, and the `modal` recipe |

**Setup when this skill is installed (never ask for a token in chat).** Connect the hosted server directly; do not run Motion's installer at the same scope. `npx motion-ai` deletes and rewrites the agent's `skills/motion` folder (read in its source at `293de53`, `writeSkills`), which replaces this skill, frozen audit included, with Motion's router stub. Wherever the files in this folder say to run `npx motion-ai` or `npx motion-ai --plus`, use this instead:

- Claude Code: `claude mcp add --transport http motion https://mcp.motion.dev/plus` (Motion+) or `https://mcp.motion.dev` (free); add `--scope user` for every project. Then sign in from `/mcp` (Motion+ only).
- Other agents: add an HTTP server named `motion` with the same URL in the agent's MCP config (`{"mcpServers": {"motion": {"type": "http", "url": "https://mcp.motion.dev/plus"}}}` in most JSON configs; stdio-only hosts bridge with `npx -y mcp-remote <url>`), then sign in from the agent's MCP settings.
- If the installer has already run over this skill, reinstall this skill afterwards. Running the installer at a different scope (project vs global) leaves this copy alone, but two `motion` skills then compete.

An older setup that runs a local `npx` server with a `TOKEN` is retired; remove it.

If a tool a file calls for is missing, say which server it needs, then carry on from the local guidance (`animate/` and `docs/` work as reading material without any tool). Do not reconstruct gated source from descriptions.

> **Staleness note:** vendored from Motion's AI Kit, `github.com/motiondivision/ai-kit` (MIT), `skills/` at commit `293de53` (motion-ai 14.5.0, kit changelog 8.0.0, 2026-11-28). Synced verbatim except: YAML frontmatter dropped and `SKILL.md` renamed `index.md` (so the nested files are not discovered as separate skills), trailing whitespace stripped, a `## Contents` block added to [animate/react.md](animate/react.md) (house rule for files over 100 lines), and the dated library note in [animate/base-ui.md](animate/base-ui.md). `performance-audit/` was **not** re-synced: upstream now serves its methodology to Motion+ members only. The owner chose to keep the local mid-2026 copy as is, with a note at its top on the current route (see `docs/motion-ai-kit-sync-2026-12.md`). To re-sync, diff `skills/` at a newer commit against this folder. Trust the live docs at https://motion.dev/docs/ai-kit over this file when tool names or commands disagree.

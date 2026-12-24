---
name: working-with-ai
description: "Teams working with AI as a tool: coding agents on real repos, AI-generated UI repair, and org enablement. Use for AGENTS.md/CLAUDE.md rules, vibe-coding security, multi-agent workflows, planning big work as agent-sized decision tickets, layout diagnosis, judge loops, reference page/recording → build prompt, MCP/context archives, or internal agents. AI inside product → ai-experience-design; user-resculptable software → malleable-software."
---

# Working with AI

**Sources/gaps:** [references/sources.md](references/sources.md) maps the agentic-coding, AI-UI-direction, reference-to-prompt, and enablement corpus; [references/coverage-gaps.md](references/coverage-gaps.md) tracks fast-moving tool/workflow candidates.

**The boundary that matters:** this skill is about you and your team using AI as a *tool* — agents in your repo, AI output on your screen, AI rollout in your org. If you're designing AI features *into your product* for end users (confidence, attributions, corrections, agent UX), that's `ai-experience-design`. If end users are reshaping the product itself with AI, that's `malleable-software`.

For a focused question, read the single reference file below that matches it; each carries the full distillation for its area (sources and extended notes live in a same-named subdirectory next to it). A task that spans areas (repairing generated UI *and* writing the rule that stops it recurring) reads each relevant reference; the one-file rule keeps lookups cheap and is not a limit on wider work.

- **Agentic coding** — running coding agents on real projects: the constraint stack, AGENTS.md/CLAUDE.md rules, distilling taste into rules, lint rules against test-gaming (mocks, sleeps, retries), the Claude Code setup for long unattended runs (instruction pruning, deny rules, sandbox and cloud sessions, stop-hook checks, CI as the shared gate), the human review role and its risk-tiered alternative, vibe-coding security holes, worktrees/multi-agent topologies, designer-in-the-repo: [references/agentic-coding.md](references/agentic-coding.md) (extended practitioner quotes: [references/agentic-coding/ai-era-field-notes.md](references/agentic-coding/ai-era-field-notes.md))
- **AI UI direction** — an AI produced UI and you have to make it right: diagnosing layout bugs in primitive vocabulary (fixed/fill/hug, padding vs gap, nesting), the named-failure catalog, how to deslop a busy screen, prompt-vs-edit, the independent-judge loop: [references/ai-ui-direction.md](references/ai-ui-direction.md)
- **Reference to build prompt** — someone hands over a page, recording, or HTML file to build from: stitched full-page capture and the evidence bundle, the six-layer analysis and seven-field section spec, the reference boundary (exact rebuild only for the user's own work), the originality audit: [references/reference-to-build-prompt.md](references/reference-to-build-prompt.md)
- **AI enablement** — making one person's AI workflow an org capability: decision archives wired to MCP, company-specific internal agents, promoting personal context to team skills, enablement programs and adoption mechanics: [references/ai-enablement.md](references/ai-enablement.md)

**Teaching agents a product standard (Vercel pattern):** when the request is to make agents follow a team's product/design judgment, do not stop at prompt advice. Build the loop: persistent trigger instructions, a lean skill entry point, routed source references, traceable rule IDs, exemplars from real work, explicit coverage gaps, deterministic checks for mechanical rules, and a human-owned evidence/update review. Use `creating-skills` for packaging mechanics, `design-systems` for token/component context, and this skill's agentic-coding/ai-enablement references for repo and rollout mechanics.

**Boundary splits to respect:**
- **AI features in your product → `ai-experience-design`** — restated because it's the most common misroute: building *with* AI lives here; building AI *into* the product lives there.
- **Generation quality itself → `frontend-design`** — de-slop substrate and distinctive aesthetics; the ai-ui-direction reference takes over when output needs direction and repair.
- **DS-as-AI-context → `design-systems`** — wiring a design system into codegen; the ai-enablement reference covers the programs that get people using it.
- **A reference's style as a reusable canvas → `taste-canvas`** — measured values, rules and live pieces from one source; the reference-to-build-prompt reference keeps the boundary for third-party work.
- **Skill-authoring mechanics → `creating-skills`** — writing the rule/skill files the agentic-coding and ai-enablement references depend on.

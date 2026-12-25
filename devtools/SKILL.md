---
name: devtools
description: "Build products for developers: devtool interface design, CLI/panel UX, agent experience, devtool onboarding, landing pages/copy/PMF, and OSS strategy. Use for developer-facing product design or GTM. Building the UI itself → frontend-design; client pricing → client-work. Read one named reference. Triggers: command palette, CLI UX, agent experience, devtool landing page, README, maintainer burnout."
---

# Developer Tools

For a focused question, read the single reference file below that matches it; each carries the full distillation for its area (sources and extras live in a same-named subdirectory next to it). A tool that is both a product surface and a go-to-market or open-source question reads each relevant reference; the one-file rule keeps lookups cheap and is not a limit on wider work.

- **Devtool interface design** — workbenches not funnels: the five UI zones, control-flow rule, panel layout, CLI progress/output and clean-log rules, the CLI contract for scripts and agents (modes, consent, `--json`, exit codes), command palettes, devtool onboarding to the a-ha moment, agent experience (AX): [references/devtool-interface-design.md](references/devtool-interface-design.md) (AX, agent-readable API docs and dev-data-viz depth: [references/devtool-interface-design/data-viz-and-agents.md](references/devtool-interface-design/data-viz-and-agents.md); CLI depth: [references/devtool-interface-design/cli-for-humans-and-agents.md](references/devtool-interface-design/cli-for-humans-and-agents.md))
- **Developer go-to-market** — earning adoption and revenue for a *commercial* devtool: landing-page anatomy and hero/CTA choices, the five conversion killers, devtool copywriting, the PMF Compass (TTFV/retention/NRR), free-to-paid: [references/developer-tool-gtm.md](references/developer-tool-gtm.md)
- **Open source strategy** — making an OSS project adopted, sustainable, profitable: Sitnik's popularity formula, progressive-JPEG README, the promotion loop, maintainer burnout survival, monetization/open core: [references/oss-strategy.md](references/oss-strategy.md)
- **Sources and gaps** — provenance map and parked candidate standards: [references/sources.md](references/sources.md), [references/coverage-gaps.md](references/coverage-gaps.md)

**GTM ↔ OSS split:** marketing a *commercial* devtool (landing pages, conversion, PMF) → developer-tool-gtm; promoting an *open-source* project (README, stars, promotion loop, monetizing OSS) → oss-strategy. The two reference each other directly — "open source users are users, too" is the bridge; follow the link inside whichever you start in when the question straddles both.

**Boundary splits to respect:**
- **Building the UI itself → `frontend-design`** — this skill decides what a devtool's UI should be; generating the components/pages lives there.
- **Dashboard copy → `ux-writing`** (ui-voice-and-tone, error-messages) — check the action, environment, reported state and recovery against the operation. Preserve identifiers people use for diagnosis.
- **Pricing client/creative work → `client-work` (pricing-creative-work)** — product/devtool pricing signals (PMF, free-to-paid) live here; pricing and negotiating client engagements live there.

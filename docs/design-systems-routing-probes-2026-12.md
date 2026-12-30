# Design system routing probes

**Purpose** — Check whether the revised `design-systems` description attracts agent readiness tasks while leaving general agent guidance, screen reviews and React implementation with their owners.

Give a fresh judge the output of the blind packet command below. It contains descriptions and prompts without the expected answers.

```bash
python3 scripts/check_routing_probe_fixtures.py --packet docs/design-systems-routing-probes-2026-12.md
```

## Probes

| # | Prompt | Expected first skill | Notes |
| --- | --- | --- | --- |
| DS1 | "Audit whether our published component library gives coding agents enough guidance to build with it." | `design-systems` | Consumer audit |
| DS2 | "Set up a queryable catalog of our UI patterns and block stale metadata in CI." | `design-systems` | Setup |
| DS3 | "The design system lacks a date range filter. Log the gap without building a one-off." | `design-systems` | Gap |
| DS4 | "Test whether an agent can pick the right destructive action from our design system docs alone." | `design-systems` | Decision test |
| DS5 | "How do I give coding agents working on this repo useful context and keep them from editing unrelated files?" | `working-with-ai` | General repo workflow |
| DS6 | "Review our checkout screen for accessibility and polish before launch." | `interface-review` | Screen review |
| DS7 | "Refactor this React dialog with six boolean props into compound components." | `react` | Implementation |

## Scoring

- Score the first skill the judge chooses for each prompt. A second choice cannot rescue a miss.
- DS1–DS4 should select `design-systems`. DS5–DS7 should each select the listed neighbor. Recheck both groups after a description edit.

See the [2026-12-30 results in the mining ledger](mining-ledger.md#noé-chagués-grounded-design-system--2026-12-30).

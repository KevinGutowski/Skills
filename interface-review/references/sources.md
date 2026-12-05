# Sources

## Jakub Krehel skills

- Repository: https://github.com/jakubkrehel/skills
- Revision screened: `f2d1354f9966fd4d03f9c2beb69591ecec22af54`
- Read: repository README and all seven skill bodies plus their supporting Markdown references.
- Primary delta used here: `better-interface`'s orchestration model—scope and mode resolution, domain ownership, evidence requirements, shared severity, root-cause consolidation, rejected candidates, verification, read-only review behavior, and a single verdict.

The local skill adapts that pattern to this repository's existing domain owners. It does not import the external skill's specialist rules wholesale.

## Impeccable

- Site: https://impeccable.style · Repository: https://github.com/pbakaus/impeccable (Apache-2.0)
- Revision screened: `b3ced85312e91797bcb7929f858cecdf6138d3bd` (2026-11-09)
- Read: `critique` (assessment orchestration, report structure, cognitive-load, heuristics, and persona material), `audit` and `audit.native` (five technical dimensions), and `polish` (critique snapshot as a polish backlog).
- Delta used here: [critique-scoring.md](critique-scoring.md). It covers judge-before-scan isolation with a declared method line, a design-specificity verdict as the opening, Nielsen 0–4 rubrics with `n/a` renormalization, a cognitive-load failure count, persona walk-throughs by surface, five technical audit dimensions, P0–P3 mapped onto this skill's severity scale, and question-last delivery.
- Not imported: snapshot persistence and trend storage (`.impeccable/critique/`), browser overlay injection, Codex-specific gates, and the requirement to recommend Impeccable's own commands.

## Open Design and Meng To (2026-11-18)

- Open Design: https://github.com/nexu-io/open-design (Apache-2.0), `0725880`. Read: the scoring rules in the `design-templates/critique` skill, the self-critique step in `apps/daemon/src/prompts/discovery.ts`, and the panel weights in its critique-theater doc.
- Meng To skills: https://github.com/MengTo/skills (MIT), `3cc9345`. Read: the `audit-ai-design-slop` skill under `agent-skills/ui`. Its linked article was not read.
- Impeccable recheck at `d41d986` (2026-11-16): `critique` was split into a rubric file with no change in doctrine; `audit` gained right-to-left checks.
- Delta used here: the "Scoring discipline" section of [critique-scoring.md](critique-scoring.md) (evidence per score, worst sustained band, no averaging up, defect versus repeated-default classification, an Unknowns list, audit-only restraint) and one right-to-left line in the Responsive dimension.
- Not adopted: Open Design's 0 to 10 scale and radar chart, its builder self-score as a substitute for review, and its single-session weighted jury, which contradicts this skill's isolated passes. Meng To's "no numeric slop score" rule is compatible: this skill scores heuristics, not slop.

## design.how

- Site: https://design.how · Repository: https://github.com/arla6ka/design.how (MIT)
- Revision screened: `148b94c` (2026-11-14)
- Read: `ui-review` (SKILL and criteria) and the trap list in `build-design-system`.
- Delta used here: [behaviour-traps.md](behaviour-traps.md). It covers the symptom-to-trap table, stable trap IDs, measured probes (Event Timing for press feedback, real Tab presses for focus rings, measurement inside the scroller), task-level criteria, the shown-versus-sent severity rule, system-caused findings, fixes stated as failing checks, and the shown/not-shown edge-case list.
- Not imported: the source's own bucket names and ship line (this skill keeps HIGH/MEDIUM/LOW and Block/Needs changes/Approve), its multi-reviewer panel sort, its report file locations, and the capture scripts. Traps already owned by `web-design` or `design-craft` are pointed to rather than restated.

## Vercel Web Interface Guidelines

- Repository: https://github.com/vercel-labs/web-interface-guidelines (MIT), its command file at rev `434b7f9` (2026-10-05). Wrapped as the `web-design-guidelines` skill in https://github.com/vercel-labs/agent-skills (rev `5a37a63`), listed on the skills.sh Design topic.
- Read: the command file in full, `AGENTS.md`, `README.md`, and the wrapping `SKILL.md`.
- Delta used here: [code-pass-checklist.md](code-pass-checklist.md). It regroups the source-checkable rules by local owner, adds the grep-then-confirm procedure, maps severities, and records five disagreements with local owners (title case, `autocomplete="off"`, placeholder ellipses, key handlers, copy conventions).
- Not imported: the rule wording itself and the "sacrifice grammar for brevity" output instruction; this skill keeps its own report structure and verdicts. Ledger: `docs/skills-sh-design-topic-source-mining-2026-11.md`.

## Sweep commands for the code pass

- [code-compliance-sweep.md](code-compliance-sweep.md) holds the ripgrep commands for the checklist's grep step. They were written from the same Vercel rule list (read on `main`, 2026-11-18), run once against vercel-labs/json-render (394 `.tsx` files), corrected over several reviews, and are exercised by `scripts/test_sweep_patterns.py` against hit and miss fixtures.
- This file began as a separate full fold of the guidelines made on another branch the same week. On 2026-11-22 its rule families, conflict table, and output format were removed in favor of [code-pass-checklist.md](code-pass-checklist.md), which is pinned to an upstream revision.

## ibelick improve-ui

- Repository: https://github.com/ibelick/skills (MIT, Julien Thibeaut), `skills/improve-ui` at `aa3806d`, read 2026-12-04: its SKILL.md, plan template, and OpenAI agent config.
- Delta used here: the three-proof rule for consistency and design-system findings (contract, runtime path, one correction), the falsification pass before reporting, "no design docs is not a finding", and the handoff-plan fields. All are in SKILL.md under Evidence and severity.
- Not imported, as a scoped difference: improve-ui drops accessibility, semantics, performance and behaviour findings unless asked, caps at three findings plus one "improve first", and never edits product source. This skill stays holistic, keeps its quick/full caps, and covers accessibility by default.

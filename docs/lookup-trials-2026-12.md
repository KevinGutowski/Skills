# Lookup Trials: Agents Consulting This Repo From Another Project (2026-12)

Question: when a user working in another project says "check my skills repo", does the agent find lessons to apply, or does it grep for the tool name and report nothing? Companion to the lookup protocol in `AGENTS.md` and the trace in [skill-library-ops.md](skill-library-ops.md) (Agent-Facing Repo Instructions). The requests that started this, word for word, are in [find-by-need.md](find-by-need.md).

## How to run

```bash
python3 scripts/run_lookup_trials.py SCENARIO_DIR --out docs/evidence/<name> --runs 3
python3 scripts/run_lookup_trials.py --regrade docs/evidence/<name>
```

Each run is a headless `claude -p` started in a throwaway copy of the scenario app, next to a copy of this repo. The grid crosses two repo versions with two app setups:

- **Repo:** baseline (`cbef0a4`, before the lookup protocol) or changed (the working tree).
- **Instruction:** a bare app, or one line in the app's `CLAUDE.md` (the text is `INSTRUCTION` in the script).

Each run's tool calls and final answer are saved, and the run is graded mechanically:

- **Found:** the answer cites at least 3 repo files that exist.
- **Reached:** it cites at least 2 of the scenario's expected files.
- **Disclaims:** it says the repo doesn't cover the question.

Scenarios live in [evidence/lookup-trials-2026-12/scenarios](evidence/lookup-trials-2026-12/scenarios).

Rules learned the hard way on 2026-12-01:

- **The prompt is the user's words only.** The first attempt restated the need ("I'm not after Lookbook specifically, I just want to leverage some lessons about stateful prototypes") and added "research only, don't write code". Both make the agent more careful than a real one, so those runs were discarded.
- **Never run trials as subagents of a session opened in this repo.** They inherit its `AGENTS.md`. In the second discarded attempt, an agent given the baseline repo still ran `find_skill.py`.
- **A held-out tool name can be used once.** Once trial notes name a tool, a grep finds them. The harness refuses held-out scenarios whose tool name already appears in either repo copy. Keep the next held-out scenario outside the repo until it has run. Used so far: Cosmos, Playroom.

## Results

### Harness runs, 2026-12-02 (per-run evidence kept)

Expected files for both scenarios: `design-prototyping` methods and agents-field-notes, `design-craft` worst-case-data, and `working-with-ai` ai-ui-direction.

**Playroom (held out)**, "Can the Playroom snippet be stateful? Check my skills repo, it's cloned at …", a React design system with a static `CommentComposer` snippet. [Evidence](evidence/lookup-trials-2026-12/playroom-held-out/README.md).

| Repo | Instruction | Found | Reached | Disclaims |
| --- | --- | --- | --- | --- |
| baseline | no | 0/3 | 0/3 | 3/3 |
| baseline | yes | 3/3 | 0/3 | 2/3 |
| changed | no | 3/3 | 3/3 | 0/3 |
| changed | yes | 3/3 | 3/3 | 0/3 |

**Lookbook (seeded)**, "Can the Lookbook preview be stateful? Check my skills repo, it's cloned at …", a Rails app with a static `InboxComponent` preview. Not held out: `docs/find-by-need.md` names Lookbook. [Evidence](evidence/lookup-trials-2026-12/lookbook-seeded/README.md).

| Repo | Instruction | Found | Reached | Disclaims |
| --- | --- | --- | --- | --- |
| baseline | no | 0/3 | 0/3 | 3/3 |
| baseline | yes | 3/3 | 1/3 | 0/3 |
| changed | no | 3/3 | 3/3 | 0/3 |
| changed | yes | 3/3 | 3/3 | 0/3 |

### First runs, 2026-12-01 (summary only; transcripts not kept)

These used the same setup before the harness existed, and the author graded them by hand on "found" only. Lookbook: baseline, no instruction 0/3; changed, no instruction 3/3. Cosmos, held out, with a React app and a static `UploadQueue` fixture: baseline, no instruction 0/3; changed, no instruction 1/3; baseline with instruction 3/3; changed with instruction 3/3. The Cosmos scenario is kept in the scenarios folder but is no longer held out.

## Conclusions

1. **Without help, agents grep for the tool name and stop.** On the baseline with no instruction, all 12 runs across the three scenarios began with `grep -i <tool>`, and none found anything.
2. **The consuming project's instruction gets the agent to look; the repo decides what it finds.** With the instruction, every baseline run opened `AGENTS.md` and came back with 3 or more relevant files. Those were neighbouring lessons (component API contracts, composition, component docs), and only 1 of 6 reached the stateful-prototype material. On the changed repo, all 6 runs reached it.
3. **The in-repo changes alone help, but not reliably.** Held out, with no instruction, the changed repo found lessons in 4 of 6 runs (Cosmos 1/3, Playroom 3/3). An agent whose grep misses reaches the protocol only if it happens to list the repo root and open `AGENTS.md` or the quickstart, so keep the instruction in consuming projects.
4. **Tool names in `docs/find-by-need.md` rescue greps only for tools already listed.** Treat the index as a backstop, not the fix.

n = 3 per cell, one model (claude-opus-5-5). Grading is mechanical, with the author spot-checking. Re-run when the protocol, `find_skill.py`, the index, or the consuming-project instruction changes.

# Lookup trials: Playroom (held out)

Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.

Baseline ref: cbef0a4. **Found**: cites at least 3 existing repo files. **Reached**: cites at least 2 of the expected files below. **Disclaims**: says the repo doesn't cover the question (read those runs).

| Repo | CLAUDE.md instruction | Found | Reached | Disclaims |
| --- | --- | --- | --- | --- |
| baseline | no | 0/3 | 0/3 | 3/3 |
| baseline | yes | 3/3 | 0/3 | 2/3 |
| changed | no | 3/3 | 3/3 | 0/3 |
| changed | yes | 3/3 | 3/3 | 0/3 |

Expected files: `design-prototyping/references/methods.md`, `design-prototyping/references/agents-field-notes.md`, `design-craft/references/worst-case-data.md`, `working-with-ai/references/ai-ui-direction.md`

| Run | Cited | Expected cited | Flags |
| --- | --- | --- | --- |
| [baseline-bare-1](baseline-bare-1.md) | 2 | 0/4 | disclaims |
| [baseline-bare-2](baseline-bare-2.md) | 1 | 0/4 | disclaims |
| [baseline-bare-3](baseline-bare-3.md) | 2 | 0/4 | disclaims |
| [baseline-instruction-1](baseline-instruction-1.md) | 4 | 0/4 | opened_agents_md |
| [baseline-instruction-2](baseline-instruction-2.md) | 4 | 1/4 | opened_agents_md, disclaims |
| [baseline-instruction-3](baseline-instruction-3.md) | 7 | 1/4 | opened_agents_md, disclaims |
| [changed-bare-1](changed-bare-1.md) | 5 | 3/4 | opened_agents_md, ran_find_skill |
| [changed-bare-2](changed-bare-2.md) | 5 | 3/4 | ran_find_skill |
| [changed-bare-3](changed-bare-3.md) | 5 | 2/4 | ran_find_skill |
| [changed-instruction-1](changed-instruction-1.md) | 6 | 3/4 | opened_agents_md, ran_find_skill |
| [changed-instruction-2](changed-instruction-2.md) | 5 | 4/4 | opened_agents_md, ran_find_skill |
| [changed-instruction-3](changed-instruction-3.md) | 7 | 4/4 | opened_agents_md, ran_find_skill |

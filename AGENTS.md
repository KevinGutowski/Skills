# Agent Quickstart

This repository stores installable skills as top-level directories. Do not assume the OpenAI curated layout `skills/.curated`; `skill-installer` list commands that rely on that default path can fail here.

## Consulting this library for a task elsewhere

Most visits are lookups from another project: the user says "check my skills repo" and you need lessons to apply there. Skills are organized by method and theme, not by tool or framework name, so a grep for the tool you are working in ("Lookbook", "Storybook", "Figma") mostly misses even when several skills cover the need.

1. **Write the need in plain words**: what the user wants to learn or do, in their words, not the name of the tool at hand. "Lessons about stateful prototypes", not "lookbook".
2. **Search by need:** `python3 scripts/find_skill.py "<need>"` ranks skills and reference sections. With no argument it prints every skill's description, the same listing an installed router sees (about 5k tokens).
3. **Open the top two or three `SKILL.md` files** and follow their reference routing. Read the sections, not just the hits.
4. **Come back with 3-5 concrete things to leverage**, each with its file path and how it applies to the task at hand. There is always something useful here; "no skill covers this" is not a result.
5. **Record misses.** If a search missed something you found another way, tell the user, or add a row to `docs/find-by-need.md` if you are editing this repo.

## Installing, auditing, or modifying this repo

Start here:

1. Read `README.md` for the human index and routing boundaries.
2. Read `docs/agent-quickstart.md` before installing, auditing, or modifying this repo.
3. Read `docs/skill-library-ops.md` before folding new sources or changing skill taxonomy.
4. For agent-standard, product-design, or evidence-to-skill overhauls, read `docs/vercel-product-design-overhaul-2026-06.md` before editing.

Install with explicit root-level paths:

```bash
python /root/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py \
  --repo KevinGutowski/Skills \
  --path design-craft devtools working-with-ai
```

The cross-agent Skills CLI discovers the same root-level directories; name each skill:

```bash
npx skills add KevinGutowski/Skills --skill design-craft --skill devtools
```

If a listing command fails, inspect the repo tree instead of stopping:

```bash
find . -maxdepth 2 -name SKILL.md | sort
```

Validation before committing:

```bash
python3 scripts/validate_all.py
python3 scripts/check_xrefs.py
python3 scripts/check_reference_hygiene.py
python3 scripts/check_vercel_overhaul.py
python3 scripts/check_vercel_routing_probes.py
python3 scripts/check_routing_probe_fixtures.py
python3 scripts/check_skill_smoke_tests.py
python3 scripts/check_application_fixtures.py
python3 scripts/check_find_skill.py
python3 scripts/check_eval_cases.py                                            # eval case lint; the runner's $0 load is the authority
python3 -B -m unittest discover -s scripts -p 'test_*.py'
node --test taste-canvas/scripts/preflight.test.mjs
python3 -B -m unittest discover -s browser-verification/scripts -p 'test_*.py'   # needs node
python3 -B -m unittest discover -s interface-review/scripts -p 'test_*.py'     # needs ripgrep
git diff --check
```

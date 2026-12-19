# Agent Quickstart

Use this when an AI agent, Codex session, or installer needs to work with this repository as a skill source.

## What Is Unusual Here

This repo does not use the default curated-skill layout:

- Skills live as root-level directories such as `design-craft/`, `devtools/`, `working-with-ai/`, and `creating-skills/`.
- There is no `skills/.curated` directory.
- A generic `skill-installer` list command may fail if it assumes that default path.
- The correct install path is explicit: `--path <root-level-skill-dir>`.

## Consulting this library for a task elsewhere

Most visits are lookups from another project: the user says "check my skills repo" and you need lessons to apply there. Skills are organized by method and theme, not by tool or framework name, so a grep for the tool you are working in ("Lookbook", "Storybook", "Figma") mostly misses even when several skills cover the need.

1. **Write the need in plain words**: what the user wants to learn or do, in their words, not the name of the tool at hand. "Lessons about stateful prototypes", not "lookbook".
2. **Search by need:** `python3 scripts/find_skill.py "<need>"` ranks skills and reference sections. With no argument it prints every skill's description, the same listing an installed router sees (about 5k tokens).
3. **Open the top two or three `SKILL.md` files** and follow their reference routing. Read the sections, not just the hits.
4. **Come back with 3-5 concrete things to leverage**, each with its file path and how it applies to the task at hand. There is always something useful here; "no skill covers this" is not a result.
5. **Record misses.** If a search missed something you found another way, tell the user, or add a row to `docs/find-by-need.md` if you are editing this repo.

## First Commands

List available skills from a local checkout:

```bash
find . -maxdepth 2 -name SKILL.md | sed 's#^\./##; s#/SKILL.md$##' | sort
```

Install a focused bundle from GitHub:

```bash
python /root/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py \
  --repo KevinGutowski/Skills \
  --path design-craft devtools working-with-ai
```

With the cross-agent Skills CLI (`npx skills`), the same root-level directories are discovered directly; pass each skill by name:

```bash
npx skills add KevinGutowski/Skills --skill design-craft --skill devtools
```

If using a fresh Codex session, installed skills normally route after restart. In the current session, read the installed `SKILL.md` files directly.

## Bundle Recipes

| Task | Install |
|---|---|
| UI polish / frontend cleanup | `design-craft frontend-design web-design` |
| Extra-creative UI effects | `ui-fx frontend-design web-design` |
| Admin or developer-tool UI | `devtools design-craft data-viz` |
| Marketing product shots / bento grids | `faux-ui frontend-design web-design` |
| AI-generated UI repair | `working-with-ai design-prototyping design-craft frontend-design` |
| Skill authoring / source conversion | `creating-skills research-cataloging x-post-reader` |
| Rails work | `rails dhh` |
| Apple platform design | `apple-design swiftui` |
| UIKit app work | `uikit apple-design` |
| React / Next.js work | `react web-design browser-verification` |
| Verify a UI change or QA a running app in a browser | `browser-verification interface-review` |

Keep bundles small. Install the few skills that match the task, then follow their `SKILL.md` routing to references.

For framework work, start with the framework/platform skill router, not a remembered style summary or a deep reference. Example: Rails work starts with `rails/SKILL.md`; that router decides whether to read DHH style, Active Record associations, migrations, testing, performance (server tuning vs the perceived-speed playbook), or official Rails Guides lookup. Only after the framework mechanism is grounded should project-specific rules or helper methods decide the final shape.

## Apple-Platform Work: Leverage Xcode's Skills

Xcode 27+ ships Apple-authored agent skills (SwiftUI, UIKit resizability, App Intents, testing, Instruments, device interaction, security). When the machine has Xcode, use them alongside this library:

```bash
command -v xcrun && xcrun agent skills export   # see `xcrun agent skills --help` for options
```

Read the exported skills that match the task before acting; where they disagree with this library, Apple's skill wins. Without `xcrun` (Linux, CI), read the unofficial export mirror https://github.com/mariusfanu/xcode-skills. The `uikit`, `swiftui`, and `apple-design` routers repeat this check.

## If Installer Listing Fails

Failure shape seen in the wild:

```text
Skills path not found: https://github.com/KevinGutowski/Skills/tree/main/skills/.curated
```

Recovery:

1. Inspect the repository tree instead of assuming the repo is invalid.
2. Find root-level `SKILL.md` files.
3. Install the selected root-level directory names with `--path`.
4. Read each installed `SKILL.md`; if it points to a relevant reference, read that reference before acting.

GitHub API fallback when only a remote repo is available:

```bash
curl -sS https://api.github.com/repos/KevinGutowski/Skills/git/trees/main?recursive=1 \
  | python3 -c 'import json,sys; data=json.load(sys.stdin); print("\n".join(sorted(i["path"][:-9] for i in data["tree"] if i["path"].endswith("/SKILL.md"))))'
```

## Working In The Repo

Before editing:

- Read the relevant skill body and any directly linked references.
- Use [docs/skill-library-ops.md](skill-library-ops.md) for source folds, taxonomy changes, or external skill intake.
- Prefer extending existing skills over adding new ones.
- Keep decisive instructions near the top of a `SKILL.md`; agents often read only the first chunk.

Before committing:

```bash
bash scripts/check.sh
```

This is the one gate: every validator and every test that needs no browser. CI runs the same file, plus browser and setup-command jobs.

Run targeted validation too when diagnosing one skill:

```bash
python3 /root/.codex/skills/.system/skill-creator/scripts/quick_validate.py path/to/skill
```

## Maintenance Checklist

- README names the repo layout and gives a working install command.
- `AGENTS.md` stays short enough to read automatically.
- Bundle recipes remain examples, not exhaustive taxonomy.
- Any new top-level skill gets a README row and validation.
- Any renamed skill gets a grep audit for stale references.

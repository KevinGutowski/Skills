# Motion AI Kit re-sync — 2026-12

Source: `github.com/motiondivision/ai-kit` (MIT), commit `293de53` (2026-11-28; npm `motion-ai` 14.5.0, kit changelog 8.0.0). Install docs read at https://motion.dev/docs/ai-kit-install (2026-12-01). The local `motion/` skill was last vendored on 2026-05-30, from the token-gated registry that `motion-ai` 13.x installed from, and was patched with library notes in 2026-11.

Ticket: "can you pull motion skills in to update them". No sign-in was needed: the free skills are public in the repo. The installer was not run, because it only writes MCP config and stubs into the local agent folders.

## What changed upstream

- **Kit 6.0 to 7.0.** All skills were unified into one `/motion` skill. The kit then moved to hosted MCP servers: `https://mcp.motion.dev` is free and `https://mcp.motion.dev/plus` needs a Motion+ sign-in. The local `npx` server with a `TOKEN` is retired.
- **Kit 7.0.1.** Independent transforms are documented as hardware accelerated, with a list of what drops them back to the main thread.
- **Kit 8.0.** Skills are served by the MCP server as separate skills: `animate`, `docs`, `add-component`, `css-spring`, `transition-preview`, `performance-audit`, `upgrade`, plus the Motion+-only `modal` recipe. The installed `/motion` skill is now a router stub. `npx motion-ai --plus` puts the Motion+ server under the name `motion`.
- **Renamed tools.** `search-motion-codex` became `search-motion-docs` and `search-motion-source`. `generate-css-spring` became `generate-css-easing`. The visualise tools moved out of the plugin in favor of `open-transition-editor`.

## Mapping

| Upstream `skills/` | Local | Action |
| --- | --- | --- |
| `animate/SKILL.md` + `css-or-motion`, `react`, `vue`, `motion`, `base-ui` | `motion/animate/` (was `best-practices/`) | Synced verbatim. `css-or-motion.md` is new. `react.md` gains reduced motion, AnimatePresence, layout, auto height, Reorder and v13 notes. The two 2026-11 library notes about Motion 14.2 were dropped, because upstream now says it. The Base UI library note was kept, because upstream's `base-ui.md` is byte-identical to the old one. |
| `docs/SKILL.md` | `motion/docs/index.md` (was `codex/`) | Synced. New tool names; the free/Motion+ split; "when source is unavailable". |
| `add-component/SKILL.md` | `motion/add-component/index.md` | New. |
| `upgrade/SKILL.md` | `motion/upgrade/index.md` | New. |
| `css-spring/SKILL.md` | `motion/css-spring/index.md` | Synced; `generate-css-easing` with spring and bounce kinds. |
| `transition-preview/SKILL.md` | `motion/transition-preview/index.md` | Synced; the transition editor replaces the visualise tools. |
| `performance-audit/SKILL.md` | `motion/performance-audit/` | **Not synced.** See below. |
| `plugins/motion/skills/motion/SKILL.md` (router), `agents/motion-reviewer.md`, `rules/motion.mdc` | — | Not vendored. The router assumes MCP skill listing; the local `motion/SKILL.md` routes to the files instead and maps `skill://motion/<name>/SKILL.md` to `<name>/index.md`. |

Local edits to vendored text:
- Frontmatter dropped and `SKILL.md` renamed to `index.md`, so nested files are not discovered as separate skills.
- Trailing whitespace stripped, and `## Contents` blocks added to `animate/react.md` and `docs/index.md` (house rule for files over 100 lines).
- The kept Base UI note.
- A dated Performance Lab note under `will-change` in `animate/index.md` (2026-12-05: `translateZ(0)` is not `will-change` in Chrome, and the mixed-paint exception; owner: `web-design` animation-performance).

Nothing else was edited, so a future sync is a plain diff apart from these notes.

## `performance-audit`: kept as is

Upstream's `performance-audit` is now a stub. It fetches the MotionScore methodology (tier tables, detection patterns, report format) from the Motion+ server and refuses to grade without it. The methodology was never in the public repo.

The local `motion/performance-audit/` (index plus `resources/tier-reference.md` and `property-tiers.json`) is an older copy of that methodology. It came in with the 2026-05-30 baseline, apparently from the token-gated registry.

Owner decision (2026-12-01): "keep as is with a note for the up to date way to use it." The copy is unchanged apart from a dated library note at the top of `index.md`, which gives:
- the Motion+ route: connect the hosted Motion+ server as `motion/SKILL.md` → "MCP servers and Motion+" describes (not `npx motion-ai --plus`, which deletes this skill's folder), sign in, read the served skill and methodology, and use the report-card tools;
- the runtime command;
- what to say when the audit falls back to the frozen copy;
- the free alternative in `web-design`.

## Repo updates

- `motion/SKILL.md`: routes to the new folders, explains the MCP and Motion+ split, adds setup commands, and updates the staleness note. The description is unchanged, so no routing probes were run.
- Pointers updated in `web-design` (choreography, motion-react, coverage gaps), README, and the `will-change` schools note in animation-performance, which now states upstream's narrower rule.

## QA follow-up (2026-12-01)

- **Router precedence.** "If the server is connected, the served copy wins" sent free-server users to upstream's `performance-audit` stub, which refuses to grade. That left the frozen local method unused. The router now has a table of which copy to follow per capability. The audit uses the served methodology only when it can be read, and otherwise the local copy, labeled.
- **Installer overwrite.** Upstream's `writeSkills` (`install.ts` at `293de53`) deletes `<agent>/skills/motion` before copying, so `npx motion-ai` at the same scope replaced this library's skill. The router now gives direct MCP setup instead: `claude mcp add --transport http motion <url>`, or a JSON entry for other agents. It also says that wherever the vendored text says to run the installer, the direct setup is what to use.
- **Stale pointers.** Files outside `references/` are now cited by repo path (`motion/animate/react.md`). `scripts/check_xrefs.py` fails on a backticked repo path that does not exist; all 315 existing paths resolve.
- **Runtime audits.** Local `npx motionscore` runs need no account (`motionscore` 0.2.2 README).

## QA follow-up, second round (2026-12-01)

- **Free-to-Plus switch.** `claude mcp add motion …` exits 1 when a `motion` entry exists at that scope. Codex replaces the entry in place, then starts its sign-in. The router's setup is now fenced commands for both: get, remove at the printed scope, add, then `claude mcp login motion`; for Codex, `codex mcp add` or the TOML entry. It also covers the two-scope conflict. `motion/scripts/test_mcp_setup.py` reads those blocks and runs them against the real CLIs in a throwaway HOME, including the failing add as a negative control. A new CI job, `setup-commands`, installs both CLIs from npm and runs it.
- **One source for setup.** The vendored `docs/index.md` keeps upstream's text, plus two library notes that send the agent to the router's setup instead of telling users to run the installer. The same test lints `motion/`: a re-sync that brings back `npx motion-ai` advice without such a note fails it. This record's own audit line now points to the router too.
- **Licence.** `motion/LICENSE-ai-kit.txt` holds the MIT text, the provenance (no upstream licence file; MIT declared in `packages/motion-ai/package.json` and the install guide), and an inferred holder (Motion B.V., from Motion's main repo). It excludes `performance-audit/`, whose licence was not stated.

## QA follow-up, third round (2026-12-05)

- **Scope.** The second-round setup was right only for a user-scope entry. In Claude Code it re-added a `local` or `project` entry at `user` scope. In Codex, `codex mcp add` writes only `~/.codex/config.toml`, and a trusted project's `.codex/config.toml` keeps winning, so the project stayed on the free server (both reproduced on Claude Code 2.1.330 and codex-cli 0.171.0). The setup now:
  - re-adds at the scope `claude mcp get` printed, and warns that a `project` entry is shared;
  - for Codex, edits the TOML in whichever file defines `motion`;
  - ends with a `get` that shows the URL actually in use.
  The test now covers all three Claude Code scopes. It reads the scope from the CLI's own `get` output. For Codex it covers a user config and a trusted project config, each with a negative control. It no longer starts a Codex sign-in, so nothing waits on OAuth.
- **Runtime installer advice.** The served docs and the free server's methodology refusal also recommend `npx motion-ai --plus`. The router now says its setup overrides installer advice from the server too. The vendored sample reply to the user no longer contains the command, and the lint fails on an installer command inside a quoted sample reply.

## QA follow-up, fourth round (2026-12-05)

- **Runtime grades.** The mid-2026 label now covers only static grades from the frozen file. A runtime audit's grade is the `motionscore` CLI's own, reported with the CLI version.
- **Fifth round.** The Claude Code block is valid Bash with a `scope` variable. The tests run `bash -n` on every bash block and execute the documented lines as written. Runtime audits pin the `motionscore` version (`npx -y "motionscore@$v"`), because a bare `npx` ran a cached 0.2.1 while the registry had 0.2.2.
- **Sixth round.** The setup says to approve a new or changed `project` entry in `claude` before `claude mcp login motion`. The test checks the ordered steps, the `login` targets, and the "Pending approval" state. The runtime audit command is copyable and prints the `motionscore` version it ran.
- **Seventh round.** The Codex rule names the file Codex actually loads: the project file only when the project is trusted (untrusted case added to the tests). The frozen audit has a library note at its bare `npx motionscore` command. The setup lint now covers superseded commands generally.

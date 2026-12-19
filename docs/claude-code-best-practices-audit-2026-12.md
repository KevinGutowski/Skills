# Claude Code Best-Practices Audit — 2026-12

An audit of all 48 skills, and of this repository's own agent setup, against Anthropic's "Rethinking Claude Code best practices" (Lydia Hallie, claude.dev, 2026-12-16; https://claude.dev/blog/rethinking-claude-code-best-practices/). Audited 2026-12-19 at commit `f2ededc`. Line numbers below are from that commit; this pass moved some of them.

The article's argument: models now run for hours, so the practice moved "from the prompt to your setup". Each job a person used to do in the loop (steering, approving, saying no, checking, starting sessions) has to be taken over by the model, the harness, or the environment. Its first part is an instruction audit, and it says that audit covers skills as well as `CLAUDE.md`. That gives three questions for this library:

1. **Form.** Are the skills written the way the article says current models need: no shouting, no stale tours, rules with reasons, hard limits enforced by something that runs?
2. **Content.** Where skills teach agent practice, do they agree with the article?
3. **Setup.** Does this repository, which agents edit daily, have the checks the article asks for?

## Headline

- **The library was already clean on the things the article is best known for.** A scan of every Markdown file found four files with capitals used for force and no "think hard" or "be thorough" anywhere. Dated facts with a lookup pointer are a house habit.
- **The common defect is a body line that compresses a reference's rule and drops its scope and reason.** This is the article's "always use the auth helper" case, and it turned up in about twenty skills. The reference says "component motion is tuned in code, where the real parameters live"; the body said "motion is *never* prototyped in Figma".
- **Rules about things that cannot be taken back are prose.** Scripts in this library gate outputs well. Rules about actions (reading a token, sending, overwriting, publishing, installing third-party code) are sentences, and in three skills the sentence was missing from the body.
- **Six test files were run by nothing.** Wiring one of them into the gate found a real bug the same hour: `make-font/scripts/font_book.py` did not parse on Python 3.9 to 3.11, which the skill says it supports.
- **The list of checks was kept by hand in five places and they disagreed.** There is now one gate, `scripts/check.sh`, which CI runs.
- **`main` is unprotected, and a merge to `main` is a publish**, because the installers read `main`. This is the one setup gap only the owner can close.

Verdicts: 4 clean, 39 minor, 5 needs work (`x-post-reader`, `route-planning`, `logo-design`, `write-clear-prose`, `building-in-public`). No skill is broken. "Needs work" here means a missing safeguard or a procedure kept as retyped prose, not bad guidance.

## Method

- The article was read in full. `/doctor prompt-audit`, which the article names as the first step, was not run: it reads installed skills and a real usage history, and this session has neither (see "What was not checked").
- A scan of every `*.md` outside `docs/` for capitals used as force and for effort exhortations.
- Five independent readers each read 6 to 14 `SKILL.md` bodies in full against one rubric (eight categories, R1–R8 below), opening references and `scripts/` only to check whether a reason or an enforcing script exists. Each quote was matched against its file. For the seven short routers, the busiest references were read too. They reported 128 findings.
- `working-with-ai`, `creating-skills`, and every other place that gives advice about agents were read against the article for conflicts.
- The repository's setup was checked against the article's ten-point list, including a read-only look at GitHub's branch settings.
- Every finding listed under "Fixed in this pass" was re-read at its location before the edit. Open findings are as the readers reported them. Nothing was run against a model, so each "what goes wrong" is a prediction from reading, not an observed failure.

The rubric, from the article's "what to remove" table plus its deny-rule and hook sections:

| | Category | The article's point |
|---|---|---|
| R1 | Stale description | The agent reads the code or the folder itself, and the description goes out of date |
| R2 | Effort exhortation | "Think hard" is a setting now |
| R3 | Shouting | Capitals get applied too widely; keep the rule as a normal sentence |
| R4 | Over-specified steps | State the goal; a real procedure is fine in a skill |
| R5 | Old-mistake patch | Probably a different model: see whether it comes back |
| R6 | Tool-checkable | A linter, script or hook does it every time |
| R7 | Rule without a reason | The reason tells the model where the rule stops |
| R8 | Irreversible, guarded by prose | "If Claude gets this wrong once, can you take it back?" If not, a sentence is not enough |

## 1. How the skills are written

### Scorecard

| Category | State of the library | This pass |
|---|---|---|
| R2 effort exhortation | None found | — |
| R3 shouting | Four files: two copies of an inherited "you MUST use a markdown table" block, one NEVER, two "NOT"s in `x-post-reader` | All rewritten as plain sentences with the reason |
| R7 rule without a reason | The most common finding, about 30 instances in about 20 skills, nearly always a body or checklist line that shortens a scoped rule from a reference | 14 fixed, most by carrying over a reason the skill already had; the rest are listed below |
| R8 irreversible by prose | About 30 instances; none of the 48 bodies suggests a deny rule, an ask rule or a hook | 5 safety sentences added or promoted into bodies; enforcement by code is open |
| R5 old-mistake patch | About 20; correction history and single incidents sitting in the rule line | 3 removed; the rest need a re-run on the current model before cutting |
| R6 tool-checkable | About 18; the two skills with no scripts (`x-post-reader`, `route-planning`) are two of the five "needs work" | Open: each needs a script |
| R1 stale description | About 25, mostly hand-kept inventories: source counts in the opening line, file counts, long "Relationship to other skills" tours | 1 fixed; the rest are a single mechanical pass |
| R4 over-specified steps | 5 | Open |

### Patterns, with the evidence

**1. The body says more than the reference does, and less about why.** The reference carries the scope and the reason; the body, which is what every run reads, carries a bare "never". Fixed in this pass:

- `design-prototyping`: "motion and interaction feel are *never* prototyped in Figma" contradicted the skill's own Tier 1 (Keynote Magic Move); "never ideate in the gigantic slow codebase" contradicted "prototype in the real repo" three lines on. Both now carry the reference's condition.
- `design-craft`: "never from scratch" next to "default shadcn + Tailwind" invited adding a kit to a project that has its own; "AI-generated imagery is never ship-ready: hand-rework it" was addressed to an agent that cannot hand-rework anything and that draws the shipped illustration in two neighbouring references.
- `ai-experience-design`: core rule 7, "Never rely on the model for facts or math", was Apple's statement about its ~3B on-device model, stated as universal in a skill that says its patterns apply to Claude features too.
- "Read exactly one reference" in `apple-design`, `devtools`, `swiftui` and `working-with-ai` had no reason and was contradicted a few lines later in each file. They now use the wording `web-design` and `ux-writing` already had: one file for a focused question, each relevant file for wider work, because the rule exists to keep lookups cheap.
- `interface-review` ("read-only" now says what it covers and that running the app and probes is expected), `motion` ("gated source" now says what is paid and what is fine), `make-font` (`-I` now has its reason, so a missing library does not get "fixed" by dropping the flag), `uikit` (the no-SwiftUI rule gained "unless the user asks"), `superconductor` (the Keychain rule now says why and what to do on a 401).

Open instances are in the per-skill table.

**2. A rule that guards something irreversible is a sentence, or is missing.** The article's test picks these out exactly. Fixed in this pass, all by prose, because the enforcing code is a larger piece of work:

- `superconductor` printed, in its body, the exact shell command that puts the API token in the transcript, with only a "never print" line against it. The command is gone; the helper runs it and captures the output.
- `building-in-public` told the model that debugging recordings and dev chaff are ready-made posts. The only guard against publishing credentials or client data was parked in `references/coverage-gaps.md`. It is now in the body.
- `browser-verification` kept "do not delete real records, send real messages, or submit real payments" in the QA reference only; an agent in verify mode drives the same browser with the user's login and never opened that file. It is now in the body's rule list.
- `people-management` triggers on "fire someone" and had no line about HR or legal review of a PIP or termination message outside one half-clause in a reference. A checklist row now says so.
- `route-planning` sent every address to public OpenStreetMap services without saying so, and asked for "a real contact" in the User-Agent without saying whose. It now says both, and says not to take an email address from the machine.

What stays open is the enforcement itself. The readers' strongest version of this finding: *scripts check artifacts; actions are left to prose.* `sc_api.py` refuses a write without `--confirm-external-write`, but the agent types the flag itself and every copyable example already includes it. `taste-canvas` says "never link or copy the source's font files" and its preflight has no font check. `research-cataloging`'s database helper writes with no dry run. Four skills run third-party code through `npx` behind a prose gate, two of them with the security read pinned to a commit and the install command unpinned.

**3. Shouting was rare, and where it existed it was an old patch.** The "you MUST use a markdown table. Do NOT use a list" block in `web-design` (web-animation-design) and `design-craft` (emil-kowalski) came with nine lines showing the wrong format an earlier model produced. A current model is more likely to force a table onto a one-line answer or a commit message. Both now state the format, the reason, and the exception. Separately, `taste-canvas` said its preflight proves "no reference to the source anywhere", which is more than the script checks; the body now says what it matches and what stays a check by eye.

**4. Correction history lives in the rule.** "An earlier revision of this file said…", "Found via blind A/B eval (2026-06-11)… They override everything below", "Concrete example for the user's 'PixelJanitor shadows' case". Each has a sound rule underneath. The incident belongs in `sources.md`, and the rule should be re-run on the current model before it keeps a place in a body. `react` is the model to copy: it ran with/without evals, found a current model already parallelizes independent awaits, and cut those rules.

Two reported patches were checked and kept. `design-prototyping`'s "2023 supersedes the older 'never real code' absolute" reconciles two sources that are both still in `references/methods.md`. `feature-discoverability`'s list of TipKit beta names counters names a model may recall from the 2023 talk.

**5. The skills with no script are the weakest.** `x-post-reader` states its long-post rule three times because nothing else holds it, and keeps a ten-row table of probe results as prose that an installed copy cannot re-date. `route-planning` keeps a runnable script as inline code that is retyped each run, so its rate limit and its checks depend on recall. Repetition is the quiet form of shouting.

**6. Hand-kept inventories.** Opening "Sources/gaps" lines that count sources and are already out of date (`ai-experience-design`, `design-org-influence`, `design-principles`), file counts (`shape-up`: "23 files in all"), rule-number references (`user-onboarding`: "rules 8–15"), and "Relationship to other skills" sections that describe what a neighbour contains, down to "one bullet" and "not there" (`hardware-product-design`). `check_xrefs.py` proves the names exist; nothing proves the descriptions. A house rule would settle it: say what to route there, not what is in there.

### What the library already does that the article asks for

- Facts about third-party tools are dated and come with a lookup ("checked 2026-11-12", "the CLI's own guide wins"). `route-planning` is the exception.
- Fragile checks ship as scripts with tests (`preflight.mjs`, `check_font.py`, `cls-reading.sh`, `sc_api.py`, the sweep patterns), and the ops guide already says a check that can certify is code.
- `working-with-ai` already taught "a prose ban is not enforcement", "the writer never grades itself", and the ladder that puts docs last. The article is a primary source for all three.
- Ten skills have with/without evals.

### Verdicts

"Fixed" names what this pass changed. "Open" is the strongest remaining finding; the full reports are summarised in the appendix.

| Skill | Verdict | Fixed | Open |
|---|---|---|---|
| `ai-experience-design` | minor | Rule 7 and the prompting advice scoped to the on-device model | Stale source inventory in the opening line |
| `apple-design` | minor | One-file rule has its reason | "Do not copy Apple's text" has no reason and no check |
| `browser-verification` | minor | Destructive-action rule in the body | `--allowed-domains` is not the default, so "stay on the origin" is prose |
| `building-in-public` | needs work | Publishing guard in the body | "Work the four stages in order" for a non-procedure; "fake what can be faked" unscoped |
| `client-work` | clean | — | — |
| `creating-skills` | minor | Rule 21 (wording and enforcement), checklist items, `/doctor prompt-audit` | Vendored skill-creator example still models "ALWAYS use this exact template" |
| `creative-coding` | clean | — | — |
| `data-viz` | minor | — | chart-selection's workflow duplicates the decision guide and has drifted from it |
| `design-craft` | minor | Baseline and generated-imagery rules scoped; MUST block rewritten | Routing-table cells restate reference values with changed meaning |
| `design-org-influence` | minor | — | "Run before any pitch…" over a 14-row checklist that mixes three jobs |
| `design-principles` | minor | — | 14-bullet tour of other skills, about a tenth of the body |
| `design-prototyping` | minor | Two "never" lines scoped | Mock-comparison rule stated three times from three incidents |
| `design-systems` | minor | — | Migration bans (push, stash, hard reset, `git add -A`) are a field in a brief |
| `devtools` | minor | One-file rule has its reason | — |
| `dhh` | minor | — | "Flag immediately" list drops scopes stated earlier; never mentions the project's RuboCop (vendored: left) |
| `faux-ui` | minor | — | Default path installs unpinned third-party code; `contact-sheet.mjs` accepts any host and overwrites `--out` |
| `feature-discoverability` | minor | — | — (reported patch kept) |
| `frontend-design` | minor | — | "immediately before any UI edit" loads a 7k-token file with no reason; invented-proof ban has no sweep though the catalog says it is scriptable |
| `graphics-fundamentals` | minor | — | "Quote sparingly" from paid content has no bound; "When other skills route here" list |
| `hardware-product-design` | minor | — | Counts and negative claims about other skills' contents |
| `interface-review` | minor | Read-only rule says what it covers | `npx` scanner gate is prose; `ui-fx`'s shipping floor restated in full |
| `learning-experience-design` | clean | — | — |
| `logo-design` | needs work | — | Uniqueness check dropped from the "when the executor is an agent" mapping; 16×16 check has no render script |
| `make-font` | minor | `font_book.py` parses on 3.9+; tests gated; `-I` has its reason | "Never commit a reference font" has no gate; reference names can reach output |
| `malleable-software` | clean | — | — |
| `motion` | minor | "Gated source" rule has its reason | Installer that deletes the skill folder is blocked by repetition in six places; 35 lines of CLI setup in the router body |
| `notification-design` | minor | — | "(current HIG)" carve-out is undated |
| `people-management` | minor | PIP and termination row | "(quotes verified against the texts)" claims more than `sources.md` does |
| `personal-growth` | minor | — | "Full Time You" rule names a program the body never introduces |
| `photographic-lighting` | minor | — | "Ask five things before naming gear" reads as five questions before any advice |
| `product-decision-making` | minor | — | "do not open the solution debate yet" unscoped; 14 questions "in order" |
| `rails` | minor | — | Default school keyed to pains, not to what the codebase already is; "DEFAULT" in capitals |
| `react` | minor | — | Review items a linter catches; the read path for upstream rules is an install command |
| `research-cataloging` | minor | NEVER lower-cased | Overwrite, database-write and paid-upload rules are prose one hop away |
| `route-planning` | needs work | What leaves the machine, and whose contact | No script; undated observations of Google Maps behaviour |
| `shape-up` | minor | — | Hard-coded file counts; seven citation URLs inline |
| `superconductor` | minor | Token-read command removed; Keychain rule has its reason | Write flag is self-attested; `run-qa-check` does not look for a running check first |
| `swiftui` | minor | One-file rule has its reason | Soft-deprecated API list has no grep; eleven rows restate Apple's file names |
| `taste-canvas` | minor | Body matches what preflight checks | No font-file check; unpinned `npx skills add` |
| `ui-fx` | minor | — | Paid licences and dependency installs guarded by prose; floor has nine manual checks and no pointer to the motion probe |
| `uikit` | minor | "Unless the user asks" | Benchmark-incident lines in the body |
| `user-onboarding` | minor | — | The "755 million" quote: one-tenth of one percent of 7.55 billion is 7.55 million. Check against the book |
| `user-research` | minor | — | Consent block is not part of the plan and field-guide templates |
| `ux-writing` | minor | Residue line reworded | error-messages "Non-negotiables" rest on one eval from 2026-06 and "override everything" |
| `web-design` | minor | MUST block rewritten; revision history removed | "Flag on sight" list never points at the tested sweep |
| `working-with-ai` | minor | See section 2 | — |
| `write-clear-prose` | needs work | — | "Do not imitate any author at a fingerprint level" is undefined and sits beside a voice-matching procedure; that procedure is an untested patch stated three times |
| `x-post-reader` | needs work | Capitals removed; past-session example relabelled | No script: long-post rule stated three times, probe table kept as prose, 25 lines on a path that is down |

## 2. What the skills teach about agent practice

`working-with-ai` (agentic-coding) is the owner. It agreed with most of the article before this pass and disagreed in three places.

| Where | It said | The article says | Change |
|---|---|---|---|
| Constraint stack, item 6 | An `AGENTS.md` that starts with setup, "repo map", boundary, guardrails and checks | Remove descriptions of the code such as the folder structure; keep only what the agent cannot see, plus the test command | Item 6 and the checklist now keep the map to what cannot be read from the code |
| The orchestrator role | Review is non-delegable; only changes fully covered by a deterministic gate merge without a human read | On Anthropic's team, for trusted authors: docs and copy merge with no human reviewer once automated review and security checks are green; one reviewer for ordinary changes; two for the riskiest; the author does not pick the tier | Added as a second school with its routing condition, not blended into the default |
| "Sandbox the agent itself" | "permissive flags become safe inside it" | The machine is disposable, what leaves it is not | "safer", with the limit stated: scope the credentials |
| "Protect the gate itself" | Marked "our inference" | CODEOWNERS for every file that decides what passes; edit deny rules on tests, hooks, settings and the check script | Now cites the article |
| (absent) | Nothing on instruction pruning by model, the take-it-back test, deny-rule traps, stop-hook exit codes, capped reviewers, or what cloud threads load | The bulk of the article | New section, "Setting up for long unattended runs": the handover table, eleven decisions and traps, and a link out for syntax |

Other places:

- `creating-skills` taught "maintain rules by correction: 'never do that again'" with no expiry, and had no rule about wording or enforcement. House Style rule 21 now says: plain sentence with the reason and scope, no capitals for force, a hard limit ships with something that runs, corrective rules are re-tested at each model change. The checklist gained four matching items, and "Workflows have clear steps" became "real procedures have numbered steps; judgment work states the goal".
- `ai-experience-design` passed on Apple's "all-caps DO NOT" prompting advice without scope. It is now labelled as advice for the on-device model, with the article's opposite guidance for Claude beside it.
- Left alone: `creating-skills/references/skill-creator/references/output-patterns.md` shows "ALWAYS use this exact template structure" as an example. It is a vendored Anthropic file, and the reference that links it already says House Style overrides it.

The fold follows the ops guide: decisions and traps are encoded, settings syntax is linked out, and the section says it was read and not run. Eight quotes were checked with `verify_quotes.py`. No description changed, so no routing probes were needed; `find_skill.py` ranks the new section first for "set up claude code deny rules and a stop hook".

## 3. This repository's own setup

Against the ten points in the article's closing prompt. This repository is unusual in two ways that matter here: it holds skills, not an application, and its agents are started by Superconductor, not from a terminal in the repo root.

| # | Point | Here | Status |
|---|---|---|---|
| 1 | Instructions hold only what the code does not show, plus the test command; no capitals; rules say why | `AGENTS.md` is 50 lines, no folder tour, no capitals. Its 15-line check list is now one command | Good. One line to test (below) |
| 2 | Auto mode; old allow rules removed | In the owner's own settings | Not checkable from here |
| 3 | Deny rules for what cannot be undone | No `.claude/settings.json`. No secrets in ignored files (only `.venv/`) | Missing. A snippet is below; see the caveat |
| 4 | Sandbox | The owner's machine | Not checkable from here |
| 5 | Cloud environment with limited network and scoped secrets | Superconductor's workspace plays this part. The gate needs python3, node and ripgrep and installs its Python packages into `.venv/` | Works: the gate passes in a fresh clone |
| 6 | Acceptance tests, a verify skill, a check script | `scripts/check.sh` added. "Running the project" for a skill means using it on a task, so the with/without evals are this repo's verify step; ten skills have them | Check script done; evals cost money and stay manual |
| 7 | Stop hook that runs the check script | None | Missing; see the caveat |
| 8 | CI runs the check script on every PR; CODEOWNERS; protected default branch | CI ran a hand-kept list, now runs the gate. `main` is unprotected and there are no rulesets. No CODEOWNERS | CI done. Branch protection is the owner's to set |
| 9 | A fresh reviewer and a short `REVIEW.md` | Superconductor's QA checks are the fresh reviewer. No `REVIEW.md` | Missing |
| 10 | Project instructions say what done means and what is off limits | Tickets carry the task; `AGENTS.md` now carries the one command that defines done | Good |

**The three riskiest gaps.**

1. **`main` is unprotected, and merging publishes.** `npx skills add KevinGutowski/Skills` and the Codex installer read `main`, so a merged PR reaches every later install with nothing in between. GitHub reports `protected: false` and no rulesets. The last twelve PRs were merged by the owner with CI green and no GitHub review, which is fine for a solo repository, but nothing would stop an agent session with a write token from merging a red PR or pushing to `main`. Require a pull request and three CI jobs by name (`validate`, `oldest-python`, `setup-commands`), with no bypass for admins. Leave `browser-tests` running but not required (item 3 under "Open" says why). The repository is public, so this is free.
2. **Operational skills guard irreversible actions with sentences.** Section 1, pattern 2. The token read, the self-attested write flag, the database helper with no dry run, and the unpinned `npx` installs are the ones to do first.
3. **Checks that nothing runs.** Five browser tests are still outside every gate (`design-craft` gridlines and optical-nudge, `ui-fx` hold-to-confirm and snippet-checks, `web-design` stagger-check). The sixth, `make-font`'s suite, was in no gate and skips itself when its libraries are missing; the first time it ran on Python 3.11 it failed to import. `scripts/test_check_sh.py` now fails when a new check file is added and no gate runs it, and lists these five by name so they cannot be forgotten.

**The caveat on deny rules and hooks.** The article says Claude Code reads a repository's `.claude/settings.json` only from the folder the session starts in, and that cloud project threads do not load it at all. Sessions that Superconductor starts for this repository begin one folder above it (this one began in `/workspace`, with the repo at `/workspace/Skills`). By the article's rule, deny rules and a stop hook committed here would not load in those sessions. That was not tested. It is the reason this pass put the effort into the gate and CI, which every route shares, and left the settings file as a proposal:

```json
{
  "permissions": {
    "deny": [
      "Bash(git * --hard*)",
      "Bash(git checkout -- *)",
      "Bash(git stash drop *)",
      "Bash(git clean *)",
      "Bash(git restore *)",
      "Bash(gh pr merge *)",
      "Bash(gh api *merge*)",
      "Bash(security find-generic-password*)",
      "Bash(npx motion-ai*)"
    ]
  }
}
```

The first seven are the article's own list. The last two are this repository's: the command that prints the Superconductor token, and the installer that deletes the `motion` skill folder. Syntax is as printed in the article and was not run here. A shell rule matches the text of the command only, so each has spellings it misses. Worth adding if you also run Claude Code from the repository root; check it with `/permissions` in a new session before committing.

**One instruction to test.** `AGENTS.md` says "There is always something useful here; 'no skill covers this' is not a result." It was earned by a real miss and is backed by trials (`docs/lookup-trials-2026-12.md`), but every trial scenario is one the library does cover. An absolute like this is what the article predicts a current model will over-apply: asked about something the library does not cover, an agent may stretch three weak matches into "things to leverage". Add one negative-control scenario to the lookup trials before changing the wording.

**A `REVIEW.md` to start from**, if QA checks or a Claude reviewer can be pointed at one. It follows the article's shape:

```markdown
# Review instructions

Failure in this repo means an installed skill tells an agent to do something wrong or unsafe on
someone else's machine or account. That is always Important.

- A claim about what a tool, browser or API does needs the command that was run, or a file and line.
- A new rule about sending, deleting, credentials or third-party code needs something that enforces it.
- If a defect is part of a pattern, say so, so every case gets fixed.
- When a description changes, check that routing probes were added and run.
- Skip anything `scripts/check.sh` already checks.
- Wording and style are a Nit. Report five of those at most.
```

## Fixed in this pass

Setup:

- `scripts/check.sh`: one gate with 16 checks (the validators and every test that needs no browser), about 40 seconds. It runs every check, prints the output of the ones that fail, lists them, and exits 1. A missing tool counts as a failure. CI's `validate` job runs it.
- The gate's Python packages are pinned in `scripts/check-requirements.txt`, which CI installs from and `check.sh` uses when it has to install into `.venv/`. This audit faults skills for unpinned installs, so the gate does not make one.
- The whitespace check compares something in every setting: in CI, the commit with its first parent (the checkout fetches two commits for this); locally, the branch since `origin/main` plus uncommitted changes and new files. `git diff --check HEAD` compared nothing in a fresh CI checkout and skipped new files.
- CI job `oldest-python` compiles `make-font`'s scripts on Python 3.9, the oldest version a skill promises. It compiles; it does not run the tests, because the pinned packages need 3.10 or later.
- `AGENTS.md`, `README.md`, `docs/agent-quickstart.md`, `docs/skill-library-ops.md` and the authoring checklist point at the gate. Their five lists had drifted: the one in `AGENTS.md` left out the `superconductor` and `frontend-design` suites that CI ran.
- `scripts/test_check_sh.py`: every tracked validator, Python test directory and Node check is named by the gate or the workflow, or sits in a list of five with its reason. The list can only shrink. Commented-out lines do not count as run, and the pins are checked.
- `make-font`: tests are in the gate (66 cases, with fontTools, numpy and pillow installed), and `font_book.py` no longer uses syntax that needs Python 3.12.

Skills (22 touched, no descriptions changed):

- `working-with-ai`: the fold and the four reconciliations in section 2.
- `creating-skills`: rule 21, the checklist items, `/doctor prompt-audit` in the tools line.
- Shouting removed: `web-design`, `design-craft`, `research-cataloging`, `x-post-reader`.
- Safety sentence added or promoted: `superconductor`, `building-in-public`, `browser-verification`, `people-management`, `route-planning`.
- Scope or reason carried into the body: `ai-experience-design`, `apple-design`, `design-craft`, `design-prototyping`, `devtools`, `interface-review`, `make-font`, `motion`, `swiftui`, `taste-canvas`, `uikit`, `working-with-ai`.
- Dead history removed: `web-design`, `x-post-reader`, `ux-writing`.

Two bodies (`design-craft`, `ai-experience-design`) sit within a few tokens of the 5k budget; the edits there were trimmed to fit, and a duplicated "quote sparingly" sentence was cut from `design-craft` to make room.

## Open, in priority order

1. **Protect `main`** (owner; steps below).
2. **Give the irreversible rules something that runs.** In order: `superconductor` (drop the flag from copyable examples; have `run-qa-check` look for a running check first), `research-cataloging` (dry-run default in `nocodb_helper.py`; a wrapper that refuses to overwrite an original; a cost-and-consent line before the first transcription chunk), `taste-canvas` (font-file check in preflight; refuse a non-local target under `--no-sandbox`), `faux-ui` (`contact-sheet.mjs` refuses a non-loopback host and an existing `--out` without a flag), `browser-verification` (`--allowed-domains` from the target by default).
3. **Pin or gate the `npx` installs** in `taste-canvas`, `faux-ui`, `interface-review` and `react`: ask first, and compare the installed commit with the one that was read. `motion`'s pinned `npx motionscore` is the pattern. CI's `browser-tests` job has the same gap: it installs the newest `playwright` on every run. On 2026-12-19 that was 1.66.1, released two days earlier, whose WebKit build animates the CSS `d` property; the `svg-css-check` sentence saying it does not failed this PR, which had not touched it. Recommendation: leave it unpinned and do not make `browser-tests` a required check. A pin has to be raised by hand, and noticing browser changes is what these fixtures are for. Unpinned and required with no bypass is the combination to avoid: a Playwright release could then block every merge until the doc is corrected.
4. **Wire the five browser checks into the `browser-tests` job** and empty the list in `scripts/test_check_sh.py`. When a second skill states a Python floor, add its scripts to the `oldest-python` job.
5. **Ship scripts for `x-post-reader` and `route-planning`**, then cut the bodies to the judgment that is left.
6. **Finish the scope-and-reason pass** on the open R7 rows in the verdict table. `write-clear-prose` and `rails` need a decision, not only wording: what "fingerprint level" means, and whether the default school follows the codebase.
7. **Re-run the old patches on the current model** before cutting them: `ux-writing` error-message "Non-negotiables", `faux-ui` "Faults that come back every round", `write-clear-prose` voice matching (which has no eval), `web-design` "Most agent reviews start at step 8".
8. **One inventory pass:** opening source counts, file counts, rule-number references, and relationship sections that describe a neighbour's contents.
9. **Check the `user-onboarding` quote** against *Writing Is Designing*, ch. 5.
10. **Add a negative control to the lookup trials.**

## For the owner to do

These need your machine, your account, or a decision.

- **GitHub:** Settings → Rules → new branch ruleset for `main`: require a pull request, require status checks `validate`, `oldest-python` and `setup-commands` (pin them to GitHub Actions; `browser-tests` stays unrequired, as above), require branches to be up to date, no bypass. Then open a PR with a failing check and confirm it cannot merge. Skip required reviews while you work alone. All four jobs passed on this PR's second run (2026-12-19).
  The same ruleset as a file, for the API or for Settings → Rules → Rulesets → New ruleset → Import a ruleset. Written from GitHub's ruleset format and not run: this session's token cannot change repository settings. `15368` is the GitHub Actions app, read from this PR's check runs. Save it as `main-ruleset.json`, then run `gh api -X POST repos/KevinGutowski/Skills/rulesets --input main-ruleset.json` with your own login.

  ```json
  {
    "name": "Protect main",
    "target": "branch",
    "enforcement": "active",
    "conditions": {
      "ref_name": {
        "include": [
          "~DEFAULT_BRANCH"
        ],
        "exclude": []
      }
    },
    "bypass_actors": [],
    "rules": [
      {
        "type": "deletion"
      },
      {
        "type": "non_fast_forward"
      },
      {
        "type": "pull_request",
        "parameters": {
          "required_approving_review_count": 0,
          "dismiss_stale_reviews_on_push": false,
          "require_code_owner_review": false,
          "require_last_push_approval": false,
          "required_review_thread_resolution": false
        }
      },
      {
        "type": "required_status_checks",
        "parameters": {
          "strict_required_status_checks_policy": true,
          "required_status_checks": [
            {
              "context": "validate",
              "integration_id": 15368
            },
            {
              "context": "oldest-python",
              "integration_id": 15368
            },
            {
              "context": "setup-commands",
              "integration_id": 15368
            }
          ]
        }
      }
    ]
  }
  ```
- **On a machine where the skills are installed:** run `/doctor prompt-audit` and compare its proposals with the verdict table. It measures against the model you run; this audit could not. Re-run it at each model change.
- **`/permissions`:** remove allow rules you no longer need; a specific one such as `Bash(git push *)` skips the classifier and also matches a force push.
- **Decide** whether to commit the deny rules above, and whether a `REVIEW.md` is worth having given how Superconductor's QA checks are configured.

## What was not checked

- **`/doctor prompt-audit` and `/skill-doctor`.** Both need installed skills and usage history. This audit is a read against the article's rubric by a current model, which is the same idea with less evidence.
- **Behaviour.** No skill was run with and without a change. Every "over-applies" in this document is a prediction. Where a finding says to cut an old patch, the with/without eval is the test.
- **CI, for the record, was checked.** The PR's first run (2026-12-19) failed two jobs: `oldest-python`, because GitHub offers no Python 3.9 for the Ubuntu 26.04 image (it now runs on `ubuntu-24.04`), and `browser-tests`, on one WebKit check (item 3 under "Open"). The second run passed all four jobs.
- **The five browser tests.** Chromium did not start in this sandbox, so whether they pass today is unknown.
- **Whether repo-level settings load in Superconductor sessions.** Inferred from the article's rule and this session's start folder.
- **Classic branch protection details.** The branch API reports `protected: false`; the detailed endpoint was not readable with this session's token.
- **References.** The readers read every `SKILL.md` in full and the busiest references of seven routers. About 700 reference files were covered only by the mechanical scan.
- **The Claude Code facts folded into `working-with-ai`.** Read in the article, not run.

## Appendix: remaining findings by category

Reported by the readers with quotes matched against the files; not re-verified line by line. Skills already covered by the verdict table's "Open" column are not repeated unless there is a second finding worth keeping.

**R8, irreversible and guarded by prose**

- `design-systems`: "never overwrite an existing DESIGN.md silently" has the prohibition in the body and the action (offer refresh, overwrite, or merge) only in a reference.
- `ui-fx`: "do not lift a paid kit's code or assets" could be made checkable by requiring a source URL and licence for every file copied in.
- `make-font`: put reference fonts outside any repository, or write a `.gitignore` for them, in step 1.
- `user-research`: add a fill-in consent block to the plan and field-guide templates.
- `logo-design`: every hand-off of candidate marks states "similarity check: run with <tool>" or "not run".
- `write-clear-prose`: a small script can report the longest word run shared by a draft and the fetched samples.
- `interface-review`: a ten-line wrapper that exits non-zero when the scanner is not a project dependency.

**R6, tool-checkable**

- `swiftui`: ship the soft-deprecated spellings as a ripgrep pattern file with fixtures, run on added lines only.
- `frontend-design`: ship the catalog's own regex rows (invented metric, filler copy, external image, raw hex, kicker labels) as a local sweep, run after the model's own look.
- `web-design` (web-animation-design): add `scale(0)`, `ease-in` and `transform-origin: center` to the sweep with fixtures, and point the "Flag on sight" list at it.
- `react` and `dhh`: one sentence each: check what the project's linter already covers before reviewing by hand, and name the rule to turn on instead of listing instances.
- `user-onboarding`: split the rule list under two subheads so the staleness note does not depend on rule numbers.
- `browser-verification`: a hook that rejects a browser command without `--session` could reuse the test's exemption list.
- `ui-fx`: point the reduced-motion and five-second checks at `browser-verification/scripts/motion-probe.js`.
- The pinned-effect precedence between `ui-fx` and `frontend-design` is restated in four files and the copies already differ.

**R5, old-mistake patches**

- `ui-fx`: five quoted phrasings after "naming an effect is not a request to build it" read as patches for one eval failure; one sentence with the reason would cover wordings not on the list.
- `frontend-design`: "Do not stop at a mood board, design critique, or code sketch" collides with the skill's own steps that pause for the user.
- `uikit`: "Rules here say how to build; they are not a list of tests to write" and "close simulators you started" come from benchmark incidents and belong in the live-lists reference.
- `data-viz` (chart-selection): "Avoid meta-copy like 'This chart is here because...'" patches one past output.
- `route-planning`: "north-end addresses" is one past route's geography stated as a general rule.
- `user-research`: "do not import its 'Speed first, aesthetics second' line" introduces a phrase only to forbid it.
- `design-org-influence`: a note about one garbled caption, by video ID, about a number the body does not contain.

**R7, rules without a reason or scope**

- `frontend-design`: "Self-inspection stops after two rounds" leaves a single component with no reviewer and no way to keep fixing; "in a dev-only brief, never in shipped source" names no location.
- `design-systems`: "the writer never grades its own work" is stated for four references and applies to two.
- `logo-design`: "Never pure black or white" is a final-palette rule sitting in the sketch phase, one row above "15 marks, black and white only".
- `user-research`: "don't blend mid-study" has no reason in the body or the references.
- `building-in-public`: "Fake what can be faked" means mechanisms, per its reference; next to pre-selling it can be read as claims.
- `personal-growth`: say which program "Full Time You" is and that the model should not add exercises recalled from the paid course.
- `photographic-lighting`: "establish these five from the request or the image; ask only for a missing one that would change the answer".
- `rails` (dhh-style): "Converting existing code" has no trigger, so an ordinary review of a non-vanilla app can recommend replacing Sidekiq.

**R1, stale descriptions**

- `motion`: move the 35-line setup block to its own file and point `test_mcp_setup.py` at it; drop the vendoring changelog that `docs/motion-ai-kit-sync-2026-12.md` already holds.
- `research-cataloging`: the router names agent manifest files five times; they have no task content.
- `x-post-reader`: the mirror-health paragraph restates the probe table.
- `react`: "70 rule IDs" and "six upstream workflow skills" are undated counts.
- `graphics-fundamentals`: "WCAG 2 stays the legal standard" drops the hedge its reference has.
- `rails` (dhh-style): the stack table says SQLite; the same file says they launched on MySQL.
- `design-craft`: eleven headings carry third-party URL paths with no retrieval date, and `sources.md` has no entry for the primary source.

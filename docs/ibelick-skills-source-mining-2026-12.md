# ibelick/skills — source mining, 2026-12

Source: https://github.com/ibelick/skills (Julien Thibeaut; "Making things with agents"; browsable at https://www.ui-skills.com/skills/ibelick), cloned at `aa3806d` (2026-12-04), MIT. Fourteen skills under `skills/`, plus a Claude plugin manifest and an opencode config.

Ticket: "Audit this skills repo and extract the useful skills and information from it. extract-taste in particular seemed interesting as a skill."

Screened under External Skill Intake in `docs/skill-library-ops.md`. Everything folded is paraphrased. Nothing upstream (skill text, scripts, the canvas runtime, the session-reels code) was vendored. Upstream's `extract-taste` tooling was run here; nothing else was.

## Manifest and coverage

| # | Skill | Read | Density | Decision |
| --- | --- | --- | --- | --- |
| 1 | `extract-taste` | SKILL.md, `measure.mjs`, `canvas/index.html` in full; `canvas/canvas.js` head plus a grep for network, storage and eval calls. **Run here** (below). | **High** | New skill `taste-canvas`. |
| 2 | `photographing-software` | SKILL.md in full | **High** | → `faux-ui` (device-shots-and-films). |
| 3 | `filming-software` | SKILL.md in full | **High** | → `faux-ui` (device-shots-and-films). |
| 4 | `device-frames` | SKILL.md in full | Medium (method), low (geometry tables: fast-moving, linked out) | → `faux-ui` (device-shots-and-films). |
| 5 | `create-design-md` | SKILL.md in full; `@google/design.md` v0.4.0 CLI run in a scratch dir | **High** | → `design-systems` (field-notes, DESIGN.md repo vs URL mode) + routing row in system-from-shipped-ui. |
| 6 | `improve-ui` | SKILL.md, `references/plan-template.md`, `agents/openai.yaml` | Medium-high | → `interface-review` SKILL.md (three proofs for consistency findings, falsify before reporting, handoff plans). |
| 7 | `create-canvas` | SKILL.md in full | Medium | → `design-prototyping` (methods, comparison canvas). |
| 8 | `component-canvas` | SKILL.md in full | Medium | → `design-prototyping` (methods, comparison canvas). |
| 9 | `session-reels` | SKILL.md; `review.ts`, `reel.ts`, `serve.ts`, `redact.ts` (head) read | Low for this library, one high-value pattern | Review-code export gate → `devtools` (cli-for-humans-and-agents). The rest skipped. |
| 10 | `baseline-ui` | SKILL.md | Low | Covered by `interface-review` (code-pass-checklist) and `frontend-design` (anti-slop). Two conflicts, not imported (below). |
| 11 | `fixing-accessibility` | SKILL.md | Low | Covered by `web-design` (web-accessibility) and the code-pass checklist. |
| 12 | `fixing-motion-performance` | SKILL.md | Low | Covered by `web-design` (animation-performance, web-performance). |
| 13 | `fixing-metadata` | SKILL.md | Medium, no owner | **Parked** (below). |
| 14 | `ui-skills-root` | SKILL.md | Low | Skipped: a router over the `ui-skills` CLI; `scripts/find_skill.py` does that job here. "Prefer one skill, never more than three" matches "keep bundles small". |

Repo files not about a skill (`README.md`, `assets/cover.png`, `.claude-plugin/*.json`, `opencode.json`, `LICENSE`) were read; nothing to fold.

## What was run (2026-12-04)

Playwright 1.49.1's Chromium (build 1148) through a `--no-sandbox` wrapper, because the container runs as root and `measure.mjs` does not pass the flag. Results and the blind spots they exposed are recorded once, in `taste-canvas/references/sources.md`. The one upstream defect: the URL digest is taken right after the hover shots, so a button's hover colour was tallied as its fill and its resting colour was missing. Not reported upstream from here.

Also checked: upstream's cap-height rule (font size ≈ cap height ÷ 0.7, ÷ 0.66 for wide faces) against six local sans faces with fontTools. Ratios ran 0.688-0.739, and the one wide geometric was the highest, so the "wide" clause was not carried over.

## Fold map

- **NEW `taste-canvas`**: SKILL.md (router, two-schools position, workflow, building with a taste, tooling), `references/measuring.md`, `references/pieces-and-checks.md`, sources, coverage gaps, three eval cases (not run). Named for its artifact so it does not collide with upstream's `extract-taste` if both are installed.
  - Cross-links: `working-with-ai` SKILL.md boundary line and reference-to-build-prompt relationship line; `creating-skills` (converting-visual-references-to-skills) routing line; `design-systems` field-notes (third-party seeding paragraph).
  - Registry: README row and bundle, audit row, smoke prompt S48, routing fixture `docs/taste-canvas-routing-probes-2026-12.md`.
- **`faux-ui`**: NEW `references/device-shots-and-films.md`; one table row and one boundary exception in SKILL.md; description now names device frame, photo and product film (trimmed to 446 characters by dropping "feature card" and "product walkthrough" from the trigger list; both remain in the body); sources and coverage gaps.
- **`design-systems`**: field-notes subsection "Writing a DESIGN.md from evidence: repo mode vs URL mode"; routing row; sources.
- **`interface-review`**: one paragraph under evidence and severity; sources.
- **`design-prototyping`**: methods section "Comparison canvas — many items side by side", scoped against Kowalski's one-at-a-time picker; sources.
- **`devtools`**: one sub-bullet under "Bind approval to what was previewed"; sources.

## Conflicts, scoped not blended

- **Exact values vs portable values.** `extract-taste` records and reuses a source's exact values and protects only content. `working-with-ai` (reference-to-build-prompt) keeps relationships, not swatches, for third-party pages. `taste-canvas` routes by ownership: exact for the user's own or licensed work; a third party's canvas is a study, and the dial decides what changes before shipping.
- **Filming or photographing any public site without asking** (`photographing-software`, `filming-software`): scoped in `faux-ui` to the user's own or a client's product; a third party's screen stays private study.
- **`improve-ui` drops accessibility and caps findings at three; `interface-review` is holistic.** Recorded as a different school in interface-review's sources, not imported.
- **Picker vs canvas** (`design-prototyping`): Kowalski shows one variant at a time at full size because side-by-side thumbnails distort scale; the canvas is for coverage and naming. Both kept, each with its job.
- **`baseline-ui`: "never modify letter-spacing" and "never exceed 200ms for interaction feedback".** The first contradicts `frontend-design` and `web-design` (web-typography) tightening display type; the second is a motion value `web-design` owns. Neither imported.

## Parked

- **`fixing-metadata`**: no owner in this library for SEO and social cards (only `theme-color` and install metadata are covered). Rules worth keeping if an owner appears: `og:url` equals the canonical URL; Open Graph images use absolute URLs; check cards on a real URL, not localhost; never invent JSON-LD ratings, reviews or prices; staging and preview pages are `noindex`.
- **`session-reels` notes rules** (outcomes in 4-10 plain words naming what exists now, not process): a recap-writing rule with one source; park until a second source or a recap skill exists.
- **`device-frames` geometry tables**: device sizes, corner profiles and button positions for 2026 Apple hardware. Linked out to Apple's dimensional drawings rather than restated; re-read upstream if a frame recipe is ever needed in code.
- **find-by-need**: fork B suggested adding "canvas, pan and zoom canvas, component playground, variants side by side" to the stateful-prototype row. Not added: the intake rule wants an observed miss first.

## Routing probes

See `docs/taste-canvas-routing-probes-2026-12.md`. Two fresh descriptions-only judges, 2026-12-04:

- **Round 1: 13/14.** TC13 ("audit whether it is too close to the original") went to `taste-canvas` instead of `working-with-ai`: the new description says "in the style of", and `working-with-ai`'s description does not name the originality audit.
- **Fix:** the `taste-canvas` description now ends "Build prompt or originality audit → working-with-ai".
- **Round 2: 14/14**, including TC13 and the `faux-ui` targets TC10-TC11, with the `photographic-lighting` control TC12 intact.

## QA follow-up (2026-12-05)

A QA review of the first pass (score 3.6) listed five improvements. Read by kind rather than one at a time, they were four kinds of problem. Each kind got a fix that covers the class, not just the reported line.

| Kind | QA items | Fixed as a class by |
|---|---|---|
| **Eval cases written but never run.** 12 graders used `focus: output`, which the runner rejects; the third-party case had no fixture; graders could not see the files written. The same `focus: output` was in `ui-fx` (4 graders). | 1 | `scripts/check_eval_cases.py` checks every case against the runner's schema (tests in `scripts/test_check_eval_cases.py`, both in CI). All three cases rewritten: the output path is named in each prompt, `file_exists` graders were added, and judges read the file through `{source: file, path}`. The third-party case is hermetic: competitor HTML and the user's pricing page are inline, and "no browser" forces the fallback. The `ui-fx` graders were fixed. `docs/skill-library-ops.md` (output quality gate) now says a case nobody has loaded through the runner is unverified, and that the `files` focus gives paths, not contents. |
| **Instructions that do not match the instrument.** The checker counts only `- ` lines as rules; it passes a canvas that rendered nothing. | 2, 3 | SKILL.md shows the exact header. `taste-canvas/scripts/preflight.mjs` (20 tests, in CI) uses the checker's own rule parsing and fails on what the checker misses: a missing runtime or script tag, solo shots that do not cover every piece, and per-piece motion without reduced motion or controls without `:focus-visible`. Standalone format (declarative shadow DOM, no runtime) documented and verified in Chromium; the skill says to decide on the format before building. |
| **The shared copy differs from the working copy.** Source piece and licence. | 4 | Source piece is working-copy only. Preflight's default (shared) mode fails on it and `--local` checks that the file is ignored. Hand-over is its own step: remove Source, keep `canvas.js` with `canvas.LICENSE` (upstream MIT notice), re-run preflight, reopen. |
| **Unsafe default for public input.** `--no-sandbox` as root. | 5 | Public URLs: run Chromium as an ordinary user with the sandbox on (verified to work with no flag). `--no-sandbox` only for trusted local files in a disposable container or VM. |

**Out of scope, on purpose:**

- Fixing upstream's checker or its hover-fill leak. Upstream is untrusted and not vendored. Preflight covers the gaps from outside, and the leak stays a documented blind spot.
- A rendering check inside preflight. Preflight stays static and dependency-free; rendering is proved by upstream's `shot` plus the `--shots` count, and the eval graders check that the canvas opens as handed over.
- The skipped optional Python browser tests and the 51 reference-hygiene warnings. Both predate this work and are advisory.

**Evals, 2026-12-05.** Run through `claude plugin eval`, one run per arm, with upstream's files moved out of reach. Scores with the skill / without:

| Case | With | Without |
|---|---|---|
| Own page | 1.0 | 0.29 |
| Poster | 0.83 | 0.33 |
| Third-party study, then ship | 1.0 | 0.75 |

- All three with-skill canvases were standalone and passed preflight with no problems.
- The with-skill poster failure was real: its Signature piece redrew the poster, title and dates included. The cause was a conflict in the skill's own instructions ("Signature at full fidelity" against "no source words outside Source"). The Signature wording in SKILL.md and pieces-and-checks.md now says that fidelity means composition and marks, with new words. This change has not been re-run.
- An earlier run that day is discarded: its graders judged the wrong thing, and its agents could read upstream's files.
- One run per arm shows direction, not spread. See `taste-canvas/references/coverage-gaps.md`.

## QA follow-up, round 2 (2026-12-05)

The second review (3.6) found that the round-1 safeguards were weaker than their documentation. Seven items, three kinds:

| Kind | QA items | Fixed as a class by |
|---|---|---|
| **Checks that match text where they promise structure.** Preflight passed a commented-out `<script src="canvas.js">`, `shadowrootmode="opened"`, an unquoted `src=source.png` in the Application piece, a quoted source reference outside the Source piece, and `transition-duration`; it counted shots left from an earlier run. | 1, 2, 3 | `preflight.mjs` now parses the HTML into elements (comments apart, template contents in their template, attributes quoted or not) and checks the tree: a live script tag; per standalone piece, exactly one shadow root with a valid mode on an element that can host one (rules confirmed in Chromium); motion in shorthand, longhand, inline styles and scripts, read from the piece's own root; source references in any attribute, CSS or script, allowed only inside the Source piece and never in the handed-over folder, which may no longer hold the source file even when git-ignored; shots newer than `index.html`. Each QA reproduction is a test (24 tests). SKILL.md runs the gate into a new, empty folder every time. |
| **A lint that claims the runner's schema but checks presence.** A numeric `file_exists` path passed; `prompt.md` accepted `add_dirs`, which the runner rejects there. | 4, 7 | `check_eval_cases.py` now merges `case.yaml`, `prompt.md` and `graders/` as the runner does (read from the Claude Code 2.1.334 loader) and checks every field's type, range and allowed keys, `case.yaml` graders included. Cross-checked: all ten skills with evals load in the real runner at `--max-cost-usd 0` (no run, $0) with no errors, matching the lint. The duplicate repo-wide unit test is gone. `docs/skill-library-ops.md` separates the lint, the free load and a scored run, and says when `--allow-tools` is needed. |
| **Graders and workflow steps that trust a claim.** The third-party case could pass on an agent announcing changes the CSS never made; the main workflow prescribed the runtime and the upstream gate even where only standalone applies; Fonts and Type scale were required but undefined for a source with no lettering. | 5, 6 | New graders read the shipped pricing page: a regex for the signal orange and a judge given Northwind's exact values. In every case, "opens as handed over" now judges the canvas file, with a regex that fails on a Source piece and a trace grader for the runtime copy and the report. SKILL.md picks the format first and gives each check step a runtime branch and a standalone branch. A source without lettering gets `Fonts · none in the source, chosen for the application`, with the choice recorded under `Swaps`. |

**What the reruns found.** Three scored runs this round ($1.50 each).

- Stricter graders caught real defects:
  - the shipped pricing page named the competitor in a CSS comment. "Never bring in the source's name" now covers comments, class names and paths for someone else's work.
  - an over-strict reading of "the source's name appears nowhere" led an agent to leave the proprietary face unnamed. The rule now covers pieces only, and the header keeps provenance and the face name.
- They also exposed grader bugs of one kind: a judge focused on a file sees only that file, so two graders that compared against source values they did not list failed correct work. A third grader contradicted the dial by requiring the type to move. All three were corrected, and the lesson is in `docs/skill-library-ops.md`.
- Final scores and caveats are in `taste-canvas/references/coverage-gaps.md`. The poster's Signature fix held: its Signature now carries a new title and dates in the poster's composition.

**Out of scope, on purpose:**

- A browser render inside preflight. It stays static and dependency-free, and the gate's fresh shots plus opening the page prove rendering.
- Checking that a reduced-motion rule actually stops the motion. It is checked as present, as upstream's gate does.
- Re-running after the last face-name wording change. That wording is recorded as not re-run.

## QA follow-up, round 3 (2026-12-05)

Four items. Every one was a place where a static re-implementation (preflight standing in for the browser, the lint standing in for the runner) diverged from the real thing at an edge. Mirroring each edge in turn would only move the next gap, so the two tools now relate to their authorities in two different ways:

- **Preflight stops imitating the browser and accepts only the documented forms.** It is stricter than a browser on purpose. The runtime tag must be exactly `<script src="canvas.js"></script>`; `type`, `nomodule` and `async` are flagged, and a module script is blocked from `file://` anyway. A standalone root must be exactly `shadowrootmode="open"`, so `" open "`, `OPEN` and `closed` are flagged, and "closed" is dropped from the docs. Any script that animates must check `prefers-reduced-motion` itself, because a CSS media rule does not stop a script. That covers a piece's own script, a `taste.setup` callback attributed to its piece id, and any other page script. Upstream's template passes, since its `reveal` callback already checks. (Items 1, 2)
- **The lint keeps mirroring the runner, with the runner as the authority.** Discovery now matches the runner's walk:
  - any depth under `evals/`, the folder itself included;
  - the runner's skip list.

  An empty frontmatter block is accepted, and a numeric `execution.prompt` is a field error, not a crash. Each case is a parity test, confirmed against Claude Code 2.1.334 at `--max-cost-usd 0`. (Item 3)
- **Tests say what they check.** Preflight's tests are named for what they flag, and the file states that nothing in it renders. Both test files now remove their temporary folders; 259 left by earlier runs were deleted. (Item 4)

**Out of scope, on purpose:**

- **A browser job that renders canvases in CI (item 1).** No canvas lives in this repo: they are built in users' projects. Testing the runtime format in CI would mean vendoring upstream's `canvas.js`, which the intake rules forbid. The only gain would be over a static check that now rejects the forms that rendered blank. Rendering stays where SKILL.md puts it: the gate's fresh shots and opening the page.
- **A browser fixture that opens with reduced motion on (item 2).** Same reason. The static rule now catches the reproduced callback.
- **Runtime format in the evals.** Every with-skill eval run built standalone, because upstream's tooling is not installed in the eval sandbox. Installing it there is new material; the gap is recorded in coverage-gaps.

**Round 4 (2026-12-05), simplified rather than extended.** Three findings, all in tooling that claimed more than it could establish:

- **Eval lint narrowed.** It checks case discovery, prompt keys, grader types and their keys, `focus`/`target`, and that a prompt and graders exist. Its own value-type and range checks (about 90 lines) are removed. PyYAML's YAML 1.1 read `tags: [on]` as a boolean, which the runner accepts as a string, so value types are now left to the runner's free load. Malformed input such as `type: [llm]` is reported, not crashed on.
- **Preflight's script check is advisory.** Each script and each `taste.setup` callback is read on its own, so a check in an unrelated script no longer masks one. A timer that only resets a label is a warning, not a handover blocker. Reading scripts inside runtime templates was removed: the runtime drops those scripts, so the test that relied on it is gone. SKILL.md step 5 adds a reduced-motion look in the browser, the only place motion can be verified.
- **Graders match preflight's documented forms.** They accept the exact script tag and `shadowrootmode="open"` only, and say that rendering is not part of a markup grade. The third-party canvas grader allows source and font names in the provenance header.

No eval was re-run: the graders' change narrows what they accept to what preflight already enforces.

**Round 5 (2026-12-05).**

- **Preflight CSS motion is advisory too.** A `transition: … 0s` blocked a valid handover, so CSS motion now gets a warning like scripts do, and the browser pass decides.
- **Grader-name uniqueness removed from the lint.** It compared names after PyYAML parsing, so `on` and `yes` both became `True`; uniqueness is left to the runner.
- **SKILL.md says what to do without a browser.** Run the static checks, and report the screenshot, reduced-motion pass, comparison and reopening as unverified.


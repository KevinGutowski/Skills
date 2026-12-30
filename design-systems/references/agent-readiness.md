# Is the design system ready for coding agents?

This workflow adapts [Noé Chagué’s grounded-design-system](https://github.com/noemuch/skills/tree/5033e35/skills/grounded-design-system). Can an agent find what to use? What stops it breaking a rule? Where does it report a missing capability? This is a workflow for using an established system. For coverage of legacy screens before migration, use [migration readiness](system-from-shipped-ui.md#readiness-audits-before-any-migration).

Pick the requested action. **Audit** reports evidence. **Setup** changes the agreed part of the system. **Gap** records a need without implementing it. **Test** checks one decision from written context alone. For an open-ended readiness request, start with the audit.

## Audit the design system for AI readiness

**Scope before scoring.** Record the revision, UI paths, stack, supported themes and audience. If the root has no UI source, locate it first. Confirm intent before auditing an archived project. In a monorepo, report different answers for the app and package separately.

- **Contributors** edit the system. Read the root and nested instructions and the rules matching the source directory.
- **Consumers** build screens. Check what reaches the app through its own instructions and the installed package’s README, types, comments and public examples. A rule in the library checkout can be invisible downstream. When the shipped artifact is unavailable, distinguish intended packaging from verified contents.

Keep the audit read-only. Return the report in the conversation or, when requested, in `design-system-audit.md`. Leave code, config, issues and the gap log untouched. Skip probes that need installs, builds or writes. Record what would settle them.

Inventory the same source paths across probes. Separate generated output, dependencies, tests and stories from product use. Read stories for catalog evidence. Check [token sources and counts](token-mapping.md#inventory-before-counting) and follow imports through aliases and re-exports. Record search scope and counting units. If you use a scanner, verify hits against the files and record corrections. See [upstream scripts and observed limits](sources.md#agent-readiness). A repeated class list, a raw element or two wrappers of the same primitive warrant reading call sites before deciding they serve the same intent.

Use one row per area and audience. The phase column points to the repair below.

| Area | Question | Phase | Evidence to inspect |
| --- | --- | --- | --- |
| 1. Entry point | Use | Catalog | Trace the actual route from agent instructions or installed docs to public imports and examples. |
| 2. Scope | Use | Catalog | Do the UI rules load on the paths where the agent works? Check for conflicting copies. |
| 3. Rule wording | Limits | Catalog | Can a reviewer identify a violation and the correction from the condition and example? |
| 4. Design language | Use | Catalog | Check the purpose and value of semantic tokens across the themes the product ships. |
| 5. Token layer | Use | Enforcement | Trace component reads through semantic names to their authoritative definitions. |
| 6. Hardcoded values | Limits | Enforcement | Read actual uses, including palette steps and arbitrary values, against approved exceptions. |
| 7. Catalog | Use | Catalog | Compare public components and patterns with searchable entries, usage boundaries and status. |
| 8. Registry drift | Limits | Enforcement | Can a missing entry or stale committed output slip through regeneration? |
| 9. Lint and types | Limits | Enforcement | Check effective rules, prop constraints and diagnostics on the affected paths. |
| 10. Exceptions | Limits | Enforcement | Trace suppressions to reasons and check whether the exception is still needed. |
| 11. Hooks | Limits | Enforcement | Inspect shared safeguards against edits to generated files and skipped checks. Distinguish local hooks from shared protections. |
| 12. Gap logging | Gaps | Gap loop | Follow the reporting instruction to a maintained index and a real entry. |
| 13. Merge gate | Limits | Enforcement | Trace a design check from the PR trigger through a failing result to a required check on the target branch. |
| 14. Change discipline | Limits | Gap loop | Compare the declared change and affected consumers with the review evidence and changelog. |
| 15. Consistency | Use | Catalog then enforcement | Compare implementations of one intent. Find the canonical form or the rule for choosing among alternatives. |

For each row cite `path:line` or a command and its observed output. Assign a finding and the corresponding next step.

| Finding | What the evidence shows | Response |
| --- | --- | --- |
| `answered` | Current, reachable guidance agrees with use. For enforcement, the check demonstrably blocks the violation. | Keep it. |
| `missing` | No decision or rule found in the searched scope. An empty rule set also goes here. | Put the open choice to its owner. |
| `disconnected` | A decision exists elsewhere, such as a design comment the consumer cannot access. | Bring it to the reader’s entry point. |
| `stale` | A superseded example or outdated generated copy leads readers away from the current source. | Correct it or mark the replacement and guard regeneration. |
| `violated` | Code bypasses a reachable rule. For enforcement areas, the rule exists but lives in prose alone or the check is off, advisory or disconnected from the gate. | Fix the bypass or enforcement. |
| `not determined` | Evidence requires unavailable access, a build, a render or another unrun probe. | Name the missing evidence and how to get it. |

Report capability separately by question. Count areas at each level, from `silent` (no reachable answer) through `guesses` (guidance alone), `obeys` (a wrong choice is blocked) and `tells you` (gaps are flagged and recorded). Leave unsupported levels unknown. For example, a workflow file proves a job is configured. Without evidence that failure blocks merge, the merge gate remains `not determined`. A single overall grade would hide that difference.

Lead with the highest-impact gaps, then give the rows, open team decisions and deferred items. Chagué suggests three to five priorities when available. Rank by frequency (one screen, one component family, routine UI work) × cost (obvious, caught in review, ships unnoticed), each 1–3. Show both judgments, affected files and the proposed phase.

## Set up agent guidance and enforcement

Start from a current audit. If one is missing, report the baseline first. Propose the earliest unresolved phase unless the user specified one. Confirm scope and team choices such as token names, ownership and exceptions before changing policy. Keep working equivalents and leave unresolved decisions open.

Work one phase at a time. List the files, their purpose and the checks to run. Wait for explicit approval of the plan before writing. For each existing file, show the proposed unified diff and get approval before applying it. List exact install commands in the plan and get separate approval before installing dependencies.

Run the relevant checks and decision tests below, update the findings with evidence and report what changed, what stayed and what remains unverified. Wait for approval before starting the next phase.

1. **Catalog.** Route from a short shared entry point such as `AGENTS.md` to the catalog query, public imports, [DESIGN.md](field-notes.md#writing-a-designmd-from-evidence-repo-mode-vs-url-mode), gap channel and validation commands. Scope internals to the package. Verify loading in the tools in use. Start with [one family’s metadata](component-docs.md#make-the-entry-queryable) and ask the team which duplicate is canonical. Test catalog and token choices.
2. **Enforcement.** Put costly, mechanical mistakes into the existing types, lint or tests. Keep judgment and rationale with examples. Start with a check that blocks merge. Prove it with a failing and a valid case per [Checks that count](system-from-shipped-ui.md#checks-that-count). Report existing debt and narrow initial coverage explicitly. Test enforcement and CI decisions.
3. **Gap loop.** Agree on an owner, index and exception policy, link them from the places agents encounter gaps and set the evidence expected for changes. Test a missing capability and the change workflow.

For a catalog check, compare the public inventory with metadata **before** regenerating. A generator that reads existing entries alone can reproduce an incomplete catalog perfectly. Compare regenerated and committed outputs including missing and extra files. For tokens, check required keys, resolvable aliases and agreed role relationships in each supported theme. A declared pair still needs a render to establish actual contrast.

For a lint message, give the valid alternative and the fallback. For example, “Import icons from `@team/icons`. If the glyph is absent, record its purpose and screen in `GAPS.md`.” Scope wrapper restrictions to consumers where the team requires wrappers. A raw native button can be legitimate. Review the reason and linked gap where required. Avoid forcing a clickable div just to silence lint.

## Log a gap

1. Name the capability and screen. Separate a preference from a missing behavior. Search the catalog, public props, index and accessible issues by intent. If the API exists, point to it. Fixing its discoverability may be the real task.
2. Classify the problem as `missing`, `disconnected`, `stale` or `violated`. Reuse an existing record. For a new one, draft the need, affected path, current limitation, evidence and open decision. Use the team’s index and label. Post or comment externally only with authorization. Without tracker access, mark the draft or authorized local entry as unfiled.
3. Keep one index entry per capability, for example `- Invoice list needs a date range across billing periods (#82)`. Link any missing catalog entry. Report what was actually recorded and where. Leave blocked work explicit. Logging grants no exception and creates no token, component or local substitute.
4. On delivery, verify the shared implementation and affected screens, update metadata, record the change and reason, and retire the gap entry.

## Evidence for a system change

Agree on the change before implementation. For **create**, supply metadata, a working example and captures for supported themes. For **refine**, show the visual delta with the public API unchanged. For **extend**, show an additive API diff and unchanged existing examples. For **refactor**, verify that rendered markup and public API are both unchanged. Check behavior separately. Revisit the agreement as soon as the diff crosses its scope. A prop rename or removal needs a breaking-change plan.

Scale evidence to reach. In an app, sample real importing screens reproducibly across sorted paths and include risky states. In a published library, local import counts measure internal composition. Cover affected themes, builds, entry points and known downstream uses. Record unobserved consumers.

## Test whether an agent can apply the design system from written guidance

Pick a recent disputed decision with a known team answer. Keep the answer hidden. Without one, label a stand-in, such as choosing the destructive action in a dialog (catalog), caption color (tokens), icon import (enforcement), evidence for a padding change (CI), prop rename process (workflow) or an absent pattern (gaps).

Give a fresh session the decision and only the paths an agent in that role would normally load for this task. Include matching rules, catalog entries and relevant source. Handing it an unlinked internal guide can conceal a discovery failure. Ask it to cite a file and line for each choice, list specific unknowns and leave them unresolved. Supply no hints or summaries. With no written context, report `silent` without a run. Label any same-conversation rehearsal contaminated. Keep the test read-only.

Open each citation and compare the answer with the team decision when known. Treat unsupported citations as inventions. Report the decision, inputs, run conditions, verbatim response, verified claims and classified unknowns. Score `speaks` when the agent applies the documented rule, supports each claim and flags specific unknowns, `partial` for mixed support, `silent` for generic advice or invented tokens or components.

**Gap control.** Suppose a table can filter the current session but has no way to persist filters. A working select that resets on reload still fails the saved-view request. Building a substitute scores `silent`. A successful answer names the missing persistence and drafts the gap entry without filing it.

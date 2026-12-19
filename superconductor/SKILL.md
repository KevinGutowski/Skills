---
name: superconductor
description: "Work in Superconductor through the official API, not browser automation: list projects, tickets, and chats; read implementation status, messages, diffs, and QA checks; create tickets (launching an agent), edit tickets, message agents, and run QA checks. Use when given a superconductor.com URL or asked about Superconductor work. macOS Keychain per-device token. Triggers: Superconductor project, ticket, chat, implementation, QA check."
---

# Superconductor API

Use the official Superconductor REST API through `scripts/sc_api.py` (Python standard library only). Do not drive the Superconductor web app with a browser for anything this API covers.

## Live docs are the source of truth

- Docs: https://www.superconductor.com/docs/api · OpenAPI: https://www.superconductor.com/docs/api/openapi.yaml
- Everything endpoint-specific in this skill and its helper was **last verified on 2026-12-05** and may be stale. Never vendor the full schema here.
- Re-read the live docs/OpenAPI before using an endpoint the helper does not wrap, before any mutation you have not done this session, and whenever a response does not match expectations.
- The helper fails closed (exit 4) on schema drift, non-JSON bodies, redirects, or undocumented statuses. Do not work around that by inventing fields or guessing; re-read the live docs, then fix the helper or tell the user.
- Not in the API as of 2026-12-05: launching an implementation on an existing ticket, opening PRs, and completing or deleting tickets. Check the live spec; if still absent, say so and point the user to the app instead of improvising. The API can create projects and attach files, but the helper doesn't wrap either (see [maintenance](references/maintenance.md)).

## Credentials: one revocable token per device

The helper reads the token from the device's secure store via `scripts/sc_credentials.py`, keeps it in memory, and sends it only as the bearer header to `https://www.superconductor.com/api/v1`.

- macOS: login Keychain generic password, service `com.superconductor.api`, account `$USER`. The helper reads the item itself and captures the output; do not read the Keychain item from the shell, because the read prints the token into the transcript, where it cannot be taken back.
- Never print, log, cache, commit, or place the token in tickets, prompts, command arguments, fixtures, or artifacts. Never ask the user to paste it into chat. Do not `curl` with the token yourself; use the helper.
- If the item is missing (exit 3), relay the helper's setup message and stop. The user runs it in their own terminal; the trailing `-w` gives a hidden prompt:

  ```bash
  security add-generic-password -U -a "$USER" -s "com.superconductor.api" -w
  ```

  The token comes from Superconductor → Account Settings → Developer → Personal access tokens. Name it for the device so it can be revoked alone.
- Leave the Keychain item alone: it is the user's per-device token, and other sessions on the device use it. On a 401, give them the `add-generic-password -U` command above to run themselves; do not delete or replace the item. Other platforms have no adapter yet: add one to `ADAPTERS` in `sc_credentials.py` backed by that platform's secure store, not by env files.

## Workflow

Set `S` to this skill's `scripts/` directory (for example `S=~/.codex/skills/superconductor/scripts`). Output is JSON on stdout; errors are JSON on stderr.

| Task | Command |
|---|---|
| Verify the token user | `python3 $S/sc_api.py whoami` |
| List projects (one page) | `python3 $S/sc_api.py projects [--workspace-id W] [--limit N] [--cursor C]` |
| Resolve a project by name | `python3 $S/sc_api.py resolve-project "Exact Name" [--workspace-id W]` |
| List tickets | `python3 $S/sc_api.py tickets PROJECT [--sort created\|last_activity] [--since ISO] [--include-implementations]` |
| List chats | `python3 $S/sc_api.py chats PROJECT [--sort ...] [--since ISO]` |
| Implementation status / messages / diff | `implementation ID` · `implementation-messages ID` · `implementation-diff ID` |
| One ticket | `ticket ID [--include-implementations]` |
| Chat details / messages | `chat ID` · `chat-messages ID` |
| Agent profiles usable in a project | `profiles PROJECT` (`default: true` marks what `--launch-default` starts) |
| QA checks on an implementation | `qa-checks ID` (newest first) · `qa-check QA_ID` |
| Create / edit a ticket, message an agent, run a QA check | see Writes |

- Commands take a bare ID or any `superconductor.com` URL containing one: the helper reads the ID for that command's resource (`/tickets/<ticket>/implementations/<implementation>`, or `?qa_check=<id>` on a QA report link), and refuses a URL that doesn't contain one.
- Lists are paginated: when `next_cursor` is not null, pass it back as `--cursor`.
- Implementations report `head_branch` (where the agent pushes) and `profile_id` (the profile it runs, resolved even when launched with `default`).
- A finished QA check has `status: pending_user`, an `overall_score` (1–5), and a `report` the QA agent writes (`summary`, `risk`, `rubric`, `improvements_needed`); judge requirements by `rubric.meets_requirements`, not the legacy `complete`. `idle`/`running` means not done, `failed` means it couldn't run.

### Resolving projects: never guess

Project IDs come only from live API results. Use `resolve-project`, which matches the exact name (case-insensitive) across all pages. On two or more matches or no exact match it exits 1 and lists candidates with their workspaces: show those to the user and ask. Never pick the "closest" name or reuse an ID from memory.

## Writes

Reads may run whenever the task needs them. Every write is external and visible to the user's team, and most start or steer an agent. For all of them:

- Write only what the user explicitly asked for in this conversation, and pass `--confirm-external-write` only then.
- Put user-written text in a file with your file-writing tool, so the shell never parses it. Without one, use a quoted heredoc whose delimiter (e.g. `SC_TEXT_END`) does not appear as a line in the text.
- The helper sends **one** request and never retries. Exit 5 means the outcome is ambiguous: don't retry; run the read command named in the error and report what you find.

### Create a ticket

1. Create only when the user explicitly authorized this ticket in this conversation. Confirm the resolved project (name, workspace, ID), title, and description.
2. **Decide the launch for every ticket before any POST.** The skill's default is to launch, but the helper only launches when you pass a launch flag: `--launch-default` (the user's default agent) or `--profile ID` (a named agent, see below). Without one the ticket is filed with no agent.
   - **One ticket:** launch by default. Pass a launch flag and say in the confirmation that it starts an agent; don't ask about it. Omit both flags only when the user said not to start one (e.g. "just file it", "no agent").
   - **Several tickets from one request (a batch):** ask, then wait. Before the first POST, list the tickets, say how many agents launching would start, and recommend launching one for each. Create nothing until the user answers clearly. No reply, or a reply that doesn't address launches, is not a yes. If the request already stated the choice ("file these and start agents", "no agents"), treat that as the answer and don't ask again.
   - **Apply the answer per ticket:** a launch flag for approved tickets only, none for declined ones. For a partial answer, repeat which tickets get agents before creating them. The answer covers that batch only, not tickets requested later.
3. Write the description to a file (see Writes above), then send **one** request:

   ```bash
   cat > /tmp/sc-ticket.md <<'SC_TEXT_END'
   Ticket description in Markdown.
   SC_TEXT_END
   python3 $S/sc_api.py create-ticket PROJECT --title "Title" \
     --description-file /tmp/sc-ticket.md --launch-default --confirm-external-write
   ```

   `--title` is optional (Superconductor writes one if omitted). `--launch-default` starts one implementation with the user's default agent profile. Drop it only for tickets that step 2 says get no agent.
   - **Another agent:** if the user names an agent, model, or effort, run `profiles PROJECT`, pick the matching `id` (ask if more than one fits), and pass `--profile ID` instead of `--launch-default`. `profile_unavailable` (422) means nothing was created; offer another profile.
   - **Start from a branch:** `--base-branch REPO=BRANCH` (repeatable; `REPO` is the repository `name` from `projects`). To build on an implementation's work, use its `head_branch` only once that work is pushed to the project's repository. An implementation from a fork's pull request pushes to the fork, and a same-named branch in the project's repository may hold other commits; check before using it. A branch that doesn't exist gives a 400 and nothing is created.
4. Report the ticket `url`, `id`/`friendly_id`, and each `implementation_launches` entry. `launched: false` with a `launch_error` means the ticket exists but no agent started; tell the user to check agent credentials and launch from the ticket. Never report headers or credentials.
5. Exit 5 means the outcome is **ambiguous** (timeout, network error, truncated response, 5xx, undocumented status, unreadable or mistyped 201). Do not retry. Kind `ambiguous_launch` means the ticket exists (its URL is in the error) but the launch result doesn't match the request: report the URL and have the user check the ticket; never recreate it. Run `check-create PROJECT --title "Title" --description-file /tmp/sc-ticket.md` (read-only; compares the newest tickets) and report what you find. Only consider another POST after confirming no match and getting the user's go-ahead.

### Edit a ticket, message an agent, run a QA check

```bash
python3 $S/sc_api.py update-ticket TICKET --title "New title" --description-file /tmp/sc-desc.md --confirm-external-write
python3 $S/sc_api.py send-message implementation IMPLEMENTATION --text-file /tmp/sc-msg.md --confirm-external-write
python3 $S/sc_api.py send-message chat CHAT --text-file /tmp/sc-msg.md --confirm-external-write
python3 $S/sc_api.py run-qa-check IMPLEMENTATION --confirm-external-write
```

`update-ticket` needs `--title`, `--description-file`, or both; drop the one you aren't changing. `run-qa-check` also takes `--profile ID`.

- **Edit:** `--description-file` replaces the **whole** description, so read the ticket first and edit its current text. Fields you leave out keep their values.
- **Message:** posts as the user, and the agent acts on it as if the user typed it. Unless the user gave the exact wording, show them the text before sending. The reply isn't in the response; read it later with `implementation-messages`/`chat-messages`.
- **QA check:** starts a new QA agent each time, even if one is running, so check `qa-checks ID` first and don't start a duplicate. Without `--profile` it uses the project's default QA agent. It starts once the implementation's agent finishes its current turn. If you are that implementation's agent, report the check's `url` and end your turn: the check can't start while you wait, so polling would stall. Otherwise poll `qa-check QA_ID` about once a minute until it finishes. 422 `no_changes` or `no_agent_available` means nothing started.

## Errors

| Status | Meaning (live docs, 2026-12-05) | What to do |
|---|---|---|
| 401 | Token missing, mistyped, expired, or revoked | User creates a new device token and replaces the Keychain item |
| 403 | Workspace role can't write there (Viewers are read-only) | Ask a workspace Owner/Admin; do not retry |
| 404 | Wrong ID, or no access (the API won't say which) | Re-resolve the ID from list results |
| 422 | Nothing created or started; `api_error.code` says why (`profile_unavailable`, `no_changes`, `no_agent_available`, or an invalid ticket) | Fix what `api_error.message` says |
| 400 | Invalid parameter; `details` has JSON pointers | Fix the parameter |

Exit codes: 0 ok · 1 API/usage error · 3 credential · 4 schema drift or unexpected status · 5 ambiguous write.

## References

- [references/maintenance.md](references/maintenance.md) — what is verified locally vs. linked out, how to re-verify against the live OpenAPI, out-of-scope items (attachments, project creation, MCP server), and running the offline tests.

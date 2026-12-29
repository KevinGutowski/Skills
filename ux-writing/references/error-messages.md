# Error Messages

*Scope: Writes and reviews error messages and failure-state copy — any in-app text shown when something goes wrong. Use for error toasts, dialogs, form validation, 404/500 pages, retry prompts, or API/payment/auth failure copy, or reviewing error copy for tone, clarity, or blame. Also holds a whole-product toast audit, with success toasts shown beside the errors. Triggers: error message, error copy, validation message, something went wrong, failure state, retry prompt, toast copy.*

Principles for writing error and failure-state copy that respects users in their hardest moments. Apply when writing or reviewing any in-app text shown when something doesn't work as expected. Layers: Wix UX rules (the words), Metts & Welfle's *Writing Is Designing* ch. 4 (Rosenfeld, 2020 — the Avoid → Explain → Resolve frame, stress cases, testing, the business case), Apple's alert doctrine, Walter's *Designing for Emotion* ch. 6 (A Book Apart, 2011 — incident communication), and Lidwell/Holden/Butler's *Universal Principles of Design* (2003 — slip/mistake prevention).

## Contents

- Avoid → Explain → Resolve (the organizing frame)
- Non-negotiables (check every message against these)
- Core Philosophy
- The Four Anti-Patterns
- The Five Essentials
- Before/After Examples
- Worked example: auditing every toast in a product
- Voice & Tone Calibration
- Incident communication (outages, breaches, big mistakes)
- Test the error copy
- Apple's alert doctrine (complementary layer)
- Review Checklist
- When to Push Back on Engineering
- Relationship to Other Skills

## Avoid → Explain → Resolve (the organizing frame)

Metts & Welfle: "The best error message is no error message at all." Three principles in order — one involves no writing:

1. **Avoid** — "Find ways to help your user without showing them an error." Fix upstream: prevent the state, accept what the user gave you. Kalbag's forms rule (*Accessibility for Everyone*): formatting input is the developer's job — "the burden should be on the developers to convert user input into the necessary format," never on the user.
2. **Explain** — "Tell your users what's going on and what went wrong" (→ Essentials 1–2 below).
3. **Resolve** — "Provide a solution to the problem that the user is facing" (→ Essentials 4–5 and the Non-negotiables' recovery actions).

A/E/R organizes the work; the Non-negotiables below stay binding on mechanics, and Apple's "not afterthoughts for preventable problems" doctrine further down is the same Avoid step.

**Classify the error before writing it.** Lidwell/Holden/Butler's *Universal Principles of Design* warns that "most accidents are actually due to design errors rather than errors of human operation." If it is a **slip** (right intent, wrong action), prevent it with clearer feedback, status, constraints, safer control placement, and confirmations for destructive actions. If it is a **mistake** (wrong plan or interpretation), reduce noise, improve situational awareness, expose the right indicators in one eyespan, and provide checklists or decision aids. Copy starts after this prevention pass.

## Non-negotiables (check every message against these)

Found via blind A/B eval (2026-06-11): outputs following this skill matched bare-model tone but lost on *mechanics* — these four rules are where error copy is won or lost. They override everything below when in tension.

1. **No dead-end buttons.** Design for a way out. Include at least one action that moves the user toward recovery (“Retry payment”, “Reconnect bank”). If the only option is acknowledgment, pair it with a useful path (“View affected transactions”).
2. **Take them to the work.** When the error created a backlog or partial state, the primary action opens it — "View uncategorized", not a dismissal.
3. **Give the 5xx page a reference ID** the user can quote to support — it converts "something broke" into a tractable conversation.
4. **State the data's condition explicitly** (what saved, what didn't, what may look wrong until sync) — and never promise resolution timing you can't verify ("usually resolves in a few minutes").

**For copy-only edits**, trace the handler first (Hennigh, [sources.md](sources.md)). If a button just dismisses the message, keep that meaning. Flag missing controls, reference IDs or support routes separately as product gaps.

## Core Philosophy

**Write it like you're talking to a friend.** Empathetic, clear, and grounded — not cute, not technical, not generic.

**Generic errors are a development/product failure, not a content failure.** When the cause is known, hiding it behind "Something went wrong" is the ultimate disservice. Before accepting a request to write a generic fallback message, ask:

1. *Why are users seeing this?*
2. *What is happening in the background?*
3. *Can we be specific instead?*

Push back on generic copy when the underlying error is knowable. The fix is often code, not words.

**Stress cases, not "edge cases."** Eric Meyer & Sara Wachter-Boettcher (*Design for Real Life*, via Metts & Welfle): the term "edge cases" "is designed to make it seem like those people don't matter"; they prefer "stress case," "because it draws attention to the frustration and emotion these users might feel." Write failure copy for the user at their worst moment, not the statistical median.

## The Four Anti-Patterns

Reject error messages that do any of these:

### 1. Inappropriate tone
"Oops! Something went wrong…" is unacceptable when stakes are high. Cute or fluffy language undermines credibility when users are stressed (failed payments, lost work, locked accounts). Match the seriousness of the moment.

### 2. Technical jargon
Users don't care about "couldn't fetch data" or "credentials denied" or "401 unauthorized." They care about outcomes in plain language: *what they tried to do didn't happen, and here's why.*

### 3. Blame-shifting
Don't shame the user. Don't blame third parties by name.
- Bad: "Stripe isn't responding"
- Good: "We're having trouble connecting to our payment processor"

Use *we* language for backend failures. Take responsibility on behalf of the product. Toasts are a surface where a product's standard may drop the subject instead (Vercel's Geist opens errors with "Couldn't" or "Failed to"; its rules are quoted in the toast worked example below). Where a product's toast standard does this, follow it in toasts; the *we* rule still holds on its other surfaces, such as dialogs and error pages.

When the failure *is* yours, blame-shouldering builds loyalty: Slack's most popular error message of all time (per Metts & Welfle) "demonstrated what a company could do by shouldering the emotional burden of something going wrong" — wordy, but it took the blame for a failed connection and helped users move forward.

### 4. Generic without cause
"Something went wrong" when the cause is actually known is the worst offender. If the system knows the file is too large, the password is wrong, or the network dropped — say so.

**Generic vs. unclear:** Generic = states a failure with no detail. Unclear = attempts an explanation in confusing language. Both fail; specific-and-clear is the goal.

## The Five Essentials

Check these in order. Use the examples below only when the cause, data state and recovery path are verified.

### 1. Say what happened and why
Name the failed action. Give the cause when known. A timeout alone may leave the outcome unknown (“We couldn’t confirm your payment”).

### 2. Reassure what's safe
Tell the user what the product can confirm survived, including where. A local save can protect edits while teammates still see an older version.
- "Your changes were saved as a draft."
- "Your card wasn't charged."
- "No data was lost."

This is often the most calming line in the message.

### 3. Empathy without grovel
Use "please" when warranted. Don't apologize excessively — it reads as performative. One acknowledgment, then move to the fix.

### 4. Help them fix it
Provide concrete next steps or a descriptive link.
- Bad: "Click here for more info"
- Good: "Learn how to resolve this"
- Good: "Check your internet connection and try again"

If the fix is a button, label it for the action: "Retry payment" not "OK".

**When the failure cost something, say what it cost — in-product.** From crypto wallet design, where a failed transaction still burns fees (Paul Stamatiou, "Crypto design challenges," 2021 — https://paulstamatiou.com/crypto-design-challenges/): "Show me how much money I just lost on gas with this failed transaction. Don't make me go to Etherscan to try to piece it all together." Generalized: state the concrete cost (money, lost data, time), and never make the user reconstruct what happened from logs or an external dashboard. If a parameter caused the failure, suggest the corrected retry ("trying again but with more gas if that was the reason it failed").

### 5. Give a way out
If the user can't self-resolve, point to an available support channel.

## Before/After Examples

**Login failure:**

| Bad | Good |
|---|---|
| "Authentication failed. Credentials denied." | "That email and password don't match. [Reset password]" |
| "Oops! Something went wrong" | "We couldn't sign you in. Check your password, or [reset it here]." |

**Save failure:**

| Bad | Good |
|---|---|
| "Error: 500 Internal Server Error" | "We couldn't save your changes — an issue on our end. Your work is saved as a draft. [Try again]" |

**Same save conflict, different recovery** (Hennigh, [sources.md](sources.md)). Start with “We couldn’t save because another editor changed the file. Your edits are only on this device.” Change just the action.

- If it opens a read-only comparison, “Compare versions” suffices.
- If it immediately overwrites the shared file, add “If you replace the shared version, the other editor’s changes will be lost immediately and can’t be recovered.” Label the action “Replace shared version”. Without the condition, the warning can sound like the overwrite happens automatically.

**Payment failure:**

| Bad | Good |
|---|---|
| "Stripe declined." | "Your card was declined. Your account wasn't charged. Try a different card or [contact support]." |

**Upload failure:**

| Bad | Good |
|---|---|
| "Upload failed." | "That file is over the 10 MB limit. Try compressing it or upload a smaller version." |

For an offline pause with saved progress and automatic resume, try “Upload paused for {file}” with “You’re offline. Your progress is saved. Uploading will resume automatically when you reconnect.” If the button opens network settings, label it “Open network settings”. “Retry” would promise a different action.

**Network failure:**

| Bad | Good |
|---|---|
| "Network error." | "We're having trouble connecting. Check your internet, then [retry]." |

## Worked example: auditing every toast in a product

*Sources: John Phamous (Vercel), [X post 2128191222561067359](https://x.com/johnphamous/status/2128191222561067359), 2026-12-02: the team updated every toast in the Vercel dashboard, and the post's image shows six rows of the audit table. Vercel's [Geist Toast page](https://vercel.com/geist/toast) (Best Practices; unversioned, read 2026-12-04) publishes Vercel's toast standard, quoted below. In form, four of the six rewrites fit it; the table's last column shows where each row fits or departs.* Claims below are marked by where they come from: **Geist** (quoted from that page), **audit** (visible in the six rows), or **inference** (this library's reading, not stated by either). The table keeps the screenshot's row order and adds row numbers for reference; its *What changed* column is inference throughout.

The post reports three results: 4 bugs where a toast showed the wrong message were fixed; toasts that could take a next step or an undo button got one; 438 messages became shorter and clearer. It does not say how the bugs were found, and the screenshot does not show the code behind any row.

**Build the inventory before rewriting anything.** The audit table has one row per message: *Scenario and source* (Error or Success, the file that fires it, links to the code before and after), *Before*, *After*.
1. **Find every entry point first, then search for calls.** Each library names its calls differently, and products wrap them: Sonner exports `toast()` with methods such as `toast.error` and `toast.promise`; Geist uses a `useToasts()` hook. Search for the library's import and for each local helper that wraps it, then for calls to all of them. Searching for a few method names misses plain calls, promise outcomes and every wrapper.
2. **Read the library's option types once, then record what renders.** Do not work from a remembered list of fields: list every option in the library's own types that puts something on screen (message, description, button labels, icons) or decides how long it stays. A content option may take a string, a component, or a function, and some libraries render a value they compute later (Sonner's [`types.ts`](https://github.com/emilkowalski/sonner/blob/8e4662b/src/types.ts) and [`state.ts`](https://github.com/emilkowalski/sonner/blob/8e4662b/src/state.ts) at `8e4662b`: an `action` can be a component with no `label`, and a promise that resolves to a React element renders that element as the toast).
3. **One row per outcome, holding the whole toast.** Record the type, `file:line`, the condition that fires it (the branch, response or state), everything the user reads with its template variables, and how the toast leaves as far as the call shows it. Shared defaults, loading states and later updates can change that, so confirm the lifetime by triggering the toast, or mark it unverified. List outcomes, not only calls. Start from the actions in scope, not from the toast search, which only finds toasts that exist. An outcome with no toast is a row too: record the feedback it does show (inline, a persistent row) before calling it a gap. A promise gets a row for each distinct state the user can reach from the actions in scope, not only loading, success and error. Read the library's promise handler to find them: at `8e4662b`, Sonner also renders a resolved React element as a default toast and sends a non-OK HTTP response down the error branch. *Audit:* rows 3 and 4 come from the same file, so a row per file would have merged them. The post's gains need more than the message string: a next step can sit in the message ("Try again.") or on a button, Undo is a labeled button (Geist: only where rollback is safe), and the persistence check below needs the lifetime.
4. **Follow what is not a literal, or mark it unverified.** Search finds call sites, not text. Text defined elsewhere (constants, translation keys, messages returned by the server), text inside components, the results of functions and promises, buttons whose label is not at the call site (Geist's `onUndoAction` example passes only a callback), and a shared helper with many callers all need following to the words and triggers. Where you cannot follow one, trigger that outcome and read the rendered toast, or mark the row unverified. Say which entry points the inventory covers.

*Inference:* reading each toast beside the condition that fires it is where a wrong-message bug shows. The post reports four such bugs but not the method.

| # | Type and file (audit) | Before (audit) | After (audit) | What changed (inference) | Form against Geist |
|---|---|---|---|---|---|
| 1 | Error, `components/enhanced-builds/enable-modal.tsx` | Something went wrong | Build machine updated, but redeployment couldn't be confirmed | The generic message became the data's condition: what succeeded, and what is unknown (Non-negotiable 4). "Couldn't be confirmed" claims less than "failed". | Departs: one sentence with no recovery step. |
| 2 | Success, `pages/deployment-retention/index.tsx` | Updated deployment retention policy. | Deployment retention policy updated | Noun, then past participle. No period on one sentence. | Fits the completion template. |
| 3 | Error, `components/dashboard/cancel-deployment-modal.tsx` | Could not cancel the deployment, it's {deployment.readyState} | Failed to cancel deployment. Current state: {deployment.readyState}. | The value moved behind a label, so the sentence should read correctly for any state whose name is readable. The comma splice is gone. | Departs: two sentences, but the second reports the state instead of a recovery step. |
| 4 | Success, `components/dashboard/cancel-deployment-modal.tsx` | The deployment has been successfully canceled. | Deployment canceled | "The", "has been" and "successfully" are cut. | Fits the completion template. |
| 5 | Error, `cases/[caseId]/title-bar-actions.tsx` | Failed to {close \| reopen} case. Please try again. *(template shortened)* | Failed to {close \| reopen} case. Try again. | The retry drops "please". | Fits: two sentences ending with a recovery step. |
| 6 | Error, `project/deployments/rollback-modal.tsx` | Something went wrong - please try requesting an Instant Rollback again | Failed to request Instant Rollback. Try again. | The sentence now starts with the failed action. The retry is its own sentence. | Fits: two sentences ending with a recovery step. |

The last column checks form only: sentence count, periods, recovery step, template. The screenshot cannot show the rest of Geist's rules, which depend on the cause and the code. Two stay open. For each error row: whether "Failed to" or "Couldn't" fits the cause. Row 3's old message blamed the deployment's state, which may be a user-state error. For every row: whether the toast type is the one Geist recommends. Geist recommends sending a user-canceled deploy, with row 4's wording, as a neutral message (`toasts.message`) rather than a success. The screenshot does not show which method the dashboard calls.

*Audit:* rows 1 and 3 put a partial success and a current state where Geist puts the recovery step. *Inference:* both tell the user something a bare retry would not. Geist does not say whether that is allowed, so treat them as the audit's choices, not exceptions Geist grants.

**Geist's toast rules, quoted** (the page's Best Practices, read 2026-12-04; one product's published standard, so follow a product's own toast standard when it has one):
- "One sentence, sentence case, no trailing period when the toast is a single sentence."
- "Completion toasts follow `{Noun} {past-participle}`: `Blob deleted`, `Domain added`, `Environment variable saved`. Never include `successfully`; the action name implies it."
- "Error toasts are two sentences with periods and end with a recovery step: `Couldn't verify domain. Try again.` Use `Couldn't` for user-state errors and `Failed to` for system or infra errors; match adjacent shipped copy and don't flip mid-flow."
- "Pick the method by how the user experienced the event, not by HTTP status."
- "Undo snackbars stay on screen for 5–10 seconds and pair the past-tense toast with a single `Undo` action button." And: "Undo snackbars use the literal label `Undo`, never `Restore`, `Bring Back`, or `Cancel`. Only use the pattern when the rollback is safe."
- "Default toasts auto-dismiss; pass `preserve` only when the user must read or act on the message before it disappears."
- "Don't use a toast alone for billing failures, permission denials, or build failures the user has to triage. Pair a ≤6-word toast (`Build failed`) with a persistent row carrying the recovery step and a stable identifier."

**How this library applies them.**
- Error toasts drop the subject under Geist, unlike the *we* language in Blame-shifting above; that section sets when each applies.
- An error the user must act on does not live only in a timed toast: `interface-review` (behaviour-traps: `toast-errors`, `toast-timer`) owns the timer. Geist's last rule above is stricter for the failures it names: even a kept toast is not enough.
- Toast buttons follow the Non-negotiables: each is labeled for its action.

## Voice & Tone Calibration

Tone scales with stakes. Use this rough mapping:

| Stakes | Tone | Example |
|---|---|---|
| Trivial (unsaved formatting) | Light, brief | "Couldn't apply that style. [Try again]" |
| Moderate (failed save, network blip) | Calm, factual, reassuring | "Your work is saved as a draft. We'll retry automatically." |
| High (payment, account, data loss) | Direct, professional, no jokes | "Your card wasn't charged. [Contact support] if this keeps happening." |

**Never** use exclamation points, emoji, or "Oops!" for high-stakes errors. They read as dismissive.

## Emotional recovery moments

Sten's "beyond good enough" lens turns failure copy into a product-relationship moment. In errors, waiting, completion, and empty states, users are deciding whether the product makes them feel capable or foolish, reassured or abandoned.

For failure states, add these checks to Avoid → Explain → Resolve:

- **Capability:** does the message help the user recover without feeling stupid?
- **Reassurance:** does it say what happened, what is safe, and what to do next?
- **Respect for effort:** if the action was difficult or important, does the product acknowledge what was completed or preserved?
- **Useful waiting:** if recovery takes time, does the UI explain what is happening instead of showing a generic spinner?

Do not add delight as jokes or decorations in high-stakes failures. The delight is graceful recovery.

## Incident communication (outages, breaches, big mistakes)

Walter's sequencing rule — **facts before fun**: "you must explain what happened swiftly, honestly, and clearly. Give people the facts of the event, communicate that you're doing your best to resolve things, then update users regularly, even if not much has changed." Only after the honest explanation may you redirect attention — Flickr's storage-failure coloring contest (print the outage page, win a Pro account) turned downtime into goodwill, but it *followed* the facts, never replaced them.

Why it works: "you must accrue goodwill as an insurance policy for the problems that are certain to occur," and psychologists' rosy effect — "this phenomenon of positive recollection" — means a well-handled failure fades while the good response is remembered.

## Test the error copy

Natalie Yee's method (via Metts & Welfle): print the screens and put them in front of users with no way to interact — reactions surface immediately ("That would make me mad." / "That's fine. I would wait."). A daily-limit message read as data loss; rewritten and retested, "the error message was reassuring instead of concerning." Her summary: "We actually changed a lot of text from those tests because we realized the messages were alarming, or that people would have no idea what to do next." Test methods and follow-up question types → `user-research`.

## Apple's alert doctrine (complementary layer)

*Source: Apple WWDC 2017 session 813 — "Writing Great Alerts" (lost session, via WWDC Index archive).* The Wix rules above govern the *words*; this layer governs whether an alert should exist and how its parts divide the work.

**Should this be an alert at all?** "Alerts are disruptive by design" — before putting anything in one, ask "do people really need to know this, and do they need to know this now." Only three legitimate jobs: correct an error, request access to user data, or announce a major update (significant feature, critical security fix — "certainly not every update merits an alert"). Alerts are also *lightweight* by design — disqualifiers:
- **Not settings or multiple-choice questions** — if the alert takes most of the viewport, cut choices or move the task to a larger UI element.
- **Not diagnostic tools** — no technical data, especially error codes (matches anti-pattern 2).
- **Not afterthoughts for preventable problems** — if you have password rules, state them on the main screen and disallow invalid input; don't let the error happen and then alert about it.

**Structure — each part has one job:**
- **Title**: the main point in one sentence or less. Name the specific object ("file.pdf", not "this file").
- **Message**: brief cause or reason, only if necessary. Ideally people understand the situation from **title + buttons alone**, without reading the message.
- **Buttons**: easy to understand and perform; if an action takes people outside the app or to another state, *navigate them there* — don't leave them to find their way.
- Mnemonic: a good alert answers **what happened, why am I seeing this, how do I proceed**.

**The Cancel-download trap**: "Cancel download? … [Cancel] [OK]" follows every guideline and is still ambiguous — "even when using guidelines, always check the result for any ambiguity or confusion." When the action verb collides with a button convention, rephrase the title and restate the choices in the buttons ("Stop Download" / "Continue Download").

Style: "Avoid platitudes, jargon or fillers"; correct formatting/spelling/punctuation; match the editorial voice to your audience. Periodically re-audit: do you still need every alert you ship?

## Review Checklist

When reviewing error copy, walk through this:

- If it's a dialog/alert: does it need to interrupt at all — and was the problem preventable upstream?
- Does it say specifically what happened? (not "something went wrong" if cause is known)
- Does it fire only when its condition is true? Read it beside the code that fires it; wrong-message bugs hide there.
- If it includes a variable, does the sentence still read correctly for every value? If not, put the value behind a label ("Current state: {state}"), provided the value reads on its own: show a readable, translated name rather than a raw code ("Building", not `BUILDING`). When the value changes the grammar (counts, gender), use the plural or select forms of your message format instead of a label.
- Does it explain the known cause in plain language and distinguish failure from an unconfirmed outcome?
- Does it avoid blaming the user or third parties?
- Is reassurance about what survived backed by the actual data state?
- Does the stated next step match the available action? Flag missing recovery separately.
- Does the tone match the stakes? (no cute language for serious failures)
- Does the message preserve the user's sense of capability and progress?
- If it's generic, can engineering make it specific instead?

## When to Push Back on Engineering

Writers should reject requests for generic fallback copy without investigation. If a PM or engineer asks for "just write something for the error state," ask:

- What error states actually fire here?
- How often does each one trigger?
- Does the system know which one fired?

If the system knows, write a specific message per case. If it truly doesn't, write the most useful generic possible — but flag the underlying gap as a backend/product issue, not a content one.

**Make the business case in money** (Sue Lucchese, via Metts & Welfle): "You have to monetize the risk of not considering these things." Her playbook: pull call-center data — how many people called because they were locked out and couldn't figure out why, and how long each call lasted — and price the bad error flow in support cost. Better avoidance/explanation copy becomes a measurable savings line, not a taste argument.

## Relationship to Other Skills

- **`user-onboarding`** handles empty states for *new* users (no data yet) and welcome/first-run copy. Use it for "you have no projects yet" — celebratory framing.
- **This skill** handles failure states (something tried and didn't work). Use it for "we couldn't load your projects" — recovery framing.
- Some screens straddle both (a new user hits an API failure on first load). In those cases, prioritize the failure-state framing — clarity about what's wrong beats a welcome message.
- **[`ui-voice-and-tone`](ui-voice-and-tone.md)** sets the product's overall voice and where the serious/clinical tone dial sits; this skill owns the failure-state specifics (the four anti-patterns, the five essentials). Inherit the voice from there; apply the failure rules here.

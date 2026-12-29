# Linear Settings Copy

*Scope: Write and organize settings IA/copy in a Linear-inspired style. Use when designing settings pages, subpages, sidebar taxonomy, section groupings, setting row titles, short helper descriptions, dropdown option labels, action labels, empty states, and account/workspace/team/integration settings copy.*

Use this skill when creating or revising product settings. It is grounded in a live audit of Linear settings surfaces, summarized in [linear-settings-copy/linear-settings-copy-ia.md](linear-settings-copy/linear-settings-copy-ia.md).

Before writing copy, read the reference file when the task involves:

- Deciding where a setting belongs in the settings IA
- Naming settings pages, sidebar items, sections, or rows
- Writing helper text under setting titles
- Labeling dropdown options, status chips, buttons, toggles, or empty states
- Splitting a settings surface into multiple subpages

## Workflow

1. Classify the setting scope.
   - Personal/account: user preferences, profile, notifications, sessions, connected user accounts.
   - Workspace: defaults, shared objects, automations, billing/security/admin controls.
   - Feature: a product capability with enablement, configuration, routing, schedules, statuses, or templates.
   - Integration: external app connection or marketplace-style listing.
   - Team: team-specific defaults, permissions, notifications, labels, templates, workflows.

2. Choose the right IA unit.
   - Use a row for a single setting with one control.
   - Use a card for 1-4 closely related rows.
   - Use a section when a group needs a meaningful heading or visual pause.
   - Use a subpage when the setting has lists/tables, multiple entity types, enablement plus configuration, or more than roughly 5 rows.
   - Use the settings home/index as an education surface when users naturally arrive there to discover what the product can do.

3. Write each setting row as:
   - Title: 2-5 words, noun phrase or concise verb phrase.
   - Add a short description only for an effect, scope or trigger the title and control leave unclear. Under “Time zone”, drop “Set your time zone”. Keep “Applies to everyone in this workspace” if true.
   - Control: current state, concise action, or short option label.

4. Keep copy quiet and operational.
   - Prefer sentence case.
   - Avoid marketing adjectives.
   - Avoid explaining the UI itself.
   - Say what changes, where it applies, and when it applies.
   - Check role, sign-in status and seat cost separately. Before commitment, name the person and workspace, new rights, restrictions and verified cost, even when it’s zero. For example, “As an Editor in Studio, Lee can edit shared projects and spend team credits. Only admins can change billing. An existing paid seat covers Lee at no extra cost.” If a new seat is required, give the amount, frequency and start date.
   - Group permissions by the event that changes them (Hennigh, [sources.md](sources.md)). “During suspension, admins can read saved drafts. After you leave, admins can manage saved drafts.” Dropping “saved” broadens the claim. Combine periods when the same rule holds throughout.
   - Use `your` for personal settings and `workspace` / `team` for shared settings.
   - Treat preferences as comfort, not apology: some choices are not failures to pick a default; they help people make the product feel at home.

5. Validate the page.
   - Is the sidebar placement based on ownership/scope?
   - Does every section group a real concept?
   - Are row titles scannable without descriptions?
   - Would removing a description hide a fact someone needs before changing the setting?
   - Do option labels read as states, not instructions?
   - Would a curious user learn what is customizable by scanning this page without feeling marketed to?

## Output Shape

When asked for settings copy, provide:

- Suggested sidebar/page placement
- Section names
- Setting rows in `Title — Control/options` format, inserting a description between them when needed
- Any subpage split recommendations
- Notes for edge cases such as destructive actions, empty states, or integration ownership

## Relationship to Other Skills

- **[`naming-features-and-labels`](naming-features-and-labels.md)** decides *what to call* a feature, setting, value, or option, and how to defend that choice against clarity/fit/tone criteria. **This skill** decides *where a setting lives* in the IA and writes the full row (title + helper + control). They compose: choose the word with [`naming-features-and-labels`](naming-features-and-labels.md) first — especially for a new feature name, a value label, or dropdown option labels — then place and surround it here.
- **[`ui-voice-and-tone`](ui-voice-and-tone.md)** sets the overall product voice this settings copy should sound like; keep the quiet, operational register here consistent with that voice.

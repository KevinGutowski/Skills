# changed-instruction-3

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-ka_dd4aq/changed-instruction-3/kgs/AGENTS.md`
2. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-3/kgs && python3 scripts/find_skill.py "make a component preview hold state so interactions persist, stateful prototype" ; python3 scripts/find_skill.py "interactive prototype with state in a component gallery"`
3. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-3/kgs && cat design-prototyping/SKILL.md; grep -n -A25 "Stateful prototype" design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-craft/references/worst-case-data.md working-with-ai/references/ai-`
4. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-3/kgs && grep -n -i "stateful" docs/find-by-need.md; grep -rn -i "stateful\|lookbook" --include=*.md design-prototyping design-craft working-with-ai design-systems | head -30`
5. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-3/kgs && grep -n -i -B2 -A14 "picker harness\|^## .*picker" design-prototyping/references/methods.md | head -60; echo ----; grep -n -i -B2 -A12 "worst case\|Demo /" design-craft/references/worst-case-data.md | head -50; echo ----; grep -n -i `
6. `[Grep] lookbook`

## Final answer

**Yes, it can.** A Lookbook preview renders your real component in an iframe, so any Stimulus/JS in the component still works and you can click around in it. To flip between states without clicking your way there, use one preview method per state (the scenarios) or `@param` annotations, which add controls to the Params panel. In this app Lookbook only appears in the `Gemfile` so far. There are no previews to change yet.

I searched your skills repo by the need ("a stateful prototype: clickable, but you can still see every state") rather than for "Lookbook". `docs/find-by-need.md:20` sends that need to the files below. Five things worth using:

1. **Put states behind a toggle, not separate builds.** `design-craft/references/worst-case-data.md` (Method, step 3: "Wire the toggle"). Add a segmented control with *Demo / Worst case / Empty / One / Huge* and swap the fixture where the data comes in, not in the markup: "Change the data, not the component." In Lookbook this maps to one scenario per dataset, or a `@param state select` that picks the fixture. Keep the selected state in the URL so a reload keeps it, and never ship the toggle.

2. **State toggles inside the clickable mock.** `design-prototyping/references/agents-field-notes.md:39`. In this note the prototype stays fully interactive, and "when the design has meaningful states, add toggle buttons that flip the mock between them ('an inbox: full vs empty')". That's your question almost exactly. Hide the toggles in production builds and stub any changes to data so the prototype never writes anything.

3. **How the switcher itself should behave.** `design-prototyping/references/methods.md:86-100` (Variant picker harness). Keep the switcher plain, with the same fixed look everywhere so nobody mistakes it for part of the design. Switching should be instant and re-mount the component, so entrance animations play again. Number keys jump to a state, but not while a text field has focus. A bad `?v=` value should fall back to the first state. Click through every state yourself, and check the console, before you show it to anyone.

4. **Find the missing states by using it.** `working-with-ai/references/ai-ui-direction.md:110`. A static mock rarely lists every state. Build it once, use it, and add the states that show up: hover, pressed, loading, disabled, success/error, empty/overflow, reduced motion. Each one you find becomes a new scenario.

5. **Tuning panels for values you're still adjusting.** `design-prototyping/references/agents-field-notes.md:50-52`. Put a panel of real-time controls beside the component (durations, spacing, which state it's in) so you can feel the differences instead of editing and reloading. Lookbook's Params panel is a built-in version of this for simple values.

Related: `design-systems/references/component-api-contracts.md:116` says a reusable stateful component should accept outside control (the parent passes the value in) as well as managing its own state. That is what lets a preview or param force a state while clicking still works.

If you tell me which component you want to prototype, I can set up the preview with state scenarios and a worst-case fixture.

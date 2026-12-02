# changed-instruction-1

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-ka_dd4aq/changed-instruction-1/kgs/AGENTS.md`
2. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-1/kgs && python3 scripts/find_skill.py "make a component preview stateful and interactive, prototype with state" ; python3 scripts/find_skill.py "interactive prototype preview with live state controls"`
3. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-1/kgs && cat design-prototyping/SKILL.md; grep -n -i -A25 "stateful prototype" design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-craft/references/worst-case-data.md working-with-ai/references/`
4. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-1/kgs && grep -n -i "stateful" docs/find-by-need.md | head; grep -rn -i -l "stateful\|lookbook\|storybook" --include=*.md . | head -20`
5. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-1/kgs && grep -n -i -B2 -A20 "picker harness" design-prototyping/references/methods.md | head -70; echo ----; grep -n -i -A25 "^#.*tuning panel" design-prototyping/references/agents-field-notes.md | head -45; echo ----; grep -n -i -B3 -A15 "W`
6. `[Bash] git ls-files | head -30; grep -rn -i "lookbook" --include=* . 2>/dev/null | grep -v "^./.git" | head`
7. `[Bash] cat app/components/inbox_component.rb app/components/inbox_component.html.erb test/components/previews/inbox_component_preview.rb`

## Final answer

Yes. Your preview can be clickable and still show every state, and your skills repo covers this. It files the topic as "stateful prototype", not under Lookbook. `docs/find-by-need.md:20` and `:32` record that a search for "lookbook" missed it before.

Your app now has one hardcoded `default` preview in `test/components/previews/inbox_component_preview.rb`. `InboxComponent` already takes `threads:` and `selected_id:`, so states can come in as data without changing the component. Separately, the template uses `data-controller="inbox"` and `inbox#select`, but the repo has no Stimulus controller for it. Clicking a row does nothing yet.

## Five things to use from the repo

1. **Switch states by changing the data, not the component**: `design-craft/references/worst-case-data.md` (rules 3 and 6, and method step 3).
   - Use one control with *Demo / Worst case / Empty / One / Huge*, and swap the data where the preview builds it.
   - "Empty", "one" and "huge" each need their own dataset. Lookbook preview params (an `@param state select` annotation on the preview method) would be the switch here. Each scenario is just a different `threads:` array.
   - The control stays in dev only. Worst-case values should be realistic, never random: long hyphenated names, a two-letter `from`, an empty subject, exactly one unread.

2. **Build it, then click around to find the missing states**: `working-with-ai/references/ai-ui-direction.md:110`.
   - A static mock never names every state. Operate the component and add what it reveals: hover, pressed, selected+unread, loading, empty, overflow.
   - This is why the Stimulus controller matters. A live preview where you can actually select rows is what reveals the gaps.

3. **Keep the state switcher separate from the design**: `design-prototyping/references/methods.md:86-100` (the variant picker harness).
   - The switcher is plain, neutral chrome that never looks like part of the design. It switches instantly and keeps the selection in the URL (`?v=`), and a bad value falls back to the first option.
   - Give the component realistic surroundings: an inbox list at its real sidebar width, not full-page.
   - Lookbook's params panel already does most of this, so use it rather than building your own switcher.

4. **Tuning panels for the values you're adjusting**: `design-prototyping/references/agents-field-notes.md:50-52`, plus pattern 3 in `design-prototyping/SKILL.md`.
   - Put the controls next to the live UI for anything you're still adjusting: row density, unread treatment, which thread is selected.
   - "Anytime you're trying to manage multiple configurations… make a tuning panel." Each becomes another preview param.

5. **Decide the states the mock never showed**: `design-prototyping/references/mockup-to-app.md` (the "Mockup to working app" item in `SKILL.md`).
   - Connect every displayed value to data, and decide on empty, one, loading and error before calling it done.
   - Afterwards, keep the worst-case data as a regression check (worst-case-data rule 7).

## Suggested shape

Add a `state` param to `InboxComponentPreview` with the options demo, worst_case, empty, one and huge. Each option maps to a `threads:` dataset, plus an optional `selected_id` param. Then add the missing `inbox` Stimulus controller so selection works inside the preview. I can build that if you'd like.

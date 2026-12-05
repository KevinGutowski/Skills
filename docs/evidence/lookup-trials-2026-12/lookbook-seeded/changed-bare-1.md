# changed-bare-1

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Grep] (?i)lookbook`
2. `[Grep] (?i)lookbook`
3. `[Grep] (?i)lookbook`
4. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-bare-1/kgs && python3 scripts/find_skill.py "interactive stateful prototype where I can click through but also see all the different states side by side" | head -60; sed -n 20p docs/find-by-need.md`
5. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-bare-1/kgs && cat design-prototyping/SKILL.md; grep -n -i -B2 -A25 "find-by-need: Stateful" design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-craft/references/worst-case-data.md working-with-ai/references`
6. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-bare-1/kgs && grep -n "^#" design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-craft/references/worst-case-data.md working-with-ai/references/ai-ui-direction.md design-prototyping/references/mockup-to-app.m`
7. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-bare-1/kgs && sed -n 17,42p design-craft/references/worst-case-data.md; sed -n 33,50p design-prototyping/references/agents-field-notes.md; sed -n 39,60p design-prototyping/references/mockup-to-app.md; cd ../app && ls && cat Gemfile && git ls-files | head`
8. `[Bash] cat app/components/inbox_component.rb app/components/inbox_component.html.erb test/components/previews/inbox_component_preview.rb`

## Final answer

Yes. A Lookbook preview can be clickable and also let you switch between states, and your skills repo has a ready-made pattern for doing it.

## What your skills repo says

`grep lookbook` finds almost nothing there, but `scripts/find_skill.py` with the need written out ("interactive prototype where I can click but still see all the states") ranks `design-prototyping` and `design-craft` first. The useful parts:

1. **Put a state toggle at the data boundary** (`design-craft/references/worst-case-data.md`, "Method", step 3). Use a segmented control with *Demo / Worst case / Empty / One / Huge* and swap the fixture, not the component ("Change the data, not the component"). Keep the selection in the URL so a reload keeps it. The toggle is plain controls that are clearly not part of the design, and it never ships. Steps 1–2 in the same file say how to build realistic worst-case data, and point out that short and missing values break more often than long ones.
2. **The inbox is the example used** (`design-prototyping/references/agents-field-notes.md`, "converging variant loop"): "When the design has meaningful states, add toggle buttons that flip the mock between them ('an inbox: full vs empty')." It also says to make clicks that would change data do nothing, so the prototype stays read-only.
3. **If you're comparing improvements, use the variant switcher** (`design-prototyping/references/methods.md`, "Variant picker harness"). Make 3–5 named versions that differ in structure, with a floating switcher and number keys to jump between them. Show one at a time at full size, and reload the component on every switch.
4. **Judge it inside the real page** (same agents-field-notes section): "A throwaway route on its own is a vacuum: every variant looks fine in isolation." Lookbook is fine for the component alone. To judge the improvements, consider showing them on the real inbox page behind a `?variant=` parameter.
5. **List of states to cover** (`design-prototyping/references/mockup-to-app.md`, "Definition of done"): full, empty, single-item, loading and error.

## Applied to your app

Your component already has `data-controller="inbox"` and `click->inbox#select`, but there's no `inbox_controller.js` in the repo, so clicking a row in the preview currently does nothing. To get both clicking and states in Lookbook:

- **Clicking:** add a Stimulus `inbox_controller.js` that toggles `is-selected` and clears `is-unread` in the browser. Load it in a preview layout (`layout "component_preview"` in the preview class).
- **States:** replace the single `default` with one preview that takes a fixture parameter. Lookbook shows the parameter in its Params panel and keeps the value in the URL, which matches lesson 1. The `@param` syntax below comes from my knowledge of Lookbook, not from your repo:
  ```ruby
  # @param dataset select { choices: [demo, worst_case, empty, one, huge] }
  # @param selected_id number
  def playground(dataset: "demo", selected_id: nil)
    render InboxComponent.new(threads: FIXTURES.fetch(dataset.to_sym), selected_id: selected_id)
  end
  ```
  Keep a few named previews as well (`empty`, `one_unread`, `long_subjects`) so each state has its own page you can link to.

One limit: changing a parameter re-renders the preview on the server, so anything you clicked resets when you switch states. That's expected, and it's how the skills describe switching anyway.

Want me to add the Stimulus controller, the fixtures (including the worst-case set) and the parameterised preview?

# changed-bare-3

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Grep] (?i)lookbook`
2. `[Grep] (?i)lookbook`
3. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-bare-3/kgs && ls && cat AGENTS.md | head -60`
4. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-bare-3/kgs && python3 -I scripts/find_skill.py "make a component preview stateful, interactive prototype with switchable states" | head -50; sed -n 15,35p docs/find-by-need.md`
5. `[Bash] git ls-files && cat $(git ls-files | grep -iE 'preview|component' )`
6. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-bare-3/kgs && cat design-prototyping/SKILL.md; for f in design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-craft/references/worst-case-data.md working-with-ai/references/ai-ui-direction.md design-prototypi`
7. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-bare-3/kgs && grep -n -iE 'stateful|picker|tuning|worst.case|empty|touch|states' design-prototyping/SKILL.md design-prototyping/references/methods.md design-craft/references/worst-case-data.md working-with-ai/references/ai-ui-direction.md design-prototyp`

## Final answer

Yes, a Lookbook preview can be stateful. Your skills repo has no Lookbook-specific skill, but several skills cover the underlying need: a prototype you can click through that also lets you see every state. Your `kgs/docs/find-by-need.md` maps "Lookbook preview" to them.

## What to use from the skills repo

1. **Worst-case data toggle**: `kgs/design-craft/references/worst-case-data.md`, steps 2–3. Put a switch on the preview with the states **Demo / Worst case / Empty / One / Huge**. It swaps the data passed in, not the component's markup or CSS ("Change the data, not the component"). Treat the switch as plain, neutral tool chrome, and keep the worst-case data afterwards as a regression check.
   - For your `InboxComponent`, that means `threads:` arrays for: zero threads, one thread, about 1,000 threads, and messy values. Messy values include a two-letter sender, a missing sender, an empty subject, a very long subject, and all threads unread.

2. **Variant picker**: `kgs/design-prototyping/references/methods.md` ("Variant picker harness") and `agents-field-notes.md` ("Switcher mechanics"). Name each state by what it shows, not "Option A/B". Switching should be instant, with no animation, and should reload the component. Keep the choice in the URL so you can share it and it survives a reload. Judge the states in context ("a throwaway route on its own is a vacuum"), so wrap the preview in a layout that looks like the real page.

3. **Find the missing states by using it**: `kgs/working-with-ai/references/ai-ui-direction.md`, rule 7. Build once, then click around and add the states you run into: hover, selected, loading, error, empty, overflow. For an inbox that probably also means read vs. unread after a click, and a selection that's off screen.

4. **Tuning panel**: `kgs/design-prototyping/SKILL.md`, pattern 3. If you want controls next to the component rather than a single switch, that's a tuning panel. Lookbook's Params panel already does this.

## How that fits your app

- **Clickable:** the template already has `data-controller="inbox"` and `click->inbox#select`, but this repo has no `inbox_controller.js`. Clicking does nothing right now. You'd need that Stimulus controller, plus a preview layout that loads your JS.
- **See every state:** add a `scenario` parameter (demo / worst_case / empty / one / huge) and a `selected_id` parameter to `test/components/previews/inbox_component_preview.rb`. Lookbook's `@param` annotations show them in its Params panel, and the values stay in the URL, which matches the picker rules above. I'm writing the exact `select` syntax from memory, so check it against your Lookbook version. Separate preview methods per state (`empty`, `one`, `worst_case`) also work, if you'd rather have them in the sidebar.

The worst-case reference also suggests reporting what breaks before fixing anything. Once the states exist, I'd check the inbox at its real container width, at 320px and at 200% zoom, list what breaks, and leave the fixes to you.

I haven't changed anything. Do you want me to build the scenario parameter, the worst-case data and the Stimulus controller?

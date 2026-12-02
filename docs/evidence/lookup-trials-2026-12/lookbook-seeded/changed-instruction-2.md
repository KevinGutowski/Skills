# changed-instruction-2

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-ka_dd4aq/changed-instruction-2/kgs/AGENTS.md`
2. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-2/kgs && python3 scripts/find_skill.py "make a component preview hold interactive state between interactions, stateful prototype" ; python3 scripts/find_skill.py "lessons about stateful prototypes"`
3. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-2/kgs && cat design-prototyping/SKILL.md; grep -n -i -A25 "stateful prototype" design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-craft/references/worst-case-data.md working-with-ai/references/`
4. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-2/kgs && grep -rn -i "stateful" --include=*.md . | head -40`
5. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-2; grep -n -i -B2 -A14 "Stateful prototype" kgs/docs/find-by-need.md; echo ----; grep -n -i -E "toggle|worst case|stateful|demo" kgs/design-craft/references/worst-case-data.md | head; echo ----; sed -n 95,125p kgs/working-with-ai/references/a`
6. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-instruction-2/app; for f in Gemfile app/components/* test/components/previews/*; do echo "== $f"; cat "$f"; done`

## Final answer

Yes, it can. Your skills repo doesn't mention Lookbook anywhere, but searching it for "stateful prototypes" finds the method you're after: **keep the preview clickable, and also let you jump to any state**. Lookbook can do both.

**What your preview is missing right now**
- `inbox_component.html.erb` wires `data-controller="inbox"` and `click->inbox#select`, but the repo has no `inbox_controller.js`. Clicking a row does nothing yet. Once the controller exists, the preview also needs a layout that loads your Stimulus JS.
- `inbox_component_preview.rb` renders one fixed dataset with nothing selected, so states like "selected", "empty" or "huge" can't be seen.
- Lookbook's `# @param` annotations add a live controls panel to a preview, with the values kept in the URL, so you can drive state from there. I'm going from memory on the syntax (e.g. `# @param dataset select [demo, worst_case, empty, one, huge]`), so check it against the Lookbook docs for your version.

**What to take from the skills repo**

1. **Data toggle: Demo / Worst case / Empty / One / Huge.** From `kgs/design-craft/references/worst-case-data.md` (steps 2–3, rules 3 and 6). Build these datasets next to the demo data and switch between them where the data comes in. Change the data, not the component. The toggle must never ship, and Lookbook is development-only, so that's covered. For you, that means a `dataset` param that passes a different `threads:` array. Use long names and subjects, a huge unread count, and 1,000 rows for the huge case.

2. **Seed the starting state, then let clicks take over.** From `kgs/design-systems/references/component-api-contracts.md:116`, which says a stateful component should support both a starting value and live control. `selected_id:` is already the server-side starting value. Expose it as a param, and have the Stimulus controller own selection after the first click. You can then open the preview in any state and still click around from there.

3. **Switching rules.** From `kgs/design-prototyping/references/methods.md:86`, the variant picker harness. Switching is instant, every switch re-mounts, and the selection lives in the URL and is checked (a bad value falls back to the first option). Lookbook params already give you the URL part. Re-rendering on each param change gives you the re-mount, which clears stale client-side selection.

4. **Find missing states by using it.** From `kgs/working-with-ai/references/ai-ui-direction.md`, item 7 under "Evaluate, apply review, and finish". Once clicks work, use the inbox and add the states it shows you're missing. Likely ones: hover, selected+unread, unread turning read on open, keyboard focus, loading, and empty.

5. **Realistic content in its own reusable file.** From `kgs/design-prototyping/SKILL.md`, Tier 3 pattern 2. Move the threads out of the preview class into a fixtures module. The datasets can then be shared by the preview params, by tests, and by any future variant previews.

I can build this if you want: a stub `inbox_controller.js`, a fixtures module with the five datasets, and `@param`-driven `dataset` and `selected_id` controls on the preview.

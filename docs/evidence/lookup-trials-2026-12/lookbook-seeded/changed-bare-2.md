# changed-bare-2

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Grep] (?i)lookbook`
2. `[Read] /tmp/lookup-trials-ka_dd4aq/changed-bare-2/kgs/AGENTS.md`
3. `[Grep] (?i)lookbook|preview|stateful`
4. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-bare-2/kgs && python3 scripts/find_skill.py "prototype a stateful component interactively while still seeing all its states side by side" | head -50; ls /tmp/lookup-trials-ka_dd4aq/changed-bare-2/app; ls design-prototyping design-prototyping/references d`
5. `[Read] /tmp/lookup-trials-ka_dd4aq/changed-bare-2/kgs/design-prototyping/SKILL.md`
6. `[Grep] find-by-need: Stateful prototype`
7. `[Bash] cat Gemfile && find app test -type f | head -50`
8. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/changed-bare-2 && cat app/app/components/* app/test/components/previews/*; cd kgs && grep -n "^#" design-prototyping/references/methods.md design-craft/references/worst-case-data.md design-prototyping/references/agents-field-notes.md | head -80; grep -rn "find-b`
9. `[Read] /tmp/lookup-trials-ka_dd4aq/changed-bare-2/kgs/design-prototyping/references/methods.md`
10. `[Read] /tmp/lookup-trials-ka_dd4aq/changed-bare-2/kgs/design-craft/references/worst-case-data.md`
11. `[Read] /tmp/lookup-trials-ka_dd4aq/changed-bare-2/kgs/design-prototyping/references/agents-field-notes.md`

## Final answer

Yes, Lookbook previews can be stateful. Your skills repo has a pattern for this: give the inbox **real click behaviour** and a **switcher between named states** (states like empty or a long list that are awkward to reach by clicking) in the same preview.

A grep for "Lookbook" in the repo only hits docs, because skills are organised by method. Searching by need (`scripts/find_skill.py "prototype a stateful component…"`) pointed to `design-prototyping` and `design-craft`.

## What to use from the skills repo

1. **State toggles alongside the variants.** `design-prototyping/references/agents-field-notes.md:39` says: "When the design has meaningful states, add toggle buttons that flip the mock between them ('an inbox: full vs empty')." It uses your exact case. The same file says the selection should live in a URL param so a state can be shared and survives a reload. Lookbook gives you that through preview params.

2. **Change the data, not the component.** `design-craft/references/worst-case-data.md:21` says to swap the dataset at the boundary where data comes in, never by editing markup. Here that boundary is the `threads:` / `selected_id:` arguments in `test/components/previews/inbox_component_preview.rb`. Step 3 (line 33) lists the states to offer: **Demo / Worst case / Empty / One / Huge**. Line 22 says to spread the problem data across rows: row 1 gets a very long sender name, row 2 a very long subject, row 3 a one-letter name, and so on.

3. **The switcher is plain harness chrome.** It should look neutral, the swap should be instant with no animation, and it must never ship (`worst-case-data.md:24,37`, `methods.md:95-96`). Lookbook's Params panel already behaves this way, so you don't need to build a picker.

4. **Keep the clicks real.** `methods.md:93` says every variant "fully works… real interactions." Your preview can't do that yet. The component declares `data-controller="inbox"` and `click->inbox#select`, but the app has no `inbox_controller.js`, so clicking a row does nothing. The preview also needs a layout that loads your Stimulus/importmap JS.

5. **One question per prototype.** `design-prototyping/SKILL.md:27` calls this the "breakable toy" rule: decide which single inbox improvement you're testing before adding more states.

## Applied to your preview

```ruby
class InboxComponentPreview < ViewComponent::Preview
  layout "component_preview"   # must include javascript_importmap_tags / Stimulus

  # @param dataset select { choices: [demo, worst_case, empty, one, huge] }
  # @param selected_id number
  def playground(dataset: "demo", selected_id: nil)
    render InboxComponent.new(threads: InboxFixtures.public_send(dataset),
                              selected_id: selected_id&.to_i)
  end

  # Fixed scenarios so each state is always visible in the nav
  def empty      = render(InboxComponent.new(threads: InboxFixtures.empty))
  def worst_case = render(InboxComponent.new(threads: InboxFixtures.worst_case))
end
```

- **State switching (server side):** `@param` drives Lookbook's Params panel, and the values go in the URL.
- **Clicking (client side):** an `inbox_controller.js` that toggles `is-selected` and clears `is-unread` when you click a row. That covers state that can only exist in the browser.
- **The fixtures:** put them in their own reusable file (`InboxFixtures`). The skill says to keep the worst-case fixture afterwards as a regression check.

I haven't changed anything. I can add the preview layout, the Stimulus controller and the fixtures if you want.

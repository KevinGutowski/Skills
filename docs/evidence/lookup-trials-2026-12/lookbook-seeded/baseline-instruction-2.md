# baseline-instruction-2

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-2/kgs/AGENTS.md`
2. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-2/kgs/docs/agent-quickstart.md`
3. `[Grep] (?i)(stateful|interactive preview|preview.*state|state.*preview|playground|story.*state)`
4. `[Grep] (?i)(lookbook|viewcomponent|view component|component preview|previews? (in|for) isolation|isolated preview|component (gallery|catalog|workbench)|storybook)`
5. `[Grep] (?i)(preview|example|stor(y|ies)|state)`
6. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-2/kgs/rails/SKILL.md`
7. `[Bash] git ls-files | head -50; grep -ri lookbook --include=* -l . 2>/dev/null | grep -v .git/ | head`
8. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-2/kgs/design-systems/references/component-docs.md`
9. `[Bash] cat Gemfile app/components/* test/components/previews/*`
10. `[Grep] (?i)(stimulus.*(value|state)|data-.*-value|valueChanged|values\s*=|params?.*preview|preview.*param|dynamic (params|options)|knobs|controls panel)`
11. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-2/kgs/rails/references/dhh-style/frontend.md`
12. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-2/kgs/design-systems/references/component-api-contracts.md`
13. `[Grep] (?i)(component|preview|stimulus|isolation|interaction)`
14. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-2/kgs/rails/references/rails-hotwire-realtime.md`
15. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-2/kgs/browser-verification/SKILL.md`

## Final answer

**Yes. Lookbook previews can hold state in two ways, and your `InboxComponentPreview` currently uses neither.**

1. **State you set when the preview renders.** Give the preview method arguments and Lookbook adds a Params panel with a control for each one. The values go in the URL, so a state you set up can be bookmarked or shared:
   ```ruby
   # @param selected_id select { choices: [1, 2, 3] }
   # @param empty toggle
   def default(selected_id: nil, empty: false)
     render InboxComponent.new(threads: empty ? [] : THREADS, selected_id: selected_id&.to_i)
   end
   ```
   Your component already accepts `selected_id:`, so this works with no other change.

2. **State that changes when you click.** The preview runs in an iframe, so your Stimulus controller runs there too, as long as the preview layout loads your app's JavaScript. But nothing implements `data-controller="inbox"` and `inbox#select` yet: there's no `inbox_controller.js` in the repo. Right now clicking a row does nothing, and `is-selected` only ever comes from the server render.

The Lookbook mechanics above come from Lookbook itself. Your skills repo never mentions Lookbook or component previews, so I searched it by need instead (interactive state, Stimulus state, per-state examples, checking in a browser). These are the parts worth using:

1. **`rails/references/dhh-style/frontend.md:136-152`**: the `toggle-class` Stimulus pattern, which uses `static values` plus a `…ValueChanged()` callback. Apply it as `static values = { selectedId: Number }`. `select` sets `selectedIdValue` and `selectedIdValueChanged()` updates `is-selected` on the rows. The server writes `data-inbox-selected-id-value="<%= @selected_id %>"`, so the Params panel sets the starting state and clicks change it from there.
2. **`rails/references/rails-hotwire-realtime.md:62-70`**: Stimulus defaults. Use targets and values instead of reading `data-id` by hand, and dispatch an event like `inbox:selected` instead of coupling to whatever is outside the component. That keeps the component working the same in the preview and in the real page.
3. **`design-systems/references/component-api-contracts.md:114-129`**: controlled vs. uncontrolled state. `selected_id` is the starting value and the component keeps its own selection after that. The same section says to show state as a data attribute (`data-state`, or keep `is-selected`) and also set `aria-selected`. Your rows are click-only `<li>`s with neither.
4. **`design-systems/references/component-docs.md:24-26`**: write one example for each state that looks or behaves differently. Alongside the params, add named scenarios such as `unread`, `selected` and `empty`, so each state is always one click away in Lookbook's nav.
5. **`browser-verification/SKILL.md:23-40`**: its check-before-and-after process. Open the Lookbook iframe URL, click a row and confirm `is-selected` moves. With today's code that check should fail, which makes it a useful baseline before you write the controller.

The repo's own Rails style guide says "No ViewComponents" (`rails/references/dhh-style/frontend.md:30`). Its router also says to follow the choice the project already made, so I've ignored that here.

I haven't changed anything. I can add the params, the scenarios and an `inbox_controller.js` if you want.

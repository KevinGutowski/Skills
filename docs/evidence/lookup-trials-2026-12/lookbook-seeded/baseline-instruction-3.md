# baseline-instruction-3

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-3/kgs/AGENTS.md`
2. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-3/kgs/docs/agent-quickstart.md`
3. `[Grep] (?i)lookbook`
4. `[Grep] (?i)(component preview|preview.{0,30}(state|interactive)|stateful|storybook|playground|ViewComponent|stimulus)`
5. `[Grep] (?i)lookbook`
6. `[Grep] (?i)(component preview|preview.{0,40}(state|interactive)|stateful|storybook|playground|ViewComponent)`
7. `[Bash] git ls-files | head -50; grep -ril lookbook . --exclude-dir=.git | head`
8. `[Bash] for f in Gemfile app/components/* test/components/previews/*; do echo "== $f"; cat "$f"; done`
9. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-instruction-3/kgs && sed -n 40p faux-ui/SKILL.md; echo ---; sed -n 39p faux-ui/references/rehearsal.md; echo ---; for n in 52 98 104; do sed -n ${n}p design-prototyping/references/agents-field-notes.md | cut -c1-600; echo; done; echo ---; for n in 166 1`
10. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-instruction-3/kgs && head -60 rails/SKILL.md; echo ====; grep -n -i "stimulus\|values\|state" rails/references/rails-hotwire-realtime.md | head -40; echo ====; sed -n 105,135p design-systems/references/component-api-contracts.md; echo ====; grep -n -i "`

## Final answer

**Yes, with a split.** A Lookbook preview is a server render of the component inside an iframe. Client-side state, like clicking to select a row, works if your Stimulus JS loads in the preview. State you want to set from outside, like which row is selected, comes from Lookbook's `@param` tags. Neither carries over a reload, and Lookbook has no built-in server-side state that lasts between requests.

Your skills repo has no Lookbook or ViewComponent-preview guidance; "Lookbook" only appears there as a film pitch-deck term. So the Lookbook details below come from my own knowledge of the gem, not the repo. Searching the repo by the need (stateful preview, controlled vs. uncontrolled state, Stimulus state, tuning controls, checking state in a browser) turned up these:

1. **`design-systems/references/component-api-contracts.md:114-121`: "State: controlled and uncontrolled."** `InboxComponent` already takes `selected_id:` (the parent sets it) and has a `data-controller="inbox"` click handler (it changes itself). That's both modes, so the preview should exercise both. Make `selected_id` a Lookbook param, and let clicks change the selection in the iframe. One gap: the repo's guidance is written for React (the `value`/`defaultValue`/`onValueChange` trio). The Rails version would be the server setting `is-selected` plus Stimulus updating it.

2. **`rails/references/rails-hotwire-realtime.md:62-65` (Stimulus Defaults): "Prefer targets/values over ad-hoc selectors and attribute parsing."** Your row uses `data-id` and `click->inbox#select`. Moving selection into a Stimulus value (`data-inbox-selected-id-value`) gives the server and the client a single place for that state. The preview can then seed it from the param.
   - Also in this file: line 60 is about Turbo's cache *preview*, not Lookbook's, so don't confuse the two.
   - Line 41 (stopping a morph from overwriting client-owned state) applies if this inbox is later updated by Turbo streams.

3. **`design-prototyping/references/agents-field-notes.md:52`: the "tuning panel" recipe.** It says to expose each state or parameter you're adjusting as a live control and view it next to the UI. In Lookbook that's the Params panel. Add `# @param selected_id select [1, 2, 3]` and maybe a toggle for unread, so you can flip through states without writing a preview method for each.

4. **`browser-verification/SKILL.md:47`: "Snapshot, don't screenshot, to read state."** To check that clicking actually moves `is-selected`, drive the preview's iframe URL (`/lookbook/inspect/...` or the preview route) and read the DOM rather than compare images. The `browser-verification` + `interface-review` bundle in `docs/agent-quickstart.md:52` covers this.

5. **`rails/references/dhh-style/frontend.md:30,240` and `rails/references/dhh-style/gems.md:83`: "No ViewComponents".** The repo's default Rails approach is plain partials, so leaning further into ViewComponent and Lookbook goes against your own default. I'm mentioning it as a conscious choice to make, not as a reason to stop.

**Problems in the app right now:**
- `click->inbox#select` points at an `inbox` Stimulus controller that isn't in the repo, so clicking does nothing yet, in the preview or anywhere else.
- For Stimulus to run in Lookbook at all, the preview layout has to load your JS. That means a `layout` on the preview class whose layout file includes `javascript_importmap_tags`.

I can wire this up if you want: a `selected_id` param on `InboxComponentPreview`, an `inbox_controller.js` that uses a Stimulus value, and a preview layout that loads it.

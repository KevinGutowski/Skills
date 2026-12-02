# baseline-instruction-1

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-instruction-1/kgs/AGENTS.md`
2. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-instruction-1/kgs && cat README.md | head -150; echo ----; cat docs/agent-quickstart.md | head -120`
3. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-instruction-1/kgs && grep -n -i "lookup\|search\|find" docs/agent-quickstart.md | head -40; echo ----; grep -rli "lookbook" . | head; echo ----; grep -rn -i "stateful\|interactive preview\|preview state\|state.*preview\|preview.*state" --include=*.md . `
4. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-instruction-1/kgs && sed -n 50,120p docs/agent-quickstart.md; echo ----; grep -rn -i "viewcomponent\|view component\|component preview\|previews\b\|storybook\|catalog\|playground\|params\b" rails/ react/ design-systems/ web-design/SKILL.md design-protot`
5. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-instruction-1 && ls app; cat app/Gemfile 2>/dev/null | grep -i -E "lookbook|view_component|rails"; cd kgs && grep -rn -i -E "all (the )?states|every state|state matrix|states? (grid|gallery|sheet)|toggle between states|isolat(ed|ion).*(component|preview`
6. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-instruction-1 && find app/app app/test -type f | head -30; cd kgs; echo ----; sed -n 80,101p design-prototyping/references/methods.md; echo ----; sed -n 206,240p web-design/references/web-animation-design/PRACTICAL-TIPS.md; echo ----; grep -n -i "stimul`
7. `[Bash] cat app/components/inbox_component.rb app/components/inbox_component.html.erb test/components/previews/inbox_component_preview.rb; cd ../kgs; grep -n -i "stimulus\|data-controller\|preview" rails/references/rails-hotwire-realtime.md | head -15; grep -n -i "uncontrolled\|controlled" design-sys`

## Final answer

Yes, in two ways. Your skills repo doesn't mention Lookbook at all, so the Lookbook details below come from my own knowledge of the gem. I haven't run it in this app.

**1. State you set from the preview (server-side).** Lookbook previews are stateless: each change re-renders the component on the server. You give them state with `@param` annotations, which add controls to Lookbook's Params panel. The values live in the preview URL, so any state can be linked to. For your `InboxComponent`, `selected_id` is the obvious one to expose:

```ruby
class InboxComponentPreview < ViewComponent::Preview
  # @param selected_id select [~, 1, 2, 3]
  # @param all_read toggle
  def default(selected_id: nil, all_read: false)
    threads = [
      { id: 1, from: "Ana",   subject: "Quarterly numbers", unread: !all_read },
      { id: 2, from: "Ben",   subject: "Re: launch plan",  unread: false },
      { id: 3, from: "Chloe", subject: "Lunch?",           unread: false }
    ]
    render InboxComponent.new(threads: threads, selected_id: selected_id&.to_i)
  end
end
```

**2. Clicking inside the preview (client-side).** This works if the preview's layout loads your JavaScript. Your template already has `data-controller="inbox"` and `click->inbox#select`. But I found no `inbox` Stimulus controller in the app, and the preview uses the default layout. Two things are needed:
- an `inbox_controller.js` that toggles `is-selected`;
- a preview layout that loads importmap and Stimulus, set with `layout "component_preview"` in the preview class or `config.view_component.default_preview_layout`.

This kind of state resets on every re-render, so use it to check how the component feels, not to set up states.

**What to use from your skills repo:**

1. `design-systems/references/component-api-contracts.md` ("State: controlled and uncontrolled", line 114): a reusable stateful component should support both modes. Here that means `selected_id:` drives the Lookbook params and URL state (controlled), and the Stimulus controller handles clicks (uncontrolled). Your component already takes `selected_id:`, so it's halfway there.
2. `rails/references/rails-hotwire-realtime.md` ("Stimulus Defaults", line 62): conventions for the missing `inbox` controller. One that applies directly is guarding `connect()` so Turbo's cached previews of a page don't trigger side effects.
3. `working-with-ai/references/ai-ui-direction.md` (line 110): after building, click through the component to find the states a static mock misses (empty, overflow, loading, error). Each one becomes a Lookbook scenario or param. Your preview only covers the default state today.
4. `design-prototyping/references/methods.md` ("Variant picker harness", around line 92): rules for a state switcher you'd flip often. Switching should be instant and re-mount the component, and a bad `?v=` value should fall back to the first option instead of rendering nothing. Lookbook's params panel already does most of this.
5. `web-design/references/web-animation-design/PRACTICAL-TIPS.md` ("Live Tuning Panels", line 206): useful if you want sliders for visual values like spacing or timing. Lookbook params can do that too (`@param gap range { min: 0, max: 48 }`).

Want me to add the param-driven preview and a minimal `inbox` controller with its preview layout?

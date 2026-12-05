# baseline-bare-2

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Grep] (?i)lookbook`
2. `[Grep] (?i)lookbook`
3. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-bare-2; grep -rniEl "lookbook|view_?component|preview" kgs app 2>/dev/null | grep -v node_modules | head -40; ls kgs app`
4. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-bare-2; cat app/Gemfile; find app -type f | head -50; ls -R kgs/rails | head -60; grep -rniE "lookbook|view_?component|component preview|stateful" kgs/rails kgs/dhh | head -30`
5. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-bare-2/app; for f in app/components/* test/components/previews/*; do echo "== $f"; cat $f; done`
6. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-bare-2/kgs; grep -rniE "stateful|interactive preview|storybook|preview.{0,40}state|state.{0,40}preview|@param|stimulus" --include=*.md . | grep -v "^./docs/" | head -40`

## Final answer

Yes, with two different meanings of "stateful," but your skills repo doesn't cover this. The only "lookbook" mentions in `kgs` are the Severance pitch technique (`design-prototyping/references/pitch-and-influence.md:13`). There's nothing on the Lookbook gem or ViewComponent previews. So the answer below is based on how Lookbook works and on your app's code, not on a skill.

**How Lookbook works:** each preview is a fresh server render inside an iframe. Nothing carries over between renders on the server. That leaves two ways to get state:

**1. State you set from the preview UI, using `@param`**
Lookbook turns annotated method arguments into controls in its Params panel. Changing a control re-renders the preview with the new value. `InboxComponent` already takes `selected_id:` from outside, so this fits:

```ruby
class InboxComponentPreview < ViewComponent::Preview
  # @param selected_id [Integer] select { choices: [1, 2, 3] }
  # @param all_read toggle
  def default(selected_id: nil, all_read: false)
    threads = [
      { id: 1, from: "Ana",   subject: "Quarterly numbers", unread: true },
      { id: 2, from: "Ben",   subject: "Re: launch plan",   unread: false },
      { id: 3, from: "Chloe", subject: "Lunch?",            unread: false }
    ]
    threads.each { _1[:unread] = false } if all_read
    render InboxComponent.new(threads:, selected_id:)
  end
end
```

The values live in the Lookbook URL, so you can share or bookmark a specific state. Add separate preview methods (`with_selection`, `empty`, `all_unread`) for states you want listed in the sidebar.

**2. Clicking inside the preview, using your Stimulus controller**
The template already has `data-controller="inbox"` and `data-action="click->inbox#select"`. Two things are missing, though:
- **There's no `inbox_controller.js`.** The only files in the app are the component, its template and the preview. Clicking does nothing right now, in Lookbook or anywhere else.
- **The preview has no JavaScript loaded.** Lookbook renders previews with a layout, and the iframe only gets your JS if that layout includes `javascript_importmap_tags`. Set one with `layout "component_preview"` on the preview class, or with `config.view_component.default_preview_layout`.

With both in place, clicks change the selection in the browser. That state resets on every re-render or param change, which is normal.

**Design note from your repo:** `design-systems/references/component-api-contracts.md:116` says a reusable stateful component should work both "controlled" (the parent passes the value in) and "uncontrolled" (it keeps its own state). Here, the `selected_id:` argument is the controlled side, and Lookbook params exercise it. The Stimulus controller would be the uncontrolled side. Your `rails/references/dhh-style` notes also argue against ViewComponents in favour of partials, but that's a separate decision.

I can add the `@param` preview, a preview layout and a minimal `inbox_controller.js` if you'd like.

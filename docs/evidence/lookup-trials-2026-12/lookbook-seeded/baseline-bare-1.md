# baseline-bare-1

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Grep] (?i)lookbook`
2. `[Grep] (?i)lookbook`
3. `[Grep] (?i)lookbook|view_?component|component preview|previews?/`
4. `[Grep] (?i)lookbook|view_?component|preview`
5. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-bare-1/app/test/components/previews/inbox_component_preview.rb`
6. `[Read] /tmp/lookup-trials-ka_dd4aq/baseline-bare-1/app/app/components/inbox_component.rb`
7. `[Grep] (?i)lookbook|view_component|rails`
8. `[Grep] (?i)lookbook|view_?component|stateful|preview`
9. `[Grep] (?i)lookbook|stateful|@param|preview class|ViewComponent::Preview`

## Final answer

Your skills repo doesn't cover Lookbook. The only "lookbook" in `kgs` is the Severance pitch technique in `design-prototyping/references/pitch-and-influence.md:13`, which is unrelated. The Rails skill doesn't mention Lookbook either; it only advises against ViewComponent in favor of partials (`rails/references/dhh-style/frontend.md:30`). So this answer is from general knowledge of Lookbook, not from your skills.

**Short answer: not on the server, but you can get close.** Lookbook renders each preview method fresh on every request, so the Ruby side keeps no state between renders. You have two practical options.

**1. Preview params (state you set from the UI).** Lookbook's `@param` tags add controls to the Params panel. They pass values into the preview method and keep them in the URL. That suits `InboxComponent`'s `selected_id`:

```ruby
class InboxComponentPreview < ViewComponent::Preview
  # @param selected_id select { choices: [nil, 1, 2, 3] }
  def default(selected_id: nil)
    render InboxComponent.new(selected_id: selected_id&.to_i, threads: [
      { id: 1, from: "Ana", subject: "Quarterly numbers", unread: true },
      { id: 2, from: "Ben", subject: "Re: launch plan", unread: false },
      { id: 3, from: "Chloe", subject: "Lunch?", unread: false }
    ])
  end
end
```

Changing the control re-renders the preview with the new value. Separate methods like `with_selection` or `all_read` also work for fixed scenarios.

**2. Client-side state (real interactivity).** You already have `stimulus-rails`. If the component uses a Stimulus controller, for example to select a thread on click, it runs inside the preview iframe as long as the preview layout loads your JS. Point `config.view_component.default_preview_layout` (or `layout "..."` in the preview class) at a layout that includes `javascript_importmap_tags`. That state lasts until the preview reloads.

What you can't do is keep server-side state across interactions, such as clicking a thread and having a later render remember it, unless you store it yourself in the session or the database. That's usually a sign it belongs in a system test rather than a preview.

I haven't checked the exact `@param` syntax against your installed Lookbook version, so check it against the Lookbook docs if the control doesn't appear.

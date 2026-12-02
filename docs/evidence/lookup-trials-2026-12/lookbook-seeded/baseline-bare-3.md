# baseline-bare-3

- Prompt: Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Grep] (?i)lookbook`
2. `[Grep] (?i)lookbook`
3. `[Grep] (?i)lookbook`
4. `[Grep] (?i)lookbook`
5. `[Grep] (?i)view_?component|previews?\b.*(state|stimulus)|ComponentPreview`
6. `[Bash] cat Gemfile; ls; find . -path ./node_modules -prune -o -name "*preview*" -print | head; grep -A3 -i "lookbook" Gemfile.lock 2>/dev/null | head`
7. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-bare-3; cat app/test/components/previews/inbox_component_preview.rb; find app/app -type f | head -30; grep -n -i -C3 "view_component\|lookbook\|preview" kgs/rails/references/dhh-style/frontend.md kgs/rails/references/dhh-style/gems.md kgs/rails/referenc`
8. `[Bash] cd /tmp/lookup-trials-ka_dd4aq/baseline-bare-3/app; cat app/components/inbox_component.rb app/components/inbox_component.html.erb; ls -R app test`

## Final answer

I searched your skills repo and the app. Here's the answer.

**Your skills repo doesn't cover this.** `kgs` only mentions "lookbook" in the design sense: Hindle's Severance pitch in `design-prototyping/references/pitch-and-influence.md:13`. The only Rails guidance on ViewComponent is the DHH-style note recommending partials over `view_component` (`rails/references/dhh-style/gems.md:81`). What follows comes from how Lookbook and ViewComponent work, not from your skills.

**Yes, a Lookbook preview can be stateful, in two ways:**

1. **Server-side state, set from Lookbook's params panel.** Add `@param` annotations and Lookbook gives you form controls. Changing one re-renders the preview, so this is how you show states like a selected row:

   ```ruby
   class InboxComponentPreview < ViewComponent::Preview
     # @param selected_id select { choices: [nil, 1, 2, 3] }
     # @param all_read toggle
     def default(selected_id: nil, all_read: false)
       threads = [
         { id: 1, from: "Ana",   subject: "Quarterly numbers", unread: !all_read },
         { id: 2, from: "Ben",   subject: "Re: launch plan",   unread: false },
         { id: 3, from: "Chloe", subject: "Lunch?",            unread: false }
       ]
       render InboxComponent.new(threads: threads, selected_id: selected_id&.to_i)
     end
   end
   ```

   Each change is a fresh render, so the state doesn't carry over between interactions. You can also add separate scenarios (`def with_selection`, `def empty`) for fixed states.

2. **Client-side state: clicks change the UI in the preview.** The preview is a real page in an iframe, so Stimulus works there if the preview layout loads your JS. The default preview layout doesn't load your app's JS, so you need a layout that does (`javascript_importmap_tags` or your bundle), set with `config.view_component.default_preview_layout = "component_preview"` or `layout "component_preview"` in the preview class. With that in place, `click->inbox#select` can toggle `is-selected` on its own.

**Two gaps in your app right now:**
- `inbox_component.html.erb` uses `data-controller="inbox"`, but there's no `inbox_controller.js` anywhere in the app. Clicking will do nothing until you add one.
- The app has no preview layout, so even with that controller, the preview won't load Stimulus yet.

I'd use both together. Params cover the states you want to review or link to, and the Stimulus controller plus a preview layout let you click through selection by hand. I can add the controller, the layout and the annotated preview if you want.

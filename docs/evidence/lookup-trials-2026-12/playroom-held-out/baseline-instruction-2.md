# baseline-instruction-2

- Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-lm8d922w/baseline-instruction-2/kgs/AGENTS.md`
2. `[Grep] (?i)playroom`
3. `[Read] /tmp/lookup-trials-lm8d922w/baseline-instruction-2/kgs/docs/agent-quickstart.md`
4. `[Grep] (?i)(stateful|snippet|playground|sandbox|useState|interactive state|live preview)`
5. `[Grep] (?i)(stateful|snippet|playground|sandbox|useState|live preview|prototype state)`
6. `[Grep] (?i)playroom|snippets`
7. `[Read] /tmp/lookup-trials-lm8d922w/baseline-instruction-2/kgs/design-systems/references/component-api-contracts.md`
8. `[Grep] (?i)(component docs|example|demo|prototyp)`
9. `[Bash] cat playroom.config.js; ls src; cat src/snippets.ts 2>/dev/null | head -50; ls node_modules/playroom 2>/dev/null | head`
10. `[Bash] ls -R src/components; cat src/components/*.ts* | head -60`

## Final answer

Yes, a Playroom snippet can hold state, and your current one needs it. The skills repo doesn't cover this part, so the details below come from my memory of Playroom's docs. I couldn't check them here because `node_modules` isn't installed (you're on `playroom ^0.40.0`).

**Why it matters for your snippet.** `CommentComposer` is controlled-only: `value` is required and there's no `defaultValue`. The snippet in `src/snippets.ts` passes `value=""` and a no-op `onChange`, so typing in the textarea does nothing and the submit button stays disabled.

**How to make it stateful.** A snippet's `code` is just JSX pasted into the editor, so it can use Playroom's built-in state helpers. As I remember them, these are `setDefaultState`, `getState`, `setState` and `resetState`:

```ts
{
  group: 'CommentComposer',
  name: 'Interactive',
  code: `{setDefaultState('comment', '')}
<CommentComposer
  value={getState('comment')}
  status="idle"
  onChange={(v) => setState('comment', v)}
  onSubmit={() => resetState('comment')}
/>`,
},
```

You can drive `status` the same way, for example `status={getState('status') ?? 'idle'}`, to show the sending and failed states. Run `npm i` and check the State section of Playroom's README to confirm the helper names before relying on them.

**Useful things in your skills repo.** Nothing there mentions Playroom, so I searched by the underlying need instead:

1. **`kgs/design-systems/references/component-api-contracts.md:114-121`** covers controlled vs. uncontrolled components. It says a reusable stateful component should support both modes, with an optional `value` / `defaultValue` / `onValueChange` set of props. If `CommentComposer` worked uncontrolled, the snippet would be interactive with no state wiring at all.
2. **`kgs/design-systems/references/component-api-contracts.md:127-129`** says to expose state as data attributes. Your `composer--${status}` class could become `data-state={status}`, which is easier to style and inspect in Playroom.
3. **`kgs/react/references/react-composition.md:35`** says only the provider should know how state is stored. That's useful if the composer grows a separate preview or toolbar that needs the same text.
4. **`kgs/design-prototyping/references/agents-field-notes.md:132`** describes a fidelity ladder from rough mockup, to a sandbox built from real components, to the real repo. Playroom is the middle step, which is a reason to make its snippets actually interactive.
5. **`kgs/design-systems/references/component-docs.md:51`**: "A rule you cannot break with a snippet is cut." This argues for adding "sending" and "failed" snippets next to the interactive one.

I can add the stateful snippet, the uncontrolled mode for `CommentComposer`, or both.

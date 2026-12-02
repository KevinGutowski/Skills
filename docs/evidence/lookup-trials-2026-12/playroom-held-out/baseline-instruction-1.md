# baseline-instruction-1

- Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-lm8d922w/baseline-instruction-1/kgs/AGENTS.md`
2. `[Grep] (?i)playroom|stateful|useState|interactive (prototype|snippet|example)|prototype state`
3. `[Read] /tmp/lookup-trials-lm8d922w/baseline-instruction-1/kgs/README.md`
4. `[Grep] (?i)(lookup|search by|look up).*(need|plain)|playground|sandbox|prototyp\w* .*state|state.*prototyp`
5. `[Grep] (?i)look ?up|search|find`
6. `[Grep] (?i)controlled|uncontrolled|default\w*.*prop|demo state|component (preview|demo|docs)|live (preview|example)`
7. `[Grep] (?i)playroom|snippets`
8. `[Read] /tmp/lookup-trials-lm8d922w/baseline-instruction-1/kgs/design-systems/references/component-api-contracts.md`
9. `[Bash] cat playroom.config.js && grep -n playroom package.json && ls; ls node_modules/playroom 2>/dev/null | head`
10. `[Bash] find src -type f | head -50 && cat src/snippets.ts`
11. `[Bash] cat src/components/CommentComposer.tsx src/components/index.ts`

## Final answer

Yes, but not with the snippet as it stands. Right now it's frozen.

**Why it's frozen.** In `src/snippets.ts`, the snippet passes `value=""` and `onChange={() => {}}`. `CommentComposer` is fully controlled: it has no state of its own. So typing does nothing, and the button stays disabled because the value is always empty. A Playroom snippet is just a JSX string, not a function body, so you can't call `useState` inside it.

**Two ways to make it stateful:**

1. **Add a small demo wrapper for Playroom (recommended).** Write a `CommentComposerDemo` that keeps `value` and `status` in `useState` and fakes a submit (`sending`, then `idle` or `failed`). Export it from the file you point Playroom's `components` setting at, then make the snippet `<CommentComposerDemo />`. The real component stays clean and the snippet becomes fully clickable.
2. **Let the component hold its own state.** Add `defaultValue` and make `value`, `defaultValue` and `onChange` all optional. If `value` isn't passed, the component manages it internally. The snippet can then be `<CommentComposer defaultValue="" status="idle" onSubmit={() => {}} />`. That only covers the text; `status` would still need a wrapper or a `defaultStatus` prop.

Playroom also has a `scope` setting that can hand helper functions to snippet code, and some design systems use it to offer state helpers. I haven't checked whether Playroom 0.40, the version you have, includes anything like that by default, so I wouldn't rely on it without reading its docs.

**From your skills repo.** Nothing in it mentions Playroom. Searching for the underlying need (letting a component keep its own state, and demo or prototype state) turned up these:

- `design-systems/references/component-api-contracts.md:114-121`: the rules on letting a component be either controlled or keep its own state. Name the three props `value` / `defaultValue` / `onValueChange` and make all three optional. Call the change handler in both modes. Treat a missing `value` as "the component manages it". This is the guide for option 2.
- `design-systems/references/component-docs.md:24`: component examples should cover every state that looks or behaves differently. For you that means separate snippets for `sending` and `failed`, alongside the interactive one.
- `react/references/react-composition.md:35`: only the wrapper (the provider) should know how state is kept, so the same parts work with `useState` or a store. That supports keeping the demo state in a wrapper (option 1).
- `design-prototyping/SKILL.md:45`: working prototypes expose loading and pressed states that static mockups hide. That's the reason to make the `sending` and `failed` states reachable in Playroom.

Want me to add the demo wrapper and the extra snippets?

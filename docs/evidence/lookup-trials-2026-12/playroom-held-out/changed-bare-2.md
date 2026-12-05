# changed-bare-2

- Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Grep] (?i)playroom`
2. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-2/kgs && git log --oneline | head; find . -path ./.git -prune -o -type f -print | head -100`
3. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-2; ls app; find app -path '*/node_modules' -prune -o -type f -print | head -30; grep -ril playroom app --exclude-dir=node_modules | head; ls kgs; python3 kgs/scripts/find_skill.py --help 2>&1 | head -20`
4. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-2; cat app/playroom.config.js app/src/snippets.ts app/src/components/CommentComposer.tsx app/src/components/index.ts app/package.json; python3 kgs/scripts/find_skill.py "stateful snippet in a component playground prototype" ; python3 kgs/scripts/fin`
5. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-2/kgs; grep -n -i -A25 "find-by-need: Stateful prototype" design-prototyping/SKILL.md design-craft/references/worst-case-data.md working-with-ai/references/ai-ui-direction.md; grep -n -i -B2 -A12 "Stateful prototype" docs/find-by-need.md; grep -n -A`
6. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-2/kgs; grep -n -i -E "stateful|variant picker|tuning panel|harness|state" design-prototyping/SKILL.md | head -40; echo ----; grep -n -i -E "toggle|worst case|Demo|Empty|Huge|stateful" design-craft/references/worst-case-data.md | head -30; echo ----;`
7. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-2/kgs; grep -n -i -B2 -A20 "picker harness" design-prototyping/references/methods.md | head -60`

## Final answer

Yes. Your skills repo has no mention of Playroom. Its finder (`scripts/find_skill.py`) still maps this question to three skills, under "Stateful prototype" in `docs/find-by-need.md:20`.

**The Playroom part.** Playroom has a small state API that you can call inside snippet code: `setDefaultState`, `getState`, `setState` and `resetState`. I'm working from memory here, because Playroom isn't installed in this app. Check the README for the 0.40 you have before you rely on it. `CommentComposer` is fully controlled, so the current snippet can never change. Its `onChange={() => {}}` throws every keystroke away. A stateful version of the snippet in `src/snippets.ts` would be:

```tsx
{setDefaultState('value', '')}
{setDefaultState('status', 'idle')}
<CommentComposer
  value={getState('value')}
  status={getState('status')}
  onChange={(v) => setState('value', v)}
  onSubmit={() => setState('status', 'sending')}
/>
```

**What your skills add:**

1. **Keep it clickable, but still show every state.** `design-craft/references/worst-case-data.md:31-33` says to change the data, not the component. Cover a demo case, a worst case, empty, one item, and a huge case. Here, that means a working snippet plus fixed ones for `sending`, `failed`, whitespace-only text and a very long comment.
2. **Find missing states by using it.** `working-with-ai/references/ai-ui-direction.md:110` says to build it, then operate it and add the states it reveals. The stateful snippet already shows one: nothing ever leaves `sending`. You'd want a way to resolve it to `idle` (and clear the text) or to `failed`.
3. **Switch between versions in context.** `design-prototyping/references/methods.md:86-100` covers the picker harness. Name each variant after its direction, show one at a time at full size, and judge it with realistic surroundings. Playroom's frames at 375/768/1280 already cover the different widths.
4. **Let the component manage its own state.** `design-systems/references/component-api-contracts.md:116-119` says a reusable stateful component should support controlled and uncontrolled use. If `CommentComposer` took `defaultValue` and made `onChange` optional, a plain `<CommentComposer />` would work in Playroom with no state code at all.

Want me to update `snippets.ts` with the stateful snippet and the fixed-state set?

# changed-bare-1

- Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Grep] (?i)playroom`
2. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-1/kgs && git log --oneline -5 && find . -path ./.git -prune -o -type f -print | head -100`
3. `[Bash] ls -la /tmp/lookup-trials-lm8d922w/changed-bare-1/kgs; find /tmp/lookup-trials-lm8d922w/changed-bare-1/kgs -type f | head -100`
4. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-1; cat kgs/AGENTS.md; echo ----; find app -path app/.git -prune -o -type f -print | head -50; echo ----; grep -ril "playroom\|snippet" app --exclude-dir=.git --exclude-dir=node_modules | head; echo ----; python3 kgs/scripts/find_skill.py --help 2>&1`
5. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-1; cat app/playroom.config.js app/src/snippets.ts app/src/components/CommentComposer.tsx app/package.json; echo ----; python3 kgs/scripts/find_skill.py "stateful interactive prototype snippet with state, component playground"; python3 kgs/scripts/fi`
6. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-1/kgs; grep -n -i -A25 "stateful prototype" design-prototyping/SKILL.md design-craft/references/worst-case-data.md working-with-ai/references/ai-ui-direction.md docs/find-by-need.md | head -150`
7. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-1/kgs; grep -n -i -B2 -A20 "variant picker\|harness\|tuning panel" design-prototyping/SKILL.md | head -90; echo ====; grep -n -i -B2 -A20 "worst case\|toggle" design-craft/references/worst-case-data.md | head -70; echo ====; grep -n -i -B2 -A12 "tou`
8. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-1; ls app/node_modules/playroom 2>&1 | head -3; grep -n -i -A18 "picker harness" kgs/design-prototyping/references/methods.md | head -40`

## Final answer

Yes, the snippet can be stateful. Your skills repo has no "Playroom" match, but `find_skill.py "stateful prototype…"` brought up the method behind your question.

## Playroom: yes

Playroom has built-in state helpers you can use in the editor code and in snippets: `setDefaultState`, `getState`, `setState` and `resetState`. One caveat: `node_modules` isn't installed here, so I couldn't check these against your `playroom ^0.40.0`. This is from my knowledge of Playroom.

Your snippet in `src/snippets.ts:5` currently passes `value=""` and empty `onChange`/`onSubmit` handlers, so the textarea never changes when you type. A stateful version:

```ts
{
  group: 'CommentComposer',
  name: 'Interactive',
  code: `{setDefaultState('value', '')}
{setDefaultState('status', 'idle')}
<CommentComposer
  value={getState('value')}
  status={getState('status')}
  onChange={v => setState('value', v)}
  onSubmit={() => setState('status', 'sending')}
/>`,
},
```

## What your skills repo adds

1. **You can click it and still see every state.** `design-craft/references/worst-case-data.md` (steps 2–3 and rule 3) says to change the data, not the component. Add a plain row of buttons above the composer: `idle`, `sending`, `failed`, `empty`, `long text`. Each one calls `setState` for both `status` and `value`. Then you can type in it and also jump straight to the `failed` state, which you otherwise can't reach without a backend.
2. **Use realistic worst-case values.** The same file has a catalog of worst cases: a very long comment with no spaces, a single character, whitespace only (your button is disabled on `value.trim() === ""`), and translated text that runs longer. Make each one a preset button or its own snippet. Use real-looking text, not a string of 5,000 `a`s.
3. **Keep the switcher looking like a tool.** From `worst-case-data.md` step 3 and `design-prototyping/references/methods.md:95`: style the buttons plainly, keep them out of the design system's look, and switch instantly with no animation.
4. **Use it to find missing states.** `working-with-ai/references/ai-ui-direction.md:110` says to operate the component and add the states that show up. Using it would likely reveal a few: submitting doesn't clear the text after sending, nothing moves `sending` to success or `failed`, and the `failed` state has no retry.
5. **Compare variants one at a time.** If you're testing improvements rather than just states, `design-prototyping/SKILL.md:59` and `methods.md:86–100` say to show 3–5 clearly different named variants one at a time at full size. Your Playroom `widths` (375/768/1280) already cover the advice to check at the real container width and at narrow sizes.

**A search miss to record:** `docs/find-by-need.md:20` lists Lookbook, Storybook, Ladle and Histoire as other names for this need, but not Playroom. Adding "Playroom" there (and an observed-request row) would let a keyword search find it next time. I haven't edited the repo or the app.

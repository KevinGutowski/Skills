# changed-bare-3

- Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Grep] (?i)playroom`
2. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-3/kgs && git log --oneline -5; find . -path ./.git -prune -o -type f -print | head -100`
3. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-3; sed -n 1,80p kgs/docs/agent-quickstart.md; echo ----; ls kgs; ls kgs/skills 2>/dev/null | head -80; echo ----; ls -a app; grep -ril playroom app --exclude-dir=node_modules --exclude-dir=.git | head`
4. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-3; cat app/playroom.config.js app/package.json; find app/src -type f | head; echo ----; cd kgs; python3 scripts/find_skill.py "stateful prototypes, snippets that hold state and interactions in a component sandbox" 2>&1 | head -40`
5. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-3; cat app/src/snippets.ts app/src/components/index.ts app/src/components/CommentComposer.tsx; cd kgs; grep -n -A40 "find-by-need: Stateful prototype" working-with-ai/references/ai-ui-direction.md design-craft/references/worst-case-data.md; grep -n `
6. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-3/kgs; grep -n -i -B2 -A12 "variant picker\|tuning panel\|harness" design-prototyping/SKILL.md | head -90; echo =====; grep -n -i -B2 -A15 "worst case\|toggle" design-craft/references/worst-case-data.md | head -60; echo ====; grep -n -i -B2 -A10 "to`
7. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-bare-3; ls app/node_modules 2>&1 | head -3; grep -n -i -A25 "picker harness" kgs/design-prototyping/references/methods.md | head -45`

## Final answer

Yes, a Playroom snippet can be stateful. Your skills repo doesn't mention Playroom anywhere; a grep for "playroom" finds nothing. Its quickstart says to search by need instead (`docs/agent-quickstart.md`). The search `find_skill.py "stateful prototypes…"` led to the material you're probably after. `docs/find-by-need.md:28` already records this same question about Lookbook from 2026-12-01, so Playroom is the same miss with a different tool name.

## Playroom itself

A snippet's `code` is just a JSX string run in Playroom's editor. Playroom also gives that editor built-in state helpers: `setDefaultState`, `getState`, `setState` and `resetState`. I'm going from memory of Playroom's docs here: `node_modules` isn't installed, so I couldn't check them against your `playroom@^0.40.0`. Your `CommentComposer` is fully controlled, so it fits well:

```ts
{
  group: 'CommentComposer',
  name: 'Interactive',
  code: `{setDefaultState('value', '')}
{setDefaultState('status', 'idle')}
<CommentComposer
  value={getState('value')}
  status={getState('status')}
  onChange={(v) => setState('value', v)}
  onSubmit={() => setState('status', 'sending')}
/>`,
},
```

Right now `src/snippets.ts` only has a static `Default` with no-op handlers, so nothing in it can be clicked.

## What the skills repo suggests

1. **Keep it clickable, and still show every state.** In `design-craft/references/worst-case-data.md` (steps 2–3), every state comes in at the data boundary, never by editing the component. Wiring the toggle (step 3) means adding a switcher with fixed states: Demo, Worst case, Empty, One and Huge. For Playroom, that means one snippet per state next to the interactive one: `Sending`, `Failed`, `Empty` (the button is disabled), and a worst-case `value` such as a very long unbroken string. Rule 6 says the toggle never ships; Playroom handles that already, because it's a dev-only tool.
2. **Find missing states by using it.** Rule 7 in `working-with-ai/references/ai-ui-direction.md:110` says to operate the live component and add the states it reveals. For example, the interactive snippet above can never leave `sending`, which shows that the success path and retry-from-`failed` aren't designed yet. Add `onSubmit` logic that moves to `failed`, and check that retrying works.
3. **Check at real widths.** Step 4 of the same worst-case file says to test at the component's real container width, at 320px and at the widest layout. Your config's `widths: [375, 768, 1280]` covers the widest case, but think about adding 320 and the composer's actual container width.
4. **A variant picker for design options.** If you're comparing composer directions rather than states, see `design-prototyping/SKILL.md:59` and `references/methods.md:86`. Use 3–5 structurally different variants with names like "Quiet" or "Inline", not "Option A". Each one should fully work, be judged at full size, and sit in a realistic setting, such as a comment thread above the composer.

I can add the interactive and per-state snippets to `src/snippets.ts` if you'd like. I could also add a Playroom row to `docs/find-by-need.md` so the next lookup doesn't miss it.

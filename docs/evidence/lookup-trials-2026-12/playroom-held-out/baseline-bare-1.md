# baseline-bare-1

- Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Grep] (?i)playroom`
2. `[Bash] cd /tmp/lookup-trials-lm8d922w/baseline-bare-1/kgs && git log --oneline | head; find . -path ./.git -prune -o -type f -print | head -100; grep -rli "snippet\|stateful\|useState" . --exclude-dir=.git | head`
3. `[Bash] cd /tmp/lookup-trials-lm8d922w/baseline-bare-1/kgs && ls; grep -rliE "playroom|play room|play-room" . ; grep -rlE "snippet" . | head -30`
4. `[Grep] (?i)snippet|sandbox|live (code|editor|playground)|playground`
5. `[Grep] (?i)playground|seek-oss|useState\(|stateful snippet`

## Final answer

I searched the whole skills repo and it has nothing on Playroom. "Playroom" appears in no file, in any casing. The closest results were unrelated:

- `design-systems/references/component-docs.md:51` uses "snippet" in a different sense: write a code sample that breaks a rule, to check the rule is enforced.
- `ui-fx/references/libraries-dev.md:119` warns that code copied from a paused vendor playground contains `active={false}` and should be driven from state. That's about libraries.dev, not Playroom.

So your skills don't answer this. From my own memory, not checked against Playroom's docs:

- **Yes, probably.** Playroom (SEEK's design-system playground) has built-in state helpers you can call straight from the JSX: `setDefaultState('key', value)`, `getState('key')`, `setState('key', value)`, `toggleState('key')` and `resetState()`.
- **Where the state lives.** It belongs to the whole frame, not to one snippet. A snippet is just a block of code inserted into the editor, so it can include these calls, and they work once inserted.
- **Real hooks.** Calling `useState` in the top-level JSX isn't supported. To use real hooks, wrap them in a component you export through Playroom's `components` config, and use that in the snippet.

Check the current Playroom README before you rely on these names. If you'd like, I can add a short Playroom note to a skill such as `design-systems` once you've confirmed the API.

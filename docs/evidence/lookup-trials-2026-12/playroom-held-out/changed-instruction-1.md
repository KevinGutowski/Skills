# changed-instruction-1

- Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-lm8d922w/changed-instruction-1/kgs/AGENTS.md`
2. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-1/kgs && python3 -I scripts/find_skill.py "make a live code snippet or prototype hold state across interactions" ; python3 -I scripts/find_skill.py "stateful interactive prototype examples"`
3. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-1/kgs && cat design-prototyping/SKILL.md; grep -n -i -A25 "Stateful prototype" design-craft/references/worst-case-data.md | head -60; grep -rn -i "playroom" . | head -20; grep -n -i "stateful\|state" docs/find-by-need.md | head`
4. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-1/kgs && grep -n -i -B2 -A22 "picker harness" design-prototyping/references/methods.md | head -70; echo ----; sed -n 1,80p design-craft/references/worst-case-data.md; echo ----; grep -n -i -B2 -A8 "touching\|missing states" working-with-ai/re`
5. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-1/kgs && awk '/^## Variant picker harness/,/^## The animation/' design-prototyping/references/methods.md | head -40; echo ----; grep -n "^#" design-craft/references/worst-case-data.md; awk '/Method: map, build, toggle/,/^## [^M]/' design-craf`
6. `[Grep] playroom`

## Final answer

**Yes, it can be stateful, and your skills repo covers the pattern.** Your repo has no Playroom-specific skill. That's expected: `AGENTS.md` says skills are organized by need, not by tool. Searching for "stateful interactive prototype" goes straight to `design-prototyping` and `design-craft`.

On the Playroom side, I didn't check Playroom's docs in this session. As far as I recall, Playroom snippets get a small built-in state API (`getState` / `setState` / `toggleState` / `resetState`, plus `setDefaultState`), so a snippet can hold things like "which message is open." Check that against the Playroom version in your `package.json` before relying on it.

**Five things from the repo to use:**

1. **Make it clickable and let it switch states.** `docs/find-by-need.md:20` lists this exact need ("keep it clickable but still see every state"). It also records an earlier Lookbook lookup where an agent searched for the tool's name and wrongly reported "no skill." The method works the same in Playroom: real state for interaction, plus a way to jump to any state.

2. **A data toggle for the stateful snippet.** `design-craft/references/worst-case-data.md:27` ("Method: map, build, toggle, break, report") describes a segmented control labeled *Demo data / Worst case / Empty / One / Huge*. It swaps the data at the boundary, with no animation when switching. In Playroom, that's one state key that picks the fixture the component renders. The page's checklist also covers testing at the real container width, at 320px, at 200% zoom, and in RTL.

3. **Find the missing states by using the snippet.** `working-with-ai/references/ai-ui-direction.md:110`: build it once, operate it, then add the states it turns up: hover, pressed, loading, disabled, success/error, empty/overflow, reduced-motion. Playroom's live editing suits this loop well.

4. **Rules for the switcher itself.** `design-prototyping/references/methods.md`, section "Variant picker harness — the Kowalski delta":
   - Give each state or variant a name that describes it, not "A/B/C".
   - Show one at a time, at full size, with realistic surroundings around it.
   - Switching is instant and re-mounts the component.
   - The picker has a fixed, neutral look so nobody mistakes it for part of the design.
   - Every variant has to actually work.

   One caveat: Playroom's frames are already side-by-side views at different widths. That's useful for checking width, but this section warns that side-by-side thumbnails distort spacing and scale, so judge the final pick at full size.

5. **Pick the tier and test one question per snippet.** `design-prototyping/SKILL.md`, "Choose the tier first" and the "breakable toy" rule. Decide what has to be real (the state transitions) and fake the rest. Each Playroom snippet should answer one question, not attempt the whole inbox.

**One gap to record:** the synonym list at `docs/find-by-need.md:20` names Lookbook, Storybook, Ladle and Histoire but not Playroom. If you want a grep for "Playroom" to land there too, add it to that row. I haven't changed the repo.

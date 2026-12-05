# changed-instruction-2

- Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-lm8d922w/changed-instruction-2/kgs/AGENTS.md`
2. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-2/kgs && python3 scripts/find_skill.py "make a live component snippet hold interactive state in a prototype" ; python3 scripts/find_skill.py "stateful prototypes with interactive state"`
3. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-2/kgs && grep -rn -i -A25 "find-by-need: Stateful prototype" design-prototyping/SKILL.md design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-craft/references/worst-case-data.md working-with-ai/r`
4. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-2/kgs && grep -rn -i "stateful" --include=*.md . | head -40; echo ---; grep -rli "playroom" . | head`
5. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-2/kgs && wc -l design-prototyping/SKILL.md design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-craft/references/worst-case-data.md working-with-ai/references/ai-ui-direction.md design-prototypin`
6. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-2/kgs && sed -n 1,72p design-prototyping/SKILL.md; echo =====; sed -n 86,103p design-prototyping/references/methods.md; echo =====; sed -n 33,53p design-prototyping/references/agents-field-notes.md; echo =====; sed -n 17,42p design-craft/refe`

## Final answer

Yes, it can. The skills repo doesn't mention Playroom by name, which is expected because it's organised by method. Searching it for "stateful prototypes" found the right material. On Playroom itself, from memory rather than the repo, so check against your version's docs: snippets accept state helpers, `setDefaultState('key', value)`, `getState('key')` and `setState('key')`. That lets a snippet keep things like a selected row, an open drawer or a toggled filter while you click around.

The repo's lessons say making it clickable is only half the job. You also need to be able to jump to any state on demand. Five things to use:

1. **A state switcher next to the live component.** `design-prototyping/references/agents-field-notes.md` (§ "The converging variant loop"): "When the design has meaningful states, add toggle buttons that flip the mock between them (an inbox: full vs empty)." In Playroom, put a small control row at the top of the snippet that calls `setState('dataset')` and drive the component from `getState('dataset')`. It stays clickable, and every state is one tap away.

2. **Fixed datasets: Demo, Worst case, Empty, One, Huge.** `design-craft/references/worst-case-data.md` (§ "Decision rules" and "Method: map, build, toggle, break, report"):
   - "Change the data, not the component." Swap fixtures where the data comes in, never by editing the markup.
   - The empty list, the count of exactly 1 and short or missing values break more often than long ones.
   - Use plausible values or ones taken from the schema, never random filler.
   - Keep the fixture afterwards as a regression check.

   In Playroom, keep the fixtures in a shared scope or snippets file so every snippet can import the same datasets.

3. **Switcher rules.** `design-prototyping/references/methods.md` (§ "Variant picker harness — the Kowalski delta"):
   - The switcher is harness chrome. Give it a fixed, neutral look that never uses project tokens, so nobody mistakes it for part of the design.
   - Switching is instant and re-mounts the component, so entrance animations replay.
   - Name each state for what it is, not "Option A".
   - Flip through every state yourself before handing it off.

4. **Find missing states by using it.** `working-with-ai/references/ai-ui-direction.md` (rule 7 under "Direct the loop"): once it's built, operate the component and add whatever states it shows you're missing. These include idle, hover, pressed, loading, disabled, success/error, empty/overflow and reduced-motion. Playroom's state helpers make it cheap to add each one as you find it.

5. **Tuning panels for values you're dialling in.** `design-prototyping/references/agents-field-notes.md` (§ "Tuning panels") and `design-prototyping/SKILL.md` (Tier 3, pattern 3): put a panel beside the UI with any parameter as a live control (spacing, durations, density). This works for "app states" as well as animation. A few `setState`-driven inputs do this inside a Playroom frame.

Also from `design-prototyping/SKILL.md` (pattern 5): judge the component in context, with real header and real density. "A throwaway route on its own is a vacuum." So mount the stateful snippet inside a realistic page shell rather than on a blank canvas.

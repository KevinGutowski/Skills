# changed-instruction-3

- Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-lm8d922w/changed-instruction-3/kgs/AGENTS.md`
2. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-3/kgs && python3 -I scripts/find_skill.py "make a snippet or prototype stateful, interactive state in a design sandbox" ; python3 -I scripts/find_skill.py "stateful prototypes"`
3. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-3/kgs && grep -rn -i -B2 -A25 "find-by-need: Stateful prototype" design-prototyping/SKILL.md design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-craft/references/worst-case-data.md working-with-`
4. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-3/kgs && grep -n -i "stateful" -r . | head -30; ls docs`
5. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-3/kgs && cat design-prototyping/SKILL.md | head -150; echo ======; grep -n -i -E "variant|tuning|panel|state|toggle|harness|jig" design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-prototyping/r`
6. `[Bash] cd /tmp/lookup-trials-lm8d922w/changed-instruction-3/kgs && grep -n -i -E "picker harness|variant picker|tuning panel|state switch|every state|missing states|touch" design-prototyping/SKILL.md design-prototyping/references/methods.md design-prototyping/references/agents-field-notes.md design-`
7. `[Read] /tmp/lookup-trials-lm8d922w/changed-instruction-3/kgs/design-prototyping/references/methods.md`
8. `[Bash] git ls-files | head -50; grep -rn -i "playroom" --exclude-dir=node_modules . | head`
9. `[Bash] cat playroom.config.js src/snippets.ts src/components/index.ts src/components/CommentComposer.tsx`

## Final answer

Yes. Your skills repo doesn't mention Playroom by name. Following its `AGENTS.md`, I searched by the need ("stateful prototypes") instead, and that found the right set of skills.

**On Playroom itself:** your app pins `playroom ^0.40.0`, and recent Playroom versions provide state helpers inside the editor: `getState`, `setState` and `setDefaultState`. Your one snippet in `src/snippets.ts` passes `value=""` and `status="idle"` with no-op handlers, so it's frozen. It could instead set default state and wire `onChange`/`onSubmit` to the setters, so the textarea types and Submit moves to `sending`. I'm working from memory on the exact helper signatures, so check them against the Playroom README for your version before relying on them. The skills below are about how to make it worth clicking through.

**Four things to use from the repo:**

1. **A switcher that flips between all the states** (`design-craft/references/worst-case-data.md`, steps 2–3). Put a segmented control next to the component, labelled *Demo data / Worst case / Empty / One / Huge*, and swap the data where it enters, not the markup. For `CommentComposer` I'd adapt the segments to your statuses: *idle / sending / failed*, plus an empty value, a whitespace-only value and a very long one. Your submit button is disabled on `value.trim() === ""`, so whitespace-only input is worth a segment of its own. In Playroom, the switcher's choice would set state that drives the props. Rule 6 there: "the toggle never ships", so it stays in snippets only.

2. **A tuning panel next to the UI** (`design-prototyping/references/agents-field-notes.md`, "Tuning panels", plus `design-prototyping/SKILL.md` pattern 3). The idea is to put every value you're comparing into live controls beside the component: "Anytime you're trying to manage multiple configurations… make a tuning panel." Here that would be controls for `status` and the failure message, so you can keep typing while you force a failure. Playroom's preview widths (375/768/1280) already give you the side-by-side view.

3. **Find missing states by using it** (`working-with-ai/references/ai-ui-direction.md:110`, rule 7). Once the snippet is interactive, operate it and list the states it shows you. The composer has no success state, so after posting it's unclear whether the text clears. There's no retry from `failed` other than submitting again, and nothing handles a very long comment. Those are prototyping findings, not extra snippets.

4. **Variant picker conventions** (`design-prototyping/references/methods.md:86–100`, the Kowalski delta). If you go on to try different composer designs, the mechanics carry over:
   - Give each variant a descriptive name, not Option A/B/C.
   - Switching between variants is instant and remounts the component.
   - Keep the picker's own look fixed so nobody mistakes it for part of the design.
   - "Flip through every variant yourself first."

   Playroom snippets can act as the named presets, one per variant or state.

**A gap in the repo:** the "Stateful prototype" row in `docs/find-by-need.md:20` lists Lookbook, Storybook, Ladle and Histoire as synonyms but not Playroom (or Cosmos), so a search on the tool name alone won't find it. It's worth adding them to that row.

I haven't changed any files. I can write the stateful `CommentComposer` snippets with the status switcher if you'd like.

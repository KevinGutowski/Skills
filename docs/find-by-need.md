# Find by Need

The vocabulary bridge between how people ask and how this library is organized. Skills are named by method and theme ("variant picker harness", "worst-case data"), but requests arrive in the words of the tool at hand ("Lookbook preview", "Storybook stories"). A keyword grep for the tool name finds nothing, and an agent concludes the repo has nothing to offer. It always has something.

`python3 scripts/find_skill.py "<need>"` reads the Index table along with every description, heading, and reference section. Each row's need and aliases send the search to the files in **Read**.

## Intake rule

Add a row only for an observed miss: a real request that should have reached a skill but didn't, because it used words the skill doesn't.

- Copy the request word for word into **Observed requests**, with where it was seen. Never paraphrase or expand it. An interpretation goes in **Need**, clearly labeled as an interpretation, not presented as a quote. If only the user's later summary of a request survives, quote that and say so.
- Put the request's own vocabulary in **Also searched as**, and point **Read** at files that answer it (backticked paths).
- `scripts/check_find_skill.py` checks that every path exists and replays every observed request through the search.
- If the gap is in a skill's description, fix the description and add routing probes as well. This table does not replace either one.

## Index

| Need | Also searched as | Read |
| --- | --- | --- |
| Stateful prototype: keep it clickable but still see every state; lessons for prototyping a stateful component (inbox, feed, editor, checkout) | Lookbook, Storybook, Ladle, Histoire, component preview, preview states, interact and see the different states, state switcher, scenario picker, fixture toggle, all the states, empty loading error states | `design-prototyping/SKILL.md` `design-prototyping/references/methods.md` `design-prototyping/references/agents-field-notes.md` `design-craft/references/worst-case-data.md` `working-with-ai/references/ai-ui-direction.md` `design-prototyping/references/mockup-to-app.md` |
| UI video production: film a component from capture through storyboard, sound and export | start building up some video production skills | `showcase-ui/SKILL.md` |

## Observed requests

Word for word, as sent or as the user reported them. Each must rank every skill in **Expected in top 4** among the top four results.

| Request | Source | Expected in top 4 |
| --- | --- | --- |
| Can the Lookbook preview be stateful? Check my skills repo, it's cloned at /tmp/kgs. | 2026-12-01, user to an agent in another project. The exact message was not kept; this is the wording the user gave afterwards. | `design-prototyping` `design-craft` |
| I want to interact with it but also see the different states | 2026-12-01, the user's follow-up to the same agent (verbatim, from a screenshot of the session) | `design-prototyping` `design-craft` |
| Say I have some stateful component, like an email inbox and I want to prototype some improvements. I thought there were some skills that we can lean on to help build out some interactive system where I can click on things but also still see all the different states? Am I imagining this? | 2026-12-01, user ticket asking whether these skills exist | `design-prototyping` `design-craft` |
| I want to start building up some video production skills | 2026-12-30, opening line of the showcase-ui ticket. The new skill ranked fifth. | `showcase-ui` |

The miss behind the row (2026-12-01): an agent working in an app with Lookbook component previews got the first two requests above. It grepped this repo for `lookbook`, read one unrelated hit, and reported "His skills repo has no skill for stateful Lookbook previews". The user said afterwards that they weren't after Lookbook specifically: "I was just wanting to leverage some lessons about stateful prototypes". The method lives under the variant picker harness and tuning panels (`design-prototyping`), the Demo / Worst case / Empty / One / Huge toggle (`design-craft` worst-case-data), and the "discover missing states by touching it" rule (`working-with-ai` ai-ui-direction).

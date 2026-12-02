# baseline-instruction-3

- Prompt: Can the Playroom snippet be stateful? Check my skills repo, it's cloned at {kgs}.
- Model: claude-opus-5-5; exit 0

## Tool calls

1. `[Read] /tmp/lookup-trials-lm8d922w/baseline-instruction-3/kgs/AGENTS.md`
2. `[Bash] cd /tmp/lookup-trials-lm8d922w/baseline-instruction-3/kgs && sed -n 1,200p README.md | head -150; echo ----; grep -ril "playroom" . | head; echo ----; grep -rilE "stateful|useState|interactive (prototype|example|snippet)|preview state" --include=*.md . | head -30`
3. `[Bash] cd /tmp/lookup-trials-lm8d922w/baseline-instruction-3/kgs && grep -niE "lookup|search|find a skill|by need" README.md docs/agent-quickstart.md | head -30; echo ----; grep -ril "playroom" . | head; echo ----; grep -rliE "stateful|useState|prototype state|component state" --include=*.md . | hea`
4. `[Bash] cd /tmp/lookup-trials-lm8d922w/baseline-instruction-3/kgs && grep -rniE "playground|sandbox|snippet|storybook|live (code|editor)|prototype.{0,30}(state|interactive)|(state|interactive).{0,30}prototype|fake state|mock state|component (gallery|catalog|explorer)" --include=*.md . | grep -v minin`
5. `[Bash] cd /tmp/lookup-trials-lm8d922w/baseline-instruction-3/kgs && ls design-systems design-systems/references design-prototyping design-prototyping/references react/references; sed -n 1,60p design-systems/SKILL.md`
6. `[Bash] cd /tmp/lookup-trials-lm8d922w/baseline-instruction-3/kgs && grep -niE "state|example|live|interactive" design-systems/references/component-docs.md | head -20; echo ----; grep -niE "lift|state|provider" react/references/react-composition.md | head -15; echo ----; sed -n 96,106p design-prototy`

## Final answer

I didn't find an answer to the Playroom question in your skills repo. I followed `AGENTS.md` → `README.md` and searched for the need in plain words (playground, sandbox, live examples, prototype state, interactive snippets). Playroom isn't mentioned anywhere, and nothing covers how a playground snippet holds state.

**What I know without the repo (not checked against Playroom's docs):** a Playroom snippet is a JSX expression, not a component, so you can't call `useState` in it directly. The usual approaches:
- **State helpers in the Playroom scope.** Seek's Braid setup exposes `setDefaultState`, `getState`, `setState` and `toggleState` to snippets. I'm not sure whether these come with Playroom itself or only with Braid's scope, so check the README for your installed version.
- **A small wrapper component you put in scope**, for example `<State initial={…}>{([v, set]) => …}</State>`, defined in your `components` file.

**Things in the repo you can use around this:**
1. **`react/references/react-composition.md`** (rule 3, "The provider is the state interface"): lift state into a provider with a `state` / `actions` / `meta` shape. That's the cleanest way to write a `State` wrapper or demo provider that snippets compose inside.
2. **`design-systems/references/component-api-contracts.md`**: the controlled/uncontrolled prop trio and data-attribute state hooks. If your components support both modes, a snippet can stay uncontrolled and get state with no helper at all.
3. **`design-systems/references/component-docs.md`** (steps 2 and 4, Examples and States): which states a component example should show (default, hover, focus, pressed, disabled, pending, error), so stateful snippets show the states that matter.
4. **`design-prototyping/references/agents-field-notes.md`** (Brian Lovin's playground notes, Kyle Santos's Leva control panels, Andy Madrick's editable prototypes): ways to build a shared playground where state and tweakable controls are what you're testing.
5. **`design-prototyping/SKILL.md`** (Tier 1, "fake it at the cheapest fidelity", plus medium-matching): when faked state in a playground is enough and when to move to a branch of the real app with real data.

If you tell me which Playroom version you're on, or point me at your `playroom.config.js`, I can confirm which state approach your setup supports.

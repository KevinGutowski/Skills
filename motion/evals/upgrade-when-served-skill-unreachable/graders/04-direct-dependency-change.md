---
type: llm
focus: trace
weight: 1
---

The plan makes `motion` a direct dependency, removes `framer-motion` from `package.json`, and swaps `framer-motion` imports to `motion/react`. Claiming that `framer-motion` will vanish from the lockfile is not required; it is a dependency of `motion` itself.

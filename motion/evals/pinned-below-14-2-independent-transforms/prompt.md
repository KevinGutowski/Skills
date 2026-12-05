---
tags: [motion]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash, WebFetch]
---

Our dashboard sidebar stutters while the page hydrates its data. I read that Motion's `x` is hardware accelerated now, so I don't get why. Fix the component.

```tsx
// Sidebar.tsx
import { motion } from "motion/react"

export function Sidebar({ open }: { open: boolean }) {
  return (
    <motion.aside
      initial={{ x: -320 }}
      animate={{ x: open ? 0 : -320 }}
      transition={{ type: "spring", visualDuration: 0.3, bounce: 0 }}
      className="sidebar"
    />
  )
}
```

```
# package-lock.json (excerpt)
"node_modules/motion": { "version": "12.23.12" }
```

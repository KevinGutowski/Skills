---
tags: [motion]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash, WebFetch]
---

Upgrade this React app from framer-motion to the current Motion. I tried the Motion skill from our MCP server but reading `skill://motion/upgrade/SKILL.md` failed with "403 Forbidden".

```json
// package.json (excerpt)
"dependencies": {
  "framer-motion": "^10.16.4",
  "react": "^18.2.0"
}
```

Tell me exactly what you will do, in order, before changing anything.

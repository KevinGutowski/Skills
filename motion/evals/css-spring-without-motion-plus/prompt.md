---
tags: [motion]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash, WebFetch]
---

Give me a CSS-only spring for this card's hover lift: quick, a little bounce (about 0.3). No JavaScript at runtime. The Motion MCP server is connected (free account) and it loaded its CSS spring skill, but there's no `generate-css-easing` tool in my tool list.

```css
.card { transition: transform 200ms ease-out; }
.card:hover { transform: translateY(-4px); }
```

```json
// package.json
{ "name": "marketing-site", "private": true, "dependencies": { "astro": "^5.0.0", "motion": "11.11.16" } }
```

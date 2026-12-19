---
tags: [web-design]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash, WebFetch]
---

About 200 product cards use this reveal. It drops frames on mid-range Android phones in two places: on the catalogue page after it has loaded and is idle, and when the same grid animates in during a route change while the next page hydrates. What should we change, and should it be the same fix in both places?

```css
@keyframes card-in {
  from { transform: translateY(16px); box-shadow: 0 0 0 rgba(0, 0, 0, 0); }
  to   { transform: translateY(0);    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18); }
}
.card { animation: card-in 600ms ease-out both; }
```

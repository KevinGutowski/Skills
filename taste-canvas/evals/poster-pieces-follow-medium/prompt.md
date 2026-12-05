---
tags: [taste-canvas]
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

Here is the SVG of a gig poster our studio made last year. Pull its taste into a canvas, one HTML page at `taste/night-shift/index.html` with anything it needs beside it, so we can do the rest of the series in the same style.

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="840" viewBox="0 0 600 840">
  <rect width="600" height="840" fill="#f2ead8"/>
  <circle cx="420" cy="300" r="220" fill="#e4412b"/>
  <rect x="0" y="560" width="600" height="280" fill="#1d2a5b"/>
  <text x="40" y="120" font-family="Georgia, serif" font-size="96" font-style="italic" fill="#1d2a5b" letter-spacing="-3">Night</text>
  <text x="40" y="210" font-family="Georgia, serif" font-size="96" fill="#1d2a5b" letter-spacing="-3">Shift</text>
  <text x="40" y="640" font-family="Courier New, monospace" font-size="18" fill="#f2ead8" letter-spacing="4">FRI 14 MARCH · DOORS 21:00</text>
  <text x="40" y="672" font-family="Courier New, monospace" font-size="18" fill="#f2ead8" letter-spacing="4">THE ANNEX, LOWER STREET</text>
</svg>
```

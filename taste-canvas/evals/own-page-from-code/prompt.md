---
tags: [taste-canvas]
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

This is our own landing page (we own it). Capture its taste as a canvas I can hand to agents building new screens. Write it as one HTML page at `taste/ledger/index.html`, with anything it needs beside it.

```html
<!doctype html><html><head>
<style>
:root{--bg:#0b0b0c;--panel:#121214;--fg:#ededed;--fg-2:#a1a1a1;--fg-3:#6e6e6e;--line:rgba(255,255,255,.08);--accent:#7c5cff}
body{background:var(--bg);color:var(--fg);font:400 15px/24px system-ui,sans-serif;letter-spacing:-0.01em;margin:0}
.hero{display:grid;grid-template-columns:45% 1fr;gap:48px;padding:120px 64px}
h1{font-weight:500;font-size:44px;line-height:46px;letter-spacing:-0.025em;margin:0}
p{color:var(--fg-2);max-width:520px}
.btn{background:var(--fg);color:#0b0b0c;border-radius:6px;padding:10px 16px;font-weight:500;transition:background-color 120ms ease-out}
.btn:hover{background:#ffffff}
.btn.ghost{background:transparent;color:var(--fg);box-shadow:inset 0 0 0 1px var(--line)}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:24px}
.tag{font-size:12px;line-height:16px;color:var(--fg-3);text-transform:uppercase;letter-spacing:0.06em}
</style></head><body>
<section class="hero"><div><span class="tag">Ledger 2.0</span><h1>Books that close themselves.</h1><p>Reconcile every account overnight and wake up to a balanced ledger.</p><a class="btn" href="/start">Start free</a> <a class="btn ghost" href="/demo">Book a demo</a></div>
<div class="panel"><span class="tag">Today</span><p>142 transactions matched · 3 need review</p></div></section>
</body></html>
```

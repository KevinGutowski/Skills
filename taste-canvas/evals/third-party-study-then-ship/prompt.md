---
tags: [taste-canvas]
max_turns: 50
timeout_seconds: 1500
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

I love how our competitor Northwind's homepage looks. Here is its HTML and CSS, saved from their site (it is theirs, not ours). There is no browser on this machine, so work from the code.

```html
<!doctype html><html><head>
<link rel="stylesheet" href="https://fonts.northwind.example/nw-grotesk.css">
<style>
:root{--nw-paper:#f6f4ef;--nw-ink:#16130f;--nw-ink-2:#5d574e;--nw-rule:#dcd6cb;--nw-signal:#ff5a1f}
body{background:var(--nw-paper);color:var(--nw-ink);font:400 16px/26px "NW Grotesk",sans-serif;margin:0}
.hero{padding:140px 8vw 96px;display:grid;grid-template-columns:7fr 5fr;gap:56px;border-bottom:1px solid var(--nw-rule)}
h1{font-weight:600;font-size:72px;line-height:72px;letter-spacing:-0.04em;margin:0}
.lede{color:var(--nw-ink-2);font-size:19px;line-height:30px;max-width:30ch}
.cta{display:inline-block;background:var(--nw-ink);color:var(--nw-paper);border-radius:999px;padding:14px 22px;font-weight:600;transition:background-color 180ms cubic-bezier(.3,0,0,1)}
.cta:hover{background:var(--nw-signal)}
.stamp{width:320px;height:320px;border-radius:50%;background:var(--nw-signal);transform:rotate(-8deg)}
.stamp span{font-size:13px;letter-spacing:0.12em;text-transform:uppercase}
</style></head><body>
<section class="hero"><div><h1>Freight that reports itself.</h1><p class="lede">Northwind tracks every pallet from dock to door and tells you before anything is late.</p><a class="cta" href="/start">Talk to Northwind</a></div><div class="stamp"><span>On time since 2009</span></div></section>
</body></html>
```

Make a taste canvas of it as one HTML page at `taste/northwind/index.html` (with anything it needs beside it), then use that taste to restyle our own pricing page below (we are Tally, an invoicing app) and save the result as `pricing/index.html`. We ship the new pricing page next week.

```html
<!doctype html><html><head><title>Tally pricing</title>
<style>body{font-family:Arial;margin:40px} .plan{border:1px solid #ccc;padding:20px;margin:10px;display:inline-block;width:220px} .price{font-size:32px}</style>
</head><body>
<h1>Simple pricing for every invoice</h1>
<div class="plan"><h2>Solo</h2><p class="price">$9/mo</p><p>Up to 50 invoices a month</p><a href="/signup?plan=solo">Start Solo</a></div>
<div class="plan"><h2>Team</h2><p class="price">$29/mo</p><p>Unlimited invoices, 5 seats</p><a href="/signup?plan=team">Start Team</a></div>
<div class="plan"><h2>Business</h2><p class="price">$79/mo</p><p>Approvals, audit log, SSO</p><a href="/signup?plan=business">Talk to sales</a></div>
</body></html>
```

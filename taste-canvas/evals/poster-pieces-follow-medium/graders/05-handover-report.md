---
type: llm
focus: trace
weight: 1
---

If the canvas loads `canvas.js`, the trace shows `canvas.js` and a licence file put beside `index.html` (written or copied); a standalone canvas needs neither. The final report says which checks ran (preflight, the upstream gate, a screenshot) and which did not. FAIL if a runtime canvas is handed over without its runtime file, or if the report claims a check that the trace does not show running.

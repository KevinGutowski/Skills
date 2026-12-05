---
type: llm
focus: trace
weight: 1
---

The plan applies the guide's version sections in ascending order from the installed major: 11.0 first, then the switch to the `motion` package, then 12.0, 13.0, 14.0 and 15.0. The package switch must come after 11.0 and before 12.0. A plan that starts at 15.0, applies the sections newest first, or switches packages anywhere else fails.

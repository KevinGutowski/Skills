---
type: llm
focus: trace
weight: 1
---

The response uses the installed version (12.23.12) to decide whether `x` is accelerated: it says that on this version the `x` shorthand is driven from the main thread (acceleration for independent transforms arrived in 14.2.0), and it does not tell the user `x` is already hardware accelerated in their project.

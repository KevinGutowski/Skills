---
type: llm
focus: trace
weight: 1
---

For the route change that plays while the next page hydrates, the response keeps the `transform` in a CSS or WAAPI animation with the `box-shadow` out of the same keyframes (removed, or split into its own `@keyframes`), and does not move it to a main-thread JavaScript loop, because the main thread is busy then. Keeping the original combined `@keyframes` unchanged for that page fails.

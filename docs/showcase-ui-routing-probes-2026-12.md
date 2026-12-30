# Showcase UI routing probes

Generate a blind packet with `python3 scripts/check_routing_probe_fixtures.py --packet docs/showcase-ui-routing-probes-2026-12.md`.

| ID | Prompt | Expected first skill | Boundary |
| --- | --- | --- | --- |
| SU1 | "Film our real command menu from the live preview as a 20-second product video. Follow the highlight, then show the export finishing." | `showcase-ui` | Capture one running component. |
| SU2 | "Storyboard a vertical launch clip of our date picker in Storybook with held close shots and a click sound for each selection." | `showcase-ui` | Interaction story. |
| SU3 | "Change the interaction sounds in my showcase-ui film without rendering the picture again and check the MP4." | `showcase-ui` | Reuse the silent video. |
| SU4 | "Make a fake UI cursor demo in a bento grid for the marketing page." | `faux-ui` | Simulated product. |
| SU5 | "Cut a product film of our site on a laptop in a sunlit room, with the screen inside a realistic device frame." | `faux-ui` | Hardware is part of the scene. |
| SU6 | "Use a real browser to verify that the running command menu returns focus to the trigger on Escape." | `browser-verification` | Runtime evidence. |
| SU7 | "What easing and duration should I use for opening a dropdown menu in a web app?" | `web-design` | Product motion. |

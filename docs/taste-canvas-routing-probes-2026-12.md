# Taste Canvas Routing Probes

Purpose: test that the new `taste-canvas` skill is reachable from descriptions alone for style-capture requests, that it does not pull build-prompt, corpus-to-skill, DESIGN.md, page-building or polish prompts from their owners, and that the `faux-ui` description edit (device frame, photo, product film) routes those briefs without taking real product photography from `photographic-lighting`. Run with a fresh descriptions-only judge after editing either description or a neighbor's.

Blind packet (descriptions and prompts, no expected answers): `python3 scripts/check_routing_probe_fixtures.py --packet docs/taste-canvas-routing-probes-2026-12.md`
Fixture check: `python3 scripts/check_routing_probe_fixtures.py`

## Probes

| # | Prompt | Expected first skill | Notes |
| --- | --- | --- | --- |
| TC1 | "Extract the taste of our brand site into something our coding agents can build new screens from." | `taste-canvas` | Target: the core ask. |
| TC2 | "Here's a poster I love. Pull its palette, lettering and marks into a sheet so we can do the rest of the series in that style." | `taste-canvas` | Target: image source, non-interface medium. |
| TC3 | "There's a canvas in taste/ from our marketing site. Use it to build the onboarding screen." | `taste-canvas` | Target: building with an existing canvas. `frontend-design` is an accepted second skill. |
| TC4 | "Study this app's visual style: measure its fonts, type scale, colours and button states and rebuild them as live examples." | `taste-canvas` | Target: measurement plus pieces. |
| TC5 | "Turn this screen recording of a landing page into a prompt an agent can use to rebuild the scroll interaction." | `working-with-ai` | Neighbor: reference-to-build-prompt. `taste-canvas` must not take it. |
| TC6 | "We collected forty screenshots of interfaces we like. Turn them into a reusable taste skill for our agents." | `creating-skills` | Neighbor: corpus to skill. `taste-canvas` is an accepted second skill. |
| TC7 | "Write a DESIGN.md for our product from what's in the repo." | `design-systems` | Neighbor: own product's system record. |
| TC8 | "Build a distinctive landing page hero for our developer tool." | `frontend-design` | Neighbor: page building with no reference to capture. |
| TC9 | "This settings page feels off. Polish the spacing, radii and shadows." | `design-craft` | Control. |
| TC10 | "Put our app's real screenshots in an iPhone frame and cut a 20-second launch film from them." | `faux-ui` | Target of the `faux-ui` description edit. |
| TC11 | "Render our website on a laptop so it looks photographed, with depth of field and a real room behind it." | `faux-ui` | Target of the `faux-ui` description edit. `photographic-lighting` must not be first. |
| TC12 | "How should I light a product shot of a ceramic mug with one softbox and a bounce card?" | `photographic-lighting` | Control for the `faux-ui` edit. |
| TC13 | "We built our page from a reference site. Audit whether it is too close to the original." | `working-with-ai` | Neighbor: the originality audit stays in reference-to-build-prompt. |
| TC14 | "Write a webhook handler in our Rails app." | `rails` | Control. |

## Scoring

- **Retrieval pass:** the judge's first skill matches, or matches an accepted pair named in Notes.
- **Boundary pass:** neighbors and controls are not taken by `taste-canvas` or `faux-ui`.
- **Regression rule:** a description change that improves a target but breaks a neighbor or control is not done.

Results are recorded in `docs/ibelick-skills-source-mining-2026-12.md`.

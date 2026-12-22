# Batuhan Karasakal's skills · 2026-12-22

## Coverage

The [site](https://www.itsbatu.com/skills/) loads [the card list](https://www.itsbatu.com/skills/list.html) separately. Fetched the shell, loader, list and 30 linked detail pages with curl. Matched the 30 distinct slugs to the directories in the [MIT repository at 63f63a8](https://github.com/batuhankarasakal/Skills/tree/63f63a8ae0d8cafcf26c31509aab0cf95c485395/skills) from the GitHub tarball. The table follows site order. For each slug the page lives at `/skills/<slug>/`, the download at `/skills/<slug>.skill` and the movie at `/skills/<slug>/cover.mp4`.

- Compared the ZIP members of all 30 downloads byte for byte with the pinned tree. All 121 files matched. GitHub adds 28 agent metadata files. Capture directory for this pass was `/workspace/batu`, with the extracted tree under `src/`. Use the pin for a repeatable read.
- Read the README, authoring guidance and license. Inspected plugin metadata and inventoried the 149 files under skills. Screened the rules and edge cases across all 30 bodies, then read the relevant sections and implementation paths for the folds. Sampled four frames per cover with ffmpeg. The two linked showcases compare stroke placement and demonstrate a floating video player. Inspected their HTML and the player's script. The site's hover demo, the packaged reader and a separate OS window are different interactions.
- Supporting files include 27 JS runtimes, 22 stylesheets, 35 MJS files (including checkers, the preview browser test, artwork and storyboard tools), 30 agent YAMLs, three JSON examples (icons, illustration parts, terminology) and two layout shift pages. Inspected example data, checker rules and selected failure paths, including the preview test assertions. Inventory only for unrelated implementation details, packaging templates and personal setup. No upstream code executed or vendored. Cover frames illustrate intent and cannot establish timing, accessibility or browser support.

## Decisions

Density measures additions over the existing library. Web references below belong to `web-design` unless another owner is named. These are design techniques and test cases. The source's timing presets, key bindings and regular expression checks do not set policy. Cross-checked the book map for type (Rutter), forms (Dannaway), elevation (Wathan and Schoger), motion (Nabors) and voice (Metts and Welfle).

| Catalog entry | Density | Where the lesson went and what stayed out |
| --- | --- | --- |
| blended-strokes | Medium | `design-craft` (surfaces). Compare the outer edge over several backdrops. Keep the local shadow stack and functional boundaries. |
| hover-picture-in-picture | High | `design-craft` (component-details). Separate transient preview from explicit activation. Park native window integration and its permissions. |
| responsive-strategy | Medium | web-layout-design. Check the brief switch to cards before a sidebar collapses. Skip device constants and the proposed fluid type ratio as a zoom guarantee. |
| ux-writing | Medium | `ux-writing` (ui-voice-and-tone). Scope glossary variants and exclusions. Existing error, confirmation and voice rules win over word counts. |
| data-formatting | High | web-layout-design. Separate currency, precision and raw values from display locale. Skip universal byte bases and shortening cutoffs. |
| typography-details | Medium | Web typography already covers figures, real features and wrapping. Keep the copy fidelity check with formatted values. Skip automatic punctuation rewrites. |
| page-transitions | Medium | web-animation-design → choreography. Preserve the shell and resolve direction, scroll and superseded routes. Skip framework recipes. |
| focus-flow | High | web-accessibility. Pick a focus successor before removal and scope repeatable shortcuts. Skip global key presets. |
| canvas-navigation | High | canvas-interactions. Anchor zoom and fit the usable viewport. Park device detection, renderer cutoffs and flight presets. |
| cursor-craft | Medium | canvas-interactions. Keep the working tip accurate and a native fallback. Skip magnetic pointer styling. |
| smart-guides | High | canvas-interactions. Solve from raw movement with separate engage and release distances. Keep the numbers as a worked example. |
| date-craft | High | form-design. Preview ambiguous dates and guard range boundaries and time zones. Skip implicit English parsing and guessed hours. |
| resizable-panels | High | web-layout-design. Bound divider travel on both sides and recover from stale sizes. Skip fixed target widths. |
| chart-motion | High | `data-viz` (editorial-interaction). Match observations and ticks across changes. Keep the dashboard school and gaps. Skip decorative growth and blanket zero domains. |
| editor-craft | High | `design-craft` (component-details). Preserve the text range and keyboard choice across menu updates. Leave mutations to the editor. |
| marquee-select | High | canvas-interactions. Recompute hits against the initial selection, including during autoscroll. Keep existing keyboard selection models. |
| media-controls | Medium | web-accessibility. Distinguish preview, seek and playback state. Skip player skin, hotkeys and volume curve. |
| liquid-glass | Medium | `design-craft` (surfaces). Test a sharp change under individual words on glass. Park displacement recipes and inferred contrast from sampled pixels. Native glass stays in `apple-design`. |
| table-behaviors | High | data-tables. Separate tables from grids, page selection from query selection and refresh from first load. Skip row-count cutoffs. |
| dimensional-icons | Medium | `frontend-design` (visual-execution). Check subject drift and cutouts on two grounds. Park the image generation and cutout pipeline. An object set with one reference image does not establish a product glyph system. |
| hover-intent | High | `design-craft` (component-details). Use the actual submenu edge for pointer travel. Keep existing tooltip timing. |
| drag-physics | Medium | web-animation-design → gestures. Add release tests for a pause and a reversal. Keep the existing projection model. |
| toast-stack | Medium | web-accessibility. Consider queue visibility when timing stacked notifications. Retain the existing error persistence and destructive-action rules. |
| list-motion | High | web-animation-design → choreography. Preserve a reading anchor and handle reinsertion during exit. Skip blanket row animation. |
| interaction-states | Medium | web-accessibility. Keep the busy control stable through quick success and failure. Skip forced shakes and two-click deletes. |
| surface-morph | Medium | web-animation-design → choreography. Recheck a moved or removed origin on close. Skip the separate spring scale. |
| perceived-speed | High | web-performance. Match the loading frame and test out-of-order optimistic responses. Skip simulated percentages and mandatory spinner waits. |
| text-motion | Medium | web-animation-design → choreography. Align by numeric place and preserve the existing stream. Skip token effects and decorative price motion. |
| line-illustrations | Medium | `frontend-design` (visual-execution). Identify the nearest lookalike and keep the distinguishing feature. Park the isometric renderer and projection style. The existing flat relationship drawings in `design-craft` (construction-drawings) serve a different brief. |
| ui-casing | High | `ux-writing` (ui-voice-and-tone). Audit by role and locale. Avoid inferred policy writes and bulk case conversion. |

Recheck the site list against the pinned names on the next intake. A changed package with the same name still needs a content comparison. Look up browser, framework and assistive technology behavior at implementation time.

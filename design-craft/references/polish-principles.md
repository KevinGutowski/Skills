# Polish principles — the execution-values layer

The concrete, numeric craft values behind `design-craft`. Where the skill body is *how to evaluate and raise quality* (noticing, depth, facets), this reference is *how to make the pixels right*: the recipes for radii, shadows, spacing, motion, and type. Apply when building or reviewing UI code.

## Contents

- **Theme Note** — one coherent value-set; pick one theme, don't average
- **Quick Reference** — routing table to the deeper execution references
- **Core Principles (1–22)** — radii, shadows, optical alignment, motion (interruptible/stagger/exit/icon/press), font smoothing, tabular nums, text wrapping, image outlines, hit areas, layout stability, modern CSS, squint test, eased gradients, spacing-scale construction
- **Common Mistakes / Review Output Format / Review Checklist** — how to run a polish pass
- **Rendering physics worth knowing · MDS field rules** — the why beneath the values, and live-session heuristics
- **Reference Files** — links to the deeper execution references

## Theme Note

The specific values here (scale magnitudes, stagger delays, shadow recipes, radii) are tuned to work as a coherent set — like a color scheme, they look best when committed to as a whole. If another loaded skill carries different numbers, pick one system's values and apply them consistently rather than averaging across them.

For motion-specific work, `web-design` (web-animation-design) is the default theme — defer to its values when both are loaded. When the user is mixing skills and a genuine choice surfaces, briefly present the options as a menu rather than picking silently.

This reference carries one *coherent* value-set; [emil-kowalski.md](emil-kowalski.md) is a second, complete theme (Emil Kowalski / animations.dev) leaning harder on taste, restraint, and component-level polish. Treat the two as alternate themes — pick one per project, never average. Reach for the Emil reference when the task is "make this *feel* right" / taste-training rather than applying a specific numeric recipe. [tactile-design.md](tactile-design.md) is a third complete theme for dense product UI (tactile, layered, quiet). It owns parent-relative fill, edge and drop, a crisp shadow ladder, solid 0.5px dark-mode outlines with no lit top edge, and one-primary hierarchy built from contrast steps. Its press ladder (.99/.97/.94/.92) and dark-edge rule differ from this file and from surfaces.md's Briggs recipes, so choose one theme rather than mixing them.

These values are the *how* of the **Craft** principle. For the strategic layer — whether a feature should exist, what to cut, and how to weigh craft against the other design principles — use `design-principles`. For applying this polish to *custom iOS components* (Liquid Glass, concentric edges, branded controls that must still feel native), use `apple-design` (ios-brand-identity). For the before/during/after feedback model behind press states and hit areas (Apple's "Life of a Button"), see `swiftui` (touch-interaction-design).

## Quick Reference

| Category | When to Use |
| --- | --- |
| [Typography](typography.md) | Text wrapping, font smoothing, tabular numbers |
| [Surfaces](surfaces.md) | Border radius, optical alignment, shadows, eased gradients, backdrop blur, image outlines, grain overlays, document canvas background, scroll fades, hit areas |
| [Animations](animations.md) | Interruptible animations, enter/exit transitions, icon animations, scale on press |
| [Component details](component-details.md) | Dropdown menu width, rows and keys; tooltip timing; empty-state style, sizes, frame and action |
| [Performance](performance.md) | Transition specificity, `will-change` usage, perceived performance (spinner choice) |
| [Refactoring UI](refactoring-ui.md) | Visual refactor passes: hierarchy, spacing, type, color, depth, images, empty states; example gallery in `../examples/refactoring-ui-gallery.html` |
| [Emil Kowalski — Design Engineering](emil-kowalski.md) | Alternate craft theme (animations.dev): training taste, component polish, animation decisions, the invisible details that make software feel right; deeper cuts in `emil-kowalski/` (css-techniques, interaction-and-performance, taste-and-craft) |

## Core Principles

### 1. Concentric Border Radius

Outer radius = inner radius + padding. Mismatched radii on nested elements is the most common thing that makes interfaces feel off. (Apple's design system formalizes this as the *concentric* shape type — see `apple-design` (liquid-glass-design-system) for the fixed/capsule/concentric taxonomy on Apple platforms.)

**The geometry behind the rule** (Dan Hollick, *Making Software*, makingsoftware.com/chapters/drawing-curves): a rounded corner is a circle arc placed at tangent distance `d = r / tan(θ/2)` from the corner point along each edge — for 90° corners, d equals the radius. Nested curves run parallel exactly when "the radius of the inner circle needs to be equal to the radius of the outer circle minus the distance between the two rectangles" (e.g. 40 − 13 = 28) — `outer − gap = inner`, the same formula as above. For squircles, CSS superellipses interpolate by exponent: 0 = straight chamfer between tangent points, 4 = the classic squircle, and large values square off — "10 or higher, effectively approximate a square."

### 2. Optical Over Geometric Alignment

When geometric centering looks off, align optically — trust the eye over the math. This is the single most common cause of "feels off." Concrete moves:

- **Play/triangle icons:** a geometrically centered triangle reads as shifted left because its visual mass sits left of its bounding box. Nudge right by ~6–8% of the icon's width (in a 24px control, ~1–2px) so the centroid, not the box, is centered.
- **Icon + text buttons:** trim the padding on the icon side — give the icon ~2–4px less leading padding than the trailing text padding, so the *content* looks centered rather than the box.
- **Single glyphs in a circle** (a chevron in a round button, an arrow): optically center the glyph's ink, not its layout box; most need a 1–2px shove at ~24px (less at small sizes) toward the direction opposite their visual weight.
- **Quote marks, bullets, badges:** hang punctuation and leading marks into the margin so the body text edge stays flush.
- **Mixed silhouettes:** a circle or triangle drawn in the same box as a square reads smaller; let round/pointed shapes overshoot the box slightly so perceived mass, not geometric size, matches.

Rule of thumb: on an axis where the icon is symmetric, geometric centering is fine. Check the other axis too: a trash can is symmetric left to right but bottom-heavy. If an icon has directional mass (triangles, arrows, most logos), expect a 1–2px correction at ~24px and tune by eye at the real render size. Small icons need less: at about 14px, Nil.Dev's edit and trash icons took 0.25–0.5px, and a filled play triangle measured 0.75px. To *measure* rather than guess, use the blur test (Gustavo Fior, *Craft*): blur the icon heavily in the inspector, see where the blob of ink lands relative to the container's center, and nudge by the distance back. For numbers, compute the ink centroid, nudge it onto the container's centre, and snap to 0.25px. Keep that nudge per icon, never as a global offset. Recipes, the worked table, and the pixel-measuring script (`scripts/optical-nudge.mjs`): [surfaces.md](surfaces.md) → Optical Alignment.

### 3. Shadows Over Borders

Layer multiple transparent `box-shadow` values for natural depth. Shadows adapt to any background; solid borders don't.

For richer elevation, use Briggs' (PixelJanitor) natural shadow stack: a 0-offset 1px ring layer, geometric Y progression (1/3/6/12/24) with blur equal to Y and negative spread half of Y, and one shared color/alpha across all layers. In dark mode, prefer outline borders *darker* than the background plus falloff shadows and tiny inner highlights — again sharing one alpha — before adding heavier black shadows.

### 4. Interruptible Animations

Use CSS transitions for interactive state changes — they can be interrupted mid-animation. Reserve keyframes for staged sequences that run once. "Describe where things should end up, not the trip to get there." (Gustavo Fior, *Craft*.) And never gate input on an animation: no `isAnimating` guards, no `pointer-events: none` while things move. Test by toggling twice quickly ([animations.md](animations.md) → Interruptible Animations).

### 5. Split and Stagger Enter Animations

Don't animate a single container. Break content into semantic chunks and stagger each with ~100ms delay.

### 6. Subtle Exit Animations

Use a small fixed `translateY` instead of full height. Exits should be softer than enters — asymmetry can be in the *properties*, not just speed: movement (`translateX/Y`) on enter, dissolve (blur + opacity, no movement) on exit. See [animations.md](animations.md) → Asymmetric Properties.

The limit case: for **menus people open often** (context menus, command palettes, account switchers), skip the enter animation entirely and animate only the close (Krehel). The open must feel instant because it's on the critical path; the close is where a little motion confirms the dismissal. See [animations.md](animations.md) → Exit-Only for Frequent Menus.

### 7. Contextual Icon Animations

Animate icons with `opacity`, `scale`, and `blur` instead of toggling visibility. Use exactly these values: scale from `0.25` to `1`, opacity from `0` to `1`, blur from `4px` to `0px`. If the project has `motion` or `framer-motion` in `package.json`, use `transition: { type: "spring", duration: 0.3, bounce: 0 }` — bounce must always be `0`. If no motion library is installed, keep both icons in the DOM (one absolute-positioned) and cross-fade with CSS transitions using `cubic-bezier(0.2, 0, 0, 1)` — this gives both enter and exit animations without any dependency.

For custom switches and pill indicators, consider a sequenced middle state: stretch the thumb/indicator to span the control (width to `100%`), swap the parent's justification while it is spanning, then contract to the destination (width to `auto`). Use it only when the control has enough space for the morph to read clearly.

### 8. Font Smoothing

`-webkit-font-smoothing: antialiased` thins glyph strokes on macOS/WebKit. It is **not** a safe global default — applying it to the root makes body text lighter and can hurt legibility, especially dark-on-light at small sizes. Scope it deliberately:

- Reach for `antialiased` only on *light text over a dark/saturated background* (where default subpixel rendering looks heavy/fuzzy), or large display type where the lighter weight is the intended look.
- Leave normal dark-on-light body copy at the browser default (`auto` / `subpixel-antialiased`) — it's rendered to be read.
- It only acts on macOS (WebKit, Blink, and Firefox 128+ via the WebKit property); don't rely on it cross-platform, and don't judge it from a Windows or Linux screenshot.
- Thin weights are the risk: at 300 and below, antialiased text on dark can come out too light. Check on a 1x display first. Once smoothing is global, `subpixel-antialiased` is the per-region opt-out ([typography.md](typography.md) → Font Smoothing).

### 9. Tabular Numbers

Use `font-variant-numeric: tabular-nums` for any dynamically updating numbers to prevent layout shift. Don't reach for a monospace font to get steady digits — "A mono font changes the whole voice of the interface. Often, you just need to use tabular figures." (Gustavo Fior, *Craft*.) Verify the font actually carries `tnum` before relying on it ([typography.md](typography.md) → Tabular Numbers).

### 10. Text Wrapping

Use `text-wrap: balance` on headings. Use `text-wrap: pretty` for body text to avoid orphans. (Deeper web typography reference — measure, scales, pairing, OpenType, font loading: `web-design` (web-typography).)

### 11. Image Outlines

Add a subtle `1px` outline with low opacity to images for consistent depth. The color must be pure black in light mode (`rgba(0, 0, 0, 0.1)`) and pure white in dark mode (`rgba(255, 255, 255, 0.1)`) — never a near-black like slate, zinc, or any tinted neutral. A tinted outline picks up the surface color underneath it and reads as dirt on the image edge. Working band ~5–20% (below, it vanishes; above, it reads as a frame); apply to avatars first, they float without it ([surfaces.md](surfaces.md) → Image Outlines).

### 12. Scale on Press

A subtle `scale(0.96)` on click gives buttons tactile feedback. Always use `0.96`. Never use a value smaller than `0.95` on a button — anything below feels exaggerated. Add a `static` prop to disable it when motion would be distracting. The floor covers label-bearing targets (buttons, pills, cards, rows); only small icon-only targets may go deeper, per the tactile ladder (`.94` at 44px, `.92` at 22px — [tactile-design.md](tactile-design.md)).

If another loaded theme specifies a lighter value such as `0.98`, treat it as a theme choice rather than a value to average. One product should not mix multiple press depths without a reason.

Whatever the value: keep the press at 100–150ms, shrink larger surfaces less than buttons, and never let a disabled control press ([animations.md](animations.md) → Tuning and Platform Details).

### 13. Skip Animation on Page Load

Use `initial={false}` on `AnimatePresence` to prevent enter animations on first render. Verify it doesn't break intentional entrance animations.

Same family of bug: **disable all transitions while switching between light and dark mode** (Krehel). Otherwise every element with a `transition` on color/background tweens at its own duration and the theme change smears across the screen. Recipe in [animations.md](animations.md) → No Transitions on Theme Switch.

### 14. Never Use `transition: all`

Always specify exact properties: `transition-property: scale, opacity`. Tailwind's `transition-transform` covers `transform, translate, scale, rotate`.

### 15. Use `will-change` Sparingly

Only for `transform`, `opacity`, `filter` — properties the GPU can composite. Never use `will-change: all`. Only add when you notice first-frame stutter, or when an element randomly shifts by 1–2px mid-animation (especially Safari on iOS) — the jitter is the trigger, not a hunch. Exception: a transform written from JavaScript every frame gets `will-change: transform` up front, never `translateZ(0)`. Exception: when many elements also animate a shadow, radius, or color while the main thread is free, leave them without a layer. If the main thread will be busy, run the transform as its own CSS or WAAPI animation instead, not in the same keyframes as the paint; `will-change` on a JavaScript loop does not keep it moving. The `will-change` Motion sets on its own layout animations stays. See [performance.md](performance.md) → When to Skip and When It Is the Default.

### 16. Minimum Hit Area

Interactive elements need at least 40×40px hit area. Extend with a pseudo-element if the visible element is smaller. Never let hit areas of two elements overlap. In menus and lists, never let them gap either: rows sit flush and only the hover fill is inset, so no pixel between rows is dead (see [surfaces.md](surfaces.md) → Contiguous Rows).

**Make a row's action recognizable before hover** (gwevans). For a single destination, let its link fill the row and show a cue at rest, such as a chevron for drill-down. On a row with several actions, keep the link, checkbox and menu as separate targets. Check that selecting the row or opening its menu doesn't navigate away.

The inverse rule: **decorative layers get `pointer-events: none`** — glows, gradient washes, grain overlays, and blurred halos that sit above a control will otherwise swallow the click meant for it (Krehel, Interfaces Cheat Sheet). The grain recipe in [surfaces.md](surfaces.md) already does this; apply it to every purely visual layer.

### 17. Prevent layout shift during loading, hover and selection

(Dennis Brotzky, Fey — animations.dev interview.) "When you open a page, things don't move around. There aren't loaders. And if you can achieve that, I think you'll be in the top, top 1% of web apps."
- **Preload over placeholders**: have the data ready before the click whenever possible — a burst of spinners/skeletons on navigation "completely ruins the experience."
- If a skeleton is unavoidable, the loaded content must land **exactly where the skeleton was** — no shift. Use one stable frame for the region as data arrives (gwevans). Test by delaying the page and list requests separately. Watch for a page skeleton giving way to a different list skeleton before the rows appear. See `web-design` (web-performance) for refresh and [component-details.md](component-details.md) for a genuine empty result.
- A skeleton for content of *unknown width* (a team name, a title) is a design smell — "an engineering solution thinking first." Redesign so the unknown isn't load-bearing (lead with an icon or fixed-size element instead).
- **Check for layout shift on hover and selection.** Move across the tabs and select the longest label. Watch the edges of the adjacent tabs. If a heavier label or a new border pushes them sideways, reserve that space at rest or use a selection indicator that leaves the layout intact.
- **Motion as wayfinding**: animate things *toward where they live* (Linear's composer minimizes into the sidebar, teaching you where drafts go) — the animation is the tutorial.

### 18. Modern CSS Primitives (Jhey Tompkins, Config 2024)

Let the browser do the boring stuff "so we can focus on the really important stuff":
- `@starting-style` + `transition-behavior: allow-discrete` — transition from `display: none` (dialogs/popovers) with zero JS.
- **Popover + anchor positioning** — top layer ("z-index, see you later"), free light-dismiss/focus; `position-try: flip-block flip-inline` keeps it in-viewport; `anchor-size()` enables button-morphs-into-form patterns.
- **Scroll-driven animations** — `view-timeline`/`scroll-timeline`, `animation-range: entry`, `timeline-scope` to scroll one element and animate another.
- **Gradient borders** via layered `padding-box`/`border-box` backgrounds + transparent border; `offset-path` for constant-speed perimeter motion (mask rotation speeds up in corners); progressive blur via stacked masked blur layers with exponential multipliers.
- Write-once habits: `pow()`-based fluid type scale (`--font-level` per element), `color-mix()` theming toward white/transparent, `light-dark()`, a `linear()` spring dropped into the stylesheet "and never touched again," **`sin()`-based eased staggers** (set a spread angle instead of guessing per-index delays).
- Small wins: `field-sizing: content` for auto-growing textareas; `scrollbar-color`/`scrollbar-width`.

### 19. The Squint Test & Anti-Sterile Texture

- **Squint test** (Henry Modisett, Perplexity): "squint at the screen and still flow through the product… the best products have almost a gravitational pull to them. You can't really use them the wrong way."
- **Anti-sterile texture** (Inga Hampton, Raycast): "Blur is a superpower. Nothing in the real world is perfectly sharp" — even ~0.3px of blur de-sterilizes vector art; grain "ties everything together and helps with color banding"; in raster-painting, "blend modes do most of the work" (lighten, color dodge, plus-darker). The grain recipe (`feTurbulence` overlay at ~8% `overlay`, isolated container, tiled data-URI for large/moving surfaces): [surfaces.md](surfaces.md) → Noise / Grain Overlay.

### 20. Emphasis Can Read as an Ad

Visual emphasis backfires past a threshold: banner blindness means highly differentiated content gets filtered as advertising — "it's good to be aware of when visually differentiating content could inadvertently lead to it being mistaken for an ad" (Jon Yablonski, *Laws of UX*, ch. 8, von Restorff). If a promoted card uses gradient-on-color treatment unlike anything around it, users may skip it entirely; emphasize within the page's own visual language.

### 21. Eased Gradients

Two-stop linear gradients leave a visible edge where they start and stop — especially fade-to-transparent scrims and significant color changes. Add intermediate stops sampled from an easing curve so the transition starts and ends gently. For color-to-color gradients also interpolate in a better space (`in oklab`) to avoid muddy midpoints — but only eased stops fix the hard edges. For dark mode, make a dedicated dark-mode hero asset rather than overlaying a gradient on the light-mode one. When the fade sits over texture (halftone, grain, photo detail) under text, add a slight blur in the same zone whose mask is fully on before the label starts ([surfaces.md](surfaces.md) → Fading Over Texture: Add Blur).

### 22. Spacing Scale Construction

(Wathan & Schoger, *Refactoring UI*; Adham Dannaway, *Practical UI* 2nd ed.)

- **The 25% rule** (RUI): spacing perception is relative — 12px→16px "is an increase of 33%!" while 500px→520px is 4%. So "make sure no two values in your scale are ever closer than about 25%": packed at the small end, spreading at the large end.
- **Pick by process of elimination** (RUI): "start by taking a guess… Then try the values on either side (12px and 24px) for comparison." Both outer options obviously wrong → the middle wins; if an outer one looks best, re-run with it as the middle.
- **A concrete default** (PUI): t-shirt sizes on an 8pt grid — XS 8 / S 16 / M 24 / L 32 / XL 48 / XXL 80 (4pt increments for dense UI). Like a type scale, options "should grow by larger amounts as they get bigger."
- **Assign by relatedness, growing outward** (PUI): "Space elements based on how closely related they are" — interfaces are rectangles within rectangles; apply XS to the innermost rectangles and "gradually increase the spacing between rectangles as you move outwards" (XXL between page sections).
- **Theme note:** these numbers are one coherent set satisfying the 25% rule. If another loaded skill carries a different scale, pick one system whole — never mix values from two scales. Elevation systems and light-source shadow recipes from the same books: [surfaces.md](surfaces.md) → Elevation Systems.

## Common Mistakes

| Mistake | Fix |
| --- | --- |
| Same border radius on parent and child | Calculate `outerRadius = innerRadius + padding` |
| Icons look off-center | Adjust optically with padding or fix SVG directly |
| Labels, icons or counts start 1–3px apart from row to row | Draw guides, then fix the container's padding, not single items ([alignment-pass.md](alignment-pass.md)) |
| Hard borders between sections | Use layered `box-shadow` with transparency |
| Jarring enter/exit animations | Split, stagger, and keep exits subtle |
| Numbers cause layout shift | Apply `tabular-nums` |
| Heavy text on macOS | Scope `antialiased` to light-on-dark or display type (Principle 8) — not the root |
| Animation plays on page load | Add `initial={false}` to `AnimatePresence` |
| `transition: all` on elements | Specify exact properties |
| First-frame animation stutter | Add `will-change: transform` (sparingly) |
| Tiny hit areas on small controls | Extend with pseudo-element to 40×40px |
| Menu or list hover flickers between rows (margin or `gap` leaves dead pixels) | Rows flush at full height; inset only the fill with `::before { inset: 2px 0 }` |
| Clicks on a control land on its glow/gradient/grain layer instead | `pointer-events: none` on every purely decorative layer so events fall through to the control beneath |
| Frequently opened menu animates in every time | Skip the enter animation; animate only the close (exit-only) |
| Colors tween at different speeds when toggling dark mode | Disable all transitions for the duration of the theme switch |
| Element jitters 1–2px while animating (Safari iOS) | `will-change: transform` on that element |
| JS loop moves an element with `transform`, or `translateZ(0)` used to force a layer | `will-change: transform` on the moving element instead (exception in §15) |
| White strip on overscroll of a dark page (Safari) | Paint the canvas: `html { background-color: var(--background) }`, same token as the app, per theme |
| Grain overlay tanks scroll FPS on a hero | Live `feTurbulence` only on small surfaces; tile a 200px SVG data-URI for large or moving ones |
| Sheet or menu jumps to fully open before closing when toggled twice quickly | It runs on keyframes; move the toggle to a transition (or spring) so it turns around from where it is |
| Taps vanish while something is animating | Remove the `isAnimating` guard or temporary `pointer-events: none`; input stays live during motion |
| Last row of a scroll list looks half hidden at the very end | Static two-sided fade; fade only the edge that can still scroll ([surfaces.md](surfaces.md) → Scroll Fades) |
| Disabled button still squeezes on press | Scope the press: `:active:not(:disabled)` |
| Grain looks different depending on where the card sits | Add `isolation: isolate` to the grain's container so `mix-blend-mode` only sees the surface |
| Visible band/edge where a gradient ends | Use eased gradient stops; `in oklab` for muddy color midpoints |
| Dots or grain still busy under text after an eased fade | Add a slight masked `backdrop-filter: blur()` (about half the texture pitch) that reaches full strength before the label |
| Backdrop blur silently stops rendering (Chrome) | Wrap the page's `mix-blend-mode` element in a div with `backdrop-filter: opacity(1)` |
| Custom branded loader on slow, uncontrollable waits | Use the system spinner — custom loaders make users blame *you* for the wait |

## Review Output Format

Always present changes as a markdown table with **Before** and **After** columns. Include every change you made — not just a subset. Never list findings as separate "Before:" / "After:" lines outside of a table. Group changes by principle using a heading above each table, and keep each row focused on a single diff so the reader can scan the whole list quickly.

### Example

#### Concentric border radius
| Before | After |
| --- | --- |
| `rounded-xl` on card + `rounded-xl` on inner button (`p-2`) | `rounded-2xl` on card (`12 + 8`), `rounded-lg` on inner button |
| `border-radius: 16px` on both nested surfaces | Outer `24px`, inner `16px` with `8px` padding |

#### Tabular numbers
| Before | After |
| --- | --- |
| `<span>{count}</span>` on animated counter | `<span className="tabular-nums">{count}</span>` |
| Default numerals on timer | Added `font-variant-numeric: tabular-nums` to root |

#### Scale on press
| Before | After |
| --- | --- |
| `<button className="...">` | Added `active:scale-[0.96] transition-transform` |
| `scale(0.9)` on press | Raised to `scale(0.96)` — anything below `0.95` feels exaggerated |

Rows should cite the specific file and the specific property that changed when it isn't obvious from the snippet. If a principle was reviewed but nothing needed to change, omit that table entirely — empty tables add noise.

## Review Checklist

- [ ] Nested rounded elements use concentric border radius
- [ ] Icons are optically centered, not just geometrically: ink centroid on the container centre, both axes checked, per-icon nudge kept
- [ ] Every row in a container starts on its text line or box line and ends on its trailing line, checked with drawn guides ([alignment-pass.md](alignment-pass.md))
- [ ] Shadows used instead of borders where appropriate
- [ ] Enter animations are split and staggered
- [ ] Exit animations are subtle
- [ ] Dynamic numbers use tabular-nums
- [ ] Font smoothing scoped deliberately (light-on-dark / display type only — never unconditionally on the root; Principle 8)
- [ ] Headings use text-wrap: balance
- [ ] Images have subtle outlines
- [ ] Buttons use scale on press where appropriate; disabled ones do not press
- [ ] Toggles survive a fast double trigger: they reverse from where they are and never drop input
- [ ] Scroll fades use a mask and fade only the edge with more content
- [ ] AnimatePresence uses `initial={false}` for default-state elements
- [ ] No `transition: all` — only specific properties
- [ ] `will-change` only on transform/opacity/filter, never `all`
- [ ] Interactive elements have at least 40×40px hit area
- [ ] Menu and list rows have no dead pixels between them (the gap is drawn inside the row, not made with margin)
- [ ] Gradients (scrims, fades, large color changes) use eased stops, not two-stop linear
- [ ] Fades over textured art under text also blur the texture in that zone

## Rendering physics worth knowing

(Dan Hollick, *Making Software* — makingsoftware.com/chapters/blurs-noise-and-other-effects and /chapters/how-a-screen-works.)

- **Why blur radius is the cost knob.** "A 3x3 kernel requires 9 multiplications for every single pixel in the image but a 20x20 kernel means 400 multiplications." The saving grace: "because the Gaussian function is separable, we can split a 2D blur into two 1D passes… we only need 40 operations per pixel instead of 400. This is actually how most blur implementations work in practice, including CSS filter: blur()". Cost still scales linearly with radius — large `backdrop-filter` blurs over big areas are the expensive case, not blur per se.
- **OLED economics of dark UI.** OLED pixels "can simply be turned off when not in use. This means they can be perfectly black… while also having the benefit of reducing power consumption in practice." True-black (`#000`) backgrounds are free battery on OLED; near-black isn't.
- **Burn-in is a static-chrome risk.** OLED compounds "slowly degrade after use… This is what causes burn in on OLED displays that are used to display static images for long periods of time, with the blue sub-pixels tending to degrade faster than the others." For always-on or kiosk-style UI, avoid bright static chrome — and be most careful with blue-heavy elements.

## MDS field rules (live polish sessions)

(MDS — Matt D. Smith, Shift Nudge — live design sessions, YouTube.)

- **Layout connectors.** Every element corner should line up with something else — from any edge you should be able to draw a straight line to another element. If "you couldn't draw these straight lines, these lines of continuation… it would just feel off balance." This is how a grid is actually *used*: not columns to fill, lines to connect. Maxim: "negative space is design oxygen."
- **Border/spacing trade law.** "When you have a distinct and like overt divider you can get away with a smaller amount of space"; with no border or background change you need more "negative space to give that implied separation." It's one knob — don't turn both up (wasted room) or both down (lost grouping).
- **One stroke color, deliberate weights.** Every divider/border on a screen uses the exact same color (and the same width unless consciously different): "a lot of UI design is just exercising constraint and building these little systems."
- **Contrast = depth control.** "Every time you use a contrast color you're playing with depth." Don't put everything at 4.5:1 — uniform contrast feels "washed out and flat." And "failing scores are great for borders": 1.2–1.5 is a *deliberate* range for hairlines, disabled states, and decorative text.
- **Mud City.** Low-contrast fill + drop shadow = "bad muddy color combination" — "as soon as we put a drop shadow on this it's just Mud City." Never shadow a low-contrast button; earn the shadow with contrast first.
- **Proximity law.** "The space between two different elements… should be larger than the space between two similar elements."
- **Shape scarcity.** Reserve a shape for the primary action: "the only thing that's a rectangle on this screen is the add to cart button… the shapes allow us to kind of subconsciously know what to choose." The primary CTA gets a unique color *and* a unique shape — "an unmistakable undeniable clickability."
- **Baseline-align adjacent text rows.** When different text sizes sit side by side, "anytime you align Baseline it's just going to be so much tighter."
- **Button padding ratios.** Horizontal padding ≈ double vertical — "16 and 8 or 20 and 10" is the starting point. Kill default layout gaps ("I always change this to zero"). And verify concentric radii in outline mode (⌘Y in Figma) — measure inner radius + gap on the actual paths instead of eyeballing (the formula is Principle 1).

## Reference Files

- [typography.md](typography.md) — Text wrapping, font smoothing, tabular numbers
- [surfaces.md](surfaces.md) — Border radius, optical alignment, shadows, eased gradients, backdrop blur, image outlines, grain, document canvas, scroll fades
- [alignment-pass.md](alignment-pass.md) — Edge alignment across containers: drawn guides, text and box lines, sidebar and toolbar lines, vendored probe
- [animations.md](animations.md) — Interruptible animations, enter/exit transitions, icon animations, scale on press
- [performance.md](performance.md) — Transition specificity, `will-change` usage, perceived performance (spinner choice assigns blame)
- [refactoring-ui.md](refactoring-ui.md) — Wathan/Schoger's visual refactor method, with a code-native bad/good gallery at [../examples/refactoring-ui-gallery.html](../examples/refactoring-ui-gallery.html)
- [emil-kowalski.md](emil-kowalski.md) — Emil Kowalski's Design Engineering theme (taste-training, component polish, animation decisions); deeper material in `emil-kowalski/` → css-techniques.md, interaction-and-performance.md, taste-and-craft.md
- [sources.md](sources.md) — bibliography (Briggs/PixelJanitor tweet IDs, CodePens, video IDs)

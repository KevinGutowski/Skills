# Measuring a source

*Scope: step 1 of a taste canvas: getting numbers out of a URL, image, video, app, object or code, converting pixels to CSS, and knowing where the measurement lies. Triggers: digest, palette shares, pixel grid, cap height, font size from a screenshot, hover states, consent banner, canvas or WebGL hero.*

Commands below are upstream's `measure.mjs` (`M` = `node <installed extract-taste folder>/measure.mjs`), run here at `aa3806d` on 2026-12-04 and 2026-12-05 with Playwright's Chromium build 1148, on local files only: first as root through a `--no-sandbox` wrapper, then as an ordinary user with the sandbox on. Run it as an ordinary user for any public URL (SKILL.md, Tooling). Where a line says "seen here", it was run; the rest is the source's method.

## Contents

- By source
- Pixels to CSS
- Reading the URL digest
- Blind spots of the digest (seen here)
- Fonts
- Without a browser

## By source

| Source | Do |
|---|---|
| **URL** | `M site <url> <tmp>`: 1440 × 900 desktop slices (up to 8), two 390 × 844 phone screens at 2× with a mobile user agent and touch, rest and hover shots of up to four first-screen actions with their transitions, and `digest.md` / `digest.json`. It scrolls the page once first (to 20,000px at most) so lazy images and reveals have run. Look at every image, then read the digest. |
| **Image** | `M image <file> <tmp>`: a palette with each colour's share, luminance and saturation, the light/dark pixel split, and `grid.png`, the image with a labelled pixel grid. Read sizes off the grid; zoom with `M crop <file> x,y,w,h <out.png>` (nearest-neighbour, grid in source pixels); exact colours with `M pick <file> x,y …` (a 3 × 3 average). |
| **Video** | `ffmpeg -i <in> -vf fps=10 <tmp>/f-%03d.png`; measure the stills as images; timing from frame numbers (6 frames at 10 fps = 600 ms). |
| **Code you have** | Read the values from the files. They beat any measurement. |
| **App, PDF, deck, object** | Screenshots or pages as images. An object gives colour, material and proportion; carry them into surfaces, palette and type. |

The image palette is k-means in sRGB with 10 centres seeded by luminance quantiles, near-duplicates (RGB distance under 18) merged, on a copy scaled to 220px on its long side. It is stable run to run, but a small, important accent (a 1% button colour) can merge into a neighbour: `pick` it directly.

## Pixels to CSS

- **Divide by the capture's scale.** A 2880px capture of a 1440px page is 2×.
- **Font size ≈ cap height ÷ the face's cap-height ratio.** Upstream uses ÷ 0.7 for most sans faces and ÷ 0.66 for wide ones. Six local sans faces measured here (OS/2 cap height ÷ units per em) ran 0.688 (Liberation Sans) to 0.739 (URW Gothic, a wide geometric), so ÷ 0.7 is a fair first guess, but width does not predict a lower ratio. Once the face is named, use its own ratio.
- **Line height = baseline to baseline.** Tracking: compare a measured word width to the same word set at tracking 0 in the named face.
- When the digest warns that the first screen is canvas, video or iframe, measure those parts as images.

## Reading the URL digest

What renders, tallied, not what the stylesheet declares:

- **Type** by family · size/line-height · weight · tracking (as em) · tag, **weighted by characters**, with a sample. The heaviest row is the body style, not the headline.
- **Text colours** by characters; **fills** by area (each element's background, width capped at the viewport); borders; radii and shadows with the tag that carries them; gradients; filters and backdrop filters; spacing values; max widths; transitions; animations.
- **Keyframes used on this page** are listed with their CSS. **Keyframes in the CSS but on no element** are listed separately and are not evidence of motion (seen here: an unused `@keyframes` landed in that list, not the used one).
- **Root variables** from `:root`, `html` and `body` rules, and the loaded font faces.
- A warning when 15% or more of the first screen is `canvas`, `video` or `iframe`: the digest cannot see inside them (seen here at 44%).

## Blind spots of the digest (seen here)

Each was reproduced on a local fixture page; check for them before writing a rule.

- **The last hovered action can be recorded in its hover colour.** The digest is taken right after the hover shots. On the fixture, a `#111` button with a `#ff4f00` hover was tallied as a `#ff4f00` fill, and `#111` did not appear among the fills at all. Cross-check every fill against the rest screenshots and `hover-N-rest.png` before it enters the palette.
- **The page ground is not in "Fills by area".** The tally walks the body's descendants, so the body and root backgrounds appear only in the header line (`background #…`). Put the ground in the palette from there.
- **Transparent elements contribute nothing.** A card with only a border and shadow adds no fill; the ground behind it is the colour you see.
- **`line-height: normal` is reported as `normal`**, not a number. Measure baseline to baseline from the shots.
- **Cross-origin stylesheets are skipped** when the browser blocks reading their rules, so root variables, `@font-face` files and keyframes can be missing on a CDN-hosted site. The computed tallies still hold.
- **Only the first screen's actions are hovered** (two filled, two unfilled, at most four). Other states (focus, pressed, menus, inputs) are not captured: actuate them yourself or say they were not seen.
- Pages taller than 8 desktop slices are cut; the run says so ("rest not captured").

## Fonts

Name the face from the digest's loaded fonts and `@font-face` files, or from letterforms. Not free to use → the closest open-licence face, recorded under `Swaps` with the reason. Never link or copy the source's font files. When the face is free (an open-licence family on a public font service), load it by `<link>` in `<head>`: an `@font-face` inside a template's shadow root is ignored.

## Without a browser

- **Image or video:** look at it directly; get its size (`ffprobe`, or `sips -g pixelWidth -g pixelHeight` on macOS); crop and enlarge with `ffmpeg -i in.png -vf "crop=w:h:x:y,scale=iw*4:ih*4:flags=neighbor" out.png`. Mark eyed values `≈` in the header.
- **URL:** fetch the HTML and its stylesheets and read fonts, colours, radii and timings from the CSS; ask for a screenshot to see the composition. Declared CSS is weaker evidence than computed styles: a declared value may be overridden or unused, so prefer values that recur.

# Device shots and product films

*Scope: the real product's screen shown on hardware: a device-framed screenshot or live mockup, a photographic render of a screen in a room, or a short product film of a site or app made of moving shots and hard cuts. Use when the brief says product photo, device mockup, device frame, launch film, hero loop "that looks filmed", or App Store-style visual. A drawn miniature of the product is the rest of this skill; this file starts from a capture of the real screen. Triggers: device frame, phone mockup, laptop shot, product photo of a website, depth of field, launch video, product film, shot list.*

For a close-up video of a running component without the device, use `showcase-ui`. Its interaction cues and cut timing belong to that workflow.

**Source:** Julien Thibeaut's (ibelick) `device-frames`, `photographing-software`, and `filming-software` skills (MIT, `ibelick/skills` at `aa3806d`), paraphrased. Single source: every number below is the author's working default, not a measurement made here. See [sources.md](sources.md) and [coverage-gaps.md](coverage-gaps.md).

## Contents

- [Three deliverables, one chain](#three-deliverables-one-chain)
- [Whose screen it is](#whose-screen-it-is)
- [Device frames](#device-frames)
- [Capture the screen](#capture-the-screen)
- [Photographing software](#photographing-software)
- [Filming software](#filming-software)
- [Measure the output](#measure-the-output)
- [Report](#report)
- [Relationship to the rest of this skill](#relationship-to-the-rest-of-this-skill)

## Three deliverables, one chain

A frame is the hardware outline. A photograph puts that frame in a room and shoots it through a lens. A film is a sequence of such photographs, one per frame, with a moving camera. Each layer builds on the one before: the photograph takes its lid, bezel, and notch geometry from the frame, and every frame of the film must pass as a photograph. When geometry changes, change it at the frame and rebuild upward; do not redefine hardware inside a photo or film.

Check the project's tools first (a vector or HTML renderer for frames; WebGL in a headless browser for photos and films; `ffmpeg` with `libx264` for encoding) and ask before adding dependencies.

## Whose screen it is

Upstream says any public site or app may be shot or filmed without asking who owns it, provided the hardware stays unbranded and no copy claims a partnership. This library scopes that more narrowly:

- **The user's own product, or a client's with their go-ahead:** shoot it.
- **Someone else's product as a reference or study:** the shot shows their identity (name, copy, screenshots), which `working-with-ai` (reference-to-build-prompt) lists as protected signature. Keep it private, as comparison material, or ask what it is for. Putting another company's real screen in your own marketing implies an affiliation regardless of the hardware's branding.
- Either way: no manufacturer logos on the hardware, the address bar shows the domain actually captured, and nothing behind a login the user did not supply. Never film checkout, sign-in, account, legal, or status pages.

## Device frames

- **Draw the screen and the hardware as separate layers** (case, bezel, glass, camera, buttons, stand), with vector tools: CSS and SVG, or the equivalent. Clip the screen to its display outline and keep cutouts above the content. The screen rectangle is not the device's bounding box.
- **Never stretch.** Lay content out at the screen's native aspect, then scale the whole device uniformly. Use `cover` (and report the crop) or `contain`.
- **Work in logical points**, not panel pixels. Output pixels follow from scale and density; a resolution alone does not establish the frame's shape.
- **Take dimensions from the manufacturer, not from memory**: Apple's [accessory dimensional drawings](https://developer.apple.com/accessories/dimensional-drawings/) for case, active display, corner profile, camera, and button positions; the product's spec page for screen points. Keep all of it in one coordinate system (convert millimetres with `screen points ÷ active display width in mm`). Without a front-view reference, approximate and say so. Never call a frame pixel-perfect without a side-by-side comparison, and never ship the manufacturer's drawing or marketing imagery inside the frame.
- **Modern handhelds use continuous corners**, not circular arcs; landscape rotates the hardware and screen geometry together while the content stays upright.
- **A fully open foldable is one continuous inner screen**: no gap, seam, bar, or rounded corners at the hinge, and the under-display camera is invisible by default. For iPhone Duo design itself → `apple-design` (iphone-duo-design).
- **Do not generate device frames with an image model.** Generators invent hinges and proportions even when told not to. If no vector or programmatic renderer is available, report that instead of substituting one.
- **System UI only when asked and when the capture lacks it.** A screenshot that already has its status bar keeps it; never add a second. Synthetic status bars are approximations ([still-frame.md](still-frame.md), Chrome and devices).
- **Live UI in a frame stays interactive** where requested: decorative hardware layers must not intercept input, and the frame and its hit areas scale together.
- **Video in a frame** takes the exact same screen clip as the still frame, with hardware above it. MP4 with H.264 has no alpha: for a transparent video pick a codec and container that carry it and check the file, not the extension.

## Capture the screen

A render is only as good as the capture on its screen.

- **Shoot at the device's real viewport, at 2× density.** On a laptop or display the viewport is the visible page area: the screen minus the menu bar and browser toolbar (measure both on the current OS), or a floating window's content size. A `100vh` hero centres itself in whatever height it gets, so a too-tall viewport leaves an empty band above it.
- **Emulate the device; do not resize a window.** A browser window has a minimum width (upstream reports about 500px in Chrome; not run here), so a phone page shot by resizing is laid out wider and then cropped, cutting text at the right edge. Set metrics explicitly (`Emulation.setDeviceMetricsOverride` with `mobile: true`, or the equivalent), plus a mobile user agent and touch emulation.
- **Let it settle and scroll once first** so lazy media and reveal-on-scroll sections mount; the same capture discipline as `working-with-ai` (reference-to-build-prompt), Capture evidence.
- **Look at every capture.** Blank bands, missing images, a banner over the hero, or an error page mean it is not ready. A missing page is an error, never a white screen.
- For films: hide only bars after the first screen (fixed or sticky elements under about 30% of the viewport tall). A taller sticky block is a pinned section; hiding it leaves blank screens.
- **A screen recording is a texture locked to the timeline**: seek it per frame, never let it free-run; native resolution and rate, letterboxed rather than stretched.

## Photographing software

Pipeline: capture → screen texture → device and room in 3D at true scale → depth → blur by depth → finish. Do not fake depth of field with a flat blur over a 2D mockup; if no 3D renderer is available and the user declines one, say so. Scene mechanics (tone-mapping order, environments for metal, pixel-ratio traps) → `creative-coding` (threejs-scene-craft).

**Build in metres.** Depth of field, perspective, and reflections all follow from true scale. The lid's front face comes from the frame geometry exactly; no thicker bezel or rounder corner by eye. A laptop pivots on its hinge; a display re-poses its stand with the tilt.

**The screen emits; it is not lit.** Render it as emissive colour at about 1 with only a faint Fresnel reflection of the room on top. A lit screen looks like a print. (Same rule as a directly visible emitter in threejs-scene-craft: near 1, or it clips.)

**Light with one real room.** A 360° HDRI photo of an interior is the backdrop, the light, and the reflections at once; Poly Haven's are CC0. Rotate it so something calm sits behind the device, never a bare light source. No added key light from an arbitrary direction: if the device needs more shape, one soft light placed at the HDRI's brightest region, so highlights agree with the background. No invented walls, gradients, or studio sweeps unless a studio look is asked for. Keep the room at about 0.7 to 1.0 of its natural intensity so the screen stays the brightest thing that matters. For lighting physical products for a real camera → `photographic-lighting`.

**Frame the screen, not the computer.** Aim at the screen's active area or the element in focus. Default: the screen fills about 90% of the frame width and no keyboard shows. Describe distance in screen heights (H, the active height), so a phone frames like a laptop.

**Keep it level.** Roll 0. To keep a tilted lid's verticals parallel, pitch the camera to `atan(tan(tilt) · cos(yaw))`: that makes the view direction perpendicular to the lid's vertical axis.

**Depth of field from optics.** For a 35mm-equivalent frame (24mm tall) and vertical field of view `fov`, the focal length is `f = 12mm / tan(fov/2)`. A point at distance `S2`, with focus at `S1` and f-number `N`, blurs to a circle of `c = f² / (N · (S1 − f)) · |S2 − S1| / S2` on the sensor; multiply by `image height / 24mm` for pixels. Check: a wall 3m behind a laptop focused at 0.4m, f/2.8, 36° blurs to about 5% of frame height. Never cap background blur below what the lens gives; a sharper room reads as a printed backdrop. Sharp things behind must not bleed onto blurred things in front. Focus on the headline or element being sold, and on a turned screen make sure those words sit inside the sharp band.

**Shot recipes** (yaw left/right of the screen normal, distance in H, focus on the named element):

| Shot | Yaw | Pitch | Distance | Vertical FOV | Aperture | Screen fill |
| --- | --- | --- | --- | --- | --- | --- |
| Straight on (default) | about −16° | level | 1.6 H | 36° | f/2.8 | ≥ 90%, no keyboard |
| Low close-up | about −34° | about −17° | 1.3 H | 40° | f/1.8 | crop |
| Text macro | about −30° | slight | 0.6 H | 38° | f/1.4 | one line of text |
| Desk three-quarter (on request) | about 40° | about 22° | 2.2 H | 34° | f/2.8 | about 70% |
| Full device (on request) | about −12° | about 8° | 3.0 H | 42° | f/8 | about 55% |

Start from straight on: it is where the software is most readable.

**Finish without losing the UI.**

- Film curves (ACES, an S-curve for "contrast") compress everything above mid-grey, so light-grey UI on white (tabs, captions, hairlines, disabled buttons) fades into the page. Use a curve that is linear up to a knee near 0.8 and soft-shoulders above it, so only windows and glints compress; add contrast only as a toe. Apply it as the single final tone map.
- Expose page white to about 0.9 (240 to 245 in 8-bit), not 1.0: clipped white reads as a glowing slab.
- **Measure legibility, do not eyeball it:** near-black text stays under about 30, and light-grey UI keeps at least about 40 levels of separation from the page around it.
- **Glow is the usual cause of an unreadable screen.** A white page above a bloom threshold veils its own text. Keep glow near zero for light UI; use it only on dark UI.
- Restraint: vignette ≤ 0.4, warmth ≤ 0.2, grain about 0.03 to 0.06, chromatic fringing only toward the edges, black lift about 1% at most, glass glare ≤ 0.2.
- Judge focus and grain at the final size (the default is 3000 × 2000), never the preview.

## Filming software

Pipeline: brief → capture → shot list → preview → offline render → encode → measure → report. Every frame is a photograph built as above, with lens, field of view, room, light, grade, grain, and device held constant across the film.

This is a different medium from an in-page demo loop. The demo rules in [demo-motion.md](demo-motion.md) (one push-in per story, the cursor still while the view moves) hold for a demo on a page; a product film is a cut sequence of shots and follows this section instead.

**Brief.** Default 1920 × 1080 at 30 fps; 3840 × 2160 for hero use; 1080 × 1350 or 1080 × 1920 for social; 24 fps for a filmic feel, 60 only for fast UI motion. Lengths: hero loop 12 to 25s, social 15 to 30s, launch film 30 to 60s. Write one line per shot before anything else: open on the promise, two to four proofs, end on the payoff.

**Open close, not wide.** The first frame is the hook (a text macro across the headline, or a product detail), then cut wide. A full screen slowly pushing in is a screenshot that moves.

**Stay on the product.** The home page usually holds the story. Add a page only when it shows something the home page does not; docs, changelogs, and blogs are text walls.

**Shot list as a table** (`# | Page | Move | Length | Scroll | Aim | Focus`) before rendering:

- One idea per shot. Close shots 3 to 3.5s; wide and travelling shots 4.5 to 5s; up to 8s for a long scroll or a recording; never under 2.5s. Uneven lengths make rhythm; equal lengths make a slideshow.
- **Rhythm is close / wide / close.** Each proof is a pair: the section, then one detail in it (a value, a button, a line), or the reverse. The detail is what gets remembered.
- **Every cut changes scale or angle.** Never two shots of the same scale and move in a row; alternate the turn left, front, right.
- **The screen fills the frame**, no room or bezel unless asked. At a yaw the far edge shrinks; the largest distance that still covers the frame with margin `m` (about 1.05) is `d = (w/2) · (cos(yaw) / (m · tan(hfov/2)) − sin|yaw|)`, also capped by `d ≤ h / (2 · m · tan(vfov/2))`, with `w` and `h` the screen in metres. Opening shots keep the top of the screen (menu bar and browser bar) in frame: they make it read as a real computer.
- Scroll at reading speed, about 150 to 350 CSS px/s, at most two screens a shot, not rounded to whole pixels. One rack focus per film.

**Moves** (the author's defaults):

| Move | Change | Use |
| --- | --- | --- |
| Scroll | page 1 to 2 screens, distance −3% | Opening, long sections |
| Drift | aim ±3% of the screen, yaw 3° | Between bigger moves |
| Push in / pull out | distance −35 to −40%, or the reverse | The promise or a price; closing on a whole page |
| Turn | yaw about 13°, slightly closer than full | Variety; shows depth of field |
| Slide | aim ±0.28 screen widths at about 0.66 × full distance | Along a row of cards |
| Rack focus | focus crosses in 0.8 to 1.5s, camera nearly still | Attention from one element to another |
| Text macro | 0.3 × full distance, very shallow, aim drifting 0.2 widths | The opening line; one detail per proof |

**Motion through every cut.** Ease in over the first quarter of a shot, then glide at constant speed to its last frame. Easing to a stop before a cut reads as a stutter. Ease out only to land the final shot; no holds except on the last. Handheld shake is barely there or off (fractions of a degree, seeded by sequence time so it never resets at a cut).

**The edit is hard cuts.** Zero-length, frame to frame, cutting on motion (both shots moving, the incoming one already at speed) to a different scale or angle. Load the next shot's page before the cut: a cut that lands on a half-drawn frame is a blink. A dark-to-light page change keeps the cut; the brightness change is the punch. Fade through black (about 0.3s a side) only to open or close a non-looping film; no wipes, zooms, spins, light leaks, flashes, or glitches. A loop cuts from the last shot into the first, starting and ending on different scales so the seam reads as one more cut. An ending is a still logo or one line, cut in and held 2 to 3s. No sound unless supplied.

**Preview, then render offline.** Preview at 960 × 540 at the final frame rate, grab the start and end frame of each shot into a contact sheet, and fix aims from what you see, never from coordinates measured in another viewport. Get the user's OK on the shot list. Then **never record in real time** (screen capture, `MediaRecorder`): for each frame `n`, set time to `n / fps`, seek any recording, render the full photo pipeline at the final size, read the pixels. Grain is seeded per frame. Moves of a few px per frame need no motion blur; faster ones average four or more sub-frames over a 180° shutter. Use a mipmapped, anisotropic screen texture so close-ups do not shimmer.

**Encode.** H.264, `yuv420p`, CRF 14 to 18, `-preset slow`, `-movflags +faststart`, at the render frame rate, for example frames piped in as JPEG at quality 0.95 or PNG: `ffmpeg -f image2pipe -framerate 30 -c:v mjpeg -i - -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -movflags +faststart out.mp4`. Offer a web copy (CRF 22 to 24, or VP9 WebM). Thin coloured text softens under 4:2:0 chroma subsampling; offer ProRes 4444 on request.

## Measure the output

Check the rendered file, not the scene settings or the preview.

- **Frames:** measure the rendered **screen bounds**, not the whole PNG, against the intended aspect (within about 1%). For a transparent output, sample pixels outside the hardware and confirm alpha is 0; an alpha channel's presence proves nothing. Compare the rendered lid with the frame geometry: a visible difference is a bug, not a style.
- **Photos:** headline inside the sharp band, the screen's share of the frame, verticals parallel, no clipped white slab, the room darker than the page, device grounded with a contact shadow, highlights from the same side as the room's windows, the legibility levels above.
- **Films:** `ffprobe` duration, frame count, and rate match the shot list. Per-frame luma (`signalstats` with `metadata=print`): a step at a cut is expected; a one- or two-frame dip or spike beside it is a blink, and away from cuts steps stay under about 3/255. A `tblend=all_mode=difference` pass spikes only at planned cuts. The outer 2% of several frames per shot is screen content. A contact sheet of each shot's middle frame plus the frames either side of each cut: every page complete, headline readable at half size, neighbours differing in scale or angle.
- **Last, as a stranger would:** watch or look at full size. Anything that reads as rendered, as a screen recording, or as a slideshow has a cause; find and fix it.

## Report

Output path, size, frame rate, length, codec; the device, capture URL and viewport, and shot settings (for a film, the shot list as rendered with each transition); the room and its licence; the cut-frame and legibility measurements; and every approximation: synthetic menu bar or browser chrome, approximate hardware, hidden bars, capped page height, letterboxed recordings, missing sections of the capture, no motion blur.

## Relationship to the rest of this skill

- A drawn miniature instead of the real screen, or a cursor demo on a page → the rest of this skill. The framing rules in [framing.md](framing.md) (crop the hero off the stage, the page is the ground) are for drawn stages; a device photo frames the screen as above.
- Platform chrome drawn true to the OS → [still-frame.md](still-frame.md), Chrome and devices.
- The three.js scene underneath → `creative-coding` (threejs-scene-craft). Real-world product lighting → `photographic-lighting`.
- Capturing a third party's page as evidence for a build → `working-with-ai` (reference-to-build-prompt).

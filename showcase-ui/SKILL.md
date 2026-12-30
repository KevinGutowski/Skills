---
name: showcase-ui
description: "Film a real running UI component or screen as a short product video, launch clip or motion teaser. Capture one interaction story with Playwright, storyboard close shots, render an MP4 with timed interaction sounds, change cues or check the export. Use for UI video production from a live preview. Mocked cursor demos and films framed in hardware → faux-ui. Testing app behavior → browser-verification."
license: MIT
---

# Showcase UI

Start with one sentence the viewer could say after watching. For example, “I can type three letters, pick Export as CSV and see when it finishes.” Film one surface from the running product. A multi-page tour needs a different workflow.

Use Noé Chagué's [showcase-ui](https://github.com/noemuch/skills/tree/5033e35e7b499b2d309eb037d698990671a09ab7/skills/showcase-ui) style for this film. The camera and timing choices in [the shot rules](references/doctrine.md) belong to this style. Keep the component's actual transitions. For changes to the product's animation use `web-design` (web-animation-design). For device shots or a simulated marketing demo use `faux-ui`.

| Request | Start here |
| --- | --- |
| `storyboard` or no action specified | [Capture and stage](#capture-and-stage) through stills and preview |
| `render` | [Render](#render) an approved storyboard. If absent, storyboard first and stop for approval |
| `sound` | [Change interaction sounds](#change-interaction-sounds) on the existing picture |
| `check` | [Check](#check) the built page and optionally its MP4 without rebuilding |

## Before capture

- Use a trusted preview with fixed, approved content and safe actions. Capture steps really click, type and submit. Inspect plans (especially `eval`), pages and film code before running them. The scripts open Chromium, read assets and execute JavaScript. Avoid credentials, live mutations and private customer data. Ask what to substitute before capture.
- Use a dedicated private film directory outside version control. Screenshots can include adjacent content. The snapshot and HTML can include form values, URLs, page styles, fonts and hidden markup. Keep the folder local unless sharing is authorized. Check asset rights before distributing a page.
- Run from the project with Node 18+ and a compatible Playwright with Chromium. FFmpeg with libx264 and ffprobe handle encoding and inspection. Check `node --version`, `ffmpeg -version`, `ffprobe -version` and `node -p 'require.resolve("playwright")'`. If needed, with permission use `npm install -D playwright` and `npx playwright install chromium`. Alternatively set `SHOWCASE_PLAYWRIGHT` to the project containing the installed package.
- In the commands below set `S` to the absolute directory containing this SKILL.md and `F` to the film directory. Use fresh output names when preserving an earlier version. See [the runnable example](README.md) for a first run.

## Capture and stage

1. Agree on the goal, 3–8 actions and visible result. Find the isolated route or story and read its states and motion tokens. Use 12–25 seconds and 4–6 held shots. Pick square, wide or tall and match the capture viewport to the stage. For vertical delivery check `web-design` (social-video-safe-zones).
2. Adapt [capture.json](templates/capture.json) into the film folder. Follow [capture](references/capture.md) for cumulative steps, stable row keys, portals and measured styles. Capture the real states, including intermediate search results and the answer. Run the first command below. Compare each reference PNG with its intended state. Resolve missing fonts, empty parts and capture warnings. Stop and explain any state the preview cannot produce.
3. Write a shot table with start and end times, action, focus and cue. Use [camera](references/camera.md) for geometry. Hold one tilt across the middle shots, keep the action sharp, cut to the next subject and finish flat and wide on the result. Use monochrome unless color carries meaning.
4. Adapt [film.js](templates/film.js). Read geometry once in `setup`. Drive shots, motion and cues from one time table in `timeline`. In `frame(t, s)` derive the picture from time alone so seeking works in any order. See [film API](references/film-api.md), [interaction helpers](references/interactions.md) and [sound](references/sound.md). Use `film.css` to hide irrelevant chrome or stop an animation the timeline drives. Leave the engine and product design intact.
5. Build the player, generate stills and check the film.

```bash
node "$S/scripts/capture.mjs" --plan "$F/capture.json"
node "$S/scripts/build.mjs" --dir "$F"
node "$S/scripts/stills.mjs" --dir "$F"
node "$S/scripts/check.mjs" --dir "$F"
```

Read `stills/sheet.png` and play `index.html`. Check first letters, fonts, focus, visible feedback and the final margins. Inspect full-size frames at each action and compare the state 0.1 s later with its capture. For a press at 5.3 s inspect `--times 5.28,5.3,5.4 --out "$F/detail"` with the stills command. Use `--flat --times 5.4` to compare layout and state with the capture. Fix the plan or film, rebuild and repeat. Show the storyboard, cue times, fixes and remaining warnings for approval before rendering.

## Render

If the page has changed since approval, review fresh stills before rendering. Resolve page check errors and explain any retained warnings. Reserve `--force` for an explicitly requested diagnostic. Check disk and memory for the PNG sequence. Reduce parallelism with `--workers 1` on a small machine. Stop if one worker cannot fit.

Renders can take minutes to hours. Default scale 2 gives 3840 × 2160 wide or 2160 × 2160 square. Use `--scale 1` for a proof. Run in the background in a persistent shell and log progress in the film folder.

```bash
node "$S/scripts/render.mjs" --dir "$F" --out "$F/film.mp4" >"$F/render.log" 2>&1 &
render_pid=$!
```

Monitor `tail "$F/render.log"` and use `wait "$render_pid"` in the same shell to confirm a successful exit before checking the MP4. If interrupted, rerun the same command without rebuilding the page or changing scale to reuse completed frames. The renderer removes its frame directory after success. Keep `film.silent.mp4` for sound changes.

## Change interaction sounds

Use [sound](references/sound.md) to pair each visible action or response with one consistent cue. Leave cuts, camera moves, hover and focus silent. Scroll sounds are opt-in. For a conflicting cue request, suggest the closest fit, honor a confirmed exception and report the warning. The track contains interaction cues only. For cue edits rebuild and check the page. If the picture or its timing changed, or the silent source is missing, review stills and render again. Otherwise reuse the silent file and check the new output.

```bash
node "$S/scripts/sound.mjs" --dir "$F" --video "$F/film.silent.mp4" --out "$F/glass.mp4" --timbre glass --peak -8
```

## Check

```bash
node "$S/scripts/check.mjs" --dir "$F" --video "$F/film.mp4"
```

Use the actual output path. Omit `--video` for page checks alone. For a visual check put stills in a fresh temporary folder with `--out` to avoid deleting previous stills. If size or frame count differs from the intended export, resolve that mismatch before interpreting frame or cue results. Report failures and fixes from [troubleshooting](references/troubleshooting.md). For final delivery require a clean exit, inspect the encoded shots at each action and listen if possible. Report paths, size, duration, fps, shot and cue counts, warnings and what you verified. Give the measured limits in [coverage gaps](references/coverage-gaps.md) when a claim goes beyond the checks.

See [sources](references/sources.md) for the pinned version and local changes. Keep the [license](LICENSE), [credits](CREDITS.md) and dependency notices with copies.

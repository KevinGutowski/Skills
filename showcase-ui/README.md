# Film the example command menu

The included preview runs locally. It shows a search, selection, export and completion in five shots. From a checkout of this library with [the prerequisites](SKILL.md#before-capture), use a temporary copy so the generated files stay outside the skill.

```bash
S="$PWD/showcase-ui"
F="$(mktemp -d)"
cp -R "$S/examples/command-menu/." "$F/"
node "$S/scripts/capture.mjs" --plan "$F/capture.json"
node "$S/scripts/build.mjs" --dir "$F"
node "$S/scripts/stills.mjs" --dir "$F"
node "$S/scripts/check.mjs" --dir "$F"
printf '%s\n' "$F/index.html" "$F/stills/sheet.png"
```

Open the HTML in a browser. Click to enable audio. Inspect the stills and try the player’s scene buttons. To export a 1080 × 1080 proof, continue in the same shell.

```bash
node "$S/scripts/render.mjs" --dir "$F" --scale 1 --out "$F/menu.mp4"
node "$S/scripts/check.mjs" --dir "$F" --video "$F/menu.mp4"
```

For your own component, follow [the storyboard workflow](SKILL.md#capture-and-stage). See [credits](CREDITS.md) for the bundled sound library and example font.

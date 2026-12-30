# Sources

## Canvas 2D sizing

Sam Rose’s [resize comparison](https://x.com/samwho/status/2138314143065129032) and [density follow-up](https://x.com/samwho/status/2138314149549785529) (2026-12-30) inform [current-api-scaffolds.md](current-api-scaffolds.md). See MDN on [bitmap resets](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/width) and [watching pixel density](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio).

The [browser fixture](../scripts/canvas-resize.test.mjs) runs the documented CSS and JavaScript in Chromium, Firefox and WebKit. It samples a paused drawing during resize and simulates successive density changes and listener teardown. In a separate headless Chromium 161 check, changing just the emulated device scale via DevTools Protocol updated `devicePixelRatio` but delivered no resolution change event, leaving the bitmap at its previous size. Changing viewport height too, with the canvas CSS box held fixed, delivered the events and the bitmap followed all three density changes. Physical monitor switches and page zoom remain device checks.

## Daniel Shiffman, *The Nature of Code* (2012)

Daniel Shiffman, *The Nature of Code: Simulating Natural Systems with Processing*,
self-published, 2012 (natureofcode.com).
Density: HIGH for simulation primitives and creative-code decision rules; era note:
Processing APIs and library names are historical examples, not current API advice.

Used for:

- random walks, weighted probability, Gaussian/custom distributions, Perlin noise
- vector motion, acceleration, force accumulation, mass, friction, attraction
- oscillation, waves, pendulums, springs
- particle systems, emitters, polymorphic particles, image textures, additive blending
- physics-library threshold: custom forces vs Box2D/toxiclibs-style engines
- autonomous agents, steering, flow fields, path following, separation/alignment/cohesion, flocking, spatial subdivision
- cellular automata, fractals, recursion, L-systems
- genetic algorithms, genotype/phenotype split, selection, crossover, mutation, interactive selection
- perceptron/brain examples as a historical creative-coding pattern, not a modern ML guide

Verified quotes:

- "How do we define the rules that govern the behavior of our objects?"
- "Defaulting to randomness is not a particularly thoughtful solution to a design problem"
- "A library is great, but it provides a limited set of features."

## Benedikt Gross, Hartmut Bohnacker, Julia Laub, and Claudius Lazzeroni, *Generative Design: Visualize, Program, and Create with JavaScript in p5.js*

Benedikt Gross, Hartmut Bohnacker, Julia Laub, and Claudius Lazzeroni,
*Generative Design: Visualize, Program, and Create with JavaScript in p5.js*,
Princeton Architectural Press, 2018 (p5.js edition).
Density: MED-HIGH as a pattern catalog; era note: p5.js code targets p5.js 0.5.11.

Used for:

- designer as creator of individualized tools
- abstraction from visual intention into rules, repetition, controlled randomness, parameters, and interaction
- p5.js pattern bank: color systems, shape modules, agents, growth structures, circle packing, pendulum traces, drawing tools, kinetic/noise type, image/pixel transformations
- guardrail that randomness needs constraints and editorial selection

Verified quotes:

- "True randomness rarely produces compositionally interesting results."
- "randomness is limited and applied in measured doses"

## Meng To, open agent skills: 3D and weather (2026)

Meng To, `MengTo/skills` (MIT), revision `3cc9345`, read 2026-11-18: `agent-skills/3d/` README and the
metal-material, wood-lighting-scorecard, ultra-realistic-water, retina-resolution and falling-leaves skills, plus
`agent-skills/web-design/threejs-weather`. Demos ran on three.js r169 with `WebGLRenderer`.
Density: HIGH but narrow, and one author. Folded in this library's own words into
[threejs-scene-craft.md](threejs-scene-craft.md); no code, shader, asset, or script was imported.

Used for:

- tone-map-once pipeline order with half-float targets and linear bloom
- conductor materials and the dark-room-with-bright-cards environment
- per-term footprint fade for procedural detail
- renderer and composer pixel-ratio sync; the three meanings of "200%"
- dark-interior lighting, shadow bias, volumetric planes
- particle volume anchoring, draw-range density, tumbling instanced leaves
- the silent-failure table

Checked against three.js source on 2026-11-18 (`mrdoob/three.js`, tags r162 and r163 and the `dev` branch at r188dev):
the `envMapIntensity` / `material.envMap` condition and `Scene.environmentIntensity`, `Float32BufferAttribute`
copying its input, the default `customProgramCacheKey`, and `EffectComposer` sizing. All numeric constants remain
single-source.

Not read: the other ten 3d skills, the ocean module and its long reference, all demos and scripts.

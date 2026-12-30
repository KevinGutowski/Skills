# Interactive articles and visual essays

Use this for a diagram, simulation or other widget embedded in a blog post. The reader should be able to read past it, then come back and try an idea at their own pace. Adapted from Sam Rose ([sources](sources.md)).

## Give the reader a cause and an effect

Start with a useful still and a sentence explaining what to look for. Let a button advance one step or a slider vary one input. Keep the result visible until the reader acts again. If elapsed time is the subject, offer play, pause and a way back to the starting state. A reader who stops to reread a paragraph should be able to repeat the experiment.

For example, in an article on queues, start with three jobs waiting and one worker busy. **Add a worker** moves the first waiting job into service. Update a nearby text result to **2 waiting, 2 busy**. Under reduced motion, show the same result immediately. An autoplay loop that both adds workers and introduces new jobs makes it hard to tell which change shortened the queue.

For a chart, keep the main comparison legible before interaction. See `data-viz` (editorial-interaction) for labels, hit testing and chart motion.

## Keep the page readable while the widget changes

- Reserve the figure's footprint before it loads. A responsive `aspect-ratio` works for a drawing. Keep wrapping labels, controls and explanations in normal flow outside that box. Try the longest result at a narrow width and at zoom. Watch for the next paragraph jumping or the button slipping out from under a second tap.
- Put the controls below the drawing on touch screens so a hand adjusting the slider leaves the effect in view. Check that both fit together on a short screen.
- Start a vertical swipe **inside** a full-width widget. Can you scroll to the next paragraph? Leave page scrolling and pinch zoom available. Limit custom gestures to the handle. For horizontal dragging, see [gestures](web-animation-design/gestures.md) for axis choice and pointer capture. Drag past the handle’s edge, then cancel and check that the next gesture starts cleanly. For rapid taps on step buttons, see [mobile controls](mobile-web-native-feel.md) on double-tap zoom. Provide a keyboard and non-drag way to make the same change.

## Spend frames where they teach something

- For a few moving labels or shapes, try HTML or SVG with CSS transitions or the Web Animations API. A known move between two positions needs no per-frame JavaScript. For a simulation that computes each frame or draws many marks, see `creative-coding` (current-api-scaffolds) for Canvas 2D resizing and stepping. For costly computations, compare the work saved with the cost of messaging a web worker. Sending a whole bitmap back on each step can eat the savings. Consider drawing in the worker with `OffscreenCanvas` if drawing itself is the bottleneck. See [web performance](web-performance.md) for thread and device constraints.
- Keep the reader's play choice separate from visibility. Use `IntersectionObserver` to suspend offscreen work. On return, resume a running experiment from its saved state, leave a paused one paused, and leave an untouched one at the start. Check all three by scrolling away and back. See [animation performance](web-animation-design/animation-performance.md) for stopping loops and diagnosing unexpected paints.
- Run the experiment without colour cues and with a screen reader. Can the reader identify the input and tell what changed? See the [accessibility testing program](web-accessibility.md) for simulation and listening checks.

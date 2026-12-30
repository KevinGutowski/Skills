# Sources and verification

[Noé Chagué, showcase-ui](https://github.com/noemuch/skills/tree/5033e35e7b499b2d309eb037d698990671a09ab7/skills/showcase-ui), part of grounded 0.4.0. See [license](../LICENSE) and [credits](../CREDITS.md) for the tool, ruido 0.2.4 and Geist. Treat the camera, timing and sound defaults as one filmmaker's method.

- The local router combines the four upstream actions. The API references, stage, helpers, templates and command menu travel with the scripts so the instructions match the implementation.
- Local script changes constrain reads of local assets and state filenames, protect unrelated files during frame cleanup, include MIT notices in built pages, support running sound through a symlink and check decoded frame count. The dependency updater stays upstream.
- Tested with Node 24, Playwright Chromium and FFmpeg on Linux. Reviewed the example's 15 stills and played the 18.6-second page through all seven cue events. The player log records scheduled events, not perceived synchronization.
- Run `node --test showcase-ui/scripts/pipeline.test.mjs` from the library root with the prerequisites installed. It captures the example, builds the page and samples a still. A separate two-second 320 × 180 fixture exercises encoding, failure on missing audio, a new cue track and identical compressed video before and after the change.

See [coverage gaps](coverage-gaps.md) for limits on those results.

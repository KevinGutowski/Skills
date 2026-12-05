# Coverage Gaps

Use this file for web-design claims that need current docs, project evidence, or deterministic checks before becoming reusable rules.

## Candidate gaps

- **Browser/API drift:** Core Web Vitals thresholds, CSS features, browser support, Tailwind syntax, and media-query behavior need current verification before exact advice.
- **Installed Apple web apps:** Re-test Safari point-release behavior for status-bar color sampling, safe-area timing, viewport units, fixed overlays, iPad window controls, icon candidate selection, cookie handoff, and startup-image caching. Joe Bell's device observations are valuable leads but not browser contracts; Safari 26's official SVG-icon support conflicts with the source's PNG-only wording.
- **Layout fixtures:** Add accepted examples for container-vs-viewport query selection, RTL mirroring, safe-area/virtual-keyboard behavior, pseudo-localization, and carousel alternatives. Keep numeric spacing/peek/translation heuristics advisory until project evidence or another source supports them.
- **A11y test fixtures:** Add examples only when they include keyboard path, focus order, labels, screen-reader expectations, and contrast evidence.
- **Motion checks:** Motion values are judgment-heavy; mechanical checks should focus on reduced-motion support, duration outliers, and main-thread performance.
- **Forms across product types:** Destructive-action and settings-copy patterns should route through `ux-writing` when wording is the hard part.
- **Motion kit drift:** the `motion` skill was re-synced to Motion AI Kit 8.0.0 (`motiondivision/ai-kit` `293de53`, 2026-11-28) on 2026-12-05. That kit's `animate` text covers the Motion 14.2 accelerated shorthands and the driver-scoped `will-change` rule, so the 2026-11 library notes were dropped. Since kit 8.0.0, Motion serves its skills from its MCP server and updates them without a release, so the vendored copy drifts by design: re-sync on each kit release. The MotionScore methodology has been Motion+ content since kit 7.0 (2026-07-28); the vendored methodology in `performance-audit` is the older public one, labelled as an offline fallback, and its 14.2 version gate stays until a public methodology replaces it. Base UI keeps its 1.9.0 library note.
- **Gesture and mobile-feel fixtures:** web-animation-design's gestures member and `mobile-web-native-feel.md` rest on one practitioner's skills plus MDN. Thresholds (0.11 px/ms, 500 px/s, 10px slop, rubber-band 0.55) are that author's or Apple's sample values, not standards; add a fixture only with a real-device recording.
- **2026-11-18 folds awaiting local evidence:** the off-screen animation method and scroll ladder (Meng To, one author), the capture-based motion review (Impeccable, one project; no local capture tool, so the frames have to be recorded by hand or with Playwright), the CJK leading table (Open Design via refero; not checked against a CJK typography authority or with a CJK reader), and `text-box` trim (support was Chrome 133 / Safari 18.2 / Firefox 154 on that date; re-check before relying on it for a wider support matrix).
- **Modal duration ceiling:** Kowalski's skills now allow modals up to 500ms; this theme keeps 200–300ms. No local comparison has been run.
- **React Native motion:** no cluster owns it. Emil Kowalski's `animate-expo` skill was screened and parked (see `docs/emilkowalski-skills-source-mining-2026-11.md`); revisit if React Native work becomes recurring.
- **Base UI Scroll Area workaround (temporary):** `web-performance.md` tells agents to register the four `--scroll-area-overflow-*` properties for Safari. It rests on one practitioner's measurement plus Base UI's source, read on 2026-11-18 (npm latest 1.9.0). A review fixture in Playwright WebKit (3,000 rows, Base UI 1.9.0) confirmed the values stay on the viewport, descendants compute `0px`, and a viewport mask fade survives; Safari frame timing was not measured. Re-check on Base UI releases. Delete the section, the animation-performance table row, and the `frontend-design` library-picks row once the supported Base UI version registers the properties in WebKit (its `platform.engine.webkit` check is gone). WebKit bug 325900 was open (status NEW) on 2026-11-18; its closure alone does not retire the workaround.
- **iOS Safari 60 Hz cap:** `web-performance.md` (iOS Safari's 60 Hz cap) rests on one author's measurements (F'kih, 2026-11-20) plus React Aria's account of the compositor route. Nothing was run on a device here. Which compositor animations iOS updates at a high frame rate is WebKit policy: WebKit bug 307554 (fixed 2026-02-12, commit 307339@main) limits it to `transform` animations, so `opacity` and `filter` stay at 60 Hz. Re-check that policy too. The `OffscreenCanvas` route depends on WebKit behaviour the spec does not require; re-test on each iOS release, and drop the route if the placeholder starts waiting for the rendering update.
- **iOS 26 backdrop fix:** the `position: absolute` backdrop row in `mobile-web-native-feel.md` is taken from Base UI's quick start (1.9.0, read 2026-11-18) and was not tested on a device. iOS 26 point releases have changed fixed positioning before; re-check with the installed-apps overlay section.
- **Navigation and URL state:** no reference owns navigation architecture. The URL-reflects-state rule sits in `web-accessibility.md` §3 on one source (Vercel's Web Interface Guidelines, 2026-11); move it if a navigation reference appears, and add a fixture before treating "all stateful UI is deep-linked" as a hard rule.
- **Web Interface Guidelines claims not re-tested:** native `<select>` colors in Windows dark mode, root `overscroll-behavior: none` disabling swipe navigation, and hybrid-pointer behavior under `(pointer: fine)` are upstream's reports. Check MDN and a device before citing them as browser contracts. Upstream-only rules parked in `interface-review` (code-pass-checklist): `:focus-within` for compound controls, `inert` on dragged elements, the over-50-items virtualization prompt.
- **Form-error rules from ui-ux-pro-max's provenance (2026-11):** three items need a recheck before they harden. (1) "Errors never only in a timed toast" rests on a WCAG 3 working-draft requirement plus a WCAG 2.2 Understanding note, not a 2.2 success criterion; re-check when WCAG 3 moves. (2) The IME Enter guidance comes from W3C UI Events plus Google's modern-web-guidance; no real-IME Safari test was run here. Add a fixture with a recorded Korean or Japanese IME session. (3) The source's own error-placement row says "below the input" while citing GOV.UK, whose error message sits above the input. This library keeps Dannaway/GOV.UK (above) for public forms and tactile-design (below) for dense product UI, as scoped schools in `form-design.md` §3.
- **Social safe zones:** Platform chrome changes quickly; verify current safe areas before production video guidance.

## Candidate promotion form

```markdown
Candidate:
Owning reference:
Browser/platform docs checked:
Project evidence or fixture:
Rule:
Mechanical check possible:
Exception:
Status: proposed | accepted | rejected
```

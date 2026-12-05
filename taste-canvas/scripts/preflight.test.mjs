// node --test taste-canvas/scripts/preflight.test.mjs
// Static tests: they check what preflight reports on fixture files. Nothing here renders a page;
// the browser behaviour the rules rely on was checked by hand (references/sources.md).
import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { preflight, parseArgs, readHeader, UsageError } from './preflight.mjs'

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'preflight.mjs')
const made = []
const tmp = (prefix) => { const d = mkdtempSync(join(tmpdir(), prefix)); made.push(d); return d }
after(() => { for (const d of made) rmSync(d, { recursive: true, force: true }) })
const MIT = 'MIT License\n\nCopyright (c) 2026 Julien Thibeaut\n\nPermission is hereby granted, free of charge, …\n'

const HEADER = `<!--
TASTE · Ledger
Source:   our own landing page · captured 2026-12-05
Feels:    dense and technical; dark ground, almost no colour
Rules:    - Ink #ededed / #a1a1a1 / #6e6e6e on #0b0b0c; never pure white text
          - Headings 500 at 44/46, tracking -0.025em; body 15/24 at 400
          - One text column ≈ 45% of the width, set left
          - Hover: colour only, 120ms ease-out
Swaps:    none
Avoid:    saturated accents outside status, weights above 500
-->`

const NAMES = ['Palette · ink and ground', 'Fonts · one sans', 'Type scale · display to caption', 'Signature · the ledger panel', 'Button · primary and ghost, every state', 'Application · settings card']

function runtimePiece(name, i) {
  return `<template id="p${i}" data-name="${name}" data-w="480"><style>:host{display:block;background:var(--taste-ground)}</style><div>${name}</div></template>`
}
function standalonePiece(name, i) {
  return `<section class="piece" data-id="p${i}" data-name="${name}"><p>${name}</p><div class="frame"><template shadowrootmode="open"><style>:host{display:block;background:var(--taste-ground)}</style><div>${name}</div></template></div></section>`
}

function canvas({ mode = 'runtime', header = HEADER, names = NAMES, runtime = true, license = true, script = true, extra = '', files = {} } = {}) {
  const dir = tmp('preflight-')
  const pieceHtml = names.map(mode === 'runtime' ? runtimePiece : standalonePiece).join('\n')
  const html = `<!doctype html><html><head><title>Taste · Ledger</title>
<style>:root{--taste-ground:#0b0b0c;--taste-ink:#ededed;--taste-line:rgba(255,255,255,.08);--taste-sans:system-ui}</style>
${mode === 'runtime' && script ? '<script src="canvas.js"></script>' : ''}
</head><body>
${header}
${pieceHtml}
${extra}
</body></html>`
  writeFileSync(join(dir, 'index.html'), html)
  if (mode === 'runtime' && runtime) writeFileSync(join(dir, 'canvas.js'), '/* runtime */')
  if (mode === 'runtime' && runtime && license) writeFileSync(join(dir, 'canvas.LICENSE'), MIT)
  for (const [n, c] of Object.entries(files)) writeFileSync(join(dir, n), c)
  return dir
}

const has = (r, re) => r.problems.some((p) => re.test(p))
const warns = (r, re) => r.warnings.some((w) => re.test(w))

test('a complete runtime canvas has no problems', () => {
  const r = preflight(canvas())
  assert.deepEqual(r.problems, [])
  assert.equal(r.mode, 'runtime')
  assert.equal(r.count, 6)
})

test('a complete standalone canvas has no problems and needs no runtime', () => {
  const r = preflight(canvas({ mode: 'standalone' }))
  assert.deepEqual(r.problems, [])
  assert.equal(r.mode, 'standalone')
})

test('numbered rules are not counted, as in the upstream gate', () => {
  const header = HEADER.replace(/- Ink/, '1. Ink').replace(/- Headings/, '2. Headings').replace(/- One/, '3. One').replace(/- Hover/, '4. Hover')
  const h = readHeader(`<body><!--${header.slice(4, -3)}--></body>`)
  assert.equal(h.rules.length, 0)
  const r = preflight(canvas({ header }))
  assert.ok(has(r, /not written as "- …"/))
  assert.ok(has(r, /0 rules found/))
})

test('rule limits: number, length, coordinates, count', () => {
  const header = HEADER.replace('- Hover: colour only, 120ms ease-out', '- Hover changes colour only\n          - Headline sits at x = 752\n          - ' + 'long '.repeat(30) + '1')
  const r = preflight(canvas({ header }))
  assert.ok(has(r, /Rule without a number/))
  assert.ok(has(r, /pins a position/))
  assert.ok(has(r, /longer than 130/))
})

test('flags a missing runtime file or runtime script tag', () => {
  assert.ok(has(preflight(canvas({ runtime: false })), /canvas\.js is not beside/))
  assert.ok(has(preflight(canvas({ script: false })), /does not load the runtime/))
})

test('accepts only <script src="canvas.js"></script>: commented out or extra attributes are flagged (QA repros)', () => {
  const dir = canvas()
  const file = join(dir, 'index.html')
  const html = readFileSync(file, 'utf8')
  writeFileSync(file, html.replace('<script src="canvas.js"></script>', '<!-- <script src="canvas.js"></script> -->'))
  assert.ok(has(preflight(dir), /does not load the runtime/))
  for (const attrs of ['type="text/plain"', 'nomodule', 'type="module"', 'async']) {
    writeFileSync(file, html.replace('<script src="canvas.js">', `<script ${attrs} src="canvas.js">`))
    assert.ok(has(preflight(dir), /has other attributes/), attrs)
  }
  writeFileSync(file, html.replace('<script src="canvas.js">', '<script src=./canvas.js>'))
  assert.deepEqual(preflight(dir).problems, [])
})

test('the copied runtime needs its licence notice', () => {
  assert.ok(has(preflight(canvas({ license: false })), /licence text/))
})

test('required pieces, counts, duplicates and template leftovers', () => {
  const r = preflight(canvas({ names: NAMES.filter((n) => !n.startsWith('Application')) }))
  assert.ok(has(r, /No "Application · …" piece/))
  assert.ok(has(r, /5 pieces; make 6-14/))
  const d = preflight(canvas({ names: [...NAMES, NAMES[4]] }))
  assert.ok(has(d, /Duplicate name/))
  assert.ok(has(preflight(canvas({ extra: '<!-- TEMPLATE EXAMPLE -->' })), /example piece/))
})

test('placeholders in the header are caught', () => {
  const header = HEADER.replace('TASTE · Ledger', 'TASTE · SOURCE')
  assert.ok(has(preflight(canvas({ header })), /placeholders/))
})

test('a Source piece blocks a shared canvas but is fine in the local copy', () => {
  const source = '<template id="source" data-name="Source · first screen, 1440 wide" data-w="720"><style>:host{display:block}</style><img src="source.png" alt=""></template>'
  const names = NAMES
  const dir = canvas({ names, extra: source, files: { 'source.png': 'x', '.gitignore': 'source.*\n' } })
  const shared = preflight(dir)
  assert.ok(has(shared, /Source piece is in the canvas/))
  assert.ok(has(shared, /references source\.png/))
  const local = preflight(dir, { local: true })
  assert.deepEqual(local.problems, [])
})

test('local copy: the source file must exist and be ignored', () => {
  const source = '<template id="source" data-name="Source · first screen" data-w="720"><img src="source.png" alt=""></template>'
  const missing = preflight(canvas({ extra: source }), { local: true })
  assert.ok(has(missing, /not beside the canvas/))
  const unignored = preflight(canvas({ extra: source, files: { 'source.png': 'x' } }), { local: true })
  assert.ok(has(unignored, /\.gitignore/))
})

test('a source file in the folder being handed over is a problem, ignored or not', () => {
  assert.ok(has(preflight(canvas({ files: { 'source.jpg': 'x' } })), /folder being handed over/))
  assert.ok(has(preflight(canvas({ files: { 'source.jpg': 'x', '.gitignore': 'source.*\n' } })), /folder being handed over/))
  assert.deepEqual(preflight(canvas({ files: { 'source.jpg': 'x', '.gitignore': 'source.*\n' } }), { local: true }).problems, [])
})

test('source references are found unquoted, in CSS and outside the Source piece (QA repro)', () => {
  const app = NAMES.map((n) => n.startsWith('Application') ? null : n).filter(Boolean)
  const leak = '<template id="leak" data-name="Application · card" data-w="480"><style>:host{display:block}</style><img src=source.png alt=""></template>'
  const shared = preflight(canvas({ names: app, extra: leak, files: { '.gitignore': 'source.*\n' } }))
  assert.ok(has(shared, /references source\.png/))
  const css = '<template id="bg" data-name="Card · plain" data-w="480"><style>:host{background:url(./source.jpg)}</style></template>'
  assert.ok(has(preflight(canvas({ extra: css })), /references source\.jpg/))
  const source = '<template id="source" data-name="Source · first screen" data-w="720"><img src="source.png" alt=""></template>'
  const outside = '<template id="x" data-name="Card · quoted" data-w="400"><img src="source.png" alt=""></template>'
  const local = preflight(canvas({ extra: source + outside, files: { 'source.png': 'x', '.gitignore': 'source.*\n' } }), { local: true })
  assert.ok(has(local, /referenced outside the Source piece/))
  assert.equal(local.problems.length, 1, local.problems.join('\n'))
  const commented = preflight(canvas({ extra: '<!-- <img src="source.png"> -->' }))
  assert.ok(!has(commented, /references source/))
})

test('other picture files beside the canvas are a problem', () => {
  assert.ok(has(preflight(canvas({ files: { 'crop.png': 'x' } })), /Picture files/))
})

test('--shots: flags a piece with no <id>.png in the folder', () => {
  const dir = canvas()
  const shots = tmp('shots-')
  const none = preflight(dir, { shots })
  assert.ok(has(none, /shot 0 of 6 pieces/))
  for (let i = 0; i < 6; i++) writeFileSync(join(shots, `p${i}.png`), 'x')
  assert.deepEqual(preflight(dir, { shots }).problems, [])
  assert.ok(has(preflight(canvas({ mode: 'standalone' }), { shots }), /only runs on runtime canvases/))
})

test('--shots: flags <id>.png files older than index.html (QA repro)', () => {
  const dir = canvas()
  const shots = tmp('shots-')
  for (let i = 0; i < 6; i++) writeFileSync(join(shots, `p${i}.png`), 'x')
  writeFileSync(join(shots, 'gone.png'), 'x')
  const old = new Date(Date.now() - 60_000)
  utimesSync(join(shots, 'p2.png'), old, old)
  const r = preflight(dir, { shots })
  assert.ok(has(r, /Shots older than index\.html: p2/))
  assert.ok(r.warnings.some((w) => /gone\.png/.test(w)))
})

test('no pieces at all, or a missing file', () => {
  assert.ok(has(preflight(canvas({ names: [] })), /No pieces found/))
  assert.ok(has(preflight(join(tmpdir(), 'no-such-canvas-xyz')), /No canvas at/))
})

test('standalone: flags a piece without exactly one shadowrootmode="open" template on a host element (QA repros)', () => {
  assert.ok(has(preflight(canvas({ mode: 'standalone', extra: '<section data-id="x" data-name="Card · plain"><p>no root</p></section>' })), /x: 0 <template shadowrootmode>/))
  const dir = canvas({ mode: 'standalone' })
  const file = join(dir, 'index.html')
  const html = readFileSync(file, 'utf8')
  writeFileSync(file, html.replace('<template shadowrootmode="open"><style>:host{display:block;background:var(--taste-ground)}</style><div>Application', '<template shadowrootmode="opened"><style>:host{display:block;background:var(--taste-ground)}</style><div>Application'))
  assert.ok(has(preflight(dir), /p5: shadowrootmode="opened"/))
  for (const mode of [' open ', 'OPEN', 'closed']) {
    writeFileSync(file, html.replace('<template shadowrootmode="open"><style>:host{display:block;background:var(--taste-ground)}</style><div>Application', `<template shadowrootmode="${mode}"><style>:host{display:block;background:var(--taste-ground)}</style><div>Application`))
    assert.ok(has(preflight(dir), /write exactly shadowrootmode="open"/), mode)
  }
  writeFileSync(file, html.replace('<div class="frame"><template shadowrootmode="open"><style>:host{display:block;background:var(--taste-ground)}</style><div>Application', '<button class="frame"><template shadowrootmode="open"><style>:host{display:block;background:var(--taste-ground)}</style><div>Application'))
  assert.ok(has(preflight(dir), /cannot host a shadow root/))
  writeFileSync(file, html.replace(/<template shadowrootmode="open">/g, '<template shadowrootmode=open>'))
  assert.deepEqual(preflight(dir).problems, [])
})

test('CSS motion without a reduced-motion rule in the piece is a warning, in both formats', () => {
  const moving = '<template id="m" data-name="Motion · rise" data-w="400"><style>:host{display:block} .l{transition: opacity 600ms}</style><div class="l"></div></template>'
  const r = preflight(canvas({ extra: moving }))
  assert.ok(warns(r, /m: has motion but no prefers-reduced-motion/))
  assert.deepEqual(r.problems, [])
  const fixed = moving.replace('</style>', '@media (prefers-reduced-motion: reduce){.l{transition:none}}</style>')
  assert.deepEqual(preflight(canvas({ extra: fixed })).warnings, [])
  const sa = '<section data-id="m" data-name="Motion · rise"><div class="frame"><template shadowrootmode="open"><style>.l{animation: rise 1s}</style><div class="l"></div></template></div></section>'
  assert.ok(warns(preflight(canvas({ mode: 'standalone', extra: sa })), /m: has motion/))
})

test('a reduced-motion rule in <head> does not count for a piece (warning)', () => {
  const dir = canvas({ mode: 'standalone', extra: '<section data-id="m" data-name="Motion · rise"><div class="frame"><template shadowrootmode="open"><style>.l{transition: opacity 1s}</style><div class="l"></div></template></div></section>' })
  const file = join(dir, 'index.html')
  writeFileSync(file, readFileSync(file, 'utf8').replace('</style>', '@media (prefers-reduced-motion: reduce){*{transition:none}}</style>'))
  assert.ok(warns(preflight(dir), /m: has motion/))
})

test('longhand motion warns, motion under no-preference does not, and a 0s transition never blocks (QA repros)', () => {
  const longhand = '<template id="m" data-name="Motion · fade" data-w="400"><style>:host{display:block} .l{transition-property:opacity;transition-duration:120ms}</style><div class="l"></div></template>'
  assert.ok(warns(preflight(canvas({ extra: longhand })), /m: has motion/))
  const inline = '<template id="m" data-name="Motion · fade" data-w="400"><style>:host{display:block}</style><div style="animation-name: rise; animation-duration: 1s"></div></template>'
  assert.ok(warns(preflight(canvas({ extra: inline })), /m: has motion/))
  const gated = '<template id="m" data-name="Motion · fade" data-w="400"><style>@media (prefers-reduced-motion: no-preference){.l{transition:opacity 120ms}}</style><div class="l"></div></template>'
  assert.deepEqual(preflight(canvas({ extra: gated })).warnings, [])
  const zero = '<template id="m" data-name="Card · flat" data-w="400"><style>.l{transition: background-color 0s}</style><div class="l"></div></template>'
  const zr = preflight(canvas({ extra: zero }))
  assert.deepEqual(zr.problems, [])
  const still = '<template id="m" data-name="Card · still" data-w="400"><style>.l{transition:none}</style><div class="l"></div></template>'
  assert.deepEqual(preflight(canvas({ extra: still })).warnings, [])
})

test('scripts that may animate get an advisory warning, each script and callback judged on its own (QA repros)', () => {
  const piece = '<template id="sig" data-name="Motion · drift" data-w="400"><style>:host{display:block}</style><canvas></canvas></template>'
  const loop = "<script>taste.setup('sig', (root) => { let f; const tick = () => { f = requestAnimationFrame(tick) }; tick(); return () => cancelAnimationFrame(f) })</script>"
  const r = preflight(canvas({ extra: piece + loop }))
  assert.deepEqual(r.problems, [])
  assert.ok(warns(r, /sig: its taste\.setup callback uses a timer/))
  // a check in a later, unrelated script does not cover the callback
  const later = "<script>const still = matchMedia('(prefers-reduced-motion: reduce)').matches</script>"
  assert.ok(warns(preflight(canvas({ extra: piece + loop + later })), /sig: its taste\.setup callback/))
  // a callback that checks the preference itself is not warned about
  const ok = loop.replace('tick();', "if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; tick();")
  assert.deepEqual(preflight(canvas({ extra: piece + ok })).warnings, [])
  // a timer that only resets a button label is a warning at most, never a problem
  const label = "<script>document.querySelector('button')?.addEventListener('click', (e) => setTimeout(() => { e.target.textContent = 'Copy' }, 1200))</script>"
  const lr = preflight(canvas({ extra: label }))
  assert.deepEqual(lr.problems, [])
  assert.ok(warns(lr, /A page script uses a timer/))
})

test('controls need a focus-visible style inside the piece', () => {
  const btn = '<template id="b" data-name="Button · ghost" data-w="400"><style>:host{display:block}</style><button type="button">Go</button></template>'
  assert.ok(has(preflight(canvas({ extra: btn })), /b: interactive but no :focus-visible/))
  const ok = btn.replace('</style>', 'button:focus-visible{outline:2px solid}</style>')
  assert.deepEqual(preflight(canvas({ extra: ok })).problems, [])
  const commented = btn.replace('</style>', '/* button:focus-visible{outline:2px solid} */</style>')
  assert.ok(has(preflight(canvas({ extra: commented })), /b: interactive/))
})

test('argument parsing is strict', () => {
  assert.deepEqual(parseArgs(['a', '--local', '--shots', 'd']), { target: 'a', local: true, shots: 'd' })
  assert.throws(() => parseArgs([]), UsageError)
  assert.throws(() => parseArgs(['a', '--share']), UsageError)
  assert.throws(() => parseArgs(['a', '--shots']), UsageError)
  assert.throws(() => parseArgs(['a', '--shots', '--local']), UsageError)
  assert.throws(() => parseArgs(['a', 'b']), UsageError)
})

test('CLI exit codes: 0 clean, 1 problems, 2 usage', () => {
  const ok = spawnSync(process.execPath, [SCRIPT, canvas()], { encoding: 'utf8' })
  assert.equal(ok.status, 0, ok.stdout + ok.stderr)
  assert.match(ok.stdout, /Static checks only/)
  const bad = spawnSync(process.execPath, [SCRIPT, canvas({ runtime: false })], { encoding: 'utf8' })
  assert.equal(bad.status, 1)
  const usage = spawnSync(process.execPath, [SCRIPT, '--nope'], { encoding: 'utf8' })
  assert.equal(usage.status, 2)
})

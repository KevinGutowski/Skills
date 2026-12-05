#!/usr/bin/env node
// Static preflight for a taste canvas, run before handing it over. No browser, no dependencies.
//
//   node preflight.mjs <taste/slug/ or index.html> [--local] [--shots <dir>]
//
// It parses index.html into elements (comments and template contents kept apart, attributes
// quoted or not), so a commented-out tag or an invalid attribute counts as what a browser makes
// of it. It checks what a renderer can approve wrongly or not report at all:
//   - the header in the shape upstream's gate parses (a rule is a line starting with "- ")
//   - the format, in the documented forms only: runtime pieces need canvas.js beside the file, the
//     MIT notice, and exactly <script src="canvas.js"></script> (no type, nomodule, async: a module
//     script is blocked when the page is opened from a file); standalone pieces each need exactly
//     one <template shadowrootmode="open"> directly inside an element that can host a shadow root
//     (any other spelling may leave the piece blank). Stricter than a browser on purpose.
//   - per piece, inside its own template or shadow root: controls need :focus-visible. Advisory only:
//     CSS that looks like motion (transition or animation) with no prefers-reduced-motion rule in the
//     piece gets a warning; whether it moves is for the browser's reduced-motion pass to decide
//   - advisory only: a page script or taste.setup('<id>', …) callback that uses a timer or animation
//     call and never mentions prefers-reduced-motion gets a warning. Whether a script animates cannot
//     be told from its text; the reduced-motion pass in the browser (SKILL.md, step 5) decides.
//   - the source: in the shared copy no Source piece, no reference to source.* and no source file in
//     the folder; in the working copy (--local) one Source piece is the only place it may appear
//   - --shots: every piece has <id>.png in the gate's output folder, written after index.html last
//     changed (shots from an earlier run do not count)
// It cannot show that a piece looks right, or that a runtime canvas mounts: the gate's shots and
// opening the page do that.
//
// Exit 0: no problems found by these static checks. 1: problems. 2: usage error.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'

const USAGE = 'usage: node preflight.mjs <taste/slug/ or index.html> [--local] [--shots <dir>]'
const FLAGS = { '--local': 'bool', '--shots': 'path' }

export class UsageError extends Error {}

export function parseArgs(argv) {
  const out = { target: null, local: false, shots: null }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith('--')) {
      if (!(a in FLAGS)) throw new UsageError(`unknown flag ${a}`)
      if (FLAGS[a] === 'bool') out.local = true
      else {
        const v = argv[++i]
        if (v === undefined || v.startsWith('--')) throw new UsageError(`${a} needs a directory`)
        out.shots = v
      }
    } else if (out.target === null) out.target = a
    else throw new UsageError(`unexpected argument ${a}`)
  }
  if (out.target === null) throw new UsageError('missing the canvas path')
  return out
}

// ---------------------------------------------------------------------------------------------
// A small HTML tree builder: enough of the browser's tokenizer for these checks. Comments become
// comment nodes (never elements), script/style/textarea/title hold raw text, void elements never
// take children, and an end tag closes back to its matching open element.

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])
const RAW = new Set(['script', 'style', 'textarea', 'title'])

function readAttrs(src) {
  const attrs = {}
  const re = /([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
  let m
  while ((m = re.exec(src))) {
    const name = m[1].toLowerCase()
    if (!(name in attrs)) attrs[name] = m[2] ?? m[3] ?? m[4] ?? ''
  }
  return attrs
}

// End of a start tag: the first '>' outside quotes
function tagEnd(html, from) {
  let q = null
  for (let i = from; i < html.length; i++) {
    const c = html[i]
    if (q) { if (c === q) q = null } else if (c === '"' || c === "'") q = c
    else if (c === '>') return i
  }
  return -1
}

export function parseHtml(html) {
  const root = { type: 'element', tag: '#root', attrs: {}, children: [], parent: null }
  const stack = [root]
  const top = () => stack[stack.length - 1]
  const add = (node) => { node.parent = top(); top().children.push(node); return node }
  let i = 0
  while (i < html.length) {
    const lt = html.indexOf('<', i)
    if (lt === -1) { add({ type: 'text', text: html.slice(i) }); break }
    if (lt > i) add({ type: 'text', text: html.slice(i, lt) })
    if (html.startsWith('<!--', lt)) {
      const end = html.indexOf('-->', lt + 4)
      add({ type: 'comment', text: html.slice(lt + 4, end === -1 ? html.length : end) })
      i = end === -1 ? html.length : end + 3
      continue
    }
    if (html[lt + 1] === '!' || html[lt + 1] === '?') {
      const end = html.indexOf('>', lt)
      i = end === -1 ? html.length : end + 1
      continue
    }
    const close = /^<\/([a-zA-Z][\w:-]*)\s*>/.exec(html.slice(lt, lt + 200))
    if (close) {
      const name = close[1].toLowerCase()
      const at = stack.map((n) => n.tag).lastIndexOf(name)
      if (at > 0) stack.length = at
      i = lt + close[0].length
      continue
    }
    const open = /^<([a-zA-Z][\w:-]*)/.exec(html.slice(lt, lt + 200))
    if (!open) { add({ type: 'text', text: '<' }); i = lt + 1; continue }
    const end = tagEnd(html, lt + open[0].length)
    if (end === -1) { add({ type: 'text', text: html.slice(lt) }); break }
    const tag = open[1].toLowerCase()
    const el = add({ type: 'element', tag, attrs: readAttrs(html.slice(lt + open[0].length, end)), children: [], start: lt })
    i = end + 1
    if (VOID.has(tag)) continue
    if (RAW.has(tag)) {
      const m = new RegExp(`</${tag}\\s*>`, 'i').exec(html.slice(i))
      const stop = m ? i + m.index : html.length
      el.children.push({ type: 'text', text: html.slice(i, stop), parent: el })
      i = m ? stop + m[0].length : html.length
      continue
    }
    stack.push(el)
  }
  return root
}

// Depth-first walk. intoTemplates: false stops at <template> contents, as document queries do.
export function walk(node, fn, { intoTemplates = true } = {}) {
  for (const c of node.children || []) {
    if (fn(c) === false) continue
    if (c.type === 'element' && (intoTemplates || c.tag !== 'template')) walk(c, fn, { intoTemplates })
  }
}
const elements = (node, pred, opts) => { const out = []; walk(node, (n) => { if (n.type === 'element' && pred(n)) out.push(n) }, opts); return out }
const textOf = (node) => (node.children || []).map((c) => (c.type === 'text' ? c.text : c.type === 'element' ? textOf(c) : '')).join('')
const find = (node, tag) => elements(node, (n) => n.tag === tag)[0]

// ---------------------------------------------------------------------------------------------
// Header: upstream's gate reads the comment among <body>'s children containing "Rules:" and counts
// a rule only on a line that starts with "- ".

export function readHeader(input) {
  const tree = typeof input === 'string' ? parseHtml(input) : input
  const body = find(tree, 'body') || tree
  const header = body.children.filter((n) => n.type === 'comment').map((n) => n.text).find((c) => /^\s*Rules:/m.test(c))
  if (!header) return null
  const field = (name) => new RegExp(`^\\s*${name}:`, 'm').test(header)
  const after = header.split(/^\s*Rules:/m)[1]
  const block = after.split(/^\s*(?:Swaps|Avoid):/m)[0]
  const lines = block.split('\n').map((l) => l.trim()).filter(Boolean)
  return {
    raw: header,
    fields: { Feels: field('Feels'), Rules: true, Swaps: field('Swaps'), Avoid: field('Avoid') },
    rules: lines.filter((l) => /^-\s/.test(l)).map((l) => l.slice(2).trim()),
    strays: lines.filter((l) => !/^-\s/.test(l)),
  }
}

// ---------------------------------------------------------------------------------------------
// Pieces

// Elements a browser will attach a declarative shadow root to
const SHADOW_HOSTS = new Set(['article', 'aside', 'blockquote', 'body', 'div', 'footer', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'main', 'nav', 'p', 'section', 'span'])
const canHost = (el) => SHADOW_HOSTS.has(el.tag) || el.tag.includes('-')

export function pieces(tree) {
  const runtime = elements(tree, (n) => n.tag === 'template' && 'data-name' in n.attrs && !('shadowrootmode' in n.attrs), { intoTemplates: false })
    .map((el) => ({ el, id: el.attrs.id || null, name: el.attrs['data-name'], root: el, issues: [] }))
  const standalone = elements(tree, (n) => n.tag !== 'template' && 'data-name' in n.attrs, { intoTemplates: false }).map((el) => {
    const id = el.attrs['data-id'] || el.attrs.id || el.attrs['data-name']
    const roots = elements(el, (n) => n.tag === 'template' && 'shadowrootmode' in n.attrs, { intoTemplates: false })
    const issues = []
    if (roots.length !== 1) issues.push(`${id}: ${roots.length} <template shadowrootmode> roots; a standalone piece needs exactly one.`)
    for (const r of roots) {
      if (r.attrs.shadowrootmode !== 'open') issues.push(`${id}: shadowrootmode="${r.attrs.shadowrootmode}"; write exactly shadowrootmode="open". Other spellings can leave the template inert and the piece blank.`)
      if (!canHost(r.parent)) issues.push(`${id}: the shadow root's parent is <${r.parent.tag}>, which cannot host a shadow root; put the template directly inside a div, section or span.`)
    }
    return { el, id, name: el.attrs['data-name'], root: roots[0] || el, issues }
  })
  return { runtime, standalone }
}

// ---------------------------------------------------------------------------------------------
// Per-piece CSS and script, read only from inside the piece's template or shadow root: styles
// outside it do not reach in.

const stripCss = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '')

// Remove every @media block whose query names prefers-reduced-motion (reduce or no-preference)
function withoutMotionQueries(css) {
  let out = ''
  let i = 0
  const re = /@media[^{]*prefers-reduced-motion[^{]*\{/gi
  let m
  while ((m = re.exec(css))) {
    out += css.slice(i, m.index)
    let depth = 1
    let j = m.index + m[0].length
    while (j < css.length && depth) { if (css[j] === '{') depth++; else if (css[j] === '}') depth--; j++ }
    i = j
    re.lastIndex = j
  }
  return out + css.slice(i)
}

const MOTION_PROPS = /(?:^|[;{\s])(transition|transition-duration|animation|animation-name|animation-duration)\s*:\s*([^;}]*)/gi
const STILL = /^(none|0|0s|0ms|initial|unset|revert|inherit)(\s*,\s*(none|0|0s|0ms))*$/i

export function cssMotion(css) {
  const rest = withoutMotionQueries(stripCss(css))
  if (/@keyframes\b/i.test(rest)) return true
  for (const m of rest.matchAll(MOTION_PROPS)) if (!STILL.test(m[2].replace(/!important/i, '').trim())) return true
  return false
}
export const cssReducedMotion = (css) => /@media[^{]*prefers-reduced-motion\s*:\s*reduce/i.test(stripCss(css))
const JS_MOTION = /requestAnimationFrame|\.animate\(|setInterval\(|setTimeout\(/
export const scriptMotionUnchecked = (script) => JS_MOTION.test(script) && !/prefers-reduced-motion/.test(script)

// Page-level scripts, each on its own, split at taste.setup('<id>', …) calls: [{ id | null, text }].
// Scripts inside a runtime <template> are not read: the runtime removes them before mounting.
export function scriptParts(tree) {
  const out = []
  for (const el of elements(tree, (n) => n.tag === 'script' && !('src' in n.attrs), { intoTemplates: false })) {
    const text = textOf(el)
    const calls = [...text.matchAll(/taste\.setup\(\s*(['"`])([^'"`]+)\1/g)]
    out.push({ id: null, text: text.slice(0, calls.length ? calls[0].index : text.length) })
    calls.forEach((m, i) => out.push({ id: m[2], text: text.slice(m.index, i + 1 < calls.length ? calls[i + 1].index : text.length) }))
  }
  return out
}

const INTERACTIVE = (n) =>
  ['button', 'input', 'select', 'textarea', 'summary'].includes(n.tag) ||
  (n.tag === 'a' && 'href' in n.attrs) ||
  ('tabindex' in n.attrs && n.attrs.tabindex.trim() !== '-1') ||
  'contenteditable' in n.attrs

function pieceCss(root) {
  let css = ''
  walk(root, (n) => {
    if (n.type !== 'element') return
    if (n.tag === 'style') css += textOf(n) + '\n'
    if (n.attrs.style) css += `x{${n.attrs.style}}\n`
  })
  return css
}

// ---------------------------------------------------------------------------------------------
// The source

const SOURCE_FILE = /^source\.[a-z0-9]+$/i
const SOURCE_REF = /(?:^|[\/\s,("'=])(source\.(?:png|jpe?g|webp|gif|avif|svg|heic|tiff?|bmp|mp4|mov|webm|pdf))(?![\w-])/gi
const PICTURE = /\.(png|jpe?g|webp|gif|avif|heic|tiff?|bmp|mp4|mov|webm)$/i

// Every reference to source.* a browser could load: attribute values, CSS and script text.
// Comments do not count (they render nothing), template contents do.
function sourceRefs(tree) {
  const refs = []
  const scan = (text, el) => { for (const m of text.matchAll(SOURCE_REF)) refs.push({ file: m[1], el }) }
  walk(tree, (n) => {
    if (n.type !== 'element') return
    for (const v of Object.values(n.attrs)) scan(v, n)
    if (n.tag === 'style' || n.tag === 'script') scan(textOf(n), n)
  })
  return refs
}
const inside = (el, ancestor) => { for (let n = el; n; n = n.parent) if (n === ancestor) return true; return false }

// ---------------------------------------------------------------------------------------------

const COORD = /\b[xy]\s*[=:]?\s*\d|\(\s*≈?\s*\d+\s*,\s*\d+\s*\)|\bat\s+[xy]\b/i
const REQUIRED = [
  ['Palette', /^Palette\b/i],
  ['Fonts', /^Fonts?\b/i],
  ['Type scale', /^Type scale\b/i],
  ['Signature', /^Signature\b/i],
  ['Application', /^Application\b/i],
]

export function preflight(target, { local = false, shots = null } = {}) {
  const problems = []
  const warnings = []
  let file = resolve(target)
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  if (!existsSync(file)) return { problems: [`No canvas at ${basename(file)}.`], warnings, count: 0, mode: null }
  const dir = dirname(file)
  const html = readFileSync(file, 'utf8')
  const tree = parseHtml(html)
  const files = readdirSync(dir)

  // Format
  const p = pieces(tree)
  let mode = null
  let list = []
  if (p.runtime.length && p.standalone.length) problems.push('Mixes runtime <template data-name> pieces with standalone data-name pieces; use one format.')
  if (p.runtime.length) {
    mode = 'runtime'
    list = p.runtime
    if (!files.includes('canvas.js')) problems.push('canvas.js is not beside index.html: without the runtime the page is blank. Copy canvas/ from the upstream skill.')
    const loads = elements(tree, (n) => n.tag === 'script' && /^(?:\.\/)?canvas\.js$/.test(n.attrs.src || ''), { intoTemplates: false })
    const exact = loads.filter((n) => Object.keys(n.attrs).length === 1)
    if (!exact.length) problems.push(`index.html does not load the runtime as <script src="canvas.js"></script>${loads.length ? ' (its tag has other attributes: type, nomodule or async can stop it, and a module script is blocked from a file)' : ''}: without it the page is blank.`)
    if (files.includes('canvas.js')) {
      const notice = files.filter((n) => /licen[cs]e/i.test(n)).some((n) => /Permission is hereby granted/.test(readFileSync(join(dir, n), 'utf8')))
      const inline = /Permission is hereby granted/.test(readFileSync(join(dir, 'canvas.js'), 'utf8'))
      if (!notice && !inline) problems.push('canvas.js is upstream MIT code: put its licence text beside it (e.g. canvas.LICENSE, from ibelick/skills LICENSE).')
    }
    list.forEach((t, i) => { if (!t.id) problems.push(`Piece ${i + 1} ("${t.name}") has no id.`) })
  } else if (p.standalone.length) {
    mode = 'standalone'
    list = p.standalone
    for (const t of list) problems.push(...t.issues)
    if (shots) problems.push("--shots reads the upstream gate's output, which only runs on runtime canvases.")
  } else {
    problems.push('No pieces found: expected <template id data-name> pieces (runtime) or data-name elements holding <template shadowrootmode="open"> (standalone).')
  }

  // Per piece, inside its own root
  for (const t of list) {
    const css = pieceCss(t.root)
    if (cssMotion(css) && !cssReducedMotion(css)) warnings.push(`${t.id}: has motion but no prefers-reduced-motion rule inside the piece (a rule in <head> does not reach a shadow root). If it moves, add one; confirm with reduced motion on in the browser.`)
    if (elements(t.root, INTERACTIVE).length && !/:focus-visible/.test(stripCss(css))) problems.push(`${t.id}: interactive but no :focus-visible style inside the piece.`)
  }

  // Scripts: advisory. A timer may animate or only reset a label; the browser pass decides.
  for (const { id, text } of scriptParts(tree)) {
    if (scriptMotionUnchecked(text)) warnings.push(`${id ? `${id}: its taste.setup callback` : 'A page script'} uses a timer or animation call and never checks prefers-reduced-motion. If it moves anything, show the end state when matchMedia('(prefers-reduced-motion: reduce)') matches, as upstream's template does; confirm with reduced motion on in the browser.`)
  }

  // Header
  const h = readHeader(tree)
  if (!h) problems.push('No header comment with Feels / Rules / Swaps / Avoid among the children of <body>.')
  else {
    for (const [k, v] of Object.entries(h.fields)) if (!v) problems.push(`Header has no "${k}:" line.`)
    for (const s of h.strays) problems.push(`Rules line not written as "- …", so the upstream gate does not count it: "${s.slice(0, 60)}"`)
    if (h.rules.length < 3 || h.rules.length > 6) problems.push(`${h.rules.length} rules found; write 3-6, each on its own line starting with "- ".`)
    for (const r of h.rules) {
      if (!/\d/.test(r)) problems.push(`Rule without a number: "${r.slice(0, 60)}"`)
      if (r.length + 2 > 130) problems.push(`Rule longer than 130 characters: "${r.slice(0, 60)}…"`)
      if (COORD.test(r)) problems.push(`Rule pins a position; say it as a share or relation: "${r.slice(0, 60)}"`)
    }
    const titleEl = find(tree, 'title')
    const title = titleEl ? textOf(titleEl) : ''
    if (/\bSOURCE\b|\bDATE\b|FAMILY|URL, file name|one line, in plain words/.test(h.raw) || /Taste · SOURCE/.test(title)) problems.push('Template placeholders remain in the header or <title>.')
  }

  // Values, as the gate reads them: from <style> in <head>
  const head = find(tree, 'head')
  const headCss = head ? elements(head, (n) => n.tag === 'style').map(textOf).join('\n') : ''
  const vars = new Set(stripCss(headCss).match(/--(?!canvas)[\w-]+(?=\s*:)/g) || [])
  if (vars.size < 4) problems.push(`${vars.size} :root values; write 4-12, named by role (--taste-ground, --taste-ink …).`)
  else if (vars.size > 12) warnings.push(`${vars.size} :root values; the method asks for 4-12.`)

  // Pieces
  const names = list.map((t) => t.name || '')
  for (const [label, re] of REQUIRED) if (!names.some((n) => re.test(n))) problems.push(`No "${label} · …" piece.`)
  if (list.length && (list.length < 6 || list.length > 14)) problems.push(`${list.length} pieces; make 6-14.`)
  const dupe = (xs) => xs.filter((x, i) => x && xs.indexOf(x) !== i)
  for (const d of new Set(dupe(list.map((t) => t.id)))) problems.push(`Duplicate id: ${d}`)
  for (const d of new Set(dupe(names))) problems.push(`Duplicate name: ${d}`)
  if (/TEMPLATE EXAMPLE/.test(html)) problems.push('An example piece from the upstream template is still in the file.')

  // The source: the working copy only
  const sourcePieces = list.filter((t) => /^Source\b/i.test(t.name || ''))
  const refs = sourceRefs(tree)
  const sourceFiles = files.filter((n) => SOURCE_FILE.test(n))
  const ignore = existsSync(join(dir, '.gitignore')) ? readFileSync(join(dir, '.gitignore'), 'utf8') : ''
  const ignored = /^\s*source\.\*\s*$/m.test(ignore)
  if (!local) {
    if (sourcePieces.length) problems.push('A Source piece is in the canvas. It belongs to the local working copy: delete it before committing or sharing, then run preflight again.')
    for (const f of new Set(refs.map((r) => r.file))) problems.push(`index.html references ${f}: the shared canvas shows no part of the source. Remove every reference.`)
    if (sourceFiles.length) problems.push(`${sourceFiles.join(', ')} is in the folder being handed over. Move it out (back to the capture folder) before committing or sending; a .gitignore keeps it out of git, not out of a copied folder.`)
  } else {
    if (sourcePieces.length > 1) problems.push(`${sourcePieces.length} Source pieces; keep one.`)
    for (const r of refs) {
      const own = sourcePieces.find((s) => inside(r.el, s.el))
      if (!own) problems.push(`${r.file} is referenced outside the Source piece (<${r.el.tag}>): only the Source piece may show the source.`)
      else if (!files.includes(r.file)) problems.push(`The Source piece points at ${r.file}, which is not beside the canvas.`)
    }
    if ((sourcePieces.length || sourceFiles.length) && !ignored) problems.push('Add a .gitignore beside the canvas containing "source.*": the source is someone else\'s work, kept for comparison.')
  }
  const extra = files.filter((n) => PICTURE.test(n) && !SOURCE_FILE.test(n))
  if (extra.length) problems.push(`Picture files beside the canvas (${extra.join(', ')}): pieces draw their pictures; captures stay in the temp folder.`)

  // Did the upstream gate shoot every piece, in a run after the last edit?
  if (shots && mode === 'runtime') {
    const shotDir = resolve(shots)
    const have = existsSync(shotDir) ? new Set(readdirSync(shotDir)) : new Set()
    const edited = statSync(file).mtimeMs
    const missing = list.filter((t) => t.id && !have.has(`${t.id}.png`)).map((t) => t.id)
    const stale = list.filter((t) => t.id && have.has(`${t.id}.png`) && statSync(join(shotDir, `${t.id}.png`)).mtimeMs < edited).map((t) => t.id)
    if (missing.length) problems.push(`The gate shot ${list.length - missing.length} of ${list.length} pieces; missing: ${missing.join(', ')}. A gate that exits 0 with pieces unshot did not render them.`)
    if (stale.length) problems.push(`Shots older than index.html: ${stale.join(', ')}. They are from an earlier run; run the gate again into a new, empty folder.`)
    const ids = new Set(list.map((t) => `${t.id}.png`))
    const leftovers = [...have].filter((n) => n.endsWith('.png') && !ids.has(n))
    if (leftovers.length) warnings.push(`Shots for pieces not in the canvas (${leftovers.slice(0, 5).join(', ')}): the folder holds an earlier run; use a new, empty folder each time.`)
  }

  return { problems, warnings, count: list.length, mode }
}

function main() {
  let args
  try {
    args = parseArgs(process.argv.slice(2))
  } catch (e) {
    if (e instanceof UsageError) {
      console.error(`${e.message}\n${USAGE}`)
      process.exit(2)
    }
    throw e
  }
  const r = preflight(args.target, args)
  console.log(`${r.mode ?? 'unknown'} canvas · ${r.count} piece(s) · ${args.local ? 'local working copy' : 'as committed or shared'}`)
  if (r.problems.length) console.log('\nProblems:\n' + r.problems.map((p) => '- ' + p).join('\n'))
  if (r.warnings.length) console.log('\nWarnings:\n' + r.warnings.map((p) => '- ' + p).join('\n'))
  console.log(`\npreflight: ${r.problems.length} problem(s), ${r.warnings.length} warning(s). Static checks only: this does not show that the pieces render or match the source.`)
  process.exit(r.problems.length ? 1 : 0)
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('preflight.mjs')) main()

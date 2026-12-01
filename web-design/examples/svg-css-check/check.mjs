// Runs the load-bearing SVG and clip-path claims in headless Chromium and fails if any no longer holds:
//   ../../references/web-animation-design/svg-animation.md  (The coordinate model, Shapes that vanish,
//     Line drawing, The pivot trap, Path morphing, Busy scenes)
//   ../../../design-craft/references/emil-kowalski/css-techniques.md  (Card hover reveal, Image reveals on scroll)
// Every verdict is read from the rendered page (boxes from getBoundingClientRect, ink from screenshots), not from
// declarations. The Motion points in svg-animation.md need a React bundle and are not run here.
// Run from web-design/examples (Playwright is resolved from the working directory, then from this file):
//   npm install --no-save playwright-core && npx playwright-core install chromium-headless-shell
//   node svg-css-check/check.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));

// The sections this file guards must still exist; a rename should send someone here.
const docs = {
  svg: readFileSync(path.join(here, '../../references/web-animation-design/svg-animation.md'), 'utf8'),
  css: readFileSync(path.join(here, '../../../design-craft/references/emil-kowalski/css-techniques.md'), 'utf8'),
};
for (const [doc, heading] of [['svg', '## The pivot trap'], ['svg', '## Line drawing'], ['svg', '## Shapes that vanish'], ['css', '### Card hover reveal'], ['css', '### Image reveals on scroll']]) {
  if (!docs[doc].includes(heading)) { console.error(`FAIL  guarded section missing: ${heading}`); process.exit(1); }
}

const loadPlaywright = async () => {
  for (const base of [path.join(process.cwd(), 'noop.js'), fileURLToPath(import.meta.url)]) {
    for (const name of ['playwright-core', 'playwright']) {
      try { return await import(pathToFileURL(createRequire(base).resolve(name)).href); } catch {}
    }
  }
  return null;
};
const pw = await loadPlaywright();
if (!pw) { console.log('SKIP  playwright-core not found (npm install --no-save playwright-core in web-design/examples)'); process.exit(0); }
const chromium = pw.chromium ?? pw.default?.chromium;

const results = [];
const check = (name, ok, detail) => { results.push(ok === true); console.log(`${ok === true ? 'PASS' : 'FAIL'}  ${name}${detail === undefined ? '' : '  ' + JSON.stringify(detail)}`); };

const browser = await chromium.launch();
const version = browser.version();
const page = await browser.newPage({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 1 });
try {
  const set = (html) => page.setContent(`<!doctype html><style>html,body{margin:0;background:#fff}</style>${html}`);
  // Count pixels that are not white ('ink') or that are red, in each rect of one screenshot. Decoded in the page.
  const count = async (mode, rects) => {
    const shot = await page.screenshot({ type: 'png' });
    return page.evaluate(async ([b64, mode, rects]) => {
      const bmp = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
      const g = new OffscreenCanvas(bmp.width, bmp.height).getContext('2d'); g.drawImage(bmp, 0, 0);
      return rects.map(([x, y, w, h]) => {
        const d = g.getImageData(x, y, w, h).data; let n = 0;
        for (let i = 0; i < d.length; i += 4) {
          const hit = mode === 'red' ? d[i] > 200 && d[i + 1] < 80 && d[i + 2] < 80 : d[i] < 200 || d[i + 1] < 200 || d[i + 2] < 200;
          if (hit) n++;
        }
        return n;
      });
    }, [shot.toString('base64'), mode, rects]);
  };
  const ink = async (x, y, w, h) => (await count('ink', [[x, y, w, h]]))[0];
  const red = async (x, y, w, h) => (await count('red', [[x, y, w, h]]))[0];
  // Box of an element in user units of a 100-unit viewBox drawn at 400px (screen / 4), rounded.
  const userBox = (sel) => page.evaluate((s) => {
    const r = document.querySelector(s).getBoundingClientRect(); const o = document.querySelector('svg').getBoundingClientRect();
    return [r.x - o.x, r.y - o.y, r.width, r.height].map((v) => Math.round(v / 4 * 100) / 100);
  }, sel);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const svg400 = (inner, svgStyle = '') => `<svg width="400" height="400" viewBox="0 0 100 100" style="position:absolute;left:0;top:0;overflow:visible;${svgStyle}">${inner}</svg>`;

  // --- The pivot trap -------------------------------------------------------------------------
  // A 20x20 rect at (60,60), rotated 90deg. Where it lands tells which point it turned about.
  const pivot = async (style) => { await set(svg400(`<g style="${style}"><rect id="r" x="60" y="60" width="20" height="20"/></g>`)); return userBox('#r'); };
  { const b = await pivot('transform:rotate(90deg)'); check('pivot: with no origin set, an SVG part turns about the viewBox origin (0,0)', same(b, [-80, 60, 20, 20]), b); }
  { const b = await pivot('transform:rotate(90deg);transform-origin:center'); check('pivot: `center` with the initial view-box means the viewBox center, not the part', same(b, [20, 60, 20, 20]), b); }
  { const b = await pivot('transform:rotate(90deg);transform-box:fill-box;transform-origin:center'); check('pivot: fill-box + center turns the part about its own center', same(b, [60, 60, 20, 20]), b); }
  { const b = await pivot('transform:rotate(90deg);transform-origin:20px 30px'); check('pivot: with view-box, a px origin is a point in viewBox units', same(b, [-30, 70, 20, 20]), b); }
  {
    const line = async (o) => { await set(svg400(`<line id="l" x1="50" y1="20" x2="50" y2="80" stroke="black" style="transform-box:fill-box;transform-origin:${o};transform:rotate(90deg)"/>`)); return userBox('#l'); };
    const [a, b, c] = [await line('0% 100%'), await line('50% 100%'), await line('100% 100%')];
    check('pivot: on a zero-width line the horizontal percentage has no effect, and 100% vertical pivots on the bottom end', same(a, b) && same(b, c) && same(b, [50, 80, 60, 0]), { '0%': a, '50%': b, '100%': c });
  }

  // --- The coordinate model -------------------------------------------------------------------
  {
    await set(svg400('<g id="g"><rect id="r" x="10" y="10" width="10" height="10"/></g>', 'overflow:hidden'));
    const at = async () => (await page.evaluate(() => document.querySelector('#r').getBoundingClientRect().x));
    const x0 = await at();
    await page.evaluate(() => { document.querySelector('#g').style.transform = 'translateX(12px)'; });
    const inner = (await at()) - x0;
    await page.evaluate(() => { document.querySelector('#g').style.transform = ''; document.querySelector('svg').style.transform = 'translateX(12px)'; });
    const outer = (await at()) - x0;
    check('coordinates: 12px on a part is 12 viewBox units (48 screen px at 4x); on the outer <svg> it is 12 screen px', inner === 48 && outer === 12, { inner, outer });
  }

  // --- Shapes that vanish ---------------------------------------------------------------------
  {
    await set(`<svg width="300" height="100" style="position:absolute;left:0;top:0" stroke="black" stroke-width="10">
      <rect x="20" y="20" width="0" height="60"/><rect x="120" y="50" width="60" height="0"/><circle cx="250" cy="50" r="0"/></svg>`);
    const n = [await ink(0, 0, 100, 100), await ink(100, 0, 100, 100), await ink(200, 0, 100, 100)];
    check('vanish: zero-width rect, zero-height rect and r=0 circle draw nothing, stroke included', n.every((v) => v === 0), n);
  }
  {
    const caps = {};
    for (const cap of ['butt', 'round', 'square']) {
      await set(`<svg width="300" height="100" style="position:absolute;left:0;top:0" stroke="black" stroke-width="20" stroke-linecap="${cap}">
        <path d="M50 50 L50 50"/><line x1="150" y1="50" x2="150" y2="50"/><path d="M250 50 Z"/></svg>`);
      caps[cap] = [await ink(0, 0, 100, 100), await ink(100, 0, 100, 100), await ink(200, 0, 100, 100)];
    }
    check('vanish: a zero-length path or line draws nothing with butt caps', caps.butt.every((v) => v === 0), caps.butt);
    check('vanish: with round caps it draws a dot, with square caps a square (20px stroke: about 314 and 400 px)', caps.round.every((v) => v > 280 && v < 360) && caps.square.every((v) => v >= 380 && v <= 420), { round: caps.round, square: caps.square });
  }
  {
    const corner = async (z) => { await set(`<svg width="100" height="100" style="position:absolute;left:0;top:0"><path d="M10 10 H90 V90 H10 V10${z}" fill="none" stroke="black" stroke-width="10"/></svg>`); return ink(5, 5, 5, 5); };
    const open = await corner(''), closed = await corner(' Z');
    check('vanish: an unclosed path that ends at its start leaves a notch (butt caps); Z fills the corner', open === 0 && closed === 25, { open, closed });
  }

  // --- Line drawing -----------------------------------------------------------------------------
  {
    const draw = {};
    for (const off of [1, 0.5, 0]) {
      await set(`<svg width="400" height="100" style="position:absolute;left:0;top:0"><path d="M0 50 H200" pathLength="1" stroke="black" stroke-width="10" stroke-dasharray="1 1" stroke-dashoffset="${off}"/>
        <circle cx="320" cy="50" r="40" pathLength="1" fill="none" stroke="black" stroke-width="10" stroke-dasharray="1 1" stroke-dashoffset="${off}"/></svg>`);
      draw[off] = { first: await ink(0, 0, 100, 100), second: await ink(100, 0, 105, 100), circle: await ink(270, 0, 100, 100) };
    }
    check('line draw: with pathLength="1", offset 1 hides the stroke, 0.5 draws the first half, 0 draws it all (path and circle)',
      draw[1].first + draw[1].second + draw[1].circle === 0 && draw[0.5].first > 900 && draw[0.5].second === 0 && draw[0.5].circle > 1000 && draw[0].second > 900 && draw[0].circle > draw[0.5].circle * 1.5, draw);
  }
  {
    const after = {};
    for (const fill of ['none', 'forwards']) {
      await set(`<style>@keyframes draw{to{stroke-dashoffset:0}} path{stroke-dasharray:1 1.1;stroke-dashoffset:1;animation:draw 40ms linear ${fill}}</style>
        <svg width="300" height="100" style="position:absolute;left:0;top:0"><path d="M10 50 H210" pathLength="1" stroke="black" stroke-width="10"/></svg>`);
      await page.evaluate(() => Promise.all(document.querySelector('path').getAnimations().map((a) => a.finished)));
      after[fill] = await ink(0, 0, 300, 100);
    }
    check('line draw: without a forwards fill the stroke snaps back to hidden at the end', after.none === 0 && after.forwards >= 1900, after);
  }
  {
    // Generated curves, round caps, hidden position (offset = dash). Count curves that still show ink.
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const curves = [];
    for (let k = 0; k < 40; k++) {
      const p = Array.from({ length: 6 }, () => Math.round(50 + rnd() * 400));
      curves.push(`M${p[0]} ${p[1] / 2} C${p[2]} ${p[3] / 2} ${p[4]} ${p[5] / 2} ${p[1]} ${p[0] / 2}`, `M${p[0]} 100 A${p[2] / 3} ${p[3] / 4} 0 0 1 ${p[4]} 150`);
    }
    // All curves on one page, one 640x340 cell each, one screenshot per gap.
    const cols = 8, W = 640, H = 340;
    await page.setViewportSize({ width: cols * W, height: Math.ceil(curves.length / cols) * H });
    const peeking = {};
    for (const gap of [100, 110]) {
      await set(curves.map((d, i) => `<svg width="600" height="300" style="position:absolute;left:${(i % cols) * W + 20}px;top:${Math.floor(i / cols) * H + 20}px;overflow:visible"><path d="${d}" pathLength="100" fill="none" stroke="black" stroke-width="20" stroke-linecap="round" stroke-dasharray="100 ${gap}" stroke-dashoffset="100"/></svg>`).join(''));
      const n = await count('ink', curves.map((_, i) => [(i % cols) * W, Math.floor(i / cols) * H, W, H]));
      peeking[gap] = n.filter((v) => v > 0).length;
    }
    await page.setViewportSize({ width: 800, height: 600 });
    check(`line draw: round caps can peek at the hidden position when the gap equals the dash (text: 6 of ${curves.length})`, peeking[100] === 6, { curves: curves.length, peeking: peeking[100] });
    check('line draw: a gap 10% longer than the dash hides every curve', peeking[110] === 0, { peeking: peeking[110] });
  }

  // --- Path morphing ------------------------------------------------------------------------------
  {
    await set('<svg width="200" height="200"><path id="p" d="M0 0 L100 0" stroke="black"/></svg>');
    const m = await page.evaluate(() => {
      const p = document.querySelector('#p');
      const at = (a, z, t) => { const an = p.animate({ d: [a, z] }, { duration: 1000 }); an.pause(); an.currentTime = t; const v = getComputedStyle(p).d; an.cancel(); return v; };
      return { same: at('path("M0 0 L100 0")', 'path("M0 0 L100 100")', 400), mismatch40: at('path("M0 0 L100 0")', 'path("M0 0 L50 50 L100 100")', 400), mismatch60: at('path("M0 0 L100 0")', 'path("M0 0 L50 50 L100 100")', 600) };
    });
    check('morph: d interpolates between matching paths and swaps at halfway between mismatched ones',
      m.same === 'path("M 0 0 L 100 40")' && m.mismatch40 === 'path("M 0 0 L 100 0")' && m.mismatch60 === 'path("M 0 0 L 50 50 L 100 100")', m);
  }

  // --- Busy scenes: contain -------------------------------------------------------------------------
  {
    const beyond = {};
    for (const where of ['none', 'g', 'svg']) {
      const c = 'contain:layout style paint';
      await set(`<svg width="100" height="100" style="position:absolute;left:100px;top:100px;overflow:visible;${where === 'svg' ? c : ''}"><g style="${where === 'g' ? c : ''}"><circle cx="100" cy="50" r="20"/></g></svg>`);
      beyond[where] = await ink(201, 130, 20, 40);
    }
    check('contain: on a group inside the SVG it changes nothing; on the outer <svg> it clips', beyond.none > 0 && beyond.g === beyond.none && beyond.svg === 0, beyond);
  }

  // --- css-techniques: Image reveals on scroll (inset(100%)) ------------------------------------
  {
    await set('<style>@keyframes r{from{clip-path:inset(100%)}to{clip-path:inset(0)}} #im{position:absolute;left:0;top:0;width:200px;height:200px;background:rgb(255,0,0);animation:r 1s linear}</style><div id="im"></div>');
    const seen = {};
    for (const p of [0.25, 0.49, 0.75]) {
      await page.evaluate((p) => { const a = document.querySelector('#im').getAnimations()[0]; a.pause(); a.currentTime = 1000 * p; }, p);
      seen[p] = { total: await red(0, 0, 200, 200), center: await red(90, 90, 20, 20), topEdge: await red(0, 0, 200, 40) };
    }
    check('inset(100%) -> inset(0): nothing shows before halfway, then it opens from the center',
      seen[0.25].total === 0 && seen[0.49].total === 0 && seen[0.75].center === 400 && seen[0.75].topEdge === 0 && seen[0.75].total === 10000, seen);
  }

  // --- css-techniques: Card hover reveal ----------------------------------------------------------
  {
    const card = (cardRing, descRing, extra) => `<div style="position:absolute;left:50px;top:50px;width:200px;height:150px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;${cardRing ? 'box-shadow:0 0 0 1px #000' : ''}">
      <div style="--margin:6px;margin:var(--margin);height:40px;background:rgb(255,0,0);${descRing ? 'box-shadow:0 0 0 1px rgb(255,0,0);' : ''}transform:translateY(calc(100% + ${extra}))"></div></div>`;
    const shown = {};
    for (const [k, cr, dr, extra] of [['ownHeight', 0, 0, '0px'], ['plusMargin', 0, 0, 'var(--margin)'], ['plusMarginRingOnCard', 1, 0, 'var(--margin)'], ['plusMarginRingOnDescription', 0, 1, 'var(--margin)'], ['plusMarginPlus1pxRingOnDescription', 0, 1, 'var(--margin) + 1px']]) {
      await set(card(cr, dr, extra));
      shown[k] = await red(40, 40, 220, 170);
    }
    check('card reveal: 100% alone leaves the margin showing; 100% + margin hides it', shown.ownHeight > 0 && shown.plusMargin === 0, shown);
    check('card reveal: a ring on the card needs no extra pixel; a ring on the description does', shown.plusMarginRingOnCard === 0 && shown.plusMarginRingOnDescription > 0 && shown.plusMarginPlus1pxRingOnDescription === 0, shown);
  }
} catch (err) {
  check('run completed without an error', false, String(err && err.message || err));
} finally {
  await browser.close();
}

const passed = results.filter(Boolean).length;
console.log(`\n${passed} of ${results.length} checks passed (Chromium ${version})`);
process.exit(results.length > 0 && passed === results.length ? 0 : 1);

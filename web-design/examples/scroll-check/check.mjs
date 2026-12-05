// Checks the scroll-reveal trigger in ../../references/web-animation-design/scroll-animation.md
// ("Scroll reveals": the Trigger point row and "Hide with script ... only what the trigger can reach").
// The observer options under test are read from the markdown, so editing the recipe into a trigger
// that the end of the page cannot reach fails here. The inset form the text warns about is read from
// the same paragraph and must still fail, which shows the check can see the failure. Runs in Chromium,
// Firefox and WebKit; they agree on every case, so each case has one expectation for all three.
// Run from web-design/examples (Playwright is resolved from the working directory):
//   npm install --no-save playwright-core && npx playwright-core install chromium-headless-shell firefox webkit
//   node scroll-check/check.mjs [--engine=all|chromium|firefox|webkit]   (see ../engines.mjs)
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { noPlaywright, parseEngines, runEngines } from '../engines.mjs';

const engineChoice = parseEngines(process.argv.slice(2));
const req = createRequire(pathToFileURL(path.resolve(process.cwd(), 'noop.js')));
let pw = null;
for (const name of ['playwright-core', 'playwright']) {
  try { pw ??= req(name); } catch {}
}
if (!pw) noPlaywright(engineChoice, 'see web-design/examples/README.md');

const here = path.dirname(fileURLToPath(import.meta.url));
const md = readFileSync(path.join(here, '../../references/web-animation-design/scroll-animation.md'), 'utf8');
const row = md.split('\n').find((l) => l.startsWith('| Trigger point |'));
if (!row) throw new Error('Trigger point row not found in scroll-animation.md');
const use = row.split(' | ')[1];
const t = use.match(/threshold: ([\d.]+)/);
if (!t) throw new Error('no `threshold: N` in the Trigger point row');
// The row gives the same trigger twice, for IntersectionObserver and for Motion's useInView; only the
// threshold is run in the browser, so the two must agree or the Motion form has drifted.
const amount = use.match(/amount: ([\d.]+)/);
if (!amount) throw new Error('no `amount: N` (Motion useInView) in the Trigger point row');
if (Number(amount[1]) !== Number(t[1])) throw new Error(`Trigger point row disagrees with itself: threshold ${t[1]} vs useInView amount ${amount[1]}`);
const m = use.match(/rootMargin: "([^"]+)"/);
const recipe = { threshold: Number(t[1]), rootMargin: m ? m[1] : '0px' };
const para = md.split('\n').find((l) => l.startsWith('**Hide with script'));
const w = para && para.match(/rootMargin: "([^"]+)"/);
if (!w) throw new Error('the warned-about rootMargin was not found in the "Hide with script" paragraph');
const warned = { threshold: 0, rootMargin: w[1] };
const focusRule = para.match(/`:focus-within \{([^}`]+)\}`/);
if (!focusRule) throw new Error('the `:focus-within { ... }` rule was not found in the "Hide with script" paragraph');
if (!/observe a wrapper that does not move/i.test(para)) throw new Error('the stationary-wrapper rule was not found in the "Hide with script" paragraph');
console.log(`recipe ${JSON.stringify(recipe)}; warned-about form ${JSON.stringify(warned)}\n`);

// A marketing page: a hero, a mid-page card, filler, and a closing call to action at the very end
// (32px tall, 8px from the bottom: at the scroll limit its top sits inside the last tenth of the viewport).
// Script hides each .reveal (opacity 0, 16px low) just before observing it, reveals on crossing, and
// unobserves (fire once). Options are injected per case.
const pageHtml = (opts, tallVh = 0) => `<!doctype html><meta charset="utf-8">
<style>
  body { margin: 0; font: 16px/1.4 system-ui }
  .hero { height: 120vh } .filler { height: 150vh }
  .card { height: 200px; margin: 0 24px; background: #ddd }
  .tall { height: ${tallVh}vh; margin: 0 24px; background: #eee }
  footer { padding: 24px 24px 8px }
  footer button { height: 32px; display: block }
  .reveal { transition: opacity 500ms ease-out, transform 500ms ease-out }
  .reveal.pending { opacity: 0; transform: translateY(16px) }
</style>
<div class="hero"></div>
<div class="card reveal" id="card"></div>
<div class="filler"></div>
${tallVh ? '<div class="tall reveal" id="tall"></div><div class="filler"></div>' : ''}
<footer><p>Ready?</p><button class="reveal" id="cta">Start free trial</button></footer>
<script>
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.remove('pending'); io.unobserve(e.target); }
  }, ${JSON.stringify(opts)});
  for (const el of document.querySelectorAll('.reveal')) { el.classList.add('pending'); io.observe(el); }
</script>`;

// The stationary-wrapper rule: an 18px link at the end of a page, in a footer that clips its content.
// The script observes either the link itself (which the hidden state moves 16px down, below the clip)
// or a wrapper that never moves, and animates the link either way.
const clippedHtml = (opts, observeWrapper) => `<!doctype html><meta charset="utf-8">
<style>
  body { margin: 0; font: 16px/1.4 system-ui }
  .filler { height: 150vh }
  footer { overflow: hidden; padding: 0 24px }
  #wrap { display: block } #link { display: block; height: 18px }
  .reveal { transition: opacity 500ms ease-out, transform 500ms ease-out }
  .reveal.pending { opacity: 0; transform: translateY(16px) }
</style>
<div class="filler"></div>
<footer><span id="wrap"><a id="link" class="reveal" href="#">Contact us</a></span></footer>
<script>
  const link = document.getElementById('link');
  const target = ${observeWrapper} ? document.getElementById('wrap') : link;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { link.classList.remove('pending'); io.unobserve(e.target); }
  }, ${JSON.stringify(opts)});
  link.classList.add('pending'); io.observe(target);
</script>`;

// Focus: a link inside a hidden block far down the page, reached with Tab from the top.
const focusHtml = (withRule) => `<!doctype html><meta charset="utf-8">
<style>
  body { margin: 0 } .filler { height: 150vh }
  .reveal { transition: opacity 500ms ease-out, transform 500ms ease-out }
  .reveal.pending { opacity: 0; transform: translateY(16px) }
  ${withRule ? `.reveal.pending:focus-within {${focusRule[1]}}` : ''}
</style>
<a href="#" id="first">Top</a><div class="filler"></div><div class="filler"></div>
<p class="reveal" id="block"><a href="#" id="link">Read more</a></p><div class="filler"></div>
<script>
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.remove('pending'); io.unobserve(e.target); }
  }, ${JSON.stringify(recipe)});
  for (const el of document.querySelectorAll('.reveal')) { el.classList.add('pending'); io.observe(el); }
</script>`;

await runEngines(pw, engineChoice, async (browser, engine, check) => {
  const open = async (opts, { vh = 600, js = true, tallVh = 0 } = {}) => {
    const ctx = await browser.newContext({ viewport: { width: 800, height: vh }, javaScriptEnabled: js });
    const page = await ctx.newPage();
    await page.setContent(pageHtml(opts, tallVh));
    return { ctx, page };
  };
  // Scroll, let the observer deliver, let any reveal transition finish, then read the rendered state.
  const scrollAndRead = (page, to, id) => page.evaluate(async ({ to, id }) => {
    const frames = (n) => new Promise((r) => { const f = () => (--n ? requestAnimationFrame(f) : r()); requestAnimationFrame(f); });
    const max = document.scrollingElement.scrollHeight - innerHeight;
    const el = document.getElementById(id);
    const y = to === 'max' ? max : typeof to === 'number' ? to : el.getBoundingClientRect().top + scrollY - innerHeight + to.showPx;
    scrollTo(0, y);
    await frames(4);
    await Promise.all(el.getAnimations().map((a) => a.finished));
    const r = el.getBoundingClientRect();
    // Re-read the limit: the hidden state's 16px offset adds scrollable overflow that the reveal removes.
    // scrollHeight is a whole number while Firefox scrolls to fractional positions, so 'at the limit' is within 1px.
    const limit = document.scrollingElement.scrollHeight - innerHeight;
    return { scrollY, max: limit, top: Math.round(r.top), vh: innerHeight, opacity: getComputedStyle(el).opacity };
  }, { to, id });

  // Focus: without the doc's rule the focused link is mid-fade (negative control); with it, fully visible at once.
  for (const [label, withRule] of [['without the focus rule', false], ["recipe: the doc's :focus-within rule", true]]) {
    const ctx = await browser.newContext({ viewport: { width: 800, height: 600 } });
    const page = await ctx.newPage();
    await page.setContent(focusHtml(withRule));
    await page.focus('#first');
    await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
    await page.waitForTimeout(50);
    const r = await page.evaluate(() => ({ focused: document.activeElement.id, opacity: getComputedStyle(document.getElementById('block')).opacity }));
    const ok = r.focused === 'link' && (withRule ? r.opacity === '1' : Number(r.opacity) < 1);
    check(`focus, ${label}: tabbed-to link ${withRule ? 'fully visible at once' : 'still fading in'}`, ok, r);
    await ctx.close();
  }

  // 0. Clipped footer: observing the moving link is the negative control; the doc's stationary wrapper reveals it.
  for (const [label, observeWrapper, want] of [['observing the moving link itself', false, '0'], ['recipe: observing a stationary wrapper', true, '1']]) {
    const ctx = await browser.newContext({ viewport: { width: 800, height: 600 } });
    const page = await ctx.newPage();
    await page.setContent(clippedHtml(recipe, observeWrapper));
    const r = await scrollAndRead(page, 'max', 'link');
    check(`clipped footer, ${label}: 18px link ${want === '1' ? 'revealed' : 'still hidden'} at the scroll limit`, Math.abs(r.scrollY - r.max) < 1 && r.opacity === want, r);
    await ctx.close();
  }

  // 1. The closing call to action at the scroll limit, at two viewport heights (the QA report used a short one).
  for (const vh of [600, 419]) {
    for (const [label, opts, want] of [['recipe', recipe, '1'], ['warned-about inset margin', warned, '0']]) {
      const { ctx, page } = await open(opts, { vh });
      const r = await scrollAndRead(page, 'max', 'cta');
      check(`${label}: closing button ${want === '1' ? 'revealed' : 'still hidden'} at the scroll limit (viewport ${vh}px)`, Math.abs(r.scrollY - r.max) < 1 && r.opacity === want, r);
      await ctx.close();
    }
  }

  // 2. Mid-page: the trigger sits inside the viewport, not on its first pixel; it fires once.
  {
    const { ctx, page } = await open(recipe);
    const edge = await scrollAndRead(page, { showPx: 10 }, 'card');
    check('recipe: card still hidden while only its top 10px show', edge.opacity === '0', edge);
    const showPx = Math.ceil(200 * Math.min(1, recipe.threshold + 0.1));
    const shown = await scrollAndRead(page, { showPx }, 'card');
    check(`recipe: card revealed once ${showPx}px of its 200px show`, shown.opacity === '1', shown);
    const back = await scrollAndRead(page, 0, 'card');
    check('recipe: fires once, card stays visible after scrolling back out of view', back.opacity === '1' && back.top > back.vh, back);
    await ctx.close();
  }

  // 3. Script off: nothing is hidden by the served markup.
  {
    const { ctx, page } = await open(recipe, { js: false });
    const ops = await page.evaluate(() => [...document.querySelectorAll('.reveal')].map((e) => getComputedStyle(e).opacity));
    check('script off: every reveal item is visible', ops.length === 2 && ops.every((o) => o === '1'), ops);
    await ctx.close();
  }

  // 4. The stated limit: a fraction is reachable only by elements no taller than viewport / fraction.
  if (recipe.threshold > 0) {
    const tallVh = Math.ceil(100 / recipe.threshold) + 100;
    for (const [label, opts, want] of [[`recipe threshold ${recipe.threshold}`, recipe, '0'], ['threshold 0', { ...recipe, threshold: 0 }, '1']]) {
      const { ctx, page } = await open(opts, { tallVh });
      const seen = [];
      const max = await page.evaluate(() => document.scrollingElement.scrollHeight - innerHeight);
      for (let y = 0; y <= max; y += 150) seen.push((await scrollAndRead(page, y, 'tall')).opacity);
      seen.push((await scrollAndRead(page, 'max', 'tall')).opacity);
      const ok = want === '0' ? seen.every((o) => o === '0') : seen.includes('1');
      check(`${label}: element ${tallVh}vh tall ${want === '0' ? 'never revealed at any scroll position' : 'revealed'}`, ok, [...new Set(seen)]);
      await ctx.close();
    }
  } else {
    console.log('n/a   recipe threshold is 0: the tall-element limit does not apply');
  }
});

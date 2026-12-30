// Run with node --test after installing Playwright and its three browsers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const playwright = createRequire(process.cwd() + '/package.json')('playwright');
const doc = readFileSync(new URL('../references/current-api-scaffolds.md', import.meta.url), 'utf8');
const recipe = doc.match(/^```js\n(function observeCanvas\([\s\S]*?)\n```$/m)?.[1];
assert.ok(recipe, 'Missing observeCanvas example');
const css = doc.match(/`(canvas \{ display: block; [^}]+\})`/)?.[1];
assert.ok(css, 'Missing canvas sizing rule');

for (const engine of ['chromium', 'firefox', 'webkit']) {
  test(`paused canvas stays painted through size and density changes (${engine})`, { timeout: 30000 }, async () => {
    const browser = await playwright[engine].launch();
    try {
      const page = await browser.newPage({ deviceScaleFactor: 2 });
      await page.setContent(`<style>${css}</style><main style="width:120px"><canvas></canvas></main>`);
      await page.addScriptTag({ content: recipe });
      await page.evaluate(() => {
        const canvas = document.querySelector('canvas');
        window.draw = (ctx, w, h) => ctx.fillRect(0, 0, w, h);
        window.stopSizing = observeCanvas(canvas, draw);
        window.sample = () => {
          const ctx = canvas.getContext('2d');
          const { width, height } = canvas;
          return [canvas.clientHeight, width, height, ctx.getImageData(width - 1, height - 1, 1, 1).data[3]];
        };
      });
      assert.deepEqual(await page.evaluate(() => sample()), [60, 240, 120, 255]);
      // Read in a second resize observer, before a deferred rAF could repair a blank frame.
      const resized = await page.evaluate(() => new Promise(resolve => {
        const canvas = document.querySelector('canvas');
        const probe = new ResizeObserver(() => {
          probe.disconnect();
          resolve(sample());
        });
        probe.observe(canvas);
        canvas.parentElement.style.width = '160px';
      }));
      assert.deepEqual(resized, [80, 320, 160, 255]);

      // Simulate monitor moves without resizing the CSS box. Only a query for
      // the previous density changes from matching to non-matching.
      const samples = await page.evaluate(() => {
        stopSizing();
        const queries = new Map();
        window.matchMedia = query => {
          const target = new EventTarget();
          queries.set(query, target);
          return target;
        };
        const canvas = document.querySelector('canvas');
        const stop = observeCanvas(canvas, draw);
        function move(next) {
          const old = devicePixelRatio;
          Object.defineProperty(window, 'devicePixelRatio', { configurable: true, value: next });
          queries.get(`(resolution: ${old}dppx)`)?.dispatchEvent(new Event('change'));
          return sample();
        }
        const results = [move(1), move(1.25)];
        stop();
        return [...results, move(3)];
      });
      assert.deepEqual(samples, [[80, 160, 80, 255], [80, 200, 100, 255], [80, 200, 100, 255]]);
    } finally {
      await browser.close();
    }
  });
}

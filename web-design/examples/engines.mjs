// Engine loop shared by the fixtures in this folder. A fixture resolves Playwright itself, then hands
// its suite to runEngines(), which runs it once per engine and owns the exit code.
//   --engine=all (default)   every engine; one that cannot launch is reported as SKIP
//   --engine=chromium,webkit  only the named engines; a named engine that cannot launch is a FAIL
// At least one engine must run, or the fixture exits 1. Without Playwright: SKIP (exit 0) by default, FAIL with --engine=<list>. Any other argument exits 2 before a browser starts.
export const ENGINES = ['chromium', 'firefox', 'webkit'];
export const LABEL = { chromium: 'Chromium', firefox: 'Firefox', webkit: 'WebKit' };

export const parseEngines = (argv) => {
  let value = 'all';
  for (const arg of argv) {
    const m = arg.match(/^--engine=(.+)$/);
    if (!m) { console.error(`usage: node check.mjs [--engine=all|${ENGINES.join('|')}[,...]]  (unknown argument: ${arg})`); process.exit(2); }
    value = m[1];
  }
  if (value === 'all') return { engines: ENGINES, required: false };
  const engines = value.split(',');
  const bad = engines.filter((e) => !ENGINES.includes(e));
  if (bad.length || new Set(engines).size !== engines.length) { console.error(`unknown or repeated engine in --engine=${value} (choose from all, ${ENGINES.join(', ')})`); process.exit(2); }
  return { engines, required: true };
};

// Playwright could not be loaded. The default run skips (the checks are optional locally); a run that
// named its engines, as CI does, fails, so a missing dependency cannot pass silently.
export const noPlaywright = ({ required }, hint) => {
  console.log(`${required ? 'FAIL' : 'SKIP'}  Playwright not found from the working directory (${hint})`);
  process.exit(required ? 1 : 0);
};

// suite(browser, engine, check) runs the checks for one engine; check(name, ok, detail) records a verdict.
export const runEngines = async (pw, { engines, required }, suite) => {
  const rows = [];
  for (const engine of engines) {
    const type = pw[engine] ?? pw.default?.[engine];
    let browser;
    try { browser = await type.launch(); } catch (err) {
      const why = String(err?.message ?? err).split('\n')[0];
      console.log(`${required ? 'FAIL' : 'SKIP'}  ${LABEL[engine]} did not launch: ${why}\n`);
      rows.push({ engine, launched: false });
      continue;
    }
    const version = browser.version();
    console.log(`--- ${LABEL[engine]} ${version}`);
    const results = [];
    const check = (name, ok, detail) => { results.push(ok === true); console.log(`${ok === true ? 'PASS' : 'FAIL'}  ${name}${detail === undefined ? '' : '  ' + JSON.stringify(detail)}`); };
    try { await suite(browser, engine, check); } catch (err) {
      check('run completed without an error', false, String(err?.message ?? err));
    } finally { await browser.close(); }
    const passed = results.filter(Boolean).length;
    rows.push({ engine, launched: true, version, passed, total: results.length });
    console.log('');
  }
  console.log('Summary');
  for (const r of rows) console.log(r.launched ? `  ${LABEL[r.engine]} ${r.version}: ${r.passed} of ${r.total} checks passed` : `  ${LABEL[r.engine]}: ${required ? 'FAIL' : 'SKIP'} (did not launch)`);
  const ran = rows.filter((r) => r.launched);
  const ok = ran.length > 0 && ran.every((r) => r.total > 0 && r.passed === r.total) && (!required || ran.length === rows.length);
  if (ran.length === 0) console.log('  no engine ran');
  process.exit(ok ? 0 : 1);
};

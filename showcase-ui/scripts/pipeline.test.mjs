import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { here } from "./lib.mjs";

const run = (script, ...args) => execFileSync(process.execPath, [path.join(here, script + ".mjs"), ...args], {
  encoding: "utf8", stdio: "pipe", timeout: 120000,
});

test("reject path separators before opening a browser", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bad plan "));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const plan = path.join(dir, "capture.json");
  for (const name of ["a/b", "a\\b"]) {
    fs.writeFileSync(plan, JSON.stringify({ url: "input.html", subject: "input", states: [{ name }] }));
    assert.throws(() => run("capture", "--plan", plan), /simple filenames/);
  }
});

test("capture keeps local stylesheets inside the preview directory", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "local styles "));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const preview = path.join(dir, "preview");
  fs.mkdirSync(preview);
  fs.writeFileSync(path.join(dir, "secret.css"), "main { --outside: secret; }");
  fs.writeFileSync(path.join(preview, "style.css"), "main { --inside: visible; }");
  fs.writeFileSync(path.join(preview, "index.html"), `
    <link rel="stylesheet" href="../secret.css">
    <link rel="stylesheet" href="style.css">
    <main>Preview</main>
  `);
  const plan = path.join(dir, "capture.json");
  fs.writeFileSync(plan, JSON.stringify({ url: "preview/index.html", subject: "main" }));

  const output = run("capture", "--plan", plan);
  const snapshot = fs.readFileSync(path.join(dir, "snapshot.json"), "utf8");
  assert.doesNotMatch(snapshot, /--outside/);
  assert.match(JSON.parse(snapshot).css, /--inside/);
  assert.match(output, /warn +stylesheet not read: .*\/secret\.css/);
});

test("command menu captures the export and builds a playable storyboard", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "command menu "));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.cpSync(path.join(here, "../examples/command-menu"), dir, { recursive: true });
  run("capture", "--plan", path.join(dir, "capture.json"));
  const { states, css } = JSON.parse(fs.readFileSync(path.join(dir, "snapshot.json")));
  assert.match(css, /data:font\/woff2;base64,/);
  assert.match(states.running.html, /Exporting/);
  assert.match(states.done.html, /Exported/);
  run("build", "--dir", dir);
  assert.match(run("check", "--dir", dir), /5 shots, 7 cues/);
  run("stills", "--dir", dir, "--times", "16.7");
  assert.ok(fs.statSync(path.join(dir, "stills/sheet.png")).size > 0);
});

test("render, check and replace a cue track on the same picture", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cue test "));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = (name) => path.join(dir, name);
  const film = (script, ...args) => run(script, "--dir", dir, ...args);
  fs.writeFileSync(file("input.html"), '<input autofocus placeholder="Search">');
  fs.writeFileSync(file("capture.json"), JSON.stringify({
    url: "input.html", subject: "input", viewport: { width: 320, height: 180 },
    states: [{ name: "rest" }, { name: "typed", do: [{ type: "a" }] }],
  }));
  fs.writeFileSync(file("film.js"), `
    showcase.film({
      format: [320, 180], fps: 30,
      timeline(s) {
        const { cues } = s.kit.type({ field: s.subject, text: "a", at: [1] });
        const a = { x: 160, y: 90, z: 1 };
        return { duration: 2, shots: [{ t0: 0, t1: 2, a, b: a }], cues };
      }
    });
  `);
  run("capture", "--plan", file("capture.json"));
  film("build");
  const render = (...args) => film("render", "--scale", "1", "--workers", "1", ...args);
  fs.mkdirSync(file("mixed"));
  fs.writeFileSync(file("mixed/stamp.txt"), "old");
  fs.writeFileSync(file("mixed/notes.txt"), "keep");
  assert.throws(() => render("--frames", file("mixed")), /unrelated files/);
  assert.equal(fs.readFileSync(file("mixed/notes.txt"), "utf8"), "keep");

  render();
  const check = (name) => film("check", "--video", file(name));
  assert.match(check("film.mp4"), /decoded frames 60 of 60/);
  assert.throws(() => check("film.silent.mp4"), { status: 1, stdout: /no sound track/ });
  film("sound", "--video", file("film.silent.mp4"), "--out", file("glass.mp4"), "--timbre", "glass");
  assert.match(check("glass.mp4"), /cue windows with signal: 1 of 1/);
  const picture = (name) => execFileSync("ffmpeg", ["-v", "error", "-i", file(name), "-an", "-c:v", "copy", "-f", "h264", "-"]);
  assert.deepEqual(picture("glass.mp4"), picture("film.silent.mp4"));
});

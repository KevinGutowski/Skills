#!/usr/bin/env python3
"""Checks the Motion MCP setup in motion/SKILL.md ("MCP servers and Motion+").

The setup commands are read from that section's fenced blocks, so editing a
command re-tests it. The Claude Code and Codex cases run the real CLIs against a
throwaway HOME / CODEX_HOME and skip when the CLI is not installed. They never
sign in: `claude mcp login` and `codex mcp login` are interactive. The Claude
Code `get` health-checks the server, so those cases need network access.

    python3 -B -m unittest discover -s motion/scripts -p 'test_*.py'

The lint case needs no CLI. It fails when a file in motion/ gives a command this
library replaced (the installer `npx motion-ai`, which deletes this skill's
folder, or an unpinned `npx motionscore`) without a library note next to it,
which is what a re-sync would bring back.
"""
from __future__ import annotations

import json
import os
import re
import shlex
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parent.parent
SKILL_MD = SKILL_DIR / "SKILL.md"
FREE = "https://mcp.motion.dev"
PLUS = "https://mcp.motion.dev/plus"


def setup_section() -> str:
    text = SKILL_MD.read_text(encoding="utf-8")
    start = text.index("## MCP servers and Motion+")
    end = text.index("\n## ", start + 1) if "\n## " in text[start + 1 :] else len(text)
    stale = text.find("> **Staleness note:**", start)
    return text[start : stale if stale != -1 else end]


def block_after(section: str, marker: str, lang: str) -> str:
    """The first ```lang block after the bold marker, e.g. '**Claude Code.**'."""
    at = section.index(marker)
    m = re.compile(rf"```{lang}\n(.*?)```", re.S).search(section, at)
    if not m:
        raise AssertionError(f"no ```{lang} block after {marker!r} in {SKILL_MD}")
    return m.group(1)


def commands(block: str, prefix: str) -> dict[str, str]:
    """Map 'get' / 'remove' / 'add' / 'login' to the documented command line (comment stripped)."""
    out = {}
    for line in block.splitlines():
        line = line.split("#", 1)[0].strip()
        if line.startswith(prefix):
            out[line.split()[2]] = line
    return out


def ordered(block: str, prefix: str) -> list[str]:
    """The documented command lines in order, comments stripped (duplicates kept)."""
    return [l.split("#", 1)[0].strip() for l in block.splitlines() if l.split("#", 1)[0].strip().startswith(prefix)]


def run(cmd: str, env: dict, cwd: Path, timeout: int = 60) -> subprocess.CompletedProcess:
    return subprocess.run(
        shlex.split(cmd), env=env, cwd=cwd, stdin=subprocess.DEVNULL,
        capture_output=True, text=True, timeout=timeout,
    )


class SetupSectionShape(unittest.TestCase):
    def test_documented_commands_exist(self):
        s = setup_section()
        claude = commands(block_after(s, "**Claude Code.**", "bash"), "claude mcp")
        self.assertEqual({"get", "remove", "add", "login"}, set(claude), claude)
        self.assertIn(PLUS, claude["add"])
        steps = ordered(block_after(s, "**Claude Code.**", "bash"), "claude mcp")
        self.assertEqual(["get", "remove", "add", "get", "login"], [l.split()[2] for l in steps], steps)
        self.assertEqual("claude mcp login motion", steps[-1])
        codex_steps = ordered(block_after(s, "**Codex.**", "bash"), "codex mcp")
        self.assertEqual("codex mcp login motion", codex_steps[-1])
        for verb in ("remove", "add"):
            self.assertIn('-s "$scope"', claude[verb], f"{verb} must use the scope get printed")
        self.assertRegex(block_after(s, "**Claude Code.**", "bash"), r"(?m)^scope=\w+", "the block sets a scope variable")
        codex = commands(block_after(s, "**Codex.**", "bash"), "codex mcp")
        self.assertEqual({"get", "login"}, set(codex), codex)
        self.assertIn(f'url = "{PLUS}"', block_after(s, "**Codex.**", "toml"))

    def test_every_bash_block_parses(self):
        """The blocks are copied whole into a shell, so each must be valid Bash as published."""
        for i, block in enumerate(re.findall(r"```bash\n(.*?)```", SKILL_MD.read_text(encoding="utf-8"), re.S)):
            r = subprocess.run(["bash", "-n"], input=block, capture_output=True, text=True)
            self.assertEqual(0, r.returncode, f"bash block {i + 1}: {r.stderr}")


class SupersededCommandsAreAnnotated(unittest.TestCase):
    """Vendored text that gives a command this library replaced carries a library note next to it.

    `npx motion-ai` deletes this skill's folder: the note must link the setup in SKILL.md.
    A bare `npx motionscore` can run an older cached copy: the note must point to the pinned command.
    A quoted sample reply to the user may not contain the installer at all (the agent repeats it verbatim).
    """

    SUPERSEDED = [(re.compile(r"npx motion-ai"), "skill.md"), (re.compile(r"npx motionscore(?!@)"), "pin")]

    def test_vendored_mentions_have_a_note(self):
        bad = []
        for md in sorted(SKILL_DIR.rglob("*.md")):
            if md == SKILL_MD:
                continue
            lines = md.read_text(encoding="utf-8").splitlines()
            blocks, i = [], 0  # runs of blockquote lines that say "library note"
            while i < len(lines):
                if lines[i].startswith(">"):
                    j = i
                    while j < len(lines) and lines[j].startswith(">"):
                        j += 1
                    text = "\n".join(lines[i:j]).lower()
                    if "library note" in text:
                        blocks.append((i, j - 1, text))
                    i = j
                else:
                    i += 1
            for n, line in enumerate(lines):
                for pattern, marker in self.SUPERSEDED:
                    if not pattern.search(line):
                        continue
                    notes = [(a, b) for a, b, text in blocks if marker in text]
                    in_note = any(a <= n <= b for a, b in notes)
                    if pattern.pattern == "npx motion-ai" and line.startswith(">") and not in_note:
                        bad.append(f"{md.relative_to(SKILL_DIR)}:{n + 1} (sample reply)")
                    elif not any(a - 12 <= n <= b + 12 for a, b in notes):
                        bad.append(f"{md.relative_to(SKILL_DIR)}:{n + 1} ({pattern.pattern})")
        self.assertEqual([], bad, "superseded command without a library note next to it")


@unittest.skipUnless(shutil.which("claude"), "Claude Code CLI not installed")
class ClaudeCodeSetup(unittest.TestCase):
    """Runs the documented block for each scope an existing entry can have."""

    SCOPES = ("local", "user", "project")

    def setUp(self):
        s = setup_section()
        self.cmd = commands(block_after(s, "**Claude Code.**", "bash"), "claude mcp")
        self.home = Path(tempfile.mkdtemp(prefix="motion-mcp-home-"))
        self.proj = self.home / "proj"
        self.proj.mkdir()
        self.env = {**os.environ, "HOME": str(self.home)}
        self.env.pop("CLAUDE_CONFIG_DIR", None)

    def tearDown(self):
        shutil.rmtree(self.home, ignore_errors=True)

    def reset(self):
        (self.home / ".claude.json").unlink(missing_ok=True)
        (self.proj / ".mcp.json").unlink(missing_ok=True)

    def entries(self) -> dict[str, str]:
        """scope -> URL of every `motion` entry in the isolated config."""
        path = self.home / ".claude.json"
        data = json.loads(path.read_text()) if path.exists() else {}
        found = {}
        if "motion" in data.get("mcpServers", {}):
            found["user"] = data["mcpServers"]["motion"]["url"]
        for proj, cfg in data.get("projects", {}).items():
            if Path(proj).resolve() == self.proj.resolve() and "motion" in cfg.get("mcpServers", {}):
                found["local"] = cfg["mcpServers"]["motion"]["url"]
        shared = self.proj / ".mcp.json"
        if shared.exists() and "motion" in json.loads(shared.read_text()).get("mcpServers", {}):
            found["project"] = json.loads(shared.read_text())["mcpServers"]["motion"]["url"]
        return found

    def get(self) -> tuple[str, str]:
        """Run the documented `get` and read the scope and URL the way a user would."""
        r = run(self.cmd["get"], self.env, self.proj, timeout=90)
        self.assertEqual(0, r.returncode, r.stderr + r.stdout)
        scope = re.search(r"claude mcp remove motion -s (\w+)", r.stdout)
        url = re.search(r"URL:\s*(\S+)", r.stdout)
        self.assertTrue(scope and url, r.stdout)
        self.last_get = r.stdout
        return scope.group(1), url.group(1)

    def step(self, name: str, scope: str) -> subprocess.CompletedProcess:
        """Run the documented line as written, through Bash, with the block's `scope` variable set."""
        return subprocess.run(
            ["bash", "-c", self.cmd[name]], env={**self.env, "scope": scope}, cwd=self.proj,
            stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=60,
        )

    def test_fresh_install_at_each_scope(self):
        for scope in self.SCOPES:
            with self.subTest(scope=scope):
                self.reset()
                r = self.step("add", scope)
                self.assertEqual(0, r.returncode, r.stderr + r.stdout)
                self.assertEqual({scope: PLUS}, self.entries())
                self.assertEqual((scope, PLUS), self.get())
                # The doc's approval step: a fresh shared-project entry is unapproved until `claude` approves it.
                self.assertEqual(scope == "project", "Pending approval" in self.last_get, self.last_get)

    def test_switch_from_free_keeps_the_scope(self):
        for scope in self.SCOPES:
            with self.subTest(existing_scope=scope):
                self.reset()
                r = run(f"claude mcp add --transport http -s {scope} motion {FREE}", self.env, self.proj)
                self.assertEqual(0, r.returncode, r.stderr + r.stdout)
                printed, url = self.get()
                self.assertEqual((scope, FREE), (printed, url))
                # Negative control: adding over the existing entry fails, which is why the switch removes first.
                r = self.step("add", printed)
                self.assertNotEqual(0, r.returncode, "add over an existing entry unexpectedly succeeded")
                self.assertIn("already exists", r.stdout + r.stderr)
                for name in ("remove", "add"):
                    r = self.step(name, printed)
                    self.assertEqual(0, r.returncode, f"{name}: {r.stderr}{r.stdout}")
                self.assertEqual({scope: PLUS}, self.entries())
                self.assertEqual((scope, PLUS), self.get())


@unittest.skipUnless(shutil.which("codex"), "Codex CLI not installed")
class CodexSetup(unittest.TestCase):
    """Applies the documented TOML to the file the doc says to edit, then checks what Codex uses."""

    def setUp(self):
        s = setup_section()
        self.cmd = commands(block_after(s, "**Codex.**", "bash"), "codex mcp")
        self.toml = block_after(s, "**Codex.**", "toml")
        self.root = Path(tempfile.mkdtemp(prefix="motion-codex-"))
        self.home = self.root / "home"
        self.proj = self.root / "proj"
        (self.proj / ".codex").mkdir(parents=True)
        self.home.mkdir()
        subprocess.run(["git", "init", "-q", str(self.proj)], check=True)
        self.user_cfg = self.home / "config.toml"
        self.proj_cfg = self.proj / ".codex" / "config.toml"
        self.env = {**os.environ, "CODEX_HOME": str(self.home)}
        self.trust = f'[projects."{self.proj}"]\ntrust_level = "trusted"\n'

    def tearDown(self):
        shutil.rmtree(self.root, ignore_errors=True)

    @staticmethod
    def entry(url: str) -> str:
        return f'[mcp_servers.motion]\nurl = "{url}"\n'

    def apply_doc(self, path: Path):
        """Replace the [mcp_servers.motion] table in `path` with the documented one."""
        text = path.read_text() if path.exists() else ""
        text = re.sub(r"\[mcp_servers\.motion\]\n(?:[^\[\n][^\n]*\n?)*", "", text)
        path.write_text(text.rstrip("\n") + ("\n\n" if text.strip() else "") + self.toml)

    def effective_url(self) -> str:
        """The documented `get`, run from the project directory as the doc says."""
        r = run(self.cmd["get"] + " --json", self.env, self.proj, timeout=30)
        self.assertEqual(0, r.returncode, r.stderr + r.stdout)
        return json.loads(r.stdout)["transport"]["url"]

    def test_user_config(self):
        self.user_cfg.write_text(self.trust + "\n" + self.entry(FREE))
        self.assertEqual(FREE, self.effective_url())
        self.apply_doc(self.user_cfg)  # the project defines no motion, so the user file
        self.assertEqual(PLUS, self.effective_url())
        self.assertEqual(1, self.user_cfg.read_text().count("[mcp_servers.motion]"))

    def test_untrusted_project_config_is_ignored(self):
        self.user_cfg.write_text(self.entry(FREE))  # no trust entry for the project
        self.proj_cfg.write_text(self.entry(FREE))
        self.assertEqual(FREE, self.effective_url())
        # Negative control: editing the untrusted project's file changes nothing.
        self.apply_doc(self.proj_cfg)
        self.assertEqual(FREE, self.effective_url())
        # The documented path for an untrusted project: the user file.
        self.apply_doc(self.user_cfg)
        self.assertEqual(PLUS, self.effective_url())

    def test_trusted_project_config_wins(self):
        self.user_cfg.write_text(self.trust)
        self.proj_cfg.write_text(self.entry(FREE))
        self.assertEqual(FREE, self.effective_url())
        # Negative control: editing only the user file (what `codex mcp add` does) leaves the project on free.
        self.apply_doc(self.user_cfg)
        self.assertEqual(FREE, self.effective_url())
        # The documented path: the project file defines motion, so edit it there.
        self.apply_doc(self.proj_cfg)
        self.assertEqual(PLUS, self.effective_url())


if __name__ == "__main__":
    unittest.main()

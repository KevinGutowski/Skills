"""Every check in the repo is run by a gate, or is listed here as not gated yet.

    python3 -B -m unittest discover -s scripts -p 'test_*.py'

`scripts/check.sh` is the one gate and CI runs it. Before it existed, the list of checks was kept by
hand in five places, and by 2026-12 they disagreed: the list in AGENTS.md left out two test suites
that CI ran, and six test files were run by nothing. One of the unrun suites hid a script that did
not parse on the Python versions its skill promised.

So this test finds every check file git tracks and fails when one is named by neither
`scripts/check.sh` nor `.github/workflows/validate.yml`. A check that needs a browser and is not
wired into CI yet goes in NOT_GATED with its reason. The list can only shrink: an entry that has
since been wired in, or whose file is gone, fails too.

Comment lines do not count: a check that has been commented out is not run, and a validator that
`validate_all.py` only mentions is not run either.
"""
from __future__ import annotations

import ast
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHECK_SH = ROOT / "scripts" / "check.sh"
WORKFLOW = ROOT / ".github" / "workflows" / "validate.yml"
VALIDATE_ALL = ROOT / "scripts" / "validate_all.py"
REQUIREMENTS = ROOT / "scripts" / "check-requirements.txt"

# Checks that exist and that no gate runs. Each needs Playwright and a browser and resolves them
# from a different place, so wiring them into the `browser-tests` job is its own piece of work.
# Not run during the 2026-12 audit either: Chromium would not start in that sandbox.
NOT_GATED = {
    "design-craft/scripts/gridlines.test.mjs": "needs Playwright Chromium (PW_DIR)",
    "design-craft/scripts/optical-nudge.test.mjs": "needs Playwright Chromium",
    "ui-fx/examples/hold-to-confirm/check.mjs": "needs playwright-core and a browser",
    "ui-fx/examples/snippet-checks/check.mjs": "browser half needs playwright-core; the helper half passes without one",
    "web-design/examples/stagger-check/check.mjs": "needs playwright-core and a browser",
}


def tracked(*patterns: str) -> list[str]:
    out = subprocess.run(
        ["git", "ls-files", *patterns], cwd=ROOT, check=True, capture_output=True, text=True
    ).stdout
    return sorted(line for line in out.splitlines() if line.strip())


def live_lines(path: Path) -> str:
    """The file without its comment lines (shell, YAML and requirements files all use `#`)."""
    lines = path.read_text(encoding="utf-8").splitlines()
    return "\n".join(line for line in lines if not line.lstrip().startswith("#"))


def gate_text() -> str:
    return live_lines(CHECK_SH) + "\n" + live_lines(WORKFLOW)


def scripts_validate_all_calls() -> set[str]:
    """Every string passed to a call in validate_all.py, which is how it names the scripts it runs."""
    tree = ast.parse(VALIDATE_ALL.read_text(encoding="utf-8"))
    return {
        node.value
        for call in ast.walk(tree)
        if isinstance(call, ast.Call)
        for arg in call.args
        for node in ast.walk(arg)
        if isinstance(node, ast.Constant) and isinstance(node.value, str)
    }


class GateCoversEveryCheck(unittest.TestCase):
    def test_ci_runs_the_gate(self) -> None:
        self.assertTrue(
            "bash scripts/check.sh" in live_lines(WORKFLOW),
            "the workflow no longer runs scripts/check.sh",
        )

    def test_every_validator_is_run(self) -> None:
        gate = live_lines(CHECK_SH)
        # validate_all.py is in the gate and runs some validators itself.
        self.assertTrue("scripts/validate_all.py" in gate, "scripts/check.sh no longer runs validate_all.py")
        nested = scripts_validate_all_calls()
        for path in tracked("scripts/check_*.py"):
            with self.subTest(path=path):
                self.assertTrue(
                    path in gate or path in nested,
                    f"{path} is run by neither scripts/check.sh nor scripts/validate_all.py",
                )

    def test_every_python_test_directory_is_run(self) -> None:
        gate = gate_text()
        directories = sorted({str(Path(p).parent) for p in tracked("*test_*.py")})
        self.assertTrue(directories)
        for directory in directories:
            with self.subTest(directory=directory):
                # assertTrue, not assertIn: assertIn would print the whole gate on failure.
                self.assertTrue(
                    f"-s {directory} " in gate,
                    f"no gate runs unittest discovery in {directory}: add it to scripts/check.sh",
                )

    def test_every_node_check_is_run_or_listed(self) -> None:
        gate = gate_text()
        files = tracked("*.test.mjs", "*/check.mjs")
        self.assertTrue(files)
        for path in files:
            with self.subTest(path=path):
                if path in NOT_GATED:
                    self.assertFalse(
                        path in gate, f"{path} is gated now: remove it from NOT_GATED"
                    )
                else:
                    self.assertTrue(
                        path in gate,
                        f"{path} is run by no gate: add it to scripts/check.sh or the workflow, "
                        "or to NOT_GATED with the reason",
                    )

    def test_not_gated_names_real_files(self) -> None:
        files = set(tracked("*.test.mjs", "*/check.mjs"))
        for path in NOT_GATED:
            with self.subTest(path=path):
                self.assertIn(path, files, f"{path} no longer exists: remove it from NOT_GATED")

    def test_gate_packages_are_pinned(self) -> None:
        # The gate installs these without asking, so a new release must not change what it runs.
        lines = live_lines(REQUIREMENTS).split()
        self.assertTrue(lines)
        for line in lines:
            with self.subTest(line=line):
                self.assertTrue(
                    re.fullmatch(r"[A-Za-z0-9._-]+==[0-9][A-Za-z0-9.]*", line),
                    f"{line} is not pinned to one version (name==1.2.3)",
                )
        for path in (CHECK_SH, WORKFLOW):
            with self.subTest(path=path.name):
                installs = [line for line in live_lines(path).splitlines() if "pip install" in line]
                self.assertTrue(installs)
                for line in installs:
                    self.assertTrue(
                        "-r scripts/check-requirements.txt" in line or '-r "$REQUIREMENTS"' in line,
                        f"{path.name} installs packages outside scripts/check-requirements.txt: {line.strip()}",
                    )


if __name__ == "__main__":
    unittest.main()

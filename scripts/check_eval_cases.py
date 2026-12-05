#!/usr/bin/env python3
"""Quick CI lint for eval cases under <skill>/evals/, for the mistakes that have stopped cases loading here.

    python3 scripts/check_eval_cases.py [root]

The authority is the runner. Before calling a case runnable, load it at no cost:

    claude plugin eval <skill> --case <name> --max-cost-usd 0 --allow-tools Write Edit Bash

That validates every field's type and range, prints load warnings, and starts no run.

This lint runs without Claude Code, so CI catches the common mistakes early. It checks only:
  - where cases are: any depth under <skill>/evals/, the folder itself included, skipping results/,
    mocks/, node_modules/, .claude/ and .git/ (the runner's discovery in Claude Code 2.1.334);
  - prompt.md frontmatter keys the runner accepts there;
  - a prompt and at least one grader, and schema_version as a quoted string;
  - each grader's type, the keys that type accepts, the keys it requires, and `focus` / `target`:
    one of trace, last_message, files, mock_calls, or {source: file, path: <relative path>}.
It does not check value types or ranges (weights, turn limits, tags, paths), grader-name uniqueness
(which depends on YAML details the runner handles differently), mocks,
tool grants, or whether a grader judges the right thing. A case this lint passes can still be
refused by the runner; a case it cannot read is reported, not crashed on.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]

PROMPT_KEYS = {
    "schema_version", "name", "description", "tags", "plugins", "runs", "expected_outcome",
    "model", "max_turns", "timeout_seconds", "allowed_tools", "disallowed_tools",
    "artifact_publish", "growthbook_overrides", "append_system_prompt", "env",
}
FOCUS_NAMES = ("trace", "last_message", "files", "mock_calls")
COMMON = {"type", "name", "weight", "arm"}
# type: (accepted keys, required keys); criteria/pattern may come from the file body
GRADERS = {
    "regex": (COMMON | {"target", "pattern", "flags", "match"}, {"pattern"}),
    "tool_order": (COMMON | {"before", "after"}, {"before", "after"}),
    "tool_used": (COMMON | {"tool", "input_match", "min", "max"}, {"tool"}),
    "file_exists": (COMMON | {"path", "exists"}, {"path"}),
    "llm": (COMMON | {"criteria", "focus"}, {"criteria"}),
    "baseline": (COMMON | {"baseline_file", "criteria"}, {"baseline_file", "criteria"}),
}
BODY_FIELD = {"llm": "criteria", "baseline": "criteria", "regex": "pattern"}
SKIP_DIRS = {"node_modules", ".claude", "results", "mocks", ".git"}
MAX_DEPTH = 16


def frontmatter(path: Path) -> tuple[dict | None, str]:
    """(frontmatter mapping, or None when the file has none; body). Raises ValueError if unreadable."""
    text = path.read_text(encoding="utf-8").lstrip("﻿")
    m = re.match(r"^---[ \t]*\r?\n(?:(.*?)\r?\n)?---[ \t]*(?:\r?\n|$)(.*)$", text, re.DOTALL)
    if not m:
        if re.match(r"^---\s*\n", text):
            raise ValueError("unterminated frontmatter (opening --- with no closing ---)")
        return None, text
    data = yaml.safe_load(m.group(1) or "")
    if data is not None and not isinstance(data, dict):
        raise ValueError("frontmatter must be a YAML mapping")
    return data or {}, m.group(2)


def check_target(value) -> str | None:
    if isinstance(value, str) and value in FOCUS_NAMES:
        return None
    if isinstance(value, dict) and set(value) == {"source", "path"} and value["source"] == "file":
        path = str(value["path"])
        return "path must be relative to the run's working directory" if path.startswith(("/", "~")) else None
    return f"{value!r} is not accepted; use one of {', '.join(FOCUS_NAMES)} or {{source: file, path: <file>}}"


def check_grader(grader: dict, where: str) -> list[str]:
    kind = grader.get("type")
    if not isinstance(kind, str) or kind not in GRADERS:
        return [f"{where}type {kind!r} is not a grader type ({', '.join(GRADERS)})"]
    accepted, required = GRADERS[kind]
    errors = [f"{where}{kind} grader does not accept {k!r}" for k in sorted(map(str, set(grader) - accepted))]
    errors += [f"{where}{k}: required" + (" (write it as the file's body)" if k == BODY_FIELD.get(kind) else "") for k in sorted(required - set(grader))]
    for key in ("focus", "target"):
        if key in grader:
            e = check_target(grader[key])
            if e:
                errors.append(f"{where}{key}: {e}")
    return errors


def lint_case(case_dir: Path) -> list[str]:
    errors: list[str] = []
    case: dict = {"schema_version": "1.1"}
    if (case_dir / "case.yaml").exists():
        case = yaml.safe_load((case_dir / "case.yaml").read_text(encoding="utf-8"))
        if not isinstance(case, dict):
            return ["case.yaml: must be a YAML mapping"]

    prompt = case.get("execution", {}).get("prompt") if isinstance(case.get("execution"), dict) else None
    if (case_dir / "prompt.md").exists():
        data, body = frontmatter(case_dir / "prompt.md")
        errors += [f"prompt.md: unknown frontmatter key {k!r}" for k in sorted(map(str, set(data or {}) - PROMPT_KEYS))]
        case = {**case, **{k: v for k, v in (data or {}).items() if k in PROMPT_KEYS}}
        if body.strip():
            prompt = body
    if prompt is None or (isinstance(prompt, str) and not prompt.strip()):
        errors.append("no prompt: write the prompt.md body (or execution.prompt in case.yaml)")
    if not isinstance(case.get("schema_version"), str):
        errors.append('schema_version must be a quoted string such as "1.1"')

    names: list = []
    for i, g in enumerate(case.get("graders") or []):
        where = f"case.yaml graders[{i}]: "
        if not isinstance(g, dict):
            errors.append(f"{where}must be a mapping")
            continue
        errors += check_grader(g, where)
        names.append(g.get("name"))
    for path in sorted((case_dir / "graders").glob("*.md")):
        data, body = frontmatter(path)
        where = f"graders/{path.name}: "
        if data is None:
            errors.append(f"{where}no frontmatter, so the runner skips this file; add `type:`")
            continue
        grader = {"name": path.stem, **data}
        field = BODY_FIELD.get(grader.get("type")) if isinstance(grader.get("type"), str) else None
        if field and field not in grader and body.strip():
            grader[field] = body.strip()
        errors += check_grader(grader, where)
        names.append(grader["name"])
    if not names:
        errors.append("at least one grader is required")
    return errors


def check_case(case_dir: Path) -> list[str]:
    try:
        return lint_case(case_dir)
    except Exception as exc:  # malformed input: report it, and let the runner give the exact error
        return [f"could not lint this case ({type(exc).__name__}: {exc}); load it in the runner for the exact error"]


def case_dirs(root: Path) -> list[Path]:
    found: list[Path] = []

    def scan(d: Path, depth: int) -> None:
        if depth > MAX_DEPTH:
            return
        if (d / "case.yaml").is_file() or (d / "prompt.md").is_file():
            found.append(d)
            return
        for child in sorted(d.iterdir()):
            if child.is_dir() and not child.is_symlink() and child.name.lower() not in SKIP_DIRS:
                scan(child, depth + 1)

    for evals in sorted(root.glob("*/evals")):
        if evals.is_dir():
            scan(evals, 0)
    return found


def main(argv: list[str]) -> int:
    root = Path(argv[1]).resolve() if len(argv) > 1 else ROOT
    cases = case_dirs(root)
    failures = 0
    for case in cases:
        for e in check_case(case):
            print(f"ERROR: {case.relative_to(root)}: {e}")
            failures += 1
    print(f"eval case lint: {len(cases)} case(s), {failures} error(s). Field types and ranges: load in the runner at --max-cost-usd 0.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

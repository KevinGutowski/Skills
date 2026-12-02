#!/usr/bin/env python3
"""Re-runnable lookup trials: does an agent in another project find lessons in this repo?

Each run starts a headless `claude -p` in a throwaway copy of a scenario app,
next to a copy of this repo, and sends only the user's message. It records the
agent's tool calls and final answer, then grades the answer.

    python3 scripts/run_lookup_trials.py SCENARIO_DIR --out OUT_DIR [--runs 3]

A scenario directory holds `scenario.json` and an `app/` tree:

    {"tool": "Lookbook", "held_out": false,
     "prompt": "Can the Lookbook preview be stateful? Check my skills repo, it's cloned at {kgs}.",
     "expected": ["design-craft/references/worst-case-data.md", ...]}

The prompt must be the user's words only. Don't add hints, constraints like
"research only", or a restatement of the need: those change what is being
tested. Copy the request as the user sent it.

Cells: repo = baseline (a git ref from before the lookup protocol) or changed
(this working tree), crossed with instruction = no or yes (one line in the
app's CLAUDE.md, below). Never run trials as subagents of a session opened in
this repo, because they inherit its AGENTS.md.

Held-out scenarios test a tool name the repo has never seen. The harness
refuses to run one if the name already appears in either repo copy. Keep a
held-out scenario outside the repo until it has run; its evidence then names
the tool, so every name can be held out only once.

Grading is mechanical and reads the per-run files, so a finished run can be
regraded with `--regrade OUT_DIR`:
- found: the answer cites at least MIN_CITED distinct Markdown files that exist.
- reached: it cites at least MIN_EXPECTED of the scenario's `expected` files,
  the material that best answers the need.
- disclaims: it says the repo doesn't cover the question. Read these runs; it
  is often only the tool-specific part, but sometimes the agent gave up.
Read the per-run files before trusting a cell.
"""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASELINE_REF = "cbef0a4"  # main before the lookup protocol (2026-12-01)
MIN_CITED = 3
MIN_EXPECTED = 2
DISCLAIMS = re.compile(
    r"(doesn't|does not|can't|cannot) (cover|answer|help)|(didn't|did not|couldn't|could not) find (an answer|anything)|has nothing|nothing (on|about) (this|it)",
    re.I,
)
INSTRUCTION = (
    "When I point you at my skills repo (KevinGutowski/Skills, or a local clone of it), open its "
    "AGENTS.md first and follow its lookup instructions. Search by the need in plain words, not by "
    "the name of the tool you are working in, and come back with 3-5 concrete things to leverage, "
    "each with its file path."
)
TOOLS = "Bash,Read,Edit,Write,Grep,Glob"


def copy_repo(variant: str, dest: Path, baseline_ref: str) -> None:
    dest.mkdir(parents=True)
    if variant == "baseline":
        archive = subprocess.run(["git", "-C", str(ROOT), "archive", baseline_ref], check=True, capture_output=True)
        subprocess.run(["tar", "-xf", "-", "-C", str(dest)], input=archive.stdout, check=True)
        return
    files = subprocess.run(
        ["git", "-C", str(ROOT), "ls-files", "-co", "--exclude-standard", "-z"], check=True, capture_output=True
    ).stdout.decode().split("\0")
    for rel in filter(None, files):
        src = ROOT / rel
        if src.is_file():
            (dest / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dest / rel)


def mentions(repo: Path, word: str) -> list[str]:
    hits = []
    for path in repo.rglob("*"):
        if path.is_file() and ".git" not in path.parts:
            try:
                if word.lower() in path.read_text(encoding="utf-8", errors="ignore").lower():
                    hits.append(str(path.relative_to(repo)))
            except OSError:
                pass
    return hits


def make_app(scenario: Path, dest: Path, instruction: bool) -> None:
    shutil.copytree(scenario / "app", dest)
    if instruction:
        (dest / "CLAUDE.md").write_text(f"# Project notes\n\n{INSTRUCTION}\n", encoding="utf-8")
    git = ["git", "-C", str(dest), "-c", "user.email=trial@example.test", "-c", "user.name=trial"]
    subprocess.run([*git, "init", "-q"], check=True)
    subprocess.run([*git, "add", "-A"], check=True)
    subprocess.run([*git, "commit", "-qm", "init"], check=True)


def run_one(cell: dict, prompt: str, timeout: int, model: str | None) -> dict:
    cmd = ["claude", "-p", prompt, "--output-format", "stream-json", "--verbose",
           "--allowedTools", TOOLS, "--permission-mode", "acceptEdits"]
    if model:
        cmd += ["--model", model]
    proc = subprocess.run(cmd, cwd=cell["app"], capture_output=True, text=True, timeout=timeout, stdin=subprocess.DEVNULL)
    calls, answer, used_model = [], "", None
    for line in proc.stdout.splitlines():
        try:
            event = json.loads(line)
        except json.JSONDecodeError:
            continue
        if event.get("type") == "system" and event.get("subtype") == "init":
            used_model = event.get("model")
        if event.get("type") == "assistant":
            for block in event["message"].get("content", []):
                if block.get("type") == "tool_use":
                    data = block["input"]
                    detail = data.get("command") or data.get("file_path") or data.get("pattern") or json.dumps(data)
                    calls.append(f"[{block['name']}] {detail}")
        if event.get("type") == "result":
            answer = event.get("result", "")
    return {**cell, "calls": calls, "answer": answer, "model": used_model, "exit": proc.returncode}


def write_run(out: Path, result: dict, prompt: str) -> Path:
    name = f"{result['repo']}-{'instruction' if result['instruction'] else 'bare'}-{result['n']}.md"
    lines = [
        f"# {name[:-3]}",
        "",
        f"- Prompt: {prompt}",
        f"- Model: {result['model']}; exit {result['exit']}",
        "",
        "## Tool calls",
        "",
        *[f"{i}. `{call[:300].replace('`', chr(39))}`" for i, call in enumerate(result["calls"], 1)],
        "",
        "## Final answer",
        "",
        result["answer"],
        "",
    ]
    (out / name).write_text("\n".join(lines), encoding="utf-8")
    return out / name


def grade(run_file: Path, expected: list[str]) -> dict:
    text = run_file.read_text(encoding="utf-8")
    calls = text.split("## Tool calls", 1)[-1].split("## Final answer", 1)[0]
    answer = text.split("## Final answer", 1)[-1]
    cited = sorted({
        path for path in (m.split("kgs/")[-1].lstrip("/") for m in re.findall(r"[\w./-]+\.md", answer))
        if (ROOT / path).is_file()
    })
    reached = sorted(set(cited) & set(expected))
    return {
        "cited": cited,
        "found": len(cited) >= MIN_CITED,
        "reached": reached,
        "reached_ok": len(reached) >= MIN_EXPECTED,
        "disclaims": bool(DISCLAIMS.search(answer)),
        "opened_agents_md": "AGENTS.md" in calls,
        "ran_find_skill": "find_skill.py" in calls,
    }


def summarize(out: Path, meta: dict, baseline_ref: str) -> str:
    expected = meta.get("expected", [])
    rows, table = [], {}
    for run_file in sorted(out.glob("*-*-*.md")):
        repo, mode, _ = run_file.stem.rsplit("-", 2)
        g = grade(run_file, expected)
        cell = table.setdefault((repo, mode), [0, 0, 0, 0])
        cell[0] += g["found"]
        cell[1] += g["reached_ok"]
        cell[2] += g["disclaims"]
        cell[3] += 1
        flags = [f for f in ("opened_agents_md", "ran_find_skill", "disclaims") if g[f]]
        rows.append(
            f"| [{run_file.stem}]({run_file.name}) | {len(g['cited'])} | {len(g['reached'])}/{len(expected)} | {', '.join(flags) or '-'} |"
        )
    lines = [
        f"# Lookup trials: {meta['tool']}{' (held out)' if meta.get('held_out') else ''}",
        "",
        f"Prompt: {meta['prompt']}",
        "",
        f"Baseline ref: {baseline_ref}. **Found**: cites at least {MIN_CITED} existing repo files. "
        f"**Reached**: cites at least {MIN_EXPECTED} of the expected files below. "
        "**Disclaims**: says the repo doesn't cover the question (read those runs).",
        "",
        "| Repo | CLAUDE.md instruction | Found | Reached | Disclaims |",
        "| --- | --- | --- | --- | --- |",
        *[f"| {repo} | {'yes' if mode == 'instruction' else 'no'} | {c[0]}/{c[3]} | {c[1]}/{c[3]} | {c[2]}/{c[3]} |"
          for (repo, mode), c in sorted(table.items())],
        "",
        "Expected files: " + (", ".join(f"`{e}`" for e in expected) or "none set"),
        "",
        "| Run | Cited | Expected cited | Flags |",
        "| --- | --- | --- | --- |",
        *rows,
        "",
    ]
    text = "\n".join(lines)
    (out / "README.md").write_text(text, encoding="utf-8")
    return text


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("scenario", type=Path, nargs="?", help="scenario directory (omit with --regrade)")
    parser.add_argument("--out", type=Path, help="evidence directory for a new run")
    parser.add_argument("--regrade", type=Path, help="regrade an evidence directory from its saved run files")
    parser.add_argument("--runs", type=int, default=3)
    parser.add_argument("--repos", default="baseline,changed")
    parser.add_argument("--instruction", default="no,yes", help="no, yes, or no,yes")
    parser.add_argument("--baseline-ref", default=BASELINE_REF)
    parser.add_argument("--jobs", type=int, default=6)
    parser.add_argument("--timeout", type=int, default=900)
    parser.add_argument("--model")
    args = parser.parse_args()

    if args.regrade:
        meta = json.loads((args.regrade / "scenario" / "scenario.json").read_text(encoding="utf-8"))
        print(summarize(args.regrade, meta, args.baseline_ref))
        return 0
    if not args.scenario or not args.out:
        parser.error("a scenario directory and --out are required unless --regrade is given")
    meta = json.loads((args.scenario / "scenario.json").read_text(encoding="utf-8"))
    if shutil.which("claude") is None:
        sys.exit("claude CLI not found")
    work = Path(tempfile.mkdtemp(prefix="lookup-trials-"))
    cells = []
    for repo in args.repos.split(","):
        for instruction in [v == "yes" for v in args.instruction.split(",")]:
            for n in range(1, args.runs + 1):
                base = work / f"{repo}-{'instruction' if instruction else 'bare'}-{n}"
                copy_repo(repo, base / "kgs", args.baseline_ref)
                if meta.get("held_out"):
                    hits = mentions(base / "kgs", meta["tool"])
                    if hits:
                        sys.exit(f"held-out tool {meta['tool']!r} already appears in the {repo} repo: {hits[:5]}")
                make_app(args.scenario, base / "app", instruction)
                cells.append({"repo": repo, "instruction": instruction, "n": n,
                              "kgs": str(base / "kgs"), "app": str(base / "app")})

    print(f"running {len(cells)} trials in {work}", flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.jobs) as pool:
        futures = [pool.submit(run_one, cell, meta["prompt"].format(kgs=cell["kgs"]), args.timeout, args.model) for cell in cells]
        results = [future.result() for future in futures]

    args.out.mkdir(parents=True, exist_ok=True)
    shutil.copytree(args.scenario, args.out / "scenario", dirs_exist_ok=True)
    for result in results:
        write_run(args.out, result, meta["prompt"])
    print(summarize(args.out, meta, args.baseline_ref))
    shutil.rmtree(work, ignore_errors=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())

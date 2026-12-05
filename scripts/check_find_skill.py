#!/usr/bin/env python3
"""Check scripts/find_skill.py and the vocabulary index in docs/find-by-need.md.

1. Index: every backticked path in the Index table exists.
2. Observed requests: every request in the "Observed requests" table, word for
   word, ranks its expected skills in the top four. These are the real misses
   the index exists for.
3. Library-wide search quality: the repo's routing probe prompts rank their
   expected skill in the top three at least PROBE_FLOOR of the time. The index
   doesn't cover these, so this fails if searching skills and references breaks.
4. CLI: the listing, a query, and an invalid --limit behave as documented.
"""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))

import find_skill  # noqa: E402
from check_routing_probe_fixtures import DEFAULT_FIXTURES, parse_rows  # noqa: E402

PROBE_FIXTURES = [*DEFAULT_FIXTURES, find_skill.ROOT / "docs" / "vercel-routing-probes-2026-06.md"]
# Ratchet: 132/143 (92%) top-3 when added on 2026-12-02. Raise it when search
# improves; lowering it needs a reason in the commit message.
PROBE_FLOOR = 0.90
OBSERVED_TOP_N = 4
PROBE_TOP_N = 3


def top_skills(query: str, docs, n: int) -> list[str]:
    return [skill for skill, _, _ in find_skill.rank_skills(query, docs)[:n]]


def check_index() -> list[str]:
    problems = []
    rows = find_skill.need_rows()
    if not rows:
        problems.append("docs/find-by-need.md: no rows in the Index table")
    for row in rows:
        if not row["targets"]:
            problems.append(f"Index row '{row['need'][:50]}': no backticked targets")
        for target in row["targets"]:
            if not (find_skill.ROOT / target).exists():
                problems.append(f"Index row '{row['need'][:50]}': missing target {target}")
    return problems


def check_observed(docs) -> tuple[list[str], int]:
    problems = []
    rows = find_skill.table_rows("Observed requests")
    if not rows:
        problems.append("docs/find-by-need.md: no rows in the Observed requests table")
    known = {name for name, _, _ in find_skill.skills()}
    for cells in rows:
        request, expected = cells[0], set(re.findall(r"`([^`]+)`", cells[-1]))
        if not expected or expected - known:
            problems.append(f'Observed request "{request[:50]}": expected skills missing or unknown: {sorted(expected)}')
            continue
        top = top_skills(request, docs, OBSERVED_TOP_N)
        if expected - set(top):
            problems.append(f'Observed request "{request[:50]}": expected {sorted(expected - set(top))} in top {OBSERVED_TOP_N}, got {top}')
    return problems, len(rows)


def check_probes(docs) -> tuple[list[str], str]:
    rows = [row for fixture in PROBE_FIXTURES for row in parse_rows(fixture)]
    misses = []
    for row in rows:
        expected = row["skills"][0]
        top = top_skills(row["prompt"], docs, PROBE_TOP_N)
        if expected not in top:
            misses.append(f"  {row['id']}: expected {expected}, got {top}")
    rate = (len(rows) - len(misses)) / len(rows)
    summary = f"routing probes top-{PROBE_TOP_N}: {len(rows) - len(misses)}/{len(rows)} ({rate:.0%}, floor {PROBE_FLOOR:.0%})"
    if rate < PROBE_FLOOR:
        return [f"{summary}\n" + "\n".join(misses)], summary
    return [], summary


def run_cli(*args: str) -> subprocess.CompletedProcess:
    return subprocess.run(
        [sys.executable, "-B", str(SCRIPTS / "find_skill.py"), *args],
        capture_output=True, text=True, cwd="/",  # any working directory must work
    )


def check_cli() -> list[str]:
    problems = []
    names = [name for name, _, _ in find_skill.skills()]

    listing = run_cli()
    if listing.returncode != 0 or not listing.stdout.startswith(f"{len(names)} skills."):
        problems.append(f"CLI listing: exit {listing.returncode}, starts {listing.stdout[:40]!r}")
    missing = [name for name in names if f"\n- {name}: " not in listing.stdout]
    if missing:
        problems.append(f"CLI listing: skills not listed: {missing}")

    query = run_cli("--limit", "3", "stress-test a component with worst-case data")
    lines = [line for line in query.stdout.splitlines() if line and not line.startswith((" ", "Skills for"))]
    if query.returncode != 0 or not lines or not lines[0].startswith("design-craft "):
        problems.append(f"CLI query: exit {query.returncode}, first result {lines[:1]}")
    if "3-5 concrete things to leverage" not in query.stdout:
        problems.append("CLI query: closing instruction to bring back 3-5 things is missing")

    bad_limit = run_cli("--limit", "0", "anything")
    if bad_limit.returncode != 2 or "positive integer" not in bad_limit.stderr:
        problems.append(f"CLI --limit 0: expected a usage error, got exit {bad_limit.returncode}")
    return problems


def main() -> int:
    docs = find_skill.build_corpus()
    problems = check_index()
    observed_problems, observed_count = check_observed(docs)
    probe_problems, probe_summary = check_probes(docs)
    problems += observed_problems + probe_problems + check_cli()

    for problem in problems:
        print(f"FAIL {problem}")
    if problems:
        return 1
    print(
        f"find-skill check passed: {len(find_skill.need_rows())} index row(s), "
        f"{observed_count} observed request(s), {probe_summary}, CLI ok"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())

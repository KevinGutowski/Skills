#!/usr/bin/env bash
# The one gate for this repository: every check a change has to pass before it merges.
#
#   bash scripts/check.sh
#
# CI runs this file (.github/workflows/validate.yml, job `validate`). AGENTS.md and the docs point
# here instead of keeping their own lists, because five hand-kept lists had drifted apart by 2026-12.
# Add a check here and it runs everywhere.
#
# It runs every check, prints the output of the ones that fail, ends with a short list of what
# failed, and exits 1 if anything did. A missing tool is a failure, not a skip: a check that did not
# run has not passed.
#
# Needs python3, node, and ripgrep. The Python packages it needs are pinned in
# scripts/check-requirements.txt and are installed into .venv/ when no Python here has them.
# Not run here: the `browser-tests` and `setup-commands` jobs in the same workflow, which need
# browsers or the agent CLIs, and `oldest-python`, which needs Python 3.9.

cd "$(dirname "$0")/.." || exit 1

failed=()
count=0

run() {
  local name="$1"
  shift
  count=$((count + 1))
  local log
  log="$(mktemp)"
  if "$@" >"$log" 2>&1 </dev/null; then
    echo "ok    $name"
  else
    echo "FAIL  $name"
    sed 's/^/      /' "$log" | tail -n 60
    failed+=("$name")
  fi
  rm -f "$log"
}

missing() {
  count=$((count + 1))
  echo "FAIL  $1 (not run: $2)"
  failed+=("$1 (not run: $2)")
}

# PyYAML for the validators; fontTools, numpy and pillow for the make-font tests, which skip
# themselves without them.
have_deps() { "$1" -c 'import yaml, fontTools, numpy, PIL' >/dev/null 2>&1; }

REQUIREMENTS="scripts/check-requirements.txt"

# .venv/ may have been made by `python3 -m venv` (has pip) or by uv (does not), and
# `python3 -m venv` can fail partway where ensurepip is missing, so each step has a uv fallback.
install_deps() {
  if [ ! -x .venv/bin/python ]; then
    python3 -m venv .venv ||
      { command -v uv >/dev/null 2>&1 && uv venv --allow-existing .venv; }
  fi
  [ -x .venv/bin/python ] || return 1
  .venv/bin/python -m pip install --quiet -r "$REQUIREMENTS" && return 0
  command -v uv >/dev/null 2>&1 &&
    uv pip install --quiet --python .venv/bin/python -r "$REQUIREMENTS"
}

PY=""
install_log=""
if command -v python3 >/dev/null 2>&1 && have_deps python3; then
  PY="python3"
elif [ -x .venv/bin/python ] && have_deps .venv/bin/python; then
  PY="$PWD/.venv/bin/python"
elif command -v python3 >/dev/null 2>&1; then
  echo "Python packages missing; installing the pinned versions in $REQUIREMENTS into .venv/"
  install_log="$(install_deps 2>&1)"
  if [ -x .venv/bin/python ] && have_deps .venv/bin/python; then
    PY="$PWD/.venv/bin/python"
  fi
fi

if [ -n "$PY" ]; then
  # Checks that start their own Python find the same interpreter.
  case "$PY" in */*) PATH="$(dirname "$PY"):$PATH" ;; esac
  run "validate_all (frontmatter, xrefs, reference hygiene)" "$PY" scripts/validate_all.py
  run "check_vercel_overhaul"            "$PY" scripts/check_vercel_overhaul.py
  run "check_vercel_routing_probes"      "$PY" scripts/check_vercel_routing_probes.py
  run "check_routing_probe_fixtures"     "$PY" scripts/check_routing_probe_fixtures.py
  run "check_skill_smoke_tests"          "$PY" scripts/check_skill_smoke_tests.py
  run "check_application_fixtures"       "$PY" scripts/check_application_fixtures.py
  run "check_find_skill"                 "$PY" -B scripts/check_find_skill.py
  run "check_eval_cases"                 "$PY" scripts/check_eval_cases.py
  run "unit tests: scripts"              "$PY" -B -m unittest discover -s scripts -p 'test_*.py'
  run "unit tests: superconductor"       "$PY" -B -m unittest discover -s superconductor/scripts -p 'test_*.py'
  run "unit tests: frontend-design"      "$PY" -B -m unittest discover -s frontend-design/scripts -p 'test_*.py'
  run "unit tests: make-font"            "$PY" -B -m unittest discover -s make-font/scripts -p 'test_*.py'
  if command -v node >/dev/null 2>&1; then
    run "unit tests: browser-verification" "$PY" -B -m unittest discover -s browser-verification/scripts -p 'test_*.py'
  else
    missing "unit tests: browser-verification" "node is not installed"
  fi
  if command -v rg >/dev/null 2>&1; then
    run "unit tests: interface-review"   "$PY" -B -m unittest discover -s interface-review/scripts -p 'test_*.py'
  else
    missing "unit tests: interface-review" "ripgrep is not installed"
  fi
else
  missing "python checks" "no python3 with the packages in $REQUIREMENTS, and they could not be installed into .venv/"
  [ -n "$install_log" ] && printf '%s\n' "$install_log" | sed 's/^/      /' | tail -n 20
fi

if command -v node >/dev/null 2>&1; then
  # test_check_sh.py requires each tracked */check.mjs to appear directly in a gate.
  # Check syntax here. The browser job exercises this CLI on a real MP4 via pipeline.test.mjs.
  run "showcase-ui: film checker syntax" node --check showcase-ui/scripts/check.mjs
  run "node tests: taste-canvas preflight" node --test taste-canvas/scripts/preflight.test.mjs
else
  missing "showcase-ui: film checker syntax" "node is not installed"
  missing "node tests: taste-canvas preflight" "node is not installed"
fi

# Whitespace errors in this change.
# shellcheck disable=SC2329  # called through run, below
whitespace_local() {
  # A scratch index holds the working tree, so new files are checked too and the real index is
  # left alone.
  local index status
  index="$(mktemp -u)"
  GIT_INDEX_FILE="$index" git read-tree HEAD &&
    GIT_INDEX_FILE="$index" git add -A &&
    GIT_INDEX_FILE="$index" git diff --cached --check "$1"
  status=$?
  rm -f "$index"
  return "$status"
}

if [ -n "${GITHUB_ACTIONS:-}" ]; then
  # CI checks out a commit, so nothing is uncommitted. Compare with the first parent: on a pull
  # request that is the base branch, on a push to main the commit before the merge.
  if git rev-parse -q --verify 'HEAD^1' >/dev/null 2>&1; then
    run "whitespace: this change (HEAD^1..HEAD)" git diff --check 'HEAD^1' HEAD
  else
    missing "whitespace: this change" "HEAD has no parent in this checkout; it needs fetch-depth: 2"
  fi
elif base="$(git merge-base HEAD origin/main 2>/dev/null)"; then
  run "whitespace: this branch since origin/main, uncommitted changes and new files" whitespace_local "$base"
else
  # No origin/main to compare with, so commits already made on this branch are not checked here.
  run "whitespace: uncommitted changes and new files (no origin/main)" whitespace_local HEAD
fi

echo
if [ "${#failed[@]}" -eq 0 ]; then
  echo "check.sh: all $count checks passed"
  exit 0
fi
echo "check.sh: ${#failed[@]} of $count checks failed:"
for name in "${failed[@]}"; do
  echo "  - $name"
done
exit 1

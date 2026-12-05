"""python3 -B -m unittest discover -s scripts -p 'test_*.py'"""
from __future__ import annotations

import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import check_eval_cases as cec  # noqa: E402

PROMPT = "---\ntags: [x]\nmax_turns: 10\ntimeout_seconds: 300\nallowed_tools: [Read, Write]\n---\n\nDo the thing.\n"
CASE = 'schema_version: "1.1"\nname: c\nexpected_outcome: x\n'


def grader(front: str, body: str = "The answer does the thing.") -> str:
    return f"---\n{front}\n---\n\n{body}\n"


class EvalCaseTests(unittest.TestCase):
    def make(self, graders: dict[str, str], prompt: str = PROMPT, case: str | None = CASE) -> Path:
        root = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, root, ignore_errors=True)
        d = root / "skill" / "evals" / "c"
        (d / "graders").mkdir(parents=True)
        (d / "prompt.md").write_text(prompt)
        if case is not None:
            (d / "case.yaml").write_text(case)
        for name, text in graders.items():
            (d / "graders" / name).write_text(text)
        return d

    def errors(self, **kw) -> list[str]:
        return cec.check_case(self.make(**kw))

    def test_valid_focus_values(self):
        for focus in ("trace", "last_message", "files", "mock_calls", "\n  source: file\n  path: out/index.html"):
            self.assertEqual(self.errors(graders={"01.md": grader(f"type: llm\nfocus: {focus}\nweight: 1")}), [], focus)

    def test_output_focus_is_rejected(self):
        errs = self.errors(graders={"01.md": grader("type: llm\nfocus: output\nweight: 1")})
        self.assertEqual(len(errs), 1)
        self.assertIn("'output' is not accepted", errs[0])

    def test_file_focus_must_be_exact_and_relative(self):
        self.assertTrue(self.errors(graders={"01.md": grader("type: llm\nfocus:\n  source: file")}))
        self.assertTrue(self.errors(graders={"01.md": grader("type: llm\nfocus:\n  source: file\n  path: /abs/x.html")}))
        self.assertTrue(self.errors(graders={"01.md": grader("type: llm\nfocus:\n  source: dir\n  path: x")}))
        self.assertTrue(self.errors(graders={"01.md": grader("type: regex\ntarget: output", "foo")}))

    def test_grader_types_and_keys(self):
        self.assertEqual(self.errors(graders={"01.md": grader("type: file_exists\npath: out/*.html", "")}), [])
        self.assertTrue(self.errors(graders={"01.md": grader("type: file_exists", "")}))
        self.assertTrue(self.errors(graders={"01.md": grader("type: vibes")}))
        self.assertTrue(self.errors(graders={"01.md": grader("type: llm\nfocus: trace\npath: x")}))
        self.assertTrue(self.errors(graders={"01.md": grader("type: llm", "")}))
        self.assertTrue(self.errors(graders={"01.md": grader("type: baseline\nbaseline_file: b.md", "")}))
        self.assertEqual(self.errors(graders={"01.md": grader("type: tool_used\ntool: Skill\narm: with-only", "")}), [])

    def test_case_and_prompt_shape(self):
        ok = {"01.md": grader("type: llm\nfocus: trace")}
        self.assertTrue(self.errors(graders=ok, case="schema_version: 1.1\nname: c\n"))
        self.assertEqual(self.errors(graders=ok, case=None), [])
        self.assertTrue(self.errors(graders=ok, prompt="---\nmax_turn: 5\n---\n\nhi\n"))
        self.assertTrue(self.errors(graders=ok, prompt="---\nadd_dirs: [x]\n---\n\nhi\n"))
        self.assertTrue(self.errors(graders=ok, prompt="---\ntags: [x]\n---\n\n"))
        self.assertEqual(self.errors(graders=ok, prompt="---\n---\n\nhi\n"), [])
        self.assertTrue(self.errors(graders={}))
        self.assertTrue(self.errors(graders={**ok, "02.md": "Just prose.\n"}))

    def test_values_are_left_to_the_runner(self):
        # QA repro: the runner loads `tags: [on]`; the lint does not judge value types, so it agrees
        ok = {"01.md": grader("type: llm\nfocus: trace")}
        self.assertEqual(self.errors(graders=ok, prompt="---\ntags: [on]\n---\n\nhi\n"), [])
        # QA repro: graders named `on` and `yes` load in the runner; uniqueness is left to it
        both = {"01.md": grader("type: llm\nname: on\nfocus: trace"), "02.md": grader("type: llm\nname: yes\nfocus: trace")}
        self.assertEqual(self.errors(graders=both), [])

    def test_malformed_fields_are_reported_not_crashed_on(self):
        # QA repro: `type: [llm]` in a case.yaml grader crashed the lint
        ok = {"01.md": grader("type: llm\nfocus: trace")}
        errs = self.errors(graders=ok, case='schema_version: "1.1"\nname: c\ngraders:\n  - {type: [llm], name: g, criteria: x}\n')
        self.assertEqual(len(errs), 1, errs)
        self.assertIn("is not a grader type", errs[0])
        errs = self.errors(graders=ok, prompt="---\n: : :\n---\n\nhi\n")
        self.assertTrue(errs and "could not lint" in errs[0], errs)

    def test_discovery_finds_nested_and_root_cases_and_skips_reserved_folders(self):
        root = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, root, ignore_errors=True)
        case = lambda d: (d / "graders").mkdir(parents=True) or (d / "prompt.md").write_text("hi\n")
        case(root / "a" / "evals")                       # the evals folder itself is a case
        case(root / "b" / "evals" / "group" / "deep")    # nested below a group folder
        case(root / "b" / "evals" / "results" / "old")   # skipped by the runner
        case(root / "b" / "evals" / "mocks" / "m")       # skipped by the runner
        found = [d.relative_to(root).as_posix() for d in cec.case_dirs(root)]
        self.assertEqual(found, ["a/evals", "b/evals/group/deep"])

    def test_main_exit_codes(self):
        d = self.make(graders={"01.md": grader("type: llm\nfocus: output")})
        root = d.parents[2]
        bad = subprocess.run([sys.executable, cec.__file__, str(root)], capture_output=True, text=True)
        self.assertEqual(bad.returncode, 1)
        self.assertIn("1 error(s)", bad.stdout)
        (d / "graders" / "01.md").write_text(grader("type: llm\nfocus: trace"))
        good = subprocess.run([sys.executable, cec.__file__, str(root)], capture_output=True, text=True)
        self.assertEqual(good.returncode, 0, good.stdout)


if __name__ == "__main__":
    unittest.main()

#!/usr/bin/env python3
"""Find the skill and reference file for a need, the way an installed router would.

This library is organized by method and theme, not by tool or framework name.
Grepping it for the tool you happen to be working in ("Lookbook", "Storybook",
"Figma") usually finds nothing, even when several skills cover the method you
need. This script is the cheap, thorough alternative to a keyword grep. Use it
to gather 3-5 things worth leveraging; there is always something.

    python3 scripts/find_skill.py
        Print every skill's name and description: the same listing an
        installed router sees (about 5k tokens).

    python3 scripts/find_skill.py "lessons about stateful prototypes"
        Rank skills and reference sections for a need written in plain words.
        Rows in docs/find-by-need.md bridge vocabulary the skills don't use.

Stdlib only, so it runs from a fresh clone.
"""

from __future__ import annotations

import argparse
import math
import re
import sys
from collections import Counter, defaultdict
from dataclasses import dataclass, field
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
NEED_INDEX = ROOT / "docs" / "find-by-need.md"

STOPWORDS = set(
    """
    a about above after again against all also am an and any are as at be because been before being
    below between both but by can could did do does doing done down during each else even ever every
    few for from further get got had has have having he her here hers him his how i if in into is it
    its itself just like make me might more most much must my need needs no nor not now of off on once
    only or other our out over own same she should so some such than that the their them then there
    these they this those through to too under until up us use using very want wanted wants was way we
    were what when where which while who whom why will with would you your yours some thing things
    stuff help lesson lessons skill skills repo library agent agents please something
    """.split()
)

SUFFIXES = ("ization", "ations", "ation", "ments", "ment", "ness", "ings", "ing", "ies", "ied", "ful", "ed", "es", "s")

# Field weights: a match in a skill name, need-index row, or heading says more
# than a match somewhere in running text.
W_NAME = 4.0
W_DESCRIPTION = 3.0
W_NEED = 5.0
W_HEADING = 2.5
W_TEXT = 1.0


def stem(word: str) -> str:
    for suffix in SUFFIXES:
        if word.endswith(suffix) and len(word) - len(suffix) >= 4:
            word = word[: -len(suffix)]
            break
    if word.endswith("e") and len(word) > 4:
        word = word[:-1]
    return word


def terms(text: str) -> list[str]:
    words = re.findall(r"[a-z0-9]+(?:[-'][a-z0-9]+)*", text.lower())
    out: list[str] = []
    for word in words:
        for part in [word, *word.split("-")] if "-" in word else [word]:
            part = part.replace("'", "")
            if len(part) < 2 or part in STOPWORDS:
                continue
            out.append(stem(part))
    return out


@dataclass
class Doc:
    """One searchable unit: a skill entry point or one section of a reference file."""

    skill: str
    path: str
    heading: str
    fields: dict[str, Counter] = field(default_factory=dict)
    length: int = 0


def parse_frontmatter(text: str) -> tuple[dict[str, str], str]:
    if not text.startswith("---"):
        return {}, text
    end = text.find("\n---", 3)
    if end == -1:
        return {}, text
    meta: dict[str, str] = {}
    for line in text[3:end].splitlines():
        match = re.match(r"^([A-Za-z_-]+):\s*(.*)$", line)
        if match:
            meta[match.group(1)] = match.group(2).strip().strip("\"'")
    return meta, text[end + 4 :]


def skills() -> list[tuple[str, str, Path]]:
    found = []
    for skill_md in sorted(ROOT.glob("*/SKILL.md")):
        meta, _ = parse_frontmatter(skill_md.read_text(encoding="utf-8"))
        found.append((meta.get("name", skill_md.parent.name), meta.get("description", ""), skill_md))
    return found


def split_sections(text: str) -> list[tuple[str, str]]:
    """Split Markdown into (heading, body) chunks at H1/H2 headings."""
    sections: list[tuple[str, str]] = []
    heading, lines = "", []
    in_fence = False
    for line in text.splitlines():
        if line.startswith("```"):
            in_fence = not in_fence
        if not in_fence and re.match(r"^#{1,2} ", line):
            if lines or heading:
                sections.append((heading, "\n".join(lines)))
            heading, lines = line.lstrip("#").strip(), []
        else:
            lines.append(line)
    sections.append((heading, "\n".join(lines)))
    return sections


def subheadings(text: str) -> str:
    return " ".join(m.group(1) for m in re.finditer(r"^#{3,6} (.+)$", text, re.M))


def build_corpus() -> list[Doc]:
    docs: list[Doc] = []
    for name, description, skill_md in skills():
        _, body = parse_frontmatter(skill_md.read_text(encoding="utf-8"))
        rel = skill_md.relative_to(ROOT).as_posix()
        for i, (heading, chunk) in enumerate(split_sections(body)):
            doc = Doc(skill=name, path=rel, heading=heading or name)
            doc.fields["heading"] = Counter(terms(heading + " " + subheadings(chunk)))
            doc.fields["text"] = Counter(terms(chunk))
            if i == 0:
                doc.fields["name"] = Counter(terms(name))
                doc.fields["description"] = Counter(terms(description))
            docs.append(doc)
        for ref in sorted(skill_md.parent.glob("references/**/*.md")):
            rel_ref = ref.relative_to(ROOT).as_posix()
            text = ref.read_text(encoding="utf-8", errors="replace")
            title = next((h for h, _ in split_sections(text) if h), ref.stem)
            for heading, chunk in split_sections(text):
                doc = Doc(skill=name, path=rel_ref, heading=heading or title)
                label = f"{ref.stem.replace('-', ' ')} {title} {heading}"
                doc.fields["heading"] = Counter(terms(label + " " + subheadings(chunk)))
                doc.fields["text"] = Counter(terms(chunk))
                docs.append(doc)
    for row in need_rows():
        for target in row["targets"]:
            skill = target.split("/", 1)[0]
            doc = Doc(skill=skill, path=target if target.endswith(".md") else f"{skill}/SKILL.md", heading=f"find-by-need: {row['need'].split(':')[0]}")
            doc.fields["need"] = Counter(terms(row["need"] + " " + row["aliases"]))
            docs.append(doc)
    for doc in docs:
        doc.length = sum(sum(c.values()) for c in doc.fields.values())
    return docs


def table_rows(section: str) -> list[list[str]]:
    """Body rows of the first Markdown table under `## <section>` in the need index."""
    if not NEED_INDEX.exists():
        return []
    rows: list[list[str]] = []
    in_section = header_seen = False
    for line in NEED_INDEX.read_text(encoding="utf-8").splitlines():
        if line.startswith("## "):
            if in_section:
                break
            in_section = line[3:].strip() == section
            continue
        if not in_section or not line.startswith("|"):
            continue
        if not header_seen:
            header_seen = True  # the header row
            continue
        if re.match(r"^\|[\s:|-]+\|$", line.strip()):
            continue  # the separator row
        rows.append([cell.strip() for cell in line.strip().strip("|").split("|")])
    return rows


def need_rows() -> list[dict[str, object]]:
    """Rows of the vocabulary bridge: | need | also searched as | read |."""
    return [
        {"need": cells[0], "aliases": cells[1], "targets": re.findall(r"`([^`]+)`", cells[2])}
        for cells in table_rows("Index")
        if len(cells) >= 3
    ]


WEIGHTS = {"name": W_NAME, "description": W_DESCRIPTION, "need": W_NEED, "heading": W_HEADING, "text": W_TEXT}


def search(query: str, docs: list[Doc]) -> list[tuple[float, Doc]]:
    q = list(dict.fromkeys(terms(query)))
    if not q:
        return []
    n = len(docs)
    df = Counter()
    for doc in docs:
        present = set()
        for counter in doc.fields.values():
            present.update(counter)
        df.update(t for t in q if t in present)
    avg_len = sum(d.length for d in docs) / max(n, 1)
    k1, b = 1.2, 0.75
    scored = []
    for doc in docs:
        score = 0.0
        matched = 0
        for t in q:
            tf = sum(WEIGHTS[f] * c[t] for f, c in doc.fields.items() if t in c)
            if not tf:
                continue
            matched += 1
            idf = math.log(1 + (n - df[t] + 0.5) / (df[t] + 0.5))
            score += idf * tf * (k1 + 1) / (tf + k1 * (1 - b + b * doc.length / avg_len))
        if score:
            # Favor units that cover more of the need, not one repeated word.
            scored.append((score * (matched / len(q)) ** 1.5, doc))
    scored.sort(key=lambda pair: -pair[0])
    return scored


def print_listing() -> None:
    entries = skills()
    print(f"{len(entries)} skills. Pick by the need, not by the tool name you are working in.\n")
    for name, description, _ in entries:
        print(f"- {name}: {description}")


def rank_skills(query: str, docs: list[Doc] | None = None) -> list[tuple[str, float, list[Doc]]]:
    """Rank skills for a need: (skill, score, best sections first), best skill first.

    A skill ranks by its best few sections, not its total, so a large skill
    with many weak mentions doesn't outrank one strong match.
    """
    sections: dict[str, list[tuple[float, Doc]]] = defaultdict(list)
    for score, doc in search(query, build_corpus() if docs is None else docs):
        sections[doc.skill].append((score, doc))
    ranked = [
        (skill, sum(score * weight for (score, _), weight in zip(hits, (1.0, 0.5, 0.25))), [doc for _, doc in hits])
        for skill, hits in sections.items()
    ]
    ranked.sort(key=lambda entry: -entry[1])
    return ranked


def print_results(query: str, limit: int) -> None:
    ranked = rank_skills(query)[:limit]
    if not ranked:
        print(f'No matches for "{query}".')
    else:
        top = ranked[0][1]
        print(f'Skills for "{query}" (open the SKILL.md first; it routes to the references):\n')
        for skill, total, docs in ranked:
            print(f"{skill}  [{total / top:.2f}]  {skill}/SKILL.md")
            shown = list(dict.fromkeys((doc.path, doc.heading) for doc in docs))[:3]
            for path, heading in shown:
                print(f"    {path} > {heading}")
    print(
        "\nThere is always something here worth using. Open the top SKILL.md files, follow their"
        "\nreference routing, and come back with 3-5 concrete things to leverage, each with its file"
        "\npath and how it applies. Weak results? Rephrase the need in plain words (what you want to"
        "\nlearn or do, not the tool you are using) or read the full listing (no arguments)."
    )


def positive_int(value: str) -> int:
    number = int(value) if value.lstrip("-").isdigit() else 0
    if number < 1:
        raise argparse.ArgumentTypeError(f"must be a positive integer, got {value!r}")
    return number


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("query", nargs="*", help="the need, in plain words")
    parser.add_argument("-n", "--limit", type=positive_int, default=6, help="skills to show (default 6)")
    args = parser.parse_args()
    query = " ".join(args.query).strip()
    if not query:
        print_listing()
    else:
        print_results(query, args.limit)
    return 0


if __name__ == "__main__":
    sys.exit(main())

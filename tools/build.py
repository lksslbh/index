"""Build the static directory from explicit, reviewed inputs. No collection imports."""

import argparse
from datetime import date
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

if __package__ in (None, ""):
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from tools.diagnostics import RECIPES_BY_REF
from tools.protocol import (
    ROOT,
    REG,
    PROFILES,
    HARDWARE,
    compare_scores,
    label,
    number,
    read,
    require,
    sha,
    summarize,
    validate_diagnostics,
    validate_registry,
)


def load(filename):
    return read(ROOT / filename)


def link(value, *, repository=False):
    require(label(value) and not re.search(r'[\s\\<>"\x00-\x1f]', value), "invalid public URL")
    url = urlsplit(value)
    require(
        url.scheme == "https" and url.hostname and not (url.username or url.password),
        "public evidence must use HTTPS",
    )
    if repository:
        require(
            url.netloc == "github.com"
            and re.fullmatch(r"/lksslbh/index/[\w./-]+", url.path)
            and ".." not in url.path
            and not (url.query or url.fragment),
            "invalid study evidence URL",
        )


def public_context(context, by_id, definitions):
    """Editorial observations are deliberately outside the scoring pipeline."""
    require(isinstance(context, dict) and set(context) <= set(by_id), "unknown context project")
    units = {k: pair[0] for group in definitions.values() for k, pair in group.items()}
    for key, values in context.items():
        require(isinstance(values, dict) and set(values) <= set(units), f"{key}: invalid profile field")
        for name, field in values.items():
            require(
                isinstance(field, dict) and set(field) == {"value", "as_of", "source", "scope"},
                f"document evidence and scope for {name}",
            )
            require(
                number(field["value"]) and label(field["scope"]) and len(field["scope"]) <= 320,
                f"invalid {name}",
            )
            if units[name] == "%":
                require(field["value"] <= 100, "invalid context percentage")
            if units[name] in ("lines", "files", "count"):
                require(type(field["value"]) is int, "integer required")
            require(date.fromisoformat(field["as_of"]).isoformat() == field["as_of"], "invalid date")
            link(field["source"])
    return context


def public_cohort(cohort, by_id):
    """Never trust stored scores, and never ship private observation records."""
    require(
        isinstance(cohort, dict)
        and set(cohort)
        == {
            "track",
            "environment",
            "plan",
            "evidence",
            "version",
            "entries",
            "reviewer",
            "study_size",
            "seed",
        },
        "only reviewed public summaries may be published",
    )
    track = cohort["track"]
    require(track in PROFILES and cohort["version"] == REG["version"], "unknown track or stale protocol")
    require(label(cohort["environment"]) and label(cohort["reviewer"]), "name environment and reviewer")
    require(sha(cohort["plan"]), "invalid plan digest")
    link(cohort["evidence"], repository=True)
    p, entries = PROFILES[track], cohort["entries"]
    require(isinstance(entries, dict) and len(entries) >= 2, "need paired results")
    n = cohort["study_size"]
    require(type(n) is int and n >= 6 and n % len(entries) == 0, "unbalanced study")
    require(type(cohort["seed"]) is int, "missing registered seed")
    public, totals = {}, {}
    for key, entry in entries.items():
        require(key in by_id and track in by_id[key]["tabs"], "invalid project")
        require(
            set(entry) == {"version", "blocks", "diagnostics"} and label(entry["version"]),
            f"{key}: invalid entry",
        )
        require(len(entry["blocks"]) == n, "unbalanced or partial publication")
        summary, scores = summarize(p, entry["blocks"])
        if not summary["failed"]:
            totals[key] = scores
        validate_diagnostics(track, entry["diagnostics"], aggregate=True)
        public[key] = dict(summary, version=entry["version"], diagnostics=entry["diagnostics"])
    return dict(cohort, entries=public, pairs=compare_scores(totals, cohort["seed"]))


def snapshot():
    validate_registry()
    roster = load("data/roster.json")
    by_id, icons, colors = {}, set(), {}
    for entry in roster["tools"]:
        key = entry["id"]
        require(key not in by_id and re.fullmatch("[a-z0-9-]+", key), key)
        require(
            set(entry)
            == {"id", "repo", "tabs", "stars", "name", "language", "stack", "created", "license", "icon"},
            "unknown project property",
        )
        require(re.fullmatch(r"[\w.-]+/[\w.-]+", entry["repo"]), "invalid project path")
        require(entry["tabs"] and set(entry["tabs"]) <= set(PROFILES), key)
        require(type(entry["stars"]) is int and entry["stars"] >= 0, "invalid stars")
        require(re.fullmatch("[a-z0-9]+", entry["icon"]), key)
        path = ROOT / "docs/assets" / (entry["icon"] + ".svg")
        if path.is_file():
            icons.add(entry["icon"])
            fills = re.findall(r'fill="(#[0-9a-fA-F]{6})"', path.read_text(encoding="utf-8"))
            if fills:
                colors[entry["icon"]] = max(fills, key=fills.count).lower()
        by_id[key] = entry
    require(all(any(k in e["tabs"] for e in by_id.values()) for k in PROFILES), "empty sheet")
    source = load("data/results.json")
    require(isinstance(source, list), "expected a list of cohorts")
    results = [public_cohort(cohort, by_id) for cohort in source]
    require(len({c["track"] for c in results}) == len(results), "publish one matched study per sheet")
    definitions = load("tools/references/context.json")
    values = load("data/context.json") if (ROOT / "data/context.json").is_file() else {}
    context = public_context(values, by_id, definitions)
    return dict(
        **roster,
        **REG,
        hardware=HARDWARE,
        recipes=RECIPES_BY_REF,
        contextFields=definitions,
        context=context,
        results=results,
        icons=sorted(icons),
        colors=colors,
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    data = snapshot()
    contents = (
        "window.KRATE_INDEX = "
        + json.dumps(data, ensure_ascii=True, allow_nan=False, separators=(",", ":")).replace("<", "\\u003c")
        + ";\n"
    )
    dest = ROOT / "docs/snapshot.js"
    if args.check:
        require(dest.read_text(encoding="utf-8") == contents, "rebuild docs/snapshot.js")
    else:
        dest.write_text(contents, encoding="utf-8", newline="\n")
    print(f"{len(data['tools'])} candidates, {len(data['profiles'])} sheets, {len(data['results'])} cohorts")

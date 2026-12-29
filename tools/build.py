"""Build the public snapshot. No network, benchmark execution or report discovery."""
import argparse
import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(filename):
    return json.loads((ROOT / filename).read_text(encoding="utf-8"))


def check(ok, reason):
    if not ok:
        raise ValueError(reason)


# Optional evidence supplements the published index without changing its weights.
TASKS = ("extend", "repair", "upgrade", "refactor")
GATES = {"acceptance", "regressions", "detects_fault", "rebuild"}


def check_supplements(entry):
    if "maintenance" in entry:
        records = entry["maintenance"]
        expected = {f"{task}-{i}" for task in TASKS for i in range(1, 7)}
        check(isinstance(records, dict) and set(records) == expected, "incomplete maintenance suite")
        for case, row in records.items():
            check(isinstance(row, dict) and set(row) == GATES | {"evidence"} and
                  all(type(row[k]) is bool for k in GATES), "invalid maintenance gates")
            check(isinstance(row["evidence"], str) and
                  re.fullmatch(r"[a-zA-Z0-9_-]{1,100}", row["evidence"]), "invalid evidence anchor")
        check(len({r["evidence"] for r in records.values()}) == len(records), "duplicate evidence anchor")
    if "memory" in entry:
        memory = entry["memory"]
        check(isinstance(memory, dict) and set(memory) == {"median_rss_mib", "peak_rss_mib"} and
              all(type(v) in (float, int) and math.isfinite(v) and v >= 0 for v in memory.values()),
              "invalid memory summary")
        peak = memory["peak_rss_mib"]
        check(memory["median_rss_mib"] <= peak == entry["metrics"].get("peak_rss_mib", peak),
              "inconsistent memory summary")


def snapshot():
    roster = load("data/roster.json")
    rules = load("tools/references/profiles.json")
    catalog = load("tools/references/catalog.json")
    profiles = rules["profiles"]
    by_id = {}
    icons = []
    colors = {}
    for entry in roster["tools"]:
        key = entry["id"]
        check(key not in by_id and re.fullmatch("[a-z0-9-]+", key), key)
        check(re.fullmatch(r"[\w.-]+/[\w.-]+", entry["repo"]), "invalid project path")
        check(entry["tabs"] and set(entry["tabs"]) <= set(profiles), key)
        check(type(entry["stars"]) is int and entry["stars"] >= 0, "invalid stars")
        check(re.fullmatch("[a-z0-9]+", entry["icon"]), key)
        if (ROOT / "docs/assets" / (entry["icon"] + ".svg")).is_file():
            icons.append(entry["icon"])
            svg = (ROOT / "docs/assets" / (entry["icon"] + ".svg")).read_text(encoding="utf-8")
            fills = re.findall(r'fill="(#[0-9a-fA-F]{6})"', svg)
            if fills:
                colors[entry["icon"]] = max(fills, key=fills.count).lower()
        by_id[key] = entry
    check(all(any(k in e["tabs"] for e in by_id.values()) for k in profiles), "empty sheet")
    results = load("data/results.json")
    seen = set()
    for cohort in results:
        check(set(cohort) == {"track", "environment", "plan", "evidence", "version", "entries"},
              "only reviewed public summaries may be published")
        track = cohort["track"]
        check(track in profiles and track not in seen, "one selected cohort per sheet")
        seen.add(track)
        check(cohort["version"] == rules["version"] and cohort["environment"].strip(), track)
        check(re.fullmatch("[a-f0-9]{64}", cohort["plan"]), "invalid plan digest")
        check(re.fullmatch(r"https://github\.com/lksslbh/index/[\w./-]+", cohort["evidence"]), "invalid evidence")
        check(len(cohort["entries"]) >= 2, "need paired results")
        metrics = {m["name"] for group in profiles[track]["metrics"].values() for m in group}
        for key, entry in cohort["entries"].items():
            check(key in by_id and track in by_id[key]["tabs"], key)
            check(set(entry) - {"maintenance", "memory"} == {"version", "metrics", "axes", "failed", "index"}, "unexpected fields")
            check(entry["version"].strip() and set(entry["metrics"]) == metrics, key)
            check_supplements(entry)
            check(set(entry["axes"]) == set(rules["weights"]), key)
            for x in [*entry["axes"].values(), *entry["metrics"].values()]:
                check(type(x) in (int, float) and math.isfinite(x) and x >= 0, "invalid value")
            check(max(entry["axes"].values()) <= 100, "out of range")
            check(type(entry["failed"]) is list and set(entry["failed"]) <= set(profiles[track]["required"]), key)
            if entry["failed"]:
                check(entry["index"] is None, "failed gate cannot earn points")
            else:
                score = sum(entry["axes"][k]*w for k, w in rules["weights"].items())/100
                check(type(entry["index"]) in (float, int) and 0 <= entry["index"] <= 100 and
                      abs(entry["index"]-score) < .0051, "inconsistent index")
    return dict(**roster, **rules, catalog=catalog, results=results, icons=sorted(set(icons)), colors=colors)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    data = snapshot()
    contents = "window.KRATE_INDEX = " + json.dumps(data, ensure_ascii=True, allow_nan=False,
                                                  separators=(",", ":")).replace("<", "\\u003c") + ";\n"
    dest = ROOT / "docs/snapshot.js"
    if args.check:
        check(dest.read_text(encoding="utf-8") == contents, "rebuild docs/snapshot.js")
    else:
        dest.write_text(contents, encoding="utf-8", newline="\n")
    print(f'{len(data["tools"])} candidates, {len(data["profiles"])} sheets, {len(data["results"])} cohorts')

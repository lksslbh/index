"""Offline Web Analysis. Python 3.10 or later."""
import argparse
import hashlib
import html
import itertools
import json
import math
from pathlib import Path
import random
import re
from statistics import mean, median


def unique(pairs):
    result = dict(pairs)
    if len(result) != len(pairs):
        raise ValueError("duplicate JSON key")
    return result


def read(path):
    return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique)


def write(path, obj):
    with path.open("x", encoding="utf-8") as f:
        json.dump(obj, f, indent=2, ensure_ascii=False, allow_nan=False)
        f.write("\n")


def digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True, allow_nan=False,
                                     separators=(",", ":")).encode()).hexdigest()


def require(condition, message):
    if not condition:
        raise ValueError(message)


def fingerprint(base, path):
    p = Path(path)
    dest = (base / p).resolve()
    require(not p.is_absolute() and dest.is_relative_to(base.resolve()) and
            dest.is_file() and dest.stat().st_size, f"missing or unsafe evidence file {path}")
    h = hashlib.sha256()
    with dest.open("rb") as f:
        for data in iter(lambda: f.read(65536), b""):
            h.update(data)
    return h.hexdigest()


REF = Path(__file__).resolve().parents[1] / "references"
REG = read(REF / "profiles.json")
CAT = read(REF / "catalog.json")
IDENTITY = ("id", "version", "toolchain", "artifact_sha256")
SCOPE = ("workload", "oracle", "hardware", "os_arch", "power", "mode",
         "cache", "network", "limits", "tuning_budget", "clock", "sponsor",
         "exclusions", "reviewer", "snapshot_utc")
FILES = ("fixture", "harness", "protocol")
STATUSES = ("unknown", "unsupported", "inapplicable", "blocked", "measured")


def rules_digest():
    return digest([REG, CAT, (REF / "methodology.md").read_text(encoding="utf-8"),
                   Path(__file__).read_text(encoding="utf-8")])


def fields(profile):
    return {group + "." + name: spec for group, family in CAT.items()
            if profile == "catalog" or profile in family["tracks"] or "*" in family["tracks"]
            for name, spec in family["fields"].items()}


def draft(track):
    return dict(profile=track, blocks=0 if track == "catalog" else 6, seed=421, synthetic=False,
                scope=dict.fromkeys(SCOPE, ""), inputs=dict.fromkeys(FILES, ""),
                entrants=[dict.fromkeys(IDENTITY, "") for _ in range(2)])


def label(v):
    return isinstance(v, str) and bool(v.strip()) and v.strip() == v


def design(plan):
    t = plan["profile"]
    require((t in REG["profiles"] or t == "catalog") and set(plan) == set(draft(t)), "bad draft structure")
    require(type(plan["seed"]) is int and type(plan["synthetic"]) is bool, "invalid seed or label")
    for obj, keys in [(plan["scope"], SCOPE), (plan["inputs"], FILES)]:
        require(set(obj) == set(keys) and all(map(label, obj.values())), "fill scope and input filenames")
    ids = []
    for item in plan["entrants"]:
        require(set(item) == set(IDENTITY) and all(map(label, item.values()))
                and re.fullmatch("[0-9a-f]{64}", item["artifact_sha256"]), "invalid entrant or hash")
        ids.append(item["id"])
    n, blocks = len(ids), plan["blocks"]
    require(n >= 2 and len({i.casefold() for i in ids}) == n, "need distinct entrants")
    if t == "catalog":
        require(type(blocks) is int and blocks == 0, "unscored catalogue requires zero blocks")
        return []
    require(type(blocks) is int and blocks >= 6 and blocks % n == 0,
            "need at least six blocks in multiples of entrant count")
    rng = random.Random(plan["seed"])
    order = []
    for _ in range(blocks // n):
        rotation = ids.copy()
        rng.shuffle(rotation)
        for offset in range(n):
            order.append(rotation[offset:] + rotation[:offset])
    return order


def measures(profile):
    return [m for axis in profile["metrics"].values() for m in axis]


TASK_IDS = tuple(f"{family}-{i}" for family in ("extend", "repair", "upgrade", "refactor")
                 for i in range(1, 7))
GATES = ("acceptance", "regressions", "detects_fault", "rebuild")


def maintenance_score(records):
    require(set(records) == set(TASK_IDS), "need all 24 maintenance cases")
    for row in records.values():
        require(isinstance(row, dict) and set(row) == {*GATES, "evidence"} and
                all(type(row[k]) is bool for k in GATES), "invalid maintenance result")
    return 100 * mean(all(row[k] for k in GATES) for row in records.values())


def template(bundle):
    plan = bundle["plan"]
    p = REG["profiles"].get(plan["profile"], {"required": [], "checks": {}})
    keys = p["required"] + sum(p["checks"].values(), [])
    rows = [dict(block=b, position=j, id=i, evidence="", checks=dict.fromkeys(keys),
                 metrics=dict.fromkeys(m["name"] for m in measures(p)))
            for b, group in enumerate(bundle["order"], 1)
            for j, i in enumerate(group, 1)]
    maintenance = {e["id"]: {task: dict.fromkeys((*GATES, "evidence")) for task in TASK_IDS}
                   for e in plan["entrants"]} if rows else {}
    return dict(plan_sha256=digest(bundle), rows=rows, maintenance=maintenance,
                catalog={i: {k: dict(status="unknown", value=None, evidence="")
                             for k in fields(plan["profile"])} for i in (e["id"] for e in plan["entrants"])})


def freeze(path, dest):
    plan = read(path)
    order = design(plan)
    inputs = {k: fingerprint(path.parent, v) for k, v in plan["inputs"].items()}
    bundle = dict(plan=plan, order=order, inputs_sha256=inputs, version=REG["version"],
                  rules_sha256=rules_digest())
    dest.mkdir()
    write(dest / "plan.json", bundle)
    write(dest / "observations.json", template(bundle))
    return digest(bundle)


def number(x):
    return type(x) in (int, float) and math.isfinite(x) and x >= 0


def validate_cell(cell, unit, evidence):
    status, v, source = cell["status"], cell["value"], cell["evidence"]
    require(set(cell) == {"status", "value", "evidence"} and status in STATUSES, "invalid field status")
    if status == "unknown":
        require(source == "" and v is None, "unknown must be blank")
        return
    evidence(source)
    if status != "measured":
        require(v is None, "unmeasured field has a value")
    elif unit == "text":
        require(label(v), "expected text")
    elif unit == "date":
        from datetime import date
        date.fromisoformat(v)
    elif unit == "bool":
        require(type(v) is bool, "expected boolean")
    else:
        require(number(v) and (unit != "%" or v <= 100), f"bad {unit} value")
        if unit in ("count", "files", "tokens", "lines"):
            require(type(v) is int, "expected integer")


def validate(base, pin):
    bundle, data = read(base / "plan.json"), read(base / "observations.json")
    require(pin == digest(bundle) == data["plan_sha256"], "plan digest mismatch")
    plan = bundle["plan"]
    require(bundle["rules_sha256"] == rules_digest(),
            "scoring rules changed")
    require(design(plan) == bundle["order"], "invalid schedule")
    expected = template(bundle)
    require(set(expected) == set(data) and len(expected["rows"]) == len(data["rows"]),
            "missing or extra observations")
    proofs = {}

    def evidence(path):
        require(label(path), "supply evidence")
        if path not in proofs:
            proofs[path] = fingerprint(base, path)

    require(set(data["maintenance"]) == set(expected["maintenance"]), "missing maintenance set")
    for records in data["maintenance"].values():
        maintenance_score(records)
        for record in records.values():
            evidence(record["evidence"])
    for row, spec in zip(data["rows"], expected["rows"]):
        require(set(row) == set(spec) and type(row["block"]) is int and type(row["position"]) is int
                and all(row[k] == spec[k] for k in ("id", "position", "block")), "wrong schedule")
        evidence(row["evidence"])
        where = f'{row["id"]}, block {row["block"]}'
        for group in ("checks", "metrics"):
            mismatch = set(row[group]) ^ set(spec[group])
            require(not mismatch, f"{where}: unexpected or missing {group} {sorted(mismatch)}")
        for k, x in row["checks"].items():
            require(type(x) is bool, f"{where}: missing or invalid check {k}")
        for k, x in row["metrics"].items():
            require(number(x) and (x > 0 or k in ("loaded_js_kib", "valid_rps")),
                    f"{where}: missing or invalid measurement {k}")
        require(row["metrics"]["median_rss_mib"] <= row["metrics"]["peak_rss_mib"],
                f"{where}: median memory exceeds peak")
        if plan["profile"] == "server" and row["metrics"]["valid_rps"] == 0:
            require(not row["checks"]["payload-equivalence"], f"{where}: no verified responses")
    require(set(data["catalog"]) == set(expected["catalog"]), "missing entrant")
    registry = fields(plan["profile"])
    for i, cells in data["catalog"].items():
        require(set(cells) == set(registry), "catalog mismatch")
        for k, cell in cells.items():
            try:
                validate_cell(cell, registry[k][0], evidence)
            except (ValueError, TypeError, KeyError) as exc:
                raise ValueError(f"{i}, {k}: {exc}") from exc
    return bundle, data, proofs


def points(metric, x):
    return min(100, max(0, 100 * (x - metric["worst"]) / (metric["best"] - metric["worst"])))


def axes(p, row):
    # Give each functionality group equal influence regardless of its number of checks.
    groups = [mean(row["checks"][test] for test in group)
              for group in p["checks"].values()]
    scores = {"functionality": 100 * mean(groups)}
    for k, group in p["metrics"].items():
        scores[k] = mean(points(m, row["metrics"][m["name"]]) for m in group)
    return scores


def interval(deltas, seed):
    rng = random.Random(seed)
    samples = sorted(mean(rng.choices(deltas, k=len(deltas))) for _ in range(2000))
    return [samples[49], samples[1949]]


def coverage(cells):
    return {s: sum(c["status"] == s for c in cells.values()) for s in STATUSES}


def calculate(bundle, data):
    plan = bundle["plan"]
    if plan["profile"] == "catalog":
        return {i: {"coverage": coverage(cells)} for i, cells in data["catalog"].items()}, []
    p = REG["profiles"][plan["profile"]]
    results, comparisons, totals = {}, [], {}
    for entry in plan["entrants"]:
        i = entry["id"]
        rows = [x for x in data["rows"] if x["id"] == i]
        failed = sorted({k for k in p["required"] for row in rows if not row["checks"][k]})
        # One matched maintenance suite per implementation, never per timing repetition.
        quality = maintenance_score(data["maintenance"][i])
        scores = [dict(axes(p, row), quality=quality) for row in rows]
        avg = {k: mean(s[k] for s in scores) for k in p["weights"]}
        series = [sum(s[k] * w for k, w in p["weights"].items()) / 100 for s in scores]
        if not failed:
            totals[i] = series
        cells = data["catalog"][i]
        results[i] = dict(failed=failed, axes=avg, index=None if failed else mean(series),
                          equal_weights=None if failed else mean(avg.values()),
                          checks={k: sum(row["checks"][k] for row in rows) for k in rows[0]["checks"]},
                          metrics={k: median(row["metrics"][k] for row in rows) for k in rows[0]["metrics"]},
                          coverage=coverage(cells))
    for a, b in itertools.combinations(totals, 2):
        diff = [x - y for x, y in zip(totals[a], totals[b])]
        low, high = interval(diff, plan["seed"])
        verdict = ("above +2" if low > 2 else "below −2" if high < -2 else
                   "within ±2" if low >= -2 and high <= 2 else "unresolved")
        comparisons.append(dict(a=a, b=b, delta=mean(diff), low=low, high=high, verdict=verdict))
    return results, comparisons

STYLE = """
*{box-sizing:border-box}body{margin:0;background:#101c22;color:#edf5f0;font:15px/1.5 system-ui}
main{max-width:1540px;margin:auto;padding:4vw}h1{font-size:clamp(30px,5vw,60px);line-height:1.1;letter-spacing:-.04em;margin:16px 0}
h2{margin-top:36px}b,summary{color:#86e3be}p,small{color:#b0c6cd}strong{color:#fed18a}
section{overflow:auto;border:1px solid #34505b;border-radius:11px;margin:14px 0;max-height:65vh}
table{border-spacing:0;min-width:100%;font-variant-numeric:tabular-nums}
th,td{text-align:left;padding:11px 12px;min-width:86px;max-width:380px;overflow-wrap:anywhere;border-bottom:1px solid #30434c}
th,td:first-child{position:sticky;background:#192d36}th{top:0;z-index:2;cursor:pointer;white-space:normal}td:first-child,th:first-child{left:0;font-weight:600}th:first-child{z-index:3}
td:first-child{min-width:120px}tr:hover td{background:#233c46}input,select{margin:6px 8px 6px 0;max-width:100%;padding:10px;border:1px solid #65818c;border-radius:6px;background:#152831;color:inherit}
summary{cursor:pointer}code{overflow-wrap:anywhere}meter{width:86px;display:block;accent-color:#80e4c0}
"""
JS = """
const filter=()=>{const q=document.querySelector('input').value.toLowerCase(), g=document.querySelector('select').value;
for(const r of document.querySelectorAll('#atlas tbody tr')){
 r.hidden=(g&&r.cells[1].textContent!==g)||!r.textContent.toLowerCase().includes(q)}};
document.querySelector('input').oninput=filter;
document.querySelector('select').onchange=filter;
for(const th of document.querySelectorAll('th')){
 th.tabIndex=0;
 th.onclick=()=>{const body=th.closest('table').tBodies[0],c=th.cellIndex;
 const dir=th.dataset.dir==='1'?-1:1;th.dataset.dir=String(dir);
 const val=r=>r.cells[c].textContent.trim();
 const cmp=(a,b)=>Number.isFinite(+a)&&Number.isFinite(+b)?(+a)-(+b):a.localeCompare(b,undefined,{numeric:true});
 [...body.rows].sort((a,b)=>dir*cmp(val(a),val(b))).forEach(r=>body.append(r))};
 th.onkeydown=e=>{if(e.key==='Enter')th.click()}
}
"""


def esc(s):
    return html.escape(str(s))


def fmt(x):
    return "Ineligible" if x is None else f"{x:.2f}" if type(x) is float else esc(x)


def table(headers, rows, name=""):
    return (f'<section id="{name}"><table><thead><tr>' +
            "".join(f"<th>{esc(h)} ↕</th>" for h in headers) + "</tr></thead><tbody>" +
            "".join("<tr>" + "".join(f"<td>{cell}</td>" for cell in row) + "</tr>" for row in rows)
            + "</tbody></table></section>")


def page(report):
    plan, data = report["bundle"]["plan"], report["observations"]
    t, n = plan["profile"], plan["blocks"]
    p, results = REG["profiles"].get(t, {"title": "Framework catalogue"}), report["results"]
    mode = f"{n} paired blocks" if n else "Unscored · all fields"
    ids = list(results)
    label = "SYNTHETIC DEMO · No product measurements" if plan["synthetic"] else "PRIVATE · Review evidence before use"
    out = ['<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
           f'<title>{label} · Web Analysis</title><style>{STYLE}</style><main>',
           f'<strong>{label}</strong><h1>{esc(p["title"])}</h1>',
           f'<b>Web Analysis · experimental {REG["version"]} · {mode} · {esc(plan["scope"]["os_arch"])}</b>',
           f'<p>{esc(plan["scope"]["workload"])} · {esc(plan["scope"]["mode"])}</p>',
           '<p>Sort a column by selecting its heading. Scroll tables horizontally for more detail.</p>']
    if n:
        out.append("<p>Fixed provisional anchors. Core failures exclude an entrant. Equal weights show sensitivity. No cross-workload ranking.</p>")
        names = {"functionality": "Test pass rate", "quality": "Code quality", "speed": "Speed",
                 "memory": "Memory", "resources": "Other resources"}
        headers = ["Entrant", "Index", "Equal weights"] + [f"{names[k]} {w}%" for k, w in p["weights"].items()]
        rows = []
        for e in plan["entrants"]:
            i = e["id"]
            r = results[i]
            total = fmt(r["index"])
            if not r["failed"]:
                total = f'<b>{total}</b><meter value="{r["index"]}" max="100"></meter>'
            rows.append([esc(i), total, fmt(r["equal_weights"]), *[fmt(r["axes"][k]) for k in p["weights"]],
                         esc(", ".join(r["failed"]) or "Passed"), esc(e["version"])])
        out.append(table(headers + ["Required checks", "Version"], rows))
        out.append("<p>Speed and Memory average all normalized readings in their groups. "
                   "Higher scores are better. Maintenance is fixed across blocks. "
                   "Paired intervals capture block variation only.</p>")
        out.append("<h2>Paired differences</h2><p>First minus second in points. Descriptive 95% block bootstrap, practical margin ±2. Small samples and multiple comparisons limit inference.</p>")
        out.append(table(["First", "Second", "Mean", "Low", "High", "Range"],
                         [[fmt(x) for x in c.values()] for c in report["pairs"]]) if report["pairs"] else "<p>No eligible pair.</p>")
        out.append(f'<h2>Workload</h2><p>{esc(p["protocol"])}</p><p>Block medians in original units. Best and worst are scoring anchors.</p>')
        out.append(table(["Metric", "Best", "Worst", *ids],
                         [[esc(m["name"]), fmt(m["best"]), fmt(m["worst"]),
                           *[esc(r["metrics"][m["name"]]) for r in results.values()]] for m in measures(p)]))
        out.append("<details><summary>Checks passed by block</summary>" +
                   table(["Check", "Group", *ids], [[esc(k), group, *[f'{r["checks"][k]} / {n}' for r in results.values()]]
                         for group, items in {"Required": p["required"], **p["checks"]}.items() for k in items]) + "</details>")
    else:
        out.append(table(["Entrant", "Version", "Toolchain"], [[esc(e[k]) for k in IDENTITY[:3]] for e in plan["entrants"]]))
    if any(r["coverage"]["unknown"] + r["coverage"]["blocked"] for r in results.values()):
        out.append("<p><strong>Partial catalogue</strong> · Some dimensions remain unmeasured.</p>")
    out.append("<h2>Measurement explorer</h2><p>These fields provide context and do not add points. Unknown values stay visible. Each entrant has its own evidence record in report.json.</p>")
    out.append(table(["Entrant", *STATUSES], [[esc(i), *r["coverage"].values()] for i, r in results.items()]))
    fs = fields(t)
    groups = sorted({k.split(".")[0] for k in fs})
    out.append('<input type="search" placeholder="Search measurements" aria-label="Filter measurements"><select aria-label="Category"><option value="">All categories</option>' +
               "".join(f'<option>{esc(g)}</option>' for g in groups) + "</select>")
    rows = []
    for key, (unit, definition) in fs.items():
        g, field = key.split(".")
        cells = [data["catalog"][i][key] for i in ids]
        values = [esc(c["value"]) if c["status"] == "measured" else f'<small>{esc(c["status"])}</small>' for c in cells]
        rows.append([esc(field.replace("_", " ")), esc(g), esc(unit), *values, esc(definition)])
    out.append(table(["Measurement", "Category", "Unit", *ids, "Definition"], rows, "atlas"))
    out.append("<h2>Conditions</h2>" + table(["Variable", "Frozen value"], [[esc(k), esc(v)] for k, v in plan["scope"].items()]))
    out.append('<p>Plan SHA-256 <code>' + esc(data["plan_sha256"]) + '</code></p>')
    out.append(f'<strong>{label}</strong></main><script>{JS}</script></html>')
    return "".join(out)


def score(base, pin, dest):
    bundle, data, proofs = validate(base, pin)
    results, pairs = calculate(bundle, data)
    report = dict(bundle=bundle, observations=data, evidence_sha256=proofs, results=results, pairs=pairs)
    markup = page(report)
    dest.mkdir()
    write(dest / "report.json", report)
    (dest / "report.html").write_text(markup, encoding="utf-8")
    return report


def demo(dest, track="web"):
    dest.mkdir()
    d = draft(track)
    d.update(synthetic=True, scope=dict.fromkeys(SCOPE, "Simulated · illustration only"),
             inputs=dict.fromkeys(FILES, "synthetic.txt"),
             entrants=[dict(id=f"Fixture {i}", version="example", toolchain="simulated",
                            artifact_sha256=digest(i)) for i in "ABC"])
    (dest / "synthetic.txt").write_text("Fabricated test data only", encoding="utf-8")
    d["scope"].update(os_arch="Simulated machine", mode="Balanced trial",
                      workload=REG["profiles"][track]["protocol"].split(". ")[0] if track in REG["profiles"] else "All measurement categories")
    write(dest / "draft.json", d)
    base = dest / "run"
    pin = freeze(dest / "draft.json", base)
    path = base / "observations.json"
    data = read(path)
    p = REG["profiles"].get(track)
    (base / "example.txt").write_text("Synthetic values only", encoding="utf-8")
    for row in data["rows"]:
        i = "ABC".index(row["id"][-1])
        row["evidence"] = "example.txt"
        row["checks"] = dict.fromkeys(row["checks"], True)
        if i == 1:
            for group in p["checks"].values():
                row["checks"][group[-1]] = False
        if i == 2:
            row["checks"][p["required"][0]] = False
        for k, group in p["metrics"].items():
            fraction = ([.8, .45, .9] if k != "speed" else [.48, .85, .92])[i] + row["block"] * .004 * (i+1)
            for m in group:
                value = m["worst"] + (m["best"] - m["worst"]) * fraction
                row["metrics"][m["name"]] = round(value, 4)
    for records in data["maintenance"].values():
        for case in records.values():
            case.update(dict.fromkeys(GATES, True), evidence="example.txt")
    for entrant, cells in data["catalog"].items():
        i = "ABC".index(entrant[-1])
        for key, value in [("Project.language", "Example"), ("Resources.peak_ram", 75+i*15),
                           ("Outcomes.cases", 20), ("Outcomes.passed", [20, 17, 12][i])]:
            cells[key].update(status="measured", value=value, evidence="example.txt")
    path.write_text(json.dumps(data, indent=2), encoding="utf-8")
    return score(base, pin, dest / "report")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="action", required=True)
    ex = sub.add_parser("demo")
    ex.add_argument("dest", type=Path)
    ex.add_argument("--profile", choices=[*REG["profiles"], "catalog"], default="web")
    init = sub.add_parser("init")
    init.add_argument("profile", choices=[*REG["profiles"], "catalog"])
    init.add_argument("draft", type=Path)
    lock = sub.add_parser("freeze")
    lock.add_argument("draft", type=Path)
    lock.add_argument("dest", type=Path)
    run = sub.add_parser("score")
    run.add_argument("base", type=Path)
    run.add_argument("--plan-sha256", required=True)
    run.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    try:
        if args.action == "demo":
            demo(args.dest, args.profile)
            print("Synthetic example", args.dest / "report/report.html")
        elif args.action == "init":
            write(args.draft, draft(args.profile))
        elif args.action == "freeze":
            print(freeze(args.draft, args.dest))
        else:
            score(args.base, args.plan_sha256, args.out)
            print(args.out / "report.html")
    except (OSError, ValueError, KeyError, TypeError, AttributeError, OverflowError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()

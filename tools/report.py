"""Private HTML reports. Values from evidence must be escaped before rendering."""

import html

from tools.protocol import PROFILES, REG, measures
from tools.study import STATUSES, calculate, fields, private_target, validate, write


STYLE = """
*{box-sizing:border-box}body{margin:0;background:#101c22;color:#edf5f0;font:15px/1.5 system-ui}
main{max-width:1540px;margin:auto;padding:4vw}h1{font-size:clamp(30px,5vw,60px);line-height:1.1;letter-spacing:-.04em;margin:16px 0}
h2{margin-top:36px}b,summary{color:#86e3be}p,small{color:#b0c6cd}strong{color:#fed18a}
section{overflow:auto;border:1px solid #34505b;border-radius:11px;margin:14px 0;max-height:65vh}
table{border-spacing:0;min-width:100%;font-variant-numeric:tabular-nums}
th,td{text-align:left;padding:11px 12px;min-width:86px;max-width:380px;overflow-wrap:anywhere;border-bottom:1px solid #30434c}
th,td:first-child{position:sticky;background:#192d36}th{top:0;z-index:2;cursor:pointer;white-space:normal}td:first-child,th:first-child{left:0;font-weight:600}th:first-child{z-index:3}
td:first-child{min-width:120px}tr:hover td{background:#233c46}input,select{margin:6px 8px 6px 0;max-width:100%;padding:10px;border:1px solid #65818c;border-radius:6px;background:#152831;color:inherit}
summary{cursor:pointer}code{overflow-wrap:anywhere}button{font:inherit;cursor:pointer;border:none;background:transparent;color:inherit;padding:0;text-align:left}
"""
JS = """
const filter=()=>{const q=document.querySelector('input').value.toLowerCase(), g=document.querySelector('select').value;
for(const r of document.querySelectorAll('#atlas tbody tr')){
 r.hidden=(g&&r.cells[1].textContent!==g)||!r.textContent.toLowerCase().includes(q)}};
if(document.querySelector('input'))document.querySelector('input').oninput=filter;
if(document.querySelector('select'))document.querySelector('select').onchange=filter;
for(const th of document.querySelectorAll('th')){
 th.querySelector("button").onclick=()=>{const body=th.closest('table').tBodies[0],c=th.cellIndex;
 const dir=th.dataset.dir==='1'?-1:1;th.dataset.dir=String(dir);
 for(const other of th.parentElement.cells)other.removeAttribute('aria-sort');
 th.setAttribute('aria-sort',dir===1?'ascending':'descending');
 const val=r=>r.cells[c].textContent.trim();
 const cmp=(a,b)=>Number.isFinite(+a)&&Number.isFinite(+b)?(+a)-(+b):a.localeCompare(b,undefined,{numeric:true});
 [...body.rows].sort((a,b)=>dir*cmp(val(a),val(b))).forEach(r=>body.append(r))};
}
"""


def esc(s):
    return html.escape(str(s))


def fmt(x):
    if x is None:
        return "Ineligible"
    return f"{x:.5g}" if type(x) is float else esc(x)


def table(headers, rows, name=""):
    unique_id = f'id="{name}"' if name else ""
    return (
        f'<section {unique_id} tabindex="0" aria-label="{esc(headers[0])} and {esc(headers[1])}"><table><thead><tr>'
        + "".join(
            f'<th scope="col"><button type="button">{esc(h)} <span aria-hidden="true">↕</span></button></th>'
            for h in headers
        )
        + "</tr></thead><tbody>"
        + "".join("<tr>" + "".join(f"<td>{cell}</td>" for cell in row) + "</tr>" for row in rows)
        + "</tbody></table></section>"
    )


def page(report):
    plan, data = report["bundle"]["plan"], report["observations"]
    track, n = plan["profile"], plan["blocks"]
    p, results = PROFILES.get(track, {"title": "Framework catalogue"}), report["results"]
    mode = f"{n} paired blocks" if n else "Unscored · all fields"
    ids = list(results)
    out = [
        '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
        f"<title>Private · Web Analysis</title><style>{STYLE}</style><main>",
        f"<strong>PRIVATE · Review evidence before use</strong><h1>{esc(p['title'])}</h1>",
        f"<b>Web Analysis · experimental {REG['version']} · {mode} · {esc(plan['scope']['os_arch'])}</b>",
        f"<p>{esc(plan['scope']['workload'])} · {esc(plan['scope']['mode'])}</p>",
        "<p>Select a column heading to sort. Scroll tables horizontally for more detail.</p>",
    ]
    if n:
        out.append(
            "<p>100 is the hardware reference. Scores can exceed 100. Each favourable doubling adds "
            "25 points to that input. Compare only within a matched study. Equal weights show sensitivity.</p>"
        )
        headers = ["Entrant", "Index", "Equal weights"] + [
            f"{REG['axes'][k][0]} {w}%" for k, w in p["weights"].items()
        ]
        rows = []
        for e in plan["entrants"]:
            i = e["id"]
            r = results[i]
            rows.append(
                [
                    esc(i),
                    f"<b>{fmt(r['index'])}</b>",
                    fmt(r["equal_weights"]),
                    *[fmt(r["axes"].get(k)) for k in p["weights"]],
                    esc(", ".join(r["failed"]) or "Passed"),
                    esc(e["version"]),
                ]
            )
        out.append(table([*headers, "Required checks", "Version"], rows))
        out.append(
            "<h2>Paired differences</h2><p>First minus second in points. Descriptive 95% block bootstrap, "
            "practical margin ±2. Small samples and multiple comparisons limit inference.</p>"
        )
        out.append(
            table(
                ["First", "Second", "Mean", "Low", "High", "Range"],
                [[fmt(x) for x in c.values()] for c in report["pairs"]],
            )
            if report["pairs"]
            else "<p>No eligible pair.</p>"
        )
        out.append(
            f"<h2>Workload</h2><p>{esc(p['protocol'])}</p><p>Raw medians across blocks. "
            "Scoring happens within each block before averaging. The reference earns 100 points.</p>"
        )
        out.append(
            table(
                ["Metric", "Unit", "Reference", *ids],
                [
                    [
                        esc(REG["labels"][m["name"]][0]),
                        esc(REG["labels"][m["name"]][1]),
                        fmt(m["reference"]),
                        *[fmt(r["metrics"][m["name"]]) for r in results.values()],
                    ]
                    for m in measures(p)
                ],
            )
        )
        columns = ["count", "minimum", "mean", "median", "p75", "p90", "p95", "p99", "maximum", "sd", "mad"]
        out.append(
            "<details><summary>Raw distributions by block</summary>"
            "<p>Within one run, in the source units. SD is the population standard deviation and "
            "MAD is the median absolute deviation. A dash means too few readings for that percentile.</p>"
            + table(
                ["Entrant", "Block", "Series", *columns],
                [
                    [
                        esc(row["id"]),
                        fmt(row["block"]),
                        esc(source),
                        *[fmt(stats.get(key, "—")) for key in columns],
                    ]
                    for row in data["rows"]
                    for source, stats in row["distributions"].items()
                ],
            )
            + "</details>"
        )
        out.append(
            "<details><summary>Checks passed by block</summary>"
            + table(
                ["Check", "Group", *ids],
                [
                    [esc(k), group, *[f"{r['checks'][k]} / {n}" for r in results.values()]]
                    for group, items in {"Required": p["required"], **p["checks"]}.items()
                    for k in items
                ],
            )
            + "</details>"
        )
    else:
        out.append(
            table(
                ["Entrant", "Version", "Toolchain"],
                [[esc(e[k]) for k in ("id", "version", "toolchain")] for e in plan["entrants"]],
            )
        )
        out.append(
            table(["Entrant", *STATUSES], [[esc(i), *r["coverage"].values()] for i, r in results.items()])
        )
    out.append(
        "<h2>Measurement explorer</h2><p>Optional fields carry no points. In matched studies "
        "a diagnostic appears only if observed in every block for that entrant.</p>"
    )
    fs = fields(track)
    groups = sorted({k.split(".")[0] for k in fs})
    out.append(
        '<input type="search" placeholder="Search measurements" aria-label="Filter measurements">'
        '<select aria-label="Category"><option value="">All categories</option>'
        + "".join(f"<option>{esc(g)}</option>" for g in groups)
        + "</select>"
    )
    rows = []
    for key, (unit, definition) in fs.items():
        g, field = key.split(".")
        if n:
            values = [
                fmt(results[i]["diagnostics"][key])
                if key in results[i]["diagnostics"]
                else "<small>Unreported</small>"
                for i in ids
            ]
        else:
            cells = [data["catalog"][i][key] for i in ids]
            values = [
                esc(c["value"]) if c["status"] == "measured" else f"<small>{esc(c['status'])}</small>"
                for c in cells
            ]
        rows.append([esc(field.replace("_", " ")), esc(g), esc(unit), *values, esc(definition)])
    out.append(table(["Measurement", "Category", "Unit", *ids, "Definition"], rows, "atlas"))
    out.append(
        "<h2>Conditions</h2>"
        + table(["Variable", "Frozen value"], [[esc(k), esc(v)] for k, v in plan["scope"].items()])
    )
    out.append("<p>Plan SHA-256 <code>" + esc(data["plan_sha256"]) + "</code></p>")
    out.append(f"</main><script>{JS}</script></html>")
    return "".join(out)


def score(base, pin, dest):
    private_target(dest)
    bundle, data, proofs = validate(base, pin)
    results, pairs = calculate(bundle, data)
    report = dict(bundle=bundle, observations=data, evidence_sha256=proofs, results=results, pairs=pairs)
    markup = page(report)
    dest.mkdir(mode=0o700)
    write(dest / "report.json", report)
    (dest / "report.html").write_text(markup, encoding="utf-8")

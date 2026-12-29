"""Offline, matched study design, validation and publication. Never launches a workload."""

from __future__ import annotations

from datetime import date, datetime
import hashlib
import json
import os
from pathlib import Path
import random
import re
from statistics import mean
import tempfile

from tools.diagnostics import diagnostic_values
from tools.drivers.oracle import verdict
from tools.protocol import (
    CAT,
    HARDWARE,
    PROFILES,
    REG,
    ROOT,
    applicable,
    block_diagnostics,
    checks,
    compare_scores,
    digest,
    distributions,
    label,
    metric_values,
    number,
    read,
    require,
    sha,
    sources,
    summarize,
    validate_diagnostics,
    validate_registry,
)

IDENTITY = ("id", "version", "toolchain", "artifact_sha256")
SCOPE = (
    "workload",
    "oracle",
    "hardware",
    "os_arch",
    "power",
    "meter",
    "mode",
    "cache",
    "network",
    "limits",
    "tuning_budget",
    "clock",
    "sponsor",
    "exclusions",
    "reviewer",
    "snapshot_utc",
)
FILES = ("fixture", "harness", "protocol")
STATUSES = ("unknown", "unsupported", "inapplicable", "blocked", "measured")


def write(path, obj, *, replace=False):
    raw = json.dumps(obj, indent=2, ensure_ascii=False, allow_nan=False) + "\n"
    if not replace:
        with path.open("x", encoding="utf-8") as f:
            f.write(raw)
        return
    atomic(path, raw)


def atomic(path, text):
    fd, name = tempfile.mkstemp(dir=path.parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as out:
            out.write(text)
            out.flush()
            os.fsync(out.fileno())
        os.replace(name, path)
    finally:
        Path(name).unlink(missing_ok=True)


def relative(base, name, *, directory=False):
    require(label(name), "missing relative path")
    p = Path(name)
    resolved = (base / p).resolve()
    require(
        not p.is_absolute()
        and resolved.is_relative_to(base.resolve())
        and (resolved.is_dir() if directory else resolved.is_file()),
        f"missing or unsafe path {name}",
    )
    return resolved


def file_hash(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for data in iter(lambda: f.read(65536), b""):
            h.update(data)
    return h.hexdigest()


def fingerprint(base, path):
    dest = relative(base, path)
    require(dest.stat().st_size, f"empty evidence file {path}")
    return file_hash(dest)


def rules_digest():
    loc = ROOT / "tools"
    sources = sorted(
        [
            *loc.rglob("*.py"),
            loc / "references/profiles.json",
            loc / "references/hardware.json",
            loc / "references/catalog.json",
            loc / "references/methodology.md",
            loc / "requirements.txt",
        ]
    )
    return digest({path.relative_to(loc).as_posix(): path.read_text(encoding="utf-8") for path in sources})


def fields(profile):
    if profile == "catalog":
        result = {
            group + "." + key: spec for group, family in CAT.items() for key, spec in family["fields"].items()
        }
        result.update({k: [v["unit"], v["definition"]] for k, v in HARDWARE.items()})
        return result
    return {k: [v["unit"], v["definition"]] for k, v in HARDWARE.items() if applicable(v, profile)}


def draft(track):
    return dict(
        profile=track,
        blocks=0 if track == "catalog" else 6,
        seed=421,
        mode="manual" if track == "catalog" else "driver",
        scale="medium",
        scope=dict.fromkeys(SCOPE, ""),
        inputs=dict.fromkeys(FILES, ""),
        entrants=[dict.fromkeys(IDENTITY, "") for _ in range(2)],
    )


def design(plan):
    t = plan["profile"]
    require((t in PROFILES or t == "catalog") and set(plan) == set(draft(t)), "invalid draft structure")
    require(type(plan["seed"]) is int and plan["mode"] in ("manual", "driver"), "invalid seed or mode")
    require(plan["scale"] in REG["scales"], "invalid application scale")
    for obj, keys in [(plan["scope"], SCOPE), (plan["inputs"], FILES)]:
        require(set(obj) == set(keys) and all(map(label, obj.values())), "fill scope and input filenames")
    stamp = plan["scope"]["snapshot_utc"]
    require(
        re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ", stamp), "use a UTC timestamp YYYY-MM-DDTHH:MM:SSZ"
    )
    datetime.strptime(stamp, "%Y-%m-%dT%H:%M:%SZ")
    ids = []
    for item in plan["entrants"]:
        require(
            set(item) == set(IDENTITY)
            and all(map(label, item.values()))
            and re.fullmatch(r"[a-z0-9-]+", item["id"])
            and sha(item["artifact_sha256"]),
            "invalid entrant, version, toolchain or hash",
        )
        ids.append(item["id"])
    n, blocks = len(ids), plan["blocks"]
    require(n >= 2 and len(set(ids)) == n, "need distinct entrants")
    if t == "catalog":
        require(
            type(blocks) is int and blocks == 0 and plan["mode"] == "manual",
            "unscored catalogue requires manual mode and zero blocks",
        )
        return []
    require(
        type(blocks) is int and blocks >= 6 and blocks % n == 0,
        "need at least six blocks in multiples of entrant count",
    )
    return rotations(ids, blocks, plan["seed"])


def rotations(ids, blocks, seed):
    n = len(ids)
    rng = random.Random(seed)
    order = []
    for _ in range(blocks // n):
        rotation = ids.copy()
        rng.shuffle(rotation)
        for offset in range(n):
            order.append(rotation[offset:] + rotation[:offset])
    return order


def row_ids(bundle):
    for b, group in enumerate(bundle["order"], 1):
        for j, key in enumerate(group, 1):
            yield dict(block=b, position=j, id=key)


def template(bundle):
    track = bundle["plan"]["profile"]
    rows = [dict(**row, record="", sha256="") for row in row_ids(bundle)]
    catalog = {}
    if track == "catalog":
        catalog = {
            e["id"]: {k: dict(status="unknown", value=None, evidence="") for k in fields(track)}
            for e in bundle["plan"]["entrants"]
        }
    return dict(plan_sha256=digest(bundle), rows=rows, catalog=catalog)


def file_inputs(plan, source):
    return {k: fingerprint(source, v) for k, v in plan["inputs"].items()}


def preflight(path):
    validate_registry()
    plan = read(path)
    order = design(plan)
    inputs = file_inputs(plan, path.parent)
    adapter_files = {}
    adapters = {}
    if plan["mode"] == "driver":
        from tools.collect import inspect_harness

        harness, adapter_files = inspect_harness(plan, path.parent)
        adapters = {
            key: digest({"artifact": a["artifact"], "options": a["options"]})
            for key, a in harness["adapters"].items()
        }
    return dict(
        plan=plan,
        order=order,
        inputs_sha256=inputs,
        adapter_sha256=adapter_files,
        job_sha256=adapters,
        version=REG["version"],
        rules_sha256=rules_digest(),
    )


def private_target(path):
    p = path.resolve()
    repo = ROOT.resolve()
    require(
        not p.is_relative_to(repo) or p.is_relative_to(repo / "private-runs"),
        "write private study files outside the repository or under private-runs/",
    )


def freeze(path, dest):
    private_target(dest)
    bundle = preflight(path)
    dest.mkdir(mode=0o700)
    write(dest / "plan.json", bundle)
    write(dest / "observations.json", template(bundle))
    return digest(bundle)


def pinned(base, pin):
    bundle = read(base / "plan.json")
    require(sha(pin) and pin == digest(bundle), "plan digest mismatch")
    require(
        set(bundle)
        == {"plan", "order", "inputs_sha256", "adapter_sha256", "job_sha256", "version", "rules_sha256"},
        "unknown or obsolete plan",
    )
    require(
        bundle["rules_sha256"] == rules_digest() and bundle["version"] == REG["version"],
        "study tools or protocol changed, use the frozen revision",
    )
    require(design(bundle["plan"]) == bundle["order"], "invalid schedule")
    require(
        set(bundle["inputs_sha256"]) == set(FILES) and all(sha(v) for v in bundle["inputs_sha256"].values()),
        "missing frozen input digests",
    )
    expected_ids = (
        {e["id"] for e in bundle["plan"]["entrants"]} if bundle["plan"]["mode"] == "driver" else set()
    )
    require(
        set(bundle["job_sha256"]) == expected_ids and all(sha(s) for s in bundle["job_sha256"].values()),
        "invalid adapter commitments",
    )
    data = read(base / "observations.json")
    expected = template(bundle)
    require(
        set(expected) == set(data)
        and data["plan_sha256"] == pin
        and len(expected["rows"]) == len(data["rows"]),
        "missing or extra observations",
    )
    for row, spec in zip(data["rows"], expected["rows"], strict=True):
        require(
            set(row) == set(spec)
            and type(row["block"]) is int
            and type(row["position"]) is int
            and all(row[k] == spec[k] for k in ("id", "position", "block")),
            "wrong schedule",
        )
    require(set(expected["catalog"]) == set(data["catalog"]), "unexpected catalogue")
    return bundle, data


def validate_cell(cell, unit, evidence, key=None):
    status, v, source = cell["status"], cell["value"], cell["evidence"]
    require(set(cell) == {"status", "value", "evidence"} and status in STATUSES, "invalid field status")
    if status == "unknown":
        require(source == "" and v is None, "unknown must be blank")
        return
    evidence(source)
    if status != "measured":
        require(v is None, "unmeasured field has a value")
    elif key in HARDWARE:
        track = HARDWARE[key]["tracks"][0]
        validate_diagnostics(next(iter(PROFILES)) if track == "*" else track, {key: v})
    elif unit == "text":
        require(label(v), "expected text")
    elif unit == "date":
        date.fromisoformat(v)
    elif unit == "bool":
        require(type(v) is bool, "expected boolean")
    else:
        require(number(v) and (unit != "%" or v <= 100), f"bad {unit} value")
        if unit in ("count", "files", "tokens", "lines"):
            require(type(v) is int, "expected integer")


def validate_record(base, track, pin, row, record, proofs):
    require(
        set(record)
        == {"plan_sha256", "block", "position", "id", "samples", "checks", "diagnostics", "evidence"},
        "unexpected trace fields",
    )
    require(
        record["plan_sha256"] == pin
        and type(record["block"]) is int
        and type(record["position"]) is int
        and all(record[k] == row[k] for k in ("block", "position", "id")),
        "trace does not match scheduled slot",
    )
    p = PROFILES[track]
    result = record["checks"]
    require(
        isinstance(result, dict)
        and set(result) == set(checks(p))
        and all(type(v) is bool for v in result.values()),
        "supply all boolean oracle checks",
    )
    require(isinstance(record["evidence"], dict) and record["evidence"], "missing evidence manifest")
    for path, expected in record["evidence"].items():
        require(sha(expected) and expected == fingerprint(base, path), "missing or changed evidence")
        proofs[path] = expected
    diagnostics = diagnostic_values(track, record["diagnostics"])
    return dict(
        metrics=metric_values(track, record["samples"]),
        diagnostics=diagnostics,
        distributions=distributions(record["samples"]),
        failed=[k for k in p["required"] if not result[k]],
    )


def job_description(bundle, pin, row, output, artifact, options):
    plan = bundle["plan"]
    profile = plan["profile"]
    p = PROFILES[profile]
    require(
        digest(dict(artifact=artifact, options=options)) == bundle["job_sha256"][row["id"]],
        "adapter configuration differs from the frozen plan",
    )
    return dict(
        profile=profile,
        plan_sha256=pin,
        id=row["id"],
        block=row["block"],
        position=row["position"],
        seed=plan["seed"],
        scale=plan["scale"],
        series=sources(p),
        checks=checks(p),
        inputs=plan["inputs"],
        artifact=artifact,
        options=options,
        output=str(output),
    )


def driver_evidence(base, bundle, pin, row, record, slot):
    """A record cannot substitute measurements or checks that differ from its source files."""
    folder = f"slot-{slot:05d}"
    require(row["record"] == folder + "/record.json", "record path does not match the scheduled slot")
    manifest = record["evidence"]
    required = {folder + "/" + name + ".json" for name in ("job", "trace", "oracle")}
    require(required <= set(manifest), "missing driver evidence")
    for name in manifest:
        path = Path(name)
        require(
            path.as_posix() == name
            and path.parts[0] == folder
            and ".." not in path.parts
            and name != row["record"]
            and relative(base, name).is_relative_to(base.resolve() / folder),
            "driver evidence outside its slot",
        )
    job, trace, oracle = (
        read(relative(base, folder + "/" + name + ".json")) for name in ("job", "trace", "oracle")
    )
    if "@expected" in bundle["adapter_sha256"]:
        answers = folder + "/expected.json"
        observed = folder + "/observed.json"
        require(
            manifest.get(answers) == bundle["adapter_sha256"]["@expected"] and observed in manifest,
            "missing or changed verification answers",
        )
        compared = verdict(
            bundle["plan"]["profile"], read(relative(base, answers)), read(relative(base, observed))
        )
        require(digest(compared) == digest(oracle), "verification does not match observed outputs")
    expected = job_description(bundle, pin, row, job["output"], job["artifact"], job["options"])
    require(digest(job) == digest(expected), "job differs from schedule")
    require(
        set(trace) == {"samples", "diagnostics"} and set(oracle) == {"checks", "diagnostics"},
        "invalid driver evidence",
    )
    require(not (trace["diagnostics"].keys() & oracle["diagnostics"].keys()), "conflicting diagnostics")
    for field, value in (
        ("samples", trace["samples"]),
        ("checks", oracle["checks"]),
        ("diagnostics", {**trace["diagnostics"], **oracle["diagnostics"]}),
    ):
        require(digest(value) == digest(record[field]), f"{field} differ from captured evidence")


def checked_row(base, bundle, pin, row, proofs, slot):
    path = row["record"]
    require(
        sha(row["sha256"]) and row["sha256"] == fingerprint(base, path),
        "missing or changed observation record",
    )
    record = read(relative(base, path))
    block = validate_record(base, bundle["plan"]["profile"], pin, row, record, proofs)
    if bundle["plan"]["mode"] == "driver":
        driver_evidence(base, bundle, pin, row, record, slot)
    proofs[path] = row["sha256"]
    return dict(**row, **block, checks=record["checks"])


def validate(base, pin):
    bundle, data = pinned(base, pin)
    plan = bundle["plan"]
    track = plan["profile"]
    proofs, records = {}, []
    for slot, row in enumerate(data["rows"], 1):
        records.append(checked_row(base, bundle, pin, row, proofs, slot))
    if plan["mode"] == "driver":
        require(not (base / "interrupted.json").exists(), "unresolved interrupted study")
    if track == "catalog":
        registry = fields(track)

        def evidence(path):
            proofs[path] = fingerprint(base, path)

        for i, cells in data["catalog"].items():
            require(set(cells) == set(registry), "catalog mismatch")
            for k, cell in cells.items():
                try:
                    validate_cell(cell, registry[k][0], evidence, k)
                except (ValueError, TypeError, KeyError) as exc:
                    raise ValueError(f"{i}, {k}: {exc}") from exc
    return bundle, dict(data, rows=records), proofs


def coverage(cells):
    return {s: sum(c["status"] == s for c in cells.values()) for s in STATUSES}


def calculate(bundle, data):
    plan = bundle["plan"]
    track = plan["profile"]
    if track == "catalog":
        return {i: {"coverage": coverage(cells)} for i, cells in data["catalog"].items()}, []
    p = PROFILES[track]
    results, totals = {}, {}
    for item in plan["entrants"]:
        key = item["id"]
        rows = [x for x in data["rows"] if x["id"] == key]
        blocks = [dict(metrics=r["metrics"], failed=r["failed"]) for r in rows]
        summary, series = summarize(p, blocks)
        if not summary["failed"]:
            totals[key] = series
        results[key] = dict(
            **summary,
            blocks=blocks,
            equal_weights=mean(summary["axes"].values()) if summary["axes"] else None,
            checks={k: sum(row["checks"][k] for row in rows) for k in checks(p)},
            diagnostics=block_diagnostics([r["diagnostics"] for r in rows]),
        )
    return results, compare_scores(totals, plan["seed"])


def export(base, pin, dest, environment, reviewer, evidence):
    """Stage an allowlisted candidate outside public sources for independent review."""
    from tools.build import public_cohort

    private_target(dest)
    bundle, data, _ = validate(base, pin)
    plan = bundle["plan"]
    require(plan["profile"] != "catalog", "catalogue studies cannot be ranked")
    results, _ = calculate(bundle, data)
    entries = {
        e["id"]: dict(
            version=e["version"],
            blocks=results[e["id"]]["blocks"],
            diagnostics=results[e["id"]]["diagnostics"],
        )
        for e in plan["entrants"]
    }
    candidate = dict(
        track=plan["profile"],
        version=bundle["version"],
        environment=environment,
        plan=pin,
        evidence=evidence,
        reviewer=reviewer,
        study_size=plan["blocks"],
        seed=plan["seed"],
        entries=entries,
    )
    roster = read(ROOT / "data/roster.json")
    public_cohort(candidate, {e["id"]: e for e in roster["tools"]})
    write(dest, candidate)

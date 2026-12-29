"""Pure protocol and scoring functions shared by the CLI and static publisher."""

from __future__ import annotations

import hashlib
import itertools
import json
import math
import random
import re
from pathlib import Path
from statistics import mean, median, pstdev

ROOT = Path(__file__).resolve().parents[1]
REF = ROOT / "tools/references"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def unique(pairs):
    result = dict(pairs)
    require(len(result) == len(pairs), "duplicate JSON key")
    return result


def loads(text):
    def invalid(s):
        raise ValueError(f"non-finite JSON number {s}")

    return json.loads(text, object_pairs_hook=unique, parse_constant=invalid)


def read(path):
    return loads(path.read_text(encoding="utf-8"))


def digest(value):
    raw = json.dumps(value, sort_keys=True, allow_nan=False, separators=(",", ":"))
    return hashlib.sha256(raw.encode()).hexdigest()


def label(value):
    return isinstance(value, str) and bool(value.strip()) and value.strip() == value


def number(value):
    return type(value) in (int, float) and math.isfinite(value) and value >= 0


def sha(value):
    return isinstance(value, str) and bool(re.fullmatch(r"[a-f0-9]{64}", value))


REG = read(REF / "profiles.json")
CAT = read(REF / "catalog.json")
PROFILES = REG["profiles"]


def hardware():
    """Only hardware definitions may be used in a scored study's diagnostics."""
    result = {}
    for item in read(REF / "hardware.json"):
        ref = item["ref"]
        require(ref not in result, f"duplicate diagnostic {ref}")
        group, key = ref.split(".", 1)
        if "definition" in item:
            field = {k: item[k] for k in ("unit", "label", "definition", "tracks")}
        else:
            unit, definition = CAT[group]["fields"][key]
            field = dict(
                unit=unit, label=key.replace("_", " "), definition=definition, tracks=CAT[group]["tracks"]
            )
        field.update(group=group, capture=item["capture"], extension="definition" in item)
        require(set(field["tracks"]) <= set(PROFILES) | {"*"}, "invalid diagnostic scope")
        require(field["unit"] not in ("USD", "text"), "hardware diagnostics must be numeric")
        result[ref] = field
    return result


HARDWARE = hardware()


def applicable(field, track):
    return "*" in field["tracks"] or track in field["tracks"]


def measures(p):
    return [m for group in p["metrics"].values() for m in group]


def checks(p):
    return p["required"] + [k for group in p["checks"].values() for k in group]


def sources(p):
    return {m["source"]: m["count"] for m in measures(p)}


def validate_registry():
    names = set()
    require(
        set(REG["axes"]) == {"speed", "memory", "output", "cpu", "io", "graphics", "energy", "stability"},
        "unexpected scoring axis",
    )
    require(number(REG["points_per_doubling"]) and REG["points_per_doubling"] > 0, "invalid point scale")
    for track, p in PROFILES.items():
        weights = p["weights"]
        require(set(weights) == set(p["metrics"]) <= set(REG["axes"]), track)
        require(sum(weights.values()) == 100 and min(weights.values()) > 0, track)
        require(len(checks(p)) == len(set(checks(p))), f"{track}: duplicate check")
        require(
            set(p["procedures"]) == set(checks(p)) and all(map(label, p["procedures"].values())),
            f"{track}: missing or unsupported verification procedure",
        )
        require(all(p["metrics"].values()), f"{track}: empty axis")
        seen = set()
        for m in measures(p):
            key = m["name"]
            require(key not in seen and key in REG["labels"], key)
            require(number(m["reference"]) and m["reference"] > 0 and number(m["offset"]), key)
            count = m["count"]
            require(
                (type(count) is int and count > 0)
                or (isinstance(count, str) and re.fullmatch(r"[1-9][0-9]*\+", count)),
                f"bad count for {key}",
            )
            require(count == sources(p)[m["source"]], f"conflicting sample count for {key}")
            require(
                m["stat"]
                in ("rate", "per_unit", "slowdown", "median", "max", "p95", "kib", "kib_per_unit", "mib"),
                key,
            )
            seen.add(key)
        names.update(seen)
    require(names == set(REG["labels"]), "unused or undefined scoring fields")


def validate_diagnostics(track, values, *, aggregate=False):
    require(isinstance(values, dict), "expected a diagnostic map")
    for k, v in values.items():
        require(k in HARDWARE and applicable(HARDWARE[k], track), f"unknown diagnostic {k}")
        unit = HARDWARE[k]["unit"]
        # Loss, baseline differences and slopes may legitimately be negative.
        signed = k in {
            "Resources.retained_growth",
            "Latency & scaling.sustained_throughput_loss",
            "Energy & thermals.temperature_rise",
            "Energy & thermals.idle_power_above_baseline",
            "Latency & scaling.cold_code_cache_gain",
            "Output & delivery.growth_per_feature",
            "Graphics & interaction.multi_window_memory_slope",
            "Latency & scaling.worker_memory_increment",
        }
        require(type(v) in (int, float) and math.isfinite(v) and (v >= 0 or signed), k)
        if unit in ("%", "% of viewport") and k not in {
            "Resources.idle_cpu",
            "Toolchain.watch_idle_cpu",
            "Latency & scaling.repeatability",
            "CPU.scaling_efficiency",
            "Energy & thermals.frequency_retention",
        }:
            require(v <= 100, f"invalid percentage {k}")
        if not aggregate and unit == "count":
            require(type(v) is int, f"invalid count {k}")


def nearest(values, percentile):
    return sorted(values)[math.ceil(len(values) * percentile / 100) - 1]


def validate_series(p, samples):
    expected = sources(p)
    require(isinstance(samples, dict) and set(samples) == set(expected), "missing or unexpected raw series")
    for key, size in expected.items():
        values = samples[key]
        require(isinstance(values, list), key)
        exact = isinstance(size, int)
        require(
            len(values) == size if exact else len(values) >= int(size[:-1]), f"{key} requires {size} samples"
        )
        integer = key.endswith("_bytes")
        allow_zero = key in ("traffic_bytes", "js_bytes")
        require(
            all(number(v) and (allow_zero or v > 0) and (not integer or type(v) is int) for v in values),
            f"invalid samples for {key}",
        )


def reduce_metric(m, values, units):
    op = m["stat"]
    if op == "rate":
        return len(values) / 60  # one 60 s arrival trace, including queueing
    if op == "slowdown":
        n = len(values) // 5
        return max(0.0, 100 * (median(values[-n:]) / median(values[:n]) - 1))
    if op == "p95":
        return nearest(values, 95)
    if op == "max":
        return max(values)
    value = median(values)
    if op in ("kib", "kib_per_unit"):
        value /= 1024
    if op == "mib":
        value /= 1024**2
    if op in ("per_unit", "kib_per_unit"):
        value /= units
    return value


def work_units(track, samples):
    if track == "web":
        return len(samples["cold_ms"])
    if track in {"server", "runtime", "engine"}:
        return len(samples["warm_ms"])
    return 1


def metric_values(track, samples):
    p = PROFILES[track]
    validate_series(p, samples)
    units = work_units(track, samples)
    metrics = {m["name"]: reduce_metric(m, samples[m["source"]], units) for m in measures(p)}
    validate_metrics(p, metrics)
    return metrics


def validate_metrics(p, metrics):
    require(
        isinstance(metrics, dict) and set(metrics) == {m["name"] for m in measures(p)},
        "expected every registered hardware input exactly once",
    )
    for m in measures(p):
        value = metrics[m["name"]]
        require(number(value) and (value > 0 or m["offset"] > 0), f"invalid reading {m['name']}")
    require(metrics["median_rss_mib"] <= metrics["peak_rss_mib"], "median memory exceeds peak")


def points(metric, value):
    """Reference = 100. Each favourable doubling adds 25. No upper clamp."""
    shift = metric["offset"]
    require(number(value) and value + shift > 0, "missing, negative or zero reading")
    gain = math.log2(value + shift) - math.log2(metric["reference"] + shift)
    if metric["stat"] != "rate":
        gain = -gain
    return max(0.0, 100 + REG["points_per_doubling"] * gain)


def axes(p, metrics):
    validate_metrics(p, metrics)
    return {key: mean(points(m, metrics[m["name"]]) for m in group) for key, group in p["metrics"].items()}


def weighted(p, scores):
    require(set(scores) == set(p["weights"]), "unexpected axis")
    return sum(scores[k] * w for k, w in p["weights"].items()) / 100


def summarize(p, blocks):
    """Recompute every public number from block summaries. No metadata inputs."""
    require(isinstance(blocks, list) and blocks, "missing blocks")
    scores, failed = [], set()
    for block in blocks:
        require(isinstance(block, dict) and set(block) == {"metrics", "failed"}, "invalid block keys")
        failures = block["failed"]
        require(
            type(failures) is list
            and len(set(failures)) == len(failures)
            and set(failures) <= set(p["required"]),
            "unknown failed gate",
        )
        failed.update(failures)
        scores.append(axes(p, block["metrics"]))
    means = {key: mean(s[key] for s in scores) for key in p["weights"]}
    totals = [weighted(p, s) for s in scores]
    return dict(
        index=None if failed else mean(totals),
        failed=sorted(failed),
        metrics={k: median(b["metrics"][k] for b in blocks) for k in blocks[0]["metrics"]},
        axes={} if failed else means,
    ), totals


def distributions(samples):
    """Descriptive statistics within a slot. Do not pool trials or manufacture tail resolution."""
    series = {}
    for source, values in samples.items():
        n = len(values)
        if n < 2:
            continue
        mid = median(values)
        result = dict(
            count=n,
            minimum=min(values),
            mean=mean(values),
            median=mid,
            maximum=max(values),
            sd=pstdev(values),
            mad=median(abs(x - mid) for x in values),
        )
        for p in (75, 90, 95, 99):
            if n * (100 - p) >= 100:
                result[f"p{p}"] = nearest(values, p)
        series[source] = result
    return series


def interval(deltas, seed):
    rng = random.Random(seed)
    samples = sorted(mean(rng.choices(deltas, k=len(deltas))) for _ in range(2000))
    return [samples[49], samples[1949]]


def compare_scores(totals, seed):
    comparisons = []
    for a, b in itertools.combinations(totals, 2):
        diff = [x - y for x, y in zip(totals[a], totals[b], strict=True)]
        low, high = interval(diff, seed)
        verdict = (
            "above +2"
            if low > 2
            else "below -2"
            if high < -2
            else "within ±2"
            if low >= -2 and high <= 2
            else "unresolved"
        )
        comparisons.append(dict(a=a, b=b, delta=mean(diff), low=low, high=high, verdict=verdict))
    return comparisons


def block_diagnostics(rows):
    """Only publish a median if the same optional field was measured in every block."""
    return {k: median(row[k] for row in rows) for k in sorted(set.intersection(*map(set, rows)))}

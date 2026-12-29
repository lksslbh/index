"""Static data and scoring checks. No framework runs."""
import json
from pathlib import Path
import unittest
from unittest.mock import patch
from tools import build


class Directory(unittest.TestCase):
    def test_snapshot(self):
        d = build.snapshot()
        self.assertEqual(set(d["profiles"]), {"web", "tooling", "server", "engine", "runtime", "native"})
        self.assertEqual(sum(len(g["fields"]) for g in d["catalog"].values()), 285)
        ids = {entry["id"] for entry in d["tools"]}
        self.assertTrue({"krate", "krate-native-cpu", "krate-native-gpui", "opon"} <= ids)
        for profile in d["profiles"].values():
            weights = profile["weights"]
            self.assertEqual(sum(weights.values()), 100)
            self.assertEqual(set(weights), set(profile["metrics"]) | {"functionality", "quality"})
            self.assertTrue(all(w > 0 for w in weights.values()))
            self.assertTrue({"speed", "memory"} <= set(weights))
            for axis, group in profile["metrics"].items():
                for m in group:
                    self.assertEqual(axis == "memory", m["name"].endswith("_mib") and
                                     ("rss" in m["name"] or "idle" in m["name"]))

    def test_dimensions(self):
        from tools.scripts.index import axes, REG
        for profile in REG["profiles"].values():
            checks = {name: True for group in profile["checks"].values() for name in group}
            for name in profile["checks"]["quality"]:
                checks[name] = False
            metrics = {m["name"]: m["best" if axis == "speed" else "worst"]
                       for axis, group in profile["metrics"].items() for m in group}
            result = axes(profile, {"checks": checks, "metrics": metrics})
            self.assertEqual(set(result), set(profile["weights"]) - {"quality"})
            self.assertAlmostEqual(result["functionality"], 200/3)
            self.assertEqual(result["speed"], 100)
            self.assertEqual(result["memory"], 0)
            for axis, group in profile["metrics"].items():
                metrics.update({m["name"]: m["best"] for m in group})
                for m in group:
                    readings = metrics | {m["name"]: m["worst"]}
                    score = axes(profile, {"checks": checks, "metrics": readings})[axis]
                    self.assertAlmostEqual(score, 100 * (len(group) - 1) / len(group))

    def test_maintenance_and_memory(self):
        records = {f"{task}-{i}": dict.fromkeys(build.GATES, True) | {"evidence": f"{task}-{i}"}
                   for task in build.TASKS for i in range(1, 7)}
        from tools.scripts.index import maintenance_score
        entry = {"metrics": {"peak_rss_mib": 12, "median_rss_mib": 9},
                 "maintenance": records, "axes": {"quality": 100}}
        build.check_inputs(entry)
        self.assertEqual(maintenance_score(records), 100)
        failed = records | {"extend-1": records["extend-1"] | {"detects_fault": False}}
        self.assertAlmostEqual(maintenance_score(failed), 100 * 23 / 24)
        for bad in [{"acceptance": 1}, {"regressions": None}, {"evidence": "repair-2"}, {"evidence": ""}]:
            with self.assertRaises(ValueError):
                build.check_inputs(dict(entry, maintenance=records | {"extend-1": records["extend-1"] | bad}))
        for field, bad in [("maintenance", {}), ("maintenance", failed),
                           ("metrics", {"median_rss_mib": 13, "peak_rss_mib": 12}),
                           ("metrics", {"median_rss_mib": 0, "peak_rss_mib": 9})]:
            with self.assertRaises(ValueError):
                build.check_inputs({**entry, field: bad})

    def test_index(self):
        from tools.scripts.index import calculate, REG
        records = {f"{task}-{i}": dict.fromkeys(build.GATES, True) |
                   {"acceptance": task != "repair", "evidence": f"{task}-{i}"}
                   for task in build.TASKS for i in range(1, 7)}
        for key, profile in REG["profiles"].items():
            plan = {"profile": key, "entrants": [{"id": "fixture"}]}
            checks = dict.fromkeys(profile["required"], True)
            for group in profile["checks"].values():
                checks.update(dict.fromkeys(group, True))
            fractions = {"speed": .8, "memory": .7, "resources": .6}
            readings = {m["name"]: m["worst"] + (m["best"] - m["worst"]) * fractions[axis]
                        for axis, group in profile["metrics"].items() for m in group}
            data = {"rows": [{"id": "fixture", "metrics": readings, "checks": checks}],
                    "catalog": {"fixture": {}}, "maintenance": {"fixture": records}}
            result = calculate({"plan": plan}, data)[0]["fixture"]
            self.assertAlmostEqual(result["index"], 80 if key == "engine" else 78.5)
            checks[profile["required"][0]] = False
            self.assertIsNone(calculate({"plan": plan}, data)[0]["fixture"]["index"])

    def test_sources(self):
        for t in build.snapshot()["tools"]:
            self.assertTrue(t["repo"] and t["tabs"])
        self.assertTrue((Path(__file__).resolve().parents[1]/"docs/.nojekyll").exists())

    def test_reject_raw_reports(self):
        read = build.load
        with patch.object(build, "load", side_effect=lambda f: [{"observations": {}}]
                          if f == "data/results.json" else read(f)):
            with self.assertRaises(ValueError):
                build.snapshot()

    def test_generated_data(self):
        source = (build.ROOT / "docs/snapshot.js").read_text(encoding="utf-8")
        self.assertEqual(json.loads(source.removeprefix("window.KRATE_INDEX = ").strip().removesuffix(";")),
                         build.snapshot())

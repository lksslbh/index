"""Static checks only. No framework or scoring runs."""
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
        self.assertEqual(d["weights"], {"functionality": 40, "speed": 30, "efficiency": 30})

    def test_dimensions(self):
        from tools.scripts.index import axes, REG
        for profile in REG["profiles"].values():
            checks = {name: True for group in profile["checks"].values() for name in group}
            for name in profile["checks"]["quality"]:
                checks[name] = False
            metrics = {m["name"]: m["best" if axis == "speed" else "worst"]
                       for axis, group in profile["metrics"].items() for m in group}
            result = axes(profile, {"checks": checks, "metrics": metrics})
            self.assertEqual(set(result), set(REG["weights"]))
            self.assertAlmostEqual(result["functionality"], 200/3)
            self.assertEqual(result["speed"], 100)
            self.assertEqual(result["efficiency"], 0)

    def test_maintenance_and_memory(self):
        records = {f"{task}-{i}": dict.fromkeys(build.GATES, True) | {"evidence": f"{task}-{i}"}
                   for task in build.TASKS for i in range(1, 7)}
        entry = {"metrics": {"peak_rss_mib": 12}, "maintenance": records,
                 "memory": {"median_rss_mib": 9, "peak_rss_mib": 12}}
        build.check_supplements(entry)
        build.check_supplements({"metrics": {}})
        for bad in [{"acceptance": 1}, {"regressions": None}, {"evidence": "repair-2"}, {"evidence": ""}]:
            with self.assertRaises(ValueError):
                build.check_supplements(dict(entry, maintenance=records | {"extend-1": records["extend-1"] | bad}))
        for field, bad in [("maintenance", {}),
                           ("memory", {"median_rss_mib": 13, "peak_rss_mib": 12}),
                           ("memory", {"median_rss_mib": 5, "peak_rss_mib": 9})]:
            with self.assertRaises(ValueError):
                build.check_supplements({**entry, field: bad})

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

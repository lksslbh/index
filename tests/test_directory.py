"""No fixture launches, sample observations or benchmark results."""

import json
from unittest import TestCase
from unittest.mock import patch

from tools import build
from tools.protocol import CAT, HARDWARE, PROFILES, REF, ROOT, checks, read, validate_diagnostics


class Directory(TestCase):
    def test_roster(self):
        d = build.snapshot()
        self.assertEqual(set(d["profiles"]), {"web", "tooling", "server", "engine", "runtime", "native"})
        self.assertEqual(sum(len(g["fields"]) for g in CAT.values()), 285)
        ids = {entry["id"] for entry in d["tools"]}
        self.assertTrue({"krate", "krate-native-cpu", "krate-native-gpui", "opon"} <= ids)
        for t in d["tools"]:
            self.assertTrue(t["repo"] and t["tabs"])
        self.assertTrue((ROOT / "docs/.nojekyll").exists())

    def test_inputs(self):
        self.assertEqual(len(HARDWARE), 231)
        self.assertEqual(sum("definition" in row for row in read(REF / "hardware.json")), 92)
        for p in PROFILES.values():
            self.assertEqual(len(checks(p)), 15)
            self.assertEqual(len(p["required"]), 3)
            self.assertEqual(sum(p["weights"].values()), 100)
            self.assertEqual(set(p["weights"]), set(p["metrics"]))
            self.assertTrue({"speed", "memory", "cpu", "output", "energy", "stability"} <= set(p["metrics"]))
            for axis, group in p["metrics"].items():
                for m in group:
                    self.assertEqual(
                        axis == "memory",
                        m["name"].endswith("_mib") and ("rss" in m["name"] or "idle" in m["name"]),
                    )

    def test_context_cannot_become_diagnostic_or_score(self):
        names = {m["name"] for p in PROFILES.values() for g in p["metrics"].values() for m in g}
        groups = read(REF / "context.json")
        self.assertEqual(set(groups), {"Popularity", "Costs", "Developer experience"})
        for category, fields in groups.items():
            self.assertFalse(set(fields) & names)
            for key in fields:
                self.assertNotIn(category + "." + key, HARDWARE)
        for key in ["Project.stars", "Quality and operations.egress_cost", "Developer workflow.setup_steps"]:
            with self.assertRaises(ValueError):
                validate_diagnostics("web", {key: None})
        self.assertNotIn("catalog", build.snapshot())

    def test_review_boundary(self):
        loader = build.load
        with (
            patch.object(
                build,
                "load",
                side_effect=lambda name: (
                    [{"observations": {}}] if name == "data/results.json" else loader(name)
                ),
            ),
            self.assertRaises(ValueError),
        ):
            build.snapshot()
        for invalid in [
            "file:///tmp/report",
            "javascript:alert(1)",
            "https://github.com/lksslbh/other/report",
            "https://github.com/lksslbh/index/../files",
            "https://github.com/lksslbh/index/x?token=private",
        ]:
            with self.assertRaises(ValueError):
                build.link(invalid, repository=True)
        with self.assertRaises(ValueError):
            build.public_context({"krate": {"compute_cost": None}}, {"krate"}, read(REF / "context.json"))

    def test_no_preview_generation(self):
        app = (ROOT / "docs/app.js").read_text()
        self.assertNotIn("sampleRows", app)
        self.assertNotIn("Math.random", app)
        self.assertNotIn("PREVIEW_ENABLED", app)
        self.assertNotIn("Most stars", app)
        self.assertNotIn("stars:", app)

    def test_published_snapshot(self):
        source = (ROOT / "docs/snapshot.js").read_text(encoding="utf-8")
        self.assertEqual(
            json.loads(source.removeprefix("window.KRATE_INDEX = ").strip().removesuffix(";")),
            build.snapshot(),
        )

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
        self.assertEqual(sum(d["weights"].values()), 100)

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

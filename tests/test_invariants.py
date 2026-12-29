"""Contract and mathematical checks only. No workload runs, fixtures or trial results."""

from __future__ import annotations

from itertools import chain
from math import sqrt
from unittest import TestCase
from unittest.mock import patch

from tools import collect, diagnostics, protocol as rules, study
from tools.drivers import contract, oracle, run
from tools.scripts import index


class RegistryTests(TestCase):
    def test_all_recipes_available_in_contract(self):
        recipes = diagnostics.RECIPES_BY_REF
        self.assertEqual(len(recipes), 92)
        self.assertEqual({r["method"] for r in recipes.values()}, set(diagnostics.METHODS))
        for k, v in rules.HARDWARE.items():
            self.assertEqual(k in recipes, v["extension"])
        for key, p in rules.PROFILES.items():
            description = index.description(key)
            self.assertEqual(set(p["procedures"]), set(description["checks"]))
            self.assertEqual(set(description["adapter"]["options"]), contract.COMMON | contract.KEYS[key])
            self.assertEqual(set(description["recipes"]), set(recipes) & set(description["optional"]))
            self.assertEqual(set(description["inputs"]), set(rules.sources(p)))

    def test_registry_rejects_editorial_axis(self):
        with patch.dict(rules.REG["axes"], {"stars": []}), self.assertRaises(ValueError):
            rules.validate_registry()

    def test_minimum_matched_blocks(self):
        ids = [entry["id"] for entry in rules.read(rules.ROOT / "data/roster.json")["tools"]]
        for n in range(2, len(ids) + 1):
            plan = index.prepare("web", ids[:n])
            self.assertEqual([e["id"] for e in plan["entrants"]], ids[:n])
            self.assertEqual(plan["blocks"] % n, 0)
            self.assertGreaterEqual(plan["blocks"], 6)
            order = study.rotations(ids[:n], plan["blocks"], plan["seed"])
            self.assertEqual(order, study.rotations(ids[:n], plan["blocks"], plan["seed"]))
            self.assertEqual(len(order), plan["blocks"])
            self.assertTrue(all(set(row) == set(ids[:n]) for row in order))
            for column in zip(*order, strict=True):
                self.assertEqual({column.count(k) for k in ids[:n]}, {plan["blocks"] // n})
        for bad in (["krate"], ["krate", "krate"], ["krate", "../data"]):
            with self.assertRaises(ValueError):
                index.prepare("web", bad)

    def test_internal_driver_needs_an_authorised_collection(self):
        for args in ([], ["--execute"], ["--execute", "missing-pin"]):
            with patch("sys.argv", ["run.py", *args]), self.assertRaises(SystemExit):
                run.main()

    def test_unfilled_design_cannot_be_run(self):
        for name in rules.PROFILES:
            with self.assertRaises(ValueError):
                study.design(index.prepare(name, ["krate", "opon"]))
            with self.assertRaises(ValueError):
                contract.inspect_options(name, contract.blank_adapter(name)["options"], rules.ROOT)
        with self.assertRaises(ValueError):
            contract.blank_harness("catalog", [])

    def test_mismatched_controls_are_rejected(self):
        adapters = contract.blank_harness("web", ["krate", "opon"])["adapters"]
        collect.cohort_policy(adapters)
        adapters["opon"]["options"]["viewport"] = []
        with self.assertRaises(ValueError):
            collect.cohort_policy(adapters)
        adapters["opon"]["command"] = []
        with self.assertRaises(ValueError):
            collect.cohort_policy(adapters)

    def test_verifier_refuses_missing_answers(self):
        for profile, p in rules.PROFILES.items():
            with self.assertRaises(ValueError):
                oracle.expected_output(profile, {})
            with self.assertRaises(ValueError):
                oracle.verdict(profile, p["procedures"], {"observations": {}, "diagnostics": {}})
        self.assertNotEqual(rules.digest(False), rules.digest(0))
        self.assertEqual(rules.digest(rules.REG), rules.digest(dict(reversed(rules.REG.items()))))

    def test_reject_unbound_driver_record(self):
        for row in ({"record": "../record.json"}, {"record": "slot-00001/record.json"}):
            with self.assertRaises(ValueError):
                study.driver_evidence(rules.ROOT, {}, "", row, {"evidence": {}}, 1)

    def test_no_hidden_public_writes(self):
        for path in chain((rules.ROOT / "docs").iterdir(), (rules.ROOT / "data").iterdir()):
            with self.assertRaises(ValueError):
                study.private_target(path)
        self.assertFalse((rules.ROOT / "docs" / "progress.html").exists())


class ReducerTests(TestCase):
    def reduce(self, method, *args):
        spec = next(r for r in diagnostics.RECIPES_BY_REF.values() if r["method"] == method)
        names = [k.removesuffix("[]") for k in spec["inputs"]]
        return diagnostics.reduce_inputs(spec, dict(zip(names, args, strict=True)))

    def test_units_and_identities(self):
        self.assertEqual(self.reduce("sum_kib", [1024]), 1)
        self.assertEqual(self.reduce("sum_mib", [1024**2]), 1)
        self.assertEqual(self.reduce("largest_kib", [0, 1024]), 1)
        self.assertEqual(self.reduce("difference", 0, 1), -1)
        self.assertEqual(self.reduce("growth", 1, 0, 1), 1)
        self.assertEqual(self.reduce("peak_delta", [1, 1], 1), 0)
        self.assertEqual(self.reduce("per_thousand", 1, 1000), 1)
        self.assertEqual(self.reduce("percent", 1, 1), 100)
        self.assertEqual(self.reduce("scaling", 2, 1, 2), 100)
        self.assertEqual(self.reduce("integral", [0, 1], [0, 1], 1), 0.5)
        self.assertEqual(self.reduce("reduction", 1, 1), 0)
        self.assertEqual(self.reduce("relative_median", [1], [1]), 1)
        self.assertEqual(self.reduce("deviation", [0, 1, 2]), sqrt(2 / 3))
        self.assertEqual(self.reduce("dispersion", [1, 1]), 0)
        for op in ("mean", "median", "minimum", "maximum"):
            self.assertEqual(self.reduce(op, [1]), 1)

    def test_invalid_ratios_and_incomplete_tails(self):
        for value in (None, False, 0, -1, float("inf"), float("nan")):
            with self.assertRaises(ValueError):
                self.reduce("ratio", 1, value)
        for op in ("p95", "p99", "tail"):
            with self.assertRaises(ValueError):
                self.reduce(op, [1])
        with self.assertRaises(ValueError):
            self.reduce("relative_p95", [1], [1])
        self.assertEqual(diagnostics.percentile(range(1, 101), 99), 99)
        self.assertEqual(diagnostics.percentile(range(1, 21), 95), 19)

    def test_recovery_requires_order_and_confirmation(self):
        with self.assertRaises(ValueError):
            self.reduce("cooldown", [1, 0], [0, 0], 0)
        with self.assertRaises(ValueError):
            self.reduce("settle", [0, 1], [0, 0], 0)
        with self.assertRaises(ValueError):
            self.reduce("cooldown", [0, 1], [3, 3], 0)
        self.assertEqual(self.reduce("settle", [0, 5000], [0, 0], 0), 0)
        self.assertEqual(self.reduce("cooldown", [0, 1], [3, 2], 0), 1)

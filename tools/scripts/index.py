"""Web Analysis · prepare, collect, validate and report matched studies. Python 3.10+."""

import argparse
import json
import math
import re
from pathlib import Path
import sys

if __package__ in (None, ""):
    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from tools.diagnostics import RECIPES_BY_REF
from tools.drivers.contract import blank_adapter, blank_harness
from tools.protocol import PROFILES, REG, checks, measures, require, sources, validate_registry
from tools.report import score
from tools.study import draft, export, fields, freeze, preflight, private_target, validate, write


def parser():
    cli = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    sub = cli.add_subparsers(dest="action", required=True)
    describe = sub.add_parser("describe", help="inspect the protocol without executing or writing anything")
    describe.add_argument("profile", choices=[*PROFILES, "catalog"])
    init = sub.add_parser("init", help="create a blank private plan")
    init.add_argument("profile", choices=[*PROFILES, "catalog"])
    init.add_argument("draft", type=Path)
    init.add_argument("--ids", nargs="+", help="preregister distinct project IDs")
    init.add_argument(
        "--harness", type=Path, help="also create a blank harness next to the draft, requires --ids"
    )
    check = sub.add_parser("preflight", help="check a draft and its files without running commands")
    check.add_argument("draft", type=Path)
    lock = sub.add_parser("freeze", help="lock a plan and create its blank schedule")
    lock.add_argument("draft", type=Path)
    lock.add_argument("dest", type=Path)
    for verb, help_text in (
        ("collect", "execute the frozen workload, requires --execute"),
        ("validate", "verify recorded evidence"),
        ("score", "write private HTML and JSON"),
        ("export", "stage an allowlisted summary privately for review"),
    ):
        cmd = sub.add_parser(verb, help=help_text, allow_abbrev=False)
        cmd.add_argument("base", type=Path)
        cmd.add_argument("--plan-sha256", required=True)
        if verb == "collect":
            cmd.add_argument("--source", required=True, type=Path, help="root containing registered inputs")
            cmd.add_argument(
                "--execute", action="store_true", required=True, help="run trusted local commands"
            )
            cmd.add_argument("--resume", action="store_true", help="continue after a clean scheduled pause")
            cmd.add_argument("--blocks", type=int, help="pause after this many additional complete blocks")
        if verb in ("score", "export"):
            cmd.add_argument("--out", type=Path, required=True)
        if verb == "export":
            cmd.add_argument("--environment", required=True)
            cmd.add_argument("--reviewer", required=True)
            cmd.add_argument("--evidence", required=True)
    return cli


def description(track):
    p = PROFILES.get(track)
    optional = fields(track)
    return dict(
        version=REG["version"],
        profile=p,
        inputs=sources(p) if p else {},
        labels={m["name"]: REG["labels"][m["name"]] for m in measures(p)} if p else {},
        checks=checks(p) if p else [],
        adapter=blank_adapter(track) if p else None,
        optional=optional,
        recipes={k: RECIPES_BY_REF[k] for k in optional if k in RECIPES_BY_REF},
    )


def prepare(track, ids=None):
    plan = draft(track)
    if ids:
        require(
            len(set(ids)) == len(ids) and len(ids) >= 2 and all(re.fullmatch(r"[a-z0-9-]+", k) for k in ids),
            "supply at least two distinct IDs",
        )
        plan["entrants"] = [dict(plan["entrants"][0], id=k) for k in ids]
        if track != "catalog":
            plan["blocks"] = math.ceil(6 / len(ids)) * len(ids)
    return plan


def main():
    cli = parser()
    args = cli.parse_args()
    try:
        validate_registry()
        if args.action == "describe":
            print(json.dumps(description(args.profile), indent=2))
        elif args.action == "init":
            private_target(args.draft)
            plan = prepare(args.profile, args.ids)
            if args.harness:
                private_target(args.harness)
                require(
                    args.ids
                    and args.harness.parent.resolve() == args.draft.parent.resolve()
                    and args.draft.resolve() != args.harness.resolve()
                    and not args.draft.exists()
                    and not args.harness.exists(),
                    "supply --ids and two distinct new filenames in the same directory",
                )
                plan["inputs"]["harness"] = args.harness.name
                write(args.harness, blank_harness(args.profile, args.ids))
            write(args.draft, plan)
        elif args.action == "preflight":
            bundle = preflight(args.draft)
            print("Draft verified. Scheduled blocks:", len(bundle["order"]), "· no execution")
        elif args.action == "freeze":
            print(freeze(args.draft, args.dest))
        elif args.action == "collect":
            from tools.collect import collect

            collect(args.base, args.plan_sha256, args.source, args.resume, args.blocks)
        elif args.action == "validate":
            validate(args.base, args.plan_sha256)
            print("Evidence structure and file digests verified. Review the experiment independently.")
        elif args.action == "score":
            score(args.base, args.plan_sha256, args.out)
            print(args.out / "report.html")
        elif args.action == "export":
            export(args.base, args.plan_sha256, args.out, args.environment, args.reviewer, args.evidence)
            print("Private review candidate:", args.out)
    except (
        OSError,
        ValueError,
        RuntimeError,
        KeyError,
        TypeError,
        AttributeError,
        OverflowError,
        ImportError,
    ) as exc:
        cli.error(str(exc))


if __name__ == "__main__":
    main()

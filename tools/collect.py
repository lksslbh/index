"""Explicitly authorised, serial collection. No subprocesses on import or inspection."""

from __future__ import annotations

from contextlib import suppress
from datetime import datetime, timezone
from html import escape
import importlib.util
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import time

from tools.drivers.oracle import expected_output, verdict
from tools.protocol import PROFILES, digest, label, number, read, require
from tools.study import (
    atomic,
    checked_row,
    file_hash,
    file_inputs,
    fingerprint,
    job_description,
    pinned,
    private_target,
    relative,
    validate,
    validate_record,
    write,
)


def command_paths(cmd, source):
    require(
        isinstance(cmd, list) and cmd and all(label(x) for x in cmd),
        "commands must be nonempty argument lists",
    )
    local = source / cmd[0]
    path = str(local) if local.is_file() else shutil.which(str(cmd[0]))
    if not path or not Path(path).is_file() or not os.access(path, os.X_OK):
        raise ValueError(f"executable unavailable: {cmd[0]}")
    require(
        Path(path).suffix.lower() not in {".cmd", ".bat"}, "use an executable, not a shell script wrapper"
    )
    return [
        Path(path).absolute(),
        *((source / a).resolve() for a in cmd[1:] if len(a) < 240 and (source / a).is_file()),
    ]


def release_digest(source, name):
    root = relative(source, name, directory=True)
    require(root != source.resolve(), "release needs its own folder")
    files = {}
    for path in sorted(root.rglob("*")):
        require(not path.is_symlink(), "materialize release symlinks before registration")
        if path.is_file():
            files[path.relative_to(root).as_posix()] = file_hash(path)
    require(files, "empty release folder")
    return digest(files)


def cohort_policy(adapters):
    modes = {a["command"] == "builtin" for a in adapters.values()}
    require(len(modes) == 1, "do not mix built-in and custom collectors")
    require(
        len({isinstance(a["verify"], dict) for a in adapters.values()}) == 1,
        "use the same verification method across entrants",
    )
    if True in modes:
        keys = (
            "meter",
            "viewport",
            "body_sha256",
            "clients",
            "rate",
            "dispatch_tolerance_ms",
            "proof",
            "warmup",
        )
        settings = {
            digest({k: a["options"][k] for k in keys if k in a["options"]}) for a in adapters.values()
        }
        require(len(settings) == 1, "unmatched meter, workload or resource controls")


def inspect_harness(plan, source):
    """Resolve and hash files only. Do not import or invoke supplied code."""
    from tools.drivers.contract import inspect_options

    require(importlib.util.find_spec("psutil"), "install the collector dependencies")
    source = source.resolve()
    harness = read(relative(source, plan["inputs"]["harness"]))
    require(set(harness) == {"timeout_s", "cooldown_s", "files", "adapters"}, "invalid harness keys")
    require(
        number(harness["timeout_s"]) and harness["timeout_s"] > 0 and number(harness["cooldown_s"]),
        "define per-command timeout and cooldown in seconds",
    )
    require(
        isinstance(harness["files"], list)
        and all(label(k) and not k.startswith("@") for k in harness["files"])
        and len(set(harness["files"])) == len(harness["files"]),
        "invalid file manifest",
    )
    files = {name: fingerprint(source, name) for name in harness["files"]}
    require(set(harness["adapters"]) == {e["id"] for e in plan["entrants"]}, "need every adapter")
    cohort_policy(harness["adapters"])
    for entrant in plan["entrants"]:
        adapter = harness["adapters"][entrant["id"]]
        require(set(adapter) == {"artifact", "command", "verify", "options"}, "invalid adapter structure")
        require(
            label(adapter["artifact"]) and not adapter["artifact"].startswith("@"), "invalid artifact name"
        )
        files[adapter["artifact"]] = fingerprint(source, adapter["artifact"])
        require(files[adapter["artifact"]] == entrant["artifact_sha256"], "artifact digest mismatch")
        verify = adapter["verify"]
        if isinstance(verify, dict):
            require(set(verify) == {"observe", "expected"}, "expected observe command and answer file")
            answers = relative(source, verify["expected"])
            expected_output(plan["profile"], read(answers))
            answer_hash = file_hash(answers)
            require(
                files.setdefault("@expected", answer_hash) == answer_hash, "different verification answers"
            )
            commands = [verify["observe"]]
        else:
            commands = [verify]
        require(isinstance(adapter["options"], dict), "expected options object")
        if adapter["command"] == "builtin":
            files["@interpreter"] = file_hash(Path(sys.executable))
            options = adapter["options"]
            commands.extend(inspect_options(plan["profile"], options, source))
            if plan["profile"] == "tooling":
                files[options["edit_file"]] = fingerprint(source, options["edit_file"])
            else:
                files["@release:" + entrant["id"]] = release_digest(source, options["release"])
        else:
            commands.append(adapter["command"])
        require(adapter["command"] != commands[0], "use a separate verifier command")
        for command in commands:
            for path in command_paths(command, source):
                name = str(path.relative_to(source)) if path.is_relative_to(source) else str(path)
                require(not name.startswith("@"), "reserved filename")
                files[name] = file_hash(path)
    return harness, files


def progress(base, state, done, total, detail):
    stamp = datetime.now(timezone.utc).isoformat(timespec="seconds")
    refresh = '<meta http-equiv="refresh" content="5">' if state == "Running" else ""
    atomic(
        base / "progress.html",
        f"""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">{refresh}
<title>{state} · Web Analysis</title><style>
body{{font:16px/1.55 system-ui;max-width:660px;padding:6vw;margin:auto;background:#101217;color:#eee}}
small,p{{color:#bdc4cd;overflow-wrap:anywhere}}progress{{width:100%;accent-color:#ff872e}}b{{color:#ff994f}}
</style><small>WEB ANALYSIS · PRIVATE</small><h1>{state}</h1>
<b>{done} of {total} observations verified</b><p>{escape(detail)}</p>
<progress value="{done}" max="{total}"></progress><p>{stamp}</p></html>""",
    )
    print(f"{state} · {done}/{total} · {detail}", flush=True)


def stop_tree(process):
    """Stop only this job's remaining children when a driver times out."""
    import psutil

    try:
        root = psutil.Process(process.pid)
        children = root.children(recursive=True)
    except psutil.NoSuchProcess:
        return
    targets = [*reversed(children), root]
    for p in targets:
        with suppress(psutil.NoSuchProcess):
            p.terminate()
    _, alive = psutil.wait_procs(targets, timeout=2)
    for p in alive:
        with suppress(psutil.NoSuchProcess):
            p.kill()
    process.wait(timeout=5)


def invoke(command, source, job, dest, tag, timeout):
    output = dest / (tag + ".json")
    argv = [str(command_paths(command, source)[0]), *command[1:]]
    with output.open("xb") as out, (dest / (tag + ".log")).open("xb") as err:
        proc = subprocess.Popen(argv, cwd=source, shell=False, stdin=subprocess.PIPE, stdout=out, stderr=err)
        try:
            proc.communicate(json.dumps(job, allow_nan=False).encode("utf-8"), timeout=timeout)
        except BaseException as exc:
            stop_tree(proc)
            if isinstance(exc, subprocess.TimeoutExpired):
                raise ValueError(f"{tag} timed out") from exc
            raise
    require(proc.returncode == 0, f"{tag} exited {proc.returncode}, see private log")
    return read(output)


def run_slot(base, source, bundle, harness, pin, row, slot):
    track = bundle["plan"]["profile"]
    adapter = harness["adapters"][row["id"]]
    command = adapter["command"]
    if command == "builtin":
        command = [sys.executable, str(Path(__file__).with_name("drivers") / "run.py"), "--execute", pin]
    target = base / f"slot-{slot:05d}"
    target.mkdir(mode=0o700)
    job = job_description(bundle, pin, row, target, adapter["artifact"], adapter["options"])
    write(target / "job.json", job)
    timeout = harness["timeout_s"]
    trace = invoke(command, source, job, target, "trace", timeout)
    require(isinstance(trace, dict) and set(trace) == {"samples", "diagnostics"}, "invalid driver output")
    verify = adapter["verify"]
    request = dict(job, trace=str(target / "trace.json"))
    if isinstance(verify, dict):
        observed = invoke(verify["observe"], source, request, target, "observed", timeout)
        expected = relative(source, verify["expected"])
        require(file_hash(expected) == bundle["adapter_sha256"]["@expected"], "answer file changed")
        shutil.copyfile(expected, target / "expected.json")
        oracle = verdict(track, read(target / "expected.json"), observed)
        write(target / "oracle.json", oracle)
    else:
        oracle = invoke(verify, source, request, target, "oracle", timeout)
    require(set(oracle) == {"checks", "diagnostics"}, "invalid oracle output")
    require(not (trace["diagnostics"].keys() & oracle["diagnostics"].keys()), "conflicting diagnostics")
    proofs = {}
    for file in sorted(target.rglob("*")):
        require(not file.is_symlink(), "evidence cannot be a symlink")
        if file.is_file() and file.stat().st_size:
            name = file.relative_to(base).as_posix()
            proofs[name] = fingerprint(base, name)
    record = dict(
        plan_sha256=pin,
        block=row["block"],
        position=row["position"],
        id=row["id"],
        samples=trace["samples"],
        checks=oracle["checks"],
        evidence=proofs,
        diagnostics={**trace["diagnostics"], **oracle["diagnostics"]},
    )
    validate_record(base, track, pin, row, record, {})
    path = target / "record.json"
    write(path, record)
    row.update(record=path.relative_to(base).as_posix(), sha256=file_hash(path))
    checked_row(base, bundle, pin, row, {}, slot)


def verify_source(bundle, source):
    plan = bundle["plan"]
    require(file_inputs(plan, source) == bundle["inputs_sha256"], "registered input files changed")
    harness, files = inspect_harness(plan, source)
    require(files == bundle["adapter_sha256"], "adapter, verifier or artifact changed")
    return harness


def collect(base, pin, source, resume=False, blocks=None):
    base, source = base.resolve(), source.resolve()
    private_target(base)
    require(not source.is_relative_to(base), "source must be separate from the run directory")
    require(blocks is None or blocks > 0, "positive block count required")
    lock = base / ".collecting"
    with lock.open("x", encoding="utf-8") as f:
        f.write(datetime.now(timezone.utc).isoformat())
    try:
        bundle, data = pinned(base, pin)
        plan = bundle["plan"]
        require(plan["mode"] == "driver" and plan["profile"] in PROFILES, "not an executable study")
        require(
            not (base / "interrupted.json").exists(),
            "interrupted study, keep evidence and freeze a new study",
        )
        rows = data["rows"]
        total = len(rows)
        n = len(plan["entrants"])
        done = sum(bool(r["record"]) for r in rows)
        require(
            done < total and bool(done) == resume and done % n == 0,
            "expected fresh study or clean block boundary",
        )
        for i, row in enumerate(rows):
            if i >= done:
                require(row["record"] == row["sha256"] == "", "invalid pending slot")
            else:
                checked_row(base, bundle, pin, row, {}, i + 1)
        end = min(total, done + blocks * n) if blocks else total
        harness = verify_source(bundle, source)
        try:
            while done < end:
                row = rows[done]
                detail = f"Block {row['block']} · {row['id']}"
                progress(base, "Running", done, total, detail + " · verifying inputs")
                harness = verify_source(bundle, source)
                progress(base, "Running", done, total, detail + " · cooldown and measurement")
                time.sleep(harness["cooldown_s"])
                run_slot(base, source, bundle, harness, pin, row, done + 1)
                done += 1
                write(base / "observations.json", data, replace=True)
            verify_source(bundle, source)
            if done == total:
                validate(base, pin)
                progress(base, "Complete", done, total, "Evidence verified. Review before reporting.")
            else:
                progress(base, "Paused", done, total, "Clean block boundary. Use --resume to continue.")
        except BaseException as exc:
            write(base / "interrupted.json", dict(verified=done, reason=type(exc).__name__))
            progress(
                base,
                "Interrupted",
                done,
                total,
                "Retain this study and review the private logs. Do not skip failed slots.",
            )
            raise
    finally:
        lock.unlink(missing_ok=True)

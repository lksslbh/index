"""Verified long-lived host protocol for JavaScript engines, runtimes and desktop apps."""

from __future__ import annotations

from contextlib import nullcontext
import json
from statistics import median
import time

from tools.protocol import loads, number, require
from tools.drivers.instruments import child, clock, milliseconds


def receive(session, proc, action, seq=0, *, started=None):
    request = dict(action=action, sequence=seq, seed=session.job["seed"])
    if started is None:
        payload = (json.dumps(request) + "\n").encode()
        started = clock()
        proc.stdin.write(payload)
        proc.stdin.flush()
    response = proc.stdout.readline(2**20)
    elapsed = milliseconds(started)
    reply = loads(response)
    require(
        reply["action"] == action
        and type(reply["sequence"]) is int
        and reply["sequence"] == seq
        and reply["proof"] == session.opt["proof"],
        f"unverified {action} response",
    )
    session.details.append(dict(request=request, response=reply, elapsed_ms=elapsed))
    if action == "scroll":
        session.samples["frames_ms"].extend(reply["frames_ms"])
    if action == "key":
        require(
            number(reply["present_ms"]) and 0 < reply["present_ms"] <= elapsed,
            "key response must include verified input-to-presentation time",
        )
        return reply["present_ms"]
    return elapsed


def run(session):
    session.release()
    track = session.job["profile"]
    native = track == "native"
    for i in range(5):
        scope = session.window("launch", active=False, io=True) if native else nullcontext()
        with scope as tree:
            start = clock()
            with child(session, "launch", f"cold-{i}", protocol=True) as proc:
                if tree:
                    tree.attach(proc.pid)
                elapsed = receive(session, proc, "ready", started=start)
                session.samples["cold_ms"].append(elapsed)
    with child(session, "launch", "steady", protocol=True) as proc:
        receive(session, proc, "ready", started=clock())
        for i in range(session.opt.get("warmup", 0)):
            receive(session, proc, "warmup", i)
        with session.window("work", pid=proc.pid, io=track == "runtime"):
            count, action = {"engine": (30, "batch"), "runtime": (30, "job"), "native": (50, "key")}[track]
            for i in range(count):
                session.samples["warm_ms"].append(receive(session, proc, action, i))
            if native:
                receive(session, proc, "scroll")
        if "idle_mib" in session.samples:
            time.sleep(6)
            with session.window("idle", pid=proc.pid, active=False, idle=True):
                time.sleep(1)
        if native:
            session.extra("Desktop.post_idle", median(session.samples["idle_mib"]))
        receive(session, proc, "shutdown")
        require(proc.wait(timeout=5) == 0, "host did not shut down cleanly")

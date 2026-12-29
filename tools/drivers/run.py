"""Built-in driver dispatch. Invoked only by the authorised collection command."""

import json
from pathlib import Path
import sys

if __package__ in (None, ""):
    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from tools.drivers import browser, host, server
from tools.drivers.instruments import Session
from tools.protocol import digest, loads, metric_values, read, require, sha, validate_diagnostics
from tools.study import job_description, pinned, private_target

DRIVERS = dict(
    web=browser.run,
    tooling=browser.run,
    server=server.run,
    runtime=host.run,
    engine=host.run,
    native=host.run,
)


def main():
    if len(sys.argv) != 3 or sys.argv[1] != "--execute" or not sha(sys.argv[2]):
        raise SystemExit("Use tools/scripts/index.py collect with a frozen plan and --execute.")
    pin = sys.argv[2]
    job = loads(sys.stdin.buffer.read())
    target = Path(job["output"]).resolve()
    base = target.parent
    private_target(base)
    require((base / ".collecting").is_file(), "driver requires an active collection")
    bundle, data = pinned(base, pin)
    slot = next((i for i, row in enumerate(data["rows"]) if not row["record"]), None)
    if slot is None or target != base / f"slot-{slot + 1:05d}":
        raise ValueError("driver invoked out of schedule")
    expected = job_description(bundle, pin, data["rows"][slot], target, job["artifact"], job["options"])
    require(digest(job) == digest(expected) == digest(read(target / "job.json")), "unregistered job")
    session = Session(job)
    track = job["profile"]
    DRIVERS[track](session)
    trace = session.finish()
    metric_values(track, trace["samples"])
    validate_diagnostics(track, trace["diagnostics"])
    print(json.dumps(trace, allow_nan=False))


if __name__ == "__main__":
    main()

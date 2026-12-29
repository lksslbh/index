"""Static validation of built-in driver configuration. No executable probing."""

from __future__ import annotations

import importlib.util
from urllib.parse import urlsplit

from tools.protocol import label, number, require, sha
from tools.study import relative

COMMON = {"release", "meter"}
KEYS = {
    "web": {"serve", "url", "ready", "actions", "scroll", "viewport"},
    "tooling": {"clean", "build", "serve", "url", "ready", "edit_file", "token", "revision", "viewport"},
    "server": {"serve", "url", "body_sha256", "rate", "clients", "dispatch_tolerance_ms"},
    "engine": {"launch", "warmup", "proof"},
    "runtime": {"launch", "warmup", "proof"},
    "native": {"launch", "proof"},
}


def inspect_options(track, options, source):
    keys = COMMON | KEYS[track]
    require(set(options) == keys, f"{track} needs {sorted(keys)}")
    require(label(options["release"]) and options["release"] != ".", "declare a dedicated release tree")
    if track != "tooling":
        relative(source, options["release"], directory=True)
    else:
        release = (source / options["release"]).resolve()
        require(
            release != source and release.is_relative_to(source) and not options["release"].startswith("/"),
            "invalid build directory",
        )
    commands = [options[k] for k in ("serve", "launch", "clean", "build") if k in keys]
    meter = options["meter"]
    require(
        set(meter) == {"read", "idle_w", "resolution_j", "boundary"}
        and label(meter["boundary"])
        and number(meter["idle_w"])
        and number(meter["resolution_j"])
        and meter["resolution_j"] > 0,
        "provide calibrated meter command, boundary, resolution and idle baseline",
    )
    commands.append(meter["read"])
    if "launch" in keys:
        require(sha(options["proof"]), "register the expected operation digest")
    if "warmup" in keys:
        require(type(options["warmup"]) is int and options["warmup"] >= 1, "specify a fixed warmup count")
    if "url" in keys:
        url = urlsplit(options["url"])
        require(
            url.scheme == "http"
            and url.hostname in ("localhost", "127.0.0.1", "::1")
            and url.port
            and not url.username
            and not url.password
            and not url.fragment,
            "use a dedicated loopback HTTP endpoint with explicit port",
        )
    if "viewport" in keys:
        require(importlib.util.find_spec("playwright"), "install Playwright for browser workloads")
        require(
            len(options["viewport"]) == 2 and all(type(v) is int and v > 0 for v in options["viewport"]),
            "expected viewport width and height",
        )
        require(label(options["ready"]), "specify a readiness selector")
    if track == "web":
        require(
            len(options["actions"]) == 6
            and all(
                set(a) == {"click", "after"} and label(a["click"]) and label(a["after"])
                for a in options["actions"]
            ),
            "six click and visible-result selector pairs required",
        )
        require(label(options["scroll"]), "specify the scroll container")
    elif track == "tooling":
        edit = relative(source, options["edit_file"])
        require(not edit.is_relative_to(release), "edit outside the build destination")
        require(
            label(options["token"])
            and edit.read_text(encoding="utf-8").count(options["token"]) == 1
            and label(options["revision"]),
            "expected one unique edit token and a revision selector",
        )
    elif track == "server":
        require(
            sha(options["body_sha256"])
            and all(type(options[k]) is int and options[k] >= 1 for k in ("rate", "clients"))
            and number(options["dispatch_tolerance_ms"])
            and options["dispatch_tolerance_ms"] > 0,
            "expected body digest, rate, workers and clock tolerance",
        )
    return commands


def blank_adapter(track):
    """A form for an implementation owner. Never executed or populated with observations."""
    options = {}
    for name in sorted(COMMON | KEYS[track]):
        if name in {"clean", "build", "serve", "launch"}:
            options[name] = []
        elif name == "meter":
            options[name] = dict(read=[], idle_w=None, resolution_j=None, boundary="")
        elif name == "viewport":
            options[name] = [None, None]
        elif name == "actions":
            options[name] = [dict(click="", after="") for _ in range(6)]
        elif name in {"clients", "warmup", "rate", "dispatch_tolerance_ms"}:
            options[name] = None
        else:
            options[name] = ""
    return dict(artifact="", command="builtin", verify=dict(observe=[], expected=""), options=options)


def blank_harness(track, ids):
    require(track in KEYS, "catalogue mode does not launch drivers")
    return dict(
        timeout_s=None, cooldown_s=None, files=[], adapters={name: blank_adapter(track) for name in ids}
    )

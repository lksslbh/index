"""Compare independently observed JSON outputs with preregistered, withheld answers."""

from __future__ import annotations

from tools.protocol import PROFILES, checks, digest, require


def expected_output(profile, expected):
    require(
        isinstance(expected, dict) and set(expected) == set(checks(PROFILES[profile])),
        "supply one independent reference for every required and supporting check",
    )
    require(all(v is not None for v in expected.values()), "null is not an expected result")
    return expected


def verdict(profile, expected, observed):
    expected_output(profile, expected)
    require(
        isinstance(observed, dict) and set(observed) == {"observations", "diagnostics"},
        "observer must provide observations and diagnostics",
    )
    values = observed["observations"]
    require(
        isinstance(values, dict)
        and set(values) == set(expected)
        and all(x is not None for x in values.values()),
        "missing or extra observed output",
    )
    return dict(
        checks={key: digest(values[key]) == digest(oracle) for key, oracle in expected.items()},
        diagnostics=observed["diagnostics"],
    )

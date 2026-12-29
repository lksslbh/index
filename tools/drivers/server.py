"""Scheduled loopback HTTP/1.1 replay. The frozen verifier checks independent service semantics."""

from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor
import hashlib
from http.client import HTTPConnection, HTTPResponse
from io import BufferedReader
import socket
from statistics import median
import threading
import time
from urllib.parse import urlsplit

from tools.drivers.instruments import child, clock, milliseconds
from tools.protocol import nearest, require


def endpoint(url):
    target = urlsplit(url)
    return target.hostname, target.port, (target.path or "/") + ("?" + target.query if target.query else "")


def unused(url):
    host, port, _ = endpoint(url)
    try:
        socket.create_connection((host, port), timeout=1).close()
    except ConnectionRefusedError:
        return
    raise ValueError("loopback port must be free before launch")


def ready(url, process):
    host, port, _ = endpoint(url)
    until = time.monotonic() + 30
    while time.monotonic() < until:
        require(process.poll() is None, "target exited before readiness")
        try:
            socket.create_connection((host, port), timeout=1).close()
            return
        except ConnectionRefusedError:
            time.sleep(0.01)
    raise ValueError("target readiness timeout")


class WireReader(BufferedReader):
    """Count bytes consumed from the HTTP response, including chunk framing and headers."""

    def __init__(self, source):
        super().__init__(source)
        self.count = 0

    def readinto(self, buffer):
        total = super().readinto(buffer)
        self.count += total or 0
        return total

    def read(self, *args):
        data = super().read(*args)
        self.count += len(data)
        return data

    def readline(self, *args):
        data = super().readline(*args)
        self.count += len(data)
        return data


class Response(HTTPResponse):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Replace the initial buffer before it reads any bytes. Stacking buffered readers
        # can block keep-alive while an inner reader waits for an entire buffer.
        self.reader = self.fp = WireReader(self.fp.detach())


class Connection(HTTPConnection):
    response_class = Response
    sent = 0

    def send(self, data):
        self.sent += len(data)
        super().send(data)


def request(connection, path, expected, scheduled_ns):
    began = clock()
    connection.sent = 0
    connection.request("GET", path)
    response = connection.getresponse()
    first = response.read(1)
    first_ms = milliseconds(scheduled_ns)
    raw = first + response.read()
    elapsed = milliseconds(scheduled_ns)
    require(
        response.status == 200 and hashlib.sha256(raw).hexdigest() == expected,
        "invalid response, retain this attempt",
    )
    return dict(
        latency=elapsed,
        first_ms=first_ms,
        queue=(began - scheduled_ns) / 1e6,
        body=len(raw),
        response_bytes=response.reader.count,
        bytes=connection.sent + response.reader.count,
    )


class Replay:
    def __init__(self, session):
        self.session = session
        self.local = threading.local()
        self.connections = []
        self.host, self.port, self.path = endpoint(session.opt["url"])

    def send(self, slot):
        if not hasattr(self.local, "conn"):
            self.local.conn = Connection(self.host, self.port, timeout=10)
            self.connections.append(self.local.conn)
        return request(self.local.conn, self.path, self.session.opt["body_sha256"], slot)

    def replay(self, pool, seconds):
        rate = self.session.opt["rate"]
        pending = []
        start = clock()
        for i in range(rate * seconds):
            due = start + i * 1_000_000_000 // rate
            remaining = due - clock()
            if remaining > 0:
                time.sleep(remaining / 1e9)
            require(
                milliseconds(due) <= self.session.opt["dispatch_tolerance_ms"],
                "client missed dispatch tolerance",
            )
            pending.append(pool.submit(self.send, due))
        time.sleep(max(0, (start + seconds * 1e9 - clock()) / 1e9))
        results = [future.result() for future in pending]
        require(
            milliseconds(start) <= seconds * 1000 + self.session.opt["dispatch_tolerance_ms"],
            "arrival trace did not drain by the frozen deadline",
        )
        return results

    def close(self):
        for conn in self.connections:
            conn.close()


def run(session):
    session.release()
    url = session.opt["url"]
    ref = session.opt["body_sha256"]
    host, port, path = endpoint(url)
    for i in range(5):
        unused(url)
        start = clock()
        with child(session, "serve", f"cold-{i}") as proc:
            ready(url, proc)
            conn = Connection(host, port, timeout=10)
            try:
                event = request(conn, path, ref, start)
            finally:
                conn.close()
            session.samples["cold_ms"].append(event["latency"])
            session.details.append(event)
    unused(url)
    with child(session, "serve", "steady") as proc:
        ready(url, proc)
        replay = Replay(session)
        try:
            with ThreadPoolExecutor(max_workers=session.opt["clients"]) as pool:
                replay.replay(pool, 30)
                with session.window("replay", pid=proc.pid):
                    events = replay.replay(pool, 60)
        finally:
            replay.close()
    session.details.extend(events)
    session.samples["warm_ms"] = [event["latency"] for event in events]
    session.samples["traffic_bytes"].append(sum(event["bytes"] for event in events))
    session.extra("Service.offered", session.opt["rate"])
    session.extra("Service.cold_request", median(session.samples["cold_ms"]))
    session.extra("Service.latency_p50", median(session.samples["warm_ms"]))
    if len(events) >= 100:
        session.extra("Service.latency_p99", nearest(session.samples["warm_ms"], 99))
    if all(event["body"] for event in events):
        session.extra("Service.first_byte", median(event["first_ms"] for event in events))
    session.extra("Outcomes.throughput", len(events) / 60)
    session.extra("Service.wire_bytes", sum(event["response_bytes"] for event in events) / len(events) / 1024)
    session.extra(
        "Disk & network.protocol_overhead", sum(e["bytes"] - e["body"] for e in events) / len(events) / 1024
    )

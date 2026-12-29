"""Instrumentation shared by local drivers. Account for the target tree, never the controller."""

from __future__ import annotations

from contextlib import contextmanager
from itertools import pairwise
from pathlib import Path
from statistics import median, pstdev
import subprocess
import threading
import time

from tools.collect import command_paths, stop_tree
from tools.protocol import HARDWARE, applicable, loads, nearest, number, require, work_units
from tools.study import file_hash, write


def argv(command):
    return [str(command_paths(command, Path.cwd())[0]), *command[1:]]


def clock():
    return time.perf_counter_ns()


def milliseconds(start):
    return (clock() - start) / 1_000_000


def meter_read(config):
    """Read a trusted cumulative energy counter, optionally with a cumulative I/O counter."""
    start = clock()
    response = subprocess.run(
        argv(config["read"]), stdin=subprocess.DEVNULL, capture_output=True, check=True, timeout=10
    )
    end = clock()
    reading = loads(response.stdout)
    require(
        set(reading) in ({"joules"}, {"joules", "io_bytes"}) and number(reading["joules"]),
        "meter must return cumulative unwrapped joules",
    )
    if "io_bytes" in reading:
        require(type(reading["io_bytes"]) is int and reading["io_bytes"] >= 0, "invalid I/O meter")
    return dict(reading, t_ns=(start + end) // 2, read_ns=end - start)


class ProcessSamples:
    """Keep a per-PID high water mark so a child exit does not subtract its previous work."""

    def __init__(self):
        self.process = None
        self.records = []
        self.last = {}
        self.error = None
        self.done = threading.Event()
        self.thread = threading.Thread(target=self._sample, daemon=True)

    def attach(self, pid, *, existing=False):
        import psutil

        self.process = psutil.Process(pid)
        self.existing = existing
        self._tick()
        self.thread.start()

    def _tick(self):
        import psutil

        if self.process is None:
            raise ValueError("attach the target before sampling")
        now, rss, count, threads = clock(), 0, 0, 0
        try:
            children = self.process.children(recursive=True)
        except psutil.NoSuchProcess:
            return
        for proc in [self.process, *children]:
            try:
                with proc.oneshot():
                    identity = (proc.pid, proc.create_time())
                    cpu = proc.cpu_times()
                    resident = proc.memory_info().rss
                    thread_count = proc.num_threads()
                    try:
                        counters = getattr(proc, "io_counters", None)
                        if counters is None:
                            raise NotImplementedError("I/O counter requires platform support")
                        io = counters()
                        traffic = io.read_bytes + io.write_bytes
                    except (AttributeError, NotImplementedError, psutil.AccessDenied):
                        traffic = None
            except (psutil.NoSuchProcess, psutil.ZombieProcess):
                continue
            count += 1
            rss += resident
            threads += thread_count
            total = (cpu.user + cpu.system) * 1000
            if identity not in self.last:
                prior = self.existing and not self.records
                self.last[identity] = [total if prior else 0, traffic if prior else 0, 0, None]
            self.last[identity][2:] = [total, traffic]
        if count and rss:
            self.records.append(
                dict(
                    t_ns=now,
                    rss_mib=rss / 2**20,
                    processes=count,
                    threads=threads,
                    cpu_ms=self.cpu,
                    io_bytes=self.io,
                )
            )

    @property
    def cpu(self):
        return sum(end - start for start, _, end, _ in self.last.values())

    @property
    def io(self):
        if any(a is None or b is None for _, a, _, b in self.last.values()):
            return None
        return sum(end - start for _, start, _, end in self.last.values())

    def _sample(self):
        try:
            deadline = time.perf_counter()
            while not self.done.is_set():
                deadline += 0.010
                if self.done.wait(max(0, deadline - time.perf_counter())):
                    break
                self._tick()
                deadline = max(deadline, time.perf_counter() - 0.010)
        except BaseException as exc:
            self.error = exc

    def stop(self):
        self.done.set()
        if self.thread.ident is not None:
            self.thread.join()

    def close(self):
        self.stop()
        if self.thread.ident is not None:
            if self.error:
                raise self.error
            self._tick()
        require(len(self.records) >= 2, "insufficient process samples, use an external recorder")


class Session:
    def __init__(self, job):
        self.job = job
        self.opt = job["options"]
        self.out = Path(job["output"])
        self.samples = {k: [] for k in job["series"]}
        self.diagnostics = {}
        self.details = []
        self.cpu_ms = 0.0
        self.net_joules = 0.0
        self.integrated_rss = 0.0
        self.sequence = 0

    def extra(self, ref, value):
        if applicable(HARDWARE[ref], self.job["profile"]):
            self.diagnostics[ref] = value

    def release(self, tag="release"):
        root = Path(self.opt["release"]).resolve()
        require(root.is_relative_to(Path.cwd()) and root != Path.cwd(), "invalid release path")
        files, hashes, duplicates, maps, total = {}, set(), 0, 0, 0
        for path in sorted(root.rglob("*")):
            require(not path.is_symlink(), "materialize release symlinks before recording size")
            if not path.is_file():
                continue
            size = path.stat().st_size
            if path.suffix == ".map" and self.job["profile"] in ("web", "tooling"):
                maps += size
                continue
            fingerprint = file_hash(path)
            files[path.relative_to(root).as_posix()] = dict(size=size, sha256=fingerprint)
            if fingerprint in hashes:
                duplicates += size
            hashes.add(fingerprint)
            total += size
        require(total > 0, "empty release directory")
        write(self.out / (tag + ".json"), files)
        if tag == "release":
            self.samples["release_bytes"].append(total)
            self.extra("Packaging and deployment.artifact_count", len(files))
            self.extra("Output & delivery.duplicate_output_bytes", duplicates / 1024)
            self.extra("Output & delivery.source_map_footprint", maps / 1024)
            if self.job["scale"] == "minimal":
                self.extra("Output & delivery.minimum_working_artifact", total / 1024)
        return files

    @contextmanager
    def window(self, tag, *, pid=None, active=True, io=False, idle=False):
        """Attach before starting work or immediately after spawning a cold process."""
        tree = ProcessSamples()
        meter = self.opt["meter"]
        if pid is not None:
            tree.attach(pid, existing=True)
        try:
            start = meter_read(meter) if active or io else None
            yield tree
            end = meter_read(meter) if active or io else None
        except BaseException:
            tree.stop()
            raise
        tree.close()
        self.sequence += 1
        write(
            self.out / f"window-{self.sequence:02d}.json",
            dict(phase=tag, start=start, end=end, process_tree=tree.records),
        )
        if idle:
            self.samples["idle_mib"].extend(row["rss_mib"] for row in tree.records)
            elapsed_ms = (tree.records[-1]["t_ns"] - tree.records[0]["t_ns"]) / 1e6
            if elapsed_ms > 0:
                self.extra("Resources.idle_cpu", 100 * tree.cpu / elapsed_ms)
        if start is None or end is None:
            require(idle and not active and not io, "missing meter readings")
            return
        if active:
            seconds = (end["t_ns"] - start["t_ns"]) / 1e9
            net = end["joules"] - start["joules"] - meter["idle_w"] * seconds
            require(
                seconds > 0 and net >= meter["resolution_j"], "net energy below resolution or counter reset"
            )
            require(tree.cpu > 0, "CPU below counter resolution, use a higher resolution adapter")
            self.cpu_ms += tree.cpu
            self.net_joules += net
            self.samples["rss_mib"].extend(row["rss_mib"] for row in tree.records)
            self.integrated_rss += sum(
                (b["t_ns"] - a["t_ns"]) / 1e9 * (a["rss_mib"] + b["rss_mib"]) / 2
                for a, b in pairwise(tree.records)
            )
            for key in ("processes", "threads"):
                ref = "Resources." + key
                self.extra(ref, max(self.diagnostics.get(ref, 0), max(row[key] for row in tree.records)))
        if io:
            require(("io_bytes" in start) == ("io_bytes" in end), "I/O meter changed during the window")
            if "io_bytes" in start:
                traffic = end["io_bytes"] - start["io_bytes"]
            else:
                traffic = tree.io
            require(traffic is not None and traffic >= 0, "missing I/O counter, supply a metered adapter")
            self.samples["traffic_bytes"].append(traffic)

    def finish(self):
        s = self.samples
        s["cpu_ms"].append(self.cpu_ms)
        s["net_joules"].append(self.net_joules)
        warm = s["warm_ms"]
        units = work_units(self.job["profile"], s)
        self.extra("Memory.memory_over_time", self.integrated_rss / units)
        self.extra("CPU.cpu_time_per_operation", self.cpu_ms / units)
        if self.job["profile"] != "web":
            self.extra("Outcomes.cold_p50", median(s["cold_ms"]))
        mid = median(warm)
        self.extra("Outcomes.jitter", median(abs(x - mid) for x in warm))
        self.extra("Outcomes.warm_p50", median(warm))
        self.extra("Outcomes.warm_p95", nearest(warm, 95))
        if len(warm) >= 100:
            self.extra("Outcomes.warm_p99", nearest(warm, 99))
            self.extra("Latency & scaling.tail_amplification", nearest(warm, 99) / median(warm))
        self.extra("Outcomes.worst", max(warm))
        self.extra("Resources.energy", self.net_joules / units)
        if "frames_ms" in s:
            intervals = s["frames_ms"]
            missed = sum(max(0, round(ms / (1000 / 60)) - 1) for ms in intervals)
            self.extra("Interface.frame_p95", nearest(intervals, 95))
            self.extra("Rendering.animation_p99", nearest(intervals, 99))
            self.extra("Interface.dropped", 100 * missed / (len(intervals) + missed))
            self.extra("Graphics & interaction.longest_visible_stall", max(intervals))
            self.extra("Graphics & interaction.frame_pacing_variability", pstdev(intervals))
        write(self.out / "events.json", self.details)
        return dict(samples=s, diagnostics=self.diagnostics)


@contextmanager
def child(session, name, tag, *, protocol=False):
    """A child only owns its process tree. The parent is responsible for its lifetime."""
    with (session.out / (tag + ".log")).open("xb") as log:
        cmd = argv(session.opt[name])
        proc = subprocess.Popen(
            cmd,
            stdin=subprocess.PIPE if protocol else subprocess.DEVNULL,
            stdout=subprocess.PIPE if protocol else log,
            stderr=log,
        )
        try:
            yield proc
        finally:
            if proc.poll() is None:
                stop_tree(proc)
            for stream in (proc.stdin, proc.stdout):
                if stream:
                    stream.close()

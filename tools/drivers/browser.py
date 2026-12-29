"""Chromium and build adapters for a pinned local website or build fixture."""

from __future__ import annotations

from contextlib import contextmanager
import gzip
import hashlib
from pathlib import Path
from statistics import median
import subprocess

from tools.drivers.instruments import argv, child, clock, milliseconds
from tools.drivers.server import ready, unused
from tools.protocol import nearest, require
from tools.study import relative

CAPTURE = """() => {
    window.__waLCP = 0;
    window.__waTasks = [];
    performance.setResourceTimingBufferSize(10000);
    new PerformanceObserver(list => {
        for (const e of list.getEntries()) window.__waTasks.push([e.startTime,e.duration]);
    }).observe({type:'longtask',buffered:true});
    new PerformanceObserver(list => {
        for (const e of list.getEntries()) window.__waLCP = e.startTime;
    }).observe({type:'largest-contentful-paint',buffered:true});
}"""
COLD = """() => {
  const nav = performance.getEntriesByType('navigation')[0];
  const resources = performance.getEntriesByType('resource');
  const paint = name => performance.getEntriesByName(name)[0]?.startTime;
  const tasks = window.__waTasks;
  return {
    html: nav.encodedBodySize / 1024,
    requests: 1 + resources.length,
    dom_nodes: document.evaluate('count(//node())', document, null, XPathResult.NUMBER_TYPE).numberValue,
    ttfb: nav.responseStart, fcp: paint('first-contentful-paint'),
    first_paint: paint('first-paint'),
    blocking: tasks.reduce((t,v)=>t+Math.max(0,v[1]-50),0),
    long_tasks: tasks.length,
  };
}"""
# Check the display on a blank document. A slow application is a valid result.
REFRESH = """() => new Promise(resolve => {
  let last, gaps=[];
  function step(t) {
    if(last!==undefined) gaps.push(t-last);
    if(gaps.length===30)return resolve(gaps);
    last=t;
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})"""
SCROLL = """(el) => new Promise((resolve, reject) => {
  if(el.scrollHeight<=el.clientHeight)return reject(Error('no scroll area'));
  let last, gaps=[];
  function step(t) {
    if(last!==undefined) gaps.push(t-last);
    if(gaps.length===660)return resolve(gaps);
    el.scrollTop = (el.scrollHeight-el.clientHeight) * (gaps.length + 1)/660;
    last=t;
    requestAnimationFrame(step);
  }
  el.scrollTop=0;
  requestAnimationFrame(step);
})"""


@contextmanager
def browser_page(pw, opt):
    browser = pw.chromium.launch()
    try:
        w, h = opt["viewport"]
        context = browser.new_context(
            viewport={"width": w, "height": h},
            device_scale_factor=1,
            service_workers="block",
            locale="en-US",
            timezone_id="UTC",
        )
        page = context.new_page()
        page.set_default_timeout(30000)
        yield browser, page
    finally:
        browser.close()


def after_paint(page):
    return page.evaluate(
        "() => new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(performance.now()))))"
    )


def page_ready(page, url, selector):
    response = page.goto(url, wait_until="load")
    require(response and response.ok, "page load failed")
    page.locator(selector).wait_for(state="visible")
    return after_paint(page)


def web(session, pw):
    opt, s = session.opt, session.samples
    session.release()
    unused(opt["url"])
    visits = []
    with child(session, "serve", "web") as server:
        ready(opt["url"], server)
        for i in range(5):
            with browser_page(pw, opt) as (browser, page):
                info = browser.new_browser_cdp_session().send("SystemInfo.getProcessInfo")
                pid = next(proc["id"] for proc in info["processInfo"] if proc["type"] == "browser")
                page.add_init_script("(" + CAPTURE + ")()")
                cdp = page.context.new_cdp_session(page)
                cdp.send("Network.enable")
                completed = {}
                cdp.on(
                    "Network.loadingFinished",
                    lambda e, events=completed: events.update({e["requestId"]: int(e["encodedDataLength"])}),
                )
                resources = {}
                cdp.on(
                    "Network.responseReceived",
                    lambda e, types=resources: types.update({e["requestId"]: e["type"]}),
                )
                scripts = []
                page.on(
                    "response",
                    lambda r, responses=scripts: (
                        responses.append(r) if r.request.resource_type == "script" else None
                    ),
                )
                if i == 4:
                    intervals = page.evaluate(REFRESH)
                    session.details.append(dict(blank_refresh_ms=intervals))
                    require(14 <= median(intervals) <= 19, "verify 60 Hz presentation before comparison")
                with session.window("visit", pid=pid):
                    page_ready(page, opt["url"], opt["ready"])
                    page.wait_for_function("window.__waLCP > 0")
                    s["cold_ms"].append(page.evaluate("window.__waLCP"))
                    traffic = sum(completed.values())
                    require(traffic > 0, "no network trace")
                    s["traffic_bytes"].append(traffic)
                    details = page.evaluate(COLD)
                    for name, kinds in (("css", {"Stylesheet"}), ("images", {"Image", "Font"})):
                        details[name] = (
                            sum(size for key, size in completed.items() if resources.get(key) in kinds) / 1024
                        )
                    visits.append(details)
                    cold_scripts = tuple(scripts)
                    cold_bodies = [r.body() for r in cold_scripts if r.ok]
                    for action in opt["actions"]:
                        proof = page.locator(action["after"])
                        require(not proof.is_visible(), "action result already visible")
                        page.evaluate("""() => {
                          window.__waInput=null;
                          addEventListener('pointerdown',e=>window.__waInput=e.timeStamp,
                                           {capture:true,once:true});
                        }""")
                        page.locator(action["click"]).click()
                        proof.wait_for(state="visible")
                        presented = after_paint(page)
                        start = page.evaluate("window.__waInput")
                        require(start is not None, "action did not receive the expected input")
                        s["warm_ms"].append(presented - start)
                    details["interaction_tasks"] = (
                        page.evaluate("window.__waTasks.length") - details["long_tasks"]
                    )
                    journey_scripts = tuple(scripts)
                    later_scripts = [r.body() for r in journey_scripts[len(cold_scripts) :] if r.ok]
                    details["js_raw"] = sum(map(len, cold_bodies + later_scripts)) / 1024
                    s["repeat_ms"].append(page_ready(page, opt["url"], opt["ready"]))
                s["js_bytes"].append(
                    sum(len(gzip.compress(body, compresslevel=9, mtime=0)) for body in cold_bodies)
                )
                session.details.append(
                    dict(
                        visit=i,
                        traffic=traffic,
                        performance=details,
                        script_bodies=[
                            {"bytes": len(b), "digest": hashlib.sha256(b).hexdigest()} for b in cold_bodies
                        ],
                    )
                )
                if i == 4:
                    s["frames_ms"] = page.locator(opt["scroll"]).evaluate(SCROLL)

    for name in ("html", "requests", "dom_nodes", "ttfb", "fcp", "blocking", "js_raw", "css", "images"):
        if all(name in v for v in visits):
            session.extra("Page delivery." + name, median(v[name] for v in visits))
    if all("first_paint" in v for v in visits):
        session.extra("Interface.first_paint", median(v["first_paint"] for v in visits))
    session.extra("Rendering.long_tasks", sum(v["interaction_tasks"] for v in visits))
    session.extra("Page delivery.lcp_p75", nearest(s["cold_ms"], 75))
    session.extra("Page delivery.interaction_p75", nearest(s["warm_ms"], 75))
    session.extra("Page delivery.repeat_visit", median(s["repeat_ms"]))


def build(session, tag, *, cold):
    start = clock()
    with child(session, "build", tag) as proc:
        if cold:
            session.build_tree.attach(proc.pid)
        require(proc.wait() == 0, f"{tag} failed")
    return milliseconds(start)


def tooling(session, pw):
    opt, s = session.opt, session.samples
    edit = relative(Path.cwd(), opt["edit_file"])
    original = edit.read_bytes()
    token = opt["token"].encode()
    subprocess.run(argv(opt["clean"]), stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, check=True)
    with session.window("clean build", io=True) as tree:
        session.build_tree = tree
        s["cold_ms"].append(build(session, "cold-build", cold=True))
    cold = session.release()
    s["repeat_ms"].append(build(session, "warm-build", cold=False))
    warm = session.release("warm-release")
    require(cold.keys() == warm.keys(), "warm build produced a different file set")
    unused(opt["url"])
    with browser_page(pw, opt) as (_, page):
        run_development(session, page, edit, original, token)
    session.extra("Toolchain.first_edit", s["warm_ms"][0])
    session.extra("Toolchain.hmr_p50", median(s["warm_ms"]))
    session.extra("Toolchain.build_rate", 1_000_000 / s["cold_ms"][0])
    session.extra("Toolchain.warm_build", s["repeat_ms"][0])
    session.extra("Packaging and deployment.build_cpu", session.cpu_ms / 1000)


def run_development(session, page, edit, original, token):
    opt, s = session.opt, session.samples
    start = clock()
    with child(session, "serve", "development") as host:
        ready(opt["url"], host)
        page_ready(page, opt["url"], opt["ready"])
        session.extra("Toolchain.dev_ready", milliseconds(start))
        require(opt["token"] in page.locator(opt["revision"]).inner_text(), "baseline revision missing")
        previous = original
        try:
            for i in range(30):
                rev = f"wa-revision-{i:03d}"
                content = original.replace(token, rev.encode(), 1)
                require(edit.read_bytes() == previous, "unexpected change to isolated edit fixture")
                start = clock()
                if i % 2:
                    temp = edit.with_name(edit.name + ".wa-edit")
                    with temp.open("xb") as f:
                        f.write(content)
                    temp.replace(edit)
                else:
                    edit.write_bytes(content)
                previous = content
                page.locator(opt["revision"]).filter(has_text=rev).wait_for(state="visible")
                after_paint(page)
                elapsed = milliseconds(start)
                s["warm_ms"].append(elapsed)
                session.details.append(dict(revision=rev, elapsed_ms=elapsed))
        finally:
            if edit.read_bytes() == previous:
                edit.write_bytes(original)
            else:
                raise ValueError("edit fixture changed externally, inspect the private copy")


def run(session):
    from playwright.sync_api import sync_playwright

    with sync_playwright() as pw:
        (tooling if session.job["profile"] == "tooling" else web)(session, pw)

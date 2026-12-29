# Web Analysis · protocol 0.6.0

[Workload definitions and references](profiles.json) · [All test procedures](https://lksslbh.github.io/index/?page=methodology) · [Hardware measurements](https://lksslbh.github.io/index/?page=metrics) · [Collector](../README.md)

The Index measures resource use and elapsed work for a particular task. A score applies only to one matched workload, scale, environment and protocol revision. A product can appear on multiple sheets. The directory does not certify any implementation. Earlier protocols have different definitions and need separate studies.

## Before timing

1. Register the user-visible outcome, fixed inputs, modes, completion conditions, allowed APIs, supported alternatives and acceptance tolerances. Separate static delivery, SSR, client rendering, API responses, experimental backends and optimised builds when they perform different work. Identify the full stack behind each library. Keep accessibility, error handling, output correctness and persistence equivalent.
2. Choose currently maintained implementations using the same selection date. Record the exact release, source or artifact hash, build flags, dependencies, wrapper and toolchain. Give every entrant the same tuning budget. Invite corrections to an implementation before freezing it. Record excluded candidates, sponsor, reviewer and conflicts of interest. Lukas contributes to Krate.
3. Pin the data, routes, media, oracle and held-out cases. For each check ID follow the corresponding entry under `procedures` in the profile. Agree how failures, timeouts, thermal excursions and instrumentation faults will be handled. Preserve failed attempts. An unsupported prerequisite belongs in the exclusion record before admission. Once admitted, never drop an inconvenient result.
4. Fix CPU and memory limits, network, display, locale, power, idle baseline, OS, architecture, browser, compiler, GPU and actual rendering backend. Use separate studies for different hardware or operating systems. Avoid competing background work. Keep binaries and clocks identical across a study except for implementation-specific requirements. Use a separate authorised pilot to estimate noise before deciding the sample size.
5. Register at least six complete blocks in a multiple of the entrant count. Within each cycle shuffle with the registered seed, then rotate the order so each entrant occupies each position once. Each block runs all entrants sequentially. Specify reset and cooling procedures. Predefine any additional task randomisation. Archive the plan digest independently before execution.

## Workloads

Read `describe PROFILE` or the linked sheet for the exact sample counts, raw series, instrument units, 15 verification cases and reference values. The same definitions drive both the site and the scorer.

| Workload | Work performed in one block per entrant | Accounting window |
| --- | --- | --- |
| [Web](https://lksslbh.github.io/index/?page=methodology#web) | Same 100-product catalogue, detail pages, filters, deep links and cart. Five new browser contexts, six visible actions in each, then one warm return per visit. Scroll 660 steps in the final context. | Cold LCP, interaction p95 and warm readiness. Aggregate browser CPU and energy over the five visits, excluding scroll. Count cold JavaScript and wire traffic separately from release size. |
| [Build tools](https://lksslbh.github.io/index/?page=methodology#tooling) | Identical 1,000-page site. Clean production build, unchanged warm build and 30 unique development edits alternating direct and atomic writes. Verify both outputs and the visible revisions. | Build CPU, RSS, storage and energy cover the clean build. Edit timing ends after the correct visible revision. Dependency installation is outside the clock. |
| [Servers](https://lksslbh.github.io/index/?page=methodology#server) | Five fresh starts to a valid response. A separate 30-second warm-up precedes 60 seconds of fixed-rate, open-loop arrivals. Verify the exact response and keep scheduled order. | Latency includes time in the queue. Count verified responses per 60 seconds and charge CPU, energy and request/response traffic per success. Fixed offered load does not estimate maximum capacity. |
| [JS engines](https://lksslbh.github.io/index/?page=methodology#engine) | The same portable UTF-8 source, input seed and language checks. Five fresh launches, fixed warm-up and 30 matching checksum batches. | Include host and workers. Account CPU and energy per warm batch. Sample idle memory for one second after six quiet seconds. No external I/O score. |
| [Runtimes](https://lksslbh.github.io/index/?page=methodology#runtime) | The same module graph, files and permissions. Five launches and 30 warm jobs after the fixed warm-up. Verify the output digest and invalid-input cases. | Count CPU, energy and storage per warm job. Exclude installation and external network work. |
| [Desktop](https://lksslbh.github.io/index/?page=methodology#native) | Installed editor with persistent notes, host round trip and 10,000 rows. Five fresh starts, 50 key-to-visible events and 660 equal scroll steps at 60 Hz. | Account launch traffic separately. CPU and energy cover editing and scroll. Measure idle RSS after six quiet seconds. Include all private runtime files in installed size. |

Each track has three mandatory checks. A failure in any block makes the entry ineligible. Its raw readings and failed IDs remain available. The twelve supporting checks inform interpretation and carry no points. Unknown is distinct from a measured failure. A missing required observation, missing verification or invalid instrument reading prevents a complete score. Never replace a timeout with a successful latency or a missing value with zero. If a driver cannot deliver the evidence, preserve the partial run, investigate and use the preregistered retry policy for a whole matched study.

## Measurement boundaries

- **Time.** Use monotonic clocks with fixed start and stop events. Keep the ordered trace. A median uses the midpoint of the two middle readings for even counts. Percentiles use the one-based rank `ceil(n × p / 100)`. A private descriptive p99 needs at least 100 samples and a p95 needs at least 20. The browser driver uses a visible-result paint proxy. Physical input-to-photon claims require an external rig.
- **Memory.** Sample simultaneous process-tree RSS at a 10 ms target cadence. Add the resident bytes per sampling instant. Take the median and maximum of that series within the active block. Idle memory is measured only in the designated window. Disclose shared-page double counting, sampling jitter and missed short processes. Compare matching boundaries only.
- **CPU.** Track user plus kernel time across the complete process tree. Retain the last observed counters of workers that exit. Remove pre-existing work at the start of a warm window. The controller, load generator and verifier stay outside process accounting. Use external process accounting when short-lived workers cannot be captured reliably.
- **Output.** Sum logical file bytes for the required production tree. Include private dependencies. Exclude caches and web source maps. Report shared system prerequisites separately. A KiB is 1,024 bytes and a MiB is 1,048,576 bytes. For delivered web JavaScript, recompress each cold script body at gzip level 9 and sum. Keep transport bytes separate.
- **Rendering and I/O.** Preserve missed intervals in the 660-frame trace. Confirm the display and actual backend. Use one storage or network boundary throughout. Do not mix logical disk operations, physical writes and network traffic. The reference server driver measures HTTP message bytes over loopback.
- **Energy.** Record the calibrated meter, system boundary, sampling overhead and resolution. Subtract idle watts times elapsed seconds from the change in cumulative joules. Divide by completed units. Reject counter resets, unresolved wraps and values below resolution. If per-process metering is unavailable, use equivalent isolated systems and explicitly document system-wide overhead.
- **Sustained performance.** Split the ordered warm data into fifths, rounding the group size down. Use the first and final groups. Slowdown is `max(0, 100 × (last median / first median − 1))`. Keep the ordering and task mix comparable. This limited indicator does not replace a long soak.

## Open-ended points

The fixed reference earns **100 points**. Faster or lighter implementations can score higher. The zero floor is the only clamp. The log scale gives the same improvement for the same proportional gain regardless of the other entrants.

Let `x` be the raw measurement, `r` its positive reference and `s` the offset specified by the profile. For each measurement calculate the following within a block.

```text
Lower is better       ratio = (r + s) / (x + s)
Higher throughput     ratio = (x + s) / (r + s)
Input points          max(0, 100 + 25 × log₂(ratio))
Category points       arithmetic mean of its input points
Block Index           sum(category points × weight / 100)
Published Index       arithmetic mean of eligible block scores
```

A favourable ratio of two earns 125 points. A ratio of one half earns 75. Each further doubling adds 25 points. An offset of one in the registered unit handles inputs that admit a genuine zero. Apply that offset to both quantities before computing the ratio. Offsets do not make missing observations eligible. Scores use full precision through aggregation.

| Category | Web and desktop | Build tools, servers and runtimes | Engines |
| --- | ---: | ---: | ---: |
| Speed | 25% | 30% | 30% |
| Memory | 20% | 20% | 25% |
| CPU | 15% | 15% | 20% |
| Output size | 15% | 15% | 15% |
| Rendering | 10% | — | — |
| I/O | 5% | 10% | — |
| Energy | 5% | 5% | 5% |
| Sustained performance | 5% | 5% | 5% |

Speed and Memory use the arithmetic mean of their respective block scores. Raw charts use the median of block measurements. A transformed median need not equal a mean of transformed readings. There is no missing-weight redistribution. Category weights and references are provisional design choices. Validate them with disjoint pilot studies and fix a new protocol version before changing the scale. Never adjust a reference to a cohort winner.

## Interpretation and publication

For each eligible pair subtract block Index scores in the same order. Bootstrap those paired differences 2,000 times with replacement using the frozen seed. Sort the replicate means and take one-based ranks 50 and 1,950 for a descriptive 95% interval. An interval entirely within ±2 points is a practical tie. A lower endpoint above +2 or upper endpoint below −2 favours one entrant. All other intervals are unresolved. Review the equal-category-weight sensitivity estimate. Small samples, autocorrelation, observer overhead and multiple comparisons limit inference.

Optional [diagnostics](hardware.json) have no weight. Their [calculation rules](../diagnostics.py) specify raw inputs where supported. Only show a diagnostic median for an entrant when all its blocks report it. Record other scales, CPU pressure, memory pressure, cache states, bursts, thermal recovery, secondary platforms and tracing passes separately. Publish the setup and error bounds for every diagnostic. The [general catalogue](catalog.json) is for unscored inventory work. Keep popularity, cost and developer experience on the individual profile with a date, source and scope.

An independent reviewer checks equivalence, identities, feature gates, traces, sampling quality, failures, study boundaries and disclosures before a public report. Use one approved study per sheet, preserve the original protocol version and remove identifiers, secrets and local paths. Never publish raw private run directories.

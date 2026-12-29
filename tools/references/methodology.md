# Web Analysis · experimental 0.4.0

A score describes one task on one platform at one point in time. Compare raw measurements first. Keep web delivery, build tools, servers, JS engines, runtimes and desktop applications separate. Never pool different architectures, browsers, hardware, operating systems, output modes, task sets or rules versions into one ranking. Use a new plan for each. A broad project may have several profiles. A narrow library can use a matched adapter and be labelled as part of that stack. If no profile fits, report raw data and design a new protocol before scoring.

## Freeze a fair comparison

1. Define the user-visible job, allowed implementation choices, exact data, seed, checks and observable completion. Specify the baseline and representative maintained alternatives before pilot runs. Record unsupported prerequisites and exclusions with reasons. Once admitted, retain failures. Give each stack an idiomatic, documented implementation and equal tuning time. Separate out-of-box, optimised, preview and diagnostic builds. Benchmark identical feature sets including accessibility, error handling and data integrity. Do not disable work for only one entrant.
2. Have another reviewer inspect equivalence, labels, conflicts of interest and scripts. Publish the specification to participating maintainers for corrections only with authorisation. Keep sponsor and reviewer in the plan. Define exclusions, repetitions, important effect sizes, ties, timeout treatment, sample size and stop rules before gathering results. Use a disjoint pilot to estimate noise. Maintain held-out tasks. Never select the best machine, run or framework version after looking.
3. Use the helper's `init` command. Replace every blank. Entrant IDs are unique labels. Pin versions and toolchains. Set `artifact_sha256` to the lowercase SHA-256 of the tested binary or a canonical artifact manifest covering the whole stack. Scope records the same hardware and OS including architecture, runtime policy, power and thermal state, browser and driver where applicable, mode, cache, network, CPU and memory limits, timing boundaries and equal tuning budget. Include UTC date, reviewer, sponsor and exclusions. Use explicit explanations for irrelevant scope fields.
4. Supply three local filenames relative to the draft under `inputs`. Use an immutable dataset or fixture manifest, the harness or its complete manifest, and a protocol document identifying every command, environment variable allowlist, task sequence, grading rule, evidence source and clock. Specify what counts as a pass for **every** label in the profile. For example a keyboard check requires recorded traversal, activation, dismissal, visible focus and return without pointer use. Include exact acceptance tolerances. Multiple reviewers resolve subjective checks blind using a preregistered rule. Separate automated accessibility checks from real assistive technology evidence.
5. Set blocks to at least six and a multiple of entrant count. Each block contains every entrant in the same conditions on the same case. Seeded shuffled cycles rotate through every starting position. Randomise task order separately in the protocol. Ensure repeated cases are independent, clear state and provide cooldowns between trials. Increase blocks before measurement for noisy work. Save the printed `freeze` digest independently with the time of registration. Archive the inputs, software and plan. The digest detects changes relative to that record. It cannot prove preregistration, honest collection or artifact identity.

## Collect evidence

Run exactly the order in `plan.json`. Fill `observations.json` without changing IDs, positions or blocks. One row represents the profile's entire within-block protocol for one entrant. Store a private nonempty relative evidence filename in each row. Keep timestamps, unique row IDs, launch options, actual binary and backend, raw samples, invalid attempts and resource traces in the evidence. Shared log files need identifiable records for every row. Keep source data inside the run directory. Use monotonic clocks and nearest-rank percentiles. Medians of repeated values use the midpoint for even counts. Track timers and counters at matched process boundaries. Never mix measured and synthetic rows.

- Required checks are hard gates in every block. Include feature equivalence in the oracle. A failed mandatory feature, wrong code, data loss or invalid output fails eligibility regardless of speed. Soft checks are booleans per block. A measured lack of required functionality fails the check. Unknown is missing. Never replace a missing observation with zero, a timeout with a successful latency or an unrun test with false.
- If a crash prevents measurement, retain the failed case, mark the comparison incomplete and issue a raw failure report. No composite is available until the complete protocol can run. Keep failed plans. On independently confirmed infrastructure failure stop and document the invalid block and rerun all entrants together under the predefined retry policy. No selective reruns.
- Metrics use the units in their names. KiB and MiB are binary units. Record raw seconds, milliseconds, counts or rates without converting units across entrants. For server tests freeze load and report offered load, throughput and errors together. A fixed arrival rate can cap every stack equally. Measure sustainable capacity separately.

## Unscored catalogue mode

For an inventory across multiple classes use `init catalog draft.json`. Keep zero blocks, name the snapshot and each entrant, describe the data collection protocol, and identify any inapplicable scope values explicitly. Follow the same freeze and score commands. Fill only `catalog` in the generated observations. This produces all 285 fields with coverage and no scores. Inspect each definition before collecting it. Separate different devices, publishers, suite versions and workloads. Use the selected suite’s own units for individual benchmark results. Do not combine different suites' scores. Separate virtualised, keyed and positional lists. Measure component updates from input to verified painted output on the same browser or display.

## Measurement catalogue

`catalog.json` lists category, applicable profiles and each field's [unit, definition]. Each run includes all shared fields and its profile-specific groups. Work through them with identical probes. Use one scalar per entrant for each defined summary, plus traces and sample counts in evidence. Where a definition leaves an aggregate open, freeze it in the protocol, defaulting to median across blocks for continuous quantities. Keep counts over the full declared window and name the denominator of every percentage. Use the same source and snapshot date for repository facts. For optional dimensions that lack a stable boundary, record why. Do not compare differently scoped costs, sampling tools or reporting windows.

| Status | Value | Evidence |
| --- | --- | --- |
| measured | Number, boolean, ISO date or text per field | Relative file with raw observation, definition and provenance |
| unsupported | null | Evidence of absent capability |
| inapplicable | null | Reason it falls outside this workload |
| blocked | null | Failed prerequisite or unavailable instrument |
| unknown | null | Empty path, still unexamined |

For example `"Resources.peak_ram": {"status":"measured","value":154.2,"evidence":"logs/tree.json"}`. A measured false or zero is a valid observation when the field allows it. Structural metadata, ecosystem activity and optional measurements never earn points. Report coverage separately. A sparse catalogue must be labelled partial. Avoid broad claims when important trade-offs remain unmeasured. Extend the catalogue with a new version, field definition, direction where relevant, units, evidence and tests. Keep the original release for reproducing older reports.

## Calculate Capability

Capability is the full index, stored as `index`. Each eligible tool receives one score per workload and environment. The three inputs are on the same 0–100 scale.

**Capability = 0.40 × Functionality + 0.30 × Speed + 0.30 × Efficiency**

For example, scores of 90, 80 and 70 contribute 36, 24 and 21 points. The resulting Capability score is 81 out of 100. This example is fictional. Version 0.4 calls the former 40% input Functionality to distinguish it from the total. The weights are unchanged. No component is counted twice.

## Interpret the figures

- Functionality contributes 40%, speed 30% and efficiency 30%. For functionality, take the percentage of checks passing within each of three groups and average those percentages equally. The groups cover quality, reliability and either usability or compatibility. Every required check remains a separate eligibility gate.
- Convert numerical measurements with `clamp(100 × (value − worst) / (best − worst), 0, 100)`. This also handles higher-is-better throughput. Average the two values within each numerical dimension. Use the same anchors for every entrant. Never rescale relative to the fastest or drop a missing dimension.
- Combine the three dimensions in each block, then take the arithmetic mean across blocks. Show equal weights as a sensitivity check. Show raw block medians independently. Changing the order of aggregation can change the result. If rank changes with weights report the trade-off.
- Compare eligible entrants by signed per-block differences. Resample complete paired differences with replacement 2,000 times using the frozen seed. Report the 2.5th and 97.5th nearest-rank percentiles of the mean. An interval inside ±2 points is practically tied, one wholly beyond either margin is directional, and overlap is unresolved. These exploratory ranges assume independent blocks, are unstable at small n and have no correction for many comparisons. Rerun on held-out data before drawing conclusions.
- Inspect `report.json` against logs, plan, hashes and missing measurements. The helper checks structure and file presence and fingerprints evidence. It cannot judge the truth of a claim or verify actual execution. Keep outputs private. A report is neither a release gate nor a universal winner.

All weights, anchors and the two-point margin are proposals. Before using them publicly, calibrate on multiple independent stacks and machines, inspect saturation, compare blind user outcomes and repeatability, document disagreements, and freeze a new version before testing held-out entrants.

## Design sources

[JavaScript engines zoo](https://zoo.js.org/) inspired the architecture-specific catalogue and individual results. [Artificial Analysis](https://artificialanalysis.ai/methodology/) inspired separating headline measures from practical trade-offs. This is an independent rubric. [NIST blocking](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm) and [SPEC reporting rules](https://www.spec.org/cpu2017/Docs/runrules.html) inform the experimental controls. This is not an official result from those organisations.

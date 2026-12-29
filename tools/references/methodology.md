# Web Analysis · experimental 0.5.0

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

## Index, Speed and Memory

Compare within a workload only. Each of the three fixed scores is between 0 and 100. Higher is better. Protocol 0.5 requires a fresh plan, complete memory data and a matched maintenance suite. Do not rank historical scores beside this version.

For each numerical reading calculate `clamp(100 × (value − worst) / (best − worst), 0, 100)`. The fixed anchors in each profile handle both lower latency and higher throughput. Never scale relative to the winner.

- **Speed** averages all speed points equally in each block, including throughput where specified.
- **Memory** averages points for median and peak active RSS, plus idle RSS when defined. Sample summed resident memory across the specified process boundary every 10 ms. Use the same accounting for shared pages, warm-up, active interval and idle pause. Preserve traces. Sampled peaks can miss short spikes.
- **Index** combines the test pass rate (20%), maintenance success (20%), Speed (30%), Memory (15%) and other resource points (15%). Engines have no other resource group, so Memory receives 30%. Other resources average all registered non-memory resource measurements such as transfer size or CPU. Each input contributes once.

Average the three test groups equally after computing their individual pass rates. Test the [24 maintenance cases](https://lksslbh.github.io/index/?page=methodology#maintenance) once per entrant under the same frozen conditions. A case passes only when the change meets its acceptance criteria, the existing suite passes, the regression test detects a seeded fault and a clean rebuild succeeds. Use the fraction passing as a percentage. Record evidence for every case. Keep that result fixed across timing blocks. A missing case or measurement prevents scoring.

For example, 90 for tests, 75 for maintenance, 80 for Speed, 70 for Memory and 60 for other resources yield a web Index of 76.5.

## Interpret the figures

- Compute the weighted total in each matched block and average the block totals. Show equal weights as a sensitivity check. Display raw medians separately. Report trade-offs if rankings change. Paired intervals capture block variation only and do not estimate uncertainty in the maintenance suite.
- Compare eligible entrants by signed per-block differences. Resample complete paired differences with replacement 2,000 times using the frozen seed. Report the 2.5th and 97.5th nearest-rank percentiles of the mean. An interval inside ±2 points is practically tied, one wholly beyond either margin is directional, and overlap is unresolved. These exploratory ranges assume independent blocks, are unstable at small n and have no correction for many comparisons. Rerun on held-out data before drawing conclusions.
- Inspect `report.json` against logs, plan, hashes and missing measurements. The helper checks structure and file presence and fingerprints evidence. It cannot judge the truth of a claim or verify actual execution. Keep outputs private. A report is neither a release gate nor a universal winner.

All weights, anchors and the two-point margin are proposals. Before using them publicly, calibrate on multiple independent stacks and machines, inspect saturation, compare blind user outcomes and repeatability, document disagreements, and freeze a new version before testing held-out entrants.

## Design sources

[JavaScript engines zoo](https://zoo.js.org/) inspired the architecture-specific catalogue and individual results. [Artificial Analysis](https://artificialanalysis.ai/methodology/) inspired separating headline measures from practical trade-offs. This is an independent rubric. [NIST blocking](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm) and [SPEC reporting rules](https://www.spec.org/cpu2017/Docs/runrules.html) inform the experimental controls. This is not an official result from those organisations.

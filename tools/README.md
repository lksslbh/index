# Benchmark tools

The offline Python CLI prepares a balanced schedule, validates submitted data, scores matched measurements and renders a local HTML and JSON report. Measurement collection is a separate step. No command below downloads or executes competing frameworks. Use independent adapters for each implementation and verify the actual binary, outputs and resource boundaries before timing.

## Prepare a study

Read the [methodology](references/methodology.md), [protocols](references/profiles.json) and [metric catalogue](references/catalog.json). Use Python 3.10+ from the repository root. Choose one of `web`, `tooling`, `server`, `engine`, `runtime`, `native` or unscored `catalog`. Use a fresh private folder outside the public checkout for inputs and output.

```sh
python3 tools/scripts/index.py --help
python3 tools/scripts/index.py init web ../study/draft.json
```

Create `../study` first. Record the workload, exact versions, build hashes, resource limits and exclusions. Use the IDs from [the roster](../data/roster.json) for any prospective public cohort. Point to real fixture, harness and protocol files. Freeze the study before evidence collection.

```sh
python3 tools/scripts/index.py freeze ../study/draft.json ../study/run
```

Retain the printed digest independently. Follow the frozen schedule during an authorised measurement campaign. Supply every check, metric and evidence reference in the generated observations. After collection replace `DIGEST` below with the registered value.

```sh
python3 tools/scripts/index.py score ../study/run --plan-sha256 DIGEST --out ../study/report
```

Inspect the raw evidence independently. Programmatic checks verify structure, numerical ranges and file presence. They cannot confirm that an implementation did equivalent work. The CLI's optional fictional demo is for software development only and is never eligible for publication.

## Publish a reviewed summary

Keep private runs outside the tree. The static builder reads only explicit input files. Do not commit `report.json` or `observations.json`. For each separately reviewed environment, keep the plan digest, versions, failed checks, scores, raw units, paired differences, limitations, ownership and redacted evidence available for review. Use one selected matched cohort per sheet in `data/results.json`. Never mix machines or studies to fill missing rows.

Each cohort object contains `track`, `environment`, `plan` (SHA-256), `evidence` (link to the approved public record in this repository), `version` (protocol version) and `entries`. Key entries by roster ID. Each entry contains its exact `version`, all `metrics` in native units, the exact `axes` from the profile weights, the `maintenance` object, `failed` required check IDs and `index` (the overall score). Keep full precision from the scorer. A failed gate requires a null index. Rebuild and verify the snapshot with `python3 tools/build.py` and `python3 tools/build.py --check`. Changes require human review before publication.


## Required evidence

The [public methodology](https://lksslbh.github.io/index/?page=methodology) includes individual workload checks, score anchors and the planned maintenance trials. [The entry schema](../README.md#additional-developer-metrics) describes required memory and maintenance records. Collect those with separate adapters. The static builder checks the complete set of task IDs, gate types and evidence anchors. Reviewers must verify the actual records and equivalence before publication. Use the same 24 maintenance cases per entrant once per study. In the private observations, each case requires four boolean gates and a relative evidence filename. For publication, replace private filenames with unique public section IDs in the approved evidence record. Store the median, peak and any idle readings in `metrics` for each block. Never substitute a missing value. Protocol 0.5 rejects earlier plans. The fixed headline scores are Index, Speed and Memory.

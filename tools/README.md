# Benchmark tools

[Study method](references/methodology.md) · [Driver contract](drivers/README.md) · [Workload registry](references/profiles.json) · [Metric definitions](https://lksslbh.github.io/index/?page=metrics)

Web Analysis 0.6.0 compares one workload at a time. No command installs competing tools or fabricates data. Only `collect` runs an implementation. Its required `--execute` flag, separate source path and independently saved plan digest distinguish execution from preparation.

## Inspect without measuring

Use Python 3.10 or later from the repository root. These commands need only the standard library and write nothing to the study.

```sh
python3 tools/scripts/index.py --help
python3 tools/scripts/index.py describe web
```

Choose `web`, `tooling`, `server`, `engine`, `runtime` or `native`. The descriptor prints the checks, their procedures, accepted sample series, score inputs, units, blank adapter and optional diagnostics. For `catalog` it prints a wider set of unscored fields. A listing carries no assumption about whether a candidate can complete a workload.

## Prepare a future study

Keep the source folder, immutable run and reporting directory separate. Use disposable, isolated source copies. Keep private material outside the checkout or inside ignored `private-runs/`. Start with two or more distinct project IDs. Select compatible candidates for the same task, scale and delivery mode.

```sh
mkdir -p ../study/source
python3 tools/scripts/index.py init web ../study/source/draft.json \
  --ids krate astro --harness ../study/source/harness.json
```

This creates blank configuration forms only. Fill every field. Use the same Python environment throughout. Driver mode needs the [pinned packages](requirements.txt). Browser jobs also need the matching Chromium installation. Set up the environment before registering the study.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r tools/requirements.txt
python -m playwright install chromium
```

1. In the draft, register an exact version, toolchain and lowercase `artifact_sha256` for each implementation. For a directory use a canonical, complete file manifest as the artifact. Record the actual dependency graph, build options and all shared prerequisites.
2. Complete `scope` using the [fairness rules](references/methodology.md). Use `YYYY-MM-DDTHH:MM:SSZ` for `snapshot_utc`. Set the workload size, seed and repetitions in advance. Blocks must be at least six and a multiple of the entrant count.
3. Supply nonempty files for `inputs.fixture`, `inputs.harness` and `inputs.protocol`. Paths are relative to the draft. Include the exact task definition, workload inputs, acceptance cases, feature constraints, clocks, power configuration and exclusions. List the referenced materials in the harness manifest too.
4. Fill in the [harness](drivers/README.md). The built-in drivers operate on real prepared implementations. Supply the local commands, controls, independent verifier and meter. For data recorded by an external lab, choose `manual` mode in the draft and use the lab’s complete harness manifest as the input.
5. Review every command and file. A driver runs with the invoking user’s privileges. Use a clean test account with no credentials and a fixed environment. Isolate the network and test directories. Never execute an untrusted submission.

```sh
python3 tools/scripts/index.py preflight ../study/source/draft.json
python3 tools/scripts/index.py freeze ../study/source/draft.json ../study/run
```

Preflight checks the structure and hashes. It never invokes an adapter. Freeze creates `plan.json` with the exact rotation order and `observations.json` with blank slots. Save the printed SHA-256 independently, together with the revision, software environment and registration time. Use that recorded value as `$PIN` below. A changed digest invalidates the frozen plan. Do not calculate a replacement digest from an edited plan.

## Execute only after authorisation

The next command actually runs the frozen workload. `--blocks 1` pauses after one complete block. Omit it for the full study. Do not use a short block to choose an entrant, change a protocol or discard an unfavourable result.

```sh
python3 tools/scripts/index.py collect ../study/run --source ../study/source \
  --plan-sha256 "$PIN" --execute --blocks 1
```

Open `../study/run/progress.html` locally. It refreshes while running and shows the current entrant, phase and verified slot count. Use `--resume` with the same source and pin after a clean pause. Runs are serial to avoid interference. Each slot retains the job, trace, verifier response, logs, evidence manifest and hashes. A timeout, malformed record or changed input interrupts the study. Keep the evidence, investigate the cause and follow the preregistered whole-study retry policy. Do not edit slots or skip a failed entrant.

### Manual evidence

Leave every generated `block`, `position` and `id` unchanged. Place each private record under the run directory. Set its relative filename in `record` and its lowercase SHA-256 in `sha256` for the matching slot. A record has exactly these fields.

| Field | Required content |
| --- | --- |
| `plan_sha256`, `id`, `block`, `position` | The original pin and scheduled slot identity |
| `samples` | Object of raw, ordered numeric arrays as declared in `describe`. Integer counts are exact. A trailing `+` denotes a minimum. Byte readings must be integers. |
| `checks` | Every required and supporting check ID with a real boolean outcome |
| `diagnostics` | Optional hardware fields, keyed by exact `Group.field`. Use an empty object for none. |
| `evidence` | Nonempty map of relative evidence paths to lowercase SHA-256 digests. Include raw traces, acceptance evidence and actual execution boundaries. |

Supply each diagnostic as a measured scalar in the published unit or, where the descriptor lists a recipe, its object of raw inputs. An input labelled `intervals_ms[]` takes an array named `intervals_ms`. Unknown instruments stay absent. A missing primary input blocks scoring. The tool reduces and scores the samples itself.

For an unscored inventory, choose `catalog`, manual mode and zero blocks. Fill the generated fields with `unknown`, `unsupported`, `inapplicable`, `blocked` or `measured`. Only measured cells have values. Unknown cells have a null value and empty evidence. Every other status needs an evidence filename. Catalogue reports have no Index and cannot be exported as rankings.

## Verify and report privately

```sh
python3 tools/scripts/index.py validate ../study/run --plan-sha256 "$PIN"
python3 tools/scripts/index.py score ../study/run --plan-sha256 "$PIN" --out ../study/report
```

Open `report.html` for scores, equal-weight sensitivity, paired intervals, raw distributions by block, check counts, diagnostic filters and study conditions. `report.json` preserves the machine-readable results and evidence digests. Neither file is a public submission. Hashes establish consistency with the supplied record. Independent review is still needed to confirm comparable work, timing and instrument quality.

## Stage a reviewed candidate

Supply a public environment description, the named reviewer and a redacted evidence link under `https://github.com/lksslbh/index/`. Export writes a new private review file. It never uploads anything.

```sh
python3 tools/scripts/index.py export ../study/run --plan-sha256 "$PIN" \
  --environment "$PUBLIC_ENVIRONMENT" --reviewer "$REVIEWER" \
  --evidence "$PUBLIC_EVIDENCE_URL" --out ../study/candidate.json
```

The candidate contains the track, protocol version, environment, plan digest, registered seed, reviewer, evidence link, block count and entries. Each entry contains its version, measured block summaries with any failed gates, and complete diagnostic medians. Check the text for local paths, hardware identifiers and private information. Document failures, exclusions and uncertainty with the evidence. After approval, add only the reviewed object to [data/results.json](../data/results.json). Publish at most one matched study per sheet. Rebuild and check the static snapshot as described in the [site guide](../README.md). The builder rejects hand-entered scores, unknown fields and incompatible protocol versions.

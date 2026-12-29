# Driver contract

Use [the CLI](../README.md) to print a descriptor or create a blank harness. A harness connects the same task to independently prepared implementations. The repository supplies the scheduling, process accounting, workload controllers, result validation and reporting. Implementers supply the fixtures, binaries, selectors or host bridge, acceptance oracle and instruments. No candidate is downloaded or launched by opening the site.

## Common configuration

Run commands in the source root containing the draft. Each command is a JSON list of arguments. Put an executable first, then each argument in its own element. Supply an explicit interpreter for a script. There is no shell expansion or automatic quoting. Keep stdout for the specified machine response. Write ordinary messages to stderr. Use a clean, isolated environment. The harness runs trusted local programs without sandboxing them.

| Harness key | Contract |
| --- | --- |
| `timeout_s` | Positive limit for a complete driver invocation and separately for its verification. Include all launches, work, warm-up, cleanup and instrument overhead. |
| `cooldown_s` | Common nonnegative delay between preparation and the start of each slot. |
| `files` | List of additional immutable files relative to the source root. Include source manifests, dependencies, calibration files, fixtures and adapter modules. Reserve names beginning with `@` for the runner. |
| `adapters` | Object keyed by the exact entrant IDs. Every adapter has `artifact`, `command`, `verify` and `options`. |

Set `artifact` to a file whose hash equals the registered artifact hash. For a multi-file installation use the complete canonical manifest. Set `command` to the string `builtin` for the supplied drivers, or an argument list for an external driver. Use one method for all entrants. Choose the same verification method and review the same acceptance cases for each.

Preflight checks registered files, executable paths, existing file arguments, verification answers, adapter settings, immutable release trees and the editable source file for build jobs. It does not discover every transitive dependency. Register any remaining dependencies explicitly. All source, meter and verifier changes require a new freeze. Keep output directories outside the source inputs. Rerun with the original revision if the protocol or collection code changes.

### Meter and release

All built-ins require `options.release` and `options.meter`. The former names a dedicated complete release directory under the source root. For tooling, it is the destination of a clean production build. Do not put inputs, source checkouts, logs or symlinks in the release. The measurement sums logical bytes and produces a file-by-file digest manifest. Web and build measurements exclude `.map` files.

The meter is an object with an executable `read` argument list, a measured `idle_w` baseline, positive `resolution_j` and a precise `boundary` description. Use identical settings for every entrant. Each invocation reads the instrument once and prints one JSON object. `joules` is the finite, nonnegative, cumulative, unwrapped energy count. Optional `io_bytes` is an integer cumulative storage count. Both boundaries of a window must use the same instrument. A read must complete within ten seconds.

Use a calibrated meter or a bridge to a continuously sampled counter. Include resolution, idle methodology, calibration record, read latency, clock alignment, counter wrap handling and workload isolation in the evidence. The controller timestamps each read at the midpoint of its invocation. Assess this approximation before admitting short windows. Tree disk counters are used when no I/O meter is supplied. If they are unavailable, use a matched external counter. Never estimate energy from CPU time. Do not compare counters covering different devices or subsystems.

## Built-in options by workload

Inspect `python3 tools/scripts/index.py describe PROFILE` for exact keys. Commands include any necessary fixture paths and arguments. Files must be prepared locally before execution. Enforce network isolation outside the runner. All built-in HTTP targets use loopback HTTP URLs with an explicit free port. A command must keep its target in the foreground with children attached to the target tree.

### Web

- `serve` starts the production site at `url`. `ready` is a visible content selector, `scroll` identifies the scrollable element and `viewport` is the fixed pair of CSS pixel dimensions.
- `actions` is an ordered array of six objects. Each has a `click` selector and a unique `after` selector, initially hidden, visible only after the required result. Use an in-document transaction for the measured sequence. Record the same transitions for every entrant. Verify keyboard navigation, deep links and persistence independently.
- The driver starts fresh Chromium processes, blocks service workers and uses the same locale, zone and device scale. Cold measurements cover the initial ready view through the LCP observation. Byte diagnostics use Chromium transport counters and fetched bodies. Repeat navigation reuses that visit’s browser context.
- Interaction timing starts at the pointer event and ends at a double animation-frame fence after the expected result is visible. The scroll trace records 660 animation-frame intervals. These are software proxies. Use a separately labelled physical rig for actual display or optical latency. The driver checks the 60 Hz cadence on a blank document before the final visit. All application frame intervals, including slow frames, remain in the result. Verify the final scroll position separately.

### Build tools

- `clean` clears only the isolated output and declared caches. `build` runs a production build to completion. `serve` starts the development server at `url`. Use matching `viewport` and `ready` options.
- `edit_file` names a disposable UTF-8 source outside the output tree. `token` occurs exactly once and is visible in the `revision` element. The driver replaces it with successive revision strings. It restores the original bytes on normal completion and handled failures. A forced process termination can leave a modified private copy. Preserve it for diagnosis.
- The verifier must inspect the release manifests for both builds and compare all 1,000 routes to the agreed contents. Matching file names alone is insufficient. The independent acceptance pass can rebuild from an isolated copy for semantic verification.

### Servers

- `serve` starts the service at `url`. `body_sha256` is the expected lowercase SHA-256 of the GET response body. `rate` is the fixed integer arrivals per second, `clients` the maximum worker count, and `dispatch_tolerance_ms` the accepted positive scheduling and drain tolerance.
- The reference controller uses HTTP/1.1 keep-alive on loopback, five fresh starts, a 30-second warm-up and 60-second replay. It verifies status 200 and body digest, measures queue-inclusive latency and counts request and response message bytes. External clients, TLS, streaming protocols and multiple response shapes require an appropriate matched adapter. Record any competition between loopback clients and target processes.

### Engines, runtimes and desktop applications

Provide `launch` and the expected lowercase `proof` digest for the fixed operation. Engines and runtimes also specify an equal positive integer `warmup` count. Use a bridge with the same overhead and clock boundaries for all compared hosts. Process launch is part of the cold clock.

The bridge exchanges newline-delimited UTF-8 JSON on stdin and stdout. Flush every line. A reply must be smaller than 1 MiB. Each reply echoes `action` and the integer `sequence`, plus `proof`. The proof must follow from the verified work. Independent checks must also validate the actual output and intermediate state.

| Message | Behaviour |
| --- | --- |
| `ready` | The host sends this unsolicited with sequence zero after first correct output or the first visible ready state. Each cold process ends after readiness. A separate process handles the steady workload. |
| `warmup` | Engines and runtimes perform the frozen warm-up count outside active accounting. |
| `batch` or `job` | Run 30 ordered engine batches or runtime file jobs and reply after verified completion. |
| `key` | Desktop runs 50 key events. Each reply adds `present_ms` from input to the corresponding visible edit, positive and within the controller round trip. |
| `scroll` | Desktop returns `frames_ms` with all 660 consecutive frame intervals from the scheduled 60 Hz motion. |
| `shutdown` | Reply, then exit successfully within five seconds. The engine and desktop idle window precedes shutdown. |

Each controller request has `action`, zero-based `sequence` and the frozen `seed`. Every action type starts its sequence at zero. For variable output digests implement a workload-specific driver and verifier.

## External drivers and verification

A custom driver receives one UTF-8 JSON job on stdin, terminated by EOF. The job contains `profile`, `plan_sha256`, `id`, `block`, `position`, `seed`, `scale`, `series`, `checks`, `inputs`, `artifact`, `options` and the private absolute directory `output`. Store independent evidence files there. Print a single JSON object with exactly `samples` and `diagnostics`. All source series and their lengths must match `series`. Return numeric raw observations. The scorer performs the reductions.

Verification runs separately after timing. Its job adds `trace`, an absolute path to the captured response. Use either of these approaches.

1. **Reference comparison.** Set `verify` to an object containing `observe`, an independent command, and `expected`, the relative filename of a frozen reference map keyed by every check ID. The observer returns `observations` keyed by those IDs and `diagnostics`. The controller compares the structured values exactly, ignoring object key order and preserving types and array order. Normalize the agreed representation in advance. Nulls, missing cases and extra cases invalidate the observation. Every entrant must use identical reference answers. Hold out independent cases and review how the observer obtains each value.
2. **Independent verifier.** Set `verify` to an argument list. It must return exactly `checks`, a map of every check ID to a real boolean, and `diagnostics`. Use this mode when checking a tolerance or another case that needs more than exact equality. Archive its evidence and preregister the comparison policy.

Both sides can return additional optional diagnostics. Their field names must be disjoint. Use an empty object where none were observed. Do not print debug text to stdout. Exit with an error for incomplete execution. Return a false check for a measured failure. The [study guide](../README.md) describes the interruption policy, evidence manifest, private report and publication review.

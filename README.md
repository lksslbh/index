# Web Analysis

[Explore the directory](https://lksslbh.github.io/index/) · [Benchmark tools](tools/) · [Methodology](tools/references/methodology.md) · [Data](data/)

A searchable directory of web frameworks, build tools, servers, JavaScript engines, runtimes and desktop toolkits. This personal project is maintained by [Lukas](https://github.com/lksslbh), a contributor to Krate. Krate and Opon are included alongside other candidates. Inclusion means a tool is a candidate. It does not imply verified feature support or a benchmark result.

## Explore locally

Open [docs/index.html](docs/index.html) in a browser or serve the directory with `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs`. No dependencies, accounts, analytics or API keys are required. Web opens first. Each workload has three fixed 0–100 charts. Index combines every scored measure. Speed and Memory each average all normalized readings in their respective groups. Higher scores are better. View raw readings below the charts. The test pass rate averages the three check groups equally. Below the news and release notes, choose Charts for detailed measurements or Table for the sortable leaderboard. Use `?view=table#analysis` for a direct link to the table. All tools remains an unranked directory.

Select a tool in a chart, table or comparison to open its shareable profile. For example, [Krate](https://lksslbh.github.io/index/?tool=krate) has distinct [build](https://lksslbh.github.io/index/?tool=krate&sheet=tooling) and web views. The scatter plot compares two measurements at a time in their original units. The distribution plots mark each eligible tool, the group median and the selected tool. Rankings share positions for identical scores. The workload metrics compare each value with the median in its original units. All comparisons use the full eligible group for the selected workload, independent of table filters.

The temporary sample view generates illustrative values in the browser for sheets without a published cohort. These values are fictional. Hide them with the sample toggle or append `?demo=0` to the site URL. Set `PREVIEW_ENABLED` to false in `docs/app.js` to turn off the feature entirely. The site marks sample CSVs separately and never writes preview values into the result store.

[Project requirements](https://lksslbh.github.io/index/#chart-project-requirements) offers four editable presets. Balanced sets all three limits. The speed and low memory presets isolate one measurement each. Strict checks requires a test pass rate of at least 90%. Each sheet remembers its own edits while switching views. These examples filter the shortlist only and never enter the scoring protocol.

[News](https://lksslbh.github.io/index/?page=news) includes framework announcements and guides. Add posts in date order, newest first, to `docs/news.js`. Use a stable slug for each article link. The two newest framework stories appear on the homepage and link to local articles with official sources. The changelog in `docs/index.html` appears on both pages. Refresh its release links and dates when selecting new releases.

Open [Methodology](https://lksslbh.github.io/index/?page=methodology) for test instructions and [Metrics](https://lksslbh.github.io/index/?page=metrics) for the searchable catalogue. The header links to the [benchmarking-tools branch](https://github.com/lksslbh/index/tree/benchmarking-tools/tools). Refresh this branch from reviewed main commits when updating the tools. Use `/` to search. Choose a sheet to see its workload or select two to four tools for side-by-side inspection. Column headings change the order. CSV exports the filtered view. Search and sorting are reflected in the hosted URL.

## Data and scope

- [roster.json](data/roster.json) records the date and public metadata from the GitHub repositories linked in each row. Stars, creation year, primary language and detected SPDX identifier describe the repository, including monorepos and mirrors. A missing license identifier does not mean a project has no license. Check upstream terms. The stack and sheet assignments are editorial descriptions. One repository can represent several tools or configurations.
- [results.json](data/results.json) starts empty. Only reviewed, matched cohorts belong here. Never publish credentials, local evidence paths, private reports or simulated scores. A missing measurement stays blank. No page, build step or automated job starts a benchmark.
- The [catalogue](tools/references/catalog.json) covers 285 fields. Only the preselected checks and measurements of a [profile](tools/references/profiles.json) determine its experimental index. Popularity never affects scoring.

## Additional developer metrics

Protocol 0.5 requires complete evidence. Index combines test pass rate (20%), code quality (20%), Speed (30%), Memory (15%) and other resource use (15%). For JS engines Memory carries the full resource weight of 30% because there is no other resource group. Each profile stores its weights and anchors in [profiles.json](tools/references/profiles.json). These experimental weights and thresholds require calibration before drawing conclusions. Freeze a new plan for this protocol. Earlier scores are not comparable.

- **Code quality** reports the percentage of 24 maintenance tasks completed safely on the submitted implementation. This experimental proxy measures change safety under a fixed budget. It makes no claim about the entire framework source. See [the protocol](https://lksslbh.github.io/index/?page=methodology#maintenance) for task definitions, controls and exclusions. Include the `maintenance` object with evidence for every task. The former subjective marks are incompatible.
- **Memory** uses raw `metrics` with `median_rss_mib` and `peak_rss_mib`. Sample summed resident memory of the same process tree every 10 ms during the defined active workload. Include the browser tree in an isolated web run, the build tree for a cold build, the server and sidecars during replay, the host for engine batches, the runtime during jobs and the desktop app during interaction. Use the same platform, boundaries and sampling method for every entrant. Report the median of per-block medians and the median of per-block maxima. Preserve traces, cadence and shared-page accounting in the linked evidence. Samples can miss short peaks. Each memory reading contributes once. Idle memory is a separate measurement.

The maintenance keys are `extend-1` through `extend-6`, then the same six suffixes for `repair`, `upgrade` and `refactor`. Each stores four booleans named `acceptance`, `regressions`, `detects_fault` and `rebuild`, plus a unique `evidence` fragment ID in the cohort record. True means the gate passed. The site counts a task only if all four are true. Never score partial or unverified records. The builder checks the structure. Independent reviewers check the linked artifacts.

## Maintain the site

Use Python 3.10 or later. Edit the JSON inputs or site sources and run the following from the repository root.

```sh
python3 tools/build.py
python3 tools/build.py --check
python3 -m unittest discover -s tests
```

To check the interactive sample view, use a development environment with Playwright and Chromium installed and run `node tests/charts.cjs`. This check only exercises the UI with fictional data.

Commit the generated `docs/snapshot.js` with its inputs. The Pages deployment branch is `gh-pages` with `/` as the source. Deploy only the contents of `docs/`, including `.nojekyll`. For a later release with an up-to-date local main and the published branch fetched, use `git subtree split --prefix=docs -b site-release` and review the diff against `origin/gh-pages`. Publish a normal fast-forward or merge the reviewed static tree on that branch. Do not force-push over other maintainers.

## Credits

The comparison layout draws on [JavaScript engines zoo](https://zoo.js.org/) and [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models). This is an independent methodology. The Opon mark was supplied by Lukas. The Krate mark comes from [Krate](https://github.com/kratejs/krate). Other brand icons come from [Simple Icons 16.42.0](https://github.com/simple-icons/simple-icons/tree/16.42.0) under [CC0](https://github.com/simple-icons/simple-icons/blob/16.42.0/LICENSE.md), with colours adjusted for contrast. Names and marks belong to their respective owners. Their use identifies projects and does not imply endorsement.

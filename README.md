# Web Analysis

[Explore the directory](https://lksslbh.github.io/index/) · [Benchmark tools](tools/) · [Methodology](tools/references/methodology.md) · [Data](data/)

A searchable directory of web frameworks, build tools, servers, JavaScript engines, runtimes and desktop toolkits. This personal project is maintained by [Lukas](https://github.com/lksslbh), a contributor to Krate. Krate and Opon are included alongside other candidates. Inclusion means a tool is a candidate. It does not imply verified feature support or a benchmark result.

## Explore locally

Open [docs/index.html](docs/index.html) in a browser or serve the directory with `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs`. No dependencies, accounts, analytics or API keys are required. Web opens first. Each workload opens with Code quality, Speed and Memory charts. Use their selectors to change measurements. The overall score still weights the test pass rate at 40%, speed at 30% and resource use at 30%. The test pass rate averages the three check groups equally. Below the news and release notes, choose Charts for detailed measurements or Table for the sortable leaderboard. Use `?view=table#analysis` for a direct link to the table. All tools remains an unranked directory.

Select a tool in a chart, table or comparison to open its shareable profile. For example, [Krate](https://lksslbh.github.io/index/?tool=krate) has distinct [build](https://lksslbh.github.io/index/?tool=krate&sheet=tooling) and web views. The scatter plot compares two measurements at a time in their original units. The distribution plots mark each eligible tool, the group median and the selected tool. Rankings share positions for identical scores. The workload metrics compare each value with the median in its original units. All comparisons use the full eligible group for the selected workload, independent of table filters.

The temporary sample view generates illustrative values in the browser for sheets without a published cohort. These values are fictional. Hide them with the sample toggle or append `?demo=0` to the site URL. Set `PREVIEW_ENABLED` to false in `docs/app.js` to turn off the feature entirely. The site marks sample CSVs separately and never writes preview values into the result store.

The three news cards in `docs/index.html` are curated, dated links to official announcements. Refresh the links and dates when selecting new releases. They are independent of the sample results.

Use `/` to search. Choose a sheet to see its workload or select two to four tools for side-by-side inspection. Column headings change the order. CSV exports the filtered view. Search and sorting are reflected in the hosted URL.

## Data and scope

- [roster.json](data/roster.json) records the date and public metadata from the GitHub repositories linked in each row. Stars, creation year, primary language and detected SPDX identifier describe the repository, including monorepos and mirrors. A missing license identifier does not mean a project has no license. Check upstream terms. The stack and sheet assignments are editorial descriptions. One repository can represent several tools or configurations.
- [results.json](data/results.json) starts empty. Only reviewed, matched cohorts belong here. Never publish credentials, local evidence paths, private reports or simulated scores. A missing measurement stays blank. No page, build step or automated job starts a benchmark.
- The [catalogue](tools/references/catalog.json) covers 285 fields. Only the preselected checks and measurements of a [profile](tools/references/profiles.json) determine its experimental index. Popularity never affects scoring.

## Additional developer metrics

The underlying scoring keys stay stable for reproducibility. The site displays `functionality` as Test pass rate, `efficiency` as a workload-specific resource score and `index` as Overall score. New fields are optional per reviewed entry in `data/results.json`. Missing values stay blank. Neither a source review nor extra memory readings change the index. The existing peak and idle measurements still count where the workload specifies them.

- **Code quality** evaluates the implementation submitted for this workload, excluding generated code, vendors and the framework repository. Freeze an identical checklist across entrants. Two independent reviewers record evidence by file and line, then reconcile differences before publication. Use `review` with all ten keys below. Give each item 0 for absent or failing, 1 for partial coverage with a documented gap, or 2 for consistent coverage. Multiply the sum by five for a score out of 100. Without comparable code, complete review and linked evidence, leave it unscored.
- **Memory** uses `memory` with `median_rss_mib` and `peak_rss_mib`. Sample summed resident memory of the same process tree every 10 ms during the defined active workload. Include the browser tree in an isolated web run, the build tree for a cold build, the server and sidecars during replay, the host for engine batches, the runtime during jobs and the desktop app during interaction. Use the same platform, boundaries and sampling method for every entrant. Report the median of per-block medians and the median of per-block maxima. Preserve traces, cadence and shared-page accounting in the linked evidence. Samples can miss short peaks. When the profile already includes peak RSS, use the identical peak. Idle memory is a separate measurement.

| Review key | What reviewers verify |
| --- | --- |
| naming | Names communicate purpose and units |
| structure | Modules separate responsibilities |
| duplication | Shared behaviour has one implementation |
| interfaces | Inputs and outputs have explicit contracts |
| validation | Invalid inputs are handled at boundaries |
| errors | Failures are propagated and actionable |
| cleanup | Resources and subscriptions are released |
| dependencies | Imports are necessary and versions reproducible |
| tests | Success and failure paths have regression tests |
| reproduction | A clean checkout builds with documented commands |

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

# Web Analysis

[Explore the directory](https://lksslbh.github.io/index/) · [Benchmark tools](tools/) · [Methodology](tools/references/methodology.md) · [Data](data/)

A searchable directory of web frameworks, build tools, servers, JavaScript engines, runtimes and desktop toolkits. This personal project is maintained by [Lukas](https://github.com/lksslbh), a contributor to Krate. Krate and Opon are included alongside other candidates. Inclusion means a tool is a candidate. It does not imply verified feature support or a benchmark result.

## Read a comparison

Start with the [web sheet](https://lksslbh.github.io/index/) or [all 48 projects](https://lksslbh.github.io/index/?sheet=all). Each workload has its own protocol. Before a study is published, the three headline charts display a labelled layout preview using fixed fictional marks. Use **Choose products** to compare the same two to six names across all three panels or **References** to see the protocol instead. The preview is isolated from the results, profiles, detailed charts, shortlists and exports. A published study automatically replaces the preview with eligible products. A blank result means no eligible measurement has been published.

- **Index** combines the hardware categories for one workload. **Speed** covers all of its scored timings and throughput. **Memory** covers median and peak active memory, plus idle memory where applicable.
- **100 is a reference point.** Each favourable doubling of an adjusted measurement adds 25 points to its score. Scores can rise above 100. The scale has a floor at zero. Only a failure of a required correctness check can disqualify an otherwise complete result. The references and weights in protocol 0.6.0 are provisional.
- Detailed charts show medians, individual measurements and trade-offs. The [table](https://lksslbh.github.io/index/?view=table#analysis) supports search, sorting, language filters, column choice, side-by-side comparison and CSV. Press `/` to search.
- [Project requirements](https://lksslbh.github.io/index/#chart-project-requirements) offers balanced, speed, low memory and small output presets. Edit any limit. Shortlists use published measurements and have no influence on scoring.
- A project can have several views, such as [Krate on the web](https://lksslbh.github.io/index/?tool=krate) and [Krate as a build tool](https://lksslbh.github.io/index/?tool=krate&sheet=tooling). Popularity, costs and developer experience appear only under **Project information** on the dedicated pages. They never affect scores, eligibility, sorting, filters or recommendations.

Read the [methodology](https://lksslbh.github.io/index/?page=methodology#scoring), search [hardware metrics](https://lksslbh.github.io/index/?page=metrics) or browse [news](https://lksslbh.github.io/index/?page=news). The experimental method has 37 distinct scored inputs across the six workloads and 231 optional hardware diagnostics. Each workload uses a defined subset. Twelve supporting checks per workload document behaviour independently of its three required checks.

## Use the tools

The [benchmarker](tools/README.md) prepares a balanced schedule, verifies inputs and evidence, runs explicitly authorised jobs, and produces a private HTML report with paired comparisons. The [driver guide](tools/drivers/README.md) covers built-in and external adapters. Real studies need prepared implementations, equivalence checks and calibrated instruments. The 48 entries identify candidates for separate implementation and review.

Inspect the full contract without starting a test or writing a run.

```sh
python3 tools/scripts/index.py describe web
```

## Maintain the site

Open [docs/index.html](docs/index.html) directly or serve `docs/` on loopback. Python 3.10+ is sufficient for the builder and offline tests. No accounts, tracking or network access are needed by the static site.

```sh
python3 tools/build.py
python3 tools/build.py --check
python3 -m unittest discover -s tests
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

In a development environment with Node, Playwright and the corresponding browsers, use `node tests/charts.cjs`. Set `WA_BROWSER=webkit` or `WA_BROWSER=firefox` for another browser. Use `WEB_ANALYSIS_SITE` with a trailing slash to target an HTTP deployment. These tests exercise directory navigation, themes, chart rules and empty states. They never launch framework benchmarks.

### Source files

- [roster.json](data/roster.json) records the date and public metadata from the GitHub repositories linked in each row. Stars, creation year, primary language and detected SPDX identifier describe the repository, including monorepos and mirrors. A missing license identifier does not mean a project has no license. Check upstream terms. The stack and sheet assignments are editorial descriptions. One repository can represent several tools or configurations.
- [results.json](data/results.json) holds at most one reviewed matched study per workload. It starts empty. The [builder](tools/build.py) derives points, category scores and paired comparisons from the approved block summaries. Never add invented values or private files.
- [profiles.json](tools/references/profiles.json) defines workloads, units, checks, samples, weights, offsets and references. [hardware.json](tools/references/hardware.json) selects 139 measurements from the [general catalogue](tools/references/catalog.json) and defines 92 more diagnostics. The [reducers](tools/diagnostics.py) describe their inputs and mathematics.
- [context.json](tools/references/context.json) defines optional profile fields. Add only documented observations to the optional `data/context.json` file. Key the outer object by project ID and its contents by field name. Every value requires a numeric `value`, ISO date `as_of`, HTTPS `source` and plain-language `scope`. Omit unknowns. The repository star count comes directly from the dated roster.
- [news.js](docs/news.js) holds articles with stable slugs. The two newest framework stories and the changelog from [index.html](docs/index.html) appear on the home page. Check dates and upstream sources before editing them.

Commit `docs/snapshot.js` alongside its inputs. Keep the [benchmarking-tools branch](https://github.com/lksslbh/index/tree/benchmarking-tools/tools) aligned with the reviewed source. GitHub Pages serves the contents of `docs/` from the root of `gh-pages`, including `.nojekyll`. Review the tree diff before publishing and preserve branch history.

## Credits

The comparison layout draws on [JavaScript engines zoo](https://zoo.js.org/) and [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models). This is an independent methodology. The Opon mark was supplied by Lukas. The Krate mark comes from [Krate](https://github.com/kratejs/krate). Other brand icons come from [Simple Icons 16.42.0](https://github.com/simple-icons/simple-icons/tree/16.42.0) under [CC0](https://github.com/simple-icons/simple-icons/blob/16.42.0/LICENSE.md), with colours adjusted for contrast. Names and marks belong to their respective owners. Their use identifies projects and does not imply endorsement.

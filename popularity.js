'use strict';
// Snapshot for profiles only. GitHub /repos/{owner}/{repo} on 30 Dec 2026 UTC.
// npm /downloads/point totals checked against /downloads/range for each package.
// Releases count listed x.y.z versions published in the year ending 29 Dec UTC.
// Direct dependencies and non-root package paths come from the install evidence,
// browser checks from the separate implementation report for the same suite.
const projectStats={
  "captured": "2026-12-30",
  "start": "2026-11-30",
  "end": "2026-12-29",
  "previousStart": "2026-10-31",
  "previousEnd": "2026-11-29",
  "projects": {
    "krate": {
      "repo": "kratejs/krate",
      "stars": 3,
      "forks": 2,
      "package": "@krate/core",
      "downloads": 6773,
      "previous": 5422,
      "releases": 13,
      "direct": [
        "@krate/core",
        "@krate/runtime",
        "preact"
      ],
      "locked": 11,
      "checks": 108
    },
    "astro": {
      "repo": "withastro/astro",
      "stars": 65045,
      "forks": 4021,
      "package": "astro",
      "downloads": 61170788,
      "previous": 50510758,
      "releases": 116,
      "direct": [
        "@astrojs/node",
        "@astrojs/react",
        "astro",
        "react",
        "react-dom"
      ],
      "locked": 312,
      "checks": 108
    },
    "nuxt": {
      "repo": "nuxt/nuxt",
      "stars": 61189,
      "forks": 5884,
      "package": "nuxt",
      "downloads": 16514929,
      "previous": 14168043,
      "releases": 29,
      "direct": [
        "nuxt",
        "vue",
        "vue-router"
      ],
      "locked": 543,
      "checks": 108
    },
    "next-js": {
      "repo": "vercel/next.js",
      "stars": 144192,
      "forks": 32178,
      "package": "next",
      "downloads": 411917510,
      "previous": 384824156,
      "releases": 65,
      "direct": [
        "next",
        "react",
        "react-dom"
      ],
      "locked": 66,
      "checks": 108
    },
    "react-router": {
      "repo": "remix-run/react-router",
      "stars": 56673,
      "forks": 11000,
      "package": "react-router",
      "downloads": 359656986,
      "previous": 319403155,
      "releases": 37,
      "direct": [
        "@react-router/dev",
        "@react-router/serve",
        "isbot",
        "react",
        "react-dom",
        "react-router",
        "vite"
      ],
      "locked": 191,
      "checks": 108
    },
    "sveltekit": {
      "repo": "sveltejs/kit",
      "stars": 20962,
      "forks": 2446,
      "package": "@sveltejs/kit",
      "downloads": 23095886,
      "previous": 20707046,
      "releases": 62,
      "direct": [
        "@sveltejs/adapter-node",
        "@sveltejs/adapter-static",
        "@sveltejs/kit",
        "@sveltejs/vite-plugin-svelte",
        "svelte",
        "vite"
      ],
      "locked": 74,
      "checks": 108
    },
    "vite-react": {
      "repo": "vitejs/vite",
      "stars": 85150,
      "forks": 9355,
      "package": "vite",
      "downloads": 1360374077,
      "previous": 1143402831,
      "releases": 58,
      "direct": [
        "react",
        "react-dom",
        "vite"
      ],
      "locked": 45,
      "checks": 108
    }
  }
};

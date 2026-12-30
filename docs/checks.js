const diagnosticReadings={
  "engine/opon": {
    "facts": [
      [
        "Default mode",
        "6 runs"
      ],
      [
        "Interpreter only",
        "6 runs"
      ],
      [
        "Correct outputs",
        "12 of 12"
      ]
    ],
    "note": "The test included Node as a control. This is a process-level check and cannot isolate engine performance.",
    "source": "engine"
  },
  "native/krate-native-cpu": {
    "facts": [
      [
        "Renderer",
        "native"
      ],
      [
        "Window",
        "cpu"
      ],
      [
        "Input samples",
        "50"
      ]
    ],
    "note": "One Linux development capture on a virtual display. Input samples show that the test exercised the interface.",
    "source": "native-cpu"
  },
  "native/krate-webview": {
    "facts": [
      [
        "Renderer",
        "webview"
      ],
      [
        "Window",
        "system"
      ],
      [
        "Input samples",
        "50"
      ]
    ],
    "note": "One Linux development capture on a virtual display. Input samples show that the test exercised the interface.",
    "source": "webview-system"
  },
  "runtime/bun": {
    "facts": [
      [
        "Launch",
        "4.21 ms"
      ],
      [
        "JSON",
        "13.45 ms"
      ],
      [
        "Search",
        "8.94 ms"
      ],
      [
        "Sort",
        "7.25 ms"
      ]
    ],
    "note": "Median of eight fresh processes per task on Linux. Each time includes starting the executable.",
    "source": "cli-matrix"
  },
  "runtime/deno": {
    "facts": [
      [
        "Launch",
        "19.32 ms"
      ],
      [
        "JSON",
        "33.61 ms"
      ],
      [
        "Search",
        "26.49 ms"
      ],
      [
        "Sort",
        "23.26 ms"
      ]
    ],
    "note": "Median of eight fresh processes per task on Linux. Each time includes starting the executable.",
    "source": "cli-matrix"
  },
  "runtime/node-js": {
    "facts": [
      [
        "Launch",
        "28.94 ms"
      ],
      [
        "JSON",
        "44.34 ms"
      ],
      [
        "Search",
        "34.59 ms"
      ],
      [
        "Sort",
        "33.83 ms"
      ]
    ],
    "note": "Median of eight fresh processes per task on Linux. Each time includes starting the executable.",
    "source": "cli-matrix"
  },
  "runtime/opon": {
    "facts": [
      [
        "Launch",
        "1.77 ms"
      ],
      [
        "JSON",
        "20.25 ms"
      ],
      [
        "Search",
        "4.24 ms"
      ],
      [
        "Sort",
        "3.57 ms"
      ]
    ],
    "note": "Median of eight fresh processes per task on Linux. Each time includes starting the executable.",
    "source": "cli-matrix"
  },
  "server/actix-web": {
    "facts": [
      [
        "Valid requests",
        "4,096"
      ],
      [
        "Request p95",
        "0.75 ms"
      ],
      [
        "Throughput",
        "17,243 req/s"
      ]
    ],
    "note": "Medians across 8 runs with eight connections. The client shared the Linux host. The Node and compiled servers ran in separate jobs, so their timings cannot establish a ranking.",
    "source": "compiled-http"
  },
  "server/axum": {
    "facts": [
      [
        "Valid requests",
        "4,096"
      ],
      [
        "Request p95",
        "1.09 ms"
      ],
      [
        "Throughput",
        "13,356 req/s"
      ]
    ],
    "note": "Medians across 8 runs with eight connections. The client shared the Linux host. The Node and compiled servers ran in separate jobs, so their timings cannot establish a ranking.",
    "source": "compiled-http"
  },
  "server/express": {
    "facts": [
      [
        "Valid requests",
        "3,072"
      ],
      [
        "Request p95",
        "2.62 ms"
      ],
      [
        "Throughput",
        "6,164 req/s"
      ]
    ],
    "note": "Medians across 6 runs with eight connections. The client shared the Linux host. The Node and compiled servers ran in separate jobs, so their timings cannot establish a ranking.",
    "source": "http"
  },
  "server/fastify": {
    "facts": [
      [
        "Valid requests",
        "3,072"
      ],
      [
        "Request p95",
        "1.92 ms"
      ],
      [
        "Throughput",
        "7,568 req/s"
      ]
    ],
    "note": "Medians across 6 runs with eight connections. The client shared the Linux host. The Node and compiled servers ran in separate jobs, so their timings cannot establish a ranking.",
    "source": "http"
  },
  "server/gin": {
    "facts": [
      [
        "Valid requests",
        "4,096"
      ],
      [
        "Request p95",
        "0.98 ms"
      ],
      [
        "Throughput",
        "13,935 req/s"
      ]
    ],
    "note": "Medians across 8 runs with eight connections. The client shared the Linux host. The Node and compiled servers ran in separate jobs, so their timings cannot establish a ranking.",
    "source": "compiled-http"
  },
  "server/go-net-http": {
    "facts": [
      [
        "Valid requests",
        "4,096"
      ],
      [
        "Request p95",
        "1.07 ms"
      ],
      [
        "Throughput",
        "14,667 req/s"
      ]
    ],
    "note": "Medians across 8 runs with eight connections. The client shared the Linux host. The Node and compiled servers ran in separate jobs, so their timings cannot establish a ranking.",
    "source": "compiled-http"
  },
  "server/hono": {
    "facts": [
      [
        "Valid requests",
        "3,072"
      ],
      [
        "Request p95",
        "1.78 ms"
      ],
      [
        "Throughput",
        "7,747 req/s"
      ]
    ],
    "note": "Medians across 6 runs with eight connections. The client shared the Linux host. The Node and compiled servers ran in separate jobs, so their timings cannot establish a ranking.",
    "source": "http"
  },
  "tooling/astro": {
    "facts": [
      [
        "Clean build",
        "1,820.72 ms"
      ],
      [
        "Warm build",
        "1,823.33 ms"
      ],
      [
        "Edited build",
        "1,868.39 ms"
      ]
    ],
    "note": "One Linux build per phase. The guides already existed as HTML. Timing excludes package installation.",
    "source": "builds"
  },
  "tooling/krate": {
    "facts": [
      [
        "Clean build",
        "464.85 ms"
      ],
      [
        "Warm build",
        "464.86 ms"
      ],
      [
        "Edited build",
        "464.90 ms"
      ]
    ],
    "note": "One Linux build per phase. The guides already existed as HTML. Timing excludes package installation.",
    "source": "builds"
  },
  "tooling/next-js": {
    "facts": [
      [
        "Clean build",
        "2,878.62 ms"
      ],
      [
        "Warm build",
        "1,120.26 ms"
      ],
      [
        "Edited build",
        "1,424.76 ms"
      ]
    ],
    "note": "One Linux build per phase. The guides already existed as HTML. Timing excludes package installation.",
    "source": "builds"
  },
  "tooling/nuxt": {
    "facts": [
      [
        "Clean build",
        "3,677.79 ms"
      ],
      [
        "Warm build",
        "3,331.28 ms"
      ],
      [
        "Edited build",
        "3,232.56 ms"
      ]
    ],
    "note": "One Linux build per phase. The guides already existed as HTML. Timing excludes package installation.",
    "source": "builds"
  },
  "tooling/sveltekit": {
    "facts": [
      [
        "Clean build",
        "2,474.10 ms"
      ],
      [
        "Warm build",
        "2,629.11 ms"
      ],
      [
        "Edited build",
        "2,471.95 ms"
      ]
    ],
    "note": "One Linux build per phase. The guides already existed as HTML. Timing excludes package installation.",
    "source": "builds"
  }
};
const costInputs={
  "runtime/bun": [
    "process",
    13.4454515
  ],
  "runtime/deno": [
    "process",
    33.606306000000004
  ],
  "runtime/node-js": [
    "process",
    44.33995
  ],
  "runtime/opon": [
    "process",
    20.2508955
  ],
  "server/actix-web": [
    "throughput",
    17242.645939367256
  ],
  "server/astro": [
    "cpu",
    1.6597419857142852
  ],
  "server/axum": [
    "throughput",
    13356.018974078488
  ],
  "server/express": [
    "throughput",
    6164.39020263667
  ],
  "server/fastify": [
    "throughput",
    7567.748325276039
  ],
  "server/gin": [
    "throughput",
    13935.35600597419
  ],
  "server/go-net-http": [
    "throughput",
    14666.572337075359
  ],
  "server/hono": [
    "throughput",
    7747.173907731721
  ],
  "server/krate": [
    "cpu",
    0.9768987500000001
  ],
  "server/next-js": [
    "cpu",
    3.439197657142858
  ],
  "server/nuxt": [
    "cpu",
    1.257460871428572
  ],
  "server/react-router": [
    "cpu",
    1.809410214285714
  ],
  "server/sveltekit": [
    "cpu",
    0.9052243571428569
  ],
  "tooling/astro": [
    "build",
    1820.716952
  ],
  "tooling/krate": [
    "build",
    464.845779
  ],
  "tooling/next-js": [
    "build",
    2878.623155
  ],
  "tooling/nuxt": [
    "build",
    3677.788967
  ],
  "tooling/sveltekit": [
    "build",
    2474.097234
  ]
};
const browserChecks={
  "linux-arm64": {
    "commerce-large-optimized-local": [
      21,
      21
    ],
    "commerce-large-standard-local": [
      21,
      21
    ],
    "commerce-medium-optimized-local": [
      21,
      21
    ],
    "commerce-medium-standard-local": [
      21,
      21
    ],
    "commerce-small-optimized-local": [
      21,
      21
    ],
    "commerce-small-standard-broadband": [
      7,
      7
    ],
    "commerce-small-standard-constrained": [
      7,
      7
    ],
    "commerce-small-standard-local": [
      21,
      21
    ],
    "commerce-small-standard-mobile": [
      7,
      7
    ],
    "content-large-optimized-local": [
      21,
      21
    ],
    "content-large-standard-local": [
      21,
      21
    ],
    "content-medium-optimized-local": [
      21,
      21
    ],
    "content-medium-standard-local": [
      21,
      21
    ],
    "content-small-optimized-local": [
      21,
      21
    ],
    "content-small-standard-broadband": [
      7,
      7
    ],
    "content-small-standard-constrained": [
      7,
      7
    ],
    "content-small-standard-local": [
      21,
      21
    ],
    "content-small-standard-mobile": [
      7,
      7
    ],
    "dashboard-large-optimized-local": [
      21,
      21
    ],
    "dashboard-large-standard-local": [
      21,
      21
    ],
    "dashboard-medium-optimized-local": [
      21,
      21
    ],
    "dashboard-medium-standard-local": [
      21,
      21
    ],
    "dashboard-small-optimized-local": [
      21,
      21
    ],
    "dashboard-small-standard-broadband": [
      7,
      7
    ],
    "dashboard-small-standard-constrained": [
      7,
      7
    ],
    "dashboard-small-standard-local": [
      21,
      21
    ],
    "dashboard-small-standard-mobile": [
      7,
      7
    ],
    "data-large-optimized-local": [
      21,
      21
    ],
    "data-large-standard-local": [
      21,
      21
    ],
    "data-medium-optimized-local": [
      21,
      21
    ],
    "data-medium-standard-local": [
      21,
      21
    ],
    "data-small-optimized-local": [
      21,
      21
    ],
    "data-small-standard-broadband": [
      7,
      7
    ],
    "data-small-standard-constrained": [
      7,
      7
    ],
    "data-small-standard-local": [
      21,
      21
    ],
    "data-small-standard-mobile": [
      7,
      7
    ],
    "dynamic-large-optimized-local": [
      21,
      21
    ],
    "dynamic-large-standard-local": [
      21,
      21
    ],
    "dynamic-medium-optimized-local": [
      21,
      21
    ],
    "dynamic-medium-standard-local": [
      21,
      21
    ],
    "dynamic-small-optimized-local": [
      21,
      21
    ],
    "dynamic-small-standard-broadband": [
      7,
      7
    ],
    "dynamic-small-standard-constrained": [
      7,
      7
    ],
    "dynamic-small-standard-local": [
      21,
      21
    ],
    "dynamic-small-standard-mobile": [
      7,
      7
    ],
    "workspace-large-optimized-local": [
      21,
      21
    ],
    "workspace-large-standard-local": [
      21,
      21
    ],
    "workspace-medium-optimized-local": [
      21,
      21
    ],
    "workspace-medium-standard-local": [
      21,
      21
    ],
    "workspace-small-optimized-local": [
      21,
      21
    ],
    "workspace-small-standard-broadband": [
      7,
      7
    ],
    "workspace-small-standard-constrained": [
      7,
      7
    ],
    "workspace-small-standard-local": [
      21,
      21
    ],
    "workspace-small-standard-mobile": [
      7,
      7
    ]
  },
  "linux-x64": {
    "commerce-large-optimized-local": [
      21,
      21
    ],
    "commerce-large-standard-local": [
      21,
      21
    ],
    "commerce-medium-optimized-local": [
      21,
      21
    ],
    "commerce-medium-standard-local": [
      21,
      21
    ],
    "commerce-small-optimized-local": [
      21,
      21
    ],
    "commerce-small-standard-broadband": [
      7,
      7
    ],
    "commerce-small-standard-constrained": [
      7,
      7
    ],
    "commerce-small-standard-local": [
      21,
      21
    ],
    "commerce-small-standard-mobile": [
      7,
      7
    ],
    "content-large-optimized-local": [
      21,
      21
    ],
    "content-large-standard-local": [
      21,
      21
    ],
    "content-medium-optimized-local": [
      21,
      21
    ],
    "content-medium-standard-local": [
      21,
      21
    ],
    "content-small-optimized-local": [
      21,
      21
    ],
    "content-small-standard-broadband": [
      7,
      7
    ],
    "content-small-standard-constrained": [
      7,
      7
    ],
    "content-small-standard-local": [
      21,
      21
    ],
    "content-small-standard-mobile": [
      7,
      7
    ],
    "dashboard-large-optimized-local": [
      21,
      21
    ],
    "dashboard-large-standard-local": [
      21,
      21
    ],
    "dashboard-medium-optimized-local": [
      21,
      21
    ],
    "dashboard-medium-standard-local": [
      21,
      21
    ],
    "dashboard-small-optimized-local": [
      21,
      21
    ],
    "dashboard-small-standard-broadband": [
      7,
      7
    ],
    "dashboard-small-standard-constrained": [
      7,
      7
    ],
    "dashboard-small-standard-local": [
      21,
      21
    ],
    "dashboard-small-standard-mobile": [
      7,
      7
    ],
    "data-large-optimized-local": [
      21,
      21
    ],
    "data-large-standard-local": [
      21,
      21
    ],
    "data-medium-optimized-local": [
      21,
      21
    ],
    "data-medium-standard-local": [
      21,
      21
    ],
    "data-small-optimized-local": [
      21,
      21
    ],
    "data-small-standard-broadband": [
      7,
      7
    ],
    "data-small-standard-constrained": [
      7,
      7
    ],
    "data-small-standard-local": [
      21,
      21
    ],
    "data-small-standard-mobile": [
      7,
      7
    ],
    "dynamic-large-optimized-local": [
      21,
      21
    ],
    "dynamic-large-standard-local": [
      21,
      21
    ],
    "dynamic-medium-optimized-local": [
      21,
      21
    ],
    "dynamic-medium-standard-local": [
      21,
      21
    ],
    "dynamic-small-optimized-local": [
      21,
      21
    ],
    "dynamic-small-standard-broadband": [
      7,
      7
    ],
    "dynamic-small-standard-constrained": [
      7,
      7
    ],
    "dynamic-small-standard-local": [
      21,
      21
    ],
    "dynamic-small-standard-mobile": [
      7,
      7
    ],
    "workspace-large-optimized-local": [
      21,
      21
    ],
    "workspace-large-standard-local": [
      21,
      21
    ],
    "workspace-medium-optimized-local": [
      21,
      21
    ],
    "workspace-medium-standard-local": [
      21,
      21
    ],
    "workspace-small-optimized-local": [
      21,
      21
    ],
    "workspace-small-standard-broadband": [
      7,
      7
    ],
    "workspace-small-standard-constrained": [
      7,
      7
    ],
    "workspace-small-standard-local": [
      21,
      21
    ],
    "workspace-small-standard-mobile": [
      7,
      7
    ]
  },
  "mac-x64": {
    "commerce-medium-standard-local": [
      21,
      0
    ],
    "commerce-small-optimized-local": [
      21,
      0
    ],
    "commerce-small-standard-local": [
      21,
      0
    ],
    "content-medium-optimized-local": [
      21,
      0
    ],
    "content-medium-standard-local": [
      21,
      0
    ],
    "content-small-optimized-local": [
      21,
      0
    ],
    "content-small-standard-local": [
      21,
      0
    ],
    "dashboard-medium-optimized-local": [
      21,
      0
    ],
    "dashboard-medium-standard-local": [
      21,
      0
    ],
    "dashboard-small-optimized-local": [
      21,
      0
    ],
    "dashboard-small-standard-local": [
      21,
      0
    ],
    "data-medium-standard-local": [
      21,
      0
    ],
    "data-small-optimized-local": [
      21,
      0
    ],
    "data-small-standard-local": [
      21,
      0
    ],
    "dynamic-medium-standard-local": [
      21,
      0
    ],
    "dynamic-small-optimized-local": [
      21,
      0
    ],
    "dynamic-small-standard-local": [
      21,
      0
    ]
  }
};
const reviewPractices=["Readme", "Licence file", "Contribution guide", "Security policy", "Change log", "Code owners", "CI configuration", "Test files", "Formatter configuration", "Linter configuration", "Dependency lockfile"];
const experienceData={
  "krate": {
    "summary": "A tester hit a context error after many hot reloads in Krate 0.5.0-rc.13. Restarting the dev server cleared it and production was unaffected. For a large app, try editing shared providers while several pages are open.",
    "sources": [
      {
        "title": "Context and hot reload · #81 (2026)",
        "url": "https://github.com/kratejs/krate/issues/81"
      }
    ],
    "scope": "Single project report about a release candidate. No independent rating found."
  },
  "next-js": {
    "summary": "A shop developer found that the same product appeared under different cache keys depending on the category page. If you rely on a CDN, compare cache hits across navigation paths before estimating hosting costs.",
    "sources": [
      {
        "title": "State of JS 2025 · meta frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/meta-frameworks/"
      },
      {
        "title": "Server components and CDN caching · #65335 (2024)",
        "url": "https://github.com/vercel/next.js/issues/65335"
      }
    ],
    "rating": "55% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion."
  },
  "astro": {
    "summary": "A developer reported that a React 19 integration built locally but failed during Cloudflare deployment on Astro 5.1.1. The example later worked on the Astro 6 beta. Run a preview deploy when changing either the adapter or the framework.",
    "sources": [
      {
        "title": "State of JS 2025 · meta frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/meta-frameworks/"
      },
      {
        "title": "React and Cloudflare deployment · #12824 (2024)",
        "url": "https://github.com/withastro/astro/issues/12824"
      }
    ],
    "rating": "94% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion."
  },
  "nuxt": {
    "summary": "Nuxt’s separation of app and server code gives contributors a place to start. The design thread shows where the boundary gets less obvious. When asked where to put types used by both, a contributor recommended the shared/types directory.",
    "sources": [
      {
        "title": "State of JS 2025 · meta frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/meta-frameworks/"
      },
      {
        "title": "Directory structure proposal · #26444 (2024)",
        "url": "https://github.com/nuxt/nuxt/issues/26444"
      }
    ],
    "rating": "80% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion."
  },
  "sveltekit": {
    "summary": "A developer wanted to refresh one request without rerunning a whole page load. The discussion closed after contributors identified remote functions as a way to handle this. Try it with a live panel beside a slow report.",
    "sources": [
      {
        "title": "State of JS 2025 · meta frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/meta-frameworks/"
      },
      {
        "title": "Partial data invalidation · #11500 (2024)",
        "url": "https://github.com/sveltejs/kit/issues/11500"
      }
    ],
    "rating": "88% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion."
  },
  "remix": {
    "summary": "A developer trying to create a blank project reported the same missing dependency with three package managers. For an existing Remix team, keep a working starter pinned and test a fresh install whenever you change versions.",
    "sources": [
      {
        "title": "State of JS 2025 · meta frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/meta-frameworks/"
      },
      {
        "title": "Starter installation report · #10299 (2024)",
        "url": "https://github.com/remix-run/remix/issues/10299"
      }
    ],
    "rating": "68% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion. The 2025 survey covers Remix by name. It does not separate major versions."
  },
  "react-router": {
    "summary": "One React Router 6.7 user saw an effect run again when its search-parameter setter changed identity. For filter-heavy pages, test browser history and count network calls while changing filters.",
    "sources": [
      {
        "title": "Search parameters and effects · #9991 (2023)",
        "url": "https://github.com/remix-run/react-router/issues/9991"
      }
    ],
    "scope": "Individual report. No comparable survey rating found."
  },
  "solidstart": {
    "summary": "A developer struggled to access Cloudflare bindings locally. The project later pointed to Cloudflare’s Vite plugin for SolidStart v2. If your app depends on edge storage, try the same read and write locally and in a preview deployment.",
    "sources": [
      {
        "title": "State of JS 2025 · meta frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/meta-frameworks/"
      },
      {
        "title": "Cloudflare development workflow · #1394 (2024)",
        "url": "https://github.com/solidjs/solid-start/issues/1394"
      }
    ],
    "rating": "80% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion. 452 reported using SolidStart, including those without an opinion."
  },
  "vite-react": {
    "summary": "A React team had come to rely on instant updates, then lost time debugging stale screens around circular imports. If edits stop appearing, compare a full refresh and trace the import cycle before rewriting component state.",
    "sources": [
      {
        "title": "React hot updates and import cycles · #18217 (2024)",
        "url": "https://github.com/vitejs/vite/issues/18217"
      },
      {
        "title": "State of JS 2025 · build tools",
        "url": "https://2025.stateofjs.com/en-US/libraries/build-tools/"
      },
      {
        "title": "State of JS 2025 · front end frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/front-end-frameworks/"
      }
    ],
    "scope": "One team’s report. State of JS surveys Vite and React separately, so there is no combined rating."
  },
  "angular": {
    "summary": "A developer found read-only signal inputs awkward when a parent had to configure projected content without access to its template. Try that pattern in your shared component library before adopting signals across every input.",
    "sources": [
      {
        "title": "State of JS 2025 · front end frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/front-end-frameworks/"
      },
      {
        "title": "Signal inputs and projected content · #54782 (2024)",
        "url": "https://github.com/angular/angular/issues/54782"
      }
    ],
    "rating": "48% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion."
  },
  "qwik-city": {
    "summary": "A Node and Express user reported broken generated imports after upgrading to 1.4.1. A contributor proposed reverting the change, which had targeted preview mode. Check both preview and production server startup on upgrades.",
    "sources": [
      {
        "title": "Qwik City deployment · #5774 (2024)",
        "url": "https://github.com/QwikDev/qwik/issues/5774"
      },
      {
        "title": "State of JS 2025 · front end frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/front-end-frameworks/"
      }
    ],
    "scope": "Deployment discussion. The State of JS rating covers Qwik generally, so it is omitted here."
  },
  "tanstack-start": {
    "summary": "Developers reported a flash of unstyled content with CSS Modules. One team traced its production case to CSS caching at the host. Compare a cold page load in production with local development before rewriting styles.",
    "sources": [
      {
        "title": "CSS Modules on first render · #3023 (2024)",
        "url": "https://github.com/TanStack/router/issues/3023"
      },
      {
        "title": "State of JS 2025 · meta frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/meta-frameworks/"
      }
    ],
    "scope": "Developer discussion. State of JS 2025 lists Start in write-ins, which measure mentions only."
  },
  "gatsby": {
    "summary": "An upgrade request flagged Gatsby 5.14’s React version constraint. The same thread later announced React 19 support in 5.16. Check the extensions your site depends on before deciding whether an older migration warning still matters.",
    "sources": [
      {
        "title": "State of JS 2025 · meta frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/meta-frameworks/"
      },
      {
        "title": "React 19 support in Gatsby 5.16 · #39180 (2024)",
        "url": "https://github.com/gatsbyjs/gatsby/issues/39180"
      }
    ],
    "rating": "24% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion."
  },
  "fresh": {
    "summary": "A developer asked how to move a Fresh app to Tailwind 4. If styling is central to your workflow, try carrying one real page through a tooling upgrade before standardising on a starter.",
    "sources": [
      {
        "title": "State of JS 2025 · meta frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/meta-frameworks/"
      },
      {
        "title": "Tailwind upgrade question · #2819 (2025)",
        "url": "https://github.com/freshframework/fresh/issues/2819"
      }
    ],
    "rating": "75% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion. 377 reported using Fresh, including those without an opinion."
  },
  "hugo": {
    "summary": "Even after two years with Hugo, one user struggled to generate links that respected the base URL. A reply suggested render hooks for links and images. Preview your theme at the domain root and under a subdirectory.",
    "sources": [
      {
        "title": "Theme links and base URLs · #10606 (2023)",
        "url": "https://github.com/gohugoio/hugo/issues/10606"
      }
    ],
    "scope": "Project discussion. No comparable survey rating found."
  },
  "eleventy": {
    "summary": "A contributor proposed combining cached output and Git changes to speed up incremental builds on CI. In a content-heavy project, compare a clean build against one that reuses output after deleting a page.",
    "sources": [
      {
        "title": "Incremental builds on CI · #2775 (2023)",
        "url": "https://github.com/11ty/buildawesome/issues/2775"
      }
    ],
    "scope": "Eleventy 2.0 proposal in the renamed project tracker. No comparable rating found."
  },
  "zola": {
    "summary": "A contributor wanted to publish content in formats beyond Markdown. If writers already use Pandoc, try moving a chapter with links and metadata through the full pipeline to see how much conversion you need.",
    "sources": [
      {
        "title": "Additional content formats · #2790 (2025)",
        "url": "https://github.com/getzola/zola/issues/2790"
      }
    ],
    "scope": "Individual report. No comparable survey rating found."
  },
  "express": {
    "summary": "An Express 5.1 user hit an obscure parser error after upgrading. Replies pointed to changed route syntax, including the need to name wildcard parameters. Audit catch-all routes first if an upgrade fails on startup.",
    "sources": [
      {
        "title": "State of JS 2025 · back end frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/back-end-frameworks/"
      },
      {
        "title": "Route parser error on upgrade · #6428 (2025)",
        "url": "https://github.com/expressjs/express/issues/6428"
      }
    ],
    "rating": "81% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion."
  },
  "fastify": {
    "summary": "The Fastify 5 release checklist coordinated official plugin updates with an upgrade guide. That gives migrations a clear starting point. Check third-party plugins separately, especially those that wrap request or response hooks.",
    "sources": [
      {
        "title": "State of JS 2025 · back end frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/back-end-frameworks/"
      },
      {
        "title": "Version 5 release checklist · #5453 (2024)",
        "url": "https://github.com/fastify/fastify/issues/5453"
      }
    ],
    "rating": "86% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion."
  },
  "hono": {
    "summary": "A developer wanted the typed RPC client to understand responses from middleware. The project reported a fix in 4.10.0. Try an expired session to see whether your client catches the authentication error shape at compile time.",
    "sources": [
      {
        "title": "State of JS 2025 · back end frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/back-end-frameworks/"
      },
      {
        "title": "Middleware and RPC response types · #2719 (2024)",
        "url": "https://github.com/honojs/hono/issues/2719"
      }
    ],
    "rating": "95% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion."
  },
  "elysia": {
    "summary": "One developer wanted more guidance on how to structure a growing service, citing NestJS and Spring Boot. Before splitting work across teams, agree on where routes, validation and shared dependencies belong.",
    "sources": [
      {
        "title": "State of JS 2025 · back end frameworks",
        "url": "https://2025.stateofjs.com/en-US/libraries/back-end-frameworks/"
      },
      {
        "title": "Application structure proposal · #595 (2024)",
        "url": "https://github.com/elysiajs/elysia/issues/595"
      }
    ],
    "rating": "91% positive · State of JS 2025",
    "scope": "Among survey respondents who used it and expressed an opinion."
  },
  "axum": {
    "summary": "One developer credited Axum with making Rust backend work more enjoyable. Another asked for a simpler graceful shutdown path in 0.7. Include a deployment with in-flight requests in your trial alongside writing the handlers.",
    "sources": [
      {
        "title": "Stack Overflow Developer Survey 2025 · Admired",
        "url": "https://survey.stackoverflow.co/2025/technology/#admired-and-desired-da-webframe-webframe-desire-admire"
      },
      {
        "title": "Workplace experience · #2609 (2024)",
        "url": "https://github.com/tokio-rs/axum/issues/2609"
      },
      {
        "title": "Graceful shutdown in 0.7 · #2419 (2023)",
        "url": "https://github.com/tokio-rs/axum/issues/2419"
      }
    ],
    "rating": "76.4% admired · Stack Overflow 2025",
    "scope": "Share of prior-year users in the survey who wanted to keep using it."
  },
  "actix-web": {
    "summary": "A team behind a load balancer found that persistent connections made rolling deployments tricky. Test what happens to a second request on an existing connection while a server is shutting down.",
    "sources": [
      {
        "title": "Deploying with persistent connections · #3169 (2023)",
        "url": "https://github.com/actix/actix-web/issues/3169"
      }
    ],
    "scope": "Individual report. No comparable survey rating found."
  },
  "gin": {
    "summary": "A contributor praised Gin’s adoption but flagged long waits for code review. Follow-up comments differed on whether the backlog was improving. Check recent reviews in the part of Gin you expect to extend before planning around an upstream merge.",
    "sources": [
      {
        "title": "Community discussion on reviews · #3824 (2024)",
        "url": "https://github.com/gin-gonic/gin/issues/3824"
      }
    ],
    "scope": "Project discussion. No comparable survey rating found."
  },
  "go-net-http": {
    "summary": "Go 1.22 added method matching and wildcards after community feedback. This can remove a routing dependency for a small API. Register overlapping patterns in a startup test because conflicting routes can fail during registration.",
    "sources": [
      {
        "title": "ServeMux design discussion · #61410 (2023)",
        "url": "https://github.com/golang/go/issues/61410"
      },
      {
        "title": "Go team · Routing enhancements",
        "url": "https://go.dev/blog/routing-enhancements"
      }
    ],
    "scope": "Community proposal and Go team documentation. No separate net/http rating found."
  },
  "opon": {
    "summary": "Opon documents a Rust embedding API and a command-line path for TypeScript. The Index ran launch, JSON, search and sort tasks. Those leave everyday integration questions open, especially how a failed script reports its location to the host.",
    "sources": [
      {
        "title": "Opon · Getting started and embedding",
        "url": "https://github.com/kratejs/opon/blob/main/README.md"
      },
      {
        "title": "Index · CLI diagnostics",
        "url": "https://github.com/kratejs/index/blob/main/results/diagnostics/ecosystem/cli-matrix.json"
      }
    ],
    "scope": "Project documentation and internal diagnostics only. No independent review or rating found."
  },
  "v8": {
    "summary": "A Rust developer had an Android WebView prototype working and still needed clarity about mobile build support. If you embed V8 through Rust, make a release build for each target architecture before investing in the bridge.",
    "sources": [
      {
        "title": "Rust bindings on mobile · #1640 (2024)",
        "url": "https://github.com/denoland/rusty_v8/issues/1640"
      }
    ],
    "scope": "One Rust binding discussion. No engine-wide rating found."
  },
  "javascriptcore": {
    "summary": "A React Native contributor wanted named JavaScript contexts so multiple app instances were easier to tell apart in Safari Web Inspector. If your host runs several scripts, make sure a developer can identify the right debugging target.",
    "sources": [
      {
        "title": "Naming contexts for debugging · #16 (2025)",
        "url": "https://github.com/react-native-community/javascriptcore/issues/16"
      }
    ],
    "scope": "One React Native integration request. No engine-wide rating found."
  },
  "spidermonkey": {
    "summary": "A Servo contributor found that compiling SpiderMonkey from source for Android rejected even a small NDK revision change. Teams maintaining a custom engine build should record the toolchain alongside the engine revision.",
    "sources": [
      {
        "title": "Servo Android build report · #634 (2025)",
        "url": "https://github.com/servo/mozjs/issues/634"
      }
    ],
    "scope": "One Servo build report. No engine-wide rating found."
  },
  "quickjs": {
    "summary": "A downstream packager asked for release tags to make versions easier to identify. This matters if you embed the engine in a shipped product and later need to reproduce the exact sources behind an old build.",
    "sources": [
      {
        "title": "Release tags and packaging · #248 (2024)",
        "url": "https://github.com/bellard/quickjs/issues/248"
      }
    ],
    "scope": "Individual report. No comparable survey rating found."
  },
  "quickjs-ng": {
    "summary": "A contributor wanted a debugger that worked directly with VS Code or Chrome DevTools. If others will write scripts for your app, try setting a breakpoint in an embedded script using the tools they already use.",
    "sources": [
      {
        "title": "Debugger integration request · #119 (2023)",
        "url": "https://github.com/quickjs-ng/quickjs/issues/119"
      }
    ],
    "scope": "Individual report. No comparable survey rating found."
  },
  "boa": {
    "summary": "A contributor proposed adding tracing as the engine grew harder to debug with print statements alone. For a Rust host, see whether a failing script can be traced across the boundary to a particular host callback.",
    "sources": [
      {
        "title": "Tracing proposal · #2736 (2023)",
        "url": "https://github.com/boa-dev/boa/issues/2736"
      }
    ],
    "scope": "Contributor perspective on engine development. No independent rating found."
  },
  "hermes": {
    "summary": "A developer pointed out that npm packages can expect browser helpers such as atob and btoa. Test encoding and decoding on an actual device because the host environment determines which helpers your app receives.",
    "sources": [
      {
        "title": "Base64 helpers in npm packages · #1178 (2023)",
        "url": "https://github.com/meta/hermes/issues/1178"
      }
    ],
    "scope": "Individual report. No comparable survey rating found."
  },
  "jerryscript": {
    "summary": "A contributor requested a fresh release after changes accumulated since 2021. The thread closed with the announcement of JerryScript 3.0. For firmware with a long support cycle, identify the release that includes each fix you need.",
    "sources": [
      {
        "title": "Release request · #5124 (2024)",
        "url": "https://github.com/jerryscript-project/jerryscript/issues/5124"
      }
    ],
    "scope": "Project discussion. No comparable survey rating found."
  },
  "node-js": {
    "summary": "The discussion about enabling Temporal shows how a useful feature can reach the engine before an application can count on it. For a shared package, run date handling tests on the oldest Node version you support.",
    "sources": [
      {
        "title": "Stack Overflow Developer Survey 2025 · Admired",
        "url": "https://survey.stackoverflow.co/2025/technology/#admired-and-desired-da-webframe-webframe-desire-admire"
      },
      {
        "title": "Temporal rollout discussion · #57127 (2025)",
        "url": "https://github.com/nodejs/node/issues/57127"
      }
    ],
    "rating": "52.2% admired · Stack Overflow 2025",
    "scope": "Share of prior-year users in the survey who wanted to keep using it."
  },
  "bun": {
    "summary": "A developer reported conflicts between Bun and Node type declarations. The small example later passed, but a larger project still gave mixed results. Run a full type check on the shared workspace before switching individual packages.",
    "sources": [
      {
        "title": "Bun and Node type declarations · #8761 (2024)",
        "url": "https://github.com/oven-sh/bun/issues/8761"
      },
      {
        "title": "State of JS 2025 · build tools",
        "url": "https://2025.stateofjs.com/en-US/libraries/build-tools/"
      }
    ],
    "scope": "Developer discussion. The State of JS build-tools survey is outside the scope of this runtime comparison."
  },
  "deno": {
    "summary": "A Windows user could import Playwright from npm but hit a process error when launching Chromium on a Deno 2.1.7 canary build. For automation, verify that your script can actually launch and close the tools it calls.",
    "sources": [
      {
        "title": "Stack Overflow Developer Survey 2025 · Admired",
        "url": "https://survey.stackoverflow.co/2025/technology/#admired-and-desired-da-webframe-webframe-desire-admire"
      },
      {
        "title": "Launching Playwright on Windows · #27869 (2025)",
        "url": "https://github.com/denoland/deno/issues/27869"
      }
    ],
    "rating": "52.1% admired · Stack Overflow 2025",
    "scope": "Share of prior-year users in the survey who wanted to keep using it."
  },
  "krate-native-cpu": {
    "summary": "The Apple silicon preview checklist asks testers to revisit text fallback, Finder handoff and VoiceOver in an installed app. Try opening a document from Finder and navigating it by keyboard to see how much desktop integration remains.",
    "sources": [
      {
        "title": "Apple silicon preview checks · #174 (2026)",
        "url": "https://github.com/kratejs/krate/issues/174"
      }
    ],
    "scope": "Maintainer preview checklist only. No independent user rating found."
  },
  "krate-native-gpui": {
    "summary": "The Windows x64 preview uses Direct3D to present pixels drawn by the CPU. Enabling GPUI takes a compatible build and explicit window settings. Verify the packaged renderer and recovery path on a second Windows machine.",
    "sources": [
      {
        "title": "Windows GPUI preview · #183 (2026)",
        "url": "https://github.com/kratejs/krate/issues/183"
      },
      {
        "title": "Krate · Renderer selection",
        "url": "https://github.com/kratejs/krate/blob/dev/packages/web/src/content/docs/native/renderer.md"
      }
    ],
    "scope": "Maintainer preview checklist only. No independent user rating found."
  },
  "krate-webview": {
    "summary": "Krate defaults to the system webview, so teams can start with their existing web UI. The desktop engine changes across Windows, macOS and Linux. Check keyboard shortcuts, text input and scrolling on each platform you ship.",
    "sources": [
      {
        "title": "Krate · Renderer selection",
        "url": "https://github.com/kratejs/krate/blob/dev/packages/web/src/content/docs/native/renderer.md"
      }
    ],
    "scope": "Project documentation only. No independent rating found for this renderer."
  },
  "electron": {
    "summary": "A Linux user asked Electron to prefer Wayland by default. For a desktop app, test window placement and screen sharing in both Wayland and X11 sessions before choosing launch settings.",
    "sources": [
      {
        "title": "Stack Overflow Developer Survey 2024 · Admired",
        "url": "https://survey.stackoverflow.co/2024/technology/#2-other-frameworks-and-libraries"
      },
      {
        "title": "Wayland defaults · #41551 (2024)",
        "url": "https://github.com/electron/electron/issues/41551"
      }
    ],
    "rating": "41.4% admired · Stack Overflow 2024",
    "scope": "Share of prior-year users in the survey who wanted to keep using it."
  },
  "tauri": {
    "summary": "A Tauri v1 developer found Ubuntu 24 lacked the WebKitGTK package named in the setup guide. For Linux onboarding, try the instructions for your chosen Tauri version on a clean install of the distribution you support.",
    "sources": [
      {
        "title": "Stack Overflow Developer Survey 2024 · Admired",
        "url": "https://survey.stackoverflow.co/2024/technology/#2-other-frameworks-and-libraries"
      },
      {
        "title": "Ubuntu and Tauri v1 prerequisites · #9662 (2024)",
        "url": "https://github.com/tauri-apps/tauri/issues/9662"
      }
    ],
    "rating": "73.8% admired · Stack Overflow 2024",
    "scope": "Share of prior-year users in the survey who wanted to keep using it. The survey covers Tauri across versions."
  },
  "wails": {
    "summary": "A developer lost Windows cross-compilation from macOS after upgrading the CLI to 2.10.1. A reply recommended updating again and reported a fix. If one machine builds every release, check each target before changing the pinned CLI.",
    "sources": [
      {
        "title": "Cross-compiling for Windows · #4112 (2025)",
        "url": "https://github.com/wailsapp/wails/issues/4112"
      }
    ],
    "scope": "Project discussion. No comparable survey rating found."
  },
  "flutter": {
    "summary": "The community discussion around Apple’s Liquid Glass design illustrates the work involved in keeping shared widgets visually current. If matching the latest platform controls matters, compare your navigation and dialogs against native examples.",
    "sources": [
      {
        "title": "Stack Overflow Developer Survey 2024 · Admired",
        "url": "https://survey.stackoverflow.co/2024/technology/#2-other-frameworks-and-libraries"
      },
      {
        "title": "Platform design discussion · #170310 (2025)",
        "url": "https://github.com/flutter/flutter/issues/170310"
      }
    ],
    "rating": "60.6% admired · Stack Overflow 2024",
    "scope": "Share of prior-year users in the survey who wanted to keep using it. The survey covers Flutter across platforms, including mobile."
  },
  "slint": {
    "summary": "A Rust developer looking for system tray support described event loop conflicts and extra dependencies with external libraries. If the app must keep running after its window closes, prototype that lifecycle first.",
    "sources": [
      {
        "title": "System tray integration · #6053 (2024)",
        "url": "https://github.com/slint-ui/slint/issues/6053"
      }
    ],
    "scope": "Individual report. No comparable survey rating found."
  },
  "qt": {
    "summary": "A Qt forum thread shows how a Windows application can compile while its QML imports are missing from the deployed folder. Check the QML source directory passed to the deployment tool, then launch the package on a machine without Qt installed.",
    "sources": [
      {
        "title": "Stack Overflow Developer Survey 2024 · Admired",
        "url": "https://survey.stackoverflow.co/2024/technology/#2-other-frameworks-and-libraries"
      },
      {
        "title": "Qt Forum · Deploying QML on Windows",
        "url": "https://forum.qt.io/topic/147330/exe-file-is-not-opening/18"
      }
    ],
    "rating": "46.5% admired · Stack Overflow 2024",
    "scope": "Share of prior-year users in the survey who wanted to keep using it. Survey covers Qt generally. The forum example uses Qt 5 on Windows."
  },
  "avalonia": {
    "summary": "A Linux screen reader user reported inaccessible apps in 2024. Contributors later reported AT-SPI2 support in Avalonia 12. Test the current app with a screen reader to verify that focus changes and labels are announced.",
    "sources": [
      {
        "title": "Linux accessibility feedback · #14275 (2024)",
        "url": "https://github.com/AvaloniaUI/Avalonia/issues/14275"
      }
    ],
    "scope": "End-user feedback and project follow-up. No comparable developer rating found."
  },
  "react-native-windows": {
    "summary": "An Expo user documented workarounds for adding Windows to a React Native app. A reply pointed to custom prebuild plugins as a starting point. Try packaging one existing app with a native dependency to see how much setup can be shared.",
    "sources": [
      {
        "title": "Expo workflow on Windows · #13534 (2024)",
        "url": "https://github.com/microsoft/react-native-windows/issues/13534"
      }
    ],
    "scope": "Project discussion. No comparable survey rating found."
  }
};
const qualityReadings={
  "actix-web": {
    "example": {
      "axis": "fileSize",
      "lines": 91,
      "path": "actix-web/src/middleware/logger.rs",
      "start": 823,
      "value": 661
    },
    "files": {
      "eligible": 85,
      "parsed": 85
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "CHANGES.md",
      "Dependency lockfile": "Cargo.lock",
      "Formatter configuration": ".prettierrc.yml",
      "Readme": "README.md",
      "Test files": "awc/src/test.rs"
    },
    "result": {
      "axes": {
        "branching": 97.7,
        "duplication": 100.0,
        "fileSize": 85.0,
        "length": 98.7,
        "nesting": 98.5,
        "parameters": 99.8
      },
      "lines": 7986,
      "reasons": [],
      "routines": 1090,
      "score": 96.6
    },
    "source": {
      "paths": [
        "actix-web/src"
      ],
      "repo": "actix/actix-web",
      "revision": "abda0a5bf7b0bd49de6bb01a9016584fa11e9876"
    }
  },
  "angular": {
    "example": {
      "axis": "branching",
      "lines": 204,
      "path": "packages/core/src/render3/list_reconciliation.ts",
      "start": 111,
      "value": 34
    },
    "files": {
      "eligible": 409,
      "parsed": 408
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Formatter configuration": ".prettierrc",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "integration/terser/test.js"
    },
    "result": {
      "axes": {
        "branching": 92.6,
        "duplication": 100.0,
        "fileSize": 93.0,
        "length": 94.4,
        "nesting": 94.4,
        "parameters": 93.7
      },
      "lines": 32733,
      "reasons": [],
      "routines": 2817,
      "score": 94.7
    },
    "source": {
      "paths": [
        "packages/core/src"
      ],
      "repo": "angular/angular",
      "revision": "219dac6cdd33f8e1846876c9e7e142cdfbe21a61"
    }
  },
  "astro": {
    "example": {
      "axis": "branching",
      "lines": 305,
      "path": "packages/astro/src/cli/add/index.ts",
      "start": 102,
      "value": 45
    },
    "files": {
      "eligible": 626,
      "parsed": 623
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "scripts/CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "pnpm-lock.yaml",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE",
      "Linter configuration": "eslint.config.js",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "scripts/cmd/test.js"
    },
    "result": {
      "axes": {
        "branching": 88.8,
        "duplication": 99.5,
        "fileSize": 90.6,
        "length": 89.6,
        "nesting": 96.7,
        "parameters": 99.0
      },
      "lines": 44829,
      "reasons": [],
      "routines": 3923,
      "score": 94.0
    },
    "source": {
      "paths": [
        "packages/astro/src"
      ],
      "repo": "withastro/astro",
      "revision": "08d50a29ff9723f6b814a09adb1f26b8a65b158f"
    }
  },
  "avalonia": {
    "example": {
      "axis": "fileSize",
      "lines": 296,
      "path": "src/Avalonia.Controls/TextBox.cs",
      "start": 1414,
      "value": 1959
    },
    "files": {
      "eligible": 546,
      "parsed": 546
    },
    "practices": {
      "CI configuration": ".github/workflows/build.yml",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "src/Browser/Avalonia.Browser/webapp/bun.lock",
      "Formatter configuration": ".editorconfig",
      "Licence file": "licence.md",
      "Linter configuration": "src/Browser/Avalonia.Browser/webapp/.eslintrc.json",
      "Readme": "readme.md",
      "Security policy": "SECURITY.md"
    },
    "result": {
      "axes": {
        "branching": 91.9,
        "duplication": 99.8,
        "fileSize": 70.0,
        "length": 93.4,
        "nesting": 94.6,
        "parameters": 99.5
      },
      "lines": 49463,
      "reasons": [],
      "routines": 4847,
      "score": 91.5
    },
    "source": {
      "paths": [
        "src/Avalonia.Controls"
      ],
      "repo": "AvaloniaUI/Avalonia",
      "revision": "8fda205ba2bb5e90534eebf3594d90560b14fae4"
    }
  },
  "axum": {
    "example": {
      "axis": "fileSize",
      "lines": 94,
      "path": "axum/src/routing/method_routing.rs",
      "start": 888,
      "value": 933
    },
    "files": {
      "eligible": 49,
      "parsed": 49
    },
    "practices": {
      "CI configuration": ".github/workflows/CI.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Test files": "axum-macros/src/axum_test.rs"
    },
    "result": {
      "axes": {
        "branching": 99.7,
        "duplication": 100.0,
        "fileSize": 83.4,
        "length": 98.8,
        "nesting": 99.8,
        "parameters": 99.8
      },
      "lines": 4415,
      "reasons": [],
      "routines": 570,
      "score": 96.9
    },
    "source": {
      "paths": [
        "axum/src"
      ],
      "repo": "tokio-rs/axum",
      "revision": "133278535090f868058bdc2969e74d63a00fd161"
    }
  },
  "boa": {
    "example": {
      "axis": "fileSize",
      "lines": 561,
      "path": "core/engine/src/vm/code_block.rs",
      "start": 395,
      "value": 1061
    },
    "files": {
      "eligible": 343,
      "parsed": 343
    },
    "practices": {
      "CI configuration": ".github/workflows/rust.yml",
      "Change log": "CHANGELOG.md",
      "Code owners": "CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Formatter configuration": ".editorconfig",
      "Linter configuration": "clippy.toml",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "cli/tests/flowgraph.rs"
    },
    "result": {
      "axes": {
        "branching": 91.0,
        "duplication": 99.8,
        "fileSize": 65.4,
        "length": 85.6,
        "nesting": 97.3,
        "parameters": 98.7
      },
      "lines": 69653,
      "reasons": [],
      "routines": 5579,
      "score": 89.6
    },
    "source": {
      "paths": [
        "core/engine/src"
      ],
      "repo": "boa-dev/boa",
      "revision": "868f9dd6fef18ae558cbe19296c9451a629092a8"
    }
  },
  "bun": {
    "example": null,
    "files": {
      "eligible": 81,
      "parsed": 70
    },
    "practices": {
      "CI configuration": ".github/workflows/lint.yml",
      "Change log": "test/aot/builtins/native-contract/changes.ts",
      "Code owners": ".github/CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "bun.lock",
      "Formatter configuration": ".prettierrc",
      "Licence file": "LICENSE.md",
      "Linter configuration": ".clang-tidy",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "test/mkfifo.ts"
    },
    "result": {
      "axes": {
        "branching": 78.7,
        "duplication": 100.0,
        "fileSize": 34.1,
        "length": 79.9,
        "nesting": 91.5,
        "parameters": 97.6
      },
      "lines": 20824,
      "reasons": [
        "Fewer than 95% of eligible files parsed"
      ],
      "routines": 1617,
      "score": null
    },
    "source": {
      "paths": [
        "src/runtime/api"
      ],
      "repo": "oven-sh/bun",
      "revision": "eb0b80c9f7029945e9587a05bdaf62cca6cfbf98"
    }
  },
  "deno": {
    "example": {
      "axis": "fileSize",
      "lines": 401,
      "path": "libs/core/runtime/jsruntime.rs",
      "start": 815,
      "value": 2636
    },
    "files": {
      "eligible": 76,
      "parsed": 75
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.generated.yml",
      "Contribution guide": ".github/CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE.md",
      "Linter configuration": "cli/clippy.toml",
      "Readme": "README.md",
      "Security policy": ".github/SECURITY.md",
      "Test files": "cli/js/40_test.js"
    },
    "result": {
      "axes": {
        "branching": 86.8,
        "duplication": 99.9,
        "fileSize": 36.4,
        "length": 79.2,
        "nesting": 93.9,
        "parameters": 96.7
      },
      "lines": 32011,
      "reasons": [],
      "routines": 2492,
      "score": 82.1
    },
    "source": {
      "paths": [
        "libs/core"
      ],
      "repo": "denoland/deno",
      "revision": "c47fc1c0d453d6b077002749dcbf7e1d988b6139"
    }
  },
  "electron": {
    "example": null,
    "files": {
      "eligible": 62,
      "parsed": 25
    },
    "practices": {
      "CI configuration": ".github/workflows/build.yml",
      "Code owners": ".github/CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "yarn.lock",
      "Formatter configuration": ".clang-format",
      "Licence file": "LICENSE",
      "Linter configuration": ".clang-tidy",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "spec/esm.spec.ts"
    },
    "result": {
      "axes": {
        "branching": 96.3,
        "duplication": 100.0,
        "fileSize": 86.8,
        "length": 96.0,
        "nesting": 99.8,
        "parameters": 99.0
      },
      "lines": 4800,
      "reasons": [
        "Fewer than 95% of eligible files parsed"
      ],
      "routines": 460,
      "score": null
    },
    "source": {
      "paths": [
        "shell/browser/api"
      ],
      "repo": "electron/electron",
      "revision": "54b8578b4db6f629df14f2ee884235863ef710c8"
    }
  },
  "eleventy": {
    "example": {
      "axis": "fileSize",
      "lines": 109,
      "path": "src/UserConfig.js",
      "start": 226,
      "value": 1158
    },
    "files": {
      "eligible": 173,
      "parsed": 173
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Code owners": ".github/CODEOWNERS",
      "Dependency lockfile": "package-lock.json",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE",
      "Linter configuration": "eslint.config.js",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "test/_setup.js"
    },
    "result": {
      "axes": {
        "branching": 95.6,
        "duplication": 100.0,
        "fileSize": 81.2,
        "length": 97.9,
        "nesting": 97.6,
        "parameters": 99.6
      },
      "lines": 20157,
      "reasons": [],
      "routines": 2438,
      "score": 95.3
    },
    "source": {
      "paths": [
        "src"
      ],
      "repo": "11ty/buildawesome",
      "revision": "bf162512231ba72507d4bc23c77dbe04225af98f"
    }
  },
  "elysia": {
    "example": null,
    "files": {
      "eligible": 40,
      "parsed": 33
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "bun.lock",
      "Formatter configuration": ".prettierrc",
      "Licence file": "LICENSE",
      "Linter configuration": ".eslintrc.json",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "test/utils.ts"
    },
    "result": {
      "axes": {
        "branching": 57.9,
        "duplication": 98.8,
        "fileSize": 48.9,
        "length": 67.3,
        "nesting": 77.8,
        "parameters": 99.6
      },
      "lines": 10436,
      "reasons": [
        "Fewer than 95% of eligible files parsed"
      ],
      "routines": 646,
      "score": null
    },
    "source": {
      "paths": [
        "src"
      ],
      "repo": "elysiajs/elysia",
      "revision": "80f63b9ec0d32f5ba85b2ec15c840347073e2dcd"
    }
  },
  "express": {
    "example": {
      "axis": "fileSize",
      "lines": 72,
      "path": "lib/response.js",
      "start": 125,
      "value": 479
    },
    "files": {
      "eligible": 6,
      "parsed": 6
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE",
      "Linter configuration": "eslint.config.mjs",
      "Readme": "Readme.md",
      "Test files": "test/app.js"
    },
    "result": {
      "axes": {
        "branching": 95.3,
        "duplication": 100.0,
        "fileSize": 94.2,
        "length": 98.2,
        "nesting": 98.6,
        "parameters": 100.0
      },
      "lines": 1063,
      "reasons": [],
      "routines": 109,
      "score": 97.7
    },
    "source": {
      "paths": [
        "lib"
      ],
      "repo": "expressjs/express",
      "revision": "2b40687138943154feb41dbf378b3c795db54c72"
    }
  },
  "fastify": {
    "example": {
      "axis": "fileSize",
      "lines": 225,
      "path": "fastify.js",
      "start": 116,
      "value": 840
    },
    "files": {
      "eligible": 31,
      "parsed": 31
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Contribution guide": "CONTRIBUTING.md",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE",
      "Linter configuration": "eslint.config.js",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "test/helper.js"
    },
    "result": {
      "axes": {
        "branching": 86.6,
        "duplication": 100.0,
        "fileSize": 80.0,
        "length": 91.0,
        "nesting": 96.5,
        "parameters": 99.5
      },
      "lines": 5381,
      "reasons": [],
      "routines": 510,
      "score": 92.3
    },
    "source": {
      "paths": [
        "lib",
        "fastify.js"
      ],
      "repo": "fastify/fastify",
      "revision": "cacaf30e2d2b7e476baa06760ccf9aea4cd1d49a"
    }
  },
  "flutter": {
    "example": {
      "axis": "fileSize",
      "lines": 189,
      "path": "packages/flutter/lib/src/widgets/navigator.dart",
      "start": 4146,
      "value": 3100
    },
    "files": {
      "eligible": 185,
      "parsed": 184
    },
    "practices": {
      "CI configuration": ".github/workflows/lock.yaml",
      "Change log": "CHANGELOG.md",
      "Code owners": "CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "pubspec.lock",
      "Formatter configuration": "engine/src/.clang-format",
      "Licence file": "LICENSE",
      "Linter configuration": "analysis_options.yaml",
      "Readme": "README.md",
      "Security policy": "docs/infra/Security.md",
      "Test files": "dev/bots/test.dart"
    },
    "result": {
      "axes": {
        "branching": 98.5,
        "duplication": 99.1,
        "fileSize": 41.3,
        "length": 96.2,
        "nesting": 99.0,
        "parameters": 99.7
      },
      "lines": 58414,
      "reasons": [],
      "routines": 7242,
      "score": 89.0
    },
    "source": {
      "paths": [
        "packages/flutter/lib/src/widgets"
      ],
      "repo": "flutter/flutter",
      "revision": "ce3a8f02b1a8ab9c7ab2612ca7d5159069638274"
    }
  },
  "fresh": {
    "example": {
      "axis": "branching",
      "lines": 170,
      "path": "packages/fresh/src/runtime/server/preact_hooks.ts",
      "start": 221,
      "value": 57
    },
    "files": {
      "eligible": 57,
      "parsed": 57
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Contribution guide": ".github/CONTRIBUTING.md",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Test files": "www/main_test.ts"
    },
    "result": {
      "axes": {
        "branching": 74.9,
        "duplication": 100.0,
        "fileSize": 92.5,
        "length": 81.7,
        "nesting": 82.0,
        "parameters": 98.9
      },
      "lines": 6068,
      "reasons": [],
      "routines": 389,
      "score": 88.3
    },
    "source": {
      "paths": [
        "packages/fresh/src"
      ],
      "repo": "freshframework/fresh",
      "revision": "86d6cdeb331a719cf8b1c85bf5e43c8ffa889b3b"
    }
  },
  "gatsby": {
    "example": {
      "axis": "length",
      "lines": 457,
      "path": "packages/gatsby/src/commands/build.ts",
      "start": 72,
      "value": 457
    },
    "files": {
      "eligible": 374,
      "parsed": 367
    },
    "practices": {
      "CI configuration": ".circleci/config.yml",
      "Change log": "CHANGELOG.md",
      "Code owners": "CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "yarn.lock",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE",
      "Linter configuration": ".eslintrc.js",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "peril/tests/labeler.test.ts"
    },
    "result": {
      "axes": {
        "branching": 89.7,
        "duplication": 99.9,
        "fileSize": 88.6,
        "length": 84.8,
        "nesting": 97.5,
        "parameters": 99.5
      },
      "lines": 33257,
      "reasons": [],
      "routines": 2404,
      "score": 93.3
    },
    "source": {
      "paths": [
        "packages/gatsby/src"
      ],
      "repo": "gatsbyjs/gatsby",
      "revision": "ba357101b49167365f814ce3914c617dab43c0b0"
    }
  },
  "gin": {
    "example": {
      "axis": "fileSize",
      "lines": 193,
      "path": "tree.go",
      "start": 421,
      "value": 705
    },
    "files": {
      "eligible": 58,
      "parsed": 58
    },
    "practices": {
      "CI configuration": ".github/workflows/gin.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "go.sum",
      "Licence file": "LICENSE",
      "Linter configuration": ".golangci.yml",
      "Readme": "README.md",
      "Test files": "fs_test.go"
    },
    "result": {
      "axes": {
        "branching": 85.8,
        "duplication": 100.0,
        "fileSize": 74.9,
        "length": 89.6,
        "nesting": 93.4,
        "parameters": 99.5
      },
      "lines": 4668,
      "reasons": [],
      "routines": 535,
      "score": 90.5
    },
    "source": {
      "paths": [
        "."
      ],
      "repo": "gin-gonic/gin",
      "revision": "83c3daf63456e7c05774e27678c345cad2f11a8d"
    }
  },
  "go-net-http": {
    "example": null,
    "files": {
      "eligible": 95,
      "parsed": 89
    },
    "practices": {
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "src/go.sum",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "test/gc.go"
    },
    "result": {
      "axes": {
        "branching": 82.7,
        "duplication": 100.0,
        "fileSize": 65.9,
        "length": 87.4,
        "nesting": 96.2,
        "parameters": 99.8
      },
      "lines": 17193,
      "reasons": [
        "Fewer than 95% of eligible files parsed"
      ],
      "routines": 1310,
      "score": null
    },
    "source": {
      "paths": [
        "src/net/http"
      ],
      "repo": "golang/go",
      "revision": "b51e97ec82b330e7e006e7bb08d73aac56bcda35"
    }
  },
  "hermes": {
    "example": null,
    "files": {
      "eligible": 173,
      "parsed": 101
    },
    "practices": {
      "CI configuration": ".circleci/config.yml",
      "Change log": "tools/hermes-parser/js/CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "utils/promise/yarn.lock",
      "Formatter configuration": ".clang-format",
      "Licence file": "LICENSE",
      "Linter configuration": ".clang-tidy",
      "Readme": "README.md",
      "Test files": "tools/emhermesc/test.js"
    },
    "result": {
      "axes": {
        "branching": 87.8,
        "duplication": 98.9,
        "fileSize": 46.5,
        "length": 82.7,
        "nesting": 96.6,
        "parameters": 97.3
      },
      "lines": 30677,
      "reasons": [
        "Fewer than 95% of eligible files parsed"
      ],
      "routines": 1434,
      "score": null
    },
    "source": {
      "paths": [
        "lib/VM"
      ],
      "repo": "meta/hermes",
      "revision": "0eb9b94e72438fa29e298f1756b96e38cfa3e033"
    }
  },
  "hono": {
    "example": null,
    "files": {
      "eligible": 157,
      "parsed": 147
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Contribution guide": "docs/CONTRIBUTING.md",
      "Dependency lockfile": "pnpm-lock.yaml",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Test files": "src/hono.test.ts"
    },
    "result": {
      "axes": {
        "branching": 83.5,
        "duplication": 99.7,
        "fileSize": 95.1,
        "length": 91.3,
        "nesting": 89.3,
        "parameters": 99.4
      },
      "lines": 11083,
      "reasons": [
        "Fewer than 95% of eligible files parsed"
      ],
      "routines": 1033,
      "score": null
    },
    "source": {
      "paths": [
        "src"
      ],
      "repo": "honojs/hono",
      "revision": "62afa2ad9d617db720ba97a1bec20aa75116f615"
    }
  },
  "hugo": {
    "example": {
      "axis": "fileSize",
      "lines": 216,
      "path": "hugolib/site.go",
      "start": 207,
      "value": 1418
    },
    "files": {
      "eligible": 54,
      "parsed": 54
    },
    "practices": {
      "CI configuration": ".circleci/config.yml",
      "Code owners": "hugolib/testsite/CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "go.sum",
      "Formatter configuration": "docs/.prettierrc",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "main_test.go"
    },
    "result": {
      "axes": {
        "branching": 86.6,
        "duplication": 100.0,
        "fileSize": 57.7,
        "length": 90.1,
        "nesting": 94.2,
        "parameters": 99.2
      },
      "lines": 16094,
      "reasons": [],
      "routines": 1417,
      "score": 88.0
    },
    "source": {
      "paths": [
        "hugolib"
      ],
      "repo": "gohugoio/hugo",
      "revision": "08b75b5314234636773036d8273404e20b5fc515"
    }
  },
  "javascriptcore": {
    "example": null,
    "files": {
      "eligible": 7,
      "parsed": 2
    },
    "practices": {
      "Change log": "Tools/Scripts/webkitpy/style/checkers/changelog.py",
      "Code owners": ".github/CODEOWNERS",
      "Contribution guide": "JSTests/ChakraCore/CONTRIBUTING.md",
      "Dependency lockfile": "Tools/IonGraph/bun.lock",
      "Formatter configuration": ".clang-format",
      "Licence file": "Tools/IonGraph/LICENSE",
      "Linter configuration": "Tools/WebKitBot/.eslintrc",
      "Readme": "ReadMe.md",
      "Security policy": "Source/bmalloc/mimalloc/mimalloc/SECURITY.md",
      "Test files": "LayoutTests/media/video-test.js"
    },
    "result": {
      "axes": {
        "branching": 100.0,
        "duplication": 100.0,
        "fileSize": 100.0,
        "length": 100.0,
        "nesting": 100.0,
        "parameters": 100.0
      },
      "lines": 88,
      "reasons": [
        "Fewer than 95% of eligible files parsed",
        "Fewer than 20 routines"
      ],
      "routines": 8,
      "score": null
    },
    "source": {
      "paths": [
        "Source/JavaScriptCore/interpreter"
      ],
      "repo": "WebKit/WebKit",
      "revision": "cf5670cf41eb2b4c135d1fb4d6c62c3907c64fa9"
    }
  },
  "jerryscript": {
    "example": null,
    "files": {
      "eligible": 160,
      "parsed": 115
    },
    "practices": {
      "CI configuration": ".github/workflows/gh-actions.yml",
      "Contribution guide": "CONTRIBUTING.md",
      "Formatter configuration": ".clang-format",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Test files": "tests/hello.js"
    },
    "result": {
      "axes": {
        "branching": 77.1,
        "duplication": 100.0,
        "fileSize": 57.2,
        "length": 67.5,
        "nesting": 92.2,
        "parameters": 98.9
      },
      "lines": 15330,
      "reasons": [
        "Fewer than 95% of eligible files parsed"
      ],
      "routines": 408,
      "score": null
    },
    "source": {
      "paths": [
        "jerry-core/ecma"
      ],
      "repo": "jerryscript-project/jerryscript",
      "revision": "b7069350c2e52e7dc721dfb75f067147bd79b39b"
    }
  },
  "krate": {
    "example": {
      "axis": "fileSize",
      "lines": 170,
      "path": "packages/runtime/src/server-handler.ts",
      "start": 2077,
      "value": 2049
    },
    "files": {
      "eligible": 102,
      "parsed": 102
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "pnpm-lock.yaml",
      "Licence file": "LICENSE",
      "Linter configuration": ".golangci.yml",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "scripts/go-module-tag.test.mjs"
    },
    "result": {
      "axes": {
        "branching": 84.1,
        "duplication": 100.0,
        "fileSize": 63.8,
        "length": 95.3,
        "nesting": 96.0,
        "parameters": 99.0
      },
      "lines": 24491,
      "reasons": [],
      "routines": 2869,
      "score": 89.7
    },
    "source": {
      "paths": [
        "packages/runtime/src"
      ],
      "repo": "kratejs/krate",
      "revision": "0a95ddee803a9542bea693cb51b26a74e224fd1f"
    }
  },
  "krate-native-cpu": {
    "example": {
      "axis": "fileSize",
      "lines": 95,
      "path": "crates/krate-native-renderer/src/popup.rs",
      "start": 242,
      "value": 1695
    },
    "files": {
      "eligible": 21,
      "parsed": 21
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "scripts/ci-scope.test.mjs"
    },
    "result": {
      "axes": {
        "branching": 90.7,
        "duplication": 100.0,
        "fileSize": 43.5,
        "length": 93.9,
        "nesting": 99.8,
        "parameters": 99.0
      },
      "lines": 9680,
      "reasons": [],
      "routines": 1399,
      "score": 87.8
    },
    "source": {
      "paths": [
        "crates/krate-soft/src/blit.rs",
        "crates/krate-native-renderer/src"
      ],
      "repo": "kratejs/krate",
      "revision": "63d9ea1117201055b5e7b4374b80e627dddd43f1"
    }
  },
  "krate-native-gpui": {
    "example": {
      "axis": "length",
      "lines": 76,
      "path": "crates/krate-soft/src/win32/gpui.rs",
      "start": 161,
      "value": 76
    },
    "files": {
      "eligible": 1,
      "parsed": 1
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "scripts/ci-scope.test.mjs"
    },
    "result": {
      "axes": {
        "branching": 100.0,
        "duplication": 100.0,
        "fileSize": 100.0,
        "length": 90.1,
        "nesting": 93.2,
        "parameters": 98.2
      },
      "lines": 231,
      "reasons": [],
      "routines": 21,
      "score": 96.9
    },
    "source": {
      "paths": [
        "crates/krate-soft/src/win32/gpui.rs"
      ],
      "repo": "kratejs/krate",
      "revision": "63d9ea1117201055b5e7b4374b80e627dddd43f1"
    }
  },
  "krate-webview": {
    "example": {
      "axis": "fileSize",
      "lines": 65,
      "path": "crates/krate-native-platform/src/win/webview.rs",
      "start": 566,
      "value": 698
    },
    "files": {
      "eligible": 2,
      "parsed": 2
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "scripts/ci-scope.test.mjs"
    },
    "result": {
      "axes": {
        "branching": 99.5,
        "duplication": 100.0,
        "fileSize": 64.3,
        "length": 98.8,
        "nesting": 100.0,
        "parameters": 98.9
      },
      "lines": 1146,
      "reasons": [],
      "routines": 155,
      "score": 93.6
    },
    "source": {
      "paths": [
        "crates/krate-native-platform/src/mac/webview.rs",
        "crates/krate-native-platform/src/win/webview.rs"
      ],
      "repo": "kratejs/krate",
      "revision": "63d9ea1117201055b5e7b4374b80e627dddd43f1"
    }
  },
  "next-js": {
    "example": {
      "axis": "fileSize",
      "lines": 1462,
      "path": "packages/next/src/lib/metadata/metadata-elements.tsx",
      "start": 83,
      "value": 1528
    },
    "files": {
      "eligible": 1672,
      "parsed": 1658
    },
    "practices": {
      "CI configuration": ".github/workflows/triage.yml",
      "Code owners": ".github/CODEOWNERS",
      "Contribution guide": "contributing.md",
      "Dependency lockfile": "Cargo.lock",
      "Formatter configuration": "turbopack/.editorconfig",
      "Licence file": "license.md",
      "Linter configuration": "eslint.config.mjs",
      "Readme": "readme.md",
      "Test files": "test/babel.config.js"
    },
    "result": {
      "axes": {
        "branching": 75.1,
        "duplication": 99.8,
        "fileSize": 62.9,
        "length": 73.6,
        "nesting": 91.6,
        "parameters": 95.1
      },
      "lines": 196182,
      "reasons": [],
      "routines": 11649,
      "score": 83.0
    },
    "source": {
      "paths": [
        "packages/next/src"
      ],
      "repo": "vercel/next.js",
      "revision": "441c61fb0d5a8179c67e7ba96c3c0ec077e6f748"
    }
  },
  "node-js": {
    "example": {
      "axis": "fileSize",
      "lines": 254,
      "path": "lib/internal/util/inspect.js",
      "start": 1192,
      "value": 2541
    },
    "files": {
      "eligible": 421,
      "parsed": 421
    },
    "practices": {
      "CI configuration": ".github/workflows/doc.yml",
      "Change log": "CHANGELOG.md",
      "Code owners": ".github/CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "tools/doc/package-lock.json",
      "Formatter configuration": ".clang-format",
      "Licence file": "LICENSE",
      "Linter configuration": "eslint.config.mjs",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "lib/test.js"
    },
    "result": {
      "axes": {
        "branching": 88.0,
        "duplication": 100.0,
        "fileSize": 51.6,
        "length": 92.7,
        "nesting": 95.3,
        "parameters": 98.5
      },
      "lines": 120095,
      "reasons": [],
      "routines": 10959,
      "score": 87.7
    },
    "source": {
      "paths": [
        "lib"
      ],
      "repo": "nodejs/node",
      "revision": "3131ab4239a980cfe0f7993cdda9185f78b2cb51"
    }
  },
  "nuxt": {
    "example": {
      "axis": "branching",
      "lines": 251,
      "path": "packages/nuxt/src/runtime/server/renderer/index.ts",
      "start": 112,
      "value": 152
    },
    "files": {
      "eligible": 368,
      "parsed": 363
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Code owners": "CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "pnpm-lock.yaml",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE",
      "Linter configuration": "eslint.config.mjs",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "test/utils.ts"
    },
    "result": {
      "axes": {
        "branching": 85.9,
        "duplication": 100.0,
        "fileSize": 90.2,
        "length": 93.4,
        "nesting": 96.9,
        "parameters": 99.4
      },
      "lines": 35377,
      "reasons": [],
      "routines": 4457,
      "score": 94.3
    },
    "source": {
      "paths": [
        "packages/nuxt/src"
      ],
      "repo": "nuxt/nuxt",
      "revision": "96cbd2c2939abc276c50c6b531f0db2b853df40a"
    }
  },
  "opon": {
    "example": {
      "axis": "fileSize",
      "lines": 1490,
      "path": "crates/opon-vm/src/interp.rs",
      "start": 1156,
      "value": 2779
    },
    "files": {
      "eligible": 124,
      "parsed": 124
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Dependency lockfile": "Cargo.lock",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Test files": "crates/opon/tests/deep.rs"
    },
    "result": {
      "axes": {
        "branching": 89.9,
        "duplication": 100.0,
        "fileSize": 64.4,
        "length": 92.6,
        "nesting": 97.2,
        "parameters": 99.1
      },
      "lines": 45143,
      "reasons": [],
      "routines": 4422,
      "score": 90.5
    },
    "source": {
      "paths": [
        "crates/opon-vm/src"
      ],
      "repo": "kratejs/opon",
      "revision": "1afc85aa53c4002c6ee5ad22c98072c0c5811ce7"
    }
  },
  "qt": {
    "example": null,
    "files": {
      "eligible": 59,
      "parsed": 0
    },
    "practices": {
      "CI configuration": ".github/workflows/ninja-build.yml",
      "Change log": "src/3rdparty/libpng/CHANGES",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "util/gradientgen/package-lock.json",
      "Licence file": "src/3rdparty/xcb/LICENSE",
      "Readme": "lib/README",
      "Test files": "util/lexgen/tests/tst_lexgen.cpp"
    },
    "result": {
      "axes": {},
      "lines": 0,
      "reasons": [
        "Fewer than 95% of eligible files parsed",
        "Fewer than 20 routines",
        "Fewer than 95% of routine lines have known arity"
      ],
      "routines": 0,
      "score": null
    },
    "source": {
      "paths": [
        "src/widgets/widgets"
      ],
      "repo": "qt/qtbase",
      "revision": "b565ec8dff7fcf5fa565b17e53e77d2dd59e7345"
    }
  },
  "quickjs": {
    "example": null,
    "files": {
      "eligible": 2,
      "parsed": 0
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "Changelog",
      "Licence file": "LICENSE",
      "Readme": "readme.txt",
      "Test files": "tests/bjson.c"
    },
    "result": {
      "axes": {},
      "lines": 0,
      "reasons": [
        "Fewer than 95% of eligible files parsed",
        "Fewer than 20 routines",
        "Fewer than 95% of routine lines have known arity"
      ],
      "routines": 0,
      "score": null
    },
    "source": {
      "paths": [
        "quickjs.c",
        "quickjs-libc.c"
      ],
      "repo": "bellard/quickjs",
      "revision": "f0fd61a8dcbd85ab6cacd6fb48bef919c0bb6930"
    }
  },
  "quickjs-ng": {
    "example": null,
    "files": {
      "eligible": 2,
      "parsed": 0
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "docs/package-lock.json",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "api-test.c"
    },
    "result": {
      "axes": {},
      "lines": 0,
      "reasons": [
        "Fewer than 95% of eligible files parsed",
        "Fewer than 20 routines",
        "Fewer than 95% of routine lines have known arity"
      ],
      "routines": 0,
      "score": null
    },
    "source": {
      "paths": [
        "quickjs.c",
        "quickjs-libc.c"
      ],
      "repo": "quickjs-ng/quickjs",
      "revision": "2d85f5fc89bd2ac79e73cd04f4e704f009893cb5"
    }
  },
  "qwik-city": {
    "example": {
      "axis": "fileSize",
      "lines": 222,
      "path": "packages/qwik-router/src/runtime/src/qwik-router-component.tsx",
      "start": 699,
      "value": 1204
    },
    "files": {
      "eligible": 224,
      "parsed": 221
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "packages/mcp/CHANGELOG.md",
      "Code owners": ".github/CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Formatter configuration": "rustfmt.toml",
      "Licence file": "LICENSE",
      "Linter configuration": "eslint.config.mjs",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "e2e/qwik-e2e/tests/qrl.e2e.ts"
    },
    "result": {
      "axes": {
        "branching": 93.1,
        "duplication": 99.8,
        "fileSize": 81.6,
        "length": 94.2,
        "nesting": 97.2,
        "parameters": 98.4
      },
      "lines": 29546,
      "reasons": [],
      "routines": 3086,
      "score": 94.1
    },
    "source": {
      "paths": [
        "packages/qwik-router/src"
      ],
      "repo": "QwikDev/qwik",
      "revision": "eb20f20cf13b4261d89f69ba8dbc2dc9f8e3bb1b"
    }
  },
  "react-native-windows": {
    "example": null,
    "files": {
      "eligible": 151,
      "parsed": 131
    },
    "practices": {
      "CI configuration": ".github/workflows/perf-tests.yml",
      "Change log": "vnext/CHANGELOG.md",
      "Code owners": ".github/CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "yarn.lock",
      "Formatter configuration": ".prettierrc",
      "Licence file": "LICENSE",
      "Linter configuration": "vnext/.eslintrc.js",
      "Readme": "README.md",
      "Security policy": ".github/security.md",
      "Test files": ".ado/tests/copy-task.test.cjs"
    },
    "result": {
      "axes": {
        "branching": 92.7,
        "duplication": 100.0,
        "fileSize": 70.7,
        "length": 91.5,
        "nesting": 96.2,
        "parameters": 98.2
      },
      "lines": 21863,
      "reasons": [
        "Fewer than 95% of eligible files parsed"
      ],
      "routines": 2309,
      "score": null
    },
    "source": {
      "paths": [
        "vnext/Microsoft.ReactNative"
      ],
      "repo": "microsoft/react-native-windows",
      "revision": "2684f8d65b2e0c77102434d5313777f864181207"
    }
  },
  "react-router": {
    "example": {
      "axis": "fileSize",
      "lines": 285,
      "path": "packages/react-router/lib/router/router.ts",
      "start": 2995,
      "value": 6007
    },
    "files": {
      "eligible": 75,
      "parsed": 75
    },
    "practices": {
      "CI configuration": ".github/workflows/docs.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "pnpm-lock.yaml",
      "Formatter configuration": "prettier.config.js",
      "Licence file": "LICENSE.md",
      "Linter configuration": "eslint.config.ts",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "integration/cli-test.ts"
    },
    "result": {
      "axes": {
        "branching": 85.6,
        "duplication": 99.6,
        "fileSize": 40.3,
        "length": 82.3,
        "nesting": 94.7,
        "parameters": 92.1
      },
      "lines": 21142,
      "reasons": [],
      "routines": 1523,
      "score": 82.4
    },
    "source": {
      "paths": [
        "packages/react-router/lib"
      ],
      "repo": "remix-run/react-router",
      "revision": "30e51948fba1cbb78ea9f0744b2b439b046e8707"
    }
  },
  "remix": {
    "example": null,
    "files": {
      "eligible": 107,
      "parsed": 106
    },
    "practices": {
      "CI configuration": ".github/workflows/format.yml",
      "Change log": "packages/fs/CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "pnpm-lock.yaml",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "scripts/utils/git.test.ts"
    },
    "result": {
      "axes": {},
      "lines": 0,
      "reasons": [
        "Fewer than 20 routines",
        "Fewer than 95% of routine lines have known arity"
      ],
      "routines": 0,
      "score": null
    },
    "source": {
      "paths": [
        "packages/remix/src"
      ],
      "repo": "remix-run/remix",
      "revision": "28ad6c994d52a862484341a0626d96fe1bef71fc"
    }
  },
  "slint": {
    "example": {
      "axis": "fileSize",
      "lines": 288,
      "path": "internal/core/window.rs",
      "start": 1299,
      "value": 3197
    },
    "files": {
      "eligible": 116,
      "parsed": 116
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yaml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Formatter configuration": "biome.json",
      "Licence file": "LICENSE.md",
      "Linter configuration": "biome.json",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "internal/editor-preview/test.rs"
    },
    "result": {
      "axes": {
        "branching": 91.5,
        "duplication": 99.9,
        "fileSize": 48.0,
        "length": 90.6,
        "nesting": 97.8,
        "parameters": 94.9
      },
      "lines": 39238,
      "reasons": [],
      "routines": 4509,
      "score": 87.1
    },
    "source": {
      "paths": [
        "internal/core"
      ],
      "repo": "slint-ui/slint",
      "revision": "dde6fea120740b99ae66be75620c47b1ce64fd70"
    }
  },
  "solidstart": {
    "example": {
      "axis": "branching",
      "lines": 333,
      "path": "packages/start/src/shared/dev-toolbar/functions/SerovalViewer.tsx",
      "start": 562,
      "value": 36
    },
    "files": {
      "eligible": 106,
      "parsed": 106
    },
    "practices": {
      "CI configuration": ".github/workflows/cr.yml",
      "Change log": "packages/start/CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "pnpm-lock.yaml",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Security policy": ".github/SECURITY.md",
      "Test files": "apps/tests/vite.config.ts"
    },
    "result": {
      "axes": {
        "branching": 86.9,
        "duplication": 100.0,
        "fileSize": 89.9,
        "length": 87.0,
        "nesting": 97.6,
        "parameters": 99.8
      },
      "lines": 8340,
      "reasons": [],
      "routines": 771,
      "score": 93.5
    },
    "source": {
      "paths": [
        "packages/start/src"
      ],
      "repo": "solidjs/solid-start",
      "revision": "9e54d84596a162f477fb20baec17ee63dec6fad7"
    }
  },
  "spidermonkey": {
    "example": null,
    "files": {
      "eligible": 108,
      "parsed": 41
    },
    "practices": {
      "CI configuration": ".github/workflows/pr-handler.yml",
      "Change log": "media/libogg/CHANGES",
      "Code owners": "testing/web-platform/tests/CODEOWNERS",
      "Contribution guide": "gfx/qcms/CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Formatter configuration": ".clang-format",
      "Licence file": "LICENSE",
      "Linter configuration": "eslint.config.mjs",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "mfbt/tests/TestSHA1.cpp"
    },
    "result": {
      "axes": {
        "branching": 97.7,
        "duplication": 100.0,
        "fileSize": 60.9,
        "length": 97.3,
        "nesting": 98.6,
        "parameters": 97.6
      },
      "lines": 7313,
      "reasons": [
        "Fewer than 95% of eligible files parsed"
      ],
      "routines": 553,
      "score": null
    },
    "source": {
      "paths": [
        "js/src/vm"
      ],
      "repo": "mozilla-firefox/firefox",
      "revision": "17b72f45ebe39e6fa7839f3abeedad01e197e6b8"
    }
  },
  "sveltekit": {
    "example": {
      "axis": "branching",
      "lines": 371,
      "path": "packages/kit/src/runtime/server/page/render.js",
      "start": 59,
      "value": 95
    },
    "files": {
      "eligible": 203,
      "parsed": 203
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": ".changeset/changelog.js",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "pnpm-lock.yaml",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE",
      "Linter configuration": "eslint.config.js",
      "Readme": "README.md",
      "Test files": "packages/adapter-vercel/utils.spec.js"
    },
    "result": {
      "axes": {
        "branching": 80.2,
        "duplication": 100.0,
        "fileSize": 83.0,
        "length": 84.6,
        "nesting": 93.8,
        "parameters": 98.2
      },
      "lines": 20970,
      "reasons": [],
      "routines": 2009,
      "score": 90.0
    },
    "source": {
      "paths": [
        "packages/kit/src"
      ],
      "repo": "sveltejs/kit",
      "revision": "9112acd89ed299c8f58064b4770cd8fd561ada7d"
    }
  },
  "tanstack-start": {
    "example": {
      "axis": "branching",
      "lines": 78,
      "path": "packages/react-start-client/src/GenericHydrate.tsx",
      "start": 72,
      "value": 18
    },
    "files": {
      "eligible": 39,
      "parsed": 39
    },
    "practices": {
      "CI configuration": ".github/workflows/pr.yml",
      "Change log": "packages/history/CHANGELOG.md",
      "Code owners": ".github/CODEOWNERS",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "pnpm-lock.yaml",
      "Formatter configuration": "prettier.config.js",
      "Licence file": "LICENSE",
      "Linter configuration": "eslint.config.js",
      "Readme": "README.md",
      "Test files": "scripts/pr-checks.test.ts"
    },
    "result": {
      "axes": {
        "branching": 96.1,
        "duplication": 100.0,
        "fileSize": 100.0,
        "length": 96.2,
        "nesting": 100.0,
        "parameters": 100.0
      },
      "lines": 845,
      "reasons": [],
      "routines": 77,
      "score": 98.7
    },
    "source": {
      "paths": [
        "packages/react-start/src",
        "packages/react-start-client/src",
        "packages/react-start-server/src"
      ],
      "repo": "TanStack/router",
      "revision": "32e6d1dec41625a368fd2f477da6b97c7a04b0aa"
    }
  },
  "tauri": {
    "example": {
      "axis": "fileSize",
      "lines": 225,
      "path": "crates/tauri/src/app.rs",
      "start": 2537,
      "value": 1751
    },
    "files": {
      "eligible": 71,
      "parsed": 70
    },
    "practices": {
      "CI configuration": ".github/workflows/fmt.yml",
      "Change log": "crates/tauri/CHANGELOG.md",
      "Code owners": ".github/CODEOWNERS",
      "Contribution guide": ".github/CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Formatter configuration": ".prettierrc",
      "Licence file": "LICENSE.spdx",
      "Linter configuration": "packages/api/eslint.config.js",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "crates/tauri/tests/restart.rs"
    },
    "result": {
      "axes": {
        "branching": 94.0,
        "duplication": 99.2,
        "fileSize": 64.6,
        "length": 92.0,
        "nesting": 98.6,
        "parameters": 98.1
      },
      "lines": 15951,
      "reasons": [],
      "routines": 2097,
      "score": 91.1
    },
    "source": {
      "paths": [
        "crates/tauri/src"
      ],
      "repo": "tauri-apps/tauri",
      "revision": "ec70e832225c8374167a642e6ac6a38f14327a82"
    }
  },
  "v8": {
    "example": null,
    "files": {
      "eligible": 24,
      "parsed": 7
    },
    "practices": {
      "Dependency lockfile": "tools/package-lock.json",
      "Formatter configuration": ".clang-format",
      "Licence file": "LICENSE",
      "Linter configuration": ".clang-tidy",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "tools/mb/mb_test.py"
    },
    "result": {
      "axes": {
        "branching": 100.0,
        "duplication": 100.0,
        "fileSize": 93.9,
        "length": 100.0,
        "nesting": 98.5,
        "parameters": 99.4
      },
      "lines": 732,
      "reasons": [
        "Fewer than 95% of eligible files parsed"
      ],
      "routines": 104,
      "score": null
    },
    "source": {
      "paths": [
        "src/interpreter"
      ],
      "repo": "v8/v8",
      "revision": "fa0744ece13fbbdd3e5e19e06642224e5d02af4d"
    }
  },
  "vite-react": {
    "example": {
      "axis": "fileSize",
      "lines": 612,
      "path": "packages/vite/src/node/config.ts",
      "start": 1511,
      "value": 2193
    },
    "files": {
      "eligible": 138,
      "parsed": 137
    },
    "practices": {
      "CI configuration": ".github/workflows/ci.yml",
      "Change log": "packages/vite/CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "pnpm-lock.yaml",
      "Formatter configuration": ".editorconfig",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Security policy": ".github/SECURITY.md",
      "Test files": "playground/html/test.js"
    },
    "result": {
      "axes": {
        "branching": 83.1,
        "duplication": 100.0,
        "fileSize": 56.0,
        "length": 85.6,
        "nesting": 93.7,
        "parameters": 97.2
      },
      "lines": 36647,
      "reasons": [],
      "routines": 2703,
      "score": 85.9
    },
    "source": {
      "paths": [
        "packages/vite/src"
      ],
      "repo": "vitejs/vite",
      "revision": "744c1c3c6a98234674b51a081467c4c17e16337f"
    }
  },
  "wails": {
    "example": {
      "axis": "branching",
      "lines": 61,
      "path": "v2/pkg/assetserver/assethandler.go",
      "start": 114,
      "value": 17
    },
    "files": {
      "eligible": 39,
      "parsed": 39
    },
    "practices": {
      "CI configuration": ".github/workflows/semgrep.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "v2/go.sum",
      "Formatter configuration": ".prettierrc.yml",
      "Licence file": "LICENSE",
      "Linter configuration": "v2/.golangci.yml",
      "Readme": "README.md",
      "Security policy": "SECURITY.md",
      "Test files": "tools/starhistory/starhistory_test.go"
    },
    "result": {
      "axes": {
        "branching": 97.1,
        "duplication": 100.0,
        "fileSize": 100.0,
        "length": 98.7,
        "nesting": 97.3,
        "parameters": 99.4
      },
      "lines": 1880,
      "reasons": [],
      "routines": 216,
      "score": 98.7
    },
    "source": {
      "paths": [
        "v2/pkg/runtime",
        "v2/pkg/assetserver"
      ],
      "repo": "wailsapp/wails",
      "revision": "8a7142368afeea0f8df6b8d9875e6a020d22315c"
    }
  },
  "zola": {
    "example": {
      "axis": "branching",
      "lines": 147,
      "path": "components/site/src/lib.rs",
      "start": 188,
      "value": 34
    },
    "files": {
      "eligible": 25,
      "parsed": 25
    },
    "practices": {
      "CI configuration": ".github/workflows/docs.yml",
      "Change log": "CHANGELOG.md",
      "Contribution guide": "CONTRIBUTING.md",
      "Dependency lockfile": "Cargo.lock",
      "Formatter configuration": "rustfmt.toml",
      "Licence file": "LICENSE",
      "Readme": "README.md",
      "Test files": "components/site/tests/site.rs"
    },
    "result": {
      "axes": {
        "branching": 88.9,
        "duplication": 100.0,
        "fileSize": 90.9,
        "length": 90.1,
        "nesting": 94.9,
        "parameters": 98.8
      },
      "lines": 3089,
      "reasons": [],
      "routines": 274,
      "score": 93.9
    },
    "source": {
      "paths": [
        "components/site/src",
        "components/content/src"
      ],
      "repo": "getzola/zola",
      "revision": "5c8edb342d2e736b6aad12aaa5492b043beb1c8e"
    }
  }
};
const breadthData={
  "groups": {
    "engine": {
      "features": [
        "Execute the arithmetic fixture and return the expected result",
        "Module loading",
        "Promises and microtasks",
        "Language conformance suite",
        "Regular expressions",
        "JSON parsing",
        "Promise objects",
        "Module namespaces",
        "Dynamic imports",
        "Top-level await",
        "Async iteration",
        "Async generators",
        "Atomics",
        "Shared memory",
        "Tail calls",
        "Debug protocol",
        "Bytecode serialization",
        "Embedding API",
        "GC instrumentation",
        "Memory limits",
        "Exception stacks",
        "Source maps",
        "WebAssembly API",
        "Weak references",
        "Finalizers",
        "Internationalization",
        "Temporal API",
        "Array transfer",
        "Error stacks",
        "Module cycles",
        "Class decorators",
        "Binary snapshots",
        "Execution interruption",
        "Worker isolation",
        "Array mapping",
        "Array flattening",
        "Stable sort",
        "Non-mutating sort",
        "Array grouping",
        "Map keys",
        "Set deduplication",
        "Set intersection",
        "Weak collections",
        "Big integers",
        "Typed arrays",
        "DataView byte order",
        "Resizable buffers",
        "JSON reviver",
        "Optional chaining",
        "Private class fields",
        "Destructuring defaults",
        "Object rest",
        "Generators",
        "Iterator helpers",
        "Proxy getter",
        "Symbol keys",
        "Reflect apply",
        "Unicode normalization",
        "Unicode property matching",
        "Named capture groups",
        "Regex lookbehind",
        "String replacement",
        "Date UTC formatting",
        "Locale number formatting",
        "Grapheme segmentation",
        "Error causes",
        "Promise resolvers"
      ],
      "platforms": [
        "linux-x64",
        "linux-arm64",
        "mac-arm64",
        "mac-x64",
        "windows-x64",
        "windows-arm64",
        "linux-x64-musl",
        "linux-arm64-musl",
        "freebsd-x64",
        "android-arm64",
        "ios-arm64"
      ],
      "records": {
        "boa": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "JSON parsing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "core/engine/src/builtins/json/mod.rs",
              "url": "https://github.com/boa-dev/boa/blob/868f9dd6fef18ae558cbe19296c9451a629092a8/core/engine/src/builtins/json/mod.rs#L41"
            },
            "Promise objects": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "core/engine/src/builtins/promise/mod.rs",
              "url": "https://github.com/boa-dev/boa/blob/868f9dd6fef18ae558cbe19296c9451a629092a8/core/engine/src/builtins/promise/mod.rs#L1"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "hermes": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "JSON parsing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "lib/VM/JSLib/JSON.cpp",
              "url": "https://github.com/meta/hermes/blob/0eb9b94e72438fa29e298f1756b96e38cfa3e033/lib/VM/JSLib/JSON.cpp#L13"
            },
            "Regular expressions": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "lib/VM/JSRegExp.cpp",
              "url": "https://github.com/meta/hermes/blob/0eb9b94e72438fa29e298f1756b96e38cfa3e033/lib/VM/JSRegExp.cpp#L8"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "javascriptcore": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {
            "linux-arm64": {
              "evidence": "results/capabilities/browser-ubuntu-24.04-arm.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "webkit 27.2"
            },
            "linux-x64": {
              "evidence": "results/capabilities/browser-ubuntu-24.04.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "webkit 27.2"
            },
            "mac-arm64": {
              "evidence": "results/capabilities/browser-macos-15.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "webkit 27.2"
            },
            "windows-x64": {
              "evidence": "results/capabilities/browser-windows-2025.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "webkit 27.2"
            }
          },
          "partial": {},
          "platforms": [
            "mac-arm64",
            "linux-arm64",
            "linux-x64",
            "windows-x64"
          ],
          "providers": {
            "Array flattening": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array grouping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array mapping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Big integers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "DataView byte order": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Date UTC formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Destructuring defaults": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Error causes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Generators": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Grapheme segmentation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Iterator helpers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "JSON parsing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "Source/JavaScriptCore/runtime/JSONObject.cpp",
              "url": "https://github.com/WebKit/WebKit/blob/cf5670cf41eb2b4c135d1fb4d6c62c3907c64fa9/Source/JavaScriptCore/runtime/JSONObject.cpp#L28"
            },
            "JSON reviver": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Locale number formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Map keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Named capture groups": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Non-mutating sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Object rest": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Optional chaining": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Private class fields": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Promise resolvers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Proxy getter": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Reflect apply": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regex lookbehind": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regular expressions": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "Source/JavaScriptCore/runtime/RegExp.cpp",
              "url": "https://github.com/WebKit/WebKit/blob/cf5670cf41eb2b4c135d1fb4d6c62c3907c64fa9/Source/JavaScriptCore/runtime/RegExp.cpp#L24"
            },
            "Resizable buffers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set deduplication": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set intersection": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stable sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "String replacement": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Symbol keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Typed arrays": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode normalization": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode property matching": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Weak collections": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            }
          },
          "verified": [
            "Array flattening",
            "Array grouping",
            "Array mapping",
            "Big integers",
            "DataView byte order",
            "Date UTC formatting",
            "Destructuring defaults",
            "Error causes",
            "Generators",
            "Grapheme segmentation",
            "Iterator helpers",
            "JSON reviver",
            "Locale number formatting",
            "Map keys",
            "Named capture groups",
            "Non-mutating sort",
            "Object rest",
            "Optional chaining",
            "Private class fields",
            "Promise resolvers",
            "Proxy getter",
            "Reflect apply",
            "Regex lookbehind",
            "Resizable buffers",
            "Set deduplication",
            "Set intersection",
            "Stable sort",
            "String replacement",
            "Symbol keys",
            "Typed arrays",
            "Unicode normalization",
            "Unicode property matching",
            "Weak collections"
          ],
          "verifiedPoints": 42.8
        },
        "jerryscript": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "JSON parsing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "jerry-core/ecma/builtin-objects/ecma-builtin-json.c",
              "url": "https://github.com/jerryscript-project/jerryscript/blob/b7069350c2e52e7dc721dfb75f067147bd79b39b/jerry-core/ecma/builtin-objects/ecma-builtin-json.c#L51"
            },
            "Promise objects": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "jerry-core/ecma/operations/ecma-promise-object.c",
              "url": "https://github.com/jerryscript-project/jerryscript/blob/b7069350c2e52e7dc721dfb75f067147bd79b39b/jerry-core/ecma/operations/ecma-promise-object.c#L16"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "opon": {
          "baseline": [
            "Execute the arithmetic fixture and return the expected result"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/engine.json"
          ],
          "observations": {
            "linux-x64": {
              "evidence": "results/capabilities/cli-ubuntu-24.04.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "1afc85aa53c4002c6ee5ad22c98072c0c5811ce7"
            }
          },
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "Array flattening": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array grouping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array mapping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Big integers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "DataView byte order": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Date UTC formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Destructuring defaults": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Error causes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Generators": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Grapheme segmentation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Iterator helpers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "JSON parsing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "crates/opon-vm/src/builtins/json.rs",
              "url": "https://github.com/kratejs/opon/blob/1afc85aa53c4002c6ee5ad22c98072c0c5811ce7/crates/opon-vm/src/builtins/json.rs#L3"
            },
            "JSON reviver": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Locale number formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Map keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Named capture groups": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Non-mutating sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Object rest": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Optional chaining": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Private class fields": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Promise resolvers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Proxy getter": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Reflect apply": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regex lookbehind": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Resizable buffers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set deduplication": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set intersection": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stable sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "String replacement": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Symbol keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Typed arrays": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "crates/opon-vm/src/typed_array.rs",
              "url": "https://github.com/kratejs/opon/blob/1afc85aa53c4002c6ee5ad22c98072c0c5811ce7/crates/opon-vm/src/typed_array.rs#L1"
            },
            "Unicode normalization": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode property matching": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Weak collections": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            }
          },
          "verified": [
            "Execute the arithmetic fixture and return the expected result",
            "Array flattening",
            "Array grouping",
            "Array mapping",
            "Big integers",
            "DataView byte order",
            "Date UTC formatting",
            "Destructuring defaults",
            "Error causes",
            "Generators",
            "Grapheme segmentation",
            "Iterator helpers",
            "JSON reviver",
            "Locale number formatting",
            "Map keys",
            "Named capture groups",
            "Non-mutating sort",
            "Object rest",
            "Optional chaining",
            "Private class fields",
            "Promise resolvers",
            "Proxy getter",
            "Reflect apply",
            "Regex lookbehind",
            "Resizable buffers",
            "Set deduplication",
            "Set intersection",
            "Stable sort",
            "String replacement",
            "Symbol keys",
            "Typed arrays",
            "Unicode normalization",
            "Unicode property matching",
            "Weak collections"
          ],
          "verifiedPoints": 29.9
        },
        "quickjs": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {
            "linux-arm64": {
              "evidence": "results/capabilities/quick-ubuntu-24.04-arm.json",
              "failures": {
                "Grapheme segmentation": [
                  "error",
                  "error"
                ],
                "Locale number formatting": [
                  "error",
                  "error"
                ]
              },
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Iterator helpers",
                "JSON reviver",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "f0fd61a8dcbd85ab6cacd6fb48bef919c0bb6930"
            },
            "linux-x64": {
              "evidence": "results/capabilities/quick-ubuntu-24.04.json",
              "failures": {
                "Grapheme segmentation": [
                  "error",
                  "error"
                ],
                "Locale number formatting": [
                  "error",
                  "error"
                ]
              },
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Iterator helpers",
                "JSON reviver",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "f0fd61a8dcbd85ab6cacd6fb48bef919c0bb6930"
            }
          },
          "partial": {
            "linux-arm64": 31,
            "linux-x64": 31
          },
          "platforms": [],
          "providers": {
            "Array flattening": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array grouping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array mapping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Big integers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "DataView byte order": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Date UTC formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Destructuring defaults": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Error causes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Generators": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Iterator helpers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "JSON reviver": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Map keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Named capture groups": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Non-mutating sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Object rest": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Optional chaining": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Private class fields": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Promise objects": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "quickjs.c",
              "url": "https://github.com/bellard/quickjs/blob/f0fd61a8dcbd85ab6cacd6fb48bef919c0bb6930/quickjs.c#L107"
            },
            "Promise resolvers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Proxy getter": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Reflect apply": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regex lookbehind": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regular expressions": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "libregexp.c",
              "url": "https://github.com/bellard/quickjs/blob/f0fd61a8dcbd85ab6cacd6fb48bef919c0bb6930/libregexp.c#L32"
            },
            "Resizable buffers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set deduplication": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set intersection": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stable sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "String replacement": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Symbol keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Typed arrays": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode normalization": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode property matching": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Weak collections": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            }
          },
          "verified": [
            "Array flattening",
            "Array grouping",
            "Array mapping",
            "Big integers",
            "DataView byte order",
            "Date UTC formatting",
            "Destructuring defaults",
            "Error causes",
            "Generators",
            "Iterator helpers",
            "JSON reviver",
            "Map keys",
            "Named capture groups",
            "Non-mutating sort",
            "Object rest",
            "Optional chaining",
            "Private class fields",
            "Promise resolvers",
            "Proxy getter",
            "Reflect apply",
            "Regex lookbehind",
            "Resizable buffers",
            "Set deduplication",
            "Set intersection",
            "Stable sort",
            "String replacement",
            "Symbol keys",
            "Typed arrays",
            "Unicode normalization",
            "Unicode property matching",
            "Weak collections"
          ],
          "verifiedPoints": 23.1
        },
        "quickjs-ng": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {
            "linux-arm64": {
              "evidence": "results/capabilities/quick-ubuntu-24.04-arm.json",
              "failures": {
                "Grapheme segmentation": [
                  "error",
                  "error"
                ],
                "Locale number formatting": [
                  "error",
                  "error"
                ]
              },
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Iterator helpers",
                "JSON reviver",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "2d85f5fc89bd2ac79e73cd04f4e704f009893cb5"
            },
            "linux-x64": {
              "evidence": "results/capabilities/quick-ubuntu-24.04.json",
              "failures": {
                "Grapheme segmentation": [
                  "error",
                  "error"
                ],
                "Locale number formatting": [
                  "error",
                  "error"
                ]
              },
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Iterator helpers",
                "JSON reviver",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "2d85f5fc89bd2ac79e73cd04f4e704f009893cb5"
            }
          },
          "partial": {
            "linux-arm64": 31,
            "linux-x64": 31
          },
          "platforms": [],
          "providers": {
            "Array flattening": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array grouping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array mapping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Big integers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "DataView byte order": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Date UTC formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Destructuring defaults": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Error causes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Generators": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Iterator helpers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "JSON reviver": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Map keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Named capture groups": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Non-mutating sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Object rest": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Optional chaining": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Private class fields": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Promise objects": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "quickjs.c",
              "url": "https://github.com/quickjs-ng/quickjs/blob/2d85f5fc89bd2ac79e73cd04f4e704f009893cb5/quickjs.c#L191"
            },
            "Promise resolvers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Proxy getter": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Reflect apply": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regex lookbehind": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regular expressions": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "libregexp.c",
              "url": "https://github.com/quickjs-ng/quickjs/blob/2d85f5fc89bd2ac79e73cd04f4e704f009893cb5/libregexp.c#L32"
            },
            "Resizable buffers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set deduplication": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set intersection": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stable sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "String replacement": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Symbol keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Typed arrays": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode normalization": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode property matching": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Weak collections": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            }
          },
          "verified": [
            "Array flattening",
            "Array grouping",
            "Array mapping",
            "Big integers",
            "DataView byte order",
            "Date UTC formatting",
            "Destructuring defaults",
            "Error causes",
            "Generators",
            "Iterator helpers",
            "JSON reviver",
            "Map keys",
            "Named capture groups",
            "Non-mutating sort",
            "Object rest",
            "Optional chaining",
            "Private class fields",
            "Promise resolvers",
            "Proxy getter",
            "Reflect apply",
            "Regex lookbehind",
            "Resizable buffers",
            "Set deduplication",
            "Set intersection",
            "Stable sort",
            "String replacement",
            "Symbol keys",
            "Typed arrays",
            "Unicode normalization",
            "Unicode property matching",
            "Weak collections"
          ],
          "verifiedPoints": 23.1
        },
        "spidermonkey": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {
            "linux-arm64": {
              "evidence": "results/capabilities/browser-ubuntu-24.04-arm.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "firefox 162.0.1"
            },
            "linux-x64": {
              "evidence": "results/capabilities/browser-ubuntu-24.04.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "firefox 162.0.1"
            },
            "mac-arm64": {
              "evidence": "results/capabilities/browser-macos-15.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "firefox 162.0.1"
            },
            "windows-x64": {
              "evidence": "results/capabilities/browser-windows-2025.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "firefox 162.0.1"
            }
          },
          "partial": {},
          "platforms": [
            "mac-arm64",
            "linux-arm64",
            "linux-x64",
            "windows-x64"
          ],
          "providers": {
            "Array flattening": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array grouping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array mapping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Big integers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "DataView byte order": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Date UTC formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Destructuring defaults": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Error causes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Generators": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Grapheme segmentation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Iterator helpers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "JSON parsing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "js/src/builtin/JSON.cpp",
              "url": "https://github.com/mozilla-firefox/firefox/blob/17b72f45ebe39e6fa7839f3abeedad01e197e6b8/js/src/builtin/JSON.cpp#L5"
            },
            "JSON reviver": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Locale number formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Map keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Named capture groups": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Non-mutating sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Object rest": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Optional chaining": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Private class fields": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Promise resolvers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Proxy getter": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Reflect apply": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regex lookbehind": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regular expressions": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "js/src/vm/RegExpObject.cpp",
              "url": "https://github.com/mozilla-firefox/firefox/blob/17b72f45ebe39e6fa7839f3abeedad01e197e6b8/js/src/vm/RegExpObject.cpp#L5"
            },
            "Resizable buffers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set deduplication": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set intersection": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stable sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "String replacement": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Symbol keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Typed arrays": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode normalization": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode property matching": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Weak collections": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            }
          },
          "verified": [
            "Array flattening",
            "Array grouping",
            "Array mapping",
            "Big integers",
            "DataView byte order",
            "Date UTC formatting",
            "Destructuring defaults",
            "Error causes",
            "Generators",
            "Grapheme segmentation",
            "Iterator helpers",
            "JSON reviver",
            "Locale number formatting",
            "Map keys",
            "Named capture groups",
            "Non-mutating sort",
            "Object rest",
            "Optional chaining",
            "Private class fields",
            "Promise resolvers",
            "Proxy getter",
            "Reflect apply",
            "Regex lookbehind",
            "Resizable buffers",
            "Set deduplication",
            "Set intersection",
            "Stable sort",
            "String replacement",
            "Symbol keys",
            "Typed arrays",
            "Unicode normalization",
            "Unicode property matching",
            "Weak collections"
          ],
          "verifiedPoints": 42.8
        },
        "v8": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {
            "linux-arm64": {
              "evidence": "results/capabilities/browser-ubuntu-24.04-arm.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "chromium 161.0.8219.4"
            },
            "linux-x64": {
              "evidence": "results/capabilities/browser-ubuntu-24.04.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "chromium 161.0.8219.4"
            },
            "mac-arm64": {
              "evidence": "results/capabilities/browser-macos-15.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "chromium 161.0.8219.4"
            },
            "windows-x64": {
              "evidence": "results/capabilities/browser-windows-2025.json",
              "failures": {},
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Symbol keys",
                "Typed arrays",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "chromium 161.0.8219.4"
            }
          },
          "partial": {},
          "platforms": [
            "mac-arm64",
            "linux-arm64",
            "linux-x64",
            "windows-x64"
          ],
          "providers": {
            "Array flattening": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array grouping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array mapping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Big integers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "DataView byte order": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Date UTC formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Destructuring defaults": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Error causes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Generators": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Grapheme segmentation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Iterator helpers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "JSON reviver": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Locale number formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Map keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Named capture groups": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Non-mutating sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Object rest": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Optional chaining": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Private class fields": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Promise resolvers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Proxy getter": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Reflect apply": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regex lookbehind": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regular expressions": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/regexp/regexp.h",
              "url": "https://github.com/v8/v8/blob/fa0744ece13fbbdd3e5e19e06642224e5d02af4d/src/regexp/regexp.h#L5"
            },
            "Resizable buffers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set deduplication": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set intersection": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stable sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "String replacement": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Symbol keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Typed arrays": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode normalization": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode property matching": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Weak collections": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "WebAssembly API": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/wasm/wasm-js.h",
              "url": "https://github.com/v8/v8/blob/fa0744ece13fbbdd3e5e19e06642224e5d02af4d/src/wasm/wasm-js.h#L5"
            }
          },
          "verified": [
            "Array flattening",
            "Array grouping",
            "Array mapping",
            "Big integers",
            "DataView byte order",
            "Date UTC formatting",
            "Destructuring defaults",
            "Error causes",
            "Generators",
            "Grapheme segmentation",
            "Iterator helpers",
            "JSON reviver",
            "Locale number formatting",
            "Map keys",
            "Named capture groups",
            "Non-mutating sort",
            "Object rest",
            "Optional chaining",
            "Private class fields",
            "Promise resolvers",
            "Proxy getter",
            "Reflect apply",
            "Regex lookbehind",
            "Resizable buffers",
            "Set deduplication",
            "Set intersection",
            "Stable sort",
            "String replacement",
            "Symbol keys",
            "Typed arrays",
            "Unicode normalization",
            "Unicode property matching",
            "Weak collections"
          ],
          "verifiedPoints": 42.8
        }
      }
    },
    "native": {
      "features": [
        "Launch the requested rendering backend",
        "Record input samples on a virtual display",
        "Save and reopen a document",
        "Clipboard round trip",
        "Keyboard navigation",
        "Clipboard access",
        "File dialogs",
        "System tray",
        "Native menus",
        "Native dialogs",
        "Window management",
        "Multiple windows",
        "Window state restore",
        "Keyboard events",
        "Global shortcuts",
        "Deep link handling",
        "File associations",
        "Drag and drop",
        "Touch input",
        "IME composition",
        "Screen reader support",
        "Accessible roles",
        "Text scaling",
        "High DPI",
        "Dark theme",
        "Locale changes",
        "Notifications",
        "Printing",
        "PDF export",
        "File system API",
        "SQLite client",
        "UI timers",
        "Background tasks",
        "Process isolation",
        "Application updater",
        "Code signing workflow",
        "Windows installer",
        "macOS application bundle",
        "Linux packaging",
        "GPU rendering",
        "Software blitting",
        "Windows GPUI backend",
        "macOS WebView integration",
        "Windows WebView integration",
        "Linux WebView integration",
        "Transparent windows",
        "System fonts",
        "Font fallback",
        "Virtualized lists",
        "Native text input",
        "Headless testing",
        "Screenshot automation",
        "Frame timing",
        "Animation",
        "Plugin API",
        "Custom protocol handler",
        "Host process messaging",
        "Dart isolates in a web build",
        "Direct dart:io file access in a web build",
        "Persistent settings",
        "System tray on Windows"
      ],
      "platforms": [
        "linux-x64",
        "linux-arm64",
        "mac-arm64",
        "mac-x64",
        "windows-x64",
        "windows-arm64",
        "linux-x64-musl",
        "linux-arm64-musl",
        "freebsd-x64",
        "android-arm64",
        "ios-arm64"
      ],
      "records": {
        "avalonia": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Clipboard access": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/Avalonia.Native/ClipboardImpl.cs",
              "url": "https://github.com/AvaloniaUI/Avalonia/blob/8fda205ba2bb5e90534eebf3594d90560b14fae4/src/Avalonia.Native/ClipboardImpl.cs#L10"
            },
            "System tray": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/Avalonia.Controls/TrayIcon.cs",
              "url": "https://github.com/AvaloniaUI/Avalonia/blob/8fda205ba2bb5e90534eebf3594d90560b14fae4/src/Avalonia.Controls/TrayIcon.cs#L15"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "electron": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Application updater": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "electron-updater@6.8.11",
              "url": "https://www.npmjs.com/package/electron-updater/v/6.8.11"
            },
            "Clipboard access": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "shell/browser/api/electron_api_clipboard.h",
              "url": "https://github.com/electron/electron/blob/54b8578b4db6f629df14f2ee884235863ef710c8/shell/browser/api/electron_api_clipboard.h#L5"
            },
            "File dialogs": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "shell/browser/ui/file_dialog.h",
              "url": "https://github.com/electron/electron/blob/54b8578b4db6f629df14f2ee884235863ef710c8/shell/browser/ui/file_dialog.h#L5"
            },
            "Persistent settings": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "electron-store@12.0.0",
              "url": "https://www.npmjs.com/package/electron-store/v/12.0.0"
            },
            "System tray": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "shell/browser/ui/tray_icon.h",
              "url": "https://github.com/electron/electron/blob/54b8578b4db6f629df14f2ee884235863ef710c8/shell/browser/ui/tray_icon.h#L5"
            },
            "Windows installer": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "electron-builder@26.18.0",
              "url": "https://www.npmjs.com/package/electron-builder/v/26.18.0"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "flutter": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Clipboard access": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/flutter/lib/src/services/clipboard.dart",
              "url": "https://github.com/flutter/flutter/blob/ce3a8f02b1a8ab9c7ab2612ca7d5159069638274/packages/flutter/lib/src/services/clipboard.dart#L9"
            },
            "Dart isolates in a web build": {
              "evidence": "project documentation",
              "kind": "unsupported",
              "scope": "Flutter web only",
              "url": "https://docs.flutter.dev/platform-integration/web/faq"
            },
            "Direct dart:io file access in a web build": {
              "evidence": "project documentation",
              "kind": "unsupported",
              "scope": "Flutter web only",
              "url": "https://docs.flutter.dev/platform-integration/web/faq"
            },
            "Keyboard events": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/flutter/lib/src/services/hardware_keyboard.dart",
              "url": "https://github.com/flutter/flutter/blob/ce3a8f02b1a8ab9c7ab2612ca7d5159069638274/packages/flutter/lib/src/services/hardware_keyboard.dart#L16"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "krate-native-cpu": {
          "baseline": [
            "Launch the requested rendering backend",
            "Record input samples on a virtual display"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/native-cpu.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "Software blitting": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "crates/krate-soft/src/blit.rs",
              "url": "https://github.com/kratejs/krate/blob/63d9ea1117201055b5e7b4374b80e627dddd43f1/crates/krate-soft/src/blit.rs#L12"
            }
          },
          "verified": [
            "Launch the requested rendering backend",
            "Record input samples on a virtual display"
          ],
          "verifiedPoints": 6.2
        },
        "krate-native-gpui": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Windows GPUI backend": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "crates/krate-soft/src/win32/gpui.rs",
              "url": "https://github.com/kratejs/krate/blob/63d9ea1117201055b5e7b4374b80e627dddd43f1/crates/krate-soft/src/win32/gpui.rs#L1"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "krate-webview": {
          "baseline": [
            "Launch the requested rendering backend",
            "Record input samples on a virtual display"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/webview-system.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "Windows WebView integration": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "crates/krate-native-platform/src/win/webview.rs",
              "url": "https://github.com/kratejs/krate/blob/63d9ea1117201055b5e7b4374b80e627dddd43f1/crates/krate-native-platform/src/win/webview.rs#L1"
            },
            "macOS WebView integration": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "crates/krate-native-platform/src/mac/webview.rs",
              "url": "https://github.com/kratejs/krate/blob/63d9ea1117201055b5e7b4374b80e627dddd43f1/crates/krate-native-platform/src/mac/webview.rs#L1"
            }
          },
          "verified": [
            "Launch the requested rendering backend",
            "Record input samples on a virtual display"
          ],
          "verifiedPoints": 6.2
        },
        "qt": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Clipboard access": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/gui/kernel/qclipboard.h",
              "url": "https://github.com/qt/qtbase/blob/b565ec8dff7fcf5fa565b17e53e77d2dd59e7345/src/gui/kernel/qclipboard.h#L5"
            },
            "Native dialogs": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/widgets/dialogs/qdialog.h",
              "url": "https://github.com/qt/qtbase/blob/b565ec8dff7fcf5fa565b17e53e77d2dd59e7345/src/widgets/dialogs/qdialog.h#L5"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "react-native-windows": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Clipboard access": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "vnext/Microsoft.ReactNative/Modules/ClipboardModule.h",
              "url": "https://github.com/microsoft/react-native-windows/blob/2684f8d65b2e0c77102434d5313777f864181207/vnext/Microsoft.ReactNative/Modules/ClipboardModule.h#L5"
            },
            "Deep link handling": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "vnext/Microsoft.ReactNative/Modules/LinkingManagerModule.h",
              "url": "https://github.com/microsoft/react-native-windows/blob/2684f8d65b2e0c77102434d5313777f864181207/vnext/Microsoft.ReactNative/Modules/LinkingManagerModule.h#L6"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "slint": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "System tray on Windows": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "internal/core/items/system_tray/windows.rs",
              "url": "https://github.com/slint-ui/slint/blob/dde6fea120740b99ae66be75620c47b1ce64fd70/internal/core/items/system_tray/windows.rs#L4"
            },
            "UI timers": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "internal/core/timers.rs",
              "url": "https://github.com/slint-ui/slint/blob/dde6fea120740b99ae66be75620c47b1ce64fd70/internal/core/timers.rs#L7"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "tauri": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Application updater": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "Updater",
              "url": "https://v2.tauri.app/plugin/"
            },
            "Clipboard access": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "Clipboard",
              "url": "https://v2.tauri.app/plugin/"
            },
            "Deep link handling": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "Deep Linking",
              "url": "https://v2.tauri.app/plugin/"
            },
            "File dialogs": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "Dialog",
              "url": "https://v2.tauri.app/plugin/"
            },
            "File system API": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "File System",
              "url": "https://v2.tauri.app/plugin/"
            },
            "Global shortcuts": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "Global Shortcut",
              "url": "https://v2.tauri.app/plugin/"
            },
            "Native menus": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "crates/tauri/src/menu/mod.rs",
              "url": "https://github.com/tauri-apps/tauri/blob/ec70e832225c8374167a642e6ac6a38f14327a82/crates/tauri/src/menu/mod.rs#L5"
            },
            "Notifications": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "Notifications",
              "url": "https://v2.tauri.app/plugin/"
            },
            "SQLite client": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "SQL",
              "url": "https://v2.tauri.app/plugin/"
            },
            "System tray": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "crates/tauri/src/tray/mod.rs",
              "url": "https://github.com/tauri-apps/tauri/blob/ec70e832225c8374167a642e6ac6a38f14327a82/crates/tauri/src/tray/mod.rs#L5"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "wails": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Clipboard access": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "v2/pkg/runtime/clipboard.go",
              "url": "https://github.com/wailsapp/wails/blob/8a7142368afeea0f8df6b8d9875e6a020d22315c/v2/pkg/runtime/clipboard.go#L5"
            },
            "File dialogs": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "v2/pkg/runtime/dialog.go",
              "url": "https://github.com/wailsapp/wails/blob/8a7142368afeea0f8df6b8d9875e6a020d22315c/v2/pkg/runtime/dialog.go#L11"
            }
          },
          "verified": [],
          "verifiedPoints": null
        }
      }
    },
    "runtime": {
      "features": [
        "Start a command-line script",
        "Round-trip JSON",
        "Search strings",
        "Sort numbers",
        "Load a module graph",
        "File operations",
        "Report a failed process exit",
        "HTTP server API",
        "WebSocket API",
        "Worker threads",
        "File system API",
        "Subprocesses",
        "SQLite client",
        "Script execution",
        "Import maps",
        "CommonJS loading",
        "ES module loading",
        "Dynamic imports",
        "TypeScript loading",
        "JSX execution",
        "Package installation",
        "Package workspaces",
        "Permission model",
        "Standard input",
        "Environment access",
        "Timers",
        "File watching",
        "File streaming",
        "HTTP client",
        "HTTP/2",
        "DNS resolution",
        "TCP sockets",
        "UDP sockets",
        "Test runner",
        "Coverage reports",
        "Debugger interface",
        "CPU profiler",
        "Heap snapshots",
        "Native extensions",
        "Standalone binary",
        "Bundling",
        "REPL",
        "Source maps",
        "Watch mode",
        "Task runner",
        "Web workers",
        "Web storage",
        "Blob API",
        "FormData",
        "Abortable fetch",
        "Array mapping",
        "Array flattening",
        "Stable sort",
        "Non-mutating sort",
        "Array grouping",
        "Map keys",
        "Set deduplication",
        "Set intersection",
        "Weak collections",
        "Big integers",
        "Typed arrays",
        "DataView byte order",
        "Resizable buffers",
        "JSON reviver",
        "Optional chaining",
        "Private class fields",
        "Destructuring defaults",
        "Object rest",
        "Generators",
        "Iterator helpers",
        "Proxy getter",
        "Symbol keys",
        "Reflect apply",
        "Unicode normalization",
        "Unicode property matching",
        "Named capture groups",
        "Regex lookbehind",
        "String replacement",
        "Date UTC formatting",
        "Locale number formatting",
        "Grapheme segmentation",
        "Error causes",
        "Promise resolvers",
        "URL parsing",
        "Query parameter encoding",
        "UTF-8 encoding",
        "Structured clone",
        "WebAssembly validation",
        "Stream reader",
        "Abort signal"
      ],
      "platforms": [
        "linux-x64",
        "linux-arm64",
        "mac-arm64",
        "mac-x64",
        "windows-x64",
        "windows-arm64",
        "linux-x64-musl",
        "linux-arm64-musl",
        "freebsd-x64"
      ],
      "records": {
        "bun": {
          "baseline": [
            "Start a command-line script",
            "Round-trip JSON",
            "Search strings",
            "Sort numbers"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/cli-matrix.json"
          ],
          "observations": {
            "linux-x64": {
              "evidence": "results/capabilities/cli-ubuntu-24.04.json",
              "failures": {},
              "passed": [
                "Abort signal",
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Query parameter encoding",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "Stream reader",
                "String replacement",
                "Structured clone",
                "Symbol keys",
                "Typed arrays",
                "URL parsing",
                "UTF-8 encoding",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections",
                "WebAssembly validation"
              ],
              "version": "1.5.0"
            }
          },
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "Abort signal": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array flattening": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array grouping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array mapping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Big integers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "DataView byte order": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Date UTC formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Destructuring defaults": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Error causes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Generators": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Grapheme segmentation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "HTTP server API": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/runtime/server/mod.rs",
              "url": "https://github.com/oven-sh/bun/blob/eb0b80c9f7029945e9587a05bdaf62cca6cfbf98/src/runtime/server/mod.rs#L1"
            },
            "Iterator helpers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "JSON reviver": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Locale number formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Map keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Named capture groups": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Non-mutating sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Object rest": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Optional chaining": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Private class fields": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Promise resolvers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Proxy getter": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Query parameter encoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Reflect apply": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regex lookbehind": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Resizable buffers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "SQLite client": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "docs/runtime/sqlite.mdx",
              "url": "https://github.com/oven-sh/bun/blob/eb0b80c9f7029945e9587a05bdaf62cca6cfbf98/docs/runtime/sqlite.mdx#L6"
            },
            "Set deduplication": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set intersection": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stable sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stream reader": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "String replacement": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Structured clone": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Subprocesses": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/runtime/api/bun/spawn.rs",
              "url": "https://github.com/oven-sh/bun/blob/eb0b80c9f7029945e9587a05bdaf62cca6cfbf98/src/runtime/api/bun/spawn.rs#L1"
            },
            "Symbol keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Typed arrays": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "URL parsing": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "UTF-8 encoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode normalization": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode property matching": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Weak collections": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "WebAssembly validation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            }
          },
          "verified": [
            "Start a command-line script",
            "Round-trip JSON",
            "Search strings",
            "Sort numbers",
            "Abort signal",
            "Array flattening",
            "Array grouping",
            "Array mapping",
            "Big integers",
            "DataView byte order",
            "Date UTC formatting",
            "Destructuring defaults",
            "Error causes",
            "Generators",
            "Grapheme segmentation",
            "Iterator helpers",
            "JSON reviver",
            "Locale number formatting",
            "Map keys",
            "Named capture groups",
            "Non-mutating sort",
            "Object rest",
            "Optional chaining",
            "Private class fields",
            "Promise resolvers",
            "Proxy getter",
            "Query parameter encoding",
            "Reflect apply",
            "Regex lookbehind",
            "Resizable buffers",
            "Set deduplication",
            "Set intersection",
            "Stable sort",
            "Stream reader",
            "String replacement",
            "Structured clone",
            "Symbol keys",
            "Typed arrays",
            "URL parsing",
            "UTF-8 encoding",
            "Unicode normalization",
            "Unicode property matching",
            "Weak collections",
            "WebAssembly validation"
          ],
          "verifiedPoints": 30.0
        },
        "deno": {
          "baseline": [
            "Start a command-line script",
            "Round-trip JSON",
            "Search strings",
            "Sort numbers"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/cli-matrix.json"
          ],
          "observations": {
            "linux-x64": {
              "evidence": "results/capabilities/cli-ubuntu-24.04.json",
              "failures": {},
              "passed": [
                "Abort signal",
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Query parameter encoding",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "Stream reader",
                "String replacement",
                "Structured clone",
                "Symbol keys",
                "Typed arrays",
                "URL parsing",
                "UTF-8 encoding",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections",
                "WebAssembly validation"
              ],
              "version": "2.9.10"
            }
          },
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "Abort signal": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array flattening": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array grouping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array mapping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Big integers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "DataView byte order": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Date UTC formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Destructuring defaults": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Error causes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "File system API": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "ext/fs/lib.rs",
              "url": "https://github.com/denoland/deno/blob/c47fc1c0d453d6b077002749dcbf7e1d988b6139/ext/fs/lib.rs#L12"
            },
            "Generators": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Grapheme segmentation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "HTTP server API": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "ext/http/lib.rs",
              "url": "https://github.com/denoland/deno/blob/c47fc1c0d453d6b077002749dcbf7e1d988b6139/ext/http/lib.rs#L61"
            },
            "Iterator helpers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "JSON reviver": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Locale number formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Map keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Named capture groups": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Non-mutating sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Object rest": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Optional chaining": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Private class fields": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Promise resolvers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Proxy getter": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Query parameter encoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Reflect apply": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regex lookbehind": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Resizable buffers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set deduplication": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set intersection": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stable sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stream reader": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "String replacement": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Structured clone": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Symbol keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Typed arrays": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "URL parsing": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "UTF-8 encoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode normalization": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode property matching": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Weak collections": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "WebAssembly validation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "WebSocket API": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "ext/websocket/lib.rs",
              "url": "https://github.com/denoland/deno/blob/c47fc1c0d453d6b077002749dcbf7e1d988b6139/ext/websocket/lib.rs#L38"
            }
          },
          "verified": [
            "Start a command-line script",
            "Round-trip JSON",
            "Search strings",
            "Sort numbers",
            "Abort signal",
            "Array flattening",
            "Array grouping",
            "Array mapping",
            "Big integers",
            "DataView byte order",
            "Date UTC formatting",
            "Destructuring defaults",
            "Error causes",
            "Generators",
            "Grapheme segmentation",
            "Iterator helpers",
            "JSON reviver",
            "Locale number formatting",
            "Map keys",
            "Named capture groups",
            "Non-mutating sort",
            "Object rest",
            "Optional chaining",
            "Private class fields",
            "Promise resolvers",
            "Proxy getter",
            "Query parameter encoding",
            "Reflect apply",
            "Regex lookbehind",
            "Resizable buffers",
            "Set deduplication",
            "Set intersection",
            "Stable sort",
            "Stream reader",
            "String replacement",
            "Structured clone",
            "Symbol keys",
            "Typed arrays",
            "URL parsing",
            "UTF-8 encoding",
            "Unicode normalization",
            "Unicode property matching",
            "Weak collections",
            "WebAssembly validation"
          ],
          "verifiedPoints": 30.0
        },
        "node-js": {
          "baseline": [
            "Start a command-line script",
            "Round-trip JSON",
            "Search strings",
            "Sort numbers"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/cli-matrix.json"
          ],
          "observations": {
            "linux-arm64": {
              "evidence": "results/capabilities/node-ubuntu-24.04-arm.json",
              "failures": {},
              "passed": [
                "Abort signal",
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Query parameter encoding",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "Stream reader",
                "String replacement",
                "Structured clone",
                "Symbol keys",
                "Typed arrays",
                "URL parsing",
                "UTF-8 encoding",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections",
                "WebAssembly validation"
              ],
              "version": "v24.24.0"
            },
            "linux-x64": {
              "evidence": "results/capabilities/node-ubuntu-24.04.json",
              "failures": {},
              "passed": [
                "Abort signal",
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Query parameter encoding",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "Stream reader",
                "String replacement",
                "Structured clone",
                "Symbol keys",
                "Typed arrays",
                "URL parsing",
                "UTF-8 encoding",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections",
                "WebAssembly validation"
              ],
              "version": "v24.24.0"
            },
            "windows-x64": {
              "evidence": "results/capabilities/node-windows-2025.json",
              "failures": {},
              "passed": [
                "Abort signal",
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Query parameter encoding",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "Stream reader",
                "String replacement",
                "Structured clone",
                "Symbol keys",
                "Typed arrays",
                "URL parsing",
                "UTF-8 encoding",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections",
                "WebAssembly validation"
              ],
              "version": "v24.24.0"
            }
          },
          "partial": {},
          "platforms": [
            "linux-x64",
            "linux-arm64",
            "windows-x64"
          ],
          "providers": {
            "Abort signal": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array flattening": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array grouping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array mapping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Big integers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "DataView byte order": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Date UTC formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Destructuring defaults": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Error causes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "File system API": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "lib/fs.js",
              "url": "https://github.com/nodejs/node/blob/3131ab4239a980cfe0f7993cdda9185f78b2cb51/lib/fs.js#L80"
            },
            "Generators": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Grapheme segmentation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "HTTP server API": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "lib/http.js",
              "url": "https://github.com/nodejs/node/blob/3131ab4239a980cfe0f7993cdda9185f78b2cb51/lib/http.js#L82"
            },
            "Iterator helpers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "JSON reviver": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Locale number formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Map keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Named capture groups": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Non-mutating sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Object rest": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Optional chaining": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Private class fields": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Promise resolvers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Proxy getter": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Query parameter encoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Reflect apply": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regex lookbehind": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Resizable buffers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set deduplication": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set intersection": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stable sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stream reader": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "String replacement": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Structured clone": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Symbol keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Typed arrays": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "URL parsing": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "UTF-8 encoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode normalization": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode property matching": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Weak collections": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "WebAssembly validation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Worker threads": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "lib/worker_threads.js",
              "url": "https://github.com/nodejs/node/blob/3131ab4239a980cfe0f7993cdda9185f78b2cb51/lib/worker_threads.js#L13"
            }
          },
          "verified": [
            "Start a command-line script",
            "Round-trip JSON",
            "Search strings",
            "Sort numbers",
            "Abort signal",
            "Array flattening",
            "Array grouping",
            "Array mapping",
            "Big integers",
            "DataView byte order",
            "Date UTC formatting",
            "Destructuring defaults",
            "Error causes",
            "Generators",
            "Grapheme segmentation",
            "Iterator helpers",
            "JSON reviver",
            "Locale number formatting",
            "Map keys",
            "Named capture groups",
            "Non-mutating sort",
            "Object rest",
            "Optional chaining",
            "Private class fields",
            "Promise resolvers",
            "Proxy getter",
            "Query parameter encoding",
            "Reflect apply",
            "Regex lookbehind",
            "Resizable buffers",
            "Set deduplication",
            "Set intersection",
            "Stable sort",
            "Stream reader",
            "String replacement",
            "Structured clone",
            "Symbol keys",
            "Typed arrays",
            "URL parsing",
            "UTF-8 encoding",
            "Unicode normalization",
            "Unicode property matching",
            "Weak collections",
            "WebAssembly validation"
          ],
          "verifiedPoints": 41.1
        },
        "opon": {
          "baseline": [
            "Start a command-line script",
            "Round-trip JSON",
            "Search strings",
            "Sort numbers"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/cli-matrix.json"
          ],
          "observations": {
            "linux-x64": {
              "evidence": "results/capabilities/cli-ubuntu-24.04.json",
              "failures": {
                "Abort signal": [
                  "error",
                  "error"
                ],
                "Stream reader": [
                  "error",
                  "error"
                ],
                "WebAssembly validation": [
                  "error",
                  "error"
                ]
              },
              "passed": [
                "Array flattening",
                "Array grouping",
                "Array mapping",
                "Big integers",
                "DataView byte order",
                "Date UTC formatting",
                "Destructuring defaults",
                "Error causes",
                "Generators",
                "Grapheme segmentation",
                "Iterator helpers",
                "JSON reviver",
                "Locale number formatting",
                "Map keys",
                "Named capture groups",
                "Non-mutating sort",
                "Object rest",
                "Optional chaining",
                "Private class fields",
                "Promise resolvers",
                "Proxy getter",
                "Query parameter encoding",
                "Reflect apply",
                "Regex lookbehind",
                "Resizable buffers",
                "Set deduplication",
                "Set intersection",
                "Stable sort",
                "String replacement",
                "Structured clone",
                "Symbol keys",
                "Typed arrays",
                "URL parsing",
                "UTF-8 encoding",
                "Unicode normalization",
                "Unicode property matching",
                "Weak collections"
              ],
              "version": "1afc85aa53c4002c6ee5ad22c98072c0c5811ce7"
            }
          },
          "partial": {
            "linux-x64": 37
          },
          "platforms": [],
          "providers": {
            "Array flattening": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array grouping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Array mapping": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Big integers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "DataView byte order": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Date UTC formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Destructuring defaults": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Error causes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "File system API": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "crates/opon-node/src/bindings/fs/mod.rs",
              "url": "https://github.com/kratejs/opon/blob/1afc85aa53c4002c6ee5ad22c98072c0c5811ce7/crates/opon-node/src/bindings/fs/mod.rs#L1"
            },
            "Generators": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Grapheme segmentation": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Iterator helpers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "JSON reviver": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Locale number formatting": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Map keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Named capture groups": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Non-mutating sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Object rest": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Optional chaining": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Private class fields": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Promise resolvers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Proxy getter": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Query parameter encoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Reflect apply": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Regex lookbehind": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Resizable buffers": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Script execution": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "crates/opon-cli/src/run.rs",
              "url": "https://github.com/kratejs/opon/blob/1afc85aa53c4002c6ee5ad22c98072c0c5811ce7/crates/opon-cli/src/run.rs#L1"
            },
            "Set deduplication": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Set intersection": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Stable sort": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "String replacement": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Structured clone": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Symbol keys": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Typed arrays": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "URL parsing": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "UTF-8 encoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode normalization": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Unicode property matching": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            },
            "Weak collections": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Included by the tested host without extra packages",
              "url": "https://github.com/kratejs/index/blob/3b518ff9ea8baad316277207c7c94ee0af4adc93/automation/capabilities/probe.py"
            }
          },
          "verified": [
            "Start a command-line script",
            "Round-trip JSON",
            "Search strings",
            "Sort numbers",
            "Array flattening",
            "Array grouping",
            "Array mapping",
            "Big integers",
            "DataView byte order",
            "Date UTC formatting",
            "Destructuring defaults",
            "Error causes",
            "Generators",
            "Grapheme segmentation",
            "Iterator helpers",
            "JSON reviver",
            "Locale number formatting",
            "Map keys",
            "Named capture groups",
            "Non-mutating sort",
            "Object rest",
            "Optional chaining",
            "Private class fields",
            "Promise resolvers",
            "Proxy getter",
            "Query parameter encoding",
            "Reflect apply",
            "Regex lookbehind",
            "Resizable buffers",
            "Set deduplication",
            "Set intersection",
            "Stable sort",
            "String replacement",
            "Structured clone",
            "Symbol keys",
            "Typed arrays",
            "URL parsing",
            "UTF-8 encoding",
            "Unicode normalization",
            "Unicode property matching",
            "Weak collections"
          ],
          "verifiedPoints": 22.8
        }
      }
    },
    "server": {
      "features": [
        "Route a record by path parameter",
        "Return the expected JSON and status",
        "Reject malformed and out-of-range record IDs",
        "Streaming responses",
        "Cancellation",
        "WebSocket upgrade",
        "Route parameters",
        "Query decoding",
        "JSON response helper",
        "JSON request binding",
        "Custom status codes",
        "Unmatched route returns 404",
        "Cross-origin requests",
        "CORS preflight",
        "MIME sniffing protection",
        "Lifecycle hooks",
        "Router middleware",
        "Route groups",
        "Route constraints",
        "Request middleware",
        "Request cookies",
        "Signed cookies",
        "Cookie sessions",
        "Authentication hooks",
        "Static file serving",
        "Request timeouts",
        "Graceful shutdown",
        "Streaming uploads",
        "Server-sent events",
        "Multipart form parsing",
        "URL-encoded forms",
        "HTTP request testing",
        "Compression negotiation",
        "Response compression",
        "Proxy headers",
        "Structured logs",
        "Schema validation",
        "OpenAPI generation",
        "Content negotiation",
        "HEAD requests",
        "Conditional GET",
        "Range requests",
        "Rate limiting",
        "Body size limits",
        "Backpressure",
        "HTTP/2",
        "HTTP/3",
        "Request tracing",
        "Custom error handler",
        "Content Security Policy",
        "Dependency injection",
        "Route versioning",
        "File downloads",
        "Cache validators",
        "Per-route hooks",
        "Database integration",
        "Cloud function adapter",
        "Next.js integration",
        "DynamoDB caching",
        "Request handler",
        "Node deployment adapter",
        "Server rendering",
        "Node request adapter",
        "Bun request adapter"
      ],
      "platforms": [
        "linux-x64",
        "linux-arm64",
        "mac-arm64",
        "mac-x64",
        "windows-x64",
        "windows-arm64",
        "linux-x64-musl",
        "linux-arm64-musl",
        "freebsd-x64"
      ],
      "records": {
        "actix-web": {
          "baseline": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/compiled-http.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "JSON request binding": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "actix-web/src/types/json.rs",
              "url": "https://github.com/actix/actix-web/blob/abda0a5bf7b0bd49de6bb01a9016584fa11e9876/actix-web/src/types/json.rs#L1"
            },
            "Response compression": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "actix-web/src/middleware/compress.rs",
              "url": "https://github.com/actix/actix-web/blob/abda0a5bf7b0bd49de6bb01a9016584fa11e9876/actix-web/src/middleware/compress.rs#L1"
            },
            "URL-encoded forms": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "actix-web/src/types/form.rs",
              "url": "https://github.com/actix/actix-web/blob/abda0a5bf7b0bd49de6bb01a9016584fa11e9876/actix-web/src/types/form.rs#L1"
            }
          },
          "verified": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "verifiedPoints": 7.9
        },
        "astro": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Node deployment adapter": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/integrations/node/package.json",
              "url": "https://github.com/withastro/astro/blob/08d50a29ff9723f6b814a09adb1f26b8a65b158f/packages/integrations/node/package.json#L2"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "axum": {
          "baseline": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/compiled-http.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "Multipart form parsing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "axum/src/extract/multipart.rs",
              "url": "https://github.com/tokio-rs/axum/blob/133278535090f868058bdc2969e74d63a00fd161/axum/src/extract/multipart.rs#L1"
            },
            "Server-sent events": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "axum/src/response/sse.rs",
              "url": "https://github.com/tokio-rs/axum/blob/133278535090f868058bdc2969e74d63a00fd161/axum/src/response/sse.rs#L1"
            },
            "WebSocket upgrade": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "axum/src/extract/ws.rs",
              "url": "https://github.com/tokio-rs/axum/blob/133278535090f868058bdc2969e74d63a00fd161/axum/src/extract/ws.rs#L7"
            }
          },
          "verified": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "verifiedPoints": 7.9
        },
        "elysia": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Cross-origin requests": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@elysiajs/cors@1.4.3",
              "url": "https://www.npmjs.com/package/@elysiajs/cors/v/1.4.3"
            },
            "OpenAPI generation": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@elysiajs/openapi@1.4.17",
              "url": "https://www.npmjs.com/package/@elysiajs/openapi/v/1.4.17"
            },
            "Request cookies": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/cookies.ts",
              "url": "https://github.com/elysiajs/elysia/blob/80f63b9ec0d32f5ba85b2ec15c840347073e2dcd/src/cookies.ts#L1"
            },
            "Static file serving": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@elysiajs/static@1.4.12",
              "url": "https://www.npmjs.com/package/@elysiajs/static/v/1.4.12"
            },
            "WebSocket upgrade": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/ws/bun.ts",
              "url": "https://github.com/elysiajs/elysia/blob/80f63b9ec0d32f5ba85b2ec15c840347073e2dcd/src/ws/bun.ts#L37"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "express": {
          "baseline": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/http.json"
          ],
          "observations": {
            "linux-x64": {
              "evidence": "results/capabilities/http-probes.json",
              "failures": {},
              "passed": [
                "CORS preflight",
                "Cross-origin requests",
                "Custom status codes",
                "JSON request binding",
                "JSON response helper",
                "MIME sniffing protection",
                "Query decoding",
                "Route parameters",
                "Unmatched route returns 404"
              ],
              "version": "5.3.0"
            }
          },
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "CORS preflight": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "cors",
              "url": "https://expressjs.com/en/resources/middleware.html"
            },
            "Cookie sessions": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "cookie-session",
              "url": "https://expressjs.com/en/resources/middleware.html"
            },
            "Cross-origin requests": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "cors",
              "url": "https://expressjs.com/en/resources/middleware.html"
            },
            "Custom status codes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "JSON request binding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "JSON response helper": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "lib/response.js",
              "url": "https://github.com/expressjs/express/blob/2b40687138943154feb41dbf378b3c795db54c72/lib/response.js#L229"
            },
            "MIME sniffing protection": {
              "evidence": "project documentation",
              "kind": "third party",
              "scope": "helmet",
              "url": "https://expressjs.com/en/resources/middleware.html"
            },
            "Query decoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "Rate limiting": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "express-rate-limit@8.7.6",
              "url": "https://www.npmjs.com/package/express-rate-limit/v/8.7.6"
            },
            "Request cookies": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "cookie-parser",
              "url": "https://expressjs.com/en/resources/middleware.html"
            },
            "Response compression": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "compression",
              "url": "https://expressjs.com/en/resources/middleware.html"
            },
            "Route parameters": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "Router middleware": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "lib/application.js",
              "url": "https://github.com/expressjs/express/blob/2b40687138943154feb41dbf378b3c795db54c72/lib/application.js#L191"
            },
            "Schema validation": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "express-validator@7.3.2",
              "url": "https://www.npmjs.com/package/express-validator/v/7.3.2"
            },
            "Static file serving": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "lib/express.js",
              "url": "https://github.com/expressjs/express/blob/2b40687138943154feb41dbf378b3c795db54c72/lib/express.js#L79"
            },
            "Unmatched route returns 404": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            }
          },
          "verified": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs",
            "CORS preflight",
            "Cross-origin requests",
            "Custom status codes",
            "JSON request binding",
            "JSON response helper",
            "MIME sniffing protection",
            "Query decoding",
            "Route parameters",
            "Unmatched route returns 404"
          ],
          "verifiedPoints": 14.9
        },
        "fastify": {
          "baseline": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/http.json"
          ],
          "observations": {
            "linux-x64": {
              "evidence": "results/capabilities/http-probes.json",
              "failures": {},
              "passed": [
                "CORS preflight",
                "Cross-origin requests",
                "Custom status codes",
                "JSON request binding",
                "JSON response helper",
                "MIME sniffing protection",
                "Query decoding",
                "Route parameters",
                "Unmatched route returns 404"
              ],
              "version": "5.12.10"
            }
          },
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "CORS preflight": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@fastify/cors",
              "url": "https://fastify.dev/ecosystem/"
            },
            "Cross-origin requests": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@fastify/cors",
              "url": "https://fastify.dev/ecosystem/"
            },
            "Custom status codes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "DynamoDB caching": {
              "evidence": "project documentation",
              "kind": "third party",
              "scope": "@blastorg/fastify-aws-dynamodb-cache",
              "url": "https://fastify.dev/ecosystem/"
            },
            "JSON request binding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "JSON response helper": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "Lifecycle hooks": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "lib/hooks.js",
              "url": "https://github.com/fastify/fastify/blob/cacaf30e2d2b7e476baa06760ccf9aea4cd1d49a/lib/hooks.js#L3"
            },
            "MIME sniffing protection": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@fastify/helmet",
              "url": "https://fastify.dev/ecosystem/"
            },
            "Multipart form parsing": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@fastify/multipart",
              "url": "https://fastify.dev/ecosystem/"
            },
            "Next.js integration": {
              "evidence": "project documentation",
              "kind": "third party",
              "scope": "@applicazza/fastify-nextjs",
              "url": "https://fastify.dev/ecosystem/"
            },
            "OpenAPI generation": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@fastify/swagger",
              "url": "https://fastify.dev/ecosystem/"
            },
            "Query decoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "Request cookies": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@fastify/cookie",
              "url": "https://fastify.dev/ecosystem/"
            },
            "Response compression": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@fastify/compress",
              "url": "https://fastify.dev/ecosystem/"
            },
            "Route parameters": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "lib/route.js",
              "url": "https://github.com/fastify/fastify/blob/cacaf30e2d2b7e476baa06760ccf9aea4cd1d49a/lib/route.js#L8"
            },
            "Static file serving": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@fastify/static",
              "url": "https://fastify.dev/ecosystem/"
            },
            "Unmatched route returns 404": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "WebSocket upgrade": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@fastify/websocket",
              "url": "https://fastify.dev/ecosystem/"
            }
          },
          "verified": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs",
            "CORS preflight",
            "Cross-origin requests",
            "Custom status codes",
            "JSON request binding",
            "JSON response helper",
            "MIME sniffing protection",
            "Query decoding",
            "Route parameters",
            "Unmatched route returns 404"
          ],
          "verifiedPoints": 14.9
        },
        "fresh": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Content Security Policy": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/fresh/src/middlewares/csp.ts",
              "url": "https://github.com/freshframework/fresh/blob/86d6cdeb331a719cf8b1c85bf5e43c8ffa889b3b/packages/fresh/src/middlewares/csp.ts#L4"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "gin": {
          "baseline": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/compiled-http.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "JSON request binding": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "binding/json.go",
              "url": "https://github.com/gin-gonic/gin/blob/83c3daf63456e7c05774e27678c345cad2f11a8d/binding/json.go#L13"
            },
            "Request cookies": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "context.go",
              "url": "https://github.com/gin-gonic/gin/blob/83c3daf63456e7c05774e27678c345cad2f11a8d/context.go#L98"
            },
            "Route groups": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "routergroup.go",
              "url": "https://github.com/gin-gonic/gin/blob/83c3daf63456e7c05774e27678c345cad2f11a8d/routergroup.go#L23"
            }
          },
          "verified": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "verifiedPoints": 7.9
        },
        "go-net-http": {
          "baseline": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/compiled-http.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "HTTP request testing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/net/http/httptest/recorder.go",
              "url": "https://github.com/golang/go/blob/b51e97ec82b330e7e006e7bb08d73aac56bcda35/src/net/http/httptest/recorder.go#L19"
            },
            "Request cookies": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/net/http/cookie.go",
              "url": "https://github.com/golang/go/blob/b51e97ec82b330e7e006e7bb08d73aac56bcda35/src/net/http/cookie.go#L20"
            },
            "Static file serving": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/net/http/fs.go",
              "url": "https://github.com/golang/go/blob/b51e97ec82b330e7e006e7bb08d73aac56bcda35/src/net/http/fs.go#L32"
            }
          },
          "verified": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "verifiedPoints": 7.9
        },
        "hono": {
          "baseline": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/http.json"
          ],
          "observations": {
            "linux-x64": {
              "evidence": "results/capabilities/http-probes.json",
              "failures": {},
              "passed": [
                "CORS preflight",
                "Cross-origin requests",
                "Custom status codes",
                "JSON request binding",
                "JSON response helper",
                "MIME sniffing protection",
                "Query decoding",
                "Route parameters",
                "Unmatched route returns 404"
              ],
              "version": "5.0.7"
            }
          },
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "CORS preflight": {
              "evidence": "project documentation",
              "kind": "built-in",
              "scope": "hono/cors",
              "url": "https://hono.dev/docs/middleware/builtin/cors"
            },
            "Cross-origin requests": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/middleware/cors/index.ts",
              "url": "https://github.com/honojs/hono/blob/62afa2ad9d617db720ba97a1bec20aa75116f615/src/middleware/cors/index.ts#L3"
            },
            "Custom status codes": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "JSON request binding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "JSON response helper": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "MIME sniffing protection": {
              "evidence": "project documentation",
              "kind": "built-in",
              "scope": "hono/secure-headers",
              "url": "https://hono.dev/docs/middleware/builtin/secure-headers"
            },
            "Query decoding": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "Request cookies": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/utils/cookie.ts",
              "url": "https://github.com/honojs/hono/blob/62afa2ad9d617db720ba97a1bec20aa75116f615/src/utils/cookie.ts#L3"
            },
            "Response compression": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/middleware/compress/index.ts",
              "url": "https://github.com/honojs/hono/blob/62afa2ad9d617db720ba97a1bec20aa75116f615/src/middleware/compress/index.ts#L3"
            },
            "Route parameters": {
              "evidence": "executed fixture",
              "kind": "built-in",
              "scope": "Framework API in HTTP fixture",
              "url": "https://github.com/kratejs/index/blob/a6505a0ff9e74f0fe76a1efc8d0742ce871b9bca/automation/capabilities/http.mjs"
            },
            "Schema validation": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@hono/zod-validator@0.9.3",
              "url": "https://www.npmjs.com/package/@hono/zod-validator/v/0.9.3"
            }
          },
          "verified": [
            "Route a record by path parameter",
            "Return the expected JSON and status",
            "Reject malformed and out-of-range record IDs",
            "CORS preflight",
            "Cross-origin requests",
            "Custom status codes",
            "JSON request binding",
            "JSON response helper",
            "MIME sniffing protection",
            "Query decoding",
            "Route parameters",
            "Unmatched route returns 404"
          ],
          "verifiedPoints": 14.9
        },
        "krate": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Node request adapter": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/runtime/src/node-server.ts",
              "url": "https://github.com/kratejs/krate/blob/0a95ddee803a9542bea693cb51b26a74e224fd1f/packages/runtime/src/node-server.ts#L1"
            },
            "Request cookies": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/runtime/src/middleware-cookies.ts",
              "url": "https://github.com/kratejs/krate/blob/0a95ddee803a9542bea693cb51b26a74e224fd1f/packages/runtime/src/middleware-cookies.ts#L1"
            },
            "Request handler": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/runtime/src/server-handler.ts",
              "url": "https://github.com/kratejs/krate/blob/0a95ddee803a9542bea693cb51b26a74e224fd1f/packages/runtime/src/server-handler.ts#L1"
            },
            "Static file serving": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/runtime/src/assets-static.ts",
              "url": "https://github.com/kratejs/krate/blob/0a95ddee803a9542bea693cb51b26a74e224fd1f/packages/runtime/src/assets-static.ts#L1"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "next-js": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Authentication hooks": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "next-auth@4.24.15",
              "url": "https://www.npmjs.com/package/next-auth/v/4.24.15"
            },
            "Request cookies": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/next/src/server/request/cookies.ts",
              "url": "https://github.com/vercel/next.js/blob/441c61fb0d5a8179c67e7ba96c3c0ec077e6f748/packages/next/src/server/request/cookies.ts#L2"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "nuxt": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Server rendering": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/nuxt/src/runtime/server/renderer/index.ts",
              "url": "https://github.com/nuxt/nuxt/blob/96cbd2c2939abc276c50c6b531f0db2b853df40a/packages/nuxt/src/runtime/server/renderer/index.ts#L1"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "qwik-city": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Bun request adapter": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/qwik-router/src/middleware/bun/index.ts",
              "url": "https://github.com/QwikDev/qwik/blob/eb20f20cf13b4261d89f69ba8dbc2dc9f8e3bb1b/packages/qwik-router/src/middleware/bun/index.ts#L1"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "react-router": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Request cookies": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/react-router/lib/server-runtime/cookies.ts",
              "url": "https://github.com/remix-run/react-router/blob/30e51948fba1cbb78ea9f0744b2b439b046e8707/packages/react-router/lib/server-runtime/cookies.ts#L50"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "remix": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Content Security Policy": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/csp-middleware/package.json",
              "url": "https://github.com/remix-run/remix/blob/28ad6c994d52a862484341a0626d96fe1bef71fc/packages/csp-middleware/package.json#L2"
            },
            "Cross-origin requests": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/cors-middleware/package.json",
              "url": "https://github.com/remix-run/remix/blob/28ad6c994d52a862484341a0626d96fe1bef71fc/packages/cors-middleware/package.json#L2"
            },
            "Node request adapter": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/node-fetch-server/src/index.ts",
              "url": "https://github.com/remix-run/remix/blob/28ad6c994d52a862484341a0626d96fe1bef71fc/packages/node-fetch-server/src/index.ts#L11"
            },
            "Request cookies": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/cookie/package.json",
              "url": "https://github.com/remix-run/remix/blob/28ad6c994d52a862484341a0626d96fe1bef71fc/packages/cookie/package.json#L2"
            },
            "Response compression": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/compression-middleware/package.json",
              "url": "https://github.com/remix-run/remix/blob/28ad6c994d52a862484341a0626d96fe1bef71fc/packages/compression-middleware/package.json#L2"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "solidstart": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Request middleware": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/start/src/middleware/index.ts",
              "url": "https://github.com/solidjs/solid-start/blob/9e54d84596a162f477fb20baec17ee63dec6fad7/packages/start/src/middleware/index.ts#L5"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "sveltekit": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Node deployment adapter": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/adapter-node/package.json",
              "url": "https://github.com/sveltejs/kit/blob/9112acd89ed299c8f58064b4770cd8fd561ada7d/packages/adapter-node/package.json#L2"
            },
            "Request cookies": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/kit/src/runtime/server/cookie.js",
              "url": "https://github.com/sveltejs/kit/blob/9112acd89ed299c8f58064b4770cd8fd561ada7d/packages/kit/src/runtime/server/cookie.js#L1"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "tanstack-start": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Request middleware": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "docs/start/framework/react/guide/middleware.md",
              "url": "https://github.com/TanStack/router/blob/32e6d1dec41625a368fd2f477da6b97c7a04b0aa/docs/start/framework/react/guide/middleware.md#L51"
            }
          },
          "verified": [],
          "verifiedPoints": null
        }
      }
    },
    "tooling": {
      "features": [
        "Package 1,000 existing HTML guides",
        "Repeat the build without changes",
        "Publish an edited guide",
        "Rebuild a shared template",
        "Hot module updates",
        "Source maps",
        "Asset pipeline",
        "Watch mode",
        "CSS compilation",
        "CSS modules",
        "Sass compilation",
        "Tree shaking",
        "Code splitting",
        "Lazy chunks",
        "Dynamic imports",
        "Development proxy",
        "TypeScript compilation",
        "JSX transforms",
        "Production bundling",
        "Static HTML export",
        "Incremental builds",
        "Build cache",
        "Remote caching",
        "Dependency prebundling",
        "Library mode",
        "Web worker bundling",
        "WebAssembly imports",
        "Minification",
        "Asset fingerprints",
        "Plugin API",
        "Virtual modules",
        "Environment variables",
        "Path aliases",
        "Monorepo workspaces",
        "Vite integration",
        "Webpack integration",
        "Template inheritance",
        "Markdown rendering",
        "Syntax highlighting",
        "Image processing",
        "Pagination",
        "Redirect generation",
        "RSS feeds",
        "Sitemap generation",
        "Content collections",
        "Locale builds",
        "Draft content",
        "Broken link diagnostics",
        "Build profiling",
        "Public path configuration",
        "Custom output directory",
        "Server-side build",
        "ES modules",
        "CommonJS output",
        "Offline builds",
        "Asset compression",
        "Service worker builds",
        "Type checking",
        "SVG components",
        "Vercel deployment",
        "Cloudflare deployment",
        "React transform",
        "Build CLI",
        "Vite builder",
        "Server function transforms",
        "Page generation",
        "Request cookies in static export",
        "Server Actions in static export",
        "Dynamic rewrites in static export",
        "Server redirects in static export"
      ],
      "platforms": [
        "linux-x64",
        "linux-arm64",
        "mac-arm64",
        "mac-x64",
        "windows-x64",
        "windows-arm64",
        "linux-x64-musl",
        "linux-arm64-musl",
        "freebsd-x64"
      ],
      "records": {
        "angular": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Build CLI": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@angular/cli@22.3.2",
              "url": "https://www.npmjs.com/package/@angular/cli/v/22.3.2"
            },
            "Service worker builds": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/service-worker/package.json",
              "url": "https://github.com/angular/angular/blob/219dac6cdd33f8e1846876c9e7e142cdfbe21a61/packages/service-worker/package.json#L2"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "astro": {
          "baseline": [
            "Package 1,000 existing HTML guides",
            "Repeat the build without changes",
            "Publish an edited guide"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/builds.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "Asset compression": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "astro-compress@2.4.4",
              "url": "https://www.npmjs.com/package/astro-compress/v/2.4.4"
            },
            "Sitemap generation": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/integrations/sitemap/package.json",
              "url": "https://github.com/withastro/astro/blob/08d50a29ff9723f6b814a09adb1f26b8a65b158f/packages/integrations/sitemap/package.json#L2"
            }
          },
          "verified": [
            "Package 1,000 existing HTML guides",
            "Repeat the build without changes",
            "Publish an edited guide"
          ],
          "verifiedPoints": 7.7
        },
        "eleventy": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Image processing": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@11ty/eleventy-img@7.1.1",
              "url": "https://www.npmjs.com/package/@11ty/eleventy-img/v/7.1.1"
            },
            "Markdown rendering": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/Engines/Markdown.js",
              "url": "https://github.com/11ty/buildawesome/blob/bf162512231ba72507d4bc23c77dbe04225af98f/src/Engines/Markdown.js#L1"
            },
            "Pagination": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/Plugins/Pagination.js",
              "url": "https://github.com/11ty/buildawesome/blob/bf162512231ba72507d4bc23c77dbe04225af98f/src/Plugins/Pagination.js#L15"
            },
            "RSS feeds": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@11ty/eleventy-plugin-rss@4.0.1",
              "url": "https://www.npmjs.com/package/@11ty/eleventy-plugin-rss/v/4.0.1"
            },
            "Syntax highlighting": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@11ty/eleventy-plugin-syntaxhighlight@5.0.2",
              "url": "https://www.npmjs.com/package/@11ty/eleventy-plugin-syntaxhighlight/v/5.0.2"
            },
            "Watch mode": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "src/Watch.js",
              "url": "https://github.com/11ty/buildawesome/blob/bf162512231ba72507d4bc23c77dbe04225af98f/src/Watch.js#L4"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "fresh": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Vite integration": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/plugin-vite/deno.json",
              "url": "https://github.com/freshframework/fresh/blob/86d6cdeb331a719cf8b1c85bf5e43c8ffa889b3b/packages/plugin-vite/deno.json#L2"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "gatsby": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Image processing": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/gatsby-plugin-image/package.json",
              "url": "https://github.com/gatsbyjs/gatsby/blob/ba357101b49167365f814ce3914c617dab43c0b0/packages/gatsby-plugin-image/package.json#L2"
            },
            "RSS feeds": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "gatsby-plugin-feed@5.16.1",
              "url": "https://www.npmjs.com/package/gatsby-plugin-feed/v/5.16.1"
            },
            "Sitemap generation": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "gatsby-plugin-sitemap@6.16.1",
              "url": "https://www.npmjs.com/package/gatsby-plugin-sitemap/v/6.16.1"
            },
            "Webpack integration": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/gatsby/src/utils/webpack-utils.ts",
              "url": "https://github.com/gatsbyjs/gatsby/blob/ba357101b49167365f814ce3914c617dab43c0b0/packages/gatsby/src/utils/webpack-utils.ts#L2"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "hugo": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Image processing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "resources/image.go",
              "url": "https://github.com/gohugoio/hugo/blob/08b75b5314234636773036d8273404e20b5fc515/resources/image.go#L19"
            },
            "Page generation": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "hugolib/page.go",
              "url": "https://github.com/gohugoio/hugo/blob/08b75b5314234636773036d8273404e20b5fc515/hugolib/page.go#L50"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "krate": {
          "baseline": [
            "Package 1,000 existing HTML guides",
            "Repeat the build without changes",
            "Publish an edited guide"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/builds.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "CSS compilation": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/compiler/internal/css/css.go",
              "url": "https://github.com/kratejs/krate/blob/0a95ddee803a9542bea693cb51b26a74e224fd1f/packages/compiler/internal/css/css.go#L1"
            },
            "CSS modules": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/runtime/src/css-modules.ts",
              "url": "https://github.com/kratejs/krate/blob/0a95ddee803a9542bea693cb51b26a74e224fd1f/packages/runtime/src/css-modules.ts#L1"
            }
          },
          "verified": [
            "Package 1,000 existing HTML guides",
            "Repeat the build without changes",
            "Publish an edited guide"
          ],
          "verifiedPoints": 7.7
        },
        "next-js": {
          "baseline": [
            "Package 1,000 existing HTML guides",
            "Repeat the build without changes",
            "Publish an edited guide"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/builds.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "Dynamic rewrites in static export": {
              "evidence": "pinned source",
              "kind": "unsupported",
              "scope": "docs/01-app/02-guides/static-exports.mdx",
              "url": "https://github.com/vercel/next.js/blob/441c61fb0d5a8179c67e7ba96c3c0ec077e6f748/docs/01-app/02-guides/static-exports.mdx#L294"
            },
            "Request cookies in static export": {
              "evidence": "pinned source",
              "kind": "unsupported",
              "scope": "docs/01-app/02-guides/static-exports.mdx",
              "url": "https://github.com/vercel/next.js/blob/441c61fb0d5a8179c67e7ba96c3c0ec077e6f748/docs/01-app/02-guides/static-exports.mdx#L293"
            },
            "Server Actions in static export": {
              "evidence": "pinned source",
              "kind": "unsupported",
              "scope": "docs/01-app/02-guides/static-exports.mdx",
              "url": "https://github.com/vercel/next.js/blob/441c61fb0d5a8179c67e7ba96c3c0ec077e6f748/docs/01-app/02-guides/static-exports.mdx#L301"
            },
            "Server redirects in static export": {
              "evidence": "pinned source",
              "kind": "unsupported",
              "scope": "docs/01-app/02-guides/static-exports.mdx",
              "url": "https://github.com/vercel/next.js/blob/441c61fb0d5a8179c67e7ba96c3c0ec077e6f748/docs/01-app/02-guides/static-exports.mdx#L295"
            },
            "Sitemap generation": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "next-sitemap@4.2.3",
              "url": "https://www.npmjs.com/package/next-sitemap/v/4.2.3"
            },
            "Static HTML export": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "docs/01-app/02-guides/static-exports.mdx",
              "url": "https://github.com/vercel/next.js/blob/441c61fb0d5a8179c67e7ba96c3c0ec077e6f748/docs/01-app/02-guides/static-exports.mdx#L17"
            }
          },
          "verified": [
            "Package 1,000 existing HTML guides",
            "Repeat the build without changes",
            "Publish an edited guide"
          ],
          "verifiedPoints": 7.7
        },
        "nuxt": {
          "baseline": [
            "Package 1,000 existing HTML guides",
            "Repeat the build without changes",
            "Publish an edited guide"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/builds.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "Vite builder": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/vite/package.json",
              "url": "https://github.com/nuxt/nuxt/blob/96cbd2c2939abc276c50c6b531f0db2b853df40a/packages/vite/package.json#L2"
            }
          },
          "verified": [
            "Package 1,000 existing HTML guides",
            "Repeat the build without changes",
            "Publish an edited guide"
          ],
          "verifiedPoints": 7.7
        },
        "qwik-city": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Static HTML export": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/qwik-router/src/adapters/ssg/vite/index.ts",
              "url": "https://github.com/QwikDev/qwik/blob/eb20f20cf13b4261d89f69ba8dbc2dc9f8e3bb1b/packages/qwik-router/src/adapters/ssg/vite/index.ts#L1"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "react-router": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Vite integration": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/react-router-dev/vite/vite.ts",
              "url": "https://github.com/remix-run/react-router/blob/30e51948fba1cbb78ea9f0744b2b439b046e8707/packages/react-router-dev/vite/vite.ts#L8"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "remix": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Asset pipeline": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/assets/package.json",
              "url": "https://github.com/remix-run/remix/blob/28ad6c994d52a862484341a0626d96fe1bef71fc/packages/assets/package.json#L2"
            },
            "Hot module updates": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/component-hmr/package.json",
              "url": "https://github.com/remix-run/remix/blob/28ad6c994d52a862484341a0626d96fe1bef71fc/packages/component-hmr/package.json#L2"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "solidstart": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Server function transforms": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/start/src/fns/server.ts",
              "url": "https://github.com/solidjs/solid-start/blob/9e54d84596a162f477fb20baec17ee63dec6fad7/packages/start/src/fns/server.ts#L3"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "sveltekit": {
          "baseline": [
            "Package 1,000 existing HTML guides",
            "Repeat the build without changes",
            "Publish an edited guide"
          ],
          "baselinePlatforms": [
            "linux-x64"
          ],
          "evidence": [
            "results/diagnostics/ecosystem/builds.json"
          ],
          "observations": {},
          "partial": {},
          "platforms": [
            "linux-x64"
          ],
          "providers": {
            "Cloudflare deployment": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@sveltejs/adapter-cloudflare@10.1.0",
              "url": "https://www.npmjs.com/package/@sveltejs/adapter-cloudflare/v/10.1.0"
            },
            "Static HTML export": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/adapter-static/package.json",
              "url": "https://github.com/sveltejs/kit/blob/9112acd89ed299c8f58064b4770cd8fd561ada7d/packages/adapter-static/package.json#L2"
            },
            "Vercel deployment": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@sveltejs/adapter-vercel@7.0.5",
              "url": "https://www.npmjs.com/package/@sveltejs/adapter-vercel/v/7.0.5"
            }
          },
          "verified": [
            "Package 1,000 existing HTML guides",
            "Repeat the build without changes",
            "Publish an edited guide"
          ],
          "verifiedPoints": 7.7
        },
        "tanstack-start": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Vite integration": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/react-start/src/plugin/vite.ts",
              "url": "https://github.com/TanStack/router/blob/32e6d1dec41625a368fd2f477da6b97c7a04b0aa/packages/react-start/src/plugin/vite.ts#L3"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "vite-react": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "CSS compilation": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/vite/src/node/plugins/css.ts",
              "url": "https://github.com/vitejs/vite/blob/744c1c3c6a98234674b51a081467c4c17e16337f/packages/vite/src/node/plugins/css.ts#L10"
            },
            "Production bundling": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/vite/src/node/build.ts",
              "url": "https://github.com/vitejs/vite/blob/744c1c3c6a98234674b51a081467c4c17e16337f/packages/vite/src/node/build.ts#L18"
            },
            "React transform": {
              "evidence": "npm package",
              "kind": "official extension",
              "scope": "@vitejs/plugin-react@6.4.0",
              "url": "https://www.npmjs.com/package/@vitejs/plugin-react/v/6.4.0"
            },
            "SVG components": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "vite-plugin-svgr@5.2.0",
              "url": "https://www.npmjs.com/package/vite-plugin-svgr/v/5.2.0"
            },
            "Service worker builds": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "vite-plugin-pwa@2.0.0",
              "url": "https://www.npmjs.com/package/vite-plugin-pwa/v/2.0.0"
            },
            "Type checking": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "vite-plugin-checker@1.2.0",
              "url": "https://www.npmjs.com/package/vite-plugin-checker/v/1.2.0"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "zola": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Image processing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "components/templates/src/functions/images.rs",
              "url": "https://github.com/getzola/zola/blob/5c8edb342d2e736b6aad12aaa5492b043beb1c8e/components/templates/src/functions/images.rs#L10"
            },
            "Markdown rendering": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "components/markdown/src/markdown.rs",
              "url": "https://github.com/getzola/zola/blob/5c8edb342d2e736b6aad12aaa5492b043beb1c8e/components/markdown/src/markdown.rs#L5"
            },
            "Sass compilation": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "components/site/src/sass.rs",
              "url": "https://github.com/getzola/zola/blob/5c8edb342d2e736b6aad12aaa5492b043beb1c8e/components/site/src/sass.rs#L12"
            }
          },
          "verified": [],
          "verifiedPoints": null
        }
      }
    },
    "web": {
      "features": [
        "Direct links to static guide pages",
        "Cart changes and order confirmation in the test app",
        "State updates and alert filtering",
        "Sort, update and page through inventory",
        "User-specific server response preserved on hydration",
        "Notebook editing, undo and restoration on reload",
        "Server-side form submission",
        "Error recovery on navigation",
        "Offline reopening",
        "Locale-aware routing",
        "Client routing",
        "File-based pages",
        "Nested routes",
        "Route guards",
        "Route preloading",
        "Typed links",
        "Client-side validation",
        "Progressive enhancement",
        "Server rendering",
        "Streaming HTML",
        "Partial hydration",
        "Islands",
        "Static HTML export",
        "Incremental regeneration",
        "Server components",
        "Server functions",
        "Server-side redirects",
        "Per-route caching",
        "Error boundaries",
        "Loading states",
        "Optimistic updates",
        "Metadata generation",
        "Image component",
        "Font loading",
        "Internationalization",
        "Form handling",
        "Hot update protocol",
        "CSS modules",
        "Scoped styles",
        "Accessibility diagnostics",
        "View transitions",
        "Scroll restoration",
        "Service workers",
        "React rendering",
        "Vue rendering",
        "Svelte rendering",
        "Cookie management",
        "File uploads",
        "Session management",
        "API routes",
        "Markdown pages",
        "MDX pages",
        "Search indexing",
        "Content collections",
        "Content Security Policy",
        "Edge deployment",
        "Node deployment adapter",
        "Static hosting",
        "Layout persistence",
        "Link prefetch",
        "Navigation cancellation",
        "Custom error pages",
        "Icon components",
        "Theme switching",
        "State management",
        "Fetch-based routing",
        "Server route handling",
        "Route generation",
        "Page data loading"
      ],
      "platforms": [
        "mac-arm64/chromium",
        "mac-arm64/webkit",
        "mac-arm64/firefox",
        "mac-arm64/safari",
        "windows-intel/chromium",
        "windows-intel/firefox",
        "windows-intel/edge",
        "windows-amd/chromium",
        "windows-amd/firefox",
        "linux-x64/chromium",
        "linux-x64/firefox",
        "linux-x64/webkit",
        "linux-arm64/chromium",
        "linux-arm64/firefox",
        "linux-arm64/webkit",
        "android-entry/chrome",
        "android-flagship/chrome",
        "ios-older/safari",
        "ios-current/safari",
        "mac-x64/chromium",
        "mac-x64/firefox",
        "mac-x64/webkit"
      ],
      "records": {
        "angular": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Client routing": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/router/src/router.ts",
              "url": "https://github.com/angular/angular/blob/219dac6cdd33f8e1846876c9e7e142cdfbe21a61/packages/router/src/router.ts#L27"
            },
            "Form handling": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/forms/src/form_builder.ts",
              "url": "https://github.com/angular/angular/blob/219dac6cdd33f8e1846876c9e7e142cdfbe21a61/packages/forms/src/form_builder.ts#L78"
            },
            "Internationalization": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "@ngx-translate/core@18.2.0",
              "url": "https://www.npmjs.com/package/@ngx-translate/core/v/18.2.0"
            },
            "State management": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "@ngrx/store@22.0.1",
              "url": "https://www.npmjs.com/package/@ngrx/store/v/22.0.1"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "astro": {
          "baseline": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "baselinePlatforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "evidence": [
            "results/diagnostics/linux-x64/content-small-standard-local.json",
            "results/diagnostics/linux-x64/commerce-small-standard-local.json",
            "results/diagnostics/linux-x64/dashboard-small-standard-local.json",
            "results/diagnostics/linux-x64/data-small-standard-local.json",
            "results/diagnostics/linux-x64/dynamic-small-standard-local.json",
            "results/diagnostics/linux-x64/workspace-small-standard-local.json"
          ],
          "observations": {},
          "partial": {
            "mac-x64/chromium": 5,
            "mac-x64/firefox": 5,
            "mac-x64/webkit": 5
          },
          "platforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "providers": {
            "Icon components": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "astro-icon@1.2.0",
              "url": "https://www.npmjs.com/package/astro-icon/v/1.2.0"
            },
            "MDX pages": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@astrojs/mdx",
              "url": "https://docs.astro.build/en/guides/integrations-guide/"
            },
            "React rendering": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/integrations/react/package.json",
              "url": "https://github.com/withastro/astro/blob/08d50a29ff9723f6b814a09adb1f26b8a65b158f/packages/integrations/react/package.json#L2"
            },
            "Svelte rendering": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@astrojs/svelte",
              "url": "https://docs.astro.build/en/guides/integrations-guide/"
            },
            "Vue rendering": {
              "evidence": "project documentation",
              "kind": "official extension",
              "scope": "@astrojs/vue",
              "url": "https://docs.astro.build/en/guides/integrations-guide/"
            }
          },
          "verified": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "verifiedPoints": 18.0
        },
        "fresh": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "File-based pages": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/fresh/src/fs_routes.ts",
              "url": "https://github.com/freshframework/fresh/blob/86d6cdeb331a719cf8b1c85bf5e43c8ffa889b3b/packages/fresh/src/fs_routes.ts#L2"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "gatsby": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Page data loading": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/gatsby/src/utils/page-data.ts",
              "url": "https://github.com/gatsbyjs/gatsby/blob/ba357101b49167365f814ce3914c617dab43c0b0/packages/gatsby/src/utils/page-data.ts#L6"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "krate": {
          "baseline": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "baselinePlatforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "evidence": [
            "results/diagnostics/linux-x64/content-small-standard-local.json",
            "results/diagnostics/linux-x64/commerce-small-standard-local.json",
            "results/diagnostics/linux-x64/dashboard-small-standard-local.json",
            "results/diagnostics/linux-x64/data-small-standard-local.json",
            "results/diagnostics/linux-x64/dynamic-small-standard-local.json",
            "results/diagnostics/linux-x64/workspace-small-standard-local.json"
          ],
          "observations": {},
          "partial": {
            "mac-x64/chromium": 5,
            "mac-x64/firefox": 5,
            "mac-x64/webkit": 5
          },
          "platforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "providers": {
            "Client routing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/runtime/src/router.ts",
              "url": "https://github.com/kratejs/krate/blob/0a95ddee803a9542bea693cb51b26a74e224fd1f/packages/runtime/src/router.ts#L1"
            },
            "Server rendering": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/runtime/src/server-renderer.ts",
              "url": "https://github.com/kratejs/krate/blob/0a95ddee803a9542bea693cb51b26a74e224fd1f/packages/runtime/src/server-renderer.ts#L1"
            }
          },
          "verified": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "verifiedPoints": 18.0
        },
        "next-js": {
          "baseline": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "baselinePlatforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "evidence": [
            "results/diagnostics/linux-x64/content-small-standard-local.json",
            "results/diagnostics/linux-x64/commerce-small-standard-local.json",
            "results/diagnostics/linux-x64/dashboard-small-standard-local.json",
            "results/diagnostics/linux-x64/data-small-standard-local.json",
            "results/diagnostics/linux-x64/dynamic-small-standard-local.json",
            "results/diagnostics/linux-x64/workspace-small-standard-local.json"
          ],
          "observations": {},
          "partial": {
            "mac-x64/chromium": 5,
            "mac-x64/firefox": 5,
            "mac-x64/webkit": 5
          },
          "platforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "providers": {
            "Image component": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/next/src/api/image.ts",
              "url": "https://github.com/vercel/next.js/blob/441c61fb0d5a8179c67e7ba96c3c0ec077e6f748/packages/next/src/api/image.ts#L2"
            },
            "Internationalization": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "next-intl@4.17.5",
              "url": "https://www.npmjs.com/package/next-intl/v/4.17.5"
            },
            "Theme switching": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "next-themes@0.4.6",
              "url": "https://www.npmjs.com/package/next-themes/v/0.4.6"
            }
          },
          "verified": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "verifiedPoints": 18.0
        },
        "nuxt": {
          "baseline": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "baselinePlatforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "evidence": [
            "results/diagnostics/linux-x64/content-small-standard-local.json",
            "results/diagnostics/linux-x64/commerce-small-standard-local.json",
            "results/diagnostics/linux-x64/dashboard-small-standard-local.json",
            "results/diagnostics/linux-x64/data-small-standard-local.json",
            "results/diagnostics/linux-x64/dynamic-small-standard-local.json",
            "results/diagnostics/linux-x64/workspace-small-standard-local.json"
          ],
          "observations": {},
          "partial": {
            "mac-x64/chromium": 5,
            "mac-x64/firefox": 5,
            "mac-x64/webkit": 5
          },
          "platforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "providers": {
            "File-based pages": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/nuxt/src/pages/utils.ts",
              "url": "https://github.com/nuxt/nuxt/blob/96cbd2c2939abc276c50c6b531f0db2b853df40a/packages/nuxt/src/pages/utils.ts#L11"
            },
            "State management": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "@pinia/nuxt@1.0.4",
              "url": "https://www.npmjs.com/package/@pinia/nuxt/v/1.0.4"
            }
          },
          "verified": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "verifiedPoints": 18.0
        },
        "qwik-city": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Route generation": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/qwik-router/src/ssg/routes.ts",
              "url": "https://github.com/QwikDev/qwik/blob/eb20f20cf13b4261d89f69ba8dbc2dc9f8e3bb1b/packages/qwik-router/src/ssg/routes.ts#L1"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "react-router": {
          "baseline": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "baselinePlatforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "evidence": [
            "results/diagnostics/linux-x64/content-small-standard-local.json",
            "results/diagnostics/linux-x64/commerce-small-standard-local.json",
            "results/diagnostics/linux-x64/dashboard-small-standard-local.json",
            "results/diagnostics/linux-x64/data-small-standard-local.json",
            "results/diagnostics/linux-x64/dynamic-small-standard-local.json",
            "results/diagnostics/linux-x64/workspace-small-standard-local.json"
          ],
          "observations": {},
          "partial": {
            "mac-x64/chromium": 5,
            "mac-x64/firefox": 5,
            "mac-x64/webkit": 5
          },
          "platforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "providers": {
            "Client routing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/react-router/lib/router/router.ts",
              "url": "https://github.com/remix-run/react-router/blob/30e51948fba1cbb78ea9f0744b2b439b046e8707/packages/react-router/lib/router/router.ts#L472"
            }
          },
          "verified": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "verifiedPoints": 18.0
        },
        "remix": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Fetch-based routing": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/fetch-router/src/index.ts",
              "url": "https://github.com/remix-run/remix/blob/28ad6c994d52a862484341a0626d96fe1bef71fc/packages/fetch-router/src/index.ts#L15"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "solidstart": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Server route handling": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/start/src/server/routes.ts",
              "url": "https://github.com/solidjs/solid-start/blob/9e54d84596a162f477fb20baec17ee63dec6fad7/packages/start/src/server/routes.ts#L2"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "sveltekit": {
          "baseline": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "baselinePlatforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "evidence": [
            "results/diagnostics/linux-x64/content-small-standard-local.json",
            "results/diagnostics/linux-x64/commerce-small-standard-local.json",
            "results/diagnostics/linux-x64/dashboard-small-standard-local.json",
            "results/diagnostics/linux-x64/data-small-standard-local.json",
            "results/diagnostics/linux-x64/dynamic-small-standard-local.json",
            "results/diagnostics/linux-x64/workspace-small-standard-local.json"
          ],
          "observations": {},
          "partial": {
            "mac-x64/chromium": 5,
            "mac-x64/firefox": 5,
            "mac-x64/webkit": 5
          },
          "platforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "providers": {
            "Client routing": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/kit/src/utils/routing.js",
              "url": "https://github.com/sveltejs/kit/blob/9112acd89ed299c8f58064b4770cd8fd561ada7d/packages/kit/src/utils/routing.js#L20"
            },
            "Form handling": {
              "evidence": "npm package",
              "kind": "third party",
              "scope": "sveltekit-superforms@3.1.0",
              "url": "https://www.npmjs.com/package/sveltekit-superforms/v/3.1.0"
            }
          },
          "verified": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "verifiedPoints": 18.0
        },
        "tanstack-start": {
          "baseline": [],
          "baselinePlatforms": [],
          "evidence": [],
          "observations": {},
          "partial": {},
          "platforms": [],
          "providers": {
            "Client routing": {
              "evidence": "pinned source",
              "kind": "official extension",
              "scope": "packages/react-router/src/router.ts",
              "url": "https://github.com/TanStack/router/blob/32e6d1dec41625a368fd2f477da6b97c7a04b0aa/packages/react-router/src/router.ts#L1"
            }
          },
          "verified": [],
          "verifiedPoints": null
        },
        "vite-react": {
          "baseline": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "baselinePlatforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "evidence": [
            "results/diagnostics/linux-x64/content-small-standard-local.json",
            "results/diagnostics/linux-x64/commerce-small-standard-local.json",
            "results/diagnostics/linux-x64/dashboard-small-standard-local.json",
            "results/diagnostics/linux-x64/data-small-standard-local.json",
            "results/diagnostics/linux-x64/dynamic-small-standard-local.json",
            "results/diagnostics/linux-x64/workspace-small-standard-local.json"
          ],
          "observations": {},
          "partial": {
            "mac-x64/chromium": 5,
            "mac-x64/firefox": 5,
            "mac-x64/webkit": 5
          },
          "platforms": [
            "linux-arm64/chromium",
            "linux-arm64/firefox",
            "linux-arm64/webkit",
            "linux-x64/chromium",
            "linux-x64/firefox",
            "linux-x64/webkit"
          ],
          "providers": {
            "Hot update protocol": {
              "evidence": "pinned source",
              "kind": "built-in",
              "scope": "packages/vite/src/shared/hmr.ts",
              "url": "https://github.com/vitejs/vite/blob/744c1c3c6a98234674b51a081467c4c17e16337f/packages/vite/src/shared/hmr.ts#L2"
            }
          },
          "verified": [
            "Direct links to static guide pages",
            "Cart changes and order confirmation in the test app",
            "State updates and alert filtering",
            "Sort, update and page through inventory",
            "User-specific server response preserved on hydration",
            "Notebook editing, undo and restoration on reload"
          ],
          "verifiedPoints": 18.0
        }
      }
    }
  },
  "version": "breadth-0.2"
};

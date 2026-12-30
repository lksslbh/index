'use strict';
// The directory is broader than the score cohort. Never add empty benchmark rows.
Object.assign(window.KRATE_INDEX, {
  "tools": [
    {
      "id": "krate",
      "name": "Krate",
      "repo": "kratejs/krate",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "krate",
      "stack": "Full-stack",
      "language": "Go",
      "stars": 4,
      "license": "Apache-2.0",
      "created": 2026,
      "forks": 2,
      "pushed": "2026-12-30",
      "downloads": 6773
    },
    {
      "id": "next-js",
      "name": "Next.js",
      "repo": "vercel/next.js",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "nextdotjs",
      "stack": "React",
      "language": "JavaScript",
      "stars": 144192,
      "license": "MIT",
      "created": 2016,
      "forks": 32178,
      "pushed": "2026-12-30",
      "downloads": 411917510
    },
    {
      "id": "astro",
      "name": "Astro",
      "repo": "withastro/astro",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "astro",
      "stack": "Islands",
      "language": "TypeScript",
      "stars": 65045,
      "license": null,
      "created": 2021,
      "forks": 4022,
      "pushed": "2026-12-30",
      "downloads": 61170788
    },
    {
      "id": "nuxt",
      "name": "Nuxt",
      "repo": "nuxt/nuxt",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "nuxt",
      "stack": "Vue",
      "language": "TypeScript",
      "stars": 61189,
      "license": "MIT",
      "created": 2016,
      "forks": 5884,
      "pushed": "2026-12-30",
      "downloads": 16514929
    },
    {
      "id": "sveltekit",
      "name": "SvelteKit",
      "repo": "sveltejs/kit",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "svelte",
      "stack": "Svelte",
      "language": "JavaScript",
      "stars": 20962,
      "license": "MIT",
      "created": 2020,
      "forks": 2446,
      "pushed": "2026-12-30",
      "downloads": 23095886
    },
    {
      "id": "remix",
      "name": "Remix",
      "repo": "remix-run/remix",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "remix",
      "stack": "Full-stack",
      "language": "TypeScript",
      "stars": 33530,
      "license": "MIT",
      "created": 2020,
      "forks": 2825,
      "pushed": "2026-12-22",
      "downloads": 258385
    },
    {
      "id": "react-router",
      "name": "React Router",
      "repo": "remix-run/react-router",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "reactrouter",
      "stack": "React",
      "language": "TypeScript",
      "stars": 56673,
      "license": "MIT",
      "created": 2014,
      "forks": 11000,
      "pushed": "2026-12-30",
      "downloads": 359656986
    },
    {
      "id": "solidstart",
      "name": "SolidStart",
      "repo": "solidjs/solid-start",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "solid",
      "stack": "Solid",
      "language": "TypeScript",
      "stars": 5926,
      "license": "MIT",
      "created": 2021,
      "forks": 415,
      "pushed": "2026-12-28",
      "downloads": 1207720
    },
    {
      "id": "vite-react",
      "name": "Vite + React",
      "repo": "vitejs/vite",
      "tabs": [
        "web",
        "tooling"
      ],
      "icon": "vite",
      "stack": "React",
      "language": "TypeScript",
      "stars": 85149,
      "license": "MIT",
      "created": 2020,
      "forks": 9355,
      "pushed": "2026-12-30",
      "downloads": 1360374077
    },
    {
      "id": "angular",
      "name": "Angular",
      "repo": "angular/angular",
      "tabs": [
        "web",
        "tooling"
      ],
      "icon": "angular",
      "stack": "Angular",
      "language": "TypeScript",
      "stars": 101647,
      "license": "MIT",
      "created": 2014,
      "forks": 27453,
      "pushed": "2026-12-30",
      "downloads": 37965619
    },
    {
      "id": "qwik-city",
      "name": "Qwik City",
      "repo": "QwikDev/qwik",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "qwik",
      "stack": "Qwik",
      "language": "TypeScript",
      "stars": 22086,
      "license": "MIT",
      "created": 2021,
      "forks": 1451,
      "pushed": "2026-12-30",
      "downloads": 176367
    },
    {
      "id": "tanstack-start",
      "name": "TanStack Start",
      "repo": "TanStack/router",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "tanstack",
      "stack": "React",
      "language": "TypeScript",
      "stars": 15513,
      "license": "MIT",
      "created": 2019,
      "forks": 2024,
      "pushed": "2026-12-30",
      "downloads": 75887415
    },
    {
      "id": "gatsby",
      "name": "Gatsby",
      "repo": "gatsbyjs/gatsby",
      "tabs": [
        "web",
        "tooling"
      ],
      "icon": "gatsby",
      "stack": "React",
      "language": "JavaScript",
      "stars": 55888,
      "license": "MIT",
      "created": 2015,
      "forks": 10044,
      "pushed": "2026-12-30",
      "downloads": 1563859
    },
    {
      "id": "fresh",
      "name": "Fresh",
      "repo": "freshframework/fresh",
      "tabs": [
        "web",
        "tooling",
        "server"
      ],
      "icon": "fresh",
      "stack": "Preact",
      "language": "TypeScript",
      "stars": 13757,
      "license": "MIT",
      "created": 2021,
      "forks": 753,
      "pushed": "2026-10-17"
    },
    {
      "id": "hugo",
      "name": "Hugo",
      "repo": "gohugoio/hugo",
      "tabs": [
        "tooling"
      ],
      "icon": "hugo",
      "stack": "Static sites",
      "language": "Go",
      "stars": 91106,
      "license": "Apache-2.0",
      "created": 2013,
      "forks": 8498,
      "pushed": "2026-12-30"
    },
    {
      "id": "eleventy",
      "name": "Eleventy",
      "repo": "11ty/buildawesome",
      "tabs": [
        "tooling"
      ],
      "icon": "eleventy",
      "stack": "Static sites",
      "language": "JavaScript",
      "stars": 20113,
      "license": "MIT",
      "created": 2017,
      "forks": 594,
      "pushed": "2026-12-30",
      "downloads": 1574861
    },
    {
      "id": "zola",
      "name": "Zola",
      "repo": "getzola/zola",
      "tabs": [
        "tooling"
      ],
      "icon": "zola",
      "stack": "Static sites",
      "language": "Rust",
      "stars": 17727,
      "license": "EUPL-1.2",
      "created": 2016,
      "forks": 1285,
      "pushed": "2026-12-28"
    },
    {
      "id": "express",
      "name": "Express",
      "repo": "expressjs/express",
      "tabs": [
        "server"
      ],
      "icon": "express",
      "stack": "Node.js",
      "language": "JavaScript",
      "stars": 69975,
      "license": "MIT",
      "created": 2009,
      "forks": 25684,
      "pushed": "2026-12-29",
      "downloads": 948199879
    },
    {
      "id": "fastify",
      "name": "Fastify",
      "repo": "fastify/fastify",
      "tabs": [
        "server"
      ],
      "icon": "fastify",
      "stack": "Node.js",
      "language": "JavaScript",
      "stars": 37569,
      "license": "MIT",
      "created": 2016,
      "forks": 3131,
      "pushed": "2026-12-28",
      "downloads": 110396065
    },
    {
      "id": "hono",
      "name": "Hono",
      "repo": "honojs/hono",
      "tabs": [
        "server"
      ],
      "icon": "hono",
      "stack": "Multi-runtime",
      "language": "TypeScript",
      "stars": 33732,
      "license": "MIT",
      "created": 2021,
      "forks": 1670,
      "pushed": "2026-12-30",
      "downloads": 543705909
    },
    {
      "id": "elysia",
      "name": "Elysia",
      "repo": "elysiajs/elysia",
      "tabs": [
        "server"
      ],
      "icon": "elysia",
      "stack": "Multi-runtime",
      "language": "TypeScript",
      "stars": 19532,
      "license": "MIT",
      "created": 2022,
      "forks": 643,
      "pushed": "2026-12-27",
      "downloads": 10315675
    },
    {
      "id": "axum",
      "name": "Axum",
      "repo": "tokio-rs/axum",
      "tabs": [
        "server"
      ],
      "icon": "rust",
      "stack": "Tokio",
      "language": "Rust",
      "stars": 28386,
      "license": "MIT",
      "created": 2021,
      "forks": 1609,
      "pushed": "2026-12-30"
    },
    {
      "id": "actix-web",
      "name": "Actix Web",
      "repo": "actix/actix-web",
      "tabs": [
        "server"
      ],
      "icon": "actix",
      "stack": "Actix",
      "language": "Rust",
      "stars": 25082,
      "license": "Apache-2.0",
      "created": 2017,
      "forks": 1956,
      "pushed": "2026-12-30"
    },
    {
      "id": "gin",
      "name": "Gin",
      "repo": "gin-gonic/gin",
      "tabs": [
        "server"
      ],
      "icon": "gin",
      "stack": "HTTP",
      "language": "Go",
      "stars": 89894,
      "license": "MIT",
      "created": 2014,
      "forks": 8913,
      "pushed": "2026-12-27"
    },
    {
      "id": "go-net-http",
      "name": "Go net/http",
      "repo": "golang/go",
      "tabs": [
        "server"
      ],
      "icon": "go",
      "stack": "Standard library",
      "language": "Go",
      "stars": 138741,
      "license": "BSD-3-Clause",
      "created": 2014,
      "forks": 19619,
      "pushed": "2026-12-30"
    },
    {
      "id": "opon",
      "name": "Opon",
      "repo": "kratejs/opon",
      "tabs": [
        "engine",
        "runtime"
      ],
      "icon": "opon",
      "stack": "Engine + CLI",
      "language": "Rust",
      "stars": 1,
      "license": "Apache-2.0",
      "created": 2026,
      "forks": 0,
      "pushed": "2026-12-29"
    },
    {
      "id": "v8",
      "name": "V8",
      "repo": "v8/v8",
      "tabs": [
        "engine"
      ],
      "icon": "v8",
      "stack": "Chromium",
      "language": "C++",
      "stars": 25385,
      "license": null,
      "created": 2014,
      "forks": 4370,
      "pushed": "2026-12-30"
    },
    {
      "id": "javascriptcore",
      "name": "JavaScriptCore",
      "repo": "WebKit/WebKit",
      "tabs": [
        "engine"
      ],
      "icon": "webkit",
      "stack": "WebKit",
      "language": "JavaScript",
      "stars": 10487,
      "license": null,
      "created": 2020,
      "forks": 2505,
      "pushed": "2026-12-30"
    },
    {
      "id": "spidermonkey",
      "name": "SpiderMonkey",
      "repo": "mozilla-firefox/firefox",
      "tabs": [
        "engine"
      ],
      "icon": "spidermonkey",
      "stack": "Firefox",
      "language": "JavaScript",
      "stars": 14286,
      "license": null,
      "created": 2024,
      "forks": 1990,
      "pushed": "2026-12-30"
    },
    {
      "id": "quickjs",
      "name": "QuickJS",
      "repo": "bellard/quickjs",
      "tabs": [
        "engine"
      ],
      "icon": "quickjs",
      "stack": "Embedded",
      "language": "C",
      "stars": 11228,
      "license": null,
      "created": 2020,
      "forks": 1201,
      "pushed": "2026-12-28"
    },
    {
      "id": "quickjs-ng",
      "name": "QuickJS-NG",
      "repo": "quickjs-ng/quickjs",
      "tabs": [
        "engine"
      ],
      "icon": "quickjs-ng",
      "stack": "Embedded",
      "language": "C",
      "stars": 4387,
      "license": "MIT",
      "created": 2023,
      "forks": 507,
      "pushed": "2026-12-30"
    },
    {
      "id": "boa",
      "name": "Boa",
      "repo": "boa-dev/boa",
      "tabs": [
        "engine"
      ],
      "icon": "boa",
      "stack": "Embedded",
      "language": "Rust",
      "stars": 7794,
      "license": "MIT",
      "created": 2018,
      "forks": 785,
      "pushed": "2026-12-30"
    },
    {
      "id": "hermes",
      "name": "Hermes",
      "repo": "meta/hermes",
      "tabs": [
        "engine"
      ],
      "icon": "hermes",
      "stack": "React Native",
      "language": "C++",
      "stars": 11504,
      "license": "MIT",
      "created": 2018,
      "forks": 935,
      "pushed": "2026-12-30"
    },
    {
      "id": "jerryscript",
      "name": "JerryScript",
      "repo": "jerryscript-project/jerryscript",
      "tabs": [
        "engine"
      ],
      "icon": "jerry",
      "stack": "Embedded",
      "language": "C",
      "stars": 7419,
      "license": "Apache-2.0",
      "created": 2015,
      "forks": 695,
      "pushed": "2026-12-22"
    },
    {
      "id": "node-js",
      "name": "Node.js",
      "repo": "nodejs/node",
      "tabs": [
        "runtime"
      ],
      "icon": "nodedotjs",
      "stack": "V8",
      "language": "JavaScript",
      "stars": 122814,
      "license": null,
      "created": 2014,
      "forks": 37593,
      "pushed": "2026-12-30"
    },
    {
      "id": "bun",
      "name": "Bun",
      "repo": "oven-sh/bun",
      "tabs": [
        "runtime"
      ],
      "icon": "bun",
      "stack": "JavaScriptCore",
      "language": "Rust",
      "stars": 97678,
      "license": null,
      "created": 2021,
      "forks": 5305,
      "pushed": "2026-12-30"
    },
    {
      "id": "deno",
      "name": "Deno",
      "repo": "denoland/deno",
      "tabs": [
        "runtime"
      ],
      "icon": "deno",
      "stack": "V8",
      "language": "Rust",
      "stars": 109131,
      "license": "MIT",
      "created": 2018,
      "forks": 6667,
      "pushed": "2026-12-30"
    },
    {
      "id": "krate-native-cpu",
      "name": "Krate Native · CPU",
      "repo": "kratejs/krate",
      "tabs": [
        "native"
      ],
      "icon": "krate",
      "stack": "CPU rendering",
      "language": "Go",
      "stars": 4,
      "license": "Apache-2.0",
      "created": 2026,
      "forks": 2,
      "pushed": "2026-12-30"
    },
    {
      "id": "krate-native-gpui",
      "name": "Krate Native · GPUI",
      "repo": "kratejs/krate",
      "tabs": [
        "native"
      ],
      "icon": "krate",
      "stack": "GPUI",
      "language": "Go",
      "stars": 4,
      "license": "Apache-2.0",
      "created": 2026,
      "forks": 2,
      "pushed": "2026-12-30"
    },
    {
      "id": "krate-webview",
      "name": "Krate WebView",
      "repo": "kratejs/krate",
      "tabs": [
        "native"
      ],
      "icon": "krate",
      "stack": "System WebView",
      "language": "Go",
      "stars": 4,
      "license": "Apache-2.0",
      "created": 2026,
      "forks": 2,
      "pushed": "2026-12-30"
    },
    {
      "id": "electron",
      "name": "Electron",
      "repo": "electron/electron",
      "tabs": [
        "native"
      ],
      "icon": "electron",
      "stack": "Chromium",
      "language": "C++",
      "stars": 124722,
      "license": "MIT",
      "created": 2013,
      "forks": 18021,
      "pushed": "2026-12-30",
      "downloads": 65802788
    },
    {
      "id": "tauri",
      "name": "Tauri",
      "repo": "tauri-apps/tauri",
      "tabs": [
        "native"
      ],
      "icon": "tauri",
      "stack": "System WebView",
      "language": "Rust",
      "stars": 114390,
      "license": "Apache-2.0",
      "created": 2019,
      "forks": 4355,
      "pushed": "2026-12-30",
      "downloads": 24692288
    },
    {
      "id": "wails",
      "name": "Wails",
      "repo": "wailsapp/wails",
      "tabs": [
        "native"
      ],
      "icon": "wails",
      "stack": "System WebView",
      "language": "Go",
      "stars": 37472,
      "license": "MIT",
      "created": 2018,
      "forks": 2004,
      "pushed": "2026-12-30"
    },
    {
      "id": "flutter",
      "name": "Flutter",
      "repo": "flutter/flutter",
      "tabs": [
        "native"
      ],
      "icon": "flutter",
      "stack": "Flutter engine",
      "language": "Dart",
      "stars": 181927,
      "license": "BSD-3-Clause",
      "created": 2015,
      "forks": 31545,
      "pushed": "2026-12-30"
    },
    {
      "id": "slint",
      "name": "Slint",
      "repo": "slint-ui/slint",
      "tabs": [
        "native"
      ],
      "icon": "slint",
      "stack": "Native UI",
      "language": "Rust",
      "stars": 25182,
      "license": null,
      "created": 2020,
      "forks": 1125,
      "pushed": "2026-12-30"
    },
    {
      "id": "qt",
      "name": "Qt",
      "repo": "qt/qtbase",
      "tabs": [
        "native"
      ],
      "icon": "qt",
      "stack": "Native UI",
      "language": "C++",
      "stars": 3140,
      "license": null,
      "created": 2013,
      "forks": 1226,
      "pushed": "2026-12-30"
    },
    {
      "id": "avalonia",
      "name": "Avalonia",
      "repo": "AvaloniaUI/Avalonia",
      "tabs": [
        "native"
      ],
      "icon": "avalonia",
      "stack": ".NET",
      "language": "C#",
      "stars": 32010,
      "license": "MIT",
      "created": 2013,
      "forks": 2959,
      "pushed": "2026-12-30"
    },
    {
      "id": "react-native-windows",
      "name": "React Native Windows",
      "repo": "microsoft/react-native-windows",
      "tabs": [
        "native"
      ],
      "icon": "react",
      "stack": "Windows",
      "language": "C++",
      "stars": 17397,
      "license": null,
      "created": 2015,
      "forks": 1223,
      "pushed": "2026-12-30",
      "downloads": 620768
    }
  ],
  "colors": {
    "krate": "#fa7814",
    "nextdotjs": "#141414",
    "astro": "#241d36",
    "nuxt": "#05af79",
    "svelte": "#ff3e00",
    "remix": "#000000",
    "reactrouter": "#ea4249",
    "solid": "#3b6eac",
    "vite": "#8056da",
    "angular": "#0f0f11",
    "qwik": "#ac7ef4",
    "tanstack": "#d97706",
    "gatsby": "#663399",
    "deno": "#151515",
    "hugo": "#e63392",
    "eleventy": "#222222",
    "zola": "#eae7d6",
    "express": "#0a0a0a",
    "fastify": "#000000",
    "hono": "#e36002",
    "rust": "#000000",
    "actix": "#191919",
    "gin": "#008ecf",
    "go": "#008ca9",
    "opon": "#fa7814",
    "v8": "#326bd2",
    "firefox": "#ff7139",
    "meta": "#0467df",
    "nodedotjs": "#45923b",
    "bun": "#252425",
    "electron": "#078ba4",
    "tauri": "#138a9e",
    "wails": "#c23830",
    "flutter": "#2684db",
    "slint": "#2379f4",
    "qt": "#26a245",
    "dotnet": "#512bd4",
    "react": "#0085ab",
    "elysia": "#999497",
    "webkit": "#2685da",
    "quickjs": "#dc9a16",
    "quickjs-ng": "#e75f19",
    "boa": "#e4ac1f",
    "jerry": "#e7a62d",
    "fresh": "#7bbc3e",
    "hermes": "#2bb673",
    "spidermonkey": "#737986",
    "avalonia": "#137fe5"
  },
  "icons": [
    "actix",
    "angular",
    "astro",
    "avalonia",
    "boa",
    "bun",
    "deno",
    "dotnet",
    "electron",
    "eleventy",
    "elysia",
    "express",
    "fastify",
    "firefox",
    "flutter",
    "fresh",
    "gatsby",
    "gin",
    "go",
    "hermes",
    "hono",
    "hugo",
    "jerry",
    "krate",
    "meta",
    "nextdotjs",
    "nodedotjs",
    "nuxt",
    "opon",
    "qt",
    "quickjs",
    "quickjs-ng",
    "qwik",
    "react",
    "reactrouter",
    "remix",
    "rust",
    "slint",
    "solid",
    "spidermonkey",
    "svelte",
    "tanstack",
    "tauri",
    "v8",
    "vite",
    "wails",
    "webkit",
    "zola"
  ],
  "iconFormats": {
    "webkit": "png",
    "jerry": "png",
    "quickjs-ng": "jpg",
    "avalonia": "png"
  }
});

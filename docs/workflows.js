// Practical guidance based on the linked project documentation. These are
// examples to try, independent of survey results and benchmark measurements.
const workflowNotes={
  "krate": {
    "text": "Use krate dev for hot reload, then repeat the same interaction with krate serve. That second command builds and serves the production output.",
    "url": "https://github.com/kratejs/krate",
    "label": "Krate · Project guide"
  },
  "next-js": {
    "text": "Next.js fixes NEXT_PUBLIC_ values at build time. If staging and production share a Docker image, check which API address the browser actually receives.",
    "url": "https://nextjs.org/docs/app/guides/environment-variables",
    "label": "Next.js · Environment variables"
  },
  "astro": {
    "text": "Use astro check in CI when a change touches templates. Running tsc alone skips .astro files, so a type error in a page can slip through.",
    "url": "https://docs.astro.build/en/guides/typescript/",
    "label": "Astro · TypeScript"
  },
  "nuxt": {
    "text": "Run nuxt typecheck before merging a change that crosses pages and composables. You can also turn on type checking during development.",
    "url": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "label": "Nuxt · TypeScript"
  },
  "sveltekit": {
    "text": "Give a load function a named dependency with depends(). After a save, invalidate that key to refresh the data that depends on it.",
    "url": "https://svelte.dev/docs/kit/load",
    "label": "SvelteKit · Loading data"
  },
  "remix": {
    "text": "For a Remix v2 project heading to React Router v7, adopt the future flags first. Test each behavior change separately before replacing packages.",
    "url": "https://reactrouter.com/upgrading/remix",
    "label": "React Router · Upgrading Remix"
  },
  "react-router": {
    "text": "Run react-router typegen before checking a fresh checkout. It generates route-specific types for loaders, actions and component props.",
    "url": "https://reactrouter.com/explanation/type-safety",
    "label": "React Router · Type safety"
  },
  "solidstart": {
    "text": "When moving a SolidStart app to Solid 2, migrate one layout at a time and compare its generated URLs. Check dynamic parameters and catch-all paths first.",
    "url": "https://docs.solidjs.com/migration/from-solid-start/",
    "label": "Solid · Migrating from SolidStart"
  },
  "vite-react": {
    "text": "Vite transpiles TypeScript while serving the app. Run a separate type check in CI to catch incompatible React props even when the page renders.",
    "url": "https://vite.dev/guide/features",
    "label": "Vite · Features"
  },
  "angular": {
    "text": "Set up test providers before calling TestBed.createComponent(). That call freezes the test configuration, so a later override will fail.",
    "url": "https://angular.dev/guide/testing/components-basics",
    "label": "Angular · Component testing"
  },
  "qwik-city": {
    "text": "When you move a routeLoader$ into a shared file, re-export it from the route’s index.tsx or layout.tsx. Qwik City uses that export to find the loader.",
    "url": "https://qwik.dev/docs/route-loader/",
    "label": "Qwik City · Route loaders"
  },
  "tanstack-start": {
    "text": "Use createServerFn with POST for a save action. You can call the function from the app while keeping the write operation on the server.",
    "url": "https://tanstack.com/start/latest/docs/framework/react/guide/server-functions",
    "label": "TanStack Start · Server functions"
  },
  "gatsby": {
    "text": "Open /___graphql on the development server to try a query against the site’s actual schema. Check a missing field there before changing the page template.",
    "url": "https://www.gatsbyjs.com/docs/how-to/querying-data/running-queries-with-graphiql/",
    "label": "Gatsby · GraphiQL"
  },
  "fresh": {
    "text": "Pass serializable data into an island and define its click handlers inside the island. A server-side callback cannot travel to the browser as a prop.",
    "url": "https://fresh.deno.dev/docs/concepts/islands",
    "label": "Fresh · Islands"
  },
  "hugo": {
    "text": "If a change to a shared template seems to miss some pages, run hugo server --disableFastRender to rebuild every page on each edit.",
    "url": "https://gohugo.io/commands/hugo_server/",
    "label": "Hugo · Server"
  },
  "eleventy": {
    "text": "Use addWatchTarget for files that Eleventy cannot discover from the templates, such as a separate Sass directory. Saving a watched file triggers a rebuild.",
    "url": "https://www.11ty.dev/docs/watch-serve/",
    "label": "Eleventy · Watch and serve"
  },
  "zola": {
    "text": "Run zola check to catch broken links without writing a site to disk. For offline work, --skip-external-links skips network checks.",
    "url": "https://www.getzola.org/documentation/getting-started/cli-usage/",
    "label": "Zola · CLI"
  },
  "express": {
    "text": "In Express 5, return the promise from a route handler. A rejection then reaches the error middleware automatically, which makes failure paths easier to test.",
    "url": "https://expressjs.com/en/guide/error-handling/",
    "label": "Express · Error handling"
  },
  "fastify": {
    "text": "Use fastify.inject() to send a request through the app without opening a port. Test a malformed payload alongside the successful request.",
    "url": "https://fastify.dev/docs/latest/Guides/Testing/",
    "label": "Fastify · Testing"
  },
  "hono": {
    "text": "Call app.request() with a path and request options in a test. Inspect the returned Response to verify headers and status as well as the body.",
    "url": "https://hono.dev/docs/guides/testing",
    "label": "Hono · Testing"
  },
  "elysia": {
    "text": "Pass a standard Request into app.handle() to exercise a route in a unit test. Try a missing required field and inspect the response the client would see.",
    "url": "https://elysiajs.com/patterns/unit-test",
    "label": "Elysia · Unit testing"
  },
  "axum": {
    "text": "Put the extractor that reads the request body last in the handler signature. Axum catches an incorrect order at compile time.",
    "url": "https://docs.rs/axum/latest/axum/extract/index.html",
    "label": "Axum · Extractors"
  },
  "actix-web": {
    "text": "Pass your usual App builder to test::init_service and send a TestRequest through it. This exercises route registration as well as the handler.",
    "url": "https://actix.rs/docs/testing/",
    "label": "Actix Web · Testing"
  },
  "gin": {
    "text": "Pass a request and an httptest recorder to the Gin router’s ServeHTTP method. The recorder lets a test inspect the response after middleware has run.",
    "url": "https://gin-gonic.com/en/docs/testing/",
    "label": "Gin · Testing"
  },
  "go-net-http": {
    "text": "Use httptest.NewRecorder to capture the handler’s response in a unit test. Call Result() after the handler returns to inspect headers and status.",
    "url": "https://pkg.go.dev/net/http/httptest",
    "label": "Go · httptest"
  },
  "opon": {
    "text": "For a Rust integration, expose one host function to a script and check the typed result in Rust. This tests the boundary that a command-line script alone skips.",
    "url": "https://github.com/kratejs/opon",
    "label": "Opon · Project guide"
  },
  "v8": {
    "text": "Keep temporary handles inside a HandleScope. To return a local handle to the caller, use Escape on an EscapableHandleScope.",
    "url": "https://v8.dev/docs/embed",
    "label": "V8 · Embedding"
  },
  "javascriptcore": {
    "text": "In an Apple app, inspect JSContext.exception after evaluating a script. The default exception handler stores uncaught JavaScript exceptions there.",
    "url": "https://github.com/WebKit/WebKit/blob/main/Source/JavaScriptCore/API/JSContext.h",
    "label": "WebKit · JSContext API"
  },
  "spidermonkey": {
    "text": "Keep separate build directories for debugging and performance tests. The SpiderMonkey team recommends an optimized build for timing runs.",
    "url": "https://firefox-source-docs.mozilla.org/js/build.html",
    "label": "SpiderMonkey · Building"
  },
  "quickjs": {
    "text": "When embedding QuickJS in C, track ownership of each JSValue. Use JS_DupValue to retain a reference and JS_FreeValue to release it.",
    "url": "https://bellard.org/quickjs/quickjs.html",
    "label": "QuickJS · C API"
  },
  "quickjs-ng": {
    "text": "On Windows, use the documented CMake commands directly. A build script that relies on the helper Makefile needs a separate Windows path.",
    "url": "https://quickjs-ng.github.io/quickjs/building",
    "label": "QuickJS-NG · Building"
  },
  "boa": {
    "text": "Evaluating a script can leave promise callbacks queued. Call Context::run_jobs in the Rust host before checking the result of asynchronous work.",
    "url": "https://docs.rs/boa_engine/latest/boa_engine/context/struct.Context.html",
    "label": "Boa · Context API"
  },
  "hermes": {
    "text": "For a custom React Native build, check that the release loads the .hbc bytecode file. Seeing HermesInternal alone does not confirm precompilation.",
    "url": "https://reactnative.dev/docs/hermes",
    "label": "React Native · Hermes"
  },
  "jerryscript": {
    "text": "For scripts that schedule promise callbacks, run the queued jobs before shutting down the engine. The C examples also release the value returned by jerry_run_jobs().",
    "url": "https://jerryscript.net/api-reference/",
    "label": "JerryScript · API"
  },
  "node-js": {
    "text": "Use the --test-name-pattern option with node --test to focus on one behavior across test files while debugging, then run the full suite before merging.",
    "url": "https://nodejs.org/api/test.html",
    "label": "Node.js · Test runner"
  },
  "bun": {
    "text": "Run bun test --watch while editing a failing case. The test runner watches files and reruns tests as you save.",
    "url": "https://bun.com/docs/test",
    "label": "Bun · Test runner"
  },
  "deno": {
    "text": "For a command that reads fixtures, try --allow-read=./data. The narrower permission helps reveal accidental reads outside that directory.",
    "url": "https://docs.deno.com/runtime/fundamentals/security/",
    "label": "Deno · Permissions"
  },
  "krate-native-cpu": {
    "text": "Build with krate native build --renderer native --window cpu to make the window backend explicit. Record those flags alongside any rendering bug.",
    "url": "https://github.com/kratejs/krate/blob/dev/packages/web/src/content/docs/native/renderer.md",
    "label": "Krate · Renderer selection"
  },
  "krate-native-gpui": {
    "text": "On Windows x64, run krate native dev --renderer native --window gpui to try the preview without changing the shared project configuration.",
    "url": "https://github.com/kratejs/krate/blob/dev/packages/web/src/content/docs/native/renderer.md",
    "label": "Krate · Renderer selection"
  },
  "krate-webview": {
    "text": "Check how the desktop shell was compiled before debugging a launch failure. A native-only shell cannot open a project configured for the default WebView.",
    "url": "https://github.com/kratejs/krate/blob/dev/packages/web/src/content/docs/native/renderer.md",
    "label": "Krate · Renderer selection"
  },
  "electron": {
    "text": "Use Playwright to launch the desktop app and capture its first window. A startup screenshot can expose a blank renderer even when the process starts successfully.",
    "url": "https://www.electronjs.org/docs/latest/tutorial/automated-testing",
    "label": "Electron · Test automation"
  },
  "tauri": {
    "text": "For Tauri 2 on Debian or Ubuntu, check for libwebkit2gtk-4.1-dev when setting up a clean machine. The Linux prerequisites vary by distribution.",
    "url": "https://v2.tauri.app/start/prerequisites/",
    "label": "Tauri · Prerequisites"
  },
  "wails": {
    "text": "Before restoring the last folder in a file picker, check that it still exists. Wails v2 returns an error before opening the dialog if the default directory has disappeared.",
    "url": "https://github.com/wailsapp/wails/blob/8a7142368afeea0f8df6b8d9875e6a020d22315c/v2/pkg/runtime/dialog.go",
    "label": "Wails v2 · File dialog implementation"
  },
  "flutter": {
    "text": "Hot reload preserves state and skips main() and initState(). Use a hot restart to check that a change to initialization works from a clean start.",
    "url": "https://docs.flutter.dev/tools/hot-reload",
    "label": "Flutter · Hot reload"
  },
  "slint": {
    "text": "Run slint-viewer --auto-reload on a .slint file to preview layout edits on save without restarting the viewer.",
    "url": "https://docs.slint.dev/latest/docs/slint/guide/tooling/slint-viewer/",
    "label": "Slint · Slint Viewer"
  },
  "qt": {
    "text": "On Windows, pass the QML source directory to windeployqt with --qmldir. It scans imports and copies the required modules alongside the executable.",
    "url": "https://doc.qt.io/qt-6/windows-deployment.html",
    "label": "Qt · Windows deployment"
  },
  "avalonia": {
    "text": "Use the headless platform for automated UI checks on a runner without a display. Keep a separate desktop test for behavior that depends on the window system.",
    "url": "https://docs.avaloniaui.net/docs/testing/setting-up-the-headless-platform",
    "label": "Avalonia · Headless testing"
  },
  "react-native-windows": {
    "text": "Run npx react-native run-windows from the project directory to launch the app and packager without opening Visual Studio.",
    "url": "https://microsoft.github.io/react-native-windows/docs/getting-started",
    "label": "React Native Windows · Getting started"
  }
};

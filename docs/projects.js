'use strict';
// Product context and test questions are editorial. The score cohort comes from the evidence alone.
const productNotes = {
  remix: ['The Remix team built its framework around web requests, responses and form submissions. The project has evolved alongside React Router. A result needs to name the Remix generation and application code it actually ran.', 'Can the cart still accept a form submission before client JavaScript starts?'],
  solidstart: ['The Solid team built SolidStart on Solid’s fine-grained reactivity. A change to one value can update the part of a page that reads it. That makes a table with frequent, small edits a useful workload.', 'How much work does changing one row trigger in a table of 10,000 records?'],
  angular: ['Google’s Angular team combines TypeScript components, dependency injection, routing and forms in one framework. An application can use that shared structure across many screens. The first screen and subsequent navigation put different demands on it.', 'How much code reaches the first view, and how quickly does a deferred route become usable?'],
  'qwik-city': ['The Qwik team designed Qwik City around Qwik’s resumable components. The server can preserve state in HTML so that the browser loads handlers when needed. That choice makes the first click particularly informative.', 'Does a cold click need another network request, and how does the second click compare?'],
  'tanstack-start': ['TanStack Start builds on Tanner Linsley’s TanStack Router. The React version connects typed routes and data loaders to server functions. Preloading can move work earlier than navigation, so the test must count those requests too.', 'How much data does the app fetch before navigation, including routes the user never opens?'],
  gatsby: ['Kyle Mathews and the Gatsby community built a React framework with a GraphQL data layer. It can collect content from several sources and turn it into a static site. That makes the cost of updating one article as important as building the whole site.', 'Which files change after editing one article, and do unrelated pages keep their cached assets?'],
  fresh: ['The Deno team created Fresh around server-rendered Preact pages. It lets authors mark interactive regions as islands. A largely static guide and an editor full of live controls should expose different costs.', 'How much extra code does the first interactive island add to a documentation page?'],
  hugo: ['The Hugo maintainers use Go templates to transform content into a static site. A single executable handles much of the publishing workflow. A shared navigation menu is a good way to test the cost of a change that reaches every page.', 'How does a one-page edit compare with a menu change across the whole site?'],
  eleventy: ['Zach Leatherman created Eleventy to turn templates and data into static pages without prescribing a client framework. The linked repository now uses the Build Awesome name. The package count here tracks @11ty/eleventy.', 'Does changing shared data rebuild every affected page, and do unrelated pages stay untouched?'],
  zola: ['The Zola community packages a Rust static site generator, Markdown processing and Tera templates into one executable. Its built-in taxonomy and section pages make it a useful test of cross-page dependencies.', 'When an article changes tags, do the old and new tag indexes both update?'],
  express: ['TJ Holowaychuk started Express as a small routing and middleware layer for Node.js. Teams choose much of the surrounding stack themselves. A useful comparison has to give each server the same parsing and error-handling duties.', 'What happens to tail latency when identical input validation runs on every request?'],
  fastify: ['The Fastify team built a Node.js server framework around encapsulated plugins and schema-based validation and serialization. Preparing a schema has a startup cost that can be spread over many responses.', 'How different are the first response and sustained throughput with the same JSON schema?'],
  hono: ['Yusuke Wada created Hono around the web platform’s Request and Response APIs. It can run in several JavaScript environments. Keeping the runtime fixed helps separate routing costs from the host’s HTTP implementation.', 'On the same runtime, what does a parameterized route add to a plain JSON response?'],
  elysia: ['The Elysia team designed a TypeScript server framework with a focus on Bun, typed handlers and request schemas. A comparison should identify the adapter and runtime because the network stack can change with them.', 'How much does validating a request change latency on the same Bun release?'],
  axum: ['The Tokio project built axum around asynchronous Rust, Hyper and Tower. Handlers extract typed values from a request, and Tower layers provide middleware. This makes it possible to examine the cost of a specific layer.', 'How does latency change when a request must parse and validate a JSON body?'],
  'actix-web': ['The Actix community maintains this Rust web framework around asynchronous handlers and a worker-based HTTP server. Worker settings affect how much work the server can keep in flight, so they belong alongside the measurements.', 'How many valid responses can the server deliver with the same worker count and latency target?'],
  gin: ['The Gin team built a Go HTTP framework on net/http with route parameters, middleware and request binding. A comparison with the standard library can isolate what that extra routing layer costs.', 'How does a nested route with parameters compare to the same handler in net/http?'],
  'go-net-http': ['The Go team ships net/http in the standard library. Its server and request multiplexer are enough to implement the baseline service. The repository covers the entire Go language and toolchain.', 'How much CPU time does each valid response take with keep-alive connections enabled?'],
  opon: ['KrateJS develops Opon in Rust to run JavaScript and TypeScript from the command line or inside Rust programs. Krate uses it for JavaScript plugins. Starting a command and executing repeated work in an embedded engine are different costs.', 'How much of the first result comes from process startup, and what changes with the JIT disabled?'],
  v8: ['Google’s V8 project powers JavaScript and WebAssembly in Chrome and Node.js. Its compiler can optimize frequently executed code as it learns about the workload. A short command can finish before that work pays off.', 'How many batches does it take to reach a stable execution time?'],
  javascriptcore: ['The WebKit project maintains JavaScriptCore, the JavaScript engine used by Safari. It combines an interpreter with optimizing compilation tiers. Testing the standalone engine isolates script execution from WebKit layout and painting.', 'How do cold execution and steady batches differ on the same hardware?'],
  spidermonkey: ['Mozilla develops SpiderMonkey as the JavaScript and WebAssembly engine in Firefox. Its standalone shell lets a test exercise parsing, compilation and garbage collection outside the browser interface.', 'How does a burst of short-lived allocations affect the slowest batches?'],
  quickjs: ['Fabrice Bellard and Charlie Gordon created QuickJS as a compact, embeddable JavaScript engine written in C. It executes bytecode and uses reference counting with cycle removal. Startup and memory use matter for small host applications.', 'How much memory does a fresh context need before it runs its first script?'],
  'quickjs-ng': ['QuickJS-NG is a community-maintained fork of QuickJS. It keeps the small embeddable C design while evolving language support and host integration independently. Shared ancestry makes matched source and build settings particularly useful.', 'Which features pass the same correctness suite before comparing time and memory?'],
  boa: ['The Boa project implements a JavaScript engine in Rust. A Rust application can embed it directly and supply functions to scripts. The cost of creating a context and crossing the host boundary matters for plugin use.', 'How much time does repeated communication between a script and its Rust host add?'],
  hermes: ['Meta designed Hermes for React Native, with an emphasis on startup and memory on mobile devices. It can compile scripts to bytecode ahead of time. That build step needs to be reported separately from launch.', 'How do source execution and precompiled bytecode change launch time and shipped size?'],
  jerryscript: ['JerryScript began at Samsung as a JavaScript engine for devices with tight memory budgets. Its C implementation is intended for embedding. A workload that fits comfortably on a desktop may be impractical on a microcontroller.', 'What is the smallest heap that completes the same script correctly?'],
  'node-js': ['Ryan Dahl created Node.js around V8 and an event-driven approach to I/O. Today the Node.js project maintains the runtime and its operating-system APIs. Filesystem jobs test a different part of that system than pure computation.', 'How much does loading the module graph add to a fresh process compared with a repeated job?'],
  bun: ['Jarred Sumner and the Bun team built a JavaScript runtime around JavaScriptCore, with a package manager, bundler and test runner in the same toolkit. The runtime comparison uses an equivalent program and excludes installation.', 'How much time passes from launching the CLI to writing the verified output file?'],
  deno: ['Ryan Dahl and the Deno team built a V8-based JavaScript and TypeScript runtime with explicit access permissions and web-standard APIs. A fair file-processing test declares exactly which directories each program needs.', 'How does a fresh module cache affect the first job, and are disallowed reads rejected?'],
  'krate-native-cpu': ['KrateJS’s experimental native renderer lays out HTML and CSS in Rust and runs page scripts with QuickJS. The CPU path draws into a native window. Its coverage of browser APIs depends on what the renderer implements.', 'Does scrolling a long document preserve text, selection and keyboard focus while the CPU draws each frame?'],
  'krate-native-gpui': ['This experimental KrateJS backend uses GPUI to present the native renderer’s output. Layout and rasterization still run on the CPU. Comparing it with the CPU window on the same Windows machine isolates the presentation step.', 'Does the window actually use GPUI, and does it reduce missed frames without falling back?'],
  'krate-webview': ['KrateJS’s WebView shell displays the app using the platform’s web engine. That can mean WebKitGTK on Linux, WKWebView on macOS or WebView2 on Windows. The engine version and its helper processes are part of the result.', 'How much memory do the shell and its WebView processes retain after the editor closes a document?'],
  electron: ['GitHub created Electron to build desktop software with web technologies. It distributes Chromium and Node.js with the application. A consistent browser version comes with packaging and process costs that the test should include.', 'How large is the installed app, and how much memory do all of its processes use after launch?'],
  tauri: ['The Tauri project pairs a Rust application core with a frontend running in the operating system’s WebView. Commands carry data between the two. A small app bundle can still depend on a substantial shared browser runtime.', 'How long does it take to transfer, display and save a large document across the command boundary?'],
  wails: ['Lea Anthony created Wails to connect a Go application with a web frontend in a system WebView. Generated bindings let JavaScript call Go methods. A document editor exercises the cost of that interaction repeatedly.', 'How much does saving a document through the Go bindings delay the next visible update?'],
  flutter: ['Google’s Flutter team uses Dart and a widget system that draws its own interface. The engine handles rendering across supported platforms. Text layout and redraw behaviour are particularly visible in a scrolling editor.', 'Does scrolling through long, wrapped text meet the frame deadline on a fixed display?'],
  slint: ['The Slint team designed a declarative UI language and toolkit for embedded devices and desktops. Compiled components connect to application code in languages such as Rust and C++. Different renderers can change the resource budget.', 'How does the chosen renderer affect memory and frame pacing for the same list?'],
  qt: ['The Qt Company and the Qt community maintain a cross-platform C++ toolkit with several approaches to UI. A Qt Widgets application and a Qt Quick scene take different rendering paths, so the implementation must be identified.', 'For one fixed toolkit and renderer, how long does opening a large document block input?'],
  avalonia: ['The Avalonia team builds a .NET UI framework with XAML, data binding and its own cross-platform rendering layer. A large editor view can exercise both the managed runtime and the graphics backend.', 'How does list virtualization affect peak memory and keyboard latency as more rows are loaded?'],
  'react-native-windows': ['Microsoft brings React Native to Windows, connecting React application code to Windows UI capabilities. Component updates and native work both contribute to what the user sees after a key press.', 'How long does a keystroke take to reach the screen while the document list is updating?']
};

const upcomingTests = {
  web:['Web application pilot','Run the same documentation site, store, dashboard, inventory, server and notebook. Check visual and interaction parity before comparing loading, responsiveness, memory and delivery.','Cold and repeat readiness','Peak browser memory'],
  tooling:['Build and update','Build a documentation site, edit a single guide and then change a shared template. Verify pages and links after each edit. The initial packaging check uses 1,000 pre-generated guides.','Clean and warm builds','Peak compiler memory'],
  server:['HTTP service','Send identical requests from a separate load generator. Check response bodies and error handling before comparing latency at the same request rate.','Tail latency and throughput','Resident memory under load'],
  engine:['JavaScript execution','Run portable JavaScript with identical inputs and verified outputs. Separate compilation, first execution and warmed batches.','First result and warm batches','Heap and process memory'],
  runtime:['Command-line workload','Load the same module graph, transform local files and verify output and error handling. Separate process launch from repeated jobs.','Launch and job duration','Peak process memory'],
  native:['Desktop editor','Open a 10,000-record document, scroll, edit, save and reopen it. Confirm the active renderer and include helper processes. Display latency requires physical hardware.','Launch and key-to-paint time','Whole application memory']
};
const testRuns={
  tooling:[['astro','next-js','nuxt','krate','sveltekit'],52816777969,'Static packaging passed. Clean, warm and edited builds preserved the expected guide pages. Template generation and hot reload still need separate tests.'],
  runtime:[['node-js','opon','deno','bun'],52820352687,'The CLI returned the expected output for launch, JSON, search and sorting. File access and module loading still need their own comparison.'],
  server:[['express','fastify','hono'],52820590638,'The HTTP check verified the content of every JSON response and rejected invalid record IDs. Independent load generation is still planned.'],
  engine:[['opon'],52815147891,'The default and interpreter-only modes produced the expected answer in the CLI check. Standalone engine timing is still planned.'],
  native:[['krate-native-cpu','krate-webview'],52815147891,'The Linux fixture confirmed the requested backend on a virtual display. The physical editor study is still planned.']
};
const sharedScope={
  'vite-react':'These figures cover Vite across all UI libraries.',
  krate:'GitHub counts cover the full Krate repository. npm counts cover @krate/core.',
  'go-net-http':'GitHub counts cover all of Go.',
  javascriptcore:'GitHub counts cover WebKit as a whole.',
  spidermonkey:'GitHub counts cover Firefox as a whole.',
  v8:'GitHub counts are for the V8 mirror.',
  'qwik-city':'GitHub counts cover the Qwik repository.',
  'tanstack-start':'GitHub counts cover TanStack Router and Start. Downloads cover the React edition of Start.',
  eleventy:'GitHub counts cover the Build Awesome repository.',
  qt:'GitHub counts cover the Qt Base mirror.',
  tauri:'Downloads track the JavaScript API package. A Rust-only app can use Tauri without installing it.'
};
function scopeNote(e){
  return e.repo==='kratejs/krate'&&e.id!=='krate'?'Stars and forks cover the entire Krate repository. The project does not report adoption by renderer.':sharedScope[e.id]||'';
}
function runFor(e,track){
  if(track==='server'&&['gin','go-net-http','axum','actix-web'].includes(e.id))
    return [[e.id],52822495526,'The Linux test verified JSON responses and invalid record handling. Each Go process used one logical processor and each Rust server used one request worker. A separate client machine would help establish capacity.'];
  const run=testRuns[track];
  return run?.[0].includes(e.id)?run:null;
}
function statusFor(e,track){
  if((track==='web'||track==='all')&&Object.hasOwn(pilotVersions,e.id))return 'Web pilot';
  if((track==='all'?e.tabs:[track]).some(t=>runFor(e,t)))return 'Check passed';
  if(e.id==='krate-native-gpui')return 'Needs Windows';
  return 'Planned';
}
function diagnosticBlock(e){
  const data=diagnosticReadings[sheet+'/'+e.id];
  if(!data)return '';
  return '<div class="diagnostic-block"><a class="text" href="https://github.com/kratejs/index/blob/main/results/diagnostics/ecosystem/'+esc(data.source)+'.json">Recorded diagnostics '+icon('external')+'</a>'+
    '<dl>'+data.facts.map(([key,val])=>'<div><dt>'+esc(key)+'</dt><dd>'+esc(val)+'</dd></div>').join('')+'</dl><p>'+esc(data.note)+'</p></div>';
}
function planFor(e){
  const [title,summary,speed,memory]=upcomingTests[sheet];
  const run=runFor(e,sheet);
  const link=run?' <a href="https://github.com/kratejs/index/actions/runs/'+run[1]+'">View check '+icon('external')+'</a>':'';
  const text=run?run[2]:e.id==='krate-native-gpui'?'This preview needs a physical Windows x64 machine with the GPUI backend enabled.':'No comparable results have been published for this workload.';
  return '<div class="profile-status"><span>'+esc(statusFor(e,sheet))+' · Unscored'+link+'</span></div>'+
    '<div class="score-strip unmeasured">'+[['index','Index','Awaiting a matched study'],['speed','Speed',speed],['memory','Memory',memory]].map(([k,name,desc])=>
      '<div><h3>'+icon(k)+name+'</h3><strong aria-label="Unscored">—</strong><p>'+esc(desc)+'</p></div>').join('')+'</div>'+
    '<section class="trial-plan"><h2>'+esc(title)+'</h2><p>'+esc(text)+'</p>'+diagnosticBlock(e)+'<p>'+esc(summary)+'</p>'+
    (productNotes[e.id]?'<p class="question">'+esc(productNotes[e.id][1])+'</p>':'')+'</section>';
}

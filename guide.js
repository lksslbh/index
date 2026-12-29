'use strict';
// Each instruction follows its gate or check in the versioned workload specification.
const procedures={
 web:[
  'Count the 100 unique records and compare each detail page with the fixture.',
  'Add two items, change quantity, remove one and reopen the cart. Verify items and totals.',
  'Open a product URL in a fresh tab and match the product without prior navigation.',
  'Compare each route’s title and description with the expected metadata.',
  'Check that each canonical link resolves to its single expected product URL.',
  'Apply two filters, go back and forward and compare the URL and visible records at each step.',
  'Filter to zero matches, check the empty message, clear the filter and recover all records.',
  'Reload a filtered URL and compare the list with the pre-reload state.',
  'Open a detail page and go back. Confirm selection and scroll position are restored.',
  'Change a product in the fixture and refresh. Check the new value after the defined cache expiry.',
  'Repeat the same navigation sequence ten times. Confirm one action per click and stable item counts.',
  'Complete the cart flow with Tab, Enter, Space and Escape. Check visible focus and no traps.',
  'Inspect accessible names for every filter, quantity input and cart action against the label manifest.',
  'Zoom to 200% and complete checkout up to the final confirmation without clipped controls.',
  'Repeat at 320 CSS pixels. Require all actions to remain reachable without horizontal page scrolling.'
 ],
 tooling:[
  'Match all 1,000 output routes and their content digests to the build manifest.',
  'Save a unique edit and wait for the exact revision in the browser. Reject stale content.',
  'Follow the declared navigation graph and require every destination to render the expected page.',
  'Parse generated titles and metadata and compare with the fixture for every route.',
  'Resolve local links and fragments against the output tree and report missing targets.',
  'Change one asset and compare the new hash and all referencing paths with the manifest.',
  'Edit one page. Compare normalized digests for all unaffected routes.',
  'Introduce a syntax error and repair it. Require the dev process to serve the corrected result.',
  'Save ten numbered changes in rapid succession and verify only the last revision remains visible.',
  'Stop and restart the dev process. Compare all routes to the last successful build.',
  'Change a shared partial and verify every dependent route updates without a manual purge.',
  'Insert an invalid token at a known location. Match the diagnostic file and line.',
  'Require the diagnostic to identify the invalid construct and affected source.',
  'Rename a source, update references and verify the new path works and the stale output disappears.',
  'Repeat the build and edit in a directory containing spaces and compare output digests.'
 ],
 server:[
  'Replay the frozen request corpus. Compare response bodies or decoded stream chunks to the oracle.',
  'Interleave clients with distinct marker values. Verify no response contains another client’s marker.',
  'Reconcile every scheduled request with a valid response, explicit error or recorded timeout.',
  'Compare required content type and caching headers against the route contract.',
  'Exercise success, missing route and invalid input cases and compare HTTP status codes.',
  'Check the sequence numbers of emitted records or streamed chunks for gaps and reordering.',
  'Round-trip the multilingual fixture and compare the decoded text exactly.',
  'Disconnect a slow client and verify the handler and its resources finish inside the fixed grace period.',
  'Reconnect after a forced disconnect and verify the next full response.',
  'Replay a fixed burst. Check the error and latency budgets again during the recovery window.',
  'Repeat the steady load after cooldown and match the accepted response counts and error budget.',
  'Send invalid input. Require the documented field-level error without private diagnostics.',
  'Use an unsupported HTTP method and compare the status and allowed methods with the contract.',
  'Trigger a controlled handler error and correlate the response identifier with the private log.',
  'Vary the Accept header and verify the negotiated representation or declared rejection.'
 ],
 engine:[
  'Compare every batch checksum with the independent reference digest.',
  'Parse and execute the required language fixture. Reject unsupported mandatory syntax.',
  'Compare the intermediate values as well as final output. Reject any incorrect computation.',
  'Check NaN, signed zero, infinities and rounding against the numeric oracle.',
  'Verify surrogate pairs, combining marks and code point iteration against expected sequences.',
  'Throw through nested handlers. Compare the error type and finalization order.',
  'Run a fixed promise chain and match the order of callbacks and rejections.',
  'Repeat the same seeded program in a fresh process and compare every output.',
  'Destroy each context and check the host counters for outstanding handles.',
  'Start a new engine instance and verify no previous globals survive.',
  'Release the working set and sample memory after the fixed idle period against the frozen budget.',
  'Run the module manifest with live bindings and a cycle. Verify exports and evaluation order.',
  'Run the regular expression corpus. Compare match indices, captures and flags.',
  'Pin locale and time zone and match the required formatting cases with the reference data version.',
  'Exercise the selected date and time cases including a daylight saving transition. Compare instants.'
 ],
 runtime:[
  'Load the full module graph in the declared mode. Verify all expected exports.',
  'Compare each output file digest with the reference after processing the same input set.',
  'Use an isolated fixture. Check that only declared input and output paths are touched.',
  'Log module initializers and compare their order and invocation count.',
  'Run the resolved and rejected promise cases and verify completion order.',
  'Read and rewrite the UTF-8 corpus with split character boundaries. Verify byte equality.',
  'Schedule, cancel and reschedule timers. Verify order and bounds using the frozen tolerance.',
  'Cancel a running job. Confirm that partial output is discarded and completion is reported.',
  'Inject one transient read failure, retry and verify exactly one committed output.',
  'Close the job and inspect open descriptors, handles and temporary files against baseline.',
  'Start the runtime repeatedly from a clean directory. Compare outputs for each launch.',
  'Trigger a known error and verify the diagnostic identifies the source file.',
  'Compare the reported line with the fault’s location in the original source.',
  'Install the pinned dependency fixture and run its import and API checks.',
  'Check successful, failed and cancelled exits against the declared exit code contract.'
 ],
 native:[
  'Save an edited note, quit, reopen and compare its exact content and selection with the fixture.',
  'Record the live rendering backend from runtime diagnostics. Reject silent fallback.',
  'Exercise save, cancel and close with unsaved changes. Compare the final file with expected bytes.',
  'Insert, select and delete multicodepoint characters. Verify text and cursor boundaries.',
  'Open and close a modal. Require focus to return to the invoking control.',
  'Send the fixture through the host bridge and compare the reply and request ID.',
  'Traverse the list to its end. Verify 10,000 logical rows, first and last identifiers and no gaps.',
  'Quit and confirm that all private child processes and file handles close within the grace period.',
  'Open and close the editor repeatedly. Verify one window, one callback and stable state per action.',
  'Cancel the file dialog and verify editing can resume without file changes.',
  'Replay all 660 scheduled scroll steps. Compare the final offset and visible row with the oracle.',
  'Complete the editor, list and save flow using only keyboard navigation and shortcuts.',
  'Compare accessible roles, names and values for the editor, buttons and list against the fixture.',
  'Enable the platform contrast setting. Check text, selection and focus indicators in both states.',
  'Change display scale during editing. Verify hit testing, caret position and content after relayout.'
 ]
};
const decisionNotes={
 web:'Will visitors see the product quickly and be able to interact with it? Check cold load and slow interactions together. Transfer size affects repeat delivery costs, especially on mobile networks.',
 tooling:'How long does a release take, and how long does every edit interrupt a developer? A fast production build can still have slow feedback during development.',
 server:'Can the service keep requests responsive at your target traffic? Compare tail latency with completed requests, memory and CPU. Throughput at one offered load does not establish capacity.',
 engine:'Is startup or sustained execution the bottleneck? Short scripts pay startup costs repeatedly. Long-lived hosts also need stable throughput and memory after work stops.',
 runtime:'Separate first output from the slowest recurring jobs. Compare CPU per job and peak resident memory before estimating worker density.',
 native:'Will the application launch quickly, type smoothly and coexist with other apps? Inspect startup and key-to-paint time together with idle memory and installation size.'
};
const explain={
 speed:'All timing and throughput measurements for this workload are converted to points and averaged. Faster responses and higher verified throughput earn more points.',
 memory:'The mean of the normalized median and peak resident memory readings, plus idle memory where measured. A higher score means less memory used.',
 resources:'The normalized cost of the remaining workload inputs, such as transfer size, CPU time or installed size. Memory is scored separately.',
 index:'Combines test pass rate, maintenance, Speed, Memory and any other scored resource measurements for one workload. A high total can hide a missed latency or memory target. Check those limits separately.',
 functionality:'Each check group counts equally. A score below 100 means some behaviours failed in at least one run. Required failures exclude a tool from rankings.',
 quality:'Share of 24 maintenance changes that pass all four checks. Open a tool to see failed changes. This measures the submitted implementation under a fixed change budget.',
 median_rss_mib:'Typical resident memory during active work. Compare this with peak memory to see how much extra headroom a busy process may need.',
 peak_rss_mib:'The highest sampled resident memory in each run, summarized across runs. Use it to investigate memory pressure. Brief spikes between samples may be missed.',
 idle_rss_mib:'Resident memory after the engine stops working. High idle use can matter when several contexts stay open.',
 idle_tree_mib:'Resident memory across the app and its private children after six idle seconds. This matters for apps left open all day.',
 cold_lcp_ms:'Time until the largest visible content appears with an empty cache. It measures the initial visit, before any benefit from repeat navigation.',
 interaction_p95_ms:'Time from input to the next paint at the 95th percentile. Slow responses here show up as occasional pauses even when most actions feel fast.',
 loaded_js_kib:'Downloaded JavaScript recompressed at the same gzip level. This isolates script weight from network settings. Compare it with actual loading and interaction times.',
 total_transfer_kib:'Bytes delivered for a fresh visit, including assets. Multiply by expected cold visits for a first estimate of bandwidth demand.',
 cold_build_ms:'Time for a production build with empty caches. Longer builds increase waiting time in clean deployments.',
 visible_edit_p95_ms:'Time from a saved edit to the matching browser update. The slow end of the distribution captures interruptions during repeated edits.',
 output_kib:'Total emitted files excluding source maps. This affects deployment storage and upload time. Each visitor may download only part of it.',
 request_p95_ms:'Elapsed request time including queueing. At least 95% of observed requests finish at or below this value.',
 valid_rps:'Verified successful responses per second under the same offered load. Errors never count as successful work.',
 cpu_ms_per_response:'Total server CPU time divided by valid responses. Use it to compare compute demand at the same request mix.',
 first_result_ms:'Time to compile and produce the first verified output in a fresh engine. Important for short scripts and frequently created contexts.',
 steady_batch_ms:'Time per verified batch after warm-up. Useful for long-lived jobs where startup is paid only once.',
 startup_ms:'Time from process launch to first verified output or visible content. It includes initialization on the critical path.',
 job_p95_ms:'Time by which 95% of recurring jobs complete after warm-up. Use it to check a job deadline.',
 cpu_ms_per_job:'Processor time consumed per job across the process tree. This can exceed wall time when several cores work in parallel.',
 installed_mib:'Installed app files including private dependencies. Shared operating system runtimes are reported separately.',
 input_p95_ms:'Time from key input to a visible edit for the 95th percentile event. Slow values can make typing feel uneven.'
};
const currentPage=['methodology','metrics','news'].includes(params.get('page'))?params.get('page'):null;
const guideLink=(page,anchor='')=>'?page='+page+(anchor?'#'+anchor:'');
const isGuide=!!currentPage;
const variants={
  extend:['Optional input','New output field','Filter records','Alternate ordering','Configurable limit','Second output format'],
  repair:['Empty input','Inclusive boundary','Duplicate records','Unicode handling','Out-of-order completion','Interrupted operation'],
  upgrade:['Renamed API','Changed return type','New configuration schema','Replaced import path','Changed default','Deprecated feature removal'],
  refactor:['Extract validation','Consolidate duplicate logic','Isolate I/O','Separate configuration','Replace shared mutable state','Split a coupled module']
};
function guideSection(id,title,body){
  return '<section class="chapter" id="'+id+'"><h2>'+esc(title)+'</h2>'+body+'</section>';
}
function protocol(key){
  const p=db.profiles[key];
  let i=0;
  const groups={required:p.required,...p.checks};
  const checks=Object.entries(groups).map(([name,checks])=>'<details><summary>'+(name==='required'?'Required checks':nice(name))+' · '+checks.length+'</summary><dl>'+
    checks.map(id=>'<div><dt>'+esc(nice(id.replaceAll('-',' ')))+'</dt><dd>'+esc(procedures[key][i++])+'</dd></div>').join('')+'</dl></details>').join('');
  const measures=Object.values(p.metrics).flat().map(m=>{
    const [name,u]=metricNames[m.name];
    return '<div><strong>'+name+'</strong><p>'+explain[m.name]+'</p><small>'+m.best+' '+u+' scores 100 · '+m.worst+' '+u+' scores 0</small></div>';
  }).join('');
  return guideSection(key,titles[key],'<p class="decision">'+decisionNotes[key]+'</p><h3>Run the workload</h3><p>'+esc(p.protocol)+'</p><h3>Verify the result</h3>'+checks+
    '<h3>Measure and score</h3><p>'+Object.entries(p.weights).map(([k,w])=>scoreNames[k]+' '+w+'%').join(' · ')+'</p><div class="measure-grid">'+measures+'</div><a class="text" href="?sheet='+key+'">Explore '+titles[key].toLowerCase()+' '+icon('arrow')+'</a>');
}
function methodology(){
  const setup=guideSection('design','Design a fair comparison',`
    <p>Compare a specific job on one platform at a time. Use the same fixture, expected outputs, user actions and accessibility requirements. Compare equivalent delivery modes and give each implementation the same tuning time. Separate preview builds and diagnostic runs from release builds.</p>
    <ol><li><b>Freeze the environment.</b> Record hardware, power mode, OS, browser, runtime, compiler flags, exact versions, binary hashes, CPU and memory limits, network and cache state. Pin the seed, input files and permitted adapters.</li>
    <li><b>Set the rules first.</b> Define the oracle for every check, execution boundaries, warm-up, timeout, recovery window, tolerances, exclusions and stopping rule before collecting data. Use a separate pilot to size the study. Have another reviewer check equivalence.</li>
    <li><b>Rotate execution order.</b> Schedule at least six matched blocks in multiples of the tool count. Each block runs every entrant once. Shuffle cycles with a fixed seed and rotate starting positions. Reset state and allow the same cooldown between runs.</li>
    <li><b>Record evidence.</b> Use monotonic clocks. Keep raw samples, failed attempts, exact commands, logs and fixture revisions. Time verified completion. For p95, sort the observations and take position ⌈0.95 × n⌉. For even counts, average the two middle observations for the median.</li></ol>
    <p>Each workload below defines three mandatory checks and twelve scored checks. Run them in each block. Open any check group for its procedure. The protocols describe planned measurements. A sample chart is illustrative only.</p>`);
  const quality=guideSection('maintenance','Code quality and maintenance',`
    <p>How often can someone change this implementation safely? This experimental test covers the code submitted for the workload. It cannot establish the quality of every application built with the framework.</p>
    <h3>Freeze 24 equivalent changes</h3><p>Prepare six held-out cases for each family below. Define the target behaviour, reference answer, tests, fault and time budget before showing the task to any participant. Use the same cases across entrants. If the task is inapplicable to a stack, leave the comparison unscored.</p>
    <ol><li><b>Add a feature.</b> Extend a public input, output or user action while preserving the previous contract.</li>
    <li><b>Fix a defect.</b> Reproduce a seeded boundary failure, add a regression test and repair the behaviour.</li>
    <li><b>Upgrade a dependency.</b> Move from a pinned dependency or interface to the specified replacement. Repeat the original workload and verify compatibility.</li>
    <li><b>Refactor a module.</b> Change the prescribed internal boundary while keeping the public contract and data unchanged. Verify the structural requirement independently.</li></ol>
    <details><summary>All 24 maintenance cases</summary><dl>${Object.entries(variants).map(([family,tests])=>'<div><dt>'+tasks[family]+'</dt><dd>'+tests.join(' · ')+'</dd></div>').join('')}</dl></details>
    <h3>Run each change from a clean baseline</h3>
    <p>Balance implementer experience and randomize task order. Keep human and agent studies separate. For agents, pin the model, reasoning setting, tools, context and retry budget. Reset the checkout and context before each task. Keep elapsed time, the diff and test logs. An independent reviewer verifies each case against the frozen contract and records a public evidence reference.</p>
    <p>Count a change only if it meets the deadline and passes all four gates. Run the hidden acceptance tests, rerun the original suite, introduce the specified fault and confirm the new test detects it, then remove the fault and rebuild and retest from a clean checkout. A timeout fails acceptance. Missing evidence leaves the score unpublished.</p>
    <div class="equation">Code quality = successful changes ÷ 24 × 100%</div>
    <p>For example, 18 successful changes out of 24 give 75%. Report each family and its failures. One case moves this small sample by about 4.2 percentage points. Avoid interpreting small gaps as meaningful differences. This contributes 20% of the Index.</p>`);
  const memory=guideSection('memory','Memory sampling',`
    <p>Sample summed process-tree resident memory every 10 ms during active work. Measure an isolated browser for web, the build process and children for tooling, the server and sidecars during replay, the engine host during batches, the runtime during jobs and the desktop app during interaction.</p>
    <p>Keep the platform, shared-page accounting and observation window identical. Record the median and maximum of each block, then report the median across blocks for each statistic. Peak means sampled peak and may miss short spikes. Measure idle usage separately after the specified pause. One MiB equals 1,048,576 bytes. Process totals can count shared pages twice.</p>`);
  const scoring=guideSection('scoring','Scores and uncertainty',`
    <p>One failed required check in any block makes a tool ineligible. Missing results stay empty. Keep crashes and timeouts in the report. When infrastructure fails, document it and rerun the whole block under the original retry policy.</p>
    <div class="equation">${formula}</div>
    <p>The three headline scores always run from 0 to 100, with higher values preferred. The Index includes every scored input in the selected workload. Repository statistics and optional catalogue fields are context only.</p>
    <div class="equation">Points = 100 × (reading − worst) ÷ (best − worst)</div>
    <p>Use the fixed anchors shown above for each reading and clamp points to 0–100. This puts milliseconds, requests per second and MiB on a comparable scale. Normalize before averaging.</p>
    <ul><li><b>Speed</b> averages every speed reading in the workload equally, including verified throughput on servers.</li>
    <li><b>Memory</b> averages active median and peak RSS plus idle RSS for desktop and JS engines. Lower memory use earns more points.</li>
    <li><b>Index</b> weights tests at 20%, successful maintenance tasks at 20%, Speed at 30% and Memory at 15%. The remaining 15% averages the other resource measurements. JavaScript engines have no other resource group, so Memory gets the full 30%.</li></ul>
    <p>For example, a web implementation with 90 for tests, 75 for maintenance, 80 for Speed, 70 for Memory and 60 for transfer size scores 76.5. Average the three test groups equally. Hold maintenance fixed across blocks, combine the components per block and average the block scores. Raw charts report medians separately. Missing inputs cannot earn a complete score.</p>
    <p>The intervals capture block variation only, with the maintenance suite held fixed. Compare paired block differences, resampling complete pairs 2,000 times with the frozen seed. Report the 2.5th and 97.5th percentiles. An interval entirely inside ±2 points is a practical tie. An interval entirely beyond either margin indicates a direction. Otherwise the comparison is unresolved. Small samples and multiple comparisons limit inference. Check equal weights and repeat on held-out cases.</p>`);
  const disclosure=guideSection('evidence','Evidence and limitations',`
    <p>Lukas, a Krate contributor, maintains this personal index. Krate is one of the candidates. Publish the exact version, environment, protocol digest, evidence, exclusions and reviewer for each study. The offline tools prepare schedules and score observations. Separate adapters must collect the measurements.</p>
    <p>Use measured latency and memory to screen a stack against a requirement. Before adoption, verify deployment support, hiring, migration effort, maintenance history, licence obligations and total operating cost with your team. The score does not estimate those costs.</p>
    <a class="text" href="?page=metrics">Browse metric definitions ${icon('arrow')}</a>`);
  return setup+Object.keys(sheets).filter(k=>k!=='all').map(protocol).join('')+memory+quality+scoring+disclosure;
}
function renderGuide(){
  const method=currentPage==='methodology',title=method?'Methodology':'Metrics';
  const main=document.querySelector('main'),footer=main.querySelector('footer');
  main.id='guide';
  document.title=title+' | Web Analysis';
  $(method?'method':'dictionary').setAttribute('aria-current','page');
  main.innerHTML='<div class="guide-title"><a class="text" href="./">Web Analysis</a> / '+title+'<h1>'+title+'</h1><p>'+
    (method?'How we compare six workloads, check correctness and interpret the results.':'Search the measurement catalogue by unit, name or definition. Only the checks and readings specified in a workload contribute to its Index.')+'</p></div>'+
    (method?'<div class="reading" id="reading">'+methodology()+'</div>':
    '<div class="finder"><label class="search">'+icon('search')+'<input id="lookup" type="search" aria-label="Search metrics" placeholder="Search metrics, units or definitions"></label><select id="scope" aria-label="Workload">'+Object.entries({all:'All workloads',...titles}).map(([k,v])=>'<option value="'+k+'">'+(k==='all'?'All workloads':v)+'</option>').join('')+'</select><span id="total" role="status"></span></div><div id="reading" class="reading"></div>');
  main.append(footer);
  if(method)buildContents($('reading'),'.chapter');
  else{
    $('lookup').value=params.get('q')||'';
    $('scope').value=Object.hasOwn(sheets,params.get('sheet'))?sheet:'all';
    function redraw(update){
      const q=$('lookup').value.trim().toLowerCase(),scope=$('scope').value;
      let count=0;
      const metrics=Object.entries(db.catalog).map(([category,group],i)=>{
        if(scope!=='all'&&!group.tracks.includes('*')&&!group.tracks.includes(scope))return '';
        const rows=Object.entries(group.fields).filter(([name,[u,def]])=>q.split(/\s+/).every(term=>[category,name,nice(name),u,def].join(' ').toLowerCase().includes(term)));
        count+=rows.length;
        return rows.length?guideSection('group-'+i,category,'<dl>'+rows.map(([name,[u,def]])=>'<div><dt>'+esc(nice(name))+' <small>'+esc(u)+'</small></dt><dd>'+esc(def)+'</dd></div>').join('')+'</dl>'):'';
      }).join('');
      $('total').textContent=count+' catalogue fields';
      const keys=scope==='all'?Object.keys(explain):['index',...Object.keys(db.profiles[scope].weights),...Object.values(db.profiles[scope].metrics).flat().map(m=>m.name)];
      const shown=keys.filter(k=>q.split(/\s+/).every(term=>[metricLabel(k),k,unit(k),explain[k]].join(' ').toLowerCase().includes(term)));
      const featured=shown.length?guideSection('chart-metrics','Chart metrics','<dl>'+shown.map(k=>'<div><dt>'+metricLabel(k)+' <small>'+unit(k)+'</small></dt><dd>'+explain[k]+' <b>'+direction(k)+'.</b></dd></div>').join('')+'</dl>'):'';
      $('reading').innerHTML=featured+metrics||'<p>No metrics match. Try another term or workload.</p>';
      buildContents($('reading'),'.chapter');
      if(update&&location.protocol!=='file:'){
        const query=new URLSearchParams({page:'metrics'});
        if(scope!=='all')query.set('sheet',scope);
        if(q)query.set('q',q);
        history.replaceState(null,'','?'+query);
      }
    }
    $('lookup').oninput=$('scope').onchange=()=>redraw(true);
    redraw(false);
  }
  if(location.hash)$(location.hash.slice(1))?.scrollIntoView();
}

// Shared navigation for the reference pages and long chart grids.
let trackSection=()=>{};
function buildContents(panel,selector){
  const items=[...panel.querySelectorAll(selector)];
  trackSection=()=>{};
  panel.parentElement.querySelector(':scope > .contents')?.remove();
  if(!items.length)return;
  const nav=document.createElement('nav');
  nav.className='contents';
  nav.setAttribute('aria-label','On this page');
  const links=items.map((item,i)=>{
    const label=item.querySelector('h2,h3').textContent;
    if(!item.id)item.id='chart-'+label.toLowerCase().replace(/[^a-z0-9]+/g,'-');
    return '<a href="#'+item.id+'">'+esc(label)+'</a>';
  });
  nav.innerHTML='<strong>On this page</strong>'+links.join('')+'<select aria-label="Jump to section">'+items.map(item=>'<option value="'+item.id+'">'+esc(item.querySelector('h2,h3').textContent)+'</option>').join('')+'</select>';
  panel.before(nav);
  const select=nav.querySelector('select');
  select.onchange=()=>{location.hash=select.value};
  let active;
  trackSection=()=>{
    const candidate=items.filter(item=>item.getBoundingClientRect().top<innerHeight*.35).pop()||items[0];
    const named=items.find(item=>'#'+item.id===location.hash);
    const sameRow=named&&Math.abs(named.getBoundingClientRect().top-candidate.getBoundingClientRect().top)<4;
    const current=sameRow?named:candidate;
    if(active===current)return;
    active=current;
    nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const a=nav.querySelector('a[href="#'+current.id+'"]');
    a.setAttribute('aria-current','location');
    select.value=current.id;
    if(a.offsetTop<nav.scrollTop||a.offsetTop+a.offsetHeight>nav.scrollTop+nav.clientHeight)nav.scrollTop=a.offsetTop-70;
  };
  trackSection();
}
for(const event of ['scroll','resize','hashchange'])window.addEventListener(event,()=>trackSection(),{passive:true});
// Illustrative budgets in ms and MiB. Keep these independent of scores and sample ranks.
const budgets={
  web:     {time:2500,fast:1800,ram:640,lean:384,label:'Fast page loads'},
  tooling: {time:30000,fast:10000,ram:2048,lean:1024,label:'Fast builds'},
  server:  {time:150,fast:75,ram:384,lean:160,label:'Fast responses'},
  engine:  {time:125,fast:50,ram:160,lean:80,label:'Fast first result'},
  runtime: {time:150,fast:100,ram:256,lean:128,label:'Fast startup'},
  native:  {time:1000,fast:600,ram:512,lean:256,label:'Fast launch'}
};
const requirementState=new Map();
const limitFields=['time-limit','ram-limit','pass-limit'];
function projectPresets(){
  const {time,fast,ram,lean,label}=budgets[sheet];
  return {
    balanced:{label:'Balanced',values:[time,ram,75],hint:'A starting point for projects with time, memory and test requirements.'},
    fast:{label,values:[fast,'',''],hint:'Prioritise '+limitLabel()+'. Memory and test pass rate stay open.'},
    lean:{label:'Low memory',values:['',lean,''],hint:'Limit peak memory for smaller devices or shared machines.'},
    strict:{label:'Strict checks',values:['','',90],hint:'Require at least 90% across the three test groups. Check individual failures before deciding.'}
  };
}
function bindLimits(panel){
  const presets=projectPresets();
  const inputs=limitFields.map($);
  const buttons=panel.querySelectorAll('[data-preset]');
  const customHint='Custom limits. Blank fields are unrestricted.';
  function apply(key,values){
    inputs.forEach((input,i)=>input.value=values[i]);
    for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.preset===key));
    $('preset-hint').textContent=presets[key]?.hint||'Pick a starting point or enter your own limits. Blank fields are unrestricted.';
    matchTools();
  }
  function save(key){
    requirementState.set(sheet,{key,values:inputs.map(input=>input.value)});
  }
  for(const b of buttons)b.onclick=()=>{
    const key=b.dataset.preset;
    apply(key,presets[key].values);
    save(key);
  };
  $('reset-limits').onclick=()=>{
    requirementState.delete(sheet);
    apply(null,['','','']);
  };
  panel.querySelector('.criteria').oninput=()=>{
    for(const b of buttons)b.setAttribute('aria-pressed','false');
    $('preset-hint').textContent=customHint;
    save(null);
    matchTools();
  };
  const saved=requirementState.get(sheet);
  apply(saved?.key,saved?.values||['','','']);
  if(saved && !saved.key)$('preset-hint').textContent=customHint;
}
function limitLabel(){
  const label=metricLabel(speedKeys()[0]);
  return label[0].toLowerCase()+label.slice(1);
}
function limits(){
  return '<section class="budget"><div class="peer-head"><h3>Project requirements</h3>'+sampleTag()+'</div><p>'+decisionNotes[sheet]+'</p>'+
    '<div class="presets" role="group" aria-label="Project presets">'+Object.entries(projectPresets()).map(([key,item])=>
      '<button type="button" data-preset="'+key+'" aria-pressed="false" aria-controls="matches">'+esc(item.label)+'</button>').join('')+
    '</div><p id="preset-hint"></p>'+
    '<div class="criteria"><label>Max '+limitLabel()+' (ms)<input type="number" min="0" step="any" id="time-limit" placeholder="Any"></label>'+
    '<label>Max peak memory (MiB)<input type="number" min="0" step="any" id="ram-limit" placeholder="Any"></label>'+
    '<label>Min tests passed (%)<input type="number" min="0" max="100" step="any" id="pass-limit" placeholder="Any"></label>'+
    '<button class="control" id="reset-limits">Reset</button></div><div role="status" id="matches"></div></section>';
}
function matchTools(){
  const constraints=[['time-limit',speedKeys()[0]],['ram-limit','peak_rss_mib'],['pass-limit','functionality']];
  const group=rankAxis('index');
  const active=constraints.filter(([id])=>$(id).value!=='');
  if(constraints.some(([id])=>!$(id).validity.valid)){
    $('matches').textContent='Use nonnegative values and a pass rate no greater than 100%.';
    return;
  }
  if(!active.length){
    $('matches').textContent='Presets are editable examples. They only filter this list and leave scores unchanged.';
    return;
  }
  const matches=group.filter(e=>active.every(([id,k])=>{
    const v=axisValue(e,k),cut=$(id).valueAsNumber;
    return v!=null&&(higher(k)?v>=cut:v<=cut);
  }));
  $('matches').innerHTML='<b>'+matches.length+' of '+group.length+' match'+(isPreview()?' in this simulation':'')+'</b> · Missing measurements cannot qualify.<div>'+
    matches.map(e=>'<a href="'+profileURL(e)+'">'+logo(e)+esc(e.name)+icon('right')+'</a>').join('')+'</div>';
}
function improveCharts(panel){
  if(!panel.querySelector('.peer-card')){panel.parentElement.querySelector('.contents')?.remove();trackSection=()=>{};return}
  panel.querySelectorAll('.peer-card').forEach((card,i)=>{
    const copy=['Each point represents one tool. Change the axes to explore trade-offs. Hover or focus a point for its values and rank.','Each row uses its own scale. The diamond marks the group median. A lower time or memory reading is better.','Compare this tool’s readings with the median. The line shows the gap, in the units of each measurement.','Choose a metric to sort eligible tools. Identical readings share a rank.'][i];
    if(copy)card.querySelector('.peer-head').insertAdjacentHTML('afterend','<p class="caption">'+copy+'</p>');
  });
  if($('matches'))bindLimits(panel);
  buildContents(panel,'section');
}
function resultSummary(e,k){
  const group=rankAxis(k),values=group.map(t=>axisValue(t,k)),value=axisValue(e,k);
  if(value==null||!group.includes(e))return 'No eligible result for this comparison.';
  const mid=median(values),gap=value-mid;
  const difference=Number(formatted(k,Math.abs(gap)))===0?'matches the median':formatted(k,Math.abs(gap))+' '+(scoreNames[k]?'points':unit(k))+(gap<0?' below':' above')+' the median';
  const what=k==='quality'?passedCount(entry(e))+' of 24 changes passed':metricLabel(k)+' · '+withUnit(k,value);
  return what+'. Rank '+rank(values,value,higher(k))+' of '+group.length+'. This '+(difference.startsWith('matches')?'':'is ')+difference+'. '+direction(k)+'.';
}
const tip=document.createElement('div');
tip.id='result-tip';
tip.setAttribute('role','tooltip');
tip.hidden=true;
document.body.append(tip);
const hideResult=()=>{tip.hidden=true};
function hint(target){
  const item=target.closest('[data-result]');
  if(!item||dialog.open)return hideResult();
  const e=db.tools.find(t=>t.id===item.dataset.result);
  const label=item.dataset.field;
  tip.innerHTML='<strong>'+esc(e.name)+'</strong> '+sampleTag()+'<p>'+esc(resultSummary(e,label))+'</p>'+
    (item.dataset.second?'<p>'+esc(resultSummary(e,item.dataset.second))+'</p>':'');
  tip.hidden=false;
  const r=item.getBoundingClientRect();
  tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,r.left+r.width/2-tip.offsetWidth/2))+'px';
  tip.style.top=(r.top>tip.offsetHeight+14?r.top-tip.offsetHeight-8:Math.min(r.bottom+8,innerHeight-tip.offsetHeight-6))+'px';
}
document.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')hint(e.target)});
document.addEventListener('pointerout',e=>{if(!e.relatedTarget)hideResult()});
document.addEventListener('focusin',e=>hint(e.target));
document.addEventListener('focusout',hideResult);
document.addEventListener('scroll',hideResult,true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hideResult();if($('tooltip'))$('tooltip').hidden=true}});
function resultAttrs(e,k){return ' data-result="'+e.id+'" data-field="'+k+'"'}

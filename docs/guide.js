'use strict';
const decisionNotes={
 web:usePilot?'Use these limits to narrow the comparison. Select an individual app to check its own timings, memory use and production size.':'Will visitors see the product quickly and be able to interact with it? Check cold load and slow interactions together. A large initial download can delay a visit on a slow connection.',
 tooling:'How long does a release take, and how long does every edit interrupt a developer? A fast production build can still have slow feedback during development.',
 server:'Can the service keep requests responsive at your target traffic? Compare tail latency with completed requests, memory and CPU. Throughput at one offered load does not establish capacity.',
 engine:'Is startup or sustained execution the bottleneck? Short scripts pay startup costs repeatedly. Long-lived hosts also need stable throughput and memory after work stops.',
 runtime:'Separate first output from the slowest recurring jobs. Compare CPU per job and peak resident memory before estimating worker density.',
 native:'Will the application launch quickly, type smoothly and coexist with other apps? Inspect startup and key-to-paint time together with idle memory and installation size.'
};
const explain={
  index:usePilot?'Logarithmic Index across eight categories. A reference cost earns 100 points. Higher is better.':'The weighted average of category scores on a fixed 0–100 scale. Matching each reference earns 50 points.',
  ...Object.fromEntries(Object.entries(db.axes).map(([k,v])=>[k,v[1]])),
  ...Object.fromEntries(Object.entries(db.labels).map(([k,v])=>[k,v[2]]))
};
const currentPage=['methodology','metrics','news','evidence'].includes(params.get('page'))?params.get('page'):null;
const guideLink=(page,anchor='')=>'?page='+page+(usePilot?'':'&study='+cataloguePlan)+(anchor?'#'+anchor:'');
const isGuide=!!currentPage;
function guideSection(id,title,body){
  return '<section class="chapter" id="'+id+'"><h2>'+esc(title)+'</h2>'+body+'</section>';
}
function protocol(key){
  const p=db.profiles[key];
  const groups={required:p.required,...p.checks};
  const checks=Object.entries(groups).map(([name,items])=>'<details><summary>'+(name==='required'?'Required checks':nice(name)+' checks')+' · '+items.length+'</summary><dl>'+
    items.map(id=>'<div><dt>'+esc(nice(id.replaceAll('-',' ')))+'</dt><dd>'+esc(p.procedures[id])+'</dd></div>').join('')+'</dl></details>').join('');
  const measures=Object.entries(p.metrics).map(([axis,items])=>items.map(m=>
    '<div><small>'+metricLabel(axis)+' · '+percent(p.weights[axis]/items.length)+' of Index</small>'+
    '<strong>'+esc(metricLabel(m.name))+'</strong><p>'+esc(explain[m.name])+'</p>'+
    '<small>Reference '+esc(reference(m))+' · '+direction(m.name)+
    (m.offset?' · Add '+m.offset+' '+unit(m.name)+' to both values before dividing':'')+'</small></div>').join('')).join('');
  return guideSection(key,titles[key],'<p class="decision">'+decisionNotes[key]+'</p><h3>Run the workload</h3><p>'+esc(p.protocol)+'</p>'+
    '<h3>Category weights</h3><p>'+
    Object.entries(p.weights).map(([k,w])=>scoreNames[k]+' '+percent(w)).join(' · ')+'</p><div class="measure-grid">'+measures+
    '</div><h3>Checks in the protocol</h3>'+checks+'<a class="text" href="?sheet='+key+'&amp;study='+cataloguePlan+'">Explore '+titles[key].toLowerCase()+' '+icon('arrow')+'</a>');
}
function indexGuide(){
  return guideSection('indexes','Three independent indexes',`
    <p>Start with the question you need to answer. A tool can run quickly yet lack evidence for the platform you plan to ship on. The three indexes never feed into a single overall score. Popularity is context only.</p>
    <h3><a class="text" href="?">Performance</a></h3>
    <p>How much work did the tested app require? The current web pilot awards 100 at the reference cost and moves 25 points per doubling. Performance can exceed 100. The short CI checks carry no weight.</p>
    <h3><a class="text" href="?#analysis-features">Features &amp; Compatibility</a></h3>
    <p>What can we verify? A category has two checklists worth 50 points each. One covers behaviours and one covers environments. The result is a lower bound on the evidence available. Unknowns remain open. A working example might use custom code or an adapter. It does not establish built-in support.</p>
    <p>Provider labels distinguish built-in functionality, official extensions, third-party packages and explicit exclusions. A source reference alone earns no points. A new probe must pass twice on a host. A web environment needs all six small Standard apps. Failed attempts stay visible for the version tested.</p>
    <h3><a class="text" href="?#analysis-quality">Code Quality</a></h3>
    <p>How complex are the functions in a particular source revision? Six measures have equal weight. Full credit covers 10 paths, 3 levels of nesting, 50 routine lines, 4 parameters and 400 file lines. Each doubling past a target costs 50 points down to zero. The sixth measure is the share of routine lines outside exact duplicates of 15 lines or more. We weight by routine lines and require 20 routines, 95% file coverage and known parameter counts for 95% of routine lines. Eleven repository checks provide context only.</p>
    <p>Language conventions, macros and formatting affect the score. Read the component scope and source before comparing projects. This pilot cannot tell you how many bugs a project contains. <a class="text" href="https://github.com/kratejs/index/blob/main/results/INDEXES.md">Source and scoring rules</a></p>`);
}
function methodology(){
  if(usePilot)return pilotMethod();
  const design=guideSection('design','Test design',`
    <p>We compare tools that complete the same task under the same conditions. Each workload defines the input, the expected output and the checks a tool must pass.</p>
    <ol>
      <li><b>Match the work.</b> Use the same data, features and user actions. Compare equivalent build and delivery modes. Give each implementation the same tuning budget.</li>
      <li><b>Fix the conditions.</b> Record software versions, build settings, hardware, network limits, cache policy and power mode. Define the sample counts, warm-up, cooldown and failure rules before timing begins.</li>
      <li><b>Check correctness.</b> Verify the output independently of the timing code. A failed required check rules out a score. Supporting checks document behaviour and carry no points.</li>
      <li><b>Rotate the order.</b> A block is one round in which every tool runs once. Run at least six blocks in complete rotations so each tool occupies every position equally often.</li>
    </ol>`);
  const capture=guideSection('capture','Collecting measurements',`
    <h3>Timing and responsiveness</h3>
    <p>Time each operation from its defined start until the expected result appears. Measure fresh and repeat visits separately. The median describes a typical visit. The 95th percentile (p95) captures slower interactions by selecting the reading at rank ⌈0.95 × sample count⌉ after sorting.</p>
    <h3 id="memory">Memory and CPU</h3>
    <p>Sample resident memory across the application’s processes at a target interval of 10 ms. Record the median and the highest observed total. Short spikes may escape sampling, and shared pages can count more than once. CPU time combines user and system time across the same processes.</p>
    <h3>Output and transfer</h3>
    <p>Count the files needed to deploy a production build. Measure the bytes delivered during a visit separately. Use the same compression settings and accounting rules for every tool.</p>
    <h3>Rendering and sustained work</h3>
    <p>Record frame intervals during the same motion, including dropped frames. Compare early and late timings in repeated work to measure slowdown. Browser timing estimates when an update appears on screen.</p>`);
  const scoring=guideSection('scoring','How the Index works',`
    <p>Index, Speed and Memory use a <b>fixed 0–100 scale</b>. Higher scores are better. Each measurement has a fixed reference worth <b>50 points</b>. Adding or removing tools leaves the other scores unchanged.</p>
    <h3>Convert a reading to points</h3>
    <p>For time, memory and other costs, lower readings earn more points. For throughput, higher readings earn more. If a metric allows a measured zero, add its listed offset to both the reading and the reference first.</p>
    <div class="equation">Lower is better<br>Points = 100 × reference ÷ (reference + reading)</div>
    <div class="equation">Higher is better<br>Points = 100 × reading ÷ (reference + reading)</div>
    <p>For example, a timing with a 100 ms reference earns 50 points at 100 ms, 66.7 at 50 ms and 33.3 at 200 ms. The scale approaches its limits gradually. A score of 80 describes performance on this scale. It does not mean an 80% improvement.</p>
    <h3>Combine the measurements</h3>
    <p>Within each block, average the points for each category. Speed and Memory show these category scores. Multiply each category score by its weight, add the contributions, then average the block totals to get the Index. Round only for display.</p>
    <div class="weight-table" role="region" tabindex="0" aria-label="Weights by workload"><table><thead><tr><th>Category</th>${Object.keys(db.profiles).map(k=>'<th>'+sheets[k]+'</th>').join('')}</tr></thead><tbody>${Object.entries(db.axes).map(([key,[label]])=>'<tr><th>'+label+'</th>'+Object.values(db.profiles).map(p=>'<td>'+(p.weights[key]?percent(p.weights[key]):'—')+'</td>').join('')+'</tr>').join('')}</tbody></table></div>
    <p>Weights sum to 100% before rounding. Energy and optional diagnostics carry no weight. Missing required measurements leave a score unavailable. Raw measurement charts show the median across blocks.</p>`);
  const comparison=guideSection('comparison','Comparing scores',`
    <h3>Matched comparisons</h3>
    <p>Subtract the two Index scores from the same block, then repeat for every block. Resample those differences with replacement 2,000 times using the registered seed. The 50th and 1,950th sorted means form a descriptive 95% interval.</p>
    <p>An interval entirely inside ±2 points indicates a practical tie. An interval entirely above +2 or below −2 favours one tool. Otherwise the comparison remains unresolved. Small samples and multiple comparisons limit how much we can infer from a ranking.</p>
    <h3>Multiple configurations</h3>
    <p>Calculate scores separately for each configuration. For a combined comparison, give each selected platform an equal share, split it equally among its machines, then split each machine’s share among the selected browser engines. Extra repetitions improve precision without changing the weights. A combined score requires complete coverage.</p>`);
  const evidence=guideSection('evidence','Evidence and limitations',`
    <p>Keep the run plan, build identifiers, raw readings and verification records together. Each study documents its setup, review status, exclusions and relevant project affiliations. Remove private details before sharing measurements.</p>
    <p>Compare results only for matching workloads, conditions and scoring versions. References and weights are design choices. Check the underlying measurements against the needs of your project.</p>
    <p>Scoring protocol ${esc(db.version)} · <a class="text" href="?page=metrics&amp;study=${cataloguePlan}">Browse metric definitions ${icon('arrow')}</a></p>`);
  return design+capture+scoring+comparison+Object.keys(db.profiles).map(protocol).join('')+evidence;
}
function renderGuide(){
  const method=currentPage==='methodology',title=method?'Methodology':'Metrics';
  const main=document.querySelector('main'),footer=main.querySelector('footer');
  main.id='guide';
  document.title=title+' | Web Analysis';
  $(method?'method':'dictionary').setAttribute('aria-current','page');
  main.innerHTML='<div class="guide-title"><h1>'+title+'</h1><p>'+
    (method?(usePilot?'Six apps · Web suite 1.0.0 · Logarithmic Index':'Static catalogue · 29 December 2026 · 0–100 Index'):'Search hardware measurements by name, unit or definition. Scored inputs contribute to a category. Diagnostics help explain a result and carry no points.')+'</p></div>'+
    (method?'<div class="reading" id="reading">'+indexGuide()+methodology()+'</div>':
    '<div class="finder"><label class="search">'+icon('search')+'<input id="lookup" type="search" aria-label="Search metrics" placeholder="Search metrics, units or definitions"></label><select id="kind" aria-label="Measurement type"><option value="all">All measurements</option><option value="scored">Scored inputs</option><option value="diagnostics">Diagnostics</option></select><select id="scope" aria-label="Workload">'+Object.entries({all:'All workloads',web:titles.web}).map(([k,v])=>'<option value="'+k+'">'+(k==='all'?'All workloads':v)+'</option>').join('')+'</select><span id="total" role="status"></span></div><div id="reading" class="reading"></div>');
  main.append(footer);
  if(method)buildContents($('reading'),'.chapter');
  else{
    $('lookup').value=params.get('q')||'';
    $('scope').value=Object.hasOwn(sheets,params.get('sheet'))?sheet:'all';
    $('kind').value=['scored','diagnostics'].includes(params.get('kind'))?params.get('kind'):'all';
    mobileChoice($('scope'),'Workload');
    mobileChoice($('kind'),'Measurement type');
    function redraw(update){
      const q=$('lookup').value.trim().toLowerCase(),scope=$('scope').value,type=$('kind').value;
      const relevant=items=>scope==='all'||items.includes('*')||items.includes(scope);
      const match=text=>q.split(/\s+/).every(term=>text.toLowerCase().includes(term));
      const groups=new Map();
      const add=(group,html)=>{
        if(!groups.has(group))groups.set(group,[]);
        groups.get(group).push(html);
      };
      const scored=new Map();
      for(const [track,p] of Object.entries(db.profiles)){
        if(!relevant([track]))continue;
        for(const [axis,items] of Object.entries(p.metrics))for(const m of items){
          if(!scored.has(m.name))scored.set(m.name,[]);
          scored.get(m.name).push({track,axis,m});
        }
      }
      if(type!=='diagnostics')for(const [k,entries] of scored){
        const axis=entries[0].axis;
        if(!match([k,metricLabel(k),unit(k),explain[k],metricLabel(axis),...entries.map(e=>titles[e.track])].join(' ')))continue;
        const refs=entries.map(({track,m})=>'<a href="'+guideLink('methodology',track)+'">'+sheets[track]+' · '+esc(reference(m))+'</a>');
        add('Scored · '+metricLabel(axis),'<div><dt>'+esc(metricLabel(k))+' <small>'+esc(unit(k))+'</small></dt><dd>'+
          esc(explain[k])+' <b>'+direction(k)+'.</b><div class="ref-links">'+refs.join('')+'</div></dd></div>');
      }
      if(type!=='scored')for(const [ref,f] of Object.entries(db.hardware)){
        if(!relevant(f.tracks))continue;
        const use=f.tracks.includes('*')?'All workloads':f.tracks.map(t=>sheets[t]).join(' · ');
        const recipe=db.recipes[ref];
        const inputs=recipe?.inputs.map(k=>k.replaceAll('_',' ').replace('[]',' series')).join(', ')||'';
        if(!match([ref,f.group,f.unit,f.definition,f.label,f.capture,use,inputs].join(' ')))continue;
        add(f.group,'<div><dt>'+esc(f.label[0].toUpperCase()+f.label.slice(1))+' <small>'+esc(f.unit)+'</small></dt><dd>'+esc(f.definition)+
          '<small class="capture">'+esc(use)+' · '+esc(f.capture)+'</small>'+
          (recipe?'<small class="capture">Calculation · '+esc(recipe.summary)+'<br>Inputs · '+esc(inputs)+'</small>':'')+'</dd></div>');
      }
      const count=[...groups.values()].reduce((n,rows)=>n+rows.length,0);
      $('total').textContent=count+(count===1?' measurement':' measurements');
      $('reading').innerHTML=Array.from(groups,([group,rows])=>guideSection('group-'+group.toLowerCase().replace(/[^a-z0-9]+/g,'-'),
        group,'<dl>'+rows.join('')+'</dl>')).join('')||'<p>No measurements match. Try another term or workload.</p>';
      buildContents($('reading'),'.chapter');
      if(update&&location.protocol!=='file:'){
        const query=new URLSearchParams({page:'metrics'});
        if(!usePilot)query.set('study',cataloguePlan);
        if(scope!=='all')query.set('sheet',scope);
        if(type!=='all')query.set('kind',type);
        if(q)query.set('q',q);
        history.replaceState(null,'','?'+query);
      }
    }
    $('lookup').oninput=$('kind').onchange=$('scope').onchange=()=>redraw(true);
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
    if(!item.id)item.id='chart-'+label.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-+$/,'');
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
    const atTarget=named&&Math.abs(named.getBoundingClientRect().top)<85;
    const current=sameRow||atTarget?named:candidate;
    if(active===current)return;
    active=current;
    nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const a=nav.querySelector('a[href="#'+current.id+'"]');
    a.setAttribute('aria-current','location');
    select.value=current.id;
    mobileChoice(select,'Jump to section');
    if(a.offsetTop<nav.scrollTop||a.offsetTop+a.offsetHeight>nav.scrollTop+nav.clientHeight)nav.scrollTop=a.offsetTop-70;
  };
  trackSection();
}
for(const event of ['scroll','resize','hashchange'])window.addEventListener(event,()=>trackSection(),{passive:true});
// Illustrative budgets in ms and MiB. Keep these independent of scores and rankings.
const budgets={
  web:     {time:2500,fast:1800,ram:640,lean:384,label:'Fast page loads'},
  tooling: {time:30000,fast:10000,ram:2048,lean:1024,label:'Fast builds'},
  server:  {time:150,fast:75,ram:384,lean:160,label:'Fast responses'},
  engine:  {time:125,fast:50,ram:160,lean:80,label:'Fast first result'},
  runtime: {time:150,fast:100,ram:256,lean:128,label:'Fast startup'},
  native:  {time:1000,fast:600,ram:512,lean:256,label:'Fast launch'}
};
const requirementState=new Map();
const limitFields=['time-limit','ram-limit','size-limit'];
function projectPresets(){
  const {time,fast,ram,lean,label}=budgets[sheet];
  const size={web:4000,tooling:4096,server:64,engine:32,runtime:64,native:100}[sheet];
  return {
    balanced:{label:'Balanced',values:[time,ram,size],hint:'A starting point for projects with time, memory and output limits.'},
    fast:{label,values:[fast,'',''],hint:'Prioritise '+limitLabel()+'. Memory and output limits stay open.'},
    lean:{label:'Low memory',values:['',lean,''],hint:'Limit peak memory for smaller devices or shared machines.'},
    small:{label:'Small output',values:['','',size/2],hint:'Choose this when the installed or deployed footprint matters most.'}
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
  return '<section class="budget"><div class="peer-head"><h3>Performance limits</h3></div><p>'+decisionNotes[sheet]+'</p>'+
    '<div class="presets" role="group" aria-label="Project presets">'+Object.entries(projectPresets()).map(([key,item])=>
      '<button type="button" data-preset="'+key+'" aria-pressed="false" aria-controls="matches">'+esc(item.label)+'</button>').join('')+
    '</div><p id="preset-hint"></p>'+
    '<div class="criteria"><label>Max '+limitLabel()+' (ms)<input type="number" min="0" step="any" id="time-limit" placeholder="Any"></label>'+
    '<label>Max peak memory (MiB)<input type="number" min="0" step="any" id="ram-limit" placeholder="Any"></label>'+
    '<label>Max output size ('+unit(outputKey())+')<input type="number" min="0"  step="any" id="size-limit" placeholder="Any"></label>'+
    '<button class="control" id="reset-limits">Reset</button></div><div role="status" id="matches"></div></section>';
}
function matchTools(){
  const constraints=[['time-limit',speedKeys()[0]],['ram-limit','peak_rss_mib'],['size-limit',outputKey()]];
  const group=plotted('index');
  const active=constraints.filter(([id])=>$(id).value!=='');
  if(constraints.some(([id])=>!$(id).validity.valid)){
    $('matches').textContent='Enter a nonnegative limit in each field you want to apply.';
    return;
  }
  if(!active.length){
    $('matches').textContent='Presets are editable examples. They only filter this list and leave scores unchanged.';
    return;
  }
  if(!group.length){
    $('matches').textContent='Limits set. Shortlisting will be available when eligible measurements are published.';
    return;
  }
  const matches=group.filter(e=>active.every(([id,k])=>{
    const v=axisValue(e,k),cut=$(id).valueAsNumber;
    return v!=null&&(higher(k)?v>=cut:v<=cut);
  }));
  const best=matches[0];
  const top=best?matches.filter(e=>formatted('index',entry(e).index)===formatted('index',entry(best).index)):[];
  const note=best?'<span class="match-best">Highest Index within budget · '+top.map(e=>esc(e.name)).join(', ')+
    ' ('+withUnit('index',entry(best).index)+')</span>':'';

  $('matches').innerHTML='<b>'+matches.length+' of '+group.length+' match'+'</b> · Missing measurements cannot qualify.'+note+'<div>'+
    matches.map(e=>'<a href="'+profileURL(e)+'">'+logo(e)+esc(e.name)+icon('right')+'</a>').join('')+'</div>';
}
function improveCharts(panel){
  if(!panel.querySelector('.peer-card,.budget')){panel.parentElement.querySelector('.contents')?.remove();trackSection=()=>{};return}
  panel.querySelectorAll('.peer-card').forEach((card,i)=>{
    const copy=['Each point represents one tool. Change the axes to explore trade-offs. Hover or focus a point for its values and rank.','Each row uses its own scale. The diamond marks the group median. A lower time or memory reading is better.','Compare this tool’s readings with the median. The line shows the gap, in the units of each measurement.','Choose a metric to sort eligible tools. Identical readings share a rank.'][i];
    if(copy)card.querySelector('.peer-head').insertAdjacentHTML('afterend','<p class="caption">'+copy+'</p>');
  });
  mobileChoice(panel.querySelector('#rank-by'),'Rank tools by');
  mobileChoice(panel.querySelector('#pair'),'Compare metrics');
  if($('matches'))bindLimits(panel);
  buildContents(panel,'section');
}
function resultSummary(e,k){
  const group=rankAxis(k),values=group.map(t=>axisValue(t,k)),value=axisValue(e,k);
  if(value==null||!group.includes(e))return 'No eligible result for this comparison.';
  const mid=median(values),gap=value-mid;
  const difference=Number(formatted(k,Math.abs(gap)))===0?'matches the median':formatted(k,Math.abs(gap))+' '+(scoreNames[k]?'points':unit(k))+(gap<0?' below':' above')+' the median';
  const what=metricLabel(k)+' · '+withUnit(k,value);
  return what+'. Rank '+rank(values,value,higher(k))+' of '+group.length+'. This '+(difference.startsWith('matches')?'':'is ')+difference+'. '+direction(k)+'.';
}
const tip=document.createElement('div');
tip.id='result-tip';
tip.setAttribute('role','tooltip');
tip.hidden=true;
document.body.append(tip);
const hideResult=()=>{tip.hidden=true};
function hint(target){
  const item=target.closest('[data-result],[data-hint]');
  if(!item||dialog.open)return hideResult();
  if(item.dataset.hint){
    tip.innerHTML='<strong>'+esc(item.dataset.hint)+'</strong>'+
      (item.dataset.explain?'<p>'+esc(item.dataset.explain)+'</p>':'');
  }else{
    const e=db.tools.find(t=>t.id===item.dataset.result);
    const label=item.dataset.field;
    tip.innerHTML='<strong>'+esc(e.name)+'</strong><p>'+esc(resultSummary(e,label))+'</p>'+
      (item.dataset.second?'<p>'+esc(resultSummary(e,item.dataset.second))+'</p>':'');
  }
  tip.hidden=false;
  const r=(item.querySelector(':scope > i')||item).getBoundingClientRect();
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

function pilotMethod(){
  const weightSummary=Object.entries(pilotSource.weights).map(([k,v])=>scoreNames[k]+' '+percent(v)).join(' + ');
  const groups=Object.entries(pilotSource.workloads.dynamic.definitions);
  const costs=groups.map(([axis,items])=>Object.entries(items).map(([key,[ref,offset]])=>
    '<div><small>'+metricLabel(axis)+' · '+percent(db.profiles.web.weights[axis])+' category weight</small><strong>'+metricLabel(key)+'</strong><p>'+explain[key]+'</p>'+
    '<small>Reference '+reference({name:key,reference:ref})+(offset?' · Offset '+offset+' '+unit(key):'')+'</small></div>').join('')).join('');
  return guideSection('web','Web frameworks','<p>'+db.profiles.web.protocol+'</p><p>Each round included every framework once. The schedule balanced order and neighbouring frameworks. Tests used standard builds, Chromium 161 with software rendering, macOS 27.2.1 and an Apple M5 Pro.</p><dl>'+
    Object.entries(pilotSource.workloads).map(([key,w])=>'<div><dt><a class="text" href="?study=pilot-'+key+'">'+pilotNames[key]+'</a></dt><dd>'+esc(w.title)+' · '+esc(w.size)+' · '+w.weight+'% of the six-app average</dd></div>').join('')+'</dl>')+
    guideSection('scoring','Scoring','<p>All measured inputs are costs. Matching a reference earns 100 points. Halving an adjusted cost adds 25 points. Doubling it subtracts 25. Scores can exceed 100 or fall below zero.</p>'+
      '<div class="equation">100 + 25 × log₂((reference + offset) / (cost + offset))</div>'+
      '<p>Retained memory, missed frames and slowdown use an offset of one in their own units because they can be zero. All other offsets are zero.</p>'+
      '<p>Each turn averages metric scores within categories and applies these weights.</p><p>'+weightSummary+'</p>'+
      '<p>Each workload averages 14 turns per framework. The six-app summary applies the workload weights above to those scores. Common raw costs use the same weights for display. Server-only costs enter the server app’s categories before averaging.</p>')+
    guideSection('averages','Reading averages','<p>The workload selector combines apps using the weights above. Average in the Platform, Hardware and Browser engine filters refers to the tested configurations for the selected study. This pilot has one configuration, so each average equals its measured value. The separate Firefox and WebKit checks cover functionality and do not enter the scores.</p><p>In a profile, expand “How each category affected the Index” to see the effect of each category. We subtract the seven-framework mean category score from the selected score and apply its weight. Those contributions add up to the gap from the mean Index. The medians on the score cards describe the middle entry and play no part in this calculation. A p95 reading is the 95th percentile. A single slow interaction can take longer.</p>')+
    guideSection('references','Measurements and references','<div class="measure-grid">'+costs+'</div>')+
    guideSection('limits','Interpreting the pilot','<p>A single day cannot establish reliable differences across machines or days. Differences in the leaderboard describe the measured runs. SD is the sample standard deviation across 14 turns. A small lead may reflect noise.</p><p>The site owner contributes to Krate. Independent replication is pending. Delivery and deployment were strongly correlated and retain their original weights. An initial preflight exceeded the idle CPU threshold and stopped before collecting observations.</p><p><a class="text" href="?page=evidence">Reports and evidence</a> · <a class="text" href="?page=methodology&amp;study='+cataloguePlan+'">Static catalogue methodology</a></p>');
}

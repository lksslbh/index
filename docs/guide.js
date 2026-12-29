'use strict';
const decisionNotes={
 web:'Will visitors see the product quickly and be able to interact with it? Check cold load and slow interactions together. A large initial download can delay a visit on a slow connection.',
 tooling:'How long does a release take, and how long does every edit interrupt a developer? A fast production build can still have slow feedback during development.',
 server:'Can the service keep requests responsive at your target traffic? Compare tail latency with completed requests, memory and CPU. Throughput at one offered load does not establish capacity.',
 engine:'Is startup or sustained execution the bottleneck? Short scripts pay startup costs repeatedly. Long-lived hosts also need stable throughput and memory after work stops.',
 runtime:'Separate first output from the slowest recurring jobs. Compare CPU per job and peak resident memory before estimating worker density.',
 native:'Will the application launch quickly, type smoothly and coexist with other apps? Inspect startup and key-to-paint time together with idle memory and installation size.'
};
const explain={
  index:'The weighted mean of hardware scores within one workload. A result at the reference earns 100 points. There is no upper limit.',
  ...Object.fromEntries(Object.entries(db.axes).map(([k,v])=>[k,v[1]])),
  ...Object.fromEntries(Object.entries(db.labels).map(([k,v])=>[k,v[2]]))
};
const currentPage=['methodology','metrics','news'].includes(params.get('page'))?params.get('page'):null;
const guideLink=(page,anchor='')=>'?page='+page+(anchor?'#'+anchor:'');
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
    '<div><small>'+metricLabel(axis)+' · '+fmtMetric(axis,p.weights[axis]/items.length)+'% of Index</small>'+
    '<strong>'+esc(metricLabel(m.name))+'</strong><p>'+esc(explain[m.name])+'</p>'+
    '<small>Reference '+esc(reference(m))+(m.name==='energy_j'?' per '+esc(p.unit):'')+' · '+direction(m.name)+
    (m.offset?' · Add '+m.offset+' '+unit(m.name)+' to both values before dividing':'')+'</small></div>').join('')).join('');
  return guideSection(key,titles[key],'<p class="decision">'+decisionNotes[key]+'</p><h3>Run the workload</h3><p>'+esc(p.protocol)+'</p>'+
    '<h3>Verify the result</h3>'+checks+'<h3>Measure and score</h3><p>'+
    Object.entries(p.weights).map(([k,w])=>scoreNames[k]+' '+w+'%').join(' · ')+'</p><div class="measure-grid">'+measures+
    '</div><a class="text" href="?sheet='+key+'">Explore '+titles[key].toLowerCase()+' '+icon('arrow')+'</a>');
}
function methodology(){
  const setup=guideSection('design','Design a fair comparison',`
    <p>Protocol ${esc(db.version)} compares equivalent verified work in one environment. References are provisional design choices. They have not been calibrated against a measured field of competitors.</p>
    <ol><li><b>Specify the job.</b> Match the input, visible output, access requirements, error cases and tuning time. Test equivalent delivery modes and separate release, preview and instrumented builds. Freeze the task size and the exact input manifest. Use independent held-out cases to check correctness.</li>
    <li><b>Control the environment.</b> Pin hardware, OS, isolation, power configuration, monitor, browser, compiler flags, tool versions, display timing, network, cache policy and resource limits. Do not pool architectures, platforms, protocols or scopes.</li>
    <li><b>Freeze before collection.</b> Register sample counts, timeouts, tolerances, warm-up, cooldown, retry rules, exclusions, reviewer, fixture, adapter, verifier and hashes. Use a separate pilot for sizing. The balanced schedule shuffles each cycle and rotates the starting order so every entrant occupies each position equally often.</li>
    <li><b>Match the blocks.</b> Run every entrant once per block. Use at least six blocks in whole cycles. Time verified completion on a monotonic clock. Retain all failures. A failed required check in any block prevents a ranking. The twelve supporting checks document behaviour without contributing points.</li>
    <li><b>Keep the evidence.</b> Store time series, validation outcomes, commands, outputs and sensor boundaries privately. An independent reviewer checks the actual work and approves a redacted summary. Missing required observations block a score. Never substitute zero or redistribute their weight.</li></ol>`);
  const scoring=guideSection('scoring','Scores and uncertainty',`
    <p>Index, Speed and Memory use points. <b>100 is the reference. Scores can exceed it.</b> Each measurement has a fixed reference so adding a new entrant cannot move someone else’s score.</p>
    <div class="equation">Lower is better → ratio = reference ÷ reading<br>Higher throughput is better → ratio = reading ÷ reference</div>
    <div class="equation">Points = max(0, 100 + ${db.points_per_doubling} × log₂(ratio))</div>
    <p>Twice the reference performance earns 125 points. Half earns 75. Each further doubling adds another ${db.points_per_doubling} points. For measurements that can legitimately be zero, add the stated offset to both the reading and reference first. This prevents division by zero. A missing reading is never a measured zero.</p>
    <h3>How the three scores fit together</h3>
    <p>Average the normalized inputs in each hardware category equally within each block. This gives Speed and Memory their own points. Multiply each category by its workload weight, add the contributions and average across matched blocks to get the Index. Raw charts separately report the median of block measurements. Extra diagnostics carry no weight.</p>
    <div class="weight-table" role="region" tabindex="0" aria-label="Weights by workload"><table><thead><tr><th>Category</th>${Object.keys(db.profiles).map(k=>'<th>'+sheets[k]+'</th>').join('')}</tr></thead><tbody>${Object.entries(db.axes).map(([key,[label]])=>'<tr><th>'+label+'</th>'+Object.values(db.profiles).map(p=>'<td>'+(p.weights[key]?p.weights[key]+'%':'—')+'</td>').join('')+'</tr>').join('')}</tbody></table></div>
    <p>Only web and desktop measure frame delivery. The isolated JavaScript batch has no external I/O score. Each workload has a fixed weight schedule. Compare within the same workload, environment and version only.</p>
    <h3>Uncertainty</h3><p>For every eligible pair, subtract the two block scores and resample paired differences 2,000 times with the registered seed. Sort the means and use ranks 50 and 1,950 for a descriptive 95% interval. An interval inside ±2 points indicates a practical tie. An interval wholly beyond either margin favours one entrant. Otherwise the comparison is unresolved. Small studies, measurement error and multiple comparisons limit interpretation. Check the equal-weight sensitivity report too.</p>`);
  const capture=guideSection('capture','Measurement boundaries',`
    <h3>Responsiveness and stability</h3><p>Report the median of repeated launches, the mean of the two middle readings for an even sample, and nearest rank ⌈0.95 × n⌉ for p95. For stability compare the median of the first and last fifth of the ordered work sequence, rounding the group size down. Loss is the percentage increase, floored at zero.</p>
    <h3 id="memory">CPU and memory</h3><p>Sample the process tree every 10 ms during active work. Sum simultaneous resident bytes, then take the median and sampled maximum. Shared pages can count twice. Short spikes and short-lived workers can be missed. Match collection methods and check cadence. Record idle memory after six seconds for desktop and engines. Sum user and kernel time across workers. Keep controller work outside the measured boundary.</p>
    <h3>Output size and I/O</h3><p>Sum logical bytes of all files in the production tree. Include private libraries. Exclude web source maps, caches and unrelated build artifacts. Identify shared platform dependencies separately. One KiB is 1,024 bytes and one MiB is 1,048,576 bytes. Distinguish release bytes, downloaded bytes and storage traffic. Measure on the same transport and accounting boundary.</p>
    <h3>Rendering</h3><p>Use matching viewports, fonts, device scale, content and 60 Hz pacing. Record 660 frame intervals while moving the same distance. Keep long frames in the series. A browser animation callback or software paint fence is a proxy for presentation. Physical input-to-photon delay requires synchronized external instrumentation.</p>
    <h3>Energy</h3><p>Use the same calibrated counter and boundary for every tool. Subtract matched idle power times duration from the change in cumulative joules. Divide by the specified number of completed units. Record instrument resolution and sampling overhead. Reject resets and readings below resolution. Exclude verification and startup unless they are part of the timed task.</p>
    <h3>Diagnostics</h3><p>Pin cold, warm, idle, burst, pressure and recovery scenarios separately. Keep tracing passes separate from release timings when instrumentation changes the work. Compare hardware counters on like devices. Each diagnostic has its own unit, applicability and capture requirements in Metrics.</p>`);
  const disclosure=guideSection('evidence','Evidence and limitations',`
    <p>Lukas, a Krate contributor, maintains Web Analysis. Krate is one candidate. A project listing does not imply support or qualification. Each study must identify its reviewer, protocol, environment, block count, plan digest and approved evidence. Scores use hardware inputs exclusively. Additional project information appears on individual profiles.</p>
    <a class="text" href="?page=metrics">Browse metric definitions ${icon('arrow')}</a>`);
  return setup+scoring+capture+Object.keys(db.profiles).map(protocol).join('')+disclosure;
}
function renderGuide(){
  const method=currentPage==='methodology',title=method?'Methodology':'Metrics';
  const main=document.querySelector('main'),footer=main.querySelector('footer');
  main.id='guide';
  document.title=title+' | Web Analysis';
  $(method?'method':'dictionary').setAttribute('aria-current','page');
  main.innerHTML='<div class="guide-title"><a class="text" href="./">Web Analysis</a> / '+title+'<h1>'+title+'</h1><p>'+
    (method?'How we compare six workloads, check correctness and interpret the results.':'Search hardware measurements by name, unit or definition. Scored inputs contribute to a category. Diagnostics help explain a result and carry no points.')+'</p></div>'+
    (method?'<div class="reading" id="reading">'+methodology()+'</div>':
    '<div class="finder"><label class="search">'+icon('search')+'<input id="lookup" type="search" aria-label="Search metrics" placeholder="Search metrics, units or definitions"></label><select id="kind" aria-label="Measurement type"><option value="all">All measurements</option><option value="scored">Scored inputs</option><option value="diagnostics">Diagnostics</option></select><select id="scope" aria-label="Workload">'+Object.entries({all:'All workloads',...titles}).map(([k,v])=>'<option value="'+k+'">'+(k==='all'?'All workloads':v)+'</option>').join('')+'</select><span id="total" role="status"></span></div><div id="reading" class="reading"></div>');
  main.append(footer);
  if(method)buildContents($('reading'),'.chapter');
  else{
    $('lookup').value=params.get('q')||'';
    $('scope').value=Object.hasOwn(sheets,params.get('sheet'))?sheet:'all';
    $('kind').value=['scored','diagnostics'].includes(params.get('kind'))?params.get('kind'):'all';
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
        const refs=entries.map(({track,m})=>'<a href="?page=methodology#'+track+'">'+sheets[track]+' · '+esc(reference(m))+'</a>');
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
    const atTarget=named&&Math.abs(named.getBoundingClientRect().top)<85;
    const current=sameRow||atTarget?named:candidate;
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
  return '<section class="budget"><div class="peer-head"><h3>Project requirements</h3></div><p>'+decisionNotes[sheet]+'</p>'+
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
  const group=rankAxis('index');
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
  $('matches').innerHTML='<b>'+matches.length+' of '+group.length+' match'+'</b> · Missing measurements cannot qualify.<div>'+
    matches.map(e=>'<a href="'+profileURL(e)+'">'+logo(e)+esc(e.name)+icon('right')+'</a>').join('')+'</div>';
}
function improveCharts(panel){
  if(!panel.querySelector('.peer-card,.budget')){panel.parentElement.querySelector('.contents')?.remove();trackSection=()=>{};return}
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

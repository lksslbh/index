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
  power:'Inconclusive. Background activity varied too much to attribute the difference to either framework.',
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
    '<div><small>'+metricLabel(axis)+' · '+percent(p.weights[axis]/items.length)+' of Index</small>'+
    '<strong>'+esc(metricLabel(m.name))+'</strong><p>'+esc(explain[m.name])+'</p>'+
    '<small>Reference '+esc(reference(m))+' · '+direction(m.name)+
    (m.offset?' · Add '+m.offset+' '+unit(m.name)+' to both values before dividing':'')+'</small></div>').join('')).join('');
  return guideSection(key,titles[key],'<p class="decision">'+decisionNotes[key]+'</p><h3>Run the workload</h3><p>'+esc(p.protocol)+'</p>'+
    '<h3>Full Index weights</h3><p>The seven weights sum to 100% before rounding.</p><p>'+
    Object.entries(p.weights).map(([k,w])=>scoreNames[k]+' '+percent(w)).join(' · ')+'</p><div class="measure-grid">'+measures+
    '</div><a class="text" href="?sheet='+key+'">Explore '+titles[key].toLowerCase()+' '+icon('arrow')+'</a>');
}
function methodology(){
  const setup=guideSection('design','Design a fair comparison',`
    <p>Krate 0.6.0 and Next.js 16.5.3 with React 19.3.1 served the same 100-product catalogue. Both used production static exports on the same Apple M5 Pro, plugged in and running macOS 27.2.1. Next.js used App Router. Krate used its static compiler.</p>
    <p>Automated checks covered all 100 product pages, a fresh deep link, filters, cart totals, keyboard operation and a 320 px layout. The initial screenshots matched.</p>
    <p>Both ran in headless Chromium 161.0.8219.4 at 1366 × 768. Ten paired blocks balanced which framework ran first. Each framework had five fresh sessions per block.</p>`);
  const scoring=guideSection('scoring','Scores and uncertainty',`
    <p>100 points matches the reference for a measurement. Lower costs give higher scores. Adding another framework leaves the reference unchanged.</p>
    <div class="equation">Points = max(0, 100 + 25 × log₂(reference ÷ reading))</div>
    <p>We add one to both values for JavaScript size, transfer and slowdown. Each category averages the scores of its measurements within a block, then averages across blocks. Raw results show the median across blocks.</p>
    <h3>Index calculation</h3><p>Protocol ${esc(db.version)} removes energy and preserves the relative weights of the remaining categories. We applied this formula to the original Mac measurements after collection. The power estimates carry no points.</p>
    <div class="equation">Block Index = sum of category scores × their respective shares</div>
    <p>We average the ten block scores for each framework. The displayed weights are rounded. The <a class="text" href="study.json">study file</a> contains the full weights, measurements and block scores.</p>
    <h3>Paired comparisons</h3><p>We resampled the paired differences 2,000 times using seed 421. The 50th and 1,950th sorted means give a descriptive 95% interval. The table compares each Index with the highest mean Index. An interval wholly inside ±2 points indicates a practical tie. An interval wholly beyond either margin favours one framework. The remaining results are unresolved. Profiles include intervals for every category.</p>`);
  const capture=guideSection('capture','Measurement boundaries',`
    <h3>Responsiveness and rendering</h3><p>Each session included one fresh load, six clicks and a repeat visit. Interaction p95 covers 30 clicks per block through two animation frames after the expected change. The final session measured 660 scrolling frame intervals. These are browser timing proxies.</p>
    <h3 id="memory">Memory and CPU</h3><p>We sampled browser process memory every 10 ms. Shared pages can count more than once. CPU time sums user and system time across the browser process tree, excluding the scroll trace.</p>
    <h3>Transfer and output</h3><p>Local HTTP was uncompressed. Script sizes use gzip level 9. Output includes static route data and build metadata and excludes source maps.</p>
    ${db.power ? `<h3 id="power">Power estimate</h3><p><b>Inconclusive.</b> CPU and GPU power averaged ${db.power.context_watts.before.toFixed(1)} W in a six-second window before the workload and ${db.power.context_watts.after.toFixed(1)} W in a six-second window afterwards. We cannot attribute differences to the frameworks.</p>
    <p>${esc(db.power.method)}</p><dl>${db.tools.map(t=>{const w=db.power.watts[t.id];return '<div><dt>'+esc(t.name)+'</dt><dd>'+median(w).toFixed(1)+' W · Range '+Math.min(...w).toFixed(1)+'–'+Math.max(...w).toFixed(1)+' W</dd></div>'}).join('')}</dl>` : ''}`);
  const disclosure=guideSection('evidence','Evidence and limitations',`
    <p>Lukas maintains Web Analysis and contributes to Krate. This study has not been independently reviewed. It describes one Mac, browser and application. Background activity on a personal machine can affect the readings.</p>
    <a class="text" href="study.json">Study data</a> · <a class="text" href="measurements.csv" download>Download CSV</a> · <a class="text" href="?page=metrics">Metric definitions</a>`);
  return setup+scoring+capture+Object.keys(db.profiles).map(protocol).join('')+disclosure;
}
function renderGuide(){
  const method=currentPage==='methodology',title=method?'Methodology':'Metrics';
  const main=document.querySelector('main'),footer=main.querySelector('footer');
  main.id='guide';
  document.title=title+' | Web Analysis';
  $(method?'method':'dictionary').setAttribute('aria-current','page');
  main.innerHTML='<div class="guide-title"><h1>'+title+'</h1><p>'+
    (method?'How we tested the two static catalogues and scored seven categories.':'Search hardware measurements by name, unit or definition. Scored inputs contribute to a category. Diagnostics help explain a result and carry no points.')+'</p></div>'+
    (method?'<div class="reading" id="reading">'+methodology()+'</div>':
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

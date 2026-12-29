'use strict';
const db = window.KRATE_INDEX;
const $ = id => document.getElementById(id);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const glyphs = {
  history:'M3 11a9 9 0 1 1 2 7M3 4v7h7M12 8v5l3 2',
  bars:'M4 20V10h3v10zm7 0V4h3v16zm7 0v-7h3v7z',
  table:'M3 4h18v16H3zM3 10h18M3 15h18M10 10v10',
  search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0',
  filter:'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  down:'M6 9l6 6 6-6',order:'M3 5h11M3 11h8M3 17h5M18 5v15m-4-4 4 4 4-4',
  cols:'M3 4h18v16H3zM9 4v16M15 4v16',download:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',
  code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  right:'M9 6l6 6-6 6', close:'M5 5l14 14M19 5 5 19',arrow:'M5 12h14m-6-6 6 6-6 6',
  sort:'M8 9l4-4 4 4m-8 6 4 4 4-4',asc:'M12 20V4m-6 6 6-6 6 6',desc:'M12 4v16m-6-6 6 6 6-6',
  external:'M7 17 18 6M8 6h10v10',star:'M12 2l3.2 6.5 7.1 1-5.1 5 .9 7.2-6.1-3.4-6.3 3.4 1.2-7.2-5.2-5 7.1-1Z',
  github:'M9 22v-3.6c-4 .9-4-1.8-5.6-2.2M15.5 22v-3.8c0-1-.3-1.8-.9-2.2 3-.3 6.4-1.4 6.4-6.7 0-1.4-.5-2.6-1.4-3.5.2-.7.5-2.1-.2-3.5 0 0-1.2-.4-3.8 1.4a13 13 0 0 0-7.2 0C5.8 1.9 4.6 2.3 4.6 2.3c-.7 1.4-.4 2.8-.2 3.5C3.5 6.7 3 7.9 3 9.3 3 14.6 6.4 15.7 9.5 16c-.5.4-.7 1.2-.7 2.2',
};
const icon = k => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyphs[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(i => i.outerHTML = icon(i.dataset.icon));
const sheets = {web:'Web',tooling:'Build tools',server:'Servers',engine:'JS engines',runtime:'Runtimes',native:'Desktop',all:'All tools'};
const primary = {all:'Tool',web:'Framework',tooling:'Build tool',server:'Server',engine:'Engine',runtime:'Runtime',native:'Toolkit'};
const colors = {'Rust':'#b65c39','TypeScript':'#3073b7','JavaScript':'#edcc29','Go':'#00a9ca','C++':'#ea5389','C':'#555','Python':'#3777a8','Dart':'#20b4ac','C#':'#5d9925'};
const params = new URLSearchParams(location.search);
let sheet = Object.hasOwn(sheets,params.get('sheet')) ? params.get('sheet') : 'web';
let sort='name',desc=false,columns=[],visible=[],chosen=new Set(),options={},cohort;
const members = k => db.tools.filter(e=>k==='all' || e.tabs.includes(k));
const short = n => new Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1}).format(n);
const nice = k => k.replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());
const date = new Date(db.snapshot+'T00:00:00Z').toLocaleDateString('en-GB',{dateStyle:'medium',timeZone:'UTC'});
const repoLink = e => '<a class="source" href="https://github.com/'+e.repo+'">'+esc(e.repo)+' '+icon('external')+'</a>';
// Keep brand silhouettes transparent. Lift monochrome marks on dark surfaces.
function markStyle(id){
  const color=db.colors[id]||'#7893bf';
  const [r,g,b]=color.slice(1).match(/../g).map(v=>parseInt(v,16));
  const lightness=.299*r+.587*g+.114*b;
  const tone=lightness<56?'mono':lightness<120?'deep':lightness>195?'pale':'color';
  return 'class="brand-mark" data-tone="'+tone+'" style="--brand-color:'+color+'"';
}
const logo = e => db.icons.includes(e.icon) ? '<img '+markStyle(e.icon)+' width="26" height="26" alt="" src="assets/'+e.icon+'.svg">' : '<b aria-hidden="true" class="letter '+e.icon+'">'+esc(e.name[0])+'</b>';
for(const mark of document.querySelectorAll('.updates img')){
  const name=mark.getAttribute('src').split('/').pop().split('.')[0];
  mark.outerHTML='<img '+markStyle(name)+' alt="" src="assets/'+name+'.svg">';
}
const weights=()=>db.profiles[sheet].weights;
const axes=()=>Object.keys(weights());
const titles = {web:'Web frameworks',tooling:'Build tools',server:'HTTP servers',engine:'JavaScript engines',runtime:'JavaScript runtimes',native:'Desktop frameworks',all:'All frameworks & tools'};
const speedSummary={web:'First load, interactions and repeat visits',tooling:'Clean builds, edits and warm builds',
  server:'Requests, throughput and first response',engine:'First result and warm batches',
  runtime:'Startup and job completion',native:'Launch and key-to-paint time'};
const axisIcons = {
  memory:'M3 6h18v11H3zM7 17v3m5-3v3m5-3v3M7 10v3m5-3v3m5-3v3',
  index:'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  speed:'M13.5 2 3 14h7l-.5 8L21 9h-8l.5-7Z',
  quality:'M3 4h18v16H3zM8 12l3 3 5-6'
};
Object.assign(glyphs,axisIcons,{enlarge:'M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 8v.1'});
const palette = ['#386ed4','#f58138','#845dc8','#1eaaa2','#d65472','#5689ad','#deaa28','#5b9b4f','#5583ef','#b666a2','#488179','#50629d','#ca6e4d','#785799','#1696c5','#3e7d5d','#97576c','#68768a','#a18b4d'];
// Allocate a stable motif per workload. Near-identical brand colours keep their hue
// and receive different patterns, even if the tools change rank between charts.
const styles=new Map();
const isDarkMark=color=>color.slice(1).match(/../g).every(c=>parseInt(c,16)<64);
function identity(e){
  if(!styles.has(sheet)){
    const assigned=new Map();
    const rgb=h=>h.slice(1).match(/../g).map(s=>parseInt(s,16));
    const distance=(a,b)=>Math.hypot(...rgb(a).map((v,i)=>v-rgb(b)[i]));
    const list=members(sheet).sort((a,b)=>Number(!!db.colors[b.icon])-Number(!!db.colors[a.icon]));
    for(const t of list){
      const previous=[...assigned.values()];
      const separation=c=>Math.min(Infinity,...previous.map(o=>distance(o.color,c)));
      const color=db.colors[t.icon]||palette.slice().sort((a,b)=>separation(b)-separation(a))[0];
      const taken=previous.filter(o=>distance(o.color,color)<70||(isDarkMark(o.color)&&isDarkMark(color))).map(o=>o.motif);
      const motif=['logo','diagonal','dots','cross','horizontal','reverse','vertical','mesh'].find(m=>!taken.includes(m))||'logo';
      const [r,g,b]=rgb(color);
      const ink=.299*r+.587*g+.114*b>175?'#151922':'#fff';
      assigned.set(t.id,{color,motif,ink});
    }
    styles.set(sheet,assigned);
  }
  return styles.get(sheet).get(e.id);
}
const paint=e=>identity(e).color;
function barStyle(e,width,position){
  const {color,motif,ink}=identity(e);
  const dark=isDarkMark(color);
  return 'data-shade="'+(dark?'dark':'color')+'" data-motif="'+motif+'" data-ink="'+(ink==='#fff'?'light':'dark')+'" style="'+(width==null?'':'width:'+width+'%;')+(position==null?'':'--value:'+position+'%;--color:'+color+';')+'--project:'+color+';--ink-pattern:'+ink+'"';
}
const compact = { 'krate-native-cpu':'Krate CPU','krate-native-gpui':'Krate GPUI','krate-webview':'Krate WebView',
  'react-native-windows':'RN Windows',javascriptcore:'JSC',spidermonkey:'SpiderMonkey','tanstack-start':'TanStack Start',
  'go-net-http':'Go HTTP','react-router':'React Router' };
function barName(e){
  return esc(compact[e.id]||e.name).replace(/([a-z])([A-Z])/g,'$1<wbr>$2').replace('SpiderMonkey','Spider<wbr>Monkey');
}
const entry=e=>cohort?.entries[e.id];
const rankAxis = k => members(sheet).filter(e=>entry(e)?.index!=null&&axisValue(e,k)!=null)
  .sort((a,b)=>(higher(k)?1:-1)*(axisValue(b,k)-axisValue(a,k)) || a.name.localeCompare(b.name));
const scoreNames={index:'Index',...Object.fromEntries(Object.entries(db.axes).map(([k,v])=>[k,v[0]]))};
const formula=()=>axes().map(key=>weights()[key]+'% '+scoreNames[key]).join(' + ');
const metricNames=db.labels;
const parts={speed:'#5575df',memory:'#19a480',cpu:'#8a61c6',output:'#ed8433',graphics:'#d55275',io:'#2996bb',energy:'#bb9336',stability:'#647385'};
const metricLabel=k=>scoreNames[k]||metricNames[k][0];
const unit=k=>scoreNames[k]?'pts':metricNames[k][1];
const higher=k=>!!scoreNames[k]||k==='valid_rps';
const direction=k=>higher(k)?'Higher is better':'Lower is better';
const speedKeys=()=>db.profiles[sheet].metrics.speed.map(m=>m.name);
const outputKey=()=>db.profiles[sheet].metrics.output[0].name;
const memoryKeys=()=>db.profiles[sheet].metrics.memory.map(m=>m.name);
const metricKeys=()=>Object.values(db.profiles[sheet].metrics).flat().map(m=>m.name);
function axisValue(e,k){
  const r=entry(e);
  if(!r)return null;
  if(k==='index')return r.index;
  return r.axes[k]??r.metrics[k]??null;
}
const formatted=(k,n)=>n==null?'—':fmtMetric(k,n);
const withUnit=(k,n)=>n==null?'—':formatted(k,n)+(unit(k)==='%'?'':' ')+unit(k);
const headline=['index','speed','memory'];
const chartTypes=headline.map(metricLabel);
function chartSummary(k){
  if(k==='index')return 'Weighted hardware measurements';
  if(k==='memory')return memoryKeys().length===3?'Median, peak and idle usage':'Median and peak usage';
  return speedSummary[sheet];
}
function scaleMax(k,values){
  if(scoreNames[k])return Math.ceil(Math.max(100,...values)/20)*20;
  const top=Math.max(0.001,...values),magnitude=10**Math.floor(Math.log10(top));
  return Math.ceil(top/magnitude*2)*magnitude/2;
}
const barLabels={
  speed:'Speed',memory:'RAM',cpu:'CPU',output:'Size',graphics:'Render',io:'I/O',energy:'Energy',stability:'Stability',
  cold_lcp_ms:'Cold LCP',interaction_p95_ms:'Interaction p95',repeat_load_ms:'Repeat load',
  cold_build_ms:'Clean build',visible_edit_p95_ms:'Edit p95',warm_build_ms:'Warm build',
  request_p95_ms:'Response p95',cold_request_ms:'First response',first_result_ms:'First result',steady_batch_ms:'Warm batch',
  startup_ms:'Startup',job_p95_ms:'Job p95',input_p95_ms:'Key to paint p95',
  median_rss_mib:'Median',peak_rss_mib:'Peak',idle_rss_mib:'Idle',idle_tree_mib:'Idle'
};
function composition(k){
  const index=k==='index';
  const group=db.profiles[sheet].metrics[k]||[];
  // Rate and duration cannot share a numeric scale.
  const rate=group.find(m=>m.stat==='rate');
  const items=index?axes().map(key=>[key,weights()[key]]):
    group.filter(m=>m!==rate).map(m=>[m.name,m.reference]);
  const colors=index?axes().map(key=>parts[key]):k==='speed'?['#497de5','#82aff5','#5c99ef']:['#29b496','#179879','#78cfaf'];
  const link=index?'?page=methodology#scoring':'?page=methodology#'+sheet;
  const suffix=index?'%':k==='speed'?'ms':'MiB';
  const peak=Math.max(...items.map(([,value])=>value));
  const step=10**Math.floor(Math.log10(peak/4));
  const tick=index?5:step*[1,1.5,2,2.5,3,4,5,6,8,10].find(x=>x*step*4>=peak);
  const steps=Math.ceil(peak/tick);
  const grid=Array.from({length:steps+1},(_,i)=>'<div class="rule" style="bottom:'+100*i/steps+'%"><span>'+
    (tick*i).toLocaleString('en')+(index?'%':'')+'</span></div>').join('');
  const bars=items.map(([key,value],i)=>{
    const name=metricLabel(key);
    const label=index?value+'%':withUnit(key,value);
    const desc=name+' · '+label+(index?' of the Index. ': ' earns 100 points. ')+explain[key];
    return '<a class="reference-bar" href="#chart-'+key+'" aria-label="'+esc(desc)+'" data-hint="'+esc(name+' · '+label)+'" data-explain="'+esc(explain[key])+
      '" style="--height:'+100*value/(tick*steps)+'%;--tint:'+colors[i]+'">'+
      '<i><b>'+esc(index?label:formatted(key,value))+'</b></i><span>'+esc(barLabels[key]||name)+'</span></a>';
  }).join('');
  const note=rate?'Latency · <a href="#chart-valid_rps" class="rate-link">Throughput reference '+esc(reference(rate))+'</a>':esc(chartSummary(k));
  return '<section class="chart composition" aria-label="'+scoreNames[k]+' '+(index?'weights':'references')+'">'+
    '<div class="chart-top"><h2>'+icon(k)+scoreNames[k]+'</h2><small>'+(index?'Index weight':'Reference · <span>'+suffix+'</span>')+'</small></div>'+
    '<p>'+note+'</p><div class="reference-plot '+(index?'weights':'')+'">'+grid+
    '<div class="key" style="--count:'+items.length+'">'+bars+'</div></div>'+
    '<a class="read-method" href="'+link+'">'+(index?'How the Index works':'How we measure '+k)+icon('arrow')+'</a></section>';
}
function reference(m){
  return fmtMetric(m.name,m.reference)+' '+unit(m.name);
}
function planCards(){
  return axes().map(axis=>{
    const group=db.profiles[sheet].metrics[axis];
    return '<section class="metric-card plan-card" id="chart-'+axis+'"><div class="metric-head"><h3>'+
      '<i style="background:'+parts[axis]+'"></i>'+metricLabel(axis)+'</h3><b>'+weights()[axis]+'%</b></div>'+
      '<p class="caption">'+esc(explain[axis])+'</p><div class="rule-label">100-point references</div>'+
      group.map(m=>'<a class="planned" id="chart-'+m.name+'" href="?page=metrics&amp;sheet='+sheet+'&amp;q='+m.name+'">'+
        '<span>'+esc(metricLabel(m.name))+'</span><b>'+esc(reference(m))+'</b>'+icon('arrow')+'</a>').join('')+'</section>';
  }).join('');
}
// Reuse fixed display positions from the original UI mockup. These are drawing
// templates only. Never pass them to entry(), rankAxis(), scoring or export.
const mockBars={
  index:[60.3,79.8,75.1,56.2,83,70,63.3,67.1,62.6,79.6,60.6,56.6,48,71,67,94,69,85,78],
  speed:[59.5,75,87,74,69,84,81,55,79,63,45,66,57,48,94,70,85,60,78],
  memory:[44.4,69,80,94,78,56,79,60,59,75,84,67,57,95,87,74,48,81,70]
};
const selectedBars=new Map();
let references=params.get('demo')==='0';
const previewing=()=>sheet!=='all'&&!cohort&&!references;
const chartValue=(e,k)=>previewing()?mockBars[k][members(sheet).indexOf(e)]:axisValue(e,k);
const products=()=>previewing()?members(sheet):rankAxis('index');
function chartList(k){
  return products().filter(e=>chartValue(e,k)!=null)
    .sort((a,b)=>chartValue(b,k)-chartValue(a,k)||a.name.localeCompare(b.name));
}
function defaultGroup(){
  const pool=products();
  if(previewing()&&sheet==='server'){
    return pool.filter(e=>['krate','next-js','hono','express','fastify','axum'].includes(e.id));
  }
  return pool.slice(0,6);
}
function activeGroup(){
  return selectedBars.get(sheet)||defaultGroup().map(e=>e.id);
}
function chart(k,i){
  const sorted=chartList(k);
  const picked=activeGroup(),leaders=sorted.filter(e=>picked.includes(e.id));
  const max=scaleMax(k,leaders.map(e=>chartValue(e,k)));
  const bars=leaders.map(e=>{
    const val=chartValue(e,k);
    const label=e.name+' · '+metricLabel(k)+' '+withUnit(k,val)+(previewing()?' · Fictional example':'');
    return '<a href="'+profileURL(e)+'" class="bar-item" data-project="'+e.id+'" data-axis="'+k+'" aria-label="'+esc(label)+'" style="--value:'+100*val/max+'%">'+
      '<span class="stick" '+barStyle(e)+'>'+(db.icons.includes(e.icon)?'<img class="bar-mark" src="assets/'+e.icon+'.svg" alt="">':'')+'<strong>'+formatted(k,val)+'</strong></span><span class="bar-caption">'+logo(e)+'<span>'+barName(e)+'</span></span></a>';
  }).join('');
  const grid=[100,75,50,25,0].map(n=>'<div class="rule" style="bottom:'+n+'%"><span>'+short(n*max/100)+'</span></div>').join('');
  const label=chartTypes[i];
  return '<section class="chart" aria-label="'+label+'">'+
    '<div class="chart-top"><h2>'+icon(k)+label+'</h2>'+(previewing()?'<span class="preview-badge">Preview</span>':'')+
    '<button class="zoom" data-zoom="'+k+'" aria-label="Expand '+metricLabel(k)+'" title="View all '+sorted.length+' values">'+icon('enlarge')+'</button></div>'+
    '<p class="chart-note">'+chartSummary(k)+'<span>Points ↑</span></p>'+
    (leaders.length?'<div class="plot"><div class="grid" aria-hidden="true">'+grid+'</div><div class="sticks" style="--slots:'+leaders.length+'">'+bars+'</div></div>':
    '<p class="emptychart">No '+metricLabel(k).toLowerCase()+' data published.</p>')+'</section>';
}
let chartIndex=0;
function markChart(n){
  chartIndex=n;
  Array.from($('switcher').children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===n)));
}
$('switcher').innerHTML=chartTypes.map(k=>'<button>'+k+'</button>').join('');
$('switcher').onclick=e=>{
  if(!e.target.matches('button'))return;
  const n=Array.from($('switcher').children).indexOf(e.target);
  const panel=$('charts').children[n];
  $('charts').scrollLeft=panel.offsetLeft-$('charts').firstElementChild.offsetLeft;
  markChart(n);
};
$('charts').onscroll=()=>{
  if($('charts').children.length!==3)return;
  const step=$('charts').children[1].offsetLeft-$('charts').children[0].offsetLeft;
  if(step>0)markChart(Math.round($('charts').scrollLeft/step));
};
function renderCharts(){
  const show=sheet!=='all';
  $('charts').hidden=$('switcher').hidden=!show;
  markChart(chartIndex);
  $('charts').innerHTML=show?headline.map(previewing()||rankAxis('index').length?chart:composition).join(''):'';
  $('show-references').hidden=!show||!!cohort;
  $('show-references').textContent=references?'Product charts':'References';
  $('choose-products').hidden=!show||products().length<2;
  if(show&&!cohort)$('subtitle').textContent=previewing()?
    'Preview only. These product scores are fictional. No benchmarks have run.':
    'No results published yet. Bars show weights and reference values. Scores can exceed 100.';
  $('project-links').hidden=!show;
  $('project-links').innerHTML=show?'<span>Profiles</span>'+members(sheet).sort((a,b)=>a.name.localeCompare(b.name)).map(e=>
    '<a href="'+profileURL(e)+'" data-hint="'+esc(e.name)+'" aria-label="'+esc(e.name)+'">'+logo(e)+'</a>').join(''):'';
  $('tooltip').hidden=true;$('tooltip').replaceChildren();
}
$('show-references').onclick=()=>{
  references=!references;
  renderCharts();updateURL();
};
$('choose-products').onclick=()=>{
  const selected=new Set(activeGroup());
  const pool=products().sort((a,b)=>a.name.localeCompare(b.name));
  modal('Choose products','<p>Select two to six products for all three charts.'+
    (previewing()?' The scores in this preview are fictional.':'')+'</p>'+
    '<div class="product-options">'+pool.map(e=>'<label><input type="checkbox" value="'+e.id+'" '+
     (selected.has(e.id)?'checked':'')+'>'+logo(e)+esc(e.name)+'</label>').join('')+'</div>'+
    '<div class="selection-actions"><button id="restore-group">Reset</button><button id="clear-group">Clear</button>'+
    '<span id="product-count" role="status"></span><button class="control" id="apply-group">Compare</button></div>');
  const boxes=[...document.querySelectorAll('.product-options input')];
  const values=()=>boxes.filter(b=>b.checked).map(b=>b.value);
  function refresh(){
    const count=values().length;
    for(const box of boxes)box.disabled=!box.checked&&count>=6;
    $('product-count').textContent=count+' of 6';
    $('apply-group').disabled=count<2;
  }
  boxes.forEach(box=>box.onchange=refresh);
  $('clear-group').onclick=()=>{boxes.forEach(b=>b.checked=false);refresh()};
  $('restore-group').onclick=()=>{
    const defaults=defaultGroup().map(e=>e.id);
    boxes.forEach(b=>b.checked=defaults.includes(b.value));refresh();
  };
  $('apply-group').onclick=()=>{
    selectedBars.set(sheet,values());dialog.close();renderCharts();updateURL();
  };
  refresh();
};
function fullChart(k){
  const list=chartList(k);
  const max=scaleMax(k,list.map(e=>chartValue(e,k)));
  modal(metricLabel(k)+(previewing()?' · Preview':''),'<p>'+esc(titles[sheet])+' · '+unit(k)+' · '+direction(k)+' · '+
    (previewing()?'Fictional scores for layout preview only.':esc(cohort.environment))+'</p>'+
    '<div class="ranklist">'+list.map(e=>{
      const v=chartValue(e,k);
      return '<a href="'+profileURL(e)+'" data-inspect="'+e.id+'">'+logo(e)+'<span>'+esc(e.name)+'</span><span class="rail"><i '+barStyle(e,100*v/max)+'></i></span><b>'+formatted(k,v)+'</b></a>';
    }).join('')+'</div>'+'<p>'+esc(explain[k])+'</p><a class="text" href="?page=methodology#scoring">Scoring methodology '+icon('arrow')+'</a>'+(!list.length?'<p>No published values.</p>':''));
}
function highlight(btn){
  if(tool||isGuide)return;
  const tooltip=$('tooltip');
  for(const panel of $('charts').children){
    const bars=[...panel.querySelectorAll('.bar-item')];
    const match=btn && bars.some(bar=>bar.dataset.project===btn.dataset.project);
    for(const bar of bars) bar.classList.toggle('dim',!!match && bar.dataset.project!==btn.dataset.project);
  }
  if(!btn || dialog.open){tooltip.hidden=true;tooltip.replaceChildren();return}
  const e=db.tools.find(t=>t.id===btn.dataset.project);
  tooltip.innerHTML='<strong>'+esc(e.name)+'</strong>'+
    headline.map(k=>'<div class="'+(btn.dataset.axis===k?'emphasis':'')+'"><span>'+metricLabel(k)+'</span><b>'+withUnit(k,chartValue(e,k))+'</b></div>').join('');
  tooltip.innerHTML+='<p>'+(previewing()?'Fictional preview · No measurements':esc(resultSummary(e,btn.dataset.axis)))+'</p>';
  tooltip.hidden=false;
  const box=btn.querySelector('.stick').getBoundingClientRect();
  tooltip.style.left=Math.max(8,Math.min(innerWidth-tooltip.offsetWidth-8,box.x+box.width/2-tooltip.offsetWidth/2))+'px';
  tooltip.style.top=Math.max(6,box.top-tooltip.offsetHeight-26)+'px';
}
const fmtMetric=(name,v)=>v.toLocaleString('en',{maximumFractionDigits:v!==0&&Math.abs(v)<.1?5:name.startsWith('cpu_')||name==='energy_j'?3:1});
function detailCard(k,title,summary,rows,more=''){
  return '<section class="metric-card"><div class="metric-head"><h3>'+esc(title)+'</h3></div><p>'+esc(summary)+'</p><p class="caption">'+esc(explain[k])+'</p>'+more+
    '<div class="metric-list">'+rows.join('')+'</div></section>';
}
function metricRow(e,k,bars,value,description){
  return '<a href="'+profileURL(e)+'" class="metric-row"'+resultAttrs(e,k)+' data-inspect="'+e.id+'" aria-label="'+esc(e.name+' · '+description)+'">'+
    '<span class="metric-name">'+logo(e)+esc(e.name)+'</span><span class="track">'+bars+'</span><b>'+value+'</b></a>';
}
function toolBar(e,width){
  return '<i '+barStyle(e,width)+'></i>';
}
function metricBar(color,width){
  return '<i style="background:'+color+';width:'+Math.max(0,width)+'%"></i>';
}
function detailedCharts(){
  if(sheet==='all')return '';
  const entries=rankAxis('index');
  if(!entries.length)return limits()+planCards();
  const ceiling=scaleMax('index',entries.map(e=>entry(e).index));
  const key='<div class="parts">'+axes().map(k=>'<span><i style="background:'+parts[k]+'"></i>'+scoreNames[k]+' '+weights()[k]+'%</span>').join('')+'</div>';
  const scores=entries.map(e=>{
    const r=entry(e);
    const bars=axes().map(k=>metricBar(parts[k],r.axes[k]*weights()[k]/ceiling)).join('');
    return metricRow(e,'index',bars,formatted('index',r.index),'Index '+withUnit('index',r.index));
  });
  const cards=[detailCard('index','Index breakdown','Contributions in points · 100 is the reference',scores,key)];
  for(const k of [...axes(),...metricKeys()]){
    const sorted=rankAxis(k);
    if(!sorted.length)continue;
    const scale=scaleMax(k,sorted.map(t=>axisValue(t,k)));
    const rows=sorted.map(e=>metricRow(e,k,toolBar(e,100*axisValue(e,k)/scale),formatted(k,axisValue(e,k)),metricLabel(k)+' '+withUnit(k,axisValue(e,k))));
    cards.push(detailCard(k,metricLabel(k),unit(k)+' · '+direction(k)+' · '+(scoreNames[k]?'mean score':'median across blocks'),rows));
  }
  return limits()+peerCharts(entries)+cards.join('');
}
let preferredView=params.get('view')==='table'?'table':'charts';
function renderView(){
  const available=sheet!=='all';
  const table=!available||preferredView==='table';
  $('analysis').classList.toggle('table-only',!available);
  $('detail-heading').textContent=available?'Detailed analysis':sheet==='all'?'Tool directory':'Project details';
  $('workload').hidden=sheet==='all';
  $('views').hidden=!available;
  $('details-panel').hidden=table;
  $('table-panel').hidden=!table;
  const grid=$('details-panel').querySelector('.chart-grid');
  grid.innerHTML=table?'':detailedCharts();
  if(!table)improveCharts(grid);
  else trackSection=()=>{};
  $('view-table').setAttribute('aria-selected',String(table));
  $('view-charts').setAttribute('aria-selected',String(!table));
  $('view-table').tabIndex=table?0:-1;
  $('view-charts').tabIndex=table?-1:0;
  $('legend').innerHTML=available?(cohort?(table?'Higher scores are better · 100 is the reference':'Select a tool to open its profile'):(table?'Project details · no measured rankings':'Protocol '+db.version+' · reference values')):'';
  $('compare').hidden=!table||!chosen.size;
}
function pickView(view){
  preferredView=view;
  renderView();updateURL();
}
$('view-charts').onclick=()=>pickView('charts');
$('view-table').onclick=()=>pickView('table');
$('views').onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const view=e.key==='Home'?'charts':e.key==='End'?'table':preferredView==='charts'?'table':'charts';
  pickView(view);$('view-'+view).focus();
};
const raw = (e,k) => {
  if(k==='category') return sheets[sheet==='all'?e.tabs[0]:sheet];
  if(k==='owner') return e.repo.split('/')[0];
  if(k==='index') return entry(e)?.index;
  if(k==='version') return entry(e)?.version;
  if(k.startsWith('axis:')) return entry(e)?.axes[k.slice(5)];
  if(k.startsWith('metric:')) return axisValue(e,k.slice(7));
  return e[k];
};
function display(e,k){
  const v=raw(e,k);
  if(k==='name') return '<a href="'+profileURL(e)+'" class="detail" data-open="'+e.id+'">'+logo(e)+'<span>'+esc(v)+'</span></a>';
  if(k==='repo') return repoLink(e);
  if(k==='language' && v) return '<span class="language"><i style="background:'+(colors[v]||'#878c9a')+'"></i>'+esc(v)+'</span>';
  if(k==='category') return '<span class="tag">'+esc(v)+'</span>';
  if(k==='index' && entry(e)?.failed.length) return '<span class="failed">Ineligible</span>';
  if(v==null) return '<span class="missing" title="'+(k==='license'?'No single SPDX identifier':'No published measurement')+'">—</span>';
  if(k.startsWith('metric:'))return formatted(k.slice(7),v);
  if(k==='index') return '<b class="total-score">'+formatted(k,v)+'</b>';
  if(k.startsWith('axis:')) return '<span class="cell-score"><i class="rail" style="--value:'+(100*v/axisCeilings[k.slice(5)])+'%"><i '+barStyle(e)+'></i></i>'+formatted(k.slice(5),v)+'</span>';
  return esc(typeof v==='number' && k!=='created' ? +v.toFixed(2) : v);
}
function colMenu(){
  $('pick').innerHTML='<strong>Visible columns</strong>'+Object.entries(options).filter(([k])=>k!=='name').map(([k,v])=>
    '<label><input type="checkbox" value="'+k+'" '+(columns.includes(k)?'checked':'')+'>'+esc(v)+'</label>').join('')+'<button id="defaults">Restore defaults</button>';
  $('defaults').onclick=()=>{columns=initial();colMenu();render()};
}
let axisCeilings={};
function initial(){
  if(sheet==='all')return ['name','category','language','license','created','repo'];
  if(cohort)return ['name','index',...axes().map(k=>'axis:'+k),'version',...metricKeys().map(k=>'metric:'+k),'stack','repo'];
  return ['name','stack','language','license','created','repo'];
}
function setSheet(key,first=false){
  sheet=key;
  if(!dialog.open) $('body').replaceChildren();
  cohort=db.results.find(c=>c.track===sheet);
  axisCeilings=cohort?Object.fromEntries(axes().map(k=>[k,scaleMax(k,rankAxis(k).map(e=>axisValue(e,k)))])):{};
  if(first&&sheet!=='all'&&params.has('products')&&(!references||cohort)){
    const valid=new Set(products().map(e=>e.id));
    const ids=[...new Set(params.get('products').split(','))].filter(id=>valid.has(id));
    if(ids.length>=2&&ids.length<=6)selectedBars.set(sheet,ids);
  }
  columns=initial();
  options={name:primary[sheet],category:'Category',stack:'Stack',language:'Repo language',license:'License',created:'Created',repo:'Repository',owner:'Owner'};
  if(sheet!=='all'){
    delete options.category;
    options.index='Index';
    options.version='Tested version';
    for(const axis of axes()) options['axis:'+axis]=scoreNames[axis];
    for(const k of metricKeys())options['metric:'+k]=metricLabel(k)+' ('+unit(k)+')';
  }
  $('sheets').innerHTML=Object.entries(sheets).map(([k,v])=>'<button data-sheet="'+k+'" '+(k===sheet?'aria-current="page"':'')+'>'+v+'<span>'+members(k).length+'</span></button>').join('');
  $('sheets').querySelector('[aria-current]').scrollIntoView({inline:'nearest',block:'nearest'});
  const languages=[...new Set(members(sheet).map(e=>e.language).filter(Boolean))].sort();
  $('filter').innerHTML='<option value="">All languages</option>'+languages.map(l=>'<option>'+esc(l)+'</option>').join('');
  $('order').innerHTML='<option value="name">Name A–Z</option><option value="-name">Name Z–A</option><option value="-created">Newest repo</option><option value="created">Oldest repo</option>'+(cohort?'<option value="-index">Highest Index</option>'+axes().map(k=>'<option value="-axis:'+k+'">Highest '+scoreNames[k]+'</option>').join(''):'');
  $('q').value=first?params.get('q')||'':'';
  if(first && languages.includes(params.get('lang'))) $('filter').value=params.get('lang');
  const by=(first && params.get('by')) || (cohort?'-index':'name');
  sort=Object.hasOwn(options,by.replace(/^-/,""))?by.replace(/^-/,""):'name';
  desc=by.startsWith('-');
  chosen.clear();
  $('heading').textContent=titles[key];
  $('browse-projects').hidden=key==='all';
  $('browse-projects').innerHTML=icon('table')+'Browse '+members(sheet).length+' tools';
  $('browse-projects').href='?sheet='+sheet+'&view=table#analysis';
  $('subtitle').textContent=key==='all'?'Browse '+db.tools.length+' tools across six workloads. Select up to four to compare.':
    cohort?(rankAxis('index').length?cohort.environment+' · 100 is the reference. Scores can go higher.':'No eligible results in this study. Showing the scoring rules.'):
    'No results published yet. Bars show weights and reference values. Scores can exceed 100.';
  document.querySelector('.news').hidden=key==='all';
  $('legend').textContent='Project details';
  $('workload').href=guideLink('methodology',key);
  document.querySelector('.tablebox').scrollTo(0,0);
  markChart(0);$('charts').scrollLeft=0;
  $('foot').textContent='GitHub metadata · '+date;
  colMenu();render();renderView();
}
function updateURL(){
  const url=new URL(location.href);
  url.search='';
  if(preferredView==='table')url.searchParams.set('view','table');
  if(references&&!cohort)url.searchParams.set('demo','0');
  if(selectedBars.has(sheet)&&(!references||cohort))url.searchParams.set('products',selectedBars.get(sheet).join(','));
  if(url.hash.startsWith('#chart-')&&preferredView==='table')url.hash='analysis';
  if(sheet!=='web') url.searchParams.set('sheet',sheet);
  if($('q').value) url.searchParams.set('q',$('q').value);
  if($('filter').value) url.searchParams.set('lang',$('filter').value);
  if((desc?'-':'')+sort!==((cohort)?'-index':'name')) url.searchParams.set('by',(desc?'-':'')+sort);
  if(location.protocol!=='file:') history.replaceState(null,'',url);
}
function render(){
  const terms=$('q').value.trim().toLowerCase().split(/\s+/);
  visible=members(sheet).filter(e=>{
    const hay=[e.name,e.repo,e.stack,e.language,e.license,...e.tabs.map(t=>sheets[t])].join(' ').toLowerCase();
    return terms.every(v=>hay.includes(v)) && (!$('filter').value||e.language===$('filter').value);
  }).sort((a,b)=>{
    const x=raw(a,sort),y=raw(b,sort);
    const diff=typeof x==='number'?x-y:String(x).localeCompare(String(y),'en',{numeric:true,sensitivity:'base'});
    return (x==null||y==null?Number(x==null)-Number(y==null):diff*(desc?-1:1))||a.name.localeCompare(b.name,'en');
  });
  const code=(desc?'-':'')+sort;
  $('order').querySelector('.custom')?.remove();
  if(![...$('order').options].some(o=>o.value===code)){
    const custom=new Option(options[sort]+(desc?' ↓':' ↑'),code);
    custom.className='custom';$('order').add(custom);
  }
  $('order').value=code;
  $('heads').innerHTML='<tr><th class="select"><span class="sr">Compare</span></th>'+columns.map(k=>
    '<th scope="col" aria-sort="'+(sort===k?(desc?'descending':'ascending'):'none')+'"><button data-sort="'+k+'">'+esc(options[k])+icon(k===sort?(desc?'desc':'asc'):'sort')+'</button></th>').join('')+'<th scope="col"><span class="sr">View profile</span></th></tr>';
  $('rows').innerHTML=visible.map(e=>'<tr data-id="'+e.id+'"><td class="select"><input type="checkbox" value="'+e.id+'" aria-label="Compare '+esc(e.name)+'"></td>'+
    columns.map(k=>'<td'+(k==='index'||k.startsWith('metric:')||k.startsWith('axis:')?resultAttrs(e,k==='index'?'index':k.split(':')[1]):'')+'>'+display(e,k)+'</td>').join('')+'<td><a href="'+profileURL(e)+'" class="expand" data-open="'+e.id+'" aria-label="View '+esc(e.name)+'">'+icon('right')+'</a></td></tr>').join('');
  $('empty').hidden=visible.length>0;
  $('counter').textContent=visible.length+' of '+members(sheet).length+' tools';
  renderCharts();updateSelection();updateURL();
}
function updateSelection(){
  for(const input of $('rows').querySelectorAll('input')){
    input.checked=chosen.has(input.value);input.disabled=!input.checked&&chosen.size>=4;
    input.closest('tr').classList.toggle('checked',input.checked);
  }
  $('compare').hidden=!chosen.size||$('table-panel').hidden;
  $('selected').textContent=chosen.size+' of 4 selected';
  $('show').disabled=chosen.size<2;
}
const dialog=document.querySelector('dialog');
function modal(title,html){
  highlight(null);$('title').textContent=title;$('body').innerHTML=html;
  dialog.showModal();$('body').scrollTop=0;
}
function breakdown(items){
  return '<dl>'+items.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>';
}
function compare(){
  const group=[...chosen].map(id=>db.tools.find(e=>e.id===id));
  const keys=Object.keys(options).slice(1);
  modal('Compare tools','<p>'+esc(sheets[sheet])+' · '+(cohort?esc(cohort.environment):'Project details only. No scores are available in this view.')+'</p><div class="matrix"><table><thead><tr><th>Field</th>'+group.map(e=>'<th><a href="'+profileURL(e)+'">'+esc(e.name)+'</a></th>').join('')+'</tr></thead><tbody>'+keys.map(k=>'<tr><th>'+esc(options[k])+'</th>'+group.map(e=>'<td>'+display(e,k)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');
}
function download(){
  const csv=rows=>rows.map(values=>values.map(v=>{
    const s=String(v??'');return '"'+(/^[=+@\-\t\r]/.test(s)?"'":"")+s.replaceAll('"','""')+'"';
  }).join(',')).join('\r\n');
  const text=csv([columns.map(k=>options[k]),...visible.map(e=>columns.map(k=>
    k==='index'&&entry(e)?.failed.length?'Ineligible':raw(e,k)))]);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));
  a.download='web-analysis-'+sheet+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
$('sheets').onclick=e=>{const btn=e.target.closest('[data-sheet]');if(btn){setSheet(btn.dataset.sheet);$('sheets').querySelector('[aria-current]').focus({preventScroll:true})}};
$('heads').onclick=e=>{const k=e.target.closest('[data-sort]')?.dataset.sort;if(k){desc=k===sort?!desc:(['created','index'].includes(k)||k.startsWith('axis:')||(k.startsWith('metric:')&&higher(k.slice(7))));sort=k;render();$('heads').querySelector('[data-sort="'+k+'"]').focus({preventScroll:true})}};
$('rows').onchange=e=>{const t=e.target;if(t.checked) chosen.add(t.value);else chosen.delete(t.value);updateSelection()};

$('browse-projects').onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();pickView('table');$('analysis').scrollIntoView();$('q').focus({preventScroll:true});
};
$('charts').addEventListener('click',e=>{
  if(e.target.closest('.composition a[href^="#chart-"]')&&preferredView==='table')pickView('charts');
});
$('charts').onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn) return;
  highlight(null);
  if(btn.dataset.zoom) fullChart(btn.dataset.zoom);
};
$('charts').onpointerover=e=>{if(e.pointerType!=='touch')highlight(e.target.closest('.bar-item'))};
$('charts').onpointerleave=()=>highlight(null);
$('charts').onfocusin=e=>highlight(e.target.closest('.bar-item'));
$('charts').onfocusout=()=>highlight(null);
window.addEventListener('scroll',()=>highlight(null),{passive:true});
window.addEventListener('resize',()=>highlight(null));

$('close').onclick=()=>dialog.close();
dialog.onclose=()=>{if(!dialog.open) $('body').replaceChildren()};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('q').oninput=$('filter').onchange=render;
$('order').onchange=e=>{sort=e.target.value.replace(/^-/,'');desc=e.target.value.startsWith('-');render()};
$('clear').onclick=()=>{chosen.clear();updateSelection()};
$('show').onclick=compare;
$('csv').onclick=download;
$('reset').onclick=()=>{$('q').value=$('filter').value='';render();$('q').focus()};
function picker(open){
  $('pick').hidden=!open;$('columns').setAttribute('aria-expanded',String(open));
}
$('columns').onclick=()=>picker($('pick').hidden);
$('pick').onchange=e=>{
  const k=e.target.value;
  if(e.target.checked)columns.push(k);
  else columns=columns.filter(v=>v!==k);
  render();
};
document.addEventListener('click',e=>{if(!tool&&!isGuide&&!e.target.closest('.columns'))picker(false)});
document.addEventListener('keydown',e=>{
  if(dialog.open||tool||isGuide)return;
  if(e.key==='Escape') picker(false);
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!['INPUT','SELECT'].includes(e.target.tagName)){e.preventDefault();pickView('table');$('q').focus()}
});

function startDirectory(){
  setSheet(sheet,true);
  if(location.hash)$(location.hash.slice(1))?.scrollIntoView();
}

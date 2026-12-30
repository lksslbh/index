'use strict';
const db = window.KRATE_INDEX;
const $ = id => document.getElementById(id);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const glyphs = {
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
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

const guideMenu=$('guide-menu');
function dismissGuideMenu(event){
  if(guideMenu.open&&!guideMenu.contains(event.target))guideMenu.open=false;
}
document.addEventListener('click',dismissGuideMenu);
document.addEventListener('focusin',dismissGuideMenu);
guideMenu.addEventListener('keydown',event=>{
  if(!['ArrowDown','ArrowUp'].includes(event.key))return;
  event.preventDefault();
  guideMenu.open=true;
  const links=[...guideMenu.querySelectorAll('a')];
  const i=links.indexOf(event.target);
  if(event.key==='ArrowDown')(links[i+1]||links[0]).focus();
  else (i>0?links[i-1]:links.at(-1)).focus();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&guideMenu.open){
    guideMenu.open=false;
    guideMenu.querySelector('summary').focus();
  }
});

const sheetButtons = [...$('sheets').querySelectorAll('[data-sheet]:enabled')];
const sheets = Object.fromEntries(sheetButtons.map(({dataset})=>[dataset.sheet,dataset.label]));
const primary = {all:'Tool',web:'Framework',tooling:'Build tool',server:'Server',engine:'Engine',runtime:'Runtime',native:'Toolkit'};
const colors = {'Rust':'#b65c39','TypeScript':'#3073b7','JavaScript':'#edcc29','Go':'#00a9ca','C++':'#ea5389','C':'#555','Python':'#3777a8','Dart':'#20b4ac','C#':'#5d9925'};
const params = new URLSearchParams(location.search);
if(params.has('study')&&!db.datasets.web.days.some(day=>day.plans.some(c=>c.plan===params.get('study'))))params.delete('study');
if(!params.has('page')&&!params.has('tool')){
  const anchor={'#scores':'#analysis','#metrics':'#chart-cold-page-load-lcp','#comparison':'#heading'}[location.hash];
  if(anchor)location.hash=anchor;
  if(location.hash==='#methodology')location.replace('?page=methodology');
}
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
for(const button of sheetButtons)button.querySelector('span').textContent=members(button.dataset.sheet).length;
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
function barName(e){return esc(e.name).replace('SvelteKit','Svelte<wbr>Kit').replace('Vite + React','Vite +<wbr> React')}
const entry=e=>cohort?.entries[e.id];
const rankAxis = k => members(sheet).filter(e=>eligible(e)&&axisValue(e,k)!=null)
  .sort((a,b)=>(higher(k)?1:-1)*(axisValue(b,k)-axisValue(a,k)) || a.name.localeCompare(b.name));
const scoreNames={index:'Index',...Object.fromEntries(Object.entries(db.axes).map(([k,v])=>[k,v[0]]))};
const percent=w=>Number(w.toFixed(2))+'%';
const formula=()=>axes().map(key=>percent(weights()[key])+' '+scoreNames[key]).join(' + ');
const metricNames=db.labels;
const parts={responsiveness:'#5575df',loading:'#2395ad',deployment:'#ed8433',delivery:'#bc602d',rendering:'#d55275',sustained:'#647385',speed:'#5575df',memory:'#19a480',cpu:'#8a61c6',output:'#ed8433',graphics:'#d55275',io:'#2996bb',stability:'#647385'};
const metricLabel=k=>scoreNames[k]||metricNames[k][0];
const unit=k=>scoreNames[k]?'pts':metricNames[k][1];
const higher=k=>!!scoreNames[k]||k==='valid_rps';
const direction=k=>higher(k)?'Higher is better':'Lower is better';
const speedKeys=()=>db.profiles[sheet].metrics[usePilot?'loading':'speed'].map(m=>m.name);
const outputKey=()=>db.profiles[sheet].metrics[usePilot?'deployment':'output'][0].name;
const memoryKeys=()=>db.profiles[sheet].metrics.memory.map(m=>m.name);
const metricKeys=()=>Object.values(db.profiles[sheet].metrics).flat().map(m=>m.name);
function axisValue(e,k){
  const r=entry(e);
  if(!r)return null;
  if(k==='index')return r.index;
  return r.axes[k]??r.metrics[k]??null;
}
const formatted=(k,n)=>n==null?'—':scoreNames[k]?n.toFixed(1):fmtMetric(k,n);
const withUnit=(k,n)=>n==null?'—':formatted(k,n)+(unit(k)==='%'?'':' ')+unit(k);
glyphs.loading=glyphs.speed;
const headline=['index',usePilot?'loading':'speed','memory'];
const chartTypes=headline.map(metricLabel);
function chartSummary(k){
  if(cohort?.pilot)return {index:'Weighted score across eight categories',loading:cohort.pilot==='dynamic'?'Readiness and server response':'Cold and repeat readiness',memory:'Median, peak and retained memory'}[k];
  if(k==='index')return 'Weighted score across seven categories';
  if(k==='memory')return memoryKeys().length===3?'Median, peak and idle usage':'Median and peak usage';
  return speedSummary[sheet];
}
function scaleMax(k,values){
  if(scoreNames[k])return usePilot?Math.ceil(Math.max(100,...values)/20)*20:db.scoring.maximum;
  const top=Math.max(0.001,...values),magnitude=10**Math.floor(Math.log10(top));
  return Math.ceil(top/magnitude*2)*magnitude/2;
}
const barLabels={
  speed:'Speed',memory:'RAM',cpu:'CPU',output:'Size',graphics:'Render',io:'I/O',stability:'Stability',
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
    const label=index?percent(value):withUnit(key,value);
    const desc=name+' · '+label+(index?' of the Index. ': ' earns 50 points. ')+explain[key];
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
      '<i style="background:'+parts[axis]+'"></i>'+metricLabel(axis)+'</h3><b>'+percent(weights()[axis])+'</b></div>'+
      '<p class="caption">'+esc(explain[axis])+'</p><div class="rule-label">50-point references</div>'+
      group.map(m=>'<a class="planned" id="chart-'+m.name+'" href="?page=metrics&amp;sheet='+sheet+'&amp;q='+m.name+'">'+
        '<span>'+esc(metricLabel(m.name))+'</span><b>'+esc(reference(m))+'</b>'+icon('arrow')+'</a>').join('')+'</section>';
  }).join('');
}
const products=()=>sheet==='all'?members('all'):rankAxis('index');
const defaultGroup=()=>products();
const activeGroup=()=>chosen.size?[...chosen]:defaultGroup().map(e=>e.id);
const chartList=k=>rankAxis(k);
const plotted=k=>chosen.size?chartList(k).filter(e=>chosen.has(e.id)):chartList(k);
function chart(k,i){
  const sorted=chartList(k);
  const leaders=plotted(k);
  const max=scaleMax(k,leaders.map(e=>axisValue(e,k)));
  const bars=leaders.map(e=>{
    const val=axisValue(e,k);
    const label=e.name+' · '+metricLabel(k)+' '+withUnit(k,val);
    return '<a href="'+profileURL(e)+'" class="bar-item" data-project="'+e.id+'" data-axis="'+k+'" aria-label="'+esc(label)+'" style="--value:'+100*val/max+'%">'+
      '<span class="stick" '+barStyle(e)+'>'+(db.icons.includes(e.icon)?'<img class="bar-mark" src="assets/'+e.icon+'.svg" alt="">':'')+'<strong>'+formatted(k,val)+'</strong></span><span class="bar-caption">'+logo(e)+'<span>'+barName(e)+'</span></span></a>';
  }).join('');
  const grid=[100,75,50,25,0].map(n=>'<div class="rule" style="bottom:'+n+'%"><span>'+short(n*max/100)+'</span></div>').join('');
  const label=chartTypes[i];
  return '<section class="chart" aria-label="'+label+'">'+
    '<div class="chart-top"><h2>'+icon(k)+label+'</h2>'+
    '<button class="export-chart" data-export="'+k+'" '+(leaders.length?'':'disabled')+' aria-label="Share or download '+label+'" title="Share or download">'+icon('download')+'</button>'+
    '<button class="zoom" data-zoom="'+k+'" aria-label="Expand '+metricLabel(k)+'" title="View all '+sorted.length+' values">'+icon('enlarge')+'</button></div>'+
    '<p class="chart-note">'+chartSummary(k)+'<span>'+(usePilot?'Ref. 100':'0–100')+' ↑</span></p>'+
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
  $('charts').innerHTML=show?headline.map(rankAxis('index').length?chart:composition).join(''):'';
  studyControls();
  $('requirements').hidden=!show;
  $('open-group').hidden=!show||chosen.size<2;
  $('open-group').textContent='Compare '+chosen.size;
  renderLeaders();
  $('project-links').hidden=!show;
  $('project-links').innerHTML=show?'<span>Profiles</span>'+members(sheet).sort((a,b)=>a.name.localeCompare(b.name)).map(e=>
    '<a href="'+profileURL(e)+'" data-hint="'+esc(e.name)+'" aria-label="'+esc(e.name)+'">'+logo(e)+'</a>').join(''):'';
  $('tooltip').hidden=true;$('tooltip').replaceChildren();
}
$('choose-products').onclick=()=>{
  const selected=new Set(activeGroup());
  const pool=products().sort((a,b)=>a.name.localeCompare(b.name));
  modal('Choose products','<p>Choose at least two frameworks to compare on the charts and in the table.</p>'+
    '<div class="product-options">'+pool.map(e=>'<label><input type="checkbox" value="'+e.id+'" '+
     (selected.has(e.id)?'checked':'')+'>'+logo(e)+esc(e.name)+'</label>').join('')+'</div>'+
    '<div class="selection-actions"><button id="restore-group">Reset</button><button id="clear-group">Clear</button>'+
    '<span id="product-count" role="status"></span><button class="control" id="apply-group">Apply</button></div>');
  const boxes=[...document.querySelectorAll('.product-options input')];
  const values=()=>boxes.filter(b=>b.checked).map(b=>b.value);
  function refresh(){
    const count=values().length;
    $('product-count').textContent=count+' of '+boxes.length;
    $('apply-group').disabled=count<2;
  }
  boxes.forEach(box=>box.onchange=refresh);
  $('clear-group').onclick=()=>{boxes.forEach(b=>b.checked=false);refresh()};
  $('restore-group').onclick=()=>{
    const defaults=defaultGroup().map(e=>e.id);
    boxes.forEach(b=>b.checked=defaults.includes(b.value));refresh();
  };
  $('apply-group').onclick=()=>{
    chosen=new Set(values());dialog.close();syncSelection();
  };
  refresh();
};
function fullChart(k){
  const list=chartList(k);
  const max=scaleMax(k,list.map(e=>axisValue(e,k)));
  modal(metricLabel(k),'<p>'+esc(titles[sheet])+' · '+unit(k)+' · '+direction(k)+' · '+esc(studyLabel(cohort))+'</p>'+
    '<div class="ranklist">'+list.map(e=>{
      const v=axisValue(e,k);
      return '<a href="'+profileURL(e)+'" data-inspect="'+e.id+'">'+logo(e)+'<span>'+esc(e.name)+'</span><span class="rail"><i '+barStyle(e,100*v/max)+'></i></span><b>'+formatted(k,v)+'</b></a>';
    }).join('')+'</div>'+'<p>'+esc(explain[k])+'</p><a class="text" href="'+guideLink('methodology','scoring')+'">Scoring methodology '+icon('arrow')+'</a>'+(!list.length?'<p>No published values.</p>':''));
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
    headline.map(k=>'<div class="'+(btn.dataset.axis===k?'emphasis':'')+'"><span>'+metricLabel(k)+'</span><b>'+withUnit(k,axisValue(e,k))+'</b></div>').join('');
  tooltip.innerHTML+='<p>'+esc(resultSummary(e,btn.dataset.axis))+'</p>';
  tooltip.hidden=false;
  const box=btn.querySelector('.stick').getBoundingClientRect();
  tooltip.style.left=Math.max(8,Math.min(innerWidth-tooltip.offsetWidth-8,box.x+box.width/2-tooltip.offsetWidth/2))+'px';
  tooltip.style.top=Math.max(6,box.top-tooltip.offsetHeight-26)+'px';
}
const fmtMetric=(name,v)=>v.toLocaleString('en',{maximumFractionDigits:v!==0&&Math.abs(v)<.1?5:name.startsWith('cpu_')?3:1});
function detailCard(k,title,summary,rows,more=''){
  return '<section class="metric-card"><div class="metric-head"><h3>'+esc(title)+'</h3></div><p>'+esc(summary)+'</p><p class="caption">'+esc(explain[k])+'</p>'+more+
    '<div class="metric-list">'+rows.join('')+'</div></section>';
}
function metricRow(e,k,bars,value,description){
  return '<a href="'+profileURL(e)+'" class="metric-row"'+resultAttrs(e,k)+' data-inspect="'+e.id+'" aria-label="'+esc(e.name+' · '+description)+'">'+
    '<span class="metric-name">'+logo(e)+esc(e.name)+'</span><span class="track">'+bars+'</span><b>'+value+'</b></a>';
}
function axisBase(k){
  return Math.min(0,...rankAxis(k).map(e=>axisValue(e,k)));
}
function signedBar(e,value,low,high){
  if(low>=0)return toolBar(e,100*value/high);
  const start=100*(Math.min(value,0)-low)/(high-low);
  const width=100*Math.abs(value)/(high-low);
  return '<span class="signed-bar" style="--zero:'+(-100*low/(high-low))+'%;--start:'+start+'%">'+toolBar(e,width)+'</span>';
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
  const key='<div class="parts">'+axes().map(k=>'<span><i style="background:'+parts[k]+'"></i>'+scoreNames[k]+' '+percent(weights()[k])+'</span>').join('')+'</div>';
  const losses=r=>axes().reduce((sum,k)=>sum+Math.max(0,-r.axes[k])*weights()[k]/100,0);
  const offset=Math.max(...entries.map(t=>losses(entry(t))));
  const span=ceiling+2*offset;
  const scores=entries.map(e=>{
    const r=entry(e);
    const ordered=axes().sort((a,b)=>Number(r.axes[a]>=0)-Number(r.axes[b]>=0));
    const segments=ordered.map(k=>metricBar(parts[k],Math.abs(r.axes[k])*weights()[k]/span)).join('');
    const bars=offset?'<span class="signed-bar" style="--zero:'+100*offset/span+'%">'+metricBar('transparent',100*(offset-losses(r))/span)+segments+'</span>':segments;
    return metricRow(e,'index',bars,formatted('index',r.index),'Index '+withUnit('index',r.index));
  });
  const cards=[detailCard('index','Index breakdown',offset?'Negative contributions appear left of zero.':'Contributions in points · '+db.scoring.reference+' is the reference',scores,key)];
  for(const k of [...axes(),...metricKeys()]){
    const sorted=rankAxis(k);
    if(!sorted.length)continue;
    const scale=scaleMax(k,sorted.map(t=>axisValue(t,k)));
    const rows=sorted.map(e=>metricRow(e,k,signedBar(e,axisValue(e,k),axisBase(k),scale),formatted(k,axisValue(e,k)),metricLabel(k)+' '+withUnit(k,axisValue(e,k))));
    cards.push(detailCard(k,metricLabel(k),unit(k)+' · '+direction(k)+' · '+(scoreNames[k]?'mean score':cohort?.cells?rawNote(cohort):'median across blocks'),rows));
  }
  return limits()+peerCharts(entries)+cards.join('');
}
let preferredView=['history','charts','table'].includes(params.get('view'))?params.get('view'):'charts';
function renderView(){
  const available=sheet!=='all';
  const historical=available&&hasHistory();
  if(!historical&&preferredView==='history')preferredView='charts';
  const table=!available||preferredView==='table';
  const trends=available&&preferredView==='history';
  $('view-history').hidden=!historical;
  $('history-panel').hidden=!trends;
  $('view-history').tabIndex=trends?0:-1;
  $('view-history').setAttribute('aria-selected',String(trends));
  if(trends)renderHistory();
  $('analysis').classList.toggle('table-only',!available);
  $('detail-heading').textContent=available?'Detailed analysis':sheet==='all'?'Tool directory':'Project details';
  $('workload').hidden=sheet==='all';
  $('views').hidden=!available;
  $('details-panel').hidden=table||trends;
  $('table-panel').hidden=!table;
  const grid=$('details-panel').querySelector('.chart-grid');
  grid.innerHTML=table||trends?'':detailedCharts();
  if(!table&&!trends)improveCharts(grid);
  else trackSection=()=>{};
  $('view-table').setAttribute('aria-selected',String(table));
  $('view-charts').setAttribute('aria-selected',String(!table&&!trends));
  $('view-table').tabIndex=table?0:-1;
  $('view-charts').tabIndex=table||trends?-1:0;
  $('legend').innerHTML=cohort?.cells?esc(cohort.environment)+' · '+rawNote(cohort):trends?'Compare revisions across dates':available?(cohort?(table?'Higher scores are better · 50 is the reference':'Select a tool to open its profile'):(table?'Project details · no measured rankings':'Protocol '+db.version+' · reference values')):'';
  $('compare').hidden=!table||!chosen.size;
}
function pickView(view){
  preferredView=view;
  renderView();updateURL();
}
$('view-charts').onclick=()=>pickView('charts');
$('view-table').onclick=()=>pickView('table');
$('view-history').onclick=()=>pickView('history');
$('views').onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const tabs=[...$('views').querySelectorAll('button:not([hidden])')];
  const n=tabs.indexOf(document.activeElement);
  const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(n+(e.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length;
  tabs[next].click();tabs[next].focus();
};
const raw = (e,k) => {
  if(k==='category') return sheets[sheet==='all'?e.tabs[0]:sheet];
  if(k==='owner') return e.repo.split('/')[0];
  if(k==='difference')return difference(e,rankAxis('index')[0])?.delta;
  if(k==='index') return eligible(e)?entry(e).index:null;
  if(k==='coverage')return entry(e)?.status&&coverageText(entry(e));
  if(k==='sd')return entry(e)?.sd;
  if(k==='version') return entry(e)?.version;
  if(k.startsWith('config:'))return entry(e)?.configuration?.[k.slice(7)];
  if(k.startsWith('axis:')) return entry(e)?.axes[k.slice(5)];
  if(k.startsWith('metric:')) return axisValue(e,k.slice(7));
  return e[k];
};
function display(e,k){
  const v=raw(e,k);
  if(k==='name') return '<a href="'+profileURL(e)+'" class="detail" data-open="'+e.id+'">'+logo(e)+'<span>'+esc(v)+'</span></a>';
  if(k==='difference')return uncertaintyCell(e,rankAxis('index')[0]);
  if(k==='repo') return repoLink(e);
  if(k==='language' && v) return '<span class="language"><i style="background:'+(colors[v]||'#878c9a')+'"></i>'+esc(v)+'</span>';
  if(k==='category') return '<span class="tag">'+esc(v)+'</span>';
  if(k==='index' && entry(e)?.status&&!eligible(e))return '<span class="failed">'+esc(nice(entry(e).status))+'</span>';
  if(k==='index' && entry(e)?.failed.length) return '<span class="failed">Ineligible</span>';
  if(v==null) return '<span class="missing" title="'+(k==='license'?'No single SPDX identifier':'No published measurement')+'">—</span>';
  if(k.startsWith('metric:'))return formatted(k.slice(7),v);
  if(k==='index') return '<b class="total-score">'+formatted(k,v)+'</b>';
  if(k.startsWith('axis:')) return '<span class="cell-score"><i class="rail">'+signedBar(e,v,axisBase(k.slice(5)),axisCeilings[k.slice(5)])+'</i>'+formatted(k.slice(5),v)+'</span>';
  return esc(typeof v==='number' && k!=='created' ? +v.toFixed(2) : v);
}
let axisCeilings={};
function initial(){
  if(sheet==='all')return ['name','category','language','license','created','repo'];
  if(cohort)return ['name','index','difference',...(cohort.pilot&&cohort.pilot!=='all'?['sd']:[]),...axes().map(k=>'axis:'+k),'coverage',
    ...speedKeys().slice(0,2).map(k=>'metric:'+k),'metric:peak_rss_mib','metric:'+outputKey(),'version','stack'];
  return ['name','stack','language','license','created','repo'];
}
function setSheet(key,first=false,id=first?params.get('study'):null){
  sheet=key;
  if(!dialog.open) $('body').replaceChildren();
  cohort=activeStudy(sheet,id);
  if(cohort?.pilot)document.title='Web frameworks · '+pilotNames[cohort.pilot]+' | Web Analysis';
  axisCeilings=cohort?Object.fromEntries(axes().map(k=>[k,scaleMax(k,rankAxis(k).map(e=>axisValue(e,k)))])):{};
  chosen.clear();
  if(first){
    const valid=new Set(members(sheet).map(e=>e.id));
    const ids=(params.get('compare')||params.get('products')||'').split(',').filter(id=>valid.has(id));
    chosen=new Set(ids);
  }
  columns=initial();
  options={name:primary[sheet],category:'Category',stack:'Stack',language:'Repo language',license:'License',created:'Created',repo:'Repository',owner:'Owner'};
  if(sheet!=='all'){
    delete options.category;
    options.index='Index';
    if(cohort?.cells)options.coverage='Coverage';
    if(cohort?.pilot&&cohort.pilot!=='all')options.sd='Index SD (pts)';
    if(cohort?.pilot||cohort?.pairs.length)options.difference='Index vs. '+rankAxis('index')[0].name+' (pts)';
    options.version='Tested version';
    for(const axis of axes()) options['axis:'+axis]=scoreNames[axis];
    for(const k of metricKeys())options['metric:'+k]=metricLabel(k)+' ('+unit(k)+')';
  }
  initFacets(first);
  for(const button of sheetButtons){
    if(button.dataset.sheet===sheet)button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  }
  $('sheets').querySelector('[aria-current]').scrollIntoView({inline:'nearest',block:'nearest'});
  const languages=[...new Set(members(sheet).map(e=>e.language).filter(Boolean))].sort();
  $('filter').innerHTML='<option value="">All languages</option>'+languages.map(l=>'<option>'+esc(l)+'</option>').join('');
  $('order').innerHTML='<option value="name">Name A–Z</option><option value="-name">Name Z–A</option><option value="-created">Newest repo</option><option value="created">Oldest repo</option>'+(cohort?'<option value="-index">Highest Index</option>'+axes().map(k=>'<option value="-axis:'+k+'">Highest '+scoreNames[k]+'</option>').join(''):'');
  $('q').value=first?params.get('q')||'':'';
  if(first && languages.includes(params.get('lang'))) $('filter').value=params.get('lang');
  const by=(first && params.get('by')) || (cohort?'-index':'name');
  sort=Object.hasOwn(options,by.replace(/^-/,""))?by.replace(/^-/,""):'name';
  desc=by.startsWith('-');
  $('heading').textContent=titles[key];
  $('browse-projects').hidden=key==='all';
  const pilotApp=cohort?.pilot&&pilotSource.workloads[cohort.pilot];
  const intro={web:cohort?.pilot?'Preliminary · '+(pilotApp?pilotApp.title+' · '+pilotApp.size+' · 98 turns':'Six small apps · 588 turns')+' · One Mac, one session per app':'Static catalogue study · 29 December 2026 · 0–100 scale',
    tooling:'Compare clean builds, incremental edits and production output.',
    server:'Compare throughput, response times and memory at the same load.',
    engine:'Compare first results, sustained execution and memory use.',
    runtime:'Compare startup times, job latency and memory use.',
    native:'Compare launch times, rendering and input latency on desktop.'};
  $('subtitle').textContent=key==='all'?'Browse '+db.tools.length+' tools in this study. Select two or more to compare.':
    cohort?intro[key]:id?'This study is unavailable for rankings. Showing reference values.':'Bars show weights and reference values. References are worth 50 points.';
  $('browse-projects').innerHTML=icon('table')+(cohort?'Leaderboard':'Browse '+members(sheet).length+' tools');
  renderHomeStories();
  document.querySelector('.news').hidden=key==='all';
  $('legend').textContent='Project details';
  $('workload').href=guideLink('methodology',key);
  document.querySelector('.tablebox').scrollTo(0,0);
  markChart(0);$('charts').scrollLeft=0;
  $('foot').textContent='GitHub metadata · '+date;
  render();renderView();updateURL();
}
function updateURL(){
  const url=new URL(location.href);
  url.search='';
  if(cohort)url.searchParams.set('study',cohort.plan);
  else if(sheet==='all')url.searchParams.set('study',usePilot?'pilot-'+pilotKey:cataloguePlan);
  if(preferredView!=='charts')url.searchParams.set('view',preferredView);
  if(chosen.size)url.searchParams.set(dialog.open&&dialog.querySelector('.matrix')?'compare':'products',[...chosen].join(','));
  for(const el of document.querySelectorAll('#facets select'))if(el.value)url.searchParams.set(el.name,el.value);
  if(preferredView==='history'&&$('trend-metric'))url.searchParams.set('metric',$('trend-metric').value);
  if(url.hash.startsWith('#chart-')&&preferredView!=='charts')url.hash='analysis';
  if(sheet!=='web') url.searchParams.set('sheet',sheet);
  if($('q').value) url.searchParams.set('q',$('q').value);
  if($('filter').value) url.searchParams.set('lang',$('filter').value);
  if((desc?'-':'')+sort!==((cohort)?'-index':'name')) url.searchParams.set('by',(desc?'-':'')+sort);
  $('browse-projects').href=tableLink(url);
  if(location.protocol!=='file:') history.replaceState(null,'',url);
}
function render(){
  const filters=[...$('facets').querySelectorAll('select')].filter(el=>el.value);
  const filterCount=filters.length+Number(!!$('filter').value);
  $('advanced').dataset.count=filterCount;
  $('clear-facets').disabled=!filterCount;
  $('advanced').classList.toggle('active',filterCount>0);
  const terms=$('q').value.trim().toLowerCase().split(/\s+/);
  visible=members(sheet).filter(e=>{
    const hay=[e.name,e.repo,e.stack,e.language,e.license,...e.tabs.map(t=>sheets[t])].join(' ').toLowerCase();
    return filters.every(el=>raw(e,el.dataset.fieldKey)===el.value)&&terms.every(v=>hay.includes(v)) && (!$('filter').value||e.language===$('filter').value);
  }).sort((a,b)=>{
    if(sort.startsWith('metric:')||sort.startsWith('axis:')||['index','difference'].includes(sort)){
      const eligibility=Number(eligible(b))-Number(eligible(a));
      if(eligibility)return eligibility;
    }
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
  mobileChoice($('order'),'Sort by');
  mobileChoice($('filter'),'Repository language');
  $('uncertainty').innerHTML=columns.includes('difference')?uncertaintyNote(rankAxis('index')[0]):'';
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
    input.checked=chosen.has(input.value);
    input.closest('tr').classList.toggle('checked',input.checked);
  }
  $('compare').hidden=!chosen.size||$('table-panel').hidden;
  $('selected').textContent=chosen.size+' of '+members(sheet).length+' selected';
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
  const reference=group.find(eligible);
  const keys=Object.keys(options).slice(1).filter(k=>(k==='index'&&cohort)||group.some(e=>raw(e,k)!=null));
  const priority=initial().slice(1);
  keys.sort((a,b)=>(priority.includes(a)?priority.indexOf(a):100)-(priority.includes(b)?priority.indexOf(b):100));
  const row=k=>{
    if(k==='difference')return '<tr><th>Index vs. '+esc(reference.name)+'</th>'+
      group.map(e=>'<td>'+uncertaintyCell(e,reference)+'</td>').join('')+'</tr>';
    const metric=k==='index'?k:k.startsWith('axis:')||k.startsWith('metric:')?k.split(':')[1]:null;
    const vals=group.filter(eligible).map(e=>raw(e,k)).filter(v=>v!=null);
    const best=metric&&new Set(vals.map(v=>formatted(metric,v))).size>1?(higher(metric)?Math.max(...vals):Math.min(...vals)):null;
    return '<tr><th>'+esc(options[k])+'</th>'+group.map(e=>'<td'+(eligible(e)&&best!=null&&formatted(metric,raw(e,k))===formatted(metric,best)?' class="best"':'')+'>'+display(e,k)+'</td>').join('')+'</tr>';
  };
  modal('Compare tools','<div class="share-row"><span>'+esc(titles[sheet])+(cohort?.cells?' · '+esc(studyLabel(cohort))+' · '+rawNote(cohort):'')+(cohort?' · Best eligible values highlighted':' · Project details')+'</span>'+
    '<button class="control" id="copy-group">Copy link</button></div><div class="matrix"><table><thead><tr><th>Field</th>'+
    group.map(e=>'<th><a href="'+profileURL(e)+'">'+logo(e)+esc(e.name)+'</a></th>').join('')+'</tr></thead><tbody>'+keys.map(row).join('')+'</tbody></table></div>'+
    (keys.includes('difference')?uncertaintyNote(reference):''));
  $('copy-group').onclick=()=>copyLink($('copy-group'),selectionLink('compare',group));
  updateURL();
}
function download(){
  const csv=rows=>rows.map(values=>values.map(v=>{
    const s=String(v??'');return '"'+(typeof v!=='number'&&/^[=+@\-\t\r]/.test(s)?"'":"")+s.replaceAll('"','""')+'"';
  }).join(',')).join('\r\n');
  const reference=cohort?rankAxis('index')[0]:null;
  const headers=columns.flatMap(k=>k==='difference'?(cohort?.pilot?[options[k]]:[options[k],'95% low','95% high','Interpretation']):[options[k]]);
  const rows=visible.map(e=>columns.flatMap(k=>{
    if(k==='difference'){
      const d=difference(e,reference);
      return cohort.pilot?[d?.delta]:[d?.delta,d?.low,d?.high,d?.verdict];
    }
    return [k==='index'&&entry(e)?.failed.length?'Ineligible':raw(e,k)];
  }));
  if(cohort?.cells){
    headers.push('Study','Date','Scope','Weight policy','Configuration weights','Metric rule','Status','Measured','Required');
    const cells=Object.entries(cohort.cells);
    const weights=cells.map(([key,c])=>key+'='+c.weight).join(' | ');
    rows.forEach((row,i)=>{
      const r=entry(visible[i]);
      row.push(cohort.plan,cohort.date,cohort.environment,cohort.policy,weights,rawNote(cohort),r.status,r.measured,cells.length);
    });
  }
  const text=csv([headers,...rows]);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));
  a.download='web-analysis-'+sheet+(cohort?.pilot?'-'+cohort.pilot:'')+(cohort?.date?'-'+cohort.date:'')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
$('sheets').onclick=e=>{const btn=e.target.closest('[data-sheet]');if(btn&&!btn.disabled)chooseSheet(btn.dataset.sheet)};
$('heads').onclick=e=>{const k=e.target.closest('[data-sort]')?.dataset.sort;if(k){desc=k===sort?!desc:(['created','index','difference'].includes(k)||k.startsWith('axis:')||(k.startsWith('metric:')&&higher(k.slice(7))));sort=k;render();$('heads').querySelector('[data-sort="'+k+'"]').focus({preventScroll:true})}};
$('rows').onchange=e=>{const t=e.target;if(t.checked) chosen.add(t.value);else chosen.delete(t.value);syncSelection()};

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
  if(btn.dataset.export) exportChart(btn.dataset.export);
};
$('charts').onpointerover=e=>{if(e.pointerType!=='touch')highlight(e.target.closest('.bar-item'))};
$('charts').onpointerleave=()=>highlight(null);
$('charts').onfocusin=e=>highlight(e.target.closest('.bar-item'));
$('charts').onfocusout=()=>highlight(null);
window.addEventListener('scroll',()=>highlight(null),{passive:true});
window.addEventListener('resize',()=>highlight(null));

$('close').onclick=()=>dialog.close();
dialog.onclose=()=>{if(!dialog.open){$('body').replaceChildren();if(!tool)updateURL()}};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('q').oninput=$('filter').onchange=render;
$('order').onchange=e=>{sort=e.target.value.replace(/^-/,'');desc=e.target.value.startsWith('-');render()};
$('clear').onclick=()=>{chosen.clear();syncSelection()};
$('open-group').onclick=$('show').onclick=compare;
$('csv').onclick=download;
$('reset').onclick=()=>{$('q').value=$('filter').value='';resetFacets();render();$('q').focus()};
$('columns').onclick=()=>{
  const trigger=$('columns');
  if(trigger===activeChoice)return closeChoices(true);
  const entries=Object.entries(options).filter(([key])=>key!=='name');
  const rows=entries.map(([key,name])=>
    '<label><input type="checkbox" value="'+esc(key)+'" '+(columns.includes(key)?'checked':'')+'>'+esc(name)+'</label>').join('');
  openChoicePanel(trigger,'Visible columns',
    '<div id="pick" class="column-options">'+rows+'<p role="status" hidden>No matching columns</p></div>'+
    '<div class="choice-footer"><button id="defaults">Restore defaults</button><button id="finish-columns">Done</button></div>',
    entries.length>=8?'Search columns':'');
  const list=$('pick');
  const search=$('find-column');
  if(search)bindChoiceSearch(search,list,'label');
  list.onchange=e=>{
    const k=e.target.value;
    if(e.target.checked)columns.push(k);
    else columns=columns.filter(v=>v!==k);
    render();
  };
  $('defaults').onclick=()=>{
    columns=initial();
    for(const box of list.querySelectorAll('input'))box.checked=columns.includes(box.value);
    if(search){search.value='';search.oninput()}
    render();
  };
  $('finish-columns').onclick=()=>closeChoices(true);
};
document.addEventListener('keydown',e=>{
  if(dialog.open||mobileSheet.open||tool||isGuide)return;
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!['INPUT','SELECT'].includes(e.target.tagName)){e.preventDefault();pickView('table');$('q').focus()}
});

function startDirectory(){
  setSheet(sheet,true);
  if(location.hash)$(location.hash.slice(1))?.scrollIntoView();
  if(params.has('compare')&&chosen.size>=2&&(!params.has('study')||cohort))compare();
  else if(headline.includes(params.get('chart'))&&cohort&&plotted(params.get('chart')).length)exportChart(params.get('chart'));
}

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
const logo = e => db.icons.includes(e.icon) ? '<img width="23" height="23" alt="" src="assets/'+e.icon+'.svg">' : '<b aria-hidden="true" class="letter '+e.icon+'">'+esc(e.name[0])+'</b>';
// Illustrative UI fixtures only. Never add these to the published cohorts.
const PREVIEW_ENABLED = true;
let showPreview = PREVIEW_ENABLED && params.get('demo') !== '0';
const isPreview = () => showPreview && sheet !== 'all' && !cohort;
const axes = Object.keys(db.weights);
const titles = {web:'Web frameworks',tooling:'Build tools',server:'HTTP servers',engine:'JavaScript engines',runtime:'JavaScript runtimes',native:'Desktop frameworks',all:'All frameworks & tools'};
const summaries = {
  web:['Page quality, reliability & accessibility','Page load & interaction latency','JavaScript size & total transfer'],
  tooling:['Build accuracy, recovery & usability','Cold builds & live updates','Peak memory & output size'],
  server:['Response quality, recovery & usability','Request latency & throughput','Memory & CPU per response'],
  engine:['Language support & correctness','Cold first result & steady execution','Peak & idle memory'],
  runtime:['API compatibility & reliability','Cold startup & job completion','Memory & CPU per job'],
  native:['UI correctness, stability & accessibility','Cold startup & input latency','Idle memory & installed size'],
};
const axisIcons = {
  memory:'M3 6h18v11H3zM7 17v3m5-3v3m5-3v3M7 10v3m5-3v3m5-3v3',
  capability:'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  speed:'M13.5 2 3 14h7l-.5 8L21 9h-8l.5-7Z',
  efficiency:'M4 19C-1 7 14 7 20 3c2 15-5 20-14 16m-3 3 11-11'
};
Object.assign(glyphs,axisIcons,{enlarge:'M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 8v.1'});
const palette = ['#386ed4','#f58138','#845dc8','#1eaaa2','#d65472','#5689ad','#deaa28','#5b9b4f','#5583ef','#b666a2','#488179','#50629d','#ca6e4d','#785799','#1696c5','#3e7d5d','#97576c','#68768a','#a18b4d'];
const brandColors = {
  krate:'#f77b29','next-js':'#333942',astro:'#8261d4',nuxt:'#13ad79',sveltekit:'#f3532c',remix:'#596d8c',
  'react-router':'#df5367',solidstart:'#397bc5','vite-react':'#659bf2',angular:'#cb4382','qwik-city':'#20a6bd',
  'tanstack-start':'#ddb12c',gatsby:'#9f62b5',fresh:'#83ad46',opon:'#8861d4',v8:'#397ae2',javascriptcore:'#11a5b1',
  spidermonkey:'#ea6644',quickjs:'#536882','quickjs-ng':'#dfad23',hermes:'#3c90c8',boa:'#d15f97',jerryscript:'#25966a',
  'node-js':'#519841',bun:'#e09047',deno:'#354152','krate-native-cpu':'#f77b29','krate-native-gpui':'#3677ca',
  'krate-webview':'#b76b4f',electron:'#28a6ae',tauri:'#d8aa25',flutter:'#4999dd',qt:'#65af46'
};
const paint = e => brandColors[e.id] || palette[db.tools.indexOf(e)%palette.length];
const compact = { 'krate-native-cpu':'Krate CPU','krate-native-gpui':'Krate GPUI','krate-webview':'Krate WebView',
  'react-native-windows':'RN Windows',javascriptcore:'JSC',spidermonkey:'SpiderMonkey','tanstack-start':'TanStack Start',
  'go-net-http':'Go HTTP','react-router':'React Router' };
function barName(e){
  return esc(compact[e.id]||e.name).replace(/([a-z])([A-Z])/g,'$1<wbr>$2').replace('SpiderMonkey','Spider<wbr>Monkey');
}
const sampleRows = new Map();
function sample(e){
  const key = sheet+'/'+e.id;
  if(!sampleRows.has(key)){
    // A fixed shuffle keeps examples stable through filtering and sorting.
    const seed = text => Array.from(text).reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);
    const example = Object.fromEntries(axes.map(k=>[k,38+seed(k+key)%59]));
    const total = axes.reduce((sum,k)=>sum+example[k]*db.weights[k],0)/100;
    const metrics={};
    for(const [dimension,pair] of Object.entries(db.profiles[sheet].metrics)){
      // Both illustrative raw values normalize back to the displayed mean.
      const center=example[dimension];
      const spread=Math.min(100-center,seed(key+dimension)%13);
      pair.forEach((m,i)=>{
        const score=center+(i===0?spread:-spread);
        metrics[m.name]=m.worst+(m.best-m.worst)*score/100;
      });
    }
    // Supplementary examples stay independent of the weighted test scores.
    const review=Object.fromEntries(Object.keys(reviewFields).map(field=>[field,Math.min(2,seed(field+key)%4)]));
    const peak=metrics.peak_rss_mib??(180+seed(key+'peak')%540);
    const memory={peak_rss_mib:peak,median_rss_mib:peak*(45+seed(key+'median')%46)/100};
    sampleRows.set(key,{axes:example,index:total,failed:[],metrics,review,memory});
  }
  return sampleRows.get(key);
}
const entry = e => isPreview() ? sample(e) : cohort?.entries[e.id];
const scoreLabel = v => Number.isInteger(v) ? String(v) : v.toFixed(1);
const rankAxis = k => members(sheet).filter(e=>entry(e)?.index!=null&&axisValue(e,k)!=null)
  .sort((a,b)=>(higher(k)?1:-1)*(axisValue(b,k)-axisValue(a,k)) || a.name.localeCompare(b.name));
const sampleTag = () => isPreview()?'<span class="sample-tag">Sample</span>':'';
const reviewFields={naming:'Naming and units',structure:'Module structure',duplication:'Avoiding duplication',interfaces:'Interface contracts',validation:'Input validation',errors:'Error handling',cleanup:'Resource cleanup',dependencies:'Dependencies',tests:'Regression tests',reproduction:'Build reproducibility'};
const scoreNames={capability:'Overall score',functionality:'Test pass rate',speed:'Speed score',efficiency:'Resource score',quality:'Code quality'};
const formula='Overall score = 40% test pass rate + 30% speed score + 30% resource score';
const metricLabel=k=>scoreNames[k]||metricNames[k][0];
const unit=k=>k==='functionality'?'%':scoreNames[k]?'/ 100':metricNames[k][1];
const higher=k=>!!scoreNames[k]||k==='valid_rps';
const direction=k=>higher(k)?'Higher is better':'Lower is better';
const speedKeys=()=>db.profiles[sheet].metrics.speed.map(m=>m.name);
const memoryKeys=()=>['median_rss_mib','peak_rss_mib',...db.profiles[sheet].metrics.efficiency.map(m=>m.name).filter(k=>k.startsWith('idle_'))];
const metricKeys=()=>[...new Set([...speedKeys(),...memoryKeys(),...db.profiles[sheet].metrics.efficiency.map(m=>m.name)])];
function axisValue(e,k){
  const r=entry(e);
  if(!r)return null;
  if(k==='quality')return r.review?Object.values(r.review).reduce((sum,n)=>sum+n,0)*5:null;
  if(k==='capability')return r.index;
  return r.axes[k]??r.metrics[k]??r.memory?.[k]??null;
}
const formatted=(k,n)=>n==null?'—':fmtMetric(k,n);
const withUnit=(k,n)=>n==null?'—':formatted(k,n)+(unit(k)==='%'?'':' ')+unit(k);
const hasValues=k=>rankAxis(k).length>0;
const chartTypes=['Scores','Speed','Memory'];
const chartOptions=()=>[['quality','capability','functionality'],speedKeys(),memoryKeys()];
let headline=[];
function resetMetrics(){
  headline=sheet==='all'?[]:chartOptions().map(keys=>keys.find(hasValues)||keys[0]);
}
function scaleMax(k,values){
  if(scoreNames[k])return 100;
  const top=Math.max(0.001,...values),magnitude=10**Math.floor(Math.log10(top));
  return Math.ceil(top/magnitude*2)*magnitude/2;
}
function chart(k,i){
  const sorted=rankAxis(k),leaders=sorted.slice(0,6);
  const max=scaleMax(k,leaders.map(e=>axisValue(e,k)));
  const bars=leaders.map(e=>{
    const val=axisValue(e,k);
    const label=e.name+' · '+metricLabel(k)+' '+withUnit(k,val)+(isPreview()?' · Sample data':'');
    return '<a href="'+profileURL(e)+'" class="bar-item" data-project="'+e.id+'" data-axis="'+k+'" aria-label="'+esc(label)+'" style="--value:'+100*val/max+'%;--project:'+paint(e)+'">'+
      '<span class="stick"><strong>'+formatted(k,val)+'</strong></span><span class="bar-caption">'+logo(e)+'<span>'+barName(e)+'</span></span></a>';
  }).join('');
  const grid=[100,75,50,25,0].map(n=>'<div class="rule" style="bottom:'+n+'%"><span>'+short(n*max/100)+'</span></div>').join('');
  const label=chartTypes[i];
  const select='<select aria-label="'+chartTypes[i]+' metric" data-pick="'+i+'">'+chartOptions()[i].map(key=>
    '<option value="'+key+'" '+(k===key?'selected':'')+'>'+metricLabel(key)+'</option>').join('')+'</select>';
  return '<section class="chart" aria-label="'+label+'">'+
    '<div class="chart-top"><h2>'+icon(['code','speed','memory'][i])+label+'</h2>'+sampleTag()+
    '<button class="zoom" data-zoom="'+k+'" aria-label="Expand '+metricLabel(k)+'" title="View all '+sorted.length+' values">'+icon('enlarge')+'</button></div>'+
    '<div class="chart-choice">'+select+'<span>'+unit(k)+' · '+direction(k)+'</span></div>'+
    (leaders.length?'<div class="plot"><div class="grid" aria-hidden="true">'+grid+'</div><div class="sticks" style="--slots:'+Math.max(4,leaders.length)+'">'+bars+'</div></div>':
    '<p class="emptychart">No '+metricLabel(k).toLowerCase()+' data published.</p>')+'</section>';
}
$('charts').onchange=event=>{
  const i=Number(event.target.dataset.pick);
  headline[i]=event.target.value;
  $('charts').children[i].outerHTML=chart(headline[i],i);
  $('charts').querySelector('[data-pick="'+i+'"]').focus({preventScroll:true});
};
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
  const show=sheet!=='all' && (isPreview()||!!cohort);
  $('charts').hidden=!show;
  $('switcher').hidden=!show||!rankAxis('capability').length;
  markChart(chartIndex);

  $('charts').innerHTML=!show?'':rankAxis('capability').length?headline.map(chart).join(''):
    '<p class="emptychart">No eligible scores match these filters.</p>';
  $('tooltip').hidden=true;$('tooltip').replaceChildren();
}
function fullChart(k){
  const list=rankAxis(k);
  const max=scaleMax(k,list.map(e=>axisValue(e,k)));
  modal(metricLabel(k),'<p>'+esc(titles[sheet])+' · '+unit(k)+' · '+direction(k)+' · '+(isPreview()?'Fictional samples':esc(cohort.environment))+'</p>'+
    '<div class="ranklist">'+list.map(e=>{
      const v=axisValue(e,k);
      return '<a href="'+profileURL(e)+'" data-inspect="'+e.id+'">'+logo(e)+'<span>'+esc(e.name)+'</span><span class="rail"><i style="width:'+100*v/max+'%;background:'+paint(e)+'"></i></span><b>'+formatted(k,v)+'</b></a>';
    }).join('')+'</div>'+(k==='quality'?reviewInfo:k==='capability'?'<p>'+formula+'</p>':'')+(!list.length?'<p>No published values.</p>':''));
}
function highlight(btn){
  if(tool)return;
  const tooltip=$('tooltip');
  for(const panel of $('charts').children){
    const bars=[...panel.querySelectorAll('.bar-item')];
    const match=btn && bars.some(bar=>bar.dataset.project===btn.dataset.project);
    for(const bar of bars) bar.classList.toggle('dim',!!match && bar.dataset.project!==btn.dataset.project);
  }
  if(!btn || dialog.open){tooltip.hidden=true;tooltip.replaceChildren();return}
  const e=db.tools.find(t=>t.id===btn.dataset.project);
  tooltip.innerHTML='<strong>'+esc(e.name)+'</strong>'+sampleTag()+
    headline.map(k=>'<div class="'+(btn.dataset.axis===k?'emphasis':'')+'"><span>'+metricLabel(k)+'</span><b>'+withUnit(k,axisValue(e,k))+'</b></div>').join('');
  tooltip.hidden=false;
  const box=btn.querySelector('.stick').getBoundingClientRect();
  tooltip.style.left=Math.max(8,Math.min(innerWidth-tooltip.offsetWidth-8,box.x+box.width/2-tooltip.offsetWidth/2))+'px';
  tooltip.style.top=Math.max(6,box.top-tooltip.offsetHeight-26)+'px';
}
const metricNames = {
  median_rss_mib:['Median memory','MiB'], loaded_js_kib:['JavaScript delivered','KiB'], total_transfer_kib:['Total transfer','KiB'],
  cold_lcp_ms:['Cold load · LCP','ms'], interaction_p95_ms:['Interaction · p95','ms'],
  peak_rss_mib:['Peak memory','MiB'], output_kib:['Build output','KiB'], cold_build_ms:['Cold build','ms'],
  visible_edit_p95_ms:['Live edit · p95','ms'], cpu_ms_per_response:['CPU per response','ms'],
  request_p95_ms:['Request · p95','ms'], valid_rps:['Throughput','req/s'],
  idle_rss_mib:['Idle memory','MiB'], first_result_ms:['Cold first result','ms'], steady_batch_ms:['Warm batch','ms'],
  cpu_ms_per_job:['CPU per job','ms'], startup_ms:['Cold startup','ms'], job_p95_ms:['Warm job · p95','ms'],
  idle_tree_mib:['Idle process tree','MiB'], installed_mib:['Installed size','MiB'], input_p95_ms:['Key to paint · p95','ms']
};
const fmtMetric=(name,v)=>v.toLocaleString('en',{maximumFractionDigits:name==='cpu_ms_per_response'?3:1});
function detailCard(title,summary,rows,more=''){
  return '<section class="metric-card"><div class="metric-head"><h3>'+esc(title)+'</h3>'+sampleTag()+'</div><p>'+esc(summary)+'</p>'+more+
    '<div class="metric-list">'+rows.join('')+'</div></section>';
}
function metricRow(e,bars,value,description){
  return '<a href="'+profileURL(e)+'" class="metric-row" data-inspect="'+e.id+'" aria-label="'+esc(e.name+' · '+description)+'">'+
    '<span class="metric-name">'+logo(e)+esc(e.name)+'</span><span class="track">'+bars+'</span><b>'+value+'</b></a>';
}
function metricBar(color,width){
  return '<i style="background:'+color+';width:'+Math.min(100,Math.max(0,width))+'%"></i>';
}
function detailedCharts(){
  if(sheet==='all'||(!isPreview()&&!cohort))return '';
  const entries=rankAxis('capability');
  if(!entries.length)return '<p class="emptychart">No eligible entries for this workload.</p>';
  const pieces=['#595fba','#229c97','#e98735'];
  const key='<div class="parts">'+axes.map((k,i)=>'<span><i style="background:'+pieces[i]+'"></i>'+scoreNames[k]+' '+db.weights[k]+'%</span>').join('')+'</div>';
  const scores=entries.map(e=>{
    const r=entry(e);
    const bars=axes.map((k,i)=>metricBar(pieces[i],r.axes[k]*db.weights[k]/100)).join('');
    return metricRow(e,bars,scoreLabel(r.index),'Overall score '+scoreLabel(r.index)+' out of 100');
  });
  const functionality=rankAxis('functionality').map(e=>{
    const v=entry(e).axes.functionality;
    return metricRow(e,metricBar(paint(e),v),scoreLabel(v),'Test pass rate '+scoreLabel(v)+' out of 100');
  });
  const cards=[
    detailCard('Overall score breakdown','Weighted contribution to the final score · out of 100',scores,key),
    detailCard('Test pass rate',summaries[sheet][0]+' · % · Higher is better',functionality)
  ];
  for(const k of ['quality',...metricKeys()]){
    const sorted=rankAxis(k);
    if(!sorted.length)continue;
    const scale=scaleMax(k,sorted.map(t=>axisValue(t,k)));
    const rows=sorted.map(e=>metricRow(e,metricBar(paint(e),100*axisValue(e,k)/scale),formatted(k,axisValue(e,k)),metricLabel(k)+' '+withUnit(k,axisValue(e,k))));
    cards.push(detailCard(metricLabel(k),unit(k)+' · '+direction(k)+' · '+(isPreview()?'illustrative values':k==='quality'?'source review':'median across blocks'),rows));
  }
  return peerCharts(entries)+cards.join('');
}
let preferredView=params.get('view')==='table'?'table':'charts';
function renderView(){
  const available=sheet!=='all' && (isPreview()||!!cohort);
  const table=!available||preferredView==='table';
  $('analysis').classList.toggle('table-only',!available);
  $('detail-heading').textContent=available?'Detailed analysis':sheet==='all'?'Tool directory':'Project details';
  $('workload').hidden=sheet==='all';
  $('views').hidden=!available;
  $('details-panel').hidden=table;
  $('table-panel').hidden=!table;
  $('details-panel').innerHTML=table?'':detailedCharts();
  $('view-table').setAttribute('aria-selected',String(table));
  $('view-charts').setAttribute('aria-selected',String(!table));
  $('view-table').tabIndex=table?0:-1;
  $('view-charts').tabIndex=table?-1:0;
  $('legend').innerHTML=available?sampleTag()+(table?'Overall score includes tests, speed and resource use':'Select a tool to open its profile'):'';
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
  if(k==='stars') return '<span class="stars" title="'+v.toLocaleString('en')+' GitHub stars">'+icon('star')+short(v)+'</span>';
  if(k==='index' && entry(e)?.failed.length) return '<span class="failed">Ineligible</span>';
  if(v==null) return '<span class="missing" title="'+(k==='license'?'No single SPDX identifier':'No published measurement')+'">—</span>';
  if(k.startsWith('metric:'))return formatted(k.slice(7),v);
  if(k==='index') return '<b class="total-score">'+v.toFixed(1)+'</b>';
  if(k.startsWith('axis:')) return '<span class="cell-score"><i class="rail"><i style="width:'+v+'%;background:'+paint(e)+'"></i></i>'+scoreLabel(v)+'</span>';
  return esc(typeof v==='number' && k!=='created' ? +v.toFixed(2) : v);
}
function colMenu(){
  $('pick').innerHTML='<strong>Visible columns</strong>'+Object.entries(options).filter(([k])=>k!=='name').map(([k,v])=>
    '<label><input type="checkbox" value="'+k+'" '+(columns.includes(k)?'checked':'')+'>'+esc(v)+'</label>').join('')+'<button id="defaults">Restore defaults</button>';
  $('defaults').onclick=()=>{columns=initial();colMenu();render()};
}
function initial(){
  if(sheet==='all') return ['name','category','language','license','created','stars','repo'];
  if(isPreview() || cohort) return ['name','index',...['quality',...metricKeys()].map(k=>'metric:'+k),'axis:functionality','stack','stars','repo'];
  return ['name','stack','language','license','created','stars','index'];
}
function setSheet(key,first=false){
  sheet=key;
  if(!dialog.open) $('body').replaceChildren();
  cohort=db.results.find(c=>c.track===sheet);
  resetMetrics();
  columns=initial();
  options={name:primary[sheet],category:'Category',stack:'Stack',language:'Repo language',license:'License',created:'Created',stars:'Stars',repo:'Repository',owner:'Owner'};
  if(sheet!=='all'){
    delete options.category;
    options.index='Overall score';
    if(!isPreview()) options.version='Tested version';
    for(const axis of Object.keys(db.weights)) options['axis:'+axis]=scoreNames[axis]+(axis==='functionality'?' (%)':'');
    for(const k of ['quality',...metricKeys()])options['metric:'+k]=metricLabel(k)+' ('+unit(k)+')';
  }
  $('sheets').innerHTML=Object.entries(sheets).map(([k,v])=>'<button data-sheet="'+k+'" '+(k===sheet?'aria-current="page"':'')+'>'+v+'<span>'+members(k).length+'</span></button>').join('');
  $('sheets').querySelector('[aria-current]').scrollIntoView({inline:'nearest',block:'nearest'});
  const languages=[...new Set(members(sheet).map(e=>e.language).filter(Boolean))].sort();
  $('filter').innerHTML='<option value="">All languages</option>'+languages.map(l=>'<option>'+esc(l)+'</option>').join('');
  $('order').innerHTML='<option value="name">Name A–Z</option><option value="-name">Name Z–A</option><option value="-stars">Most stars</option><option value="-created">Newest repo</option><option value="created">Oldest repo</option>'+(cohort||isPreview()?'<option value="-index">Highest overall score</option>'+axes.map(k=>'<option value="-axis:'+k+'">Highest '+scoreNames[k]+'</option>').join(''):'');
  $('q').value=first?params.get('q')||'':'';
  if(first && languages.includes(params.get('lang'))) $('filter').value=params.get('lang');
  const by=(first && params.get('by')) || (isPreview()||cohort?'-index':'name');
  sort=Object.hasOwn(options,by.replace(/^-/,""))?by.replace(/^-/,""):'name';
  desc=by.startsWith('-');
  chosen.clear();
  $('heading').textContent=titles[key];
  $('sample-control').hidden=!PREVIEW_ENABLED || !!cohort || key==='all';
  $('sample-switch').checked=showPreview;
  $('subtitle').textContent=key==='all'?'Browse '+db.tools.length+' tools across six workloads. Select up to four to compare.':
    isPreview()?'Fictional scores and measurements. No benchmarks or code reviews run.':
    cohort?cohort.environment:'No measured results yet. Browse repository details or explore the test protocol.';
  document.querySelector('.news').hidden=key==='all';
  $('legend').textContent='Project details';
  $('workload').onclick=method;
  document.querySelector('.tablebox').scrollTo(0,0);
  markChart(0);$('charts').scrollLeft=0;
  $('foot').textContent='GitHub metadata · '+date;
  colMenu();render();renderView();
}
function updateURL(){
  const url=new URL(location.href);
  url.search='';
  if(preferredView==='table')url.searchParams.set('view','table');
  if(sheet!=='web') url.searchParams.set('sheet',sheet);
  if(!showPreview) url.searchParams.set('demo','0');
  if($('q').value) url.searchParams.set('q',$('q').value);
  if($('filter').value) url.searchParams.set('lang',$('filter').value);
  if((desc?'-':'')+sort!==((cohort||isPreview())?'-index':'name')) url.searchParams.set('by',(desc?'-':'')+sort);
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
    '<th scope="col" aria-sort="'+(sort===k?(desc?'descending':'ascending'):'none')+'"><button data-sort="'+k+'">'+esc(options[k])+(k==='index'?sampleTag():'')+icon(k===sort?(desc?'desc':'asc'):'sort')+'</button></th>').join('')+'<th></th></tr>';
  $('rows').innerHTML=visible.map(e=>'<tr data-id="'+e.id+'"><td class="select"><input type="checkbox" value="'+e.id+'" aria-label="Compare '+esc(e.name)+'"></td>'+
    columns.map(k=>'<td>'+display(e,k)+'</td>').join('')+'<td><a href="'+profileURL(e)+'" class="expand" data-open="'+e.id+'" aria-label="View '+esc(e.name)+'">'+icon('right')+'</a></td></tr>').join('');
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
const reviewInfo='<h3>Code quality</h3><p>Review the submitted workload code across ten checks. Each earns 0 for failing, 1 for partial or 2 for complete. Multiply the sum by 5 for a score out of 100. This separate review does not affect the overall score.</p><p>'+Object.values(reviewFields).join(' · ')+'</p>';
function method(){
  const keys=sheet==='all'?Object.keys(db.profiles):[sheet];
  modal('Methodology',(isPreview()?'<p><strong>Sample mode</strong> · All example scores are fictional and generated locally for the layout preview.</p>':'')+'<p>Each sheet defines a separate task. Tools are candidates until their implementation and test environment have been reviewed. A dash means no value is available.</p>'+
    reviewInfo+'<h3>Speed and memory</h3><p>Select a workload phase to see its timing in milliseconds or server throughput in requests per second. P95 is the time at or below which 95% of observations finished. Memory shows resident memory in MiB. Median and peak summarize typical and maximum sampled usage during active work. Idle is measured separately. The group median compares tools.</p><h3>How the overall score is calculated</h3><p><strong>'+formula+'</strong></p><p>For example, 90 for tests, 80 for speed and 70 for resource use add up to 36 + 24 + 21 = 81 points out of 100.</p><h4>Weights · experimental '+db.version+'</h4><div class="weights">'+Object.entries(db.weights).map(([k,w])=>'<div><span>'+scoreNames[k]+'</span><meter max="40" value="'+w+'"></meter><b>'+w+'%</b></div>').join('')+'</div>'+
    '<p>All required checks must pass. The test pass rate averages quality, reliability and usability or compatibility checks equally. Speed and resource scores each average two normalized measurements. Resource use can include data transfer, output size, CPU or memory depending on the workload. For each one, the worst anchor scores 0, the best scores 100 and values between them score proportionally. Scores stop at 0 and 100. The final score is averaged over matched blocks. Repository stars, age and language do not affect scores.</p>'+
    '<p>Only compare results within the same workload, hardware, software and measurement conditions. Inspect paired differences and missing coverage before drawing conclusions.</p>'+
    keys.map(k=>{const p=db.profiles[k];return '<details '+(keys.length===1?'open':'')+'><summary>'+esc(p.title)+'</summary><p>'+esc(p.protocol)+'</p><h4>Required checks</h4><p>'+p.required.map(x=>nice(x.replaceAll('-',' '))).join(' · ')+'</p><h4>Raw measurements</h4><p>'+Object.values(p.metrics).flat().map(m=>metricNames[m.name][0]+' ('+metricNames[m.name][1]+') · best '+m.best+', worst '+m.worst).join('<br>')+'</p></details>'}).join('')+
    '<p>This personal index is maintained by Lukas (@lksslbh), a contributor to Krate. Krate is included in the comparisons. The weights and scoring anchors are provisional.</p><a class="text" href="https://github.com/lksslbh/index/blob/main/tools/references/methodology.md">Full methodology '+icon('external')+'</a>');
}
function dictionary(){
  const fields=Object.entries(db.catalog).flatMap(([group,c])=>Object.entries(c.fields).map(([key,[unit,def]])=>({group,key:nice(key),unit,def,tracks:c.tracks})));
  modal('Metric glossary','<p>Browse the measurement catalogue. Only the checks and metrics in a sheet’s protocol contribute to the index.</p><label class="search"><i>'+icon('search')+'</i><input id="lookup" type="search" aria-label="Search metrics" placeholder="Search names, groups or definitions"></label><label class="limit"><input id="limit" type="checkbox" '+(sheet==='all'?'disabled':'checked')+'> Only metrics for '+sheets[sheet]+'</label><p id="total"></p><div id="definitions"></div>');
  function redraw(){
    const query=$('lookup').value.toLowerCase().trim();
    const found=fields.filter(f=>(!$('limit').checked||f.tracks.includes('*')||f.tracks.includes(sheet))&&[f.group,f.key,f.unit,f.def].join(' ').toLowerCase().includes(query));
    $('total').textContent=found.length+' of '+fields.length+' fields';
    $('definitions').innerHTML=found.map(f=>'<article><small>'+esc(f.group)+'</small><h4>'+esc(f.key)+' <em>'+esc(f.unit)+'</em></h4><p>'+esc(f.def)+'</p></article>').join('');
  }
  $('lookup').oninput=$('limit').onchange=redraw;redraw();$('lookup').focus();
}
function compare(){
  const group=[...chosen].map(id=>db.tools.find(e=>e.id===id));
  const keys=Object.keys(options).slice(1);
  modal('Compare tools','<p>'+esc(sheets[sheet])+' · '+(isPreview()?'Sample data · All scores are fictional.':cohort?esc(cohort.environment):'Project details only. No scores are available in this view.')+'</p><div class="matrix"><table><thead><tr><th>Field</th>'+group.map(e=>'<th><a href="'+profileURL(e)+'">'+esc(e.name)+'</a></th>').join('')+'</tr></thead><tbody>'+keys.map(k=>'<tr><th>'+esc(options[k])+'</th>'+group.map(e=>'<td>'+display(e,k)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');
}
function download(){
  const csv=rows=>rows.map(values=>values.map(v=>{
    const s=String(v??'');return '"'+(/^[=+@\-\t\r]/.test(s)?"'":"")+s.replaceAll('"','""')+'"';
  }).join(',')).join('\r\n');
  const label=isPreview()?['Data status']:[];
  const text=csv([[...label,...columns.map(k=>(isPreview()&&(k==='index'||k.startsWith('axis:')||k.startsWith('metric:'))?'Sample ':'')+options[k])],
    ...visible.map(e=>[...(isPreview()?['Fictional preview · unmeasured']:[]),...columns.map(k=>k==='index'&&entry(e)?.failed.length?'Ineligible':raw(e,k))])]);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));
  a.download='web-analysis-'+(isPreview()?'sample-':'')+sheet+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
$('sheets').onclick=e=>{const btn=e.target.closest('[data-sheet]');if(btn){setSheet(btn.dataset.sheet);$('sheets').querySelector('[aria-current]').focus({preventScroll:true})}};
$('heads').onclick=e=>{const k=e.target.closest('[data-sort]')?.dataset.sort;if(k){desc=k===sort?!desc:(['stars','created','index'].includes(k)||k.startsWith('axis:')||(k.startsWith('metric:')&&higher(k.slice(7))));sort=k;render();$('heads').querySelector('[data-sort="'+k+'"]').focus({preventScroll:true})}};
$('rows').onchange=e=>{const t=e.target;if(t.checked) chosen.add(t.value);else chosen.delete(t.value);updateSelection()};
$('method').onclick=method;
$('sample-switch').onchange=()=>{
  const q=$('q').value, lang=$('filter').value, selected=new Set(chosen);
  showPreview=$('sample-switch').checked;setSheet(sheet);
  chosen=selected;$('q').value=q;$('filter').value=lang;render();
};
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
$('dictionary').onclick=dictionary;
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
document.addEventListener('click',e=>{if(!tool&&!e.target.closest('.columns'))picker(false)});
document.addEventListener('keydown',e=>{
  if(dialog.open||tool)return;
  if(e.key==='Escape') picker(false);
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!['INPUT','SELECT'].includes(e.target.tagName)){e.preventDefault();pickView('table');$('q').focus()}
});

function startDirectory(){
  setSheet(sheet,true);
  if(location.hash==='#analysis')$('analysis').scrollIntoView();
}

'use strict';

// Comparison links are scoped to the current document, including local file builds.
function tableLink(url){
  const link=new URL(url);
  link.searchParams.set('view','table');
  link.searchParams.delete('compare');
  link.hash='analysis';
  return link.href;
}
function selectionLink(kind,group){
  const link=new URL(location.href);
  link.search='';link.hash='';
  preserveAverage(link.searchParams);
  if(sheet!=='web')link.searchParams.set('sheet',sheet);
  if(cohort)link.searchParams.set('study',cohort.plan);
  if(chosen.size||kind==='compare')link.searchParams.set(kind==='compare'?'compare':'products',group.map(e=>e.id).join(','));
  if(kind!=='compare')link.searchParams.set('chart',kind);
  return link.href;
}
async function copyLink(btn,url){
  try{
    await navigator.clipboard.writeText(url);
    btn.textContent='Copied';
    setTimeout(()=>btn.textContent='Copy link',1600);
  }catch{
    const input=document.createElement('input');
    input.readOnly=true;input.value=url;input.setAttribute('aria-label','Link to copy');
    btn.replaceWith(input);input.select();
  }
}
function syncSelection(){
  updateSelection();renderCharts();
  if(sheet!=='all'&&!$('details-panel').hidden)renderView();
  if(!$('history-panel').hidden)renderHistory();
  updateURL();
}
$('requirements').onclick=event=>{
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  pickView('charts');
  location.hash='chart-project-requirements';
  $('chart-project-requirements').scrollIntoView();
};
function renderLeaders(){
  const box=$('leaders');
  box.hidden=!cohort||!rankAxis('index').length;
  if(box.hidden){box.replaceChildren();return}
  const main=speedKeys()[0];
  const topics=[['index','Highest Index'],[main,'Fastest '+({web:'page load',tooling:'clean build',native:'launch',engine:'first result',runtime:'startup',server:'p95 response'})[sheet]],
    ['peak_rss_mib','Lowest peak memory'],[outputKey(),'Smallest output']];
  box.innerHTML='<div class="lead-head"><h2>Category leaders</h2><span>'+rankAxis('index').length+(cohort.pilot?' frameworks · Preliminary · ':' eligible tools · ')+studyDate(cohort)+'</span></div>'+dashboardReading(plotted('index'))+'<div class="lead-grid">'+topics.map(([key,title])=>{
    const ranked=rankAxis(key);
    if(!ranked.length)return '';
    const value=axisValue(ranked[0],key);
    const tied=ranked.filter(t=>formatted(key,axisValue(t,key))===formatted(key,value));
    const label=tied.length===1?tied[0].name:tied.length+' tied';
    const by=(higher(key)?'-':'')+(key==='index'?key:'metric:'+key);
    return '<button data-rank="'+by+'"><small>'+title+icon('arrow')+'</small><span>'+(tied.length===1?logo(ranked[0]):'')+esc(label)+'</span><b>'+withUnit(key,value)+'</b></button>';
  }).join('')+'</div>';
}
$('leaders').onclick=event=>{
  const by=event.target.closest('[data-rank]')?.dataset.rank;
  if(!by)return;
  desc=by.startsWith('-');sort=by.replace(/^-/,'');
  $('q').value=$('filter').value='';resetFacets();
  columns=['name',sort,...columns.filter(k=>k!=='name'&&k!==sort)];
  pickView('table');render();$('analysis').scrollIntoView();
  document.querySelector('.tablebox').scrollTo(0,0);
};
function initFacets(first){
  const fields={stack:'Stack',license:'License'};
  for(const k of ['architecture','rendering','deployment']){
    if(members(sheet).some(e=>entry(e)?.configuration?.[k]))fields['config:'+k]=options['config:'+k]=nice(k);
  }
  const facets=$('facets');
  facets.style.setProperty('--filter-count',Object.keys(fields).length);
  facets.innerHTML=Object.entries(fields).map(([k,label])=>{
    const values=[...new Set(members(sheet).map(e=>raw(e,k)).filter(Boolean))].sort();
    const name=k.replace('config:','');
    return '<div class="facet"><span>'+label+'</span><select aria-label="'+label+'" data-field-key="'+k+'" name="'+name+'"><option value="">Any</option>'+
      values.map(v=>'<option '+(first&&params.get(name)===v?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></div>';
  }).join('')+'<button id="clear-facets" class="text">Clear filters</button>';
  for(const el of facets.querySelectorAll('select'))mobileChoice(el,el.getAttribute('aria-label'));
  $('clear-facets').onclick=()=>{$('filter').value='';resetFacets();render()};
  facets.onchange=render;
  facets.hidden=![...facets.querySelectorAll('select')].some(el=>el.value);
  $('advanced').setAttribute('aria-expanded',String(!facets.hidden));
  const requirements=new URLSearchParams({sheet});
  if(cohort)requirements.set('study',cohort.plan);
  preserveAverage(requirements);
  $('requirements').href='?'+requirements+'#chart-project-requirements';
}
function resetFacets(){
  for(const el of $('facets').querySelectorAll('select')){
    el.value='';
    mobileChoice(el,el.getAttribute('aria-label'));
  }
}
$('advanced').onclick=()=>{
  $('facets').hidden=!$('facets').hidden;
  $('advanced').setAttribute('aria-expanded',String(!$('facets').hidden));
};

// Only snapshots within this workload's series can be compared.
const hasHistory=()=>!!cohort?.history&&rankAxis('index').some(e=>entry(e).past);
const pastValue=(r,k)=>k==='index'?r.index:r.axes[k]??r.metrics[k];
const trendColors=['#db5b19','#3a72d6','#0f9878','#9651bf','#bc427d','#92720b'];
let trendKey=params.get('metric')||'index';
function profileHistory(e){
  const past=entry(e)?.past;
  if(!past)return '';
  const url='?view=history&amp;sheet='+sheet+'&amp;study='+cohort.plan+'&amp;products='+e.id+'#analysis';
  const delta=entry(e).index-past.first;
  return '<a class="history-link" href="'+url+'">'+icon('history')+'View performance history <span>'+(delta>0?'+':'')+
    formatted('index',delta)+' pts over '+past.count+' releases</span>'+icon('arrow')+'</a>';
}
function renderHistory(){
  const metrics=['index',...axes(),...metricKeys()];
  const panel=$('history-panel');
  if(!datasets.has(cohort.history)){
    const current=cohort;
    const active=()=>cohort===current&&!panel.hidden;
    panel.innerHTML='<p role="status">Loading performance history…</p>';
    fetchDataset(cohort.history).then(()=>{if(active()){renderHistory();updateURL()}},()=>{
      if(!active())return;
      panel.innerHTML='<p>Could not load performance history.</p><button class="control">Retry</button>';
      panel.querySelector('button').onclick=renderHistory;
    });
    return;
  }
  if(!metrics.includes(trendKey))trendKey='index';
  const group=rankAxis('index').filter(e=>(!chosen.size||chosen.has(e.id))&&historyRows(e).length>=2);
  panel.innerHTML='<div class="trend-head"><h3>Performance history</h3><select id="trend-metric" aria-label="History metric">'+
    metrics.map(k=>'<option value="'+k+'" '+(trendKey===k?'selected':'')+'>'+metricLabel(k)+' ('+unit(k)+')</option>').join('')+
    '</select><button class="control" id="trend-tools">Choose products</button></div><div id="trend-content"></div>';
  mobileChoice($('trend-metric'),'History metric');
  $('trend-tools').onclick=$('choose-products').onclick;
  $('trend-metric').onchange=()=>{trendKey=$('trend-metric').value;drawHistory(group);updateURL()};
  drawHistory(group);
}
const compactHistory=matchMedia('(max-width:650px)');
compactHistory.addEventListener('change',()=>{
  if($('history-panel')&&!$('history-panel').hidden)renderHistory();
});
function drawHistory(group){
  const k=trendKey,box=$('trend-content');
  const series=group.map(e=>historyRows(e).filter(r=>Number.isFinite(pastValue(r,k))));
  const dates=[...new Set(series.flat().map(r=>r.date))].sort();
  if(dates.length<2){box.textContent='Select tools with at least two dated results.';return}
  const values=series.flat().map(r=>pastValue(r,k));
  const min=Math.min(...values),max=Math.max(...values),pad=(max-min)*.12||1;
  const bottom=Math.max(0,min-pad),top=max+pad;
  const day=d=>Date.parse(d+'T00:00:00Z');
  const small=compactHistory.matches,width=small?420:990,right=width-(small?18:62);
  const x=d=>68+(right-68)*(day(d)-day(dates[0]))/(day(dates.at(-1))-day(dates[0]));
  const y=v=>245-210*(v-bottom)/(top-bottom);
  const stamp=d=>new Date(day(d)).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'2-digit',timeZone:'UTC'});
  const grid=Array.from({length:5},(_,i)=>{
    const v=bottom+(top-bottom)*i/4;
    return '<line x1="68" x2="'+right+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text x="56" y="'+(y(v)+4)+'" text-anchor="end">'+formatted(k,v)+'</text>';
  }).join('');
  const labels=dates.filter((d,i)=>i===0||i===dates.length-1||(!small&&i%Math.ceil(dates.length/8)===0&&x(d)<840))
    .map(d=>{
      const anchor=small?(d===dates[0]?'start':'end'):'middle';
      return '<text x="'+x(d)+'" y="277" text-anchor="'+anchor+'">'+stamp(d)+'</text>';
    }).join('');
  const lines=series.map((rows,i)=>{
    const points=rows.map(r=>x(r.date)+','+y(pastValue(r,k)));
    return '<g stroke="'+trendColors[i]+'"><polyline points="'+points.join(' ')+'"/>'+rows.map(r=>
      '<circle cx="'+x(r.date)+'" cy="'+y(pastValue(r,k))+'" r="4"><title>'+esc(group[i].name)+' · '+stamp(r.date)+' · '+esc(r.version)+' · '+withUnit(k,pastValue(r,k))+'</title></circle>').join('')+'</g>';
  }).join('');
  const moves=series.flatMap((rows,i)=>{
    if(rows.length<2||rows[0].date!==dates[0]||rows.at(-1).date!==dates.at(-1))return [];
    const start=pastValue(rows[0],k),end=pastValue(rows.at(-1),k);
    return [{name:group[i].name,start,end,gain:(end-start)*(higher(k)?1:-1)}];
  }).sort((a,b)=>b.gain-a.gain);
  const best=moves[0];
  const summary=best&&best.gain>0&&formatted(k,best.start)!==formatted(k,best.end)?
    '<div id="trend-summary"><b>'+esc(best.name)+'</b> '+(moves.length>1?'had the largest improvement among these tools':'improved')+
    ', from '+withUnit(k,best.start)+' to '+withUnit(k,best.end)+' over this period.</div>':'';
  box.innerHTML='<p>'+direction(k)+' · '+unit(k)+' · '+dates.length+' dates · '+esc(cohort.environment)+'</p>'+summary+'<div class="trend-scroll"><svg viewBox="0 0 '+width+' 300" role="img" aria-label="'+esc(metricLabel(k))+' by date">'+grid+labels+lines+'</svg></div>'+
    '<div class="trend-table"><table><thead><tr><th>Tool</th>'+dates.map(d=>'<th>'+stamp(d)+'</th>').join('')+'<th>Change</th></tr></thead><tbody>'+
    series.map((rows,i)=>{
      const delta=rows.length>1?pastValue(rows.at(-1),k)-pastValue(rows[0],k):null;
      return '<tr><td><i style="background:'+trendColors[i]+'"></i><a href="'+profileURL(group[i])+'">'+esc(group[i].name)+'</a></td>'+
        dates.map(d=>{const r=rows.find(r=>r.date===d);return '<td>'+(r?formatted(k,pastValue(r,k))+'<small>'+esc(r.version)+'</small>':'—')+'</td>'}).join('')+
        '<td>'+(delta>0?'+':'')+withUnit(k,delta)+'</td></tr>';
    }).join('')+'</tbody></table></div>';
}
function exportChart(k){
  const group=plotted(k);
  modal(metricLabel(k)+' · '+titles[sheet],'<canvas id="export-image" width="1200" height="'+(216+group.length*88)+'" aria-label="Chart of selected tools"></canvas>'+
    '<div class="share-row"><button class="control" id="copy-chart">Copy link</button><a class="control" id="save-image" download="web-analysis-'+sheet+'-'+k+'.png">'+icon('download')+'Download PNG</a></div>');
  const canvas=$('export-image'),ctx=canvas.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,1200,canvas.height);
  const label=(s,x,y,font,c='#191e26')=>{ctx.fillStyle=c;ctx.font=font+' system-ui';ctx.fillText(s,x,y,1100)};
  label('WEB ANALYSIS    /    '+titles[sheet].toUpperCase(),48,60,'bold 24px','#ab430c');
  label(metricLabel(k)+'   ·   '+unit(k),48,120,'bold 40px');
  const max=scaleMax(k,group.map(e=>axisValue(e,k)));
  group.forEach((e,i)=>{
    const y=176+i*88,v=axisValue(e,k);
    label(e.name,48,y+21,'600 25px');
    ctx.fillStyle='#f0f2f4';ctx.fillRect(320,y-10,710,42);
    ctx.fillStyle=paint(e);ctx.fillRect(320,y-10,710*v/max,42);
    label(formatted(k,v),1050,y+20,'bold 26px');
  });
  const scope=cohort.cells?'   ·   '+scopeLabels().join(' / '):'';
  label('Higher is better   ·   '+studyLabel(cohort)+scope,48,canvas.height-34,'22px','#475360');
  $('save-image').href=canvas.toDataURL('image/png');
  $('copy-chart').onclick=()=>copyLink($('copy-chart'),selectionLink(k,group));
}

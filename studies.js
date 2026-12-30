'use strict';

// A study ID pins one campaign and one full selection within it.
const overall=c=>!c.scope||!Object.values(c.scope).some(Boolean);
const activeStudy=(key,id)=>db.results.find(c=>c.track===key&&!c.archived&&(id?c.plan===id:overall(c)));
const studyDate=c=>c.date?new Date(c.date+'T00:00:00Z').toLocaleDateString('en-GB',
  {day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'Undated';
const studyLabel=c=>[studyDate(c),c.environment].join(' · ');
const eligible=e=>!!e&&entry(e)?.index!=null&&!entry(e).failed.length;
const sameSeries=(a,b)=>a?.series&&a.series===b?.series;
function historyRows(e){
  if(!eligible(e)||!entry(e).past)return [];
  const rows=datasets.get(cohort.history)?.[entry(e).series]||[];
  return rows.filter(r=>r.date<=cohort.date);
}
function studyFacts(c){
  const system=c.configurations?c.configurations+(c.configurations===1?' configuration':' configurations'):[c.hardware,c.os_arch].filter(Boolean).join(' · ');
  return [system!==c.environment?system:null,c.mode,c.scale&&nice(c.scale)+' workload','Protocol '+c.version,c.study_size+' blocks']
    .filter(Boolean).map(esc).join(' · ');
}
function openArchive(){
  const pilotItem='<section class="study-item" data-state="'+(usePilot?'selected':'other')+'"><div><b>30 Dec 2026</b><span>'+(usePilot?'Selected':'Preliminary')+'</span></div>'+
    '<p>Six small apps · Seven frameworks · 588 turns</p><small>Apple M5 Pro · Chromium · Logarithmic Index</small>'+
    '<p>One session per app. Each framework ran 14 times per session. These results cannot establish differences across days.</p><div>'+
    (usePilot?'':'<a class="control" href="'+esc(studyURL('pilot-all'))+'">View study '+icon('arrow')+'</a>')+
    '<a class="text" href="?page=evidence">Reports and evidence '+icon('arrow')+'</a></div></section>';
  if(usePilot){
    modal('Study archive','<p>Each study has its own scoring scale.</p><div class="study-list">'+pilotItem+
      '<section class="study-item"><div><b>29 Dec 2026</b><span>Separate conditions</span></div><p>Static catalogue · Seven frameworks · 49 turns</p>'+
      '<small>Apple M5 Pro · Chromium · 0–100 Index</small><div><a class="control" href="'+esc(studyURL(cataloguePlan))+'">View study '+icon('arrow')+'</a></div></section></div>');
    return;
  }
  const file=db.datasets?.[sheet]?.archive;
  if(!file)return;
  if(!datasets.has(file)){
    const current=cohort,token=navigation;
    modal('Study archive','<p role="status">Loading studies…</p>');
    const active=()=>current===cohort&&token===navigation&&dialog.open&&$('title').textContent==='Study archive';
    fetchDataset(file).then(()=>{if(active())openArchive()},()=>{
      if(!active())return;
      dialog.close();
      retryResults('Could not load the study archive.',openArchive);
    });
    return;
  }
  const list=datasets.get(file).filter(c=>cohort&&!overall(cohort)?matchesScope(c,cohort.scope):overall(c));
  const run=db.study;
  modal('Study archive','<p>'+esc(titles[sheet])+'. Each ranking uses a single study.</p>'+
    '<div class="study-list">'+pilotItem+list.map(c=>{
      const state=c.archived?'Evidence only':c.plan===cohort?.plan?'Selected':sameSeries(c,cohort)?'Matching conditions':'Separate conditions';
      const meta=Object.entries(c.entries).map(([id,r])=>{
        const name=db.tools.find(e=>e.id===id).name;
        const config=Object.entries(r.configuration||{}).map(([k,v])=>nice(k)+' · '+v).join(' / ');
        return '<div><dt>'+esc(name)+' '+esc(r.version)+'</dt><dd>'+esc(config)+'</dd></div>';
      }).join('');
      return '<section class="study-item" data-state="'+(c.plan===cohort?.plan?'selected':'other')+'"><div><b>'+studyDate(c)+'</b><span>'+state+'</span></div>'+
        '<p>'+esc(c.environment)+'</p><small>'+studyFacts(c)+'</small>'+
        '<p>Collected under protocol '+esc(run.collection_version)+' and rescored with '+esc(c.version)+
        ' on the same measurements. The earlier scores use a different scale.</p>'+
        '<details><summary>Test setup and review</summary>'+
        '<p>'+esc(run.hardware)+' · '+esc(run.os)+' · '+esc(run.browser)+' · '+run.viewport.join(' × ')+'</p>'+
        '<p>Each static build served the same 100 products over local HTTP. Each turn included five fresh visits, 30 clicks, five repeat visits and a scroll trace.</p>'+
        '<p>All builds passed the required checks. Scroll and selection restoration, cache refresh and 200% zoom were unverified.</p>'+
        '<p>'+esc(run.review)+'. '+esc(run.sponsor)+'</p>'+
        '<a class="text" href="study.json">Study data</a> · <a class="text" href="measurements.csv" download>Download CSV</a></details>'+
        '<details><summary>Tested builds · '+Object.keys(c.entries).length+'</summary><dl>'+meta+'</dl></details>'+
        '<div>'+(c.archived||c.plan===cohort?.plan?'':'<button class="control" data-study="'+c.plan+'">View study '+icon('arrow')+'</button>')+
        (c.evidence?'<a class="text" href="'+esc(c.evidence)+'">Evidence · '+esc(c.reviewer)+icon('external')+'</a>':'')+'</div></section>';
    }).join('')+'</div>');
  dialog.querySelector('.study-list').onclick=ev=>{
    const id=ev.target.closest('[data-study]')?.dataset.study;
    if(!id)return;
    const selected=[...chosen];
    dialog.close();
    const key=sheet;
    loadDay(key,id,()=>{
      setSheet(key,false,id);
      chosen=new Set(selected);
      syncSelection();
    });
  };
}
function studyControls(){
  scopeControls();
  $('study-controls').hidden=!db.datasets?.[sheet];
  $('modes').hidden=!cohort||products().length<2;
  $('mode-leaders').setAttribute('aria-pressed',String(!chosen.size));
  $('choose-products').setAttribute('aria-pressed',String(!!chosen.size));
  $('choose-products').textContent=chosen.size?'Custom · '+chosen.size:'Custom comparison';
  $('study-picker').title='Open study archive';
  $('study-picker').innerHTML=icon('history')+'<span>'+esc(cohort?.scope?studyDate(cohort):cohort?studyLabel(cohort):'Study archive')+'</span>'+icon('down');
}
$('study-picker').onclick=openArchive;
$('mode-leaders').onclick=()=>{chosen.clear();syncSelection()};

// Orient the paired block interval to the row's tool, irrespective of stored pair order.
const signed=n=>(n>0?'+':'')+n.toLocaleString('en',{maximumFractionDigits:2});
function difference(e,reference){
  if(!eligible(e)||!eligible(reference))return null;
  if(e===reference)return {delta:0,verdict:'Reference'};
  if(cohort.pilot)return {delta:entry(e).index-entry(reference).index};
  const pair=cohort.pairs.find(p=>(p.a===e.id&&p.b===reference.id)||(p.b===e.id&&p.a===reference.id));
  if(!pair)return null;
  const [low,high,delta]=pair.a===e.id?[pair.low,pair.high,pair.delta]:[-pair.high,-pair.low,-pair.delta];
  const verdict=low>2?'Ahead':high< -2?'Behind':low>=-2&&high<=2?'Practical tie':'Unresolved';
  return {low,high,delta,verdict};
}
function intervalText(d){
  return d?.low==null?'':signed(d.low)+' to '+signed(d.high);
}
function uncertaintyCell(e,reference){
  const d=difference(e,reference);
  if(!d)return '<span class="missing">'+(entry(e)?.failed.length?'Ineligible':'—')+'</span>';
  if(e===reference)return '<span class="verdict reference">Reference</span>';
  if(cohort.pilot)return signed(d.delta)+' pts';
  return '<div class="effect"><span class="verdict '+d.verdict.split(' ')[0].toLowerCase()+'">'+d.verdict+'</span>'+
    '<span>'+signed(d.delta)+' pts</span><small>95% interval '+intervalText(d)+'</small></div>';
}
function uncertaintyNote(reference){
  if(!reference)return '';
  if(cohort.pilot)return '<div class="paired-note">'+icon('info')+'<span>Preliminary differences from <b>'+esc(reference.name)+'</b> on one Mac. '+(cohort.pilot==='all'?'The Index combines six apps.':'SD shows variation across 14 turns.')+' Small gaps may reflect measurement noise. <a class="text" href="'+guideLink('methodology','scoring')+'">Scoring method</a></span></div>';
  return '<div class="paired-note">'+icon('info')+'<span>Index differences are relative to <b>'+esc(reference.name)+
    '</b>. A 95% interval inside ±2 points indicates a practical tie. Intervals crossing a margin are unresolved. '+
    '<a class="text" href="'+guideLink('methodology','scoring')+'">How it works</a></span></div>';
}

'use strict';

const matchesScope=(study,scope)=>study.scope&&['platform','device','browser'].every(k=>scope[k]===study.scope[k]);
const campaign=()=>db.results.filter(c=>c.batch===cohort.batch);
const scoped=scope=>campaign().find(c=>matchesScope(c,scope));
function relatedStudy(key){
  if(key==='web'&&usePilot)return {plan:'pilot-'+pilotKey};
  if(!cohort?.scope||key==='all')return;
  const scope={...cohort.scope,browser:key==='web'?cohort.scope.browser:''};
  const day=db.datasets?.[key]?.days.find(d=>d.date===cohort.date);
  return day?.plans.find(c=>!c.archived&&c.policy===cohort.policy&&matchesScope(c,scope));
}
function coverageText(r,c=cohort){
  const total=Object.keys(c.cells).length;
  return r.measured+'/'+total+' measured'+(r.measured===total?'':' · '+(total-r.measured)+' '+r.status);
}
const rawNote=c=>c.pilot?(c.pilot==='all'?'Common measurements are weighted means across six apps. Choose an app to inspect its readings.':'Measurements are means of 14 turns.'):Object.keys(c.cells).length>1?'Raw metrics show the least favourable median across configurations.':'Raw metrics show the median across blocks.';
const deviceName=c=>c.hardware+' ('+c.architecture.replace('-','‑')+')';
// Each published study currently contains exactly one measured configuration.
// Average uses the same observations and never counts diagnostic traces.
const scopeFields=[
  ['platform','Platform',c=>c.platform],
  ['device','Hardware',deviceName],
  ['browser','Browser engine',c=>c.browser]
];
const averageFields=new Set(scopeFields.map(([key])=>key).filter(key=>params.get(key)==='average'));
function preserveAverage(query){
  for(const key of averageFields)query.set(key,'average');
}
function scopeLabels(){
  const cells=Object.values(cohort.cells);
  return scopeFields.map(([key,,label])=>{
    const values=[...new Set(cells.map(label))].join(', ');
    return averageFields.has(key)?'Average ('+values+')':values;
  });
}
function scopeExplanation(){
  const cells=Object.values(cohort.cells);
  const host=cells[0];
  return 'Average includes one tested configuration — '+host.platform+', '+host.hardware+' ('+host.architecture+') and '+host.browser+'. The scores are unchanged.';
}
function scopeControls(profile){
  const box=$('scope-controls');
  box.hidden=!cohort?.scope;
  if(box.hidden){box.replaceChildren();$('scope-average-note')?.remove();return}
  const cells=Object.values(cohort.cells);
  const pick=(key,title,items,value)=>'<div><span>'+title+'</span><select id="scope-'+key+'" aria-label="'+title+'">'+
    items.map(([id,name])=>'<option value="'+esc(id)+'" '+(id===value?'selected':'')+'>'+esc(name)+'</option>').join('')+'</select></div>';
  const controls=scopeFields.map(([key,title,getLabel])=>{
    const values=[...new Map(cells.map(c=>[c[key],getLabel(c)]))];
    const chosen=averageFields.has(key)?'average':values[0][0];
    return pick(key,title,[['average','Average'],...values],chosen);
  });
  box.innerHTML=(cohort.pilot?pick('workload','Workload',Object.entries(pilotNames),cohort.pilot):'')+controls.join('')+
    '<button class="scope-info" type="button" aria-haspopup="dialog">'+icon('info')+'<span>'+
      (cohort.pilot?(cohort.pilot==='all'?'6 of 6 apps':'14 of 14 rounds'):Object.keys(cohort.cells).length+' of '+cells.length+' configuration')+'<br><b>Coverage &amp; weights</b></span></button>';
  let note=$('scope-average-note');
  if(!note){
    note=document.createElement('p');
    note.id='scope-average-note';
    note.className='average-scope';
    box.after(note);
  }
  note.hidden=!averageFields.size;
  note.textContent=scopeExplanation();
  for(const [key] of scopeFields){
    $('scope-'+key).onchange=event=>{
      const url=new URL(location.href);
      if(event.target.value==='average')url.searchParams.set(key,'average');
      else url.searchParams.delete(key);
      location.assign(url);
    };
  }
  if(cohort.pilot)$('scope-workload').onchange=e=>location.assign(studyURL('pilot-'+e.target.value));
  box.querySelector('.scope-info').onclick=showCoverage;
  for(const select of box.querySelectorAll('select'))mobileChoice(select,select.getAttribute('aria-label'));
}

function showCoverage(){
  if(cohort.pilot){
    modal('Coverage & weights','<p>One Chromium session per app, with 14 balanced rounds of seven frameworks on an Apple M5 Pro. The site owner contributes to Krate. Independent replication is pending.</p>'+
      '<ul class="coverage-list">'+Object.entries(pilotSource.workloads).map(([key,w])=>
      '<li><div><a class="text" href="'+esc(studyURL('pilot-'+key))+'">'+pilotNames[key]+'</a><strong>'+w.weight+'%</strong></div><span>'+esc(w.title)+' · '+esc(w.size)+' · 98 turns</span></li>').join('')+'</ul>'+
      '<p>'+formula()+'</p><p>The reference is 100 points. Halving an adjusted cost adds 25 points.</p><a class="text" href="'+guideLink('methodology','scoring')+'">Scoring methodology '+icon('arrow')+'</a> · <a class="text" href="?page=evidence">Evidence</a>');
    return;
  }
  const cells=Object.entries(cohort.cells);
  const singles=campaign().filter(c=>Object.keys(c.cells).length===1);
  const rows=cells.map(([key,cell])=>{
    const study=singles.find(c=>Object.hasOwn(c.cells,key));
    const entries=Object.entries(study.entries);
    const issues=entries.filter(([,r])=>r.status!=='measured').map(([id,r])=>
      esc(db.tools.find(e=>e.id===id).name)+' · '+esc(nice(r.status))+(r.failed.length?' ('+esc(r.failed.join(', '))+')':''));
    const browser=[cell.browser,cohort.browsers?.[cell.browser]].filter(Boolean).join(' ');
    const label=[cell.platform,deviceName(cell),browser].filter(Boolean).join(' · ');
    const percent=(cell.weight*100).toLocaleString('en',{maximumFractionDigits:2});
    return '<li><div><b>'+esc(label)+'</b><strong>'+percent+'%</strong></div><span>'+
      cell.blocks+' blocks · '+(entries.length-issues.length)+' of '+entries.length+' measured</span>'+
      (issues.length?'<p>'+issues.join('<br>')+'</p>':'')+'</li>';
  }).join('');
  modal('Coverage & weights','<p>'+esc(studyLabel(cohort))+' · '+esc(cohort.policy.replaceAll('-',' '))+'</p>'+
    '<p>All '+Object.keys(cohort.entries).length+' frameworks ran on the same Mac. Each Index covers this configuration only. Protocol '+esc(cohort.version)+' weights the seven categories shown in the breakdown. Energy is excluded. '+rawNote(cohort)+'</p>'+
    '<ul class="coverage-list">'+rows+'</ul><a class="text" href="'+guideLink('methodology','scoring')+'">Scoring methodology '+icon('arrow')+'</a>');
}

function profileLink(e,c){
  const query=new URLSearchParams({tool:e.id,sheet,study:c.plan});
  preserveAverage(query);
  return '?'+query;
}
function platformBreakdown(e){
  if(cohort?.pilot)return pilotBreakdown(e);
  if(!cohort?.scope)return '';
  const list=campaign().filter(c=>c.scope.browser===cohort.scope.browser&&!c.scope.device);
  const rows=list.sort((a,b)=>a.scope.platform.localeCompare(b.scope.platform));
  const engine='Chromium '+cohort.browsers.Chromium.split('.')[0];
  const values=rows.map(c=>c.entries[e.id].index).filter(v=>v!=null);
  const max=Math.max(...values,1);
  return '<section class="platform-card"><h2>Performance by platform</h2><p>'+[studyDate(cohort),engine].filter(Boolean).map(esc).join(' · ')+
    ' · Select a row for the full results.</p><div class="platform-row platform-head"><span>Platform</span><span>Index</span><span>Speed</span><span>Memory</span><span>Coverage</span></div>'+
    rows.map(c=>{
      const r=c.entries[e.id];
      return '<a class="platform-row" href="'+esc(profileLink(e,c))+'" '+(c===cohort?'aria-current="true"':'')+'><b>'+esc('macOS')+'</b>'+
        '<span>'+(r.index!=null?'<i class="rail" style="--value:'+(100*r.index/max)+'%"><i '+barStyle(e)+'></i></i>':'')+formatted('index',r.index)+'</span>'+
        '<span>'+formatted('speed',r.axes.speed)+'</span><span>'+formatted('memory',r.axes.memory)+'</span>'+
        '<span>'+esc(coverageText(r,c))+'</span></a>';
    }).join('')+'</section>';
}

'use strict';

// Real links work on GitHub Pages, in a new tab and in a local file preview.
const tool=db.tools.find(e=>e.id===params.get('tool'));
const dimensions=['capability',...axes];
function profileURL(e,key=sheet,preview=showPreview){
  const query=new URLSearchParams({tool:e.id});
  const track=e.tabs.includes(key)?key:e.tabs[0];
  if(track!=='web')query.set('sheet',track);
  if(!preview)query.set('demo','0');
  if(key==='all')query.set('from','all');
  return '?'+esc(query.toString());
}
function directoryURL(key){
  const query=new URLSearchParams();
  if(key!=='web')query.set('sheet',key);
  if(!showPreview)query.set('demo','0');
  return query.size?'?'+esc(query.toString()):'?';
}
function median(values){
  const sorted=values.slice().sort((a,b)=>a-b),mid=Math.floor(sorted.length/2);
  return (sorted[mid]+sorted[sorted.length-1-mid])/2;
}
function rank(values,v,higher=true){
  return 1+values.filter(x=>higher?x>v:x<v).length;
}
function scoreStrip(e,group){
  return '<div class="score-strip">'+dimensions.map(k=>{
    const value=axisValue(e,k),values=group.map(t=>axisValue(t,k));
    return '<div><h3>'+icon(k==='functionality'?'cols':k)+nice(k)+'</h3>'+
      '<strong>'+scoreLabel(value)+'</strong><span> / 100</span>'+
      '<p>Rank <b>'+rank(values,value)+'</b> of '+group.length+' · Median '+scoreLabel(median(values))+'</p></div>';
  }).join('')+'</div>';
}
function projectSummary(e){
  const facts=[['Stack',esc(e.stack)],['Repo language',display(e,'language')],['License',display(e,'license')],['Created',e.created],['GitHub stars',display(e,'stars')]];
  const back=params.get('from')==='all'?'all':sheet;
  return '<div class="profile-nav"><a href="'+directoryURL(back)+'">'+icon('arrow')+' '+titles[back]+'</a>'+
    '<select id="jump" aria-label="Choose a different tool">'+members(sheet).sort((a,b)=>a.name.localeCompare(b.name)).map(t=>
      '<option value="'+profileURL(t)+'" '+(e===t?'selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></div>'+
    '<div class="identity"><div class="project-name">'+logo(e)+'<div><h1>'+esc(e.name)+'</h1>'+repoLink(e)+'</div></div>'+
    '<div class="repo-facts">'+facts.map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div></div>'+
    '<nav class="workloads" aria-label="Workloads">'+e.tabs.map(k=>'<a href="'+profileURL(e,k)+'" '+(sheet===k?'aria-current="page"':'')+'>'+titles[k]+'</a>').join('')+'</nav>';
}
function profileResults(e){
  const r=entry(e),group=rankAxis('capability');
  const demo=PREVIEW_ENABLED&&!cohort?'<label class="toggle"><input id="preview-profile" role="switch" type="checkbox" '+(isPreview()?'checked':'')+'>Sample data</label>':'';
  const status=isPreview()?'Fictional scores for preview only. No benchmarks run.':
    cohort?esc(cohort.environment)+(r?' · '+esc(r.version):'')+' · <a href="'+esc(cohort.evidence)+'">Evidence '+icon('external')+'</a>':'No measured results yet.';
  let html='<div class="profile-status"><span>'+status+'</span>'+demo+'</div>';
  if(!r)return html+'<p class="no-score">No results published for '+esc(e.name)+' in this workload.</p>';
  if(r.failed.length)return html+'<p class="no-score">Ineligible · '+esc(r.failed.join(', '))+'</p>'+
    breakdown(Object.entries({...r.axes,...r.metrics}).map(([k,v])=>[nice(k),esc(+v.toFixed(3))]));
  return html+scoreStrip(e,group)+'<div class="profile-grid">'+peerCharts(group,e)+
    measurements(group,e)+standings(e,'capability')+'</div>';
}
function renderProfile(e){
  if(!e.tabs.includes(sheet))sheet=e.tabs[0];
  cohort=db.results.find(c=>c.track===sheet);
  document.title=e.name+' · '+titles[sheet]+' | Web Analysis';
  const main=document.querySelector('main'),footer=main.querySelector('footer');
  main.id='profile';
  main.innerHTML=projectSummary(e)+profileResults(e)+
    '<details class="protocol"><summary>Scoring and test protocol</summary><strong>'+formula+'</strong>'+
    '<p>'+esc(db.profiles[sheet].protocol)+'</p><button class="text" id="rules">Full methodology '+icon('arrow')+'</button></details>'+
    '<p class="metadata">GitHub metadata as of '+date+'. Language, stars and license apply to the entire repository.</p>';
  main.append(footer);
  $('jump').onchange=event=>location.assign(event.target.value);
  $('rules').onclick=method;
  if($('preview-profile'))$('preview-profile').onchange=event=>location.assign(profileURL(e,sheet,event.target.checked).replaceAll('&amp;','&'));
}

// Plot the same normalized scores as the overview. Each point links to its tool.
const pairs=[['speed','efficiency'],['speed','capability'],['efficiency','functionality']];
function scatter(group,focus,pairIndex){
  const [x,y]=pairs[pairIndex];
  const low=Math.max(0,Math.floor((Math.min(...group.flatMap(t=>[axisValue(t,x),axisValue(t,y)]))-5)/20)*20);
  const offset=n=>100*(n-low)/(100-low);
  const ticks=Array.from({length:(100-low)/20+1},(_,i)=>low+i*20).map(n=>
    '<div class="x-grid" style="left:'+offset(n)+'%"><span>'+n+'</span></div>'+
    '<div class="y-grid" style="bottom:'+offset(n)+'%"><span>'+n+'</span></div>').join('');
  const points=group.map(t=>{
    const a=axisValue(t,x),b=axisValue(t,y);
    const info=esc(t.name)+' · '+nice(x)+' '+scoreLabel(a)+' · '+nice(y)+' '+scoreLabel(b);
    return '<a class="point'+(t===focus?' target':'')+'" href="'+profileURL(t)+'" aria-label="'+info+
      '" style="left:'+offset(a)+'%;bottom:'+offset(b)+'%;--color:'+paint(t)+'">'+logo(t)+
      '<span class="point-tip" style="--shift:'+(offset(a)>65?'-90%':offset(a)<35?'-10%':'-50%')+'">'+info+'</span>'+
'</a>';
  }).join('');
  return '<div class="scatter" role="group" aria-label="'+nice(x)+' versus '+nice(y)+'">'+
    '<span class="x-axis">'+nice(x)+' →</span><span class="y-axis">'+nice(y)+' →</span>'+
    ticks+points+'</div>';
}
function spread(group,focus){
  return dimensions.map(k=>{
    const values=group.map(t=>axisValue(t,k)),mid=median(values);
    const v=focus?axisValue(focus,k):null;
    const legend=focus?'<b>'+scoreLabel(v)+'</b> · Median '+scoreLabel(mid):'Median <b>'+scoreLabel(mid)+'</b>';
    return '<div class="spread"><div><strong>'+nice(k)+'</strong><span>'+legend+'</span></div>'+
      '<div class="strip">'+values.map((n,i)=>'<a href="'+profileURL(group[i])+'" aria-label="'+esc(group[i].name)+' · '+nice(k)+' '+scoreLabel(n)+'" style="left:'+n+'%;--color:'+paint(group[i])+'"><span class="point-tip" style="--shift:'+(n>65?'-90%':n<35?'-10%':'-50%')+'">'+esc(group[i].name)+' · '+scoreLabel(n)+'</span></a>').join('')+
      '<em style="left:'+mid+'%"></em>'+(focus?'<b style="left:'+v+'%"></b>':'')+'</div></div>';
  }).join('');
}
function peerCharts(group,focus=null){
  return '<section class="peer-card"><div class="peer-head"><h3>Performance trade-offs</h3>'+sampleTag()+'</div>'+
    '<select id="pair" aria-label="Choose chart axes">'+pairs.map(([x,y],i)=>'<option value="'+i+'">'+nice(x)+' vs. '+nice(y)+'</option>').join('')+'</select>'+
    (focus?'<span class="active-key">'+esc(focus.name)+'</span>':'')+
    '<div id="scatter-area">'+scatter(group,focus,0)+'</div></section>'+
    '<section class="peer-card"><div class="peer-head"><h3>Score distribution</h3>'+sampleTag()+'</div>'+
    '<div class="dot-key">'+(focus?'<strong>'+esc(focus.name)+'</strong>':'')+'<span>'+group.length+' tools</span><span>Median</span></div>'+
    spread(group,focus)+'<div class="ticks"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div></section>';
}
function measurements(group,e){
  const p=db.profiles[sheet];
  const rows=[...p.metrics.speed,...p.metrics.efficiency].map(m=>{
    const [name,unit]=metricNames[m.name];
    const values=group.map(t=>entry(t).metrics[m.name]),v=entry(e).metrics[m.name],mid=median(values);
    const higher=m.best>m.worst,position=n=>100*n/Math.max(1,...values);
    const label=n=>fmtMetric(m.name,n)+' '+unit;
    return '<div class="measurement"><div><strong>'+name+'</strong><b>'+label(v)+'</b></div>'+
      '<div class="difference" aria-hidden="true"><i style="left:'+position(Math.min(v,mid))+'%;width:'+position(Math.abs(v-mid))+'%"></i>'+
      '<em style="left:'+position(mid)+'%"></em><b style="left:'+position(v)+'%"></b></div>'+
      '<div>Rank '+rank(values,v,higher)+' of '+group.length+' · '+(higher?'Higher':'Lower')+' is better<span>Median '+label(mid)+'</span></div></div>';
  });
  return '<section class="peer-card"><div class="peer-head"><h3>Workload metrics</h3>'+sampleTag()+'</div>'+
    '<div class="dot-key"><strong>'+esc(e.name)+'</strong><span>Median</span></div>'+rows.join('')+'</section>';
}
function standings(e,k){
  const sorted=rankAxis(k),values=sorted.map(t=>axisValue(t,k));
  return '<section class="peer-card" id="standings"><div class="peer-head"><h3>Rankings</h3>'+sampleTag()+'</div>'+
    '<select id="rank-by" aria-label="Rank tools by">'+dimensions.map(key=>'<option value="'+key+'" '+(k===key?'selected':'')+'>'+nice(key)+'</option>').join('')+'</select>'+
    '<div class="standings-list" tabindex="0" role="region" aria-label="All '+nice(k)+' rankings">'+
    sorted.map((t,i)=>'<a href="'+profileURL(t)+'" '+(t===e?'aria-current="page"':'')+'><small>'+rank(values,values[i])+'</small>'+logo(t)+
      '<span>'+esc(t.name)+'</span><i style="--color:'+paint(t)+';--value:'+values[i]+'%"></i><b>'+scoreLabel(values[i])+'</b></a>').join('')+'</div></section>';
}
function revealActive(){
  const active=document.querySelector('.standings-list [aria-current]');
  if(active)active.parentElement.scrollTop=active.offsetTop-active.parentElement.clientHeight/2+active.offsetHeight/2;
}
document.addEventListener('change',event=>{
  if(event.target.id==='pair')$('scatter-area').innerHTML=scatter(rankAxis('capability'),tool,Number(event.target.value));
  if(event.target.id==='rank-by'){
    $('standings').outerHTML=standings(tool,event.target.value);
    $('rank-by').focus({preventScroll:true});
    revealActive();
  }
});
if(tool){
  renderProfile(tool);
  revealActive();
}else startDirectory();

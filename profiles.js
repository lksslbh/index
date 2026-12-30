'use strict';

// Real links work on GitHub Pages, in a new tab and in a local file preview.
const tool=db.tools.find(e=>e.id===params.get('tool'));
const summaryKeys=()=>headline;
function profileURL(e,key=sheet){
  const query=new URLSearchParams({tool:e.id});
  const track=e.tabs.includes(key)?key:e.tabs[0];
  if(track!=='web')query.set('sheet',track);
  const selected=cohort?.track===track?cohort:relatedStudy(track);
  if(selected)query.set('study',selected.plan);
  if(key==='all')query.set('from','all');
  preserveAverage(query);
  return '?'+esc(query.toString());
}
function directoryURL(key){
  const query=new URLSearchParams();
  if(key!=='web')query.set('sheet',key);
  if(cohort?.track===key)query.set('study',cohort.plan);
  preserveAverage(query);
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
  return '<div class="score-strip">'+summaryKeys().map((k,i)=>{
    const value=axisValue(e,k),values=group.map(t=>axisValue(t,k)).filter(n=>n!=null);
    return '<div tabindex="0"'+resultAttrs(e,k)+'><h3>'+icon(k)+metricLabel(k)+'</h3>'+
      '<strong>'+formatted(k,value)+'</strong><span> '+unit(k)+'</span>'+
      '<p>'+(value==null?'Unreported':'Rank <b>'+rank(values,value,higher(k))+'</b> of '+values.length)+' · Median '+formatted(k,median(values))+'</p></div>';
  }).join('')+'</div>';
}
function profileContext(e){
  const values=db.context[e.id]||{};
  const groups=Object.entries(db.contextFields).map(([group,definitions])=>{
    const rows=Object.entries(definitions);
    const published=rows.filter(([key])=>values[key]);
    const pending=rows.filter(([key])=>!values[key]);
    const star=group==='Popularity'?'<div class="context-entry"><dt>GitHub stars</dt><dd><b>'+
      icon('star')+e.stars.toLocaleString('en')+'</b><small>Repository · '+date+'</small></dd></div>':'';
    const known=published.map(([key,[unit,definition]])=>{
      const item=values[key];
      const value=unit==='USD'?item.value.toLocaleString('en',{style:'currency',currency:'USD',maximumFractionDigits:6}):
        item.value.toLocaleString('en',{maximumFractionDigits:4})+(unit==='count'?'':' '+unit);
      return '<div class="context-entry"><dt>'+esc(nice(key))+'</dt><dd><b>'+esc(value)+'</b><small>'+
        esc(definition)+' · '+esc(item.scope)+'</small><a class="text" href="'+esc(item.source)+'">'+
        esc(item.as_of)+' '+icon('external')+'</a></dd></div>';
    }).join('');
    const expandable=pending.length?'<details><summary>'+pending.length+' unreported fields</summary><dl>'+
      pending.map(([key,[unit,def]])=>'<div><dt>'+esc(nice(key))+' · '+esc(unit)+'</dt><dd>'+esc(def)+'</dd></div>').join('')+
      '</dl></details>':'';
    const missing=group==='Costs'?'No published pricing or operating costs.':'No published development study.';
    return '<section><h3>'+group+'</h3>'+(star||known?'<dl>'+star+known+'</dl>':'<p>'+missing+'</p>')+expandable+'</section>';
  }).join('');
  return '<section class="project-context"><h2>Project information</h2>'+
    '<p>These details are independent of the hardware Index. Unreported values are unknown.</p><div>'+groups+'</div></section>';
}
function pairDetails(e){
  if(cohort?.pilot)return '';
  if(!eligible(e))return '';
  const peers=rankAxis('index').filter(t=>t.id!==e.id).sort((a,b)=>a.name.localeCompare(b.name));
  if(!peers.length)return '';
  return '<details class="protocol"><summary>Paired comparisons · '+peers.length+'</summary>'+
    '<p>Each row shows '+esc(e.name)+' minus the named framework across '+cohort.study_size+
    ' matched blocks. Expand a row for category scores and 95% intervals. '+
    '<a class="text" href="'+guideLink('methodology','scoring')+'">How to read the results '+icon('arrow')+'</a></p>'+
    peers.map(other=>{
      const pair=cohort.pairs.find(p=>(p.a===e.id&&p.b===other.id)||(p.b===e.id&&p.a===other.id));
      const d=difference(e,other),first=pair.a===e.id;
      const categories=axes().map(k=>{
        const c=pair.categories[k];
        const [delta,lo,hi]=first?[c.delta,c.low,c.high]:[-c.delta,-c.high,-c.low];
        return '<div><dt>'+esc(metricLabel(k))+'</dt><dd><b>'+signed(delta)+' pts</b><small>95% interval '+signed(lo)+' to '+signed(hi)+'</small></dd></div>';
      }).join('');
      return '<details class="protocol peer-delta"><summary>'+esc(other.name)+' · '+signed(d.delta)+' pts · '+d.verdict+'</summary>'+
        '<dl class="extra-readings paired"><div><dt>Index</dt><dd><b>'+signed(d.delta)+' pts</b><small>95% interval '+intervalText(d)+'</small></dd></div>'+
        categories+'</dl><a class="text" href="'+profileURL(other)+'">View '+esc(other.name)+' profile '+icon('arrow')+'</a></details>';
    }).join('')+'</details>';
}
function evidenceDetails(r){
  if(cohort?.pilot||!r||!cohort.evidence)return '';
  const records=Object.entries(r.diagnostics);
  const rows=records.map(([key,value])=>{
    const field=db.hardware[key];
    return '<div><dt><a class="text" href="?page=metrics&amp;kind=diagnostics&amp;sheet='+sheet+
      '&amp;q='+encodeURIComponent(key)+'">'+esc(field.label)+'</a></dt><dd>'+esc(fmtMetric(key,value))+' '+esc(field.unit)+'</dd></div>';
  }).join('');
  return '<details class="protocol"><summary>Study evidence · '+cohort.study_size+' blocks</summary>'+
    '<p>'+esc(cohort.environment)+' · Reviewed by '+esc(cohort.reviewer)+'</p><p>'+(cohort.campaign?'Campaign':'Plan')+' SHA-256 <code>'+esc(cohort.campaign||cohort.plan)+'</code></p>'+
    '<a class="text" href="'+esc(cohort.evidence)+'">Review the evidence '+icon('external')+'</a></details>'+
    (rows?'<details class="protocol"><summary>Hardware diagnostics · '+records.length+'</summary>'+
      '<p>Additional measurements have no weight in the Index.</p><dl class="extra-readings">'+rows+'</dl></details>':'');
}
// Project background is independent of the build selected for the charts.
const projectBackground={
  astro: `<a href="https://astro.build/blog/introducing-astro/">Fred Schott and the Astro team</a> built Astro around a simple idea for content sites. An article can arrive as HTML even when the page also has an interactive search box. Astro calls these interactive regions <a href="https://docs.astro.build/en/concepts/islands/">islands</a>. Developers choose which components need JavaScript in the browser.`,
  krate: `The <a href="https://github.com/kratejs/krate">kratejs contributors</a> built Krate around a compiler that understands React-style TSX and Next.js-style pages. It generates HTML ahead of time by default. For interactive code, <a href="https://krate.js.org/docs/getting-started/">the compiler can turn state into signals</a> so a change updates the parts of the page that depend on it.`,
  'next-js': `The team at ZEIT, now Vercel, <a href="https://vercel.com/blog/next">introduced Next.js</a> to make server-rendered React apps easier to build. Its <a href="https://nextjs.org/docs/app">App Router</a> uses folders to define routes and shared layouts. A shop can render product details on the server and leave the cart controls to React in the browser.`,
  nuxt: `<a href="https://redmonk.com/blog/2025/07/10/rmc-daniel-roe-vercels-nuxtlabs-acquisition/">Sébastien and Alexandre Chopin</a> created Nuxt to give Vue developers a framework for building complete web apps. Nuxt uses the directory structure to make decisions that teams would otherwise configure themselves. For example, it can <a href="https://nuxt.com/docs/4.x/guide/concepts/auto-imports">find and import shared components</a> wherever a page uses them.`,
  'react-router': `<a href="https://remix.run/blog/rr-governance">Ryan Florence and Michael Jackson</a> created React Router around the relationship between a URL and the React components it displays. Teams can start with navigation alone. In <a href="https://reactrouter.com/start/modes">framework mode</a>, a route can also define how to load a product, handle a form and render the result.`,
  sveltekit: `<a href="https://svelte.dev/blog/whats-the-deal-with-sveltekit">Rich Harris and the Svelte team</a> built SvelteKit around Svelte’s component compiler. SvelteKit adds routing, data loading and server rendering, with <a href="https://svelte.dev/docs/kit/introduction">Vite handling development and builds</a>. A team can serve a finished HTML page on the first visit and let the browser handle later navigation.`,
  'vite-react': `This entry pairs <a href="https://vite.dev/team">Evan You’s Vite</a> with <a href="https://react.dev/community/acknowledgements">React, created by Jordan Walke</a>. Vite provides the development server and production build tools. React handles the interface. The benchmark supplies the app and its server code, so the server result depends on those implementation choices too.`
};
function projectIntro(e){
  const paragraph=projectBackground[e.id];
  return paragraph?'<p class="project-background">'+paragraph+'</p>':'';
}

function projectSummary(e){
  const facts=[['Stack',esc(e.stack)],['Repo language',display(e,'language')],['License',display(e,'license')],['Created',esc(e.created)]];
  const back=params.get('from')==='all'?'all':sheet;
  return '<div class="profile-nav"><a href="'+directoryURL(back)+'">'+icon('arrow')+' '+titles[back]+'</a>'+
    '<select id="jump" aria-label="Choose a different tool">'+members(sheet).sort((a,b)=>a.name.localeCompare(b.name)).map(t=>
      '<option value="'+profileURL(t)+'" '+(e===t?'selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></div>'+
    '<div class="identity"><div class="project-name">'+logo(e)+'<div><h1>'+esc(e.name)+'</h1>'+repoLink(e)+'</div></div>'+
    '<div class="repo-facts">'+facts.map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div></div>'+
    projectIntro(e)+'<nav class="workloads" aria-label="Workloads">'+e.tabs.map(k=>'<a href="'+profileURL(e,k)+'" '+(sheet===k?'aria-current="page"':'')+'>'+titles[k]+'</a>').join('')+'</nav>';
}
function profileResults(e){
  const r=entry(e),group=rankAxis('index');
  const status=cohort?esc(studyLabel(cohort))+(r?' · '+esc(r.version):'')+(cohort.evidence?' · <a href="'+esc(cohort.evidence)+'">Evidence '+icon('external')+'</a>':''):'No measured results published for this workload.';
  const config=Object.entries(r?.configuration||{}).map(([k,v])=>esc(nice(k))+' · '+esc(v)).join(' / ');
  const html='<div class="profile-status"><span>'+status+'</span>'+(config?'<p>'+config+'</p>':'')+'</div>';
  if(!r)return html+'<div class="score-strip unmeasured">'+headline.map(k=>
    '<div><h3>'+icon(k)+scoreNames[k]+'</h3><strong aria-label="Unmeasured">—</strong><p>'+chartSummary(k)+'</p></div>').join('')+'</div>';
  if(r.status&&r.status!=='measured')return html+'<p class="no-score">Ineligible · '+esc(nice(r.status))+' · '+r.measured+' of '+Object.keys(cohort.cells).length+' configurations measured'+
    (r.failed.length?' · '+esc(r.failed.join(', ')):'')+'</p>'+platformBreakdown(e);
  if(r.failed.length)return html+'<p class="no-score">Ineligible · '+esc(r.failed.join(', '))+'</p>'+
    breakdown(Object.entries({...r.axes,...r.metrics}).map(([k,v])=>[metricLabel(k),withUnit(k,v)]));
  return html+scoreStrip(e,group)+profileReading(e,group)+profileHistory(e)+platformBreakdown(e)+(cohort?.cells?'<p class="metadata">'+rawNote(cohort)+'</p>':'')+'<div class="profile-analysis"><div class="profile-grid">'+peerCharts(group,e)+
    measurements(group,e)+standings(e,'index')+'</div></div>';
}
function renderProfile(e){
  if(!e.tabs.includes(sheet))sheet=e.tabs[0];
  cohort=activeStudy(sheet,params.get('study'));
  document.title=e.name+' · '+titles[sheet]+' | Web Analysis';
  const main=document.querySelector('main'),footer=main.querySelector('footer');
  main.id='profile';
  main.innerHTML=projectSummary(e)+'<div id="scope-controls" hidden></div><h2 class="sr">Hardware results</h2>'+profileResults(e)+pairDetails(e)+evidenceDetails(entry(e))+profileContext(e)+
    '<details class="protocol"><summary>Scoring and test protocol</summary><strong>'+formula()+'</strong>'+
    '<p>'+esc(db.profiles[sheet].protocol)+'</p><a class="text" href="'+guideLink('methodology',sheet)+'">Full methodology '+icon('arrow')+'</a></details>'+
    '<p class="metadata">GitHub metadata as of '+date+'. Language, stars and license apply to the entire repository.</p>';
  main.append(footer);
  scopeControls(e);
  mobileChoice($('jump'),'Choose a tool');
  $('jump').onchange=event=>location.assign(event.target.value);
  if(main.querySelector('.profile-grid'))improveCharts(main.querySelector('.profile-grid'));
}

// Keep the units of each observation. Never treat a missing measurement as zero.
function pairs(){
  const [cold,warm]=speedKeys();
  return [...(usePilot?[[outputKey(),'loading'],['cpu','delivery'],['deployment','memory'],['responsiveness','memory']]:[]),[cold,'peak_rss_mib'],[cold,warm],['median_rss_mib','peak_rss_mib'],[outputKey(),'speed'],['cpu','io'],['output','memory'],[cold,'index'],['speed','memory']]
    .filter(pair=>pair.every(k=>members(sheet).filter(t=>eligible(t)).every(t=>axisValue(t,k)!=null)));
}
function scatter(group,focus,pairIndex){
  const [x,y]=pairs()[pairIndex];
  function scale(k){
    const values=group.map(t=>axisValue(t,k));
    const upper=scaleMax(k,values),step=upper/5;
    const lower=Math.max(0,Math.floor(Math.min(...values)/step-0.2)*step);
    return {pos:v=>100*(v-lower)/(upper-lower),ticks:Array.from({length:5},(_,i)=>short(lower+i*(upper-lower)/4))};
  }
  const sx=scale(x),sy=scale(y);
  const ticks=[0,25,50,75,100].map((n,i)=>
    '<div class="x-grid" style="left:'+n+'%"><span>'+sx.ticks[i]+'</span></div>'+
    '<div class="y-grid" style="bottom:'+n+'%"><span>'+sy.ticks[i]+'</span></div>').join('');
  const points=group.map(t=>{
    const a=axisValue(t,x),b=axisValue(t,y),left=sx.pos(a);
    const info=esc(t.name)+' · '+metricLabel(x)+' '+withUnit(x,a)+' · '+metricLabel(y)+' '+withUnit(y,b);
    return '<a'+resultAttrs(t,x)+' data-second="'+y+'" class="point'+(t===focus?' target':'')+'" href="'+profileURL(t)+'" aria-label="'+info+
      '" style="left:'+left+'%;bottom:'+sy.pos(b)+'%;--color:'+paint(t)+'">'+logo(t)+
      '<span class="point-tip" style="--shift:'+(left>65?'-90%':left<35?'-10%':'-50%')+'">'+info+'</span></a>';
  }).join('');
  const label=k=>metricLabel(k)+' ('+unit(k)+')';
  return '<div class="scatter" role="group" aria-label="'+label(x)+' versus '+label(y)+'">'+
    '<span class="x-axis">'+label(x)+'</span><span class="y-axis">'+label(y)+'</span>'+ticks+points+'</div>';
}
function spread(group,focus){
  return summaryKeys().map(k=>{
    const rows=group.filter(t=>axisValue(t,k)!=null);
    const values=rows.map(t=>axisValue(t,k)),mid=median(values),max=scaleMax(k,values);
    const v=focus?axisValue(focus,k):null;
    const legend=(focus?'<b>'+withUnit(k,v)+'</b> · ':'')+'Median '+withUnit(k,mid);
    return '<div class="spread"><div><strong>'+metricLabel(k)+'</strong><span>'+legend+'</span></div>'+
      '<div class="strip">'+values.map((n,i)=>{
        const pct=100*n/max;
        const label=esc(rows[i].name)+' · '+withUnit(k,n);
        return '<a'+resultAttrs(rows[i],k)+' href="'+profileURL(rows[i])+'" aria-label="'+metricLabel(k)+' · '+label+'" style="left:'+pct+'%;--color:'+paint(rows[i])+'"><span class="point-tip" style="--shift:'+(pct>65?'-90%':pct<35?'-10%':'-50%')+'">'+label+'</span></a>';
      }).join('')+'<em style="left:'+100*mid/max+'%"></em>'+(v!=null?'<b style="left:'+100*v/max+'%"></b>':'')+'</div>'+
      '<div class="ticks"><span>0</span><span>'+withUnit(k,max)+'</span></div></div>';
  }).join('');
}
function peerCharts(group,focus=null){
  return '<section class="peer-card"><div class="peer-head"><h3>Performance trade-offs</h3></div>'+
    '<select id="pair" aria-label="Choose chart axes">'+pairs().map(([x,y],i)=>'<option value="'+i+'">'+metricLabel(x)+' vs. '+metricLabel(y)+'</option>').join('')+'</select>'+
    (focus?'<span class="active-key">'+esc(focus.name)+'</span>':'')+
    '<div id="scatter-area">'+scatter(group,focus,0)+'</div></section>'+
    '<section class="peer-card"><div class="peer-head"><h3>Peer distribution</h3></div>'+
    '<div class="dot-key">'+(focus?'<strong>'+esc(focus.name)+'</strong>':'')+'<span>'+group.length+' tools</span><span>Median</span></div>'+
    spread(group,focus)+'</section>';
}
function measurements(group,e){
  const rows=metricKeys().map(k=>{
    const v=axisValue(e,k);
    if(v==null)return '';
    const values=group.map(t=>axisValue(t,k)).filter(n=>n!=null),mid=median(values);
    const position=n=>100*n/Math.max(.001,...values);
    return '<div class="measurement" tabindex="0"'+resultAttrs(e,k)+'><div><strong>'+metricLabel(k)+'</strong><b>'+withUnit(k,v)+'</b></div>'+
      '<div class="difference" aria-hidden="true"><i style="left:'+position(Math.min(v,mid))+'%;width:'+position(Math.abs(v-mid))+'%"></i>'+
      '<em style="left:'+position(mid)+'%"></em><b style="left:'+position(v)+'%"></b></div>'+
      '<div>Rank '+rank(values,v,higher(k))+' of '+values.length+' · '+direction(k)+'<span>Median '+withUnit(k,mid)+'</span></div></div>';
  });
  return '<section class="peer-card"><div class="peer-head"><h3>Workload metrics</h3></div>'+
    '<div class="dot-key"><strong>'+esc(e.name)+'</strong><span>Median</span></div>'+rows.join('')+'</section>';
}
function standings(e,k){
  const sorted=rankAxis(k),values=sorted.map(t=>axisValue(t,k)),max=scaleMax(k,values),min=Math.min(0,...values);
  const options=['index',...axes(),...metricKeys()].filter(key=>axisValue(e,key)!=null);
  return '<section class="peer-card" id="standings"><div class="peer-head"><h3>Rankings</h3></div>'+
    '<select id="rank-by" aria-label="Rank tools by">'+options.map(key=>'<option value="'+key+'" '+(k===key?'selected':'')+'>'+metricLabel(key)+' ('+unit(key)+')</option>').join('')+'</select>'+
    '<span class="rank-order">'+direction(k)+'</span>'+
    '<div class="standings-list" tabindex="0" role="region" aria-label="All '+metricLabel(k)+' rankings">'+
    sorted.map((t,i)=>'<a'+resultAttrs(t,k)+' href="'+profileURL(t)+'" '+(t===e?'aria-current="page"':'')+'><small>'+rank(values,values[i],higher(k))+'</small>'+logo(t)+
      '<span>'+esc(t.name)+'</span><i '+barStyle(t,null,100*(values[i]-min)/(max-min))+'></i><b>'+formatted(k,values[i])+'</b></a>').join('')+'</div></section>';
}
function revealActive(){
  const active=document.querySelector('.standings-list [aria-current]');
  if(active)active.parentElement.scrollTop=active.offsetTop-active.parentElement.clientHeight/2+active.offsetHeight/2;
}
document.addEventListener('change',event=>{
  if(event.target.id==='pair')$('scatter-area').innerHTML=scatter(rankAxis('index'),tool,Number(event.target.value));
  if(event.target.id==='rank-by'){
    $('standings').outerHTML=standings(tool,event.target.value);
    $('standings').querySelector('.peer-head').insertAdjacentHTML('afterend','<p class="caption">Identical readings share a rank. Only eligible tools with results are listed.</p>');
    buildContents(document.querySelector('.profile-grid'),'section');
    const trigger=mobileChoice($('rank-by'),'Rank tools by');
    (trigger.offsetWidth?trigger:$('rank-by')).focus({preventScroll:true});
    revealActive();
  }
});
if(currentPage==='evidence')renderEvidence();
else if(currentPage==='news')renderNews();
else if(isGuide)renderGuide();
else if(tool){
  if(!tool.tabs.includes(sheet))sheet=tool.tabs[0];
  loadDay(sheet,params.get('study'),()=>{renderProfile(tool);revealActive()});
}else{
  loadDay(sheet,params.get('study'),startDirectory);
}

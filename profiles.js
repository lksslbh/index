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
function profileStats(e){
  const stats=projectStats.projects[e.id];
  if(stats?.repo!==e.repo)return null;
  const {start,end,previousStart,previousEnd,captured}=projectStats;
  return {...stats,start,end,previousStart,previousEnd,captured};
}
function statsHeader(stats){
  if(!stats)return '';
  const compact=new Intl.NumberFormat('en-US',{notation:'compact',maximumSignificantDigits:3});
  const fact=(label,symbol,value,scope)=>{
    const full=scope+' · '+value.toLocaleString('en-US')+' '+label;
    const rounded=compact.format(value);
    return '<a class="profile-stat" href="#popularity" title="'+esc(full)+'" aria-label="'+esc(full)+'. See sources">'+
      '<small>'+esc(label)+'</small><strong>'+icon(symbol)+(value>=1000?'≈ ':'')+rounded+'</strong></a>';
  };
  return fact('GitHub stars','star',stats.stars,stats.repo+' · '+stats.captured)+
    fact('npm downloads · 30d','download',stats.downloads,stats.package+' · '+stats.start+' – '+stats.end);
}
function popularityInfo(e,stats){
  const {start,end,previousStart,previousEnd,captured}=stats;
  const day=(iso,year=true)=>new Date(iso+'T00:00:00Z').toLocaleDateString('en-GB',{
    day:'numeric',month:'short',year:year?'numeric':undefined,timeZone:'UTC'
  });
  const pkg=encodeURIComponent(stats.package).replace('%40','@');
  const github='https://github.com/'+stats.repo;
  const npm=(from,to)=>'https://api.npmjs.org/downloads/point/'+from+':'+to+'/'+pkg;
  const row=(name,value,url,source)=>'<div class="context-entry"><dt>'+name+'</dt><dd><b>'+
    value.toLocaleString('en-US')+'</b><a class="text" href="'+esc(url)+'">'+esc(source)+' '+icon('external')+'</a></dd></div>';
  const change=stats.previous?(stats.downloads/stats.previous-1)*100:null;
  const trend=change==null?'':(change>=0?'+':'')+change.toFixed(1)+'% from <a class="text" href="'+
    esc(npm(previousStart,previousEnd))+'">'+stats.previous.toLocaleString('en-US')+' in the prior 30 days</a>. ';
  const scope=e.id==='vite-react'?'Vite includes projects using other UI libraries. ':e.id==='react-router'?
    'The package also serves apps using only the router. ':'';
  return '<div id="popularity-info"><p><b>Reported</b> · '+esc(stats.repo)+' on '+day(captured)+'</p><dl>'+
    row('GitHub stars',stats.stars,github+'/stargazers','GitHub')+
    row('Forks',stats.forks,github+'/forks','GitHub')+
    row('npm downloads',stats.downloads,npm(start,end),stats.package+' · '+day(start,false)+' – '+day(end))+
    row('Stable releases',stats.releases,'https://registry.npmjs.org/'+pkg,'npm · year to '+day(projectStats.end))+
    '</dl>'+dailyChart(stats)+'<p>'+trend+scope+'Repeat downloads count, so we can’t infer unique users. Releases count published x.y.z versions of '+esc(stats.package)+'.</p></div>';
}
function transferEstimate(e){
  const metrics=entry(e)?.metrics;
  const kib=cohort?.pilot?metrics?.transfer_kib:metrics?.total_transfer_kib;
  if(!eligible(e)||!Number.isFinite(kib)||kib<0)return '<p>No eligible transfer measurement for this selection.</p>';
  const gib=kib*1000/(1024*1024),usd=gib*0.01;
  const scope=cohort?.pilot?'cold journey':'first catalogue visit';
  return '<p><b>Estimated</b> · Outbound traffic only</p><strong class="context-number">≈ $'+
    usd.toFixed(4)+' per 1,000 visits</strong><p><b>Measured</b> · '+kib.toLocaleString('en-US',{maximumFractionDigits:1})+
    ' KiB per '+scope+' in the selected benchmark.</p><p><b>Assumed</b> · 1,000 identical visits transfer '+
    gib.toFixed(3)+' GiB, all billed at <a class="text" href="https://docs.digitalocean.com/products/spaces/details/pricing/">'+
    'DigitalOcean Spaces’ $0.01/GiB</a> overage rate.</p><p>Within the included allowance this traffic could cost $0 extra. Base fees, storage and compute are excluded.</p>';
}
function developerEvidence(stats){
  return '<p><b>Observed</b> · Benchmark app only</p><strong class="context-number">'+stats.direct.length+
    ' direct dependencies</strong><p>The <a class="text" href="benchmarks/Install-evidence.zip" download>npm lockfile (ZIP)</a> lists '+
    stats.locked+' package paths, including indirect dependencies. Optional packages may never be installed.</p>'+
    '<p>We verified <a class="text" href="benchmarks/Install-checks.html">one clean install</a> with scripts disabled and ran '+
    '<a class="text" href="benchmarks/Implementation-checks.html">'+stats.checks+' browser checks</a> across six apps. These tests can’t tell us how quickly a developer could build the same apps.</p>';
}
function profileContext(e){
  const values=db.context[e.id]||{},stats=profileStats(e);
  const groups=Object.entries(db.contextFields).map(([group,definitions])=>{
    const popularity=group==='Popularity';
    const covered=popularity&&stats?['downloads','forks','releases']:[];
    const rows=Object.entries(definitions).filter(([key])=>!covered.includes(key));
    const published=rows.filter(([key])=>values[key]);
    const pending=rows.filter(([key])=>!values[key]);
    const insight=popularity&&stats?popularityInfo(e,stats):group==='Costs'?transferEstimate(e):
      group==='Developer experience'&&stats?developerEvidence(stats):'';
    const known=published.map(([key,[unit,definition]])=>{
      const item=values[key];
      const value=unit==='USD'?item.value.toLocaleString('en',{style:'currency',currency:'USD',maximumFractionDigits:6}):
        item.value.toLocaleString('en',{maximumFractionDigits:4})+(unit==='count'?'':' '+unit);
      return '<div class="context-entry"><dt>'+esc(nice(key))+'</dt><dd><b>'+esc(value)+'</b><small>'+
        esc(definition)+' · '+esc(item.scope)+'</small><a class="text" href="'+esc(item.source)+'">'+
        esc(item.as_of)+' '+icon('external')+'</a></dd></div>';
    }).join('');
    const expandable=pending.length?'<details><summary>'+pending.length+' unreported field'+(pending.length===1?'':'s')+'</summary><dl>'+
      pending.map(([key,[unit,def]])=>'<div><dt>'+esc(nice(key))+' · '+esc(unit)+'</dt><dd>'+esc(def)+'</dd></div>').join('')+
      '</dl></details>':'';
    return '<section'+(popularity?' id="popularity"':'')+'><h3>'+group+'</h3>'+insight+(known?'<dl>'+known+'</dl>':'')+expandable+'</section>';
  }).join('');
  return '<section class="project-context"><h2>Project information</h2>'+
    '<p>These figures do not affect the Index. Unreported fields remain unknown.</p><div>'+groups+'</div></section>';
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

function repositoryFacts(e,stats){
  const repo=stats?{...e,language:stats.language,license:stats.license,created:stats.created}:e;
  const facts=[['Stack',esc(e.stack)],['Repo language',display(repo,'language')],['License',display(repo,'license')],['Created',esc(repo.created)]];
  return statsHeader(stats)+facts.map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('');
}
function trackerBar(stats){
  if(!stats)return '';
  return '<div class="tracker"><div class="tracker-line">'+
    '<span id="release-info"></span><span id="push-info"></span>'+
    '<button type="button" id="source-status" aria-expanded="false" aria-controls="source-times">'+
    '<span role="status">Checking sources…</span></button>'+
    '<button type="button" class="text" id="tracker-refresh">Refresh</button></div>'+
    '<div id="source-times" hidden><ul></ul><span>While this page is visible, GitHub is checked every 15 minutes and npm hourly. Download counts cover the last 30 reported UTC days. The annual release count is a fixed snapshot.</span></div></div>';
}
function dailyChart(stats){
  const max=Math.max(1,...stats.daily);
  return '<div class="daily-chart"><div><span>Daily downloads</span><output for="daily-day"></output></div>'+
    '<div class="daily-bars">'+stats.daily.map(n=>'<i aria-hidden="true" style="height:'+(100*n/max)+'%"></i>').join('')+
    '<input type="range" min="0" max="29" value="29" id="daily-day" aria-label="Daily npm downloads"></div></div>';
}
function enableDailyChart(stats,index=29){
  const slider=$('daily-day'),bars=slider.parentNode.children,output=slider.parentNode.previousElementSibling.querySelector('output');
  function select(i){
    slider.value=i;
    const day=new Date(Date.parse(stats.start)+i*86400000).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
    const label=day+' · '+stats.daily[i].toLocaleString('en-US');
    output.textContent=label;
    slider.setAttribute('aria-valuetext',label+' downloads');
    for(let j=0;j<30;j++)bars[j].classList.toggle('selected',i===j);
  }
  slider.oninput=()=>select(slider.valueAsNumber);
  slider.onpointermove=event=>{
    if(event.pointerType==='mouse'&&!event.buttons)select(Math.max(0,Math.min(29,Math.floor(event.offsetX*30/slider.clientWidth))));
  };
  select(index);
}
function trackProfile(e){
  const base=profileStats(e);
  if(!base)return;
  const status=$('source-status'),times=$('source-times'),button=$('tracker-refresh');
  status.onclick=()=>{
    times.hidden=!times.hidden;
    status.setAttribute('aria-expanded',String(!times.hidden));
  };
  const stamp=at=>new Date(at).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
  const latest=$('release-info'),push=$('push-info');
  let last,cooldown=false,busy=true;
  const refresh=projectTracker.watch(base,(stats,feeds)=>{
    busy=feeds.some(feed=>feed.busy);
    const failures=feeds.filter(feed=>feed.error);
    const saved=feeds.some(feed=>!feed.at);
    button.disabled=busy||cooldown;
    const state=busy?'Checking…':failures.length||saved?
      (failures.length===3?'Saved data':'Some saved data'):'Checked '+new Date(Math.max(...feeds.map(f=>f.at))).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
    status.dataset.state=busy?'checking':failures.length||saved?'saved':'current';
    status.firstChild.textContent=state;
    times.querySelector('ul').innerHTML=feeds.map(f=>'<li><b>'+esc(f.label)+'</b> · '+
      (f.busy?'Checking… · ':f.error?esc(f.error)+' · ':'')+(f.at?'Checked '+stamp(f.at):'Snapshot '+projectStats.captured)+'</li>').join('');
    const signature=JSON.stringify(stats);
    if(signature===last)return;
    last=signature;
    const facts=document.querySelector('.repo-facts'),info=$('popularity-info');
    const active=document.activeElement,focusIndex=Array.from(facts.querySelectorAll('a')).indexOf(active);
    const selected=$('daily-day').valueAsNumber;
    const infoIndex=Array.from(info.querySelectorAll('a,input')).indexOf(active);
    facts.innerHTML=repositoryFacts(e,stats);
    info.innerHTML=popularityInfo(e,stats);
    enableDailyChart(stats,selected);
    if(focusIndex>=0)facts.querySelectorAll('a')[focusIndex]?.focus({preventScroll:true});
    if(infoIndex>=0)info.querySelectorAll('a,input')[infoIndex]?.focus({preventScroll:true});
    latest.innerHTML='Latest on npm <a class="text" href="https://www.npmjs.com/package/'+esc(stats.package)+'">'+
      esc(stats.package)+' '+esc(stats.version)+' '+icon('external')+'</a>';
    push.textContent=stats.archived?'Repository archived':stats.pushed?'Last push '+new Date(stats.pushed).toLocaleDateString('en-GB',{dateStyle:'medium',timeZone:'UTC'}):'';
  });
  button.onclick=()=>{
    cooldown=true;
    button.disabled=true;
    refresh();
    setTimeout(()=>{cooldown=false;button.disabled=busy},10000);
  };
}
function projectSummary(e){
  const stats=profileStats(e);
  const back=params.get('from')==='all'?'all':sheet;
  return '<div class="profile-nav"><a href="'+directoryURL(back)+'">'+icon('arrow')+' '+titles[back]+'</a>'+
    '<select id="jump" aria-label="Choose a different tool">'+members(sheet).sort((a,b)=>a.name.localeCompare(b.name)).map(t=>
      '<option value="'+profileURL(t)+'" '+(e===t?'selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></div>'+
    '<div class="identity"><div class="project-name">'+logo(e)+'<div><h1>'+esc(e.name)+'</h1>'+repoLink(e)+'</div></div>'+
    '<div class="repo-facts">'+repositoryFacts(e,stats)+'</div></div>'+trackerBar(stats)+
    (e.id==='vite-react'?'<p class="stats-scope">Stars and downloads cover Vite alone. Usage of Vite with React is unknown.</p>':'')+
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
    '<p class="metadata">GitHub and npm updates are independent of the recorded benchmark versions and scores.</p>';
  main.append(footer);
  trackProfile(e);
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

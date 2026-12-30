'use strict';
const dataRoot='https://github.com/kratejs/index/blob/main/';
const overviewLabels=['Performance','Features & Compatibility','Code Quality'];
const evidenceId=(quality,key)=>(quality?'practice-':'host-')+key.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const overviewAnchors=['performance','features','quality'];
const showPoints=v=>v==null?'—':v.toFixed(1);
const proofLink=(path,name)=>'<a class="text" href="'+esc(dataRoot+path)+'">'+esc(name)+' '+icon('external')+'</a>';
const numberLabel=n=>n.toLocaleString('en-US');
const localPreview=['127.0.0.1','localhost','[::1]'].includes(location.hostname);
const qualityIntro='Six equally weighted measures of code structure. Open a component to see the source, coverage and repository checks.';
const breadthIntro='Verified coverage only. Features and environments each contribute up to 50 points. Unknowns may work.';
const qualityAxes={
  branching:['Branching','Up to 10 paths per routine','Review which combinations of decisions need tests.'],
  nesting:['Nesting','Up to 3 levels','Follow the deepest condition to see which assumptions reach it.'],
  length:['Routine length','Up to 50 lines','Look for separate responsibilities inside longer routines.'],
  parameters:['Parameters','Up to 4 parameters','Check whether callers can easily mix up similar arguments.'],
  fileSize:['File size','Up to 400 lines','Check whether unrelated routines have accumulated in the same file.'],
  duplication:['Distinct code','Share outside exact duplicates','Check whether identical routines need to change together.']
};
const kinds=['built-in','official extension','third party','unsupported'];
const kindNames=['Built-in','Official extension','Third party','Unsupported'];
const kindLabel=k=>kindNames[kinds.indexOf(k)]||'Provider unknown';
function comparisonIntro(){
  return (localPreview?'Preview · Only performance uses sample values. ':'Performance pending. ')+upcomingTests[sheet][1];
}
function comparisonSpecs(){
  const group=breadthData.groups[sheet],row=e=>group.records[e.id];
  const spec=(label,note,read,unit='',extra={})=>({label,note,read,unit,...extra});
  const planned={
    tooling:['Clean build','Incremental edit','Output size'],
    server:['Request latency','Throughput','CPU per request'],
    engine:['First result','Warm execution','Sustained speed'],
    runtime:['Launch','Job latency','CPU time'],
    native:['Launch','Input delay','Frame pacing']
  };
  const preview=!!planned[sheet]&&localPreview;
  const pending=preview?'Preview only · sample values':'Awaiting a comparable study';
  const main=[
    spec(overviewLabels[0],cohort?(cohort.pilot?'Logarithmic score · 100 at reference':'Measured study'):pending,
      e=>eligible(e)?entry(e).index:null,'',{sample:preview,slot:0}),
    spec(overviewLabels[1],'Verified checklist coverage',e=>row(e).verifiedPoints),
    spec(overviewLabels[2],'Six structure checks',e=>qualityReadings[e.id]?.result.score)
  ];
  const performance=cohort?axes().map(k=>spec(metricLabel(k),explain[k],e=>eligible(e)?axisValue(e,k):null)):
    ['Speed','Memory',...(planned[sheet]||[])].map((label,i)=>spec(label,pending,()=>null,'',{sample:preview,slot:i+1}));
  const features=[
    spec('Features',group.features.length+' checks',e=>row(e).verifiedPoints==null?null:100*row(e).verified.length/group.features.length,'%'),
    spec('Compatibility',group.platforms.length+' environments',e=>row(e).verifiedPoints==null?null:100*row(e).platforms.length/group.platforms.length,'%'),
    ...kinds.map(k=>spec(kindLabel(k),k==='unsupported'?'Explicit exclusions in the cited configuration':'Share of the checklist with this provider',e=>{
      const providers=Object.values(row(e).providers);
      return providers.length?100*providers.filter(p=>p.kind===k).length/group.features.length:null;
    },'%'))];
  const quality=Object.entries(qualityAxes).map(([k,[label,note]])=>spec(label,note,e=>{
    const result=qualityReadings[e.id]?.result;
    return result?.score==null?null:result.axes[k];
  }));
  quality.push(spec('Files parsed','Eligible source files',e=>{
    const f=qualityReadings[e.id]?.files;
    return f?.eligible?100*f.parsed/f.eligible:null;
  },'%'));
  return [...main,...performance.map(s=>({...s,group:'performance'})),...features.map(s=>({...s,group:'features'})),...quality.map(s=>({...s,group:'quality'})),
    ...(cohort?metricKeys().map(k=>spec(metricLabel(k),explain[k],e=>eligible(e)?axisValue(e,k):null,unit(k),{raw:k})):[])];
}
// All placeholder values stay in the renderer. They cannot be ranked or exported.
function comparisonRows(list,spec,i,key=sheet){
  const rows=list.map(e=>({e,value:spec.read(e)}));
  rows.sort((a,b)=>(a.value==null)-(b.value==null)||b.value-a.value||a.e.name.localeCompare(b.e.name));
  return rows.map(({e,value})=>{
    const sample=spec.sample;
    const height=comparisonValue(e,spec,i)??0;
    const label=sample?String(height):value==null?'—':(spec.unit&&Number.isInteger(value)?String(value):showPoints(value))+spec.unit;
    const desc=e.name+' · '+spec.label+' · '+(sample?'Preview placeholder '+label:value==null?'No score':label);
    const href=profileURL(e,key)+'#'+(overviewAnchors[i]||spec.group);
    return {e,href,height,label,desc:esc(desc),sample};
  });
}
function comparisonCharts(list){
  return comparisonSpecs().slice(0,3).map((spec,i)=>{
    const rows=comparisonRows(list,spec,i);
    const max=i===0&&cohort?scaleMax('index',rows.map(r=>r.height)):100;
    const bars=rows.map(({e,href,height,label,desc})=>
      '<a href="'+href+'" class="bar-item" data-project="'+e.id+'" data-description="'+desc+'" aria-label="'+desc+'" style="--value:'+(100*height/max)+'%">'+
      '<span class="stick" '+barStyle(e)+'>'+(height>0&&db.icons.includes(e.icon)?'<img class="bar-mark" src="'+markURL(e.icon)+'" alt="">':'')+
      '<strong>'+label+'</strong></span><span class="bar-caption">'+logo(e)+'<span>'+barName(e)+'</span></span></a>').join('');
    const rules=[100,75,50,25,0].map(n=>'<div class="rule" style="bottom:'+n+'%"><span>'+short(n*max/100)+'</span></div>').join('');
    return '<section class="chart overview-chart" aria-label="'+esc(spec.label)+'"><div class="chart-top"><h2>'+icon(['index','bars','quality'][i])+esc(spec.label)+'</h2>'+
      (i===0&&cohort?'<button class="export-chart" data-export="index" aria-label="Share or download Performance">'+icon('download')+'</button>':'')+
      '<button class="zoom" data-compare-axis="'+i+'" aria-label="Expand '+esc(spec.label)+'">'+icon('enlarge')+'</button></div>'+
      '<p class="chart-note">'+esc(spec.note)+'<span>0–'+max+spec.unit+'</span></p>'+
      '<div class="plot-window" tabindex="0"><div class="plot" style="min-width:'+rows.length*52+'px"><div class="grid" aria-hidden="true">'+rules+
      '</div><div class="sticks" style="--slots:'+rows.length+'">'+bars+'</div></div></div></section>';
  }).join('');
}
function comparisonCard(list,spec,i,key=sheet,title=spec.label){
  const values=comparisonRows(list,spec,i,key);
  const ceiling=Math.max(100,...values.map(r=>r.height));
  const rows=values.map(({e,href,height,label,desc})=>
    '<a class="metric-row" href="'+href+'" aria-label="'+desc+'"><span class="metric-name">'+logo(e)+'<span>'+barName(e)+'</span></span>'+
    '<span class="track">'+toolBar(e,100*height/ceiling)+'</span><b>'+label+'</b></a>').join('');
  return '<section class="metric-card"><div class="metric-head"><h3>'+esc(title)+'</h3></div><p>'+esc(spec.note)+'</p><div class="metric-list">'+rows+'</div></section>';
}
function comparisonDetails(list){
  const specs=comparisonSpecs();
  const cards=group=>specs.map((s,i)=>s.group===group?comparisonCard(list,s,i):'').join('');
  const section=(id,title,description)=>'<section class="analysis-heading" id="analysis-'+id+'"><h3>'+esc(title)+'</h3><p>'+esc(description)+'</p></section>';
  return comparisonPanels(list)+
    section('performance',overviewLabels[0],cohort?decisionNotes[sheet]:specs[0].note+' · '+decisionNotes[sheet])+
    (cohort?performanceCards():comparisonCard(list,specs[0],0,sheet,"Performance scores")+cards('performance'))+
    section('features',overviewLabels[1],breadthIntro)+scoreComposition(list,specs,1)+providerBreakdown(list)+evidenceGrid(list,false)+cards('features')+
    section('quality',overviewLabels[2],qualityIntro)+scoreComposition(list,specs,2)+evidenceGrid(list,true)+cards('quality');
}
function expandComparison(btn){
  const i=Number(btn.dataset.compareAxis),spec=comparisonSpecs()[i];
  modal(spec.label,comparisonCard(comparisonGroup(),spec,i));
}
const outLink=(url,label)=>'<a class="text" href="'+esc(url)+'">'+esc(label)+' '+icon('external')+'</a>';
function experiencePanel(e,setup){
  const feedback=experienceData[e.id],workflow=workflowNotes[e.id];
  return '<div class="feedback">'+(feedback.rating?'<strong>'+esc(feedback.rating)+'</strong>':'')+
    '<p class="workflow-note">'+esc(workflow.text)+' '+outLink(workflow.url,workflow.label)+'</p>'+
    '<p>'+esc(feedback.summary)+'</p><details><summary>'+(setup?'Sources and setup checks':'Sources and context')+'</summary>'+
    (feedback.scope?'<p>'+esc(feedback.scope)+'</p>':'')+
    '<div class="links">'+feedback.sources.map(s=>outLink(s.url,s.title)).join(' · ')+'</div>'+
    '<p class="caption">Individual reports may describe older versions. Feedback carries no index weight.</p>'+setup+'</details></div>';
}
function evidenceBar(label,value,caption){
  return '<div class="metric-row"><span class="metric-name">'+esc(label)+'</span><span class="track">'+
    (value==null?'':metricBar(parts.speed,value))+'</span><b>'+esc(caption)+'</b></div>';
}
function qualityPanel(e){
  const q=qualityReadings[e.id];
  if(!q)return '<section id="quality" class="chapter index-detail"><h2>Code quality · Unassessed</h2></section>';
  const {files,source,result,example,practices}=q;
  const base='https://github.com/'+source.repo+'/blob/'+source.revision+'/';
  const url=path=>base+path.split('/').map(encodeURIComponent).join('/');
  const scope=source.paths.map(p=>p==='.'?'Repository root':p).join(', ');
  const qualified=result.score!=null;
  const chart=Object.entries(qualityAxes).map(([k,[label]])=>evidenceBar(label,result.axes[k],showPoints(result.axes[k]))).join('');
  const note=example?'<p>'+esc(qualityAxes[example.axis][0])+' accounts for the largest deduction. '+esc(qualityAxes[example.axis][2])+
    ' Start with '+outLink(url(example.path)+'#L'+example.start,example.path.split('/').pop()+' line '+example.start)+
    ' ('+esc(qualityAxes[example.axis][0].toLowerCase())+' · '+example.value+').</p>':'';
  return '<section id="quality" class="chapter index-detail"><h2>Code Quality · '+(qualified?showPoints(result.score)+' / 100':'Insufficient coverage')+'</h2>'+
    '<p><b>'+esc(scope)+'</b> · '+numberLabel(files.parsed)+' of '+numberLabel(files.eligible)+' eligible files parsed · '+numberLabel(result.routines)+' routines</p>'+
    (qualified?chart+note:'<p>'+esc(result.reasons.join(' · '))+'. A parsing failure does not establish a defect.</p>')+
    '<p>These checks describe structure in one component. They cannot establish correctness or security.</p>'+
    '<div class="links">'+outLink('https://github.com/'+source.repo+'/tree/'+source.revision,'Source '+source.revision.slice(0,7))+
    proofLink('results/quality/structure-0.5/'+e.id+'.json','Scan record')+proofLink('automation/quality/README.md','Method')+'</div>'+
    '<h3 id="repository-checks">Repository checklist</h3><p>File names indicate where to look. The scan does not grade their contents. These checks carry no points.</p>'+
    '<ul class="checks practices">'+reviewPractices.map(name=>'<li id="'+evidenceId(true,name)+'"><b>'+esc(name)+'</b> '+(practices[name]?outLink(url(practices[name]),practices[name]):'Not detected')+'</li>').join('')+'</ul></section>';
}
function breadthPanel(e){
  const g=breadthData.groups[sheet],r=g.records[e.id];
  const hosts=Object.entries(r.observations);
  const environments=g.platforms.map(key=>{
    const obs=r.observations[key],complete=r.platforms.includes(key);
    const partial=r.partial[key];
    const count=obs?obs.passed.length+Object.keys(obs.failures).length:6;
    const status=complete?'Complete':partial!=null?partial+' / '+count+' passed':'Not tested';
    const errors=obs?Object.entries(obs.failures).map(([test,outcomes])=>test+' ('+outcomes.join(', ')+')'):[];
    return '<li id="'+evidenceId(false,key)+'"><b>'+esc(key)+'</b> '+(obs?proofLink(obs.evidence,status+' · '+obs.version):esc(status))+
      (errors.length?'<small>'+esc(errors.join(' · '))+'</small>':'')+'</li>';
  }).join('');
  const checklist=g.features.map(name=>{
    const p=r.providers[name],verified=r.verified.includes(name);
    const i=r.baseline.indexOf(name);
    const evidence=i<0?hosts.find(([,o])=>o.passed.includes(name))?.[1].evidence:r.evidence[i]||r.evidence[0];
    const failed=hosts.filter(([,o])=>Object.hasOwn(o.failures,name));
    const observed=verified&&evidence?proofLink(evidence,'Passed'):failed.length?proofLink(failed[0][1].evidence,'Inconclusive'):'Not tested';
    const provider=p?outLink(p.url,kindLabel(p.kind))+'<small>'+esc(p.scope)+' · '+esc(p.evidence)+'</small>':'Provider unknown';
    return '<li data-provider="'+esc(p?.kind||'unknown')+'" data-passed="'+verified+'"><b>'+esc(name)+'</b><span>'+provider+'</span><span>'+observed+'</span></li>';
  }).join('');
  return '<section id="features" class="chapter index-detail"><h2>Features &amp; Compatibility · '+(r.verifiedPoints==null?'Unassessed':showPoints(r.verifiedPoints)+' / 100 verified')+'</h2>'+
    '<p>'+breadthIntro+'</p>'+evidenceBar('Features',100*r.verified.length/g.features.length,r.verified.length+' / '+g.features.length)+
    evidenceBar('Environments',100*r.platforms.length/g.platforms.length,r.platforms.length+' / '+g.platforms.length)+
    '<div class="links">'+proofLink('results/checklist.json','Checklist')+proofLink('automation/capabilities/README.md','Scoring rules')+
    '<a class="text" href="?page=evidence#diagnostics">Test evidence '+icon('arrow')+'</a></div>'+
    '<h3>Feature checklist</h3><p>A working test may include custom code. Each provider link identifies one implementation. Unsupported applies only to the cited configuration.</p>'+
    '<div class="check-finder"><input id="find-check" type="search" aria-label="Find a feature" placeholder="Find a feature">'+
    '<select id="provider" aria-label="Filter by provider"><option value="">All providers</option>'+[...kinds,'unknown'].map(k=>'<option value="'+k+'">'+kindLabel(k)+'</option>').join('')+'</select>'+
    '<label><input type="checkbox" id="passed"> Passed only</label><span role="status" id="match-count"></span></div>'+
    '<ul class="checks" id="feature-list">'+checklist+'</ul><h3 id="environments">Compatibility</h3>'+
    '<p>'+(sheet==='web'?'Each environment needs all six small Standard apps. ':'')+'An error is specific to the tested build and host. It cannot establish that a feature is unsupported.</p>'+
    '<ul class="checks hosts">'+environments+'</ul></section>';
}
function bindChecklist(){
  const items=[...$('feature-list').children];
  function filter(){
    let count=0;
    for(const li of items){
      li.hidden=($('provider').value!==''&&li.dataset.provider!==$('provider').value)||
        ($('passed').checked&&li.dataset.passed!=='true')||!li.textContent.toLowerCase().includes($('find-check').value.trim().toLowerCase());
      if(!li.hidden)count++;
    }
    $('match-count').textContent=count+' of '+items.length;
  }
  $('provider').onchange=$('passed').onchange=$('find-check').oninput=filter;
  filter();
}

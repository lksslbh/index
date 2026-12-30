'use strict';

// Use the same selection as the headline charts. Preview values are stable per
// product, so hiding a neighbour cannot change a bar or move a point.
const comparisonGroup=()=>members(sheet).filter(e=>!chosen.size||chosen.has(e.id));
function comparisonValue(e,spec,i){
  if(spec.sample)return 35+(members(sheet).indexOf(e)*19+spec.slot*23)%58;
  return spec.read(e)??null;
}
const comparisonLink=e=>profileURL(e);
const comparisonState=new Map();
function comparisonSettings(){
  const key=sheet;
  if(!comparisonState.has(key))comparisonState.set(key,{features:new Set(),provider:'',host:'',project:'',limits:['','','']});
  return comparisonState.get(key);
}
function comparisonControls(){
  $('study-controls').hidden=$('modes').hidden=false;
  $('mode-leaders').textContent='All products';
  $('mode-leaders').setAttribute('aria-pressed',String(!chosen.size));
  $('choose-products').setAttribute('aria-pressed',String(!!chosen.size));
  $('choose-products').textContent=chosen.size?'Custom · '+chosen.size:'Custom comparison';
}
function projectExamples(){
  const web=breadthData.groups.web.features;
  return {
    web:{Documentation:[web[0]],Commerce:[web[1]],Dashboard:[web[2]],Inventory:[web[3]],'Server rendering':[web[4]],Notebook:[web[5]]},
    tooling:{'Documentation site':['Package 1,000 existing HTML guides','Publish an edited guide'],'Dev server':['Watch mode','Hot module updates'],'Production bundle':['Tree shaking','Code splitting']},
    server:{'JSON API':['Route parameters','JSON response helper'],'Browser client':['Cross-origin requests','CORS preflight'],'Live updates':['Streaming responses','Cancellation']},
    engine:{'Data processing':['JSON parsing','Regular expressions'],'Module loader':['Dynamic imports','Top-level await'],'Embedded app':['Embedding API','Memory limits']},
    runtime:{'CLI utility':['Start a command-line script','Round-trip JSON'],'Web service':['HTTP server API','WebSocket API'],'Build script':['File system API','Subprocesses']},
    native:{'Desktop editor':['Save and reopen a document','Clipboard access'],'Tray utility':['System tray','Global shortcuts'],'Windowed app':['Launch the requested rendering backend','Record input samples on a virtual display']}
  }[sheet];
}
const choiceOptions=items=>items.map(([value,label])=>'<option value="'+esc(value)+'">'+esc(label)+'</option>').join('');
function projectControls(specs){
  const group=breadthData.groups[sheet];
  const pick=(id,label,first,options)=>'<label>'+label+'<select id="'+id+'"><option value="">'+first+'</option>'+choiceOptions(options)+'</select></label>';
  const options=list=>list.map(name=>[name,name]);
  const filters='<p>Choose a project or add individual checks. Only products with evidence for every selected requirement qualify.</p>'+
    '<div class="criteria project-fields">'+pick('project-type','Project','Custom project',options(Object.keys(projectExamples())))+
    pick('add-feature','Required features','Add a feature…',options([...group.features].sort()))+
    pick('project-provider','Evidence for each feature','Tested or documented',[['tested','Passed in tests'],...kinds.slice(0,3).map(k=>[k,kindLabel(k)])])+
    pick('project-host','Environment','Any environment',options(group.platforms))+'</div><div class="presets" id="required-features"></div>';
  const note=specs[0].sample?'Sample performance values are excluded from requirements.':'Blank limits leave a score unrestricted.';
  return filters+'<div class="criteria">'+specs.slice(0,3).map((s,i)=>
    '<label>Min '+esc(s.label)+'<input type="number" min="0" '+(i?'max="100" ':'')+'step="any" id="min-score-'+i+'" '+
    (i===0&&!cohort?'disabled placeholder="Pending"':'placeholder="Any"')+'></label>').join('')+'</div><p>'+note+'</p>';
}
function featureVerdict(e,state){
  const r=breadthData.groups[sheet].records[e.id];
  let missing=false;
  for(const check of state.features){
    const provider=r.providers[check]?.kind;
    if(provider==='unsupported')return 'excluded';
    const passed=r.verified.includes(check);
    if(state.provider==='tested'?!passed:state.provider?provider!==state.provider:!provider&&!passed)missing=true;
  }
  if(state.host&&!r.platforms.includes(state.host))missing=true;
  return missing?'open':'match';
}
function bindRequirements(list,specs,state){
  const box=$('comparison-matches');
  function draw(){
    $('required-features').innerHTML=Array.from(state.features,name=>'<button type="button" data-remove="'+esc(name)+'" aria-label="Remove '+esc(name)+'">'+esc(name)+icon('close')+'</button>').join('');
    if(state.limits.some((v,i)=>!$('min-score-'+i).validity.valid)){box.textContent='Check the minimum score limits.';return}
    const active=state.features.size||state.host||state.limits.some(v=>v!=='');
    if(!active){box.textContent='Choose requirements to shortlist products from this comparison.';return}
    const matches=list.filter(e=>featureVerdict(e,state)==='match'&&state.limits.every((limit,i)=>{
      const value=specs[i].read(e);
      return limit===''||(value!=null&&value>=Number(limit));
    }));
    const excluded=list.filter(e=>featureVerdict(e,state)==='excluded');
    const note=(excluded.length?' · Explicit exclusion for '+excluded.map(e=>e.name).join(', '):'')+
      (state.host?' · Environment and feature checks are separate.':'')+' · Missing evidence cannot qualify.';
    box.innerHTML='<b>'+matches.length+' of '+list.length+' match</b>'+esc(note)+'<div>'+
      matches.map(e=>'<a href="'+comparisonLink(e)+'">'+logo(e)+esc(e.name)+icon('right')+'</a>').join('')+'</div>'+
      (matches.length>=2&&matches.length<list.length?'<button class="control" id="compare-matches">Compare matches</button>':'');
    if($('compare-matches'))$('compare-matches').onclick=()=>{
      chosen=new Set(matches.map(e=>e.id));syncSelection();$('study-controls').scrollIntoView({block:'start'});
    };
  }
  function restore(){
    $('project-type').value=state.project;
    $('project-provider').value=state.provider;
    $('project-host').value=state.host;
    state.limits.forEach((v,i)=>$('min-score-'+i).value=v);
    draw();
  }
  $('project-type').onchange=ev=>{
    state.project=ev.target.value;
    state.features=new Set(projectExamples()[state.project]||[]);
    draw();
  };
  $('add-feature').onchange=ev=>{
    if(!ev.target.value)return;
    state.features.add(ev.target.value);
    state.project=$('project-type').value=ev.target.value='';
    draw();
  };
  $('required-features').onclick=ev=>{
    const btn=ev.target.closest('button[data-remove]');
    if(!btn)return;
    state.features.delete(btn.dataset.remove);
    state.project=$('project-type').value='';draw();
  };
  $('project-provider').onchange=ev=>{state.provider=ev.target.value;draw()};
  $('project-host').onchange=ev=>{state.host=ev.target.value;draw()};
  state.limits.forEach((v,i)=>$('min-score-'+i).oninput=ev=>{state.limits[i]=ev.target.value;draw()});
  $('reset-project').onclick=()=>{
    state.features.clear();state.host=state.project=state.provider='';
    state.limits.fill('');restore();
  };
  restore();
}

function comparisonPanels(list){
  const specs=comparisonSpecs();
  const heading=text=>'<div class="peer-head"><h3>'+esc(text)+'</h3></div>';
  const preview=specs[0].sample?'Performance uses sample values. ':'';
  const options=choiceOptions(specs.map((s,i)=>[i,s.label]));
  const title='Trade-offs';
  return '<section id="chart-project-requirements" class="budget">'+heading('Project requirements')+
    projectControls(specs)+'<div class="project-actions"><div id="comparison-matches" role="status"></div><button id="reset-project" class="control">Reset</button></div></section>'+
    '<section class="peer-card">'+heading(title)+'<p class="caption">'+preview+'Choose two measures. A numbered point groups products with identical values.</p>'+
    '<div class="plot-axes"><label>X axis<select id="plot-x">'+options+'</select></label><label>Y axis<select id="plot-y">'+options+'</select></label></div>'+
    '<div id="comparison-plot"></div></section>'+
    '<section class="peer-card">'+heading('Peer distribution')+'<p class="caption">'+preview+'Each dot is a product. Diamonds mark the median of available values.</p>'+
    specs.slice(0,3).map((s,i)=>comparisonStrip(list,s,i)).join('')+'</section>'+
    (cohort?limits():'');
}
const measureLabel=(s,v)=>s.raw?withUnit(s.raw,v):showPoints(v)+s.unit;
function comparisonStrip(list,s,i){
  const rows=list.map(e=>({e,v:comparisonValue(e,s,i)})).filter(r=>r.v!==null);
  const mid=rows.length?median(rows.map(r=>r.v)):null;
  const high=Math.max(100,...rows.map(r=>r.v)),low=Math.min(0,...rows.map(r=>r.v));
  const pct=v=>100*(v-low)/(high-low);
  const dots=rows.map(({e,v})=>{
    const label=esc(e.name+' · '+measureLabel(s,v));
    return '<a href="'+comparisonLink(e)+'" aria-label="'+label+'" data-hint="'+label+'" style="left:'+pct(v)+'%;--color:'+paint(e)+'"></a>';
  }).join('');
  return '<div class="spread"><div><strong>'+esc(s.label)+'</strong><span>'+(mid==null?'No readings':'Median '+measureLabel(s,mid))+'</span></div>'+
    '<div class="strip">'+dots+(mid==null?'':'<em style="left:'+pct(mid)+'%"></em>')+'</div>'+
    '<div class="ticks"><span>'+short(low)+'</span><span>'+rows.length+' of '+list.length+'</span><span>'+short(high)+s.unit+'</span></div></div>';
}
function providerBreakdown(list){
  const g=breadthData.groups[sheet],colors=[parts.speed,parts.memory,parts.cpu,parts.rendering,'var(--line)'];
  const labels=[...kindNames,'Unknown'];
  const key=labels.map((name,i)=>'<span><i style="background:'+colors[i]+'"></i>'+name+'</span>').join('');
  const rows=list.map(e=>{
    const p=Object.values(g.records[e.id].providers);
    const counts=[...kinds.map(k=>p.filter(item=>item.kind===k).length),g.features.length-p.length];
    const text=esc(e.name+' · '+counts.map((n,i)=>labels[i]+' '+n).join(' · '));
    return '<a class="metric-row" aria-label="'+text+'" data-hint="'+text+'" href="'+comparisonLink(e)+'"><span class="metric-name">'+logo(e)+'<span>'+barName(e)+'</span></span>'+
      '<span class="track">'+counts.map((v,i)=>metricBar(colors[i],100*v/g.features.length)).join('')+'</span><b>'+p.length+' / '+g.features.length+'</b></a>';
  }).join('');
  return '<section class="metric-card provider-breakdown"><div class="metric-head"><h3>Feature providers</h3></div>'+
    '<p>Each bar covers the full checklist. The count includes every classified item, including explicit exclusions. Open a product to inspect sources.</p><div class="parts">'+key+'</div>'+rows+'</section>';
}

function plotScale(values){
  const min=Math.min(...values),max=Math.max(...values);
  const step=Math.max(0.5,Math.ceil((max-min)*0.1*10)/10);
  const low=Math.floor(min-step),high=Math.ceil(max+step);
  return {pos:v=>100*(v-low)/(high-low),tick:n=>short(low+n*(high-low)/100)};
}
function drawComparisonPlot(list,specs,x,y){
  const area=$('comparison-plot'),points=new Map();
  let included=0;
  for(const e of list){
    const a=comparisonValue(e,specs[x],x),b=comparisonValue(e,specs[y],y);
    if(a==null||b==null)continue;
    const key=a+','+b;
    if(!points.has(key))points.set(key,{a,b,tools:[]});
    points.get(key).tools.push(e);included++;
  }
  if(!included){
    area.innerHTML='<p class="emptychart">No selected products have both readings. Choose different measures or products.</p>';
    return;
  }
  const groups=[...points.values()],sx=plotScale(groups.map(p=>p.a)),sy=plotScale(groups.map(p=>p.b));
  const ticks=[0,25,50,75,100].map(n=>
    '<div class="x-grid" style="left:'+n+'%"><span>'+sx.tick(n)+'</span></div>'+
    '<div class="y-grid" style="bottom:'+n+'%"><span>'+sy.tick(n)+'</span></div>').join('');
  const label=i=>specs[i].label+' ('+(specs[i].unit||'pts')+')';
  const detail=p=>specs[x].label+' '+measureLabel(specs[x],p.a)+' · '+specs[y].label+' '+measureLabel(specs[y],p.b);
  const dots=groups.map((p,i)=>{
    const left=sx.pos(p.a),bottom=sy.pos(p.b),e=p.tools[0];
    const info=esc(p.tools.map(t=>t.name).join(', ')+' · '+detail(p));
    const attrs=' class="point" data-hint="'+info+'" aria-label="'+info+'" style="left:'+left+'%;bottom:'+bottom+'%"';
    return p.tools.length>1?'<button type="button" data-cluster="'+i+'"'+attrs+'>'+p.tools.length+'</button>':
      '<a href="'+comparisonLink(e)+'"'+attrs+'>'+logo(e)+'</a>';
  }).join('');
  area.innerHTML='<div class="scatter" role="group" aria-label="'+esc(label(x)+' versus '+label(y))+'">'+
    '<span class="x-axis">'+esc(label(x))+'</span><span class="y-axis">'+esc(label(y))+'</span>'+ticks+dots+
    '</div><p class="caption">'+included+' of '+list.length+' products have both readings.'+(groups.length===1?' All available readings coincide.':'')+'</p>';
  area.onclick=ev=>{
    const target=ev.target.closest('[data-cluster]');
    if(!target)return;
    const p=groups[Number(target.dataset.cluster)];
    modal('Products at this point','<p>'+esc(detail(p))+'</p><div class="cluster-list">'+p.tools.map(e=>'<a href="'+comparisonLink(e)+'">'+logo(e)+esc(e.name)+'</a>').join('')+'</div>');
  };
}
function bindComparisonDetails(grid,list){
  const specs=comparisonSpecs(),state=comparisonSettings();
  bindRequirements(list,specs,state);
  if(!state.axes){
    // Prefer observed pairs. Keep synthetic performance out of the default plot.
    state.axes=cohort?[0,2]:[1,2];
  }
  const controls=[$('plot-x'),$('plot-y')];
  function plot(){
    controls.forEach((el,i)=>el.value=state.axes[i]);
    drawComparisonPlot(list,specs,...state.axes);
  }
  controls.forEach((el,i)=>el.onchange=()=>{
    const next=Number(el.value);
    if(next===state.axes[1-i])state.axes[1-i]=state.axes[i];
    state.axes[i]=next;plot();
  });
  plot();
  if(cohort)bindLimits(grid);
  buildContents(grid,'section');
}

// The halves of coverage and the six structure dimensions are additive.
// Performance retains the separate study-specific logarithmic breakdown.
function scoreComposition(list,specs,index){
  const feature=index===1;
  const measures=specs.filter(s=>s.group===(feature?'features':'quality')).slice(0,feature?2:6);
  const colors=[parts.speed,parts.memory,parts.cpu,parts.output,parts.rendering,parts.io];
  const legend=measures.map((s,i)=>'<span><i style="background:'+colors[i]+'"></i>'+esc(s.label)+'</span>').join('');
  const rows=comparisonRows(list,specs[index],index).map(({e,href,label})=>{
    const terms=measures.map(s=>s.read(e));
    const valid=specs[index].read(e)!=null;
    const info=valid?terms.map((v,i)=>measures[i].label+' '+showPoints(v/measures.length)+' pts').join(' · '):
      (feature?'No verified results':qualityReadings[e.id]?.result.reasons.join(' · ')||'No scan');
    const bars=valid?terms.map((v,i)=>metricBar(colors[i],v/measures.length)).join(''):'';
    return '<a class="metric-row" href="'+href+'" data-hint="'+esc(e.name+' · '+label)+'" data-explain="'+esc(info)+'"><span class="metric-name">'+
      logo(e)+'<span>'+barName(e)+'</span></span><span class="track">'+bars+'</span><b>'+label+'</b></a>';
  }).join('');
  return '<section class="metric-card composition-card"><div class="metric-head"><h3>'+(feature?'Verified coverage':'Quality breakdown')+'</h3></div>'+
    '<p>'+(feature?'Up to 50 points for each half. Missing evidence stays open.':'Each measure contributes up to one sixth of the score. Open a profile for the source and repository checklist.')+
    '</p><div class="parts">'+legend+'</div><div class="metric-list">'+rows+'</div></section>';
}

// The matrix preserves partial and unknown states and links each cell to the
// underlying product. It does not assign extra points for repository signals.
function evidenceGrid(list,quality){
  const group=breadthData.groups[sheet],keys=quality?reviewPractices:group.platforms;
  const heading=quality?'Repository checks':'Tested environments';
  const note=quality?'A check identifies a matching file. A dash means no path was detected. These indicators carry no points.':
    'A check marks a complete run, a half circle marks partial evidence and a dash means untested. Open a cell for the product record.';
  const marks=list.map(e=>'<a href="'+comparisonLink(e)+'" aria-label="'+esc(e.name)+'" data-hint="'+esc(e.name)+'">'+logo(e)+'</a>').join('');
  const rows=keys.map(key=>{
    const cells=list.map(e=>{
      const r=group.records[e.id];
      const path=qualityReadings[e.id]?.practices[key];
      const pass=quality?!!path:r.platforms.includes(key);
      const partial=!quality&&Object.hasOwn(r.partial,key);
      const text=quality?(path||'Not detected'):pass?'Complete':partial?'Partial · '+r.partial[key]+' checks passed':'Untested';
      const status=pass?'complete':partial?'partial':'unknown';
      const label=esc(e.name+' · '+key+' · '+text);
      return '<a data-state="'+status+'" href="'+comparisonLink(e)+'#'+evidenceId(quality,key)+
        '" data-hint="'+label+'" aria-label="'+label+'">'+(pass?'✓':partial?'◐':'–')+'</a>';
    }).join('');
    return '<span>'+esc(key.replace('/',' / '))+'</span>'+cells;
  }).join('');
  return '<section class="metric-card evidence-grid"><div class="metric-head"><h3>'+heading+'</h3></div><p>'+note+'</p>'+
    '<div class="evidence-scroll" tabindex="0" aria-label="'+heading+'"><div class="evidence-cells" style="--projects:'+list.length+'">'+
    '<span></span>'+marks+rows+'</div></div></section>';
}

'use strict';
const el = id => document.getElementById(id);
const identities = {
  astro:['Astro','astro'],krate:['Krate','krate'],'next-js':['Next.js','nextdotjs'],
  nuxt:['Nuxt','nuxt'],'react-router':['React Router','reactrouter'],
  sveltekit:['SvelteKit','svelte'],'vite-react':['Vite + React','vite']
};
const apps = {all:'All apps',content:'Content',commerce:'Commerce',dashboard:'Dashboard',data:'Data',dynamic:'Server',workspace:'Notebook'};
const labels = {
  interaction_p95_ms:'Interaction p95',cold_ready_ms:'Cold readiness',repeat_ready_ms:'Repeat readiness',
  server_p95_ms:'Server response p95',median_rss_mib:'Median memory',peak_rss_mib:'Peak memory',
  retained_mib:'Retained memory',server_peak_mib:'Peak server memory',cpu_ms_per_journey:'Journey CPU',
  server_cpu_ms:'Server CPU per request',frame_p95_ms:'Frame interval p95',missed_pct:'Missed frames',
  transfer_kib:'Cold transfer',slowdown_pct:'Slowdown',release_kib:'Production size'
};
const unit = k => ({ms:'ms',pct:'%',mib:'MiB',kib:'KiB'})[k.split('_').pop()];
const title = k => k==='cpu' ? 'CPU' : k[0].toUpperCase()+k.slice(1);
const fmt = v => v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
async function fetchFile(path){
  const r=await fetch(path);
  if(!r.ok) throw Error('Could not load '+path);
  return r;
}
async function explorer(){
  const data=await (await fetchFile('pilot.json')).json();
  const select=el('metric');
  const defs=data.workloads.dynamic.definitions;
  const options=keys=>keys.map(k=>'<option value="'+k+'">'+(labels[k] ? labels[k]+' ('+unit(k)+')' : title(k))+'</option>').join('');
  const categories='<optgroup label="Scores">'+options(['index',...Object.keys(data.weights)])+'</optgroup>';
  const definitions=Object.entries(defs).map(([k,group])=>
    '<div><b>'+title(k)+' · '+data.weights[k]+'%</b>'+Object.entries(group).map(([key,[ref]])=>
      '<span>'+labels[key]+(key.startsWith('server_')?' (server only)':'')+' · '+Number(ref.toFixed(3))+' '+unit(key)+'</span>').join('')+'</div>').join('');
  el('definitions').innerHTML='<p>These costs are scored per turn. Smaller readings earn more points. P95 means the 95th percentile. Memory uses resident set size.</p><div class="refs">'+definitions+'</div>';
  let scope;
  function choose(app,metric){
    scope=app;
    for(const b of el('choices').children)b.setAttribute('aria-pressed',b.value===scope);
    const w=data.workloads[scope];
    const metrics=w ? Object.values(w.definitions).flatMap(g=>Object.keys(g)) : [];
    select.innerHTML=categories+(w?'<optgroup label="Measured costs">'+options(metrics)+'</optgroup>':'');
    select.value=[...select.options].some(o=>o.value===metric)?metric:'index';
    select.disabled=false;
    draw();
  }
  function draw(){
    const k=select.value,w=data.workloads[scope],raw=!!labels[k];
    const value=r=>k==='index'?r.index:raw?r.metrics[k]:r.axes[k];
    const rows=Object.entries(w?w.results:data.overview).map(([id,r])=>({id,v:value(r),sd:r.sd}));
    rows.sort((a,b)=>(raw?1:-1)*(a.v-b.v)||a.id.localeCompare(b.id));
    el('scope').textContent=w?w.title+' · '+w.size:'Six-app average';
    el('caption').textContent=(w?'14 turns per framework':'84 turns per framework')+' · '+(raw?'Lower is better':'Higher is better');
    const values=rows.map(r=>r.v);
    const lo=Math.min(...values),hi=Math.max(...values),range=hi-lo;
    const left=lo-(range?range*.05:1),right=hi+(range?range*.05:1);
    const pos=v=>100*(v-left)/(right-left);
    const extra=w?(k==='index'?'<th>SD</th>':''):Object.keys(data.workloads).map(id=>'<th><button value="'+id+'">'+apps[id]+'</button></th>').join('');
    const body=rows.map(({id,v,sd})=>{
      const [name,icon]=identities[id];
      const cells=w?(k==='index'?'<td>'+fmt(sd)+'</td>':''):Object.values(data.workloads).map(app=>'<td>'+fmt(value(app.results[id]))+'</td>').join('');
      return '<tr><th scope="row"><img src="../assets/'+icon+'.svg" alt="">'+name+'</th><td class="plot"><i style="left:'+pos(v)+'%"></i></td><td class="value">'+fmt(v)+'</td>'+cells+'</tr>';
    }).join('');
    const scale=range?'<span>'+fmt(lo)+'</span><span>'+fmt(hi)+'</span>':'<span>Equal</span>';
    el('chart').innerHTML='<table aria-label="'+apps[scope]+' · '+select.selectedOptions[0].textContent+'"><thead><tr><th>Framework</th><th class="plot"><div>'+scale+'</div></th><th>'+(raw?unit(k):k==='index'?'Index':'Points')+'</th>'+extra+'</tr></thead><tbody>'+body+'</tbody></table>';
    el('detail').textContent=raw?'Each reading is the mean of 14 per-turn measurements.':w?(k==='index'?'SD shows how much each framework’s Index varied across turns, in points.':'Category scores average the metric scores for each turn.'):'100 is the reference score. Select an app to inspect timings, memory and other measured costs.';
    const url=new URL(location.href);
    for(const [param,v,defaultValue] of [['app',scope,'all'],['metric',k,'index']]){
      if(v===defaultValue)url.searchParams.delete(param);
      else url.searchParams.set(param,v);
    }
    history.replaceState(null,'',url);
  }
  el('choices').innerHTML=Object.entries(apps).map(([k,n])=>'<button value="'+k+'">'+n+'</button>').join('');
  el('results').addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(b) choose(b.value,select.value);
  });
  select.onchange=draw;
  const params=new URLSearchParams(location.search);
  choose(Object.keys(apps).includes(params.get('app'))?params.get('app'):'all',params.get('metric'));
}
explorer().catch(error=>{
  el('chart').innerHTML='<p>Unable to load the comparison. <a href="turns.csv">Download the measurements</a> or reload this page.</p>';
  console.error(error);
});
el('assemble').onclick=async()=>{
  const button=el('assemble'), status=el('progress');
  button.disabled=true;
  try {
    if(!globalThis.crypto?.subtle) throw Error('Verification needs a secure browser.');
    const manifest=await (await fetchFile('parts.json')).json(),chunks=[];
    for(const part of manifest.parts){
      status.textContent='Checking part '+(chunks.length+1)+' of '+manifest.parts.length+'…';
      const bytes=await (await fetchFile(part.file)).arrayBuffer();
      const digest=await crypto.subtle.digest('SHA-256',bytes);
      const hex=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
      if(bytes.byteLength!==part.bytes || hex!==part.sha256) throw Error('Check failed for '+part.file+'.');
      chunks.push(new Blob([bytes]));
    }
    const link=document.createElement('a');
    link.download=manifest.file;
    link.href=URL.createObjectURL(new Blob(chunks,{type:'application/zip'}));
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),60000);
    status.textContent='All six parts verified. Download started.';
  } catch(error){
    status.textContent=error.message+' Try again or join the parts below.';
  } finally {button.disabled=false}
};

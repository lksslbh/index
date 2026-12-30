'use strict';
// Select the correct metric dictionary before the dashboard builds its columns.
const storeData=window.KRATE_INDEX;
const cataloguePlan=storeData.datasets.web.days[0].plans[0].plan;
// Repair category links from older previews before choosing the study.
const indexSearch=location.search.replace(/&amp;(?=(?:sheet|study|platform|device|browser)=)/g,'&');
if(indexSearch!==location.search && location.protocol!=='file:'){
  history.replaceState(history.state,'',indexSearch+location.hash);
}
const requestParams=new URLSearchParams(indexSearch);
const pilotNames={all:'All six apps',content:'Documentation',commerce:'Commerce',dashboard:'Dashboard',data:'Inventory',dynamic:'Server',workspace:'Notebook'};
const pilotKey=Object.keys(pilotNames).find(key=>'pilot-'+key===requestParams.get('study'))||'all';
const usePilot=requestParams.get('study')!==cataloguePlan;
const pilotVersions={astro:'7.5.4',krate:'0.6.0','next-js':'16.5.3',nuxt:'4.7.1','react-router':'8.5.5',sveltekit:'3.7.0','vite-react':'8.4.6 / React 19.3.1'};
const pilotAxes={
 responsiveness:['Responsiveness','Time from input to the browser presentation proxy.'],
 loading:['Loading','Cold and repeat readiness, plus server response time for the server app.'],
 memory:['Memory','Median, peak and retained resident memory, plus peak server memory for the server app.'],
 cpu:['CPU','Processor time per journey and, for the server app, per request.'],
 rendering:['Rendering','Frame intervals and the proportion of missed deadlines.'],
 delivery:['Delivery','Bytes transferred over the network during the first journey.'],
 sustained:['Sustained','Slowdown from the first to the last fifth of activity.'],
 deployment:['Deployment','Size of the required production files.']
};
const pilotLabels={
 interaction_p95_ms:['Interaction delay, p95','ms','95th percentile time from input to the presentation proxy.'],
 cold_ready_ms:['Cold readiness','ms','Median time to readiness on fresh visits.'],
 repeat_ready_ms:['Repeat readiness','ms','Median time to readiness on repeat visits.'],
 median_rss_mib:['Median memory','MiB','Median resident memory of the measured process tree.'],
 peak_rss_mib:['Peak memory','MiB','Peak sampled resident memory.'],
 retained_mib:['Retained memory','MiB','Positive growth in resident memory after sustained activity.'],
 cpu_ms_per_journey:['CPU per journey','ms','Median processor time including actions and reload.'],
 frame_p95_ms:['Frame interval, p95','ms','95th percentile interval between active frames.'],
 missed_pct:['Missed frames','%','Share of missed frame deadlines.'],
 transfer_kib:['Cold transfer','KiB','Bytes transferred through the first journey.'],
 slowdown_pct:['Slowdown','%','Increase in duration between the first and last fifth of rounds.'],
 release_kib:['Production size','KiB','Size of files required to deploy the application.'],
 server_p95_ms:['Server response, p95','ms','Server app only. 95th percentile response time.'],
 server_peak_mib:['Peak server memory','MiB','Server app only. Highest sampled server memory.'],
 server_cpu_ms:['Server CPU per request','ms','Server app only. Processor time per request.']
};
const pilotScope={platform:'',device:'',browser:''};
const pilotFile='benchmarks/pilot.json';
let pilotSource;
if(usePilot){
  storeData.datasets.web.days.unshift({date:'2026-12-30',file:pilotFile,
    plans:Object.keys(pilotNames).map(k=>({plan:'pilot-'+k,scope:pilotScope,policy:'standard-small'}))});
  storeData.axes=pilotAxes;
  storeData.labels=pilotLabels;
  storeData.study.versions=pilotVersions;
  storeData.scoring={curve:'log2',reference:100};
}
function pilotStudies(source){
  pilotSource=source;
  const {workloads,tools,weights,overview}=source;
  const apps=Object.values(workloads);
  const selected=workloads[pilotKey];
  const definitions=(requestParams.has('page') ? workloads.dynamic : selected||workloads.content).definitions;
  const metrics=Object.fromEntries(Object.entries(definitions).map(([axis,group])=>[axis,
    Object.entries(group).map(([name,[reference,offset]])=>({name,reference,offset}))]));
  storeData.profiles.web={weights,metrics,protocol:'Seven frameworks, six small standard builds per framework and 14 balanced rounds per app on one Mac. Each app ran in a single Chromium session over loopback. Results are preliminary.'};
  return Object.entries(pilotNames).map(([key,label])=>{
    const app=workloads[key];
    const entries=Object.fromEntries(tools.map(id=>{
      const r=(app?app.results:overview)[id];
      // Display the weighted arithmetic mean of common costs. Scores always
      // come from the individual turns, never from these aggregate costs.
      const costs=r.metrics||Object.fromEntries(Object.keys(apps[0].results[id].metrics).map(k=>[k,
        apps.reduce((sum,a)=>sum+a.weight*a.results[id].metrics[k]/100,0)]));
      return [id,{...r,metrics:costs,status:'measured',failed:[],measured:1,version:pilotVersions[id]}];
    }));
    return {track:'web',date:'2026-12-30',plan:'pilot-'+key,batch:'pilot',pilot:key,scope:pilotScope,
      version:source.protocol,environment:label+' · Preliminary',policy:'standard-small',entries,pairs:[],
      study_size:app?14:84,evidence:'?page=evidence',browsers:{Chromium:'161.0.8219.4'},
      cells:{'mac-arm64-chromium':{platform:'macOS',device:'mac-arm64',architecture:'arm64',hardware:'Apple M5 Pro',browser:'Chromium',weight:1,blocks:app?14:84}}};
  });
}
function studyURL(id){
  const url=new URL(location.href);
  url.searchParams.set('study',id);
  for(const key of ['by','chart','metric'])url.searchParams.delete(key);
  if(!url.searchParams.has('tool')&&url.hash.startsWith('#chart-'))url.hash='';
  return url.href;
}
function pilotBreakdown(e){
  const max=Math.max(...Object.values(pilotSource.workloads).map(w=>w.results[e.id].index));
  return '<section class="platform-card"><h2>Performance by workload</h2><p>Preliminary · 14 turns per app. SD is the standard deviation of the Index across turns.</p>'+
    '<div class="platform-row platform-head"><span>Workload</span><span>Index</span><span>SD</span><span>Weight</span><span>Size</span></div>'+
    Object.entries(pilotSource.workloads).map(([key,w])=>{
      const r=w.results[e.id];
      return '<a class="platform-row" href="'+esc(studyURL('pilot-'+key))+'" '+(cohort.pilot===key?'aria-current="true"':'')+'><b>'+pilotNames[key]+'</b>'+
        '<span><i class="rail" style="--value:'+100*r.index/max+'%"><i '+barStyle(e)+'></i></i>'+formatted('index',r.index)+'</span>'+
        '<span>'+r.sd.toFixed(2)+'</span><span>'+w.weight+'%</span><span>'+esc(w.size)+'</span></a>';
    }).join('')+'</section>';
}

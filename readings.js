'use strict';

// Use the selected cohort for every reading. Keep the catalogue's LCP separate
// from the pilot's readiness times, even when both pages describe the same app.
function spanOf(group,key){
  const values=group.map(e=>axisValue(e,key)).filter(Number.isFinite);
  const low=formatted(key,Math.min(...values)),high=formatted(key,Math.max(...values));
  return (low===high?low:low+'–'+high)+(unit(key)==='%'?'':' ')+unit(key);
}
function dashboardReading(group){
  if(!group.length)return '';
  const range=k=>spanOf(group,k).replace('–',' to ');
  const readings={
    all:()=> 'Across the six apps, cold readiness ranged from '+range('cold_ready_ms')+' and peak memory from '+range('peak_rss_mib')+'. The Index also accounts for transfer size and performance during repeated use.',
    content:()=> 'The documentation app tests filtering, navigation and bookmarks. Readiness took '+range('cold_ready_ms')+' on a fresh visit and '+range('repeat_ready_ms')+' on a return visit.',
    commerce:()=> 'The shopping journey covers filtering, cart updates and checkout. Cold transfers ranged from '+range('transfer_kib')+'. Once the shop was ready, p95 interaction delay ranged from '+range('interaction_p95_ms')+'.',
    dashboard:()=> 'The dashboard updates ten widgets and filters alerts. Check the frame interval during updates alongside CPU time, which ranged from '+range('cpu_ms_per_journey')+' per journey.',
    data:()=> 'Sorting and reversing 1,000 rows puts pressure on memory. Peak usage ranged from '+range('peak_rss_mib')+'. The increase remaining after repeated activity ranged from '+range('retained_mib')+'.',
    dynamic:()=> 'With ten concurrent users, p95 server response time ranged from '+range('server_p95_ms')+'. The browser took '+range('cold_ready_ms')+' to become ready on a fresh visit. These timings cover different parts of the request.',
    workspace:()=> 'The notebook repeated edits, saves and undo actions for five minutes. Retained memory ranged from '+range('retained_mib')+'. Slowdown compares the first and last fifth of the run.',
    catalogue:()=> 'These static catalogues served the same 100 products. The largest content element appeared after '+range('cold_lcp_ms')+' on a fresh visit. This study uses the original 0–100 scale.'
  };
  return '<p class="chart-reading">'+esc(readings[cohort.pilot||'catalogue']())+'</p>';
}

function tableContext(group){
  if(!cohort||!group.length)return '';
  const description=group.length===1?'One framework shown.':group.length+' frameworks · Index range '+spanOf(group,'index')+'.';
  const detail=cohort.pilot?(cohort.pilot==='all'?'Each score combines six apps.':'SD measures variation across 14 turns.')+
    ' One session per app leaves small gaps uncertain.':'The catalogue uses its own 0–100 scale. Open a profile for paired intervals.';
  return '<div class="paired-note">'+icon('info')+'<span><b>'+esc(description)+'</b> '+detail+
    ' <a class="text" href="'+guideLink('methodology','scoring')+'">Scoring method</a></span></div>';
}

// Editorial notes refer specifically to the December pilot. Values and links
// come from that framework's measurements, with no nominated reference tool.
function acrossApps(e){
  const get=(app,key)=>withUnit(key,pilotSource.workloads[app].results[e.id].metrics[key]);
  const link=(key,text)=>'<a class="text" href="'+esc(studyURL('pilot-'+key))+'">'+text+'</a>';
  const notes={
    astro:()=> 'The server build needed more space on disk, while the browser downloaded about the same amount. The '+link('content','documentation build')+' occupied '+get('content','release_kib')+' and the '+link('dynamic','server build')+' occupied '+get('dynamic','release_kib')+'. Their cold transfers were '+get('content','transfer_kib')+' and '+get('dynamic','transfer_kib')+', respectively.',
    krate:()=> 'The '+link('dynamic','server app')+' transferred '+get('dynamic','transfer_kib')+' on its first visit, less than the '+get('commerce','transfer_kib')+' for '+link('commerce','commerce')+'. Yet the server app took '+get('dynamic','cold_ready_ms')+' to become ready, compared with '+get('commerce','cold_ready_ms')+' for the shop.',
    'next-js':()=> 'On the '+link('dynamic','server app')+', p95 server response time was '+get('dynamic','server_p95_ms')+' and p95 browser interaction delay was '+get('dynamic','interaction_p95_ms')+'. The '+get('dynamic','release_kib')+' production package includes server files. On that run, '+get('dynamic','transfer_kib')+' crossed the network on a fresh visit.',
    nuxt:()=> 'Cold readiness stayed within a narrow range, from '+spanAcrossApps(e,'cold_ready_ms')+'. Memory retention varied more. The '+link('content','documentation app')+' retained '+get('content','retained_mib')+' after repeated use and '+link('data','inventory')+' retained '+get('data','retained_mib')+'.',
    'react-router':()=> 'The '+link('commerce','shop')+' and '+link('data','inventory app')+' transferred similar amounts on a fresh visit ('+get('commerce','transfer_kib')+' and '+get('data','transfer_kib')+'). Inventory retained '+get('data','retained_mib')+' after repeated operations, compared with '+get('commerce','retained_mib')+' for the shop.',
    sveltekit:()=> 'Across all six apps, cold readiness ranged from '+spanAcrossApps(e,'cold_ready_ms')+'. During the '+link('workspace','notebook run')+', memory grew by '+get('workspace','retained_mib')+' while the measured slowdown was '+get('workspace','slowdown_pct')+'.',
    'vite-react':()=> 'The '+link('dynamic','server app')+' responded in '+get('dynamic','server_p95_ms')+' at p95. The full browser journey used '+get('dynamic','cpu_ms_per_journey')+' of CPU time. For a client-side workload, the '+link('dashboard','dashboard')+' used '+get('dashboard','cpu_ms_per_journey')+' of CPU time per journey.'
  };
  return notes[e.id]?.()||'';
}
function spanAcrossApps(e,key){
  const readings=Object.values(pilotSource.workloads).map(w=>w.results[e.id].metrics[key]);
  return withUnit(key,Math.min(...readings))+' to '+withUnit(key,Math.max(...readings));
}
function profileReading(e,group){
  const value=k=>withUnit(k,axisValue(e,k));
  const middle=k=>median(group.map(t=>axisValue(t,k)));
  function comparison(k){
    const mid=middle(k),v=axisValue(e,k);
    if(formatted(k,mid)===formatted(k,v))return 'matching the group median';
    const direction=v<mid?'below':'above';
    return direction+' the group median of '+withUnit(k,mid);
  }
  const name=esc(e.name);
  const key=cohort.pilot||'catalogue';
  const details={
    all:()=>acrossApps(e),
    content:()=> 'The first visit transferred '+value('transfer_kib')+'. A repeat visit was ready in '+value('repeat_ready_ms')+'. For readers moving between articles, p95 interaction delay was '+value('interaction_p95_ms')+' across the navigation, filtering and bookmark tasks.',
    commerce:()=> 'The first shopping journey transferred '+value('transfer_kib')+' and used '+value('cpu_ms_per_journey')+' of CPU time. During filtering, cart updates and checkout, the p95 interaction delay was '+value('interaction_p95_ms')+'.',
    dashboard:()=> 'With ten widgets updating, the p95 frame interval was '+value('frame_p95_ms')+'. A 60 Hz display has about 16.7 ms per frame. The measured share of missed deadlines was '+value('missed_pct')+' and CPU time per journey was '+value('cpu_ms_per_journey')+'.',
    data:()=> 'While sorting, filtering and reversing 1,000 rows, typical memory use was '+value('median_rss_mib')+'. The process tree retained '+value('retained_mib')+' of additional memory after repeated activity. This short test cannot establish whether that growth continues.',
    dynamic:()=> 'With ten concurrent users, server responses took '+value('server_p95_ms')+' at p95. The server used '+value('server_cpu_ms')+' of CPU time per request and peaked at '+value('server_peak_mib')+'.',
    workspace:()=> 'Five minutes of editing, saving and undoing changes left '+value('retained_mib')+' of additional resident memory. The final fifth of the run recorded '+value('slowdown_pct')+' slowdown relative to the first fifth. Use the <a class="text" href="?page=evidence#chart-long-notebook-sessions">longer notebook checks</a> to see which builds ran for up to two hours.',
    catalogue:()=> 'The first catalogue visit transferred '+value('total_transfer_kib')+'. Recompressing its JavaScript with gzip produced '+value('loaded_js_kib')+'. Repeat load time was '+value('repeat_load_ms')+'. The paired comparisons below show how much the score gaps varied over seven rounds.'
  };
  const cold=speedKeys()[0];
  const opening=key==='all'?'The apps took a weighted average of ':name+' took ';
  const matched=[cold,'peak_rss_mib'].every(k=>formatted(k,axisValue(e,k))===formatted(k,middle(k)));
  const intro=matched?'Both '+(cohort.pilot?'cold readiness':'largest contentful paint')+' ('+value(cold)+') and peak memory ('+value('peak_rss_mib')+') matched the group median at the precision shown.':opening+value(cold)+(cohort.pilot?' to become ready on a fresh visit, ':' to display the largest content element, ')+comparison(cold)+'. '+
    (key==='all'?'Average peak memory was ':'Peak browser memory was ')+value('peak_rss_mib')+', '+comparison('peak_rss_mib')+'.';
  const context=key==='all'?'across six apps':key==='catalogue'?'in the static catalogue': 'on '+pilotNames[key];
  return '<section class="profile-reading"><h2>'+name+' '+context+'</h2>'+
    '<p>'+intro+'</p><p>'+details[key]()+'</p></section>';
}

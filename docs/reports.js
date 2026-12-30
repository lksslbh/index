'use strict';
function browserEvidence(){
  const apps={dashboard:'Dashboard',content:'Content',commerce:'Commerce',data:'Data',dynamic:'Dynamic',workspace:'Notebook'};
  const devices={'linux-x64':'Linux x64','linux-arm64':'Linux ARM64','mac-x64':'Intel Mac'};
  const configs=['small-standard-local','small-optimized-local','medium-standard-local','medium-optimized-local',
    'large-standard-local','large-optimized-local','small-standard-broadband','small-standard-mobile','small-standard-constrained'];
  const base='https://github.com/kratejs/index/blob/main/results/diagnostics/';
  return Object.entries(devices).map(([id,label])=>{
    const files=browserChecks[id],rows=Object.values(files);
    const checks=rows.reduce((n,r)=>n+r[0],0),warnings=rows.reduce((n,r)=>n+r[1],0);
    const header=Object.values(apps).map(app=>'<th scope="col">'+app+'</th>').join('');
    const lines=configs.filter(key=>id!=='mac-x64'||key.endsWith('-local')).map(key=>{
      const [size,build,network]=key.split('-');
      const name=[size,build,network].map(s=>s[0].toUpperCase()+s.slice(1)).join(' · ');
      const cells=Object.entries(apps).map(([app,title])=>{
        const file=app+'-'+key,result=files[file];
        const detail=result?'<a class="text" aria-label="'+label+', '+title+', '+name+', '+result[0]+' checks" href="'+base+id+'/'+file+'.json">'+result[0]+'</a>':'<span aria-label="No verified group">—</span>';
        return '<td>'+detail+'</td>';
      }).join('');
      return '<tr><th scope="row">'+name+'</th>'+cells+'</tr>';
    }).join('');
    return '<details class="browser-checks"><summary>'+label+' · '+checks.toLocaleString('en-US')+' checks</summary>'+
      '<p>'+warnings.toLocaleString('en-US')+' checks with instrument warnings. Open a count for the recorded versions, measurements and warnings.</p>'+
      '<div class="weight-table" tabindex="0"><table aria-label="'+label+' browser checks"><thead><tr><th scope="col">Size · Build · Network</th>'+header+'</tr></thead><tbody>'+lines+'</tbody></table></div></details>';
  }).join('');
}
function renderEvidence(){
  const main=document.querySelector('main'),footer=main.querySelector('footer');
  main.id='guide';
  document.title='Evidence | Web Analysis';
  $('evidence-link').setAttribute('aria-current','page');
  main.innerHTML=`<div class="guide-title"><h1>Evidence</h1><p>Benchmark reports, controls and reproduction packages</p></div><div class="reading evidence" id="reading">
<section class="chapter"><h2>Six-app pilot</h2><div class="links"><a class="text" href="?study=pilot-all">Dashboard</a><a class="text" href="benchmarks/turns.csv" download>588 turns ↓ CSV</a><a class="text" href="benchmarks/pilot.json">Scores ↓ JSON</a></div><p>Inspect the seven-framework runs, the local plan and every preflight. The earlier four-framework pilot is separate.</p>
<div class="links"><a class="text" href="benchmarks/Pilot-validation.html">Pilot analysis</a><a class="text" href="benchmarks/Pilot-evidence.zip">Evidence ↓ 25 MB</a><a class="text" href="benchmarks/Pilot-registration.json">Run plan</a><a class="text" href="benchmarks/Pilot-controls.json">Controls</a><a class="text" href="benchmarks/Initial-pilots.html">Earlier pilots</a><a class="text" href="benchmarks/Initial-pilots.zip">Earlier ZIP</a></div></section>
<section class="chapter" id="diagnostics"><h2>Automated checks</h2><p>The hosted Linux runners and Intel Mac verify app behaviour and record short diagnostic traces. Power and thermal readings may be unavailable on hosted machines. These results do not change the pilot scores.</p>
<p>Each local group checks seven frameworks in Chromium, Firefox and WebKit. Simulated network conditions use Chromium only. A dash means no verified group was available in this snapshot. Both Intel Mac runs for the small Standard Notebook failed the screenshot comparison.</p>
<p><a class="text" href="https://github.com/kratejs/index/blob/main/results/diagnostics/pilots/commerce-pilot-chromium.json">Intel Commerce pilot · 98 turns</a> ran seven frameworks in 14 balanced blocks on Chromium. These longer measurements passed replay and remain separate from the performance leaderboard.</p>
${browserEvidence()}
<div class="links"><a class="text" href="https://github.com/kratejs/index/tree/main/results/diagnostics/linux-x64">Linux x64 results</a><a class="text" href="https://github.com/kratejs/index/tree/main/results/diagnostics/linux-arm64">Linux ARM64 results</a><a class="text" href="https://github.com/kratejs/index/tree/main/results/diagnostics/mac-x64">Intel Mac results</a><a class="text" href="https://github.com/kratejs/index/tree/main/results/diagnostics/ecosystem">Build, server, CLI and desktop results</a><a class="text" href="https://github.com/kratejs/index/actions">Recent jobs</a></div></section>
<section class="chapter"><h2>Browser and implementation checks</h2><p>252 production builds across Chromium, Firefox and WebKit. All 756 functional checks passed, with five timing warnings. The report includes screenshots.</p>
<div class="links"><a class="text" href="benchmarks/Implementation-checks.html">Full report · 39 MB</a><a class="text" href="benchmarks/Browser-controls.json">Browser controls</a><a class="text" href="benchmarks/Campaign-coverage.html">Campaign coverage</a><a class="text" href="#archive">Evidence ↓ 365 MB</a></div></section>
<section class="chapter"><h2>Long notebook sessions</h2><p>Krate and Vite + React completed 3,720 rounds across runs lasting 5, 30 and 120 minutes each.</p>
<div class="links"><a class="text" href="benchmarks/Notebook-checks.html">Notebook report</a><a class="text" href="benchmarks/Notebook-evidence.zip">Evidence ↓ ZIP</a></div></section>
<section class="chapter"><h2>Installations and networks</h2><p>Clean installations of all seven frameworks and eight diagnostic traces across four network profiles.</p>
<div class="links"><a class="text" href="benchmarks/Install-checks.html">Install report</a><a class="text" href="benchmarks/Install-evidence.zip">Install ZIP</a><a class="text" href="benchmarks/Network-checks.html">Network report</a><a class="text" href="benchmarks/Network-controls.json">Controls</a><a class="text" href="benchmarks/Network-evidence.zip">Network ZIP</a></div></section>
<section class="chapter"><h2>Server and commerce diagnostics</h2><p>Both short runs exceeded the idle CPU limit. They document behaviour under load and are excluded from the scores.</p>
<div class="links"><a class="text" href="benchmarks/Server-check.html">Server report</a><a class="text" href="benchmarks/Server-evidence.zip">Server ZIP</a><a class="text" href="benchmarks/Commerce-check.html">Commerce report</a><a class="text" href="benchmarks/Commerce-evidence.zip">Commerce ZIP</a></div></section>
<section class="chapter"><h2>Static catalogue · 29 December</h2><p>The original single-app experiment has its own categories and scoring history. The logarithmic replay uses the same 49 observations.</p>
<div class="links"><a class="text" href="benchmarks/Framework-benchmarks.html">Original · 0.7</a><a class="text" href="?study=${cataloguePlan}">Catalogue · 0.8</a><a class="text" href="benchmarks/catalogue-log.json">Log replay · 0.9 JSON</a><a class="text" href="benchmarks/Index-reproduction.zip">Reproduction ZIP</a></div></section>
<section class="chapter" id="archive"><h2>Verify the downloads</h2>
<p>Use the <a class="text" href="benchmarks/SHA256SUMS.txt">SHA-256 checksums</a> to check individual files. Each evidence archive includes its replay instructions. To reproduce the seven-framework analysis, extract <a class="text" href="benchmarks/Pilot-evidence.zip">the pilot ZIP</a>, review the bundled code and run this in the extracted folder with Python 3.10 or later.</p>
<pre>python3 -B records/content/index validate-pilots references.json --directory replay --out replayed.json</pre>
<p>Compare <code>replayed.json</code> with <code>result.json</code> in the ZIP.</p>
<h3>Implementation evidence</h3>
<p>The browser can check and join all six parts of the 365 MB archive. On a device with limited memory, download the parts individually instead.</p>
<button class="control" id="assemble">Download verified ZIP ↓</button><span id="progress" role="status"></span>
<details><summary>Download individual parts and join locally</summary>
<div class="links"><a class="text" download href="benchmarks/Implementation-01.bin">Part 1</a><a class="text" download href="benchmarks/Implementation-02.bin">Part 2</a><a class="text" download href="benchmarks/Implementation-03.bin">Part 3</a><a class="text" download href="benchmarks/Implementation-04.bin">Part 4</a><a class="text" download href="benchmarks/Implementation-05.bin">Part 5</a><a class="text" download href="benchmarks/Implementation-06.bin">Part 6</a><a class="text" href="benchmarks/parts.json">Checksums</a></div>
<p>In a fresh directory on macOS or Linux, run the following commands. Compare the result with the full ZIP digest in the checksums above.</p>
<pre>cat Implementation-0[1-6].bin &gt; Implementation-evidence.zip
shasum -a 256 Implementation-evidence.zip</pre></details>
</section>
</div>`;
  main.append(footer);
  buildContents($('reading'),'.chapter');
  const el=$;
async function fetchFile(path){
  const r=await fetch('benchmarks/'+path);
  if(!r.ok) throw Error('Could not load '+path);
  return r;
}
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

  if(location.hash)$(location.hash.slice(1))?.scrollIntoView();
}

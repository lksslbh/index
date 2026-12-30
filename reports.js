'use strict';
function renderEvidence(){
  const main=document.querySelector('main'),footer=main.querySelector('footer');
  main.id='guide';
  document.title='Evidence | Web Analysis';
  $('evidence-link').setAttribute('aria-current','page');
  main.innerHTML=`<div class="guide-title"><h1>Evidence</h1><p>Benchmark reports, controls and reproduction packages</p></div><div class="reading evidence" id="reading">
<section class="chapter"><h2>Six-app pilot</h2><div class="links"><a class="text" href="?study=pilot-all">Dashboard</a><a class="text" href="benchmarks/turns.csv" download>588 turns ↓ CSV</a><a class="text" href="benchmarks/pilot.json">Scores ↓ JSON</a></div><p>Inspect the seven-framework runs, the local plan and every preflight. The earlier four-framework pilot is separate.</p>
<div class="links"><a class="text" href="benchmarks/Pilot-validation.html">Pilot analysis</a><a class="text" href="benchmarks/Pilot-evidence.zip">Evidence ↓ 25 MB</a><a class="text" href="benchmarks/Pilot-registration.json">Run plan</a><a class="text" href="benchmarks/Pilot-controls.json">Controls</a><a class="text" href="benchmarks/Initial-pilots.html">Earlier pilots</a><a class="text" href="benchmarks/Initial-pilots.zip">Earlier ZIP</a></div></section>
<section class="chapter"><h2>Browser and implementation checks</h2><p>252 production builds across Chromium, Firefox and WebKit. All 756 functional checks passed, with five timing warnings. The report includes screenshots.</p>
<div class="links"><a class="text" href="benchmarks/Implementation-checks.html">Full report · 39 MB</a><a class="text" href="benchmarks/Browser-controls.json">Browser controls</a><a class="text" href="benchmarks/Campaign-coverage.html">Campaign coverage</a><a class="text" href="#archive">Evidence ↓ 365 MB</a></div></section>
<section class="chapter"><h2>Long notebook sessions</h2><p>Krate and Vite + React completed 3,720 rounds across runs lasting 5, 30 and 120 minutes each.</p>
<div class="links"><a class="text" href="benchmarks/Notebook-checks.html">Notebook report</a><a class="text" href="benchmarks/Notebook-evidence.zip">Evidence ↓ ZIP</a></div></section>
<section class="chapter"><h2>Installations and networks</h2><p>Clean installations of all seven frameworks and eight diagnostic traces across four network profiles.</p>
<div class="links"><a class="text" href="benchmarks/Install-checks.html">Install report</a><a class="text" href="benchmarks/Install-evidence.zip">Install ZIP</a><a class="text" href="benchmarks/Network-checks.html">Network report</a><a class="text" href="benchmarks/Network-controls.json">Controls</a><a class="text" href="benchmarks/Network-evidence.zip">Network ZIP</a></div></section>
<section class="chapter"><h2>Server and commerce diagnostics</h2><p>Both short runs exceeded the idle CPU limit. They document behaviour under load and are excluded from the scores.</p>
<div class="links"><a class="text" href="benchmarks/Server-check.html">Server report</a><a class="text" href="benchmarks/Commerce-check.html">Commerce report</a></div></section>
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

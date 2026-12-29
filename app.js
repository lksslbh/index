'use strict';
const db = window.KRATE_INDEX;
const $ = id => document.getElementById(id);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const glyphs = {
  search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0',
  filter:'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  down:'M6 9l6 6 6-6',order:'M3 5h11M3 11h8M3 17h5M18 5v15m-4-4 4 4 4-4',
  cols:'M3 4h18v16H3zM9 4v16M15 4v16',download:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',
  code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  right:'M9 6l6 6-6 6', close:'M5 5l14 14M19 5 5 19',arrow:'M5 12h14m-6-6 6 6-6 6',
  sort:'M8 9l4-4 4 4m-8 6 4 4 4-4',asc:'M12 20V4m-6 6 6-6 6 6',desc:'M12 4v16m-6-6 6 6 6-6',
  external:'M7 17 18 6M8 6h10v10',star:'M12 2l3.2 6.5 7.1 1-5.1 5 .9 7.2-6.1-3.4-6.3 3.4 1.2-7.2-5.2-5 7.1-1Z',
  github:'M9 22v-3.6c-4 .9-4-1.8-5.6-2.2M15.5 22v-3.8c0-1-.3-1.8-.9-2.2 3-.3 6.4-1.4 6.4-6.7 0-1.4-.5-2.6-1.4-3.5.2-.7.5-2.1-.2-3.5 0 0-1.2-.4-3.8 1.4a13 13 0 0 0-7.2 0C5.8 1.9 4.6 2.3 4.6 2.3c-.7 1.4-.4 2.8-.2 3.5C3.5 6.7 3 7.9 3 9.3 3 14.6 6.4 15.7 9.5 16c-.5.4-.7 1.2-.7 2.2',
};
const icon = k => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyphs[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(i => i.outerHTML = icon(i.dataset.icon));
const sheets = {all:'All tools',web:'Web',tooling:'Build tools',server:'Servers',engine:'JS engines',runtime:'Runtimes',native:'Desktop'};
const primary = {all:'Tool',web:'Framework',tooling:'Build tool',server:'Server',engine:'Engine',runtime:'Runtime',native:'Toolkit'};
const colors = {'Rust':'#b65c39','TypeScript':'#3073b7','JavaScript':'#edcc29','Go':'#00a9ca','C++':'#ea5389','C':'#555','Python':'#3777a8','Dart':'#20b4ac','C#':'#5d9925'};
const params = new URLSearchParams(location.search);
let sheet = Object.hasOwn(sheets,params.get('sheet')) ? params.get('sheet') : 'all';
let sort='name',desc=false,columns=[],visible=[],chosen=new Set(),options={},cohort;
const members = k => db.tools.filter(e=>k==='all' || e.tabs.includes(k));
const short = n => new Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1}).format(n);
const nice = k => k.replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());
const date = new Date(db.snapshot+'T00:00:00Z').toLocaleDateString('en-GB',{dateStyle:'medium',timeZone:'UTC'});
const repoLink = e => '<a class="source" href="https://github.com/'+e.repo+'">'+esc(e.repo)+' '+icon('external')+'</a>';
const logo = e => db.icons.includes(e.icon) ? '<img width="23" height="23" alt="" src="assets/'+e.icon+'.svg">' : '<b class="letter '+e.icon+'">'+esc(e.name[0])+'</b>';
const entry = e => cohort?.entries[e.id];
const raw = (e,k) => {
  if(k==='category') return sheets[sheet==='all'?e.tabs[0]:sheet];
  if(k==='owner') return e.repo.split('/')[0];
  if(k==='index') return entry(e)?.index;
  if(k==='version') return entry(e)?.version;
  if(k.startsWith('axis:')) return entry(e)?.axes[k.slice(5)];
  if(k.startsWith('metric:')) return entry(e)?.metrics[k.slice(7)];
  return e[k];
};
function display(e,k){
  const v=raw(e,k);
  if(k==='name') return '<button class="detail" data-open="'+e.id+'">'+logo(e)+'<span>'+esc(v)+'</span></button>';
  if(k==='repo') return repoLink(e);
  if(k==='language' && v) return '<span class="language"><i style="background:'+(colors[v]||'#878c9a')+'"></i>'+esc(v)+'</span>';
  if(k==='category') return '<span class="tag">'+esc(v)+'</span>';
  if(k==='stars') return '<span class="stars" title="'+v.toLocaleString('en')+' GitHub stars">'+icon('star')+short(v)+'</span>';
  if(k==='index' && entry(e)?.failed.length) return '<span class="failed">Ineligible</span>';
  if(v==null) return '<span class="missing" title="'+(k==='license'?'No single SPDX identifier':'No published measurement')+'">—</span>';
  return esc(typeof v==='number' && k!=='created' ? +v.toFixed(2) : v);
}
function colMenu(){
  $('pick').innerHTML='<strong>Visible columns</strong>'+Object.entries(options).filter(([k])=>k!=='name').map(([k,v])=>
    '<label><input type="checkbox" value="'+k+'" '+(columns.includes(k)?'checked':'')+'>'+esc(v)+'</label>').join('')+'<button id="defaults">Restore defaults</button>';
  $('defaults').onclick=()=>{columns=initial();colMenu();render()};
}
function initial(){
  return ['name',sheet==='all'?'category':'stack','language','license','created','stars',...(sheet==='all'?['repo']:['index'])];
}
function setSheet(key,first=false){
  sheet=key;
  cohort=db.results.find(c=>c.track===sheet);
  columns=initial();
  options={name:primary[sheet],category:'Category',stack:'Stack',language:'Repo language',license:'License',created:'Created',stars:'Stars',repo:'Repository',owner:'Owner'};
  if(sheet!=='all'){
    delete options.category;
    Object.assign(options,{index:'Index',version:'Tested version'});
    for(const axis of Object.keys(db.weights)) options['axis:'+axis]=nice(axis);
    for(const m of Object.values(db.profiles[sheet].metrics).flat()) options['metric:'+m.name]=nice(m.name);
  }
  $('sheets').innerHTML=Object.entries(sheets).map(([k,v])=>'<button data-sheet="'+k+'" '+(k===sheet?'aria-current="page"':'')+'>'+v+'<span>'+members(k).length+'</span></button>').join('');
  $('sheets').querySelector('[aria-current]').scrollIntoView({inline:'nearest',block:'nearest'});
  const languages=[...new Set(members(sheet).map(e=>e.language).filter(Boolean))].sort();
  $('filter').innerHTML='<option value="">All languages</option>'+languages.map(l=>'<option>'+esc(l)+'</option>').join('');
  $('order').innerHTML='<option value="name">Name A–Z</option><option value="-name">Name Z–A</option><option value="-stars">Most stars</option><option value="-created">Newest repo</option><option value="created">Oldest repo</option>'+(cohort?'<option value="-index">Highest index</option>':'');
  $('q').value=first?params.get('q')||'':'';
  if(first && languages.includes(params.get('lang'))) $('filter').value=params.get('lang');
  const by=first?params.get('by')||'name':'name';
  sort=Object.hasOwn(options,by.replace(/^-/,""))?by.replace(/^-/,""):'name';
  desc=by.startsWith('-');
  chosen.clear();
  $('context').hidden=key==='all';
  $('context').innerHTML=key==='all'?'':'<span>'+esc(cohort?.environment || db.profiles[key].protocol.split('. ')[0]+'.')+'</span><button id="workload">View protocol '+icon('arrow')+'</button>';
  if($('workload')) $('workload').onclick=method;
  $('status').innerHTML='<i></i>'+(cohort?'Published cohort':key==='all'&&db.results.length?'View protocols':'No results yet');
  $('foot').textContent='GitHub metadata · '+date;
  colMenu();render();
}
function updateURL(){
  const url=new URL(location.href);
  url.search='';
  if(sheet!=='all') url.searchParams.set('sheet',sheet);
  if($('q').value) url.searchParams.set('q',$('q').value);
  if($('filter').value) url.searchParams.set('lang',$('filter').value);
  if(sort!=='name'||desc) url.searchParams.set('by',(desc?'-':'')+sort);
  if(location.protocol!=='file:') history.replaceState(null,'',url);
}
function render(){
  const terms=$('q').value.trim().toLowerCase().split(/\s+/);
  visible=members(sheet).filter(e=>{
    const hay=[e.name,e.repo,e.stack,e.language,e.license,...e.tabs.map(t=>sheets[t])].join(' ').toLowerCase();
    return terms.every(v=>hay.includes(v)) && (!$('filter').value||e.language===$('filter').value);
  }).sort((a,b)=>{
    const x=raw(a,sort),y=raw(b,sort);
    const diff=typeof x==='number'?x-y:String(x).localeCompare(String(y),'en',{numeric:true,sensitivity:'base'});
    return (x==null||y==null?Number(x==null)-Number(y==null):diff*(desc?-1:1))||a.name.localeCompare(b.name,'en');
  });
  const code=(desc?'-':'')+sort;
  $('order').querySelector('.custom')?.remove();
  if(![...$('order').options].some(o=>o.value===code)){
    const custom=new Option(options[sort]+(desc?' ↓':' ↑'),code);
    custom.className='custom';$('order').add(custom);
  }
  $('order').value=code;
  $('heads').innerHTML='<tr><th class="select"><span class="sr">Compare</span></th>'+columns.map(k=>
    '<th scope="col" aria-sort="'+(sort===k?(desc?'descending':'ascending'):'none')+'"><button data-sort="'+k+'">'+esc(options[k])+icon(k===sort?(desc?'desc':'asc'):'sort')+'</button></th>').join('')+'<th></th></tr>';
  $('rows').innerHTML=visible.map(e=>'<tr data-id="'+e.id+'"><td class="select"><input type="checkbox" value="'+e.id+'" aria-label="Compare '+esc(e.name)+'"></td>'+
    columns.map(k=>'<td>'+display(e,k)+'</td>').join('')+'<td><button class="expand" data-open="'+e.id+'" aria-label="View '+esc(e.name)+'">'+icon('right')+'</button></td></tr>').join('');
  $('empty').hidden=visible.length>0;
  $('counter').textContent=visible.length+' of '+members(sheet).length+' tools';
  updateSelection();updateURL();
}
function updateSelection(){
  for(const input of $('rows').querySelectorAll('input')){
    input.checked=chosen.has(input.value);input.disabled=!input.checked&&chosen.size>=4;
    input.closest('tr').classList.toggle('checked',input.checked);
  }
  $('compare').hidden=!chosen.size;
  $('selected').textContent=chosen.size+' of 4 selected';
  $('show').disabled=chosen.size<2;
}
const dialog=document.querySelector('dialog');
function modal(title,html){
  $('title').textContent=title;$('body').innerHTML=html;
  dialog.showModal();$('body').scrollTop=0;
}
function breakdown(items){
  return '<dl>'+items.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>';
}
function detail(id){
  const e=db.tools.find(t=>t.id===id);
  const relevant=sheet==='all'?e.tabs:[sheet];
  let html='<div class="ident">'+logo(e)+repoLink(e)+'</div>'+breakdown([['Stack',esc(e.stack)],['Repository language',display(e,'language')],['GitHub license ID',display(e,'license')],['Repository created',e.created],['Stars',e.stars.toLocaleString('en')]]);
  for(const key of relevant){
    const p=db.profiles[key],c=db.results.find(v=>v.track===key),r=c?.entries[e.id];
    html+='<h3>'+esc(p.title)+'</h3>';
    if(!r) html+='<p>No results published for this entry. Eligibility still needs verification.</p>';
    else html+='<p>'+esc(c.environment)+' · '+esc(r.version)+' · <a href="'+esc(c.evidence)+'">Evidence</a></p>'+
      breakdown([['Index',r.failed.length?'Ineligible · '+esc(r.failed.join(', ')):r.index.toFixed(2)],...Object.entries({...r.axes,...r.metrics}).map(([k,v])=>[nice(k),esc(+v.toFixed(3))])]);
    html+='<p>'+esc(p.protocol)+'</p><button class="text" data-link="'+key+'">Open '+sheets[key]+' sheet '+icon('arrow')+'</button>';
  }
  html+='<p class="note">GitHub metadata describes the linked repository as of '+date+'. A component may share its repository with other projects. Language and license detection apply to the repository as a whole.</p>';
  modal(e.name,html);
}
function method(){
  const keys=sheet==='all'?Object.keys(db.profiles):[sheet];
  modal('Methodology','<p>Each sheet defines a separate task. Tools are candidates until their implementation and test environment have been reviewed. A dash means no value is available.</p>'+
    '<h3>Index weights · experimental '+db.version+'</h3><div class="weights">'+Object.entries(db.weights).map(([k,w])=>'<div><span>'+nice(k)+'</span><meter max="30" value="'+w+'"></meter><b>'+w+'%</b></div>').join('')+'</div>'+
    '<p>All required checks must pass. The index combines pass rates and measurements on fixed scales. Experience covers usability or compatibility, depending on the task. Repository stars, age and language do not affect scores.</p>'+
    '<p>Only compare results within the same workload, hardware, software and measurement conditions. Inspect paired differences and missing coverage before drawing conclusions.</p>'+
    keys.map(k=>{const p=db.profiles[k];return '<details '+(keys.length===1?'open':'')+'><summary>'+esc(p.title)+'</summary><p>'+esc(p.protocol)+'</p><h4>Required checks</h4><p>'+p.required.map(x=>nice(x.replaceAll('-',' '))).join(' · ')+'</p><h4>Raw measurements</h4><p>'+Object.values(p.metrics).flat().map(m=>nice(m.name)).join(' · ')+'</p></details>'}).join('')+
    '<p>This personal index is maintained by Lukas (@lksslbh), a contributor to Krate. Krate is included in the comparisons. The weights and scoring anchors are provisional.</p><a class="text" href="https://github.com/lksslbh/index/blob/main/tools/references/methodology.md">Full methodology '+icon('external')+'</a>');
}
function dictionary(){
  const fields=Object.entries(db.catalog).flatMap(([group,c])=>Object.entries(c.fields).map(([key,[unit,def]])=>({group,key:nice(key),unit,def,tracks:c.tracks})));
  modal('Metric glossary','<p>Browse the measurement catalogue. Only the checks and metrics in a sheet’s protocol contribute to the index.</p><label class="search"><i>'+icon('search')+'</i><input id="lookup" type="search" aria-label="Search metrics" placeholder="Search names, groups or definitions"></label><label class="limit"><input id="limit" type="checkbox" '+(sheet==='all'?'disabled':'checked')+'> Only metrics for '+sheets[sheet]+'</label><p id="total"></p><div id="definitions"></div>');
  function redraw(){
    const query=$('lookup').value.toLowerCase().trim();
    const found=fields.filter(f=>(!$('limit').checked||f.tracks.includes('*')||f.tracks.includes(sheet))&&[f.group,f.key,f.unit,f.def].join(' ').toLowerCase().includes(query));
    $('total').textContent=found.length+' of '+fields.length+' fields';
    $('definitions').innerHTML=found.map(f=>'<article><small>'+esc(f.group)+'</small><h4>'+esc(f.key)+' <em>'+esc(f.unit)+'</em></h4><p>'+esc(f.def)+'</p></article>').join('');
  }
  $('lookup').oninput=$('limit').onchange=redraw;redraw();$('lookup').focus();
}
function compare(){
  const group=[...chosen].map(id=>db.tools.find(e=>e.id===id));
  const keys=Object.keys(options).slice(1);
  modal('Compare tools','<p>'+esc(sheets[sheet])+' · '+(cohort?esc(cohort.environment):'Project details only. No scores are available in this view.')+'</p><div class="matrix"><table><thead><tr><th>Field</th>'+group.map(e=>'<th>'+esc(e.name)+'</th>').join('')+'</tr></thead><tbody>'+keys.map(k=>'<tr><th>'+esc(options[k])+'</th>'+group.map(e=>'<td>'+display(e,k)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');
}
function download(){
  const csv=rows=>rows.map(values=>values.map(v=>{
    const s=String(v??'');return '"'+(/^[=+@\-\t\r]/.test(s)?"'":"")+s.replaceAll('"','""')+'"';
  }).join(',')).join('\r\n');
  const text=csv([columns.map(k=>options[k]),...visible.map(e=>columns.map(k=>k==='index'&&entry(e)?.failed.length?'Ineligible':raw(e,k)))]);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));
  a.download='framework-index-'+sheet+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
$('sheets').onclick=e=>{const btn=e.target.closest('[data-sheet]');if(btn){setSheet(btn.dataset.sheet);$('sheets').querySelector('[aria-current]').focus({preventScroll:true})}};
$('heads').onclick=e=>{const k=e.target.closest('[data-sort]')?.dataset.sort;if(k){desc=k===sort?!desc:['stars','created','index'].includes(k);sort=k;render();$('heads').querySelector('[data-sort="'+k+'"]').focus({preventScroll:true})}};
$('rows').onclick=e=>{const id=e.target.closest('[data-open]')?.dataset.open;if(id) detail(id)};
$('rows').onchange=e=>{const t=e.target;if(t.checked) chosen.add(t.value);else chosen.delete(t.value);updateSelection()};
$('body').onclick=e=>{const k=e.target.closest('[data-link]')?.dataset.link;if(k){dialog.close();setSheet(k)}};
$('method').onclick=$('status').onclick=method;
$('dictionary').onclick=dictionary;
$('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('q').oninput=$('filter').onchange=render;
$('order').onchange=e=>{sort=e.target.value.replace(/^-/,'');desc=e.target.value.startsWith('-');render()};
$('clear').onclick=()=>{chosen.clear();updateSelection()};
$('show').onclick=compare;
$('csv').onclick=download;
$('reset').onclick=()=>{$('q').value=$('filter').value='';render();$('q').focus()};
function picker(open){
  $('pick').hidden=!open;$('columns').setAttribute('aria-expanded',String(open));
}
$('columns').onclick=()=>picker($('pick').hidden);
$('pick').onchange=e=>{
  const k=e.target.value;
  if(e.target.checked)columns.push(k);
  else columns=columns.filter(v=>v!==k);
  render();
};
document.addEventListener('click',e=>{if(!e.target.closest('.columns'))picker(false)});
document.addEventListener('keydown',e=>{
  if(dialog.open)return;
  if(e.key==='Escape') picker(false);
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!['INPUT','SELECT'].includes(e.target.tagName)){e.preventDefault();$('q').focus()}
});
$('subtitle').textContent='Explore '+db.tools.length+' tools across '+Object.keys(db.profiles).length+' benchmark sheets. Select up to four to compare.';
setSheet(sheet,true);

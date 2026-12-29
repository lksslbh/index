const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs'),{pathToFileURL}=require('node:url');
(async()=>{
const b=await chromium.launch();
try{
const p=await b.newPage({viewport:{width:1440,height:970}}),errors=[];
p.on('pageerror',e=>{errors.push(e.message);console.error(e)});
const url=pathToFileURL(process.cwd()+'/docs/index.html').href;
await p.goto(url);p.setDefaultTimeout(3000);
const txt=sel=>p.locator(sel).innerText();
const count=sel=>p.locator(sel).count();
assert.equal(await txt('#heading'),'Web frameworks');assert.equal(await count('#rows tr'),14);
assert.ok((await p.title()).startsWith('Web Analysis'));
assert.equal(await count('.news-grid > *'),3);
assert.equal(await count('.updates a'),3);
assert.equal(await p.isVisible('#table-panel'),false);
assert.equal(await p.isVisible('#details-panel'),true);
assert.equal(await count('header a[href*="github.com"]'),1);
assert.match(await p.locator('.tools').getAttribute('href'),/tree\/benchmarking-tools\/tools$/);
await p.click('#theme');
assert.equal(await p.getAttribute('html','data-theme'),'dark');
const homeStories=await p.locator('.story').evaluateAll(links=>links.map(a=>[a.href,a.querySelector('h3').textContent]));
assert.equal(homeStories.length,2);
assert.equal(await p.getAttribute('#news-heading a','href'),'?page=news');
await p.click('#news-link');
assert.equal(await txt('h1'),'News');
assert.equal(await p.getAttribute('#news-link','aria-current'),'page');
assert.equal(await count('.updates a'),3);
const newsRows=await p.locator('.news-row').evaluateAll(links=>links.map(a=>[a.href,a.querySelector('h2').textContent]));
assert.ok(newsRows.length>2);
await p.getByRole('button',{name:'Framework news'}).click();
assert.deepEqual(await p.locator('.news-row:visible h2').allTextContents().then(items=>items.slice(0,2)),homeStories.map(s=>s[1]));
await p.getByRole('button',{name:'Guides'}).click();
assert.ok(await count('.news-row:visible')>0);
await p.getByRole('button',{name:'All posts'}).click();
assert.equal(await count('.news-row:visible'),newsRows.length);
await p.setViewportSize({width:320,height:760});
const fits=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
assert.ok(await fits());
for(const [link,title] of newsRows){
 await p.goto(link);
 assert.equal(await txt('article h1'),title);
 assert.ok(await fits());
 if(homeStories.some(([href])=>href===link))assert.match(await p.getAttribute('.article-links a','href'),/^https:/);
}
await p.click('#news-link');
await p.locator('a[href*="post=project-requirements"]').click();
await p.click('.article-links a');
await p.waitForSelector('#chart-project-requirements');
assert.ok(await fits());
await p.setViewportSize({width:1440,height:970});
await p.goto(url);
await p.locator('.story').first().click();
assert.equal(await txt('article h1'),homeStories[0][1]);
assert.equal(await p.getAttribute('html','data-theme'),'dark');
await p.click('#method');
assert.match(await txt('#scoring'),/Index = 20% tests/);
assert.equal(await count('.chapter:not(#maintenance) details dt'),90);
assert.doesNotMatch(await p.locator('.reading').textContent(),/undefined/);
assert.equal(await p.getAttribute('html','data-theme'),'dark');
await p.click('.contents a[href="#maintenance"]');
assert.match(p.url(),/#maintenance/);
await p.click('#dictionary');
assert.equal(await count('#chart-metrics dt')>20,true);
assert.equal(await count('.chapter:not(#chart-metrics) dt'),285);
await p.fill('#lookup','memory');
assert.ok(await count('.chapter dt')>0);
await p.fill('#lookup','nonexistentfield');
assert.equal(await count('.chapter'),0);
await p.fill('#lookup','');
await p.setViewportSize({width:320,height:750});
assert.ok(await p.locator('#chart-metrics dt').first().evaluate(e=>e.getBoundingClientRect().right<=innerWidth));
await p.selectOption('#scope','native');
assert.ok(await count('.chapter:not(#chart-metrics) dt')<285);
await p.setViewportSize({width:1440,height:970});
await p.goto(url);
await p.click('#theme');
assert.equal(await p.getAttribute('html','data-theme'),'light');
const limits=()=>p.locator('.criteria input').evaluateAll(inputs=>inputs.map(i=>i.value));
await p.click('[data-preset=balanced]');
assert.deepEqual(await limits(),['2500','640','75']);
await p.fill('#time-limit','2000');
assert.equal(await count('.presets [aria-pressed=true]'),0);
await p.click('#view-table');await p.click('#view-charts');
assert.deepEqual(await limits(),['2000','640','75']);
await p.click('[data-sheet=server]');
assert.deepEqual(await limits(),['','','']);
await p.click('[data-sheet=web]');
assert.deepEqual(await limits(),['2000','640','75']);
await p.click('#reset-limits');
await p.fill('#time-limit','0');
assert.match(await txt('#matches'),/0 of 14/);
await p.fill('#time-limit','999999');
assert.equal(await count('#matches a'),14);
await p.fill('#ram-limit','0');
assert.equal(await count('#matches a'),0);
await p.click('#reset-limits');
assert.equal(await p.inputValue('#ram-limit'),'');
await p.click('.contents a[href="#chart-code-quality"]');
await p.locator('#chart-code-quality .metric-row').first().focus();
assert.match(await txt('#result-tip'),/changes passed.*Rank.*median/);
await p.keyboard.press('Escape');
assert.ok(!await p.isVisible('#result-tip'));
await p.goto(url);
for (const key of ['web','server','tooling','engine','runtime','native']){
 await p.click('[data-sheet='+key+']');
 for(const [key,filled] of Object.entries({balanced:[true,true,true],fast:[true,false,false],lean:[false,true,false],strict:[false,false,true]})){
   await p.click('[data-preset='+key+']');
   assert.deepEqual((await limits()).map(Boolean),filled);
   assert.equal(await count('.presets [aria-pressed=true]'),1);
   const text=await txt('#matches');
   assert.match(text,/in this simulation/);
   assert.equal(parseInt(text),await count('#matches a'));
 }
 await p.click('#reset-limits');
 assert.deepEqual(await limits(),['','','']);
 assert.equal(await count('.chart'),3);
 assert.equal(await count('.contents a'),await count('.chart-grid section'));
 const colorSet=await p.locator('#chart-test-pass-rate .track i').evaluateAll(items=>items.map(i=>i.style.getPropertyValue('--project')+i.dataset.motif));
 assert.equal(new Set(colorSet).size,colorSet.length);
 assert.ok(await count('.metric-card')>=8);
 assert.equal(await count('.metric-card .sample-tag'),await count('.metric-card'));
 const rankings=await p.locator('.metric-card').evaluateAll(cards=>cards.map(c=>[c.querySelector('p').textContent,
   [...c.querySelectorAll('.metric-row > b:last-child')].map(b=>Number(b.textContent.replaceAll(',','')))]));
 for(const [summary,vals] of rankings){
   assert.equal(vals.length,await count('#rows tr'));
   assert.ok(vals.every((v,i)=>!i||(summary.includes('Lower')?v>=vals[i-1]:v<=vals[i-1])));
 }
 const target=await p.locator('.metric-row').first().getAttribute('href');
 await p.locator('.metric-row').first().click();
 assert.equal(new URL(p.url()).search,target);
 assert.ok(await p.isVisible('#profile'));
 assert.ok(await count('.measurement')>=5);
 await p.goBack();
 await p.click('[data-sheet='+key+']'); // file: URLs cannot persist the sheet
 assert.equal(await count('.chart .sample-tag'),3);
 const rows=await p.locator('#rows tr').evaluateAll(rs=>rs.map(r=>{
   const keys=[...document.querySelectorAll('#heads button')].map(b=>b.dataset.sort);
   return Object.fromEntries([['id',r.dataset.id],...keys.map((k,i)=>[k,Number(r.cells[i+1].innerText.replaceAll(',',''))])]);
 }));
 assert.ok(rows.every((r,i)=>!i||rows[i-1].index>=r.index));
 const total=await p.locator('.metric-card').first().locator('.metric-row').evaluateAll(links=>links.map(a=>[
   a.dataset.inspect,[...a.querySelectorAll('.track i')].reduce((sum,i)=>sum+parseFloat(i.style.width),0)
 ]));
 for(const [id,score] of total)assert.ok(Math.abs(score-rows.find(r=>r.id===id).index)<=.051);

 assert.ok(rows.every(r=>r['metric:peak_rss_mib']>=r['metric:median_rss_mib']));
 assert.equal(await count('.chart select'),0);
 assert.deepEqual(await p.locator('.chart h2').allTextContents(),['Index','Speed','Memory']);
 const brands=await p.locator('#chart-test-pass-rate .metric-row').evaluateAll(links=>Object.fromEntries(links.map(link=>{
   const bar=link.querySelector('.track i');
   return [link.dataset.inspect,[bar.style.getPropertyValue('--project'),bar.dataset.motif]];
 })));
 if(key==='native'){
   const variants=['krate-native-cpu','krate-native-gpui','krate-webview'].map(id=>brands[id]);
   assert.ok(variants.every(([color])=>color==='#fa7814'));
   assert.equal(new Set(variants.map(v=>v[1])).size,3);
 }
 for(const k of ['index','speed','memory']){
   const list=await p.locator('[data-axis="'+k+'"]').evaluateAll(bars=>bars.map(bar=>{
     const stick=bar.querySelector('.stick');
     return [bar.dataset.project,Number(bar.querySelector('strong').textContent),
       [stick.style.getPropertyValue('--project'),stick.dataset.motif]];
   }));
   const col=k==='index'?'index':'axis:'+k;
   assert.deepEqual(list.map(t=>t[1]),rows.map(t=>t[col]).sort((a,b)=>b-a).slice(0,6),key+' '+k);
   for(const [id,v,brand] of list){
     assert.equal(rows.find(r=>r.id===id)[col],v);
     assert.deepEqual(brand,brands[id]);
   }
 }
 await p.click('[data-zoom=index]');
 assert.equal(await count('.ranklist a'),rows.length);await p.locator('.ranklist a').first().click();
 assert.match(await txt('.profile-status'),/Fictional scores/);await p.goBack();
 console.log(key,rows.length,'matched table, charts, expanded view and details');
}
await p.click('[data-sheet=web]');
await p.locator('.bar-item').first().hover();assert.ok(await p.isVisible('#tooltip'));
await p.locator('.bar-item').first().focus();await p.keyboard.press('Enter');await p.waitForSelector('#profile');await p.goBack();
await p.click('#view-table');
assert.ok(await p.isVisible('#table-panel'));
await p.keyboard.press('ArrowLeft');assert.ok(await p.isVisible('#details-panel'));
await p.keyboard.press('ArrowRight');assert.ok(await p.isVisible('#table-panel'));
await p.click('button[data-sort="axis:speed"]');assert.equal(await p.locator('#rows tr').first().getAttribute('data-id'),await p.locator('[data-axis=speed]').first().getAttribute('data-project'));
await p.fill('#q','Krate');assert.equal(await count('#rows tr'),1);await p.fill('#q','notfound');assert.equal(await count('#rows tr'),0);await p.click('#reset');
await p.selectOption('#filter','TypeScript');assert.ok(await count('#rows tr')<14);await p.selectOption('#filter','');
await p.click('#columns');await p.click('#pick input[value=owner]');await p.click('#columns');assert.equal(await count('button[data-sort=owner]'),1);
for(let i=0;i<2;i++)await p.locator('#rows input').nth(i).check();
await p.click('#show');assert.match(await txt('#body'),/fictional/);await p.click('#close');await p.click('#clear');
const [d]=await Promise.all([p.waitForEvent('download'),p.click('#csv')]);const csv=fs.readFileSync(await d.path(),'utf8');assert.ok(csv.includes('Sample Index')&&csv.includes('Fictional preview'));assert.match(d.suggestedFilename(),/sample/);
await p.click('#sample-switch');assert.equal(await count('.chart'),0);assert.equal(await count('.total-score'),0);assert.match(await txt('#subtitle'),/No measured/);
await p.click('[data-sheet=runtime]');assert.equal(await count('.chart'),0);await p.click('#sample-switch');
await p.click('[data-sheet=all]');assert.equal(await count('.chart'),0);assert.equal(await count('#rows tr'),48);
await p.goto(url+'?view=table#analysis');
assert.ok(await p.isVisible('#table-panel'));
await p.goto(url+'?demo=0');
assert.equal(await count('.metric-card'),0);
assert.equal(await count('.bar-item'),0);
assert.ok(await p.isVisible('#table-panel'));
await p.goto(url);
for(const width of [1280,1024,768,390,320]){
 await p.setViewportSize({width,height:844});
 await p.evaluate(()=>window.scrollTo(0,0));
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'page overflow '+width);
 if(width<981){
   for(let i of [1,2,0]){
     await p.locator('#switcher button').nth(i).click();
     await p.waitForFunction(n=>Math.abs(document.querySelectorAll('.chart')[n].getBoundingClientRect().x-document.querySelector('#charts').getBoundingClientRect().x)<2,i);
   }
 }
}
// Follow actual directory links, including every multi-workload project.
await p.goto(url+'?sheet=all');
const tools=await p.locator('.detail').evaluateAll(links=>links.map(a=>[a.href,a.querySelector("span").textContent]));
assert.equal(tools.length,48);
let profiles=0;
for(const [link,name] of tools){
 await p.goto(link);
 const tracks=await p.locator('.workloads a').evaluateAll(links=>links.map(a=>a.href));
 for(const track of tracks){
  await p.goto(track);
  assert.equal(await txt('h1'),name);
  const n=await count('.standings-list a');
  assert.ok(n>1);
  assert.equal(await count('.point'),n);
  assert.equal(await count('.spread'),3);
  assert.equal(await count('.point.target'),1);
  assert.equal(await txt('.standings-list [aria-current] span'),name);
  assert.equal(await txt('.standings-list [aria-current] b:last-child'),await txt('.score-strip strong:first-of-type >> nth=0'));
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'profile overflow '+track);
  profiles++;
 }
}
console.log(profiles,'workload profiles across',tools.length,'tools verified at 320px');
await p.setViewportSize({width:1320,height:870});
await p.goto(url+'?tool=krate');
await p.selectOption('#pair','1');
assert.equal(await txt('.y-axis'),'Interaction · p95 (ms)');
await p.selectOption('#rank-by','speed');
assert.equal(await txt('.standings-list [aria-current] b:last-child'),await p.locator('.score-strip strong').nth(1).innerText());
await p.click('#method');assert.match(await txt('#maintenance'),/Code quality/);await p.goBack();
await p.click('#preview-profile');
await p.waitForURL(/demo=0/);
assert.equal(await count('.point,.score-strip,.spread,.measurement'),0);
await p.click('.workloads a:nth-child(2)');
assert.match(p.url(),/sheet=tooling&demo=0/);
await p.click('#preview-profile');await p.waitForSelector('.point');
await p.selectOption('#jump',{label:'Next.js'});
await p.waitForURL(/tool=next-js&sheet=tooling/);
await p.click('.standings-list a:not([aria-current])');
assert.notEqual(await txt('h1'),'Next.js');
await p.goto(url+'?tool=opon&sheet=all');
assert.ok(await p.isVisible('.point.target'));
assert.equal(await p.locator('.project-name img').getAttribute('src'),'assets/opon.svg');
assert.ok(await p.locator('.project-name img').evaluate(el=>el.naturalWidth>0));
assert.doesNotMatch(await txt('main'),/capability|functionality|efficiency/i);
await p.locator('.protocol summary').first().click();
assert.equal(await count('.task-list section>div'),24);
const passed=await count('.task-list section span:text-is("Passed")');
await p.selectOption('#rank-by','quality');
assert.equal(Number((passed*100/24).toFixed(1)),Number(await txt('.standings-list [aria-current] b:last-child')));
assert.ok(await p.locator('.standings-list [aria-current] i').evaluate(el=>el.style.getPropertyValue('--color')==='#fa7814'));
await p.goto(url+'?tool=unknown');
assert.ok(await p.isVisible('#charts'));
// A browser-only fixture checks missing data without running any workloads.
const snapshot=fs.readFileSync('docs/snapshot.js','utf8');
const maintenance={};
for(const task of ['extend','repair','upgrade','refactor']){
 for(let n=1;n<=6;n++)maintenance[task+'-'+n]={acceptance:task!=='repair',regressions:true,detects_fault:true,rebuild:true,evidence:task+'-'+n};
}
const fixture={
 version:'example',index:76.5,failed:[],maintenance,axes:{functionality:90,quality:75,speed:80,memory:70,resources:60},
 metrics:{cold_lcp_ms:1250,interaction_p95_ms:90,loaded_js_kib:70,total_transfer_kib:350,median_rss_mib:150,peak_rss_mib:320}
};
const results=[{track:'web',environment:'UI fixture',evidence:'#',entries:{krate:fixture,astro:fixture}}];
await p.route('**/snapshot.js*',r=>r.fulfill({contentType:'text/javascript',body:snapshot+'\nwindow.KRATE_INDEX.results='+JSON.stringify(results)+';'}));
await p.goto(url+'?tool=krate');
assert.match(await txt('.profile-status'),/UI fixture/);
assert.equal(await count('.sample-tag,#preview-profile'),0);
assert.match(await txt('main'),/Code quality/);
assert.equal(await count('.measurement'),6);
await p.goto(url);
assert.equal(await count('.sample-tag'),0);
assert.equal(await count('.chart select'),0);
for(const axis of ['index','speed','memory'])assert.equal(await count('[data-axis='+axis+']'),2);
await p.click('#view-table');
assert.equal(await count('#rows tr[data-id=krate] .missing'),0);
assert.ok(await count('#rows tr[data-id=nuxt] .missing')>=6);
assert.deepEqual(errors,[]);console.log('News, presets, search, sort, filter, keyboard, comparison, CSV, toggle and layout checks passed')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

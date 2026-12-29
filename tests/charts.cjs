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
await p.click('#method');
assert.match(await txt('#body'),/Capability = 40% Functionality/);
await p.click('#close');
for (const key of ['web','server','tooling','engine','runtime','native']){
 await p.click('[data-sheet='+key+']');
 assert.equal(await count('.chart'),3);
 assert.equal(await count('.metric-card'),6);
 assert.equal(await count('.metric-card .sample-tag'),6);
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
 assert.equal(await count('.measurement'),4);
 await p.goBack();
 await p.click('[data-sheet='+key+']'); // file: URLs cannot persist the sheet
 assert.equal(await count('.chart .sample-tag'),3);
 const rows=await p.locator('#rows tr').evaluateAll(rs=>rs.map(r=>[r.dataset.id,Number(r.querySelector('.total-score').textContent),...[...r.querySelectorAll('.cell-score')].map(v=>Number(v.textContent))]));
 for(const [id,score,c,s,e] of rows)assert.equal(score,(4*c+3*s+3*e)/10,id);
 assert.ok(rows.every((row,i)=>!i||rows[i-1][1]>=row[1]));
 for(const [i,k] of ['capability','speed','efficiency'].entries()){
   const list=await p.locator('[data-axis='+k+']').evaluateAll(bars=>bars.map(bar=>[bar.dataset.project,Number(bar.querySelector('strong').textContent)]));
   assert.deepEqual(list.map(t=>t[1]),rows.map(t=>t[i===0?1:i+2]).sort((a,b)=>b-a).slice(0,6));
   for(const [id,v] of list)assert.equal(rows.find(r=>r[0]===id)[i===0?1:i+2],v);
 }
 await p.click('[data-zoom=capability]');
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
const [d]=await Promise.all([p.waitForEvent('download'),p.click('#csv')]);const csv=fs.readFileSync(await d.path(),'utf8');assert.ok(csv.includes('Sample Capability')&&csv.includes('Fictional preview'));assert.match(d.suggestedFilename(),/sample/);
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
  assert.equal(await count('.spread'),4);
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
assert.equal(await txt('.y-axis'),'Capability →');
await p.selectOption('#rank-by','speed');
assert.equal(await txt('.standings-list [aria-current] b:last-child'),await p.locator('.score-strip strong').nth(2).innerText());
await p.click('#method');assert.match(await txt('#body'),/Capability/);await p.click('#close');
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
await p.goto(url+'?tool=unknown');
assert.ok(await p.isVisible('#charts'));
assert.deepEqual(errors,[]);console.log('Search, sort, filter, keyboard, comparison, CSV, toggle, mobile charts and layout checks passed')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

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
 await p.locator('.metric-row').first().click();assert.match(await txt('#body'),/Capability/);await p.click('#close');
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
 assert.equal(await count('.ranklist button'),rows.length);await p.locator('.ranklist button').first().click();
 assert.match(await txt('#body'),/Fictional values/);await p.click('#close');
 console.log(key,rows.length,'matched table, charts, expanded view and details');
}
await p.click('[data-sheet=web]');
await p.locator('.bar-item').first().hover();assert.ok(await p.isVisible('#tooltip'));
await p.locator('.bar-item').first().focus();await p.keyboard.press('Enter');assert.ok(await p.isVisible('dialog'));await p.keyboard.press('Escape');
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
assert.deepEqual(errors,[]);console.log('Search, sort, filter, keyboard, comparison, CSV, toggle, mobile charts and layout checks passed')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

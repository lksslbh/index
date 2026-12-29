// Directory and UI contracts only. Never load competitors or inject measurement fixtures.
const browser=require('playwright')[process.env.WA_BROWSER||'chromium'];
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
(async()=>{
 const b=await browser.launch({timeout:20000});
 try{
  const p=await b.newPage({viewport:{width:1440,height:970},colorScheme:'light'});
  const origin=process.env.WEB_ANALYSIS_SITE||pathToFileURL(process.cwd()+'/docs/index.html').href;
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url())});
  p.setDefaultTimeout(5000);
  const go=async route=>{await p.goto(origin+route);await p.waitForSelector('main h1')};
  const txt=sel=>p.locator(sel).innerText();
  const count=sel=>p.locator(sel).count();
  const fits=async name=>{
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' page overflow');
   assert.doesNotMatch(await txt('main'),/\b(undefined|NaN|Infinity)\b/);
  };
  const limits=()=>p.locator('.criteria input').evaluateAll(inputs=>inputs.map(i=>i.value));
  const noMeasurements=async()=>{
   assert.equal(await count('.total-score,.metric-row,.point,.measurement,.spread,.sample-tag,#sample-switch,#preview-profile'),0);
   assert.ok(await p.evaluate(()=>!db.results.length&&db.tools.every(e=>entry(e)==null)));
   assert.doesNotMatch(await txt('main'),/out of 100|0–100/i);
   assert.doesNotMatch(await txt('#analysis,#profile'),/fictional|preview only/i);
  };
  await go('');
  const sheets=await p.evaluate(()=>Object.keys(window.KRATE_INDEX.profiles));
  assert.equal(sheets.length,6);
  const empty=await p.evaluate(()=>!window.KRATE_INDEX.results.length);
  assert.equal(await count('header a[href*="github.com"]'),1);
  assert.match(await p.getAttribute('.tools','href'),/tree\/benchmarking-tools\/tools$/);
  assert.equal(await count('.news-grid>*'),3);
  assert.equal(await count('.updates a'),3);
  const homeStories=await p.locator('.story').evaluateAll(links=>links.map(a=>[a.href,a.querySelector('h3').textContent]));
  assert.equal(homeStories.length,2);
  await p.click('#theme');
  assert.equal(await p.getAttribute('html','data-theme'),'dark');
  assert.ok(await p.locator('#project-links img').evaluateAll(icons=>icons.every(el=>{
   const s=getComputedStyle(el);
   return s.filter.includes('drop-shadow') && s.backgroundColor==='rgba(0, 0, 0, 0)';
  })));
  await p.click('#news-link');
  assert.equal(await txt('h1'),'News');
  assert.equal(await p.getAttribute('#news-link','aria-current'),'page');
  assert.equal(await count('.updates a'),3);
  const newsRows=await p.locator('.news-row').evaluateAll(links=>links.map(a=>[a.href,a.querySelector('h2').textContent]));
  assert.ok(newsRows.length>=4);
  await p.getByRole('button',{name:'Framework news'}).click();
  assert.deepEqual(await p.locator('.news-row:visible h2').allTextContents().then(items=>items.slice(0,2)),homeStories.map(s=>s[1]));
  await p.getByRole('button',{name:'Guides'}).click();
  assert.ok(await count('.news-row:visible')>0);
  await p.getByRole('button',{name:'All posts'}).click();
  assert.equal(await count('.news-row:visible'),newsRows.length);
  await p.setViewportSize({width:320,height:760});
  await fits('News');
  for(const [link,title] of newsRows){
   await p.goto(link);
   assert.equal(await txt('article h1'),title);
   await fits(title);
   if(homeStories.some(([href])=>href===link))assert.match(await p.getAttribute('.article-links a','href'),/^https:/);
  }
  await p.click('#news-link');
  await p.locator('a[href*="post=project-requirements"]').click();
  await p.click('.article-links a');
  await p.waitForSelector('#chart-project-requirements');
  await fits('preset deep link');
  await p.setViewportSize({width:1440,height:970});
  await go('');
  await p.locator('.story').first().click();
  assert.equal(await txt('article h1'),homeStories[0][1]);
  assert.equal(await p.getAttribute('html','data-theme'),'dark');
  await p.click('#method');
  assert.match(await txt('#scoring'),/100 is the reference. Scores can exceed it/);
  assert.equal(await count('.chapter details dt'),90);
  assert.equal(await count('.weight-table tbody tr'),8);
  assert.deepEqual(await p.locator('.weight-table tbody tr').evaluateAll(rows=>Array.from({length:6},(_,i)=>
   rows.reduce((sum,r)=>sum+(parseInt(r.cells[i+1].textContent)||0),0))),[100,100,100,100,100,100]);
  await p.locator('.contents a[href="#scoring"]').click();
  assert.match(p.url(),/#scoring/);
  await p.click('#dictionary');
  assert.equal(await count('.chapter dt'),268);
  await p.selectOption('#kind','scored');
  assert.equal(await count('.chapter dt'),37);
  await p.selectOption('#kind','diagnostics');
  assert.equal(await count('.chapter dt'),231);
  await p.selectOption('#scope','native');
  await p.fill('#lookup','photon');
  assert.match(await txt('#reading'),/Optical test rig/);
  assert.match(await txt('#reading'),/Calculation · Nearest-rank 95th percentile/);
  assert.match(await txt('#reading'),/physical latency ms series/);
  await p.fill('#lookup','not-in-registry');
  assert.equal(await count('.chapter'),0);
  await p.fill('#lookup','');
  await p.selectOption('#scope','all');
  await p.selectOption('#kind','all');
  await p.setViewportSize({width:320,height:750});
  await fits('metrics');
  await p.selectOption('.contents select','group-scored-memory');
  assert.match(p.url(),/group-scored-memory/);
  await p.click('#theme');
  await p.setViewportSize({width:1440,height:970});
  await go('?demo=1');
  if(empty){
   await noMeasurements();
   await p.click('#choose-products');
   assert.equal(await count('.product-options :checked'),6);
   await p.click('#clear-group');
   assert.ok(await p.locator('#apply-group').isDisabled());
   for(const id of ['krate','next-js','astro'])await p.check('.product-options [value="'+id+'"]');
   await p.click('#apply-group');
   assert.equal(await count('.bar-item'),9);
   await p.locator('.bar-item[data-project=krate]').first().hover();
   assert.equal(await count('.bar-item.dim'),6);
   assert.match(await txt('#tooltip'),/Fictional preview/);
   await p.click('[data-zoom=speed]');
   assert.equal(await count('.ranklist a'),14);
   assert.match(await txt('#body'),/Fictional scores/);
   await p.click('#close');
   await go('?products=krate,astro');
   assert.equal(await count('.bar-item'),6);
   await go('?demo=0');
   assert.equal(await count('.composition'),3);
   await go('');
  }
  assert.equal(await p.getAttribute('html','data-theme'),'light');
  assert.equal(await count('#rows tr'),14);
  await p.click('[data-preset=balanced]');
  assert.deepEqual(await limits(),['2500','640','4000']);
  await p.fill('#time-limit','2000');
  assert.equal(await count('.presets [aria-pressed=true]'),0);
  await p.click('#view-table');await p.click('#view-charts');
  assert.deepEqual(await limits(),['2000','640','4000']);
  await p.click('[data-sheet=server]');
  assert.deepEqual(await limits(),['','','']);
  await p.click('[data-sheet=web]');
  assert.deepEqual(await limits(),['2000','640','4000']);
  await p.fill('#ram-limit','-1');
  assert.match(await txt('#matches'),/nonnegative/);
  await p.click('#reset-limits');
  for(const key of sheets){
   await p.click('[data-sheet='+key+']');
   assert.equal(await count('.chart'),3);
   assert.equal(await count('.chart select'),0);
   assert.deepEqual(await p.locator('.chart h2').allTextContents(),['Index','Speed','Memory']);
   assert.equal(await count('.contents a'),await count('.chart-grid section'));
   assert.equal(await count('#project-links a'),await count('#rows tr'));
   assert.equal(await count('[data-sort=stars],#order option[value="-stars"],#pick input[value=stars]'),0);
   if(empty){
    await noMeasurements();
    assert.equal(await count('.preview-badge'),3);
    const ids=await p.locator('.chart').evaluateAll(charts=>charts.map(c=>Array.from(c.querySelectorAll('.bar-item'),b=>b.dataset.project).sort()));
    assert.deepEqual(ids[0],ids[1]);assert.deepEqual(ids[1],ids[2]);
    assert.ok(await p.locator('.chart').evaluateAll(charts=>charts.every(c=>{
      const dark=[...c.querySelectorAll('.stick[data-shade=dark]')].map(bar=>bar.dataset.motif);
      return new Set(dark).size===dark.length;
    })));
    assert.equal(ids[0].length,Math.min(6,await count('#rows tr')));
    assert.match(await txt('#subtitle'),/fictional/);
    await p.click('#show-references');
    assert.equal(await count('.composition'),3);
    assert.equal(await count('.ring'),0);
    const expected=await p.evaluate(()=>Object.keys(weights()).length+memoryKeys().length+speedKeys().filter(k=>k!=='valid_rps').length);
    assert.equal(await count('.reference-bar'),expected);
    assert.equal(await count('.rate-link'),key==='server'?1:0);
    assert.ok(await p.locator('.reference-bar i').evaluateAll(bars=>bars.every(el=>{
     const r=el.getBoundingClientRect();
     return r.height>0 && r.width>10 && r.height<=el.parentElement.clientHeight+1;
    })));
    assert.ok(await p.locator('#project-links img').evaluateAll(logos=>logos.every(el=>{
     const s=getComputedStyle(el);
     return s.backgroundColor==='rgba(0, 0, 0, 0)'&&parseFloat(s.width)>=30&&s.padding==='0px';
    })));
    assert.match(await txt('#subtitle'),/Bars show weights and reference values.*exceed 100/);
    const links=await p.locator('.key a').evaluateAll(items=>items.map(x=>!!document.querySelector(x.hash)));
    assert.ok(links.length>6&&links.every(Boolean));
    assert.equal(await p.locator('.weights .key b').evaluateAll(xs=>xs.reduce((s,x)=>s+parseInt(x.textContent),0)),100);
    assert.doesNotMatch(await txt('main'),/GitHub stars|developer experience|operating costs/);
    await p.click('#show-references');
   }
   // Check the dynamic plot ceiling and visual identities independently of benchmark values.
   assert.ok(await p.evaluate(()=>scaleMax('index',[125,249])>=249&&scaleMax('speed',[0])>=100));
   const styles=await p.evaluate(()=>members(sheet).map(e=>[e.id,identity(e).color,identity(e).motif]));
   assert.equal(new Set(styles.map(s=>s.slice(1).join(':'))).size,styles.length);
   if(key==='native'){
    const variants=styles.filter(s=>s[0].startsWith('krate-'));
    assert.equal(variants.length,3);
    assert.ok(variants.every(s=>s[1]==='#fa7814'));
    assert.equal(new Set(variants.map(s=>s[2])).size,3);
   }
   for(const [preset,filled] of Object.entries({balanced:[true,true,true],fast:[true,false,false],lean:[false,true,false],small:[false,false,true]})){
    await p.click('[data-preset='+preset+']');
    assert.deepEqual((await limits()).map(Boolean),filled);
    assert.equal(await count('.presets [aria-pressed=true]'),1);
    if(empty)assert.match(await txt('#matches'),/when eligible measurements/);
   }
   await p.click('#reset-limits');
   assert.deepEqual(await limits(),['','','']);
   await fits(key);
  }
  await go('');
  if(empty){
   await p.locator('#project-links a').first().hover();
   assert.equal(await txt('#result-tip strong'),await p.locator('#project-links a').first().getAttribute('aria-label'));
   await p.click('#show-references');
   await p.locator('.key a[href="#chart-output"]').focus();
   assert.match(await txt('#result-tip'),/Output size.*15%/);
   await p.click('.key a[href="#chart-output"]');
   await p.click('#chart-production_kib');
   assert.match(p.url(),/page=metrics/);
   assert.equal(await count('.chapter dt'),1);
   await go('');
  }
  await p.click('#browse-projects');
  assert.ok(await p.isVisible('#table-panel'));
  await p.focus('#view-table');
  await p.keyboard.press('ArrowLeft');assert.ok(await p.isVisible('#details-panel'));
  await p.keyboard.press('ArrowRight');assert.ok(await p.isVisible('#table-panel'));
  await p.fill('#q','Krate');assert.equal(await count('#rows tr'),1);
  await p.fill('#q','notfound');assert.equal(await count('#rows tr'),0);
  await p.click('#reset');
  await p.selectOption('#filter','TypeScript');assert.ok(await count('#rows tr')<14);await p.selectOption('#filter','');
  await p.click('#columns');await p.click('#pick input[value=owner]');await p.click('#columns');
  assert.equal(await count('button[data-sort=owner]'),1);
  await p.click('[data-sort=owner]');
  for(let i=0;i<2;i++)await p.locator('#rows input').nth(i).check();
  await p.click('#show');assert.doesNotMatch(await txt('#body'),/GitHub stars|Developer experience/);
  await p.click('#close');await p.click('#clear');
  const [d]=await Promise.all([p.waitForEvent('download'),p.click('#csv')]);
  const csv=fs.readFileSync(await d.path(),'utf8');
  assert.doesNotMatch(csv,/Fictional|Stars|Popularity|Developer experience|USD/);
  assert.match(csv,/Owner/);await d.delete();
  await p.click('[data-sheet=all]');assert.equal(await count('.chart'),0);assert.equal(await count('#rows tr'),48);
  await go('?view=table#analysis');assert.ok(await p.isVisible('#table-panel'));
  await go('');
  for(const width of [1440,1280,1024,981,980,768,701,700,481,480,405,404,390,375,361,360,320]){
   await p.setViewportSize({width,height:844});
   await p.evaluate(()=>window.scrollTo(0,0));
   await fits('home '+width);
   assert.ok(await p.locator('.brand span').isVisible(),'brand '+width);
   const gap=await p.evaluate(()=>{
    const nav=document.querySelector('.head nav').getBoundingClientRect();
    const name=document.querySelector('.brand').getBoundingClientRect();
    return Math.min(nav.left-name.right,innerWidth-nav.right);
   });
   assert.ok(gap>=-1,'header overlap '+width);
   assert.ok(await p.locator('.chart').evaluateAll(cards=>cards.every(c=>c.scrollWidth<=c.clientWidth+1)),'panel overflow '+width);
   if(width<981){
    for(const i of [1,2,0]){
     await p.locator('#switcher button').nth(i).click();
     await p.waitForFunction(n=>Math.abs(document.querySelectorAll('.chart')[n].getBoundingClientRect().x-document.querySelector('#charts').getBoundingClientRect().x)<2,i);
    }
   }
  }
  await go('?sheet=all');
  const tools=await p.locator('.detail').evaluateAll(links=>links.map(a=>[a.href,a.querySelector('span').textContent]));
  let profiles=0;
  for(const [link,name] of tools){
   await p.goto(link);
   const tracks=await p.locator('.workloads a').evaluateAll(links=>links.map(a=>a.href));
   for(const track of tracks){
    await p.goto(track);
    assert.equal(await txt('h1'),name);
    assert.deepEqual(await p.locator('.project-context h3').allTextContents(),['Popularity','Costs','Developer experience']);
    assert.match(await txt('.project-context'),/GitHub stars/);
    assert.equal(await count('.score-strip>div'),3);
    await fits(name);
    if(empty)await noMeasurements();
    profiles++;
   }
  }
  console.log(profiles,'profiles across',tools.length,'tools verified at 320px');
  await go('?tool=opon&sheet=all');
  assert.equal(await p.locator('.project-name img').getAttribute('src'),'assets/opon.svg');
  assert.ok(await p.locator('.project-name img').evaluate(el=>el.naturalWidth>0));
  await p.locator('.project-context summary').last().click();
  await fits('developer context');
  await go('?tool=unknown');
  assert.ok(await p.isVisible('#charts'));
  assert.deepEqual(errors,[]);
  console.log('News, methodology, hardware definitions, presets, profiles, chart scales, directory and mobile checks passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

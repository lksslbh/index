'use strict';

// The first two framework stories also appear beside the homepage changelog.
const posts=[{
    slug:'six-app-pilot',category:'Framework news',date:'2026-12-30',
    title:'Seven frameworks take on six apps',
    summary:'Explore 588 measured turns, from filtering documentation to editing a notebook for five minutes.',
    cover:'pilot',label:'Six-app pilot',symbol:'code',decoration:'mesh',
    sections:[
      ['Six workloads on one Mac','All seven frameworks ran the same small apps in Chromium. Each framework ran 14 times per app. The results include each turn, the run order and the controls.'],
      ['A logarithmic scale','The pilot gives each reference cost 100 points. Halving the adjusted cost adds 25 points, with no ceiling. The earlier static catalogue retains its own 0–100 scale.'],
      ['What remains open','One session per app can help plan a larger experiment. More days and independent machines are needed to establish reliable differences. The site owner contributes to Krate.']
    ],
    href:'?study=pilot-all',action:'Explore the six apps'
  },{
    slug:'catalogue-comparison',category:'Framework news',date:db.study.date,
    title:'Five more frameworks join the catalogue test',
    summary:'Astro, Nuxt, React Router, SvelteKit and Vite + React ran alongside Krate and Next.js on one Mac.',
    cover:'catalogue',label:'Web frameworks',symbol:'code',decoration:'mesh',
    sections:[
      ['One catalogue, seven builds','Each static export served the same 100 products. Automated checks compared the catalogue and cart screenshots, opened every product page and checked the checkout total after changes.'],
      ['A fresh comparison','We repeated the measurements for Krate and Next.js in the same seven rounds as the new entries. Each implementation ran once in every position. The leaderboard uses only the results from those rounds.'],
      ['What the numbers describe','These results cover the selected production builds on a local connection in Chromium. Other rendering modes, networks, browsers and devices can change the order.']
    ],
    href:'?study='+cataloguePlan+'&view=table#analysis',action:'Compare measurements'
  },{
    slug:'paired-comparisons',category:'Framework news',date:db.study.date,
    title:'How close are two frameworks?',
    summary:'The static catalogue profiles show how much the gaps between frameworks varied across matched rounds.',
    cover:'catalogue',label:'Paired results',symbol:'info',decoration:'orbit',
    sections:[
      ['Compare runs from the same round','For each pair, we subtract one score from the other in each round. The interval estimates how much the average difference varies when we resample those rounds.'],
      ['Read the margin','A difference entirely within two Index points counts as a practical tie. If the interval overlaps a two-point boundary, the result is unresolved. The leaderboard still sorts by the mean.'],
      ['Look beyond the Index','For a memory-constrained project, expand the paired comparison in a profile and check Memory. In the detailed charts, look at both typical and peak browser memory.']
    ],
    href:'?page=methodology&study='+cataloguePlan+'#scoring',action:'Read the scoring method'
  },{
    slug:'project-requirements', category:'Guides', date:'2026-12-29',
    title:'How to shortlist frameworks before you know your limits',
    summary:'Start with a project preset, then identify the constraint that rules a tool in or out.',
    cover:'requirements', label:'Project requirements', symbol:'filter',
    sections:[
      ['Start with one constraint','For a shop, pick Fast page loads to see which tools meet the initial load budget. If the same shop runs on a shared kiosk, try Low memory instead. Each preset fills the visible fields, so you can see exactly what changed.'],
      ['Keep the limits that matter','To combine constraints, choose Balanced and edit the fields. For example, you could set the web load limit to 2,000 ms and clear the output limit while keeping the memory budget. Only tools meeting every filled limit appear. An empty field puts no restriction on that measurement.'],
      ['Check the shortlist','Open a profile and check the raw results for the tasks your users repeat. A page can load quickly and still respond slowly when someone filters the catalogue. Wait for measured results in the same environment before making a choice.']
    ],
    href:'?sheet=web#chart-project-requirements', action:'Try project requirements'
  }];
const postURL=post=>'?page=news&amp;post='+post.slug;
function postTime(post){
  const date=new Date(post.date+'T00:00:00Z').toLocaleDateString('en-GB',{dateStyle:'medium',timeZone:'UTC'});
  return '<time datetime="'+post.date+'">'+date+'</time>';
}
function cover(post){
  const mark=post.image?'<img src="assets/'+post.image+'.svg" alt="">':icon(post.symbol);
  return '<div class="cover '+post.cover+'-cover" aria-hidden="true">'+mark+'<b>'+esc(post.label)+'</b>'+
    (post.decoration?'<span class="'+post.decoration+'"></span>':'')+'</div>';
}
const versionsPanel=document.querySelector('.updates');
versionsPanel.insertAdjacentHTML('beforeend',db.tools.filter(e=>db.study.versions[e.id]).sort((a,b)=>a.name.localeCompare(b.name)).map(e=>
  '<a href="?tool='+e.id+'&amp;study='+(usePilot?'pilot-'+pilotKey:cataloguePlan)+'">'+logo(e)+'<span><b>'+esc(e.name)+'</b><small>'+esc(db.study.versions[e.id])+'</small></span>'+icon('right')+'</a>'
).join(''));
// Cite recorded lab updates rather than generating headlines from popularity.
function renderHomeStories(){
  if(sheet==='all')return;
  const lab={
    tooling:['Guide builds checked','Five tools preserved 1,000 guides across clean builds, warm builds and edits.'],
    server:['HTTP middleware checked','Express, Fastify and Hono passed all nine HTTP checks twice, including CORS and response headers.'],
    runtime:['CLI checks completed','Bun, Deno, Node and Opon returned the expected results for launch, JSON, search and sorting.'],
    engine:['Engine checks expanded','QuickJS and QuickJS-NG returned errors for two internationalisation checks in the Linux builds.'],
    native:['Desktop input recorded','The Krate CPU and WebView fixtures captured input on a virtual Linux display. Physical display timing is still open.']
  };
  const report=sheet==='web'?posts[0]:null;
  const run=sheet==='server'?52832091206:sheet==='engine'?52830898947:testRuns[sheet]?.[1];
  const story=report?[report.title,report.summary]:lab[sheet];
  const link=report?'?page=news&post='+report.slug:'https://github.com/kratejs/index/actions/runs/'+run;
  const total=members(sheet),qualified=total.filter(e=>qualityReadings[e.id]?.result.score!=null).length;
  $('news-heading').querySelector('a').textContent='News & updates';
  const updates=[
    [story[0],story[1],link],
    ['Compatibility checklist',breadthData.groups[sheet].features.length+' features and '+breadthData.groups[sheet].platforms.length+' environments are tracked. See who supplies each feature.','#analysis-features'],
    ['Source review',qualified+' of '+total.length+' products met the scoring thresholds for the six code structure checks.','#analysis-quality']
  ];
  document.querySelector('.news-grid').innerHTML=updates.map(([title,text,url])=>
    '<a class="lab-update" href="'+esc(url)+'"><strong>'+esc(title)+' '+icon('arrow')+'</strong><span>'+esc(text)+'</span></a>').join('');
}
function newsRow(post){
  return '<a class="news-row" href="'+postURL(post)+'">'+cover(post)+'<div><small>'+post.category+' · '+postTime(post)+'</small>'+
    '<h2>'+esc(post.title)+'</h2><p>'+esc(post.summary)+'</p></div>'+icon('arrow')+'</a>';
}
function renderNews(){
  const main=document.querySelector('main'),footer=main.querySelector('footer'),updates=main.querySelector('.updates');
  const post=posts.find(p=>p.slug===params.get('post'));
  $('news-link').setAttribute('aria-current','page');
  main.id='journal';
  document.title=(post?.title||'News')+' | Web Analysis';
  if(post){
    const project=db.tools.find(e=>e.id===post.tool);
    main.innerHTML='<article><div class="byline">'+post.category+' · '+postTime(post)+'</div><h1>'+esc(post.title)+'</h1><p class="lead">'+esc(post.summary)+'</p>'+
      cover(post)+post.sections.map(([title,copy])=>'<h2>'+esc(title)+'</h2><p>'+esc(copy)+'</p>').join('')+
      '<div class="article-links"><a class="text" href="'+post.href+'">'+esc(post.action)+icon(project?'external':'arrow')+'</a>'+
      (project?'<a class="text" href="'+profileURL(project,'web')+'">View '+esc(project.name)+' profile '+icon('arrow')+'</a>':'')+
      '</div><a class="text" href="?page=news">All news '+icon('arrow')+'</a></article>';
  }else{
    const categories=['All posts',...new Set(posts.map(p=>p.category))];
    main.innerHTML='<div class="guide-title"><h1>News</h1><p>Benchmark results and guides to choosing a web framework.</p></div>'+
      '<div class="journal-layout"><section aria-label="Latest posts"><div class="post-filter" role="group" aria-label="Filter posts">'+
      categories.map((c,i)=>'<button aria-pressed="'+(i===0)+'">'+esc(c)+'</button>').join('')+
      '</div><div id="feed">'+posts.map(newsRow).join('')+'</div></section></div>';
    main.querySelector('.journal-layout').append(updates);
    const buttons=main.querySelectorAll('.post-filter button');
    buttons.forEach((button,i)=>button.onclick=()=>{
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      Array.from($('feed').children).forEach((row,j)=>row.hidden=i!==0&&posts[j].category!==categories[i]);
    });
  }
  main.append(footer);
}

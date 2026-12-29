'use strict';

// The first two framework stories also appear beside the homepage changelog.
const posts=[{"slug":"krate-static-export","category":"Framework news","date":"2026-12-29","title":"Krate transferred 75 KiB on the first visit","summary":"The smaller export cut the initial download. Both catalogues reached the same median cold paint time.","cover":"krate","label":"Krate 0.6.0","image":"krate","sections":[["The initial load","The browser transferred 75.4 KiB for Krate and 478.6 KiB for Next.js. Both reached largest contentful paint in 20 ms on the local server."],["Repeat visits","Median repeat load time was 396.8 ms for Krate and 599.7 ms for Next.js. These results cover the static catalogue on this Mac."]],"href":"?view=table#analysis","action":"Compare measurements"},{"slug":"nextjs-interactions","category":"Framework news","date":"2026-12-29","title":"Next.js recorded shorter interaction times","summary":"The slowest clicks favoured Next.js in the catalogue test. The overall speed difference remains uncertain.","cover":"next","label":"Next.js 16.5.3","image":"nextdotjs","sections":[["Six clicks per visit","The automated journey filtered products and updated a cart. The median block p95 was 98.9 ms for Next.js and 107.3 ms for Krate."],["Reading the speed score","Speed also includes cold paint and repeat visits. The paired interval for the difference in Speed crossed zero, leaving the order unresolved."]],"href":"?tool=next-js","action":"View Next.js profile"},{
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
const webUpdates=document.querySelector('.updates').outerHTML;
function renderHomeStories(){
  if(sheet==='all')return;
  const grid=document.querySelector('.news-grid');
  $('news-heading').querySelector('a').textContent=sheet==='web'?'Framework news':titles[sheet]+' · Guides and releases';
  if(sheet==='web'){
    grid.innerHTML=posts.filter(post=>post.category==='Framework news').slice(0,2).map(post=>
      '<a class="story" href="'+postURL(post)+'">'+cover(post)+'<div class="copy"><small>'+esc(post.label)+' '+postTime(post)+'</small>'+
      '<h3>'+esc(post.title)+'</h3><p>'+esc(post.summary)+'</p><span>Read story '+icon('arrow')+'</span></div></a>').join('')+webUpdates;
    return;
  }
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
    main.innerHTML='<div class="guide-title"><h1>News</h1><p>Framework releases, migration notes and guides to choosing your stack.</p></div>'+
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

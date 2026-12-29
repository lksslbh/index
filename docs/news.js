'use strict';

// The first two framework stories also appear beside the homepage changelog.
const posts=[
  {
    slug:'project-requirements', category:'Guides', date:'2026-12-29',
    title:'How to shortlist frameworks before you know your limits',
    summary:'Start with a project preset, then identify the constraint that rules a tool in or out.',
    cover:'requirements', label:'Project requirements', symbol:'filter',
    sections:[
      ['Start with one constraint','For a shop, pick Fast page loads to see which tools meet the initial load budget. If the same shop runs on a shared kiosk, try Low memory instead. Each preset fills the visible fields, so you can see exactly what changed.'],
      ['Keep the limits that matter','To combine constraints, choose Balanced and edit the fields. For example, you could set the web load limit to 2,000 ms and clear the test threshold while keeping the memory budget. Only tools meeting every filled limit appear. An empty field puts no restriction on that measurement.'],
      ['Check the shortlist','Open a profile and check the raw results for the tasks your users repeat. A page can load quickly and still respond slowly when someone filters the catalogue. The sample view uses fictional numbers, so use it to explore the controls and wait for measured results before making a choice.']
    ],
    href:'?sheet=web#chart-project-requirements', action:'Try project requirements'
  },
  {
    slug:'reading-the-index', category:'Guides', date:'2026-12-29',
    title:'Why the fastest tool can finish second',
    summary:'A worked example shows how speed, memory and maintenance affect the Index.',
    cover:'scores', label:'Inside the Index', symbol:'bars',
    sections:[
      ['A ten-point lead in Speed','Imagine two web frameworks with identical test results, code quality and transfer sizes. One scores 90 for Speed and 50 for Memory. The other scores 80 for Speed and 80 for Memory. These are fictional scores on the 0–100 scale.'],
      ['Follow the weights','Speed carries 30% of the web Index. A ten-point advantage adds three points. Memory carries 15%, so a thirty-point gap costs 4.5 points. The second framework finishes 1.5 Index points ahead.'],
      ['Read the measurements','A small difference in the total can hide a much larger difference in one measurement. Open the Index breakdown, then check raw cold load time, interaction latency and peak memory against your project’s limits. A score alone cannot establish whether a difference is repeatable.']
    ],
    href:'?page=methodology#scoring', action:'Read the scoring methodology'
  },
  {
    slug:'nextjs-17-webpack', category:'Framework news', date:'2026-12-16',
    title:'Next.js 17 will drop webpack',
    summary:'Turbopack will become the only bundler. Teams on Next.js 16 get extended support through late 2028.',
    cover:'next', label:'Next.js', image:'nextdotjs', decoration:'mesh',
    sections:[
      ['Who needs to plan a migration?','The Next.js team has announced that version 17 will remove webpack support. If your project still uses webpack, check which parts of the build rely on it before scheduling the upgrade. The longer support window for version 16 gives teams time to test those dependencies.'],
      ['What to check first','Inventory custom loaders and plugins. Pick one route that exercises each of them and compare the production output, including images, styles and lazy chunks. Verify that development edits still reach the browser.'],
      ['How to compare the builds','Record the bundler alongside the framework version. Keep the route set, assets and build machine fixed, and separate clean builds from incremental edits. That makes it easier to tell which part of the development cycle changed.']
    ],
    href:'https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack', action:'Read the Next.js announcement', tool:'next-js'
  },
  {
    slug:'astro-7-5', category:'Framework news', date:'2026-12-10',
    title:'Astro builds can move between machines',
    summary:'Astro 7.5 makes build output portable and adds a Rust image service for processing assets.',
    cover:'astro', label:'Astro 7.5', image:'astro', decoration:'orbit',
    sections:[
      ['Build once, deploy elsewhere','Astro 7.5 lets teams move build output between directories and machines. This matters when a CI runner creates the files and a different machine serves them. The release also adds a Rust image service and a configurable route prefix for server islands.'],
      ['A useful deployment check','Try deploying the same artifact under a different absolute path. Open a nested page directly, load its images and exercise a server island. Look for missing files and references to the original build directory.'],
      ['Keep image processing comparable','If you change the image service, compare builds with the same source images, target dimensions, output formats and cache state. Record the resulting file sizes as well as build time.']
    ],
    href:'https://astro.build/blog/astro-750/', action:'Read the Astro release notes', tool:'astro'
  }
];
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
function renderHomeStories(){
  const stories=posts.filter(post=>post.category==='Framework news').slice(0,2);
  document.querySelector('.news-grid').insertAdjacentHTML('afterbegin',stories.map(post=>
    '<a class="story" href="'+postURL(post)+'">'+cover(post)+'<div class="copy"><small>'+esc(post.label)+' '+postTime(post)+'</small>'+
    '<h3>'+esc(post.title)+'</h3><p>'+esc(post.summary)+'</p><span>Read story '+icon('arrow')+'</span></div></a>').join(''));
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
  const crumb='<a class="text" href="?">Web Analysis</a> / ';
  if(post){
    const project=db.tools.find(e=>e.id===post.tool);
    main.innerHTML='<article><div class="guide-title">'+crumb+'<a class="text" href="?page=news">News</a></div>'+
      '<div class="byline">'+post.category+' · '+postTime(post)+'</div><h1>'+esc(post.title)+'</h1><p class="lead">'+esc(post.summary)+'</p>'+
      cover(post)+post.sections.map(([title,copy])=>'<h2>'+esc(title)+'</h2><p>'+esc(copy)+'</p>').join('')+
      '<div class="article-links"><a class="text" href="'+post.href+'">'+esc(post.action)+icon(project?'external':'arrow')+'</a>'+
      (project?'<a class="text" href="'+profileURL(project,'web')+'">View '+esc(project.name)+' profile '+icon('arrow')+'</a>':'')+
      '</div><a class="text" href="?page=news">All news '+icon('arrow')+'</a></article>';
  }else{
    const categories=['All posts',...new Set(posts.map(p=>p.category))];
    main.innerHTML='<div class="guide-title">'+crumb+'News<h1>News</h1><p>Framework releases, migration notes and guides to choosing your stack.</p></div>'+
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

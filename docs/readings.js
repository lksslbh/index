'use strict';

// Editorial readings are specific to the two published experiments. A new
// study needs its own review. Never carry these verdicts over to a new build.
const studyNotes = {
  all: {
    overview: 'For a public site, start with download size and readiness. For an app that stays open all day, look at CPU and slowdown first. Small downloads and small deployments often went together here, so the Index rewards some builds twice for closely related strengths.',
    astro: [
      'Check how you plan to deploy',
      'Astro lost ground on transfer size and deployment. The server build is the part I’d investigate first. Its package grew substantially while the browser still downloaded about as much as it did for the documentation site.',
      'If you publish static pages, use the documentation result to make the shortlist. The six-app average gives the server package a say in a decision that may never involve a server.'
    ],
    krate: [
      'A strong fit for a tight download budget',
      'Small transfers were Krate’s biggest advantage. Compact production files and quick repeat visits added to it. Once the apps were open, interaction delay did little to separate Krate from the field.',
      'I’d shortlist it for a site people open frequently. For server-rendered pages, check readiness first. That build sent very little data but still took longer to become usable than its peers.'
    ],
    'next-js': [
      'The cost shows up before the first interaction',
      'Next.js gave up most of its points on the size of the first download and the deployed package. Interaction delay was close to the group once the page was ready.',
      'For a public storefront I’d inspect which scripts a first-time visitor actually needs. For an internal app, I’d give more weight to the server CPU result before ruling it out on download size.'
    ],
    nuxt: [
      'A reasonable choice for work that continues after loading',
      'Loading was the clearest drag on Nuxt. Memory use and performance during repeated work helped recover some of that ground. The combined result hides how differently those costs matter to a visitor and a returning operator.',
      'I’d look at inventory for a tool people keep open. For a short visit, check the cold load on your target device before leaning on that result.'
    ],
    'react-router': [
      'Start with the browser download',
      'The initial transfer cost React Router more points than any other category. The deployed package and loading time also pulled it down. The gap in interaction delay was much smaller.',
      'I’d inspect what the first route loads before spending time on click handlers. The server build is worth a separate look because its transfer score moved above the group average.'
    ],
    sveltekit: [
      'Most of the advantage came from shipping less',
      'SvelteKit earned most of its margin from a small first download and a compact production package. Those strengths matter for a public site. They tell you less about an editor that stays open between tasks.',
      'I’d also shortlist it for a notebook. In that workload it held up well through repeated edits, even though the CPU result was less favourable.'
    ],
    'vite-react': [
      'A good candidate for an app people keep using',
      'Vite + React used relatively little CPU per journey, but the initial transfer cost more points than that efficiency earned back. The overall score puts those very different costs in the same number.',
      'I’d keep it on the shortlist for dashboards and editors. For a landing page, inspect the first download before assuming the CPU advantage will help a new visitor.'
    ]
  },
  content: {
    overview: 'A reader arriving from search pays for the initial download. Someone following links through a manual also pays for repeat loads. Look at both before using the Index to choose a documentation stack.',
    astro: ['Look at the first article a reader opens', 'The first download and time to readiness pulled Astro down more than navigation or filtering did. I’d inspect the files requested by a direct article link before tuning the bookmark action.'],
    krate: ['Returning readers benefit too', 'A small download did most of the work for Krate, but quick repeat visits also lifted loading. That makes it interesting for a reference manual readers revisit throughout the day. The interaction results offer little reason to expect faster filtering.'],
    'next-js': ['Inspect the page before adding more features', 'Download and deployment size account for most of the shortfall here. A reader opening a single article pays that initial cost even if they never use search or bookmarks. Check the scripts needed just to read the page.'],
    nuxt: ['Repeated use made up for a slower start', 'Loading held Nuxt back. Low retained memory and relatively little slowdown helped offset that cost as the test continued. I’d give the first visit more weight for search traffic and the repeated work more weight for an internal manual.'],
    'react-router': ['A lighter first route would matter most', 'The initial transfer was the biggest drag, followed by package size. Navigation delay was close to the rest of the group. Start with a network trace of an article opened directly from search.'],
    sveltekit: ['A strong candidate for a public manual', 'The small first transfer and compact release explain most of the advantage. Memory also helped. That is a useful combination for a site with many one-page visits, though the test says little about searching a much larger manual.'],
    'vite-react': ['Check repeated work as well as the download', 'CPU time helped, but the first download and slowdown during repeated use each cost points. I’d test a longer stretch of filtering and navigation before choosing this build for a reference tool that stays open.']
  },
  commerce: {
    overview: 'The first visit and the tenth cart update answer different questions. Compare transfer and loading for acquisition traffic, then check slowdown for customers who filter products and revise their cart repeatedly.',
    astro: ['Put the product landing page first', 'Transfer size and loading accounted for most of the gap. Repeated cart work was close to the group. I’d check the first product page on a slower connection before investing in cart optimisations.'],
    krate: ['A good fit for short shopping visits', 'A small download and quick readiness gave Krate most of its advantage. It also held up well as cart actions repeated. The smaller gap in interaction delay gives little reason to expect a similarly large improvement on every click.'],
    'next-js': ['Test a full shopping session', 'The first transfer was the largest drag, but repeated work also slowed down enough to affect the score. I’d trace a fresh product visit and a long sequence of cart revisions separately. Reducing the first download addresses only one of those costs.'],
    nuxt: ['Watch the cost of continued browsing', 'A smaller transfer and favourable memory use helped Nuxt. Loading and slowdown during repeated actions pulled the other way. For a large shop, I’d try a longer filter-and-cart session before settling on this build.'],
    'react-router': ['The cart held up better than the first visit', 'A larger first download hurt the score, while resistance to slowdown was a real strength. For a repeat-order portal, I’d keep it in consideration and check how often customers actually need a fresh download.'],
    sveltekit: ['A good first visit needs a follow-up test', 'Small transfers and a compact release lifted the score. Repeated shopping actions slowed more than the group average. I’d check a long comparison-shopping session before extrapolating the initial advantage to checkout.'],
    'vite-react': ['A middle score conceals a useful trade-off', 'Low retained memory and relatively little slowdown roughly balanced the cost of loading and transferring the app. I’d favour those strengths for a kiosk and pay closer attention to the download for an ad landing page.']
  },
  dashboard: {
    overview: 'Frame delivery was very similar across these builds. For a wall display, I’d compare CPU use and slowdown over repeated updates before giving much weight to the size of the initial download.',
    astro: ['Repeated updates are the stronger result', 'Astro lost points on delivery, then recovered much of that gap by holding its pace through repeated updates. For an operations display that rarely reloads, I’d test a full shift before dismissing it on the overall score.'],
    krate: ['Check what happens after the dashboard opens', 'Small files and quick readiness drove the high Index. Slowdown during repeated updates pulled it down. I’d want a longer run for an always-on display, where the startup advantage is paid only once.'],
    'next-js': ['Separate startup costs from refresh costs', 'Shipping the dashboard cost most of the points. CPU time and slowdown also worked against the build, so keeping the tab open would only address part of the concern. Profile the update loop under a realistic feed.'],
    nuxt: ['More attractive for a persistent display', 'Loading pulled the score down while low slowdown helped it recover. A dashboard left open for a shift can benefit from that balance. A status page people open briefly puts more emphasis on the weaker part of the result.'],
    'react-router': ['Check how frequently the view reloads', 'Transfer size and deployment explain most of the gap. The build held its pace reasonably well through repeated alerts, although CPU cost still worked against it. I’d test the intended refresh rate on the actual display hardware.'],
    sveltekit: ['The first load explains much of the lead', 'The download and deployed package were both small. Slowdown during repeated activity reduced that advantage. For a live monitor, I’d check performance after a long stream of updates before choosing on the Index alone.'],
    'vite-react': ['Worth a look for a live console', 'CPU use and sustained performance helped offset a heavier download. That balance suits a console left open between alerts. The frame measurements were too similar to make smoothness the deciding factor.']
  },
  data: {
    overview: 'Transferring the app matters once per visit. Sorting and reversing the table can happen all day. For an inventory terminal, I’d prioritise CPU time, retained memory and whether repeated operations slow down.',
    astro: ['Look at readiness before tuning the table', 'Transfer and loading account for most of the shortfall. CPU and memory were close to the group. I’d check how quickly an operator can start working before trying to optimise the sort itself.'],
    krate: ['A fast start with a memory caveat', 'Small files and quick loading account for most of the advantage. Retained memory after repeated changes hurt the memory score. Run a longer sequence of sorts and updates on the target terminal to see whether that growth settles.'],
    'next-js': ['The Index says more about delivery than sorting', 'The download and release footprint cost most of the points. Interaction delay stayed close to the group, but CPU time was less favourable. I’d test a larger table before drawing conclusions about how sorting scales.'],
    nuxt: ['A good candidate for repeated table work', 'Maintaining pace through repeated operations was the largest positive influence. It offset slower readiness. I’d keep Nuxt on the shortlist for operators working through a queue and check peak memory on the intended hardware.'],
    'react-router': ['Initial delivery masks responsive table actions', 'Transfer and package size drove the shortfall. The input timing was comparatively good, although the margin was small. For an internal tool, test larger sorts before treating the lower Index as a reason to switch.'],
    sveltekit: ['A compact build helped more than the sort loop', 'Small transfers and production files supplied most of the advantage. The CPU and sustained scores were much closer to the group. I’d test a larger inventory before assuming the same margin carries over to heavy table operations.'],
    'vite-react': ['Try a longer sequence of changes', 'The initial transfer and loading pulled the score down. CPU use helped a little, but the build also lost ground on sustained work. I’d check whether sorting time drifts as the number of edits grows.']
  },
  dynamic: {
    overview: 'Server response, browser readiness and package size tell different stories here. If hosting cost drives the choice, check CPU per request. If visitors need the page quickly, follow the whole journey through browser readiness.',
    astro: ['The server package is the first thing to inspect', 'The deployed files cost more points than any other category. Delivery also hurt, but the server package is much larger than what a browser receives. Inspect the production dependencies before treating that entire footprint as a visitor cost.'],
    krate: ['A small download did not guarantee a quick start', 'Delivery and deployment supplied most of the advantage. Low server CPU use also helped. The page still took comparatively long to become ready, which pulled loading down despite a quick server response.', 'I’d trace the time between receiving the response and reaching the ready state before choosing this build for a latency-sensitive page.'],
    'next-js': ['There are two distinct costs to investigate', 'The deployed package was the largest drag. Server CPU per request and slower responses added a separate penalty. I’d profile request handling alongside the production dependencies. Cutting browser assets alone would leave much of the gap intact.'],
    nuxt: ['The package and the download pull in opposite directions', 'A compact deployment helped almost as much as the first download hurt. For a public service, I’d investigate the files crossing the network and test sustained traffic before putting more work into shrinking the server package.'],
    'react-router': ['Start with request handling', 'The first transfer helped the score, but CPU use cost more than it gained. Server response time and the deployed footprint also pulled it down. I’d profile the server route under realistic concurrency before making another pass over browser assets.'],
    sveltekit: ['A balanced server result', 'The compact server package was the largest lift, backed by favourable response times and CPU use. That makes this build worth testing for a frequently deployed service. Check longer runs because sustained performance was the weaker part of the result.'],
    'vite-react': ['Strong request handling under a heavier download', 'Quick server responses and low CPU cost per request lifted the score. The initial browser transfer gave up much of that advantage. I’d shortlist this build for a request-heavy service and check the download separately for mobile visitors.']
  },
  workspace: {
    overview: 'A notebook may stay open for hours. Give more weight to the pace of later edits and how much memory remains after use than to the first download. This pilot is too short to establish all-day stability.',
    astro: ['Check the later edits', 'The download hurt the score most, and slowdown during repeated editing also cost points. CPU time per journey was a modest strength. I’d extend the edit and undo sequence before choosing this build for long writing sessions.'],
    krate: ['The score rewards reopening the editor', 'A small transfer, compact build and fast repeat visits lifted the Index. Sustained performance pulled the other way. I’d check the longer notebook runs if users tend to leave a document open rather than reopen it.'],
    'next-js': ['The score is sensitive to how often users reopen', 'The download and production package account for most of the deficit. Interaction delay was a small positive and slowdown was near the group average. For an editor that stays open, I’d test long-session memory before ruling it out.'],
    nuxt: ['A slower start, then a steadier pace', 'Loading cost Nuxt the most points. It recovered some by maintaining its pace during repeated edits. That trade-off is easier to accept in a writing app than in a scratchpad people open for a single note.'],
    'react-router': ['Memory and responsiveness tell different stories', 'Retained memory helped, but slower repeated work added to the penalties from loading and transfer. I’d check how undo and save latency change during an extended session, even if memory usage looks acceptable.'],
    sveltekit: ['The advantage continued after startup', 'Compact files supplied most of the margin, and the editor also maintained its pace through repeated changes. CPU time was a weaker result. I’d try a larger document to see how much work each save requires.'],
    'vite-react': ['Worth testing for a long-lived editor', 'Quick repeat loads, low CPU time and little slowdown offset a heavier transfer. Retained memory was less favourable. I’d use the longer notebook checks to investigate how memory behaves as editing continues.']
  },
  catalogue: {
    overview: 'Release size and delivered JavaScript separated these entries more than frame timing did. For a static shop, inspect the browser transfer separately from the files you need to host. This earlier study uses its own scoring scale.',
    astro: ['A compact release with a smaller gain on the wire', 'Output size helped Astro, but the transfer score gave some of that gain back. I’d inspect the actual first visit before predicting a download advantage from the static export.'],
    krate: ['The small export explains most of the lead', 'Compact output and a small first transfer carried most of the advantage. That is a good reason to consider this build for a static storefront. It says little about how a personalised server route will behave.'],
    'next-js': ['Look at the files required for the catalogue', 'Output size and the first transfer drove most of the shortfall. Frame delivery was similar to the field. I’d inspect the export and its JavaScript before focusing on rendering performance.'],
    nuxt: ['Repeated work helped more than loading', 'The sustained score supplied the largest lift, offsetting weaker speed and CPU results. I’d check the paired intervals before using this narrow overall margin to choose a storefront.'],
    'react-router': ['The first download is only part of the story', 'The output footprint was the biggest penalty. Transfer and slowdown also hurt. I’d check both the scripts needed for the first product view and how the cart behaves through repeated changes.'],
    sveltekit: ['Small downloads with slower repeat loads', 'Output and transfer helped, but the speed score reduced that margin. The repeat load is worth inspecting for shoppers who return to the catalogue several times in a session.'],
    'vite-react': ['Several modest advantages added up', 'Output size, speed and sustained performance all contributed. The transfer score was less favourable. I’d give repeat shopping behaviour more weight than the rounded Index when comparing close alternatives.']
  }
};

// Category impacts sum to the difference from the arithmetic mean Index.
// Use unrounded scores, including the workload weights already in the pilot.
function scoreDrivers(e,group){
  const rows=axes().map(k=>{
    const mean=group.reduce((sum,t)=>sum+entry(t).axes[k],0)/group.length;
    return {key:k,points:(entry(e).axes[k]-mean)*weights()[k]/100};
  }).sort((a,b)=>Math.abs(b.points)-Math.abs(a.points));
  const net=rows.reduce((sum,row)=>sum+row.points,0);
  const peak=Math.max(...rows.map(row=>Math.abs(row.points)),0.001);
  const line=({key,points})=>{
    const magnitude=Math.abs(points);
    const label=magnitude<0.005?'≈ 0':(points<0?'−':'+')+magnitude.toFixed(2);
    const bar=magnitude<0.005?'':'<i class="'+(points<0?'loss':'gain')+'" style="width:'+50*magnitude/peak+'%"></i>';
    return '<li><span>'+esc(metricLabel(key))+'</span><span class="impact-rail" aria-hidden="true">'+bar+'</span><b>'+label+'</b></li>';
  };
  const total=Math.abs(net)<0.005?'Within 0.01 points of the group average':Math.abs(net).toFixed(2)+' Index points '+(net<0?'below':'above')+' the group average';
  return '<details class="drivers"><summary>How each category affected the Index</summary>'+
    '<p>Each bar shows the difference from the seven-framework average for that category, multiplied by its weight. Left pulls the Index down. Right lifts it.</p>'+
    '<ul aria-label="Contribution to the Index gap in points">'+rows.map(line).join('')+'</ul>'+
    '<strong>'+total+'</strong><p>Totals use unrounded scores. These differences explain the scoring formula. They cannot establish what caused the timing differences.</p></details>';
}

function currentNotes(){
  if(cohort.date==='2026-12-30'&&cohort.version==='web-1.0.0')return studyNotes[cohort.pilot];
  if(cohort.plan===cataloguePlan)return studyNotes.catalogue;
}
function profileReading(e,group){
  const note=currentNotes()?.[e.id];
  if(!note||!group.length)return '';
  const [heading,...paragraphs]=note;
  const more=cohort.pilot==='workspace'&&['krate','vite-react'].includes(e.id)?
    '<a class="text" href="?page=evidence#chart-long-notebook-sessions">Explore the longer notebook runs '+icon('arrow')+'</a>':'';
  return '<section class="profile-reading"><h2>'+esc(heading)+'</h2>'+
    paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+more+scoreDrivers(e,group)+'</section>';
}

// Compare the displayed frameworks on the scale used to compute the Index.
function spreadReading(group){
  const ranges=axes().map(k=>{
    const values=group.map(e=>entry(e).axes[k]);
    return {key:k,gap:(Math.max(...values)-Math.min(...values))*weights()[k]/100};
  }).sort((a,b)=>b.gap-a.gap);
  if(ranges[0].gap<0.005)return 'The weighted categories are too close to distinguish at this precision.';
  const key=ranges[0].key;
  const advice={
    deployment:'Check which files have to be deployed. Visitors may download only a fraction of them.',
    delivery:'Check the first visit on your target connection before using the overall order to predict responsiveness.',
    output:'Look at both the production footprint and the JavaScript a browser needs.',
    loading:'Decide whether a fresh visit or a repeat visit is more representative.',
    memory:'Compare peak demand with the memory still in use after repeated work.',
    cpu:'Check whether the same work will fit your CPU budget under real traffic.',
    sustained:'Try a session as long as your users typically spend in the app.',
    responsiveness:'Focus on the slowest interactions for your most frequent task.',
    rendering:'Inspect the frame trace during movement and updates.',
    speed:'Check repeat visits alongside the initial load.',
    stability:'Check how the later actions compare with the earliest ones.',
    io:'Consider the cost of a first visit over a slower connection.',
    graphics:'Check frame timing during scrolling.'
  };
  return metricLabel(key)+' shows the widest gap after weighting. '+advice[key];
}
function dashboardReading(group){
  if(!group.length)return '';
  const text=group.length===1?'Open the framework profile to see what influenced its Index.':
    group.length<rankAxis('index').length?spreadReading(group):currentNotes()?.overview;
  return text?'<p class="chart-reading">'+esc(text)+'</p>':'';
}
function tableContext(group){
  if(!cohort||!group.length)return '';
  const text=group.length===1?'Open the profile for the main trade-offs behind this result.':spreadReading(group);
  const caution=cohort.pilot?'Small gaps may reflect variation within a single session.':'See the paired intervals in each catalogue profile before deciding between close results.';
  return '<div class="paired-note">'+icon('info')+'<span>'+esc(text)+' '+caution+
    ' <a class="text" href="'+guideLink('methodology','scoring')+'">Scoring method</a></span></div>';
}

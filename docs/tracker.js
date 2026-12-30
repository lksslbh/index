'use strict';

// Only the visible product is polled. This module never writes to the benchmark data.
const projectTracker=(()=>{
  const minute=60000,day=1440*minute;
  const iso=time=>new Date(time).toISOString().slice(0,10);
  const count=value=>Number.isSafeInteger(value)&&value>=0;
  function requireData(ok){if(!ok)throw new Error('Unexpected source data')}
  function sources(base){
    const pkg=base.package?.replace('/','%2F');
    const feeds={
      github:{
        label:'GitHub',interval:15*minute,
        url:()=> 'https://api.github.com/repos/'+base.repo,
        read(data,at){
          const {full_name,stargazers_count:stars,forks_count:forks,language,license,created_at,pushed_at,archived}=data;
          requireData(full_name.toLowerCase()===base.repo.toLowerCase()&&count(stars)&&count(forks));
          requireData((language===null||typeof language==='string')&&typeof archived==='boolean');
          const spdx=license?.spdx_id;
          requireData(spdx==null||typeof spdx==='string');
          return {stars,forks,language,license:spdx==='NOASSERTION'?null:spdx,archived,
            created:iso(created_at).slice(0,4),pushed:pushed_at?iso(pushed_at):null,captured:iso(at)};
        }
      },
      downloads:{
        label:'npm downloads',interval:60*minute,
        url:at=>'https://api.npmjs.org/downloads/range/'+iso(at-60*day)+':'+iso(at-day)+'/'+pkg,
        read(data,at){
          const rows=data.downloads;
          requireData(data.package===base.package&&Array.isArray(rows)&&rows.length===60);
          requireData(rows.every((r,i)=>r.day===iso(at-(60-i)*day)&&count(r.downloads)));
          const sum=items=>items.reduce((n,r)=>n+r.downloads,0);
          const downloads=sum(rows.slice(30)),previous=sum(rows.slice(0,30));
          requireData(count(downloads)&&count(previous));
          return {start:rows[30].day,end:rows[59].day,previousStart:rows[0].day,previousEnd:rows[29].day,
            downloads,previous,daily:rows.slice(30).map(r=>r.downloads)};
        }
      },
      release:{
        label:'npm version',interval:60*minute,
        url:()=> 'https://registry.npmjs.org/'+pkg+'/latest',
        read(data){
          requireData(data.name===base.package&&typeof data.version==='string'&&
            /^\d+\.\d+\.\d+(?:[-+][\w.+-]+)?$/.test(data.version)&&data.version.length<=80);
          return {version:data.version};
        }
      }
    };
    if(!pkg){delete feeds.release;delete feeds.downloads}
    if(base.nuget)feeds.nuget={
      label:'NuGet',interval:60*minute,
      url:()=> 'https://azuresearch-usnc.nuget.org/query?q=packageid%3A'+encodeURIComponent(base.nuget)+'&take=1',
      read(data,at){
        const entry=data.data[0];
        requireData(entry.id===base.nuget&&count(entry.totalDownloads)&&typeof entry.version==='string'&&entry.version.length<=80);
        return {nugetTotal:entry.totalDownloads,nugetVersion:entry.version,nugetCaptured:iso(at)};
      }
    };
    if(base.jsr)feeds.jsr={
      label:'JSR metadata',interval:60*minute,
      url:()=> 'https://jsr.io/api/scopes/'+base.jsr.slice(1).replace('/','/packages/')+'/downloads',
      read(data,at){
        const jsrStart=iso(at-30*day),jsrEnd=iso(at-day);
        const series=data.total.filter(r=>r.kind==='jsr_meta'&&r.timeBucket>=jsrStart&&r.timeBucket<iso(at))
          .sort((a,b)=>a.timeBucket.localeCompare(b.timeBucket));
        requireData(series.length===30&&series.every((r,i)=>r.timeBucket.slice(0,10)===iso(at-(30-i)*day)&&count(r.count)));
        const jsrRequests=series.reduce((sum,r)=>sum+r.count,0);
        requireData(count(jsrRequests));
        return {jsrRequests,jsrStart,jsrEnd};
      }
    };
    if(base.crate)feeds.crate={
      label:'crates.io',interval:60*minute,url:()=> 'https://crates.io/api/v1/crates/'+base.crate,
      read(data,at){
        const cr=data.crate;
        requireData(cr.name===base.crate&&count(cr.downloads)&&typeof cr.max_stable_version==='string');
        return {crateTotal:cr.downloads,crateVersion:cr.max_stable_version,crateCaptured:iso(at)};
      }
    };
    if(base.releaseTag)feeds.assets={
      label:'GitHub release assets',interval:60*minute,
      url:()=> 'https://api.github.com/repos/'+base.repo+'/releases/latest',
      read(data,at){
        const {tag_name,published_at,assets}=data;
        requireData(typeof tag_name==='string'&&tag_name.length>0&&tag_name.length<=180&&
          Array.isArray(assets)&&assets.length>0&&assets.every(a=>count(a.download_count)));
        const assetTotal=assets.reduce((total,v)=>total+v.download_count,0);
        requireData(count(assetTotal));
        return {releaseTag:tag_name,released:iso(published_at),assetTotal,assetCount:assets.length,assetCaptured:iso(at)};
      }
    };
    return feeds;
  }
  function watch(base,render){
    const feeds=sources(base),state={},prefix='index.profile.v1.'+base.repo+'.'+base.package+'.';
    const names=Object.keys(feeds);
    for(const key of names){
      const item=state[key]={};
      try{
        const {at,data}=JSON.parse(localStorage.getItem(prefix+key));
        if(Number.isSafeInteger(at)&&at<=Date.now()&&iso(at)>=projectStats.captured){
          item.value=feeds[key].read(data,at);
          item.at=at;
        }
      }catch{} // Private browsing, empty cache or invalid record.
    }
    function paint(){
      const stats=Object.assign({},base,...names.map(k=>state[k].value));
      render(stats,names.map(k=>({label:feeds[k].label,at:state[k].at,error:state[k].error,busy:state[k].busy})));
    }
    async function load(key,now){
      const feed=feeds[key],item=state[key];
      item.busy=true;
      item.error=null;
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),10000);
      try{
        const res=await fetch(feed.url(now),{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache',signal:controller.signal});
        if(!res.ok){
          if(res.status===429||res.status===403){
            const reset=Number(res.headers.get('x-ratelimit-reset'))*1000;
            item.retry=reset>now?reset:now+feed.interval;
            item.error='Rate limited';
          }
          throw new Error('Source unavailable');
        }
        const data=await res.json();
        const value=feed.read(data,now);
        item.value=value;
        item.at=now;
        item.retry=0;
        // Retain only fields used by this page, never a registry manifest or readme.
        const saved=key==='nuget'?{data:[{id:base.nuget,version:value.nugetVersion,totalDownloads:value.nugetTotal}]}:
          key==='jsr'?{total:data.total.filter(r=>r.kind==='jsr_meta')}:
          key==='assets'?{tag_name:data.tag_name,published_at:data.published_at,
          assets:data.assets.map(a=>({download_count:a.download_count}))}:key==='crate'?{crate:{name:data.crate.name,downloads:data.crate.downloads,max_stable_version:data.crate.max_stable_version}}:key==='release'?{name:data.name,version:data.version}:key==='github'?
          Object.fromEntries(['full_name','stargazers_count','forks_count','language','license','created_at','pushed_at','archived'].map(k=>[k,data[k]])):data;
        try{localStorage.setItem(prefix+key,JSON.stringify({at:now,data:saved}))}catch{}
      }catch{
        if(!item.error){
          item.error='Unavailable';
          item.retry=now+5*minute;
        }
      }finally{
        clearTimeout(timeout);
        item.busy=false;
        paint();
      }
    }
    function refresh(manual=false){
      if(document.hidden)return;
      const now=Date.now();
      for(const key of names){
        const {at,retry,busy,error}=state[key];
        if(busy||(!manual&&retry>now)||(error==='Rate limited'&&retry>now))continue;
        if(!manual&&at&&now-at<feeds[key].interval&&
           !((key==='downloads'||key==='jsr')&&iso(at)!==iso(now)))continue;
        if(iso(now)<projectStats.captured){state[key].error='Check device date';continue}
        load(key,now);
      }
      paint();
    }
    const resume=()=>{if(!document.hidden)refresh()};
    document.addEventListener('visibilitychange',resume);
    window.addEventListener('online',()=>refresh(true));
    setInterval(resume,minute);
    refresh();
    return ()=>refresh(true);
  }
  return {watch};
})();

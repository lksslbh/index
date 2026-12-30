'use strict';

// Classic script bundles also work when the private site is opened directly from disk.
const datasets=new Map(), pendingDatasets=new Map();
if(usePilot){
  datasets.set(pilotFile,pilotStudies(pilotData));
  document.querySelector('footer a[href="measurements.csv"]').href='benchmarks/turns.csv';
  document.querySelector('footer a[href="study.json"]').href=pilotFile;
}else{
  for(const id of ['method','dictionary'])$(id).href+='&study='+cataloguePlan;
}
window.registerResults=(version,data)=>{
  const script=document.currentScript;
  if(!script||script.dataset.version!==version)return;
  datasets.set(script.dataset.file,data);
};
function fetchDataset(file){
  if(datasets.has(file))return Promise.resolve(datasets.get(file));
  if(pendingDatasets.has(file))return pendingDatasets.get(file);
  const request=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.dataset.file=file;
    script.dataset.version=new URL(file,location.href).searchParams.get('v');
    script.onload=script.onerror=()=>{
      script.remove();
      pendingDatasets.delete(file);
      if(datasets.has(file))resolve(datasets.get(file));
      else reject(new Error('Missing or outdated results'));
    };
    script.src=file;
    document.head.append(script);
  });
  pendingDatasets.set(file,request);
  return request;
}

const loadMessage=document.createElement('div');
loadMessage.className='wrap dataset-message';
loadMessage.setAttribute('role','status');
loadMessage.hidden=true;
document.querySelector('main').before(loadMessage);
function retryResults(message,retry){
  const button=document.createElement('button');
  button.className='control';
  button.textContent='Retry';
  button.onclick=()=>{loadMessage.hidden=true;retry()};
  loadMessage.replaceChildren(message,button);
  loadMessage.hidden=false;
}

let navigation=0;
function loadDay(key,id,ready){
  const request=++navigation;
  const days=db.datasets?.[key]?.days||[];
  const day=days.find(d=>d.plans.some(p=>id?p.plan===id:!p.archived&&overall(p)));
  const main=document.querySelector('main');
  loadMessage.hidden=true;
  const finish=rows=>{
    if(request!==navigation)return;
    main.removeAttribute('aria-busy');
    db.results=rows;
    ready();
  };
  if(!day)return finish([]);
  if(datasets.has(day.file))return finish(datasets.get(day.file));
  main.setAttribute('aria-busy','true');
  const delay=setTimeout(()=>{
    if(request===navigation){
      loadMessage.textContent='Loading '+titles[key].toLowerCase()+'…';
      loadMessage.hidden=false;
    }
  },180);
  fetchDataset(day.file).then(rows=>{
    clearTimeout(delay);
    if(request===navigation)loadMessage.hidden=true;
    finish(rows);
  },()=>{
    clearTimeout(delay);
    if(request!==navigation)return;
    main.removeAttribute('aria-busy');
    retryResults('Could not load '+titles[key].toLowerCase()+' for '+day.date+'.',()=>loadDay(key,id,ready));
  });
}
function chooseSheet(key){
  const id=relatedStudy(key)?.plan;
  loadDay(key,id,()=>{
    setSheet(key,false,id);
    $('sheets').querySelector('[aria-current]').focus({preventScroll:true});
  });
}

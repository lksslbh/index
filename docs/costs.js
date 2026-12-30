'use strict';

// Each model prices one resource. No model consumes sample performance bars.
const resourceModels={
  transfer:{count:1000,unit:'visits',input:'KiB per visit',rate:'traffic',
    quantity:n=>n/1048576,description:'Data sent on a first visit'},
  installer:{count:1000,unit:'downloads',input:'MiB per download',rate:'traffic',
    quantity:n=>n/1024,description:'Compressed installer size'},
  build:{count:1000,unit:'builds',input:'ms per clean build',
    description:'Clean build time',note:'One clean Linux build packaged 1,000 existing HTML guides. Installation time was excluded.'},
  throughput:{count:1000000,unit:'requests',input:'Requests per second',
    quantity:n=>1/(n*3600),description:'Sustained request rate',
    note:'Median JSON throughput over eight loopback connections. The client shared the Linux host.'},
  cpu:{count:1000000,unit:'requests',input:'CPU ms per request',rate:'cpu',
    description:'Processor time per request',note:'The server app pilot measured request CPU time on a Mac.'},
  process:{count:1000000,unit:'runs',input:'ms per process',
    description:'Process duration',note:'Median of eight Linux JSON round trips. Each run starts a fresh process.'},
  embedded:{count:1000000,unit:'tasks',input:'ms per task',
    description:'Time per embedded task'}
};
const computePricePage='https://www.digitalocean.com/pricing/droplets';
const rateCards={
  traffic:{price:0.01,unit:'GiB',label:'Traffic overage',source:'DigitalOcean Spaces pricing',
    url:'https://docs.digitalocean.com/products/spaces/details/pricing/',
    scope:'Only traffic above the shared 1,024 GiB allowance costs extra. Within the allowance this adds $0. Storage, compute and base fees are excluded.'},
  cpu:{price:0.0625/2,unit:'vCPU-hour',label:'CPU allocation',source:'DigitalOcean Droplet pricing',url:computePricePage,
    scope:'The CPU-Optimized reference plan costs $0.0625 per hour for two dedicated vCPUs. We split the rate equally and assume full use of both.'},
  host:{price:0.0625,unit:'host hour',label:'Compute allocation',source:'DigitalOcean Droplet pricing',url:computePricePage,
    scope:'Continuous work on an existing two-vCPU CPU-Optimized Droplet at $0.0625 per hour.'}
};
function costScenario(e){
  const key=sheet+'/'+e.id;
  let [kind,value]=costInputs[key]||[{web:'transfer',native:'installer',tooling:'build',server:'throughput',runtime:'process',engine:'embedded'}[sheet]];
  const model=resourceModels[kind],rate=rateCards[model.rate||'host'];
  let source,note=model.note;
  if(sheet==='web'){
    const metrics=eligible(e)?entry(e).metrics:null;
    value=cohort?.pilot?metrics?.transfer_kib:metrics?.total_transfer_kib;
    source=cohort?.pilot?pilotFile:'benchmarks/catalogue-log.json';
    note=cohort?.pilot==='all'?'Weighted cold transfer across the six pilot apps.':
      cohort?.pilot?'Cold transfer for the selected pilot app.':'Transfer on the first catalogue visit.';
  }else if(kind==='cpu')source=pilotFile;
  else if(diagnosticReadings[key])source=dataRoot+'results/diagnostics/ecosystem/'+diagnosticReadings[key].source+'.json';
  const measured=Number.isFinite(value)&&value>0;
  const amount=(n,count)=>count*(model.quantity?model.quantity(n):n/3600000);
  return {model,rate,source,note,value,measured,amount};
}
function costDollars(value){
  if(value>0&&value<0.0000005)return 'under $0.000001';
  return value.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:value<0.01?6:4});
}
const licensingNotes={
  slint:['Slint lists a $0 tier for proprietary desktop, mobile and web apps displaying #MadeWithSlint. Embedded devices are excluded.','https://slint.dev/pricing'],
  avalonia:['The core Avalonia UI framework is free. Avalonia XPF, the WPF compatibility product, is commercial.','https://avaloniaui.net/pricing'],
  qt:['Qt offers open source and commercial licences. Check which modules your app ships before budgeting for a licence.','https://doc.qt.io/qt-6/licensing.html']
};
function costPanel(e){
  const {model,rate,source,note,value,measured,amount}=costScenario(e);
  const fmt=n=>n.toLocaleString('en-US',{maximumSignificantDigits:5});
  const volume=model.count.toLocaleString('en-US')+' '+model.unit;
  const unit=model.input==='Requests per second'?'requests per second':model.input;
  const basis=rate.unit==='GiB'?'above the included allowance':'at full utilization';
  const resource=measured?amount(value,model.count):null;
  const license=licensingNotes[e.id];
  const licensing=license?'<p><b>Licensing</b> · '+esc(license[0])+' '+outLink(license[1],'Publisher terms')+'</p>':'';
  const headline=measured?
    '<strong class="context-number">≈ '+costDollars(resource*rate.price)+' per '+volume+'</strong>'+
    '<p>'+rate.label+' '+basis+', based on '+fmt(value)+' '+unit+'.</p>':
    '<p>'+model.description+' is unavailable for this selection. Enter your own figure to estimate '+rate.label.toLowerCase()+'.</p>';
  const evidence=measured?'<p><b>Measured</b> · '+esc(note)+' '+outLink(source,'Benchmark data')+'</p>'+
    '<p><b>Estimate</b> · '+fmt(resource)+' '+rate.unit+(rate.unit==='GiB'?'':'s')+' × $'+rate.price+' for '+volume+'.</p>':'';
  const assumptions=rate.scope+(rate.unit==='GiB'?'':' The test used different hardware. This excludes idle time, minimums, caps and network charges.');
  const input=(id,label,n)=>'<label>'+label+'<input id="cost-'+id+'" name="'+id+'" type="number" required min="0" step="'+(id==='count'?'1':'any')+'" value="'+(n??'')+'"></label>';
  return licensing+headline+'<details><summary>'+(measured?'Pricing assumptions':'Estimate costs')+'</summary>'+
    evidence+'<p><b>Assumed</b> · '+assumptions+' '+outLink(rate.url,rate.source)+'</p>'+
    '<form id="cost-calculator"><b>Your scenario</b><div class="criteria">'+
    input('usage',model.input,measured?Number(value.toPrecision(6)):null)+
    input('count','Number of '+model.unit,model.count)+input('price','USD per '+rate.unit,rate.price)+
    '</div><output for="cost-usage cost-count cost-price"></output><button type="reset" class="text">Reset</button></form></details>';
}
function bindCosts(e){
  const form=$('cost-calculator'),output=form.querySelector('output'),{amount,rate}=costScenario(e);
  function update(){
    const [usage,count,price]=Array.from(form.querySelectorAll('input'),el=>el.valueAsNumber);
    const total=amount(usage,count)*price;
    if(!form.checkValidity()||usage<=0||count<=0||!Number.isFinite(total)){
      output.textContent='Enter a positive measurement and quantity, and a rate of zero or more.';
      return;
    }
    output.textContent=rate.label+' · '+costDollars(total);
  }
  form.oninput=update;
  form.onreset=()=>queueMicrotask(update);
  form.onsubmit=event=>event.preventDefault();
  update();
}

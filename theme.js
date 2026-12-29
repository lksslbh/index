'use strict';
(()=>{
  const system=matchMedia('(prefers-color-scheme: dark)');
  let theme='system';
  try{theme=localStorage.getItem('web-analysis-theme')||theme}catch{}
  function apply(){
    const dark=theme==='system'?system.matches:theme==='dark';
    document.documentElement.dataset.theme=dark?'dark':'light';
    const button=document.getElementById('theme');
    if(!button)return;
    const label='Switch to '+(dark?'light':'dark')+' mode';
    button.setAttribute('aria-label',label);
    button.title=label;
    const path=dark?'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0':'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z';
    button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
    button.onclick=()=>{
      theme=dark?'light':'dark';
      try{localStorage.setItem('web-analysis-theme',theme)}catch{}
      apply();
    };
  }
  apply();
  document.addEventListener('DOMContentLoaded',apply);
  system.addEventListener('change',apply);
})();

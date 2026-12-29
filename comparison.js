'use strict';
const menu=document.querySelector('#method');
document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false});
document.addEventListener('keydown',e=>{if(menu.open&&e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}});
document.addEventListener('focusin',e=>{if(!menu.contains(e.target))menu.open=false});
function switchMode(mode){
  document.querySelector('#scoretable').hidden=mode!=='table';
  document.querySelector('#bars').hidden=mode!=='chart';
  for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
}
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>switchMode(b.dataset.mode);
for(const link of document.querySelectorAll('.card'))link.onclick=()=>switchMode('table');
document.querySelector('#expand').onclick=e=>{
  const open=e.currentTarget.getAttribute('aria-expanded')!=='true';
  e.currentTarget.setAttribute('aria-expanded',String(open));
  e.currentTarget.textContent=open?'Hide definitions':'Show definitions';
  for(const def of document.querySelectorAll('.raw th p'))def.hidden=!open;
};

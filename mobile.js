'use strict';

// One shared picker. Native selects own the values and change handlers.
const mobileSheet=document.createElement('dialog');
mobileSheet.id='mobile-sheet';
mobileSheet.setAttribute('aria-labelledby','mobile-heading');
document.body.append(mobileSheet);
let activeChoice=null;
const sheetLayout=matchMedia('(max-width:700px), (pointer:coarse)');

function mobileChoice(select,title){
  if(!select)return;
  let trigger=select.nextElementSibling;
  if(!trigger?.classList.contains('mobile-choice')){
    trigger=document.createElement('button');
    trigger.type='button';
    trigger.className='mobile-choice';
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.setAttribute('aria-controls','mobile-sheet');
    trigger.setAttribute('aria-expanded','false');
    trigger.innerHTML='<span></span>'+icon('down');
    select.after(trigger);
    select.classList.add('has-choice');
    trigger.onclick=()=>{
      if(trigger===activeChoice)closeChoices();
      else openChoices(select,title,trigger);
    };
    trigger.onkeydown=e=>{
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        e.preventDefault();
        if(trigger!==activeChoice)openChoices(select,title,trigger);
      }
    };
  }
  const current=select.selectedOptions[0]?.textContent||title;
  trigger.firstChild.textContent=current;
  trigger.title=current;
  trigger.setAttribute('aria-label',title+', '+current);
  if(select.id==='filter'||select.hasAttribute('data-field-key'))trigger.classList.toggle('active',!!select.value);
  trigger.disabled=select.disabled||!select.options.length;
  return trigger;
}

// Keep menus outside clipped chart cards and flip above low controls.
function placeMenu(menu,trigger,alignRight=false){
  const rect=trigger.getBoundingClientRect();
  const edge=10,gap=6;
  const above=rect.top-gap-edge,below=innerHeight-rect.bottom-gap-edge;
  const up=below<Math.min(340,menu.scrollHeight+2)&&above>below;
  const width=Math.min(innerWidth-edge*2,Math.max(rect.width,alignRight?300:264));
  const left=alignRight||rect.left+width>innerWidth-edge?rect.right-width:rect.left;
  Object.assign(menu.style,{
    width:width+'px',left:Math.max(edge,Math.min(left,innerWidth-width-edge))+'px',
    top:up?'auto':rect.bottom+gap+'px',bottom:up?innerHeight-rect.top+gap+'px':'auto',
    maxHeight:Math.min(420,Math.max(0,up?above:below))+'px'
  });
}

function closeChoices(restore=false){
  const trigger=activeChoice;
  if(!trigger)return;
  activeChoice=null;
  trigger.setAttribute('aria-expanded','false');
  mobileSheet.close();
  mobileSheet.onkeydown=null;
  mobileSheet.replaceChildren();
  if(restore)trigger.focus({preventScroll:true});
}
mobileSheet.oncancel=e=>{e.preventDefault();closeChoices(true)};
mobileSheet.onclick=e=>{if(e.target===mobileSheet)closeChoices(true)};
function outsideChoice(e){
  if(activeChoice&&!mobileSheet.contains(e.target)&&!activeChoice.contains(e.target))closeChoices();
}
document.addEventListener('pointerdown',outsideChoice);
document.addEventListener('focusin',outsideChoice);
sheetLayout.addEventListener('change',()=>closeChoices(true));
function positionChoices(){
  if(!activeChoice)return;
  if(sheetLayout.matches){
    // The software keyboard can shrink the visual viewport without resizing the page.
    const view=window.visualViewport;
    if(view&&view.scale===1){
      mobileSheet.style.setProperty('--keyboard',Math.max(0,innerHeight-view.height-view.offsetTop)+'px');
      mobileSheet.style.setProperty('--visible-height',Math.max(0,view.height-24)+'px');
    }
    return;
  }
  const rect=activeChoice.getBoundingClientRect();
  if(!rect.width||rect.bottom<=0||rect.top>=innerHeight)closeChoices();
  else placeMenu(mobileSheet,activeChoice,activeChoice.id==='columns');
}
window.addEventListener('resize',positionChoices);
window.addEventListener('scroll',positionChoices,{passive:true});
window.visualViewport?.addEventListener('resize',positionChoices);
window.visualViewport?.addEventListener('scroll',positionChoices);

function bindChoiceSearch(input,list,selector){
  const rows=[...list.querySelectorAll(selector)];
  input.oninput=()=>{
    // Preserve the search field position as the result list shrinks.
    if(!list.style.height)list.style.height=list.clientHeight+'px';
    const terms=input.value.trim().toLowerCase().split(/\s+/);
    for(const row of rows)row.hidden=!terms.every(t=>row.textContent.toLowerCase().includes(t));
    list.querySelector('p').hidden=rows.some(row=>!row.hidden);
    list.scrollTop=0;
  };
}

// Single- and multi-select menus share the same frame, search and dismissal.
function openChoicePanel(trigger,title,content,searchLabel){
  closeChoices();
  const compact=sheetLayout.matches;
  const multi=trigger.id==='columns';
  activeChoice=trigger;
  trigger.setAttribute('aria-expanded','true');
  mobileSheet.removeAttribute('style');
  mobileSheet.classList.toggle('floating',!compact);
  mobileSheet.innerHTML='<div class="choice-panel"><header><h2 id="mobile-heading">'+esc(title)+'</h2>'+
    '<button aria-label="Close menu" '+(compact?'autofocus':'')+'>'+icon('close')+'</button></header>'+
    (searchLabel?'<div class="choice-search">'+icon('search')+'<input type="search" '+
      (multi?'id="find-column" aria-label="Search columns"':'aria-label="Find an option"')+
      ' placeholder="'+esc(searchLabel)+'" autocomplete="off" '+(compact?'':'autofocus')+'></div>':'')+
    content+'</div>';
  mobileSheet.querySelector('header button').onclick=()=>closeChoices(true);
  if(multi)mobileSheet.onkeydown=e=>{
    if(e.key==='Escape'){e.preventDefault();closeChoices(true)}
    if(!compact&&e.key==='Tab'){
      const first=mobileSheet.querySelector('input:not([disabled])');
      if((e.shiftKey&&e.target===first)||(!e.shiftKey&&e.target.id==='finish-columns'))closeChoices(true);
    }
  };
  if(compact)mobileSheet.showModal();
  else mobileSheet.show();
  positionChoices();
}

function openChoices(select,title,trigger){
  const items=[...select.options];
  const compact=sheetLayout.matches;
  const sectionPicker=!!select.closest('.contents');
  openChoicePanel(trigger,title,'<div class="choice-options">'+items.map((item,i)=>
      '<button type="button" data-index="'+i+'" aria-pressed="'+item.selected+'" '+(item.disabled?'disabled':'')+'>'+
      '<span>'+esc(item.textContent)+'</span>'+(item.selected?'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>':'')+'</button>').join('')+
    '<p role="status" hidden>No matching options</p></div>',items.length>=8?'Search options':'');
  const list=mobileSheet.querySelector('.choice-options');
  const buttons=[...list.querySelectorAll('button')];
  const input=mobileSheet.querySelector('input');
  const available=()=>buttons.filter(b=>!b.hidden&&!b.disabled);
  if(input)bindChoiceSearch(input,list,'button');
  mobileSheet.onkeydown=e=>{
    if(e.key==='Escape'||(!compact&&e.key==='Tab')){
      if(e.key==='Escape')e.preventDefault();
      closeChoices(true);
      return;
    }
    const options=available();
    if(!options.length)return;
    const pos=options.indexOf(e.target);
    if(e.key==='Enter'&&e.target===input){e.preventDefault();options[0].click();return}
    let next;
    if(e.key==='ArrowDown')next=options[pos+1]||options[0];
    else if(e.key==='ArrowUp')next=pos<=0?options.at(-1):options[pos-1];
    else if(e.key==='Home'&&pos>=0)next=options[0];
    else if(e.key==='End'&&pos>=0)next=options.at(-1);
    else if(pos>=0&&e.key.length===1&&e.key.trim()&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
      if(input){input.focus();return}
      next=options.slice(pos+1).concat(options.slice(0,pos+1)).find(b=>b.textContent.toLowerCase().startsWith(e.key.toLowerCase()));
    }
    if(next){e.preventDefault();next.focus()}
  };
  list.onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    const i=Number(button.dataset.index);
    closeChoices(true);
    if(i===select.selectedIndex&&!sectionPicker)return;
    select.selectedIndex=i;
    mobileChoice(select,title);
    select.dispatchEvent(new Event('change',{bubbles:true}));
  };
  const selected=buttons[select.selectedIndex];
  if(!compact&&!input)(selected||available()[0])?.focus({preventScroll:true});
  if(selected)list.scrollTop=selected.offsetTop-(list.clientHeight-selected.offsetHeight)/2;
}

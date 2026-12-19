(function kyNgo35() {
  'use strict';
  if (window.__vkkKyNgo35) return;
  window.__vkkKyNgo35 = true;
  const paper = '.paper.folio23, .folio23, .wandering, dialog, [role="dialog"], .paper';
  const action = 'button, [role="button"], [data-do], a';
  const choice = '.decision';
  const skipLabel = /^[^\p{L}\p{N}]*hiện toàn bộ[^\p{L}\p{N}]*$/iu;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const style = document.createElement('style');
  style.textContent = `
    [data-vkk35-skip] {
      position:absolute !important; width:1px !important; height:1px !important;
      min-width:0 !important; min-height:0 !important; opacity:0 !important;
      padding:0 !important; border:0 !important; margin:0 !important;
      clip-path:inset(50%) !important; pointer-events:none !important;
      overflow:hidden !important;
    }
    .decision[data-vkk35-choice] {
      transition:translate .16s ease, border-color .17s ease, box-shadow .17s ease,
        background-color .17s ease, scale .12s ease;
    }
    .decision[data-vkk35-choice]:focus-visible {
      outline: 2px solid #722d0c; outline-offset:2px;
    }
    @media (hover:hover) and (pointer:fine) {
      .decision[data-vkk35-choice]:enabled:hover {
        translate:0 -2px; border-color:#884016;
        box-shadow:inset 3px 0 #993f12, 0 4px 10px #622d091b;
      }
    }
    .decision[data-vkk35-choice]:enabled:active {
      scale:.988; translate:0 1px; box-shadow:inset 0 2px 7px #672d142e;
    }
    @media (prefers-reduced-motion: reduce) {
      .decision[data-vkk35-choice] {transition:none !important; translate:none !important; scale:none !important}
    }
  `;
  document.head.append(style);
  let live = null, bypass = null, scheduled = false, quiet;
  const marked = new WeakMap(), shown = new WeakSet(), running = new Set();
  const label = el => el.textContent.replace(/\s+/g,' ').trim();
  const visible = el => el.isConnected && !el.hidden && !el.disabled &&
    el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  function getScope(button) {
    for (let root=button.parentElement; root && root!==document.body; root=root.parentElement) {
      if (root.matches(paper) && root.querySelector(choice)) return root;
      if (root.matches('.desk') && root.querySelector('.decision')) return root;
    }
    return null;
  }
  function mask(el) {
    if (marked.has(el)) return;
    marked.set(el, [el.getAttribute('tabindex'),el.getAttribute('aria-hidden')]);
    el.setAttribute('data-vkk35-skip','');
    el.setAttribute('tabindex','-1');
    el.setAttribute('aria-hidden','true');
  }
  function restore(el) {
    const old=marked.get(el);
    if (!old) return;
    el.removeAttribute('data-vkk35-skip');
    ['tabindex','aria-hidden'].forEach((k,i)=>old[i]===null ? el.removeAttribute(k) : el.setAttribute(k,old[i]));
    marked.delete(el);
  }
  function reveal(root) {
    if (!root?.isConnected) return;
    const rows = [...root.querySelectorAll(choice)];
    rows.forEach((el,i)=>{
      if (shown.has(el)||!el.getClientRects().length) return;
      shown.add(el);
      el.setAttribute('data-vkk35-choice','');
      if (reduce.matches || !el.animate) return;
      const motion = el.animate([
        {opacity:0,translate:'0 10px'},
        {opacity:1,translate:'0 0'}
      ], {duration:290,delay:Math.min(i,5)*75,easing:'cubic-bezier(.2,.74,.26,1)',fill:'backwards'});
      running.add(motion);
      motion.onfinish=motion.oncancel=()=>running.delete(motion);
    });
  }
  // Only hide choices while the existing story control can actually finish the text.
  const pending=new Map();
  function hold(root) {
    for (const el of root.querySelectorAll(choice)) {
      if (pending.has(el)) continue;
      pending.set(el, [el.style.getPropertyValue('visibility'),el.style.getPropertyPriority('visibility')]);
      el.style.setProperty('visibility','hidden','important');
    }
  }
  function release() {
    for (const [el,[value,priority]] of pending) {
      if (el.style.visibility==='hidden') {
        if(value) el.style.setProperty('visibility',value,priority);
        else el.style.removeProperty('visibility');
      }
    }
    pending.clear();
  }
  function watchText() {
    clearTimeout(quiet);
    if (!live) return;
    const current=live.btn;
    // Keep choices usable even if the game leaves the original control in place.
    quiet=setTimeout(()=>{
      if(live?.btn===current) {
        shown.add(current);
        sync();
      }
    },2200);
  }
  function sync() {
    scheduled=false;
    let found=null;
    const scopes = new Set();
    for(const el of document.querySelectorAll('[data-vkk35-skip]')) {
      if(!skipLabel.test(label(el))) restore(el);
    }
    for (const btn of document.querySelectorAll(action)) {
      if (!skipLabel.test(label(btn))) continue;
      const root=getScope(btn);
      if (!root) continue;
      scopes.add(root);
      if (visible(btn)) {
        mask(btn);
        if (!shown.has(btn)) found={btn,root};
      } else if (btn.hidden || btn.disabled || !btn.getClientRects().length) {
        shown.delete(btn);
      }
    }
    if (live && (found?.btn!==live.btn || live.root!==found.root)) {
      const last=live; live=null; clearTimeout(quiet); release();
      if (!last.btn.isConnected || !skipLabel.test(label(last.btn))) restore(last.btn);
      if(!found || last.root!==found.root) reveal(last.root);
    }
    if (found) {
      const started=found.btn!==live?.btn || found.root!==live?.root;
      live=found;
      if(started)watchText();
      hold(found.root);
    }
    for (const root of scopes) if(root!==live?.root) reveal(root);
    if(!live) for(const root of document.querySelectorAll('.folio23 .wandering, .wandering.folio23')) reveal(root);
  }
  function schedule() {
    if(scheduled) return;
    scheduled=true;
    requestAnimationFrame(sync);
  }
  function skip(event) {
    if (!live || bypass || event.defaultPrevented || event.button!==0) return;
    const {btn,root}=live;
    if(!visible(btn)||!skipLabel.test(label(btn))) {sync();return;}
    const target=event.target;
    if(!(target instanceof Element) || target===btn || btn.contains(target)) return;
    if(target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const other=target.closest('button,a,[role="button"],[data-do]');
    if(other && !other.closest(choice) && other!==root && !other.contains(root)) return;
    if(document.querySelector('dialog[open]') && !btn.closest('dialog[open]')) return;
    if(window.getSelection()?.toString().trim()) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    bypass=btn;
    try {btn.click();shown.add(btn);}
    finally {bypass=null;sync();}
  }
  window.addEventListener('click',skip,true);
  window.addEventListener('keydown',e=>{
    if (!live || e.repeat || e.altKey || e.ctrlKey || e.metaKey ||
        !['Enter',' '].includes(e.key) || ![document.body,document.documentElement,live.root].includes(e.target)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const btn=live.btn;
    if(visible(btn)&&skipLabel.test(label(btn))) {
      bypass=btn;
      try {btn.click();shown.add(btn);} finally {bypass=null;sync();}
    }
  },true);
  reduce.addEventListener?.('change',()=>{ if(reduce.matches) for(const a of running) a.cancel(); });
  const observer=new MutationObserver(changes=>{
    if(live && changes.some(c=>c.type!=='attributes' && live.root.contains(c.target) &&
       !(c.target.parentElement?.closest(choice)))) watchText();
    for(const change of changes) {
      if (change.type==='attributes') {
        if(change.target===live?.btn || change.target.matches(action) || change.target.matches(paper)) {schedule();return;}
      } else if(change.type==='characterData') {
        if(change.target.parentElement?.closest(action)) {schedule();return;}
      } else if(change.target instanceof Element && (change.target.matches(action) ||
        [...change.addedNodes,...change.removedNodes].some(n=>n.nodeType===1))) {schedule();return;}
    }
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','disabled','class','style','open']});
  sync();
})();

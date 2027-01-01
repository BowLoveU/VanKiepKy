'use strict';
// Several annual ticks in one confirmation share a dial. The UI never advances game state.
const SeasonDial=(()=>{
 const seasons=['Xuân','Hạ','Thu','Đông'];
 const season=m=>Math.floor(m%12/3);
 const name=m=>seasons[season(m)]+' · Tháng '+(m%12+1);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let pending=null,visible=null,timer;
 function tiles(first,n,active=-1){
   return Array.from({length:n},(_,i)=>'<i class="period'+season(first+i)+(i===active?' here':i<active?' past':'')+'"></i>').join('')
 }
 function header(){
   const m=Calendar22.current();
   return '<div class="monthStrip22" role="img" aria-label="'+name(m)+' · '+m+' tháng đã qua" title="'+name(m)+'"><div>'+tiles(0,12,m)+'</div><b>'+name(m)+'</b></div>'
 }
 function face(){
   const ticks=Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+' 50 50)" d="'+(i%3?'M50 8v5':'M50 5l3 6-3 6-3-6z')+'"/>').join('');
   return '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">'+
     '<circle cx="50" cy="50" r="49"/><circle cx="50" cy="50" r="44" opacity=".38"/>'+ticks+
     '<path d="M50 21v58M21 50h58M50 21l29 29-29 29-29-29z" opacity=".2"/>'+
     '<g class="dialHands22" stroke-width="3"><path d="M50 18v32h21"/></g><circle cx="50" cy="50" r="4" fill="currentColor"/></svg>'
 }
 function track(first,n){
   // A repeated vector pattern keeps even the longest waits bounded in DOM size.
   if(n<=120)return '<div class="monthCells22" aria-hidden="true">'+tiles(first,n)+'</div>';
   const year=Array.from({length:12},(_,i)=>'<rect x="'+i+'" width=".92" height="1" class="period'+season(first+i)+'"/>').join('');
   return '<svg aria-hidden="true" viewBox="0 0 '+n+' 1" preserveAspectRatio="none"><defs><pattern id="months22" width="12" height="1" patternUnits="userSpaceOnUse">'+year+'</pattern></defs><rect width="'+n+'" height="1" fill="url(#months22)"/></svg>'
 }
 function clear(){
   clearTimeout(timer);visible?.remove();visible=null
 }
 function play(event){
   if(event!==pending)return;
   pending=null;
   const {owner,first,n}=event;
   if(owner!==s||mode!=='play'||reduced.matches)return;
   clear();
   const box=document.createElement('div'),duration=Math.min(1650,570+90*n);
   box.className='monthDial22';box.setAttribute('role','status');
   box.style.setProperty('--span',duration+'ms');
   box.style.setProperty('--steps',n);
   box.dataset.months=n;
   box.innerHTML=face()+'<strong>'+Calendar22.label(n)+' trôi qua</strong>'+
     '<div class="monthTrack22">'+track(first,n)+'</div><span>'+name(first)+' → '+name(first+n)+'</span>';
   if(box.showPopover)box.popover='manual';
   visible=box;document.body.append(box);box.showPopover?.();
   timer=setTimeout(clear,duration+170)
 }
 function queue(owner,first,n){
   if(reduced.matches)return;
   if(pending?.owner===owner){pending.n+=n;return}
   const event=pending={owner,first,n};
   queueMicrotask(()=>play(event))
 }
 // Keep only the visual cue on the receipt. The calendar has already settled.
 function defer(receipt){
   if(pending?.owner!==s)return;
   receipt.dial23={first:pending.first,n:pending.n};
   pending=null
 }
 function resume({dial23}){
   if(dial23&&sane(dial23.first,12)&&sane(dial23.n,13)&&dial23.n>0)
     queue(s,dial23.first,dial23.n)
 }
 reduced.addEventListener('change',clear);
 for(const type of ['pointerdown','keydown'])document.addEventListener(type,()=>{if(visible)clear()},true);
 return {header,queue,defer,resume}
})();

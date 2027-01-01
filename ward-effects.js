'use strict';
// Render only observed changes. The ledger is frozen by the time playback starts.
const WardEffects=(()=>{
 function meter(b){
   if(!HeavenWard.rank(b))return '';
   const left=Math.min(b.hp,HeavenWard.cap(b,b.max)),floor=Math.max(0,b.hp-left);
   const title='Trần Thiên Hộ · Còn có thể lấy '+left+' máu · Mốc '+floor;
   return '<button class="wardMark" data-floor="'+floor+'" style="--floor:'+100*floor/b.max+'%" data-do="wardMark" aria-label="'+title+'" title="'+title+'"></button>'
 }
 function describe(b){
   const left=Math.min(b.hp,HeavenWard.cap(b,b.max));
   return '<p class="wardLimit">Còn có thể lấy '+left+' máu trong lượt. Vạch ở '+(b.hp-left)+' máu trước khi xét lớp cứu.</p>'
 }
 function snapshot(b){
   return {lamp:b.lampBroken,threads:b.wardThreads,waiting:HeavenWard.waiting(b),weak:b.wardWeak,burn:b.meridian?.burn?.length||0}
 }
 function close(b,was,visual,ours){
   if(was.weak&&!ours)visual.weak=true;
   if(b.wardWeak&&(!was.weak||visual.weak))visual.drain=true;
   if(!was.lamp&&b.lampBroken)visual.lamp=true;
   if(!was.waiting&&HeavenWard.waiting(b))visual.threads=b.wardThreads;
   if(was.waiting&&!HeavenWard.waiting(b)){
     visual.threadEnd=b.hp?'coil':'cut';
     visual.threads=was.threads||1
   }
   const ash=was.burn-(b.meridian?.burn?.length||0);
   if(ash>0)visual.ash=ash
 }
 function lamp(b){
   if(HeavenWard.rank(b)<2)return '';
   const state=b.lampBroken?'Đã vỡ':'Sẵn sàng';
   return '<svg class="wardLamp'+(b.lampBroken?' spent':'')+'" viewBox="0 0 24 24" role="img" aria-label="Tàn Đăng · '+state+'"><path d="M6 21h12M12 16v5M2 10q1 7 10 7t10-7Z" fill="none" stroke="currentColor" stroke-width="2"/>'+
     (b.lampBroken?'<path d="M11 10l3 2-3 3" fill="none" stroke="currentColor"/>':'<path fill="currentColor" d="M12 0Q3 11 12 10Q18 9 12 0Z"/>')+'</svg>'
 }
 function volley(ledger){
   const index=ledger.findIndex(([hp,cap])=>cap>0);
   const marks=ledger.map(([hp,cap],i)=>{
     const block=!hp&&!!cap;
     return '<g transform="translate('+(block?i%2?208:110:165)+' 26)" color="'+(block?'#c9fadc':i%2?'#ffdfa7':'#fff')+'"><g class="jadeHit" style="--step:'+i+';--drift:'+(block?(i%2?24:-24):0)+'px"><use href="#wardTrace"/><text text-anchor="middle" fill="currentColor" y="5">'+(block?'Đã chặn':hp?'−'+hp:'Đã đỡ')+'</text></g></g>'
   }).join('');
   const seal=index<0?'':'<g class="jadeSeal" style="--step:'+index+'"><path d="M165 5l24 10v20l-24 10-24-10V15Z" stroke="#b1ffe6" stroke-width="2" fill="#1a594d"/></g>';
   return '<svg class="jadeSequence" viewBox="0 0 240 58" style="--count:'+ledger.length+'" aria-hidden="true"><defs><g id="wardTrace"><path d="M-32 0l9-9h46l9 9-9 9h-46Z" fill="#152929" stroke="currentColor"/><path d="M-27 0h3m48 0h3" stroke="currentColor"/></g></defs>'+seal+marks+'</svg>'
 }
 function seals(support){
   const link='<svg viewBox="0 0 48 18" fill="none" stroke="currentColor" stroke-width="1.6">'+
     '<path class="sealThread" d="M0 9Q8 1 16 9T32 9H36"/><path class="sealKnot" d="M40 2L47 9L40 16L33 9ZM36 9H44M40 5V13"/></svg>';
   return '<span class="auxSeal">'+support.map(([slot,bonus])=>'<span>Phụ '+slot+link+'Chính <b>'+bonus+'</b></span>').join('')+'</span>'
 }
 function show(stage,visual,ms){
   if(!visual)return;
   const pieces=[];
   const lines=(count,cls)=>Array.from({length:count},(_,i)=>'<i class="'+cls+'" style="--i:'+i+'"></i>').join('');
   if(visual.lamp)pieces.push('<span class="wick">♨ 1 máu</span>');
   if(visual.drain)pieces.push('<span class="jadeBreath">Kiệt lực</span>');
   if(visual.threads)pieces.push('<span class="lifeLine '+(visual.threadEnd||'')+'">'+lines(visual.threads,'thread')+'</span>');
   if(visual.ash)pieces.push('<span class="burnAsh">'+lines(visual.ash,'ember')+'</span>');
   if(visual.fuel)pieces.push('<span class="fuelAxis" data-fuel="'+visual.fuel+'">'+lines(visual.fuel,'fuel')+'<b>◆</b>'+(visual.refund?lines(1,'refund'):'')+'</span>');
   if(visual.support)pieces.push(seals(visual.support));
   if(visual.ledger)pieces.push(volley(visual.ledger));
   if(!pieces.length)return;
   const effect=document.createElement('div');
   effect.className='wardMotion';effect.setAttribute('aria-hidden','true');
   effect.style.setProperty('--anim',ms+'ms');
   effect.innerHTML=pieces.join('');
   stage.append(effect);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
     effect.animate([{opacity:1},{opacity:1,offset:.9},{opacity:0}],{duration:ms}).onfinish=()=>effect.remove()
   }
 }
 return {meter,describe,snapshot,close,lamp,show}
})();

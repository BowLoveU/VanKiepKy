'use strict';
// The battle has already settled. This layer only presents that turn.
const SecretFilm=(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let session,active;
 const hue=['#ffda8b','#73f8be','#8adeff','#ffa070','#f0c89f'];
 const blade='<path d="M0-93L6-76 4-1 0 7-4-1-6-76Z" fill="#eeffff" stroke="currentColor"/><path d="M0-86L3-68 1-7H0Z" fill="#47708d"/><path d="M-19-7L-8-4 0-9 8-4 19-7 13 0 4 3 3 30 6 34 0 39-6 34-3 30-4 3-13 0Z" fill="#472e29" stroke="#ffdc90" stroke-width="2"/><path d="M0-5L4 0 0 6-4 0Z" fill="currentColor"/>';
 const eye=`<svg class="sfFace" viewBox="0 0 600 320" aria-hidden="true">
  <defs><radialGradient id="redIris"><stop stop-color="#220306"/><stop offset=".3" stop-color="#100007"/><stop offset=".5" stop-color="#ff281c"/><stop offset="1" stop-color="#72000c"/></radialGradient></defs>
  <path fill="#02030b" d="M30 0H586L553 137 465 241 319 320 186 262 125 175 52 235 101 66Z"/>
  <path fill="#16182a" d="M73 0H255L64 208 148 56 0 184ZM404 0H600L398 129 526 35 368 103ZM343 32L280 172 169 212 249 165Z"/>
  <g class="sfGaze"><path fill="#fff0dc" d="M320 166Q393 92 506 80Q437 151 320 166Z"/>
  <path fill="url(#redIris)" d="M373 124Q404 108 438 97Q455 138 403 144Q382 144 373 124"/><circle cx="418" cy="112" r="4" fill="white"/>
  <path fill="#ff3826" d="M239 169L405 121 600 83 429 124Z"/></g>
  <path fill="none" stroke="#8c5651" stroke-width="2" d="M304 173L287 207 300 211M510 93L462 134"/>
  <path class="sfMouth" fill="#ffe5cd" d="M263 241Q314 245 365 225Q333 277 263 241Z"/></svg>`;
 const trails='<linearGradient id="sfLight" x2="0" y2="1"><stop stop-color="#fff9d5"/><stop offset=".3" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>'+
   '<g id="sfComet"><path fill="url(#sfLight)" d="M0-96L8 0 0 320-8 0Z"/><use href="#sfBlade"/></g>';
 function orbit(radius,count,size,reverse=false){
   const blades=Array.from({length:count},(_,i)=>
     '<use href="#sfBlade" transform="rotate('+360*i/count+') translate(0 -'+radius+') scale('+size+')"/>').join('');
   return '<circle r="'+radius+'" fill="none" stroke="currentColor" stroke-dasharray="14 4 1 4"/>'+
     '<g class="sfOrbit'+(reverse?' sfInner':'')+'">'+blades+'</g>'
 }
 function swordStorm(){
   // Each wave releases pairs from opposite sides, with the tips fading near the target.
   const waves=[[26,.39,0,460],[22,.56,320,550],[12,.8,800,620]];
   return waves.map(([count,size,delay,duration],wave)=>{
     const blades=Array.from({length:count},(_,i)=>{
       const angle=360*i/count+wave*19;
       const radians=angle*Math.PI/180,x=-Math.sin(radians),y=Math.cos(radians);
       const edge=Math.min((x>0?110:490)/Math.abs(x),(y>0?153:197)/Math.abs(y));
       const start=Math.round(Math.max(240,edge+100));
       const offset=delay+i%(count/2)*24;
       return '<g transform="rotate('+angle.toFixed(2)+')"><use href="#sfComet" class="sfRush" style="--from:'+start+'px;--delay:'+offset+'ms"/></g>'
     }).join('');
     return '<g transform="translate(490 197)" style="--size:'+size+';--duration:'+duration+'ms;--end:'+Math.round(93*size+12)+'px">'+blades+'</g>'
   }).join('')
 }
 function swordStage(hero,enemy){
   const ring=orbit(224,32,.46)+orbit(152,18,.36,true);
   return '<svg class="sfStage" viewBox="0 0 600 350" aria-hidden="true"><defs><g id="sfBlade">'+blade+'</g>'+trails+'</defs>'+
     '<g transform="translate(300 217) scale(2.05)"><use href="#sfBlade" class="sfMain"/></g>'+
     '<g class="sfAscend"><g transform="translate(300 175) scale(1 .57)">'+ring+'</g>'+
     '<g transform="translate(300 8) scale(-1.15 1.15)">'+hero+'</g></g>'+
     '<g class="sfImpact"><g transform="translate(109 -19) scale(-.85 .85)">'+hero.replaceAll('filmSilk','launchSilk')+'</g><g transform="translate(490 57) scale(-1 1)">'+enemy+'</g>'+
     swordStorm()+'<circle class="sfPulse" cx="490" cy="227" r="49" fill="none" stroke="currentColor" stroke-width="5"/></g></svg>'+'<strong class="sfCry">GIẾT!</strong>'
 }
 function scene(stage,id){
   const figure=side=>stage.querySelector('.a28-'+side+' .a28-model')?.innerHTML||'';
   const hero=figure('player').replaceAll('arenaSilk28','filmSilk'),enemy=figure('enemy');
   const words=SecretArts.names[id].toUpperCase().split(' ').map((w,i)=>'<b style="--i:'+i+'">'+Array.from(w.normalize('NFC'),ch=>'<span>'+ch+'</span>').join('')+'</b>').join('');
   const action=id===3?swordStage(hero,enemy):SecretChoreo.stage(id,hero,enemy);
   return '<div class="sfMist"></div>'+eye+action+'<div class="sfWords">'+words+'</div><strong class="sfDamage"></strong>'
 }
 function play(move,stage){
   const id=move.visual.secret,mode=SecretArts.modeOf();
   if(id===undefined||mode===1||reduce.matches||document.hidden||mode===2&&move.b.secretShown||mode===3&&session===Accounts.session())return;
   const layer=document.createElement('dialog');
   layer.className='secretFilm';layer.classList.toggle('sfStorm',id===3);
   layer.setAttribute('aria-label','Bí Pháp · '+SecretArts.names[id]);
   layer.style.setProperty('--sf',hue[id%5]);
   SecretChoreo.style(layer,id);
   layer.innerHTML='<div class="sfCanvas">'+scene(stage,id)+'</div><button type="button">Bỏ qua ›</button>';
   document.body.append(layer);layer.showModal();
   active=layer;session=Accounts.session();move.b.secretShown=true;save();
   const start=performance.now(),counter=layer.querySelector('.sfDamage'),hits=move.visual.hits;
   function frame(now){
     if(layer!==active)return;
     const elapsed=now-start;
     if(elapsed>=7950){layer.close();return}
     if(elapsed>=6460){
       const count=Math.min(hits.length,1+Math.floor((elapsed-6460)*hits.length/1100));
       counter.textContent='−'+hits.slice(0,count).reduce((v,n)=>v+n,0)
     }
     requestAnimationFrame(frame)
   }
   layer.querySelector('button').onclick=()=>layer.close();
   layer.onclose=()=>{active=null;layer.remove();if(s?.victory18?.b===move.b)render();else Auto.tick()};
   requestAnimationFrame(frame);
   return true
 }
 reduce.addEventListener('change',()=>{if(reduce.matches)active?.close()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)active?.close()});
 return {play,showing:()=>!!active}
})();

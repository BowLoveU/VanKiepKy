'use strict';
// The battle has already settled. This layer only presents that turn.
const SecretFilm=(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let session,active;
 const hue=['#ffda8b','#73f8be','#8adeff','#ffa070','#f0c89f'];
 const blade='<path d="M0-93L6-76 4-1 0 7-4-1-6-76Z" fill="#eeffff" stroke="currentColor"/><path d="M0-86L3-68 1-7H0Z" fill="#47708d"/><path d="M-19-7L-8-4 0-9 8-4 19-7 13 0 4 3 3 30 6 34 0 39-6 34-3 30-4 3-13 0Z" fill="#472e29" stroke="#ffdc90" stroke-width="2"/><path d="M0-5L4 0 0 6-4 0Z" fill="currentColor"/>';
 const eye=`<svg class="sfFace" data-gender="Nam" viewBox="0 0 600 320" aria-hidden="true">
  <defs><radialGradient id="redIris"><stop stop-color="#220306"/><stop offset=".3" stop-color="#100007"/><stop offset=".5" stop-color="#ff281c"/><stop offset="1" stop-color="#72000c"/></radialGradient></defs>
  <path fill="#02030b" d="M30 0H586L553 137 465 241 319 320 186 262 125 175 52 235 101 66Z"/>
  <path fill="#16182a" d="M73 0H255L64 208 148 56 0 184ZM404 0H600L398 129 526 35 368 103ZM343 32L280 172 169 212 249 165Z"/>
  <g class="sfGaze"><path fill="#fff0dc" d="M320 166Q393 92 506 80Q437 151 320 166Z"/>
  <path fill="url(#redIris)" d="M373 124Q404 108 438 97Q455 138 403 144Q382 144 373 124"/><circle cx="418" cy="112" r="4" fill="white"/>
  <path fill="#ff3826" d="M239 169L405 121 600 83 429 124Z"/></g>
  <path fill="none" stroke="#8c5651" stroke-width="2" d="M304 173L287 207 300 211M510 93L462 134"/>
  <path class="sfMouth" fill="#ffe5cd" d="M263 241Q314 245 365 225Q333 277 263 241Z"/></svg>`;
 function closeUp(hero){
   if(hero?.dataset.gender!=='Nữ')return eye;
   return `<svg class="sfFace" data-gender="Nữ" viewBox="0 0 600 320" aria-hidden="true">
    <defs>
     <linearGradient id="sfCheek" x1=".3" y1=".3" x2=".65" y2="1">
      <stop stop-color="#392136"/><stop offset=".58" stop-color="#1f1329"/><stop offset="1" stop-color="#0a0a1a"/>
     </linearGradient>
     <radialGradient id="sfIris"><stop stop-color="#14091e"/><stop offset=".34" stop-color="#410626"/>
      <stop offset=".78" stop-color="currentColor"/><stop offset="1" stop-color="#a33140"/></radialGradient>
    </defs>
    <path fill="url(#sfCheek)" stroke="#6c384a" stroke-width="2" d="M98-56Q109 266 303 314Q461 269 527 114L557-55Z"/>
    <path fill="#090a1a" d="M-75-97H680V89Q523 171 467 388L502 177Q496 248 369 354Q542 104 508 4Q405 66 275 50L363 5Q194 130 89 376Q97 171 167 105Q-4 225-92 251Z"/>
    <path fill="#26213d" d="M-15 147Q168 97 257-42Q178 109-15 147M96 317Q162 131 292 47Q171 147 96 317M578 38Q491 255 423 310Q552 195 578 38"/>
    <path fill="none" stroke="#ad6b7e" stroke-width="2" d="M499 15Q416 73 332 49M309 149L290 199 305 204M110 279Q183 118 275 76"/>
    <path fill="#040511" d="M337 104Q409 43 488 61Q420 65 337 114Z"/>
    <g class="sfGaze">
     <path fill="#fff1da" d="M327 155Q393 91 489 99Q427 174 327 155Z"/>
     <path fill="url(#sfIris)" d="M377 119Q408 98 451 102Q445 151 410 153Q378 151 377 119"/>
     <path fill="#1d1326" d="M410 106L414 129 406 144 403 124Z"/>
     <path fill="#060617" d="M318 165Q370 85 472 89L512 64 492 91 527 82 484 113Q403 87 318 165Z"/>
     <path fill="currentColor" d="M276 156L404 126 581 90 420 130Z"/>
     <circle cx="423" cy="114" r="6" fill="#fff"/><circle cx="399" cy="137" r="3" fill="#fff"/>
    </g>
    <path class="sfMouth" fill="#f58f99" d="M268 240Q315 243 352 228Q313 264 268 240Z"/>
    <path d="M271 240Q315 243 351 228" stroke="#ffd7cf" stroke-width="3" fill="none"/>
    <g class="sfPendant" stroke="#e4b873" stroke-width="2">
     <path fill="none" d="M163 35L130 71 127 164 148 198 116 236 95 194 127 164"/>
     <path fill="currentColor" d="M124 180L135 197 117 222 106 195Z"/>
     <circle cx="129" cy="115" r="5" fill="#ffe5a2"/><circle cx="116" cy="236" r="5" fill="#ffe5a2"/>
    </g>
    ${s.race===3?'<path fill="#baf9ff" d="M306 50L317 73 306 93 295 73Z"/>':''}
   </svg>`
 }
 const trails='<linearGradient id="sfLight" x2="0" y2="1"><stop stop-color="#fff9d5"/><stop offset=".3" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>'+
   '<g id="sfComet"><path fill="url(#sfLight)" d="M0-96L5 0 0 150-5 0Z"/><use href="#sfBlade"/></g>';
 // The close-up and wide shot share the same five formations.
 const waves=Array.from({length:5},(_,wave)=>Array.from({length:50},(_,i)=>wave*3.6+i*7.2));
 function orbit(angles,wave){
   const radius=100+wave*38,size=.19+wave*.016;
   const blades=angles.map(a=>
     '<use href="#sfBlade" transform="rotate('+a+') translate(0 -'+radius+') scale('+size+')"/>').join('');
   return '<circle r="'+radius+'" fill="none" opacity=".45" stroke="currentColor" stroke-dasharray="11 4 1 4"/>'+
     '<g class="sfOrbit'+(wave%2?' sfInner':'')+'" style="animation-duration:'+(2.8+wave*.35)+'s">'+blades+'</g>'
 }
 function swordStorm(){
   return waves.map((angles,wave)=>{
     const radius=57+wave*14;
     const blades=angles.map((a,i)=>{
       const rad=a*Math.PI/180;
       const x=119+radius*Math.sin(rad),y=121-radius*Math.cos(rad);
       const dx=490-x,dy=197-y,angle=Math.atan2(dy,dx)*180/Math.PI+90;
       // Each local negative Y axis points at the opponent.
       const distance=Math.hypot(dx,dy)-42;
       const turn=(a-angle+540)%360-180;
       return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+angle.toFixed(2)+')">'+
         '<use href="#sfComet" class="sfRush" style="--turn:'+turn.toFixed(2)+'deg;--end:-'+distance.toFixed(1)+'px;--flight:'+(260+i%10*10)+'ms"/></g>'
     }).join('');
     return '<g class="sfWave" style="--delay:'+(wave*240)+'ms">'+blades+'</g>'
   }).join('')
 }
 function swordStage(hero,enemy){
   const ring=waves.map(orbit).join('');
   return '<svg class="sfStage" viewBox="0 0 600 350" aria-hidden="true"><defs><g id="sfBlade">'+blade+'</g>'+trails+'</defs>'+
     '<g transform="translate(300 217) scale(1.68)"><use href="#sfBlade" class="sfMain"/></g>'+
     '<g class="sfAscend"><g transform="translate(300 175) scale(1 .57)">'+ring+'</g>'+
     '<g transform="translate(300 8) scale(1.15)">'+hero+'</g></g>'+
     '<g class="sfImpact"><g transform="translate(109 -19) scale(.85)">'+hero.replaceAll('filmSilk','launchSilk')+'</g><g transform="translate(490 57) scale(-1 1)">'+enemy+'</g>'+
     swordStorm()+SecretSignature.finale(3)+'<circle class="sfPulse" cx="490" cy="227" r="49" fill="none" stroke="currentColor" stroke-width="5"/></g></svg>'+'<strong class="sfCry">GIẾT!</strong>'
 }
 function scene(stage,id){
   const figure=side=>stage.querySelector('.a28-'+side+' .a28-model')?.innerHTML||'';
   // Keep the arena's orientation. The player model already faces the enemy.
   const face=closeUp(stage.querySelector('.a28-player .a28-model svg'));
   const hero=figure('player').replaceAll('arenaSilk28','filmSilk'),enemy=figure('enemy');
   const words=SecretArts.title(id).toUpperCase().split(' ').map((w,i)=>'<b style="--i:'+i+'">'+Array.from(w.normalize('NFC'),ch=>'<span>'+ch+'</span>').join('')+'</b>').join('');
   const action=id===3?swordStage(hero,enemy):SecretChoreo.stage(id,hero,enemy);
   const size=SecretSignature.design(id).size;
   const roots='<span class="sfRoots" aria-hidden="true">Bí Pháp · '+size+' công pháp</span>';
   return '<div class="sfMist"></div>'+SecretSignature.backdrop(id)+face+action+roots+'<div class="sfWords">'+words+'</div><strong class="sfDamage"></strong>'
 }
 // Source intervals in the SVG choreography. Each cut has its own screen time.
 const cuts={gaze:[0,900],title:[720,3060],rise:[2850,5700],cry:[5800,6420],impact:[6180,7950]};
 const gaze=ms=>['gaze',ms],title=ms=>['title',ms],rise=ms=>['rise',ms];
 const cry=ms=>['cry',ms],impact=ms=>['impact',ms],sigil=ms=>['sigil',ms];
 const scores=[
   [gaze(420),title(1350),sigil(620),rise(960),cry(390),impact(1080)],
   [sigil(810),title(1650),rise(1520),impact(1460)],
   [title(1240),sigil(660),cry(350),impact(920)],
   [gaze(900),title(2040),rise(2760),cry(600),impact(1650)],
   [title(1520),rise(1300),sigil(940),cry(480),impact(1350)],
   [title(1130),sigil(540),impact(980)],
   [sigil(1160),title(1840),rise(2100),impact(1750)],
   [gaze(690),sigil(980),title(1600),rise(1630),impact(1670)],
   [gaze(620),title(1650),rise(1180),sigil(850),cry(520),impact(1430)],
   [title(1480),sigil(1100),rise(1780),impact(1460)],
   [gaze(880),sigil(940),title(1410),cry(380),impact(1150)],
   [title(1550),rise(1720),sigil(1140),impact(1580)],
   [sigil(890),title(1770),rise(1800),cry(460),impact(1680)],
   [title(1090),sigil(640),cry(310),impact(1050)],
   [gaze(770),title(1520),sigil(1020),rise(1660),impact(1450)],
   [sigil(640),title(1320),cry(370),impact(1030)],
   [title(1420),sigil(730),rise(1150),cry(420),impact(1390)],
   [gaze(510),title(1510),rise(1410),sigil(870),impact(1470)],
   [gaze(780),title(1740),sigil(1270),rise(2050),cry(560),impact(1790)],
   [title(1390),sigil(990),impact(1520)],
   [sigil(700),title(1360),rise(990),impact(1230)],
   [gaze(690),title(1610),sigil(1050),cry(530),impact(1580)],
   [title(1720),rise(1530),sigil(830),cry(430),impact(1690)],
   [sigil(980),title(1460),rise(1210),cry(510),impact(1520)],
   [gaze(920),sigil(1260),title(1850),rise(2270),cry(650),impact(1900)],
   [title(1210),sigil(550),impact(1160)],
   [sigil(670),title(1390),rise(1050),impact(1310)],
   [gaze(500),title(1350),sigil(810),cry(400),impact(1440)],
   [title(1580),rise(1280),sigil(860),impact(1590)],
   [sigil(930),gaze(660),title(1820),rise(1590),cry(490),impact(1820)]
 ];
 function project(layer,id,hits,contact,ledger){
   const score=scores[SecretSignature.design(id).score],counter=layer.querySelector('.sfDamage');
   const tracks=id===3?[]:layer.querySelector('.sfCanvas').getAnimations({subtree:true})
     .filter(a=>a.effect.getTiming().iterations!==Infinity);
   const start=performance.now();
   let index=-1,begin=0,end=0,shown=0;
   function frame(now){
     if(layer!==active||!layer.open)return;
     const elapsed=Math.max(0,now-start),previous=index;
     while(elapsed>=end){
       if(++index===score.length){layer.close();return}
       begin=end;end+=score[index][1]
     }
     const [name,duration]=score[index];
     const phase=(elapsed-begin)/duration;
     if(previous!==index){
       layer.style.setProperty('--beat',duration+'ms');
       layer.dataset.frame=name;
       for(const [i,beat] of layer.querySelectorAll('.sfBeats i').entries())beat.classList.toggle('lit',i<=index);
       // Only seek at cuts. Let the compositor run the intervening motion.
       if(name==='sigil'){
         for(const a of tracks)a.pause()
       }else if(id!==3){
         const [from,to]=cuts[name];
         for(const a of tracks){
           a.playbackRate=(to-from)/duration;
           a.currentTime=from+phase*(to-from);
           if(a.playState==='paused')a.play()
         }
       }
     }
     if(name==='impact'&&hits?.length){
       const origin=id===3?6300:cuts.impact[0];
       const time=origin+phase*(cuts.impact[1]-origin);
       const count=Math.min(hits.length,1+Math.floor((time-contact)*hits.length/(7560-contact)));
       if(count>shown){
         shown=count;
         const [lost,cap]=ledger?.[count-1]||[];
         if(cap)layer.classList.add('jadeClosed');
         counter.textContent=cap?(lost?'−'+lost:'Đã chặn'):'−'+hits.slice(0,count).reduce((v,n)=>v+n,0)
       }
     }
     requestAnimationFrame(frame)
   }
   frame(start)
 }
 function play(move,stage){
   const id=move.visual.secret,mode=SecretArts.modeOf();
   if(id===undefined||mode===1||reduce.matches||document.hidden||mode===2&&move.b.secretShown||mode===3&&session===Accounts.session())return;
   const layer=document.createElement('dialog');
   layer.className='secretFilm';layer.classList.toggle('sfStorm',id===3);
   layer.setAttribute('aria-label','Bí Pháp · '+SecretArts.title(id));
   layer.style.setProperty('--sf',hue[id%5]);
   if(id===3)layer.style.setProperty('--contact','6700ms');
   const beats=scores[SecretSignature.design(id).score].map(([,ms])=>'<i style="flex:'+ms+'"></i>').join('');
   const contact=SecretChoreo.style(layer,id);
   layer.innerHTML='<div class="sfCanvas">'+scene(stage,id)+'</div><span class="sfBeats" aria-hidden="true">'+beats+'</span><button type="button">Bỏ qua ›</button>';
   document.body.append(layer);layer.showModal();
   active=layer;session=Accounts.session();move.b.secretShown=true;save();
   project(layer,id,move.visual.hits,contact,move.visual.ledger);
   layer.querySelector('button').onclick=()=>layer.close();
   layer.onclose=()=>{active=null;layer.remove();if(s?.victory18?.b===move.b)render();else Auto.tick()};
   return true
 }
 reduce.addEventListener('change',()=>{if(reduce.matches)active?.close()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)active?.close()});
 return {play,showing:()=>!!active}
})();

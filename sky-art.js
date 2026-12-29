'use strict';
const SkyArt=(()=>{
 const palette=[['#92ebd0','#427e72','#aecdad'],['#88dff4','#267c9b','#d4ecfa'],['#d1ed85','#509465','#ffe59a'],['#ffcd82','#ab6544','#fff2cd']];
 function motif(id){
   const kind=id%4,k=id>>2,[light,shade,shine]=[
     ...palette,['#f5ae70','#a05548','#ffedb4'],['#ddd4ff','#7762ac','#fff5df'],['#d3a3f4','#87508d','#ffddfb'],['#ffeaa4','#c38932','#fff8d9'],
     ['#b8dafa','#5b75aa','#ffffff'],['#a5f2dc','#2c998d','#f4f9c1'],['#ffced2','#b66483','#fff6d1'],['#bcb8ff','#7660a2','#fff1bf'],
     ['#5edffa','#265181','#b7fff7'],['#83def9','#306cb2','#ecffff'],['#ffbb62','#bc5534','#fff0af']
   ][id];
   const star='<path fill="'+shine+'" d="M0 -4L1 -1L4 0L1 1L0 4L-1 1L-4 0L-1 -1Z"/>';
   const specks='<g class="scDust">'+[0,1,2].map(i=>'<g transform="translate('+(10+i*19)+' '+(22-(i+k)%3*6)+') scale(.64)">'+star+'</g>').join('')+'</g>';
   const ridge=(x,y,w)=>'<path fill="'+shade+'" d="M'+(x-w)+' 49L'+x+' '+y+'L'+(x+w)+' 49Z"/><path fill="'+light+'" d="M'+(x-w)+' 49L'+x+' '+y+'l-1 10 -4 1 1 4Z"/><path fill="'+shine+'" d="M'+x+' '+y+'l-5 10 5 -3 4 3Z"/>';
   let drawing='';
   if(kind===0)drawing=ridge(45,24-k*3,15)+ridge(18,22+k*3,16)+ridge(31+k*2,8,20)+'<path class="scMist" stroke="'+shine+'" stroke-linecap="round" fill="none" d="M5 41h21m-14-5h23m0 8h19"/>';
   if(kind===1)drawing='<circle cx="'+(27+k*4)+'" cy="24" r="13" fill="'+shine+'"/><circle cx="'+(30+k*6)+'" cy="20" r="'+(k===1?12:5)+'" fill="#22485a"/>'+ridge(50,30,13)+ridge(9,28,12)+'<ellipse cx="32" cy="46" rx="29" ry="6" fill="'+shade+'"/><path class="scMist" d="M9 44h38m-21 3h26m-37 2h14m0-8h14" stroke="'+light+'"/>';
   if(kind===2)drawing=[17,46,31].map((x,j)=>'<g transform="translate('+x+' 50) scale('+(j===2?1:.68)+')"><path d="M0 0v-34" stroke="#ffe8a0" stroke-width="3"/><g class="scLeaf" fill="'+(j===2?light:shade)+'">'+(k===1?'<path d="M0 -43L-13 -26H-9L-16 -18H-8L-18 -9H18L9 -18H16L8 -26H12Z"/>':'<circle cy="-30" r="11"/><circle cx="-8" cy="-23" r="9"/><circle cx="8" cy="-24" r="10"/>')+'<path stroke="#315744" fill="none" d="M0 -9v-22m0 14l-8-6m8-1l6-4"/></g></g>').join('');
   if(kind===3)drawing=Array.from({length:k+2},(_,j)=>'<g transform="translate(32 '+(46-j*9)+') scale('+(1-j*.14)+')"><path fill="'+shade+'" d="M-13 -7H13V4H-13Z"/><path d="M-7 -4V2M0 -4V2M7 -4V2" stroke="'+shine+'" stroke-width="3"/><path fill="'+light+'" d="M-23 -12Q-14 -8 0 -20Q14 -8 23 -12L18 -6H-18Z"/></g>').join('');
   if(id===4)drawing+='<path d="M23 44Q32 25 41 44Z" fill="#552f30"/><path d="M32 34v14" stroke="#ffd077"/>';
   if(id===8)drawing+='<path stroke="#ebf4ff" fill="none" d="M24 48h18m-16-3h14m-13-3h12m-10-3h8m-7-3h6"/>';
   if(id===12)drawing+='<path class="scDust" fill="#6dffef" d="M26 14Q21 9 32 0L31 7L38 4L34 15Z"/>';
   if(id===10||id===14)drawing+=[14,21,30,33,40,47].map((x,i)=>'<circle class="scDust" cx="'+x+'" cy="'+(i%2?32:25)+'" r="2.5" fill="'+shine+'"/>').join('');
   if(id===13)drawing+='<path stroke="#d1faff" stroke-width="2" fill="none" d="M18 49Q49 40 30 32T38 15M31 15h7v7"/>';
   return '<g class="scMark scKind'+kind+'"><ellipse cx="32" cy="51" rx="28" ry="3" fill="'+shade+'"/>'+drawing+specks+'</g>'
 }
 const seal=id=>'<svg aria-hidden="true" viewBox="0 0 64 60" class="scSeal">'+motif(id)+'</svg>';
 function island(cells){
   const stones=Array.from({length:19},(_,i)=>{
     const x=47+i*19,y=119+(1-Math.abs(i-9)/10)*(40+(13*i)%49);
     return '<path fill="'+['#20514d','#193e42','#29615b','#2c7060'][i%4]+'" d="M'+x+' 101l19 6L'+(x+23)+' '+y+'Z"/>'
   }).join('');
   const plants=cells.map((id,i)=>id<0?'':'<g transform="translate('+(52+66*(i%5)+(i%2)*10)+' '+(18+Math.floor(i/5)*25)+') scale('+(i<5?1.1:.75)+')">'+motif(id)+'</g>').join('');
   return '<svg class="scDome" viewBox="0 0 440 215" aria-label="Phúc địa lơ lửng giữa tầng mây" role="img"><defs><linearGradient id="scVeil" x2="0" y2="1"><stop stop-color="#9df6dc" stop-opacity=".08"/><stop offset="1" stop-color="#6ad9c3" stop-opacity=".54"/></linearGradient></defs>'+
     '<circle cx="301" cy="45" r="25" fill="#fee4ad"/><circle cx="301" cy="45" r="32" stroke="#fee4ad" fill="none" opacity=".35"/>'+
     '<path d="M42 100Q76 -19 254 9Q362 11 398 100Z" fill="url(#scVeil)" stroke="#b1efdf"/>'+
     '<path fill="#214344" d="M42 103Q220 258 398 103"/>'+stones+
     '<ellipse cx="220" cy="103" rx="183" ry="22" fill="#8ca879" stroke="#ffe6ad" stroke-width="2"/>'+
     '<path fill="#abcfa0" d="M41 102L87 82L128 92L187 53L219 80L250 66L322 92L349 80L394 105Q205 118 41 102"/>'+
     '<path class="scWater" fill="#85dfda" d="M217 90Q247 96 207 104L129 122L125 195L113 122L185 101Q231 97 217 90"/>'+
     (plants||'<g opacity=".58" transform="translate(180 26) scale(1.45)">'+motif(0)+'</g>')+
     '<g fill="none" stroke="#b8efe7" stroke-linecap="round" opacity=".66" class="scMist"><path d="M12 80h90M5 85h52M298 144h130M342 150h65M12 164h141M80 170h95"/></g></svg>'
 }
 function bounce(stage,ms){
   const wave=document.createElement('div');
   wave.className='scCounter';wave.style.setProperty('--sc-cross',Math.round(stage.clientWidth*.48)+'px');wave.style.setProperty('--sc-time',ms+'ms');
   wave.innerHTML=seal(0)+'<b>Núi Quay Đầu</b>';
   stage.append(wave);wave.addEventListener('animationend',e=>{if(e.target===wave)wave.remove()});
   setTimeout(()=>wave.remove(),ms+80)
 }
 // Animate the artwork independently of the avatar and of combat settlement.
 function presence(b){
   const scenes=s?.haven?.sky?.cells.filter(id=>id>=0);
   if(!scenes?.length)return '';
   const lit=id=>b?.turn&&b.note?.includes(SkyLand.names[id]);
   const ids=b?scenes.filter(lit):[];
   const display=b?(ids.length?ids:scenes.slice(0,3)):scenes;
   const count=Math.ceil(display.length/2);
   const marks=display.map((id,i)=>{
     const row=Math.floor(i/2),y=count===1?16:10+row*71/(count-1);
     const x=i%2?85:15;
     const style='--x:'+x+'%;--y:'+y+'%;--delay:-'+(i*.57)+'s';
     return '<span class="scOrbit'+(lit(id)?' scLit':'')+'" style="'+style+'">'+seal(id)+'</span>'
   }).join('');
   return '<div aria-hidden="true" class="'+(b?'scBattle':'scPortrait')+'" style="--sc-size:'+Math.min(26,74/count)+'%">'+marks+
     (ids.length?'<b>'+ids.map(id=>SkyPowers.skills[id][0]).join(' · ')+'</b>':'')+'</div>'
 }
 return {seal,island,bounce,presence}
})();

'use strict';
// Transient stage art. Coordinates share Arena28's 480 × 280 viewBox, including letterboxing.
const BattleInk=(()=>{
 const timings={seal:[240,180,140,260],arc:[180,320,120,220],sky:[220,180,140,260],stars:[260,240,140,260]};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const gold='#ffda85',ice='#f3ffff';
 const palette={arc:'#64e7ff',seal:'#54f2b9',sky:'#ffbf62',stars:'#bba6ff'};
 const trace=(d,width,color,alpha=1)=>`<path class="inkTrace" pathLength="1" d="${d}" stroke="${color}" stroke-width="${width}" opacity="${alpha}"/>`;
 const ray=d=>trace(d,14,'currentColor',.25)+trace(d,6,'currentColor')+trace(d,2,ice);
 function wheel(){
  const marks=Array.from({length:8},(_,i)=>`<path transform="rotate(${i*45})" d="M-8 -48H8M-5 -54H5M0 -40L4 -25 0 -16 -4 -25Z" stroke="${i%2?gold:ice}"/>`).join('');
  return `<g transform="translate(102 220) scale(1 .32)">
   <g class="inkWheel" stroke-width="2"><circle r="79" stroke-dasharray="24 7"/><circle r="71"/>
   <path fill="#124339" fill-opacity=".45" stroke="${gold}" d="M0 -68L48 -48 68 0 48 48 0 68 -48 48 -68 0 -48 -48Z"/>
   <path d="M0 -60L60 0 0 60 -60 0ZM-42 -42H42V42H-42Z"/>${marks}</g></g>`
 }
 function stars(){
  const pts=[[38,115],[53,82],[88,88],[119,62],[144,88],[174,72]];
  const nodes=pts.map(([x,y])=>`<g class="inkNode" transform="translate(${x} ${y})">
   <circle r="8" fill="currentColor" fill-opacity=".26"/>
   <path fill="${gold}" stroke="${ice}" d="M-7 0Q-1 -1 0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Z"/></g>`).join('');
  return trace('M'+pts.join('L'),2.6,gold)+nodes
 }
 function charge(type){
  if(type==='stars')return stars();
  if(type==='seal')return wheel();
  if(type==='sky')return `<g transform="translate(378 219) scale(1 .32)"><circle r="75" stroke-width="4" stroke-dasharray="32 7"/><circle r="55" stroke="${ice}" stroke-width="2"/><path d="M-85 0H85M0 -85V85"/></g>`;
  return `<circle cx="102" cy="145" r="34" stroke-width="3" stroke-dasharray="48 12 4 6"/><circle cx="102" cy="145" r="26" stroke="${gold}"/>`
 }
 function release(type){
  if(type==='stars')return ray('M174 72Q304 76 378 145')+trace('M174 72Q304 100 378 145',2,gold);
  if(type==='seal')return ray('M102 220Q160 118 378 145')+trace('M102 220Q180 84 378 145',2,gold);
  if(type==='sky')return `<g class="inkSword">
   <path d="M364 36L378 3 392 36 395 116 378 155 361 116Z" fill="#ffbb40" stroke-width="7" opacity=".3"/>
   <path d="M378 155L368 114 371 37 378 28 385 37 388 114Z" fill="#fff6cd" stroke-width="2.5"/>
   <path d="M378 147V39L385 114Z" fill="#e98536" stroke="none"/>
   <path d="M378 6V35M349 27Q378 48 407 27" stroke-width="6" stroke="${gold}"/>
   <path d="M378 24L389 36 378 48 367 36Z" fill="#204949" stroke="${gold}" stroke-width="3"/></g>`;
  return ray('M102 145C180 12 280 275 378 145')+trace('M102 145C161 31 293 234 378 145',2.4,gold)+trace('M102 145C200 3 293 293 378 145',1.7,ice)
 }
 function impact(type,rich){
  const sparks=Array.from({length:rich?12:6},(_,i)=>`<path class="${rich?'fxSpark':'inkRay'}" transform="rotate(${i*(rich?30:60)+8})" fill="${i%2?ice:gold}" stroke="none" d="M-2 -22L0 -${[64,48,78][i%3]} 2 -22 0 -15Z"/>`).join('');
  return `<g transform="translate(378 ${type==='sky'?155:145})"><g class="inkBurst"><circle r="37" stroke-width="3"/><circle r="46" stroke-dasharray="30 8 2 7" stroke="${gold}" stroke-width="2"/>${sparks}</g>
   ${type==='sky'?'<path class="inkCrack" stroke-width="2.5" stroke="#ffe39b" d="M0 0L-17 28 -12 38 -53 64 -77 61 -90 74M-12 38L9 70 -13 89M0 0L17 22 15 51 61 71 82 65M15 51L46 86"/>':''}</g>`
 }
 function place(layer,html,back,enemy,hue){
  const group=document.createElementNS(layer.namespaceURI,'g');
  group.setAttribute('class',back?'inkBack':'inkFront');
  group.setAttribute('color',hue);
  group.setAttribute('stroke','currentColor');
  group.setAttribute('stroke-linecap','round');
  group.setAttribute('stroke-linejoin','round');
  if(enemy)group.setAttribute('transform','translate(480 0) scale(-1 1)');
  group.innerHTML=html;
  layer.insertBefore(group,back?layer.querySelector('.a28-player,.a28-enemy'):layer.querySelector('.a28-critical')?.parentNode||null);
  return group
 }
 function clear(stage){
  delete stage.dataset.technique;
  stage.querySelectorAll('.inkBack,.inkFront,.inkReadout,.wardMotion').forEach(n=>n.remove());
  for(const a of stage.querySelector('.a28-fight').getAnimations({subtree:true}))if(a.id==='inkPulse')a.cancel()
 }
 function paint(stage,type,enemy,ms,still){
  const layer=stage.querySelector('.a28-fight'),hue=enemy?'#ffa478':palette[type];
  const [wind,fly,hit,fade]=timings[type],total=wind+fly+hit+fade;
  const scale=Math.min(1,ms/total),at=wind+fly;
  const back=place(layer,charge(type),true,enemy,hue);
  const art=still?type==='arc'?release(type):'':release(type)+impact(type,FxQuality.tier()==='high');
  const front=place(layer,art,false,enemy,hue);
  if(!still&&FxQuality.tier()==='high')front.classList.add('fxStrike');
  stage.dataset.technique=type;
  if(still)return 0;
  const animate=(el,frames,delay,duration,easing='ease-out')=>el.animate(frames,{id:'inkPulse',duration:duration*scale,delay:delay*scale,easing,fill:'both'});
  const draw=[{strokeDasharray:1,strokeDashoffset:1},{strokeDasharray:1,strokeDashoffset:0}];
  animate(back,[{opacity:0,easing:type==='stars'?'ease-in-out':'ease-in'},{opacity:1,offset:wind/total},{opacity:1,offset:at/total,easing:'ease-out'},{opacity:0}],0,total,'linear').onfinish=()=>back.remove();
  const wheel=back.querySelector('.inkWheel');
  if(wheel)animate(wheel,[{transform:'rotate(-46deg) scale(.42)'},{transform:'rotate(0deg) scale(1)'}],0,wind,'ease-in');
  if(type==='stars'){
   animate(back.querySelector('.inkTrace'),draw,0,wind,'ease-in-out');
   back.querySelectorAll('.inkNode').forEach((n,i)=>animate(n,[{opacity:0},{opacity:1}],i*wind/6,wind/6))
  }
  if(type==='sky'){
   animate(front.querySelector('.inkSword'),[{transform:'translateY(-165px)'},{transform:'translateY(0)'}],wind,fly,'ease-in');
   animate(front.querySelector('.inkCrack'),[{opacity:0},{opacity:1}],at,hit)
  }else front.querySelectorAll('.inkTrace').forEach(n=>animate(n,draw,wind,fly,type==='arc'?'ease-in-out':'ease-in'));
  animate(front.querySelector('.inkBurst'),[{opacity:0,transform:'scale(.16)'},{opacity:1,transform:'scale(1)'}],at,hit);
  animate(front,[{opacity:1},{opacity:0}],at+hit,fade).onfinish=()=>front.remove();
  const target=layer.querySelector(enemy?'.a28-player .a28-step':'.a28-enemy .a28-step');
  animate(target,[{translate:'0 0'},{translate:'-5px 0'},{translate:'0 0'}],at,90).onfinish=e=>e.target.cancel();
  return at*scale
 }
 function show(stage,row,ms,move){
  if(document.hidden)return;
  const {actor,kind,value}=row.dataset,main=!!move;
  const attack=kind==='attack',isEnemy=actor.startsWith('enemy');
  const amount=main?move.damage:Number(value);
  if(!main&&(!amount||kind==='shield'))return;
  const level=FxQuality.tier(),still=reduced.matches||level==='low';
  const targetRight=attack?!isEnemy:isEnemy;
  const note=document.createElement('div');
  note.className='inkReadout'+(targetRight?' rightInk':'');
  const title=main?move.title:'';
  if(main)WardEffects.show(stage,move.visual,ms);
  const crit=main&&move.critical&&!still;
  const text=amount?(attack?'−':'+')+amount:'';
  let delay=0;
  if(main&&attack&&amount&&move.technique&&(level!=='low'||reduced.matches)){
   delay=paint(stage,move.technique,isEnemy,ms,still);
   if(move.visual?.weak)stage.querySelector('.inkFront')?.setAttribute('transform','translate(480 0) scale(-.78 1)')
  }
  if(title){
   const label=document.createElement('span');label.textContent=title;note.append(label)
  }
  if(text&&!crit){
   const valueNode=document.createElement('b');valueNode.textContent=text;
   if(!attack)valueNode.className='inkHeal';
   note.append(valueNode);
   if(!still){
    const duration=Math.min(ms,780);
    valueNode.animate([{opacity:0,translate:'0 0'},{opacity:1,translate:'0 0',offset:.012,easing:'ease-out'},{opacity:1,translate:'0 var(--ink-rise)',offset:600/780},{opacity:0,translate:'0 var(--ink-rise)'}],{delay,duration,easing:'linear',fill:'both'}).onfinish=()=>note.remove()
   }
  }
  stage.append(note);
  if(!still){
   const label=note.querySelector('span');
   if(label)label.animate([{opacity:1},{opacity:1,offset:.8},{opacity:0}],{duration:ms,fill:'forwards'}).onfinish=()=>{
    if(!note.querySelector('b'))note.remove()
   }
  }
 }
 function health(meters,prior){
  const next=meters.map(meter=>meter.querySelector('.bar>div'));
  next.forEach((bar,i)=>{
   const width=bar.style.width;
   if(prior[i]&&prior[i]!==width&&!document.hidden&&!reduced.matches&&FxQuality.tier()!=='low')
    bar.animate([{width:prior[i]},{width}],{duration:180,easing:'ease-out',id:'inkHealth'});
   prior[i]=width
  })
 }
 function reset(){
  for(const stage of document.querySelectorAll('.arena28'))clear(stage);
  for(const bar of document.querySelectorAll('.duelSide .bar>div'))for(const a of bar.getAnimations())if(a.id==='inkHealth')a.cancel()
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
 reduced.addEventListener('change',reset);
 return {clear,show,health}
})();


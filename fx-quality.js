const FxQuality=(()=>{
 const key='vankiepky.fxQuality',motion=matchMedia('(prefers-reduced-motion: reduce)');
 const labels={low:'Thấp',medium:'Trung',high:'Cao'};
 const hints={low:'Chỉ hiện biểu tượng',medium:'Kiếm khí và vệt sáng',high:'Ấn chiêu, kiếm trận và tia lửa'};
 let selected='medium';
 try{
   const saved=localStorage.getItem(key);
   if(Object.hasOwn(labels,saved))selected=saved
 }catch{}
 const tier=()=>motion.matches?'low':selected;
 const glyphs={
   sword:'<g transform="rotate(38)"><path fill="currentColor" stroke="#faffdc" stroke-width="1.6" d="M0-42L5-28 3 13H-3L-5-28Z"/><path d="M0-34V13" stroke="#17484c" stroke-width="2"/><path fill="#f5cc79" d="M-16 7L0 12 16 7 12 15 2 18V32L5 35 0 40-5 35-2 32V18L-12 15Z"/><path fill="#0a5552" stroke="#fff1b9" d="M0 8L5 14 0 20-5 14Z"/></g>',
   heal:'<path fill="currentColor" d="M-7-24H7V-7H24V7H7V24H-7V7H-24V-7H-7Z"/>',
   shield:'<path fill="none" stroke="currentColor" stroke-width="4" d="M0-28L24-17Q24 16 0 30Q-24 16-24-17ZM0-17V18L11-4Z"/>',
   pet:'<path fill="currentColor" d="M-31 22Q-16-7-10-21Q-10 3-31 22M-15 28Q1 2 6-27Q11 2-15 28M4 24L26-21Q25 5 4 24"/>',
   miss:'<path fill="currentColor" d="M-29 6L13-23 4-10 30-13-12 22-3 6Z"/>'
 };
 const hues={sword:'#81ffec',heal:'#8affb7',shield:'#d9b2ff',pet:'#ffc281',miss:'#d1e6ff'};
 const emblems={
   sword:'<g transform="rotate(38)"><path fill="currentColor" d="M0-39L10-21 6 10H-6L-10-21Z"/><path fill="#fffbea" d="M0-39V9H-6L-10-21Z"/><path fill="#ffda88" d="M-23 3L0 9 23 3 18 14 5 18V34H-5V18L-18 14Z"/></g>',
   blades:'<path d="M0-37L7-21 4 15H-4L-7-21ZM-30-23L-17-12 -10 14 -17 16 -29-9ZM30-23L17-12 10 14 17 16 29-9Z"/><path fill="#ffdb8d" d="M-25 12L0 17 25 12 17 21 4 23 0 34 -4 23 -17 21Z"/>',
   medicine:'<path d="M0-33Q-20-8 0 15Q20-8 0-33M-28-17Q-25 8-4 18Q-7-5-28-17M28-17Q25 8 4 18Q7-5 28-17"/><path fill="#fff1b7" d="M-36 2Q0 40 36 2Q28 28 0 28Q-28 28-36 2"/>',
   wards:'<path d="M0-35L27 0 0 35 -27 0Z"/><path fill="#25163e" d="M0-22L16 0 0 22 -16 0Z"/><path fill="#ffdc89" d="M0-13L7 0 0 13 -7 0Z"/>',
   shield:'<path d="M0-30L27-19Q27 17 0 33Q-27 17-27-19Z"/><path fill="#3e3170" d="M0-21L18-13Q18 10 0 23Z"/>',
   pet:'<path d="M-23 16Q0-24 23 16Q28 32 0 25Q-28 32-23 16"/>'+[-28,-10,10,28].map(x=>`<ellipse cx="${x}" cy="${Math.abs(x)>15?-6:-19}" rx="7" ry="10"/>`).join(''),
   miss:'<path d="M-10-23H6L-11 0 6 23H-10L-28 0ZM14-23H30L13 0 30 23H14L-4 0Z"/>',
   heal:glyphs.heal
 };
 function emblem(icon,color){
   return `<g class="fxEmblem" data-mark="${icon}" color="${color}">
    <path d="M0-47L35-32 43 4 32 30 0 51-32 30-43 4-35-32Z" fill="#091b26" stroke="#071019" stroke-width="8"/>
    <path d="M0-47L35-32 43 4 32 30 0 51-32 30-43 4-35-32Z" fill="none" stroke="currentColor" stroke-width="4"/>
    <path fill="#ffdc91" d="M-11 42L0 46 11 42 0 58Z"/>
    <g class="fxSymbol" fill="currentColor">${emblems[icon]}</g>
   </g>`
 }
 function halo(){
   const trails=Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30+8})"><path class="fxSpark" fill="${i%2?'currentColor':'#ffd781'}" d="M0 -40L2 -54 0 -${[74,63,82,69][i%4]} -2 -54Z M0 -86l2 3 -2 3 -2 -3Z"/></g>`).join('');
   return `<g class="fxCorona" fill="none"><g class="fxOrbit" stroke="currentColor">
     <circle r="49" stroke-width="2" stroke-dasharray="52 5 5 15"/><circle r="54" stroke="#ffdf9a" stroke-dasharray="1 6"/>
     <path d="M0-62L9-49 0-40-9-49ZM0 62L9 49 0 40-9 49Z" fill="#fcd790" stroke="#fff5b9"/></g>
     <circle class="fxRipple" r="37" stroke="currentColor" stroke-width="1.6"/>${trails}</g>`
 }
 function sample(){
   const level=tier();
   return `<svg aria-hidden="true" viewBox="-108 -90 216 180" fill="none" color="#9cfce1">
     ${level==='high'?halo():''}
     ${level==='low'?'':'<path class="fxArc" fill="currentColor" d="M-68 25Q-10 53 61-42Q3 60-68 25"/>'}
     <g class="fxBlade">${glyphs.sword}</g></svg>
     <span><b>Kiếm quang</b><small id="fxHint" aria-live="polite">${motion.matches?'Thiết bị đang giảm chuyển động':hints[level]}</small></span>
     <span class="fxReplay" aria-hidden="true">↻</span>`
 }
 function settings(){
   return `<div class="fxOptions" role="group" aria-labelledby="fxTitle"><b id="fxTitle">Hiệu ứng chuyển động</b>
    ${Object.entries(labels).map(([id,name])=>`<button type="button" data-do="fxQuality:${id}" aria-pressed="${selected===id}">${name}</button>`).join('')}
    <button type="button" class="fxSample" data-do="fxReplay" aria-label="Xem lại chiêu Kiếm quang" aria-describedby="fxHint">${sample()}</button></div>`
 }
 function apply(){
   document.documentElement.dataset.fx=tier();
   const panel=document.querySelector('.fxOptions');
   if(!panel)return;
   for(const btn of panel.querySelectorAll('[data-do^="fxQuality:"]'))btn.setAttribute('aria-pressed',btn.dataset.do==='fxQuality:'+selected);
   panel.querySelector('.fxSample').innerHTML=sample()
 }
 function choose(action){
   if(action==='fxReplay'){apply();return true}
   if(!action.startsWith('fxQuality:'))return false;
   const id=action.slice(10);
   if(!Object.hasOwn(labels,id))return false;
   selected=id;
   try{localStorage.setItem(key,id)}catch{}
   apply();
   return true
 }
 function sweep(enemy,critical){
   const sparks=Array.from({length:14},(_,i)=>`<g transform="rotate(${i*26})">
     <path class="fxShard" fill="${i%2?'#fff6ce':'currentColor'}" d="M0 12L2 36 0 ${56+i%4*13} -1 35Z"/>
   </g>`).join('');
   return `<g transform="scale(${enemy?-1:1} 1)">
    <g class="fxRush" fill="currentColor">
     <path d="M-365 21Q-207 74 -9 1Q-184 89 -365 21M-318 -4Q-123 26 0 -6Q-148 41 -318 -4"/>
     <path fill="#fff8da" d="M-314 53Q-151 68 -4 2Q-140 74 -314 53"/>
    </g>
    <g class="fxCrescent">
     <path fill="currentColor" d="M-159 -82C19 -74 91 35 -94 98C42 31 -7 -50 -159 -82"/>
     <path fill="#fffbe5" d="M-136 -79C8 -61 73 35 -94 98C62 30 0 -57 -136 -79M-53 -76Q105 -6 -2 61Q92 -8 -53 -76"/>
    </g>
    <g transform="scale(${critical?1.4:1})">${sparks}</g>
   </g>`
 }
 // Attach the marker to the moving sprite so lunges, dodges and pet jumps carry it.
 function overhead(stage,actor,kind,hit,branch){
   const enemy=actor.startsWith('enemy'),aid=kind==='heal'||kind==='shield';
   const defense=!aid&&stage.dataset.defense;
   const school=branch==='sword'?'blades':branch;
   const icon=aid?kind:defense==='guard'?'shield':!hit?'miss':school|| (actor==='pet'?'pet':'sword');
   const pet=actor==='pet'&&!defense;
   const foe=defense?!enemy:enemy;
   const target=stage.querySelector(pet?'.a28-pet .a28-leap':foe?'.a28-enemy .a28-step':'.a28-player .a28-step');
   if(!target||!emblems[icon])return;
   const color=({blades:'#8feaff',wards:'#e3baff',medicine:'#a1ffbd'})[icon]||(foe&&icon==='sword'?'#ffca83':hues[icon]);
   const anchor=pet?'-12 -66':foe?'102 38':'102 48';
   target.insertAdjacentHTML('beforeend',`<g class="fxOverhead" pointer-events="none" transform="translate(${anchor}) scale(${foe?-.42:pet?.34:.42} ${pet?.34:.42})">${emblem(icon,color)}</g>`);
   const marker=target.lastElementChild;
   marker.addEventListener('animationend',e=>{if(e.target.classList.contains('fxEmblem'))marker.remove()})
 }
 function strike(stage,actor,kind,hit,critical,art,branch){
   const aid=kind==='heal'||kind==='shield',enemy=actor.startsWith('enemy');
   const school=branch==='medicine'?'heal':branch==='wards'?'shield':branch==='sword'?'sword':null;
   const icon=aid?kind:stage.dataset.defense==='guard'?'shield':!hit?'miss':school||(actor==='pet'?'pet':'sword');
   const low=tier()==='low';
   const defending=!aid&&stage.dataset.defense;
   const foe=defending?!enemy:enemy,pet=actor==='pet'&&!defending;
   const above=pet?'60 146':foe?'378 38':'102 48';
   const position=low?'translate('+above+') scale(.54)':'translate('+(enemy!==aid?118:358)+' 143)';
   const color=critical?'#ffb35e':enemy&&icon==='sword'?'#ffca83':hues[icon];
   const shape=low?(school||!art?glyphs[icon]:art):hit||aid||icon==='shield'?halo():'';
   const layer=stage.querySelector('.a28-fight');
   const trail=!low&&!pet&&hit&&!aid?sweep(enemy,critical):'';
   layer.insertAdjacentHTML('beforeend',`<g transform="${position}" class="fxStrike" color="${color}" pointer-events="none">${trail}<g class="fxPulse">${shape}</g></g>`);
   const mark=layer.lastElementChild;
   mark.addEventListener('animationend',e=>{if(e.target.classList.contains('fxPulse'))mark.remove()})
 }
 motion.addEventListener?.('change',apply);
 apply();
 return {tier,settings,choose,strike,overhead,halo}
})();

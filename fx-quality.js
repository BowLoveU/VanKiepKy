const FxQuality=(()=>{
 const key='vankiepky.fxQuality',motion=matchMedia('(prefers-reduced-motion: reduce)');
 const labels={low:'Thấp',medium:'Trung',high:'Cao'};
 const hints={low:'Chỉ hiện biểu tượng',medium:'Kiếm khí và vệt sáng',high:'Kiếm trận và tia lửa'};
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
 function strike(stage,actor,kind,hit,critical,art,branch){
   const aid=kind==='heal'||kind==='shield',enemy=actor.startsWith('enemy');
   const school=branch==='medicine'?'heal':branch==='wards'?'shield':branch==='sword'?'sword':null;
   const icon=aid?kind:stage.dataset.defense==='guard'?'shield':!hit?'miss':school||(actor==='pet'||enemy?'pet':'sword');
   const low=tier()==='low';
   const x=low?240:(enemy!==aid?118:358);
   const color=critical?'#ffb35e':hues[icon];
   const shape=low?(school||!art?glyphs[icon]:art):halo();
   const layer=stage.querySelector('.a28-fight');
   layer.insertAdjacentHTML('beforeend',`<g transform="translate(${x} 143)" class="fxStrike" color="${color}" pointer-events="none"><g class="fxPulse">${shape}</g></g>`);
   const mark=layer.lastElementChild;
   mark.addEventListener('animationend',e=>{if(e.target.classList.contains('fxPulse'))mark.remove()})
 }
 motion.addEventListener?.('change',apply);
 apply();
 return {tier,settings,choose,strike,halo}
})();

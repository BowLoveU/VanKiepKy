// The journey has already been resolved and saved. Skipping only affects presentation.
function showTransit(method,methodName,from,destination,arrived,summary){
 const duration=2500;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const box=document.createElement('dialog');
 box.className='journey';
 box.setAttribute('aria-labelledby','transit-route');
 box.style.setProperty('--journey-time',duration+'ms');
 box.innerHTML=`
   <div class="journey-mode">${esc(methodName)}</div>
   <h2 id="transit-route">${esc(from)} <span>→</span> ${esc(destination)}</h2>
   <div class="journey-stage" aria-hidden="true">${journeyArt(['boat','walk','gate','air'][method])}</div>
   <div class="journey-message" role="status"></div>
   <button type="button" class="journey-action" autofocus>
     <span class="journey-meter" aria-hidden="true"></span>Chạm để bỏ qua
   </button>`;
 const action=box.querySelector('button');
 const message=box.querySelector('.journey-message');
 function finish(){
   if(box.classList.contains('journey-done'))return;
   clearTimeout(timer);
   motion.removeEventListener('change',finish);
   box.classList.add('journey-done');
   message.textContent=arrived?'Đã tới nơi':'Tạm dừng hành trình';
   const detail=document.createElement('small');
   if(arrived)detail.textContent=summary.split(' · ').slice(1).join(' · ');
   else detail.innerHTML=Reading.inline(summary);
   message.append(detail);
   action.textContent='Xác Nhận';
   action.focus({preventScroll:true});
 }
 box.onclick=e=>{
   e.stopPropagation();
   if(!box.classList.contains('journey-done'))finish();
   else if(action.contains(e.target)&&e.detail<=1)box.close();
 };
 box.oncancel=e=>{e.preventDefault();finish()};
 box.onkeydown=e=>{
   e.stopPropagation();
   if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault();
 };
 box.onclose=()=>{clearTimeout(timer);motion.removeEventListener('change',finish);box.remove()};
 document.body.append(box);
 box.showModal();
 const timer=setTimeout(finish,duration);
 if(motion.matches)finish();
 else motion.addEventListener('change',finish);
}

'use strict';
const Ritual=(()=>{
 const tones=['#ffcd38','#34f798','#39a4ff','#ff5038','#dc8036'];
 const colors=['Kim sắc','Xanh lục','Xanh lam','Đỏ son','Nâu đất'];
 const marks=['Vân kim','Mầm non','Triều lên','Lửa thiêng','Núi cổ'];
 let owner=null,history=[],rolling=false,timer;
 function reset(d){
   if(owner!==d){owner=d;history=[];rolling=false;clearTimeout(timer);d.root=-1}
 }
 const ready=()=>owner===draft&&history.length>0&&!rolling;
 const paint=i=>'--color:'+(tones[i]||'#dbeaff');
 const hand='<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 25V9a2.7 2.7 0 0 1 5.4 0v12V5a2.7 2.7 0 0 1 5.4 0v16V7a2.7 2.7 0 0 1 5.4 0v15V12a2.7 2.7 0 0 1 5.4 0v15c0 19-18 16-22 9L4 24c-1-4 3-5 5-3z"/></svg>';
 function scene(i,busy=false){
   return `<div class="rootArt ${busy?'whirl':''}" style="${paint(i)}"><span class="light"></span><span class="runes"></span>${i===-1&&!busy?'<span class="palm">'+hand+'</span>':''}</div>`
 }
 function orb(d){
   const i=d.root,n=history.length,done=n===4;
   return `<aside class="rootBox" style="${paint(i)}">
    <button class="touchOrb" data-do="orb" aria-label="Đặt tay lên quả cầu" ${done?'disabled':''}>${scene(i)}</button>
    <section><div class="spread"><small>ĐÁ TRẮC LINH</small><span>${n?'Còn '+(4-n)+'/3 lượt':'Lần đầu miễn phí'}</span></div>
    <h3>${n?roots[i][0]+' linh căn':'Đặt tay lên quả cầu'}</h3>
    <p>${n?colors[i]+' · '+roots[i][1]+'<br>'+Birth.rootText(i):'Màu của quả cầu sẽ cho biết linh căn của ngươi.'}</p>
    <div class="orbHistory">${history.map((r,k)=>`<span style="${paint(r)}">${k+1} · ${roots[r][0]}</span>`).join('')}</div>
    ${btn('orb',done?'Đã hết lượt':n?'Thử lại · Thay kết quả cũ':'Trắc linh căn','shard','orbAction',done)}
    <small>${n?'Khi nhập thế, ngươi nhận linh căn của lần thử gần nhất.':'Sau lần đầu, có thể thử lại tối đa 3 lần.'}</small></section></aside>`
 }
 function rollOrb(){
   if(mode!=='setup'||step!==2||rolling||history.length>=4)return;
   rolling=true;
   const pick=rand(5);
   modal='rootSense';dlg.innerHTML=`<div class="sphereModal">${scene(-1,true)}<div class="orbAnswer"><small>NGŨ HÀNH HỘI TỤ</small><h2>Đang cảm ứng…</h2>${btn('orbSkip','Xem ngay','next')}</div></div>`;
   if(!dlg.open)dlg.showModal();history.push(pick);draft.root=pick;
   timer=setTimeout(reveal,window.matchMedia('(prefers-reduced-motion: reduce)').matches?100:1850)
 }
 function reveal(){
   if(!rolling)return;rolling=false;clearTimeout(timer);
   const i=draft.root;render();
   if(dlg.open&&modal==='rootSense'){
     dlg.innerHTML=`<div class="sphereModal" style="${paint(i)}">${scene(i)}<div class="orbAnswer"><small>${marks[i].toUpperCase()} · ${colors[i]}</small><h2>${roots[i][0]} linh căn</h2><p>${roots[i][1]} · ${Birth.rootText(i)}</p><div class="orbActions">${btn('close','Trở về chọn đường tu','next','primary')}${btn('orb','Thử lại · Còn '+(4-history.length)+' lượt','dice','reroll17',history.length===4)}</div></div></div>`;
     dlg.querySelector('button').focus({preventScroll:true})
   }
 }
 // All attempted checks are settled and saved before playback. Skipping only shortens playback.
 // Equal support gives a constant number of winning faces as difficulty rises.
 const sides=dc=>dc+10;
 // Before this version, saved rolls were settled using multiples of ten.
 const savedSides=x=>x.size??10*(1+Math.floor(x.dc/10));
 // dc is the minimum total in existing saves. Convert bonuses into a single
 // threshold on the raw die so equality always fails, even after a reload.
 const threshold=(dc,value)=>Math.max(0,dc-1-value);
 const risk=base=>{
   const damage=s.level===0?Math.min(base,Math.floor(s.max/2)):base;
   const warning='Trượt mất '+damage+' máu'+(damage>=s.hp?' (có thể tử vong)':'');
   return {damage,warning:' · '+warning,message:warning}
 };
 const hint=chance=>'Gieo trên '+(100-chance)+' để đạt';
 function test(chance,sample=rand(100)){
   // Mirror the zero-based stream so an existing seeded encounter keeps its outcome.
   const face=100-sample,mark=100-chance;
   return {face,mark,win:face>mark,text:'Gieo '+face+'/100 · Mốc '+mark+'.'}
 }
 const result=(dc,value,face,size=sides(dc))=>{
   const score=value+face,mark=threshold(dc,value);
   const grade=face>mark?score>dc&&score>=size-2?'great':'pass':'miss';
   return {dc,value,face,size,score,mark,grade,label:{miss:'Thất bại',pass:'Thành công',great:'Hoàn hảo'}[grade]}
 };
 const chance=(dc,value)=>Math.round(100*(sides(dc)-threshold(dc,value))/sides(dc));
 let run=null,frame;
 const shape=`<svg viewBox="0 0 200 200" class="dieBody" aria-hidden="true"><defs>
 <linearGradient id="jade15" x2=".65" y2="1"><stop stop-color="#65e4da"/><stop offset=".4" stop-color="#267875"/><stop offset="1" stop-color="#0b343a"/></linearGradient>
 <linearGradient id="rim15" x2="0" y2="1"><stop stop-color="#fff4c5"/><stop offset="1" stop-color="#af8046"/></linearGradient></defs>
 <g stroke="url(#rim15)" stroke-linejoin="round"><path d="M100 5 183 55 190 136 145 185 55 185 10 136 17 55Z" fill="url(#jade15)" stroke-width="3"/>
 <path d="M17 55 100 34 183 55 164 84 190 136 140 156 145 185 100 161 55 185 60 156 10 136 36 84Z" fill="#0a4249" stroke-width="1.6"/>
 <path d="M100 5V34L36 84 60 156 100 161 140 156 164 84 100 34M17 55 36 84 10 136M190 136 164 84 183 55" fill="none" stroke-width="1.5"/>
 <path d="M100 34 164 84 140 156 60 156 36 84Z" fill="url(#jade15)" stroke-width="2"/>
 <path d="M100 44 155 87 134 148 66 148 45 87Z" fill="#03191e" fill-opacity=".45" stroke-opacity=".42"/></g></svg>`;
 function showRoll(r,title,attr,detail,thunder=false,returnRoam=false,resuming=false){
   cancelAnimationFrame(frame);run=r;
   // Settle and save the receipt first. The transient score screen never pays out.
   if(!resuming&&thunder&&alive()){
     if(dlg.open)dlg.close();
     s.outcome16={...(attr==='hộ thể'&&r.grade!=='miss'?{rise26:s.level}:{}),t:s.log[0]?.title||title,body:detail+' · '+summary(r),destination:attr==='hộ pháp'?'manual':'train'};
     save();render()
   }
   modal='fortune';
   const ceiling=r.size,pct=x=>100*x/ceiling;
   const host=(returnRoam||thunder)&&app.querySelector('.paper')||dlg;
   if(!resuming&&host!==dlg&&s.outcome16){
     // The result only becomes readable after the die animation has been dismissed.
     Reading.deferResult(s.outcome16);
     s.outcome16.roll212={dc:r.dc,value:r.value,face:r.face,size:r.size,title,attr,stat:r.stat??r.value*2,thunder};save()
   }
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   const formula='Gieo trên '+r.mark+' để đạt';
   host.innerHTML=`<section class="fortune ${thunder?'storm':''}" style="--cut:${pct(r.mark)}%;--score:${pct(r.face)}%">
     <div class="diceTop"><small>${thunder?'LÔI KIẾP':'THỬ VẬN'}</small><b>${esc(title)}</b></div>
     <div class="dieStage"><div class="poly rolling">${shape}<strong>?</strong></div></div>
     <h2 aria-live="polite">Đang gieo…</h2>
     <div class="equation">${esc(formula)}</div>
     <div class="total18">Mốc này đã tính cả ${esc(thunder?'điểm '+attr:attr)}</div>
     <div class="dieScale"><div class="tick"><b>${r.mark}</b></div><div class="fill"></div><span class="low">1</span><span class="high">${ceiling}</span><strong>${r.face}</strong></div>
     <small class="rollHint212" aria-live="polite">Bấm để xem kết quả ngay.</small>
     ${btn('revealRoll','Bỏ qua hiệu ứng','next','rollNext')}</section>`;
   if(host===dlg&&!dlg.open)dlg.showModal();host.scrollTop=0;
   const el=host.querySelector('.fortune'),poly=el.querySelector('.poly'),number=poly.querySelector('strong');
   const at=performance.now(),duration=reduced?1:1550;
   r.active=()=>el.isConnected&&(host!==dlg||dlg.open)&&modal==='fortune';
   r.continue=()=>{
     if(run!==r||!r.active())return;
     cancelAnimationFrame(frame);run=null;modal='';
     if(host===dlg)dlg.close();
     else{
       if(s.outcome16?.roll212){delete s.outcome16.roll212;save()}
       render()
     }
   };
   r.finish=()=>{
     if(run!==r||!r.active()||r.done)return;
     r.done=true;
     cancelAnimationFrame(frame);poly.classList.remove('rolling');el.classList.add(r.grade,'settled');
     number.textContent=r.face;el.querySelector('h2').textContent=r.label;
     el.querySelector('.total18').textContent=explain(r.face,r.mark);
     const next=el.querySelector('button');
     next.dataset.do='confirmOutcome';next.innerHTML='Xác nhận '+icon('next');
     el.querySelector('.rollHint212').textContent='Bấm bất kỳ đâu để tiếp tục.';
     if(!resuming)chime(r.grade==='miss'?0:1);

   };
   function spin(t){
     if(run!==r||!r.active())return;
     const k=Math.max(0,Math.min(1,(t-at)/duration));
     // Only the numeral pulses. Keep the die and the difficulty marker still.
     number.textContent=1+(Math.floor((t-at)/95)*7+r.size)%r.size;
     if(k<1)frame=requestAnimationFrame(spin);else r.finish()
   }
   if(resuming)r.finish();else frame=requestAnimationFrame(spin)
 }
 function validRoll(x){
   return x==null||sane(x.dc,10000)&&x.dc>0&&sane(x.value,1000000)&&sane(x.stat,1000000)&&
     Number.isInteger(x.face)&&x.face>=1&&(x.size===undefined||x.size===sides(x.dc))&&x.face<=savedSides(x)&&typeof x.title==='string'&&x.title.length<500&&
     typeof x.attr==='string'&&x.attr.length<100&&typeof x.thunder==='boolean'
 }
 function resumeRoll(){
   const x=s?.outcome16?.roll212;
   if(!x||!validRoll(x)||!app.querySelector('.receipt21'))return false;
   const roll=result(x.dc,x.value,x.face,savedSides(x));roll.stat=x.stat;
   showRoll(roll,x.title,x.attr,'',x.thunder,true,true);return true
 }
 function skip(e){
   if(!run?.active())return;
   e.stopImmediatePropagation();e.preventDefault();
   if(e.repeat)return;
   if(run.done)run.continue();else run.finish()
 }
 window.addEventListener('click',skip,true);
 window.addEventListener('keydown',e=>{
   if(['Enter',' '].includes(e.key))skip(e)
 },true);
 dlg.addEventListener('cancel',e=>{
   if(run?.active())e.preventDefault();
   if(rolling&&modal==='rootSense'){e.preventDefault();reveal()}
 });
 function go(id){
   if(id==='confirmOutcome'){if(run?.done)run.continue();return true}
   if(id==='orb'){rollOrb();return true}
   if(id==='orbSkip'){reveal();return true}
   if(id==='revealRoll'){run?.finish();return true}
   
   if(id==='root'&&mode==='setup')return true;
   if(mode==='setup'&&step===2&&id==='forward'&&!ready()){notify('Hãy đặt tay lên quả cầu trước.');return true}
   return false
 }
 const explain=(face,mark)=>'Gieo được '+face+(face>mark?' · Vượt mốc':face===mark?' · Bằng mốc, chưa đạt':' · Thấp hơn mốc');
 const summary=r=>r.label+' (gieo '+r.face+', mốc '+r.mark+')';
 function percentile(face,mark,title=''){
   const won=face>mark;
   return `<div class="cast32 ${won?'won32':'lost32'}" role="status">
     <div class="face32"><span>${face}</span></div>
     <div class="rule32"><div>${title?esc(title)+' · ':''}<strong>${won?'Thành công':'Thất bại'}</strong></div>
       <span>Gieo trên <b>${mark}</b> để đạt</span>
       <div class="track32" aria-hidden="true" style="--limit:${mark}%;--result:${face}%"></div>
       <span>${explain(face,mark)}</span>
     </div></div>`
 }
 function unpack(text,label=''){
   let cards='';
   const rest=text.replace(/Gieo (\d{1,3})\/100(?: · |, )(Mốc |cần ≤ |cần từ 1 đến )(\d{1,3})\.\s*/gi,(raw,face,rule,n,at)=>{
     const event=text.slice(0,at).match(/(Thiên kiếp|Tai kiếp|Tiểu kiếp|Đại kiếp) · $/);
     const legacy=rule!=='Mốc ';
     cards+=percentile(legacy?101-face:+face,legacy?100-n:+n,(event?.[1]||label)+(legacy?' (quy đổi)':''));
     return ''
   });
   return {cards,rest}
 }
 function report(text,label){
   const {cards,rest}=unpack(text,label);
   return cards+esc(rest)
 }
 return {risk,validRoll,resumeRoll,reset,ready,orb,go,showRoll,result,sides,chance,unpack,report,test,hint,threshold,summary}
})();


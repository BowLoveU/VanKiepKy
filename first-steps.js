'use strict';
const FirstSteps=(()=>{
 const welcome=document.createElement('dialog');
 welcome.id='firstWelcome';
 welcome.setAttribute('aria-labelledby','firstQuestion');
 document.body.append(welcome);
 const coach=document.createElement('aside');
 coach.id='firstCoach';coach.setAttribute('popover','manual');
 coach.setAttribute('aria-label','Hạc giấy dẫn đường');
 const mark='<svg class="firstCrane" viewBox="0 0 84 64" aria-hidden="true"><path d="M2 19 35 28 67 2 54 36 80 21 52 51 28 45Z" fill="#efce88"/><path d="m35 28 19 8-2 15-13-10L20 12 5 17l17-13Z" fill="#fff3cf"/><path d="m35 28 32-26-21 32-18 11Z" fill="#d69953"/><path d="m5 17 17-13 1 7Z" fill="#d95c3b"/></svg>';
 const visited=new Set();
 let guidedRun=null;
 let run=null,step=0,focusOn=null,frame=0,route=[];
 const ready=()=>mode==='play'&&alive()&&!s.battle&&!s.outcome16&&!s.victory18&&!s.pendingStory&&!s.excursion&&!Road.compulsory();
 let topic='',owner=null,inspecting=false;
 const available=()=>mode==='play'&&alive()&&!s.victory18&&!s.outcome16&&(!!s.battle||!s.wander?.scene24);
 const inLesson=()=>run===s&&(topic==='battle'?available()&&!!s.battle:ready());
 const holding=()=>!!s?.battle&&(welcome.open||run===s&&topic==='battle');
 // Learn one topic per unlock. A restored game starts at its current milestones.
 function milestones(){
   const ids=[];
   if(s.level||s.phase27)ids.push('points');
   for(let n=2;n<=s.level;n++)ids.push('land'+(n-2));
   if(s.level>=4)ids.push('ferry');
   for(let i=1;i<=(s.haven?.world?.cosmos||0);i++)ids.push('land'+(4+i));
   for(const i of s.haven?.projects||[])if(Haven.art(i))ids.push('art'+i);
   if(s.dao?.books&&Dao.canBreak())ids.push('manual');
   return ids
 }
 function attach(){
   guidedRun=null;
   if(!s)return;
   owner=s;
   if(!s.guidance)s.guidance={known:milestones(),pending:[],seen:[]}
 }
 const knownId=id=>typeof id==='string'&&/^(?:battle|work|peers|manual|points|ferry|dao[0-6]|land[0-6]|art[0-4])$/.test(id);
 function valid(r){
   const data=r.guidance;
   return data===undefined||!!data&&['known','pending','seen'].every(k=>Array.isArray(data[k])&&data[k].length<=32&&data[k].every(knownId)&&new Set(data[k]).size===data[k].length)
 }
 function track(){
   if(!s||s!==guidedRun||s!==owner||!alive())return;
   const {known,pending,seen}=s.guidance;
   for(const id of milestones())if(!known.includes(id)){
     known.push(id);
     if(!seen.includes(id)&&!pending.includes(id))pending.push(id)
   }
 }
 function suggest(){
   if(!guidedRun||guidedRun!==s||run||welcome.open||owner!==s||!available())return;
   if(document.querySelector('dialog[open]:not(#dlg),.fortune'))return;
   const data=s.guidance;
   let id='';
   if(s.battle){
     if(!dlg.open&&!s.battle.turn)id='battle'
   }else if(ready()){
     if(dlg.open){
       if(modal==='spirit26'&&dlg.querySelector('.res26'))id='dao'+s.level
     }else{
       id=data.pending[0];
       if(!id&&Desk.is('guild')&&document.querySelector('.peerHouse'))id='peers';
       if(!id&&Desk.is('work'))id='work';
       if(!id&&Desk.is('haven')&&Haven.active())id='land'+(s.level-2+(s.haven?.world?.cosmos||0))
     }
   }
   if(!id||data.seen.includes(id))return;
   ask(id)
 }
 function ask(id){
   const who=s,duel=s.battle;
   const title=GuideTopics.title(id);
   const body=id==='battle'?'“Khoan rút kiếm! Ta đã giữ trận lại. Muốn ta chỉ cách xem lượt đánh và dùng đan trước khi giao đấu chứ?”':
     '“'+title+' có vài điều thú vị. Đạo hữu có muốn ta chỉ từng bước ngay tại đây không?”';
   welcome.dataset.topic=id;
   welcome.innerHTML=`<div class="firstSky">${mark}<div><small>HẠC GIẤY DẪN ĐƯỜNG</small>
     <h2 id="firstQuestion" tabindex="-1" autofocus>${esc(title)}</h2></div></div>
     <p>${esc(body)}</p>
     <button type="button" data-lesson="start">${icon('leaf')}<span><b>Nhờ hạc chỉ đường</b><small>Xem từng bước, có thể bỏ qua</small></span>${icon('next')}</button>
     <button type="button" data-lesson="pass">${icon('compass')}<span><b>Để ta tự thử</b><small>Chỉ bỏ qua lần hướng dẫn này</small></span>${icon('next')}</button>`;
   present(learn=>{
     if(s!==who||duel!==s.battle)return;
     const data=s.guidance;
     if(!data.seen.includes(id))data.seen.push(id);
     data.pending=data.pending.filter(key=>key!==id);
     if(learn&&duel)duel.paused=true;
     save();
     if(learn){
       topic=id;run=s;step=0;route=GuideTopics.route(id);
       if(duel)render();
       show()
     }else if(duel)Auto.tick();
     else queueMicrotask(suggest)
   });
   if(duel)Auto.tick()
 }
 function present(answer){
   function choose(learn){
     if(!welcome.open)return;
     welcome.close();welcome.replaceChildren();delete welcome.dataset.topic;
     answer(learn)
   }
   welcome.oncancel=e=>{e.preventDefault();choose(false)};
   welcome.onclick=e=>{
     const option=e.target.closest('[data-lesson]');
     if(option)choose(option.dataset.lesson==='start')
   };
   welcome.showModal();
   const paragraph=welcome.querySelector('p');
   Reading.reveal([paragraph],{start:performance.now(),done:false},paragraph)
 }
 function settings(){
   if(mode!=='play'||!alive())return '';
   return btn('firstGuide','Hạc giấy dẫn đường','compass','',!ready())+
     (ready()?'':'<small>Hãy hoàn tất việc đang dở rồi mở lại hướng dẫn.</small>')
 }
 function offer(){
   attach();
   if(!ready()||!Accounts.session()||meta.beta26||meta.lives||meta.guideSeen||dlg.open)return;
   const key=Accounts.scope()+'.firstSteps';
   if(visited.has(key))return;
   try{if(localStorage.getItem(key))return}catch{}
   meta.guideSeen=true;visited.add(key);
   try{localStorage.setItem(key,'seen')}catch{}
   save();
   welcome.innerHTML=`<div class="firstSky">${mark}<div><small>HẠC GIẤY TRUYỀN THƯ</small>
      <h2 id="firstQuestion" tabindex="-1" autofocus>Lần đầu bạn tu tiên?</h2></div></div>
     <p>Kính gửi người chơi mới của Vạn Kiếp Tu Tiên, khuyến nghị các cảnh giới ban đầu cần phải đột phá càng nhanh càng tốt tránh để mất hết tuổi thọ mà tiêu vong</p>
     <button type="button" data-lesson="start">${icon('leaf')}<span><b>Ta còn chưa biết dẫn khí</b><small>Nhờ hạc chỉ từng bước</small></span>${icon('next')}</button>
     <button type="button" data-lesson="pass">${icon('compass')}<span><b>ta đã quen tu luyện</b><small>Tự mình khám phá</small></span>${icon('next')}</button>`;
   present(learn=>{
     if(learn){guidedRun=s;begin()}
   })
 }
 function lessons(){
   const weapon=Gear.items[s.pack.worn[0]];
   const dock=(tab,title,copy)=>['.dock [data-do="tab-'+tab+'"]',title,copy];
   return [
     dock('hero','Mở Nhân vật','Thanh xanh lá là sinh lực, thanh xanh lam là tu vi. Bấm Nhân vật để xem hành trang trên người.'),
     ['.gearCell[data-do="gearSlot:0"]','Chạm vào ô Vũ khí',weapon?'Ngươi đang cầm '+weapon[0]+'. Mở ô cạnh chân dung để xem chỉ số và chiêu thức.':'Ô vũ khí còn trống. Mở ô này để xem những món có thể trang bị.'],
     ['#dlg .show39','Thử một chiêu','Bấm Xem chiêu để xem trước hiệu ứng. Cứ thử đi, ta đã né sẵn rồi!'],
     ['#dlg .modalHead [data-do="close"]','Đóng bằng dấu ×','Khi đổi đồ, nhìn các dòng tăng và giảm trước khi quyết định. Giờ cứ giữ nguyên món đang đeo.'],
     dock('bag','Mở Túi đồ','Ở đây có cả đan dược và vật liệu. Khi thiếu sinh lực, hãy xem còn bao nhiêu linh đan.'),
     dock('manual','Tìm Công pháp','Mở Công pháp để xem bí kíp đã học và chọn bộ chính muốn luyện.'),
     dock('guild','Ghé Tông môn','Muốn tìm thêm bí kíp, hãy xem điều kiện gia nhập từng phái. Bạn có thể xem trước rồi quyết định sau.'),
     ['.filterSchools [data-do="oFilter:3"]','Tìm phái trọng Ngộ tính','Thử lọc theo Ngộ tính. Đọc cả chỉ số bị trừ, kẻo học một đường lại hụt một nẻo.'],
     ['.filterSchools [data-do="oFilter:-1"]','Xem lại Tất cả','Bấm Tất cả để so sánh các phái. Sau khi gia nhập, bạn có thể làm nhiệm vụ để lấy điểm cống hiến đổi đồ.'],
     dock('roam','Trở về Du ngoạn','Mỗi lựa chọn ghi rõ thời gian cần dùng. Mở Du ngoạn để xem hôm nay có thể đi đâu.'),
     ['.day25 [data-do="tab-train"]','Mở Tu hành','Bế quan giúp tăng tu vi. Mở Tu hành để xem các mốc thời gian, chưa cần chọn số năm.'],
     [null,'Đừng quên thọ nguyên','Khi tu vi đầy, xem điều kiện đột phá. Gặp chữ lạ, bấm dấu ? bên cạnh. Muốn gặp lại ta, mở Cài đặt → Hạc giấy dẫn đường.']
   ]
 }
 function begin(){
   if(!ready())return;
   if(dlg.open)dlg.close();
   topic='';run=s;step=0;route=lessons();show()
 }
 function unmark(){
   if(!focusOn)return;
   focusOn.classList.remove('firstTarget');
   focusOn.removeAttribute('aria-describedby');
   focusOn=null
 }
 function stop(){
   cancelAnimationFrame(frame);
   const old=focusOn;
   unmark();run=null;coach.remove();topic='';
   queueMicrotask(suggest);
   if(old?.isConnected)old.focus({preventScroll:true})
 }
 function place(){
   if(!run)return;
   const gap=12,r=focusOn?.getBoundingClientRect(),h=coach.offsetHeight,w=coach.offsetWidth;
   let x=(innerWidth-w)/2,y=(innerHeight-h)/2;
   if(r){
     const below=innerHeight-r.bottom>r.top;
     y=below?r.bottom+gap:r.top-h-gap;
     x=r.left+r.width/2-w/2
   }
   coach.style.left=Math.max(8,Math.min(innerWidth-w-8,x))+'px';
   coach.style.top=Math.max(8,Math.min(innerHeight-h-8,y))+'px'
 }
 function reposition(){
   if(!run)return;
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(place)
 }
 function show(){
   unmark();
   if(!inLesson())return stop();
   Reading.finishIn(app);
   const [selector,title,body,view]=route[step];
   inspecting=!!view;
   const target=selector&&document.querySelector(selector);
   // A bare inventory, a different campaign or an existing membership may omit a step.
   if(selector&&(!target||!view&&target.disabled||!target.getClientRects().length||dlg.open!==!!target.closest('#dlg'))){
     route.splice(step,1);return show()
   }
   focusOn=target;
   const host=dlg.open?dlg:document.body;
   if(coach.parentElement!==host){
     host.append(coach)
   }
   if(coach.showPopover&&!coach.matches(':popover-open'))coach.showPopover();
   coach.innerHTML=`<div class="firstTop">${mark}<small>HẠC GIẤY · ${target?'BƯỚC '+(step+1):'XUẤT SƯ'}</small>
     <button type="button" data-end-guide>${target?'Bỏ qua':'Đã rõ'}</button></div>
     <div role="status" id="firstHint"><b>${esc(title)}</b><p>${esc(body)}</p></div>${view?'<button type="button" data-next-guide>Tiếp →</button>':''}`;
   if(target){
     target.classList.add('firstTarget');
     target.setAttribute('aria-describedby','firstHint');
     target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
     (view?coach.querySelector('[data-next-guide]'):target).focus({preventScroll:true})
   }else coach.querySelector('button').focus({preventScroll:true});
   place();reposition()
 }
 function next(){
   step++;show()
 }
 window.addEventListener('click',e=>{
   if(!run)return;
   if(coach.contains(e.target)){
     e.stopImmediatePropagation();
     if(e.target.closest('[data-end-guide]'))stop();
     else if(e.target.closest('[data-next-guide]'))next();
     return
   }
   if(inspecting||!focusOn?.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();return}
 },true);
 document.addEventListener('click',e=>{
   if(run&&focusOn&&e.composedPath().includes(focusOn))next()
 });
 window.addEventListener('keydown',e=>{
   if(welcome.open){e.stopImmediatePropagation();return}
   if(!run)return;
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();stop();return}
   if(e.key==='Tab'){
     e.preventDefault();
     const exit=coach.querySelector('button');
     const actionable=inspecting?coach.querySelector('[data-next-guide]'):focusOn;
     (document.activeElement===exit&&actionable?actionable:exit).focus({preventScroll:true})
   }
   e.stopImmediatePropagation()
 },true);
 window.addEventListener('resize',reposition);
 document.addEventListener('scroll',reposition,true);
 dlg.addEventListener('close',()=>{if(run&&!dlg.open&&coach.parentElement===dlg)stop()});
 function refresh(){
   if(!run){track();queueMicrotask(suggest);return}
   if(!inLesson())stop();
   else requestAnimationFrame(()=>{if(run&&focusOn&&!focusOn.isConnected)show()})
 }
 document.addEventListener('close',()=>queueMicrotask(suggest),true);
 return {settings,offer,begin,refresh,holding,attach,valid,track,suggest}
})();

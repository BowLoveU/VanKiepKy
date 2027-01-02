'use strict';
const QuietYears=(()=>{
 const busy=()=>mode!=='play'||Road.compulsory()||s.outcome16||s.victory18||s.wander?.scene24||s.thunder27||s.chron.read&&Life.upcoming();
 function dates(){
   const auction=Haven.grade()>=3&&s.age<1900?(Math.floor(s.age/100)+1)*100:Infinity;
   const egg=Math.min(...s.pack.eggs.filter(e=>e.since!==null).map(e=>e.since+(e.years??1)).filter(n=>n>s.age));
   return {auction,egg}
 }
 function plan(n){
   const {auction,egg}=dates(),contract=Dao.systemWindow(),guild=Cloister.deadline();
   const rate=Haven.active()?HavenClock.quality().rate:0;
   let years=0,stop='';
   while(years<n){
     const age=s.age+years;
     if(age>=Stats.life()-1)stop='Chỉ còn một năm thọ nguyên.';
     else if(Life.revivalDue(age))stop='Đến hạn hồi sinh đạo lữ. Mở Tình duyên ngay.';
     else if(s.workshop?.pawn&&age>=s.workshop.pawn.due)stop='Đã tới hạn chuộc đồ.';
     else if(age===egg||age===auction)stop='Đã tới mốc trứng hoặc đấu giá.';
     else if(guild&&age>=guild.age)stop='Đến hạn '+guild.label+'.';
     else if(s.w?.cargo&&years>=s.w.cargo.left-1)stop='Sắp hết hạn giao hàng.';
     else if(contract&&age>=contract.age)stop=contract.warning;
     else if(Life.eventAt(age)||!years&&Life.pending())stop='Xem biến cố trong Du ngoạn trước khi chờ tiếp.';
     else if(rate&&years+1>=HavenClock.remaining())stop='Sắp gặp '+HavenClock.event()+'. Hãy kiểm tra hộ trận.';
     if(stop)break;
     years++
   }
   return {years,stop,inner:years*rate/4}
 }
 function pass(n,guarded=false){
   if(!Number.isSafeInteger(n)||n<1||s.age+n>=Stats.life()||busy()||dlg.open)return 0;
   const begin=s.age,inside=s.haven?.clock?.elapsed||0;
   while(s.age-begin<n&&!busy()){
     if(guarded&&!plan(1).years)break;
     const age=s.age;
     Life.year('Đợi năm tháng','Gió qua hiên, thêm một vòng lá rụng.');
     if(age===s.age||Dao.justResolved()||!alive())break
   }
   const done=s.age-begin;
   if(done&&alive())log('Đã chờ '+done+' năm',begin+' → '+s.age+' tuổi.'+(Haven.active()?' Trong giới trôi qua '+HavenClock.fmt((s.haven.clock.elapsed-inside)/4)+' năm.':''));
   Desk.refresh();return done
 }
 function act(ask){
   if(!Desk.is('train')||s.level<4||busy()||dlg.open)return;
   const field=el('quietCount'),n=field?.valueAsNumber;
   if(!Number.isInteger(n)||n<1||n>=Stats.life()-s.age)return notify('Nhập số năm nguyên dương, chừa ít nhất một năm thọ nguyên.');
   const p=plan(n),owner=s,age=s.age;
   if(!p.years)return notify(p.stop);
   ask('Chờ '+p.years+' năm?',age+' → '+(age+p.years)+' tuổi · Dự kiến '+HavenClock.fmt(p.inner)+' năm trong giới. Chỉ nhận hiệu quả qua năm. '+p.stop,'Chờ '+p.years+' năm',()=>{
     if(owner===s&&age===s.age&&!busy()&&plan(n).years===p.years)pass(p.years,true)
   },null,p.years*12)
 }
 function options(all=false){
   const checked=id=>all||el(id)?.checked;
   return {guild:Cloister.deadline(),contract:Dao.systemWindow()?.age??Infinity,
    cargo:s.w?.cargo?s.age+s.w.cargo.left-1:Infinity,
    egg:checked('untilEgg')?dates().egg:Infinity,debt:checked('untilDebt')?(s.workshop?.pawn?.due??Infinity)-1:Infinity,
    visitor:checked('untilGuest')&&Haven.active()?SeasonHome.visitor(s.haven):Infinity}
 }
 function stops(o,age,full){
   if(!o)return [];
   const labels=[];
   if(age===o.egg)labels.push('trứng nở');
   if(age===o.debt)labels.push('còn một năm để chuộc đồ');
   if(age===o.visitor)labels.push('khách đến vườn');
   if(o.guild&&age>=o.guild.age)labels.push('đến hạn '+o.guild.label);
   if(age>=o.cargo)labels.push('sắp hết hạn giao hàng');
   if(age>=o.contract)labels.push('cần dành thời gian cho nhiệm vụ Hệ thống');
   if(full)labels.push('đầy tu vi');
   return labels
 }
 function forecast(n,o){
   const life=Stats.life();
   let total=s.xp,years=0;
   if(stops(o,s.age,false).length||s.age>=o.debt||Haven.imminent()||Life.revivalDue()||Stage27.need()<=total)return 0;
   while(years<n&&s.age+years<life-1){
    total+=retreatGain(true,years,Stage27.need()-total);
    const age=s.age+(++years);
    if(stops(o,age,total>=Stage27.need()).length||Life.revivalDue(age)||Life.eventAt(age)||Haven.imminent(age))break
   }
   return years
 }
 function scale(n,mode='retreat'){
   const life=Stats.life(),end=s.age+n;
   const [label,remaining]=mode==='wait'?['Hết chờ','Đợi năm tháng xong còn ']:
     mode==='task'?['Dự kiến','Bạn còn ']:['Xuất quan','Bế quan xong còn '];
   return '<span class="lifeRail" aria-hidden="true"><i style="left:'+Math.min(100,100*s.age/life)+'%"></i><em style="left:'+Math.min(100,100*end/life)+'%"></em></span><span>Hiện '+s.age+' · '+label+' '+end+' · Thọ nguyên '+life+'</span><small>'+(end>=life-1?'Cảnh báo · ':'')+remaining+Math.max(0,life-end)+' năm thọ nguyên.</small>'
 }
 function preview(months){
   if(!Number.isSafeInteger(months)||months<0)return '';
   const years=Calendar22.ageAfter(months)-s.age;
   return '<section class="lifeScale">'+scale(years,'task')+'</section>'
 }
 function change(){
   const output=el('lifeEstimate');if(!output)return;
   const n=el('untilLimit')?.valueAsNumber;
   output.innerHTML=sane(n,101)&&n?scale(forecast(n,options())):'Nhập số năm từ 1 đến 100.'
 }
 function waitEstimate(n){
   if(Number.isSafeInteger(n)&&n>0&&s.age+n===Stats.life())return scale(n,'wait')+'<small>Chừa lại ít nhất một năm thọ nguyên.</small>';
   if(!Number.isInteger(n)||n<1||n>=Stats.life()-s.age)return 'Chọn số năm, chừa lại ít nhất một năm thọ nguyên.';
   const p=plan(n);
   return scale(p.years,'wait')+(p.stop?'<small>'+esc(p.stop)+'</small>':'')
 }
 document.addEventListener('input',e=>{
   if(e.target.closest?.('.untilEvent'))change();
   if(e.target.id==='quietCount')el('waitEstimate').innerHTML=waitEstimate(e.target.valueAsNumber)
 });
 function until(){
   if(!Desk.is('train')||dlg.open||gamePrompt.open||s.outcome16||s.victory18||busy())return;
   const n=el('untilLimit')?.valueAsNumber;
   if(!sane(n,101)||!n){notify('Nhập số năm từ 1 đến 100.');return}
   const o=options(),years=forecast(n,o);
   if(!years){const due=stops(o,s.age,false);notify(due.length?'Chưa thể bế quan · '+due.join(' · '):s.age>=o.debt?'Hãy chuộc đồ trước khi bế quan.':'Kiểm tra tuổi thọ, hẹn hồi sinh, tu vi và kiếp nạn trước khi bế quan.');return}
   return {years,o}
 }
 const seen=new WeakSet();
 function windowView(x){
   if(!x?.retreat32||!x.t.startsWith('Xuất quan · '))return '';
   const n=Number(x.t.match(/(\d+) năm/)?.[1]);if(!n)return '';
   const play=!seen.has(x);seen.add(x);
   const phase=(s.haven?.clock?.elapsed??0)%4;
   const arrivals=(s.haven?.seasons?.mail||[]).filter(m=>m.age>s.age-n&&m.age<s.age);
   const dates=[...new Set(arrivals.map(m=>m.age))].sort((a,b)=>a-b);
   const middle=dates.length<=3?dates:[dates[0],dates[Math.floor(dates.length/2)],dates.at(-1)];
   const timeline=[s.age-n,...middle,s.age].join(' → ');
   const colors=['#b4e296','#74c7ab','#efae58','#d9e9ff'];
   return '<span class="yearWindow'+(play?' yearPass':'')+'" style="--season:'+colors[phase]+'"><svg aria-hidden="true" viewBox="0 0 120 32"><path d="M0 31Q38 18 111 13M42 21L64 5M78 16L94 28" stroke="#96734e" fill="none" stroke-width="3"/>'+
    [...colors,colors[phase]].map((color,j)=>'<g style="--k:'+j+';--leaf:'+color+'"><path d="M51 15Q34 14 34 2Q50 3 51 15M62 9Q80 10 81 0Q62 0 62 9M90 15Q93 1 112 2Q107 14 90 15M88 24Q106 34 116 23Q100 17 88 24"/></g>').join('')+'</svg><span>'+timeline+' tuổi · '+['Xuân','Hạ','Thu','Đông'][phase]+'</span></span>'
 }
 function retreatPanel(){
   const o=options(true),egg=o.egg,debt=s.workshop?.pawn?.due,visitor=Number.isFinite(o.visitor);
   const count=Math.max(1,Math.min(50,Stats.life()-s.age-1));
   const option=(key,text)=>'<label><input id="until'+key+'" type="checkbox" checked> '+text+'</label>';

   return '<details class="seasonHome untilEvent"><summary>Bế quan đến khi có việc</summary><p>Dừng khi đủ tu vi, sắp gặp kiếp nạn, có biến cố hay đến hạn công việc. Chọn thêm mốc dừng.</p>'+
    (Number.isFinite(egg)?option('Egg','Trứng nở · '+egg+' tuổi'):'')+(debt?option('Debt','Một năm trước hạn chuộc · '+(debt-1)+' tuổi'):'')+(visitor?option('Guest','Khách đến vườn · '+o.visitor+' tuổi'):'')+
    '<label>Tối đa 100 năm <input type="number" min="1" max="100" id="untilLimit" value="'+count+'"></label><div class="lifeScale" id="lifeEstimate" aria-live="polite">'+scale(forecast(count,o))+'</div>'+
    btn('untilRetreat','Xem trước bế quan','','primary',Life.retreatFull()||s.age>=Stats.life()-1)+'</details>'
 }
 function panel(){
   if(s.level<4)return retreatPanel();
   const {auction,egg}=dates(),limit=Stats.life()-s.age-1;
   const next=Math.min(auction,egg)-s.age;
   const initial=Math.max(1,Math.min(limit,Number.isFinite(next)?next:5));
   return retreatPanel()+'<section class="path09"><b>Đợi năm tháng</b><small>Không bế quan · Còn '+(limit+1)+' năm thọ nguyên.'+
     (Number.isFinite(egg)?' Trứng nở lúc '+egg+' tuổi.':'')+(Number.isFinite(auction)?' Phiên đấu giá tới lúc '+auction+' tuổi.':'')+
     ' Dừng trước biến cố và kiếp nạn.</small><div class="row"><label>Số năm <input id="quietCount" type="number" min="1" max="'+limit+'" value="'+initial+'"></label>'+btn('quietWait','Xem trước','moon','',limit<1)+'</div><div id="waitEstimate" class="lifeScale" aria-live="polite">'+waitEstimate(initial)+'</div></section>'
 }
 return {preview,plan,act,panel,pass,stops,until,windowView}
})();

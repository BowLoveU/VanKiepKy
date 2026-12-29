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
   })
 }
 function panel(){
   if(s.level<4)return '';
   const {auction,egg}=dates(),limit=Stats.life()-s.age-1;
   const next=Math.min(auction,egg)-s.age;
   return '<section class="path09"><b>Đợi năm tháng</b><small>Không bế quan · Còn '+(limit+1)+' năm thọ nguyên.'+
     (Number.isFinite(egg)?' Trứng nở lúc '+egg+' tuổi.':'')+(Number.isFinite(auction)?' Phiên đấu giá tới lúc '+auction+' tuổi.':'')+
     ' Dừng trước biến cố và kiếp nạn.</small><div class="row"><label>Số năm <input id="quietCount" type="number" min="1" max="'+limit+'" value="'+Math.max(1,Math.min(limit,Number.isFinite(next)?next:5))+'"></label>'+btn('quietWait','Xem trước','moon','',limit<1)+'</div></section>'
 }
 return {plan,act,panel,pass}
})();

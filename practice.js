'use strict';
const Practice=(()=>{
 const lessons=['Gánh nước lên núi','Bước trên bè trúc','Ôn dưỡng kinh mạch','Giải nghĩa cổ văn','Đọc điềm sao','Giữ tâm trong mộng'];
 const fee=trained=>service(trained*11+5);
 const cap=20;

 // A year's training earns one point. Preview fees using only the money on hand.
 function boundary(years){
   const age=s.age+years,contract=Dao.systemWindow(),guild=Cloister.deadline();
   if(Life.revivalDue(age))return 'Đến hạn hồi sinh đạo lữ. Mở Tình duyên ngay.';
   if(age>=Stats.life()-1)return 'Chỉ còn một năm thọ nguyên.';
   if(guild&&age>=guild.age)return 'Đến hạn '+guild.label+'.';
   if(s.w?.cargo&&years>=s.w.cargo.left-1)return 'Cần giao hàng trong năm tới.';
   if(contract){
     if(s.dao.sys.id===2){
       if(years>=contract.left)return 'Đủ số lần rèn cho Hệ thống.';
       if(s.age+contract.left>contract.due)return 'Không đủ năm hoàn thành ủy thác Hệ thống.';
     }else if(age>=contract.age)return 'Cần dành '+contract.left+' lượt cho Hệ thống.';
   }
   if(years||!s.chron.read){
     const event=Life.eventAt(age);
     if(event)return event+' lúc '+age+' tuổi.';
   }
   if(!years&&Life.pending())return 'Lạc Ninh đang đợi.';
   return ''
 }
 function plan(i,count){
   const trained=s.chron.study[i];
   const affectsClock=[2,3,5].includes(i);
   let years=0,total=0,stop='',quarters=Haven.active()?HavenClock.left()*4:Infinity;
   for(;;){
     if(trained+years>=cap)stop='Đã rèn đủ '+cap+' điểm trong kiếp này.';
     else stop=boundary(years);
     if(stop||years>=count)break;
     // This year's new point applies before HavenClock advances.
     if(Haven.active()){
       quarters-=HavenClock.quality(affectsClock?years+1:0).rate;
       if(quarters<=0){stop='Rèn thêm một lần sẽ gặp kiếp nạn Phúc địa.';break}
     }
     const cost=fee(trained+years);
     if(total+cost>s.coin){stop='Không đủ linh thạch cho lần kế tiếp.';break}
     total+=cost;years++
   }
   return {years,total,stop}
 }
 function ready(){
   return mode==='play'&&Desk.is('study')&&alive()&&!s.battle&&!s.outcome16&&!s.victory18&&!dlg.open&&!Road.compulsory()
 }
 function run(i,count,batch){
   const start=s.age,lesson=Stats.names[i],trained=s.chron.study[i];
   let spent=0;
   while(s.age-start<count&&ready()){
     if(batch&&!plan(i,1).years)break;
     const age=s.age,cost=fee(s.chron.study[i]);
     if(s.chron.study[i]>=cap||cost>s.coin)break;
     s.chron.study[i]++;
     Life.year('Rèn '+lesson,lesson+' +1.',{coin:-cost,xp:14});
     if(s.age===age)break;
     spent+=cost;
     if(!alive()||Dao.justResolved()||Life.crossing())break
   }
   if(s.age===start)return;
   const points=s.chron.study[i]-trained;
   if(batch&&alive())log('Rèn '+lesson+' · '+points+' năm',lesson+' +'+points+' · '+trained+' → '+(trained+points)+'/'+cap+'. Học phí '+spent+' linh thạch.');
   Desk.refresh(true)
 }
 function go(id,i){
   const count=id==='practice'?1:id==='practice5'?5:id==='practice10'?10:0;
   if(!count)return false;
   if(!sane(i,lessons.length)||!ready()||s.chron.study[i]>=cap||s.coin<fee(s.chron.study[i]))return true;
   const owner=s,start=s.age,trained=s.chron.study[i];
   const unchanged=()=>s===owner&&s.age===start&&s.chron.study[i]===trained&&ready();
   if(count===1){
     const contract=Dao.systemWindow();
     if(contract&&start>=contract.age&&(s.dao.sys.id!==2||start>contract.age)){
       askGame('Vẫn rèn một năm?',contract.warning,'Vẫn rèn',()=>{if(unchanged())run(i,1,false)},12)
     }else run(i,1,false);
     return true
   }
   const {years,total,stop}=plan(i,count);
   if(!years){askGame('Chưa thể rèn nhiều lần',stop);return true}
   const preview=years+' năm · '+start+' → '+(start+years)+' tuổi · +'+years+' '+Stats.names[i].toLowerCase()+'.\nTổng phí '+total+' linh thạch.'+
     (stop?' '+stop:'')+'\n\nNếu dừng sớm, chỉ trả phí những lần đã rèn.';
   askGame('Rèn '+Stats.names[i]+' ×'+years+'?',preview,'Rèn '+years+' lần',()=>{
     if(unchanged())run(i,years,true)
   },years*12);
   return true
 }
 function panel(){
   const rows=Stats.values().map((v,i)=>{
     const trained=s.chron.study[i],cost=fee(trained),full=trained>=cap,off=full||s.coin<cost;
     const price=full?'Tối đa':(off?'Cần ':'')+cost+' <span class="lessonUnit">linh thạch</span><span class="lessonCompact">'+icon('coin')+'</span>';
     const buttons=[1,5,10].map(n=>btn((n===1?'practice':'practice'+n)+':'+i,'×'+n,'',n===1?'decision':'',off,
       'Rèn '+Stats.names[i]+(n===1?' một lần · '+cost+' linh thạch':' tối đa '+n+' lần'))).join('');
     return '<div class="statLesson"><div><b>'+Glossary.stat(i)+' <span class="number">'+v+'</span></b><small>'+price+'<span class="lessonCompact"> · '+trained+'/'+cap+'</span></small></div>'+
       '<div class="lessonProgress"><span>'+lessons[i]+'</span><small>Đã rèn '+trained+'/'+cap+'</small></div>'+
       '<div class="lessonActions">'+buttons+'</div></div>'
   }).join('');
   return '<div class="sectionHead"><h2>Rèn căn cốt</h2><small>'+icon('coin')+' '+s.coin+' linh thạch</small></div>'+
     '<p class="copy lessonHint">Mỗi lần +1 điểm, mất 1 năm. Chọn ×5 hoặc ×10 để xem tổng phí trước khi rèn.</p>'+
     '<div class="lessonGrid">'+rows+'</div>'+btn('tab-train','Về tu hành','back')
 }
 return {panel,go}
})();

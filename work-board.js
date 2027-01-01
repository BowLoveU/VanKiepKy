'use strict';
const WorkBoard=(()=>{
 let festival=false;
 const jobs=()=>festival?Lanterns.work(s.lantern||{}):RiverJobs.work(s.river||{});
 function entry(){
   const fair=btn('lantern','<b>Hội đèn trên sông</b><small>'+Lanterns.status()+'</small>','shard');
   const wrap=buttons=>'<div class="riverEntry" data-reading-frame="river-'+s.age+'">'+buttons+'</div>';
   if(!Free.active())return wrap(fair);
   const q=s.river;
   const note=q?.promise===1?(q.missed?'Nợ 30 linh thạch':'Hẹn trước '+q.due+' tuổi'):q?.cargo?RiverJobs.work(q)[1].status:RiverJobs.market()||'Hai làng chờ chia nước';
   return wrap(btn('river','<b>Chuyện bến Sa Vân</b><small>'+note+' · Đổi nghề</small>','map')+fair)
 }
 const ready=()=>(festival||Free.active())&&Desk.is('work')&&!Road.compulsory()&&!s.victory18&&!s.outcome16&&!s.wander?.scene24;
 const duration=x=>x.career!==undefined||x.to!==undefined?12:festival?2:3;
 function describe(x){
   const item=x.ware===undefined?null:Stock.reward(x.ware);
   const lock=!festival&&(s.free.half!=null||s.roadTarget!=null)?'Hãy đi hết chặng đang dở':
    !festival&&Road.here()!==(x.at||0)?'Cần đến '+Road.all()[x.at||0]:x.lock||item?.lock||
    Object.keys(x.effect).some(k=>s[k]+x.effect[k]<0)&&'Chưa đủ tài nguyên'||(!x.instant&&s.age+1>Road.last()?'Không đủ thọ nguyên':'');
   const line=[x.instant?'Không tốn thời gian':Calendar22.label(duration(x)),x.benefit,gains(x.effect),item?'Nhận '+item.name:''].filter(Boolean).join(' · ')+(x.rep?reputationText(x.rep):'');
   return {line,lock,item}
 }
 function show(i){
   const all=jobs(),current=all[i],head=current?btn('riverBack',festival?'Hội đèn':'Sổ bến','back'):'<b>'+(festival?'Hội đèn trên sông':'Chuyện bến Sa Vân')+'</b>';
   const top='<div class="spread modalHead">'+head+ib('close','close','Đóng')+'</div><small class="eyebrow">'+Road.at()+' · '+s.age+' tuổi · '+s.coin+' linh thạch · '+(festival?Lanterns.status():s.herb+' sen · '+s.ore+' quặng')+'</small>';
   const menu=()=>'<div class="riverList">'+all.map((a,j)=>btn('riverView:'+j,'<b>'+a.title+'</b><small>'+a.status+'</small>',(festival?['moon','hall','sound','good','letter','mind','boat','atk','shard','leaf','pill']:['leaf','map','pill','store','compass','book','bag'])[j])).join('')+'</div>';
   const page=a=>'<section class="riverPage routeRumor"><h3>'+a.title+'</h3><div class="storyCopy">'+Reading.encounter(a.text)+'</div>'+
     (!festival&&i===2&&s.river?.recipes?'<div data-reading-frame="formulas">'+RiverJobs.manual()+'</div>':'')+
     a.choices.map((x,n)=>{
       const {line,lock}=describe(x);
       return btn('riverDo:'+(10*i+n),'<b>'+x.label+'</b><small>'+line+'</small>'+(lock?'<small>'+lock+'</small>':''),'',x.career===undefined?'':'careerChoice',!!lock)
     }).join('')+btn('riverBack','Xem việc khác','back')+'</section>';
   modal=current?'river'+i:'river';
   dlg.innerHTML=top+(current?page(current):menu());
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=0;
   if(current)Reading.story(dlg);
   dlg.querySelector('[data-do="close"]').focus({preventScroll:true})
 }
 function choose(code){
   const i=Math.floor(code/10),index=code%10;
   if(!sane(code,110)||modal!=='river'+i)return;
   const x=jobs()[i]?.choices[index];
   if(!x)return;
   const field=festival?'lantern':'river',a=describe(x),owner=s,age=s.age,prior=s[field];
   if(a.lock)return;
   if(x.step){s[field]={...prior,...x.next};save();show(i);return}
   askGame(x.label+'?',a.line,'Xác nhận',()=>{
     if(s!==owner||age!==s.age||s[field]!==prior||!ready()||!dlg.open||modal!=='river'+i)return;
     const now=jobs()[i]?.choices[index];
     if(!now||JSON.stringify(now)!==JSON.stringify(x))return;
     const live=describe(now);
     if(live.lock||live.line!==a.line)return;
     dlg.close();
     if(x.career!==undefined)s.job=x.career;
     else s[field]={...prior,...x.next};
     let story=x.story;
     if(x.rep){story+=reputationText(x.rep);changeReputation(x.rep)}
     if(live.item)story+=' '+live.item.add();
     if(x.to!==undefined){Free.move(x.to);Road.mark();s.excursion=null}
     if(x.instant)log(x.label,story+' '+apply(x.effect));
     else Life.year(x.label,story,x.effect,duration(x));
     Desk.refresh(!x.instant)
   })
 }
 function go(id,i){
   if(!['river','lantern','riverBack','riverView','riverDo'].includes(id))return false;
   if(!dlg.open){
     if(id!=='river'&&id!=='lantern')return true;
     festival=id==='lantern';
     if(ready())show(-1);
     return true
   }
   if(!ready()||!modal.startsWith('river'))return true;
   if(id==='riverBack')show(-1);
   else if(id==='riverView'&&sane(i,jobs().length))show(i);
   else if(dlg.open&&id==='riverDo')choose(i);
   return true
 }
 return {entry,go}
})();

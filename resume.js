'use strict';
const ResumeTask=(()=>{
 function pending(){
   if(!Accounts.session()||!s)return null;
   if(s.victory18)return {text:'Kết quả chờ xác nhận',label:'Xem kết quả'};
   if(!alive())return null;
   if(s.battle)return {text:'Trận đấu đang dở'};
   if(s.outcome16)return {text:'Kết quả chờ xác nhận',label:'Xem kết quả'};
   if(Road.compulsory()||s.chron?.read&&Life.upcoming())
     return {text:'Có lựa chọn đang chờ',label:'Xem lựa chọn',tab:'event',forced:true};
   if(s.wander?.scene24)
     return {text:'Có lựa chọn đang chờ',label:'Xem lựa chọn',tab:s.wander.scene24==='letter'?'oath':'wander',forced:true};
   if(s.pendingStory)return null;

   const age=s.age,chron=s.chron,parcel=!wMode()&&s.order20?.parcel,cargo=wMode()&&s.w?.cargo;
   const tasks=[];
   if(chron?.oath===1&&age<=chron.due+2){
     const years=chron.due-age;
     const text=years>0?'Còn '+years+' năm đến hẹn với Lạc Ninh':age===chron.due+2?'Hẹn với Lạc Ninh hết hạn năm nay':'Lạc Ninh đang chờ';
     tasks.push({text,label:'Xem hẹn ước',tab:'oath',last:chron.due+2});
   }
   if(parcel&&s.order20.rank&&age<=parcel.due){
     const text=age===parcel.due?'Hạn giao thư năm nay':'Còn '+(parcel.due-age)+' năm để giao thư';
     tasks.push({text,label:'Xem thư',tab:'guild',last:parcel.due});
   }
   if(cargo?.left>0){
     const text='Còn '+cargo.left+' năm để giao hàng';
     tasks.push({text,label:'Xem đơn hàng',tab:'work',last:age+cargo.left-1});
   }
   return tasks.sort((a,b)=>a.last-b.last)[0];
 }
 function html(){
   const task=pending();
   return task?`<div class="resumeTask"><span>${esc(task.text)}</span>${task.label?btn('resumeTask',esc(task.label)):''}</div>`:'';
 }
 function open(){
   if(mode!=='home'||document.querySelector('dialog[open]'))return;
   const task=pending();
   if(!task?.label)return;
   mode='play';
   FirstSteps.attach();
   if(task.tab)Desk.openReminder(task.tab,task.forced);
   render();
   const paper=app.querySelector('.paper');
   if(paper){paper.tabIndex=-1;paper.focus({preventScroll:true})}
 }
 return {html,open};
})();

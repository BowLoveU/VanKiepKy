'use strict';
// Keep the original story and journal text in saves. Only split it when displaying it.
const Reading=(()=>{
 function lines(text){
   const out=[];
   for(const line of String(text??'').split(/\r?\n/)){
     let part='',quote=false;
     const words=line.trim().split(/\s+/);
     for(let n=0;n<words.length;n++){
       const word=words[n],next=words[n+1]||'';
       if(!word)continue;
       if(part&&/^[“«]/.test(word)&&!quote&&!/[:,]$/.test(part)){out.push(part);part=''}
       part+=(part?' ':'')+word;
       for(const char of word){
         if('“«'.includes(char))quote=true;
         if('”»'.includes(char))quote=false
       }
       if(!quote&&/[.!?…][”»"’)\]]*$/.test(word)&&/^[\p{Lu}“«"—]/u.test(next)){
         out.push(part);part=''
       }
     }
     if(part)out.push(part)
   }
   return out
 }
 function html(text){
   return lines(text).map(x=>'<span class="verse212">'+esc(x)+'</span>').join(' ')
 }
 return {lines,html}
})();

// No read flags or timers. A marker goes away as soon as the action is unavailable.
const Notices=(()=>{
 const realmReady=()=>!Stage27.lock();
 function collect(){
   const notes={};
   const add=(key,text)=>{(notes[key]??=[]).push(text)};
   if(!alive()||s.battle||s.victory18)return notes;
   if(Road.compulsory()){
     add('roam',s.event!==null?'Kỳ ngộ đang chờ quyết định':'Chọn tâm pháp sau đột phá');
     return notes
   }
   if(Life.pending())add('roam','Đã đến hẹn với Lạc Ninh · Thư dưới gốc mai');
   if(Life.upcoming())add('roam','Có chuyện năm nay');
   if(s.wander?.open)add('roam','Đại cơ duyên · Du ngoạn giang hồ');
   if(s.origin===48&&s.dao.sys.busy&&s.dao.sys.due-s.age<=1)add('roam','Ủy thác Hệ thống sắp đến hạn');
   const local=Atlas.localEvent();
   if(local)add('map',local.title+' · '+Road.at());
   if(s.roadTarget!=null&&s.roadTarget!==Road.here())add('map','Tiếp tục đến '+Road.all()[s.roadTarget]);
   if(Orders.target()===Road.here())add('guild','Đã đến nơi giao thư');
   if(Orders.promotion())add('guild','Có thể khảo hạch thăng chức');
   if(wMode()&&s.w.cargo?.to===s.land&&s.w.cargo.left>0)add('work','Đã đến nơi giao hàng');
   if(Dao.canBreak())add('manual','Có thể đột phá công pháp');
   if(!Stage27.last()&&s.xp>=Stage27.need()){
     if(realmReady())add('roam','Tu hành · Có thể đột phá cảnh giới');
     else if(Stage27.block()&&Dao.owned().length)add('manual',s.dao.main<0?'Chọn công pháp tu chính':'Cần nâng phẩm công pháp');
     else if(!Stage27.block())add('hero','Đủ tu vi · Cần hồi sinh lực');
     else add('hero','Đủ tu vi · Cần tìm bí kíp')
   }
   return notes
 }
 return {collect,realmReady}
})();

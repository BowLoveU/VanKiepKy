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
 // Only complete instructions from the game. Keep ordinary dialogue and past events plain.
 const instructions=[
   /^Trong \d+ năm, tới [^.!?]+ và chọn Mưu sinh → Giao hàng\.$/,
   /^(?:Đơn hàng tới|Khách đang chờ ở) [^.!?]+\.$/,
   /^Còn \d+ năm(?: tới hạn, riêng đi đường đã mất \d+ năm)?\.$/,
   /^Ngươi vào kho giao hàng trước đi(?=, cơm nước để ta lo\.$)/,
   /^(?:Mở Địa đồ để di chuyển|Chọn Giao hàng tại [^.!?]+|Mở địa đồ để đi tiếp tới [^.!?]+)\.$/,
   /^Giao tại mục Tông môn chậm nhất năm \d+ tuổi\.$/,
   /^Đến [^.!?]+ rồi mở Tông môn để giao thư\.$/,
   /^Hai người hẹn gặp lại lúc ngươi \d+ tuổi\.$/,
   /^Hai năm nữa cổng trời sẽ mở\.$/,
   /^Muốn sửa giao ước, ngươi phải bước qua người canh cổng đang chờ trước mặt\.$/,
   /^Mở Công pháp sở hữu để học\.$/,
   /^Rút lui để nhận vật tư\.$/,
   /^Lựa chọn dưới đây sẽ khép lại kiếp này\.$/,
   /^(?:Thắng trận, kể cả Diễn võ|Du ngoạn giang hồ|Rèn sáu chỉ số, chọn bất kỳ|Chuyên tu công pháp) ×\d+$/,
   /^Hạn \d+ tuổi\.$/,
   /^Chọn một (?:trong hai tâm pháp|tâm pháp đi theo ngươi đến hết kiếp)\.$/,
   /^Triều đen sẽ nhấn chìm quần đảo năm ngươi \d+ tuổi\.$/,
   /^Ngươi đã giữ \d+\/4 hải ấn\.$/,
   /^Ngươi có thể tìm bốn hải ấn trước lúc ấy(?= hoặc đợi xem bến cảng đổi thay\.$)/
 ];
 function inline(text,animate=false){
   // Journal entries can have rewards after a sentence, separated by a bullet.
   const render=animate?str=>str.replace(/\S+/g,w=>'<i>'+esc(w)+'</i>'):esc;
   return String(text??'').split(/(\s*[•·]\s*|(?<=[.!?])\s+)/).map(part=>{
     for(const rule of instructions){
       const match=rule.exec(part);
       if(match)return '<strong class="instruction28">'+render(match[0])+'</strong>'+render(part.slice(match[0].length))
     }
     return render(part)
   }).join('')
 }
 function html(text){
   return lines(text).map(x=>'<span class="verse212">'+inline(x)+'</span>').join(' ')
 }
 return {lines,html,inline}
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
   if(Stage27.pointsLeft())add('hero','Còn '+Stage27.pointsLeft()+' điểm tự do');
   if(Life.pending())add('roam','Đã đến hẹn với Lạc Ninh · Thư dưới gốc mai');
   if(Life.upcoming())add('roam','Có chuyện năm nay');
   if(s.wander?.open)add('roam','Đại cơ duyên · Du ngoạn giang hồ');
   if(s.origin===48&&s.dao.sys.busy&&s.dao.sys.due-s.age<=1)add('roam','Ủy thác Hệ thống sắp đến hạn');
   const local=Atlas.localEvent();
   if(local)add('roam',local.title+' · '+Road.at());
   if(s.roadTarget!=null&&s.roadTarget!==Road.here())add('roam','Tiếp tục đến '+Road.all()[s.roadTarget]);
   if(Orders.target()===Road.here())add('guild','Đã đến nơi giao thư');
   if(Haven.notice())add('haven',Haven.notice());
   if(Fate.notice())add('heart',Fate.notice());
   if(Cloister.notice())add('guild',Cloister.notice());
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

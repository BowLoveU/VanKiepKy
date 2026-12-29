'use strict';
const VillageVisits=(()=>{
 // One household per site in the free journey. Other journeys share the cast across four regions.
 const households=[1,14,7,12,2,5,8,13,10,9,6,4,15,3,0,11];
 const regions=[
   [1,8,12,13, 6,7,9,15, 0,2,10,11, 3,4,5,14],
   [1,10,13,8, 2,4,7,15, 5,0,6,14, 12,9,3,11],
   [13,6,10,8, 0,2,7,9, 5,4,14,15, 12,1,3,11]
 ];
 const work=[
   'Cứ tìm cành khô mắc trên cao. Thân cây còn chảy nhựa thì ta để cho rừng.',
   'Đêm sương dày, ta chẳng nhìn đèn. Cứ nghe tiếng nước vỗ vào cọc tre là biết bến.',
   'Bà ta dạy xếp gừng trên nong thưa. Giở lên phải ngửi thấy mùi nắng ở cả hai mặt.',
   'Chum đầu tiên mỗi năm ta chôn dưới gốc mơ. Đợi hoa năm sau nở mới khui.',
   'Ta ngồi suốt một canh nghe than nổ. Giờ nghe tiếng lách tách là biết phải khép cửa lò.',
   'Cán kiếm này do con gái ta gọt. Con bé tay nhỏ, lần nào cũng gọt thử cho vừa tay cha.',
   'Khách đi khuya vẫn có phần cháo ủ trong tro. Qua đèo về muộn thì cứ gõ cửa.',
   'Ấm sành sứt miệng này theo ta từ thuở học pha trà. Bỏ nó đi thì trà mất vị quen.',
   'Bánh đầu mẻ ta nặn hình con cá. Hôm nào cá hơi cháy, lũ nhỏ lại tranh nhau phần đuôi.',
   'Ta buộc chuông đất vào cổ con đầu đàn. Trời mưa thì tiếng chuông nghe trầm hẳn.',
   'Một dải khăn cần cả nghìn lượt thoi. Có buổi ta nghỉ tay chỉ để nhìn suối đổi màu.',
   'Ruộng này trước toàn đá sỏi. Mỗi chiều ta nhặt một giỏ, ba năm mới xong bờ ruộng.',
   'Tấm lưới này mắt rộng hơn một đốt tay. Cá nhỏ còn đường về, mai sau ta mới còn cá.',
   'Gặp mưa thì bọc thư trong lá sen. Cứ thử nhìn dấu sáp này, khô nguyên như lúc rời tay người gửi.',
   'Dỡ ngói cũ ta toàn gặp tổ én. Phải đợi chim non biết bay rồi mới sửa nốt mái nhà.',
   'Ta se từng nén bằng tay. Hương bách hong trong bóng râm thì giữ mùi lâu hơn.'
 ];
 const known=n=>sane(n,VillagePeople.length);
 function valid(r){
   const list=r.villageFriends;
   return list===undefined||Array.isArray(list)&&list.length<=VillagePeople.length&&
     new Set(list).size===list.length&&Array.from(list).every(known)
 }
 const friends=()=>s.villageFriends||[];
 const people=()=>Free.active()?households:regions[s.campaign||0];
 const location=id=>Free.active()?households.indexOf(id):Math.floor(people().indexOf(id)/4);
 const local=()=>people().filter(id=>location(id)===Road.here());
 function entry(row){
   const ids=local(),[person,trade]=VillagePeople[ids[0]];
   return row('villageOpen','Gặp cư dân',ids.length===1?person+' · '+trade:ids.length+' người ở '+Road.at(),'pair','Gặp')
 }
 let owner,selected;
 const readings=new WeakMap();
 function reveal(line,key){
   let progress=readings.get(s);
   if(progress?.key!==key){
     progress={key,start:performance.now(),done:false};
     readings.set(s,progress)
   }
   Reading.reveal([line],progress,line)
 }
 function show(body){
   modal='village';
   dlg.innerHTML='<section class="villageVisits"><header class="spread modalHead"><div><small>'+esc(Road.at())+
     ' · Không tốn năm</small><h2>Gặp cư dân</h2></div>'+ib('close','close','Đóng')+'</header>'+body+'</section>';
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=0
 }
 function contact(id){
   const [name,trade]=VillagePeople[id],familiar=friends().includes(id);
   return '<button data-do="villageVisit:'+id+'" aria-pressed="'+(selected===id)+'">'+VillageFaces.draw(id)+
     '<span><b>'+esc(name)+'</b><small>'+esc(trade)+'</small></span>'+(familiar?'<em aria-label="Đã quen">✓</em>':'')+'</button>'
 }
 function meet(id,story=false){
   selected=id;
   const [name,trade,greeting,reply]=VillagePeople[id],met=friends().includes(id);
   const ids=local();
   const nav=ids.length>1?'<nav class="villageLocals" aria-label="Cư dân ở đây">'+ids.map(contact).join('')+'</nav>':'';
   const portrait='<div class="villagePortrait">'+VillageFaces.draw(id)+'<div><small>'+esc(trade)+'</small><h3>'+esc(name)+'</h3><b>'+(met?'Người quen':'Mới gặp')+'</b></div></div>';
   const text=story?work[id]:met?reply:greeting;
   show(nav+portrait+'<blockquote aria-live="polite">“'+esc(text)+'”</blockquote>'+
     '<div class="villageChoices">'+(story?btn('villageVisit:'+id,'Hỏi thăm','good','primary'):btn('villageTalk:'+id,met?'Nghe lại chuyện nghề':'Hỏi chuyện nghề','book','primary'))+
     btn('villageBook','Sổ gặp gỡ · '+friends().length+'/'+VillagePeople.length,'letter')+
     btn('close','Từ biệt','back')+'</div>');
   const line=dlg.querySelector('.villageVisits blockquote');
   line.tabIndex=-1;line.focus({preventScroll:true});
   reveal(line,id+'-'+(story?'work':met?'reply':'greeting'))
 }
 function book(){
   const places=Road.all();
   const list=people().map(id=>{
     const [name,trade]=VillagePeople[id],met=friends().includes(id);
     return '<li>'+ (met?VillageFaces.draw(id):'<span class="villageUnknown">'+icon('pair')+'</span>')+
       '<div><b>'+esc(met?name:places[location(id)])+'</b><small>'+esc(trade)+(met?' · '+esc(places[location(id)]):'')+'</small></div></li>'
   }).join('');
   show('<div class="villageBookHead">'+btn('villageVisit:'+selected,'Quay lại','back')+
     '<b>Sổ gặp gỡ · '+friends().length+'/'+VillagePeople.length+'</b></div>'+
     '<p>Hỏi chuyện nghề để ghi tên người quen trong kiếp này.</p><ul class="villageBook">'+list+'</ul>');
   dlg.querySelector('.villageBookHead button').focus({preventScroll:true})
 }
 function go(id,n){
   if(!id.startsWith('village'))return false;
   if(!alive()||!Desk.is('roam')||s.battle||s.outcome16||s.victory18||Road.compulsory())return true;
   if(id==='villageOpen'&&!dlg.open){
     owner=s;
     const ids=local();
     meet(ids.find(i=>!friends().includes(i))??ids[0]);
     return true
   }
   if(!dlg.open||modal!=='village'||owner!==s||!local().includes(selected))return true;
   if(id==='villageBook')book();
   if(id==='villageVisit'&&local().includes(n))meet(n);
   if(id==='villageTalk'&&n===selected&&dlg.querySelector('.villageChoices')){
     if(!friends().includes(n)){
       (s.villageFriends??=[]).push(n);
       save()
     }
     meet(n,true)
   }
   return true
 }
 return {valid,entry,go}
})();

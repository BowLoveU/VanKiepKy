'use strict';
// The first delivery fixes the truth. Reading a clue never rolls it again.
const RouteRumor=(()=>{
 const tales={
  1:{
   title:'Chiếc áo trên ngọn tre',rumor:'Người bán cá bảo dân xóm Đình vẫn mắc trên mái. Bên đầm sen cũng có áo buộc trên ngọn tre.',
   witness:'Hỏi đứa bé nhận thuốc',answers:['“Áo con phơi đấy. Trên mái đình còn bà ngoại con.”','“Ông bán cá đi từ sáng. Giờ cả xóm dạt sang đầm sen rồi.”'],
   origin:0,instinct:['Từng chèo đò, ngươi nhận ra áo phơi lưới. Hãy tới mái đình.','Mắt người nhà đò nhận ra nút dây cầu cứu. Hãy tới đầm sen.'],
   reveal:['Ông bán cá nói đúng. Bà cụ còn ngồi trên nóc đình, ôm một nồi cơm nóng.','Ông bán cá chỉ biết chuyện sáng qua. Cả xóm đã theo con nước dời sang đầm sen.'],
   branches:[
    {path:'Đón người ở đình',meet:'Gặp lại bà lái đò',
     hit:'Ngươi ghé mũi thuyền sát mái. Bà cụ nhất quyết chuyền nồi cơm xuống trước.',
     miss:'Ngươi quay lại đón chiếc thuyền của bà lái đò. Bà đã kịp đưa mọi người tới bờ.',
     later:'Bà lái đò đợi ở Bến Sa Vân với một bát cơm nóng. Dưới đáy bát có bọc giấy dầu đựng một viên đan.'},
    {path:'Rẽ vào đầm sen',meet:'Đi theo luồng sen',
     hit:'Ngươi lần theo những ngọn tre buộc áo, đưa từng nhà ra khỏi đầm.',
     miss:'Bà lái đò đã đón được bà cụ. Ngươi mở một lối qua đầm cho thuyền chở gạo.',
     later:'Ở Lâm Khê, bà lái đò bẻ hai đóa sen ở khúc rẽ năm xưa. “Lối ngươi mở, giờ trẻ con chèo đi học mỗi ngày.”'}
   ]},
  2:{
   title:'Ba tiếng gõ trong núi',rumor:'Chủ quán nói thợ mỏ kẹt ở lò Đông. Từ giếng cạn phía tây cũng vọng lên ba tiếng gõ.',
   witness:'Hỏi người thợ sửa xe',answers:['“Giếng cạn chỉ dội tiếng búa. Hãy mở cửa lò Đông.”','“Tin ấy từ ca đêm. Họ đã men theo mạch đá ra giếng cạn.”'],
   origin:3,instinct:['Từng đúc chuông, ngươi nghe ra tiếng vọng dưới giếng. Búa gõ từ lò Đông.','Tai thợ đúc chuông nhận ra tiếng búa chạm thành giếng cạn.'],
   reveal:['Chủ quán nghe đúng. Dưới giếng chỉ là tiếng búa từ lò Đông vọng lại.','Chủ quán chưa biết vách lò đã thông. Người thợ nhỏ tuổi nhất đang gõ búa vào thành giếng.'],
   branches:[
    {path:'Cạy cửa lò Đông',meet:'Gặp lại người giữ lò',
     hit:'Ngươi kê càng xe vào khe cửa. Từng bàn tay phủ bụi than vươn ra nắm lấy tay ngươi.',
     miss:'Đội kéo dây đã đưa người lên từ giếng. Ngươi tháo cửa lò làm cáng đưa họ xuống núi.',
     later:'Người giữ lò chờ ở Bến Sa Vân. Ông dúi vào tay ngươi một viên đan còn ấm trong túi than.'},
    {path:'Thả dây xuống giếng',meet:'Lần theo vỉa đá mới',
     hit:'Sợi dây căng lên. Ngươi kéo đến khi bàn tay cuối cùng bám được vào miệng giếng.',
     miss:'Bên lò đã có người phá cửa. Dây kéo của ngươi vướng vào một vỉa quặng chưa ai thấy.',
     later:'Trên đường rời Thạch Môn, người thợ trẻ đợi sẵn bên giếng. Anh tặng ngươi hai mẩu quặng đầu tiên của vỉa mới.'}
   ]}
 };
 function valid(r){
   const q=r.routeRumor;
   if(q===undefined)return true;
   if(!q||Array.isArray(q)||!Object.hasOwn(tales,r.season)||![0,1].includes(q.truth)||typeof q.asked!=='boolean')return false;
   return q.stage==='open'?q.choice===undefined:['return','done'].includes(q.stage)&&[0,1].includes(q.choice)
 }
 function open(){return s.routeRumor?.stage==='open'&&tales[s.season]}
 function words(){
   const t=open();
   return !t?'':s.origin===t.origin?t.instinct[s.routeRumor.truth]:s.routeRumor.asked?t.answers[s.routeRumor.truth]:t.rumor
 }
 document.addEventListener('click',e=>{if(e.target.closest('[data-pin-rumor]'))RouteStudy.pin()});
 function panel(trip){
   const t=open();
   if(!t||!trip||trip.to!==0)return '';
   const q=s.routeRumor,local=s.origin===t.origin;
   const line=words();
   const ask=local||q.asked?'':btn('routeAsk',t.witness+' · Miễn phí','','askWitness');
   const buttons=t.branches.map((b,i)=>btn('act:'+(10+i),'<b>'+b.path+'</b><small>'+(i?'Chuyến về bến tiếp theo nhận thêm 2 '+(s.season===1?'sen':'quặng'):'Chuyến rời bến tiếp theo nhận thêm 1 linh đan')+'</small>','','detour',!!trip.lock)).join('');
   return '<section class="routeRumor"><h3>'+t.title+'</h3><div class="storyCopy" aria-live="polite">'+Reading.encounter(line)+'</div>'+
    '<p class="tip">'+(trip.lock||'Về Bến Sa Vân · 4 tháng · Tìm đúng nơi được thêm 1 công đức')+'</p>'+ask+'<button data-pin-rumor class="askWitness">'+(s.storyPin?'Bỏ ghim trên địa đồ':'Ghim lời đồn lên địa đồ')+'</button><div class="rumorPaths">'+buttons+'</div></section>'
 }
 function question(trip){
   const t=open();
   if(!t||!trip||trip.to!==0||s.routeRumor.asked||s.origin===t.origin||dlg.open||!alive()||s.battle||s.outcome16||s.victory18||!Desk.is('work'))return;
   s.routeRumor.asked=true;save();render();
   app.querySelector('.routeRumor button:enabled')?.focus({preventScroll:true})
 }
 function adapt(trip,r,choice){
   const q=s.routeRumor,t=tales[s.season],out=trip.to!==0;
   if(choice!==undefined){
     if(out||!open()||![0,1].includes(choice))return null;
     const b=t.branches[choice],hit=choice===q.truth;
     trip.title=b.path;
     trip.story=t.reveal[q.truth]+' '+(hit?b.hit:b.miss)+' '+(choice?'Chuyến sau, hãy trở lại '+Road.at()+' rồi theo đường cũ về bến.':'Có người hẹn gặp ngươi trước chuyến hàng sau ở Bến Sa Vân.');
     trip.note=' · Tìm đúng nơi được thêm 1 công đức · Chỉ chọn một lần';
     if(hit)trip.gain.good=1;
     trip.next={...q,stage:'return',choice}
   }else if(!q&&out){
     trip.next={stage:'open',truth:(s.fairSeed>>>8)&1,asked:false}
   }else if(q?.stage==='return'&&out===(q.choice===0)){
     const b=t.branches[q.choice];
     trip.title=b.meet;
     trip.story=b.later+' '+trip.story+' Trong Du ngoạn, ngươi có thể để lại một kỷ vật ở Bến Sa Vân hoặc '+Free.sites[r.to][0]+'.';
     if(out)trip.gain.pill=1;else trip.gain[r.item]+=2;
     trip.next={...q,stage:'done'}
   }
   return trip
 }
 return {valid,panel,question,adapt,words}
})();

'use strict';
// Stable keys are independent of the numeric IDs worn as titles.
const Milestones=(()=>{
 const entries=[];
 const add=(group,id,title,how,test)=>entries.push({group,id,title,how,test});
 function chapters(first,group,titles){
   titles.forEach((title,i)=>{
     const id=first+i;
     add(group,'story'+id,title,()=> 'Hoàn thành “'+FateHall.title(id)+'”.',
       r=>!!(r.chapters?.['done'+id]||r.chapters?.[id]?.won))
   })
 }
 chapters(259,'Thử trí',['Một nhát chẻ trăng','Lướt sóng qua giang','Vá lại sơn hà','Ngọc nhẹ tựa mây','Giữ lửa bếp tiên','Mực gặp gió','Một tiếng gọi đàn','Đá biết nở hoa','Trong sương có nhạc','Tay không giữa chợ']);
 chapters(269,'Kỳ ngộ',['Lối vào am vắng','Dấu chân có đôi','Tìm mảnh còn thiếu','Thầy thuốc phương xa','Khách qua cửa đá','Tai nghe bốn chợ','Nét bút nối người xưa','Bạn khác đường','Bốn mùa chung bóng','Lời gửi người ở lại']);
 chapters(279,'Sơn hà',['Theo cánh hạc','Mầm xanh trong tro','Bến nước dời nhà','Mười năm nghe rừng','Dưới nghìn lớp cát','Áo sờn đường núi','Vá một dãy non','Đò qua cuối vụ','Đèn nấm đêm mưa','Đường về làng cũ']);
 chapters(289,'Nhân duyên',['Chung bước vào môn','Một lời trước hội','Trò vượt bóng thầy','Mực khô trên ước','Mặt sau tờ lệnh','Một ngày áo vải','Lời hẹn giữa gươm','Trọn phiên trực','Cùng gỡ lời nguyền','Chén đầy bên ghế trống']);
 chapters(319,'Chuyện ba đời',['Năm trang mực mới','Bát sành qua ba đời','Nhặt quân cuối','Tên người vá cầu','Ba năm trong mộng','Đèn bên tóc bạc','Nhớ lại đường về','Người giữ lời chứng','Chuyện dưới chân cầu']);
 function ranks(group,key,values,titles,how,read){
   values.forEach((n,i)=>add(group,key+n,titles[i],()=>how(n),(r,m)=>read(r,m)>=n))
 }
 ranks('Đường tu','realm',[1,2,3,4,5,6],['Bước khỏi phàm trần','Chủ một động thiên','Vén mây tìm đạo','Qua tầng gió lớn','Một niệm vượt non','Chạm cửa trời'],n=>'Đạt đại cảnh giới bậc '+(n+1)+'.',r=>r.level);
 ranks('Thọ nguyên','age',[25,40,60,80,100,150],['Năm tháng đầu đường','Bốn mùa bất hoặc','Một giáp bình an','Tám mươi mùa gặt','Trăm năm còn trẻ','Nhìn ba đời người'],n=>'Sống tới '+n+' tuổi trong một kiếp.',r=>r.age);
 ranks('Giao đấu','win',[1,5,10,25,50,100],['Lần đầu rút kiếm','Năm trận về lành','Mười lần thắng thế','Qua hai lăm cửa ải','Nửa trăm chiến tích','Bách chiến lưu danh'],n=>'Thắng '+n+' trận trong một kiếp.',r=>r.won);
 ranks('Hành trang','coin',[500,1000,2500,5000,10000],['Túi gấm đầu xuân','Nghìn viên trong tay','Rương đầy dưới gác','Phú hộ sơn thành','Vạn thạch quy điền'],n=>'Cùng lúc giữ '+n.toLocaleString('vi-VN')+' linh thạch.',r=>r.coin);
 ranks('Luân hồi','life',[1,3,5,10,25],['Tro tàn nở sen','Ba lần qua bến','Năm kiếp tìm đường','Mười đời ngược gió','Hai lăm lần từ biệt'],n=>'Khép lại '+n+' kiếp.',(r,m)=>m.lives);
 ranks('Đoạn kết','end',[2,4,8,12,16],['Ngã rẽ thứ hai','Bốn phương ly biệt','Tám cửa nhân sinh','Mười hai hồi chuông','Muôn lối về nhà'],n=>'Khám phá '+n+' đoạn kết khác nhau.',(r,m)=>new Set(m.unlocked||m.book.map(x=>x.n)).size);
 ranks('Du ngoạn','map',[2,4,8,12,15],['Dấu giày ngoài ngõ','Khách bốn phương','Địa chí nửa đường','Dặm dài không mỏi','Còn một miền xa'],n=>'Tu tiên tự do · Ghi địa chí cho '+n+' miền trong một kiếp.',r=>r.campaign===3?r.free?.marks?.length:0);
 const ties=[
  ['Hẹn lần sau','Qua bước đầu của một mối duyên.',a=>a.step>=1],
  ['Hai nẻo gặp nhau','Cùng người ấy đi tới bước thứ hai.',a=>a.step>=2],
  ['Song tu kết duyên','Kết đạo lữ.',a=>a.step===4],
  ['Ấm bếp tiên gia','Có đạo lữ với ít nhất 60 tin cậy.',a=>a.step===4&&a.trust>=60],
  ['Một lòng trọn vẹn','Đạt 100 tin cậy với đạo lữ.',a=>a.step===4&&a.trust===100]
 ];
 ties.forEach(([title,how,test],i)=>add('Tình duyên','heart'+i,title,()=>how,r=>!!r.fate?.active&&test(r.fate.active)));
 for(const [key,title,how] of [
   ['delivery','Qua bão giao hàng','Hoàn tất đơn của khách áo tơi.'],
   ['relic','Giữ nét thời gian','Chọn nơi gửi cổ vật.'],
   ['cargo','Chia hàng trên bến','Chia xong lô hàng trên thuyền.'],
   ['sword','Tay rèn linh kiếm','Giao thanh kiếm trong dung sai.'],
   ['fixed','Đọc vết rạn','Sửa một lỗi sau khi nghiên cứu phế liệu.'],
   ['mine','Tin từ lòng đất','Quyết định cách dùng tin mỏ.'],
   ['shift','Lửa chung lò','Chốt một ca chung lò.'],
   ['barter','Thuận lời thuận giá','Đổi món theo công dụng.']
 ])add('Phường thợ','guild-'+key,title,()=>how,r=>key==='fixed'?!!r.workshop?.fixed?.length:!!r.workshop?.[key]);
 const ids=new Set(entries.map(e=>e.id));
 function valid(m){
   const a=m.milestones;
   return a===undefined||Array.isArray(a)&&a.length<=ids.size&&new Set(a).size===a.length&&a.every(id=>ids.has(id))
 }
 function claim(m,r){
   const got=new Set(m.milestones);
   for(const e of entries)if(!got.has(e.id)&&e.test(r,m))(m.milestones??=[]).push(e.id)
 }
 function hall(m){
   const got=new Set(m.milestones);
   const groups=new Map();
   for(const e of entries){
     if(!groups.has(e.group))groups.set(e.group,[]);
     groups.get(e.group).push(e)
   }
   return '<section class="milestones"><h3>Thành tựu · '+got.size+'/'+entries.length+'</h3><p>Mở từng nhóm để xem các mốc đã đạt qua các kiếp.</p>'+
    [...groups].map(([group,list])=>'<details><summary>'+group+' · '+list.filter(e=>got.has(e.id)).length+'/'+list.length+'</summary><div class="shopGrid">'+
       list.map(e=>'<div class="bTile '+(got.has(e.id)?'':'bLocked')+'"><b>'+esc(e.title)+'</b><small>'+esc(e.how())+'</small><strong>'+(got.has(e.id)?'✓ Đã đạt':'Chưa đạt')+'</strong></div>').join('')+'</div></details>').join('')+'</section>'
 }
 return {valid,claim,hall,entries}
})();

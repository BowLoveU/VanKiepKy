'use strict';
// Local jobs share one river, but each errand has its own return conditions.
const RiverJobs=(()=>{
 const apprentice=x=>x===undefined||!!x&&sane(x.skill,3)&&typeof x.broken==='boolean';
 function valid(m){
   if(!m.book.every(x=>apprentice(x.apprentice)))return false;
   const r=m.run,q=r?.river;
   if(q===undefined)return true;
   if(!q||Array.isArray(q)||typeof q!=='object'||r.campaign!==3||!apprentice(q.heir))return false;
   const limits={water:4,cargo:4,recipes:4,skills:8,promise:6,scent:3,reunion:3,flood:2005,due:2005};
   return Object.entries(limits).every(([k,n])=>q[k]===undefined||sane(q[k],n))&&
     ['sent','cure','missed'].every(k=>q[k]===undefined||typeof q[k]==='boolean')&&
     (q.cargo!==1||!!q.flood)&&(q.promise!==1||!!q.due)
 }
 function annual(){
   const q=s.river;
   if(q?.promise===1&&s.age>=q.due&&!q.missed){
     q.missed=true;
     s.log[0].body+=' · Lỡ hẹn với cô hàng trà. Còn nợ 30 linh thạch ở Sa Vân'+reputationText(-3);
     changeReputation(-3)
   }
 }
 const market=()=>!Free.active()||Road.here()!==0||!s.river?.water?'':['','Đầm sen nhận người hái','Thuyền thuốc cần người chèo','Hai xóm cùng mở chợ'][s.river.water];
 const names=['Một dòng nước, hai làng','Con đường dưới đáy hồ','Một lò, hai phương thuốc','Phiên chợ bán lời hứa','Linh thú nhận mùi','Người nối nghề','Đổi nghề ở bến'];
 const trades=['hái sen','chèo đò','bốc thuốc'];
 const ways=['tán thuốc','cô đan'];
 const former=()=>Journeys.previous()?.apprentice;
 function manual(){
   const notes=ways.filter((_,i)=>s.river?.recipes&(1<<i));
   return notes.length?'<p>Đan điển · Y quán Sa Vân · '+notes.join(' và ')+'.</p>':''
 }
 function work(q){
   const jobs=[];
   function job(text,status=''){
     const choices=[];
     jobs.push({title:names[jobs.length],text,status,choices});
     return (label,story,effect,next={},opts={})=>choices.push({label,story,effect,next,...opts})
   }
   const bank=q.water,open=bank===3,here=Road.here(),age=s.age;
   const water=job(!bank?'Đập vỡ giữa vụ sen. Một cánh phai còn nguyên. Ngươi kéo về bên nào, bên ấy có nước.':
     open?'Hai xóm nối nhau bằng một con kênh. Sớm có người hái sen, chiều có thuyền chở thuốc.':
     bank===1?'Đầm trên nở kín sen. Dưới bến, người làng đang khiêng từng hòm thuốc qua bãi cạn.':'Thuyền thuốc đã cập bến. Trên đồng khô nứt, người ta nhặt từng củ sen còn sót.',
     ['Chia nguồn nước','Đầm sen có việc','Bến thuốc có việc','Kênh đã thông'][bank||0]);
   if(!bank){
     water('Dẫn nước lên đầm','Đến vụ sau, người làng mang một giỏ giống tới gửi.',{herb:2},{water:1});
     water('Khơi luồng xuống bến','Thuyền y quán về kịp trước khi chợ tan.',{pill:1},{water:2})
   }else{
     if(bank!==2)water('Hái sen thuê','Ngươi buộc lá sen thành từng bó. Học việc A Tảo xách giỏ theo sau.',{herb:3+gatheringBonus(),coin:realmPay(24)},{skills:(q.skills||0)|1});
     if(bank!==1)water('Chèo đò chở thuốc','Ngươi cắm sào đưa thuyền vào lạch. A Tảo đã thuộc khúc quanh.',{pill:1,coin:realmPay(22)},{skills:(q.skills||0)|2});
     if(!open)water('Cùng xóm thiếu nước đào kênh','Quặng đổi được lưỡi cuốc. Người hai bờ gặp nhau giữa dòng.',{ore:-2},{water:3},{rep:4})
   }
   const ebb=age%4<2,late=q.cargo===1&&age>=q.flood;
   const lake=job(q.cargo===2?'Hàng đã gửi ở quán trên đèo. Hãy ghé chợ lấy hàng rồi xuống Thạch Môn.':
     q.cargo===3?'Hàng đã ký gửi ở Thạch Môn. Người giữ kho trao nửa thẻ tre để ngươi về lĩnh tiền tại Bến Sa Vân.':
     q.cargo===1?(late?'Nước ngập chân tháp. Gửi hàng ở Thạch Môn để giữ lấy tiền công.':'Chủ lò đá đợi ở Thạch Môn. Giao trước năm '+q.flood+' tuổi để nhận đủ công.'):
     ebb?'Tháp đá nhô lên. Lối tắt sẽ ngập năm '+(age+2-age%4)+' tuổi. Qua hồ nhanh, vòng núi lâu hơn nhưng ghé được chợ.':'Nước phủ kín mặt tháp. Đến năm '+(age+4-age%4)+' tuổi mới lại đi tắt được. Đường núi vẫn thông.',
     ['Chở 2 sen','Giao ở Thạch Môn','Hàng trên đèo','Về nhận tiền'][q.cargo||0]);
   if(!q.cargo){
     if(ebb)lake('Qua lòng hồ → Thạch Môn','Ngươi đẩy xe qua những rãnh đá khô. Trên bến đã có người đón.',{herb:-2},{cargo:1,flood:age+2-age%4},{to:1});
     lake('Vòng núi · gửi hàng lên đèo','Ngươi đổi hai bó sen lấy vận đơn. Năm tới lấy hàng ở quán trên đèo.',{herb:-2},{cargo:2})
   }else if(q.cargo===2)lake('Ghé chợ rồi xuống Thạch Môn','Chủ quán biếu ít quặng. Đoàn xe đến nơi trước giờ đóng cổng.',{ore:2},{cargo:1,flood:age+3},{to:1});
   else if(q.cargo===1){
     if(!late)lake('Giao hàng rồi về Sa Vân','Hai bó sen đủ cân. Chủ lò trả tiền ngay trên xe về.',{coin:realmPay(100)},{cargo:0},{at:1,to:0});
     lake('Ký gửi rồi về đường núi','Ngươi giữ thẻ tre qua đèo. Đến bến, hãy trình thẻ lĩnh tiền.',{},{cargo:3},{at:1,to:0})
   }else lake('Trình thẻ lĩnh công','Hai nửa thẻ vừa khít. Người giữ kho đã trừ phí trông hàng.',{coin:realmPay(76)},{cargo:0});
   const fee=q.recipes?{herb:-2}:{};
   const brew=job((q.recipes?'Hai đóa sen cho một mẻ. ':'Y quán tặng sen cho mẻ đầu. ')+(q.scent===2?'Lá độc đã có thuốc giải. ':'')+'Ngọn lửa xanh vừa liếm miệng lò. Nhấc xuống thì đủ chia cho cả xóm, đun tiếp chỉ còn một viên.',q.recipes?'Đã ghi '+ways.filter((_,i)=>q.recipes&(1<<i)).length+'/2 phương':'Thử lò miễn phí');
   const recipes=i=>({recipes:(q.recipes||0)|i,skills:(q.skills||0)|4});
   brew('Nhấc lò chia thuốc','Bát thuốc đi từ nhà này sang nhà khác. A Tảo chép cách tán thuốc vào Đan điển.',{...fee,coin:realmPay(24)},recipes(1),{rep:q.scent===2&&!q.cure?5:2});
   if(q.scent===2&&!q.cure)jobs[2].choices[0].next.cure=true;
   brew('Cô thành Hồi xuân đan','Giọt cuối cùng se thành viên đan. A Tảo chép lại giờ tắt lửa.',fee,recipes(2),{ware:4});
   const overdue=q.promise===1&&age>=q.due;
   const trade=job(!q.promise?'Cô bán trà cần người đưa cha qua đèo. Mua túi dược tán giá 40 linh thạch, hoặc trả trước 10 linh thạch và hứa hộ tống.':
     q.promise===1?(overdue?'Đèo đã đóng. Còn nợ 30 linh thạch. Hãy trả để nối lại việc mua bán.':'Đưa ông qua đèo trước năm '+q.due+' tuổi. Trễ hẹn phải trả 30 linh thạch và giảm thanh danh.'):
     q.promise===4?'Cô hàng đã dọn quầy. Một vệt trà còn in trên gỗ.':'Nhà bán trà nhận ra ngươi từ xa. Một ấm mới vừa đặt lên bếp.',
     ['Túi dược tán',overdue?'Nợ 30 linh thạch':'Còn '+(q.due-age)+' năm','Đã thanh toán','Đã giữ lời','Đã từ chối','Đã trả nợ'][q.promise||0]);
   if(!q.promise){
     trade('Trả đủ tiền','Cô hàng gói thuốc bằng lá khô và trả lại ngươi túi vải.',{coin:-40},{promise:2},{ware:2});
     trade('Hứa hộ tống · hạn 2 năm','Nhận túi thuốc, ngươi hẹn trở lại vào năm tới. Còn một năm để khởi hành.',{coin:-10},{promise:1,due:age+2},{ware:2});
     trade('Nhường cho người sau','Người khách đi sau nhận lời đưa ông cụ về nhà.',{},{promise:4},{instant:true})
   }else if(q.promise===1){
     if(overdue)trade('Trả phần còn thiếu','Cô hàng xóa nợ. A Tảo vẫn nhớ lần lỡ hẹn.',{coin:-30},{promise:5},{instant:true});
     else trade('Đưa ông qua đèo','Ông cụ kể chuyện những lần lạc đường. A Tảo lặng lẽ đỡ lấy tay ông.',{xp:30},{promise:3},{rep:3})
   }else if(q.promise!==4)trade('Mua trà sen sớm','Cô hàng giữ riêng một gói trà đầu mùa.',{coin:-12},{},{ware:0});
   const pet=s.pack.worn[5],hasPet=Gear.isPet(pet);
   const search=job(q.scent?(q.sent?'Đội tìm kiếm đã trở về. Những người sốt đều qua cơn.':q.scent===1?'Đã tìm thấy cậu bé. Vẫn còn lá lạ trong tay áo.':'Đã nhận ra lá độc. Vẫn chưa thấy người đi hái thuốc.'):'Người hái thuốc mất tích. Trên cành gai còn vạt áo và mấy lá dính nhựa. '+(hasPet?Gear.items[pet][0]+' chỉ theo được một mùi.':'Có thể trang bị linh thú hoặc đi cùng đội tìm kiếm.'),q.sent?'Đã đoàn tụ':q.scent?'Giao dấu còn lại':'Tìm người hái thuốc');
   if(!q.scent){
     if(hasPet){
       search('Cho thú ngửi vạt áo','Dưới bụi gai, cậu bé ôm chiếc giỏ trống, chân sưng đỏ.',{pill:1},{scent:1});
       search('Cho thú ngửi lá','Dưới đám rễ có những chiếc lá gây sốt. Y quán cần một mẻ thuốc tán.',{herb:2+gatheringBonus()},{scent:2})
     }
     search('Đi cùng đội tìm kiếm','Cả đội lần theo dấu giày rồi vớt được giỏ lá độc dưới suối.',{xp:28},{scent:1,sent:true},{rep:2})
   }else if(!q.sent)search(q.scent===1?'Giao lá lạ cho đội':'Giao vạt áo cho đội','Lần theo dấu còn lại, cả đội đưa được người về và tìm ra căn nguyên cơn sốt.',{xp:26},{sent:true},{rep:2});
   const old=former(),pupil=job(old&&!q.reunion?'Trên biển hiệu là nét chữ kiếp trước. A Tảo làm nghề '+trades[old.skill]+'. '+(old.broken?'Cậu luôn đòi tiền cọc trước, sợ người ta thất hứa như thầy.':'Cậu trao hàng trước và nhận tiền sau, như người thầy từng dạy.'):
     q.heir?'A Tảo đã học được nghề '+trades[q.heir.skill]+'. Kiếp tới, hãy quay lại bến.':'Từ 40 tuổi, ngươi có thể dạy A Tảo một nghề từng làm ở hai làng hoặc y quán. Cậu vẫn nhớ cách ngươi đối xử với cô hàng trà.',old&&!q.reunion?'Gặp trò kiếp trước':q.heir?'Đã truyền nghề':'Truyền nghề từ 40 tuổi');
   if(old&&!q.reunion){
     pupil('Xin học lại nghề','A Tảo trao lại cuốn sổ ghi bằng nét chữ của ngươi.',{xp:60,coin:old.broken?-10:0},{reunion:1,skills:(q.skills||0)|(1<<old.skill)});
     pupil('Thi làm cùng một đơn','Hai người chia đôi chỗ làm. Khách chọn cách làm của ngươi, rồi đặt đơn tiếp theo cho cả hai.',{herb:-2,coin:realmPay(66)},{reunion:2})
   }else if(!q.heir)trades.forEach((t,i)=>{
     if(q.skills&(1<<i))pupil('Dạy A Tảo '+t,'A Tảo gập sổ, xin phép mở hiệu riêng. Hẹn gặp lại ở kiếp sau.',{xp:30},{heir:{skill:i,broken:overdue||q.promise===5}},{lock:age<40?'Cần 40 tuổi':''})
   });
   const careers=Free.jobs(),current=careers[s.job][0];
   const change=job('Ông lái đò đặt sáu tấm thẻ nghề lên bàn. “Cất thẻ '+current+' đi, theo người ta học một năm rồi hãy nhận việc mới.” Quyền lợi nghề cũ dừng khi đổi. Công lực đầu kiếp vẫn giữ nguyên.',current+' · Bến Sa Vân · 1 năm');
   careers.forEach(([name,description],i)=>{
     const benefit=i===3?'Thắng thú giữ vùng nhận 2 sen và 2 quặng. Không cộng lại công lực đầu kiếp.':description;
     change('Học nghề '+name,'Sau một năm theo thầy, ngươi thay thẻ '+current+' bằng thẻ '+name+'.',{}, {},
       {career:i,benefit,lock:i===s.job?'Nghề hiện tại':''})
   });
   return jobs
 }
 return {work,manual,valid,annual,market}
})();

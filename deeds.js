'use strict';
// Offer one scene per year without advancing the encounter deck or touching the save format.
const Deeds=(()=>{
 const scenes={
   train:[
    ['Mạch khí ngược dòng','Một thiếu niên tập thở ngược khẩu quyết. Linh khí thoát khỏi huyệt đạo, tụ thành một vệt sáng ngay bên tay ngươi.',
     ['Dẫn khí về giúp cậu','Ngươi gõ ba nhịp lên cổ tay cậu. Đến nhịp thứ tư, cậu tự bắt được hơi thở của mình. Hôm sau ngoài sân đã có thêm một người gõ nhịp cho bạn học.'],
     ['Hút luồng khí về mình','Ngươi thu hết vệt sáng vào đan điền. Thiếu niên phải tập thở lại từ đầu. Người đứng canh sân kể lại chuyện ấy cho từng người đến sau.']],
    ['Chỗ ngồi bên linh tuyền','Suối vừa cạn một nửa. Hai người đến sau trải chiếu trên nền sỏi lạnh, chờ ngươi mở mắt.',
     ['Chia phiên ngồi tĩnh tu','Ngươi lấy ba viên sỏi làm mốc đổi phiên. Đến lượt cuối, một người chỉ cho ngươi cách nghe tiếng nước qua lòng bàn chân.'],
     ['Dựng trận chiếm nguồn','Ngươi dồn hơi suối về dưới chiếu mình. Khi ngươi thu trận, hai tấm chiếu kia đã cuộn lại. Trên bờ còn nguyên vết sỏi in trên đầu gối.']],
    ['Khẩu quyết khắc sai','Một nét khắc nhầm trên bia dẫn người mới tập vào đường cụt. Người giữ bia treo thưởng cho ai tìm ra cách sửa.',
     ['Sửa bia cho mọi người','Ngươi chấm mực vào nét thừa. Đám học trò truyền tay nhau chép lại, mỗi người đọc một câu cho đến khi ngươi thuộc cả bài.'],
     ['Giấu lời giải để độc tu','Ngươi chép bản đúng vào tay áo rồi bảo bia đã mòn, khó lòng đọc được. Mấy tháng sau, một người bạn học nhận ra thế tay ngươi vẫn giấu.']]
   ],
   work:[
    ['Chuyến đò cuối bến','Đò chỉ còn một chỗ. Bà cụ ôm giỏ thuốc đã trả tiền từ sớm, còn người khách áo gấm sẵn lòng trả gấp đôi.',
     ['Giữ chỗ cho bà cụ','Bà cụ cất tấm vé đã nhàu. Khi đò cập bến, bà lấy từ giỏ thuốc ra một viên linh đan, đặt vào tay ngươi.'],
     ['Bán lại chỗ cho khách','Khách áo gấm dúi thêm tiền vào tay ngươi. Bà cụ ngồi bó gối trên bờ. Đến hôm sau, cả bến đã biết chuyện một chỗ đò bán hai lần.']],
    ['Cân thuốc đầu mùa','Mưa đêm làm ướt cả kho dược liệu. Chủ hiệu bảo ngươi cứ cân khi thuốc còn đẫm nước rồi chia tiền dư.',
     ['Phơi khô rồi mới cân','Ngươi hong thuốc đến khi cân đứng kim. Người mua trở lại nhờ ngươi chọn giống, tiện tay để dành một viên linh đan làm quà.'],
     ['Cân cả nước lấy lời','Tiền chia đôi đúng hẹn. Đến khi thuốc khô, từng nhà đem cân lại. Người ta bắt đầu nhắc nhau tránh chiếc cân của ngươi.']],
    ['Tiền công dưới mái hiên','Một phu khuân vác bỏ quên túi tiền. Trên dây buộc còn thắt nút riêng của đội thợ.',
     ['Tìm người trả lại tiền','Ngươi lần theo nút dây tới lán cuối. Đám thợ mời ngươi ăn cơm, lúc ra về còn gói cho một viên linh đan.'],
     ['Giấu tiền vào tay áo','Ngươi nhận công hai lần. Đến buổi lĩnh tiền tháng sau, đám thợ bắt từng người mở tay áo ngay trước cổng.']]
   ]
 };
 function scene(tab){
   return scenes[tab][(s.age+Math.floor(Calendar22.current()/2))%scenes[tab].length]
 }
 function choice(tab,i){
   const [title,story]=scene(tab)[i+2],training=tab==='train';
   const delta=(i?-1:1)*(training?3:2);
   const reward=training
     ?(i?{xp:54}:{xp:26,hp:Math.min(10,s.max-s.hp)})
     :(i?{coin:realmPay(56)}:{coin:realmPay(28),pill:1});
   return {title,story,delta,reward,summary:gains(reward)+reputationText(delta)}
 }
 function panel(tab){
   const [name,story]=scene(tab);
   return `<div data-reading-frame="deeds-${tab}-${s.age}"><details class="deeds">
     <summary>${name} <small>Thanh danh · 2 tháng</small></summary>
     <p>${story}</p><small>${Admission.status()}</small><div>${[0,1].map(i=>{
       const a=choice(tab,i);
       return btn('deed:'+i,'<b>'+a.title+'</b><small>'+a.summary+'</small>')
     }).join('')}</div></details></div>`
 }
 function choose(tab,i,ask){
   if(!Object.hasOwn(scenes,tab)||![0,1].includes(i)||dlg.open)return;
   const player=s,age=s.age;
   const ready=()=>player===s&&age===s.age&&Desk.is(tab)&&alive()&&!s.battle&&!s.victory18&&!s.outcome16&&!Road.compulsory();
   if(!ready())return;
   const a=choice(tab,i);
   ask(a.title+'?',scene(tab)[1]+' '+a.summary+'.','Xác nhận · 2 tháng',()=>{
     if(!ready())return;
     const change=reputationText(a.delta);
     changeReputation(a.delta);
     Life.year(a.title,a.story+change+' · '+Admission.status()+'.',a.reward,Calendar22.cost.good);
     Desk.refresh(true)
   },null,Calendar22.cost.good)
 }
 return {panel,choose}
})();

const Voices=(()=>{
 const guides=[
 ['Chủ đò Lâm','Lên bờ nào. Cứ đếm đủ chín đèn là tới chợ. Về mà chỉ đếm được tám thì gọi Lâm này nhé. Có cái đèn hay bị mái quán che, khách lạ toàn đi quá bến.'],
 ['Người giữ rừng','Trúc gõ lách cách kia kìa. Gió đầm đấy. Cứ ngồi ăn hết nắm cơm đã, đợi trúc im rồi hẵng bơi thuyền hái sen.'],
 ['Lão thợ lò','Thêm thanh củi đi chú em. Hồi ta kẹt trên đèo, trong lò cũng có đúng một thanh ai bỏ lại. Nhờ thế giờ còn ngồi đây sai được chú.'],
 ['Người giữ đăng','Thấy phố sáng dưới đầm thì ngậm miệng, đừng gọi ai. Có lần ta gọi đùa, cả phố quay ra. Đêm ấy ta phải chong đèn đến sáng.']
 ];
 const chants=[
  'Đây là chìa cống. Ngoài kia một người có giấy, một người có đứa con đang sốt. Đò còn một chỗ. Con cứ nghĩ cho kỹ rồi hãy nhận chìa.',
  'Luống bên trái để con học thuốc. Luống bên phải dành cho người đến xin. Hôm nào chỉ còn một gàu nước, nhớ gọi ta ra cùng tưới.',
  'Sờ vết bỏng này xem. Hồi mới nhập môn ta cuống quá, mở lò bằng tay trần. Ba hồi chuông giữa tuyết là có người cầu cứu. Dậy ngay, nhớ đem găng.',
  'Có khách trễ mười năm. Sang năm thứ mười một ta đọc đến tên, dưới đò có tiếng thưa. Con có chịu nhận phiên gác dài như thế không?'
 ];
 const folk=[
  'Đưa cổ tay đây. Ta hỏi chuyện bến chợ để ngươi bớt hồi hộp thôi. Mạch chạy nhanh thế này thì đếm đến mai mất.',
  'Khoan giẫm lên giấy. Đường vòng ta vừa đo ngắn hơn đường thẳng đấy. Đường thẳng phải đợi đò.',
  'Hát ta nghe câu đầu thôi. Ừ, quê ngươi ngân chữ ấy dài hơn bên này hẳn một phách.',
  'Cắn thử hạt này. Cứng chứ? Ta để dành làm giống. Hạt ngon thì mời ngươi ở lại ăn cơm.',
  'Đừng bịt tai. Tựa lưng vào đá đi. Thấy rung ở đâu thì lấy than đánh dấu hộ ta.',
  'Buộc lại quai giày. Trên đèo ta cho phép kêu mệt, cấm nói sắp tới rồi. Nghe thế người ta hay cố quá sức.',
  'Chờ ta gõ mõ cái đã. Tiếng vọng về hai bên mới là giữa luồng. Ông khách ngồi im hộ, ta nghe cả tiếng răng ông run đây.',
  'Tỉnh rồi à? Kể từ đoạn còn nhớ. Chỗ nào quên ta để trắng, đừng cố bịa cho ta vui.'
 ];
 const memories=[
  ['Chủ nợ đến xem sổ. Ta chỉ cho hắn thấy hắn còn thiếu tiền thuốc. Chạy nhanh lắm, chân khỏi thật rồi.','Bà cuối ngõ vẽ thêm con gà lên tủ. Bà bảo có hôm mây dày, biết đâu mà tìm mặt trời.'],
  ['Ba làng in hết ván, tiền công đo đường đủ mua đôi giày. Ngươi nhìn đế đi, lại sắp thủng.','Chủ bến đem bản mới mua ra khoe. Bọn nhỏ đã chép xong từ trưa, còn sửa cho ông ấy hai lối rẽ.'],
  ['Đọc tên bà xong, ta nghe hàng đầu hát bè. Hóa ra bà còn dạy khúc ấy cho cả xóm.','Hai họ chịu ngồi cùng chiếu nghe lại rồi. Vẫn cãi nhau, nhưng chỉ còn cãi ở chữ ngân.'],
  ['Giống xóm trên chịu úng nhất. Ta giữ riêng một bao, trả họ cả vốn lẫn mùa.','Vụ bỏ trắng ấy xót thật. Sáng nay nhà cuối cùng đến lĩnh giống, ta mới nuốt trôi bát cơm.'],
  ['Hai chuông chênh nhau vừa đủ. Thằng bé nhà phu than nghe qua vách cũng biết khi nào phải chạy.','Có người đem giấy đến rập tên cha. Ta mài cạnh bia cho tròn rồi, bọn trẻ hay áp má vào đấy.'],
  ['Bọn gùi hàng gác đèo nghiêm lắm. Hôm qua chính ta đến trễ cũng phải ngủ ngoài trạm.','Lối khuất gió đi êm. Đến cái gùi thứ ba là ta bắt hạ xuống cân lại, chớ có nhét đá vào đấy.'],
  ['Sàn lên theo nước, bà cụ bán rau khỏi leo thang. Sáng nay bà biếu ta cả bó rau thơm.','Chuyến ghép đầu cãi nhau chuyện tiền. May còn sổ riêng. Chuyến sau họ rủ nhau nấu cơm chung rồi.'],
  ['Người kể sửa bản công khai lần thứ tư. Lần này chỉ thêm một chữ “nhà”. Ta thấy đáng công chép lại.','Có người xin lấy lại giấc mộng. Ta mở hòm, quay đi. Lúc quay lại chỉ còn chìa khóa trên bàn.']
 ];
 const work=[
  'Hàng kinh thành tính từng cân, tiền chờ cống tính từng ngày. Nhớ hỏi giờ mở nước trước khi chốt giá.',
  'Trà ngon nhất dễ ám mùi nhất. Ai buộc nó cạnh sọt cá thì tối nay tự uống cả ấm.',
  'Quặng nặng lúc lên đèo. Xuống đèo còn nặng hơn, cứ thử ghìm xe một dốc là biết.',
  'Giấy bọc hai lượt dầu. Sương đầm mà ngấm vào thì thư tình với hóa đơn dính làm một, khó ăn nói lắm.'
 ];
 function line(tab,sub){
  const z=s.land;
  if(tab==='guild'){
   const g=s.w.guild;
   if(g.view==='charter')return ['Trưởng lão tiếp dẫn',chants[g.target]];
   if(g.view==='trial')return ['Trưởng lão khảo hạch','Ta nhớ mặt con hồi đứng ngoài cổng. Hôm nay đến lượt con mở sổ công trạng. Lật chậm thôi, hội đồng còn muốn nghe chuyện con làm lúc chẳng có ai ghi sổ.'];
   if(g.view==='council'||g.view==='envoy')return ['Sứ giả các phái','Hôm qua người bên kia bàn còn chặn xe ta. Hôm nay họ mang ấn đến. Ngươi xem kỹ ai giữ đường rồi hãy hứa, phu xe sẽ phải đi theo lời ấy.'];
   if(g.view==='leave')return ['Người giữ sổ','Lệnh bài ta cất hộ. Công cũ vẫn còn người nhắc, nhưng ngày trở lại phải đi từ ngoại môn. Cho ngươi đọc lại một lượt rồi ta khép sổ.'];
   if(g.rank)return ['Chấp sự trực đường',['','Tên đã vào sổ. Theo sư huynh đi nhận việc hay vào thư phòng học nghề đều được. Lúc khảo hạch ta hỏi cả hai đấy.','Nội môn được thay thầy nhận việc khó. Trước khi lên đường nhớ qua nghị đường, kẻo vừa hứa giao hàng thì đường bị khóa.','Tin chọn người kế nhiệm đến tận bốn châu rồi. Đi gặp người từng chung hoạn nạn đi. Phiếu trong tay họ quyết định ai nhận ấn.','Bẩm chưởng môn, bên trái xin dựng công trình cho dân. Bên phải xin tranh quyền ở châu bên. Người đưa cả hai thư vẫn đang đợi ngoài sân.'][g.rank]];
   return ['Lão quản sự','Giấy còn trắng, đừng vội chấm son. Hôm nay cả bốn phái nhận người. Cứ đi nghe từng nhà giao việc gì, dâng lễ rồi ta mới ghi tên.']
  }
  if(tab==='folk'){
   const j=s.w.folk.view;
   if(j>=0){
     const p=s.w.folk.people[j],f=s.w.folk;
     const text=p.story?memories[j][p.story-1]:folk[j];
     return [Folk.name(j)+(f.partner===j?' · Đạo lữ':p.bond>=65?' · Tri kỷ':''),text]
   }
   return j===-2?['Người viết gia phả','Gia phả còn dư mấy trang. Để tên ai cạnh tên ngươi thì nhớ hỏi chính người ấy muốn viết gì.']:['Bà chủ quán trà','Ngồi xuống, trà vừa rót. Hỏi thăm ai cứ bảo ta. Người ở xa thì viết thư, ta gửi nhờ khách quen mang hộ.'];
  }
  if(tab==='market'){
   const time=Bazaar.town().next-s.age;
   return ['Chủ tiệm Từ',sub==='sell'?'Cứ đặt lên cân. Ta trả ngay, nhưng kho chật, mỗi năm chỉ nhận hai lô của ngươi. Còn chuyến xa thì chừa thuốc lại đấy.':sub==='buy'?'Phải đợi thêm '+time+' năm nữa đoàn hàng mới về. Hết lượt này thì chịu, dưới gầm quầy cũng hết. Xem kỹ giá với công dụng rồi hãy trả tiền.':'Vật liệu ngươi đem, công thợ ta tính sẵn vào giá rồi. Nhận đồ nhớ mở hành trang xem ngay tại quầy, có gì còn gọi thợ ra sửa.']
  }
  if(tab==='train')return ['Sư phụ bên suối',s.xp>=Stage27.need()?'Khí tụ đủ rồi. Con nghe thác đổ thành từng giọt chứ? Thử phá cảnh được đấy. Xem lại sinh lực trước, đang yếu mà cố thì tổn thương kinh mạch.':'Hồi bằng tuổi con, ta ngồi đếm hơi thở đến quên cả thở. Nào, ngồi đây. Cứ nghe thác chảy, trăng lên ta gọi.'];
  if(tab==='work'&&wMode()&&s.w.cargo){
    const {left,to}=s.w.cargo,d=Math.abs(to-z);
    return ['Trưởng đoàn buôn',d?'Khách đợi ở '+wTitles[to]+'. Hạn còn '+left+' năm, đi đường mất '+d+' năm. '+(left<=d?'Ta e trễ rồi. Chuyến sau chừa cả thời gian xuống hàng nhé.':'Liệu việc dọc đường mà nhận. Ta đã hứa với nhà ngươi chuyến này mang đủ tiền công về.'):'Cờ khách kia rồi. Tới vùng mới được nửa việc. Vào kho giao hàng lấy biên nhận đi, ta giữ cơm nóng cho.']
   }
   if(tab==='work')return ['Trưởng đoàn buôn',wMode()?work[z]:'Hồi trẻ ta tính lãi giỏi lắm. Đến lúc về, con đã cao quá vai mới biết mình quên tính năm. Có hẹn với ai thì nhớ liệu trước.'];
  if(tab==='journal')return ['Người chép sử','Ta đóng sổ ngược. Mở ra là thấy ngay chuyện hôm nay. Lật thêm vài tờ, ngươi sẽ biết đã hứa với ai điều gì.'];
  if(tab==='node')return ['Lão địa sư','Áp tai xuống đất. Chỗ mạch đứt nghe như gàu va đáy giếng. Rủ người cùng vá hay tự đi gặp kẻ canh mạch, tùy ngươi.'];
  if(tab==='map')return ['Người dẫn đường','Một chặng hết một năm. Xem ngày tới nơi rồi hãy chất hàng. Dọc đường gặp việc cần ngươi quyết, ta ghé trạm gần nhất.'];
  if(tab==='roam'&&wMode())return guides[z];
  if(tab==='roam'&&seaMode())return [isles[z][1],letters[z][Math.min(2,Math.floor(s.sea.friends[z]/3))]+' Gió trở rồi. Trước khi nhổ neo, đếm lại xem còn mấy mùa nước nữa là tới đại triều.'];
  if(tab==='roam')return ['Người lữ khách','Vết chân đi xuống thì nhiều, đi lên chỉ có một hàng. Ngươi cứ xem cho kỹ. Ta còn ngồi đây vá lưới, quay lại cứ gọi.'];
  return null;
 }
 return {line}
})();

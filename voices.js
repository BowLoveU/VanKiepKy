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
   if(g.rank)return ['Chấp sự trực đường',['','Tên đã vào sổ. Theo sư huynh đi nhận việc hay vào thư phòng học nghề đều được. Đến kỳ khảo hạch, ta sẽ hỏi cả hai việc đấy.','Nội môn được thay thầy nhận việc khó. Trước khi lên đường nhớ ghé nơi bàn việc, kẻo vừa hứa giao hàng thì đường bị khóa.','Tin chọn người kế nhiệm đến tận bốn châu rồi. Đi gặp người từng chung hoạn nạn đi. Phiếu trong tay họ quyết định ai nhận ấn.','Bẩm chưởng môn, bên trái xin dựng công trình cho dân. Bên phải xin tranh quyền ở châu bên. Người mang hai lá thư vẫn đang đợi ngoài sân.'][g.rank]];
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
  if(tab==='train')return ['Sư phụ bên suối',s.xp>=Stage27.need()?'Khí tụ đủ rồi. Con nghe thác đổ thành từng giọt chứ? Con có thể thử đột phá rồi đấy. Xem lại sinh lực trước đã. Đang yếu mà cố thì dễ tổn thương kinh mạch.':'Hồi bằng tuổi con, ta ngồi đếm hơi thở đến quên cả thở. Nào, ngồi đây. Cứ nghe thác chảy, trăng lên ta gọi.'];
  if(tab==='work'&&wMode()&&s.w.cargo){
    const {left,to}=s.w.cargo,d=Math.abs(to-z);
    return ['Trưởng đoàn buôn',d?'Khách đợi ở '+wTitles[to]+'. Hạn còn '+left+' năm, đi đường mất '+d+' năm. '+(left<=d?'Ta e trễ rồi. Chuyến sau chừa cả thời gian xuống hàng nhé.':'Nhớ chừa thời gian lo việc dọc đường. Ta đã hứa với nhà ngươi chuyến này mang đủ tiền công về.'):'Cờ của khách kia rồi. Tới nơi mới xong nửa việc thôi. Mau vào kho giao hàng rồi lấy giấy nhận, ta giữ cơm nóng cho.']
   }
   if(tab==='work')return ['Trưởng đoàn buôn',wMode()?work[z]:'Hồi trẻ ta tính lãi giỏi lắm. Đến lúc về, con đã cao quá vai mới biết mình quên tính năm. Có hẹn với ai thì nhớ liệu trước.'];
  if(tab==='journal')return ['Người chép sử','Ta đóng sổ ngược. Mở ra là thấy ngay chuyện hôm nay. Lật thêm vài tờ, ngươi sẽ biết đã hứa với ai điều gì.'];
  if(tab==='node')return ['Lão địa sư','Áp tai xuống đất. Chỗ mạch đứt nghe như gàu va đáy giếng. Rủ người cùng vá hay tự đi gặp kẻ canh mạch, tùy ngươi.'];
  if(tab==='map')return ['Người dẫn đường','Một chặng hết một năm. Xem ngày tới nơi rồi hãy chất hàng. Nếu dọc đường có việc cần ngươi quyết định, ta sẽ ghé trạm gần nhất.'];
  if(tab==='roam'&&wMode())return guides[z];
  if(tab==='roam'&&seaMode())return [isles[z][1],letters[z][Math.min(2,Math.floor(s.sea.friends[z]/3))]+' Gió trở rồi. Trước khi nhổ neo, đếm lại xem còn mấy mùa nước nữa là tới đại triều.'];
  if(tab==='roam')return ['Người lữ khách','Vết chân đi xuống thì nhiều, đi lên chỉ có một hàng. Ngươi cứ xem cho kỹ. Ta còn ngồi đây vá lưới, quay lại cứ gọi.'];
  return null;
 }
 return {line}
})();

const FerryTale={
 intro:'Chợ đã tan từ lâu. Riêng hàng thuốc bên kia sông vẫn còn một ngọn đèn. Một đứa bé đứng trên bậc đá, ôm cái siêu sắc thuốc to gần bằng người nó.\n\n“Có ai biết chèo đò không?” Bà Mận giơ hai bàn tay quấn vải. “Ta thuê tròn một năm, trả một Thiên ngọc. Nếu ngươi nhận việc thì đón thằng Tín trước. Em nó đang đợi.”',
 first:'Tín bước lên đò, tay giữ chặt nắp siêu. Nước chòng chành, ngươi hỏi sao nó không đổ bớt cho nhẹ. “Còn phần cha nữa ạ. Cha đi tìm thuốc cho em Nhi, lúc về chắc cũng lạnh.” Suốt một năm, tối nào ngươi cũng chở thằng bé với hai phần thuốc. Đêm giao mái chèo, bà Mận đặt viên ngọc vào tay ngươi. Dưới sàn đò bỗng có tiếng gõ. Tín quỳ sụp xuống, gõ đáp lại ba tiếng.',
 work:[
  'Chị bán cháo xin đi chuyến sớm để kịp buổi chợ. Một năm sau, ngươi trả đò cho bà Mận, dưới mũi thuyền đã có chiếc hộc gỗ vừa khít một nồi đất. Trên nắp, chị viết bằng than hai chữ “Phần lái”.',
  'Mưa dầm mấy tháng, đôi vợ chồng già đi bán dù cứ khăng khăng trả đò bằng giấy dầu. Ngày ngươi bàn giao thuyền, bà Mận ra ngắm mái che mới. Bà đứng dưới mưa khá lâu, chờ cho chắc một giọt cũng chẳng lọt qua.',
  'Có người khách mù đi đò suốt một năm. Lần nào đến giữa dòng, ông cũng bảo ngươi nghỉ tay. Mãi tới chuyến cuối, ngươi mới nghe được tiếng sáo bên bờ. “Thằng út nhà ta đấy. Nó tưởng ta vẫn còn giận nên chỉ dám thổi lúc đò đi xa.”'
 ],
 chapters:[
  {title:'Tiếng gõ dưới ván đò',text:'Tín lấy dao cạy tấm ván. Dưới đó có một con phố nhỏ bằng bàn tay. Một người đàn ông đang chống vai vào cánh cổng ngập nước. Mỗi lần ông gõ khuỷu tay vào gỗ, cả con đò lại rung lên.\n\n“Cha cháu đấy. Ông gõ cửa thì bao giờ cũng hai tiếng ngắn, một tiếng dài.”\n\nBà Mận thắp đèn. “Chỗ ấy gọi là Đáy Ngày. Mỗi lần mở cửa xuống đó phải đốt một viên ngọc.” Tín nhìn viên ngọc trong lòng tay ngươi. Vừa lúc ấy, bên kia bờ, Nhi lại lên cơn ho. Từng ấy tiền cũng vừa đủ mua trọn một thang thuốc quý.',options:[
   {label:'Đốt ngọc, xuống Đáy Ngày',result:'Ngươi lách vai vào khe cổng. Áp lực nước ép lồng ngực đến tưởng chừng vỡ vụn. Người đàn ông ghé tai ngươi, đếm chậm từng nhịp thở. Đến nhịp thứ chín, ngươi đã có thể phụ ông giữ cửa. Trước lúc ngọn đèn tắt, ông dúi vào tay ngươi một vật. Trở lên, ngươi mở tay ra. Một chiếc chuông đồng nhỏ, thiếu mất cái lưỡi.'},
   {label:'Mua trọn thang thuốc cho Nhi',result:'Gần sáng, Nhi ngủ được một giấc dài. Khi tỉnh dậy, con bé mò dưới gối lấy ra chiếc chuông đồng cha để lại. Nó bảo đêm qua mơ thấy cha dặn trao chuông cho người chèo đò. Ngươi lắc thử. Chuông thiếu mất cái lưỡi. Trong siêu, nước thuốc đã cạn, dưới đáy còn đọng mấy giọt linh tủy màu hổ phách.'}
  ]},
  {title:'Hai cái tên trên một mái chèo',text:'Lòng chuông khắc hai chữ “đổi canh”. Ngươi đặt nó lên cán chèo. Hai vệt khuyết ăn khớp với nhau, để lộ tên người đã nhận phiên gác sau cha Tín.\n\n“Là ta.” Bà Mận tháo lớp vải quấn tay. Mười ngón tay trong suốt như nước. “Hôm ấy ta cũng xuống. Hắn đẩy ta lên, bảo về chỉ cho dân chợ cách đắp kè. Ta sợ bọn trẻ hỏi cha chúng đâu. Thành thử cứ đứng ở bến này mà chờ.”\n\nNgoài bãi, Tín đã đóng xong cây cọc thứ nhất. Cứ mỗi lần búa bổ xuống, dòng nước sau cánh cổng dưới kia lại lùi một tấc.',options:[
   {label:'Xuống giữ cổng thay cha Tín',result:'Lần đầu tiên sau bao năm, ông được ngồi xuống. Ông lôi trong áo ra mẩu giấy nhàu, nhờ ngươi đọc hộ đơn thuốc. Nghe tới vị cuối, ông bật cười. “Con Nhi nhà ta ghét đắng. Nhớ dặn anh nó cho thêm tí mật.” Ngươi gánh dòng nước đến khi vai thôi run. Trên bờ, tiếng búa đã rền thành một nhịp.'},
   {label:'Mua gỗ, gọi người đắp kè',result:'Ngươi lấy ngọc đổi gỗ lim. Tín vạch một đường than ngang cọc để dân chợ đo mực nước. Đến chiều, đường than nằm cao quá đầu nó. Bà Mận đưa tay sờ thử lớp gỗ khô, bỗng gọi to tên từng nhà còn thiếu người. Đêm ấy bà qua bờ bên kia. Trong những mắt gỗ vừa đóng, linh tủy rịn ra óng ánh.'}
  ]},
  {title:'Chuyến về',text:'Đêm khép kè, con đò tự trôi khỏi bến. Cái chuông rỗng lăn dọc lòng thuyền. Nhi chạy theo, ném vào đó một hòn sỏi. Tiếng chuông bật ra, trong đến nỗi những ngọn đèn dầu trên phố cùng chao về một phía.\n\nCổng Đáy Ngày mở toang. Cha Tín đứng bên kia, chân vẫn ngập tới gối. Giữa hai bờ còn thiếu đúng một nhịp cầu.\n\nNgươi có thể xuống đón ông. Cũng có thể mua nốt dây mây để ghép thuyền thành cầu. Bà Mận đã tháo dây neo. Lần này, bà bước hẳn xuống nước trước ngươi.',options:[
   {label:'Lội qua cổng, cõng ông về',result:'Ông nhẹ bẫng. Thứ nặng trên lưng ngươi là nước của từng ấy mùa lũ, cứ qua một bước lại trút đi một năm. Tới bậc đá cuối cùng, ngươi nghe lồng ngực mình nở rộng, hít một hơi mà ngửi được mùi mật quế bên kia chợ. Người trên lưng khẽ hỏi, “Nhà nào đang sắc thuốc thế?”'},
   {label:'Mua dây, ghép thuyền thành cầu',result:'Bà Mận thắt nút đầu, Tín buộc nút cuối. Hàng chục chiếc thuyền nối mũi nhau, người trên bờ cứ thế chuyền tay đưa cha Tín về. Lúc bước lên bậc đá, ông còn ngoái lại dặn nhà bán cháo nhớ lấy nồi xuống kẻo đổ. Mớ dây mây ngâm nước Đáy Ngày kết đầy linh tủy.'}
  ]}
 ],
 ending(choices){
   const last=choices[2]?'Nhi đặt chiếc chuông ở đầu cầu.':'Nhi treo chiếc chuông lên mũi đò.';
   const table=choices[0]?'Tín đặt thêm một cái bát lên bàn. Lần này nó múc cháo nóng.':'Nhi chia cho cha miếng mứt cuối cùng trong gói thuốc năm xưa.';
   return last+' '+(choices[1]?'Bà Mận dẫn ông dọc con kè. Trên mỗi cây cọc, Tín đã khắc tên một người đợi ông về.':'Bà Mận đỡ lấy bàn tay ông. Ngón tay bà đã ấm trở lại.')+' '+table+' Từ dưới mái hiên, một vệt nắng mỏng bò lên bậc đá đầu tiên.'
 }
};

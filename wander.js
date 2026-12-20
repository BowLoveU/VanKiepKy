'use strict';
// Events are drawn without replacement. Viewing a card never spends a year or rolls a die.
const Wander=(()=>{
 const attributes=['Nhục thân','Thân pháp','Căn cơ','Ngộ tính','Khí vận','Thần thức'];
 const races=['Nhân','Quỷ','Yêu','Tiên'];
 const tryIt=(name,key,dc,win,onWin,loss,onLoss,gear=false)=>({name,key,dc,win,onWin,loss,onLoss,gear});
 const steady=(name,win,onWin)=>({name,win,onWin});
 const cards=[
  ['Quán rượu cuối đèo','Mưa dột đúng chỗ gã lái buôn ngủ gục. Chủ quán kê bát hứng, khẽ bảo ngươi: “Để yên cho hắn chợp mắt. Sáu tháng tìm anh, đêm nay mới chịu cởi giày.” Dưới khuỷu tay gã là tờ tìm người vẽ một con én cụt đuôi. Trên túi tiền cọc thuê thuyền cũng có con én ấy, in chìm trong sáp. Sợi chỉ giữ khuy túi sắp đứt.',
   tryIt('Hứng túi tiền vào tay áo',1,20,'Một giọt mưa rơi đánh tách vào bát, vừa khéo lấp tiếng khuy rụng. Xuống đến bến, ngươi đem linh thạch ra đếm. Gã lái buôn cũng vừa tới, chân còn đi đất, xin nhà đò cho khất tiền cọc đến mai.',{coin:120,good:-3},'Khuy rơi trúng miệng bát. Gã chộp cổ tay ngươi, gọi hộ vệ khóa cửa.',{hp:-20,good:-2}),
   tryIt('Soi dấu én dưới lớp sáp',5,16,'Thần thức lướt qua cánh én, chạm phải ba chữ khắc ngược. “Kho Đông à? Ta lục cả rồi!” Ngươi bảo gã thử gõ dưới nền. Nửa tháng sau, một người gầy trơ xương tìm đến tạ ơn, đặt trước mặt ngươi món quà niêm dấu én cụt đuôi.',{xp:34,good:1},'Sáp mềm vì hơi bếp, cánh én nhòe dưới ngón cái. Gã tỉnh dậy, giằng lấy túi. “Bằng ấy dấu tích của anh ta, xin khách chừa cho.”',{xp:4},true),
   steady('Gọi gã dậy khâu lại khuy','Ngươi xâu kim hộ gã. Khâu được nửa đường, gã mới sực nhớ nồi canh gừng đã gọi hai suất theo thói quen. “Ăn với ta đi. Sáng mai ta còn ra bến thuê thuyền.”',{hp:18,good:1,xp:12})],
  ['Bóng đèn trên tuyết','“Đèn xanh thì theo, đèn đỏ thì tránh.” Lão phu trạm vừa dặn xong đã ngẩn ra. Ngoài ải tuyết, ngọn dẫn hồn đăng của đứa cháu đi đưa thuốc cứ đổi màu theo từng tiếng linh đồng. Tiếng chuông dần chìm xuống dưới chân ngươi.',
   tryIt('Dò linh quang dưới tuyết',5,8,'Qua lớp băng, ngươi thấy hai bàn tay tím tái thay nhau che bấc đèn. Kéo được đứa trẻ lên, ngươi mới hay màu đỏ là máu lòng bàn tay nó. Nó nhất quyết nhét vào tay ngươi một viên đan còn ấm.',{pill:1,good:1},'Đốm xanh vỡ thành trăm mảnh trong mắt ngươi. Một cạnh băng rạch má. Gió đã lấp bằng miệng hố.',{hp:-5}),
   tryIt('Bám theo từng hồi chuông',1,16,'Ngươi lướt qua doi tuyết ngay trước lúc nó sụp, túm được quai hòm thuốc. Đứa trẻ treo bên dưới vẫn cố rung chuông. Về đến trạm, lão ôm cả hòm lẫn cháu, mắng mãi một câu “Đồ nặng vía!”',{xp:42,good:2},'Chuông ngân bên trái, vách núi bên phải cũng ngân. Ngươi hụt đà, trượt dài trên đá dăm đến rách cả hai gối.',{hp:-8}),
   steady('Đốt đuốc làm hiệu ở ải','Ngươi dựng đuốc thành hàng từ trạm ra tới ải. Gần sáng có tiếng chuông đáp từng chặng. Lão phu trạm chạy ra, tay còn cầm đôi tất đang hong.',{good:1})],
  ['Cửa trời mở lúc canh ba','Đài cổ điểm canh ba. Giữa hai sừng rồng trên nóc đài, thiên môn hé mở, lộ một dãy đèn tang trắng muốt. Đứa bé bán hương kiễng chân nhét thư vào khe mây. Sét đánh cháy mất góc phong bì. “Tiên trưởng cao hơn con. Người có với tới chỗ cha con đứng không?”',
   tryIt('Mang thư vượt lôi trì',2,32,'Ngươi vận chân nguyên qua chín lượt sét. Sau dãy đèn, một thiên binh cụt tay đón thư bằng răng. Đọc xong, y trút cả bổng lộc vào tay nải ngươi. “Phiền đạo hữu mua cho nó đôi giày. Cứ kiễng thế, mau thủng lắm.”',{xp:145,coin:80},'Sét theo góc giấy cháy đánh thẳng vào khí hải. Ngươi ngã giập lưng trên đài, hai tay vẫn ép chặt lá thư vào ngực.',{hp:-42},true),
   tryIt('Mượn thần niệm truyền lời',5,25,'Trong thư chỉ vẽ một chiếc răng cửa. Ngươi đưa hình ấy qua màn sét, nghe bên kia bật cười. “Bảo nó vùi dưới chân giường.” Đứa bé há miệng cười theo, quả nhiên thiếu đúng một chiếc.',{good:3,xp:68},'Một vạn tiếng gọi cha dội ngược vào thức hải. Đến khi ngươi phân biệt được giọng đứa nhỏ, máu đã nhỏ đỏ cổ áo.',{hp:-19}),
   steady('Cùng đứa bé chờ hết canh','Ngươi kê viên gạch cho nó đứng cao thêm. Thiên môn khép dần, một cánh tay sau đèn còn vẫy. Đứa nhỏ vẫy đến tận khi gót chân chạm đất.',{xp:14,good:1})],
  ['Túi tiền rơi trên phố','Xe lụa xóc qua rãnh đá, đánh rơi túi gấm thêu đôi thoi vàng. Cô đánh xe còn mải giục la: “Nhanh lên, quá ngọ họ bán mất khung cửi của mẹ!” Bác hàng bánh bận cả hai tay, hất cằm về phía túi. Từ đây đến cổng thành chỉ còn một quãng ngắn.',
   tryIt('Giấu túi gấm vào tay áo',1,20,'Ngươi thuận tay cuốn túi vào vạt áo giữa lúc hơi bánh bốc mù. Qua cổng thành, tiếng linh thạch xóc theo bước chân nghe hệt tiếng thoi dệt. Chiều ấy, trước hiệu cầm đồ đã treo biển bán khung.',{coin:108,good:-2},'Một đồng lăn ra tận mũi giày võ sư. Ông đặt ngang cây côn, chờ ngươi móc túi gấm ra.',{good:-2}),
   tryIt('Đuổi xe trả tiền chuộc cửi',1,17,'Ngươi bắt kịp lúc cô gái đang dốc ngược hòm xe. Nghe ngươi gọi “Hai thoi vàng!”, cô mừng quýnh. Hôm khung cửi lại vang, cô gửi tặng ngươi món đồ bọc trong tấm lụa đầu tiên cùng tiền công chạy bộ.',{good:2,coin:22},'Ngươi lao qua rãnh, trẹo chân. Nghe tiếng gọi, cô gái ngoảnh lại vừa kịp thấy ngươi giơ túi gấm. Lúc la quay đầu, trống ngọ đã điểm.',{hp:-8,good:1},true),
   steady('Gửi bác hàng bánh rao hộ', '“Bánh nóng đây! Ai mất của thì nói đúng hình thêu!” Đến tiếng rao thứ ba, cô gái tất tả chạy về. Bác dúi cho ngươi chiếc bánh vừa nở bung, nhân mè thơm ngậy.',{good:1,hp:22,xp:14})],
  ['Một vai gánh cả mùa xuân','“Đỡ lấy cụ tổ nhà ta!” Ông bán mai chúi đầu xuống dốc. Ngươi ôm kịp chậu mai cằn, còn đòn gánh gãy đôi. Trên gốc cây có khắc năm sinh của sáu đời nhà ông. Nụ duy nhất trên cành vừa đóng một lớp sương đen. Bên kia đèo, chợ xuân sắp tan.',
   tryIt('Ghé vai gánh cả đôi sọt',0,19,'Mỗi bước lên dốc, ngươi lại trầm vai một tấc cho chậu khỏi nghiêng. Đến chợ, hai cánh tay đã quen phát kình cùng lúc. Ông bán sạch mai con, đếm tiền công rồi bẻ thêm cho ngươi một nhành xuân.',{coin:82,atk:1},'Đòn nối bung ra. Ngươi lấy vai hứng đáy chậu, đau buốt tận xương. Ông lật đật vái ngươi thay cả sáu đời.',{hp:-15,good:1}),
   tryIt('Dùng chân hỏa sưởi gốc mai',2,21,'Hàn khí tan dần qua từng vết khắc. Nụ mai hé đủ sáu cánh, mỗi cánh một màu. Ông lão mở hốc cây lấy viên đan tổ truyền. “Cụ đã mở miệng cho, cứ nhận.”',{xp:76,pill:1},'Hơi lạnh theo mộc mạch bò ngược vào tay. Ngươi kịp ngắt dòng chân hỏa, song cả buổi sau vẫn phải nhờ ông lão cài hộ khuy áo.',{xp:12,hp:-7}),
   steady('Ngồi giữ mai cho ông chợp mắt','Có khách hỏi mua cụ tổ. Ngươi hét giá sáu đời cơm gạo, khách cười lăn rồi mua hết sọt mai con. Tỉnh giấc, ông lão chia lời cho ngươi ngay trên đỉnh đèo.',{coin:29,good:1})],
  ['Tiếng sáo trong bình','Giữa chợ, một chiếc bình sành thổi sáo. Cứ tới chữ “về” trong khúc Quy Nhạn, miệng bình lại nấc lên. Cô bé coi hàng ghé tai vào vòi bình. “Ca ca ta vào núi học đạo đã ba xuân. Huynh ấy cũng hay hụt hơi đúng chỗ này.”',
   tryIt('Bẻ ống trúc nối khúc Quy Nhạn',3,19,'Ngươi bỏ một phách lấy hơi. Hai tiếng sáo quyện nhau, đàn nhạn vẽ trên men sành đồng loạt quay đầu. Bấy giờ ngươi mới hiểu vì sao cổ phổ để trống hẳn một hàng.',{mind:1,xp:46},'Ngươi chen nốt cao vào chỗ hụt. Bình nấc, ngươi cũng nấc. Cô bé vỗ lưng ngươi, nghiêm trang bảo: “Giống ca ca thêm chút nữa rồi.”',{xp:12}),
   tryIt('Theo tiếng sáo vào lòng bình',5,21,'Thần thức men theo đường men rạn, tới một động phủ bé bằng hạt kê. Thiếu niên bên trong vội gửi ra một món tùy thân. “Đưa muội ta xem. Ta sắp phá quan rồi!” Cô bé xem xong, biếu ngươi làm lộ phí.',{xp:39},'Tiếng nấc trong bình hóa sấm giữa động sâu. Ngươi rút thần thức về, tai vẫn rỉ máu mỗi lần có người mở nắp vò.',{hp:-12},true),
   steady('Dạy cô bé gõ nhịp đáp lời','Ngươi vạch nhịp lên giấy gói hàng. Cô bé gõ hai chiếc đũa vào vành bình, nhanh dần, tinh nghịch bỏ một phách. Từ đáy bình vọng lên tiếng cười của một chàng trai.',{good:1,xp:24})],
  ['Hội thả đèn ngược gió','Hội đèn năm nay treo thưởng cho ai đưa được đèn qua Long Môn. Gió sông thổi ngược, hàng trăm con cá giấy dạt cả vào gầm cầu. Thằng bé răng sún ôm rổ đèn thủng, chìa cho ngươi đồng xu: “Chọn hộ đệ một con có số hóa rồng đi!”',
   tryIt('Lướt dọc thành cầu thả đèn',1,20,'Ngươi đuổi kịp luồng gió quẩn dưới cờ hội. Con cá vừa rời tay đã vọt qua Long Môn, kéo theo cả dải pháo vàng. Lúc lĩnh thưởng, thằng bé đòi giữ riêng đôi râu rồng bằng giấy.',{coin:41},'Cờ hội bất thần quấn cổ chân. Ngươi rơi đánh ùm, ngoi lên giữa một đàn cá giấy đang cháy sém đuôi.',{hp:-12},true),
   tryIt('Tung xu chọn cá vượt môn',4,18,'Đồng xu lọt đúng bụng con cá thủng to nhất. Nhờ có đồng xu dằn bụng, nó lách dưới gió qua cổng. Thằng bé chia tiền thưởng, cắn thử từng đồng trước khi đưa ngươi.',{coin:68,good:1},'Xu rơi xuống sông. Thằng bé ngó đám bọt nước hồi lâu rồi an ủi ngươi: “Biết đâu dưới ấy cũng mở hội.”',{xp:9}),
   steady('Ngồi vá cả rổ cá giấy','Ngươi lấy giấy bọc kẹo vá vây, lũ trẻ góp hồ bằng cơm nếp. Ăn hết nửa gói xôi, ngươi đã ấm bụng. Dưới cầu, đàn cá vá đủ màu thong thả bơi xuôi.',{hp:30,good:1})],
  ['Vuông lụa đựng mưa','Bà hàng lụa giũ tay áo, sấm rền một tiếng trong chợ hạn. “Mưa đầu mùa, bán theo thước đây!” Một giọt rơi lên cân đồng, nặng tới ba cân. Ngoài thành, đám người trồng thuốc đang vét chút bùn cuối mương đắp quanh rễ sâm.',
   tryIt('Ủ mây trong lòng bàn tay',2,19,'Ngươi để linh khí xoay tròn như guồng tơ. Mây tụ giữa hai lòng tay, một bên nổi sấm, một bên đổ mưa. Bà lão ngắm kỹ rồi hỏi nhỏ: “Đạo hữu có chịu truyền nghề cho bà già này chăng?”',{xp:84},'Mây lạnh ngấm vào kinh mạch, sấm nổ ngay đầu ngón út. Bà lão vừa xoa dầu cho ngươi vừa nhắc lần sau nhớ chừa lối cho sét ra.',{hp:-9,xp:12}),
   tryIt('Vắt lụa tưới khắp dược điền',0,21,'Ngươi ghì chân lên bờ mương, vặn hết vòng cuối. Mưa ào xuống, đất nứt uống no mới chịu nhả mùi thơm. Người trồng sâm lội bùn mang tới hai viên đan cùng tiền góp mua mưa.',{pill:2,coin:52,good:1},'Lụa hút cả nước dưới mương, nặng trĩu. Ngươi trượt vai, mưa trút sạch xuống một hố sâu. Bên kia bờ, đất vẫn khô trắng.',{hp:-20}),
   steady('Xin mảnh lụa vụn cho vườn sâm','Bà cắt cho ngươi một dải viền. Ngươi buộc lên giàn che, sương rịn xuống vừa đủ một luống sâm con. Chủ vườn gói viên đan vào lá, buộc bằng chính dải viền ấy.',{good:1,pill:1})],
  ['Ngôi nhà mọc rễ','Nửa đêm, căn nhà cuối xóm nhổ chân đi mất ba trượng. Bà chủ vẫn ngồi trên hiên cao, bình thản thêu giày. “Lão nhà ta sinh thời hứa đưa ta về quê. Giờ xem ra lão định mang theo cả bếp.” Dưới nền gạch, rễ đa đan thành đôi hài khổng lồ, mũi hướng về đông.',
   tryIt('Áp tai nghe dưới nền nhà',5,18,'Giữa tiếng rễ nghiến gạch có tiếng gõ đòi mở rương. Ngươi cạy viên gạch rỗng, tìm thấy hành trang đã sắp sẵn cho hai người. Bà giữ đôi vé đò, tặng ngươi món hộ thân của ông.',{xp:24},'Một tiếng ngáy rung chuyển địa mạch. Ngươi bị hất khỏi nền, lăn xuống tận vườn cà. Trên hiên, bà cụ thở dài: “Cả tật ấy cũng mang theo.”',{hp:-11},true),
   tryIt('Lần theo vân gỗ tìm quê cũ',3,20,'Vòng gỗ năm lụt có lẫn vỏ sò đỏ, thứ chỉ thấy ở bến Đông Giang. Nghe hai chữ ấy, bà xỏ đôi giày vừa thêu. Rễ đa khẽ khuỵu xuống đón chân bà.',{mind:1,good:2},'Ngươi đếm sót mấy vòng rễ đã liền sẹo, đoán nhầm sang tận đời ông cố. Bà cười đến tuột chỉ, còn ngươi bị rễ cây quật một roi vào ống quyển.',{hp:6}),
   steady('Đóng bậc lên hiên theo thế rễ','Ngươi chừa khe cho từng ngón rễ co duỗi. Bà cụ xuống mua tương, lên trả công, đi thử tới bảy lượt. Đêm ấy căn nhà bước êm đến nỗi bát tương chẳng sánh ra giọt nào.',{coin:31,xp:12})],
  ['Cây cầu biết đếm','“Mười bảy, mười tám… Khách quan khoan bước!” Lão giữ cầu kéo ngươi giật lại. Nhịp thứ mười chín vừa chìm nghỉm, trên cọc lại mọc thêm một vạch ngang. Đám lái buôn phía sau nhốn nháo. Dưới bến, cô lái đò ung dung gỡ dây neo.',
   tryIt('Vượt khoảng trống bằng một bước',1,19,'Ngươi dồn kình xuống gót, ván cầu bật ngược như cánh cung. Sang bờ, ngươi còn kịp túm lấy kiện hàng đang rơi. Chủ hàng trả công, nằng nặc xin học thế phát lực ấy.',{atk:2,coin:37},'Lúc chân ngươi sắp chạm bờ, nhịp hai mươi cũng lặn. Cô lái đò vớt ngươi lên, gỡ từng chiếc dằm khỏi bắp chân.',{hp:-16}),
   tryIt('Giải phép đếm trên cọc cầu',3,21,'Cứ mười tám vạch dọc lại có một vạch ngang. Ngươi xoay cọc cho vạch ngang nằm xuôi dòng. Nhịp cầu trồi lên, đoàn xe nối đuôi nhau qua. Lão giữ cầu mở hòm thu phí chia công.',{coin:92,xp:32},'Ngươi đếm người, cầu lại đếm cả vó la. Bốn nhịp liền chìm, mặt ván hất ngươi va sườn vào cọc. Đám lái buôn quay đầu gọi đò.',{xp:14}),
   steady('Cùng cô lái đò chở hàng','Cô giao ngươi cây sào, dặn đừng đếm chuyến kẻo hà bá nghe được. Hàng hai bờ xuôi về bến lớn. Đến lúc chia tiền, cô đếm nhanh hơn cả lão trên cầu.',{coin:36})],
  ['Khách trọ không bóng','Quán trọ còn đúng hai phòng. Chủ quán đặt hai chìa khóa giống hệt nhau bên ấm trà. “Khách sống ở gian đông. Gian tây… người ta trả trước trăm năm rồi.” Vị thư sinh áo mỏng bên cạnh mỉm cười nhường ngươi chọn. Lửa bếp hắt lên vách một chiếc bóng duy nhất, đang cầm quạt.',
   tryIt('Đánh liều lấy chìa lạnh buốt',4,22,'Chìa lạnh mở cửa đông. Trên gối có túi tiền cùng mảnh giấy: “Tạ khách đã nhường gian tây cho vợ chồng ta.” Qua vách, ngươi nghe tiếng thư sinh đọc sách, thỉnh thoảng có người sửa vần.',{coin:125},'Ổ khóa vừa xoay, hơi âm ùa ra đóng băng hai lá phổi. Thư sinh kéo ngươi ra ngoài, khép cửa thật khẽ. “Nội tử sợ ồn, xin thứ lỗi.”',{hp:-19}),
   tryIt('Mượn nước trà soi hình khách',5,19,'Trong chén, một thiếu phụ đang quạt cho thư sinh, tay kia chỉ sang tây. Ngươi đẩy đúng chìa về phía họ. Chiếc quạt trên vách khép lại, để rơi xuống bàn một món tạ lễ hữu hình.',{good:1,xp:26},'Ngươi ghé quá gần. Chiếc quạt trong trà bất ngờ phẩy mạnh, nước sôi tạt lên trán. Chủ quán lặng lẽ đưa khăn, vẻ đã quen việc ấy.',{xp:9},true),
   steady('Xin nằm nhờ bên bếp','Chủ quán rang lạc vùi tro, kể chuyện đôi vợ chồng thuê phòng từ thuở ông nội còn để chỏm. Ngươi ngủ một giấc đẫy. Sáng ra, có ai đã quạt sạch tro trên áo.',{hp:42,xp:13})],
  ['Tảng đá thở dài','Cứ mỗi lần mặt trời ló khỏi đèo, tảng đá ven đường lại thở dài. Một bên khắc bài thơ ngắm biển, bên kia lõm sâu hai dấu vai. Chú mục đồng ngậm cọng cỏ bảo: “Ông cháu đẩy cả đời mới xoay được lão ấy nửa vòng. Còn tí nữa thôi.”',
   tryIt('Tì vai xoay đá về đông',0,20,'Ngươi đặt vai vào hõm cũ, mượn thế núi dồn lực. Đá xoay vừa đủ để đón vệt biển xanh giữa hai đỉnh núi. Dưới chân đá lộ ra vật cũ của người luyện thể. Chú bé reo: “Ông ơi, thấy rồi!”',{atk:1},'Đá lăn ngược nửa tấc, ép vai ngươi tím bầm. Chú bé nhét cỏ vào khe chèn lại, nghiêm mặt hỏi có cần gọi cả đàn trâu lên chăng.',{hp:-18},true),
   tryIt('Điều tức theo tiếng đá thở',2,18,'Một hơi đá thở dài bằng nửa buổi sớm. Ngươi buông lỏng đan điền, để khí chìm sâu từng chút. Đến khi mở mắt, lồng ngực mát rượi vị gió khơi.',{xp:66,hp:22},'Đá hít vào ngay lúc ngươi tưởng nó đã thở hết. Chân khí nghẹn ngang sườn. Chú bé phải đập lưng ngươi mấy cái mới nghe được tiếng thở dài thứ hai.',{hp:-8}),
   steady('Chép thơ mang xuống chợ','Ngươi dập bài thơ lên giấy, giữ cả hai dấu vai. Một lão khách mua ngay, lấy ngón tay lần từng chữ. “Hồi trẻ ta khắc dở câu cuối. Giờ nó cũng biết tự gieo vần rồi à?”',{coin:24,xp:16})],
  ['Chợ đổi tên','“Bán tên cũ, xóa nợ cũ!” Ông đồ cuối chợ gõ nghiên, rút từ hòm son ra ba tờ khế cùng đề tên ngươi. Một tờ nhận nợ, một tờ đòi nợ, tờ cuối hẹn tối nay lên đài đấu pháp. Ông vuốt râu: “Hay khách rút lấy tên khác cho tiện?”',
   tryIt('So bút tích tìm kẻ mạo danh',3,20,'Cả ba chữ ký đều hất móc sang trái. Ngươi đẩy nghiên về phía tay trái ông đồ. Lão cười khan, rút tiền bồi thường. Từ đấy, mỗi lần đặt bút ngươi đều biết giấu đi một nét.',{mind:1,coin:43},'Ngươi chỉ ra nét run ở cuối tên. Lão bèn rung chân bàn, cả chợ lập tức viết cùng một lối. Tờ khế đấu pháp nhân lúc ấy cắn ngươi một miếng.',{xp:11}),
   tryIt('Nhắm mắt rút tên trong hòm',4,19,'Ngươi rút trúng tên một đan sư đã phi thăng. Hai viên đan gửi nhờ trăm năm lăn ra theo. Sau lưng tờ giấy còn ghi cách nhận biết hỏa hầu qua mùi thuốc.',{pill:2,xp:38},'Tên mới vừa dán lên trán, một bà cụ đã xông tới véo tai: “Nghịch tử, còn dám về đây!” Cả chợ xúm lại xem ngươi chối mẹ.',{good:-1}),
   steady('Viết hộ tên cho người mù chữ','Ngươi dọn bàn ngay bên hòm son, dạy từng người tự ký. Bác phu khuân vác nắn nót viết đủ họ tên, thổi khô mực rồi cất vào ngực. “Của cha cho, suýt nữa bán rẻ.”',{good:2,xp:13})],
  ['Gánh hát chỉ có một người','Một mình kép già diễn đến hồi nữ tướng phá quan thì trẹo chân. Sau màn, lão dúi vào tay ngươi hai chiếc mặt nạ, một đỏ một trắng. “Đỏ là nàng, trắng là cha nàng. Khó ở chỗ cha giữ cửa, còn nàng phải qua trước lúc gà gáy.” Ngoài sân, trẻ con đã bắt đầu gáy.',
   tryIt('Xoay người đổi mặt giữa đao',1,18,'Đao vừa vung, ngươi đã đổi mặt ba lần. Đến nhát cuối, bàn tay đeo giáp của người cha tự mở then. Tiền thưởng rào rào lên chiếu. Kép già bật dậy quên cả đau chân.',{coin:65,xp:20},'Dây mặt nạ quấn tai, cha con cùng ló ra một lượt. Lũ trẻ cười nghiêng ngả. Kép già gõ phách cứu màn, tiện gõ luôn vào đầu ngươi.',{xp:8}),
   tryIt('Mời hồn cũ nhập mặt son',5,22,'Mùi son phấn nhường chỗ cho mùi sắt gỉ. Qua mắt nàng, ngươi thấy cha đã tháo then từ tối. Ngươi quỳ lạy rồi mới qua quan. Kép già lặng người, mở hòm trao ngươi di vật của người sáng tác tích ấy.',{xp:55},'Nỗi đau trúng tên của nàng xuyên qua ngực ngươi. Khi kép già giật được mặt nạ ra, ngươi vẫn gọi cha, hai bàn tay bấu rách chiếu.',{hp:-18},true),
   steady('Nấp sau màn kể đoạn phá quan','Ngươi hạ giọng kể rằng nàng ghé tai cha xin mượn đường. Lũ trẻ nín thở. Kép già kéo then hòm đánh cạch, cả sân reo vang. Lão chia tiền diễn cho ngươi ngay sau màn.',{coin:25,good:1})],
  ['Bậc thềm không đỉnh','Qua bậc thứ một trăm lẻ tám, ngươi lại gặp chú tiểu ngồi ăn cơm dưới chân am. Chú gạch thêm một vạch lên giỏ đá lát đường. “Thí chủ đi vòng thứ tư rồi. Sư phụ dặn, hôm nào viên đá cuối giỏ lên được trên kia, chúng con mới có đường xuống.”',
   tryIt('Cõng trọn giỏ đá phá vòng núi',0,21,'Ngươi nện từng bước lún sâu vào thềm ảo. Đến bước cuối, đá trong giỏ rơi nối nhau thành một lối thật. Từ trên am vọng xuống tiếng reo mừng, rồi tiếng sư phụ hỏi giá đá lát thêm hai bên.',{atk:2,xp:41},'Quai mây cứa vai, giỏ đá tuột xuống bậc đầu, kéo ngươi lăn theo. Chú tiểu nhặt lại từng viên, thở dài nhìn con đường còn dang dở.',{hp:-16}),
   tryIt('Leo hết thềm trong một hơi',2,19,'Ngươi giữ một hơi dài qua trăm lẻ tám bậc. Vừa thở ra, khói hương trên am cũng nghiêng theo. Một luồng khí thanh mát từ đỉnh đầu chảy xuống, rửa sạch cơn mỏi chân.',{xp:78,hp:16},'Mùi cơm cháy khiến ngươi lỡ hít vào. Thềm đá cuộn lại như chiếu, quật ngươi xuống cạnh chú tiểu. Chú che bát cơm nhanh như chớp.',{xp:12}),
   steady('Ngồi chia cơm với chú tiểu','Chú cạy phần cháy vàng nhất cho ngươi. Ăn xong, hai người so vạch trên giỏ mới hay chú cũng đã ăn bốn bữa trưa. Chú tặng ngươi viên tiêu thực đan cuối cùng.',{pill:1,hp:20})],
  ['Con cá nuốt trăng','Trăng rằm tắt phụt giữa tiệc ngắm sen. Trong ao, một con chép bé bằng ngón tay bỗng sáng choang, bụng tròn căng. Lão coi ao vớt chiếc vợt thủng lên, rầu rĩ: “Năm ngoái nó chỉ đớp một ngôi sao. Đêm nay lấy gì soi đường cho thuyền về?”',
   tryIt('Đạp lá sen vớt cá lên cao',1,20,'Ngươi nhún chân trên lá cuối, hất cá lên quá ngọn liễu. Nó hắt hơi, phun trăng trở lại trời. Đoàn thuyền về bến góp tiền tạ ơn, riêng lão coi ao vội đi đan vợt mới.',{coin:72,good:2},'Lá sen lật úp. Ngươi rơi trúng đám cuống già đầy gai, còn con chép sáng rỡ thong dong lượn qua trước mũi.',{hp:-13}),
   tryIt('Rút nguyệt hoa qua từng vảy cá',2,22,'Ngươi dẫn một sợi thái âm chân khí qua mang cá. Ánh trăng tuôn thành dải lụa bạc vắt lên trời. Con chép quẫy đuôi, nhả nốt vật sáng nó nuốt từ năm ngoái vào tay ngươi.',{xp:42},'Nguyệt hoa dồn ngược, đóng một lớp băng mỏng quanh tim. Lão phải đổ hết vò rượu sen xuống ao mới kéo được ngươi lên.',{hp:-19},true),
   steady('Trông cá cho tới kỳ trăng khuyết','Mỗi đêm bụng cá xẹp đi một ít, trên trời lại hiện thêm một mảnh sáng. Ngươi nằm võng nghe sen nở, chợt hiểu lối thổ nạp của thủy tộc qua tiếng đớp bèo.',{hp:24,xp:21})],
  ['Cuộc cờ thiếu tướng','Hai ông lão bên bến tranh nhau một quân tướng. Ông râu đen bảo đã chiếu bí, ông râu bạc quả quyết tướng đã qua sông. Trên bàn, một vệt mòn chạy tuột khỏi hàng cuối, tới đúng ô còn hơi ấm. Nhà đò thúc khách lần thứ ba.',
   tryIt('Lần vết mòn dựng lại tàn cuộc',3,19,'Ngươi ghép vết mòn hai nửa bàn cờ. Gập bàn lại, hai cung tướng trùng nhau, nước thoát hiểm nằm ngay bản lề. Hai lão đồng thanh nhận thua rồi lập tức cãi xem ai được nhận ngươi làm đồ đệ.',{mind:1,xp:35},'Ngươi tính đến nước thứ bảy mới thấy có vết tròn của đáy chén. Lão râu bạc cốc đầu ngươi: “Trà của ta mà cũng đem điều binh được ư?”',{xp:15}),
   tryIt('Thả quân tướng vào ô ấm',4,21,'Vừa chạm bàn, quân tướng đã quát “Sang sông!” rồi nhảy tót lên đò. Hai lão móc tiền trả cược, biếu luôn ngươi vật vị tướng bỏ quên dưới gầm bàn.',{coin:66},'Ô ấm há miệng cắn phập đầu ngón tay. Từ trong quân cờ có tiếng quát: “Quân cơ trọng địa, ai cho thò tay vào?”',{hp:-10},true),
   steady('Gói cả bàn cờ xuống đò','Ngươi trải áo bọc bàn cờ, khiêng xuống mui. Đò rời bến, lão râu đen chợt vỗ đùi: “Thế là tướng qua sông thật!” Lão trả luôn tiền đò lẫn công khuân vác.',{good:1,coin:24})],
  ['Tiệm đèn giữa ban ngày','Giữa trưa, tiệm đèn vẫn tối như đêm ba mươi. Một giọng ngái ngủ phát ra từ chiếc đèn kéo quân: “Làm ơn bảo gà gáy lại một lần.” Trong khung đèn, giữa đoàn kỵ mã tí hon, ông chủ tiệm mặc áo ngủ đang chạy trối chết.',
   tryIt('Soi đường thoát trong bóng ngựa',5,19,'Mỗi vòng ngựa qua, bóng cổng thành in lên một bức vách khác. Ngươi gọi ông chủ nhảy đúng lúc bóng cổng trùm lên cửa tiệm. Ông nhào ra đường, chân còn chạy thêm nửa phố.',{xp:68,good:1},'Ngươi gọi nhầm cửa trại. Cả đội kỵ binh tràn qua thức hải, để lại trên trán ngươi một vết móng ngựa nóng ran.',{hp:-8,xp:10}),
   tryIt('Bẻ bung vành đèn bằng đồng',0,18,'Ngươi vận kình tách vành, ép hai đầu đồng cuộn tròn. Ông chủ tuột xuống, ôm theo cả hộp tiền. “Lấy công đi, nhớ trừ cho ta tiền bán đồng vụn.”',{atk:1,coin:46},'Vành đồng bật lại kẹp bàn tay. Trong đèn, ông chủ tranh thủ bám vào ngón cái ngươi nghỉ chân được nửa vòng.',{hp:-11}),
   steady('Mở hết cửa đón nắng vào','Ngươi tháo từng tấm liếp. Nắng đứng bóng rọi thẳng xuống đèn, đoàn ngựa giấy dừng dưới gốc cây tránh nóng. Ông chủ nằm dài bên vệ đường tí hon, xin ngươi cứ để cửa mở.',{xp:27})],
  ['Cỗ xe đánh rơi mùa hạ','Cỗ xe của Hạ thần lao qua vườn đào giữa tiết đại hàn, đánh rơi một nan bánh bằng nắng. Tuyết tan tới đâu, nụ đào bung tới đó. Chủ vườn vội úp nón lên mấy cây non. “Đêm nay sương xuống, lấy đâu ra mùa xuân mà bán?” Trên nan xe, một con ve vừa cất giọng.',
   tryIt('Đuổi xe theo vệt nắng tan',1,21,'Ngươi chuyền qua những ngọn đào đang nở, kịp ném trả nan xe trước khi vệt nắng tắt. Hạ thần ngoái lại, thảy xuống tiền trà và một món đồ còn thơm mùi cỏ tháng sáu.',{coin:27},'Bước cuối dẫm đúng chỗ nắng vừa tan. Ngươi ngã xuyên lớp băng mỏng. Trên bờ, con ve vẫn ung dung hát giữa mùa đông.',{hp:-16},true),
   tryIt('Nghe ve đoán lúc rét về',3,18,'Tiếng ve ngắn đi một nhịp sau mỗi tuần hương. Ngươi tính được giờ sương xuống, chỉ chủ vườn hun khói đúng canh. Sáng ra, ông bán được cả gánh đào trái vụ, vui vẻ chia tiền.',{xp:48,coin:31},'Ngươi nghe nhầm tiếng nghiến trục xe thành tiếng ve. Gió bấc về sớm một canh, quất rát mặt ngươi giữa vườn hoa rụng.',{xp:11}),
   steady('Bó rơm giữ ấm cho đào non','Hai người quấn rơm từ gốc lên tận chạc. Qua đợt rét, lứa đào giống vẫn xanh vỏ. Chủ vườn trả công, cài lên nón ngươi bông hoa duy nhất còn sót lại.',{coin:26,good:1})],
  ['Cái giếng trả lời','Dân phường khoe giếng này hỏi gì đáp nấy. Ngươi vừa ghé xuống, dưới sâu đã có giọng khàn khàn hỏi trước: “Trên ấy còn nước không?” Gàu mắc cứng, dây thừng căng như dây đàn. Trên thành giếng chi chít tên người đến cầu đạo, riêng một cái tên bị mòn vì tay vịn.',
   tryIt('Kéo vật nặng dưới đáy lên',0,19,'Ngươi cuốn dây quanh eo, kéo lên cả một con cóc đá đang ngậm vật trấn tuyền. Nó nhả vật ấy cho ngươi, thở phào. Nước ngầm lập tức phun ướt đẫm đám đông đang há miệng chờ đáp.',{good:1},'Dây căng bật khỏi tay, cứa hai đường đỏ lòm. Dưới giếng lại có tiếng hỏi: “Trên ấy còn người khỏe hơn không?”',{hp:-15},true),
   tryIt('Gọi tên khắc dưới tay vịn',5,20,'Ngươi dò ra hai chữ A Tuyền. Vừa gọi dứt, một lão đầu tóc ướt nhẹp bò lên. “Ba trăm năm, mới có người hỏi đến ta!” Lão trả tiền công coi giếng một ngày rồi ra chợ uống trà.',{good:2,coin:68},'Tên khắc thiếu một nét. Ngươi gọi trúng húy một vị thủy quan đang ngủ, bị một cột nước tống thẳng lên cành nhãn.',{hp:-9}),
   steady('Gánh nước suối về mời giếng','Hết đôi thùng thứ ba, dưới giếng vang lên tiếng ợ rõ to. Dân phường cười rộ, thay nhau nhận đòn gánh. Phần nước ngọt đầu tiên được múc mời ngươi.',{good:2,hp:18})],
  ['Bánh nhân ký ức','Sáu chiếc bánh vừa ra lò, mỗi chiếc in một chữ “Nhớ”. Bà chủ chặn tay ngươi: “Nhân bánh là chuyện người ta gửi ta giữ hộ. Ăn nhầm nỗi tương tư thì đừng bắt đền.” Ngoài cửa, một đoàn tiêu khách đang gom tiền mua chút hương quê đem qua ải.',
   tryIt('Nhắm mắt chọn một vị quê nhà',4,19,'Vị đường cháy tan trên lưỡi. Trong thoáng chốc, ngươi thấy một đứa trẻ giấu tiền mừng tuổi dưới viên gạch lò. Bà chủ cạy lên, bật cười: “Của ta đấy! Chia đôi, cấm mách mẹ.”',{coin:78,hp:20},'Một ngụm nước biển mặn chát tràn vào phổi. Ngươi ho quặn bụng. Bà chủ lật khuôn bánh, lẩm bẩm từ nay phải để chuyện đắm thuyền riêng một khay.',{hp:-6}),
   tryIt('Luyện hóa ký ức trong nhân bánh',2,22,'Ngươi giữ lửa đan điền thật nhỏ. Sáu mươi năm canh lò của một đan sư tan dần vào hơi thở. Đến lượt bánh sau, ngươi nghe mùi bột đã biết lúc nào phải rút củi.',{xp:108},'Lửa của hai đoạn đời cùng bùng lên. Ngươi vội tán công, lòng bàn tay phồng rộp. Trong đầu vẫn còn tiếng ai nhắc phải rây bột lần hai.',{hp:-14,xp:8}),
   steady('Gói bánh cho đoàn tiêu khách','Ngươi hỏi quê từng người, lựa bánh theo mùi lá gói. Tay tiêu đầu râu xồm vừa ngửi lá dong đã đổi giọng quê, gọi đám đàn em vào ăn như gọi một lũ em thơ.',{good:1,xp:20})],
  ['Mực trên tay áo','Một giọt mực từ lầu họa rơi lên tay áo ngươi, vươn cổ thành con hạc thiếu mắt. Họa sư thò đầu qua lan can: “Giữ nó hộ lão! Con mái trong tranh đã ấp trứng ba hôm rồi!” Hạc mực xòe cánh, kéo cả cánh tay ngươi về hướng trời nam.',
   tryIt('Điểm nhãn cho hạc tìm đôi',3,20,'Ngươi lấy đầu trâm chấm mực ngay chỗ hạc ngoảnh nhìn tiếng gọi. Vừa sáng mắt, nó lao qua cửa lầu, rón rén bước vào tranh thay bạn ấp trứng. Họa sư cúi đầu bái ngươi một lễ đồng môn.',{mind:1,good:1},'Nét chấm trượt xuống má. Hạc tưởng hạt kê, mổ tay ngươi túi bụi. Họa sư vừa mài mực vừa giảng lại phép định thần trước khi hạ bút.',{xp:13}),
   tryIt('Lộn trái tay áo đón cánh hạc',1,18,'Ngươi giũ cổ tay giữa lúc hạc cất mình. Nó lọt gọn vào tay áo, rụng ra một món đồ từng nuốt trong tranh. Họa sư trả tiền chuộc hạc, cho ngươi giữ luôn vật ấy.',{coin:18},'Ngươi chậm mất một nhịp. Hạc kéo ngươi đập vai vào mái hiên rồi in nguyên đôi chân dài ngoẵng lên lưng áo.',{xp:7},true),
   steady('Làm mẫu cho họa sư vẽ tiếp','Ngươi ngồi tựa cửa lầu, tay áo trải sát mép tranh. Lão thong thả nối hai bờ lau cho hạc bước về tổ. Trà đã ngấm ba tuần, tiền công hong khô dưới nghiên.',{coin:30,hp:15})],
  ['Quán trà sau giấc ngủ','Khách bàn bên vừa chợp mắt, tóc đã bạc từ mai lên đỉnh đầu. Mỗi lần vòi ấm nhả khói, ông lại lẩm bẩm: “Qua sinh nhật mẹ, ta về.” Cô hàng trà cuống quýt quạt bếp. “Chết rồi, ta lỡ pha Mộng Xuân bằng nước sôi ba lượt!”',
   tryIt('Vào mộng đón người uống trà',5,21,'Ngươi lần theo hương trà, qua mấy chục sân nhà giống hệt nhau. Bên mâm thọ, bà mẹ già giục: “Về đi con, mẹ còn chờ con dâu ngoài ấy.” Khách bừng tỉnh, trong tay vẫn nắm đôi đũa bà vừa trao.',{xp:61,good:2},'Ngươi lạc giữa trăm mâm thọ, mâm nào cũng có người gọi đúng nhũ danh. Cô hàng trà lay ngươi tỉnh, móng tay ngươi đã bấm bật máu lòng bàn tay.',{hp:-16}),
   tryIt('Xoay vòi ấm theo lá trà nổi',4,20,'Một lá trà dựng đứng, đầu nhọn chỉ ra cửa. Ngươi xoay vòi theo, khói tuôn thành lối nhỏ. Khách theo lối ấy tỉnh về, mang cả quà mừng thọ trong mộng ra tặng ngươi.',{xp:25},'Lá trà xoay tít. Vòi ấm vừa quay về phía ngươi, hơi nóng đã táp phồng môi. Trong khoảnh khắc, ngươi nếm đủ vị đắng của mấy chục mùa xuân.',{xp:10},true),
   steady('Nhận quạt, canh lửa cho cô hàng','Ngươi vùi than dưới tro, giữ cho nước thôi sủi. Cô hàng chạy đi mời sư phụ. Khi hai người trở lại, khách đã ngáy đều, còn ngươi vừa ngủ đủ một giấc ngắn bên lò.',{hp:34,xp:16})]
 ];
 const shrines=[
  ['Vạn Gia','Nghìn bếp lửa','Trên đồi Vạn Gia, nghìn bếp nguội chờ giờ cúng cơm. Một bà mẹ lom khom bới tro, gắp ra hòn than bé bằng hạt đậu. “Con còn nhớ thuở nhà mình nghèo, cả ngõ sang xin lửa chứ?” Trong tay ngươi, hòn than dần tàn. Từ nghìn mái nhà cùng vọng ra tiếng trẻ xới cơm cháy.','Tìm cách chia lửa cho nghìn nhà',3,'Một đứa trẻ đem trấu đến ủ than, rồi mười đứa, trăm đứa. Chẳng mấy chốc khói bếp đã xanh đồi. Bà mẹ bẻ đôi miếng cháy giòn, dành cho ngươi phần dính nhiều mỡ hành.'],
  ['U Minh','Chuyến đò thứ mười','Chuyến đò thứ mười bên bến U Minh nằm chờ suốt trăm năm. Quỷ sai mở sổ, ngượng nghịu che trang giấy trắng. “Lệ dưới này, gọi đúng tên mới được lên thuyền. Mà trên kia, người nhớ tên họ cũng xuống cả rồi.” Dưới đèn dầu, từng vết bút hằn sâu nổi lên như gân bàn tay già.','Dò nét bút gọi khách sang sông',5,'“Có mặt!” Tiếng đáp đầu tiên run run, những tiếng sau tranh nhau ríu rít. Đò đã xa bờ, một bà cụ còn chụm tay gọi với tên ngươi, bảo đừng đứng mãi ngoài sương.'],
  ['Xích Vũ','Lửa rừng không khói','Lửa bò khắp rừng Xích Vũ, lá xanh nguyên mà đá đã chảy thành dòng. Một con chim đỏ sà xuống, đặt quả trứng trong veo vào khuỷu tay ngươi. “Mượn đạo hữu một trăm nhịp tim.” Nó lao vào biển lửa. Qua lớp vỏ nóng đỏ, một quả tim nhỏ đang cố đập cho kịp tim ngươi.','Gồng mình ấp trứng giữa biển lửa',0,'Đến nhịp thứ chín mươi chín, một cái mỏ con gõ cốc vào ngực ngươi. Nhịp cuối vừa dứt, chim non đã vươn cổ hớp sạch lửa rừng rồi rúc vào tay áo ngủ tiếp.'],
  ['Cửu Thiên','Nấc thang sau đám mây','Tầng mây thứ chín thủng một lỗ, sao rơi lộp bộp xuống thềm. Lão tiên nhân đầu bù tóc rối đang dỡ thang vá trời, vừa thấy ngươi liền mừng rỡ: “Tiểu hữu lên đây đỡ ta một tay!” Lão cúi nhìn bậc cuối vừa tháo, gãi đầu. “À, phiền ngươi tự bắc thang luôn thể.”','Ngưng khí dựng thang lên vá trời',2,'Mảnh trời cuối cùng vừa khít. Lão tiên phủi tay, chợt thấy dưới chân trống trơn. “Tiểu hữu này, thang của ngươi có xuống được chăng?” Cả dải Ngân Hà rung lên theo tiếng cười của lão.']
 ];
 function star(){
   const [name,t,d,a,k,win]=shrines[s.land];
   return [t,d,
    tryIt(a,k,31,win,{xp:84},'Ấn quyết còn thiếu một nét thì linh quang đã tan. Ngươi nhắm mắt lần lại đường khí vừa đi sai, khắc sâu vào trí nhớ.',{xp:38}),
    steady('Dâng ba linh đan cầu ứng nghiệm',win,{pill:-3}),
    steady('Để lại duyên này cho người đến sau','Ngươi lấy đá trắng xếp thành mũi tên nơi đường rẽ. Hôm trở lại, bên cạnh đã có thêm một hàng chữ nhỏ: “Kẻ vãn bối nhờ người chỉ lối, xin bái tạ.”',{xp:48,good:2})]
 }
 function progress(){return s.wander||{turn:0,ordinary:0,steps:0,open:false}}
 function valid(r){
   const v=r.wander;
   if(v?.scene24!=null&&(!['story','guardian','ambush','shrine','letter'].includes(v.scene24)||v.open!==(v.scene24==='shrine')||v.scene24==='letter'&&r.chron?.oath||r.battle||r.outcome16||r.victory18||r.event!=null||r.w?.marks||r.sea?.marks))return false;
   return v==null||Number.isInteger(v.turn)&&v.turn>=0&&v.turn<=1e6&&Number.isInteger(v.ordinary)&&v.ordinary>=0&&v.ordinary<=v.turn&&Number.isInteger(v.steps)&&v.steps>=0&&v.steps<=5&&typeof v.open==='boolean'&&(v.steps<5||v.open)
 }
 function die(key,size){
   let h=Math.imul((s.fairSeed||1979)^key,0x9e3779b1);
   h=Math.imul(h^(h>>>16),0x85ebca6b);
   h=Math.imul(h^(h>>>13),0xc2b2ae35);
   return ((h^(h>>>16))>>>0)%size
 }
 function card(v){
   if(v.open)return star();
   const deck=cards.slice(),n=Math.floor(v.ordinary/cards.length);
   for(let i=deck.length-1;i>0;i--){
     const j=die(n*deck.length+i+1350000,i+1);
     [deck[i],deck[j]]=[deck[j],deck[i]]
   }
   return deck[v.ordinary%deck.length]
 }
 // One draw per journey. The stored scene survives reopening and importing a save.
 function shrineRate(){
   const luck=Math.max(0,Stats.values()[4]);
   const member=wMode()?s.w.guild.rank:s.order20?.rank;
   return member?Math.min(50,20+luck):Math.min(300,120+4*luck)
 }
 const rateText=()=>String(shrineRate()/100).replace('.',',')+'%';
 // Preserve the widths of the letter, ambush and guardian intervals.
 function scene(draw,rate,letter){
   if(draw<rate)return 'shrine';
   const rest=draw-Math.max(50,rate);
   if(rest>=0&&rest<1000&&letter)return 'letter';
   if(rest>=1000&&rest<1700)return 'ambush';
   if(rest>=1700&&rest<3500)return 'guardian';
   return 'story'
 }
 const wild=v=>v.scene24==='ambush'||v.scene24==='guardian';
 function begin(legacy=false){
   const v=s.wander=progress();
   if(!v.scene24){
     const draw=die(24000000+v.turn,10000);
     v.steps=0;
     v.scene24=v.open?'shrine':legacy?'story':scene(draw,shrineRate(),!s.chron.oath&&s.age+30<Stats.life());
     v.open=v.scene24==='shrine'
   }
   return v.scene24==='letter'?'oath':'wander'
 }
 function spend(){
   const v=progress();
   s.excursion=null;
   s.wander={turn:v.turn+1,ordinary:v.ordinary+Number(v.scene24==='story'),steps:0,open:false}
 }
 function hint(){
   return progress().open?'Đại cơ duyên · Lập ấn hào quang':'Đại cơ duyên '+rateText()+' · Có thể gặp phục kích'
 }
 function encounter(){
   if(Free.active())return {...WildTales24[s.free.site],...Free.encounter()};
   const a=[
    ['Khách trọ cuối đường','Dạ lang','“Đừng mở áo tơi!” Gã tiều phu quẳng gánh, chạy bán sống bán chết về quán trọ. Dưới áo có tiếng con vật rên ư ử. Một cái mõm sữa đen nhánh thò ra, mắc dây gánh ở cổ.\n\nSương tách đôi. Dạ lang cái bước ra giữa đường, nhe nanh mỗi khi sợi dây trong tay ngươi động đậy.','Tháo dây rồi lùi khỏi sói con','Ngươi nới nút thòng lọng, kéo áo tơi ra làm lối cho con nhỏ bò về. Sói mẹ liếm quanh vết hằn trên cổ con. Qua khỏi quán trọ, ngươi vẫn nghe tiếng con nhỏ tập tru, hơi ngắn ngủn.'],
    ['Lệnh bài của người đưa thư','Hắc y khách','“Phụng lệnh truy thư. Mở tay nải.” Hắc y khách chìa nửa tấm lệnh bài. Mép gãy dính một sợi tơ trắng, cùng màu với dải lụa ngươi vừa thấy trên cây táo gai.\n\nCuối đường chợt nổi vó câu. Hắn liếc đám bụi, trở kiếm ép sát cổ ngươi. “Đồng bọn của ngươi tới nhanh đấy.”','Chỉ dải lụa trên cây táo gai','Mũi kiếm chuyển hướng, khều dải lụa xuống. Nửa dấu son khớp khít với lệnh bài. Hắn chắp tay, nói vội: “Đắc tội. Lát nữa ai hỏi, cứ bảo ta đi đường núi.” Rồi hắn nhảy ùm xuống sông.'],
    ['Tiếng sáo gọi hồn','Ô nha tinh','Ba tiếng sáo gọi hồn nổi lên giữa rừng vắng. Trên cành khô, ô nha tinh khàn giọng nhại theo, nốt cuối nghe như tiếng người kêu đau. Chân nó kẹt trong vòng đồng, sợi gân buộc vòng luồn dưới lá mục.\n\nNgươi vừa nhấc gót, vòng đồng siết đánh cách. Quạ bổ xuống, mỏ nhọn nhắm thẳng mắt ngươi.','Cắt đứt dây gân điều khiển bẫy','Dây đứt, chiếc sáo bẫy chim văng khỏi đám lá. Quạ mổ nát ống sáo, nghiêng đầu ngắm ngươi một chốc. Lần này ba tiếng nó nhại lại nghe rõ mồn một: “Đa tạ nhé!”'],
    ['Trạm gác bỏ hoang','Khôi lỗi giữ đường','“Lộ dẫn!” Tên lính gỗ quát chiếc xe không người lái đang trôi qua trạm hoang. Bánh xe cán lên một tấm thẻ đồng, để lộ góc ấn son. Ngươi cúi nhặt.\n\nMột lưỡi đao sượt qua búi tóc. Hai con mắt bằng đinh sắt xoay về phía ngươi. “Quá hạn trình thẻ. Chiếu luật, trảm!”','Trình thẻ đồng có ấn son','Ngươi giơ thẻ ngang mày. Lính gỗ tra đao, hà hơi lên con dấu khô cong rồi đóng xuống thật mạnh. “Thượng lộ bình an!” Xe đã qua trạm, ngươi còn nghe nó ân cần dặn con ngựa gỗ kéo xe đi chậm.']
   ][s.land];
   const [title,name,body,peace,ending]=a,scale=[.8,1,1.32][s.diff]||1;
   return {title,name,body,peace,ending,hp:Math.round((63+s.level*65+s.won*5)*scale),power:Math.round((11+s.level*9+Math.floor(s.won/3))*scale)}
 }
 function wildPage(v){
   const a=encounter(),forced=v.scene24==='ambush';
   Object.assign(a,Clash.preview(a.hp,a.power,Free.active()?'wild17':'road24'));
   const option=(i,n,desc)=>btn('wildPick:'+i,'<span class="number">'+(i+1)+'</span><span><b>'+esc(n)+'</b><small>'+desc+'</small></span>','','decision');
   return '<div class="wandering"><div class="folioMeta23">'+esc(Road.at())+' · '+(forced?'Phục kích':'Chạm trán')+'</div><div class="sectionHead"><h2>'+a.title+'</h2><small>1 năm</small></div><div class="copy">'+Reading.html(a.body)+'</div><div class="foe24">'+icon('atk')+'<b>'+a.name+'</b> '+Clash.title(a)+' · '+a.hp+' sinh lực · '+a.power+' công</div><h3 class="prompt23">'+(forced?'Đường lui đã bị chặn':'Ngươi sẽ làm gì?')+'</h3><div class="decisionList">'+option(0,forced?'Phá vòng vây':'Ra tay nghênh chiến','Có thể mất mạng')+(forced?'':option(1,a.peace,'Hóa giải · '+gains({xp:16,good:1})+famePreview(2)))+'</div></div>'
 }
 function pickWild(i){
   const v=progress();
   if(!wild(v)||!Desk.is('wander')||!alive()||Road.compulsory()||!(i===0||i===1&&v.scene24==='guardian'))return;
   const a=encounter();
   spend();
   if(i===1){
      const note=Dao.insight(null,true,false);
      Life.year(a.title+' · '+a.peace,a.ending+fameText(changeReputation(2))+(note?' · '+note:''),{xp:16,good:1});
      Desk.refresh(true)
   }else{
      fight(a.name,false);
      Object.assign(s.battle,{tag:Free.active()?'wild17':'road24',pattern:s.land,hp:a.hp,max:a.hp,power:a.power});
      save();render()
   }
 }
 function confront(guard){
   const foe=encounter();
   fight(guard===1?'Hộ vệ thương đoàn':'Võ sư giữ cổng',false);
   Object.assign(s.battle,{tag:'road24',guard32:true,pattern:s.land,hp:foe.hp,max:foe.hp,power:foe.power});
   Desk.refresh()
 }
 function theft(drawn,i){
   return i!==0?0:drawn===cards[0]?1:drawn===cards[3]?2:0
 }

 function fame(c){
   return 2*(c.onWin.good||c.onLoss?.good||0)
 }
 function fameText(delta){
   return delta?' · Thanh danh '+(delta>0?'+':'')+delta:''
 }
 function famePreview(delta){
   const current=s.reputation||0;
   return fameText(Math.max(-100,Math.min(100,current+delta))-current)
 }

 function odds(c){
   if(c.key===undefined)return null;
   const stat=Stats.values()[c.key],value=Math.floor(stat/2),target=c.dc+Math.floor(s.level/2);
   return {stat,value,target,...Ritual.risk(c.dc>=25?200:c.dc>=20?100:50),size:Ritual.sides(target),percent:Ritual.chance(target,value)}
 }

 function rewardLine(c,v,i){
   const parts=[gains(c.onWin)];
   if(v.open&&i<2){
     const id=34+s.land;
     parts.push(s.pack.bag.includes(id)||s.pack.reserve.includes(id)?'Hào quang trùng +'+income(80)+' linh thạch':'Hào quang '+shrines[s.land][0]);
     if(i===0&&[0,1,2,3,4,5].some(n=>!Dao.owned().includes(n)))parts.push('1 công pháp chưa có')
   }else if(c.gear)parts.push(Stock.full()?'Túi đầy +'+income(40)+' linh thạch':'Trang bị ngẫu nhiên');
   return parts.filter(Boolean).join(' · ')
 }
 const rewardText=(prefix,text)=>text?'<small class="prize34">'+prefix+esc(text)+'</small>':'';
 function panel(){
   if(wild(progress()))return wildPage(progress());
   const v=progress(),drawn=card(v),[title,body,...choices]=drawn,race=s.race||0;
   const buttons=choices.map((c,i)=>{
     const test=odds(c),lock=allowed(c.onWin),tag=test?test.percent+'%':lock?icon('lock')+' Thiếu đan':'Chắc chắn';
     const gain=rewardText(test?'Đạt · ':'',rewardLine(c,v,i));
     const fameNote=famePreview(fame(c));
     const desc=test?gain+'<small class="check16">'+attributes[c.key]+' · Gieo trên '+Ritual.threshold(test.target,test.value)+' / '+test.size+fameNote+'</small><small class="risk34">'+test.message+(theft(drawn,i)?' · Thất bại sẽ phải giao đấu':'')+'</small>':gain+'<small>Không gieo'+fameNote+'</small>';
     return btn('wanderPick:'+i,'<span class="number">'+(i+1)+'</span><span><b>'+esc(c.name)+'</b>'+desc+'</span><span class="wanderOdds '+(test?'chance23 '+(test.percent>=70?'easy23':test.percent<35?'risk23':''):'safe23')+'">'+(test?'<i style="--pct:'+test.percent+'%"></i>':'')+tag+'</span>','','decision'+(test?'':' wanderSafe'),!!lock)
   }).join('');
   const clue=v.open?'<div class="foe24">'+icon('shard')+'<b>'+shrines[s.land][0]+' · '+races[s.land]+'</b>'+(race===s.land?'Cùng tộc · Mở cả kỹ năng và chỉ số.':'Khác tộc · Chỉ nhận chỉ số.')+'</div>':'';
   return '<div class="wandering'+(v.open?' hasHalo':'')+'"><div class="folioMeta23">'+esc(Road.at())+' · '+(v.open?'Đại cơ duyên':'Kỳ ngộ')+'</div><div class="sectionHead"><h2>'+esc(title)+'</h2><small>1 năm</small></div><p class="copy">'+Reading.html(body)+'</p><h3 class="prompt23">Ngươi sẽ làm gì?</h3><div class="decisionList">'+buttons+'</div>'+clue+'</div>'
 }
 function go(id,i){
   if(id==='wildPick'){pickWild(i);return true}
   if(id!=='wanderPick')return false;
   if(!Desk.is('wander')||!['story','shrine'].includes(s?.wander?.scene24))return true;
   if(!s||!alive()||s.battle||Road.compulsory()||!Number.isInteger(i)||i<0||i>2)return true;
   const v=progress(),drawn=card(v),[title,,...list]=drawn,c=list[i];
   if(allowed(c.onWin))return true;
   const test=odds(c),roll=test?1+die(10000000+3*v.turn+i,test.size):0,r=test?Ritual.result(test.target,test.value,roll):null,won=!test||r.grade!=='miss';
   const notes=[Dao.insight(c.key,won,r?.grade==='great')];
   const delta=changeReputation(fame(c));
   if(won&&v.open&&i===0){
     const book=Dao.findBook([1,0,2,3,5,4].indexOf(c.key));
     if(book)notes.push('Đại cơ duyên · '+title+' · '+book)
   }
   if(won&&v.open&&i<2)notes.push(Gear.loot(s.land));
   else if(won&&c.gear)notes.push(Gear.loot(-1));
   if(r)notes.push(Ritual.summary(r));
   const guard=won?0:theft(drawn,i);
   if(won&&!v.open&&die(32000000+v.turn,100)<(r?.grade==='great'?35:15))notes.push(Gear.findPlan());
   const story=(guard===1?'Khuy áo rơi trúng miệng bát, kêu lanh canh. Gã lái buôn chộp lấy túi tiền. “Bắt lấy! Hỏi xem hắn có biết anh ta ở đâu!” Một mũi tên rạch vai ngươi. Hộ vệ thương đoàn đã rút đao chắn cửa.':
     guard===2?'Một đồng tiền lăn ra khỏi tay áo, dừng dưới mũi giày võ sư giữ cổng. Ngươi vội đặt túi gấm xuống. Ông gạt nó về phía bác hàng bánh, dựng côn ngang đường. “Trả của là một chuyện. Qua cửa ta lại là chuyện khác.”':won?c.win:c.loss)+fameText(delta);
   spend();
   const market={0:['theft','trace','merchant'],3:[null,'silk'],7:[null,'rain'],9:[null,'bridge','ferry'],14:['stone'],18:[null,null,'garden']};
   VanBao.adventure(market[cards.indexOf(drawn)]?.[i],won,title+' · '+c.name,[story,...notes].filter(Boolean).join(' · '),won?{...c.onWin}:{...c.onLoss,hp:-test.damage});
   s.excursion=null;Desk.refresh(true,guard);
   if(r){r.stat=test.stat;Ritual.showRoll(r,c.name,attributes[c.key],story,false,true)}
   return true
 }
 // A roadside encounter has one uncertain choice, one guaranteed choice and optional combat.
 const tests=[
  [1,3,17],[0,1,16],[0,5,19],[1,4,12],[1,2,14],[0,1,20],
  [0,5,21],[0,3,15],[1,3,16],[0,4,13],[0,5,18],[1,1,20],
  [0,3,16],[1,4,18],[0,1,23],[1,2,16],[0,5,24],[0,2,17],
  [0,0,19],[1,3,21],[1,2,22],[1,5,18],[0,1,18],[1,1,25]
 ];
 const miss=[
   'Ngươi cố vận thêm một phần sức. Gân cánh tay chợt nhói, mấy ngón tay cứng đờ, mãi mới duỗi ra được.',
   'Gót chân trượt nửa tấc. Ngươi gượng lấy lại thăng bằng, đầu gối đau điếng, thời cơ đã qua.',
   'Chân khí đột ngột chảy ngược. Ngươi nếm thấy vị tanh nơi cuống họng, đành thu công điều tức.',
   'Càng cố gỡ mối rối, hai bên thái dương càng đau như kim châm. Lúc nghĩ thông thì đã muộn.',
   'Vận rủi đeo bám, đến lúc lùi bước ngươi còn giẫm phải đá nhọn.',
   'Một tiếng ù dài xuyên qua thức hải. Khi ngươi định thần, cảnh vật trước mắt vẫn còn chồng bóng.'
 ];
 function checkFor(i){
   if(s.campaign||s.event===null||i===2)return null;
   const [choice,key,dc]=tests[s.event];
   return i===choice?{key,...odds({key,dc})}:null
 }
 function prompt(i){
   if(s.campaign||s.event===null||i===2)return '';
   const t=checkFor(i);
   const e=current().options[i].e,bonus=roam();
   const gain=rewardText(t?'Đạt · ':'',gains({...e,xp:(e.xp||0)+bonus.xp,coin:(e.coin||0)+bonus.coin}));
   return gain+(t?`<small class="check16">${attributes[t.key]} · ${t.percent}% · Gieo trên ${Ritual.threshold(t.target,t.value)} / ${t.size}${famePreview(2*(e.good||0))}</small><small class="risk34">${t.message}</small>`:'<small>Không gieo</small>')
 }
 function resolve(i){
   const t=checkFor(i),c=current().options[i];
   if(!t)return null;
   const r=Ritual.result(t.target,t.value,1+die(700000+24*s.age+s.event,t.size)),won=r.grade!=='miss';
   r.stat=t.stat;
   const attr=attributes[t.key],story=[(won?c.r:miss[t.key])+fameText(changeReputation(2*(c.e?.good||0))),Dao.insight(t.key,won,r.grade==='great')].filter(Boolean).join(' · ');
   year(c.t,story+' · '+Ritual.summary(r),won?{...c.e,xp:(c.e.xp||0)+roam().xp,coin:(c.e.coin||0)+roam().coin}:{hp:-t.damage});
   return ()=>Ritual.showRoll(r,c.t,attr,story,false,true)
 }

 return {panel,go,hint,valid,prompt,resolve,begin,spend,confront,shrineRate,rateText,scene}
})();

'use strict';
// Tên, kỷ vật, tình huống riêng năm 25 tuổi, cách giải quyết, hệ quả, thuộc tính.
const origins=[
['Con nhà đò','Mái chèo trúc','Cha gõ ba tiếng vào mạn thuyền. Dưới nước, một con đò lật úp gõ lại đúng ba tiếng.','Lặn xuống tháo dây neo','Cả bến đò mất tích nổi lên giữa lau trắng. Cha nhận ra từng khuôn mặt.','hp'],
['Học trò chép sách','Nghiên mực','Một nét mực bò ra khỏi trang gia phả. Nó gạch tên những người từng dạy ngươi đọc.','Dùng máu viết lại tên thầy','Nghiên đá cạn khô. Từ lớp học cuối ngõ lại vang tiếng ê a.','mind'],
['Người rang trà','Hộp trà sen','Mẻ trà cuối của bà đã nở hoa. Mỗi cánh hoa cất giữ một buổi chiều trong căn bếp cũ.','Pha ấm trà mời cả xóm','Căn bếp nhỏ bỗng chật người. Ai cũng nhớ bà thường ngồi nơi nào.','good'],
['Thợ đúc chuông','Khuôn đồng','Người đặt đúc quả chuông năm ấy trở về, đòi lấy cả tiếng cười của thợ lò làm âm ngân.','Đập vỡ khuôn đồng','Âm thanh thoát ra như đàn sẻ. Lần đầu sau mười năm, sư phụ bật cười.','atk'],
['Đứa trẻ rừng sâu','Răng sữa sói','Bầy sói nuôi ngươi từ nhỏ đã hóa đá trên đường vượt đèo. Con đầu đàn còn thở.','Cõng sói mẹ qua đèo','Mỗi bước chân ngươi để lại một dấu móng. Cả đàn thức giấc.','hp'],
['Con nhà buôn muối','Cân tiểu ly','Sổ nợ nhà ngươi xuất hiện một khoản lạ. Cả xóm chài nợ thương hội ba mươi năm tuổi thọ.','Đốt sổ trước chợ','Cha lặng lẽ đưa ngươi que diêm thứ hai khi gió thổi tắt que đầu.','coin'],
['Người canh hải đăng','Bấc đèn xanh','Đèn biển rọi xuống đáy nước. Hàng trăm người đang đi bộ về phía vực sâu.','Xoay đèn về phía bờ','Triều rút. Trên bãi cát có một đôi hài bé xíu ngươi từng đánh mất.','mind'],
['Thợ rối nước','Con rối gỗ','Con rối ông làm biết nói. Nó xin được diễn nốt vở hát cấm về một làng chài mất tên.','Căng màn giữa chợ đêm','Hết màn, khán giả đứng dậy kể tiếp đoạn kết họ vừa nhớ ra.','good'],
['Kẻ giữ mộ','Nhành bách','Bia đá nhà ngươi đêm qua mọc thêm một dòng chữ ghi ngày mất của em gái vào sáng mai.','Thức trắng canh bia','Sương đọng trên cành bách xóa sạch hàng chữ. Em gái về nhà với giỏ hồng.','hp'],
['Hậu duệ tinh quan','Tinh bàn','Vì sao hộ mệnh của dòng họ sắp tắt. Tổ tiên muốn đổi một đêm trên trời lấy trăm năm dưới đất.','Thả ngôi sao về thiên hà','Bầu trời đổi hướng. Lần đầu tiên, con cháu được tự quyết số mình.','mind'],
['Y sĩ lưu lạc','Tráp thuốc','Những bệnh nhân cũ lần lượt tìm về. Họ đều mơ cùng một giấc mơ về trận dịch chưa xảy ra.','Ở lại soạn phương thuốc','Mùa bệnh qua đi, trước cửa trạm xá xếp đầy những giỏ lê thơm.','pill'],
['Kép hát rong','Mặt nạ sơn','Gánh hát diễn cho khán đài trống đã bảy năm. Lúc cúi chào, ngươi nghe tiếng mẹ vỗ tay.','Hát lại làn điệu ru con','Ghế tre kẽo kẹt. Khán giả vô hình dần hiện ra trong ánh đèn.','good'],
['Thợ săn mây','Dây tơ bạc','Một đám mây hình cá mắc vào lưới tổ truyền. Làng dưới núi đang khát nước.','Cắt dây thả mây','Mưa rơi bảy ngày. Bọn trẻ bắt được cá bạc trong vũng nước.','atk'],
['Đệ tử lò gốm','Bát men rạn','Từ chiếc bát mẻ vang lên tiếng thợ lò gọi cứu. Một mẻ gốm cổ đã nhốt họ suốt nhiều năm.','Mở cửa lò khi men còn đỏ','Từng bóng người bước ra, mang theo sắc ấm của ngày xưa.','hp'],
['Thợ dệt mộng','Con thoi','Có người thuê ngươi dệt một giấc mộng trong đó cô con gái mất tích chưa từng ra đời.','Dệt đường về nhà cho cô bé','Sáng hôm sau, có hai đôi dép mới đặt cạnh bậc thềm.','mind'],
['Chủ quán trọ','Chìa khóa cũ','Căn phòng số chín biến mất khỏi quán, nhưng đêm nào cũng có người gõ cửa từ bên trong.','Mở khóa vào khoảng không','Khách trọ năm xưa bước ra. Bát mì trên tay ông vẫn bốc khói.','coin'],
['Con nuôi sơn thần','Lá bùa đá','Núi sắp bị xẻ đôi. Cha nuôi ngươi muốn đưa cả ngọn núi bỏ chạy trong đêm.','Dẫn dân làng dời đường','Đường mới vòng theo sườn núi. Mùa ấy đá nở hoa.','atk'],
['Người đưa thư','Ống thư tre','Một lá thư bị trả lại mười lần. Địa chỉ duy nhất là dưới gốc đa trước ngày đại hồng thủy.','Đi theo bóng cây lúc chiều tà','Đứa trẻ năm xưa nhận được thư và kịp chèo thuyền báo lũ.','good'],
['Thủ kho hoàng thành','Ngọc tỷ vỡ','Trong kho cấm, một chiếc rương không đáy đang nuốt dần thóc cứu đói.','Ném ngọc tỷ vào rương','Lòng tham đã có thứ xứng giá hơn. Thóc tuôn đầy sân.','coin'],
['Họa sư mù','Bút lông hạc','Người ta nhờ ngươi vẽ lại chân dung một người đã bị xóa khỏi mọi bức họa.','Vẽ theo tiếng bước chân','Trên giấy, khuôn mặt cha dần hiện ra. Ngươi nhận ra chiếc sẹo bên tai.','mind'],
['Kẻ hái thuốc đêm','Hoa quỳnh khô','Hoa quỳnh nở trên ngực người bạn thuở nhỏ. Mỗi cánh hoa rụng xuống lấy đi một năm tuổi.','Ghép cành vào tim mình','Hai người cùng già đi một chút. Cành hoa cuối cùng bén rễ ngoài sân.','pill'],
['Người gác cổng trời','Thẻ đồng','Có một đoàn người xếp hàng ngoài cửa trời suốt ba trăm năm vì không ai đọc được tên họ.','Mở cổng bên cho đoàn người','Vị khách cuối cùng trả lại ngươi một cái bóng đã mất từ lâu.','atk'],
['Đứa trẻ trong gương','Mảnh kính','Cái bóng bên kia gương xin được sống một ngày thật, dù sau đó sẽ tan đi.','Đổi chỗ cho nhau một ngày','Bóng trở về với hai chiếc bánh nóng. Một cái dành cho ngươi.','xp'],
['Người sống sót sau tận thế','Hạt lúa đen','Ngươi gặp người cuối cùng từng đi bên mình trên cánh đồng tro của một kiếp đã tàn.','Gieo hạt lúa cuối cùng','Những mầm xanh tách đôi nền đất. Ngày mai đã khác.','xp']
];
const talents=[
['Thiết cốt','Thể phách','+35 sinh lực tối đa'],['Huyết ngọc','Thể phách','Mỗi năm hồi thêm 5 sinh lực'],['Da đồng','Thể phách','Giảm 4 sát thương mỗi đòn địch'],['Dược đồng','Thể phách','Khởi hành với 4 linh đan thêm'],['Bách thảo','Thể phách','Mỗi linh đan hồi thêm 30 máu'],['Phượng sinh','Thể phách','Thoát chết một lần với 50 máu'],
['Kiếm tâm','Võ học','+6 công lực'],['Sát tinh','Võ học','Đòn đầu mỗi trận gây thêm 25 sát thương'],['Phản chấn','Võ học','Thủ thế gây thêm 16 sát thương'],['Tụ khí','Võ học','Mỗi trận có sẵn 2 khí'],['Lôi văn','Võ học','Tuyệt kỹ gây thêm 40 sát thương'],['Hiếu chiến','Võ học','Thắng trận nhận thêm 12 tu vi'],
['Thông tuệ','Tu hành','+5 ngộ tính'],['Thiên căn','Tu hành','+23 tu vi khi nhập thế'],['Tĩnh lặng','Tu hành','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm)'],['Chân nguyên','Tu hành','Mỗi năm tăng thêm 3 tu vi'],['Vô úy','Tu hành','Đột phá không hao sinh lực'],['Tầm đạo','Tu hành','Du ngoạn nhận thêm 10 tu vi'],
['Kim chủ','Kỳ tài','+72 linh thạch khi nhập thế'],['Chiêu tài','Kỳ tài','Mỗi năm nhận thêm 4 linh thạch'],['Trả giá','Kỳ tài','Giá ở chợ giảm 30%'],['Dược sư','Kỳ tài','Nghỉ ngơi nhận thêm 1 linh đan'],['Thương lộ','Kỳ tài','Làm việc thu thêm 17 linh thạch'],['Hộ mệnh','Kỳ tài','Nghỉ ngơi tăng 5 sinh lực tối đa'],
['Thiện duyên','Nhân duyên','+4 công đức'],['Tri âm','Nhân duyên','+2 tình nghĩa với Miên'],['Đồng đạo','Nhân duyên','+2 tình nghĩa với Kha'],['Thương sinh','Nhân duyên','Việc thiện hồi 16 máu'],['Bằng hữu','Nhân duyên','Kết giao thêm 1 tình nghĩa'],['Thú ngữ','Nhân duyên','Bạch Lộc đồng hành từ đầu'],
['Linh giác','Dị bẩm','Du ngoạn nhận thêm 12 linh thạch'],['Tàn nguyệt','Dị bẩm','Dưới nửa máu, công lực tăng 14'],['Hàn sương','Dị bẩm','Địch mất lượt đánh đầu tiên'],['Hồi quang','Dị bẩm','Thắng trận hồi 30 máu'],['Nhất niệm','Dị bẩm','Mỗi lần đột phá tăng thêm 3 công lực'],['Dư âm','Dị bẩm','Nhận thêm 2 mảnh ký ức khi kết kiếp']
];
const paths=[['Kiếm tu','Đòn thường mạnh thêm 12.','Trảm vân'],['Đan tu','Đan dược hồi thêm 20 máu. Bế quan nhận 1 đan.','Liên hỏa'],['Thể tu','Tăng 45 sinh lực tối đa, giảm 3 sát thương.','Phá sơn'],['Phù tu','Tuyệt kỹ chỉ tốn 2 khí thay vì 3.','Thiên lôi'],['Âm tu','Kết giao nhận thêm 12 tu vi. Thủ thế hồi 10 máu.','Đoạn khúc'],['Ảnh tu','Đòn đánh hút 7 máu. Tuyệt kỹ mạnh thêm 18.','Vô ảnh']];
const roots=[['Kim','+3 công lực'],['Mộc','Hồi 3 máu mỗi năm'],['Thủy','+3 ngộ tính'],['Hỏa','+13 tu vi ban đầu'],['Thổ','+22 máu tối đa']];
const realms=['Phàm nhân','Luyện Khí','Trúc Cơ','Kim Đan','Nguyên Anh','Hóa Thần','Độ Kiếp'];
const need=[760,1600,2800,4500,7200,11200];
const lands=[['Bến Lau','Làm việc thêm 8 linh thạch'],['Đỉnh Thiên Trì','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm)'],['Rừng Nguyệt','Du ngoạn thêm 6 tu vi'],['Khe Vỡ','Thắng trận thêm 12 tu vi']];
const ends=[
['Đèn tắt giữa đường','Ngọn đèn chao một lần rồi tắt. Một người nhặt quyển sổ ngươi để lại, lần theo những dòng chữ nhòe đến bến sông.'],
['Người giữ bến','Ngươi đưa từng người trở về bằng đò. Khi khách cuối cùng rời bến, mái tóc đã bạc trắng. Đêm nào trên sông cũng có một đốm đèn chờ người lạc.'],
['Một mình trên trời','Ngươi đi qua cánh cửa và sống lâu hơn tất cả các vì sao. Nơi này hoàn toàn yên tĩnh. Có những ngày ngươi chỉ mong nghe lại tiếng bát đũa va nhau trong bếp.'],
['Tên ta là tên làng','Chuông vỡ thành ngàn nét mực. Tên dân làng trở lại trên bản đồ, tên ngươi biến mất. Miên vẫn dọn hai bát cơm bên cửa sổ mỗi mùa nước lên.'],
['Hai người chèo đò','Miên giữ nhịp, ngươi kéo dây chuông. Con sông chảy ngược, mang cả làng qua cổng. Nhiều năm sau, hai người mở quán trà ở đúng nơi dòng sông từng kết thúc.'],
['Môn phái không cửa','Kha dựng lớp học trên nền điện cũ. Ngươi chỉ dạy một phép duy nhất, giữ cho ký ức của người này được sống trong lòng người khác. Từ đó không còn làng nào biến mất.'],
['Chủ nhân chuông đồng','Ngươi viết luật trời bằng tay mình. Mỗi tiếng chuông xóa đi một kẻ chống đối. Đến năm thứ một nghìn, khắp nhân gian chỉ còn người biết gật đầu.'],
['Ngày mai còn nhớ','Ba mảnh chuông ghép lại. Ngươi nghe giọng mình từ kiếp đầu, xin đừng cứu làng bằng cách hiến một người nữa. Dân làng cùng gõ bát, gõ thuyền, gõ cửa. Khi ai cũng gọi tên nhau, chuông không còn quyền xóa tên ai. Sáng hôm sau, ngươi ngủ quên đến tận trưa.']
];
const gifts=[['Tim đồng','+15 máu tối đa mỗi bậc'],['Mắt sáng','+2 ngộ tính mỗi bậc'],['Dấu son','+3 công lực mỗi bậc']];
const labels={atk:'Công lực',mind:'Ngộ tính',hp:'Sinh lực',xp:'Tu vi',good:'Công đức',coin:'Linh thạch',pill:'Linh đan',mien:'Miên',kha:'Kha',max:'Máu tối đa',shard:'Mảnh chuông'};
const baseGift={atk:4,mind:3,hp:22,xp:18,coin:55,good:2,pill:2};
const missions=['Một giọng nói dưới nước','Đường lên Thiên Trì','Bầy hươu đi trong mộng','Cánh cửa cuối sông'];
// Biến cố du ngoạn. Ba lựa chọn gồm hai cách xử lý tại chỗ và một trận đấu.
const encounters=[
['Lá thư còn ướt','Lá thư gửi người đã khuất mắc dưới chân cầu. Người đưa thư sợ nước, đứng đợi đến bạc đầu.','Nhận chuyển giúp',{good:2,mien:1},'Đọc bí quyết giấu trong giấy',{xp:42,good:-1},'Thủy quỷ'],
['Đèn hoa trôi ngược','Đèn của một cô bé trôi ngược dòng. Trong đài sen có ánh vàng.','Chèo theo đèn',{xp:32,mind:1},'Vớt vàng trong đài sen',{coin:50,good:-1},'Ngư yêu'],
['Bến đò hai bóng','Một người trả tiền đò cho hai. Cái bóng còn lại cứ đứng mãi trên bến.','Mời bóng sang sông',{good:1,pill:2},'Hỏi chuyện người khách',{mind:2,coin:15},'Ảnh khách'],
['Vại sành biết hát','Một chiếc vại cất tiếng hát ru của những bà mẹ đã khuất. Có kẻ ra giá cao.','Đem tặng cô nhi',{good:2,xp:20},'Bán cho lái buôn',{coin:58},'Vại tinh'],
['Quán cơm chiều','Chủ quán nhờ trông lửa. Dưới đáy nồi có một con rồng con đang cuộn mình.','Thêm củi khô',{hp:35,atk:2},'Thả rồng về sông',{good:1,xp:40},'Hỏa linh'],
['Chiếc cầu mù','Cầu đá chỉ hiện khi nhắm mắt. Một đứa trẻ đang khóc bên kia.','Bước qua theo tiếng khóc',{good:2,hp:-12,xp:35},'Buộc dây tìm lối an toàn',{coin:28,kha:1},'Thạch nhân'],
['Lầu kinh bỏ hoang','Mọt ăn hết chữ, chỉ chừa dấu chấm. Nhìn lâu lại giống một bầu trời đầy sao.','Nối các chòm sao',{mind:2,xp:12},'Tìm sách dưới sàn',{pill:1,coin:28},'Thư ma'],
['Một quân cờ','Bàn cờ thiếu một quân trắng. Trên ghế đối diện, tuyết chưa kịp tan.','Lấy tuyết nặn quân',{xp:46},'Chờ đối thủ trở lại',{kha:2,hp:26},'Kỳ linh'],
['Ngàn bậc thềm','Người quét sân đã quét đến bậc cuối. Lá đỏ lại rụng trên bậc đầu.','Quét cùng ông lão',{good:1,atk:3},'Ngồi nhìn vòng lá rụng',{mind:1,xp:30},'Phong yêu'],
['Bếp mây','Một đệ tử lén nấu mây thành đường. Hắn dúi vào tay ngươi một gói nhỏ.','Nếm đường mây',{max:12,hp:24},'Chia cho đồng môn',{kha:1,mien:1,xp:18},'Vân thú'],
['Giếng không đáy','Nước giếng phản chiếu gương mặt ngươi khi về già. Người ấy mấp máy môi.','Lắng nghe lời dặn',{xp:28,mind:1},'Múc nước luyện đan',{pill:2,hp:15},'Lão ảnh'],
['Tấm biển ngược','Biển tên tông môn bị treo ngược. Ai đi qua cũng quên mất mình định làm gì.','Sửa lại cho đúng',{good:1,coin:34},'Tranh thủ vào kho',{pill:3,good:-2},'Hộ pháp gỗ'],
['Bờ suối bạc','Mỗi viên đá dưới suối chứa một ngày hè của trẻ nhỏ.','Xếp đá thành tháp',{mind:1,mien:1,xp:18},'Nhặt đá đẹp nhất',{coin:44,good:-1},'Thủy xà'],
['Đàn đom đóm','Ánh sáng xanh tụ lại thành một khuôn mặt, xin ngươi dẫn đường về mộ cũ.','Chở đèn qua rừng',{good:2,xp:24},'Đi theo vệt sáng khác',{atk:3,hp:-9},'Sương độc'],
['Trăng rơi','Bóng trăng mắc trên nhánh cây. Cả khu rừng chìm trong đêm đen.','Trèo lên gỡ trăng',{hp:-15,xp:55},'Gọi Miên thả diều',{mien:2,hp:15},'Nguyệt lang'],
['Trái cấm','Quả trên cây vị ngọt như mật, nhưng mỗi quả đều mang hình một trái tim.','Gieo hạt mới',{good:1,max:10,hp:10},'Luyện thành thuốc',{pill:2,xp:15},'Thụ linh'],
['Hạt mưa đứng yên','Nước mưa bỗng ngừng giữa không trung. Bên trong mỗi hạt là một ngọn núi.','Nhìn vào giọt gần nhất',{mind:2},'Hứng đầy bình ngọc',{coin:30,pill:1},'Vũ sư'],
['Hang sâu ấm áp','Trong hang đá có một ổ trứng lạnh dần. Mẹ chúng chưa quay lại.','Ủ trứng bằng linh lực',{good:1,atk:2,xp:12},'Mang đến y quán',{coin:30,good:1},'Mãng xà'],
['Bậc thang gãy','Một bậc thang vừa rơi từ trời xuống, còn in dấu chân vàng.','Bước vào dấu chân',{xp:58,hp:-18},'Cạo lớp vàng',{coin:62,good:-1},'Kim giáp'],
['Chợ đổi tuổi','Một lão nhân bán tuổi thơ của chính mình để mua thêm một ngày sống.','Nghe ông kể chuyện',{mind:2,good:1},'Học cách đổi tuổi',{max:16,hp:16},'Thực mộng'],
['Lửa không khói','Lửa dưới khe chỉ đốt những điều người ta hối tiếc.','Thú nhận lỗi cũ',{good:2,hp:30},'Dẫn lửa vào kinh mạch',{atk:4,hp:-15},'Hỏa điểu'],
['Bia vô tự','Bóng Kha đang khắc chữ lên bia, còn tay hắn nằm im.','Gọi tên Kha',{kha:2,xp:22},'Ghi lại nét khắc',{mind:1,xp:35},'Quỷ khắc bia'],
['Thuyền trên trời','Một chiếc thuyền giấy mắc vào tầng mây. Tiếng người bên trong gọi lớn.','Dẫn đường bằng đèn',{mien:1,good:1,xp:25},'Đổi lương khô lấy vàng',{coin:55},'Thiên kình'],
['Đồng hồ cát','Khi cát chảy hết, vách núi liền khép lại. Một ngôi nhà hiện ra phía sau.','Tìm chủ nhân căn nhà',{pill:2,mind:1},'Trộm một khắc thời gian',{xp:72,good:-2},'Sa linh']
];

const trials=[
 ['Lưỡi kiếm của người câm','Một thợ rèn mất giọng rút ra một lưỡi kiếm vừa nguội. Từ lớp thép vang lên lời cuối của tất cả những người đã bị chuông lấy mất tiếng nói. Mỗi nhát mài có thể trả lại một giọng người.','Mài cho tới khi lưỡi kiếm tan hết','Đêm ấy, cả phố thức trắng chỉ để nghe người thợ rèn lần đầu gọi con gái mình.'],
 ['Mẻ đan thứ chín','Lò đan của sư thúc đã cháy chín ngày. Đan dược có thể kéo một người về từ cõi chết, nhưng lửa trong lò đang rút hơi ấm của cả trấn.','Dẫn lửa về từng gian bếp','Viên đan tan thành tro. Chín mươi mốt đứa trẻ qua được đêm rét.'],
 ['Vai gánh núi','Suốt mùa xuân ngươi cõng đá luyện thân. Đêm nay cả sườn núi đổ xuống xóm thợ. Trong khối đá đầu tiên có một viên ngọc đổi được gân cốt.','Cõng tảng đá cho đến khi dân sơ tán','Dấu chân ngươi in thành hai cái ao. Lũ trẻ gọi nơi ấy là Hồ Song Nguyệt.'],
 ['Nét bút còn thiếu','Bức phù hộ thành chỉ còn thiếu một nét. Viết xuôi, linh lực trở về tay người vẽ. Viết ngược, bức tường vừa đổ sẽ đứng vững thêm một trăm năm.','Vẽ ngược bằng ngón tay','Cỏ dại mọc ra từ kẽ tường, đan vào nhau như nét bút cuối cùng.'],
 ['Khúc ru không lời','Cả viện dưỡng lão đang chìm trong giấc mộng của một nhạc sư. Đàn hết khúc nhạc, ngươi sẽ hiểu bí mật của ông. Phá nhịp, mọi người sẽ tỉnh.','Gảy sai một nốt','Một bà lão mở mắt, bật cười rồi cầm tay ngươi dạy lại nốt vừa sai.'],
 ['Tấm áo dành cho bóng','Dưới chân tháp, những cái bóng bị chủ nhân bỏ lại co ro trong gió. Chỉ cần một ý niệm, ngươi có thể thu chúng về dưới chân mình.','Xé áo may cho từng cái bóng','Những chiếc áo nhỏ bay về phía nhà dân. Một đứa trẻ mừng rỡ nhận ra bóng của cha.']
];

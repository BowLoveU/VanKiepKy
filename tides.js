'use strict';
// Biển Vong Triều • dữ liệu chiến dịch
const isles=[
 ['Bến Lụa','Hải Đường','Thuyền trưởng','Mỗi chuyến chở hàng nhận thêm 16 linh thạch','Đội thuyền cuối','Tàu trống Vô Diện'],
 ['Liên Trì','A Tảo','Thầy thuốc','Mỗi chuyến thu hái được thêm 3 sen','Hoa nở trong phổi','Cự xà rễ sen'],
 ['Xích Nham','Ôn Dã','Thợ đúc','Mỗi chuyến khai thác được thêm 3 quặng','Mắt lò thứ ba','Hộ thần dung nham'],
 ['Vực Lam','Nghi','Người nghe cá','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm)','Bài hát của vực sâu','Kình ngư nuốt trăng']
];
const professions=[
 ['Hải thương','Chở hàng thêm 14 linh thạch. Giá bán nguyên liệu tăng 3.'],
 ['Dược sư','Thu hái thêm 2 sen. Luyện đan được thêm một viên.'],
 ['Khí sư','Thu hái thêm 2 quặng. Rèn và xây tốn ít hơn 1 quặng.'],
 ['Đấu giả','Công lực ban đầu tăng 5. Thắng trận nhận 2 sen, 2 quặng.'],
 ['Du sĩ','Kết giao thêm một tình nghĩa. Mỗi năm hồi thêm 4 máu.'],
 ['Ẩn tu','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm).']
];
const seasons=[
 ['Gió xuôi','Tàu buôn nhận thêm 20 linh thạch.'],
 ['Mưa ngọc','Thu hái thêm 3 sen.'],
 ['Đáy biển lộ','Thu hái thêm 3 quặng.'],
 ['Nguyệt thực','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm). Kẻ địch mạnh hơn 15%.']
];
const arts=[
 ['Hỏa ấn','Mỗi đòn thường gây thêm 9 sát thương.'],
 ['Liên tâm','Thủ thế hồi thêm 9 máu.'],
 ['Truy phong','Khi vào trận có sẵn 1 khí.'],
 ['Hồi xuân','Linh đan hồi thêm 24 máu.'],
 ['Vạn tượng','Mỗi năm thêm 4 tu vi.'],
 ['Phú hải','Mỗi năm thêm 7 linh thạch.'],
 ['Phá trận','Tuyệt kỹ gây thêm 38 sát thương.'],
 ['Kim thân','Mỗi đòn của địch gây ít hơn 6 sát thương.'],
 ['Trường sinh','Tăng ngay 42 sinh lực tối đa và hiện tại.'],
 ['Đạo chủ','Tăng ngay 6 ngộ tính.'],
 ['Ảnh bộ','Đòn thứ ba của địch của mỗi trận bị hóa giải.'],
 ['Tàn hồng','Công lực tăng 22 khi sinh lực dưới một nửa.']
];
const extraEnds=[
 ['Thư dưới đáy biển','Ngươi viết lên mặt sau tờ thư cũ. “Khi kiểm đèn, nhớ đếm cả những ngọn đã tắt.” Mực chưa ráo thì nước tràn lên boong. Nhiều năm sau, một đứa trẻ vớt được lọ thư, dành cả đời vẽ lại bốn đảo. Lá thư được gửi tiếp cho một người vừa tròn mười sáu.'],
 ['Bến đợi trăm năm','Cầu tàu gãy sau gót chân người cuối. Ngoài khơi, sương khép lại trên những bến chưa kịp đến. Trăm năm sau vẫn có đèn thả về phương nam. Trên mỗi đèn ghi tên một người và chỗ ăn ở nếu về.'],
 ['Liên minh hải cảng','Hải Đường xé cuốn sổ thuế làm tư. Bốn chủ bến ký vào mặt sau, góp tiền vá tàu và nuôi đội cứu nạn. Trẻ con may cờ từ bốn mảnh buồm. Đường ráp hơi lệch, đi xa mấy cũng nhận ra.'],
 ['Lời thề dưới trăng','Nghi lấy hơi. Ôn Dã gõ nhịp lên neo, A Tảo và Hải Đường hát chênh nhau cả một quãng. Ngươi hát bè cho tới khi kình ngư nâng bốn đảo lên lưng. Trăng soi xuống năm mái đầu bạc. “Lại từ đầu nhé?” Nghi cười. Lần này hát cho vui.'],
 ['Thiên thành nổi','Ba công trình ăn khớp. Đáy thành cạ vào đỉnh sóng lần cuối rồi nhấc bổng cả phố lên mây. Người lớn chạy tìm dây buộc nhà. Lũ trẻ đã chực sẵn bên lan can, thả câu xuống đám mây đầu tiên.'],
 ['Phá triều','Giáp thần triều tách đôi. Con cá nhỏ bên trong ngáp lấy hơi, vây rách vì cào mãi vào đồng. Ngươi vốc nước thả nó đi. Những năm sau, sóng vẫn lên tới bậc thềm. Đến đó nó quẫy đuôi, quay về.'],
 ['Kẻ thu thuế mặt trăng','Bốn hải ấn đóng xuống. Mỗi lần trăng tròn, ai muốn qua biển phải nộp một kỷ niệm. Ngươi biết rõ ngày cưới của từng người chèo đò. Đến lúc mở lá thư đề tuổi năm mươi hai, ngươi phải gọi lính vào hỏi nét chữ này của ai.'],
 ['Hải đồ thứ năm','Ngươi nối bốn đảo bằng nét móc ngược từng bị mẹ bắt sửa. Hiện ra một quả chuông. Ngươi đặt bút xuống, gõ mạn thuyền hai tiếng liền, một tiếng thưa. Bên kia sương, Làng Dâu đáp lại. Mẹ bước xuống đò, dúi vào tay ngươi hai chiếc bánh. “Lần này để mẹ mua.”']
];
ends.push(...extraEnds);
const extraOrigins=[
 ['Người vá buồm','Kim ngà','Buồm thuyền mẹ rách hình trăng non. Qua vết rách, mẹ trẻ bằng ngươi, cười hỏi khách muốn quá giang về đâu.','Vá lại bằng sợi tóc bạc','Khâu xong mũi cuối, nếp nhăn trở về đuôi mắt mẹ. Bà gọi trúng tên ngươi rồi mắng sao đi lâu thế.','coin'],
 ['Đứa trẻ triều rút','Vỏ ốc','Nước kiệt, nhà dưới biển mở cửa ăn cơm. Chỗ ngươi ngồi thuở bé vẫn kê ghế cao, đũa còn buộc chỉ cho dễ cầm.','Kể về đời trên bờ','Nghe đến chuyện chợ đêm, cả nhà nhờ ngươi mang ngọn đèn lên bờ chơi hội thay họ.','mind'],
 ['Thầy thuốc của cá','Kim bạc','Cá bạc dạt bờ, mang phập phồng đánh vần tên người chết đuối. Mỗi con chỉ đủ hơi đọc một âm.','Gỡ tên khỏi mang cá','Đàn cá lật mình bơi mất. Người nhà đứng ghép từng âm cho thợ khắc bia.','pill'],
 ['Tu sĩ trầm hương','Nén trầm','Khói trầm chui qua ổ khóa một căn phòng kín. Ngươi nhìn vào, những người mất trên biển đang chen vai chờ khói chỉ lối ra.','Châm lửa từ đầu bên kia','Khói đổi chiều. Căn phòng vắng dần theo tiếng người điểm danh ở bến cuối.','good'],
 ['Nghệ nhân làm kính','Lăng kính','Qua lăng kính, trên vách hiện ra bếp nhà ngươi sáng mai. Tàn lửa vừa bén mái rạ. Người nhà chạy ra sân tìm nước.','Trở về đào giếng','Gầu đầu tiên kéo lên vừa lúc có tiếng gọi cháy. Mái chỉ kịp đen một khoảnh bằng bàn tay.','xp'],
 ['Người kéo neo','Xích sắt','Cứ ai trên tàu buột miệng nhớ nhà, dây neo lại trĩu thêm một đốt. Cả tời gỗ gãy rồi mà neo chưa nhúc nhích.','Kéo lần cuối bằng tay','Ngươi kéo đến bật máu. Neo vừa nhổ, cả đảo đã trôi sát mạn, gần đến nỗi bước được lên thềm nhà.','atk'],
 ['Con gái thần mưa','Lược sừng','Mẹ đi rồi để quên chiếc lược. Ngươi chải một đường, mưa rơi đúng chiều rộng mái nhà. Hàng xóm mang chum qua hứng nước hiên.','Bẻ lược chia cho cả xóm','Mỗi nhà cầm một răng lược. Đêm ấy tiếng mưa nối mái này sang mái khác đến tận cuối đảo.','hp'],
 ['Hậu duệ long cung','Vảy ngọc','Dưới giếng, người lạ nhận là cậu ruột, mời ngươi xuống ngồi ngai long cung. Lễ đăng cơ cần vét hết nước ngọt trên đảo.','Đóng cửa giếng lại','Nắp giếng vừa khép, nước ngọt đã trào qua kẽ đá. Trẻ con hứng bằng lá, giành nhau mời ngươi ngụm đầu.','mind']
];
origins.push(...extraOrigins);
talents.push(
 ['Ngọc tủy','Mệnh cách','+18 máu tối đa và +3 công lực'],['Đốn ngộ','Mệnh cách','Mỗi lần đột phá, ngươi nhận lại 9 tu vi'],['Giao long','Mệnh cách','Mỗi đòn đánh thường giúp hồi 4 máu'],['Phúc tinh','Mệnh cách','Mỗi 4 năm nhận 1 linh đan'],['Tụ bảo','Mệnh cách','Thắng trận thu 25 linh thạch'],['Vô danh','Mệnh cách','Khi công đức từ 0 trở xuống, tăng 10 công lực trong trận'],
 ['Chiến ý','Căn cốt','Thủ thế nhận thêm 1 khí'],['Trường tức','Căn cốt','Khởi đầu +2 ngộ tính, +10 tu vi'],['Dược mạch','Căn cốt','Mỗi lần uống đan nhận thêm 5 tu vi'],['Huyền giáp','Căn cốt','Khi còn dưới nửa máu, ngươi chịu ít hơn 9 sát thương'],['Nhân quả','Căn cốt','Mỗi lần tăng công đức nhận thêm 4 tu vi'],['Độc hành','Căn cốt','Khi không có Bạch Lộc, thêm 6 công lực trong trận']
);
const islandPlots=[
 [
 ['Vé lên thuyền','“Đọc to lên giúp ta.” Hải Đường mở sổ khách trả tiền và sổ người chẳng biết bơi. Nàng lấy tay che một trang. “Khoang chỉ còn bấy nhiêu chỗ. Đọc sổ nào thì tự ra mũi gọi người sổ ấy.”',
 ['Đón người yếu trước','Ngươi bế đứa cuối qua lan can. Hải Đường xé vé, gấp thuyền giấy cho nó. “Nợ ta một chuyến. Lớn lên nhớ trả.”',{good:2,bond:2,coin:-25},'mercy'],
 ['Nhận khách trả tiền','Thương gia giao chìa khóa bến riêng ngay khi tàu nhổ neo. Ngươi phải khép cửa khoang mới nghe rõ lời ông giữa tiếng gọi từ cầu tàu.',{coin:85,good:-2},'profit']],
 ['Chiếc thuyền thứ mười','“Đếm lại.” Hải Đường có chín sợi dây buộc ở cổ tay, mỗi tàu một sợi. Ngoài kia mười cột buồm. Trên chiếc lạ, áo trẻ con đang nhỏ nước, túi áo căng phồng.',
 ['Gọi từng nhà đến nhận áo','Trong túi áo có tên khâu bằng chỉ đỏ. Một bà mẹ cắn chỉ tháo nút, bật khóc. “Nó cứ chê ta khâu cộm cổ.”',{good:1,bond:2,xp:30},'names'],
 ['Bán xác tàu làm gỗ','Cưa đến sống tàu, thợ moi ra cả nắm cúc áo. Tối ấy, mỗi tấm ván bán đi đều có tiếng móng tay cào.',{coin:110,ore:3,good:-2},'wood']],
 ['Buồm không bóng','Tàu ma chắn ngang cửa biển. Nắng xuyên qua buồm thủng, rọi thẳng xuống đáy. Hải Đường nhẩm giá lụa. “Hoặc may buồm mới cho nó đi, hoặc lên tàu giành tay lái. Chọn nhanh, gió sắp trở.”','Tổ chức đoàn thuyền', {coin:165},'Buồm mới đổ bóng kín mặt đò. Hải Đường huýt sáo, chiếc thứ mười ngoan ngoãn vào hàng.']
 ],
 [
 ['Thuốc của ai','A Tảo đặt hai bát cạnh một thìa thuốc. Thầy nàng ho ra cánh sen. Người trồng sen cũng vậy. “Một người biết cách dùng thuốc, một người biết mùa hái sen. Cứu ai để sang năm còn thuốc mà dùng?”',
 ['Chia đôi liều, bù bằng linh đan','A Tảo canh từng giọt, ngươi giữ lửa suốt đêm. Sáng ra hai người bệnh đã cãi nhau xem nên hái sen lúc nào. Nàng quay mặt đi lau mắt.',{pill:-1,good:2,bond:2},'both'],
 ['Cứu thầy của A Tảo','Vừa tỉnh lại, thầy đã đọc cho A Tảo chép bài thuốc. A Tảo chép đến dòng “hái sen non” thì dừng. Ngoài đầm, chiếc thúng của người trồng sen trôi úp.',{mind:3,good:-1},'master']],
 ['Hồ nước đỏ','“Cá nhà nghèo sao lại nhả hạt sen nhà giàu?” A Tảo xắn gấu quần. Đàn cá ngậm hạt chui qua thành giếng, để lại vệt đỏ như máu pha loãng.',
 ['Cùng nàng lặn vào giếng','Dưới giếng, ống đồng hút cạn nước thuốc của cả xóm vào một sân nhà. A Tảo lấy gót chân bịt miệng ống. “Thở được bao lâu nữa? Giúp ta xoay nó lại.”',{hp:-16,herb:5,bond:2},'well'],
 ['Chép lại bí quyết vào sổ thuốc','Ngươi chép cách lọc độc qua hạt sen. Từ nay một chén nước đỏ cũng có thể luyện thành thuốc. Sau lưng, tiếng gầu chạm đáy giếng vẫn khô khốc.',{pill:3,xp:35},'formula']],
 ['Rễ sen đen','Rễ đen ngóc đầu rắn dưới đài thuốc. A Tảo bắt mạch ngay trên mình nó. “Nóng quá. Phải sắc đủ cho cả đầm mới hạ được cơn này.”','Nấu thuốc cho cả đầm',{herb:11,pill:2},'Hơi thuốc vừa tan, từng lá sen đã đội nước trồi lên. Trên mỗi lá, một đứa trẻ ngủ mê trở mình đòi uống nước.']
 ],
 [
 ['Giờ đổi ca','Ôn Dã ngủ đứng bên lò. Bóng hắn vẫn quai búa. “Bảy đêm rồi đấy”, hắn lẩm bẩm. “Bảo nó tan ca hộ ta.”',
 ['Thay hắn trông lò','Nhát đầu ngươi gõ trượt. Bóng ngoảnh lại cười rồi nằm xuống bên chủ. Cả hai ngáy cùng một giọng.',{hp:-12,atk:2,bond:2},'rest'],
 ['Cho cái bóng làm việc','Kho thép đầy đến sát xà. Sáng ra Ôn Dã giơ tay che nắng. Dưới đất, cái bóng còn bận quai búa.',{ore:7,good:-1},'shadow']],
 ['Bên kia tiếng búa','Tường lò gõ hai tiếng gấp, một tiếng thưa. Ôn Dã đáp một búa. Nước biển dâng cao hơn vạch cũ trên cột nửa tấc. “Đảo đang lún. Mà dưới ấy có người.”',
 ['Dỡ một mảng tường lò','Ngươi dỡ gạch. Đám thợ mỏ bên kia ngã nhào vào lòng Ôn Dã. Hắn đếm mũ đèn hai lượt rồi chui vào tìm tiếp.',{ore:-3,good:2,bond:2},'miners'],
 ['Học nhịp búa của người xưa','Ngươi thuộc nhịp búa trước khi tiếng gõ tắt. Lưỡi thép rèn theo nhịp ấy chém đá ngọt như bổ củi. Ôn Dã áp tai vào tường thêm một lúc.',{atk:5,good:-1},'steel']],
 ['Trái tim lò','Hộ thần xé cửa lò bước ra. Qua lỗ thủng giữa ngực, ngươi trông rõ đáy biển. Ôn Dã dang tay đo. “Vừa một cái neo. Kéo bễ!”','Rèn neo giữ cho đảo khỏi chìm',{ore:12,coin:45},'Neo đỏ vừa khít ngực thần. Hai đầu gối khổng lồ chạm đáy, cả đảo dừng chìm. Ôn Dã ngồi bệt xuống, xin một bát nước nguội.']
 ],
 [
 ['Tiếng hát sai nhịp','“Nghe kỹ nhé. Nghi.” Nàng viết tên lên cát lần thứ mấy trăm. Ngoài khơi, kình ngư gọi sai một dấu. Nàng lại quên một chuyện. Đã ba đêm nàng thức canh tên mình.',
 ['Hát đệm cho Nghi','Ngươi giữ giọng thấp cho Nghi luyến qua âm cuối. Kình ngư gọi đúng. Nàng ngủ gục giữa câu, tay còn cầm que viết.',{xp:30,bond:2,good:1},'song'],
 ['Đổi ký ức lấy linh lực','Luồng khí tràn vào ngực, mạnh đến mức ngươi nghe được cá thở. Nghi hỏi mẹ ngươi thường hát bài gì. Ngươi mở miệng, chẳng tìm ra nổi tiếng đầu.',{xp:85,good:-2},'silence']],
 ['Hải đồ trắng','“Nín thở đi.” Nghi kẹp mũi ngươi. Một hòn đảo hiện giữa tờ giấy trắng. Nàng vừa bật cười, cả bờ biển đã tan vào hơi thở.',
 ['Ghi lại tọa độ bằng máu','Máu ngươi khô thành một đường bờ. Nghi thở thử thật dài. Đảo vẫn còn. Nàng cuộn tờ giấy cẩn thận như cuốn một đứa trẻ.',{hp:-18,bond:2,mind:2},'chart'],
 ['Đưa thuyền vào giữa khoảng trắng','Thuyền chạm khoảng trắng. Một cái lưng đen lướt dưới đáy, để lại chiếc vảy lớn đến mức hai người phải nghiêng thuyền mới vớt được.',{coin:55,xp:36},'scale']],
 ['Con mắt đại dương','Mí mắt kình ngư vừa hé, sóng đã đánh bật cửa đền. Nghi ghé môi vào tai ngươi. “Nó mơ mắc cạn. Gọi nó như hồi nó còn nhỏ ấy.”','Dùng tiếng xưa gọi kình ngư dậy',{mind:13,xp:55},'Tới rạng đông, từ cổ họng khổng lồ lăn ra vầng trăng bị nuốt thuở bé. Nghi há miệng đón một giọt sáng trên đầu lưỡi.']
 ]
];
const letters=[
 ['Còn giữ vé thì lật mặt sau. Ta vẽ lối về bến đấy. Đừng có đi mua vé nữa.','Có lần ta nhổ neo sớm một khắc. Người chạy ra sau cùng là em ta. Giờ ngươi hiểu sao ta đếm khách hai lần rồi chứ?','Ta úp hai cái bát trên tàu. Đứa nào về trước nấu cơm, đứa kia rửa. Cấm giả vờ say sóng.'],
 ['Lá sen cuộn mép thì hoãn hái. Nó cũng biết đau, chẳng qua không biết rên.','Gốc sen đen đầu tiên do ta trồng. Hồi đó ta cứ tưởng thuốc càng mạnh càng hay.','Ta tính mở hiệu sau vụ này. Ngươi viết biển hộ nhé. Chữ ta mà treo lên khéo người ta tưởng đơn thuốc.'],
 ['Né đầu gió. Thấy lỗ thủng trên tạp dề ta chưa? Hôm ấy ta đứng nhầm chỗ.','Cha ta hay hụt búa thứ ba. Dưới lò hôm qua cũng hụt đúng nhát ấy.','Chuông xong rồi. Nhỏ thôi. Treo cửa bếp để ta biết lúc nào ngươi về.'],
 ['Úp tai vào lòng đò đi. Tiếng kình ngư đến bằng xương sườn trước khi đến bằng tai.','Dưới vực có làng chài. Ta hát một câu, người dưới ấy hát câu sau. Có bài ta chưa học bao giờ mà thuộc.','Ngày cuối trước triều, cho ta ngồi nghe ngươi kể chuyện vặt nhé. Hôm nay ăn gì chẳng hạn.']
];
const memories=[
 ['mercy','Một đội thuyền con áp mạn. Người cầm lái giơ chiếc vé gấp hình thuyền. “Bọn con đến trả chuyến đây.”',{coin:45}],
 ['profit','Chủ bến chìa chìa khóa trước đám đông. “Lần trước tiền ta mua được chỗ đầu. Nay cũng giá ấy chứ?”',{good:-1}],
 ['both','Thầy viết liều, người trồng ghi mùa. A Tảo khâu hai nửa đơn thuốc bằng sợi chỉ lấy từ miệng túi hạt.',{pill:2}],
 ['master','Đơn thuốc thuộc làu mà đầm trống trơn. A Tảo đi ba ngày, về với đôi chân rớm máu và một hạt sen.',{herb:2}],
 ['rest','Cái bóng dúi quà vào tay ngươi, diễn lại cú búa trượt năm nào rồi cúi chào.',{ore:4}],
 ['shadow','Cửa kho rung bần bật. Bóng Ôn Dã mang sổ đến lĩnh công, mỗi đêm một vạch than dài bằng ngón tay.',{good:-1}],
 ['song','“Đến lượt các ngươi giữ bè.” Nghi hạ tay. Cả bến cất giọng như ngươi đêm ấy, rồi ngủ một giấc lành.',{good:2}],
 ['silence','Cá cất giọng ru. Nghi bảo đó là tiếng mẹ ngươi. Ngươi khen hay như người qua đường nghe hát.',{mind:1}]
];

const techniques=[
 ['Kiếm kết liễu','Gây một đòn cộng 26% máu địch đã mất.'],
 ['Hồi thiên đan','Hồi 33% máu tối đa và đánh bằng 65% công lực.'],
 ['Kính phản','Chặn đòn và đánh trả bằng công lực cộng 150% đòn địch.'],
 ['Định thân phù','Chặn một đòn của địch và gây sát thương bằng 80% công lực.'],
 ['Khúc chiến ca','Tích ngay 3 khí và gây 55% công lực.'],
 ['Huyết ảnh','Gây gấp đôi công lực và hút lại 38% sát thương.']
];

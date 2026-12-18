'use strict';
// Biển Vong Triều • dữ liệu chiến dịch
const isles=[
 ['Bến Lụa','Hải Đường','Thuyền trưởng','Chở hàng thêm 16 linh thạch','Đội thuyền cuối','Tàu trống Vô Diện'],
 ['Liên Trì','A Tảo','Thầy thuốc','Mỗi chuyến thu hái thêm 3 sen','Hoa nở trong phổi','Cự xà rễ sen'],
 ['Xích Nham','Ôn Dã','Thợ đúc','Mỗi chuyến thu hái thêm 3 quặng','Mắt lò thứ ba','Hộ thần dung nham'],
 ['Vực Lam','Nghi','Người nghe cá','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm)','Bài hát của vực sâu','Kình ngư nuốt trăng']
];
const professions=[
 ['Hải thương','Chở hàng thêm 14 linh thạch. Giá bán nguyên liệu tăng 3.'],
 ['Dược sư','Thu hái thêm 2 sen. Luyện đan được thêm một viên.'],
 ['Khí sư','Thu hái thêm 2 quặng. Rèn và xây tốn ít hơn 1 quặng.'],
 ['Đấu giả','Công lực ban đầu tăng 5. Thắng trận nhận 2 sen, 2 quặng.'],
 ['Du sĩ','Kết giao thêm một tình nghĩa. Mỗi năm hồi thêm 4 máu.'],
 ['Ẩn tu','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm). Mỗi lần đột phá hồi 12 máu sau khi trừ hao tổn.']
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
 ['Phá trận','Tuyệt kỹ thêm 38 sát thương.'],
 ['Kim thân','Giảm 6 sát thương mỗi đòn địch.'],
 ['Trường sinh','Tăng ngay 42 sinh lực tối đa và hiện tại.'],
 ['Đạo chủ','Tăng ngay 6 ngộ tính.'],
 ['Ảnh bộ','Đòn thứ ba của địch của mỗi trận bị hóa giải.'],
 ['Tàn hồng','Công lực tăng 22 khi sinh lực dưới một nửa.']
];
const extraEnds=[
 ['Thư dưới đáy biển','Đến ngày triều tràn, những con thuyền chưa kịp rời bến. Nhiều năm sau, một đứa trẻ nhặt được lọ thư ngươi buộc vào phao. Nó dành cả đời vẽ lại bốn hòn đảo.'],
 ['Bến đợi trăm năm','Ngươi đưa người lên thuyền trước khi cầu cảng gãy. Các đảo còn lại chìm trong sương. Mỗi mùa gió nam, ngươi vẫn thả đèn để những người thất lạc tìm đường.'],
 ['Liên minh hải cảng','Bốn chủ bến đóng dấu lên hải đồ. Tiền qua bến được dùng để vá tàu và cứu nạn. Lá cờ chung đầu tiên được may từ buồm rách của bốn hòn đảo.'],
 ['Lời thề dưới trăng','Một bản đồng ca đi từ bến tàu đến vực thẳm. Kình ngư nâng các đảo lên lưng. Trên bờ, bốn người bạn cùng nhận ra mình đã già đi trong tiếng hát ấy.'],
 ['Thiên thành nổi','Ba công trình khóa vào nhau. Lần đầu tiên trong đời, cư dân bốn đảo thấy mái nhà của mình mọc cánh. Chỉ còn lũ trẻ tỏ ra bình thản. Chúng đã vẽ giấc mơ này bao lần.'],
 ['Phá triều','Sau trận cuối, ngươi nhìn thấy một con cá nhỏ ngủ giữa vỏ giáp khổng lồ. Ngươi thả nó về biển. Kể từ hôm ấy, sóng vẫn cao nhưng chưa lần nào vượt qua bậc cửa.'],
 ['Kẻ thu thuế mặt trăng','Ngươi giữ cả bốn hải ấn và cho thuê đường qua biển. Mỗi kỳ trăng, người dân phải trả bằng một hồi ức. Đến cuối đời ngươi có tất cả ký ức, trừ một ký ức của riêng mình.'],
 ['Hải đồ thứ năm','Nét mực mang từ kiếp trước nối bốn bờ biển thành hình một chiếc chuông. Ngươi không gõ. Từ dưới đáy, tiếng mái chèo đưa Làng Dâu về bên bốn đảo. Mẹ mang cho ngươi một chiếc bát còn thơm mùi cơm mới.']
];
ends.push(...extraEnds);
const extraOrigins=[
 ['Người vá buồm','Kim ngà','Thuyền của mẹ về bến với một vết rách hình trăng. Bên kia vết rách, mẹ vẫn còn trẻ và chưa từng gặp ngươi.','Vá lại bằng sợi tóc bạc','Nếp nhăn trở về trên mặt mẹ. Bà gọi đúng tên con.','coin'],
 ['Đứa trẻ triều rút','Vỏ ốc','Đêm triều kiệt, cửa ngôi nhà dưới nước lại mở. Người trong đó dành sẵn cho ngươi một chỗ ngồi.','Kể về đời trên bờ','Họ nhờ ngươi mang ánh đèn lên bờ, nơi họ không thể tới.','mind'],
 ['Thầy thuốc của cá','Kim bạc','Cá bạc ngửa bụng dọc bờ. Mỗi con nuốt một mẩu tên của người chết đuối.','Gỡ tên khỏi mang cá','Cá bơi đi. Làng chài lại biết nên khắc gì lên bia mộ.','pill'],
 ['Tu sĩ trầm hương','Nén trầm','Khói hương dẫn về căn phòng giam hồn những người chết trên biển.','Châm lửa từ đầu bên kia','Làn khói cuộn ngược, tiễn họ đến bến cuối.','good'],
 ['Nghệ nhân làm kính','Lăng kính','Ánh nắng đi qua lăng kính chiếu lên tường ngày mai của gia đình ngươi. Mái nhà sắp cháy.','Trở về đào giếng','Sáng hôm sau, gầu nước đầu tiên đã kịp dập lửa.','xp'],
 ['Người kéo neo','Xích sắt','Chiếc neo nặng dần sau mỗi lần ra khơi vì mang nỗi nhớ nhà của cả thuyền.','Kéo lần cuối bằng tay','Khi neo rời đáy, hòn đảo trôi về sát mạn.','atk'],
 ['Con gái thần mưa','Lược sừng','Mẹ bỏ đi đã lâu. Khi ngươi chải tóc, mưa bắt đầu rơi chỉ trên một mái nhà.','Bẻ lược chia cho cả xóm','Tối ấy cả đảo ngủ yên dưới tiếng mưa.','hp'],
 ['Hậu duệ long cung','Vảy ngọc','Cửa long cung mở trong giếng làng. Người cậu chưa từng gặp chìa ra một chiếc ngai đánh đổi bằng nước ngọt.','Đóng cửa giếng lại','Nước ngọt tràn bờ. Bọn trẻ đua nhau hứng nước bằng lá.','mind']
];
origins.push(...extraOrigins);
talents.push(
 ['Ngọc tủy','Mệnh cách','+18 máu tối đa và +3 công lực'],['Đốn ngộ','Mệnh cách','Sau mỗi đột phá nhận lại 9 tu vi'],['Giao long','Mệnh cách','Đòn thường hồi 4 máu'],['Phúc tinh','Mệnh cách','Mỗi 4 năm nhận 1 linh đan'],['Tụ bảo','Mệnh cách','Thắng trận thu 25 linh thạch'],['Vô danh','Mệnh cách','Khi công đức ≤ 0, tăng 10 công lực trong trận'],
 ['Chiến ý','Căn cốt','Thủ thế nhận thêm 1 khí'],['Trường tức','Căn cốt','Khởi đầu +2 ngộ tính, +10 tu vi'],['Dược mạch','Căn cốt','Mỗi lần uống đan nhận thêm 5 tu vi'],['Huyền giáp','Căn cốt','Khi máu dưới nửa giảm 9 sát thương'],['Nhân quả','Căn cốt','Mỗi lần tăng công đức nhận thêm 4 tu vi'],['Độc hành','Căn cốt','Khi không có Bạch Lộc, thêm 6 công lực trong trận']
);
const islandPlots=[
 [
 ['Vé lên thuyền','Hải Đường đặt hai cuốn sổ lên bàn. Một cuốn ghi tên những người đã trả tiền. Cuốn kia ghi tên những người không biết bơi. Chỉ có chỗ cho một cuốn.',
 ['Đón người yếu trước','Khoang tàu chật kín trẻ nhỏ. Hải Đường xé cuốn sổ nợ.',{good:2,bond:2,coin:-25},'mercy'],
 ['Nhận khách trả tiền','Một thương gia tặng ngươi quyền dùng bến riêng. Ngoài cầu tàu vẫn có người vẫy tay.',{coin:85,good:-2},'profit']],
 ['Chiếc thuyền thứ mười','Đoàn tàu có chín chiếc. Sáng nay chiếc thứ mười buộc dây cạnh cột đèn, trên boong chỉ có áo trẻ em phơi dưới nắng.',
 ['Gọi từng nhà đến nhận áo','Một bà mẹ tìm thấy nét thêu của mình. Hải Đường chợt nhớ tàu đã mất đêm nào.',{good:1,bond:2,xp:30},'names'],
 ['Bán xác tàu làm gỗ','Thợ cưa thấy bên trong thân tàu là hàng trăm bức thư chưa gửi.',{coin:110,ore:3,good:-2},'wood']],
 ['Buồm không bóng','Con tàu ma chặn lối ra. Muốn qua bến, ngươi phải giành lại bánh lái hoặc mua đủ lụa để may cho nó một cánh buồm thật.','Tổ chức đoàn thuyền', {coin:165},'Hải Đường giương cánh buồm mới, dẫn tàu ma ra khơi.']
 ],
 [
 ['Thuốc của ai','Một bông sen nở trong lồng ngực người bệnh. A Tảo chỉ còn một liều thuốc, còn thầy của nàng và người trồng sen đều đã ho ra cánh hoa.',
 ['Chia đôi liều, bù bằng linh đan','Thầy thuốc và người trồng sen qua khỏi. Hai người bắt đầu cãi nhau ngay sáng hôm sau.',{pill:-1,good:2,bond:2},'both'],
 ['Cứu người giữ bí phương','Đêm ấy bờ đầm không còn ánh đèn của người trồng sen.',{mind:3,good:-1},'master']],
 ['Hồ nước đỏ','Những con cá ngậm hạt sen bơi từ giếng nhà giàu đến giếng nhà nghèo. A Tảo muốn theo chúng xuống đáy.',
 ['Cùng nàng lặn vào giếng','Một ống đồng đang hút thuốc từ lòng hồ. Hai người bịt kín nó.',{hp:-16,herb:5,bond:2},'well'],
 ['Chép lại bí quyết vào sổ thuốc','Ngươi tìm ra cách biến độc thành thuốc, nhưng nước hồ vẫn đỏ.',{pill:3,xp:35},'formula']],
 ['Rễ sen đen','Rễ cây quấn thành một con rắn ngay dưới đài thuốc. Có thể bào chế một mẻ thuốc giải đủ lớn để chữa lành nó.','Nấu thuốc cho cả đầm',{herb:11,pill:2},'Lá sen bung ra, mang theo những đứa trẻ từng ngủ dưới đáy hồ.']
 ],
 [
 ['Giờ đổi ca','Ôn Dã đã đứng lò bảy đêm. Khi hắn buông búa, bóng trên tường vẫn tiếp tục rèn.',
 ['Thay hắn trông lò','Ngươi gõ sai nhịp. Bóng người thợ ngừng lại, nghiêng đầu như muốn cảm ơn.',{hp:-12,atk:2,bond:2},'rest'],
 ['Cho cái bóng làm việc','Kho đầy lên, nhưng Ôn Dã không còn bóng kể từ đêm ấy.',{ore:7,good:-1},'shadow']],
 ['Bên kia tiếng búa','Có tiếng gõ đều từ bên kia lò. Mỗi tiếng búa đáp lại làm đảo chìm thêm nửa tấc.',
 ['Dỡ một mảng tường lò','Sau bức tường là toán thợ mất tích đang ngồi chờ hết ca.',{ore:-3,good:2,bond:2},'miners'],
 ['Học nhịp búa của người xưa','Ngươi rèn được một lưỡi sắc xanh. Sáng ra biển đã ngập bậc thềm.',{atk:5,good:-1},'steel']],
 ['Trái tim lò','Lò luyện bật tung. Hộ thần bước ra giữa biển lửa, mang trên ngực lỗ thủng bằng một chiếc neo.','Rèn neo trấn đảo',{ore:12,coin:45},'Ôn Dã thả neo vào lỗ thủng. Hộ thần quỳ xuống đỡ lấy đảo.']
 ],
 [
 ['Tiếng hát sai nhịp','Nghi đã không ngủ ba ngày. Một con cá voi phát âm tên nàng sai một dấu, và cứ mỗi lần như thế một ký ức biến mất.',
 ['Hát đệm cho Nghi','Hai giọng hòa làm một. Nghi chợt nhớ tên con thuyền của cha.',{xp:30,bond:2,good:1},'song'],
 ['Đổi ký ức lấy linh lực','Ngươi tỉnh dậy, mạnh hơn và không thể nhớ giọng của mẹ.',{xp:85,good:-2},'silence']],
 ['Hải đồ trắng','Trên giấy của Nghi có một hòn đảo chỉ hiện ra khi cả hai cùng nín thở.',
 ['Ghi lại tọa độ bằng máu','Bản đồ hiện ra cả khi thở. Nghi lặng lẽ băng tay cho ngươi.',{hp:-18,bond:2,mind:2},'chart'],
 ['Đưa thuyền vào giữa khoảng trắng','Một cái bóng khổng lồ lướt qua dưới đáy thuyền, để lại một vảy trăng.',{coin:55,xp:36},'scale']],
 ['Con mắt đại dương','Kình ngư mở mắt. Từng đợt sóng xô về phía ngôi đền. Nghi bảo ngươi nó chỉ đang mơ thấy mình mắc cạn.','Đánh thức bằng cổ ngữ',{mind:13,xp:55},'Ngươi hát đến sáng. Kình ngư thở ra vầng trăng nó nuốt từ thuở nhỏ.']
 ]
];
const letters=[
 ['Nếu ngươi trở lại bến, hãy nhận ra thuyền ta bằng miếng vá màu vàng.','Ta từng bỏ một người ở lại vì thiếu tiền đò. Đêm nào người ấy cũng đứng trong giấc mơ, đếm từng đồng.','Ta đã cất hai cái bát trong khoang. Chuyến cuối đừng đi một mình.'],
 ['Lá sen cuộn tròn nghĩa là sắp mưa. Ngươi đi xa nhớ mang áo.','Chính ta đã trồng gốc sen đầu tiên. Ta cứ ngỡ thuốc chữa được bệnh thì trồng bao nhiêu cũng tốt.','Hết mùa này ta muốn mở một trạm thuốc trên tàu. Để thuốc tự tìm đến người đau.'],
 ['Đừng đứng cuối gió khi ta rèn. Tàn lửa sẽ bám lâu trên tóc.','Ta nghe cha trong tiếng búa. Ta sợ nếu tắt lò sẽ không còn được nghe ông nữa.','Ta rèn xong chiếc chuông nhỏ rồi. Nó chỉ reo khi có người về nhà.'],
 ['Tiếng kình ngư đi dưới biển xa hơn tiếng người đi trên bờ.','Dưới vực có làng chài mà ai cũng quên tên. Riêng ngươi, vừa nghe đã khóc.','Nếu còn một ngày trước triều, ngươi hát bè thấp nhé. Phần cao để ta.']
];
const memories=[
 ['mercy','Những đứa bé từng đi chuyến tàu miễn phí đã lớn. Chúng đem thuyền nhà đến góp.',{coin:45}],
 ['profit','Chủ bến nhắc đến đặc quyền năm ấy. Hắn đòi ưu tiên lần nữa, trước mặt mọi người.',{good:-1}],
 ['both','Hai người được cứu đem tới hai nửa toa thuốc ghép thành một phương hoàn chỉnh.',{pill:2}],
 ['master','Không ai trồng lại sen. A Tảo phải đi bộ ba ngày mới tìm được hạt giống.',{herb:2}],
 ['rest','Cái bóng của Ôn Dã cúi chào ngươi. Nó đã rèn xong món quà gửi lại.',{ore:4}],
 ['shadow','Cái bóng trở về, đòi lương cho những đêm đứng lò.',{good:-1}],
 ['song','Nghi dạy cả bến hát đoạn bè của ngươi. Đêm ấy không ai gặp ác mộng.',{good:2}],
 ['silence','Con cá hát bằng giọng mẹ. Ngươi nghe, chẳng thấy thân quen.',{mind:1}]
];

const techniques=[
 ['Kiếm kết liễu','Gây một đòn cộng 26% máu địch đã mất.'],
 ['Hồi thiên đan','Hồi 33% máu tối đa và đánh bằng 65% công lực.'],
 ['Kính phản','Chặn đòn và đánh trả bằng công lực cộng 150% đòn địch.'],
 ['Định thân phù','Khóa một đòn địch và gây 80% công lực.'],
 ['Khúc chiến ca','Tích ngay 3 khí và gây 55% công lực.'],
 ['Huyết ảnh','Gây gấp đôi công lực và hút lại 38% sát thương.']
];

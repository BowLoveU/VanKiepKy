'use strict';

const Tales=(()=>{
 const names=['Vân Kinh','Trúc Hải','Lò Thiên Sơn','Đầm Mộng'];
 const arcs=[
  ['Lời khai dưới đáy kênh',18,
   'Ngươi đến kênh Ngự lúc một mái nhà vừa đổ xuống dòng nước cạn. Trên bờ, nha dịch giấu chiếc đục sau lưng, còn bia đá dưới kênh có mười bảy tên người đang rỉ nước. Một bà lão níu áo ngươi. “Đừng cho họ đục nữa, nhà ta kế tiếp.” Ngươi nhìn nhát đục còn mới rồi quay về kho thuyền. Người thợ khắc tên cuối cùng còn sống đang trốn ở đó.',
   [
    ['Tìm người thợ khắc','Trong kho thuyền, người thợ nhận đã bán tên người cho chủ cống để đổi lấy gạo cho con. Bà giữ bản rập, nhưng dấu tay bà cũng in rõ trên đó.','Người thợ trao chìa khóa kho cống rồi theo ngươi đến nhà thuyền.'],
    ['Đọc dấu đục dưới lòng kênh','Ba nét đục cuối đi ngược thớ đá. Kẻ sửa bia đã làm việc từ phía bên kia cánh cống, nơi chỉ người giữ chìa khóa công vụ mới vào được.','Ngươi lấy vệt rỉ sắt trên bậc cống làm mốc rồi lặn xuống tìm chỗ bọn họ giấu dụng cụ.']
   ],
   ['Đưa người làm chứng rời bến','Giữ dấu tên còn nguyên','Giữ bản rập dưới dấu ấn của hội thuyền hoặc tự chép khi nước chưa lên.'],
   'Đêm mở cống, ngươi đặt ngọn đèn giữa bàn để nhìn rõ mặt chủ cống. Ông đẩy chìa khóa về phía ngươi, hứa mở nước và dời những nhà sắp đổ nếu tấm bia biến mất. “Nhà còn thì người còn”, ông nói. Bên kia bàn, người thợ khắc tập đọc từng cái tên, cứ đến tên cuối lại vấp. Ngoài kia, dân bến đang ôm hành lý chờ tiếng cửa cống nâng lên.',
   [
    ['Buộc khai tên giữa bến','Trước cả bến, người thợ đọc đủ mười bảy tên. Triều đình cử người coi cống mới. Hai phường phải thay nhau vét bùn suốt mùa sau để giữ dòng nước thông.',4,8,{xp:36,good:1},'Bia đá được dựng ngang tầm mắt trẻ con. Người coi cống mới cho mở sổ nước ngay dưới bia.',4],
    ['Đổi bia lấy nhà và giấy tha','Cánh cống mở trước lúc triều lên. Những người mất nhà nhận đất mới, còn chủ cống giữ chức. Người thợ khắc đốt bản khai ở bếp nhà mình.',7,2,{coin:56},'Dãy nhà mới lên đèn từ đầu bến. Trên cửa nhà người thợ có khắc mười bảy vạch nhỏ.',1],
    ['Giao bản chứng cho hội thuyền','Hội thuyền giữ chìa cống theo phiên và chép tên vào sổ hàng. Người thợ khắc tự xin nhận phiên trực đầu để trả phần gạo từng lấy.',9,7,{xp:27,coin:24,good:1},'Một thuyền lạ đến đòi lệ phí cũ. Hội thuyền đưa sổ ra ngay trên cầu, buộc họ quay về tay không.',5]
   ]],
  ['Đứa trẻ trong sắc chỉ',25,
   'Ống tre rơi khỏi xe công vụ, lăn đến chân ngươi giữa phố. Ngươi nhặt sắc chỉ còn thơm mùi hồ, đọc thấy lệnh dỡ cả xóm Sậy mang tên đứa bé ở quán cơm đầu đường. Em đang tập viết trên mặt bàn dính nước, nét cuối giống hệt chữ ký trong lệnh. “Thầy bảo ký cho đẹp.” Em ngước nhìn ngươi, lo mình viết sai. Ngoài ngõ, người ta đã khiêng búa tới.',
   [
    ['Theo em về lớp cũ','Thầy giáo đã gỡ biển lớp. Sau chân bảng, em tìm ra một xấp bài tập với tên người sống lẫn người chết. Tất cả đều được sửa cùng một nét mực đỏ.','Em bọc bài tập của mình trong vạt áo rồi dẫn ngươi vào hẻm sau trường.'],
    ['Xem ấn và giấy ở nha môn','Từng nếp gấp trùng khớp với khay hong sắc của nha môn. Kẻ làm giả có thể in ấn triều đình, nhưng mực trên giấy lên màu trước cả ngày ghi ở đầu lệnh.','Ngươi lần theo dấu hồ giấy vào một gian nhà nhỏ chuyên hong ấn sắc.']
   ],
   ['Đưa em sang ở nhà bếp chung','Giữ giấy gốc và mực gốc','Tìm hai thứ đối chứng trước khi người coi kho khóa cửa.'],
   'Ngươi trở lại xóm Sậy khi vôi trên cột nhà chưa khô. Viên quan coi ấn chặn trước đội tháo dỡ, xin nhận lỗi và viết lệnh thay thế ngay tại chỗ. “Cho dân giữ nhà đã”, ông nói, tay lấm mực. Qua vai ông, ngươi thấy người thầy đẩy một xấp tên vào bếp than. Đứa bé đứng cạnh ngươi chợt nhận ra bài tập của bạn mình, đưa tay kéo mạnh vạt áo ngươi.',
   [
    ['Giữ xóm Sậy bằng lệnh thay thế','Ngươi giữ viên quan ở đầu xóm cho tới khi người cuối cùng nhìn thấy lệnh hủy. Thầy giáo rời thành trong chuyến thuyền sớm nhất.',6,3,{xp:31,coin:20},'Xóm Sậy dành gian nhà sát mé nước cho lớp học mới. Trò tự đóng sách và giữ sách ở nhà.',2],
    ['Đưa cả kho tên ra công đường','Nha môn hủy lệnh dỡ nhà sau ba phiên xét. Người dân nghỉ buôn để đi nhận mặt sắc giả. Hai viên chức phải tự tay tháo từng tờ lệnh mình đã treo.',-3,10,{xp:45,mind:1},'Người trong các xóm được xem sổ lệnh trước ngày thi hành. Vết vôi cũ vẫn nằm dưới nước sơn mới.',7],
    ['Lập sổ đối chiếu ở cả bốn bến','Mỗi bến giữ một trang giấy gốc để đối chiếu. Em viết tên mình dưới bản hủy lệnh, nét đầu nắn nót, nét cuối kéo dài quá lề.',8,8,{xp:28,good:2},'Những lá đơn đầu tiên từ xóm xa đến có đủ bốn dấu đối chiếu. Em bé nhận việc đọc tên cho người không biết chữ.',5]
   ]],
  ['Lời hứa của bụi trúc',18,
   'Ngươi vừa xuống chân dốc thì hoa tre rụng trắng cả vai. Trên núi vẫn xanh, nhưng tre cạnh nhà đã già đi cả một đời người. Trong bếp, một vại gạo mọc rễ xuyên nền đất. Cụ coi giống dùng dao chặt thử, rễ bật ra tiếng khóc trẻ đói. “Ta chỉ xin một mùa đủ ăn.” Cụ run rẩy chỉ về ruộng, nơi từng cắm thẻ tre năm mất mùa.',
   [
    ['Hỏi cụ coi giống về thẻ tre','Cụ moi một mẩu thẻ thứ hai từ ống tay. Lời xin được viết cả mặt sau: “Đến mùa trúc trổ, ruộng thuộc về kẻ giữ hạt.” Cụ từng tưởng kẻ giữ hạt là mình.','Cụ dẫn ngươi ra ruộng cạn và chỉ chỗ đã dùng lưỡi liềm chôn thẻ.'],
    ['Lần theo rễ dưới vại gạo','Rễ non bò về gian nhà từng dùng làm kho đói. Di vật dưới sàn còn dính vỏ trấu. Những nhà từng vay gạo đều có chỗ rễ chui qua bậc cửa.','Ngươi đánh dấu những đoạn rễ còn sống. Đầu nào cũng quay về kho đói.']
   ],
   ['Dời giống sang nền đá','Ươm hạt từ hai nhà cùng vay','Lấy thuốc dưỡng mầm để thử xem lời hứa có theo hạt sang ruộng mới.'],
   'Ngươi đẩy cửa kho nhưng thân tre đã chẹn ngang lối. Từ trong đốt rỗng, tiếng người cân gạo nhắc lại lời khắc trên thẻ, đòi ruộng đúng kỳ hẹn. Cụ coi giống chống tay lên cửa, không dám nhìn dân làng vừa kéo tới. Một người đặt phần gạo cuối cùng xuống chân ngươi. “Trả bằng thứ này được không?” Ngươi nghe rễ tre cựa dưới đất, tiến thêm về phía những thửa ruộng còn xanh.',
   [
    ['Nhổ rễ, để ruộng nghỉ một mùa','Ngươi cùng người làng nhổ luống tre đến sáng. Nhà còn gạo chia cho nhà mất giống. Sang đông, cả xóm học cách làm luống cao trên bùn cũ.',-4,7,{xp:34,hp:-8,good:2},'Vụ đậu đầu tiên mọc trên ruộng cạn. Bữa cơm mừng vụ được nấu bằng chiếc vạc của kho đói năm xưa.',9],
    ['Dành một thửa làm kho hạt chung','Tiếng người cân gạo im khi từng nhà đổ hạt vào cùng một máng. Cụ coi giống giao thẻ tre cho trẻ con dùng làm thước học.',7,4,{xp:23,herb:5},'Kho chung xuất hạt cho một nhà vừa cháy bếp. Tên họ nằm ở mục “đã nhận”, phía dưới có chỗ để họ tự ghi ngày trả.',4],
    ['Dời rễ sống qua bờ đá','Hạt ươm chứng tỏ lời hứa theo người từng vay. Hai nhà cùng sang tên kho, rồi dẫn phần rễ còn sống ra thửa đá để giữ đất cho cả xóm.',9,8,{xp:26,herb:4,good:1},'Bờ đá nay có măng mọc vừa đủ che lối gió. Sổ kho dành một hàng trống cho người làng khác gặp mất mùa.',4]
   ]],
  ['Ngày gió quay lại',28,
   'Sợi diều rơi xuống trước mặt ngươi dù trời Trúc Hải không một gợn mây. Guồng nước đứng im, người giữ ruộng lấy hết sức đẩy cũng không nhúc nhích. Trên đồi, gian nhà đan bằng lạt phồng lên rồi xẹp xuống. Ngươi đến gần, nghe tiếng ho mắc trong vách. “Ông ấy ho như thế trước đêm bão.” Người đàn bà ôm bó lạt đứng sau ngươi, mắt không rời khe cửa khép.',
   [
    ['Chờ người đan nhà về','Người đan để ngươi đứng cạnh giàn lạt. Bà nhận đã giữ hơi chồng trong vách nhà. Lạt cũ đang trót giữ cả gió mới cùng tiếng ho của người đàn ông.','Bà chỉ cách buộc một nút lạt có thể mở bằng hai đầu ngón tay.'],
    ['Đo sức nén của gió trong vách','Mỗi lần guồng nước lắc, nhà phồng lên một đốt lạt. Nếu vách vỡ cùng lúc, mọi luồng gió sẽ dội trở xuống thung lũng.','Ngươi ghi nhịp vách phồng trên bậc đá và tính được lúc áp lực yếu nhất.']
   ],
   ['Hạ guồng để dân sửa mái','Thử thoát gió từng nút','Cần hiểu luồng khí hoặc có người quen phụ giữ vách.'],
   'Ngươi áp tay vào vách lạt, cảm thấy từng nút buộc đang cứa sâu vào lòng bàn tay. Qua khe hở, bóng một người cúi xuống tìm then cửa. Ba tiếng gõ vang lên, người đan nhà lập tức bước tới. “Chờ ta một chút nữa.” Bà nói với vách. Ngoài đồi, lúa bắt đầu ngả vì sức ép dưới đất. Ngươi phải giữ bà lại khi cả gian nhà nhấc khỏi nền một gang tay.',
   [
    ['Cắt vách phía khe núi','Gió phóng qua khe, cuốn phăng giàn phơi của mấy nhà. Người đan nhặt được chiếc khuy áo trong lớp lạt rối. Tiếng ho dứt.',-4,7,{xp:42,hp:-10,mind:1},'Người làng dựng giàn phơi thấp hơn. Người đan sửa mái cho các nhà bị gió quật rồi trở về mở cửa gian nhà trống.',7],
    ['Mở đường gió quanh thung lũng','Tốn hết số lạt dự trữ mới làm được máng gió. Hơi người trong vách thoát ra theo luồng đầu tiên. Những đứa bé thả diều ở bên kia đồi báo gió đã về.',7,4,{xp:28,coin:25},'Cả thung lũng góp tre dựng một mái hiên đón gió ở chỗ nhà cũ. Buổi chiều có người đem lá đến hong.',4],
    ['Mở vách theo nhịp người đan','Bà tháo từng nút khi giàn lạt vừa xẹp. Gió chạy qua tay bà thành từng dòng mảnh. Tiếng ho đổi thành một hơi thở dài rồi tan hẳn.',10,8,{xp:34,mind:1,good:1},'Guồng nước giữ một nút lạt dễ tháo cạnh ổ trục. Người đan dạy bọn trẻ tự mở nút mỗi khi mùa gió đổi.',4]
   ]],
  ['Mẻ thép cuối mùa tuyết',20,
   'Nước bể tôi bắn lên áo ngươi khi thợ lò kéo thanh thép đỏ ra ngoài. Từ lõi thép vọng tiếng cuốc, ngừng một nhịp rồi gõ tiếp. Người đưa than bỏ cả sọt xuống, ghé tai nghe đến cháy sém tóc mai. “Chị ta vẫn gõ thế để gọi đổi ca.” Chủ lò vội lấy vải phủ thanh thép, xin giữ kín tới ngày giao hàng. Ngươi giữ mép vải lại trước khi tiếng gõ tắt.',
   [
    ['Theo phu than xuống hầm cũ','Người đưa than lần được đường tới một vỉa quặng mới mọc. Quặng cuộn thành hình thang dưới chân hai người, mỗi bậc dài đúng bằng một nhịp cuốc.','Ngươi cùng phu than kê lại cột chống và tìm được một luồng hơi từ hầm cũ.'],
    ['So thanh thép với khuôn đầu','Khuôn thép ăn mòn vào đúng chỗ ghi sổ thợ. Đường rỗng chạy từ khuôn xuống bếp lò, vừa đủ truyền tiếng gõ tới bể tôi.','Thử khuôn bằng một mẩu quặng nguội, ngươi nghe cùng một người gõ trả lời.']
   ],
   ['Đổi ca lò, giữ người ngoài hầm','Dựng miệng thoát hơi bằng quặng','Bọc luồng hơi bằng vật liệu chịu nhiệt để có đường đưa thợ ra.'],
   'Lửa lò hắt đỏ những gương mặt bám bụi than. Ngươi vừa đặt khuôn xuống thì tiếng gõ đổi từ ba tiếng sang một, chậm đến mức ai cũng nín thở đợi. Người đưa than quỳ bên miệng dẫn, gọi chị cố giữ cửa hầm. Muốn phá lớp quặng quanh cô, phải tháo thép nóng đúc lại ngay đêm nay. Chủ lò tháo găng tay, nhìn dấu giao hàng trên khuôn rồi chờ ngươi quyết định.',
   [
    ['Đổ cả mẻ thành cột chống','Các cột chống giữ được mái hầm đúng lúc người cuối cùng chui ra. Chủ lò mất hợp đồng và mang chăn của mình đắp cho thợ nằm trên xe than.',-4,9,{xp:37,atk:2,good:1},'Dưới hầm mỗi cột có một tên. Người từng bị vùi kiểm tra cột trước ca rồi mới để phu mới xuống.',8],
    ['Đúc rãnh dẫn thép trở lại bể','Cả nhóm kéo được thợ ra bằng một đường hẹp. Mẻ hàng giao đủ, nhưng lò phải trả phần tiền công cao nhất cho những người chờ dưới hầm.',6,3,{xp:22,coin:48},'Những người trở lại làm thuê được quyền từ chối xuống hầm khi chưa nhìn thấy sổ gia cố.',2],
    ['Chia thép thành cột và thang','Miệng thoát hơi giữ được cửa lò mở lâu hơn một nhịp cuốc. Đủ thép để đúc thang vuông nấc, đủ quặng để chủ lò giữ được một nửa hợp đồng.',8,8,{xp:31,atk:2,ore:2},'Phu than dựng một xưởng đúc thang ở chân núi. Hai kiện đầu gửi vào hầm, trên kiện ghi giá lấy bằng đúng tiền sắt.',4]
   ]],
  ['Bếp lửa trên vai núi',31,
   'Ngươi hơ tay trước bếp thì một bông tuyết rơi vào, cháy đỏ rồi cuốn theo cả hơi ấm cuối cùng. Trưởng trạm vội phủ tro, bảo mọi bếp dưới núi đều mượn lửa từ trạm canh trên đèo. Người gác cuối cùng đã mất. “Trên đó còn ai châm dầu?” Ngươi hỏi. Ông không đáp, chỉ đưa ngươi chiếc áo bông. Giữa đỉnh núi trắng xóa, chân đèn cạn dầu vẫn giữ một đốm ấm.',
   [
    ['Lên đèo qua đường gác','Bà góa người gác ngồi vá áo trước trạm. Bà kể người gác từng lấy lửa từ bếp mình cho khách lỡ đường, rồi mỗi nhà đều tự đến nối một đoạn bấc.','Bà cùng ngươi đi kiểm sổ khách. Người qua đèo được chia lửa cho tới hôm trạm vắng.'],
    ['Tìm nguồn ấm trong mạch đá','Một vết cạy mới rạch ngang mạch đá ấm. Hơi ấm từng thoát đều qua bốn ống dẫn, ba ống đã bị thợ săn gỡ ra đem bán.','Ngươi nhấc viên đá nứt lên và tìm ra mạch ấm thứ hai, chạy sát chân trạm.']
   ],
   ['Dồn người về trạm sớm','Mắc lại đường dẫn lửa','Dùng đá và thảo dược giữ những đường dẫn khỏi nứt vì đổi nhiệt.'],
   'Ngươi đi một vòng quanh trạm, đếm khách co ro dưới ngọn đèn. Bà góa xé vạt áo bện thêm bấc, nhưng lửa chỉ cao lên thoáng chốc. Dưới núi, từng bếp đá tắt dần, người làng bắt đầu chuyển giường vào kho. “Mang xuống thì khách đêm nay thấy đường nào?” Một người hỏi. Ngươi nhìn màn tuyết nuốt mất cọc mốc ngoài cửa. Ngọn lửa này chỉ đủ giữ đèo hoặc sưởi thêm một mái nhà.',
   [
    ['Đem đèn xuống kho làng','Nhà kho ấm lại từ nền, rồi từng nhà tới hong chăn. Trạm trên đèo phải đóng cửa tới lúc tuyết tan. Người dân căng dây chỉ đường tới kho cho khách muộn.',5,5,{xp:32,hp:24,good:1},'Trên tường kho có một hàng móc cho khách lạ treo áo. Mỗi nhà cử người đi dò dây một lần trong mùa tuyết.',3],
    ['Giữ đèn đèo, thuê người tải than','Đèn báo đường sáng suốt mùa. Làng đổi công với các đoàn qua núi để kéo than về. Vài mái nhà vẫn bỏ trống sau những trận tuyết lớn.',-2,9,{xp:30,coin:47},'Ba quán trọ góp lò than đặt ở chỗ rẽ. Người đưa than được ngủ trong trạm với khách đầu tiên của đêm.',5],
    ['Chia mạch lửa cho làng và đèo','Ống đá mới giữ được nhiệt dưới lớp tuyết. Bà góa thắp lửa ở trạm, chờ người dưới làng thắp đèn báo bếp đã bén.',9,8,{xp:36,max:8,hp:20},'Dưới kho có thêm một bàn dài. Người đi đèo để đồ khô trên bàn, người ở làng để lại một phần cho chuyến sau.',5]
   ]],
  ['Bến đò không có bóng',18,
   'Ngươi dừng trước nhịp cầu mới, thấy bóng mình ngắn lại dù mặt trời chưa dịch. Người lái đò ném sào chắn đường, bảo ai bước lên đó cũng mất bóng. Ông thú nhận đã nhận tiền chở những chiếc bóng sang bờ bên kia. “Ta thấy thằng con mình trong số ấy.” Ông cúi xuống gỡ nút dây vốn đã tháo xong. Ngươi nhìn mặt nước, nơi một dáng người đang đứng chờ mà không có thuyền.',
   [
    ['Ngồi chung chuyến đò đêm','Người lái giữ tiền công trong một vỏ ốc. Từng đồng có rìa sắc như răng người. Ông sẽ chèo qua nếu được gặp con; dưới gầm đò, có vật vừa gõ vào mũi ba lần.','Ngươi hỏi ngày tháng từng chuyến. Người lái nhớ rõ chuyến có bóng con mình.'],
    ['Dò chân nhịp cầu mới','Nhịp cầu vừa đặt đè lên dấu chống sào cũ. Dưới đó căng một sợi dây gắn những vật chủ nợ lấy từ hành khách, kể cả chiếc lược của người đã bỏ làng.','Ngươi luồn dây từ chân cầu xuống một cọc cũ để giữ được đường về.']
   ],
   ['Chặn khách ở đầu cầu','Gỡ vật cầm tên người','Cần nhẫn nại dò dây hoặc có đủ linh thảo để soi vật trong nước.'],
   'Ngươi theo người lái bước xuống bến thấp hơn mặt nước. Trên đầu, cá bơi qua bóng đèn lồng mà không làm ướt tim đèn. Người cho vay chỉ vào các bóng đang đợi, bắt ông chọn con mình hoặc tất cả những người còn lại. “Ta chở họ tới đây.” Ông đặt mái chèo xuống, hai vai sụp hẳn. Chiếc lược mắc trên dây bỗng tách đôi. Ngươi nghe từ bóng người con một tiếng gọi rất nhỏ.',
   [
    ['Cắt nhịp cầu và thả các bóng','Những chiếc bóng chạy qua nước bằng chân người. Con trai người lái bước lên bờ sau cùng, trả món nợ đầu bằng cách giao lại chiếc lược đã dùng làm tin.',4,8,{xp:39,hp:-5,good:1},'Dân bến dùng gỗ cầu cũ làm ghế chờ. Người lái đò ghi giờ sang sông cho khách đứng ngoài vệt đèn.',4],
    ['Mua lại quyền qua bến','Người cho vay nhận tiền rồi trả từng bóng tại chỗ cân. Người lái được gặp con và nhận ra cậu đã lấy tên khác ở bờ bên kia.',6,3,{coin:-57,xp:25,mind:1},'Quán cạnh bến thay vỏ ốc đựng tiền bằng hòm có tên người giữ. Người lái gửi thư đầu tiên cho con theo chuyến đò sớm.',3],
    ['Đưa vật cầm về tay chủ','Ngươi đọc từng cái tên từ vật cầm. Người ở cả hai bờ đồng thanh nhận đồ; nước lấp bến thấp ngay khi chủ nợ mất vật cuối cùng.',9,8,{xp:31,herb:3,good:1},'Chiếc lược gãy nằm sau lưng ghế của người lái. Con trai ông trở về vá mái thuyền vào ngày chiếc ghế vừa được sơn.',5]
   ]],
  ['Chợ đổi một giấc mơ',34,
   'Ngươi ghé chợ nổi, hỏi ngày về bến thì không ai nhớ tên ngày trên lịch. Họ trả tiền quầy bằng giấc mơ, đêm xuống dần quên cả mặt người bên cạnh. Bà bán canh đặt trước ngươi bát nước trong, dưới đáy hiện gương mặt cháu gái. Cô bé đứng sát bà kéo tay áo. “Cháu ở đây mà.” Bà vuốt tóc em, gọi nhầm một cái tên khác. Ngươi đặt thìa xuống, chưa thể rời thuyền.',
   [
    ['Giúp bà tìm giấc mơ gốc','Bà nấu lại món canh cô cháu thích. Khói vẽ ra một đường từ nắp nồi đến thúng người bán vải. Trong thúng có những giấc mơ đã cắt thành từng tấm.','Ngươi tìm được một giấc có nửa gương mặt và ngày tháng còn nguyên.'],
    ['Đọc đường chỉ trên quầy vải','Giữa các sợi chỉ có những chỗ đứt không đều, như thương hồ cố tình cắt bỏ tên người trả nợ khỏi giấc mơ. Một cuộn vải thô còn giữ nguyên đầu sợi.','Ngươi nhờ người bán hong cuộn vải trước cửa rồi nhận ra người đang giữ tên các con nợ.']
   ],
   ['Gọi khách đã đổi mơ về chợ','Se chỉ, nối tên với giấc đã bán','Cần đủ định lực hoặc thảo dược để giữ tên trong lúc thắt nút.'],
   'Người bán vải mang thúng tới bên mạn thuyền, đặt trước ngươi những mảnh mơ gấp vuông vức. Ông nhận trả lại phần đã cắt nếu chợ giữ cho mình một quầy. Bà bán canh đưa tay chạm vào một mảnh rồi rụt lại, sợ nhận nhầm đời người khác. Cô bé nhấc nắp nồi, gọi đúng tên món canh mẹ từng nấu. “Bà nhớ không?” Hơi nước che mặt bà trong lúc cả chợ chờ câu trả lời.',
   [
    ['Chấm dứt việc đổi giấc mơ','Chợ bỏ một dãy quầy và dùng tiền thuê vải trả lại các giấc tìm được. Bà vẫn gọi nhầm tên cháu vài lần mỗi sớm, rồi nhớ ra trước khi bưng bát canh.',-3,10,{xp:43,mind:1,good:1},'Trên lịch mới có ngày họp riêng cho người đi tìm mộng cũ. Họ ngồi quanh nồi canh đến lúc có chuyện để kể.',8],
    ['Để quầy lại và đòi trả giấc nguyên','Những người nhận giấc phải tự khai tên. Ông bán vải cắt phần chỉ giữ lại cho họ. Chợ đông thêm, và tên người vay được ghi ở mặt trước cuộn vải.',7,3,{xp:23,coin:48},'Quầy vải bán thêm chỉ thường. Cô bé tự viết một bảng nhỏ chỉ những người đã nhận lại đủ giấc.',2],
    ['Để cả chợ tự nối từng giấc','Người đã bán gỡ tên khỏi thúng rồi thắt vào sợi mình nhận ra. Ông bán vải cầm đèn cho bà cụ tìm tới đoạn cuối của câu ru.',9,8,{xp:32,mind:1,good:2},'Cô bé ăn canh dưới một dãy đèn mới. Ông bán vải nay nhận sửa áo và gọi tên khách trước khi lấy số đo.',5]
   ]]
 ];

 const contacts=[
  [1,'Đỗ Khả'],[0,'Mộc Miên'],[3,'Nguyễn Vân Châu'],[2,'Tạ Lam'],
  [4,'Chu Tầm'],[5,'Lê Nhạn'],[6,'Phạm Diệp'],[7,'Bùi Mộng Chi']
 ];
 const methods=[
  [()=>Stats.values()[3]>=9,'ngộ tính 9',{coin:-43},'43 linh thạch'],
  [()=>Stats.values()[3]>=12,'ngộ tính 12',{coin:-60},'60 linh thạch'],
  [()=>s.path===1||Stats.values()[3]>=9,'Đan tu hoặc ngộ tính 9',{herb:-3},'3 linh thảo'],
  [()=>s.level>=2,'Cảnh giới thứ 3',{ore:-3,herb:-1},'3 quặng và 1 linh thảo'],
  [()=>s.level>=2,'Cảnh giới thứ 3',{ore:-4},'4 quặng'],
  [()=>s.level>=3,'Cảnh giới thứ 4',{ore:-3,herb:-3},'3 quặng và 3 linh thảo'],
  [()=>s.path===4||Stats.values()[3]>=10,'Âm tu hoặc ngộ tính 10',{herb:-3},'3 linh thảo'],
  [()=>Stats.values()[3]>=15,'ngộ tính 15',{herb:-4},'4 linh thảo']
 ];
 const goods={coin:'linh thạch',herb:'linh thảo',ore:'quặng'};
 const saved=()=>s.w.tales;
 const local=()=>s.land*2;
 const isShort=(effects)=>Object.entries(effects)
  .filter(([key,n])=>goods[key]&&n<0&&s[key]<-n)
  .map(([key,n])=>(-n)+' '+goods[key]).join(', ');
 const note=(i)=>saved().records[i];
 const canCall=(i)=>typeof Folk!=='undefined'&&typeof Folk.score==='function'&&Folk.score(contacts[i][0])>=20;
 const call=(i,delta)=>{
  if(typeof Folk!=='undefined')Folk.bond(contacts[i][0],delta);
 };
 const passed=(i)=>note(i).stage===3;
 const history=(i)=>arcs[i][6][note(i).result];
 const previous=(i)=>i%2===1&&passed(i-1);
 const epilogueAge=(record)=>record.doneAt+4+record.result;
 const count=(a,b)=>[a,b].filter(passed).length;
 const init=()=>{
  s.w.tales={
   view:-1,
   records:arcs.map(()=>({stage:0,route:-1,proof:false,result:-1,doneAt:0,echoed:false}))
  };
 };
 const solved=()=>saved().records.filter((record)=>record.stage===3).length;
 const tick=()=>{
  for(let i=0;i<arcs.length;i++){
   const record=note(i);
   if(!passed(i)||record.echoed||s.age<epilogueAge(record))continue;
   const [, , , , ,after,delta]=history(i);
   record.echoed=true;
   s.w.region[Math.floor(i/2)]+=delta;
   log('Tin về '+arcs[i][0].toLowerCase(),after+' Thịnh vượng +'+delta+'.');
  }
 };
 const chronicle=()=>arcs.flatMap(([title],i)=>{
  const {stage,route,echoed}=note(i);
  if(!stage)return [];
  if(stage<3)return [title+' · '+(stage===1?arcs[i][3][route][0]:'Chờ quyết định cuối')];
  const [ending,,,,,after]=history(i);
  return [title+' · '+ending+(echoed?' · '+after:'')];
 });
 const summary=()=>{
  const i=local();
  const opened=[i,i+1].filter(j=>!passed(j)&&s.age>=arcs[j][1]).length;
  return solved()+'/'+arcs.length+' chuyện đã khép · '+opened+' chuyện có thể theo tại đây';
 };
 const close=()=>{saved().view=-1};
 const now=(i,stage)=>s.land===Math.floor(i/2)&&s.age>=arcs[i][1]&&note(i).stage===stage;
 const start=(i,route)=>{
  if(!now(i,0))return;
  const [title,,,[approachA,approachB]]=arcs[i];
  const record=note(i);
  const [label,,outcome]=[approachA,approachB][route];
  record.route=route;
  record.stage=1;
  wYear(title+' · '+label,outcome,route===0?{xp:17,coin:12}:{xp:23});
 };
 const prepare=(i,source,effect={})=>{
  if(!now(i,1)||isShort(effect))return;
  const [title,,,,[fallback,action]]=arcs[i];
  const record=note(i);
  record.proof=Boolean(source);
  record.stage=2;
  if(source===contacts[i][1])call(i,3);
  wYear(title+' · '+(source?action:fallback),source
   ? 'Ngươi đã chuẩn bị: '+source+'. Giờ có thể đem việc đã dò rõ ra trước mặt mọi người.'
   : 'Ngươi dành một mùa thu xếp cho người trong cuộc. Đến ngày hẹn, họ đã có mặt.',
   {xp:source?22:19,...effect});
 };
 const finishArc=(i,ending)=>{
  if(!now(i,2)||ending===2&&!note(i).proof)return;
  const [label,outcome,region,renown,effect]=arcs[i][6][ending];
  if(isShort(effect))return;
  const record=note(i);
  record.stage=3;
  record.result=ending;
  record.doneAt=s.age;
  s.w.region[s.land]+=region;
  s.w.renown+=renown;
  call(i,ending===1?1:4);
  if(ending===2&&typeof Guild!=='undefined'&&Guild.rank()>0)Guild.credit(3);
  wYear(arcs[i][0]+' · '+label,outcome,effect);
 };
 const page=()=>{
  const i=saved().view;
  const here=local();
  const title='Chuyện ở '+names[s.land];
  if(i!==here&&i!==here+1){
   return {
    title,
    body:'Mỗi chuyện kéo dài qua ba lần hành động. Ngươi có thể lên đường rồi quay lại tiếp tục. Những quyết định đã thành sự thật sẽ còn theo năm tháng.',
    options:[here,here+1].map(j=>{
     const [name,age]=arcs[j];
     const {stage}=note(j);
     return {
      t:name,
      sub:['Manh mối đầu tiên','Đang dò hỏi','Đến lúc quyết định','Xem kết cục'][stage],
      lock:s.age<age?'Tin đến khi ngươi '+age+' tuổi.':false,
      cmd:()=>{saved().view=j}
     };
    })
   };
  }
  const [name,,intro,approaches,[baseline,action,detail],climax,endings]=arcs[i];
  const {stage,route,proof,echoed}=note(i);
  const back={t:'Về chuyện trong vùng',cmd:close};
  if(stage===0){
   const callback=previous(i)?' Người từng gặp ngươi trong chuyện “'+arcs[i-1][0]+'” sẵn lòng góp sức.':'';
   return {title:name,body:intro+callback,options:[
    ...approaches.map(([label],a)=>({t:label,cmd:()=>start(i,a)})),back
   ]};
  }
  if(stage===1){
   const [skill,qualification,cost,price]=methods[i];
   const contact=contacts[i][1];
   const hasHelp=canCall(i);
   const alreadyKnown=previous(i);
   const free=skill()||hasHelp||alreadyKnown;
   const source=skill()?'Công phu của ngươi':hasHelp?contact:'Người trong chuyện trước';
   return {title:name,body:approaches[route][1],options:[
    {t:baseline,sub:'Có thể đi tiếp ngay tới lựa chọn cuối.',cmd:()=>prepare(i,'')},
    {t:action+' bằng vật liệu',sub:detail+' Tốn '+price+'.',
     lock:isShort(cost)?'Cần '+isShort(cost)+'.':false,cmd:()=>prepare(i,'Vật liệu đã sắm',cost)},
    {t:action+' nhờ công phu hoặc người quen',
     sub:free?source+' có thể giúp ngay.':'Cần '+qualification+', thân tình 20 với '+contact+
      (i%2?' hoặc đã hoàn tất chuyện trước trong vùng.':'.'),
     lock:!free?'Chưa đủ điều kiện.':false,cmd:()=>prepare(i,source)},
    back
   ]};
  }
  if(stage===2){
   return {title:name,body:climax,options:[
    ...endings.map(([label,,region,renown,effects],ending)=>({
     t:label,
     sub:'Thịnh vượng '+(region>0?'+':'')+region+' · Danh vọng +'+renown+
      (effects.coin<0?' · Tốn '+(-effects.coin)+' linh thạch':''),
     lock:ending===2&&!proof?'Cần hoàn thành việc chuẩn bị ở bước trước.':
      isShort(effects)?'Cần '+isShort(effects)+'.':false,
     cmd:()=>finishArc(i,ending)
    })),back
   ]};
  }
  const [label,outcome,,,,after]=history(i);
  return {title:name+' · '+label,body:outcome+(echoed?'\n\n'+after:''),options:[back]};
 };
 const valid=(w)=>{
  const data=w?.tales;
  if(!data||!Number.isInteger(data.view)||data.view< -1||data.view>=arcs.length||
   !Array.isArray(data.records)||data.records.length!==arcs.length)return false;
  return Array.from(data.records).every((record,i)=>{
   if(!record||!Number.isInteger(record.stage)||record.stage<0||record.stage>3||
    typeof record.proof!=='boolean'||typeof record.echoed!=='boolean')return false;
   const {stage,route,proof,result,doneAt,echoed}=record;
   if(stage===0?route!==-1:!(route===0||route===1))return false;
   if(stage<2&&proof)return false;
   if(stage<3)return result===-1&&doneAt===0&&!echoed;
   return [0,1,2].includes(result)&&(result!==2||proof)&&Number.isInteger(doneAt)&&doneAt>=arcs[i][1];
  });
 };
 return {init,tick,page,summary,valid,chronicle,solved};
})();

'use strict';

const Tales=(()=>{
 const names=['Vân Kinh','Trúc Hải','Lò Thiên Sơn','Đầm Mộng'];
 const arcs=[
  ['Lời khai dưới đáy kênh',18,
   'Mỗi nhát đục dưới kênh Ngự làm một nóc nhà trên bờ nghiêng thêm chút nữa. Đến nhát thứ ba, mái ngói đổ ầm. Bà cụ cạnh ngươi cuống cuồng lục tìm kính. “Đọc hộ ta, tên kế là ai?” Mười bảy cái tên rịn nước trên bia. Người lính ở nha môn giấu chiếc đục sau lưng. Từ kho thuyền, một bàn tay vẫy ngươi rồi rụt vào.',
   [
    ['Tìm người thợ khắc','Người thợ trải tờ giấy in lại chữ trên bia. “Một tên một đấu gạo. Con ta ăn hết mùa đó.” Bà lấy tay áo chùi mãi dấu tay mình in dưới dấu chủ cống.','Bà tháo chìa kho cống khỏi cổ, nhờ ngươi đi trước. Ra tới cửa nhà thuyền, bà đã theo kịp.'],
    ['Xem dấu đục dưới lòng kênh','Ngươi miết tay lên ba nét đục ngược thớ. Muốn đưa đục theo chiều này phải đứng sau cửa cống khóa bằng chìa khóa của quan coi cống.','Theo vệt gỉ trên bậc đá, ngươi lặn xuống tìm hốc cất đục.']
   ],
   ['Đưa người làm chứng rời bến','Giữ lại đủ tên trên bia','Nhờ hội thuyền đóng dấu vào bản in hoặc tự chép lại trước khi nước lên.'],
   'Chủ cống thả chìa vào bát. “Đập bia đi. Đêm nay ta mở nước, mai cấp đất dựng nhà.” Người thợ ngồi ngoài quầng đèn đọc nhẩm mười bảy tên. Đến tên cuối bà cứ lắp bắp. Bà cụ lúc chiều đeo kính cho bà. “Tên tôi đấy, chị cứ đọc.” Ngoài sân, nước đã chạm đáy những quang gánh chờ đi.',
   [
    ['Buộc khai tên giữa bến','Người thợ đọc tên cuối bằng một hơi dài. Quan coi cống mới về khi bùn đã lấp nửa kênh. Hai phường gánh bùn thay phiên hết một mùa.',4,8,{xp:36,good:1},'Trẻ con tập đánh vần trên bia thấp. Ngay dưới chân bia, sổ nước mở sẵn cho cha mẹ chúng xem.',4],
    ['Đổi tấm bia lấy nhà và giấy tha tội','Nước về kịp con triều. Chủ cống còn ghế, dân bến có nền nhà mới. Người thợ châm bếp bằng bản khai của mình.',7,2,{coin:56},'Đêm tân gia, ngươi nhận ra mười bảy vạch nhỏ bên khuôn cửa người thợ. Vạch cuối còn dính bụi đá.',1],
    ['Giao bằng chứng cho hội thuyền','Hội thuyền chép tên vào sổ hàng, truyền chìa theo ca. Người thợ nhận ca đầu. “Để ta trả dần mấy đấu gạo.”',9,7,{xp:27,coin:24,good:1},'Thuyền thu phí cũ cập bến. Một tay chèo mở sổ hỏi tiền vào mục nào. Họ nhổ neo trước khi mực kịp mài xong.',5]
   ]],
  ['Đứa trẻ trong sắc chỉ',25,
   '“Con ký lệnh dỡ nhà mình từ bao giờ?” Bà bán cơm giật tờ sắc ngươi vừa nhặt cạnh xe công vụ. Đứa nhỏ ngơ ngác lấy nước viết tên lên bàn. Đúng nét móc dài quá lề trên lệnh phá xóm Sậy. “Thầy khen con viết đẹp nhất lớp mà.” Đầu ngõ đã vang tiếng thử búa.',
   [
    ['Theo em về lớp cũ','Biển lớp đã tháo. Em chui xuống chân bảng kéo ra xấp bài tập ghi tên cả người đã chết. Thầy chữa đỏ đúng một nét trên mỗi tờ.','Em bọc giấy vào áo, dắt ngươi đi theo lối học trò vẫn dùng khi trốn học.'],
    ['Xem ấn và giấy ở nha môn','Nếp gấp vừa khay hong sắc ở nha môn. Dấu quan thật. Riêng mực đã ngả màu từ trước ngày ghi ở đầu lệnh.','Ngươi men theo vệt hồ dán từ khay hong tới chỗ người ta cất giấy thừa.']
   ],
   ['Đưa em sang ở nhà bếp chung','Giữ giấy gốc và mực gốc','Tìm hai thứ đối chứng trước khi người coi kho khóa cửa.'],
   'Quan giữ ấn đứng chắn búa, kê giấy lên lưng lính để viết lệnh hủy. “Cứu nhà trước đã, tội ta nhận sau.” Đứa nhỏ bấu tay ngươi. Qua vai quan, thầy nó đang nhét từng nắm giấy vào lò. Một góc giấy vẽ con dế cong lên trong lửa. “Bài của bạn con! Bạn ấy còn có mỗi tờ đó thôi.”',
   [
    ['Giữ xóm Sậy bằng lệnh thay thế','Ngươi bắt quan đọc lệnh hủy đến khi người cuối xóm nghe rõ. Búa hạ xuống. Chuyến đò rạng sáng chở thầy đi mất.',6,3,{xp:31,coin:20},'Lớp mới nhìn ra mé nước. Tan học, đứa nào cũng ôm vở về nhà, kể cả hôm trời mưa.',2],
    ['Đưa cả kho tên ra công đường','Ba phiên xử, chợ nghỉ ba ngày để người dân đi nhận mặt sắc giả. Nha môn hủy lệnh. Hai viên chức cầm thang tự bóc từng tờ mình dán.',-3,10,{xp:45,mind:1},'Người có tên trong kho lần lượt đến lĩnh lại bài. Có ông già ngồi bệt xuống thềm tập viết lại tên cha.',7],
    ['Lập sổ đối chiếu ở cả bốn bến','Mỗi bến giữ một trang gốc. Em ký dưới bản hủy lệnh, cố tình kéo nét cuối dài đến tận mép bàn.',8,8,{xp:28,good:2},'Lá đơn giả đầu tiên bị trả lại ngay bến. Người so chữ là đứa trẻ từng vẽ dế bên lề.',5]
   ]],
  ['Lời hứa của bụi trúc',18,
   'Hoa tre rơi trắng nắp vại gạo. Ngươi mở ra, thấy rễ đã xuyên qua cả đáy sành. Cụ coi giống chặt thử một nhát. Từ vết cắt bật lên tiếng trẻ đòi cơm. “Năm đó ta chỉ xin đủ ăn đến vụ sau.” Ngoài đồng, thẻ tre cắm từ năm đói đang lần lượt nhú mầm.',
   [
    ['Hỏi cụ coi giống về thẻ tre','Cụ giấu nửa thẻ trong tay áo. Mặt sau còn lời hẹn khi tre trổ hoa, người giữ hạt được lấy ruộng. “Ta cứ ngỡ hạt ở trong tay ta.”','Cụ đỡ vai ngươi đi ra ruộng, chỉ từng chỗ ngày xưa có người xếp hàng lĩnh gạo.'],
    ['Lần theo rễ dưới vại gạo','Dưới nền kho cứu đói còn trấu dính trong rãnh. Mỗi rễ từ đấy bò đi đều chui qua bậc cửa một nhà từng vay thóc.','Ngươi buộc sợi lạt vào từng đầu rễ, lần ngược về chỗ chúng gặp nhau.']
   ],
   ['Dời giống sang nền đá','Ươm hạt từ hai nhà cùng vay','Lấy thuốc dưỡng mầm để thử xem lời hứa có theo hạt sang ruộng mới.'],
   'Thân tre phình to chẹn cửa kho. Trong ống rỗng có người gõ đấu đong gạo. “Đến hẹn. Giao ruộng.” Cụ coi giống bốc nắm gạo cuối chìa qua khe. Một hạt rơi xuống, rễ lập tức xiết nứt nền. Ngoài sân, những bàn chân trần bắt đầu lún vào đất.',
   [
    ['Nhổ rễ, để ruộng nghỉ một mùa','Nhổ xong gốc cuối, trời vừa sáng. Nhà còn gạo nuôi nhà mất giống. Đến đông, cả xóm đắp luống cao trên mặt bùn lầy.',-4,7,{xp:34,hp:-8,good:2},'Vụ đậu đầu chỉ đủ một nồi. Cụ coi giống ngồi chia cho từng nhà, lần này úp cái đấu xuống làm ghế.',9],
    ['Dành một thửa làm kho hạt chung','Mỗi nhà đổ một phần vào máng, dành một thửa nuôi kho chung. Tiếng đòi đất im dần. Cụ vót thẻ nợ thành thước cho trẻ học.',7,4,{xp:23,herb:5},'Lần đầu mở kho, đứa nhỏ cầm thước tre gạt ngang miệng đấu. Phần dư được đong cho nhà cuối hàng.',4],
    ['Dời rễ sống qua bờ đá','Hạt vừa nảy đã quay về phía người vay. Hai nhà cùng đứng tên kho mới dẫn được rễ ra bờ đá, ghì đất lại cho cả xóm.',9,8,{xp:26,herb:4,good:1},'Măng đội đá nhú lên. Người đi hái nhớ chừa một hàng ngay mép vực, chỗ năm xưa đất từng sụt.',4]
   ]],
  ['Ngày gió quay lại',28,
   'Diều rơi thẳng xuống chân ngươi. Cả Trúc Hải im gió, guồng nước đứng cứng. Trên đồi chỉ có căn nhà đan bằng lạt phập phồng thở. Ngươi áp tai vào vách, nghe một cơn ho. Bà ôm lạt sau lưng ngươi đếm đến tiếng thứ tư rồi khẽ bảo “Đúng ông ấy. Đêm bão ông ấy cũng ho thế.”',
   [
    ['Chờ người đan nhà về','Bà cho ngươi sờ nút đầu tiên. “Ta buộc hơi cuối của ông ấy ở đây.” Bao mùa vá vách, lạt cũ giữ cả gió mới vào nhà.','Bà đặt tay ngươi lên mối buộc, chỉ cách thắt sao cho kéo một đầu là tuột.'],
    ['Đo sức nén của gió trong vách','Guồng nhích một nan, vách phồng một đốt. Ngươi thử nhả tay, gió dội xuống ép rạp cỏ dưới thung.','Ngươi đếm nhịp nan guồng rồi khía lên tre chỗ phải dừng tay.']
   ],
   ['Hạ guồng để dân sửa mái','Thử thoát gió từng nút','Cần hiểu luồng khí hoặc có người quen phụ giữ vách.'],
   'Hai tiếng gấp, một tiếng thưa. Sau vách, một cái bóng cúi tìm then. Bà ôm chặt cửa. “Đợi tôi tháo, ông đừng đẩy!” Căn nhà bỗng bổng lên một gang, lúa ngoài đồng rạp sát bùn. Ngươi túm được đai lưng bà. Trong tay kia, lạt cứa rướm máu.',
   [
    ['Cắt vách phía khe núi','Gió thoát qua khe cuốn theo mấy giàn phơi. Bà bới lạt rối tìm được chiếc khuy áo cũ. Áp khuy vào tai, bà đợi mãi một tiếng ho.',-4,7,{xp:42,hp:-10,mind:1},'Dân làng dựng giàn mới thấp ngang vai bà. Bà đem phơi chiếc áo vừa đơm đủ khuy.',7],
    ['Mở đường gió quanh thung lũng','Ngươi dùng đến sợi lạt cuối cùng mới nối xong máng. Hơi người thoát trước. Rồi bên kia đồi, lũ trẻ reo ầm khi diều giật căng dây.',7,4,{xp:28,coin:25},'Cả thung góp lạt trả bà. Bà chọn những nan mềm nhất đan đuôi diều.',4],
    ['Mở vách theo nhịp người đan','Đợi vách xẹp, bà tháo một nút. Thêm một nút. Gió rịn qua kẽ tay, tiếng ho giãn thành một hơi thở dài rồi thôi.',10,8,{xp:34,mind:1,good:1},'Guồng quay đều. Mỗi vòng có một thoáng lặng vừa đủ để bà luồn thêm một nan vào mái mới.',4]
   ]],
  ['Mẻ thép cuối mùa tuyết',20,
   'Tiếng cuốc vang lên từ thanh thép vừa nhúng nước. Người đưa than ném sọt xuống, ghé tai đến sém tóc. “Chị ta gọi đổi ca. Chị ở dưới đó từ hôm qua!” Chủ lò vội trùm vải lên thép. “Qua ngày giao hàng đã.” Dưới lớp vải, tiếng gõ thưa hẳn.',
   [
    ['Theo thợ mỏ xuống hầm than cũ','Phu than dẫn ngươi xuống vỉa mới. Quặng trồi lên thành bậc, cứ một nhịp cuốc lại cao thêm một nấc.','Hai người chống vai vào nhau xuống thử, đánh phấn từng bậc còn chịu được sức người.'],
    ['So thanh thép với khuôn đầu','Khuôn thủng đúng chỗ khắc tên thợ. Một đường rỗng xuyên bếp lò truyền tiếng từ dưới hầm tới tận bể tôi.','Ngươi áp khuôn thử lên miệng bếp. Bên dưới có người gõ trả đúng nhịp.']
   ],
   ['Đổi ca trực lò để thợ không phải xuống hầm','Dựng miệng thoát hơi bằng quặng','Bọc luồng hơi bằng vật liệu chịu nhiệt để có đường đưa thợ ra.'],
   'Ba tiếng cuốc rút lại còn một. Người đưa than quỳ sát ống gọi chị, môi chạm sắt nóng cũng chẳng hay. Muốn xuyên vỉa quặng phải rót lại mẻ thép ngay bây giờ. Chủ lò tháo găng đặt lên dấu hẹn giao hàng. “Khuôn nào? Nói đi, ta còn kịp trở tay.”',
   [
    ['Đổ cả mẻ thành cột chống','Cột thép gánh mái hầm đến khi người cuối bò ra. Khách xé hợp đồng. Chủ lò chẳng ngẩng lên, còn bận kéo chăn mình đắp cho người trên xe than.',-4,9,{xp:37,atk:2,good:1},'Mỗi cột dưới hầm mang tên một người đã chui qua. Cột trong cùng mang tên chị người đưa than.',8],
    ['Đúc rãnh dẫn thép trở lại bể','Qua rãnh hẹp, từng người được kéo ra nằm nghiêng. Hàng giao đủ. Đến buổi lĩnh tiền, người phải đợi dưới hầm nhận công cao nhất.',6,3,{xp:22,coin:48},'Người trở lại lò đòi thử rãnh mỗi ca. Chủ lò là người đầu tiên phải nằm nghiêng chui thử.',2],
    ['Chia thép thành cột và thang','Hơi nóng thoát vừa đủ lâu để thợ đặt thang. Ngươi đếm từng bước lên nấc vuông, chủ lò đếm lại số thép đủ giao nửa đơn.',8,8,{xp:31,atk:2,ore:2},'Phu than dựng một cái thang cạnh cửa. Ai xuống hầm treo một thẻ lên nấc, hết ca phải trống trơn.',4]
   ]],
  ['Bếp lửa trên vai núi',31,
   'Một bông tuyết rơi vào bếp, cháy đỏ. Nồi nước lập tức đóng váng băng. Trưởng trạm khoác áo bông lên vai ngươi. “Bếp cả làng ăn lửa đèn đèo.” Ngươi hỏi ai đang châm dầu trên ấy. Ông kéo cổ áo cho ngươi kín hơn. “Vừa chôn người gác hôm kia.”',
   [
    ['Lên đèo qua đường gác','Bà góa ngồi vá áo ngoài trạm. “Ban đầu ông nhà chỉ kéo bấc sang cho một khách nhỡ đường. Rồi nhà nọ sang nhà kia xin nối.”','Bà khoác áo, cùng ngươi đếm từng đoạn bấc còn nóng dưới tuyết.'],
    ['Tìm nguồn ấm trong mạch đá','Đá còn vết nạy trắng phau. Bốn rãnh chia hơi ấm chỉ còn một ống. Thợ săn đã tháo ba ống kia đem bán.','Ngươi nhấc đá lần theo đường ấm, đánh dấu nơi còn có thể ghép ống.']
   ],
   ['Dồn người về trạm sớm','Mắc lại đường dẫn lửa','Dùng đá và thảo dược giữ những đường dẫn khỏi nứt vì đổi nhiệt.'],
   'Bà góa xé vạt áo vừa vá, se bấc. Lửa nhô lên rồi rụt xuống. Khách trên trạm chen sát hơn. Dưới làng, người ta khiêng cả giường bệnh vào kho. “Mang đèn đi thì người lên sau nhìn vào đâu?” Ngoài cửa, tuyết vừa lấp mất cọc cuối.',
   [
    ['Đem đèn xuống kho làng','Hơi ấm từ nền kho thấm qua đệm người bệnh. Trạm đèo đóng tới ngày tan tuyết. Ngươi căng dây xuống kho cho khách muộn lần về.',5,5,{xp:32,hp:24,good:1},'Trên vách kho có hàng móc treo găng. Đôi nào còn ướt thì chủ nó được ngủ thêm một đêm.',3],
    ['Giữ đèn đèo, thuê người tải than','Đèn đèo sáng trọn mùa. Dân làng đổi công kéo than với đoàn khách qua núi. Sau trận tuyết lớn vẫn còn mấy mái bếp lạnh.',-2,9,{xp:30,coin:47},'Ba quán trọ góp xe chở than. Chuyến đầu dừng trước những nhà đã phải bỏ đi trú rét.',5],
    ['Chia mạch lửa cho làng và đèo','Ống đá ngậm hơi nóng xuyên tầng tuyết. Bà góa thắp đèn trạm rồi đứng đợi. Dưới làng, từng cửa sổ lần lượt giơ đèn báo bếp đã bén.',9,8,{xp:36,max:8,hp:20},'Kho có thêm một cuộn bấc dài từ làng lên đèo. Trẻ trong trạm tập se từ lúc mới biết tết tóc.',5]
   ]],
  ['Bến đò không có bóng',18,
   'Mặt trời chưa nhích mà bóng ngươi đã ngắn mất một bàn chân. Ông lái ném sào ngang cầu. “Lùi lại!” Ông nhận đã lấy tiền chở bóng người qua sông. Đến chuyến vừa rồi mới nhìn kỹ mặt khách. Con trai ông đang đứng giữa dòng đợi đò, nước chảy xuyên qua ngực.',
   [
    ['Ngồi chung chuyến đò đêm','Ông trút tiền công từ vỏ ốc, đồng nào cũng sắc cứa cả tay. “Cho ta gặp nó, ta chèo tiếp.” Dưới mũi đò có tiếng gõ ba lần.','Ngươi hỏi ngày nhận chuyến đầu. Ông lần từng đồng cho tới khi mắc lại ở một đồng sứt.'],
    ['Dò chân nhịp cầu mới','Nhịp cầu đè đúng lỗ chống sào. Bên dưới căng dây buộc đồ cầm cố của từng người mắc nợ. Chiếc lược của người bỏ làng còn mắc tóc.','Ngươi luồn dây qua chân cầu, thử kéo. Hàng chục cái bóng dưới nước cùng quay đầu.']
   ],
   ['Chặn khách ở đầu cầu','Gỡ vật giữ tên người','Cần nhẫn nại dò dây hoặc có đủ linh thảo để soi vật trong nước.'],
   'Bến dưới nước khô đến mức tim đèn vẫn cháy khi cá lướt qua. Chủ nợ đẩy chiếc cân ra. “Một bên con ông. Bên kia tất cả khách ông chở. Chọn đi.” Ông lái đặt chèo xuống. Lược trên dây nứt đôi. Từ bóng người con bật ra một tiếng “Cha” nhỏ đến nỗi ông phải quỳ xuống nghe.',
   [
    ['Cắt nhịp cầu và thả các bóng','Nhịp cầu đứt, những cái bóng chạy trên mặt nước bằng chân người. Con ông lên cuối, đặt chiếc lược cầm nợ vào tay cha.',4,8,{xp:39,hp:-5,good:1},'Gỗ cầu thành ghế chờ đò. Hai cha con ngồi đấy gắn từng răng lược bằng nhựa cây.',4],
    ['Mua lại quyền qua bến','Tiền nặng trĩu đĩa cân. Chủ nợ trả bóng ngay tại chỗ. Ông lái gọi đến khản giọng mới hay ở bờ bên kia con mình đã mang tên khác.',6,3,{coin:-57,xp:25,mind:1},'Quán bến thêm một cái bát. Trước bữa, ông lái đọc thầm tên mới của con cho khỏi nhầm.',3],
    ['Trả vật đã cầm cố cho chủ','Ngươi đọc tên trên từng vật, hai bờ gọi nhau đến nhận. Vật cuối rời dây, nước ập xuống lấp bến ngay dưới chân chủ nợ.',9,8,{xp:31,herb:3,good:1},'Chiếc lược gãy được đặt trong hộp ở bến. Ai đến nhận đồ đều kể được một nửa chuyện về nó.',5]
   ]],
  ['Chợ đổi một giấc mơ',34,
   'Chợ nổi bán đủ thứ trừ tờ lịch có tên ngày. Người ta đóng tiền quầy bằng giấc ngủ, bán dần cả những sáng thức dậy cạnh nhau. Bà bán canh soi đáy bát, vuốt mặt đứa cháu hiện trong nước. “Cháu ở đây cơ mà.” Con bé kéo tay bà. Bà quay sang hỏi em ăn mấy bát.',
   [
    ['Giúp bà tìm giấc mơ gốc','Bà nấu món cháu thích. Hơi canh quấn thành sợi, kéo từ nắp nồi tới thúng vải đựng từng mảnh mơ cắt vuông.','Ngươi lần tới mảnh vải còn thơm mùi hành chưng, giữ mép cho bà nhìn.'],
    ['Đọc đường chỉ trên quầy vải','Đường chỉ đứt nham nhở đúng chỗ phải có tên người trả nợ. Chỉ cuộn vải thô còn nguyên mối đầu.','Ngươi nhờ người giữ hai đầu cuộn, lần từng mối nối dưới ánh đèn chợ.']
   ],
   ['Gọi khách đã đổi mơ về chợ','Se chỉ, nối tên với giấc đã bán','Cần thật tập trung hoặc dùng linh thảo để giữ tên người trong lúc thắt nút.'],
   'Ông bán vải kê thúng lên mạn đò. “Cho tôi giữ quầy, tôi trả phần đã cắt.” Bà cụ thò tay vào, chợt rụt lại. “Nhận nhầm đời người ta thì sao?” Con bé mở nắp nồi, đọc tên món canh mẹ từng nấu. Bà đưa thìa lên nếm. Cả chợ chờ xem bà sẽ gọi ai.',
   [
    ['Chấm dứt việc đổi giấc mơ','Chợ dẹp một dãy quầy, lấy tiền thuê vải chuộc những giấc còn tìm được. Sáng bà vẫn gọi nhầm. Đến lúc bê canh ra đã nhớ đúng tên cháu.',-3,10,{xp:43,mind:1,good:1},'Lịch mới in đủ tên ngày. Bà khoanh riêng hôm đầu tiên nhớ ra tên cháu trước khi nhóm bếp.',8],
    ['Cho giữ quầy, đổi lấy giấc mơ nguyên vẹn','Người nhận đọc tên, ông bán vải cắt chỉ trao tận tay. Quầy lại đông. Tên người vay nằm ngay mặt ngoài cuộn vải, ai ngang qua cũng đọc được.',7,3,{xp:23,coin:48},'Quầy bán thêm bao vải trơn. Người ngại lộ tên phải mua một cái bọc cuộn của mình.',2],
    ['Để cả chợ tự nối từng giấc','Từng người tháo tên khỏi thúng, buộc vào sợi mình nhận ra. Ông bán vải cầm đèn cho bà lần đến cuối câu ru. Lần này chính bà hát nốt.',9,8,{xp:32,mind:1,good:2},'Cô bé ăn canh được nửa bát đã ngủ gật. Bà bế cháu về, miệng ngân câu hát, bỏ quên cả tiền chợ.',5]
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
   log('Tin về '+arcs[i][0].toLowerCase(),after+' Phồn thịnh +'+delta+'.');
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
  return solved()+'/'+arcs.length+' chuyện đã hoàn thành · '+opened+' chuyện có thể tiếp tục ở đây';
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
   ? 'Ngươi ghi lại điều đã giúp mình chuẩn bị cho ngày hôm nay. “'+source+'”. Đã đến lúc mở sổ trước mặt mọi người.'
   : 'Ngươi đi từng nhà suốt một mùa. Đến hẹn, những người từng tránh mặt nhau đã chịu ngồi chung một bàn.',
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
    body:'Mỗi câu chuyện có ba chặng. Ngươi có thể đi nơi khác rồi quay lại tiếp tục. Sau khi chuyện khép lại, vài năm sau sẽ có tin mới.',
    options:[here,here+1].map(j=>{
     const [name,age]=arcs[j];
     const {stage}=note(j);
     return {
      t:name,
      sub:['Manh mối đầu tiên','Đang dò hỏi','Đến lúc quyết định','Xem kết cục'][stage],
      lock:s.age<age?'Tin mới khi ngươi '+age+' tuổi.':false,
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
   const trained=skill(),hasHelp=canCall(i);
   const free=trained||hasHelp||previous(i);
   const source=trained?'Công phu của ngươi':hasHelp?contact:'Người trong chuyện trước';
   const need='Cần '+qualification+' hoặc đạt 20 hảo cảm với '+contact+
     (i%2?' hoặc đã hoàn thành chuyện trước trong vùng.':'.');
   return {title:name,body:approaches[route][1],options:[
    {t:baseline,sub:'Đi thẳng tới đoạn kết với hai lựa chọn.',cmd:()=>prepare(i,'')},
    {t:action+' bằng vật liệu',sub:detail+' Tốn '+price+' để mở lựa chọn thứ ba.',
     lock:isShort(cost)?'Cần '+isShort(cost)+'.':false,cmd:()=>prepare(i,'Vật liệu đã sắm',cost)},
    {t:action+' mà không tốn vật liệu',
     sub:(free?(trained?'Ngươi có thể tự làm. ':source+' có thể giúp ngay. '):'')+'Mở lựa chọn thứ ba.',
     lock:free?false:need,cmd:()=>prepare(i,source)},
    back
   ]};
  }
  if(stage===2){
   return {title:name,body:climax,options:[
    ...endings.map(([label,,region,renown,effects],ending)=>({
     t:label,
     sub:'Phồn thịnh '+(region>0?'+':'')+region+' · Danh vọng +'+renown+
      (effects.coin<0?' · Tốn '+(-effects.coin)+' linh thạch':''),
     lock:ending===2&&!proof?'Chỉ mở khi đã chuẩn bị ở bước trước.':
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

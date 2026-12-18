'use strict';
// Read-only narrative expansion. Original text, including all numeric reports, stays intact.
const LongTale = (() => {
  const retreat = [
    'Ngươi còn trẻ, ngồi chưa hết một tuần hương đã muốn hé cửa nhìn trời. Bởi vậy ngươi đặt một bát nước trước đầu gối, mỗi lần xao động lại nhìn những vòng sóng nhỏ. Đến mùa lá rụng, mặt nước mới chịu yên. Buổi sáng ra khỏi chỗ tu, ngươi tự xách nước rửa bát, nhận ra bàn tay đã thôi run vì mong đợi một điều lớn lao.',
    'Ngươi chép khẩu quyết lên mặt sau những tờ giấy đã dùng. Chỗ khó hiểu nhất bị khoanh đến thủng cả trang, còn câu tưởng dễ lại khiến hơi thở vấp mãi. Một đêm mưa, ngươi thôi đọc thành tiếng và thử làm thật chậm. Khi cửa sổ sáng lên, cuốn sách vẫn mở nguyên chỗ cũ. Lần đầu ngươi không thấy xấu hổ vì cả đêm chỉ học được một dòng.',
    'Tiếng người đi ngang khiến ngươi nhớ ngoài kia còn bao việc chưa làm. Ngươi gấp danh sách dự định, chèn dưới chân bàn bị cập kênh rồi ngồi xuống. Những ngày đầu chỉ toàn tê chân và đói bụng. Về sau ngươi phân biệt được luồng khí chạy sai với cơn sốt ruột của mình. Ngày mở cửa, tờ giấy cũ vẫn ở đó, nét mực đã nhòe dưới vết ấm trà.',
    'Ngươi đã quen tư thế ngồi nhưng chưa quen những ký ức tự tìm về lúc yên tĩnh. Có buổi ngươi đứng dậy nấu cơm, ăn hết bát rồi mới trở lại, chẳng ép mình phải quên ai. Mùa lạnh năm ấy, hơi thở đi qua nơi kinh mạch từng nghẽn mà không đau. Ngươi ghi một dấu nhỏ bên mép sách, vừa đủ để lần sau nhận ra đường về.',
    'Ngươi kiểm lại từng nhịp vận khí như người thợ kiểm một cây cầu cũ. Chỗ từng giúp ngươi tiến rất nhanh nay lại làm dòng khí tản ra ngoài ý muốn. Ngươi tháo bỏ cách luyện đã thuộc lòng, chịu khó thử lại từ đoạn đầu. Hết năm, trên án không có thêm bí kíp nào. Chỉ cuốn sách cũ đầy những ghi chú ngắn, chữ về cuối nhỏ và bình tĩnh hơn.',
    'Ngươi dành nhiều ngày luyện đúng một vòng khí, dừng ngay trước chỗ lòng bàn tay nóng rát. Năm trước ngươi hẳn đã cố đi tiếp, năm nay ngươi mở cửa cho gió vào rồi thử lại ngày hôm sau. Một đêm rét, vòng khí tự nối kín khi ngươi chẳng còn đếm nữa. Ngươi ngồi thêm một lúc, nghe nước nhỏ từ mái, chờ cảm giác ấy lắng xuống thật sâu.',
    'Lúc còn ít tuổi ngươi đếm công phu bằng số nén hương. Nay ngươi nhớ mùa bằng mùi gió lọt qua khe cửa. Chiếc áo vá ở khuỷu đã sờn thêm mà thế ngồi nhẹ đi rõ rệt. Có sáng ngươi nghe tiếng người gọi ngoài xa rồi biết đó chỉ là một giấc nhớ. Ngươi châm lại đèn, đặt hai bàn tay lên gối, tiếp tục đoạn vận khí đang dang dở.',
    'Thân thể không còn chịu nổi lối ép mình như thuở trước. Ngươi chuyển giờ luyện sang lúc vừa thức giấc, kê thêm tấm đệm và để nước ấm trong tầm tay. Những thay đổi nhỏ ấy ban đầu khiến ngươi khó chịu hơn cả đau nhức. Đến cuối mùa, dòng khí chảy đều qua chỗ cũ. Ngươi gạch bỏ một chữ cố trên trang ghi chép, thay bằng chữ nghe.',
    'Ngươi mở chiếc rương lâu ngày, tìm thấy bản chép kinh mạch của chính mình khi mới vào đường tu. Nhiều nét vẽ sai, nhưng bên lề có câu hỏi mà bây giờ ngươi mới trả lời nổi. Suốt mùa ấy ngươi luyện theo từng câu hỏi cũ, chậm rãi sửa từng nét. Đêm cuối năm, ngươi để cả hai bản cạnh nhau, không nỡ vứt tờ giấy đã ngả màu.',
    'Khí cơ quanh ngươi đủ khiến ngọn đèn chao đảo dù cửa đã đóng. Ngươi thu từng sợi về, luyện đến khi bấc đèn cháy thẳng mới chịu nghỉ. Công việc nhỏ ấy khó hơn ngươi tưởng, có đêm chỉ vừa thả lỏng ngón tay là lửa nghiêng. Khi mùa mới tới, ngươi có thể ngồi cạnh ánh đèn rất lâu. Trên vách, cái bóng cuối cùng cũng chịu đứng yên.',
    'Ngươi thử bỏ những động tác thừa đã theo mình qua nhiều năm. Mỗi lần lược đi một thức, ký ức về người từng dạy nó lại hiện lên rõ ràng. Ngươi chép tên họ vào trang cuối rồi tiếp tục luyện. Một buổi chiều, chu thiên vận hành gần như không cần dẫn dắt. Ngươi vẫn ngồi thêm đến tối, giữ trọn giờ học như ngày người ấy còn chờ ngoài cửa.',
    'Ngươi không còn đánh dấu ngày lên vách. Thay vào đó, ngươi chăm một chậu cây bên cửa, chỉ rời chỗ khi đất cần nước hoặc cành cần buộc lại. Trong lần cúi xuống nhặt chiếc lá khô, ngươi nhận ra khí tức vẫn vận hành nguyên vẹn qua từng cử động. Ngươi mang chậu cây ra đón nắng rồi trở lại, để cửa mở cho mùi đất ẩm đi theo.',
  ];
  const studies = [
    'Ngươi lấy giấy trắng che phần chú giải, tự diễn lại từng đoạn bằng điều thân thể thực sự làm được. Đến chỗ vướng, ngươi ghi cả cảm giác sai thay vì chỉ chép lời đẹp. Có trang đầy những dấu gạch bỏ, đọc lên chẳng giống bí kíp chút nào. Vậy mà lần luyện cuối mùa, chính một dòng ghi vụng về đã giúp ngươi tìm đúng nhịp nối giữa hai thức.',
    'Ngươi nhận ra mình thường lướt qua đoạn khai thức vì đã quá quen. Lần này ngươi luyện riêng nó từ sáng đến trưa, đổi góc đứng rồi đổi nhịp thở. Đêm xuống, cổ tay nhức âm ỉ nhưng phần kế tiếp bỗng bớt gượng. Ngươi gấp sách, lấy than vẽ một dấu trên nền. Sáng mai ngươi sẽ đứng đúng chỗ ấy, làm lại từ đầu cho chắc.',
    'Bản công pháp trong tay có một chữ bị mực thấm nhòe. Ngươi thử từng cách hiểu, ghi kết quả vào những mảnh giấy nhỏ rồi xếp quanh án. Phần lớn chỉ dẫn đến tắc nghẽn, buộc ngươi nghỉ và bắt đầu lại. Qua nhiều lần đối chiếu, ngươi tìm được cách vận khí liền mạch hơn. Ngươi giữ nguyên chữ nhòe, viết bên cạnh điều mình đã tự nghiệm ra.',
    'Ngươi đọc cùng một trang vào những buổi khác nhau, lúc khỏe, lúc mệt, lúc vừa đi đường trở về. Những điều tưởng chắc chắn bắt đầu lộ ra chỗ phụ thuộc vào tâm trạng. Ngươi sửa nhịp luyện cho vừa sức rồi kiên trì giữ nó suốt mùa. Đến khi lật sang trang tiếp theo, mép giấy đã mềm, còn những câu cũ trong trí ngươi có thêm sức nặng.',
    'Có một thức ngươi luôn làm đẹp khi tập chậm nhưng hỏng ngay khi nối liền. Ngươi buộc sợi chỉ ngang chỗ đặt tay, để mỗi lần sai nó lại rung lên báo. Ban đầu sợi chỉ chẳng lúc nào yên. Đến những ngày cuối mùa, ngươi mới đi hết đoạn luyện mà không chạm nó. Ngươi tháo chỉ, cuộn cất vào sách như giữ lại một lời nhắc rất cụ thể.',
    'Ngươi so những đoạn chú giải tưởng không liên quan, tìm thấy cùng một cách dẫn khí ẩn dưới nhiều tên gọi. Suốt mấy tuần ngươi chỉ luyện điểm chung ấy, rồi mới quay về từng trang. Những thế khó chưa trở nên dễ ngay, nhưng ngươi đã biết mình đang sai ở đâu. Ngươi để một khoảng giấy trống cạnh lời giải, dành chỗ cho lần hiểu sâu hơn sau này.',
  ];
  const work = [
    'Ngươi nhận ca đi sớm nhất để tránh đoạn đường đông người. Trên đường, một bánh xe lún xuống rãnh bùn, cả đoàn phải kê đá mà đẩy. Người đánh xe già chỉ ngươi cách nghe tiếng trục trước khi nó gãy. Khi giao hàng xong, ngươi còn nán lại lau bùn khỏi dây buộc, nhớ rằng chuyến sau những bàn tay khác sẽ phải nắm chính đoạn dây này.',
    'Ngươi kiểm từng nút dây và hỏi lại nơi nghỉ trước khi cho đoàn lên đường. Giữa chặng có người làm rơi gói cơm, cả đoàn chia nhau phần còn lại dưới tấm bạt tránh mưa. Không ai kể chuyện lớn lao. Họ nói giá gạo, đôi giày mới, đứa con sắp biết viết. Đến nơi, ngươi đợi người cuối cùng xuống hàng rồi mới nhận phần công của mình.',
    'Một người mới đi cùng liên tục ngoái lại vì sợ lạc. Ngươi giao cho người ấy việc đếm kiện hàng ở mỗi trạm nghỉ. Qua nửa chặng, giọng đếm đã vững hơn và bước chân cũng đều. Đến lúc chủ hàng nhận đủ đồ, người ấy tự đứng ra báo số. Ngươi ngồi trên bậc cửa hong áo, thấy một năm mưu sinh còn dạy được những điều ngoài giá tiền.',
    'Ngươi dành buổi tối đối lại sổ giao nhận với những dấu khắc trên thẻ hàng. Một kiện bị ghi nhầm khiến người giữ kho không chịu ký. Ngươi cùng họ mở từng lớp bọc, tìm lại mảnh giấy tên nằm dưới đáy. Khi xong việc, đèn ở chợ đã tắt gần hết. Ngươi gấp tờ biên nhận khô ráo vào áo, đi qua con đường vừa được người quét chợ dọn sạch.',
  ];
  const harvest = [
    'Ngươi đánh dấu đường về bằng những viên đá nằm nghiêng, tránh bẻ cành cây ven lối. Chỗ đất ẩm có cây còn non, ngươi để lại, chỉ lấy phần đã đủ tuổi. Khi đổi sang tìm quặng, ngươi gõ nhẹ từng vách để nghe tiếng đặc rỗng. Giỏ nặng dần, đường về cũng chậm hơn. Ngươi dừng rửa tay trước khi phân riêng từng thứ, khỏi để đất đá làm dập lá.',
    'Mưa đêm làm lối quen trơn đến mức ngươi phải đi vòng. Nhờ thế ngươi nhìn thấy một khoảng đất trước đây bị bụi rậm che khuất. Ngươi xem kỹ dấu rễ và màu đá, ghi nhớ nơi có thể quay lại thay vì lấy cho đầy ngay. Buổi chiều, ngươi trải đồ thu được dưới mái che, nhặt từng chiếc lá hỏng ra. Mùi đất còn bám trên đầu ngón tay.',
    'Ngươi mang theo hai túi vải, một đựng vật mềm, một dành cho đá sắc cạnh. Trưa đến, ngươi ngồi nghỉ trên phiến đá, thấy những vết đục cũ nằm sát vệt rễ mới. Có người đã kiếm sống ở đây rất lâu trước ngươi. Ngươi tránh chỗ nền yếu, chỉ lấy phần có thể mang an toàn rồi trở về trước tối, để con đường nhỏ còn nguyên dấu chân.',
    'Lần này ngươi thử ghi cả những chỗ tìm không được gì. Trang giấy toàn tên dốc cạn và vách đá rỗng ban đầu trông thật buồn cười. Đến cuối mùa, nó giúp ngươi bớt đi những vòng đường vô ích. Ngươi dùng thời gian dư để phân loại nguyên liệu kỹ hơn, rũ đất khỏi từng rễ nhỏ. Trước lúc cất sổ, ngươi thêm một nét đánh dấu bên nguồn nước sạch.',
  ];
  const ships = [
    'Trên boong, ngươi học cách phân biệt tiếng dây buồm căng với tiếng gỗ thân tàu chịu sóng. Một thủy thủ già đưa ngươi cuộn dây rối, bảo gỡ xong sẽ hiểu vì sao người đi biển ghét hấp tấp. Ngươi làm suốt những buổi canh đêm. Khi bến hiện ra, cuộn dây đã nằm gọn bên chân, còn đôi tay ngươi biết tự tìm nút đúng giữa bóng tối.',
    'Ngươi lấy vải dầu che các kiện gần mạn, đổi chỗ chúng mỗi khi hướng gió thay. Đêm yên, ngươi ngồi cùng người giữ lái nghe nước lướt dưới thân tàu. Người ấy chỉ ngươi một ngôi sao thấp, nói lúc gần sáng nó thường bị mây nuốt mất. Khi hàng cập kho, ngươi nhìn lên lần nữa. Bầu trời đã sáng đến mức chẳng còn nhận ra ngôi sao quen.',
    'Một hôm gió yếu, cả tàu gần như đứng yên ngoài khơi. Ngươi cùng thủy thủ kiểm lại hàng, vá những chỗ vải che đã sờn và hong dây thừng còn ẩm. Công việc nhỏ lấp đầy buổi chờ đợi. Đến khi buồm căng trở lại, mọi thứ đã sẵn sàng. Ngươi giữ tấm thẻ giao hàng trong tay áo, chờ tiếng người từ bến gọi đúng tên con tàu.',
  ];
  const healing = [
    'Ngươi quen chịu đau đến mức thường quên nói rõ chỗ khó chịu. Lần này người chữa thương bắt ngươi kể từ đầu, rồi dặn phải ăn đúng bữa và ngủ trước khi đèn tàn. Những ngày nghỉ dài hơn ngươi tưởng. Ngươi ngồi nhặt sạn trong gạo, nghe bước chân qua ngõ. Một sáng đứng lên không cần vịn bàn, ngươi mới hiểu vì sao họ cứ hỏi về những việc nhỏ ấy.',
    'Thuốc có vị đắng bám rất lâu sau mỗi lần uống. Ngươi để cạnh giường một chén nước và cuốn sách mỏng, đọc được vài trang thì nghỉ. Ngoài cửa người ta thay phiên mang đồ tới rồi đi, ít ai nán lại hỏi chuyện. Đến khi tự bê được chậu nước, ngươi giặt tấm khăn đã dùng suốt mùa, phơi ở chỗ có nắng và ngồi nhìn nó khô.',
    'Ngươi thử quay lại nhịp sinh hoạt cũ quá sớm, vừa cúi xuống đã phải ngồi nghỉ. Người chữa thương kéo ghế lại gần, kiên nhẫn chỉ cách thở khi cử động. Những hôm sau ngươi tập từ việc tự mặc áo, xách ấm nước rồi đi hết đoạn hiên. Cuối mùa, ngươi đi qua chỗ từng phải dừng mà không nhận ra ngay. Mãi khi quay đầu, ngươi mới khẽ bật cười.',
  ];
  const training = {
    'Nhục thân': 'Ngươi bắt đầu bằng những việc tưởng chẳng đáng gọi là tu luyện, gánh nước vừa sức, đứng tấn đúng lưng, nghỉ trước khi cơ bắp mất kiểm soát. Chiếc đòn gánh hằn một vết mới lên vai áo. Qua nhiều buổi sớm, bước chân dưới hai thùng nước bớt chao. Ngươi tự sửa lại quai thùng, sáng hôm sau lại đi con đường ấy, chú ý đến từng hơi thở.',
    'Thân pháp': 'Ngươi xếp những hòn đá nhỏ thành lối đi quanh sân rồi tập bước qua mà không làm chúng xê dịch. Khi trời mưa, ngươi phải chậm lại để biết lực dồn vào đâu. Có ngày ngươi chỉ nhặt đá và xếp lại. Đến cuối mùa, vạt áo không còn quệt vào cạnh bàn mỗi lần xoay người. Ngươi cất bớt đá, để khoảng trống buộc mình tự nhớ bước chân.',
    'Căn cơ': 'Ngươi dành cả mùa kiểm lại những bài tập đầu tiên, từ cách đặt chân đến đường khí qua bụng dưới. Những lỗi nhỏ từng được sức mạnh che khuất lần lượt hiện ra. Ngươi ghi chúng lên mảnh gỗ, sửa xong mới xóa từng dòng. Đến khi mặt gỗ trống, ngươi vẫn giữ nó trên bàn. Thỉnh thoảng ngươi lật lại nhìn, nhớ rằng nền móng cũng cần được chăm nom.',
    'Ngộ tính': 'Ngươi thử giải thích một đoạn khẩu quyết bằng những từ một người chưa tu cũng hiểu được. Càng viết, ngươi càng gặp những chỗ mình chỉ thuộc lời. Ngươi tìm ví dụ từ việc nấu cơm, vá áo, dẫn nước, rồi đem từng cách hiểu trở lại lúc luyện. Đến cuối mùa, trang giải thích ngắn đi nhiều. Phần giấy bỏ trắng giúp ngươi thấy rõ điều gì vẫn chưa hiểu.',
    'Khí vận': 'Ngươi tập quan sát trước khi quyết định, từ mây cuối chiều đến vẻ ngập ngừng của người bán hàng. Những điều đoán sai đều được ghi xuống, không che bằng hai chữ tình cờ. Qua từng tháng, ngươi học cách chừa đường lui và biết lúc nào nên đợi thêm một nhịp. Cuốn sổ đầy những chuyện nhỏ, nhưng ngươi bắt đầu nhận ra cơ hội thường xuất hiện rất khẽ.',
    'Thần thức': 'Ngươi ngồi nhắm mắt, thử nhớ vị trí từng món đồ trong phòng qua âm thanh và hơi gió. Mỗi lần mở mắt, ngươi lại tìm thấy điều mình tưởng tượng sai. Ngươi chuyển sang nhận biết ít thứ hơn, giữ rõ tiếng nước và bước chân ngoài hiên. Cuối mùa, khi ngọn đèn tắt, ngươi vẫn tìm được chén trà mà không quờ tay đụng tới chồng sách bên cạnh.',
  };
  const social = [
    'Ngươi để người đi cùng chọn lối về. Qua một quãng yên lặng, câu chuyện dần chuyển từ những điều dự định sang những việc đã chẳng kịp làm. Ngươi không chen lời, chỉ chậm bước ở đoạn đường khó. Lúc chia tay, chẳng có lời hứa nào được nhắc tới. Ngươi đi thêm một đoạn mới nhận ra mình vẫn đang giữ nhịp chân vừa đủ cho hai người.',
    'Buổi gặp kéo dài hơn dự tính vì một câu chuyện kể dở. Ngươi ngồi lại, rót thêm nước, nghe cả những đoạn người kia nhớ không rõ. Có lúc hai người cùng cười vì một chi tiết chẳng ai xác nhận được. Khi trời đổi gió, ngươi giúp thu gọn chỗ ngồi rồi mới ra về. Trên đường, câu chuyện ấy cứ trở lại, mang theo giọng nói rất quen.',
  ];
  const repairs = [
    'Ngươi cùng những người thợ xem lại chỗ nước thường tràn qua, dùng phấn đánh dấu từng khe nứt. Người có sức khuân đá, người khéo tay buộc dây, người già nấu một nồi cơm ngay cạnh công trường. Cuối ngày ai cũng lấm bùn đến đầu gối. Ngươi ở lại kiểm lượt cuối trước khi thu dụng cụ, nghe tiếng bước chân trở về nhà rải dần vào bóng chiều.',
    'Có đoạn vừa sửa xong đã lộ thêm chỗ hỏng bên dưới. Ngươi tháo phần đã làm, cùng mọi người đặt lại từ nền, chịu mất cả buổi để tránh làm ẩu. Những hôm mưa, công việc chuyển sang lựa vật liệu và mài dụng cụ. Đến khi dỡ giàn chống, ngươi đứng lùi ra nhìn thật lâu. Trên chỗ sửa còn những dấu tay chưa kịp lau sạch.',
  ];
  const contracts = [
    'Ngươi đọc lại giao kèo dưới ánh cửa sổ, hỏi rõ đường giao và dấu niêm phong trước khi đặt tay nhận. Người giữ kho đếm hàng thành tiếng, ngươi đối từng món với thẻ ghi. Ngoài sân, người khuân vác đã chờ sẵn bên những sợi dây cuộn gọn. Ngươi cất giấy vào lớp vải khô, nhẩm lại chặng đường cần đi rồi mới bước qua ngưỡng cửa.',
    'Ngươi đứng cạnh cửa kho cho đến khi người nhận kiểm xong kiện cuối. Một góc bao bị ướt được mở riêng để xem hàng bên trong, mọi người cùng đối lại dấu niêm. Khi chữ ký cuối cùng khô mực, ngươi mới thả lỏng vai. Tiếng xe ngoài sân vẫn nối nhau vào chợ. Ngươi gấp biên nhận thật phẳng, giữ nó giữa hai trang sổ đã sờn mép.',
  ];
  return (title, body) => {
    if (typeof title !== 'string' || typeof body !== 'string' || !body || body.includes('\n\n')) return body;
    const state = typeof s !== 'undefined' && s ? s : {};
    const age = Number.isFinite(state.age) ? state.age : 16;
    const realm = Number.isFinite(state.level) ? state.level : 0;
    const pick = list => list[Math.abs(age + realm * 3 + (state.campaign || 0)) % list.length];
    let extra = '';
    if (title === 'Bế quan') {
      const stage = realm >= 4 ? 3 : age >= 60 ? 2 : age >= 30 ? 1 : 0;
      extra = retreat[stage * 3 + Math.abs(age + realm) % 3];
    } else if (title.startsWith('Chuyên tu · ') && !/^Chuyên tu · \d+ năm$/.test(title)) extra = pick(studies);
    else if (title === 'Làm việc' || title === 'Hộ tống') extra = pick(work);
    else if (title === 'Thu hái' || title === 'Thu hái và khai khoáng' || title.startsWith('Thu hái ở ')) extra = pick(harvest);
    else if (/^Chuyến tàu thứ \d+$/.test(title)) extra = pick(ships);
    else if (title === 'Dưỡng thương') extra = pick(healing);
    else if (title.startsWith('Rèn ')) extra = training[title.slice(4)] || '';
    else if (title.startsWith('Đồng hành cùng ') || title.startsWith('Thăm ')) extra = pick(social);
    else if (['Tu sửa bến cảng', 'Tu bổ đê điều', 'Dựng trạm cứu tế'].includes(title)) extra = pick(repairs);
    else if (title.startsWith('Nhận đơn tới ')) extra = contracts[0];
    else if (title.startsWith('Giao hàng tại ')) extra = contracts[1];
    else if (title === 'Luận đạo cùng môn sinh') extra = 'Ngươi chọn một đoạn mình từng hiểu sai để bắt đầu buổi luận đạo. Lũ môn sinh thôi chép khi nghe ngươi kể cả lần luyện hỏng. Một người hỏi câu rất ngắn, buộc ngươi đứng im trước bức tường hồi lâu. Buổi học kết thúc muộn hơn lệ thường. Ngươi để nguyên câu hỏi bên cạnh bài giảng, hẹn lần sau cùng mọi người thử lại bằng thực hành.';
    return extra ? body + '\n\n' + extra : body;
  };
})();

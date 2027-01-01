'use strict';
const Birth=(()=>{
 origins.push(
 ['Người đốt đèn','Đèn bấc kép','Thuở mới học châm đèn trạm, ngươi từng hỏi sao phải se hai bấc. Đêm nay một bấc cháy vàng, bấc kia xanh lét. Ngoài đường, khách lữ hành cầm đèn tắt đứng thành hai hàng. Con chó già ngươi chôn năm ngoái đang vẫy đuôi ở hàng bên trái.','Chia lửa theo màu bấc cho từng hàng','Đèn vàng nối nhau về làng, đèn xanh rẽ qua đồi mộ. Con chó già cứ chạy qua chạy lại giữa hai lối. Mãi khi ngươi huýt tiếng còi quen, nó mới chịu theo đứa trẻ sợ tối nhất đoàn.','good'],
 ['Thợ in tranh','Ván khắc chim sẻ','Mỗi lần ngươi lăn mực, ván khắc lại vắng một con sẻ. Ngoài cửa sổ, đàn sẻ đen sì đã đậu kín sào phơi tranh, con nào cũng ngậm rơm. Con cuối cùng trên ván còn nằm trong tổ, mỏ há to hứng những giọt mưa dột.','Dùng nước mưa in riêng sẻ non','Trên tờ giấy ướt, sẻ con rùng mình xổ lông. Sẻ mẹ lập tức sà xuống tha cả tờ đi. Từ hôm ấy, dưới mái xưởng có một chiếc tổ bằng giấy dó, mưa càng to tiếng chim càng rộn.','mind'],
 ['Cô nhi phố cảng','Đồng tiền khuyết','Ngươi lớn lên ở bến cảng, mua chịu gì cũng đặt nửa đồng tiền làm tin. Hôm nay lão chủ hiệu không chịu nhận. Ông mở ngăn kéo, bày ra nửa còn lại: “Có bà áo xanh trả trước cho con mười mấy năm cơm. Bà dặn khi nào hai nửa gọi nhau thì ghép.”','Áp hai mép khuyết bên tai','Đồng tiền ngân như chuông bến. Trên mặt đồng nổi lên chiếc thuyền buồm xanh, người đứng mũi đưa tay ra hiệu cập bờ. Lão chủ hiệu tất tả bắc thêm nồi cơm, lần đầu hỏi ngươi mẹ thích ăn gì.','coin'],
 ['Người giữ vườn lê','Bình phấn hoa','Lê trái mùa nặng trĩu cành, trong ruột quả râm ran tiếng trẻ học đọc tên các cụ đã khuất. Ngươi mở bình phấn hoa, thấy bụi vàng tụ thành nét chữ giống hệt lối viết của ông từ. Năm lụt, ông đã chìm cùng hòm gia phả.','Mang lê tới từ đường, rắc phấn lên giấy','Ngươi bổ lê cho con cháu từng nhà. Lũ trẻ vừa ăn vừa đọc theo tiếng trong hạt, phấn hoa trên giấy lượn thành hàng. Cuối quyển gia phả mới, ông từ còn cẩn thận điểm một dấu tay vàng.','hp'],
 ['Thợ vá thuyền','Dằm gỗ đen','Chiếc thuyền già ghé ụ vá lúc rạng đông. Nước từ khoang chảy ngược lên mây, cuốn theo cả bóng ngươi. Dằm gỗ đen năm xưa găm vào tay ngươi khi học nghề bỗng rung lên đúng nhịp tiếng búa ở phía dưới ván đáy.','Ghim bóng vào đường ráp bằng dằm đen','Bóng ngươi cúi xuống đục từ phía bên kia. Hai lớp đáy tách ra, lộ cả kho đồ dân chài đánh rơi suốt trăm năm. Nằm trên cùng là chiếc búa học nghề ngươi từng đổ oan cho thằng bạn cùng ụ.','atk'],
 ['Chủ hiệu cầm đồ','Cân ngọc','Cậu thiếu niên đặt lên cân ngọc ký ức về mẹ để chuộc căn nhà bà để lại. Đĩa cân trĩu xuống. Cậu nhìn tờ khế, lúng túng hỏi nhà ấy ở đâu. Ngươi chợt nhớ năm mình vào nghề cũng từng hỏi sư phụ một câu y hệt.','Nhấc ký ức khỏi cân, trả lại nhà','Cậu đọc vanh vách địa chỉ, ôm khế chạy về. Đĩa cân vẫn chưa thăng bằng. Ngươi nhấc tấm lót lên, dưới đó là chìa khóa nhà mình cùng mảnh giấy sư phụ ghi: “Chờ nó biết tiếc của người thì trả.”','coin'],
 ['Đệ tử y cốc','Hộp thuốc rỗng','Hòm thuốc sư phụ gửi xuống núi nhẹ bẫng. Lật lớp vải lót, ngươi nhận ra chữ của những bệnh nhân cũ, người ghi một quãng đường, người vẽ một khúc quanh. Ghép lại vừa đủ lối về y cốc, bên cạnh có bốn chữ run run: “Thay vai khiêng thầy.”','Mang hộp về cốc đón đoàn cáng','Dọc đường, ngươi gặp từng tốp người vừa thay vai, ai cũng hỏi thầy đã chịu uống thuốc chưa. Đến sân cốc, sư phụ hé mắt nhìn cái hộp rỗng: “Giỏi lắm, đến lượt ta thì các ngươi giấu sạch kẹo.”','pill'],
 ['Nghệ nhân thêu chỉ','Cuộn chỉ bạc','Mẹ dạy ngươi xem đường thêu từ mặt trái để biết đường nào còn dang dở. Lật chiếc áo bà may dở năm xưa, ngươi thấy một sợi bạc chạy qua khe cửa. Lần đến cuối sợi là cả dãy nhà đèn sáng, tường kín bưng, bên trong có tiếng kéo cắt chỉ.','Thêu cửa lên mặt trái vạt áo','Ngươi vừa thắt nút làm tay nắm, trên tường đã hé một cánh cửa. Mẹ ngồi bên đèn, kéo chỉ bằng răng như xưa. Bà kéo ngươi vào, lật ngay vạt áo xem mặt trái rồi mới chịu khen: “Được, giấu nút khéo rồi.”','mind'],
 ['Người gác tinh đài','Ống ngắm sao','Sổ trực đêm của ngươi thiếu một vì sao. Hạ ống ngắm xuống lưng núi, ngươi thấy một đứa trẻ đang cõng nó lên đài. Cứ đi được mười bậc, đứa bé lại quay đầu thổi đốm lửa trên lưng cho sáng.','Xuống đón, thay đứa trẻ cõng sao','Đến đỉnh, ngươi dựng ống ngắm làm máng cho sao lăn về trời. Đứa bé đòi nhìn thử, rồi trỏ xuống chân núi: “Thấy nhà ta rồi! Lần sau nó rơi, cứ đến đấy tìm nhé.”','xp'],
 ['Sứ giả địa phủ','Bút son gãy','Diêm quan trả lại ngươi một trang sinh tử chưa ghi đủ họ tên. Ông lão chờ qua cửa kể đời mình hết làm phu lại đi lính, thiên hạ chỉ gọi bằng số. Ngòi bút son gãy còn đủ viết một chữ. “Tên mẹ gọi hồi bé có được tính không, quan sai?”','Trao bút cho ông tự ghi tên ở nhà','Ông nắn nót viết chữ Bông, đoạn vội lấy tay che, sợ đám quỷ sai cười. Hai cánh cửa đã mở toang. Một giọng đàn bà gọi át cả tiếng trống âm ty: “Bông ơi, vào ăn cơm!”','good'],
 ['Kẻ thức dưới băng','Mảnh băng ấm','Mùa đông ngươi tỉnh dậy giữa hồ băng, bên dưới có dấu tay trẻ con bé bằng nửa tay ngươi. Mỗi năm dấu ấy lớn thêm một chút. Hôm nay hai bàn tay vừa khít. Mảnh băng ấm ngươi đeo trước ngực vọng ra tiếng đếm trò trốn tìm thuở nhỏ.','Áp tay lên dấu cũ, đếm đến mười','Đếm vừa hết, mặt hồ rạn ra. Đứa bé mang gương mặt ngươi ngày trước nhảy phắt lên bờ, reo: “Tìm thấy rồi!” Nó kéo ngươi chạy một mạch về sân cũ. Lần này cả hai cùng về trước khi hồ đóng băng.','hp'],
 ['Hậu duệ long cung','Vảy bạc','Nửa đêm nước dâng trong chum, vảy bạc trên cổ ngươi dựng đứng. Dưới đáy chum lộ ra cầu thang ngọc phủ đầy vỏ hà. Bà ngoại từng bảo con cháu long cung lưu lạc dù xa mấy, đêm giỗ cũng phải về châm đèn trên điện.','Theo thềm ngọc xuống thắp đèn giỗ','Ngươi dùng vảy bạc gạt từng lớp muối khỏi tim đèn. Ngọn cuối vừa bén, cả biển lặng như mặt gương. Trên bờ, bà ngoại chống gậy ra sân, chỉ cho lũ cháu mái ngói lưu ly nơi bà từng ngồi hong tóc.','atk'],
 ['Người thu bóng','Gương lưng đồng','Đã thu bóng cho bao người, nay chính bóng ngươi lại nằm lì ngoài cổng thành. Qua gương lưng đồng, ngươi thấy nó đang lấy thân che một chiếc bóng bé xíu khỏi vó ngựa. Bên kia đường, cô bé bán sáo mù cứ thổi mãi một câu gọi bạn.','Hứng bóng vào gương, tìm đến tiếng sáo','Ngươi nghiêng gương xuống mũi giày cô bé. Hai cái bóng nắm tay nhau một lúc mới chịu rời. Cô bé áp tai xuống vai mình, cười khúc khích: “Nó bảo trời hôm nay xanh đúng màu tiếng sáo của cháu.”','mind'],
 ['Khách đến từ mai sau','Đồng hồ cát ngược','Cát chảy ngược, trên cánh đồng trước mắt ngươi hiện ra thành phố quê mình trăm năm sau. Ngươi nhận ra ngọn tháp nơi từng đứng đợi chuyến xe cuối. Nước lũ đã chạm đồng hồ trên tháp, còn dưới chân ngươi con đê mới chỉ là một vệt vôi.','Khắc mực nước lũ lên mặt đồng hồ cát','Từng hạt cát mang vết khắc ngược về buổi đắp đê. Bên kia lớp kính, một người thợ nhổ cọc mốc, đóng lại cao hơn. Chuyến xe cuối lăn qua tháp, đèn cửa sổ sáng dọc triền đê.','xp'],
 ['Truyền nhân hồ tộc','Chuông đuôi cáo','Chuông đuôi cáo vừa reo giữa tiệc cưới, khách hồ tộc liền tháo mặt nạ. Riêng cô dâu vẫn níu chặt khăn hồng. Dưới gầm bàn, ngươi thấy nàng đang cố nhét chiếc đuôi thứ chín vào hài. Trưởng họ nhà trai đã đứng lên đòi xem mặt.','Rung chuông nhắc lời thề hai họ','Ngươi đọc đến câu “Đón dâu đủ cả chín đuôi”, chú rể lập tức quỳ xuống cởi hài cho vợ. Chín chiếc đuôi bung xòe quét sạch mâm quả. Cô dâu tự vén khăn, cười đến rung cả đôi tai.','pill'],
 ['Người chèo thuyền trăng','Móc neo bằng ngọc','Mỗi chuyến qua sông, ngươi vẫn vớt những mảnh trăng khuyết mắc vào móc neo ngọc, định bụng dành đến rằm. Đêm nay lòng thuyền đã đầy, neo nhổ chẳng lên. Hai bờ tối om, đôi vợ chồng già mỗi người một bến gọi nhau khản giọng.','Lấy móc neo ráp trăng trên mặt nước','Mảnh cuối khép vừa vành móc, cả vầng trăng tuột xuống sông. Thuyền nhẹ bẫng. Sang đến bờ kia, ông cụ đón vợ xuống thuyền, dúi thêm tiền đò. “Cho chúng ta đi thêm một vòng. Lâu rồi mới có trăng đẹp thế này.”','xp']
 );
 // ID 24–31 đã nạp từ tides.js. Chỉ thay lời dẫn, hành động và kết quả của kỷ vật.
 [origins[24][2],origins[24][3],origins[24][4]]=['Cánh buồm mẹ đem về rách một đường cong như trăng non. Nhìn qua đó, ngươi thấy mẹ thời con gái đang ngồi trên mũi thuyền vá áo. Nàng ngẩng lên nhìn cây kim ngà trong tay ngươi: “Ơ, kim của ta sao lại ở chỗ khách?”','Xâu kim ngà bằng sợi tóc bạc của mẹ','Ngươi khâu từ sừng trăng này sang sừng trăng kia. Mỗi mũi chỉ thêm một nếp nhăn bên mắt mẹ. Vừa thắt nút, ngươi đã nghe bà gọi tên mình, trách sao lớn từng ấy rồi mà đường khâu vẫn xiêu.'];
 [origins[25][2],origins[25][3],origins[25][4]]=['Triều rút đến tận chân đá ngầm, để lộ ngôi nhà nơi người ta nhặt được ngươi thuở lọt lòng. Ngươi ghé vỏ ốc vào tai. Có tiếng bát đũa va nhau, rồi tiếng ai nhắc cả nhà ngồi xích vào, chừa cho đứa trên bờ một chỗ.','Ngồi vào mâm, kể chuyện trên bờ','Ngươi kể chuyện nhóm bếp bằng rơm, chuyện đom đóm chui vào màn. Cả nhà thích nhất đoạn đèn khuya chờ cửa. Lúc nước lên, trong lòng ốc đã có một đốm lửa nhỏ. “Từ nay về muộn cứ trông đèn mà đi.”'];
 [origins[26][2],origins[26][3],origins[26][4]]=['Cá bạc dạt vào bờ, miệng mấp máy từng tiếng rời. Ngươi khám con đầu đàn, thấy một chữ mắc ngang mang. Bà góa vá lưới nghe tiếng cá liền buông kim: “Thầy ơi, gọi thêm tiếng nữa thì thành tên chồng tôi.”','Lấy kim bạc khều từng chữ khỏi mang','Mỗi chữ rời mang, một con cá lật mình bơi đi. Bà góa hứng đủ ba chữ vào vạt áo, chạy thẳng đến chỗ thợ bia. Dọc bờ, những gia đình mất người ngoài khơi cũng lần lượt nghe tiếng thân nhân.'];
 [origins[27][2],origins[27][3],origins[27][4]]=['Đốt trầm tiễn người chết biển đã lâu, ngươi thuộc cả lối khói bay. Riêng nén này cháy ngược gió, dẫn tới gian buồng kín đầy người áo ướt. Một lão ngư chỉ những vòng khói thắt quanh cổ chân: “Thầy khấn gọi về mãi, chừng nào mới khấn cho đi?”','Đổi lời khấn, châm đầu trầm còn lại','Hai dòng khói gặp nhau, từng nút thắt bung ra thành cánh buồm. Lão ngư đợi mọi người lên đủ mới chống sào rời bến. Lần đầu sau bao năm cúng biển, ngươi nghe có người chúc mình ở lại bình an.'];
 [origins[28][2],origins[28][3],origins[28][4]]=['Thử lăng kính vừa mài, ngươi hứng được một tia nắng ngày mai. Trên tường xưởng hiện rõ mái bếp nhà mình bốc cháy. Em út chạy ra sân níu sợi dây gàu, ngay chỗ cha từng định đào giếng rồi bỏ dở vì gặp đá.','Soi mạch nước, đào tiếp giếng của cha','Dưới ánh kính, ngươi tìm được khe đá rịn nước. Sáng sau, em út kéo gàu đầu tiên vừa kịp dập đám rơm bén lửa. Tối ấy nó đòi mượn kính xem ngày mai có phải đi gánh nước nữa không.'];
 [origins[29][2],origins[29][3],origins[29][4]]=['Ra khơi càng lâu, xích neo càng nặng. Mỗi mắt xích ngươi kéo lên đều vẳng tiếng người nhà của một tay thủy thủ. Đến mắt cuối cùng, cả tời gỗ gãy đôi. Dưới nước, tiếng mẹ ngươi rao bánh vẫn lanh lảnh như buổi tiễn thuyền.','Quấn xích vào tay kéo nốt một sải','Ngươi kéo theo nhịp rao quen. Thuyền chẳng nhúc nhích, thế mà cả hòn đảo cứ xích lại gần. Khi neo vừa khỏi nước, mẹ đã đứng ngang mạn, chìa rổ bánh: “Chuyến này mấy đứa ăn chịu nữa à?”'];
 [origins[30][2],origins[30][3],origins[30][4]]=['Mẹ về trời năm ngươi vừa biết tự vấn tóc. Đảo hạn đã lâu, vậy mà mỗi lần ngươi chải tóc bằng chiếc lược sừng mẹ để lại, mưa chỉ rơi trên mái bếp nhà mình. Dưới hiên, trẻ con xếp gáo dừa chờ đến lượt.','Chải tóc cho từng đứa trẻ trên đảo','Đứa đầu vừa chạy về, mưa đuổi theo đến tận mái nhà nó. Lũ trẻ ùa đi gọi nhau, đứa trọc đầu cũng đòi ngươi chải lông mày. Đêm ấy mưa rào khắp đảo, riêng dưới hiên còn một hàng gáo dừa đầy.'];
 [origins[31][2],origins[31][3],origins[31][4]]=['Vảy ngọc mẹ để lại vừa chạm nước giếng, một người đội miện rồng đã ngoi lên. “Cậu tìm cháu mãi. Ngai dưới kia còn trống.” Ông vung tay, nước ngọt trong mọi gàu múc bỗng tuôn xuống giếng, kết thành từng bậc thang dẫn về thủy phủ.','Khép thủy môn, trả nước về làng','Ngươi áp mặt trái vảy ngọc lên miệng giếng. Bậc thang tan thành mưa ngọt, lũ trẻ ngửa lá sen ra hứng. Từ dưới sâu, cậu ngươi thở dài: “Đến cái tính nhường ngôi cũng giống hệt chị ta.”'];
 origins.push(['Người xuyên không','Màn hình nứt','Ngươi đã quen búi tóc, đi giày vải, thậm chí quen cả chuyện ngự kiếm. Chỉ thói đưa tay tìm điện thoại mỗi sáng là chưa bỏ được. Hôm nay cổ tay bỗng rung hai nhịp. Trên màn hình nứt hiện cuộc gọi từ nhà, đã chờ suốt ngần ấy năm.','Vuốt qua vết nứt để nghe máy','Mẹ đứng trong căn bếp cũ, giơ sát ống kính một đĩa cá rán. “Về ăn không, mẹ chừa khúc đuôi?” Ngươi kịp đáp một tiếng “Có”. Màn hình tối lại sau khi mẹ gắp khúc đuôi sang chiếc bát riêng.','xp']);
 origins.push(['Thiên Tử Chi Đệ','Chiếc còi sứt','Năm huynh trưởng được chọn làm Thiên Mệnh Chi Tử, tiên sứ đến nhà đón người. Trong lúc cả xóm quỳ ngoài ngõ, anh trèo qua cửa sổ, nhét vào tay ngươi chiếc còi đất sứt môi. “Nếu có ngày anh quên đường về, em thổi hai tiếng. Nhớ chờ một lát giữa hai tiếng, để anh còn kịp đáp.”','Thổi hai tiếng gọi anh','Tiếng đầu làm đàn sẻ trên nóc nhà bay tán loạn. Ngươi chờ đến khi chúng đậu xuống mới thổi tiếng thứ hai. Từ trong vách bếp vang lên một tiếng đáp lí nhí. Ngày bé, anh từng giấu ở đó một chiếc còi khác.','good']);
 const originName=(d,i=d.origin)=>i===49&&d.gender==='Nữ'?'Thiên Tử Chi Muội':origins[i][0];
 const stat=['Nhục thân','Thân pháp','Căn cơ','Ngộ tính','Khí vận','Thần thức'];
 const races=['Nhân','Quỷ','Yêu','Tiên'];
 const racePairs=[[3,4],[5,1],[0,1],[2,5]],rootPairs=[[1,0],[0,4],[3,5],[5,1],[2,0]];
 const pathPairs=[[1,0],[3,2],[0,2],[5,3],[4,5],[1,4],[5,2],[4,0],[1,5],[3,4]];
 const extra=['Huyết mạch','Du vân','Ngọc căn','Minh tâm','Lục hợp','Chiếu hồn','Bất động sơn','Điệp ảnh','Đài sen','Tâm đăng','Thiên quyến','Đại mộng'];
 const effect=(a,b,x,y)=>stat[a]+' +'+x+(y?' · '+stat[b]+' +'+y:'');
 extra.forEach((n,i)=>talents.push([n,i<6?'Tiên chất':'Thần dị',effect(i%6,(i+3)%6,i<6?3:5,i<6?0:2)]));
 [
  ['Đọc trước thiên cơ','Hạn ủy thác dài thêm 2 năm'],
  ['Nhân đôi dữ liệu','Thưởng tu vi Hệ thống ×2'],
  ['Tường lửa','Giảm 50% máu mất khi trễ hạn'],
  ['Ký ức chiến trường','Thắng trận thêm 18 điểm công pháp'],
  ['Tự phục hồi','Mỗi năm hồi thêm 12 sinh lực'],
  ['Đa nhiệm','Luyện tối đa sáu công pháp cùng lúc'],
  ['Song thức','Luyện tối đa sáu công pháp cùng lúc'],
  ['Thư si','Thêm 5 điểm công pháp mỗi năm'],
  ['Giải khế','Giảm một nửa phí gỡ bản mệnh'],
  ['Mặc khách','Nâng phẩm công pháp rẻ hơn 25%'],
  ['Hộ tâm','Đầu trận nhận 1 khí'],
  ['Linh tượng','Giảm 20% linh thạch chế tác']
 ].forEach(([n,e],i)=>talents.push([n,i<6?'Xuyên không':'Đạo học',e]));
 ['Trận tu','Thú tu','Lôi tu','Mộng tu'].forEach((n,i)=>paths.push([n,effect(...pathPairs[6+i],3,2),['Bát môn','Vạn thú hành','Lôi kiếp','Nam kha'][i]]));
 techniques.push(['Lưỡng Nghi','Gây 100% công, giảm 70% sát thương trong lượt, +1 khí.'],['Linh Tê','Gây 140% công, hồi 20% máu tối đa.'],['Chớp Giật','Gây 230% công.'],['Nhập Mộng','Gây 80% công, né đòn và +1 khí.']);
 trials.push(
   ['Trận đồ dưới gốc đa','Mỗi khi ngươi dời một viên đá, một mái nhà lại tắt đèn. Trên trận đồ còn một ô trống vừa đủ cho một người đứng vào. Ngươi có thể thay người giữ trận cho tới khi nước rút.','Đứng vào mắt trận','Suốt đêm ngươi nghe tiếng trẻ đếm từng viên đá. Tới viên cuối cùng, cả làng lại sáng đèn.'],
   ['Cuộc di cư ngược dòng','Bầy thú chen nhau trên cây cầu hẹp. Ở đầu bên kia, một con non không dám bước tiếp. Tiếng tù và của người đuổi thú đã gần lắm.','Dẫn con non trở về với đàn','Con non tựa đầu vào tay ngươi. Sau khi cả đàn đi hết, trên mặt cầu vẫn còn một vệt sáng.'],
   ['Mười nhịp sấm','Ông thầy mù chỉ tay lên mái nhà. “Cứ mười nhịp sấm lại có một nhịp im. Người bên kia đợi chúng ta đánh tiếng đấy.” Một sợi tơ bạc rủ từ tầng mây xuống.','Đáp lại vào nhịp im','Ngọn đèn ở bờ bên kia bật sáng. Tiếng sấm cuộn vào cổ tay ngươi thành hình một chiếc chuông.'],
   ['Khách trọ trong mơ','Người khách bên cửa sổ đã mơ tới năm thứ bốn mươi. Ông nói chỉ cần đặt chân xuống đất, ngôi làng sẽ biến mất. Nhưng con gái ông vẫn đợi ngoài sân.','Giữ hộ giấc mơ một đêm','Khi hai cha con gặp nhau, làng trong mơ tự mọc rễ xuống đất. Ngươi tỉnh dậy dưới gốc đa.']
 );
 const tiers=[
 'Kiếm đồng|Dẫn kiếm|Kiếm khí|Kiếm ý|Kiếm tâm|Vạn kiếm|Kiếm tiên',
 'Dược đồ|Dẫn hỏa|Tụ hương|Ngưng đan|Đan linh|Cửu chuyển|Đan tiên',
 'Võ đồ|Luyện bì|Tôi cốt|Hoán huyết|Kim thân|Bất hoại|Võ thánh',
 'Phù sinh|Điểm mặc|Dẫn văn|Kết ấn|Phù linh|Thiên thư|Phù thánh',
 'Nhạc đồ|Thính phong|Cộng hưởng|Linh khúc|Đạo âm|Thiên nhạc|Cầm tiên',
 'Ảnh đồ|Ẩn tức|Phân ảnh|Dạ du|Vô hình|Đoạn không|Ảnh quân',
 'Trận đồ|Định vị|Kết trận|Bát quái|Càn khôn|Tinh bàn|Trận tôn',
 'Mục đồng|Thông ngữ|Kết khế|Đồng tâm|Hóa linh|Vạn thú|Thú hoàng',
 'Lôi tử|Dẫn điện|Tụ vân|Lôi tâm|Tử điện|Thiên phạt|Lôi đế',
 'Mộng khách|Nhập miên|Du mộng|Kết cảnh|Hoán chân|Vô ngã|Mộng tiên'
 ].map(t=>t.split('|'));
 const realm=(p,l)=>tiers[p]?.[l]||realms[l];
 const pool={origin:origins,tal:talents,path:paths};
 const kind={origin:'Xuất thân',tal:'Thiên phú',path:'Đường tu'};
 const prices={
  origin:[0,0,0,0,0,0,0,0,0,2,0,0,2,0,3,2,3,0,2,2,0,3,4,4,0,0,2,2,3,3,4,4,0,0,0,0,2,2,3,3,4,4,4,4,5,6,5,6,8,0],
  tal:[0,0,0,0,2,5,0,0,0,2,3,0,0,0,2,3,5,0,0,0,4,0,0,3,0,0,0,0,2,4,0,3,4,2,4,5,2,3,0,0,3,0,0,0,0,3,3,0,0,0,0,2,2,2,5,5,5,5,5,5,3,5,4,3,4,6,5,3,3,3,2,3],
  path:[0,0,0,0,2,4,3,0,4,4]
 };
 const exclusive=i=>i>=60&&i<66;
 const unlocked=(k,i)=>prices[k][i]===0||Array.isArray(meta.keys)&&meta.keys.includes(k+i);
 const catalog=(k,d={origin:48})=>k==='path'?prices.path.map((_,i)=>i):BirthCatalog.list(k,d);
 const available=(k,d)=>catalog(k,d).filter(i=>unlocked(k,i));
 const originGifts={atk:1,hp:0,coin:4,good:4,xp:2,mind:3,pill:5};
 const originMod=i=>{const a=originGifts[origins[i][5]];return [a,(a+1+i%5)%6,2+Math.floor(prices.origin[i]/2),1+Number(prices.origin[i]>=5)]};
 function mods(d,omitOrigin=false){
  const a=[0,0,0,0,0,0],add=(i,j,x,y)=>{a[i]+=x;a[j]+=y};
  if(!omitOrigin){
    const [i,j,x,y]=originMod(d.origin??0);
    add(i,j,x+(BirthCatalog.current(d)?2:0),y+Number(BirthCatalog.current(d)));
    if(BirthCatalog.current(d)&&d.origin===1)a[3]+=Math.min(6,Math.max(0,Math.floor((d.age||16)/10)-1))
  }
  add(...racePairs[d.race??0],2,1);if(d.root>=0)add(...rootPairs[d.root],1,1);
  const p=d.path??0;add(...pathPairs[p],p<6?2:3,p<6?1:2);
  for(const i of d.talents||[])if(BirthCatalog.current(d)&&BirthCatalog.talent(i))a[BirthCatalog.talent(i)[0]]+=2;
   else if(i>=60)continue;else if(i>=48)add(i%6,(i+3)%6,i<54?3:5,i<54?0:2);
   else a[[0,0,0,2,3,4,1,1,0,2,5,1,3,2,3,2,0,4,4,4,3,3,1,0,4,5,5,2,4,5,5,0,1,2,1,5,0,3,0,4,4,1,1,3,2,0,5,1][i]]++;
  return a;
 }

 let choosingStory=false,owner,group='origin',index=0,pending=-1;
 const books=[
  ['Làng Dâu','Giao ước cũ','Một tiếng chuông xóa cả ngôi làng khỏi ký ức. Miên giữ sợi chỉ đỏ, Kha giữ nửa tấm bản đồ. Ngươi còn nhớ gì?', 'l0'],
  ['Biển Vong Triều','Bốn đảo xa','Biển lên từng tấc dưới chân nhà. Ngoài khơi, những người giữ hải ấn đang chờ một con thuyền qua được triều đen.', 'tidePic l3'],
  ['Tứ Châu','Đời du sĩ','Mỗi đêm, tấm địa đồ trong tay ngươi lại đập như một trái tim. Sau cánh cổng Vân Kinh là bốn châu và vô số ngả đường.', 'atlas l0'],
  ['Tu tiên tự do','Thuận theo bản tâm','Từ Bến Sa Vân, ngươi tự chọn đường đi qua mười sáu miền đất. Tìm công pháp, ghi địa chí hay ẩn cư đều tùy ngươi.', 'freeCover17']
 ];
 function chapters(){
  const heading=choosingStory?'Chọn thiên truyện':'Chọn lối chơi';
  const tile=(action,[name,label,txt,style],next='Tạo nhân vật')=>
    `<button class="campaign" data-do="${action}"><div class="cover ${style}"><div class="place"><small>${label}</small><h2>${name}</h2></div></div><div class="blurb"><p>${txt}</p><strong>${next} ${icon('next')}</strong></div></button>`;
  const choices=choosingStory?[2,1,0].map(i=>tile('campaign:'+i,books[i])).join(''):
    tile('stories',['Cốt truyện','Ba thiên truyện','Theo dấu nhân duyên và mở những kết cục riêng. Khi kết kiếp, ngươi nhận mảnh ký ức. Một số kết cục còn mở tín vật cho kiếp sau.','atlas l0'],'Chọn thiên truyện')+
    tile('campaign:3',books[3]);
  return `<div class="shell">${header(choosingStory?'Cốt truyện':'Luân hồi')}<section class="sheet chooser volume birthVolumes ${choosingStory?'storyBooks':'playModes'}"><div class="spread"><div><div class="eyebrow">Kiếp thứ ${meta.lives+1}</div><h2>${heading}</h2></div>${btn('back','Quay lại','back')}</div><div class="campaigns">${choices}</div></section></div>`
 }
 const desc=(k,i,d)=>{
   if(k==='origin'){
     const [name,detail]=BirthCatalog.heritage(i),a=origins[i][5];
     return name+' · '+detail+(a==='mind'?'':' · '+labels[a]+(a==='hp'?' tối đa':'')+' +'+(a==='coin'?income(baseGift[a]):baseGift[a]))
   }
   if(k==='tal')return (exclusive(i)?'Chỉ Người xuyên không · ':'')+BirthCatalog.talent(i)[1];
   return paths[i][1]
 }
 const pickButton=(id,text,on)=>`<button data-do="${id}" class="bPick" aria-pressed="${on}">${text}</button>`;
 // Compare two previews with identical race, path and gifts. Keep derived bonuses
 // (including the attack threshold) in Stats.base, the same source as the preview.
 let filters=[];
 let pins={};
 const freshFilter=()=>({attr:-1,availability:null,group:-1});
 function contribution(k,i,d){
  const base={...d,origin:k==='origin'?i:d.origin,
    talents:k==='tal'?d.talents.filter(t=>t!==i):d.talents};
  const before=Stats.base(base,k==='origin');
  const after=Stats.base(k==='tal'?{...base,talents:[...base.talents,i]}:base);
  return after.map((x,j)=>x-before[j])
 }
 function matching(k,d){
  const f=filters[step];
  return BirthCatalog.list(k,d,f.group).filter(i=>
   (!f.availability||unlocked(k,i)===(f.availability==='open'))&&
   (f.attr<0||contribution(k,i,d)[f.attr]>0))
 }
 const optionName=(k,i,d)=>k==='origin'?originName(d,i):pool[k][i][0];
 function filterRow(labels,items){
  const f=filters[step];
   const k=Object.keys(kind)[step],pin=pins[k];
  const open=f.availability==='open',locked=f.availability==='locked';
  return `<div class="filter19">
   <div role="group" aria-label="Lọc theo chỉ số"><strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18l-7 8v6l-4 2v-8Z"/></svg>Lọc</strong>
    ${stat.map((name,i)=>pickButton('attr:'+i,name,f.attr===i)).join('')}</div>
   <div class="filterMeta"><select id="group19" aria-label="Nhóm ${step?'thiên phú':'xuất thân'}">${['Tất cả nhóm',...labels].map((n,j)=>'<option value="'+(j-1)+'" '+(j-1===f.group?'selected':'')+'>'+n+'</option>').join('')}</select>
    <div class="lockFilters" role="group" aria-label="Lọc theo trạng thái mở khóa">
     ${pickButton('availability:open',(open?'✓ ':'')+'Đã mở',open)}
     ${pickButton('availability:locked',(locked?'✓ ':'')+'Đang khóa',locked)}
    </div>
    <small aria-live="polite">${items.length} kết quả</small>
    ${pin!=null&&!items.includes(pin)?`<button class="bPick" data-do="birthPin:${pin}">Bỏ ghim · ${optionName(k,pin,draft)}</button>`:''}
    ${f.attr>=0||f.availability||f.group>=0?btn('clearFilter','Xóa lọc','close','plain'):''}</div>
   ${pin==null?'':`<details class="pinnedTrait"><summary>Đã ghim · ${optionName(k,pin,draft)}</summary>${desc(k,pin,draft)}</details>`}
  </div>`
 }
 function comparison(k,i,d,pin){
   const name=optionName(k,pin,d);
   const baseline=k==='tal'?{...d,talents:d.talents.filter(t=>t!==pin&&t!==i)}:d;
   const pinned=contribution(k,pin,baseline);
   const delta=contribution(k,i,baseline).flatMap((value,j)=>{
     const diff=value-pinned[j];
     return diff?[stat[j]+' '+(diff>0?'+':'')+diff]:[]
   });
   return '<small class="birthBonus">So với '+name+' · '+(delta.join(' · ')||'Sáu chỉ số ngang nhau')+'</small>'
 }
 function tileText(k,i,d,bonus,j){
   if(k==='path')return '<small>'+desc(k,i,d)+'</small>';
   if(pins[k]!=null&&pins[k]!==i)return '<small class="birthTrait">'+desc(k,i,d)+'</small>'+comparison(k,i,d,pins[k]);
   const stats=bonus.flatMap((x,l)=>x>0&&l!==j?[stat[l]+' +'+x]:[]);
   const gift=k==='origin'?origins[i][5]:'';
   if(gift&&gift!=='mind')stats.unshift(labels[gift]+(gift==='hp'?' tối đa':'')+' +'+(gift==='coin'?income(baseGift[gift]):baseGift[gift]));
   const detail=k==='origin'?BirthCatalog.heritage(i)[1]:i===12?'Tăng hiệu quả tu luyện ngay từ đầu.':BirthCatalog.talent(i)[1];
   return '<small class="birthTrait">'+detail+'</small>'+(stats.length?'<small class="birthBonus">'+stats.join(' · ')+'</small>':'')
 }
 function shelf(k,items,d){
  if(!items.length)return `<div class="noMatch19"><b>Không có lựa chọn phù hợp</b><span>Hãy thử nhóm khác hoặc bỏ bớt điều kiện lọc.</span>${btn('clearFilter','Xóa lọc','close')}</div>`;
  return `<div class="bShelf b-${k}${k==='origin'&&items.length===1&&items[0]===48?' outsider19':''}">${items.map(i=>{
    const locked=!unlocked(k,i),wrong=k==='tal'&&exclusive(i)&&d.origin!==48&&!locked,on=k==='tal'?d.talents.includes(i):d[k]===i;
    const bonus=k==='path'?[]:contribution(k,i,d),j=filters[step]?.attr??-1;
    const match=k==='tal'&&BirthCatalog.pair(d.origin)[0]===i;
    const badge=j>=0?'<strong class="gain19">'+stat[j]+' +'+bonus[j]+'</strong>':match?'<strong class="gain19">Hợp xuất thân</strong>':'';
    const name=optionName(k,i,d);
    const tile=`<button data-do="${k}:${i}" class="bTile ${wrong?'wrongOrigin':''} ${locked?'bLocked':''}" aria-pressed="${on}"><span><b>${name}</b>${badge}${locked?lock(prices[k][i]):wrong?icon('lock'):on?'<em>✓</em>':''}</span>${tileText(k,i,d,bonus,j)}</button>`;
    if(k==='path')return tile;
    const pinned=pins[k]===i;
    return `<div class="birthOption">${tile}<button class="birthPin" data-do="birthPin:${i}" aria-label="Ghim ${name} để so sánh" aria-pressed="${pinned}">${pinned?'Bỏ ghim':'Ghim'}</button></div>`
   }).join('')}</div>`
 }
 function birthRadar(vals){
  const point=(i,r)=>[150+Math.sin(i*Math.PI/3)*r,91-Math.cos(i*Math.PI/3)*r];
  const points=r=>stat.map((_,i)=>point(i,r).join(',')).join(' ');
  const max=Math.max(8,...vals);
  return `<svg class="birthRadar23" viewBox="0 0 300 185" role="group" aria-label="Lục thuộc tính: ${stat.map((n,i)=>n+' '+vals[i]).join(', ')}">
   ${[23,46,69].map(r=>`<polygon class="radarGrid23" points="${points(r)}"/>`).join('')}
   ${stat.map((_,i)=>{const [x,y]=point(i,69);return `<path class="radarGrid23" d="M150 91L${x} ${y}"/>`}).join('')}
   <polygon class="radarFill23" points="${vals.map((v,i)=>point(i,14+55*v/max).join(',')).join(' ')}"/>
   ${stat.map((n,i)=>{const [x,y]=point(i,85),anchor=i===0||i===3?'middle':i<3?'start':'end';return Glossary.svgMark('stat'+i,x,y,n,anchor)}).join('')}
  </svg>`
 }
 function pairing(d){
   const [id,reason]=BirthCatalog.pair(d.origin);
   const tag=d.talents.includes(id)?'Đã phối hợp':unlocked('tal',id)?'Hợp với':'Gợi ý mở';
   return '<small class="birthPair">'+tag+' <b>'+talents[id][0]+'</b> · '+reason+'</small>'
 }
 function aside(d){
  const vals=typeof Stats==='undefined'?mods(d):Stats.base(d);
  const o=origins[d.origin],p=paths[d.path];
  let extra=step===0?`<button class="originBio20" data-do="originBio">${icon('book')}<b>${o[1]}</b><span>Chi tiết ›</span></button>`:step===1?`<b>Thiên phú · ${d.talents.length}/3</b><div class="bTags">${d.talents.map(i=>btn('tal:'+i,talents[i][0]+' ×')).join('')||'Chọn ba thiên phú từ các nhóm bất kỳ.'}</div><small>Bấm lại vào thiên phú đã chọn để bỏ.</small>`:`<b>${p[0]} · ${p[2]}</b><p>${tiers[d.path].join(' → ')}</p><small>${d.talents.map(i=>talents[i][0]).join(' · ')}</small>`;
  return `<aside class="bPreview"><small>${books[d.campaign][0]}　/　${races[d.race]} tộc</small><h3 id="bName">${esc(d.name||'Vô danh')}</h3><div>${originName(d)} · ${p[0]} · ${d.root>=0?roots[d.root][0]+' linh căn':'Chưa xem linh căn'}</div>${birthRadar(vals)}<div class="bStats">${stat.map((n,j)=>'<span class="'+(filters[step]?.attr===j?'selectedStat19':'')+'">'+Glossary.mark('stat'+j,n)+' <b>'+vals[j]+'</b></span>').join('')}</div>${extra}${step<2?pairing(d):''}</aside>`
 }
 const genders=['Nam','Nữ'];
 function identity(d){
  return `<div class="shell birthShell">${header(books[d.campaign][0])}
   <section class="sheet birthSheet identitySheet">
    <div><div class="eyebrow">Bước 1 / ${d.campaign?5:4}</div><h2>Đặt tên nhân vật</h2></div>
    <div class="identityFields">
     <label for="hero">Đạo danh</label>
     <div class="identityName"><input class="input" maxlength="20" id="hero" enterkeyhint="done" value="${esc(d.name)}" placeholder="Nhập đạo danh">${ib('rename','dice','Gieo tên khác')}</div>
     <div id="genderLabel">Giới tính</div>
     <div class="identityOptions" role="group" aria-labelledby="genderLabel">${genders.map((g,i)=>pickButton('gender:'+i,g,g===d.gender)).join('')}</div>
     <div id="raceLabel">Chủng tộc</div>
     <div class="identityOptions" role="group" aria-labelledby="raceLabel">${races.map((r,i)=>{
       const [a,b]=racePairs[i];
       return '<div class="raceChoice">'+pickButton('race:'+i,'<b>'+r+' tộc</b>',i===d.race)+'<small><span>'+Glossary.stat(a)+' +2</span> · <span>'+Glossary.stat(b)+' +1</span></small></div>'
     }).join('')}</div>
     ${meta.lives?btn('echo',d.carry>=0?'Tín vật · '+memoriesOfLife[d.carry][0]:'Tín vật','leaf'):''}
    </div>
    <div class="bHead bBottom">${btn('back','Quay lại','back')}${btn('forward','Tiếp theo','next','primary')}</div>
   </section></div>`
 }
 function setupPage(){
  if(owner!==draft){owner=draft;pins={};filters=[freshFilter(),freshFilter()];choosingStory=false;Ritual.reset(draft);draft.race??=0;draft.gender??=genders[0]}
  if(pins.tal!=null&&!catalog('tal',draft).includes(pins.tal))delete pins.tal;
  if(step===-2)return identity(draft);
  if(step===-1)return chapters();
  if(step===3)return professionPick();
  const d=draft,k=Object.keys(kind)[step];
  const heading=['Chọn xuất thân','Chọn ba thiên phú','Trắc linh căn và chọn đường tu'][step];
  const labels=step<2?BirthCatalog.labels(k,d):[];

  const top=step===2?`<div class="chosenPath"><b>${paths[d.path][0]} · ${paths[d.path][2]}</b><small>${tiers[d.path].join(' → ')}</small><small>${PathKit.summary(d.path)}</small></div>`:'';
  const items=labels.length?matching(k,d):prices[k].map((v,i)=>i);
  return `<div class="shell birthShell">${header(books[d.campaign][0])}<section class="sheet birthSheet"><div class="bHead"><div><div class="eyebrow">Bước ${step+2} / ${d.campaign?5:4} · ${available(k,d).length}/${catalog(k,d).length} đã mở</div><h2>${heading}</h2></div><div class="row wrap">${btn('birthShop','Luân hồi các · '+meta.points+' ◇','book')}${btn('random',step===2?'Ngẫu nhiên đường tu':'Gieo ngẫu nhiên','dice')}</div></div>
   <div class="bBody"><div class="bChoices">${top}${labels.length?filterRow(labels,items):""}${shelf(k,items,d)}${k==='origin'&&filters[0].group===2&&items.includes(48)?`<div class="originPerks"><div><b>${icon('shard')} Người xuyên không · Ủy thác</b><small>Nhận hoặc bỏ qua. Chọn Nghịch mệnh để nhân đôi thưởng, đổi lại trễ hạn có thể mất mạng.</small></div><div><b>${icon('book')} Ba thiên phú riêng</b><small>Đọc trước thiên cơ nới hạn, Nhân đôi dữ liệu tăng thưởng và Tường lửa giảm phạt.</small></div><div><b>${icon('crown')} Hào quang Đảo thời</b><small>${Dao.haloGoal} Mỗi ba lượt tăng sát thương, hồi máu và chặn đòn.</small></div></div>`:''}</div>${step===2?Ritual.orb(d):aside(d)}</div>
   ${step===2&&!d.campaign?difficultyPick(true):''}
   <div class="bHead bBottom">${btn('back','Quay lại','back')}<small>◇ Giá mở vĩnh viễn bằng mảnh ký ức</small>${btn('forward',step===2&&!d.campaign?'Nhập thế':'Tiếp theo','next','primary',(step===1&&d.talents.length!==3||step===2&&!Ritual.ready()))}</div></section></div>`
 }
 const sections=['Nâng cấp','Mở khóa','Tín vật','Sảnh danh vọng','Lịch sử'];
 let page=0,direct=false;
 const priced=k=>catalog(k).filter(i=>prices[k][i]);
 function lock(cost){return `<em aria-label="Khóa, ${cost} mảnh ký ức">${icon('lock')} ${cost} ◇</em>`}
 function library(){
   const ids=priced(group),pages=Math.ceil(ids.length/6),d=mode==='setup'?draft:s||{campaign:2};
   if(pending>=0){
     const i=pending,cost=prices[group][i],left=meta.points-cost;
     const family=group==='path'?'Đạo pháp':BirthCatalog.heading(group,i);
     return `<section class="buyCard"><div class="eyebrow">${kind[group]}　/　${family}</div>
       <h2>${icon('lock')} ${pool[group][i][0]}</h2><p>${desc(group,i,d)}</p>
       <div class="priceLine"><span>Giá mở <b>${cost} mảnh</b></span><span>${left<0?'Còn thiếu':'Sau khi mở còn'} <b>${Math.abs(left)} mảnh</b></span></div>
       <small>${left<0?'Hoàn thành một kiếp để nhận thêm mảnh ký ức.':'Mở vĩnh viễn cho các kiếp sau. Trở về bước tạo nhân vật để chọn.'}</small>
       <div class="row wrap">${btn(direct?'close':'keyBack',direct?'Hủy':'Danh mục','back')}${btn('buyKey:'+group+i,'Xác nhận mở · '+cost+' ◇','','primary',left<0)}</div></section>`
   }
   return `<section id="birthShop"><div class="bTabs">${Object.keys(kind).map((k,i)=>pickButton('keyGroup:'+i,kind[k]+' · '+available(k).length+'/'+catalog(k).length,k===group)).join('')}</div>
   <div class="shopGrid">${ids.slice(index*6,index*6+6).map(i=>{
     const owned=unlocked(group,i),v=prices[group][i];
     return `<button class="bTile ${owned?'bOwned':'bLocked'}" data-do="unlockBirth:${i}" ${owned?'disabled':''}><span><b>${pool[group][i][0]}</b>${owned?'<em>✓ Đã mở</em>':lock(v)}</span><small>${desc(group,i,d)}</small>${owned?'':'<strong>'+(meta.points<v?'Thiếu '+(v-meta.points)+' mảnh':'Xem và mở ›')+'</strong>'}</button>`
   }).join('')}</div>
   ${pages>1?'<div class="spread">'+btn('keyPage:'+(index-1),'Trước','back','',!index)+'<small>Trang '+(index+1)+' / '+pages+'</small>'+btn('keyPage:'+(index+1),'Sau','next','',index>=pages-1)+'</div>':''}</section>`
 }
 function archive(){
   const found=ends.map((_,i)=>meta.unlocked?.includes(i)||meta.book.some(x=>x.n===i));
   let body='';
   if(page===0)body='<p>Năm bậc lần lượt tốn 4, 6, 8, 10 và 12 mảnh ký ức. Bạn nhận phần tăng thêm khi bắt đầu kiếp mới.</p>'+gifts.map(([t,v],i)=>{
     const rank=meta.gift[i],max=rank>=5,fee=4+rank*2,short=meta.points<fee;
     return `<div class="rankRow"><div><b>${t}</b> · Bậc ${rank}/5<small>${v}</small><div class="ranks">${[1,2,3,4,5].map(k=>'<i class="'+(k<=rank?'filled':'')+'"></i>').join('')}</div></div>${btn('gift:'+i,max?'✓ Tối đa':short?'Thiếu '+(fee-meta.points)+' mảnh':'Nâng bậc · '+fee+' ◇',short&&!max?'lock':'',max||short?'':'primary',max||short)}</div>`
   }).join('');
   if(page===1)body=library();
   if(page===2)body='<p>'+(mode==='setup'?'Chọn một tín vật mang theo. Bấm lại để bỏ chọn.':'Có thể mang một tín vật khi tạo nhân vật mới.')+'</p><div class="shopGrid">'+memoriesOfLife.map(([n,ids,v],i)=>{
     const can=echoesOpen(i),on=mode==='setup'&&draft.carry===i;
     return `<button class="bTile" data-do="archiveCarry:${i}" aria-pressed="${on}" ${can&&mode==='setup'?'':'disabled'}><span><b>${n}</b>${can?on?'✓ Đã chọn':'Đã mở':icon('lock')}</span><small>${can?v:'Cần kết cục '+(ids?ids.map(x=>x+1).join(' hoặc '):'bất kỳ')}</small></button>`
   }).join('')+'</div>';
   if(page===3){
     const hints=['Khi sinh lực cạn','Đi theo đường sông','Đạt cảnh giới thứ 6','Một cái tên đổi lấy nhiều người','Lời hứa với Miên','Cuốn sổ của Kha','Quyền lực và cấm thuật','Ký ức từ kiếp trước','Thất thủ trước triều','Đưa người đi sơ tán','Thương hội','Bốn người bạn','Kiến thiết thành nổi','Thắng thần triều','Độc chiếm hải ấn','Biển gọi tên làng',...worldEnd.map(x=>x[2]),...Life.lines.map(x=>x[2])];
     body=Chronicle.hall()+Chronicle.collection()+`<h3>Các đoạn kết</h3><p>Đã khám phá ${found.filter(Boolean).length} / ${ends.length} đoạn kết</p><div class="shopGrid">${ends.map(([name,desc],i)=>`<div class="bTile"><span><b>${String(i+1).padStart(2,'0')} · ${found[i]?name:'Chưa khám phá'}</b>${found[i]?'✓':icon('lock')}</span><small>${found[i]?desc:hints[i]}</small></div>`).join('')}</div>`
   }
   if(page===4)body=meta.book.map(x=>`<div class="rankRow"><b>${esc(x.name)} · ${x.age} tuổi${x.immortal?' · '+['','Tán Tiên','Địa Tiên','Thiên Tiên'][x.immortal]:''}</b><span>${ends[x.n][0]}</span></div>`).join('')||'<p>Chưa có kiếp nào khép lại. Khi kết kiếp, tên và đoạn kết của nhân vật sẽ được ghi ở đây.</p>';
   return `<div class="archiveBox"><header><div class="spread"><h2>Luân hồi các</h2>${btn('close',mode==='setup'?'Về tạo nhân vật':'Quay lại','back')}</div>
   <div class="archiveInfo"><b>◇ ${meta.points} mảnh ký ức</b><span>${meta.lives} kiếp đã qua</span></div>
   <nav aria-label="Luân hồi các">${sections.map((n,i)=>pickButton('archiveTab:'+i,icon(['mountain','lock','leaf','crown','book'][i])+n,page===i)).join('')}</nav></header>
   <article><h3>${sections[page]}</h3>${body}</article></div>`
 }
 function refreshDraft(){
   if(mode!=='setup')return;
   const shelf='.bChoices .bShelf',y=document.querySelector(shelf)?.scrollTop||0,xy=[scrollX,scrollY];
   const focus=document.activeElement?.dataset.do;
   render();
   const after=document.querySelector(shelf);
   if(after)after.scrollTop=y;
   if(focus)Array.from(document.querySelectorAll('.birthSheet button')).find(b=>b.dataset.do===focus)?.focus({preventScroll:true});
   window.scrollTo(...xy)
 }
 function handle(id,i,v){
   if(['new','archive','birthShop'].includes(id)&&meta.keys?.length){
     const before=meta.keys;
     const refund=BirthCatalog.reconcile(meta,prices);
     if(before.join()!==meta.keys.join()&&save())notify(refund?'Đã hoàn '+refund+' mảnh ký ức từ những lựa chọn đã gộp.':'Đã chuyển quyền mở khóa sang lựa chọn tương ứng.')
   }
   if(id==='originBio'&&mode==='setup'&&step===0){
     const o=origins[draft.origin],note=draft.origin===49?'Vào Du ngoạn để đọc và hồi âm. Thư đến cách nhau nhiều năm. Lá thư thứ hai tặng bí kíp nếu còn bộ chưa học. Những thư sau có 40% cơ hội kèm quà, cách nhau ít nhất 8 năm, tối đa ba phần quà mỗi kiếp.':draft.origin===48?Dao.haloGoal+' Vòng này nhận chủ theo xuất thân, dùng được với cả bốn tộc.':'Cùng tộc mới dùng được kỹ năng hào quang. Khác tộc vẫn được tăng chỉ số.';
     modal='originBio';
     dlg.innerHTML=`<div class="modalHead spread"><h2>${o[1]}</h2>${ib('close','close','Đóng')}</div><h3>${originName(draft)}</h3><p class="askText">${o[2]}</p><p class="perk16">${desc('origin',draft.origin,draft)}</p><p>${note}</p>`;
     dlg.showModal();return true
   }
   if(id==='archive'||id==='birthShop'){
     page=id==='birthShop'?1:i===3?3:0;group=mode==='setup'?Object.keys(kind)[step]||'origin':'origin';
     direct=false;pending=-1;index=0;pop('archive');return true
   }
   if(id==='archiveTab'||id==='keyBack'||id==='keyGroup'||id==='keyPage'){
     if(id==='archiveTab')page=i;
     if(id==='keyGroup'){group=Object.keys(kind)[i];index=0}
     if(id==='keyPage')index=i;
     pending=-1;direct=false;pop('archive');return true
   }
   if(id==='archiveCarry'){
     if(mode==='setup'&&echoesOpen(i)){draft.carry=draft.carry===i?-1:i;refreshDraft();pop('archive')}return true
   }
   if(id==='unlockBirth'){
     if(priced(group).includes(i)&&!unlocked(group,i)){pending=i;direct=false;pop('archive')}return true
   }
   if(id==='buyKey'){
     if(!dlg.open||modal!=='archive'||page!==1||pending<0||v!==group+pending)return true;
     const cost=prices[group][pending],name=pool[group][pending][0];
     if(!cost||meta.points<cost||unlocked(group,pending))return true;
     meta.points-=cost;(meta.keys??=[]).push(v);pending=-1;save();
     if(direct)dlg.close();refreshDraft();if(!direct)pop('archive');
     notify('Đã mở '+name+' · Còn '+meta.points+' mảnh');return true
   }
   if(id==='gift'&&dlg.open&&modal==='archive'&&page===0){
     const fee=4+meta.gift[i]*2;if(meta.points>=fee&&meta.gift[i]<5){
       meta.gift[i]++;meta.points-=fee;save();refreshDraft();pop('archive')
     }
     return true
   }
   if(mode!=='setup')return false;
   if(id==='birthPin'&&filters[step]){
     const k=Object.keys(kind)[step];
     if(catalog(k,draft).includes(i)){
       pins[k]=pins[k]===i?null:i;
       refreshDraft();
       const control=document.querySelector(`[data-do="birthPin:${i}"]`);
       if(control)control.scrollIntoView({block:'nearest'});
       else document.querySelector('#group19')?.focus({preventScroll:true})
     }
     return true
   }
   if(filters[step]&&['attr','availability','clearFilter','tab'].includes(id)){
     const f=filters[step];
     if(id==='attr'&&stat[i]){f.attr=f.attr===i?-1:i;f.group=-1}
     if(id==='availability')f.availability=f.availability===v?null:v;
     if(id==='clearFilter')filters[step]=freshFilter();
     if(id==='tab')f.group=i;
     render();
     const selector=id==='tab'?'#group19':`[data-do="${id==='clearFilter'?'attr:0':id+':'+v}"]`;
     document.querySelector(selector)?.focus({preventScroll:true});return true
   }
   if(Object.hasOwn(pool,id)&&!catalog(id,draft).includes(i))return true;
   if(Object.hasOwn(pool,id)&&!unlocked(id,i)){
     group=id;index=Math.floor(priced(group).indexOf(i)/6);page=1;pending=i;direct=true;pop('archive');return true
   }
   if(id==='tal'&&exclusive(i)&&draft.origin!==48){notify('Hãy chọn xuất thân Người xuyên không trước.');return true}
   if(id==='origin'&&i!==48){draft.talents=draft.talents.filter(n=>!exclusive(n));filters[1]=freshFilter()}
   if(id==='origin'){draft.origin=i;refreshDraft();return true}
   if(id==='tal'){
     const arr=draft.talents;
     if(arr.includes(i))arr.splice(arr.indexOf(i),1);
     else if(arr.length<3)arr.push(i);
     else{notify('Đã chọn đủ 3. Bấm dấu × để bỏ một thiên phú.');return true}
     refreshDraft();return true
   }

  if(step===-1&&(id==='stories'||id==='back'&&choosingStory)){
    choosingStory=id==='stories';render();window.scrollTo(0,0);return true
  }
  if(id==='campaign'){
    if(i!==3)delete draft.season;
    choosingStory=i!==3;draft.campaign=i;step=-2;tab=Math.floor(draft.origin/8);
    render();window.scrollTo(0,0);return true
  }
  if(id==='back'&&(step===0||step===-2)||id==='forward'&&step===-2){
    if(id==='forward'){
      draft.name=draft.name.trim()||pick(names);
      step=0;tab=Math.floor(draft.origin/8)
    }else step=step===0?-2:-1;
    render();window.scrollTo(0,0);return true
  }
  if(id==='gender'){draft.gender=genders[i];refreshDraft();return true}
  if(id==='race'){draft.race=i;refreshDraft();return true}
  if(id==='random'&&step>=0&&step<3){
   const picks=step<2?matching(step?'tal':'origin',draft).filter(n=>unlocked(step?'tal':'origin',n)&&(!step||draft.origin===48||!exclusive(n))):[];
   if(step<2&&picks.length<(step?3:1)){notify('Không đủ lựa chọn đã mở. Hãy bỏ bớt điều kiện lọc.');return true}
   if(step===0){filters[1]=freshFilter();draft.origin=pick(picks);if(draft.origin!==48)draft.talents=draft.talents.filter(n=>!exclusive(n));tab=Math.floor(draft.origin/8)}
   if(step===1){const open=picks;draft.talents=Array.from({length:3},()=>open.splice(rand(open.length),1)[0]);tab=-1}
   if(step===2){draft.path=pick(available('path'))}
   render();return true
  }
  if(id==='forward'&&step===1&&draft.talents.length!==3)return true;
  return false
 }
 if(typeof document!=='undefined')document.addEventListener('change',e=>{if(e.target.id==='group19')go('tab:'+e.target.value)});
 if(typeof document!=='undefined')document.addEventListener('keydown',e=>{
   if(e.target.id!=='hero'||e.key!=='Enter'||e.isComposing||e.keyCode===229||e.repeat)return;
   e.preventDefault();
   e.target.blur()
 });
 if(typeof document!=='undefined')document.addEventListener('input',e=>{if(e.target.id==='hero'){const box=document.getElementById('bName');if(box)box.textContent=e.target.value||'Vô danh'}});
 return {originName,rootText:i=>effect(...rootPairs[i],1,1),setup:setupPage,go:handle,archive,library,mods,realm,unlocked,available}
})();

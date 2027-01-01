'use strict';
// Append-only. Old encounters and their mementos keep the original eight IDs.
const HeartRoster=(()=>{
 const people=[];
 function add(female,male,work,age,discipline,token,quote,opening,tale,visit){
   people.push({female,male,work,age,discipline,token,quote,opening,tale,visit})
 }
 add('Tạ Hồng Sa','Tạ Dư','thợ nung gốm',25,1,'mảnh men rạn','Cái chén này biết hát. Phải rót đầy thì mới chịu mở miệng.',
  ['Tiếng ngâm trong lò','Trên bệ đá có hai chén trà. Một chiếc ngân khe khẽ theo tiếng nước.','Ghép hai miệng chén','Gõ mạnh cho tiếng vang xa','Một vệt nứt bò qua đáy. Người thợ gói cả hai chén vào tạp dề, lặng lẽ đi rồi.'],
  ['Màu trời sau bão','“Cha ta chỉ để lại nửa trang men lam. Nửa kia trôi xuống khe rồi.”',
   ['Dò vết tro cũ','Trong tro còn sót một nhúm vỏ thông cháy dở.','Thử men vỏ thông','Mẻ chén ra lò xanh biếc. Chiếc xấu nhất sứt một góc, vừa khít vào chỗ ngươi thường đặt ngón tay.'],
   ['Nhặt sỏi bờ khe','Đá dưới nước sáng lên những vệt bạc.','Nung men đá suối','Dưới đáy mỗi chén hiện một khúc suối. Xếp cả bàn mới thấy chỗ hai người ngồi.']],
  ['Hỏa linh chiếm lò, ta sợ hỏng cả mẻ chén.','Mở cửa lò phụ cho nó trú.','Lửa ngoan rồi. Ta để sẵn cho ngươi một bát canh trên bệ.','Hỏa linh lò gốm','Lò còn ấm. Ta nặn thêm đôi cá bằng đất thừa, tặng ngươi một con.']);
 add('Bùi Yến Nhi','Bùi Triều','người nuôi chim thư',23,2,'ống thư trúc','Con chim này chỉ chịu đậu vai trái. Vai phải của ta dính mật.',
  ['Thư rơi từ trời','Một cánh chim ướt sà vào vạt áo. Người đuổi theo chìa tay ra rồi lại rụt về.','Lấy áo ủ chim','Huýt sáo cho chim bay tiếp','Cánh non va vào cành. Người kia bế nó chạy về phía xóm.'],
  ['Lá thư không tên','“Nó mang thư về suốt mười năm. Địa chỉ chỉ có một nhành đào.”',
   ['Hỏi người bán hoa','Bà lão nhận ra vết khắc hình trăng trên nhành đào.','Đưa thư lên am','Ni cô đọc đến câu cuối thì cười. Trên bàn, hai chén trà đã chờ từ sáng.'],
   ['Thả chim dẫn đường','Chim bay ba vòng quanh giếng cạn.','Kéo giỏ dưới giếng','Trong giỏ có mười phong thư đáp. Hai người đọc địa chỉ cho chim nghe suốt một đêm.']],
  ['Ưng xám rình ngoài chuồng thư.','Treo vải sáng trên sào.','Nó tránh xa rồi. Con chim út cứ mổ vào tên ngươi.','Ưng xám sườn núi','Thư đã tới. Chuyến kế ta cho nó mang một lời cảm tạ.']);
 add('Diệp Vân Dung','Diệp Khanh','nghệ nhân múa rối',27,0,'bàn tay rối gỗ','Rối tướng quân sợ bóng tối. Đêm nào ta cũng để đèn cho ông ấy.',
  ['Tướng quân cúi chào','Con rối gỗ trang nghiêm chắp tay trước một con mèo ngủ. Sau màn vang tiếng nín cười.','Đáp lễ thay mèo','Giật dây gọi rối dậy','Dây tơ quấn cứng. Người múa rối hạ màn khi chưa hết tích.'],
  ['Vai diễn cuối','“Mẹ ta từng lồng tiếng cho tướng quân. Ta chẳng học được cách mẹ cười.”',
   ['Tập làm khán giả','Ngươi vỗ tay lạc nhịp. Sau màn có một tiếng khúc khích.','Diễn tích tướng về làng','Tướng quân bước hụt bậc thềm. Cả sân cười, tiếng sau màn lại thân quen nhất.'],
   ['Đổi vai cho tướng','Bỏ mũ ra mới thấy ông có hai búi tóc trẻ con.','Kể chuyện ngày bé','Rối con vừa lên sân đã đòi mẹ. Ngươi ngồi hàng đầu, ôm giúp chiếc mũ.']],
  ['Mộc yêu treo hết dây rối lên cây.','Cứ để nó xem một tích.','Nó nghe xong còn cúi chào khán giả.','Mộc yêu sau màn','Dây đã gỡ, ông tướng cứ đòi chắp tay cảm tạ ngươi.']);
 add('Lâm Thu Nghi','Lâm Bách','người giữ rừng trúc',30,2,'đốt trúc mưa','Từng thân trúc đều có giọng. Cây già kia hay nhắc ta về ăn cơm.',
  ['Rừng trúc gọi người','Trời đứng gió. Một lối nhỏ tự mở giữa rừng rồi khép lại sau chân ngươi.','Đứng yên lắng nghe','Chặt trúc đánh dấu','Cây non bật khóc. Người giữ rừng quay lưng băng lại thân cây.'],
  ['Mùa trúc trổ hoa','“Rừng này chỉ nở một lần rồi lụi. Ta muốn giữ được chút gì.”',
   ['Hứng hạt dưới trăng','Sương làm ướt cả hai tay áo. Hạt trúc nằm gọn trong lòng bàn tay.','Ươm rừng bên suối','Măng mọc qua khe dép để quên. Ngươi đành cõng người giữ rừng về.'],
   ['Chép tiếng rừng đêm','Từng tiếng lá hóa nét dài ngắn trên cát.','Khắc nhịp trên ống trúc','Gió đầu mùa qua cửa sổ, một khu rừng cũ rì rào trong nhà.']],
  ['Lợn rừng xới tung bãi măng.','Gom quả rụng dẫn nó đi.','Bãi măng yên rồi. Ta giữ cho ngươi ngọn non đầu tiên.','Trư yêu rừng trúc','Đường về phủ kín lá. Ta quét một lối chỉ vừa hai người.']);
 add('Kỷ Tinh La','Kỷ Trác','quan trắc tinh tú',24,0,'thước ngắm sao','Ngươi thử nhìn qua đây. Ta trông thấy một vệt sao mọc ngay giữa ban ngày.',
  ['Sao bên đáy giếng','Bên giếng có người kê một ống đồng, chân ghế chênh vênh trên phiến đá.','Giữ ghế cho người ngắm','Hắt nước thử ánh sao','Vệt sáng vỡ tan. Tờ giấy ghi giờ chìm xuống giếng.'],
  ['Ngôi sao chậm bước','“Cứ bảy hôm nó lại lạc khỏi chòm. Hay ta tính sai?”',
   ['Đối chiếu đồng hồ nước','Một giọt nước bám mãi ở môi bình.','Mài lại miệng bình','Sao trở về chòm. Người đếm giờ quên mất thời gian bên ngươi.'],
   ['Theo sao lên núi','Tới đỉnh núi, vệt sáng lại chui xuống mây.','Ghé thôn dưới mây','Thì ra đèn chợ phiên mỗi tuần thắp một lần. Hai người mua một chiếc mang về.']],
  ['Yêu vân nuốt mất trời đêm.','Dùng gương đón ánh trăng.','Mây soi bóng mình rồi ngượng ngùng tản hết.','Yêu vân đỉnh tháp','Tối nay trời quang. Chỗ cạnh ta còn trống.']);
 add('Mạc An Ca','Mạc Lang','đầu bếp lữ hành',29,1,'thìa gỗ lê','Nếm hộ ta một thìa. Đừng khen vội, ta vừa đánh rơi cả túi muối.',
  ['Nồi canh bên đường','Mùi canh kéo cả đoàn khách dừng chân. Người cầm muôi đang nhăn mặt.','Thêm ít nước trong','Rắc thêm gia vị','Cả đoàn khát nước suốt đèo. Người đầu bếp lặng lẽ gỡ biển quán.'],
  ['Vị ngọt cố hương','“Ngày tuyết rơi, cha ta nấu canh ngọt lắm. Ta thử mấy loại đường đều sai.”',
   ['Nếm củ cải đầu đông','Củ vừa nhổ giòn tan, vị ngọt lưu trên đầu lưỡi.','Hầm một nồi thật lâu','Canh cạn còn hai bát. Bát to hơn cứ được đẩy qua đẩy lại.'],
   ['Tìm chiếc nồi của cha','Bên quai nồi có một vạch ghi chiều cao thuở bé.','Nấu cho trẻ trong thôn','Một đứa nhỏ nhón chân kê cằm lên quai nồi. Người đầu bếp nhận ra mình năm ấy.']],
  ['Quỷ đói ôm chặt bao gạo.','Dọn thêm cho nó một bát.','Nó ăn xong còn rửa bát. Ta lại nhớ bữa đầu gặp ngươi.','Quỷ đói bên bếp','Ta nấu cháo khuya, đường về có xa cũng nhớ ghé.']);
 add('Hứa Đan Thanh','Hứa Hoài','thợ vá tranh',26,0,'cuộn lụa vụn','Nét bút này run vì người vẽ đang cười. Ngươi xem cái đuôi mèo là biết.',
  ['Mèo đi mất','Trên tranh còn một chiếc đuôi. Ngoài cửa sổ có dấu chân mực nhỏ xíu.','Lần theo dấu mực','Vẽ đè một con mèo','Hai con mèo tranh chỗ đến rách lụa. Người thợ ôm tranh bỏ đi.'],
  ['Bức họa bị cắt','“Người mua chỉ muốn giữ cảnh núi. Họ cắt mất người chèo thuyền rồi.”',
   ['Nhặt lụa dưới sàn','Mái chèo nằm trong một nếp lụa gấp tư.','Nối lại dòng sông','Con thuyền về đúng bến. Trên bờ vừa có thêm hai bóng người.'],
   ['Mượn một tờ giấy','Một góc giấy vừa vặn che vết cắt.','Vẽ miền hạ lưu','Giữa hai tranh có một nhịp cầu. Ngày nào người chèo thuyền cũng qua thăm.']],
  ['Cá mực ăn loang bức thủy mặc.','Dẫn đàn cá sang nghiên.','Nghiên giờ có cả thủy triều. Ta chép tên ngươi lúc nước lên.','Ngư yêu trong tranh','Rửa bút xong ta mới thấy mực vương trên má ngươi.']);
 add('Từ Ngọc Liên','Từ Cảnh','người chèo thuyền sen',22,1,'đài sen khô','Đừng sợ đỉa. Thứ đang túm chân ngươi là dây neo của ta.',
  ['Đầm sen không lối','Giữa biển lá, một chiếc thuyền tròn cứ quay tại chỗ. Chủ thuyền cười vang.','Nối dài mái chèo','Nhổ ngó sen mở lối','Rễ bật lên từng mảng. Chủ đầm mời ngươi lên bờ.'],
  ['Hạt sen trăm tuổi','“Hạt này bà để lại. Nếu nó không nảy mầm, ta chẳng còn hạt nào nữa.”',
   ['Ủ hạt trong bùn ấm','Một chồi xanh rụt rè thò ra khỏi vỏ.','Đưa mầm ra giữa đầm','Bông đầu tiên nở gần thuyền. Hai người thay nhau thức trông hoa.'],
   ['Giữ hạt chờ mùa lũ','Nước dâng đầy chiếc chum cũ trong sân.','Gieo sen trong chum','Ngày trổ nụ, chủ đầm khiêng cả chum đến cửa nhà ngươi.']],
  ['Rắn nước quấn chân sào.','Thả sào trôi về bụi lác.','Nó về ổ rồi. Ta dùng hai bàn tay chèo đến tìm ngươi.','Xà yêu đầm sen','Ta hái một lá thật rộng để hai đứa trú mưa.']);
 add('Ninh Tố Hòa','Ninh Viễn','người trông trạm dịch',31,2,'thẻ gỗ qua trạm','Khách đi vội quên nhiều thứ lắm. Có người bỏ quên cả ngựa.',
  ['Ngựa chờ chủ','Một con ngựa già đứng ngoài trạm ngậm dây cương. Người giữ trạm chải bờm cho nó.','Đọc dấu trên yên','Dắt ngựa sang chợ','Ngựa giật cương chạy về. Cửa trạm đóng ngay trước mặt ngươi.'],
  ['Ngọn đèn chờ khách','“Đã mười năm không ai xin trọ. Tối nay ta có nên thắp đèn nữa chăng?”',
   ['Đợi thêm một canh','Ngoài mưa có tiếng gậy dò đường.','Dọn phòng đón khách','Vị khách đầu tiên kể liền mười chuyện. Đến sáng ngươi vẫn chưa buông tay người ngồi cạnh.'],
   ['Đem đèn ra ngã rẽ','Cỏ cao lấp mất tên trạm trên bảng gỗ.','Phát cỏ mở đường','Cuối mùa, ngựa hý đầy sân. Chủ trạm giữ lại cho ngươi một phòng nhìn về núi.']],
  ['Sói lửa rình đàn ngựa trạm.','Rắc tro lạnh quanh chuồng.','Sói đi rồi. Ngựa già vẫn đứng hóng ngươi.','Sói lửa đường quan','Ngựa đưa ta về. Ta muốn lần tới cùng ngươi đi bộ.']);
 add('Phó Khinh Vân','Phó Dực','người khâu ô giấy',24,1,'nan ô cong','Ô ta che được mưa ngang. Còn mưa dọc thì… ngươi né sang bên này.',
  ['Cơn mưa xiên','Một chiếc ô giấy đưa qua đầu ngươi, nước nhỏ đều từ lỗ thủng trên đỉnh.','Che lỗ thủng bằng lá','Gấp ô thật mạnh','Nan tre gãy đôi. Chủ ô đội mưa đi một mình.'],
  ['Chiếc ô thiếu nắng','“Ta hẹn giao ô cho một người chưa từng thấy nắng. Phải vẽ nắng ra sao?”',
   ['Hứng nắng qua lá','Đốm vàng nhảy múa trên giấy trắng.','Đục hoa trên lớp lót','Cứ nghiêng ô là lá lay. Người nhận ô cười đến rưng rưng.'],
   ['Mang ô ra phơi','Giấy ấm lên, tỏa mùi cỏ mới.','May túi thơm trên cán','Người nhận ô hít sâu. Ngươi thấy một bàn tay lặng lẽ tìm tay mình.']],
  ['Phong quỷ cuốn cả sạp ô lên mái.','Mở chiếc ô lớn nhất dụ nó.','Nó mải xoay ô tới chóng mặt. Còn ta mải đỡ ngươi.','Phong quỷ đầu phố','Ta để dành một chiếc ô đủ rộng cho đôi ta.']);
 add('Đỗ Hoài Sương','Đỗ Nham','thợ tạc bia',32,2,'viên đá khắc mây','Ngươi nghe đá trả lời chứ? Nó vừa chê ta gõ sai nhịp đấy.',
  ['Đá biết cười','Giữa đường núi có người đang áp tai vào một tảng đá rỗng.','Gõ đáp ba tiếng','Thử kiếm trên đá','Mũi kiếm xóa mất dòng chữ nhỏ. Người thợ cất đục vào bao.'],
  ['Tên bị gió mài','“Bia ghi công dựng cầu đã mờ. Ai sẽ còn nhớ người gánh đá?”',
   ['Dập chữ trên giấy','Tờ giấy hiện ra một hàng dấu chân bé xíu.','Hỏi nhà bên cầu','Bà cụ nhấc chân đo thử. Ngày ấy bà gánh cơm cho cả đội.'],
   ['Gọi người trong thôn','Mỗi nhà đem đến một viên đá có khắc tên.','Lát lối lên cầu','Bước chân qua từng phiến đá nghe như có người đi cùng.']],
  ['Thạch quái chặn cửa hang.','Gõ lại nhịp đục ngày trước.','Nó gõ đáp rồi lùi vào. Hóa ra nó nhớ tiếng ngươi.','Thạch quái chân cầu','Đá vụn đầy sân. Ta lựa được một viên giống bàn tay ngươi.']);
 add('Ôn Tử Du','Ôn Kha','người coi thư lâu',28,0,'thẻ sách bằng đồng','Thư lâu cho mượn sách đến hết mùa. Ngươi có muốn mượn cả người đọc cùng không?',
  ['Trang sách lộn ngược','Một quyển sách lơ lửng giữa hai giá cao. Người coi thư lâu đang đứng trên thang, tay với hụt một gang.','Giữ thang và đọc tên sách','Hô lệnh bắt sách hạ xuống','Cả giá đổ ập. Người coi thư lâu vùi mình nhặt sách đến khuya.'],
  ['Cuốn sách viết mãi','“Mỗi sáng lại có thêm một trang về ngày hôm qua. Từ khi gặp ngươi, sách dày nhanh lắm.”',
   ['Xin đọc trang đầu','Chỉ một dòng mực nhạt kể chuyện đứa trẻ lần đầu ghé thư lâu.','Đóng thành từng tập','Trên gáy tập mới, hai nét chữ chen nhau ghi cùng một ngày.'],
   ['Đọc từ cuối lên','Trang cuối còn trắng, bên lề có một chỗ gấp tai.','Viết chung dòng đầu','Sáng ra trang mới chỉ có một chữ “Ừ”. Cả hai cùng nhận là mình viết.']],
  ['Mọt tinh ăn mất cả chương kết.','Để nó gặm quyển sổ nợ.','Sổ sạch rồi. Riêng lời hẹn với ngươi ta đã cất kỹ.','Mọt tinh thư lâu','Ta vừa tìm lại dấu trang. Mai cùng đọc nốt nhé.']);
 function model(a,gender){
   const slot=a.id-8,gear=Array(9).fill(-1);
   gear[1]=[6,7,8,9,10,11,44,45,46,47,74,75][slot];
   gear[2]=[-1,50,49][Math.floor(slot/4)];
   return Avatar24.draw(gear,slot%4,Gear.items,false,false,0,0,gender,0)
    .replace(/ data-(?:item|worn)="\d+"/g,'').replaceAll('silk24','lover'+a.id)
 }
 function portrait(a,gender,name){
   const slot=a.id-8,sheet=gender==='Nam'?'heartMen':'heartWomen';
   const position=slot%4*100/3+'% '+Math.floor(slot/4)*50+'%';
   return '<span class="fatePortrait '+sheet+'" role="img" aria-label="'+name+' · '+gender+'" style="background-position:'+position+'"></span>'
 }
 return {people,model,portrait}
})();

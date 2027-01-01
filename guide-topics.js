'use strict';
// Inspection steps advance on the coach, never by buying, casting or spending a turn.
const GuideTopics=(()=>{
 const inspect=(selector,title,body)=>[selector,title,body,true];
 const open=(id,title,body)=>['[data-do="'+id+'"]',title,body];
 const close=body=>['#dlg [data-do="close"]','Trở lại',body];
 const end=(title,body)=>[null,title,body];
 const entry=(id,title)=>['.dock [data-do="tab-'+id+'"]','Mở '+title,'Bấm vào ô có viền vàng. Ta sẽ chỉ từng việc ở đây.'];
 const pages=['Dân cư','Thương lộ','Pháp tắc','Tinh tú','Linh điền','Linh thú','Công phòng','Hộ trận'];
 const havenNames=['Phúc địa','Dân cư','Thương lộ','Pháp tắc','Tinh tú','Tinh hà','Vũ trụ'];
 const titles={peers:'Đồng môn',battle:'Trận đầu tiên',work:'Mưu sinh',points:'Điểm tự do',ferry:'Bến Vô Nhật',manual:'Đột phá công pháp'};
 const title=id=>id.startsWith('art')?'Thuật mới · '+Haven.art(Number(id.slice(3)))[0]:id.startsWith('land')?havenNames[Number(id.slice(4))]:id.startsWith('dao')?'Đạo đồ · '+Spirit26.lesson(Number(id.slice(3))).name:titles[id];
 function battle(){
   return [
     inspect('.duelSide:not(.other) strong','Theo dõi máu của bạn','Đây là phía của ngươi. Nhìn thanh sinh lực bên dưới tên. Nếu máu cạn, ngươi có thể bại trận.'),
     inspect('.duelSide.other strong','Biết người, biết ta','So Thân pháp để đoán ai ra tay trước. Chọn Thế trận để xem sức mạnh và khả năng né, đỡ của hai bên.'),
     open('battleSettings','Mở Cài đặt trận đấu','Đến lúc cần đan mà quên mang theo thì hạc cũng chịu. Thử mở Cài đặt để xem thuốc trong túi.'),
     inspect('#dlg .doseChoices','Chọn đan trước khi lâm trận','Mỗi loại ghi lượng hồi và số viên còn lại. Hết loại đã chọn, ngươi sẽ ngừng uống.'),
     inspect('#dlg .autoLimits','Khi nào nên uống?','Khi máu thấp hơn ngưỡng đã chọn, ngươi dùng một lượt để uống đan. Phải đợi hai lượt của mình mới uống tiếp được.'),
     close('Từ bậc 2, ngươi còn có thể đặt cách tự dùng thần thông. Đóng bảng để quay về sân.'),
     inspect('.duelNotes','Đọc diễn biến','Kéo lên để xem lượt cũ. Nhân vật, pháp bảo và linh thú có thể ra tay nối nhau trong cùng một lượt.'),
     inspect('[data-do="stepFight"]','Xem từng lượt','Mỗi lần bấm sẽ xử lý một lượt. Nếu các đòn trong lượt còn đang hiện, bấm nữa sẽ hiện hết lượt ấy.'),
     inspect('.duelTools .autoSet','Chọn tốc độ','Muốn xem chậm, chọn ×1. Muốn tự đánh, bấm Tiếp tục. Trên máy tính, phím cách cũng giúp dừng và tiếp tục.'),
     end('Đã rõ thế trận','Ta để trận tạm dừng. Bấm Từng lượt để thử hoặc Tiếp tục để tự đánh. Khi trận kết thúc, cứ đọc hết diễn biến rồi mới Xác nhận.')
   ]
 }
 function work(){
   return [
     inspect('.d-work .waypoints .routeAction, .d-work .decision','Xem tiền công trước khi nhận việc','Xem tiền công, điều kiện và thời gian mỗi việc. Thu hái mất 2 tháng, hộ tống mất 4 tháng. Đủ 12 tháng, ngươi tăng một tuổi.'),
     open('vbSurvey','Học cách nhận biết đá','Chưa có vốn? Mở Sổ giám thạch. Mẫu học miễn phí, chẳng cần đập viên đá nào trong túi.'),
     inspect('#dlg .vbSampleChoices','Nhìn vân, đoán tên','Đọc gợi ý cạnh hình rồi đối chiếu bốn cái tên. Nhận ra mẫu mới sẽ có thưởng. Luyện lại không nhận thêm tiền.'),
     close('Đóng sổ để xem hai cách dùng vốn. Lần sau ngươi có thể tự thử sức.'),
     inspect('[data-do="vbStone"]','Đổ thạch','Mỗi lần mở đá đều mất tiền và có thể chỉ nhận đá thường. Hãy xem tổng phí trước khi mở nhiều viên.'),
     inspect('[data-do="vbStock:0"]','Sàn cổ phiếu','Giá thay đổi theo năm. Xem tin đường buôn và giá vốn trước khi quyết định mua bán.'),
     end('Chừa tiền phòng thân','Để dành ít linh thạch chữa thương. Từ bậc 5, ghé Bến Vô Nhật ở Mưu sinh để kiếm Thiên ngọc.')
   ]
 }
 function dao(){
   const info=Spirit26.lesson(s.level);
   return [
     inspect('#dlg .mount26 nav [aria-pressed=true]','Bảy bậc tu hành','Ô sáng là bậc đang xem. Ngươi có thể xem trước các bậc cao hơn. Chỉ ở bậc đang tu mới dùng được các năng lực.'),
     inspect('#dlg .detail26 h3',info.name,info.text),
     inspect('#dlg .res26 .bar26','Linh tức','Mỗi năm linh tức tự hồi, bế quan hồi thêm. Linh tức dùng để vận công, khác với khí tích trong trận.'),
     inspect('#dlg .powers26 .craft26 h3','Chọn cách vận công','Đọc công dụng và phí trên từng nút. Dấu đỏ nhắc ngươi còn lựa chọn mới. Nút mờ sẽ ghi điều kiện còn thiếu.'),
     end('Đạo do mình chọn','Kéo xuống để xem cả những thuật đã học từ bậc trước. Ta chưa dùng linh tức hay chọn thay ngươi điều gì.')
   ]
 }
 function land(n){
   const tour=[entry('haven','Phúc địa')];
   function page(i,text){
     tour.push(open('hvPage:'+i,'Mở '+pages[i],text));
   }
   if(n===0){
     tour.push(inspect('.hvClock summary','Một năm dài bao lâu?','Thời gian trong giới càng nhanh, thu hoạch và kiếp nạn càng đến sớm. Xem số năm còn lại trước khi bế quan.'));
     page(4,'Ruộng tự gieo và thu hoạch. Tích gạo linh trước để nuôi thú. Đổi giống giữa chừng sẽ bắt đầu vụ mới.');
     page(5,'Mỗi lứa ăn gạo linh. Thiếu thức ăn, sản lượng giảm. Nuôi Bạch hạc còn giúp hộ kiếp.');
     page(6,'Vào đây để luyện đan, tu sửa và dựng hộ trận. Đừng bán hết vật tư trước kỳ độ kiếp.');
     page(7,'Kiểm tra sức lôi linh hoặc tỷ lệ qua đại kiếp rồi chuẩn bị tối đa ba tầng hộ trận. Mỗi kiếp tiêu hết các tầng đã dựng.')
   }else if(n===1){
     page(0,'Đủ vật tư, gạo linh và linh tủy thì có thể lập thôn. Mỗi thôn làm việc cần gạo và sinh nguyện lực.');
     tour.push(inspect('.hvWorld > b','Nuôi dân','Thú ăn trước, thôn ăn sau. Chừa đủ gạo rồi phân công đốn gỗ, hái thuốc hoặc giữ trận.'))
   }else if(n===2){
     page(1,'So sánh phí gửi, hàng mang về và thời gian đi. Đoàn vẫn đi khi ngươi tu hành.');
     tour.push(inspect('.hvWorld .hvOptions button','Chọn tuyến','Chỉ gửi một đoàn mỗi lần. Tuyến tiếp tế sơn môn cần ngươi gia nhập tông môn.'))
   }else if(n===3){
     page(2,'Dành 8 nguyện lực và 4 linh tủy để vận hành một pháp tắc trong 5 năm. Chờ hết hạn mới đổi được.');
     tour.push(inspect('.hvWorld .hvOptions button','Chọn lúc thi triển','Muốn chống kiếp, hãy xem pháp tắc còn hiệu lực vào đúng năm kiếp đến hay không.'))
   }else if(n===4){
     page(3,'Tích tinh sa từ thương đoàn và đại kiếp. Thắp ba sao rồi kết trận Tam tài để cả ba cùng chiếu.');
     tour.push(inspect('.hvAscend h3','Lối lên Tinh hà','Bảng này ghi từng điều kiện còn thiếu. Đừng để Tam tài hết hiệu lực trước lúc mở Tinh hà.'))
   }else if(n===5){
     page(1,'Từ nay mỗi chuyến mang về 2 tinh sa. Đón đoàn về từ hai tuyến khác nhau để tiến tới Vũ trụ.');
     page(3,'Xem những tuyến đã về, số thôn và nguyên liệu còn thiếu ở mục Vũ trụ.')
   }else page(2,'Hai pháp tắc khác nhau có thể cùng vận hành. Mỗi pháp tắc vẫn cần đủ nguyện lực và linh tủy riêng.');
   tour.push(end(havenNames[n]+' đã mở',n===0?'Theo dõi hai tiểu kiếp 50 năm rồi đến đại kiếp 100 năm trong giới. Qua kiếp, tích đủ tu vi và vật tư rồi mới thăng cấp.':'Xem chi phí trước khi quyết định. Ta chỉ dẫn đường, kho của ngươi vẫn nguyên vẹn.'));
   return tour
 }
 function route(id){
   if(id==='battle')return battle();
   if(id==='peers')return [
     inspect('.peerRoster','Ba người bạn','Mỗi người có hai hồi. Chọn một cái tên để đọc chuyện của họ.'),
     inspect('.peerStory','Hai tháng cho một lần gặp','Đọc chi phí trước khi nhận lời. Muốn mở hồi sau, hãy học một bài, nâng công trình hoặc làm xong một ủy thác.'),
     inspect('.peerBond','Chọn người đồng hành','Sau hồi đầu, ngươi có thể mời một người. Chỉ người đang đồng hành mới giúp sức. Mỗi năm được đổi một lần.'),
     end('Hẹn dưới mái đình','Hạc chỉ dẫn đường. Ngươi chưa mất năm nào, cũng chưa tiêu vật tư.')];
   if(id==='work')return work();
   if(id.startsWith('art')){
     const i=Number(id.slice(3)),[name,cost,desc]=Haven.art(i);
     return [entry('haven','Phúc địa'),open('hvPage:'+i,pages[i],'Công trình đã hoàn thành. Cùng xem thuật vừa mở.'),
       inspect('[data-do="hvArt:'+i+'"]',name,desc),
       end('Chi phí mỗi lần',Haven.describe(cost)+'. Khi đủ điều kiện, dấu đỏ sẽ hiện cạnh tên thuật.')]
   }
   if(id.startsWith('land'))return land(Number(id.slice(4)));
   if(id.startsWith('dao'))return dao();
   if(id==='points')return [entry('hero','Nhân vật'),open('points27','Mở Cộng điểm','Tiểu kỳ cho 3 điểm, đại cảnh giới cho 6 điểm. Mở bảng để xem sáu chỉ số.'),inspect('.pointRow27','Cân nhắc trước khi cộng','Chạm + hoặc − để phân bổ từng điểm. Giữ lâu để tăng tốc. Sau khi xác nhận, bạn không thể chia lại số điểm này trong kiếp hiện tại.'),end('Có thể để dành','Ta để nguyên số điểm. Ngươi có thể cộng ngay hoặc chọn Để sau.')];
   if(id==='manual')return [entry('manual',RareArts.label()),inspect('[data-do^="bookBreak:"]','Nâng cấp công pháp','Bấm Đột phá khi đủ kinh nghiệm. Chạm khi hiện Bấm trong 5 nhịp. Ba phẩm đầu cần 300 điểm. Thiên phẩm phải thắng lôi ảnh, trên 400 điểm sẽ làm yếu đối thủ.'),end('Chọn bộ muốn luyện','Sau khi chọn Tu phụ, mở Công pháp sở hữu để thêm tối đa bốn bộ trợ tu. Dấu ◆ cho biết bộ nào đã đủ điểm.')];
   return [entry('market','Phường thị'),open('ferryOpen','Mở Bến Vô Nhật','Bậc 5 mở thêm Thiên ngọc. Hãy đến bến xem cách kiếm viên đầu tiên.'),
     inspect('#dlg [data-do="ferryTrip"]','Chuyến đò đầu tiên','Chèo đò một năm được một viên. Sau chuyến đầu, mỗi sáu năm có thể đổi 10.000 linh thạch lấy một viên.'),
     open('ferryPage:1','Chuyện bến','Mỗi bậc từ 5 đến 7 mở thêm một hồi. Hãy xem phí trước khi chọn lối đi.'),
     open('ferryPage:2','Đổi hàng','Đọc giá từng món và nhìn số Thiên ngọc còn lại ở đầu bảng.'),
     end('Đừng tiêu vội','Đan quý ở Phường thị cũng cần Thiên ngọc. Hãy chừa đủ cho món ngươi định mua.')]
 }
 return {title,route}
})();

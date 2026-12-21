'use strict';
function changeReputation(delta){
 const before=s.reputation??0;
 s.reputation=Math.max(-100,Math.min(100,before+delta));
 return s.reputation-before
}
const Admission=(()=>{
 // Indices follow the saved order of each campaign's factions. Zero admits all paths.
 const rules=[
   [0,1,1,-1,1,1,0,1,-1,-1],
   [0,1,-1,1,0,-1,0,-1,0,1,1,-1],
   [0,1,0,-1],
   [0,1,-1,0,1,1,1,0,0,-1,1,0,-1,1,-1,-1]
 ];
 const book=i=>[6,16,44,28][s.campaign||0]+i;
 const rule=i=>rules[s.campaign||0][i];
 const path=n=>n>0?'Chính đạo':n<0?'Ma đạo':'Trung lập';
 const label=i=>rule(i)?'Chỉ tuyển '+path(rule(i)):'Không xét chính ma';
 const faction=i=>rule(i)?path(rule(i)):'Mọi phe';
 const badge=i=>'<span class="seal33 '+(rule(i)>0?'jade':rule(i)<0?'red':'gold')+'">'+faction(i)+'</span>';
 const status=()=>'Thanh danh '+(s.reputation>0?'+':'')+s.reputation+' · '+path(s.reputation);
 const lock=i=>rule(i)&&Math.sign(s.reputation)!==rule(i)?'Cần thanh danh '+(rule(i)>0?'dương':'âm')+' để dự thi.':'';
 const stat=i=>wMode()?[1,2,0,5][i]:Orders.schoolStat(i);
 const trials=['Gánh đỉnh đồng lên trăm bậc đá','Vượt cầu dây trước khi chuông dứt','Dẫn khí qua chín huyệt','Giải mật ngữ trên bia đá','Tìm sinh môn giữa mê trận','Phân biệt tiếng chuông trong ảo cảnh'];
 const baseChance=i=>Math.min(95,35+Stats.values()[stat(i)]*4);
 const bonus=i=>Math.min(95-baseChance(i),Math.floor(Math.max(0,rule(i)*s.reputation)/10));
 const chance=i=>baseChance(i)+bonus(i);
 const readiness=i=>lock(i)||('Có thể dự thi · '+chance(i)+'% đỗ');
 const score=i=>Stats.names[stat(i)]+' '+Stats.values()[stat(i)];
 const boostText=i=>bonus(i)?' (đã cộng '+bonus(i)+' điểm % nhờ thanh danh)':'';
 const exam=i=>trials[stat(i)]+' · '+Stats.names[stat(i)]+' '+Stats.values()[stat(i)]+' · '+chance(i)+'% đỗ'+boostText(i)+'. Trượt mất 50 máu, giữ lại ít nhất 1. Mỗi lần thi tốn 1 năm.';
 const info=i=>label(i)+' · '+status()+'. Bí kíp '+Dao.names[book(i)]+' ('+Dao.preview(book(i))+'). Đổi tại Thông tin với '+Orders.bookFee+' '+(wMode()?'công trạng':'cống hiến')+'. '+(lock(i)?trials[stat(i)]+' · '+score(i)+'. '+lock(i):exam(i));
 function test(i){
   if(lock(i))return null;
   const roll=Ritual.test(chance(i)),loss=roll.win?0:Math.min(50,Math.max(0,s.hp-1));
   return {win:roll.win,loss,text:trials[stat(i)]+'. '+roll.text+(roll.win?' Đỗ khảo hạch.':' Chưa đạt. Rèn thêm '+Stats.names[stat(i)]+' rồi trở lại.')}
 }
 function card(i,description='',story=''){
   const blocked=lock(i),j=stat(i),id=book(i);
   return `<div class="admission33">
    <p>${badge(i)} ${esc(status())}</p>
    ${story?'<p class="legend33">'+esc(story)+'</p>':''}
    ${description?'<p>'+esc(description)+'</p>':''}
    <section><b>${icon('book')} ${esc(Dao.names[id])}</b>
     <span>${esc(Dao.preview(id))}</span><small>Đổi tại Thông tin · ${Orders.bookFee} ${wMode()?'công trạng':'cống hiến'}</small></section>
    <section><b>${icon('hall')} Khảo hạch nhập môn</b>
     <span>${trials[j]}</span><small>${score(i)} · ${blocked?'Chưa đủ điều kiện':chance(i)+'% đỗ'+boostText(i)} · 1 năm</small>
     ${rule(i)?'<small>Mỗi 10 điểm thanh danh cùng đạo tăng 1 điểm % cơ hội đỗ, tối đa 95%.</small>':''}
     <small>Đỗ sẽ vào ngoại môn. Trượt mất tối đa 50 máu, còn ít nhất 1 máu.</small></section>
    ${blocked?'<p class="gate33">'+blocked+' '+(rule(i)>0?'Hộ tống dân làng (+5)':'Đòi nợ thuê (−5)')+' để đổi thanh danh.</p>':''}
   </div>`
 }
 function bar(){
   const n=s.reputation;
   return '<section class="repute33"><b>'+status()+'</b><div class="scale33" aria-hidden="true"><i style="left:'+((100+n)/2)+'%"></i></div><small>−100 Ma đạo　·　0 Trung lập　·　+100 Chính đạo</small></section>'
 }
 function ways(){
   const freedom=wMode()?'Ngươi có thể xem thế lực từng vùng trước khi quyết định đứng về một phái.':'Ngươi giữ nguyên các chỉ số, không chịu mức giảm của phái.';
   const solo='<section class="solo33"><h3>Tán Tu</h3><p>'+freedom+' Cứ tự tu luyện, khi nào thuận ý hãy dự thi.'+(!s.campaign&&s.sect===3?' Du ngoạn được cộng 15 tu vi cơ bản khi nhận thưởng.':'')+'</p></section>';
   return Valley.invite()+solo+bar()+'<div class="ways33">'+btn('oPath:1','Hộ tống dân làng · +5 thanh danh','hall','',s.reputation>=100)+btn('oPath:0','Đòi nợ thuê · −5 thanh danh','coin','',s.reputation<=-100)+'</div>'
 }
 return {label,status,lock,book,info,test,card,ways,badge,faction,readiness,score}
})();
// The four political factions in Tứ Châu keep their existing diplomacy and succession rules.
const Orders=(()=>{
 const ranks=['Tán tu','Ngoại môn','Nội môn','Chấp sự','Chưởng môn'];
 const thresholds=[0,72,180,360],fees=[0,32,80,160],bookFee=64,pillFee=20;
 const oldMin=[0,24,66,126];
 // Name, home, attribute, crafting specialty, duty, story, principle, badge.
 const village=[
  ['Thính Vân',1,3,1,'Chép kinh trên đỉnh núi','Ngươi chép lại chỗ mực loang theo lời một bà lão thuộc kinh từ thuở nhỏ. Đến hồi chuông, bà còn ngồi đợi để nghe ngươi đọc thử.','Kinh của Thính Vân có chỗ dành cho lời kể của người trong làng.','book'],
  ['Hội Đèn Sông',0,1,4,'Dẫn đò qua bãi cạn','Đèn bờ vừa lên, người chèo chuyến cuối gọi ngươi để hỏi lối qua bãi cạn. Ngươi đợi khách bước hết lên bờ mới xách đèn về.','Hội còn một ngọn đèn thì bến còn đón người về.','compass']
 ];
 const islands=[
  ['Triều Âm Các',0,1,4,'Dò luồng nước ngầm','Sợi chỉ bạc dưới mạn đổi chiều trước khi mặt nước động. Ngươi đánh dấu khúc luồng ấy để người cầm lái chuyến sau khỏi phải dò lại.','Triều Âm Các dạy nhìn con nước trước khi nhấc chân.','compass'],
  ['Bạch Liên Phái',1,2,2,'Cứu sen sau bão','Sau bão, ngươi cắm cọc đỡ từng ngó sen còn sống. Người giữ ao chia hạt đầu mùa làm hai phần, một để gieo và một gửi sang ao bên.','Bạch Liên Phái giữ giống thuốc qua mùa nước dữ.','leaf'],
  ['Xích Diệm Môn',2,0,0,'Trấn miệng lò','Mẻ thép nguội, người thợ cả giao ngươi khắc tên lên thanh kiếm dành cho đội giữ bờ. Lần này tên người rèn nằm sát tên người giữ kiếm.','Lửa của Xích Diệm phải tôi được cả tay người rèn lẫn thép.','atk'],
  ['Kính Hải Đường',3,5,3,'Canh tháp trong sương','Ba hồi chuông trong sương kéo những thủy thủ mộng du khỏi mép tháp. Một người tỉnh dậy vẫn còn nắm chặt tay áo ngươi.','Người của Kính Hải học cách giữ thần trí qua tiếng chuông trong sương.','mind']
 ];
 const frontier=[
  ['Vân Hải Các',0,1,4,'Hộ tống thương thuyền','Đến chỗ nước xiết, ngươi nhảy xuống bãi kéo dây cho thương thuyền qua. Chủ thuyền ghé lại bến đánh dấu nơi nước cạn cho chuyến kế.','Vân Hải Các luyện bộ pháp ở nơi dòng xiết nhất.','compass'],
  ['Thanh Trúc Am',2,3,2,'Sao chép dược phổ','Một người hái thuốc mang về hai chiếc lá giống hệt nhau. Ngươi chép thêm giờ nở hoa vào dược phổ để người sau biết cách phân biệt.','Thanh Trúc Am để người hái thuốc tự đọc được điều người trước đã học.','leaf'],
  ['Huyền Thiết Môn',5,0,0,'Đúc kiếm giữ ải','Khi lưỡi kiếm đã nguội, thợ cả soi sống thép dưới ánh cửa lò. Ngươi gói kiếm cho người gác ải rồi quay lại dọn đe.','Huyền Thiết tôi người qua từng mẻ lửa Xích Hà.','atk'],
  ['Tinh La Điện',7,5,3,'Vẽ tinh đồ','Ngươi đánh dấu ngôi sao vừa nhô khỏi yên núi. Người đi đêm mượn bản đồ, hẹn khi về sẽ chỉ thêm chỗ trời bị vách đá che.','Tinh La Điện vẽ sao để người dưới đất tìm được đường.','shard']
 ];
 // Append only. Region and faction indices are part of the save format.
 village.push(
  ['Linh Đăng Tự',0,5,3,'Gác đèn đầu bến','Chiếc thuyền thứ ba ra khỏi sương khi đèn gần cạn dầu. Ngươi châm thêm một lượt để người chèo nhìn rõ bậc lên bến.','Linh Đăng Tự giữ đèn suốt canh sương.','mind'],
  ['Vô Ảnh Cốc',3,1,0,'Trinh sát khe núi','Sau vụ lở, ngươi men theo khe đá mới lộ và đếm đủ bước từ cửa núi. Ngày hôm sau, người dẫn đường dùng chính con số ấy để đưa đoàn qua.','Ở Vô Ảnh Cốc, biết đường rút cũng là một phần của kiếm thuật.','atk'],
  ['Nguyệt Dược Cung',2,2,2,'Gieo mầm nguyệt thảo','Sương vừa tan, ngươi thấy mầm nguyệt thảo nhú dưới những tấm phên. Người coi vườn cho ngươi tháo từng tấm khi cây đã đứng vững.','Nguyệt Dược Cung dưỡng căn cơ theo nhịp lớn của cây thuốc.','leaf'],
  ['Kim Thạch Viện',3,0,1,'Đội đá xây đập','Viên đá cuối vừa đặt xuống, ba xóm hạ lưu đã đem thước ra đo nước. Ngươi ở lại canh đập qua đêm đầu tiên.','Kim Thạch Viện tính sức bằng việc dòng nước còn tới được bao xa.','mountain'],
  ['Thiên Cơ Quán',1,4,4,'Giải quẻ mở đường','Ngươi gieo ba đồng tiền rồi đi bộ kiểm lại đường quẻ chỉ. Ở ngã rẽ, dấu giày còn mới cho ngươi biết đoàn người nên đi lối nào.','Thiên Cơ Quán gieo quẻ rồi tự xuống đường mà xem.','coin'],
  ['Bạch Lộc Đường',2,3,2,'Lần theo dấu hươu','Dấu hươu dẫn ngươi tới giếng cũ. Tập y án trong hốc đá có ghi đúng thứ lá con hươu vừa gặm.','Bạch Lộc Đường nhìn muông thú để học thêm về bệnh của người.','leaf'],
  ['Huyết Mai Trang',2,0,5,'Luyện quyền dưới mai','Tuyết phủ trắng sân. Ngươi mở tay sau bài quyền và thấy nhành mai người thầy đặt lên vai vẫn còn nguyên nụ.','Huyết Mai Trang luyện huyết khí từ buổi lạnh nhất trong năm.','good'],
  ['Phù Sinh Các',0,5,4,'Vớt thư dưới đáy sông','Ngươi hong những lá thư vớt được rồi lần theo tên làng còn đọc được. Lá cuối cùng về đến tay người đợi trước ngày nước dâng.','Phù Sinh Các trả chuyện cũ về cho người còn chờ.','book']
 );
 islands.push(
  ['Huyền Kình Bang',0,0,1,'Kéo neo trong bão','Ngươi kéo neo cho chiếc cuối đoàn vào được vịnh. Qua bão, cả nhóm mới cởi sợi dây đã buộc chung quanh thắt lưng.','Người Huyền Kình rèn gân cốt trên cùng một sợi dây neo.','boat'],
  ['Tử San Hô',1,4,5,'Nhặt ngọc san hô','Khi triều rút, một viên châu tím mắc trong mắt lưới. Ngươi ngồi đợi cá con ra hết mới nhấc lưới lên.','Tử San Hô học giờ biển trả lại báu vật.','shard'],
  ['Hỏa Vân Động',2,3,3,'Giải trận dung nham','Ngươi chờ hai luồng nham thạch tách nhau mới đặt dấu vào mắt trận. Người đi sau nhìn dấu ấy để biết lúc nào có thể bước.','Hỏa Vân Động đọc trận theo đường lửa đang chảy.','mind'],
  ['Dạ Phàm Hội',3,1,0,'Vượt biển không đèn','Ngươi chùng buồm đúng lúc gió đổi. Khi trời hửng, thuyền đã qua vòng vây mà bấc đèn vẫn còn khô.','Dạ Phàm Hội nhớ đường bằng gió, giữ đèn cho lúc về.','moon'],
  ['Thương Hải Lâu',0,4,4,'Tìm thuyền buôn mất tích','Giữa đoàn thuyền, ngươi thấy một lá cờ bạc màu có đường vá quen. Người trên bến nghe ngươi tả đường vá mới tin chuyến hàng đã trở lại.','Thương Hải Lâu nhìn dấu trên thuyền để biết lúc thương lộ đổi chiều.','coin'],
  ['Hạc Trắng Am',1,5,2,'Gọi hạc hồi hương','Tiếng sáo đầu chỉ gọi được một con hạc. Ngươi giữ hơi đến tiếng cuối, lúc ấy cả đàn mới lần lượt về tổ cũ.','Hạc Trắng Am học giữ hơi theo nhịp cánh linh thú.','leaf'],
  ['Đoạn Lãng Tông',2,1,0,'Thử kiếm giữa sóng','Ngươi rút kiếm khi sóng vừa nhô. Khe nước mở ra chỉ đủ lâu cho người đứng sau bước lên mỏm đá.','Đoạn Lãng Tông tập chém vào lúc đầu sóng vừa lên.','atk'],
  ['Trầm Châu Điện',3,2,1,'Trục vớt chuông cổ','Chiếc chuông lên khỏi cát còn đầy nước. Ngươi cùng người trong điện nghiêng chuông thật chậm rồi để nó hong khô trên bậc thờ.','Trầm Châu Điện tôi căn cơ từ những chuyến lặn sâu.','hall']
 );
 frontier.push(
  ['Băng Hà Kiếm Tông',9,1,0,'Hộ tống qua băng','Ngươi gõ mũi kiếm xuống trước từng bước. Khách đi sau đặt chân vào chính những vết ngươi để lại cho đến bờ.','Băng Hà Kiếm Tông dùng mũi kiếm dò chỗ băng còn chịu được người.','atk'],
  ['Thiết Quan Trại',10,0,1,'Canh đèo Vân Quan','Ngươi gánh gỗ lên đèo và chống lại cổng ải trước phiên gác đêm. Người đổi ca tựa tay vào cột mới, rồi yên tâm khép cổng.','Thiết Quan Trại rèn người giữ ải từ việc nhỏ nhất ở cổng.','mountain'],
  ['Ngọc Hư Đạo Viện',11,3,3,'Giải cổ tự','Sau chín lần đối chiếu, ngươi đọc được dòng cuối trên bia. Thầy bảo chép luôn những chữ còn ngờ để người sau có chỗ bắt đầu.','Ngọc Hư Đạo Viện giữ cả nét đã hiểu lẫn nét còn phải tra.','book'],
  ['Quảng Hàn Cung',12,5,4,'Thu ánh nguyệt','Ngươi nghiêng gương đồng cho ánh trăng bắt đúng lạch nước. Thuyền cuối vào bến, người lái vẫn dõi theo bóng sáng trên tay ngươi.','Quảng Hàn Cung luyện định thần bằng ánh trăng khó giữ.','moon'],
  ['Đào Hoa Ổ',13,4,2,'Tìm hạt giống quý','Ngươi nhặt một hạt đào trong đáy bình vỡ. Chủ ổ mang chậu ra ngoài tuyết để chỉ nơi cây đầu tiên từng bén rễ.','Đào Hoa Ổ để dành hạt cho cả những mùa rét.','leaf'],
  ['Hắc Sa Giáo',14,2,5,'Thu phục sa linh','Cát đen xoáy lên đến cổ tay rồi lắng xuống lòng bàn tay ngươi. Người dẫn lễ đợi hạt cuối cùng nằm yên mới mở cửa lều.','Hắc Sa Giáo dưỡng căn cơ qua từng lần giữ yên cát độc.','shard'],
  ['Long Uyên Phủ',15,0,4,'Trấn thủy nhãn','Ngươi ghì dòng xoáy cho đến khi chiếc thuyền cuối rời xóm. Lúc trở lên, người chài đã thả dây đợi ngay trên miệng thủy nhãn.','Long Uyên Phủ rèn sức dưới nước để giữ người trên bờ.','boat'],
  ['Phá Sơn Môn',1,2,0,'Đục lối thông sơn','Ngươi đục thủng lớp đá cuối. Người bên kia chuyền ngọn đèn qua lỗ hẹp, soi cho ngươi mở đủ lối đi.','Phá Sơn Môn nghe tiếng đục từ hai sườn núi mà tìm nhau.','mountain'],
  ['Phong Lôi Các',3,1,3,'Đón sét trên vách đá','Tia sét vừa tắt, ngươi đã qua được khe núi. Người đứng đợi ở bờ kia còn nghe tiếng sấm dội sau lưng ngươi.','Phong Lôi Các luyện bước tiến lui trong khoảng giữa chớp và sấm.','compass'],
  ['Vạn Thảo Cốc',4,2,2,'Chăm vườn thuốc','Ngươi vén tro quanh những gốc cháy dở. Một mầm thuốc bật lên, khiến người coi vườn bỏ cuốc xuống để bới đất bằng tay.','Vạn Thảo Cốc học sức sống của rễ qua những mùa cháy rừng.','leaf'],
  ['Xích Nguyệt Tông',6,4,5,'Tìm châu dưới trăng','Đến khi trăng lên, con trai già mới hé vỏ. Ngươi chờ bóng trăng rời khỏi mép vỏ rồi mới đưa tay nhặt viên châu.','Xích Nguyệt Tông đợi hồng nguyệt để nhận ra những dịp chỉ đến một lần.','moon'],
  ['Thanh Mặc Lâu',8,5,1,'Vẽ phù hộ thân','Lửa bén tới ngạch cửa thì lá phù giữ lại được ngọn cuối. Sáng hôm sau, ngươi mài mực trên chiếc bàn ám khói để vẽ tờ khác.','Thanh Mặc Lâu đặt thần thức vào ngòi bút như người giữ kho đặt tay lên cửa.','book']
 );
 const legends={
   'Thính Vân':'Sau trận cháy tàng thư, một bà lão bán trà đọc lại được cả quyển kinh nhờ bốn mươi năm nghe đám trẻ ê a. Bà đọc sai một chữ. Các trưởng lão giữ chữ ấy bên lề, cạnh tên bà.',
   'Hội Đèn Sông':'Người lập hội từng bỏ chuyến đò cuối để kịp về ăn Tết. Sáng ra, trên bờ còn hai dấu chân trẻ con đi vòng quanh đống tro lạnh. Từ ấy nhà đò mang cả nồi bánh xuống bến đêm giao thừa.',
   'Linh Đăng Tự':'Thuở chùa còn nghèo, chú tiểu trộm dầu đèn Phật để soi bến, bị phạt quỳ suốt đêm. Sáng sau thầy xuống quỳ bên cạnh. Hai người đã nhìn thấy bao nhiêu thuyền lặng lẽ theo ánh dầu ấy vào bờ.',
   'Vô Ảnh Cốc':'Năm bị vây, cốc chủ bán đường vào núi cho quân địch. Chúng đi trọn ba ngày mới về đúng chân đèo, vừa kịp thấy tro bếp nguội. Tấm bia kết tội ông phản phái đến nay vẫn chỉ lối vào cốc.',
   'Nguyệt Dược Cung':'Cung chủ từng ép nguyệt thảo nở sớm để cứu con. Đứa bé sống, cả vườn tuyệt giống. Ba mươi năm sau, chính người con ấy tìm được một hạt trong đường chỉ áo mẹ.',
   'Kim Thạch Viện':'Khi xây đập, người khỏe nhất viện đã tự tay dỡ ba hàng đá mình vừa xếp. Dưới hạ lưu, chiếc cối nước của mẹ ông ngừng quay. Khoảng trống ấy về sau thành cửa chia dòng.',
   'Thiên Cơ Quán':'Một quẻ đại cát đưa cả đoàn vào ngõ cụt. Người gieo quẻ đi tìm từng gia đình trả tiền, mòn hết ba đôi giày. Trên đường ông vẽ được tấm địa đồ đầu tiên của quán.',
   'Bạch Lộc Đường':'Một thầy săn lần theo con hươu mình bắn, thấy nó nhai lá đắp lên vết thương. Ông bẻ cung, giữ lại dây để đóng quyển y án. Trang đầu vẽ đúng chỗ mũi tên đã xuyên qua.',
   'Huyết Mai Trang':'Trang chủ đoạt ngôi bằng một quyền đánh chết anh ruột. Mỗi mùa tuyết bà lại dạy con anh ra quyền dưới cành mai. Bài cuối cùng, cũng là bài bà chưa từng được học, là dừng tay.',
   'Phù Sinh Các':'Các chủ vớt được một túi thư của đoàn quân thua trận. Ông bán từng lá cho người muốn biết ai còn sống. Lá cuối đề tên mình, bên trong là lời mẹ dặn đừng kiếm ăn trên nỗi khổ người ta.',
   'Triều Âm Các':'Một hoa tiêu mất thính giác xin đi chuyến cuối. Bà buộc chỉ bạc vào mạn, nhìn sợi chỉ rung mà tránh được luồng đá ngầm. Về bến, cả đoàn xin học cách nghe biển của bà.',
   'Bạch Liên Phái':'Hai đảo từng giành nhau một giống sen giải độc. Sau bão, đảo thắng mất sạch ao. Khi thuyền cứu viện tới, người mang hạt giống sang chính là kẻ bị đuổi khỏi ao năm trước.',
   'Xích Diệm Môn':'Thợ cả từng bán kiếm cho cả hai bên giữ eo biển. Một hôm hai mảnh thép gãy được gửi về, mỗi mảnh khắc tên một con trai ông. Từ đó ông bắt người rèn ký tên cạnh người cầm kiếm.',
   'Kính Hải Đường':'Trong sương, người giữ tháp nghe tiếng vợ đã khuất gọi mình về. Ông gõ chuông để át tiếng gọi. Đến sáng, dưới chân tháp có mười hai người cũng vừa thoát khỏi giọng nói thân thương nhất đời họ.',
   'Huyền Kình Bang':'Một con tàu mắc cạn giữa bão. Đám phu bị xích chung kéo được neo lên trong khi chủ tàu bỏ chạy. Lúc lập bang họ nung chảy ổ khóa, đúc thành chiếc móc neo đầu tiên.',
   'Tử San Hô':'Người lặn ngọc phải nộp viên châu đẹp nhất cho chủ bãi. Một cô gái giấu châu dưới rạn, sau mười năm mua lại cả bãi bằng kho ngọc ấy. Năm sau nàng cũng đòi phần đẹp nhất.',
   'Hỏa Vân Động':'Dung nham sắp tràn làng, một đứa bé chỉ vào vết nứt trên bát men mà đoán đúng đường lửa. Những trận đồ cổ nhất trong động vẫn còn in vòng tròn nhỏ của chân bát.',
   'Dạ Phàm Hội':'Đêm vượt vòng vây, thuyền đầu thắp đèn rẽ về phía quân truy đuổi. Các thuyền còn lại đi trong tối. Không ai biết tên người cầm lái đêm ấy, nên ghế đầu hội vẫn bỏ trống.',
   'Thương Hải Lâu':'Một góa phụ mang sổ nợ của chồng tới đòi tiền từng chủ tàu. Ghép các ngày khất nợ lại, bà tìm ra nơi đoàn thuyền mất tích đã ghé tránh gió. Chồng bà còn sống, đang chờ người đến chuộc.',
   'Hạc Trắng Am':'Am chủ nuôi đàn hạc để đưa thư ra đảo xa. Năm đói, người trên đảo thả chúng về với mảnh giấy trắng. Bà hiểu họ đã hết cả mực, lập tức chất gạo xuống thuyền.',
   'Đoạn Lãng Tông':'Tổ sư nổi danh nhờ một kiếm chẻ đôi ngọn sóng. Con gái bà đứng sau lưng, nhận trọn sức nước dội về. Về sau chính cô dạy môn sinh quay đầu nhìn người phía sau trước khi rút kiếm.',
   'Trầm Châu Điện':'Tiếng chuông dưới đáy biển từng khiến cả làng bỏ xứ. Khi kéo chuông lên, dân chài thấy mặt trong chi chít tên người bị hiến tế. Điện chủ nhận ra nét chữ của cha mình.',
   'Vân Hải Các':'Một người kéo thuyền bị chủ buôn quỵt công bèn khắc từng bước chân lên vách núi làm bằng. Nước dâng ngập bãi, đoàn sau men theo những vết khắc ấy mà qua. Đó là bộ pháp đầu tiên của các.',
   'Thanh Trúc Am':'Bà hái thuốc không biết chữ, mỗi lần mất bệnh nhân lại thắt một nút trên quai gùi. Khi học được chữ, bà chép lại từng ca. Các đệ tử mở dược phổ luôn gặp những phương thuốc đã thất bại trước.',
   'Huyền Thiết Môn':'Mỗi thanh kiếm giữ ải từng được đổi bằng một mùa thuế sắt. Dân làng hết cả lưỡi cày, thợ rèn bèn đào mộ các chưởng môn lấy kiếm chôn theo. Chính ông xin được chôn cùng một nắm đất.',
   'Tinh La Điện':'Tinh đồ của điện có một dải trời để trắng. Nơi ấy từng vẽ chòm sao dẫn đường qua đèo, nhìn rất rõ từ đài cao. Người xuống tận chân đèo mới hay vách núi che khuất cả chòm.',
   'Băng Hà Kiếm Tông':'Kiếm khách đi đầu đoàn nghe băng rạn liền ném bảo kiếm sang một bên. Mọi người tưởng ông tiếc mạng. Đến khi lưỡi kiếm chìm, họ mới thấy dòng nước xiết ngay dưới lớp tuyết mỏng.',
   'Thiết Quan Trại':'Có năm hai đạo quân thay nhau chiếm đèo bảy lượt. Người giữ cửa thay cờ đủ bảy lần, giấu thương binh cả hai bên dưới sàn. Bảy lá cờ khâu thành tấm chăn còn treo trong trại.',
   'Ngọc Hư Đạo Viện':'Bao đời học giả tranh nhau giải một bia cổ. Người thợ dập bia ghép hai mảnh vỡ, đọc ra lời đòi công của thợ đá. Viện trưởng cho khắc thêm tên từng người đã góp tay dựng viện.',
   'Quảng Hàn Cung':'Người dựng cung từng hẹn em gái cùng nhìn trăng mỗi khi xa nhà. Đến miền quanh năm mây phủ, nàng mài một mặt gương hứng ánh trăng hiếm hoi. Lúc mang về, em nàng đã già hơn cả mẹ ngày xưa.',
   'Đào Hoa Ổ':'Giữa nạn đói, một nhà giữ lại hạt đào cuối cùng trong quan tài rỗng. Đến mùa hoa đầu, họ mở cổng cho cả làng hái quả. Dưới gốc cây vẫn còn tấm ván ghi tên những người chẳng chờ được tới mùa.',
   'Hắc Sa Giáo':'Giáo chủ trói sa linh vào cọc để giữ giếng khỏi bị cát vùi. Mỗi đêm nó lại gọi tên một người trong đoàn lữ hành mất tích. Đến đêm nó gọi tên ông, ông tự tay nhổ cọc.',
   'Long Uyên Phủ':'Mỗi đời phủ chủ đều để lại một dấu tay trên trụ đá trấn thủy nhãn. Dấu thấp nhất là bàn tay đứa trẻ đã lặn xuống mở van khi người lớn còn tranh cãi xem nên cứu bờ nào.',
   'Phá Sơn Môn':'Hai toán thợ đục núi từ hai phía, lệch nhau hơn một trượng. Một đêm, tiếng ru con vọng qua đá giúp họ tìm lại nhau. Đường hầm còn một khúc ngoặt vừa đủ đặt chiếc nôi.',
   'Phong Lôi Các':'Các chủ bán bùa tránh sét cho dân dưới núi, còn trên đỉnh lén dựng cột đồng dẫn điện. Một đệ tử tháo cột để thử bùa. Sau trận cháy, chính người ấy truyền nghề đúc cột cho từng xóm.',
   'Vạn Thảo Cốc':'Khi dịch lan vào cốc, người giữ vườn chia cây thuốc cho những nhà từng bị cấm hái. Mấy năm sau vườn cũ chỉ còn cỏ dại. Đi dọc đường về, ông thấy cả thung lũng đã thành vườn.',
   'Xích Nguyệt Tông':'Mỗi kỳ trăng đỏ, hai chị em xuống vực tìm châu. Một lần chỉ người chị trở về, trong tay có hai viên. Nàng đem một viên chuộc đất lập tông, viên kia treo trên miệng vực chờ em.',
   'Thanh Mặc Lâu':'Họa sư của lầu từng vẽ phù hộ thân lên áo quân sĩ bằng thứ mực tan trong mưa. Sau trận ấy ông đi khắp các nhà vẽ chân dung người chết. Mực lần này bền đến mức chính ông cũng không tẩy nổi.'
 };
 let schoolFilter=-1,ownerRun=null;
 const list=()=>Free.active()?frontier:seaMode()?islands:village;
 const blank=id=>({id,rank:id<0?0:1,total:0,credit:0,jobs:0,parcel:null,works:0});
 const legacy=()=>!s.campaign&&(s.sect===1||s.sect===2)?s.sect-1:-1;
 const get=()=>s.order20;
 function init(){
   if(!s)return;
   s.reputation??=0;
   if(wMode())return;
   if(ownerRun!==s){ownerRun=s;schoolFilter=-1}
   if(!get()||(!s.campaign&&get().id<2&&get().id!==legacy()))s.order20=blank(legacy());
 }
 function valid(r){
   if(r.reputation!==undefined&&(!Number.isInteger(r.reputation)||Math.abs(r.reputation)>100))return false;
   const n=r.campaign===3?Free.sites.length:4,g=r.order20;
   if(r.places20!=null&&(!Array.isArray(r.places20)||r.places20.length>n||new Set(r.places20).size!==r.places20.length||!r.places20.every(i=>sane(i,n))))return false;
   if(g==null)return true;
   if(r.campaign===2||!Number.isInteger(g.id)||!sane(g.id+1,1+(r.campaign===3?frontier:r.campaign?islands:village).length)||!sane(g.rank,5)||(g.id<0)!==(g.rank===0))return false;
   if(![g.total,g.credit,g.jobs,g.works].every(x=>sane(x,100000))||g.credit>g.total||g.total<(oldMin[g.rank-1]||0))return false;
   if(!r.campaign&&(g.id>=2?r.sect!==0:g.id!==([1,2].includes(r.sect)?r.sect-1:-1)))return false;
   if(!g.rank&&(g.total||g.jobs||g.works))return false;
   const p=g.parcel;
   return p==null||g.rank>0&&sane(p.to,n)&&sane(p.from,n)&&p.to!==p.from&&sane(p.due,2100)&&p.due>=r.age
 }
 function owner(i){
   if(wMode())return Guild.leading(i);
   const key=Free.active()?frontier.findIndex(a=>a[1]===i):seaMode()?i:[1,0,4,3][i];
   return {id:key,name:list()[key][0],home:list()[key][1]===i,ours:key===get()?.id}
 }
 const target=()=>wMode()?null:get()?.parcel?.to??null;
 // Indexed like the school lists. Only the first stat improves with rank.
 // Each pair is [supporting discipline, sacrifice]. No permanent character mutation.
 const tradeoffs=[
   [[5,0],[4,2],[2,1],[0,5],[3,0],[2,3],[5,2],[2,4],[1,3],[3,4]],
   [[5,2],[4,1],[1,5],[3,1],[2,1],[3,2],[0,4],[4,0],[1,2],[1,0],[0,3],[5,1]],
   null, // Tứ Châu uses Guild.passive and diplomatic standing.
   [[5,0],[2,0],[2,4],[4,0],[0,4],[5,1],[5,1],[3,2],[1,5],[5,4],[2,3],[0,1],[5,2],[3,1],[0,2],[2,0]]
 ];
 function attributes(id,rank=1){
   const [plus,minus]=tradeoffs[s.campaign||0][id];
   return [[list()[id][2],rank+1],[plus,1],[minus,-2]]
 }
 const boost=j=>{
   const g=get();
   if(wMode()||!g?.rank)return 0;
   return attributes(g.id,g.rank).find(([stat])=>stat===j)?.[1]||0
 };
 const bonuses=(id,rank=1,format='plain')=>attributes(id,rank).map(([j,n])=>{
   const label=(format==='help'?Glossary.stat(j):Stats.names[j])+' '+(n>0?'+'+n:'−'+(-n));
   return format==='card'?'<b class="'+(n>0?'gain37':'loss37')+'">'+label+'</b>':label
 }).join(' · ');
 function status(){
   const g=get();return g.rank?ranks[g.rank]+' · '+g.credit+' cống hiến':'Tán tu · Chưa bái sư'
 }
 function annual(){
   const g=get();if(wMode()||!g?.rank||!g.parcel||s.age<=g.parcel.due)return;
   const loss=Math.min(4,g.credit);g.credit-=loss;g.parcel=null;
   const message='Thư quá hạn. Mất '+loss+' cống hiến.';
   s.log[0].body+=' · '+message
 }
 const earn=n=>{get().total+=n;get().credit+=n};
 function duty(){
   const a=list()[get().id],reward={coin:20,xp:10};
   return {title:a[4],reward,rate:8,run(){
     earn(8);get().jobs++;Life.year(a[4],a[5]+' +8 cống hiến.',reward)
   }}
 }
 function route(){
   const g=get(),from=Road.here(),n=Road.all().length;
   const to=(from+1+g.jobs%(n-1))%n,d=Road.length(from,to);
   return {to,from,due:s.age+2*d+1}
 }
 function promotion(){
   if(wMode())return Guild.promotion();
   const g=get(),n=thresholds[g.rank];
   return !!n&&g.total>=n&&g.credit>=fees[g.rank]&&s.level>=g.rank-1
 }
 function progress(){
   const g=get(),a=list()[g.id],n=thresholds[g.rank];
   return `<div class="orderHead"><div><h3>${a[0]}</h3><span>${ranks[g.rank]} · ${bonuses(g.id,g.rank,'help')}</span></div><div><b>${g.credit}</b> cống hiến</div></div>
    <div class="rank20">${ranks.slice(1).map((t,i)=>'<span class="'+(i<g.rank?'obtained':'')+'">'+(i<g.rank?'✓ ':'')+t+'</span>').join('')}</div>
    <div class="orderLine"><b>Công trạng · ${g.total}${n?' / '+n:''}</b><span>${n?'Lên '+ranks[g.rank+1]+' · Cần '+Birth.realm(s.path,g.rank-1)+' · Nộp '+fees[g.rank]+' cống hiến':'Đã lập '+g.works+' công trình'}</span></div>`
 }
 function side(){
  const g=get(),a=list()[g.id];
  return `<section class="orderSide"><h3>${a?a[0]:'Sơn môn'}</h3><p>${a?a[6]:'Mỗi người chỉ được theo một phái. Sứ giả nhận đệ tử tại mọi vùng. Bấm vào một phái để xem quyền lợi trước khi bái sư.'}</p>
  ${a?'<small>Đại điện · '+Road.all()[a[1]]+'</small><p>'+bonuses(g.id,g.rank,'help')+' · '+g.jobs+' việc đã xong</p>':''}
  ${g.parcel?'<p>Đưa thư đến '+Road.all()[g.parcel.to]+' trước khi bước sang tuổi '+(g.parcel.due+1)+'.</p>'+btn('tab-map','Xem đường đi','map'):''}</section>`
 }
 function card(id,name,detail,ic,label,lock=false){
   return btn(id,icon(ic)+'<div><b>'+name+'</b><small>'+detail+'</small></div><em>'+label+'</em>','','orderTask',lock)
 }
 function panel(){
   const g=get(),a=list()[g.id],towns=Road.all();
   const head='<div class="sectionHead"><h2>Tông môn</h2><small>'+Road.at()+' · '+s.age+' tuổi</small></div>';
   if(!a){
    const choices=list().map((data,i)=>({data,i})).filter(({data})=>schoolFilter<0||data[2]===schoolFilter);
    return head+Admission.ways()+`<div class="filterSchools">${['Tất cả',...Stats.names].map((v,j)=>'<button data-do="oFilter:'+(j-1)+'" aria-pressed="'+(schoolFilter===j-1)+'">'+v+'</button>').join('')}</div>
    <p class="orderHint">${choices.length} môn phái · Lọc theo chỉ số chính. Mỗi lần thăng chức, chỉ số này tăng thêm 1.</p>
    <div class="schools21">${choices.map(({data:[name,site,,,,,,ic],i})=>
     `<button data-do="oJoin:${i}" aria-haspopup="dialog">
       <div class="schoolPic ${['atlas','tidePic','rooms','atlas'][Math.floor(i/4)]} l${(i+Math.floor(i/4))%4}">
        <small>${towns[site]}</small><b>${icon(ic)}${name}</b>
       </div>
       <div class="schoolText">
        <div>${Admission.badge(i)} ${Dao.names[Admission.book(i)]}</div>
        <strong>${bonuses(i,1,'card')}</strong>
        <span class="rule33 ${Admission.lock(i)?'missing33':''}">${Admission.readiness(i)}</span>
        <span class="open33">Xem phái và khảo hạch ›</span>
       </div></button>`).join('')}</div>`
   }
   const q=g.parcel||route(),ready=q.to===Road.here(),n=thresholds[g.rank],eligible=promotion();
   return `<small class="sectHome21">Đại điện · ${towns[a[1]]}　·　${g.jobs} nhiệm vụ đã xong</small><div class="orderTasks">
    ${card('oWork',a[4],'+8 cống hiến · '+gains({coin:20,xp:10}),'hall','1 năm')}
    ${card('oStudy','Thỉnh giáo sư phụ','+4 cống hiến · '+gains({xp:28,hp:10}),'book','1 năm')}
    ${card(!g.parcel?'oTake':ready?'oDeliver':'tab-map','Đưa thư · '+towns[q.to],(g.parcel?'Hạn '+q.due+' tuổi':'Có '+(q.due-s.age)+' năm')+' · +18 cống hiến · '+gains({coin:44}),'map',!g.parcel?'Nhận thư':ready?'Giao thư':'Mở bản đồ')}
    ${n?card('oRank','Khảo hạch · '+ranks[g.rank+1],eligible?'Nộp '+fees[g.rank]+' cống hiến · '+Stats.names[a[2]]+' +1':'Cần '+n+' công trạng · '+fees[g.rank]+' cống hiến · '+Birth.realm(s.path,g.rank-1),'crown','1 năm',!eligible):
       card('oBuild','Dựng trạm cứu tế','Tốn 54 linh thạch · +3 công đức · +10 cống hiến','hall','1 năm',s.coin<54)}
   </div><div class="orderLine">${btn('oLeave','Rời phái','back','plain')}</div>`
 }
 function go(id,i,ask){
   if(id==='oPath'){
     if(!Desk.is('guild')||dlg.open||Road.compulsory()||s.outcome16||s.victory18||s.battle||!alive()||(wMode()?s.w.guild.rank:get().rank)||![0,1].includes(i))return true;
     const run=s,title=i?'Hộ tống dân làng':'Đòi nợ thuê',body=i?'Đưa người già và trẻ nhỏ qua đường núi có sơn tặc.':'Đứng về phía chủ nợ, ép dân nghèo giao thóc.';
     ask(title,body+' Thanh danh '+(i?'+5':'−5')+'. '+Admission.status()+'.','Nhận việc · 1 năm',()=>{
       if(run!==s||!Desk.is('guild')||Road.compulsory())return;
       const delta=changeReputation(i?5:-5);
       Life.year(title,body+' Thanh danh '+(delta>0?'+':'')+delta+' · '+Admission.status()+'.',{});Desk.refresh(true)
     });return true
   }
   if(!id.startsWith('o')||!['oFilter','oJoin','oLeave','oWork','oStudy','oRank','oPill','oTake','oDeliver','oBuild'].includes(id))return false;
   if(wMode()||!Desk.is('guild')||Road.compulsory()||s.victory18||dlg.open)return true;
   const g=get(),a=list()[g.id];
   const done=(title,story,e)=>{Life.year(title,story,e);Desk.refresh(true)};
   const quick=(t,m)=>{log(t,m);save();render();notify(m)};
   const confirm=(t,m,b,fn)=>ask(t,m,b,()=>{if(g===get()&&!Road.compulsory()&&Desk.is('guild'))fn()});
   if(!a){
     if(id==='oFilter'&&sane(i+1,7)){schoolFilter=i;render();return true}
     if(id==='oJoin'&&list()[i]){
       const [name,place,j,,duty,,motto]=list()[i];
       const desc=motto+' Đại điện ở '+Road.all()[place]+'. Nhập môn hưởng '+bonuses(i)+'. Mỗi lần thăng chức chỉ tăng thêm 1 điểm '+Stats.names[j]+'. Rời phái sẽ mất cả mức tăng lẫn mức giảm. Nhiệm vụ “'+duty+'”.';
       ask(name,'',Admission.lock(i)?null:'Dự thi · 1 năm',()=>{
         if(g!==get()||g.rank||Road.compulsory()||!Desk.is('guild'))return;
         const trial=Admission.test(i);if(!trial)return;
         if(!trial.win)return done('Trượt khảo hạch · '+name,trial.text,{hp:-trial.loss});
         s.order20=blank(i);if(!s.campaign)s.sect=i<2?i+1:0;
         done('Bái nhập '+name,trial.text+' Người coi sổ ghi tên ngươi, rồi lật mặt lệnh bài ngoại môn cho ngươi nhìn rõ tên phái trước khi trao. '+bonuses(i)+'.',{})
       },Admission.card(i,desc,legends[name]))
     }
     return true
   }
   if(id==='oLeave')confirm('Rời '+a[0]+'?','Mất chức vị, điểm cộng của phái, công trạng, cống hiến và thư chưa giao. Cũng mất sư đồ, công trình, giải đấu và ủy thác tại đây. Bí kíp đã đổi vẫn thuộc về ngươi.','Rời phái · 1 năm',()=>{
     s.order20=blank(-1);if(!s.campaign)s.sect=3;done('Rời '+a[0],'Ngươi đặt lệnh bài lên cuốn sổ từng ghi tên mình. Xuống đến chân núi, ngươi nghe người gác cổng chào mình như một tán tu.',{})
   });
   if(id==='oWork'){duty().run();Desk.refresh(true)}
   if(id==='oStudy'){earn(4);done('Thỉnh giáo sư phụ','Sư phụ của '+a[0]+' đọc một câu tâm pháp rồi bảo ngươi kể lại bằng việc đã gặp trên đường. Đến khi ngươi tìm được chuyện để kể, thầy mới đọc câu tiếp. +4 cống hiến.',{xp:28,hp:10})}
   if(id==='oRank'&&promotion()){
     g.credit-=fees[g.rank];g.rank++;done('Khảo hạch · '+ranks[g.rank],'Người coi sổ gạch môn vị cũ và đọc môn vị mới trước mặt đồng môn. '+Stats.names[a[2]]+' +1.',{})
   }
   if(id==='oBuild'&&g.rank===4&&s.coin>=54){g.works++;earn(10);done('Dựng trạm cứu tế','Người đi đường đầu tiên ghé vào trạm để hong áo. Dân làng mang đến một ấm nước, rồi bàn nhau ai sẽ nhóm bếp sáng mai. +10 cống hiến.',{coin:-54,good:3})}
   if(id==='oTake'&&!g.parcel){
     const q=route();confirm('Đưa thư đến '+Road.all()[q.to]+'?', 'Giao tại mục Tông môn chậm nhất năm '+q.due+' tuổi. Nhận 18 cống hiến và '+income(44)+' linh thạch. Nếu trễ hạn sẽ mất tối đa 4 cống hiến.','Nhận thư',()=>{g.parcel=q;quick('Nhận thư','Đến '+Road.all()[q.to]+' rồi mở Tông môn để giao thư.')})
   }
   if(id==='oDeliver'&&g.parcel?.to===Road.here()&&s.age<=g.parcel.due){g.parcel=null;earn(18);g.jobs++;quick('Đã giao thư','+18 cống hiến · '+apply({coin:44}))}

   if(id==='oPill'&&g.credit>=pillFee){g.credit-=pillFee;quick('Đổi linh đan',apply({pill:1}))}
   return true
 }
 return {duty,progress,bookFee,pillFee,schoolStat:i=>list()[i][2],specialty:()=>list()[get().id][3],schoolBook:()=>Admission.book(get().id),promotion,near:i=>wMode()?[Guild.leading(i).name]:list().filter(x=>x[1]===i).map(x=>x[0]),ownerName:()=>list()[get().id][0],init,valid,status,annual,boost,panel,side,go,owner,target,ranks};
})();

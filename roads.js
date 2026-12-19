'use strict';
// Tự do du hành. The site is the travel destination, land is its shrine/terrain family.
const Free=(()=>{
 const active=()=>s?.campaign===3;
 // name, terrain, shop, landscape, local encounter, resolution, bonus, guardian, art
 const sites=[
 ['Bến Sa Vân',0,'Chợ thuyền','Nước rút để lộ những vệt cát trắng như mây, giữa bến còn in dấu chân của người vừa qua. Ngươi gặp chủ đò đang vá chiếc áo tơi cạnh cuốn sổ chỉ ghi những điều khách bỏ lại. Ông bảo chuyến cuối phải chở một chiếc giỏ úp sang làng chài đã tắt đèn ba đêm. Từ trong giỏ, tiếng cánh mỏng cào nhẹ vào nan tre nghe như lời giục.','Chở chuyến đò cuối','Ngươi giữ chiếc giỏ thật ngay khi con đò nghiêng qua xoáy nước cuối bến. Sang bờ, ngươi nhấc vành tre, để bầy đom đóm tản vào những ngõ làng tối om. Một đứa trẻ nhận ra tín hiệu của cha đi đánh cá liền chạy về thắp đèn trên mái. Khi ngươi quay lại, chủ đò ghi vào sổ rằng đêm nay có người bỏ lại nỗi sợ.',{coin:50,good:1},'Ngư tinh dưới cầu','atlas l0'],
 ['Thạch Môn',3,'Xưởng khắc bia','Hai vách núi khép sát như cánh cửa, chặn mất con đường từng nối hai xóm thợ đá. Ngươi thấy trên mặt vách có hàng trăm vết gõ mới, còn dưới chân là những bát cơm đã nguội. Một bà cụ bảo con trai bà ở phía bên kia từ trận lở núi mùa trước. Bà đưa ngươi chiếc búa nhỏ, dặn phải đợi tiếng vọng tắt rồi mới gõ tiếp.','Gõ ba tiếng vào núi','Ngươi gõ ba tiếng cách đều, áp tai vào đá và nghe một nhịp đáp yếu ớt. Dựa theo âm thanh ấy, hai xóm thay nhau đục đường suốt những ngày sương phủ kín đèo. Khi phiến đá cuối cùng đổ xuống, người con trai bước ra với chiếc búa đã mòn tận cán. Ngươi giúp dựng lại cổng, để tên những người đào núi được khắc chung trên một tấm bia.',{ore:5,atk:2},'Thạch khôi','atlas l2'],
 ['Am Tùng',1,'Quán trà mây','Trên mái am không có chuông, chỉ một nhành tùng quệt ngang hiên mỗi khi gió nổi. Ngươi trú mưa bên bếp, nghe sư cụ kể chiếc chuông cũ đã theo dòng lũ xuống khe sâu. Từ đó người giữ rừng không còn biết lúc nào sương độc tan để ra khỏi nhà. Trong góc am vẫn còn đất sét và một cuộn dây mà cụ giữ qua nhiều mùa rét.','Buộc chuông gió','Ngươi nặn chiếc chuông đất, hong cạnh bếp rồi buộc lên nhành tùng trước hiên. Suốt mùa đông nó chỉ đung đưa, khiến người qua am tưởng công sức đã uổng. Đến tiết Thanh minh, tiếng ngân đầu tiên vang lên đúng lúc sương độc rời khỏi lối mòn. Sư cụ đặt tay ngươi lên dây chuông, để ngươi cảm được nhịp gió đang đi qua từng thân cây thức dậy.',{mind:2,hp:36},'Tùng tinh','l1'],
 ['Vọng Hải',0,'Vựa muối','Dưới vách biển có hang sâu thường vọng tiếng hát khi thủy triều chạm cửa. Ngươi lên lầu canh, thấy đám trẻ đếm những cánh buồm nhợt nhạt ngoài đường chân trời. Người giữ lầu đưa ngươi ngọn đèn đã cạn dầu, kể rằng cha mình mất tích cùng đoàn thuyền muối. Đêm nào ông cũng lau kính, dù dân chài đã thôi trông chờ ánh sáng từ nơi ấy.','Thắp đèn dẫn thuyền','Ngươi góp dầu thắp đèn, chỉnh gương đồng để vệt sáng vượt qua bãi đá ngầm ngoài cửa vịnh. Đêm đầu chẳng có ai trở về, nhưng người giữ lầu bắt đầu nhóm lửa đều đặn. Đến mùa bão sau, chiếc thuyền mất tích mười năm theo ánh đèn cập bến, trên boong còn đầy muối trắng. Giữa đám thủy thủ, ông nhận ra cha mình qua tiếng gọi cửa quen thuộc.',{coin:68,ore:2},'Mãng xà biển','tidePic l0'],
 ['Lâm Khê',2,'Vườn dược','Suối luồn qua rễ cổ thụ rồi mất hút dưới một khoảng rêu không hề ướt. Ngươi gặp người hái thuốc đang dò từng kẽ đất, tìm vạt sen cạn được đồn là mọc ngược dòng. Ông cần rễ sen cứu những đứa trẻ sốt lâu ngày, nhưng sợ nhổ nhầm rễ giữ nguồn nước. Dưới tán cây, mùi thuốc đắng quyện với hơi đất ấm như có bếp than nằm sâu.','Lần theo rễ sen','Ngươi lần theo những chiếc lá nhỏ, gạt đất để lộ rễ sen quấn quanh một mảnh vảy rồng. Mỗi khi dao chạm xuống, dòng suối lại khẽ rung nên ngươi giữ tay người hái thuốc. Hai người chỉ cắt nhánh rễ đã già, phủ lá mục lên phần còn sống. Khi trở về, giỏ thuốc đủ chia cho cả xóm, còn sau lưng ngươi nước lại chảy qua bờ rêu.',{herb:7,pill:2},'Hồ ly xanh','l2'],
 ['Dốc Xích Hà',3,'Lò đúc đồng','Đá son in bóng xuống sông khiến khách lạ tưởng cả khúc nước đang cháy. Ngươi tới lò đồng giữa lúc thợ cả ho đến gập người, còn mẻ đúc hạc đã vào khuôn. Đó là đôi hạc dân làng góp đồng suốt nhiều năm để đặt trước nhà học mới. Lão nhờ ngươi giữ màu lửa đều qua đêm, bởi chỉ một lần nguội cũng làm gãy đôi chân mảnh.','Giữ lửa lò đồng','Ngươi thay thợ cả kéo bễ, nghe tiếng than nổ để đo lúc thêm củi vào lò. Gần sáng, một vết nứt chạy dọc khuôn, ngươi vội chèn đất ướt rồi giữ lửa nhỏ cho đồng lắng xuống. Khi khuôn mở, đôi hạc đứng vững và đôi cánh hiện rõ từng đường lông. Lão trao ngươi mảnh đồng còn ấm, bảo đôi tay biết kiên nhẫn cũng có thể rèn nên sức mạnh.',{max:14,hp:14,ore:3},'Hạc lửa','tidePic l2'],
 ['Cồn Trăng',0,'Chợ đêm','Khi con nước đổi chiều, cồn cát sáng lên thành vành trăng mỏng giữa sông. Ngươi len qua chợ đêm, thấy thương lái bày những chiếc lược và chén ngọc vừa vớt từ đáy nước. Riêng bà bán chè chỉ nhìn xuống một bóng sáng mắc trong đám rong sát bờ. Từ hôm bóng ấy xuất hiện, đám trẻ qua cồn đều đi lạc dù nhà chúng ở ngay bên kia chợ.','Vớt chiếc bóng dưới sông','Ngươi mượn chiếc lưới mắt nhỏ, kiên nhẫn gỡ từng búi rong quanh bóng sáng dưới sông. Khi kéo lên, vầng trăng trong lưới tách đôi và mặt nước bỗng trở nên tối thẳm. Ngươi thả phần lớn về trời nước, đem mảnh sáng nhỏ treo trước quán chè. Tối ấy lũ trẻ tìm được đường về, còn bà chủ quán đặt thêm một bát nóng chờ người khách kéo lưới.',{coin:30,good:3},'Ảnh nguyệt','tidePic l3'],
 ['Đài Sao',1,'Hiệu tinh bàn','Trên đỉnh đồi chỉ có bàn đá phủ bụi bạc, quanh chân bàn cỏ mọc thành chín vòng. Ngươi gặp cô bé nối sao bằng chỉ gai, thỉnh thoảng lại tháo cả đoạn dài vì một điểm sáng đổi chỗ. Cha nàng theo đoàn dẫn đường đi xa và để lại tấm tinh bàn thiếu mất góc cuối. Nàng muốn tìm đường cha về trước mùa mây che kín bầu trời phương bắc.','Vẽ lại đường sao','Ngươi lau bàn đá, đặt những viên sỏi theo các bến núi đã đi qua rồi cùng cô bé nối lại đường sao. Sợi chỉ qua chín điểm cuối cùng khép về dấu bến cũ trên tinh bàn. Nàng hiểu cha đã đánh dấu đường trở lại, chứ chưa từng quên lời hẹn với con. Trước khi xuống đồi, ngươi nhận nắm bụi bạc để nhận ra lối sáng trong những đêm nhiều mây.',{mind:2,coin:32},'Tinh thú','atlas l3'],
 ['Trúc Tịnh',2,'Phường làm giấy','Giấy trúc phơi trắng triền núi, mỗi tờ được ghim bằng hai viên đá để gió khỏi cuốn. Ngươi nghe người thôn kể rằng sáng nào giấy cũng hiện những dòng chữ từ nơi rất xa. Hôm nay chỉ còn một tờ trắng nằm ngoài sân nhà bỏ vắng, ướt mãi dù trời đã hửng. Bà thợ giấy nhờ ngươi hong nó, bởi có lời nhắn chỉ tới được khi người nhận chịu chờ.','Hong một tờ giấy trắng','Ngươi trở tờ giấy trước nắng chiều, đợi những vệt nước rút dần khỏi thớ trúc. Một bức thư hiện ra, nhắc gốc khế từng bị sét đánh và đôi guốc để quên ngày chia biệt. Ngươi gõ cửa dọc thôn đến khi bà lão cuối xóm nhận đúng nét chữ người em lưu lạc. Bà đọc chậm từng dòng, rồi xin giữ cả hai viên đá ngươi dùng chặn giấy.',{good:2,herb:3,xp:50},'Trúc yêu','atlas l1']
 ,['Tuyết Lĩnh',1,'Trạm sâm tuyết','Hươu trắng đứng dưới vòm băng, trên sừng mắc sợi chỉ đỏ đã sờn một đầu. Ngươi nhận ra thứ chỉ người hái sâm vẫn buộc vào cổ tay để bạn đường tìm dấu giữa tuyết. Nó tiến vài bước rồi ngoái đầu, trong khi từ khe núi dội lại tiếng đá rơi. Người trông trạm bảo một lão hái sâm chưa trở về, còn trận tuyết tới sẽ vùi kín cả thung lũng.','Theo dấu hươu','Ngươi theo dấu móng hươu qua những mảng tuyết mỏng, dùng sợi chỉ đỏ đánh dấu lối trở ra. Cuối khe đá, lão hái sâm mắc chân dưới cành gãy nhưng vẫn ôm giỏ thuốc trong lòng. Ngươi nẹp chân cho lão rồi dìu về trạm trước khi gió bít cửa núi. Khi ngoảnh lại, hươu đã mất hút, chỉ còn nhánh sâm trắng nằm trên dấu móng cuối cùng.',{herb:5,hp:36},'Bạch lộc tinh','atlas l2'],
 ['Vân Quan',3,'Chợ biên ải','Mười hai dây xích giữ cây cầu treo ngang vực, một dây đã đứt sau trận mưa đêm. Ngươi thấy đoàn dân gánh hàng đứng chờ bên trụ đá, trong đó có người ôm thuốc cho mẹ ở phía bên kia. Cứ mỗi cơn gió, mặt cầu lại nghiêng để lộ khoảng sâu trắng xóa. Người coi ải đã chuẩn bị móc sắt, nhưng đôi tay từng bị cóng của ông không còn nắm nổi dây.','Nối cầu treo','Ngươi buộc dây ngang lưng rồi trèo xuống mép vực, lần theo tiếng xích va vào đá. Chiếc móc bị kẹt trong rễ cây buộc ngươi phải gỡ từng sợi giữa những đợt gió lạnh. Khi mắt xích cuối cùng khép lại, đoàn người chuyền hàng qua trước rồi mới dìu nhau sang cầu. Tuyết đổ lúc người cuối đặt chân lên bờ, và ngươi nhận bát trà nóng từ người coi ải.',{ore:4,coin:46},'Ưng đá','atlas l0'],
 ['Ngọc Hư',1,'Tàng thư lâu','Đường lên đạo quán chỉ hiện trong bóng những bậc thềm, còn chân núi phủ đầy đá nhẵn. Ngươi thấy khách hành hương bước theo nền đá sáng đều quay về đúng chỗ cũ. Một người quét lá bảo thềm bóng chỉ chịu sức nặng của kẻ biết dừng khi lòng mình vội. Trên cổng cao, trang sách mở im lìm sau song cửa khiến ngươi nhớ những câu từng học mà chưa hiểu hết.','Trèo thềm bóng','Ngươi chờ bóng thông chạm bậc đầu rồi đặt chân vào khoảng tối mát lạnh. Mỗi lần muốn chạy cho kịp nắng, ngươi lại dừng thở chậm để bậc tiếp theo hiện ra. Gian tĩnh thất trên cùng chỉ có sách cũ và danh tính của những người từng tới. Ngươi viết tên mình dưới hàng chữ đã phai, hiểu rằng một con đường có thể mở ra từ cách ngươi bước.',{mind:2,xp:42},'Kính linh','l1'],
 ['Hải Nguyệt',0,'Bến châu ngọc','Đêm nay trăng mọc hai lần, một vầng ở chân trời và một vầng nằm sâu ngoài bãi san hô. Ngươi nghe người canh biển bảo ánh sáng dưới nước là mắt giao long đang thức giấc. Những thợ lặn vì sợ mà bỏ lại giỏ ngọc cùng chiếc chuông báo đường dưới đáy. Tiếng chuông vẫn rung yếu ớt theo dòng triều, dẫn về nơi một người bạn của họ chưa kịp nổi lên.','Lặn tìm minh châu','Ngươi buộc dây vào thuyền, lặn theo tiếng chuông qua những nhánh san hô sắc lạnh. Vầng trăng thứ hai bỗng vỡ thành muôn hạt sáng, soi rõ người thợ lặn mắc áo dưới khe đá. Ngươi cắt mảnh vải vướng rồi kéo người ấy theo dây lên mặt nước. Khi mở bàn tay vốn nắm chuông, ngươi thấy một hạt minh châu nằm yên, ấm như hơi thở vừa được cứu về.',{coin:84},'Giao long','tidePic l3'],
 ['Đào Khê',2,'Chợ rượu đào','Cánh đào trôi ngược dòng qua chân cầu, kết thành những vòng nhỏ cạnh chiếc hài trẻ con. Ngươi nghe dưới hạ lưu có tiếng gọi bị tiếng trống rước xuân nuốt mất. Người bán rượu nói một đứa trẻ đã rời đoàn để tìm mẹ, nhưng các ngả ven suối đang ngập. Trên bàn quán còn giấy hồng và đèn sáp dùng thả lời chúc, đủ làm một con thuyền dẫn lối.','Thả thuyền hoa','Ngươi gấp thuyền giấy, đặt ngọn sáp vào lòng rồi thả giữa vòng cánh đào đang xoay. Con thuyền men sát bờ thay vì xuôi dòng, dẫn ngươi tới gốc liễu có đứa trẻ run lên vì lạnh. Ngươi bế nó qua đoạn nước sâu, theo ánh đèn trở lại nơi đoàn rước đang tìm kiếm. Người mẹ ôm con, còn chiếc thuyền tiếp tục trôi giữa tiếng trống đã bớt gấp gáp.',{good:2,pill:2},'Đào yêu','atlas l1'],
 ['Hắc Sa',3,'Lò luyện thiết','Cát đen tụ thành dáng đạo sĩ chỉ tay ra phía biển mỗi khi gió đổi hướng. Ngươi cúi xuống thấy lẫn trong cát có vảy sắt và mảnh vỏ kiếm mang nét chạm cũ. Thợ lò kể một dòng họ giữ bến từng chôn binh khí ở đây trước ngày bỏ xứ. Giờ con cháu họ trở về chỉ mang theo nửa trang gia phả, mong tìm bằng chứng để nhận lại ngôi nhà tổ.','Đãi cát tìm sắt','Ngươi đãi từng rá cát theo hướng bàn tay đen chỉ, giữ lại sắt nặng dưới lớp nước trong. Sau nhiều buổi thủy triều, thanh đoản kiếm và chiếc vỏ còn nguyên dòng gia phả lộ ra dưới nền đá. Ngươi trao bản khắc cho người trở về, nhờ thợ lò đọc những chữ đã mòn. Khi họ nhận ra tên tổ phụ, hình đạo sĩ tan đi và bãi cát thôi tụ bóng người.',{ore:7,atk:1},'Sa ma','tidePic l2'],
 ['Long Uyên',0,'Thủy phủ','Sóng lặng giữa lòng vực, từ đáy biển vọng lên ba tiếng trống rồi im bặt rất lâu. Ngươi thấy trên mạn đò có vết gõ cũ, cạnh đó treo bó dược thảo đã khô giòn. Người chèo bảo thủy phủ từng gửi thuốc lên bờ mỗi mùa dịch, đến khi dân làng quên nhịp đáp lại. Nay bệnh sốt trở về, ông neo đò ở đây chờ một người còn chịu lắng nghe tiếng nước.','Đáp lời trống biển','Ngươi áp tay lên mạn đò, đếm khoảng lặng rồi gõ lại đúng nhịp ba tiếng trống biển. Mặt nước mở vòng tròn chậm rãi, đẩy chiếc trống thứ tư lên cùng những bó dược thảo bọc lá tươi. Ngươi giúp người chèo chia thuốc thành từng phần đủ mang về các xóm. Trước khi rời vực, hai người khắc nhịp trống lên mạn để lời hẹn với thủy phủ không mất thêm lần nữa.',{herb:5,coin:42},'Hải long','tidePic l0']
 ];
 const layout=[9,10,11,12, 2,8,7,13, 4,1,3,14, 0,6,5,15];
 const distance=(a,b)=>{const i=layout.indexOf(a),j=layout.indexOf(b);return Math.abs(i%4-j%4)+Math.abs(Math.floor(i/4)-Math.floor(j/4))};
 function next(to,i=s.free.site){
   const d=distance(i,to),h=i===s.free.site?s.free.half:null;
   if(h!==null&&distance(i,h)===1&&distance(h,to)===d-1)return h;
   return layout.find(a=>distance(i,a)===1&&distance(a,to)===d-1)
 }
 function move(to){s.free.site=to;s.land=sites[to][1];s.free.half=null;s.hike=0}
 function init(){
   s.free={site:0,half:null,marks:[]};s.herb=3;s.ore=3;s.coin+=income(40+20*(has(25)+has(26)));s.atk+=5*(s.job===3);
   log('Mười sáu miền trên giấy','Ngươi nhận tấm địa đồ ở Bến Sa Vân. Có thể ở lại, lên đường hoặc tự chọn nơi quy ẩn. Mỗi miền có một việc riêng để ghi vào địa chí.');
 }
 function valid(r){
   const z=r.free;
   return !r.w&&!r.sea&&z&&sane(r.job,6)&&sane(r.diff,3)&&sane(r.ore,1e5)&&sane(r.herb,1e5)&&r.event===null&&sane(z.site,sites.length)&&sites[z.site][1]===r.land&&
    (z.half===null||sane(z.half,sites.length)&&distance(z.site,z.half)===1)&&Array.isArray(z.marks)&&z.marks.every(i=>sane(i,sites.length))&&new Set(z.marks).size===z.marks.length;
 }
 const jobs=()=>['Hộ tống thêm 14 linh thạch, bán nguyên liệu được giá hơn.','Mỗi lần thu hái thêm 2 sen và 1 linh đan.','Mỗi lần thu hái thêm 3 quặng.','Thêm 5 công lực ban đầu. Thắng thú giữ vùng nhận 2 sen và 2 quặng.','Hồi thêm 4 sinh lực mỗi năm, ghi địa chí nhận thêm 14 linh thạch.','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm), đột phá hồi 12 máu sau hao tổn.'].map((text,i)=>[professions[i][0],text]);
 const bonus=a=>['Hộ tống thêm 8 linh thạch','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm)','Thắng thú thêm '+xpGain(12)+' tu vi','Thắng thú thêm '+xpGain(24)+' tu vi'][a];
 const count=()=>s.free.marks.length;
 const stamped=i=>s.free.marks.includes(i);
 const region=i=>[sites[i][3],sites[i][2]+' · '+bonus(sites[i][1])+' · '+(stamped(i)?'Đã ghi địa chí':sites[i][4])];
 const gather=()=>({ore:2+3*(s.land===3)+3*(s.job===2),herb:2+3*(s.land===2)+2*(s.job===1),pill:Number(s.job===1)});
 const encounter=()=>{
   const n=s.free.site,scale=[.8,1,1.32][s.diff]*(1+n*.065);
   return {name:sites[n][7],hp:Math.round((63+s.level*65+s.won*5)*scale),power:Math.round((11+s.level*9+Math.floor(s.won/3))*scale)}
 };
 const gift=()=>({...sites[s.free.site][6],coin:(sites[s.free.site][6].coin||0)+18*(s.job===4)+12*has(28)});
 function act(i){
   const n=s.free.site,site=sites[n];
   if(i===6&&!stamped(n)){
     s.free.marks.push(n);
     year(site[4],site[5]+' • Địa chí '+count()+'/16',gift());
   }
   if(i===7)year('Thu hái ở '+site[0],'Đến khi đầy giỏ, ngươi mới men theo đường cũ trở về.',gather());
   if(i===8){
     const foe=encounter();fight(foe.name,false);
     Object.assign(s.battle,{tag:'wild17',hp:foe.hp,max:foe.hp,power:foe.power})
   }
 }
 function tip(){
   return 'Địa chí '+count()+'/16 · Mỗi miền chỉ ghi một lần. Mở địa đồ để xem nơi còn thiếu.'
 }
 function explore(row){
   const i=s.free.site,site=sites[i];
   return row('tab-map','Địa đồ','Mười sáu miền tự do qua lại','map','Lên đường')+
      row('act:6',site[4],stamped(i)?'Đã ghi vào địa chí':gains(gift()),'book',stamped(i)?'Đã xong':'1 năm',stamped(i))
 }
 return {active,init,sites,move,valid,distance,next,layout,jobs,gather,encounter,count,stamped,region,act,explore,tip}
})();
// Each town keeps its own seeded calendar. Opening a page never rolls new stock.
const Road=(()=>{
 const here=()=>Free.active()?s.free.site:s.land;
 const all=()=>Free.active()?Free.sites.map(x=>x[0]):wMode()?wTitles:(seaMode()?isles:lands).map(a=>a[0]);
 const at=()=>all()[here()];
 const last=()=>Stats.life();
 const length=(a,b)=>Free.active()?Free.distance(a,b):Math.abs(a-b);
 const compulsory=()=>!!s.battle||!alive()||s.event!==null||!!s.w?.marks||!!s.sea?.marks;
 const modes=['Phi chu','Bộ hành','Truyền tống trận'];
 const airModes=[
   {name:'Ngự khí',range:1,rate:3,years:1},
   {name:'Ngự kiếm',range:2,rate:3,years:1},
   {name:'Độn quang',range:3,rate:2,years:0},
   {name:'Xé hư không',range:5,rate:2,years:0},
   {name:'Súc địa thành thốn',range:16,rate:1,years:0}
 ];
 const airMode=()=>airModes[s.level-2];
 function quote(to,m){
   const distance=length(here(),to);
   const blocked=to===here()?'Đang ở đây':compulsory()?'Còn biến cố':'';
   if(m===3){
     const air=airMode();
     if(!air)return {years:0,cost:0,energy:0,lock:'Chưa đủ cảnh giới ngự không'};
     const {years,range,rate}=air,energy=rate*distance;
     const missing=energy-Spirit26.energy();
     const lock=blocked||(distance>range?'Tối đa '+range+' chặng':s.age+years>last()?'Không đủ thọ nguyên':missing>0?'Thiếu '+missing+' linh tức':'');
     return {years,cost:0,energy,lock};
   }
   const credit=m===1&&distance&&(Free.active()?s.free.half===Free.next(to):s.hike===Math.sign(to-s.land))?1:0;
   // Một chặng đi nhờ khi chuyện gần nhất cách ba chặng, vừa kịp kỳ tin sáu năm.
   const lift=m===1&&!credit&&distance===3&&Atlas.news().some(x=>!x.done&&x.i===to)
     &&!Atlas.news().some(x=>!x.done&&length(here(),x.i)<distance);
   const years=[distance,2*distance-credit-Number(lift),Math.floor(distance/2)][m],cost=[service(12),0,service(24)][m]*distance;
   const lock=blocked||(s.age+years>last()?'Không đủ thọ nguyên':s.coin<cost?'Thiếu '+(cost-s.coin)+' linh thạch':'');
   return {years,cost,lock,lift}
 }
 function reset(){
  if(wMode()){s.w.area='main';s.w.guild.view='hall';s.w.tales.view=-1;s.w.folk.view=-1}
  if(seaMode())s.sea.route='port';
 }
 function walk(to,m){
   if(!sane(to,all().length)||!sane(m,4))return;
   const q=quote(to,m);
   if(q.lock)return;
   const old=s.age,from=at();
   if(m===3){
     if(!Spirit26.spend(q.energy))return;
     reset();
     if(Free.active())Free.move(to);
     else{s.land=to;s.hike=0}
     s.roadTarget=null;
     mark();
     const name=airMode().name+' · '+at();
     const body='Ngươi vượt qua các chặng đường và hạ xuống '+at()+'. · −'+q.energy+' linh tức';
     if(q.years)Life.year(name,body,{});
     else log(name,body);
     return {t:from+' → '+at(),body:'Đã đến '+at()+'. · '+(s.age-old)+' năm · '+q.energy+' linh tức'};
   }
   const dir=Math.sign(to-s.land);
   reset();let fee=0;
   for(let j=0;j<q.years||(!q.years&&!j);j++){
     let cost=0;
     if(Free.active()){
       const step=m===2?to:Free.next(to);
       if(m===0){Free.move(step);cost=service(12)}
       if(m===1){if(q.lift&&!j||s.free.half===step)Free.move(step);else s.free.half=step}
       if(m===2&&!j){Free.move(to);cost=q.cost}
     }else{
     if(m===0){s.land+=dir;cost=service(12);s.hike=0}
     if(m===1){if(q.lift&&!j||s.hike===dir){s.land+=dir;s.hike=0}else s.hike=dir}
     if(m===2){s.land=to;s.hike=0;cost=q.cost}
     }
     mark();s.coin-=cost;fee+=cost;
     const partial=Free.active()?s.free.half:s.hike?s.land+dir:null;
     const name=(q.lift&&!j?'Đi nhờ xe':modes[m])+' · '+at(),body=(partial!==null?'Dừng bên quán trọ giữa đường. Đã đi nửa chặng tới '+all()[partial]+'.':[
       'Mây trôi bên mạn thuyền. Bến đỗ hiện ra sau một dải núi xanh.',
       'Đôi giày cỏ đã mòn, nhưng tiếng người dưới chân núi mỗi lúc một gần.',
       'Ánh ngọc khép lại. Khi mở mắt, ngươi đã đứng giữa một trận đồ xa lạ.'][m])+(cost?' · −'+cost+' linh thạch':'');
     if(!q.years)log(name,body);else Life.year(name,body,{});
     if(compulsory()||m!==2&&Life.crossing())break;
   }
   const pause=here()!==to;s.roadTarget=pause?to:null;
   const msg=(pause?'Dừng tại '+at()+' vì có tin mới. Mở địa đồ để đi tiếp tới '+all()[to]+'.':'Đã đến '+at()+'.')+' · '+(s.age-old)+' năm · '+fee+' linh thạch';
   return {t:from+' → '+at(),body:msg}
 }
 function region(i){
   if(Free.active())return Free.region(i);
   const local=[
     'Bờ lau trắng xóa che khuất con đường từ làng Dâu ra bến, chỉ còn tiếng chày giã gạo giúp ngươi nhận hướng trở về. Mỗi lần nước rút, lũ trẻ lại nhặt được đồng tiền khắc trăng dưới lớp bùn non. Bà lão coi bến bảo đó là tiền người xưa dành trả chuyến đò cuối. Ngươi cất một đồng bên hành trang, nhìn khói bếp quê nhà nhỏ dần phía sau ngọn lau.',
     'Giữa những ngọn núi phủ mây có hồ nước phẳng lặng, ngay cả lá rụng xuống cũng không làm mặt hồ rung động. Ngươi gặp người bế quan ngồi bên phiến đá, trước mặt là bát cơm chim đã ăn gần hết. Ông nhờ ngươi ngồi yên đủ lâu để nghe tiếng mạch nước dưới lòng núi. Khi tiếng làng Dâu xa dần trong trí, ngươi mới nhận ra lòng mình vẫn còn nhiều điều chưa chịu lắng.',
     'Trăng rọi qua nghìn tán cổ thụ, soi lên những vết dao đánh dấu từ đời người hái thuốc trước. Ngươi theo mùi lá vò nát tới căn chòi, nơi một bà cụ đang hong giỏ cho chuyến tìm sen đêm. Bà bảo lối mòn chỉ hiện lúc nửa đêm và sẽ biến mất nếu người đi tham hái sạch cả bờ. Ngươi buộc lại dây giày, để dành một góc giỏ trống như lời bà dặn.',
     'Dưới lòng khe, những vệt quặng đỏ xuyên qua vách đá như than còn ủ sau một đêm dài. Tiếng nước át tiếng chuông báo khách, khiến người giữ lò phải giăng dây vải từ cửa xưởng ra đường. Ngươi chạm vào nút dây cuối, thấy bụi sắt bám đỏ đầu ngón tay. Bên kia khe, đám thợ đang chờ nước rút để tìm lại mạch quặng nuôi cả xóm qua mùa giáp hạt.'
   ];
   return wMode()?[provinces[i][1],provinces[i][2]+' · Phồn thịnh '+s.w.region[i]+' · '+(s.w.sites[i]?'Đã trấn mạch':'Mạch hở')]:
    seaMode()?[letters[i][0],isles[i][3]+' · '+isles[i][1]+' · '+s.sea.steps[i]+'/3 hồi']:[local[i],lands[i][1]]
 }
 let layer=0,traveller;
 function mark(){
   if(traveller!==s){traveller=s;layer=0}
   s.places20??=Free.active()?[...new Set(s.free.marks)]:[];
   if(!s.places20.includes(here()))s.places20.push(here())
 }
 function setLayer(i){if(sane(i,4))layer=i}
 function chart(){return Atlas.view(layer)}
 function directory(){return Atlas.board(layer)}
 function currentLink(){
   if(Orders.target()===here()||layer===1)return ['localGuild','Tông môn','hall'];
   if(layer===2&&wMode())return ['localNode','Địa mạch','shard'];
   if(layer===2&&Free.active()&&!Free.stamped(here()))return ['localRecord','Ghi địa chí · 1 năm','book'];
   return ['localRoam','Du ngoạn','compass']
 }
 function details(i){
   const [story,perk]=region(i),isHere=i===here(),f=Orders.owner(i),dest=all()[i];
   const nextStop=Free.active()&&!isHere&&length(here(),i)>1?'Trạm đầu · '+all()[Free.next(i)]+'. ':'';
   const photo=Free.active()?Free.sites[i][8]:(wMode()?'atlas':seaMode()?'tidePic':'')+' l'+i;
   const more=Orders.near(i).filter(name=>name!==f.name);
   const event=Atlas.news().find(x=>x.i===i);
   const live=event&&!event.done;
   const lead=f.ours?'Đồng môn':more.length?'Cùng địa bàn · '+more.join(' · '):'';
   const other=Orders.target()===i?'Điểm giao thư':Free.active()?(Free.stamped(i)?'Đã ghi địa chí':Free.sites[i][4]):'';
   const info=`<div class="facts25">
     <div>${icon('hall')}<span><small>Thế lực</small><strong>${esc(f.name)}</strong>${lead?'<em>'+esc(lead)+'</em>':''}</span></div>
     <div class="${event?'eventFact33':''}">${event?`<button data-do="atlasPreview:${i}" aria-label="Xem chuyện ${esc(event.title)}">${icon('next')}</button>`:''}${icon(event?.glyph||'book')}<span><small>Chuyện trong vùng</small><strong>${event?esc(event.title):other?esc(other):'Chưa có tin mới'}</strong>
     ${event?'<em>'+(live?'Còn '+Atlas.left()+' năm · '+esc(Atlas.prize(event)):'Đã hoàn thành')+'</em>':''}</span></div>
   </div>`;
   const air=airMode();
   const options=(air?[...modes,air.name]:modes).map((n,k)=>{
      if(isHere)return '';
      const a=quote(i,k),late=live&&a.years>=Atlas.left();
      if(a.lift)n+=' · Đi nhờ chặng đầu';
      const time=a.years?a.years+' năm':'Tức thời';
      const money=k===3?a.energy+' linh tức':a.cost?a.cost+' linh thạch':'Miễn phí';
      const expected=a.lock||'Đến lúc '+(s.age+a.years)+' tuổi';
      return btn('journey:'+(10*i+k),`<i>${icon(['boat','walk25','portal25','shard'][k])}</i>
        <span><b>${n}</b><small>${time} · ${money}</small>
        ${late&&!a.lock?'<small class="late25">Tin sẽ hết hạn trước hoặc đúng lúc đến</small>':''}</span>
        <em>${expected}${icon(a.lock?'lock':'next')}</em>`,'','ride25 ride'+k,!!a.lock)
   }).join('');
   const actions=()=>{
     const a=currentLink(),possible=[a,['localRoam','Du ngoạn','compass'],['localGuild','Tông môn','hall']];
     if(Free.active()&&!Free.stamped(i))possible.push(['localRecord','Ghi địa chí · 1 năm','book']);
     if(wMode())possible.push(['localNode','Địa mạch','shard']);
     return (live?btn('atlasPreview:'+i,event.action+' · Xem chi tiết',event.glyph,'local25 hot25',compulsory()):'')+
       possible.filter(([id],j)=>possible.findIndex(x=>x[0]===id)===j).map(([id,t,g])=>btn(id,t,g,'local25',compulsory())).join('')
   };
   const note=nextStop+(s.w?.cargo?'Đơn hàng còn '+s.w.cargo.left+' năm. ':'')+'Phi chu và bộ hành có thể dừng khi gặp biến cố. '+(air?'Truyền tống và ngự không đi thẳng.':'Truyền tống đi thẳng.');
   const airBalance=air&&!isHere?'<br>'+Spirit26.energy()+'/'+Spirit26.cap()+' linh tức':'';
   const status=isHere?'Đang ở đây':s.places20.includes(i)?'Đã đến':'Chưa đến';
   const compactPerk=Free.active()?perk.split(' · ').slice(0,2).join(' · '):perk;
   modal='province';
   dlg.innerHTML=`<section class="destination25" aria-label="Thông tin địa điểm">
    <div class="land25">
     <div class="banner16 routePic panorama25 ${photo}"><div><small>${icon('pin')}${status}${Orders.target()===i?' · Điểm giao thư':''}</small><h2>${esc(dest)}</h2></div></div>
     <div class="narrative25">${VanBao.newsAt(i)}<p>${esc(story)}</p><div class="perk25">${icon('leaf')}<span>${esc(compactPerk)}</span></div></div>
     ${info}
    </div>
    <aside class="journey25">
     <header><small>${icon(isHere?'pin':'compass')}${isHere?'Tại địa phương':'Phương thức di chuyển'}</small><h3>${esc(at())}${isHere?'':' <span>→</span> '+esc(dest)}</h3></header>
     <div class="cost25"><span>${isHere?s.age+' tuổi':length(here(),i)+' chặng'}</span><b>${icon('coin')}<span>${s.coin} linh thạch${airBalance}</span></b></div>
     ${live&&!isHere?'<p class="route34">'+esc(Atlas.route(event))+'</p>':''}
     <div class="routes25">${isHere?actions():options}</div>
     ${isHere?'':'<p class="journeyHint25">'+esc(note)+'</p>'}
    </aside>
    ${ib('close','close','Đóng')}
   </section>`;
   dlg.showModal();dlg.scrollTop=0;Reading.story(dlg);
   dlg.querySelector('[data-do="close"]').focus({preventScroll:true})
 }
 return {mark,setLayer,all,at,here,last,length,compulsory,quote,walk,reset,chart,details,directory,region,
   methodName:m=>m===3?airMode()?.name:modes[m]}
})();

const Bazaar=(()=>{
 const list=[
 ['Linh đan','pill',24,{pill:1}],['Giỏ sen','leaf',40,{herb:3}],['Quặng thô','shard',39,{ore:3}],
 ['Trà ngộ đạo','mind',57,{mind:2}],['Quả trường sinh','good',49,{max:12,hp:12}],['Tàn quyển','book',44,{xp:34}],
 ['Rượu luyện thể','atk',58,{atk:3}],['Sương mai','leaf',18,{hp:36}],['Túi thuốc','bag',63,{pill:2,hp:28}],['Bút khai tâm','mind',83,{mind:2,xp:32}],
 ['Ngọc dưỡng khí','shard',68,{max:9,hp:24,xp:24}],['Bản chép võ kinh','book',87,{atk:3,xp:26}]];
 function generate(seed,from,land,old){
  function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
  const next=from+1+rand(3);
  const ids=[0];if(s.campaign)ids.push(1,2);
  let pool=[3,4,5,6,7,8,9,10,11];
  const wanted=s.campaign?6:5;
  while(ids.length<wanted)ids.push(pool.splice(rand(pool.length),1)[0]);
  if(old&&ids.every(i=>old.stock.some(a=>a.id===i)))ids[ids.length-1]=pool[rand(pool.length)];
  const stock=ids.map(id=>({id,n:id<3?6+rand(7):3+rand(4),percent:85+rand(31)}));
  return {seed,from,next,stock,bid:90+rand(21)}
 }
 function init(){
  if(!s)return;
  VanBao.init();
  if(!s.fair){
   const val=Array.from(s.name+'-'+s.origin+'-'+s.path+'-'+s.root+'-'+s.campaign).reduce((a,v)=>(Math.imul(33,a)+v.codePointAt(0))>>>0,s.fairSeed||1979);
   s.fair={age:s.age,sales:wMode()?s.w.sales||0:0,towns:Road.all().map((_,i)=>generate((val+Math.imul(i,2246822519))>>>0,s.age,i))};
  }
  if(Free.active()&&s.fair.towns.length===9){
    for(let i=9;i<Free.sites.length;i++)s.fair.towns.push(generate(((s.fairSeed||1979)+Math.imul(i,2246822519))>>>0,s.age,i))
  }
  if(s.fair.age!==s.age){s.fair.age=s.age;s.fair.sales=0}
  for(let i=0;i<s.fair.towns.length;i++){
    let town=s.fair.towns[i];while(town.next<=s.age)town=generate(town.seed,town.next,i,town);
    s.fair.towns[i]=town
  }
 }
 function valid(r){
  if(r.hike!==undefined&&![-1,0,1].includes(r.hike))return false;
  if(r.outcome16!=null&&(typeof r.outcome16.t!=='string'||typeof r.outcome16.body!=='string'))return false;
  if(r.roadTarget!=null&&(!Number.isInteger(r.roadTarget)||r.roadTarget<0||r.roadTarget>=(r.campaign===3?Free.sites.length:4)))return false;
  if(r.lastNotice!=null&&(typeof r.lastNotice.t!=='string'||typeof r.lastNotice.body!=='string'))return false;
  if(!r.fair)return true;
  const ok=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
  return ok(r.fair.age,16,r.age)&&ok(r.fair.sales,0,2)&&Array.isArray(r.fair.towns)&&(r.campaign===3?[9,Free.sites.length]:[4]).includes(r.fair.towns.length)&&r.fair.towns.every(t=>t&&ok(t.seed,0,4294967295)&&ok(t.from,16,r.age)&&ok(t.next,t.from+1,t.from+3)&&ok(t.bid,90,110)&&Array.isArray(t.stock)&&t.stock.length===(r.campaign?6:5)&&new Set(t.stock.map(x=>x?.id)).size===t.stock.length&&t.stock.every((x,i)=>x&&(i<(r.campaign?3:1)?x.id===i:x.id>=3)&&ok(x.id,0,list.length-1)&&ok(x.n,0,x.id<3?12:6)&&ok(x.percent,85,115)))
 }
 const town=()=>s.fair.towns[Road.here()];
 function quotes(){
  if(Free.active())return [s.land===2?5:9,s.land===3?5:9];
  if(wMode())return wPrices();
  if(seaMode())return [season()===1?5:season()===3?12:8,season()===2?5:season()===0?12:8];
  return [0,0]
 }
 function goods(tab){
  init();Stock.init();const t=town(),q=quotes(),rows=[];
  if(tab==='buy')return t.stock.map((x,i)=>{
   const [name,icon,base,gain]=list[x.id];
   let v=x.id===1||x.id===2?3*(q[x.id-1]+6):base;
   const price=VanBao.local(service(Math.max(1,Math.round(v*x.percent/100*(has(20)?.7:1)))));
   return {name,icon,cat:x.id===0||x.id===8?2:1,e:{coin:-price,...gain},desc:gains(gain)+(x.id===0?' · Ngăn đan':s.campaign&&[1,2].includes(x.id)?' · Nguyên liệu':' · Dùng ngay'),tag:'Còn '+x.n,price,stock:x,limit:x.n,lock:!x.n?'Đã hết':s.coin<price?'Thiếu '+(price-s.coin):x.id===7&&s.hp===s.max?'Đầy máu':x.id===5&&(!Stage27.need()||s.xp>=Stage27.need())?'Đầy tu vi':'',run:(n=1)=>x.n-=n}
  }).concat(Stock.goods(tab));
  if(tab==='sell'){
   const offers=[['pill',1,'Linh đan','pill',11]];
   if(s.campaign)offers.push(['herb',3,'Giỏ sen','leaf',3*q[0]],['ore',3,'Quặng thô','shard',3*q[1]]);
   return offers.map(([k,n,name,icon,base],i)=>{
    const wanted=Math.floor((base+(s.campaign&&s.job===0&&i?6:0))*t.bid/100);
    const price=Math.min(VanBao.local(wanted),Math.floor(goods('buy')[i].price*4/5)-1);
    return {name,icon,cat:k==='pill'?2:1,e:{[k]:-n,coin:price},price:income(price),desc:'Bán '+n+' '+labels[k].toLowerCase()+' mỗi lần',tag:'Có '+s[k],lock:s.fair.sales>=2?'Đã đủ hai lô':s[k]<n?'Không đủ hàng':'',run:()=>{s.fair.sales++;if(wMode())s.w.sales=s.fair.sales}}
   }).concat(Stock.goods(tab))
  }
  const data=wMode()?wGoods():seaMode()?offers():[['',{}],['Rèn vũ khí',{coin:-price(1),atk:5},()=>s.weapon++],['Gia cố pháp y',{coin:-price(2),max:22,hp:22},()=>s.robe++],['Học tâm kinh',{coin:-price(3),mind:3}]];
  const ids=wMode()?({forge:[0,1,2,3,5],house:[6,7,8],relic:[13,14,15,16,17,18]})[tab]:seaMode()?(tab==='house'?[5,6,7]:[0,1,2,3]):[1,2,3];
  for(const i of ids||[]){
   const plan=tab==='relic'?110+i-13:wMode()?[100,102,101,103,null,104][i]:100+i;
   if((tab==='forge'||tab==='relic')&&!s.pack.plans.includes(plan))continue;
   const [name,e,run,four,five]=data[i],note=seaMode()?five:four,why=seaMode()?four:five;
   const cost=Object.fromEntries(Object.entries(e).filter(([k,v])=>v<0));
   const earn=Object.fromEntries(Object.entries(e).filter(([k,v])=>v>0));
   rows.push({name,e,run,icon:tab==='house'?'home':tab==='relic'?'shard':['pill','atk','good','book','bag','crown'][i]||'shard',desc:[note||gains(earn),gains(cost)].filter(Boolean).join(' · '),lock:why||allowed(e),tag:''})
  }
  return rows;
 }
 function quote(x,n){
  if(!x||!Number.isInteger(n)||n<1||n>x.limit||n>x.stock.n)return null;
  const local=Road.here()%4,home=local===0||local===1&&x.cat===2||local===2&&x.e.ore||local===3&&x.e.xp;
  const market=x.stock.percent??x.stock.p;
  const rate=n===1?0:Math.min(18,2+n+(home?2:0)+(market<95?2:0)+(x.price<65?2:0));
  const retail=x.price*n,total=Math.round(retail*(100-rate)/100);
  const e=Object.fromEntries(Object.entries(x.e).map(([k,v])=>[k,k==='coin'?-total:n*v]));
  return {total,rate,retail,e}
 }
 function transact(tab,i,n=1,expected){
  if(!alive()||s.battle)return;
  const x=goods(tab)[i];if(!x||x.lock)return;
  const bill=tab==='buy'?quote(x,n):null;
  if(tab==='buy'?!bill||expected&&(expected.stock!==x.stock||expected.total!==bill.total):n!==1)return;
  const effects=bill?.e||x.e;if(allowed(effects))return;
  const delta=apply(effects);if(x.run)x.run(n);
  const label=({buy:n>1?'Mua sỉ':'Mua',sell:'Bán',forge:'Xưởng',house:'Xây dựng',relic:'Rèn'})[tab]+' · '+x.name+(n>1?' ×'+n+' · Giảm '+bill.rate+'%':'');
  log(label,delta);return {t:label,body:delta}
 }
 return {init,valid,town,goods,transact,quote}
})();

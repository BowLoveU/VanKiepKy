'use strict';
// Only Tu tiên tự do. Each life has a private sequence independent of combat, UI renders and reloads.
const Fate=(()=>{
 const travellers=[
  ['Liễu Yên','người hái thuốc',0,22,'Ngửi tay ta xem. Đắng thế này mà mẹ ta cứ gọi là trà ngọt. Hồi bé, uống cạn bát được một viên kẹo.'],
  ['Trần Sóc','khách vẽ đường',1,24,'Ngươi đứng yên cho ta nhờ. Bóng ngươi vừa vặn che chỗ loá này. Đấy, dưới mực còn một con đường!'],
  ['Tống Cầm','nhạc sư',2,26,'Ngồi sát vào. Tai trái ta hơi nghễnh, ngươi có chê thì chê bên ấy nhé.'],
  ['Hạ Phong','thợ làm diều',3,21,'Cười gì thế? À, hồ trên má. Ta còn hai tay, một tay giữ diều, một tay giữ gió. Lau hộ ta đi.'],
  ['Dương Kính','thợ đúc chuông',4,28,'Nghe kỹ đi, có con ong vo ve trong bụng chuông. Ta tìm nó từ thuở còn phải kê ghế mới với tới vành.'],
  ['Lạc Vũ','khách giữ ải',5,25,'Qua đây sưởi đi. Có lạnh mấy cũng đừng giậm chân. Bảy mùa canh tuyết, ta chỉ phạm lỗi ấy một lần.'],
  ['Sầm Giang','người đưa đò',6,27,'Cất tiền đi. Ta thu mỗi khách một chuyện thật để dành kể lúc chèo về một mình. Ngươi trả ngay hay đợi tới bờ?'],
  ['Vân Chi','người chép mộng',7,23,'Ta nhận ra ngươi nhờ vết mực trên tay áo. Trong mộng ta đã định gọi ngươi lại để giặt đền.']
 ];
 // Each answer returns later, when the two decide what to make of their shared memory.
 const tales=[
  ['Hộp thuốc của mẹ','“Mẹ mất, ta mới dám mở ngăn dưới. Đây là bài thuốc mẹ còn thử dở. Chữ này… ta càng nhìn càng giống tên hai vị khác nhau.”',
   ['Đi tìm người từng bốc thuốc','Ông lang già xoay nghiêng hộp, ấn bật lớp đáy. “Mẹ con biết thế nào con cũng đoán mò.” Lá thư bên dưới mở đầu đúng bốn chữ ấy.','Mở quán thuốc bên đường','Bên quầy treo lời mẹ dặn, giấy đã ám khói. Mỗi khi có người ngập ngừng kể bệnh, chủ quán lại rót trà, kéo ghế ngồi nghe.'],
   ['Ghi lại chỗ còn chưa rõ','Ngươi lấy bút đỏ khoanh chỗ ấy. Bên lề, hai nét bút chen nhau ghi cả điều đã thấy lẫn điều còn ngờ.','In sách gửi các hiệu thuốc','Thư từ các hiệu thuốc gửi về đầy một hòm. Hai người thức suốt đêm đối chiếu. Đến sáng, chữ đã điền đủ mà trên mũi ngươi vẫn còn một chấm son.']],
  ['Đường về bị xóa','“Thuở nhỏ ta đi chân đất từ bến về nhà, thuộc cả chỗ nào phải nhảy lò cò. Giờ họ quét một đường mực kín cả lối. Ta biết hỏi ai đây?”',
   ['Lần theo cột mốc gãy','Đào đến chân mốc, lưỡi cuốc chạm bia. Dưới tên từng người mở lối còn khắc cả tên gọi ở nhà. Một ngón tay dừng mãi ở hai chữ “Sóc con”.','Dựng đình bên lối cũ','Mưa rào đuổi khách vào đình. Một đứa bé đánh vần tên trên bia, đến “Sóc con” thì người ngồi sát bên ngươi lên tiếng “Có!”'],
   ['Hỏi chuyện khách qua đò','Bà hàng trầu nhớ dốc, bác lái nhớ cầu. Ngươi đọc lại, cả đò đồng thanh sửa “Qua cầu rồi mới rẽ!”','Vẽ lối đi bằng lời hát','Tiếng sáo chăn trâu đưa câu hát qua đồi. Đến chỗ phải rẽ, cả bọn nhảy lò cò qua một vạt gai, thuần thục như đã đi lối này từ bé.']],
  ['Khúc nhạc khuyết','“Cứ đến đây là thầy gõ lên thành đàn, bảo mai dạy tiếp. Rồi một sớm ta phải đem đàn đi tiễn thầy. Ngươi nghe thử, sau tiếng gõ ấy nên là gì?”',
   ['Để tiếng mưa nối khúc','Một giọt rơi trên ngói, hai giọt vỡ trên tàu chuối. Bàn tay cầm bút chờ đến tạnh rồi đặt xuống, để trắng cả dòng.','Mở hội đàn đêm mưa','Khách quen hội đàn bao giờ cũng ngồi tràn ra hiên. Có đêm mưa bụi, phải ghé tai sát vai nhau mới nghe trọn câu cuối.'],
   ['Đáp lại bằng một câu sáo','Ngươi vào chậm mất nửa nhịp. Nhạc sư mỉm cười, tiếng đàn cũng nấn ná chờ hơi sáo.','Chép lại khúc nhạc cho đàn và sáo','Giữa hai cái tên có một nốt nằm xiên. Ngươi định sửa, đầu bút kia vội chặn lại. “Thế thì ta còn đợi ngươi ở đâu?”']],
  ['Cánh diều mắc cạn','“Ta vớt được con diều này sau lũ. Người ta gửi cả một điều ước lên trời, ông trời lại đem thả xuống sông. Giờ đến lượt ta lo đây.”',
   ['Mang trả cho người viết','Ông lão lấy kính ra đọc ước nguyện thuở nhỏ. “Chữ ta xấu quá. Chỗ này viết là biển. Cả đời ta chưa thấy biển.”','Đưa ông lão ra khơi','Ra khỏi cửa vịnh, ông cứ nheo mắt tìm bờ bên kia. Lúc trả diều, ông đã buộc thêm một mẩu vỏ sò vào đuôi. “Để nó nghe cùng.”'],
   ['Vá diều trước lễ xuân','Ngươi chuốt nan, người kia phết hồ. Lúc đôi cánh mới căng lên, lá thư cũ vẫn nằm gọn trong nếp gấp ban đầu.','Lập hội thả diều','Đầu xuân, sân hội đầy những bàn tay lem hồ. Giữa trăm điều ước bay lên, ngươi nhận ra cánh diều của mình nhờ tiếng người bên cạnh reo to nhất.']],
  ['Tiếng chuông giữa đèo','“Ngày mai họ đem chuông đi nấu lấy đồng rèn kiếm. Quê ta chìm dưới lòng hồ rồi. Đến tiếng ong này mà cũng mất thì…”',
   ['Rèn lại chỗ nứt','Ba đêm ngươi giữ than hồng. Sang ngày thứ tư, từ chỗ rạn vừa liền ngân ra một tiếng trầm làm rung cả bát nước cạnh lò.','Treo chuông ở cửa ải','Một đoàn người xa quê dừng chân giữa đèo. Chuông vừa ngân, họ đã gọi nhau bằng giọng quê của ngôi làng dưới đáy hồ.'],
   ['Lấy khuôn giữ hoa văn','Đất sét ôm lấy từng cánh sen trên vành đồng. Khi bóc khuôn, ngươi thấy giữa lòng sen còn nguyên vân tay người thợ trước.','Đúc đôi chuông nhỏ','Hai đoá sen úp thành đôi chuông. Một treo bên nghiên, một buộc vào tay nải. Sáng ngươi đi, từ trong nhà có tiếng đáp theo từng bước.']],
  ['Vết chân trong tuyết','“Gót trái khuyết một miếng hình trăng non. Ta tự tay vá cho sư huynh đấy. Tính đến trận tuyết hôm qua, huynh ấy mất vừa tròn bảy năm.”',
   ['Đi theo đến cuối đèo','Dấu chân dẫn đến túp lều cuối đèo. Một đứa trẻ đang nhồi rơm vào mũi giày. “Giày của cha đấy. Sang năm chắc vừa.”','Đưa đứa trẻ về làng','Cỏ dưới làng đã xanh. Người giữ ải cất đôi giày lên gác, xắn quần chạy chân đất cùng đứa nhỏ, lần đầu ngươi thấy người ấy chạy hết sức.'],
   ['Châm đèn làm hiệu','Một đốm, rồi ba đốm lửa đáp từ rừng sâu. Đoàn khách lạc đường đem theo lá thư cuối cùng của sư huynh, bọc trong mấy lớp áo.','Đọc thư dưới chân đèo','“Nhớ về khi còn nắng.” Đọc hết vỏn vẹn một dòng, người giữ ải kéo tay ngươi xuống núi. Hai chiếc bóng dài chạy trước trên đường.']],
  ['Chuyến đò không khách','“Có khách gọi đò cứ gọi đến nửa câu là hụt hơi. Đêm nào ta cũng sang. Kẻ đợi ta bên ấy chỉ có cái bóng dưới nước.”',
   ['Cùng chèo qua bến','Mũi chèo khua trúng hốc đá. Gió lùa qua ống trúc kẹt bên trong, bật thành tiếng gọi. Rút nút ra, thư cuộn chật lòng ống.','Tìm người nhận thư','Người nhận lần từng chữ dưới đèn. Đò về đã khuất sau doi cát, ngươi vẫn thấy bên kia sông một ô cửa sáng cho đến rạng đông.'],
   ['Ở lại nghe hết câu','Gió đổi chiều, đưa nốt câu ru qua bãi sậy. Người lái đò buông chèo. “Mẹ ta hay đổi chữ cuối thành tên ta.”','Hát đáp bên bờ','Đến chữ cuối, ngươi cũng đổi lời. Người bên cạnh cúi đầu rất lâu. Dưới mạn, tiếng một con cá quẫy nghe rõ mồn một.']],
  ['Hai trang giấy trắng','“Đêm qua ta mơ thấy ngày hai ta lạc mất nhau. Tỉnh dậy, tay vẫn chép. Nếu ta hong khô hai trang này cho chữ hiện lên, ngươi có đọc cùng ta chăng?”',
   ['Xin để ngày ấy trống','Người chép mộng ép hai mặt giấy trắng vào nhau rồi chia đôi, lồng một nửa vào tay áo ngươi. “Phần này tuỳ ngươi viết.”','Viết điều ước hôm nay','Hai nửa giấy mở ra cùng lúc. Chữ “về” bên ngươi nghiêng sang phải, chữ “về” bên kia nghiêng sang trái, hai đầu nét vừa chạm nhau.'],
   ['Đọc đến dòng cuối cùng','Mực khô dần. Dòng cuối hiện một mái hiên, người ngồi đợi và hai chén úp. Đọc đi đọc lại vẫn thiếu tên người vắng mặt.','Mang trà đến trước hiên','Ngươi vừa đặt ấm xuống thì người bên hiên bật cười. “Ta đến sớm cả một canh giờ. Hoá ra trong mộng ta cũng hấp tấp thế.”']]
 ];
 const turns=[
  ['Một lá thư mời','“Họ mời ta đi dạy nghề ở tận bên kia núi. Ta viết thư nhận lời rồi. Đến khi xếp bát đũa cho một người, ta lại cứ lần lữa.”','Cùng lên đường','Ngươi gói thêm đôi đũa thứ hai. Buổi học đầu mở trên sân phơi, học trò xúm lại hỏi ai trong hai người mới là thầy.',{xp:52},'Ở nhà giữ lửa','Ngày về, người ấy tìm mãi mới thấy chỗ cất tay nải. Bên cửa sổ nay có cả một giá sách xếp thư hai người gửi suốt mùa xa nhau.',{hp:35,coin:18}],
  ['Hai mái nhà','“Nhà bên trôi cả mái rồi. Ta vừa bảo họ nhà mình còn một gian. Ngươi xem, kê giường vào đâu thì ráo?”','Nhường gian phòng','Vách phòng mới có một con sông vẽ bằng than. Đứa nhỏ kê ghế tô bờ đê cao đến tận xà nhà. “Thế này thì nước chịu.”',{good:3},'Cùng dựng lại nhà','Hai người vừa ghép xong cánh cửa cuối thì đôi vợ chồng già dọn về. Sáng sau, bên thềm nhà ngươi có hũ mật ong còn thơm mùi gỗ mới.',{pill:1,hp:12}],
  ['Ngày không tu luyện','“Cho kiếm nghỉ một hôm nhé. Hồi mới quen, ngươi nói suốt dọc đường về những thứ mình thích. Giờ còn nhớ được mấy thứ?”','Học nghề của người ấy','Mặt trời khuất mái, món đầu tay vẫn dở dang. Ngươi toan làm lại, người dạy đã giấu sau lưng. “Học phí của ta đấy.”',{xp:40,good:1},'Tìm lại nơi gặp gỡ','Lối cũ hẹp đi vì gốc cây đầu ngõ đã lớn. Ngươi vừa tìm thấy nét khắc năm nào, một bàn tay quen đã đặt lên tay ngươi.',{hp:45}]
 ];
 const paths=['Cùng đọc sách','Chăm vườn','Mở quán'];
 const perks=[{xp:8},{hp:6},{coin:5}];
 const gifts=[
  ['Trang sách chép tay','Dưới đèn có tập giấy mới khâu. Mở ra toàn những đoạn ngươi từng gấp góc, cả câu mình đọc sai hôm ấy cũng được chép vào lề.',{xp:18}],
  ['Đan từ vườn nhà','Luống thuốc đầu mùa vừa đủ một viên đan. Lúc thắt tay nải, ngươi sờ thấy lọ nhỏ bọc trong chiếc khăn người ấy vẫn đội ra vườn.',{pill:1}],
  ['Túi lời của quán','Đếm tiền lãi phiên chợ đầu năm, ngươi thấy thiếu một phần. Người ấy cười, lật ve áo ngươi ra. Một túi tiền vừa khâu kín ở mặt trong.',{coin:15}]
 ];
 const homeTrust=40,giftTrust=70,giftInterval=5;
 const openings=[
  ['Chén trà đắng','Mưa dồn khách chợ vào mái quán. Một người hái thuốc nhường ngươi nửa ghế, tay vẫn lựa lá trong giỏ ướt. Ngươi nhặt giúp chiếc lá dính trên thành bát.','Hong lá dưới mái hiên','Chỉ ra vị thuốc bị lẫn','“Lá ấy mẹ ta để lại. Cả giỏ chỉ còn có một.” Nắp giỏ khép xuống. Bát trà trước mặt ngươi đắng đến tận môi.'],
  ['Lối rẽ trên giấy','Ở ngã ba, có người cầm ngược địa đồ, cứ nhích theo bóng ngươi. Một nét mảnh dưới lớp mực dẫn thẳng vào đám gai.','Cùng dò lại từng ngả','Vạch một lối tắt qua rừng','“Lại thêm một người chỉ muốn đến cho mau.” Khách cuộn giấy, một mình đi vòng chân núi.'],
  ['Dây đàn đứt','Hội đã tan từ lâu. Dưới gốc hòe, một nhạc sư quấn sợi tơ vừa đứt quanh ngón út, khẽ gõ hai tiếng lên thành đàn.','Ngồi nghe nốt khúc dở dang','Đòi hòa đàn ngay tại chỗ','“Đợi đã. Hôm nay ta tiễn thầy.” Nhạc sư cúi chào, ôm đàn đi qua những dãy ghế trống.'],
  ['Diều lạc','Một cánh diều sà xuống móc vào bao kiếm. Người đuổi theo vừa chạy vừa guồng chỉ, má trắng một vệt dài.','Gỡ từng nút chỉ','Dùng kiếm cắt dây gỡ diều','Chỉ vừa đứt, phong thư ở đuôi diều đã rơi xuống dòng xiết. Tiếng chân chạy theo xa dần bên bờ.'],
  ['Tiếng đồng lạ','Tiếng thử chuông làm cả chợ bịt tai. Riêng người thợ đúc nghiêng má sát vành đồng, ra hiệu cho ngươi lại gần.','Hỏi về âm vang thứ hai','Gõ vào chỗ rạn bằng cán kiếm','Từ đầu cán kiếm, vết rạn bò xuống tận vành. Người thợ phủ vải lên chuông, vuốt đi vuốt lại đúng chỗ ấy.'],
  ['Đốm lửa trên đèo','Một ngọn đuốc vẽ vòng cung chắn ngang lối. Người giữ ải chỉ lên diềm tuyết sắp sụp rồi vén cho ngươi một chỗ cạnh bếp.','Góp củi rồi cùng canh gác','Thử vượt qua trước khi tuyết đổ','“Đủ rồi. Ta không muốn sáng mai lại phải đào tuyết tìm người.” Ngọn đuốc rút về bên kia bếp.'],
  ['Chuyến đò chiều','Đò chiều đã rời bến được một con sào. Thấy ngươi, người cầm lái quay mũi, lấy chân đẩy chiếc ghế con về phía khách.','Kể chuyện dọc đường','Bịa chuyện về kho báu','“Kho báu ấy ta chở qua sông ba bận hôm nay rồi.” Đến bờ, người lái tháo dây, để chuyến về trôi trong im lặng.'],
  ['Mực chưa khô','Gió áp một tờ giấy vào tay áo ngươi. Nét sổ dài, nét móc vụng, đúng chữ ngươi và đúng cả giấc mộng đêm qua. Người đuổi theo tờ giấy dừng lại.','Trả lại tờ giấy','Đọc thành tiếng giữa đám đông','“Trong mơ còn có ta. Ngươi đã hỏi ta chưa?” Giữa tiếng cười của đám đông, người chép mộng xé đôi tờ giấy.']
 ];
 const tokens=['túi trà','la bàn','dây đàn','diều giấy','chuông đồng','khăn len','mái chèo','bút mực'];
 for(const p of HeartRoster.people){
   travellers.push([p.female,p.work,travellers.length,p.age,p.quote]);
   tales.push(p.tale);openings.push(p.opening);tokens.push(p.token)
 }
 const stages=['Gặp gỡ','Tâm sự','Lời hẹn','Định ước','Đạo lữ'];
 const state=()=>s.fate??={seed:(s.fairSeed??1979)>>>0,next:18,active:null,past:[]};
 function valid(r){
   const f=r.fate;
   if(r.battle?.tag==='heartQuest'&&(!f?.active||r.battle.heartId!==f.active.id||f.active.visit))return false;
   if(f===undefined)return true;
   if(!f||f.house!==undefined&&f.house!==true||r.campaign!==3||!sane(f.seed,4294967296)||(f.contactSeed!==undefined&&!sane(f.contactSeed,4294967296))||!sane(f.next,2100)||
      !Array.isArray(f.past)||f.past.length>travellers.length||new Set(f.past.map(p=>p?.id)).size!==f.past.length||!f.past.every(p=>p&&(p.gender===undefined||p.gender===match(r))&&sane(p.id,travellers.length)&&sane(p.age,r.age+1)&&sane(p.step,5)))return false;
   const validContact=a=>!!a&&(a.gender===undefined||a.gender===match(r))&&sane(a.id,travellers.length)&&sane(a.site,16)&&sane(a.year,r.age+1)&&
    (a.written===undefined||sane(a.written,r.age+1))&&sane(a.step,5)&&sane(a.trust,101)&&typeof a.ready==='boolean'&&sane(a.branch,3)&&(a.step<2||a.branch>0)&&
    sane(a.since,r.age+1)&&(a.step===4?a.since>=a.year:a.since===0)&&sane(a.path,3)&&sane(a.shared,2000)&&sane(a.last,r.age+1)&&sane(a.prep,2)&&
    typeof a.note==='string'&&a.note.length<700&&sane(a.frays,3)&&HeartChat.valid(a,r.age)&&HeartAlly.valid(a,r);
   const contacts=f.contacts===undefined?[]:f.contacts;
   if(!Array.isArray(contacts)||contacts.length>travellers.length||!contacts.every(c=>c&&validContact(c.person)&&(c.person.step<4||f.house&&c.person.fallen===undefined)&&sane(c.next,2100))||
      f.active!==null&&!validContact(f.active))return false;
   const ids=[...f.past.map(p=>p.id),...contacts.map(c=>c.person.id),...(f.active?[f.active.id]:[])];
   return new Set(ids).size===ids.length&&f.past.every(p=>HeartChat.valid(p,r.age))
 }
 function roll(n=100,key='seed'){
   const f=state();
   f[key]=(Math.imul(f[key]??((s.fairSeed??1979)^1597334677),1664525)+1013904223)>>>0;
   return Math.floor(f[key]/4294967296*n)
 }
 const names={
   'Nữ':['Liễu Yên','Trần Minh Châu','Tống Cầm','Hạ Vân Nhi','Dương Linh San','Lạc Tuyết','Sầm Nguyệt','Vân Chi'],
   'Nam':['Liễu Trường An','Trần Sóc','Tống Dật','Hạ Phong','Dương Kính','Lạc Vũ','Sầm Giang','Vân Mặc']
 };
 for(const p of HeartRoster.people){names['Nữ'].push(p.female);names['Nam'].push(p.male)}
 const match=(r=s)=>r.gender==='Nữ'?'Nam':'Nữ';
 // Keep names used in the journal for relationships that predate the new portraits.
 const name=a=>a.gender===match()?names[match()][a.id]:travellers[a.id][0];
 function portrait(a){
   if(a.id>=8)return HeartRoster.portrait(a,match(),name(a));
   const index=a.id+(match()==='Nam'?8:0);
   return `<span class="fatePortrait" role="img" aria-label="${name(a)} · ${match()}" style="background-position:${index%4*100/3}% ${Math.floor(index/4)*100/3}%"></span>`
 }
 const luck=()=>Math.min(20,Math.max(0,Math.floor(Stats.values()[4]/2)));
 const chance=a=>Math.min(90,(a?a.step===4?28:50:18)+luck());
 function meet(f,key){
   const known=new Set([...f.past.map(p=>p.id),...(f.contacts||[]).map(c=>c.person.id),f.active?.id]);
   const pool=travellers.map((_,i)=>i).filter(i=>!known.has(i));
   if(!pool.length||roll(100,key)>=chance(null))return null;
   const id=pool[roll(pool.length,key)];
   return {id,gender:match(),year:s.age,site:Road.here(),step:0,branch:0,trust:10,since:0,path:0,shared:0,prep:0,last:0,frays:0,note:'',ready:true}
 }
 function annual(){
   if(!Free.active()||s.age<18)return;
   const fallen=s.fate?.active;
   if(fallen?.fallen!==undefined){
     if(HeartAlly.expired(fallen)){
       s.log[0].body+=' • '+finish(fallen,'Hồn đăng của '+name(fallen)+' đã tắt. Duyên này khép lại.')
     }
     return
   }
   if(s.age>=Stats.life())return;
   const f=state(),a=f.active;
   HeartHouse.annual(f);
   if(a?.step===4&&a.trust>=homeTrust){
     const delta=apply(perks[a.path]);
     if(delta)s.log[0].body+=' • '+name(a)+' · '+delta;
     const years=s.age-a.since;
     if(a.trust>=giftTrust&&years>0&&years%giftInterval===0){
       const [title,story,reward]=gifts[a.path],change=apply(reward);
       s.log[0].body+=' • '+name(a)+' · '+years+' năm đồng hành · '+title+'. '+story+(change?' '+change+'.':'')
     }
   }
   if(a?.step!==4||f.house)for(const contact of f.contacts||[]){
     if(!contact.person.ready&&s.age>=contact.next&&roll(100,'contactSeed')<chance(contact.person))contact.person.ready=true
   }
   if(!a){
     if(s.age>=f.next&&(f.active=meet(f)))s.log[0].body+=' • Tình duyên · '+notice()+'. Mở Tình duyên để hồi đáp.';
     return
   }
   if(!a.ready&&s.age>=f.next&&roll()<chance(a)){
     a.ready=true;
     s.log[0].body+=' • Tình duyên · '+notice()+'. Mở Tình duyên để hồi đáp.'
   }
   if(a.step===4&&(!f.house||!HeartHouse.canLeave(a)))return;

   const person=meet(f,'contactSeed');
   if(person){
     (f.contacts??=[]).push({person,next:s.age});
     s.log[0].body+=' • Tình duyên · Tình cờ gặp '+name(person)+'. Mở Tình duyên để trò chuyện.'
   }
 }
 function notice(){
   const a=s.fate?.active;
   if(a?.fallen!==undefined)return 'Hồi sinh '+name(a)+' chậm nhất năm '+HeartAlly.deadline(a)+' tuổi';
   return a?.ready?(a.step===0?'Tình cờ gặp ':a.step===4?'Thư nhà từ ':'Gặp lại ')+name(a):''
 }
 function otherNotice(){
   const f=s.fate;
   if(f?.active?.step===4&&!f.house)return '';
   const ready=f?.contacts?.filter(c=>c.person.ready).length||0;
   return ready?ready+' người đang chờ hồi đáp':''
 }
 // Only a new parting produces a notice. Saved history remains available for rereading.
 const partings=new WeakMap();
 function finish(a,why){
   const f=state(),past={id:a.id,gender:a.gender,age:s.age,step:a.step,letters:a.letters};
   const message=a.fallen!==undefined?why:why+' '+name(a)+' rời đi. Hai người sẽ không gặp lại trong kiếp này.';
   f.past.unshift(past);
   partings.set(past,message);
   f.active=null;f.next=s.age+2;
   if(s.order20?.hall29?.task?.prep===3)s.order20.hall29.task.prep=0;
   return message
 }
 // A hard failure closes the story. A setback only costs trust and another wait.
 function scene(a){
   const id=a.id,t=tales[id],n=name(a),branch=t[a.branch+1];
   const question=turns[a.shared%turns.length];
   const first=openings[id];
   if(a.step===0)return [first[0]+' · '+Free.sites[a.site][0],first[1]+' “'+travellers[id][4]+'”',[
     [first[2],78,15,'Đến lúc phải nheo mắt mới nhìn rõ mặt nhau, cả hai vẫn còn chuyện để kể. Trước khi đi, '+n+' đặt vào tay ngươi một kỷ vật · '+tokens[id]+'.'],
     [first[3],50,30,'“Ta cứ tưởng mình biết ngươi sẽ làm gì.” Người ấy bật cười, trao ngươi kỷ vật · '+tokens[id]+' rồi hạ giọng kể một chuyện bấy lâu vẫn giấu kín.',true]]];
   if(a.step===1)return [t[0],t[1],t.slice(2).map(([title,line],i)=>[title,i===id%2?76:55,i===id%2?16:30,line,i!==id%2])];
   if(a.step===2)return ['Lời hẹn năm xưa',branch[1]+' Năm nay, thư của '+n+' chỉ vỏn vẹn một dòng. “Việc hôm ấy, ngươi còn muốn làm đến cùng với ta chứ?”',[
     [branch[2],71,22,branch[3],false,{xp:32,good:1}],
     ['Tự quyết thay người ấy',39,32,'“Ừ, đúng điều ta muốn.” Người ấy nhích sang chừa cho ngươi nửa ghế. “Nhưng lần sau, ngồi xuống đây bàn với ta trước đã.”',true,{coin:50}]]];
   if(a.step===3)return ['Hai sợi tơ hồng','“Ta đã thử vẽ một mái nhà ở mỗi miền, đủ mười sáu mái. Lạ thật, vẽ đến đâu cũng chừa chỗ cho ngươi. Còn ngươi, có muốn ở cùng ta?”',[
     ['Trao lại '+tokens[id]+' · Kết đạo lữ',65,18,'Mỗi người giữ một đầu chỉ, cùng buộc tơ hồng quanh kỷ vật. Lời thề vừa dứt, hai bàn tay vẫn nắm chặt.',true],
     ['Xin thêm thời gian thấu hiểu',80,10,'“Ừ, ta cũng còn nhiều chuyện chưa kể. Hay mình đi bộ về, chọn đường xa một chút?”',false]]];
   return [question[0],question[1],[[question[2],68,12,question[3],false,question[4]],[question[5],64,12,question[6],false,question[7]]]]
 }
 function odds(a,k){
   const option=scene(a)[2][k];
   return Math.min(97,option[1]+Math.floor(a.trust/6)+Math.floor(luck()/2)+(a.prep?9:0))
 }
 function replyRewards(e){
   const effect={...e};
   if(effect.xp>0)effect.xp+=2*(s.insight27||0);
   if(effect.good>0&&has(46))effect.xp=(effect.xp||0)+8;
   if(effect.good>0&&has(27))effect.hp=(effect.hp||0)+16;
   return Object.entries(effect).map(([key,amount])=>{
     if(key==='xp')amount=Math.min(xpGain(amount),Stage27.need()-s.xp);
     if(key==='hp')amount=Math.min(amount,s.max-s.hp);
     if(key==='coin')amount=income(amount);
     return labels[key]+' +'+amount
   }).join(' · ')
 }
 function decide(a,k,calm=false){
   const [,question,options]=scene(a);
   const [title,,gain,text,hard,e]=options[k],die=calm?null:Ritual.test(odds(a,k),roll()),win=calm||die.win;
   const trust=a.trust;
   let body=calm?'':die.text+' ';
   a.ready=false;a.prep=0;state().next=s.age+(a.step===4?3:1);
   if(win){
     a.trust=Math.min(100,a.trust+(calm?10:gain));a.frays=0;
     if(a.step===1)a.branch=k+1;
     if(a.step===4)a.shared++;
     else if(a.step!==3||k===0){
       a.step++;
       if(a.step===4){a.since=s.age;state().next=s.age+3}
     }
     body+=text+' Tin cậy +'+(a.trust-trust)+' ('+trust+' → '+a.trust+').';
     if(e&&!calm){const change=apply(e);if(change)body+=' • '+change}
   }else if(hard||a.frays===2){
     const losses=[openings[a.id][4],'“Ta kể vì tưởng ngươi muốn nghe.” Thư ngươi gửi sau đó quay về, dấu sáp vẫn nguyên.','“Từ lúc nào mà chuyện của đôi ta, ta lại là kẻ biết sau cùng?”','Người ấy tháo nút chỉ, vuốt thẳng từng sợi. “Đường sau này, xin để ta đi một mình.”'];
     body+=finish(a,hard?losses[a.step]:'Đến lần thứ ba lỡ hẹn, chỗ ngồi quen đã có người khác.')
   }else{
     a.frays++;a.trust=Math.max(0,a.trust-12);
     body+='“Để hôm khác nhé. Lúc này ta sợ mình nói lời khó nghe.” Tin cậy giảm '+(trust-a.trust)+' ('+trust+' → '+a.trust+'). Hãy chờ lần gặp sau.'
   }
   a.note=body;
   HeartChat.write(a,question,title,Ritual.unpack(body).rest);
   if(!state().active)state().past[0].letters=a.letters;
   log(title,body);save();render();
   if(die)showCast(die.text);
 }
 function showCast(text){
   const verse=app.querySelector('.d-heart .verse32');
   if(!verse)return;
   verse.insertAdjacentHTML('beforebegin',Ritual.report(text,'Tình duyên'));
   const card=verse.previousElementSibling;
   setTimeout(()=>card.remove(),4000)
 }
 function go(id,i,tab,ask){
   if(!id.startsWith('fate'))return false;
   if(!Free.active()||tab!=='heart'||!alive()||s.battle||s.outcome16||s.victory18||dlg.open||Road.compulsory())return true;
   const f=state(),a=f.active;
   if(HeartHouse.go(id,i,f,ask))return true;
   if(id==='fateInbox'){inbox.add(f);render();return true}
   if(id==='fateChat'&&a?.id===i){inbox.delete(f);render();return true}
   if(id==='fateMeet'){
     const index=f.contacts?.findIndex(c=>c.person.id===i)??-1;
     if(index<0)return true;
     const reason=HeartHouse.blocked(f,f.contacts[index].person);
     if(reason){notify(reason);return true}
     const [{person,next}]=f.contacts.splice(index,1);
     if(a)f.contacts.push({person:a,next:f.next});
     f.active=person;f.next=next;inbox.delete(f);save();render();
     return true
   }
   if(!a)return true;
   if(a.step===4&&HeartAlly.action(a,name(a),id,i,ask))return true;
   if(id==='fateVisit'){HeartChat.visit(a,i,name(a),ask);return true}
   if(id==='fateCalm'&&a.ready&&sane(i,2)&&!(a.step===3&&s.sonMon?.partner)){
     if(a.step===3&&i===0){
       if(a.trust>=40)ask('Kết đạo lữ với '+name(a)+'?',f.house?'Người ấy đồng ý cùng lập ước. Đạt 60 tin cậy để về phủ.':'Hai người sẽ chung nhà. Từ 60 tin cậy có thể cùng lập hậu cung.','Kết đạo lữ',()=>{
         if(state().active===a&&a.ready&&a.step===3&&!s.sonMon?.partner)decide(a,i,true)
       })
     }else decide(a,i,true);
     return true
   }
   if(id==='fateReply'&&a.ready&&sane(i,2)){
     if(a.step===3&&s.sonMon?.partner){notify('Hãy hủy hẹn ước ở Sơn môn trước khi kết duyên.');return true}
     const [label,,,,hard]=scene(a)[2][i];
     if(hard||a.frays===2)ask(label+'?',odds(a,i)+'% thành công. '+Ritual.hint(odds(a,i))+'. Nếu thất bại, ngươi sẽ không thể gặp lại '+name(a)+' trong kiếp này.','Gieo duyên',()=>{if(state().active===a&&a.ready)decide(a,i)});
     else decide(a,i)
   }else if(id==='fatePart'){
     ask('Chia tay '+name(a)+'?','Nếu chia tay '+name(a)+', hai người sẽ vĩnh viễn mất liên lạc trong kiếp này.','Từ biệt',()=>{
       if(state().active!==a)return;
       const body=finish(a,'Hai người chắp tay. Lần này chẳng ai hỏi bao giờ gặp lại.');log('Đường ai nấy đi',body);save();render()
     })
   }else if(id==='fateGift'&&a.ready&&a.step>0&&!a.prep&&s.coin>=24){
     s.coin-=24;a.prep=1;log('Gói một món quà','Gửi '+name(a)+' một món quà · −24 linh thạch.');save();render()
   }else if(id==='fatePath'&&a.step===4&&sane(i,3)&&a.last!==s.age&&i!==a.path){
     a.path=i;a.last=s.age;log(paths[i],'Sau bữa cơm, ngươi bàn với '+name(a)+' rồi cùng thu xếp lại việc nhà cho nếp sống mới.');save();render()
   }
   return true
 }
 function letter(body,parted=false){
   const {rest}=Ritual.unpack(body);
   const verse=parted?'Ta vẫn quen nhích sang một bên mỗi khi ngồi xuống. Chỗ bên cạnh từ nay để gió sông ngồi.':
     rest.includes('Tin cậy giảm')?'Nước đã nguội. Giá lúc ấy ta chịu ngồi nghe thêm chừng một tuần trà.':
     rest.includes('buộc tơ hồng')?'Ta học được hai tiếng mới hôm nay. Qua bao nhiêu bến, giờ mới biết gọi một nơi là nhà mình.':
     'Chợt nhớ ra một chuyện rất buồn cười. Đành để dành, lần tới gặp nhau ta kể.';
   return '<div class="verse32">'+verse+'</div><div>'+esc(rest)+'</div>'
 }
 function nextMeeting(a,n,age){
   if(a.step===3&&s.sonMon?.partner)return '<div class="fateNext"><h3>Ngươi đã có hẹn ước ở Sơn môn</h3><p>Muốn kết duyên với '+n+', hãy vào Tông môn để hủy hẹn ước trước.</p>'+btn('tab-guild','Tông môn','hall','primary')+'</div>';
   if(!a.ready)return '<div class="fateNext"><h3>'+(a.step===4?'Chờ thư nhà':'Chờ gặp lại '+n)+'</h3><p>Từ '+age+' tuổi · '+chance(a)+'% cơ hội mỗi năm.</p>'+
     '<div class="fateActions">'+btn('tab-train','Tiếp tục tu hành','leaf','primary')+btn('tab-roam','Du ngoạn','','fateSecondary')+'</div></div>';
   const [title,line,opts]=scene(a);
   const replies=opts.map(([choice],i)=>{
     const locked=a.step===3&&i===0&&a.trust<40;
     return btn('fateCalm:'+i,esc(choice)+(locked?'<small>Cần 40 tin cậy</small>':''),'','calmReply',locked)
   }).join('');
   return `<h3>${title}</h3><p class="fateStory33">${line}</p>
     <section class="calmChoices"><small data-reading-frame>Trả lời trực tiếp · ${a.trust===100?'Tin cậy đã đạt tối đa.':'Chắc chắn tăng '+Math.min(10,100-a.trust)+' tin cậy.'}</small>${replies}</section>
     <div class="threadChoices">${opts.map(([choice,,trust,,hard,e],i)=>{
     const risk=hard||a.frays===2,probability=odds(a,i);
     return btn('fateReply:'+i,'<b>'+choice+'</b><strong>Gieo duyên · '+probability+'%</strong><small>'+Ritual.hint(probability)+'</small><small>Thành công · Tin cậy +'+Math.min(trust,100-a.trust)+(e?' · '+replyRewards(e):'')+'</small><small class="'+(risk?'risk':'')+'">'+(risk?'Thất bại sẽ đoạn duyên':'Thất bại · Tin cậy −'+Math.min(12,a.trust)+' và chờ gặp lại')+'</small>','','threadChoice')
   }).join('')}</div>`
 }
 function homePanel(a){
   const years=s.age-a.since,nextGift=s.age+giftInterval-(years%giftInterval);
   return `<article class="fateHome" data-reading-frame><h3>Nếp sống đạo lữ</h3>
     <p>Hai người đã cùng nhau trải qua ${years} năm và vượt qua ${a.shared} chuyện.</p>
     <ul>
       <li>Khi có ít nhất ${homeTrust} tin cậy, ngươi nhận thưởng mỗi năm theo nếp sống đã chọn. Ngươi cũng có thể mời đạo lữ giúp việc ở mục Ủy thác trong Tông môn.</li>
       <li>Từ ${giftTrust} tin cậy, đạo lữ tặng quà mỗi ${giftInterval} năm kể từ ngày kết duyên.${nextGift<Stats.life()?' Lần tới là khi ngươi '+nextGift+' tuổi.':''}</li>
     </ul>
     <small>${a.last===s.age?'Qua năm mới được đổi nếp sống tiếp.':'Có thể đổi nếp sống mỗi năm một lần.'}</small>
     <div class="fateHomePaths">${paths.map((v,i)=>
       '<button data-do="fatePath:'+i+'" aria-pressed="'+(a.path===i)+'" '+(a.last===s.age?'disabled':'')+'><b>'+v+'</b><small>Mỗi năm · '+gains(perks[i])+'</small><small>'+gifts[i][0]+' · '+gains(gifts[i][2])+'</small></button>'
     ).join('')}</div></article>`
 }
 const inbox=new WeakSet();
 function conversations(f){
   const people=[f.active,...(f.active?.step===4&&!f.house?[]:(f.contacts||[]).map(c=>c.person))].filter(Boolean);
   return '<section class="heartInbox"><h3>Trò chuyện · '+people.length+'</h3>'+people.map(a=>{
     const reason=a===f.active?'':HeartHouse.blocked(f,a);
     const last=reason||a.letters?.at(-1)?.[3]||a.note||travellers[a.id][4];
     return btn((a===f.active?'fateChat:':'fateMeet:')+a.id,portrait(a)+'<span><b>'+name(a)+'</b><small>'+esc(last)+'</small></span><em>'+(reason?'Chưa thể đổi':a.fallen!==undefined?'Hồi sinh':a.ready?'Hồi đáp':'Trò chuyện')+'</em>','','',!!reason)
   }).join('')+'</section>'
 }
 function waiting(f,contacts){
   const last=f.past[0],message=partings.get(last);
   const allMet=f.past.length+(f.contacts?.length||0)===travellers.length;
   const next=f.next>s.age?'Từ năm '+f.next+' tuổi':'Từ năm sau';
   const forecast=allMet?(contacts?'Ngươi đã gặp cả '+travellers.length+' người. Hãy chọn một người để trò chuyện.':'Cả '+travellers.length+' mối duyên đã khép lại. Hẹn gặp ở kiếp sau.'):
     next+', mỗi năm ngươi có '+chance(null)+'% cơ hội gặp người mới.';
   const rule=allMet?'':'<details class="fateGuide"><summary>Cách gặp người mới</summary><p class="threadHint">Bế quan, du ngoạn, làm nhiệm vụ hoặc đi đường để qua năm. Khí vận càng cao, cơ hội gặp gỡ càng lớn. Trước khi kết đạo lữ, ngươi vẫn có thể trò chuyện với những người đã gặp.</p></details>';
   const actions=contacts?'':btn('tab-train','Tiếp tục tu hành','leaf','primary')+btn('tab-roam','Du ngoạn','compass');
   if(last&&!message)return contacts+'<p>'+forecast+'</p>'+rule+(actions?'<div class="fateActions">'+actions+'</div>':'');
   if(message)partings.delete(last);
   return '<article class="fateEmpty"><div>'+icon('pair')+'<h2>'+(message?'Duyên cũ đã khép':'Duyên chưa tới')+'</h2>'+
     (message?letter(message,true):'')+'<b>'+forecast+'</b>'+rule+actions+'</div></article>'+contacts
 }
 function panel(){
   const f=state(),a=f.active;
   const back=a&&!inbox.has(f)?btn('fateInbox','Trò chuyện · '+(a.step===4&&!f.house?1:1+(f.contacts?.length||0)),'back','chatBack'):'';
   const head='<div class="threadHead"><h2>'+icon('pair')+' Tình duyên</h2><span>'+Road.at()+' · '+s.age+' tuổi · Khí vận '+Stats.values()[4]+'</span>'+back+'</div>'+HeartHouse.panel(f);
   const past=f.past.map(p=>'<div class="fatePast">'+portrait(p)+'<div><b>'+name(p)+'</b> · '+stages[p.step]+'<small>Chia tay khi ngươi '+p.age+' tuổi. Hai người sẽ không gặp lại.</small>'+HeartChat.history(p,name(p))+'</div></div>').join('');
   const history=past?'<details class="threadPast"><summary>Những người đã đi qua · '+f.past.length+'</summary>'+past+'</details>':'';
   if(a&&inbox.has(f))return head+conversations(f)+history;
   if(!a)return head+waiting(f,f.contacts?.length?conversations(f):'')+history;
   const n=name(a),t=travellers[a.id],partner=a.step===4;
   const info=`<div class="fateHero">${portrait(a)}<div><small>${stages[a.step]} · ${match()} · ${t[1]}</small><h2>${n}</h2>
    <span>${t[3]+s.age-a.year} tuổi · Gặp tại ${Free.sites[a.site][0]} năm ${a.year} tuổi</span></div>
    <div class="threadMeter"><span>Tin cậy · ${a.trust}/100</span><progress max="100" value="${a.trust}"></progress></div></div>
    <div class="fateStages">${stages.map((v,i)=>'<span class="'+(i<=a.step?'lit':'')+'"'+(i===a.step?' aria-current="step"':'')+'>'+v+'</span>').join('')}</div>`;
   const prep=a.step>0&&a.ready?'<div class="threadTools" data-reading-frame>'+btn('fateGift',a.prep?'Đã gửi quà':'Gửi quà · 24 linh thạch','shard','',!!a.prep||s.coin<24)+'<small>Mỗi lần gặp, có thể gửi một món quà để tăng 9 điểm phần trăm cơ hội gieo duyên thành công, tối đa 97%.</small></div>':'';
   const warning=a.frays===2?'Thất bại thêm một lần sẽ đoạn duyên.':
     a.frays?'Đã thất bại 1/3 lần. Nếu thất bại thêm hai lần liên tiếp, hai người sẽ đoạn duyên.':'Ba lần thất bại liên tiếp sẽ đoạn duyên.';
   const sent=a.letters?.at(-1);
   const reply=sent&&sent[3]===Ritual.unpack(a.note).rest?'<p class="sent">'+esc(sent[2])+'</p>':'';
   const note=a.note?'<div class="heartReply" data-reading-frame>'+reply+'<div class="threadNote">'+letter(a.note)+'</div></div>':'';
   const farewell='<footer class="fateFarewell" data-reading-frame><details><summary>Khép lại mối duyên</summary>'+
     '<p>Sẽ không thể gặp lại '+n+' trong kiếp này.</p>'+btn('fatePart',partner?'Chia tay đạo lữ':'Từ biệt','back','fateSecondary')+'</details></footer>';
   const letters=HeartChat.history(a,n);
   if(a.fallen!==undefined)return head+info+'<div class="threadBody">'+HeartAlly.panel(a,n)+'</div>'+letters;
   return head+info+letters+'<div class="threadBody"><article>'+nextMeeting(a,n,Math.max(s.age+1,f.next))+prep+
    '<small class="fateRisk'+(a.frays===2?' urgent':'')+'" data-reading-frame>'+warning+'</small>'+note+HeartChat.invitation(a)+'</article>'+
    (partner?HeartAlly.panel(a,n)+homePanel(a):'')+'</div>'+history+farewell
 }
 function ally(){
   const a=s.fate?.active;
   if(a?.step!==4||a.trust<homeTrust||a.fallen!==undefined)return null;
   return {name:name(a),discipline:a.id<8?[0,1,1,1,2,2,2,0][a.id]:HeartRoster.people[a.id-8].discipline}
 }
 function assist(win){
   const a=s.fate.active,prev=a.trust;
   a.trust=Math.min(100,a.trust+(win?5:-8));
   return ' '+name(a)+' cùng làm nhiệm vụ · Tin cậy '+(win?'+':'')+(a.trust-prev)+'.'
 }
 function ending(){
   const a=s.fate?.active;
   if(!a||a.step!==4)return '';
   if(a.fallen!==undefined)return '<p>Hồn đăng của '+name(a)+' vẫn sáng bên cửa sổ.</p>';
   return '<div class="chapterSeal">'+icon('pair')+'<div><b>'+name(a)+' · '+(s.age-a.since)+' năm kết duyên</b><p>'+tales[a.id][a.branch+1][3]+' Năm tháng đã làm sờn cả lớp vải bọc ngoài. Riêng kỷ vật buổi đầu, '+tokens[a.id]+', hai người vẫn thay nhau gìn giữ.</p></div></div>'
 }
 return {annual,valid,panel,go,ending,notice,otherNotice,ally,assist,name,portrait,match}
})();

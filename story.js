function story(s,m){
 const options=[];
 const c=(t,e,r,lock='',set={})=>options.push({t,e,r,lock,set});
 const page=(title,body,land)=>({title,body,land,options});
 const o=origins[s.origin];
 switch(s.age){
 case 16:
 c('Nắm lấy bàn tay dưới nước',{mien:2,good:1,hp:-8},'Ngươi móc chân vào ghế ngang, kéo nàng lên. Nàng ho sặc sụa, nhả ra một sợi chỉ đỏ. “Suýt nuốt mất đường về.” Nàng buộc một đầu vào tay ngươi. “Ta tên Miên. Nhắc lại ta nghe.” Qua hết bãi lau nàng hỏi lần nữa. Lần này, nghe ngươi đáp, nàng mới buông tay.','',{red:true});
 c('Giữ lấy nửa tấm bản đồ',{kha:2,xp:20},'Mép giấy cứa đứt tay ngươi. Trên bờ, một chàng trai vồ lấy tờ giấy, áp ngón tay dính máu của ngươi vào chỗ trống. “Cứ đánh dấu đã. Ta là Kha, ta vẽ tờ này.” Hắn đợi vết son se lại mới nhấc tay ngươi lên. “Nhà ta ở ngay đây.”','',{map:true});
 c('Gọi đúng tên làng từ kiếp trước',{shard:1,mien:1,kha:1},'“Làng Dâu!” Dưới đáy đò có tiếng gõ đáp, hai tiếng liền, một tiếng thưa. Ngươi gõ lại như hồi nhỏ gọi mẹ mở cửa. Một mảnh đồng nảy lên giữa hai đầu gối. Chữ Nhớ trên đó in hằn vào da thịt đến tận sáng.',m.lives?'':'Cần trải qua một kiếp',{remember:true});
 return page('Tiếng chuông dưới nước','Mẹ dặn mua hai chiếc bánh, về đến bến gõ mạn đò ba tiếng, bà sẽ ra đón. Ngươi gõ đến đau tay. Bên kia chỉ có lau. “Cậu mua vé sang đâu nhỉ?” Ông lái lật tấm vé trắng trơn. Bỗng chuông đổ dưới chân. Qua kẽ ván, ngươi thấy đèn bếp nhà mình sáng dưới ba sải nước. Một bàn tay trồi lên sát mạn đò. Nửa tấm bản đồ đang trôi về phía ngược lại.',0);
 case 18:
 if(SonMon.active()||s.order20?.rank||s.sect===1||s.sect===2){
 c('Cùng Kha chép kinh',{mind:2,kha:1},'“Để trống đi.” Kha chặn bút ngươi ở chỗ giấy thủng. “Đoán sai một chữ, mai họ đi tìm cha ở nhầm làng đấy.” Đến canh ba, một ông lão mang gia phả tới. Hai người chép được trọn trang kinh đầu tiên.');
   c('Giúp Miên treo đèn',{coin:30,mien:1},'Miên đứng dưới giữ thang. “Thấp xuống chút nữa. Người ta ngồi trong đò, đâu có bay trên trời như các vị.” Ngươi hạ từng ngọn đèn. Từ ngoài khúc quanh đã thấy cả lối vào bến.');
   c('Tu luyện một mình',{atk:4},'Đêm đầu dưới tùng, tiếng quả khô rơi cũng khiến ngươi rút kiếm. Sang đêm thứ bảy, ngươi đón được quả tùng trên sống kiếm mà hơi thở vẫn đều.');
   return page('Hai lá thư mời','Nghe tin ngươi đã nhập môn ở '+(SonMon.active()?s.sonMon.name:s.order20?.rank?Orders.ownerName():sects[s.sect])+', Kha gạch hai chữ “bái sư”, viết đè lên chữ “cứu”. Miên gửi kèm một đoạn bấc ướt. Cả hai đều cần thêm một đôi tay trước tối.',1)
 }
 c('Dự thi Thính Vân',{mind:2,kha:1},'“Chỗ này có nắng, mực chóng khô.” Kha gom sách nhường nửa bàn. Phép đọc kinh hắn dạy giúp ngươi lĩnh hội nhanh hơn khi bế quan.',Admission.lock(0),{sect:1});options.at(-1).sub=Admission.info(0);
 c('Dự thi Hội Đèn Sông',{coin:30,mien:1},'“Nhìn vạch rêu ấy, đừng nghe chủ thuyền mặc cả.” Nhờ Miên dạy xem con nước, mỗi lần làm việc ngươi kiếm thêm 15 linh thạch.',Admission.lock(1),{sect:2});options.at(-1).sub=Admission.info(1);
 c('Một mình làm tán tu',{atk:4},'Ngươi lấy hai phong thư lót đôi giày mỏng, ngủ dưới tùng, học đạo trên đường. Mỗi chuyến du ngoạn cho thêm 8 tu vi.','',{sect:3});
 return page('Hai lá thư mời','Kha gửi một tấm đồ vẽ Thiên Trì. Sát hình quả chuông, hắn chép tên ba làng bằng ba thứ mực. Cả ba đều phai. Thư Miên vỏn vẹn một dòng. “Đêm qua chuông lại ngân, ông lái đò quên mất tên con.” Người mang thư chìa tay xin tiền đường, ngập ngừng hỏi đây là bến nào.',1);
 case 21:
 c(s.red?'Cùng Miên lặn theo chỉ đỏ':'Cùng Miên lặn tìm mảnh chuông',{shard:1,mien:1,good:1},'Mỗi lần Miên giật chỉ, ngươi lại lần xuống thêm một khuỷu tay. Mảnh chuông cài trong tóc một pho tượng mang mặt ngươi. Nó đang úp bát lên tai một đứa bé. Ngươi vừa gỡ mảnh đồng ra, trong bát bật lên một tiếng khóc. Miên kéo cả hai lên, môi tím ngắt. “Ở dưới ấy vẫn còn người.”',s.red||s.mien>=2?'':'Cần chỉ đỏ hoặc tình nghĩa với Miên ≥ 2');
 c('Tính hướng nước theo bản đồ',{shard:1,kha:1,mind:1},'Kha lật trái bản đồ, soi qua nắng. “Ta vẽ đúng. Chỉ có điều lúc vẽ ta ở dưới kia.” Kha đọc độ sâu từng chỗ để ngươi dò đường lặn xuống. Đến khi ngươi ngoi lên giơ mảnh chuông, hắn vẫn đếm, hai tay xoắn sợi dây cứu sinh đến bật máu.',s.map||s.kha>=2?'':'Cần bản đồ hoặc tình nghĩa với Kha ≥ 2');
 c('Dùng thân mình chặn nước',{shard:1,hp:-22},'Ngươi lấy lưng lấp khe đá, thò tay vét bùn. Lúc rút được mảnh chuông ra, trên đồng có hai hàng răng sữa cắn sâu. Kẻ ngậm nó hẳn đã cố hết sức để khỏi kêu.');
 c('Bán tin cho người đi tìm cổ vật',{coin:85,good:-1},'Ngươi chỉ chỗ nước xoáy. Bọn tìm cổ vật thả móc sắt xuống, kéo lên cả một khung cửa. Lúc chia tiền, có tiếng gõ xin vào từ mặt dưới tấm ván.');
 return page('Nước rút khỏi lòng sông','Chưa kịp uống hết chén trà, nước sông đã cạn. Hàng trăm tượng đá ngồi bịt tai, mặt cùng hướng về Thiên Trì. Giữa chúng, một mảnh chuông đánh vào đá theo nhịp gọi cửa nhà ngươi. Trên thượng nguồn đã dựng lên một bức tường nước.',0);
 case 24:
 c('Nhổ gai khỏi chân Bạch Lộc',{hp:-14,good:2},'Gai vừa ra, Bạch Lộc ngoạm luôn khăn của ngươi. Nó khập khiễng tha khăn về lót ổ trứng ven hồ, rồi nhích sang một bên, chừa chỗ cho ngươi ngồi canh.','',{deerEgg:true});
 c('Theo dấu chân đến động đá',{xp:55,atk:2},'Dấu móng biến mất sau thác. Trong động, đá mòn thành từng hõm vừa bàn chân. Ngươi tập bước hết một vòng mà không làm mặt nước trong hõm động đậy. Ngoài cửa động, tuyết đã tan.');
 c('Hỏi linh thú về đời trước',{mind:3,mien:2},'“Kiếp trước ta làm gì ở đây?” Bạch Lộc quỳ hai chân trước. Trên gai đồng hiện bóng một người cũng quỳ như thế, dâng khuôn chuông cho thợ đúc. Miên túm lấy tay áo ngươi. “Đừng nhìn mặt. Nhìn cách người ấy gõ cửa đi.”',s.pack?.worn[5]===28?'':'Trang bị Bạch Lộc để đồng hành');
 return page('Con hươu có sừng trăng','Ánh trăng mắc trên hai nhánh sừng. Bạch Lộc bước ra khỏi hồ, máu rỏ thành một đường chỉ mảnh. Nó chìa chân trước rồi rụt lại khi nghe tiếng đồng trong túi ngươi. Trên chiếc gai cắm giữa hai móng có khắc tên Làng Dâu.',2);
 case 25:
 c(o[3],{hp:-10,good:2,shard:1},o[4]+' Trên cột nhà, vạch đo chiều cao của ngươi dừng ở tuổi mười sáu. Ngươi đứng tựa thử, nghe trong '+o[1].toLowerCase()+' bật một tiếng khẽ. Một mảnh chuông rơi đúng vào chỗ ngày xưa mẹ kê ghế cho ngươi trèo.','',{home:true});
 c('Đổi kỷ vật lấy bí pháp',{xp:75,coin:25,good:-1},'Ông khách cân kỷ vật hai lần. Lần sau ông bảo ngươi quay lưng đi. “Đấy, nhẹ hẳn. Cầm bí pháp rồi đi thẳng nhé.” Ngươi đi được bảy bước thì nghe tiếng cửa nhà khép lại.');
 return page(Birth.originName(s)+' • Cố hương',o[1]+' vừa nóng lên. Từ ngõ cũ, một mùi khói quen quấn lấy chân ngươi. '+o[2],0);
 case 27:{
 const [title,body,act,out]=trials[s.path];
 c(act,{good:1,hp:-12,xp:35},out+' Trên tay ngươi nổi lên ấn Hộ Sinh. Khi cự thần giáng đòn, ấn sẽ đỡ cho ngươi một phần sức nặng.','',{ward:true});
 c('Giữ sức mạnh cho bản thân',{atk:5,good:-1,xp:56},'Ngươi khép tay giữ trọn luồng khí. Bên kia cổng có tiếng tim đập rộn lên. Ngươi nín thở thử. Nó cũng ngừng.','',{greed:true});
 c('Nhờ Bạch Lộc dẫn đường',{mind:2,good:1,hp:35},'Bạch Lộc ngoái lại đếm người rồi mới vượt khe cuối. Từ nay, sau mỗi lượt địch, nó có thể hồi sinh lực cho ngươi.',s.pack.worn[5]===28?'':'Cần mang Bạch Lộc theo',{bond:true});
 return page(title,body,1);
 }
 case 28:
 c('Đọc cho Miên nghe đoạn ký ức cuối',{mien:2,good:1},'“Người cầm dùi, Miên.” Nàng bắt ngươi đọc lại. “Ta cứ tưởng tiếng họ gọi là tiếng nước. Đến hồi thứ ba ta nghe rõ cả tên mình. Ta vẫn đánh.” Ngươi đỡ ngọn đèn sắp tuột khỏi tay nàng. “Lần tới, ta hứa, tay này chỉ phải cầm chèo thôi.”','',{vow:true});
 c('Cùng Kha công bố sổ làng',{kha:2,mind:1},'“Ai biết chữ ngồi bên trái. Ai nhớ đường, sang phải.” Kha kê bàn giữa chợ. Người đầu tiên bước ra là bà bán bánh. Bà sửa tên một xóm, rồi đọc vanh vách tên mười sáu nóc nhà. Đến tối cả chợ ngồi chép sổ, còn Kha phải đi mua thêm mực.','',{book:true});
 c('Giấu tờ cuối, luyện cấm thuật',{atk:8,good:-3,xp:40},'Ngươi giấu trang có chú sai khiến chuông vào tay áo. Thử niệm một lần, ngươi gọi được tiếng đồng từ tận Thiên Trì. Đến câu thứ hai, ngươi quên mất mắt mẹ màu gì.','',{curse:true});
 return page('Người ký giao ước','Trong kho kinh có một quyển sổ dày bằng bề ngang chiếc quan tài. Mỗi trang là một làng bị xóa để đổi lấy một ngày Làng Dâu thoát lũ. Cuối lời cầu xin là chữ ký của ngươi, nét móc ngược mà mẹ sửa mãi chẳng được. Miên ghé đèn sát giấy. “Còn người cầm dùi? Đọc tên đi.”'+(s.home?' Kỷ vật cũ rung lên khi ngươi lật trang.':''),1);
 case 31:
 c('Cùng đồng môn vá đê',{shard:1,kha:1,good:1},'Kha xé những trang kinh vừa chép nhét vào khe đê. “Chữ ta còn thuộc lòng. Giữ lấy con đê!” Ngươi cùng đồng môn ghì phên tre cho đến khi dòng xiết đổi hướng. Giữa những trang giấy nát, một mảnh chuông mắc lại.',s.sect===1||s.kha>=4?'':'Cần Thính Vân hoặc tình nghĩa với Kha ≥ 4');
 c('Dẫn đoàn thuyền cứu dân',{shard:1,mien:1,good:1},'“Thuyền sau đón người trên mái. Ta vào cửa sổ!” Miên hô. Ngươi phá song, kéo một bà lão ra. Bà cứ nắm chặt tay ngươi. Tới bờ bà mới chịu mở tay, trao mảnh đồng bà dùng gõ cầu cứu.',s.sect===2||s.mien>=4?'':'Cần hội Đèn Sông hoặc tình nghĩa với Miên ≥ 4');
 c('Tự mở đường qua lũ',{shard:1,hp:-22,xp:28},'Ngươi ghì kiếm ngang dòng lũ. Nước rẽ vừa đủ cho một hàng người lách qua. Người đi cuối dúi vào tay ngươi mảnh đồng vừa nhặt dưới chân rồi kéo ngươi chạy trước khi kiếm bật gốc.');
 c('Rút lên núi trước',{hp:35,pill:2},'Ngươi đưa những ai còn đi nổi lên dốc. Trên núi khô ráo, thuốc men đủ cả. Đến lúc đếm người, đứa bé cứ chạy xuống đầu dốc mỗi khi nghe một cành cây gõ vào đá.');
 return page('Ngày nước dâng','Nước tràn vào bếp giữa lúc nồi cơm còn sôi. Từng mái nhà bị giữ ngoài năm tháng bỗng hiện đủ, ngay giữa đường lũ. “Bà cháu còn trong ấy!” Một đứa bé chỉ ô cửa sổ lóe ánh đồng. Hai tiếng gấp, một tiếng thưa. Lần này ngươi biết chắc có người đang gõ.',0);
 case 34:
 c('Nhận lỗi thay người đánh chuông',{good:2,hp:-15,mien:1},'“Ta xin đúc chuông. Cứ ghi tên ta trước.” Bóng cúi xuống viết. Ngươi nhớ ra mẹ đã cầm tay mình tập viết chữ đầu tiên thế nào. Cũng bắt đầu bằng một nét móc ngược.');
 c('Vạch ra sơ hở để phá ảo cảnh',{xp:70,kha:1},'“Muốn ta tin ngươi đã đứng đây hôm ấy, chỉ bóng ngươi cho ta xem.” Nó nhìn xuống. Mặt hồ rách dọc theo đường đóng gáy, lời buộc tội tan thành giấy vụn.',Stats.values()[3]>=10?'':'Cần 10 ngộ tính');
 c('Nuốt lấy cái bóng',{atk:7,good:-3,max:12,hp:12},'Ngươi nuốt bóng vào bụng. “Ta vô tội”, ngươi thử nói. Một giọng giống hệt ngươi đọc rành rọt tên từng làng đã mất.','',{curse:true});
 return page('Phiên tòa trên mặt hồ','Trên mặt hồ, mỗi người ôm một món còn vớt được sau lũ. Bóng ngươi đứng lên thay quan xử án. “Nếu bên này là nhà mẹ ngươi, bên kia là nhà mẹ họ, ngươi cho nước chảy về đâu?” Một bà lão đặt cái rá thủng xuống. “Hỏi nó cho kỹ. Lần trước ai cho nó chọn thay ta?”',2);
 case 37:
 c('Ngồi ăn bữa cơm với Miên',{mien:2,hp:55},s.vow?'“Đưa tay đây. Ta đo xem cán chèo phải vót to chừng nào.” Miên lấy chỉ đỏ đo. Nàng còn nhớ lời hứa.':'Miên lấy đũa vẽ xóm cũ lên mâm. “Đây là bếp bà ngoại. Còn đây là chỗ ta thường ngồi đợi ngươi bị mắng xong.”');
 c('Gác đêm với Kha',{kha:2,atk:3,hp:35},s.book?'Kha giơ bản sổ thứ một vạn. “Chữ cuối hơi xiêu. Thằng bé mới sáu tuổi, nhất quyết tự ghi tên mình.”':'“Thiếu một đường.” Kha chấm mực vẽ từ cổng trời về bến. Lần đầu tiên ngươi thấy hắn vẽ đường mà chẳng cần đo.');
 c('Một mình chuẩn bị độ kiếp',{xp:90,pill:2},'Ngươi chia đan dược thành từng gói nhỏ để lỡ một tay bị thương vẫn mở được. Gói cuối cùng bọc bằng lá sen, có cả một miếng cơm cháy.');
 return page('Bữa cơm cuối mùa lũ','“Ai cạo cháy mà thủng cả nồi thế?” Miên lật đáy nồi lên. Kha cúi gằm. Ngươi bật cười, sặc cả canh. Trên vách bếp vừa hiện lại, ba cái bóng chụm đầu như thuở nhỏ. Còn hai năm nữa cổng trời mở. Ăn xong, chẳng ai chịu đứng lên rửa bát.',0);
 case 39:
 c('Đón thiên kiếp',{},'Ngươi gõ chuôi kiếm vào khung cổng. Cự thần đáp bằng một tiếng sét.');
 c('Dẫn dân chạy dọc bờ sông',{},'');
 options[0].battle=true;options[1].end=1;
 return page('Người canh cổng','Cự thần cúi xuống. Mưa bay ngược vào lỗ thủng giữa ngực nó. “Ai đã ký thì bước ra.” Sau lưng ngươi, Kha căng dây dọc bờ sông. “Lối này mỗi lần qua được một nhà. Ngươi ở lại giúp ta thì kịp.” Trên cổng, giao ước đã hé ra một góc. Chỉ hạ được người canh, ngươi mới chạm tới nó.'+(s.ward?' Ấn Hộ Sinh sáng lên. Mỗi đòn của cự thần sẽ yếu đi.':s.greed?' Ngươi nhận ra nhịp tim lạ từng nghe năm hai mươi bảy tuổi. Đó là tim của chính mình.':''),3);
 case 40:{
 const end=(t,n,l='')=>options.push({t,e:{},r:'',lock:l,end:n});
 end('Gọi cả làng cùng lên tiếng',7,m.lives&&s.shard>=3&&s.good>=5&&s.level>=4?'':'Cần từng sống qua một kiếp, có 3 mảnh chuông, 5 công đức và đạt '+Birth.realm(s.path,4));
 end('Giữ lời hứa với Miên',4,s.vow&&s.mien>=5?'':'Cần từng hứa với Miên và có ít nhất 5 điểm tình nghĩa với nàng');
 end('Cùng Kha truyền lại sổ làng',5,s.book&&s.kha>=5?'':'Cần công bố sổ làng và có ít nhất 5 điểm tình nghĩa với Kha');
 end('Đoạt chuông, lập thiên luật',6,s.curse&&s.good<=0?'':'Cần công đức từ 0 trở xuống. Trước đó phải từng luyện cấm thuật hoặc nuốt cái bóng.');
 end('Bước qua cổng một mình',2,s.level>=5?'':'Cần '+Birth.realm(s.path,5));
 end('Đổi tên mình lấy tên làng',3);
 return page('Một nét mực cuối','Trên án có một cây bút đủ mực cho đúng một nét. Qua tờ giao ước mỏng tang, mẹ đang phơi áo. “Đứng đực ra đấy làm gì, đem rổ ra đây con.” Đã bao năm ngươi luyện cho lòng mình yên trước sấm sét. Chỉ một câu ấy thôi, đầu bút đã run. Dưới chân trời, cả làng đợi ngươi đặt bút.',3);
 }
 }
 return null;
}

function story(s,m){
 const options=[];
 const c=(t,e,r,lock='',set={})=>options.push({t,e,r,lock,set});
 const page=(title,body,land)=>({title,body,land,options});
 const o=origins[s.origin];
 switch(s.age){
 case 16:
 c('Nắm lấy bàn tay dưới nước',{mien:2,good:1,hp:-8},'Ngươi nằm rạp trên ván đò, ghì cổ tay cô gái đến khi vai đau buốt. Nàng bật khỏi mặt nước cùng tiếng ho rách phổi, trong tay vẫn nắm một đoạn chỉ đỏ. “Miên. Đừng quên tên ta.” Ngươi chưa kịp hỏi quê quán, nàng đã buộc sợi chỉ vào tay ngươi. Nút thắt còn ấm, còn phía sau nàng, những mái nhà dưới nước vừa tắt hết đèn.','',{red:true});
 c('Giữ lấy nửa tấm bản đồ',{kha:2,xp:20},'Ngươi kẹp được mép giấy trước khi dòng xoáy xé nát nó. Một thanh niên chạy trượt xuống bến, đầu gối đập vào cọc gỗ mà không buồn kêu. Kha, người vẽ bản đồ, giằng tờ giấy ướt rồi sững lại trước khoảng trắng. “Hôm qua ta còn ăn cơm bên đó.” Hắn chỉ vào vệt mực nhòe. Ngươi nhìn thấy trên ngón tay hắn một hạt cơm đã khô.','',{map:true});
 c('Gọi đúng tên làng từ kiếp trước',{shard:1,mien:1,kha:1},'“Làng Dâu!” Ngươi gọi đến khản giọng, cái tên tưởng đã mất bỗng vang dội giữa lòng sông. Mặt nước cuộn lên, hất chiếc đò nghiêng về phía bờ. Một mảnh đồng trồi khỏi xoáy, lạnh buốt trong tay ngươi; trên đó chỉ có một chữ Nhớ. Từ dưới sâu, tiếng chuông ngân thêm lần nữa, như có người vừa nghe thấy lời gọi.',m.lives?'':'Cần trải qua một kiếp',{remember:true});
 return page('Tiếng chuông dưới nước','Đêm rằm năm mười sáu tuổi, ngươi trở về bến cũ, tay còn giữ gói bánh mua cho mẹ. Bên kia sông chỉ có lau trắng lay trong sương. “Ở đó làm gì có làng”, người lái đò gắt, nhưng bàn tay ông run trên mái chèo. Một tiếng chuông vọng dưới thuyền. Ngươi quỳ xuống đúng lúc một bàn tay và nửa tấm bản đồ trồi lên. Dòng xoáy đang kéo cả hai xa dần.',0);
 case 18:
 if(s.order20?.rank||s.sect===1||s.sect===2){
 c('Cùng Kha chép kinh',{mind:2,kha:1},'Kha trải những trang kinh bị nước làm nhòe lên bàn, dùng đá chặn bốn góc giấy. Ngươi dò từng nét còn sót, hắn đọc lại câu chữ từ trí nhớ. Đến khuya, hai người đã chép kín một quyển mới. Kha khẽ gõ lên dòng cuối: “Còn chữ, còn người nhớ.”');
   c('Giúp Miên treo đèn',{coin:30,mien:1},'Miên đưa ngươi chiếc thang tre và một hộp bấc. Hai người đi dọc bờ sông, thay dầu cho những ngọn đèn đã cạn, rồi buộc thêm đèn mới trước cửa từng nhà. Ánh sáng nối thành một dải vàng trên mặt nước tối. Miên nhìn theo, bảo rằng người đi xa vẫn có thể tìm được đường về.');
   c('Tu luyện một mình',{atk:4},'Ngươi dựng lều dưới gốc tùng, đặt kiếm ngang đầu gối và bắt đầu vận khí. Gió núi luồn qua vạt áo, tiếng cành khô va nhau nghe như nhịp chân đối thủ. Ngươi luyện từ hoàng hôn đến khi trời sáng, mũi kiếm dần vững hơn. Khi thu kiếm, trên nền đất đã in kín dấu chân vòng quanh lều.');
   return page('Hai lá thư mời','Ngươi đã có tên ở '+(s.order20?.rank?Orders.ownerName():sects[s.sect])+'. Hai lá thư năm nay chỉ mời ngươi giúp việc, không cần đổi phái.',1)
 }
 c('Dự thi Thính Vân',{mind:2,kha:1},'Kha chia cho ngươi nửa bàn học cạnh cửa sổ. Từ nay ngươi dễ lĩnh hội hơn khi bế quan.',Admission.lock(0),{sect:1});options.at(-1).sub=Admission.info(0);
 c('Dự thi Hội Đèn Sông',{coin:30,mien:1},'Miên dạy ngươi đọc dấu nước. Từ nay làm việc được thêm 15 linh thạch.',Admission.lock(1),{sect:2});options.at(-1).sub=Admission.info(1);
 c('Một mình làm tán tu',{atk:4},'Ngươi dựng lều bên gốc tùng. Từ nay du ngoạn được thêm 8 tu vi.','',{sect:3});
 return page('Hai lá thư mời','Hai lá thư đến giữa buổi ngươi đang hong áo bên bếp. Lá của Kha dính bụi mực, lá của Miên còn mùi dầu đèn. Cả hai nhắc quả chuông đồng trên đỉnh Thiên Trì. Mỗi lần chuông ngân, một địa danh phai khỏi bản đồ. “Nếu không ai nhớ, họ còn sống chứ?” Ngươi đọc câu hỏi ấy hồi lâu. Ngoài cửa, người đưa thư đã quên tên bến vừa đi qua.',1);
 case 21:
 c(s.red?'Cùng Miên lặn theo chỉ đỏ':'Cùng Miên lặn tìm mảnh chuông',{shard:1,mien:1,good:1},'Miên siết tay ngươi trước lúc cả hai chìm xuống. Sợi chỉ kéo căng qua đám rong, dẫn tới một pho tượng quỳ dưới nền nhà cũ. Ngươi gỡ mảnh chuông khỏi búi tóc nó, rồi khựng lại khi bùn bong khỏi gương mặt. Đó là mặt ngươi, cả vết sẹo nhỏ bên cằm. Miên kéo áo giục lên, nhưng ngươi còn ngoái nhìn bàn tay tượng đang che một chiếc bát vỡ.',s.red||s.mien>=2?'':'Cần chỉ đỏ hoặc tình nghĩa với Miên ≥ 2');
 c('Tính hướng nước theo bản đồ',{shard:1,kha:1,mind:1},'Kha trải bản đồ trên lưng đá, lấy vạt áo chặn mép giấy khỏi gió. Ngươi nhìn những đường nước chạy ngược rồi thấy hắn xoay tờ giấy lại. “Bản đồ này vẽ từ dưới lòng sông.” Hai người buộc dây vào nhau, lần xuống nơi hai dòng nước giao nhau. Khi ngươi chạm được mảnh chuông, Kha vẫn đứng trên bờ đọc tên từng khúc sông, giọng khản đi vì sợ mất dấu ngươi.',s.map||s.kha>=2?'':'Cần bản đồ hoặc tình nghĩa với Kha ≥ 2');
 c('Dùng thân mình chặn nước',{shard:1,hp:-22},'Ngươi vớt được mảnh chuông đầu nguồn. Trên mặt đồng có dấu răng của một đứa trẻ.');
 c('Bán tin cho người đi tìm cổ vật',{coin:85,good:-1},'Đoàn thuyền chở báu vật rời bến. Một đôi mắt lặng lẽ nhìn ngươi từ dưới làn nước đục.');
 return page('Nước rút khỏi lòng sông','Nước rút lúc bình minh, để lại rừng tượng đá bịt tai giữa lòng sông. Ngươi bước xuống bùn, nhận ra một pho tượng vẫn còn đọng nước mắt ở khóe mắt rêu phong. Mảnh chuông thứ nhất lóe lên rồi bị cuốn về phía xoáy. “Đừng nghe tiếng gọi dưới đó!” Miên hét từ bờ. Kha đang giơ bản đồ bên kia, chân trượt trên đá. Ngươi phải chọn đường trước khi nước quay lại.',0);
 case 24:
 c('Nhổ gai khỏi chân Bạch Lộc',{hp:-14,good:2},'Ngươi giữ lấy chân trước đang run, dùng khăn quấn quanh vết thương rồi rút chiếc gai đồng ra. Bạch Lộc giật mình, nhưng không hất ngươi đi. Nó cúi đầu chạm nhẹ vào vai ngươi, sau đó bước theo bên cạnh. Trong trận, linh thú sẽ hồi 5 máu sau mỗi đòn địch.','',{pet:true});
 c('Theo dấu chân đến động đá',{xp:55,atk:2},'Ngươi lần theo những dấu móng qua rừng thông, đến một động đá khuất sau thác. Các vết in trên nền xếp thành từng thế tiến lùi, như có ai kiên nhẫn tập đi tập lại một bài quyền. Suốt mùa đông, ngươi đứng trên nền đá lạnh, bắt chước bộ pháp ấy cho đến khi bước chân không còn trượt.');
 c('Hỏi linh thú về đời trước',{mind:3,mien:2},'Ngươi hỏi Bạch Lộc có nhớ mình từ một đời xa xưa không. Nó gõ móng xuống đất ba nhịp, chậm rãi như tiếng chuông cũ. Miên nhìn vết khắc trên chiếc gai rồi tái mặt: chính ngươi từng quỳ xin người ta đúc chuông để che chở Làng Dâu. Ngươi không nhớ lời khẩn cầu ấy, nhưng lòng bàn tay bỗng nhói lên.',s.pet?'':'Cần Bạch Lộc đồng hành');
 return page('Con hươu có sừng trăng','Mặt hồ tách ra dưới một vầng sừng sáng như trăng non. Bạch Lộc khập khiễng lên bờ, mỗi bước để lại một vệt máu nhạt trong cỏ. Ngươi vừa đến gần, nó đã hạ sừng che chân trước. Chiếc gai đồng cắm sâu đến tận xương, trên thân khắc hai chữ “Làng Dâu”. “Ta từng gặp ngươi sao?” Ngươi đưa tay ra. Linh thú không lùi nữa, chỉ nhìn gói kỷ vật bên hông ngươi.',2);
 case 25:
 c(o[3],{hp:-10,good:2,shard:1},o[4]+' Ngươi nán lại giữa căn nhà đã lâu không người ở, lần tay qua những vết xước quen trên khung cửa. Trong '+o[1].toLowerCase()+' lộ ra một mảnh chuông. Đồng lạnh nằm gọn trong tay, còn bụi gỗ bám trên áo ngươi mang theo mùi khói bếp của một thời xa khuất.','',{home:true});
 c('Đổi kỷ vật lấy bí pháp',{xp:75,coin:25,good:-1},'Người mua cân kỷ vật bằng một chiếc cân nhỏ. “Nặng quá”, ông bảo, “trong này còn cả một đời người.”');
 return page(o[0]+' • Cố hương','Kỷ vật cũ bỗng ấm lên trong tay. '+o[2],0);
 case 27:{
 const [title,body,act,out]=trials[s.path];
 c(act,{good:1,hp:-12,xp:35},out+' Ngươi nhận được ấn Hộ Sinh. Khi gặp cự thần, ấn sẽ làm suy yếu đòn đánh của nó.','',{ward:true});
 c('Giữ sức mạnh cho bản thân',{atk:5,good:-1,xp:56},'Linh lực chạy dọc sống lưng. Trong giây lát, ngươi nghe được cả tiếng tim của những người bên kia cổng.','',{greed:true});
 c('Nhờ Bạch Lộc dẫn đường',{mind:2,good:1,hp:35},'Bạch Lộc đưa mọi người ra khỏi hiểm cảnh. Từ đây, nó có thể hồi thêm 5 máu sau mỗi lượt địch. ',s.pack.worn[5]===28?'':'Cần mang Bạch Lộc theo',{bond:true});
 return page(title,body,1);
 }
 case 28:
 c('Đọc nốt hồi ức cho Miên',{mien:2,good:1},'Ngươi đọc đến dòng cuối thì Miên buông đèn. Nàng đỡ lấy nó trước khi dầu đổ, nhìn hai bàn tay như vừa nhận ra chúng. “Ta đã đánh. Ta nghe họ gọi mà vẫn đánh.” Ngươi ngồi xuống cạnh nàng, giữ trang sách khỏi khép. Lời hứa không đưa được ai về ngay đêm ấy, nhưng ngươi nói rõ từng chữ rằng sẽ không để nàng phải làm việc ấy một lần nữa.','',{vow:true});
 c('Cùng Kha công bố sổ làng',{kha:2,mind:1},'Kha ôm cuốn sổ xuống núi, ngươi mang theo giấy và thỏi mực cuối cùng. Ban đầu chẳng ai tin những địa danh đã mất. Đến khi một đệ tử nhận ra tên mẹ giữa trang, cả sân im bặt. “Cho ta chép thêm một bản.” Người ấy kéo đèn ngồi xuống. Đêm dần sâu, ngươi phải mở cửa kho lấy thêm bàn. Tiếng bút vẫn sột soạt cho tới lúc chim sáng gọi ngoài hiên.','',{book:true});
 c('Giấu tờ cuối, luyện cấm thuật',{atk:8,good:-3,xp:40},'Cấm thuật cho ngươi điều khiển tiếng chuông. Mỗi lần niệm, một khuôn mặt thân quen lại nhạt đi.','',{curse:true});
 return page('Người ký giao ước','Kha kéo ngươi vào lầu kinh trước khi người coi cửa đổi phiên. Dưới chồng sách mục là sổ hộ tịch của những ngôi làng biến mất. Miên giữ đèn, ánh lửa chao trên lời cầu xin chuông giấu Làng Dâu khỏi đại hồng thủy. Ngươi chạm vào chữ ký cuối trang rồi rụt tay. Nét móc ấy chỉ mình ngươi vẫn viết sai từ nhỏ. “Đọc tiếp đi”, Miên nói, giọng nàng bỗng khản đặc.'+(s.home?' Kỷ vật cũ rung lên khi ngươi lật trang.':''),1);
 case 31:
 c('Cùng đồng môn vá đê',{shard:1,kha:1,good:1},'Kha mang kinh sách đến bờ vỡ, còn ngươi cùng các đồng môn chuyền từng bó tre và bao đất. Nước xô nghiêng hàng người, nhưng chẳng ai buông tay. Những tờ kinh được lót vào khe đê, giữ dòng chảy chậm lại vừa đủ. Khi bùn lắng xuống, một mảnh chuông lăn khỏi bờ đá.',s.sect===1||s.kha>=4?'':'Cần Thính Vân hoặc tình nghĩa với Kha ≥ 4');
 c('Dẫn đoàn thuyền cứu dân',{shard:1,mien:1,good:1},'Miên đứng ở mũi thuyền, giơ đèn hiệu cho từng chiếc nối đuôi qua vùng nước xoáy. Ngươi giúp trẻ nhỏ và người già lên bờ, rồi quay lại chuyến cuối cùng. Khi thuyền cập bến, dưới sàn gỗ vang lên tiếng kim loại va nhẹ. Một mảnh đồng mắc giữa hai tấm ván, còn ấm hơi người.',s.sect===2||s.mien>=4?'':'Cần hội Đèn Sông hoặc tình nghĩa với Miên ≥ 4');
 c('Tự mở đường qua lũ',{shard:1,hp:-22,xp:28},'Ngươi cắm kiếm xuống bùn, dồn linh lực giữ dòng nước khựng lại trong một nhịp thở. Sức ép dội ngược khiến cánh tay tê rần, nhưng lối qua đã mở. Ngươi cúi nhặt mảnh đồng giữa đám lau, rồi vội rút lên trước khi con nước lại ập tới.');
 c('Rút lên núi trước',{hp:35,pill:2},'Ngươi dẫn những người còn đi được lên con dốc đá, tìm chỗ cao tránh lũ. Từ đó, mái nhà trôi qua trước mắt như những chiếc lá mắc vào dòng nước. Ngươi nghe tiếng gọi yếu dần, rồi chỉ còn tiếng mưa quất lên vách núi. Túi thuốc vẫn nguyên, nhưng bàn tay nắm chặt quai đến trắng bệch.');
 return page('Ngày nước dâng','Trận lũ bị trì hoãn nhiều kiếp cuối cùng cũng tràn qua bậc cửa. Ngươi buộc dây vào thân liễu, nhìn những mái nhà hiện ra rồi chìm giữa hai lớp nước. Tiếng chuông trên núi đứt quãng, không còn giữ nổi làng ngoài dòng thời gian. “Còn người trong nhà ấy!” Một đứa trẻ níu áo ngươi. Giữa tâm lũ, đốm sáng màu đồng chập chờn ngay dưới bàn tay đang đập vào cửa sổ.',0);
 case 34:
 c('Nhận lỗi thay người đánh chuông',{good:2,hp:-15,mien:1},'Cái bóng gật đầu và trả lại ngươi ký ức về ngày mẹ dạy đánh vần.');
 c('Dùng lý lẽ phá ảo cảnh',{xp:70,kha:1},'Ngươi nhận ra người trong gương không có bóng. Mặt hồ vỡ thành nghìn trang sách.',Stats.values()[3]>=10?'':'Cần 10 ngộ tính');
 c('Nuốt lấy cái bóng',{atk:7,good:-3,max:12,hp:12},'Từ hôm ấy, mỗi khi nói, ngươi nghe hai giọng cùng vang lên.','',{curse:true});
 return page('Phiên tòa trên mặt hồ','Ngươi đặt chân xuống hồ mà không chìm. Hàng nghìn người ngồi thành vòng trên mặt nước, ai cũng ôm một vật dụng đã mục. Cái bóng dưới chân ngươi đứng dậy, phủi nước khỏi vạt áo giống hệt ngươi vẫn làm. “Nếu cứu được người thân, ngươi có bằng lòng để người làng khác bị quên đi không?” Nó hỏi. Ngươi định đáp, nhưng thấy trong đám đông một người mẹ đang bịt tai đứa con nhỏ.',2);
 case 37:
 c('Ngồi ăn bữa cơm với Miên',{mien:2,hp:55},s.vow?'Miên thắt lại sợi chỉ. “Ta vẫn nhớ lời hứa năm ấy.”':'Miên kể tên từng nhà trong làng, bắt đầu từ bếp của bà ngoại.');
 c('Gác đêm với Kha',{kha:2,atk:3,hp:35},s.book?'Kha trao bản sao thứ mười nghìn của cuốn sổ. Nét chữ cuối cùng là của một đứa trẻ.':'Kha vẽ một con đường mới lên bản đồ. Đường ấy chỉ có chiều về.');
 c('Một mình chuẩn bị độ kiếp',{xp:90,pill:2},'Ngươi bọc đan dược trong lá sen, cất kỹ bên ngực áo.');
 return page('Bữa cơm cuối mùa lũ','Miên xới phần cơm cháy vào bát mình, Kha lặng lẽ đổi cho nàng phần gạo trắng. Ngươi kéo chiếc ghế còn lại đến bên nồi canh rau. Trong hơi nước, vách bếp đã mất hiện về cùng vệt than ngươi từng vẽ hồi nhỏ. “Ăn đi, nguội mất”, Miên giục, nhưng không ai động đũa. Hai năm nữa cổng trời sẽ mở. Đêm nay, cả ba vẫn còn nghe rõ tiếng bát chạm nhau.',0);
 case 39:
 c('Đón thiên kiếp',{},'Ngươi bước vào tâm bão.');
 c('Dẫn dân chạy dọc bờ sông',{},'');
 options[0].battle=true;options[1].end=1;
 return page('Người canh cổng','Cổng trời mở trong tiếng đồng nghiến vào mây. Người khổng lồ cúi xuống, khoảng trống hình trái tim trên ngực hút cả ánh chớp vào trong. Ngươi giơ tay che mắt, nghe sau lưng tiếng dân làng gọi nhau giữa mưa. “Vẫn còn đường dọc bờ sông”, Kha nói. Con đường ấy đủ đưa họ về từng chuyến. Muốn sửa giao ước, ngươi phải bước qua người canh cổng đang chờ trước mặt.'+(s.ward?' Ấn Hộ Sinh sáng lên. Mỗi đòn của cự thần sẽ yếu đi.':s.greed?' Ngươi nhận ra nhịp tim lạ từng nghe năm hai mươi bảy tuổi. Đó là tim của chính mình.':''),3);
 case 40:{
 const end=(t,n,l='')=>options.push({t,e:{},r:'',lock:l,end:n});
 end('Gọi cả làng cùng lên tiếng',7,m.lives&&s.shard>=3&&s.good>=5&&s.level>=4?'':'Cần kiếp trước, 3 mảnh chuông, 5 công đức và '+Birth.realm(s.path,4));
 end('Giữ lời hứa với Miên',4,s.vow&&s.mien>=5?'':'Cần lời hứa và tình nghĩa với Miên ≥ 5');
 end('Cùng Kha truyền lại sổ làng',5,s.book&&s.kha>=5?'':'Cần công bố sổ và tình nghĩa với Kha ≥ 5');
 end('Đoạt chuông, lập thiên luật',6,s.curse&&s.good<=0?'':'Cần cấm thuật hoặc nuốt bóng và công đức ≤ 0');
 end('Bước qua cổng một mình',2,s.level>=5?'':'Cần '+Birth.realm(s.path,5));
 end('Đổi tên mình lấy tên làng',3);
 return page('Một nét mực cuối','Ngươi vượt qua khoảng đồng vỡ, đứng trước giao ước năm xưa. Cây bút đặt cạnh giấy vẫn thấm mực như vừa được buông xuống. Mặt bên kia tờ giấy mở ra một buổi sáng bình thường. Mẹ đang phơi áo ngoài hiên, quay lại gọi ngươi mang rổ ra giúp. Đầu ngón tay ngươi run lên. Phía sau còn những người đang đợi trở về, và trang giấy chỉ chừa chỗ cho một nét mực cuối.',3);
 }
 }
 return null;
}

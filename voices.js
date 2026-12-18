const Voices=(()=>{
 const guides=[
 ['Chủ đò Lâm','Mới tới kinh thành à? Cứ đi dọc con kênh này, thấy cầu có treo chín chiếc đèn là đến chợ. Nếu định ra khỏi thành thì ghé ta trước, để ta chỉ cho lối nào còn đi được trước mùa nước.'],
 ['Người giữ rừng','Nghe tiếng trúc chạm nhau chưa? Đó là gió từ phía đầm thổi về. Người đi hái sen thường chờ gió lặng mới xuống thuyền, kẻo tìm được hoa rồi lại chẳng tìm thấy đường về.'],
 ['Lão thợ lò','Muốn lên núi thì thêm củi vào lò rồi hãy đi. Năm xưa ta qua đèo gặp tuyết, sống được là nhờ một người lạ cũng để sẵn lửa cho ta như thế.'],
 ['Người giữ đăng','Trên đầm, đừng vội chèo theo đốm sáng đầu tiên. Có đêm ta thấy cả một thành phố dưới làn nước, đến lúc cúi nhìn thì chỉ còn ánh đèn của chính thuyền mình.']
 ];
 const chants=[
  'Đưa đò qua cống, con sẽ gặp người có tiền nhưng không có giấy, có kẻ có giấy mà chẳng còn nhà. Trước khi cầm ấn, hãy tự hỏi con sẽ mở cửa cho ai. Một khi đã nhận lệnh bài này, có người sẽ đem cả tính mạng ra tin con.',
  'Trong vườn có hai luống giống quý. Mỗi đứa trẻ khi nhập môn chỉ được gieo một luống. Luống còn lại để dành cho người làng đến xin thuốc. Con có bằng lòng cùng ta trông nom cả hai?',
  'Nhìn đôi tay của ta đi. Vết bỏng này có từ lần đầu ta nhóm lò để cứu một đoàn người trên đèo. Vào môn rồi, khi nghe ba hồi chuông giữa đêm tuyết, con phải dậy mở cửa, dù người ngoài kia là ai.',
  'Đèn dẫn lối cháy bằng dầu, nhưng người giữ đèn phải biết chờ. Có chuyến đò trễ mười năm. Năm thứ mười một, vẫn cần một người đứng ở bến gọi đúng tên từng vị khách.'
 ];
 const folk=[
  'Từ ngày ta kê chiếc bàn ra ngoài hiên, lũ trẻ không còn sợ mùi thuốc nữa. Hôm nay có người mang đến một cái ấm sứt. Ngồi xuống đây, ta kể ngươi nghe vì sao ta cứ giữ nó mãi.',
  'Ta vừa đo lại một đoạn sông. Nước đã lấn mất nửa xóm mà trên bản đồ vẫn còn nguyên từng mái nhà. Ngươi bảo ta nên vẽ đường bờ mới, hay để người xa quê còn nhận ra lối cũ?',
  'Đừng giở trang cuối vội. Bài đàn này chừa một khoảng lặng cho người nghe kể chuyện của mình. Lần trước đến đoạn ấy, một người khách đã ngồi im cho tới tận sáng.',
  'Mỗi mùa ta để dành một túi giống nhỏ bên cửa. Có người tưởng ta hay quên. Thật ra là để người trắng tay sau vụ rét vẫn lấy được giống mà không phải gõ cửa xin ai.',
  'Ngươi nghe tiếng ngân sau khi ta đặt búa xuống chứ? Cha ta bảo tiếng ấy mới cho mình biết chiếc chuông có tốt hay không. Ta cứ mong nghe được giọng ông trong đó thêm một lần.',
  'Gió vừa đổi chiều. Lúc mới dẫn đường ta thường vội đưa khách qua đỉnh cho kịp tối. Giờ ta thà chậm một đêm, miễn sáng ra còn đếm đủ từng ấy người.',
  'Chiếc mõ này từng theo cha ta qua mấy chục mùa sương. Ngồi sát mạn thuyền nhé. Nếu bờ bên kia gõ trả ba tiếng thì đêm nay ta còn phải đón một người khách cũ.',
  'Mỗi sáng ta chép một giấc mộng rồi để trống dòng tên. Người ta thường tìm đến nhận lại những chuyện đẹp. Còn những trang chẳng ai muốn giữ, ta vẫn đọc cho chúng nghe mỗi đêm.'
 ];
 const memories=[
  ['Hôm qua có người góp đúng một đồng vào quỹ, gói trong ba lớp giấy. Ta định ghi tên họ theo thói quen, rồi nhớ lời ngươi. Cuối cùng ta chỉ viết một chữ “đủ”.','Sáng nay ta ra chợ mà chẳng ai níu tay gọi thầy thuốc. Ta còn buồn mất một lúc, mãi đến khi thấy mấy tủ thuốc ngươi giúp lập đã dùng hết một ngăn.'],
  ['Ba làng đã in xong lượt đầu rồi. Bọn trẻ đem ván trả, trên mép có khắc thêm một lối tắt dẫn ra bãi thả diều. Ta đang phân vân có nên giữ nó lại.','Có ông khách chép bản đồ lên tay áo rồi đi bộ về nhà. Ông bảo giấy thì con cháu lấy gấp thuyền mất. Ta nghĩ ngươi sẽ thích nghe chuyện ấy.'],
  ['Khi ta đọc tên người soạn khúc, một cụ già ở hàng đầu đứng dậy. Cụ nói bấy lâu chỉ còn mình cụ trên đời nhớ cái tên ấy. Hôm nay cả làng cùng nhớ rồi.','Ta vừa nghe hai đứa trẻ hát hai lời khác nhau mà vẫn bắt nhịp được với nhau. Cãi nhau đến mấy đời, hóa ra chỉ cần chừa một nhịp ở cuối câu.'],
  ['Mấy giống lúa đổi từ xóm bên lên không đều. Ta đã định nhổ đi, may mà ngươi bảo cứ chờ. Đám trổ bông muộn lại là đám qua được trận mưa đá.','Ta vừa trả thóc cho cả thôn. Có nhà gửi trở lại gấp đôi phần đã nhận, nhờ để dành cho vụ rét. Tối nay ta có thể ngủ một giấc trọn vẹn rồi.'],
  ['Chiếc chuông mới đã báo tuyết lần đầu. Khi đoàn cuối cùng về tới, ta nghe chiếc cũ trên hiên rung theo. Nghe như hai cha con gọi nhau qua đèo.','Năm nay có người tới tấm bia tìm tên mẹ. Cô ấy đặt một nắm tuyết vào lòng bàn tay ta rồi bảo, hồi còn nhỏ mẹ cũng thường mang tuyết về như vậy.'],
  ['Nhờ khoản ngươi bảo lãnh, trạm gác đã giữ được lửa suốt mùa đông. Có một đêm chẳng ai tới, vậy mà cả đội cứ ngồi chờ tới sáng. Ta mừng vì đêm ấy vắng khách.','Lối khuất gió hôm ấy giờ có cả dấu chân trẻ con. Ta phải dời hàng cọc thấp xuống một chút để khi sương dày, đứa bé nhất cũng nhìn thấy đường.'],
  ['Ta vừa đóng thêm một cái ghế trên sàn nổi. Có bà cụ ngày nào cũng ra đây nhìn mặt nước lên xuống, chẳng đi đâu cả. Bà bảo trước kia phải đứng suốt buổi.','Thuyền đầu tiên ghép khách đã về. Chủ đò chia tiền xong còn thừa một đồng, cả bến quyết định treo nó lên mũi thuyền để chuyến sau lấy may.'],
  ['Người kể đã tự gạch đi gần nửa bản chép. Ta tưởng họ hối hận, nhưng sáng nay họ đem đến một đoạn kết mới, lần đầu tiên viết bằng chính nét chữ mình.','Hôm qua có người xin mở hòm để lấy lại một giấc mơ. Ta quay đi cho họ đọc một mình. Lúc trở ra, họ nói đã nhớ được đường về nhà.']
 ];
 const work=[
  'Hôm nay ta có chuyến hàng cần người áp tải. Nếu ngươi nhận đơn đi xa, nhớ xem cả hạn giao và quãng đường. Chỉ một lần dừng chân giữa mùa lũ cũng đủ để chủ hàng đổi ý.',
  'Lá trà đắt nhất ở nơi không trồng được trà. Hãy xem giá bên kia núi trước khi chất hàng lên xe. Nếu chưa muốn đi xa, ngoài bìa rừng vẫn còn việc cho ngươi làm.',
  'Có người đem túi vàng vào lò rồi trở ra tay trắng. Thứ quý nhất ở đây là biết lúc nào nên dừng búa. Cứ xem kho của mình trước, thiếu quặng thì lên mỏ với ta.',
  'Hàng giấy phải bọc hai lượt vải dầu trước khi qua đầm. Ta sẽ giữ một phần tiền làm tin. Chỉ cần ngươi giao đúng hẹn, người nhận sẽ trả luôn tiền hàng và công đi đường.'
 ];
 function line(tab,sub){
  const z=s.land;
  if(tab==='guild'){
   const g=s.w.guild;
   if(g.view==='charter')return ['Trưởng lão tiếp dẫn',chants[g.target]];
   if(g.view==='trial')return ['Trưởng lão khảo hạch','Ta còn nhớ ngày ngươi đứng ngoài cổng, chỉ mong có một chỗ học đạo. Nay ngươi muốn đứng trước đồng môn, hãy cho hội đồng thấy điều ngươi đã làm khi chẳng ai nhìn. Sổ công trạng ở đây, tự tay ngươi mở xem.'];
   if(g.view==='council'||g.view==='envoy')return ['Sứ giả các phái','Người ngồi đối diện hôm nay có thể từng chặn đường ngươi hôm qua. Lời nói ở bàn này sẽ theo những chuyến xe về từng vùng. Hãy xem ai đang nắm đường đi trước khi đặt ấn xuống.'];
   if(g.view==='leave')return ['Người giữ sổ','Ta sẽ cất lệnh bài vào đây. Những việc ngươi từng làm vẫn còn người nhớ, nhưng nếu trở về, ngươi phải bắt đầu từ bậc ngoại môn. Ngươi có muốn đọc lại tên mình lần cuối trước khi ta khép sổ?'];
   if(g.rank)return ['Chấp sự trực đường',['','Lệnh bài trên tay ngươi đã có tên trong sổ. Ngươi có thể theo các sư huynh nhận việc ở ngoài, hoặc tới thư phòng học nghề. Đến ngày khảo hạch, hội đồng sẽ hỏi cả hai chuyện ấy.','Vào nội môn rồi, ngươi có thể thay mặt sư phụ nhận những việc khó. Đừng quên ghé nghị đường. Một lời hứa đúng lúc có khi giữ được cả con đường thông thương.','Chuyện chọn người kế nhiệm đã truyền tới các châu. Ngươi muốn nhận ấn chưởng môn thì nên gặp từng người đã cùng mình đi qua thời khó. Phiếu của họ mới quyết định việc này.','Hôm nay các đệ tử mang về hai xấp thư. Một xấp xin mở công trình cho dân, xấp kia muốn tranh quyền ở châu bên. Mọi người đều chờ chưởng môn lên tiếng.'][g.rank]];
   return ['Lão quản sự','Bốn phái đều mở cổng nhận người hôm nay. Ngươi cứ xem từng nhà, nghe họ kể về việc phải làm rồi hẵng quyết định. Chừng nào chưa dâng lễ bái sư, tên ngươi vẫn còn để trống trong sổ này.']
  }
  if(tab==='folk'){
   const j=s.w.folk.view;
   if(j>=0){
     const p=s.w.folk.people[j],f=s.w.folk;
     const text=p.story?memories[j][p.story-1]:folk[j];
     return [Folk.name(j)+(f.partner===j?' · Đạo lữ':p.bond>=65?' · Tri kỷ':''),text]
   }
   return j===-2?['Người viết gia phả','Gia phả nhà ngươi vẫn còn mấy trang giấy trắng. Một nét mực hôm nay có thể thành lời dặn cho người tiếp bước. Ngươi muốn mời ai cùng giữ gìn mái nhà này?']:['Bà chủ quán trà','Có người vừa rời đây sáng nay, có người đã đợi ngươi cả mùa đông. Cứ hỏi ta họ đang ở đâu. Nếu đường xa quá thì viết một lá thư, ta nhờ người đưa giúp.'];
  }
  if(tab==='market'){
   const time=Bazaar.town().next-s.age;
   return ['Chủ tiệm Từ',sub==='sell'?'Đặt đồ lên cân đi, ta trả linh thạch ngay tại quầy. Kho nhỏ, mỗi năm ta chỉ nhận hai lô của ngươi. Hãy giữ lại ít thuốc và vật tư, nhất là khi đã nhận đơn đi xa.':sub==='buy'?'Đoàn hàng sau sẽ tới trong '+time+' năm nữa. Chuyến này ta chỉ lấy được chừng ấy, bán hết là phải chờ. Ngươi cứ xem kỹ giá và công dụng, khi nào ưng mới đưa linh thạch.':'Mấy món dưới tay ta đều cần nguyên liệu thật. Con số bên cạnh mỗi món đã tính cả phần công thợ. Làm xong, ngươi có thể kiểm lại hành trang ngay tại quầy.']
  }
  if(tab==='train')return ['Sư phụ bên suối',s.xp>=Stage27.need()?'Khí đã tụ đủ, con còn nghe thấy tiếng thác không? Nếu nghe rõ từng giọt nước thì có thể thử phá cảnh. Nhớ nhìn lại sinh lực, một hơi thở gấp cũng đủ khiến kinh mạch tổn thương.':'Ngày đầu đến đây, ta cũng đếm từng hơi thở để mong sớm phá cảnh. Về sau mới biết sự tĩnh lặng nhất nằm ngay bên thác nước. Ngồi xuống đi, ta sẽ cùng con đợi trăng lên.'];
  if(tab==='work'&&wMode()&&s.w.cargo){
    const {left,to}=s.w.cargo,d=Math.abs(to-z);
    return ['Trưởng đoàn buôn',d?'Khách đang chờ ở '+wTitles[to]+'. Còn '+left+' năm tới hạn, riêng đi đường đã mất '+d+' năm. '+(left<=d?'Ta sợ không kịp giao nữa rồi. Đi chuyến sau, nhớ để dư ít ngày dọc đường.':'Đừng nhận thêm việc nếu sắp gặp chuyện phải dừng chân. Ta muốn thấy ngươi trở về với đủ tiền công.'):'Ta thấy cờ hiệu của khách rồi. Ngươi vào kho giao hàng trước đi, cơm nước để ta lo. Tới đúng vùng vẫn chưa xong việc đâu, nhớ lấy biên nhận.']
   }
   if(tab==='work')return ['Trưởng đoàn buôn',wMode()?work[z]:'Thuở mới đi buôn, ta cứ mải nhìn số tiền đem về mà quên đếm những mùa hoa đã lỡ. Chuyến này có việc cho ngươi đấy. Nghĩ kỹ xem còn hẹn với ai rồi hãy nhận.'];
  if(tab==='journal')return ['Người chép sử','Chuyện đời ngươi ta ghi từ cuối sách ngược về đầu. Muốn biết vì sao hôm nay mình đứng ở nơi này, cứ lần theo từng trang. Những lời đã hứa cũng còn nguyên trong đó.'];
  if(tab==='node')return ['Lão địa sư','Dưới chân ta là một dòng khí chạy xuyên qua cả vùng. Vết nứt càng sâu, người trong thành càng thấy giếng cạn dần. Ngươi có thể tìm người cùng vá mạch, hoặc tự đi gặp kẻ canh giữ nó.'];
  if(tab==='map')return ['Người dẫn đường','Qua mỗi chặng là thêm một tuổi. Nếu giữa đường có chuyện cần ngươi quyết định, ta sẽ dừng ở trạm gần nhất. Hãy xem lịch đến nơi trước khi buộc hành lý lên xe.'];
  if(tab==='roam'&&wMode())return guides[z];
  if(tab==='roam'&&seaMode())return [isles[z][1],letters[z][Math.min(2,Math.floor(s.sea.friends[z]/3))]+' Gió hôm nay đổi hướng rồi. Nếu ngươi muốn lên thuyền, hãy tính xem còn bao nhiêu mùa nước trước đại triều.'];
  if(tab==='roam')return ['Người lữ khách','Hãy nhìn kỹ những dấu chân trên bờ trước khi xuống nước. Có người từng qua đây, để lại cả một quãng đời trong một lựa chọn. Ta sẽ đợi ở bến nếu ngươi muốn quay về.'];
  return null;
 }
 return {line}
})();

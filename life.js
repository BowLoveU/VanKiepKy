'use strict';
const Stats=(()=>{
 const names=['Nhục thân','Thân pháp','Căn cơ','Ngộ tính','Khí vận','Thần thức'];
 
 const base=(d,omitOrigin=false)=>{
  const o=omitOrigin?null:origins[d.origin??0][5],t=i=>Number(d.talents?.includes(i)??false);
  const mind=d.mind??(4+2*t(43)+5*t(12)+3*(d.root===2)+2*meta.gift[1]+3*(o==='mind'));
  const atk=d.atk??(12+3*t(36)+(BirthCatalog.current(d)?10:6)*t(6)+3*(d.root===0)+3*meta.gift[2]+4*(o==='atk')+5*Number(d.job===3&&!!d.campaign));
  return Birth.mods(d,omitOrigin).map((n,i)=>n+6+[1+Math.floor(Math.max(0,atk-12)/6),0,1,Math.max(0,mind-4),0,0][i])
 };
 const life=()=>s.chron?.limit||78;
 const values=()=>{
   const mods=Gear.mods();
   return base(s).map((x,i)=>x+mods[i]+Orders.boost(i)+(i===2?s.root27||0:0)+s.level+(s.chron?.study[i]||0)+(s.points27?.[i]||0))
 };
 const practice=()=>Math.floor(values()[3]*1.4)+7*s.level;
 const growth=()=>s.level>=6?0:[100,200,260,320,380,440][s.level]+(s.level?Math.min(6,Math.floor(values()[5]/5)):0);
 return {names,life,values,base,practice,growth}
})();
// One letter per milestone. Delivery and rewards never depend on rendering or opening the inbox.
const Kin37=(()=>{
 const dates=[0,4,10,18,28,40,55],titles=['Còi đất','Người vá giày','Tên trên bia','Nước ngược dòng','Chiếc cầu không có tên','Người qua ải','Hai tiếng gọi'];
 const active=()=>s?.origin===49;
 const age=(r,i)=>dates[i]+(r.campaign===2?18:16);
 const state=()=>s.kin37??={read:0,reply:0,gifts:[]};
 const count=r=>dates.filter((_,i)=>age(r,i)<=r.age).length;
 const unread=()=>active()&&state().read<count(s);
 function valid(r){
   const k=r.kin37;
   return k===undefined||r.origin===49&&!!k&&sane(k.read,count(r)+1)&&sane(k.reply,3)&&Array.isArray(k.gifts)&&k.gifts.length<=3&&k.gifts.every((v,j)=>v&&sane(v.i,count(r))&&v.i>0&&(!j||v.i>k.gifts[j-1].i)&&typeof v.text==='string'&&v.text.length<150&&typeof v.book==='boolean')&&k.gifts.filter(v=>v.book).length<=1
 }
 function roll(i,lane){
   let n=(s.fairSeed^Math.imul(i*13+lane,0x9e3779b1))>>>0;
   n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);
   return ((n^(n>>>16))>>>0)/4294967296
 }
 function annual(){
   if(!active())return;
   const i=count(s)-1;if(i<=0||age(s,i)!==s.age)return;
   const {gifts}=state(),last=gifts.at(-1);
   let text='',book=false;
   const promised=BirthCatalog.origin(49)&&i===1;
   if(gifts.length<3&&(!last||age(s,i)-age(s,last.i)>=8)&&(promised||roll(i,0)<.4)){
     const options=Dao.names.map((_,id)=>id).filter(id=>!Dao.owned().includes(id));
     if(options.length&&!gifts.some(g=>g.book)&&(promised||roll(i,1)<.35)){
       const id=options[Math.floor(roll(i,2)*options.length)],grade=roll(i,3)<.15?3:2;
       Dao.findBook(id);s.dao.books[id].g=grade;book=true;
       text=Dao.names[id]+' · '+Dao.grades[grade]+' phẩm';
     }else text=apply(roll(i,4)<.5?{coin:55+Math.floor(roll(i,5)*41)}:{pill:2});
     gifts.push({i,text,book})
   }
   s.log[0].body+=' • Thư nhà · '+titles[i]+(text?' · '+text:'')+'. Đọc tại Du ngoạn.'
 }
 function letter(i){
   const choice=state().reply;
   return [
    (s.gender==='Nữ'?'Tiểu muội':'Tiểu đệ')+' à,\n\nTrên này người ta bảo anh phải tập nghe tiếng của muôn dân. Sáng nay anh ngồi hết hai canh giờ trên đỉnh núi, chỉ nghe bụng mình réo. Em đừng kể với mẹ.\n\nDưới chân núi có một bà cụ bán bánh. Bà nhận ra anh ngay. Em đoán bà gọi anh là gì? “Thằng nhóc mua chịu ba cái bánh hồi tháng ba!” Thế là Thiên Mệnh Chi Tử phải ở lại bổ củi đến chiều.',
    'Anh vừa học vá giày. Đừng cười.\n\nSau trận lũ, anh xin sư phụ cho xuống núi dời dòng sông. Sư phụ đưa anh một cái dùi. Dưới trạm dịch có hơn trăm người đi chân trần, da chân rách cả. Anh ngồi bên bậc cửa vá đến sáng. Bà bán bánh mang cho anh một bát canh, bảo còn nợ hai cái.\n\nEm đi xa, lòng bàn chân có hay đau như hồi bé nữa không?',
    'Giữa sân điện mới dựng một tấm bia. Tên anh đứng đầu, dưới là một hàng chữ vàng ghi công cứu được tám trăm mạng người.\n\nEm có nhớ cậu bé vẫn chạy theo đò nhặt củi không? Cậu tên A Mộc. Chính cậu chèo thuyền suốt đêm ấy. Anh tìm mãi chẳng thấy tên cậu trên bia. Sáng mai họ làm lễ. Anh nên nói gì đây?',
    (choice===1?'Anh nghe em, đem theo chiếc dùi vá giày. Trước mặt các trưởng lão, anh khắc hai chữ A Mộc ngay dưới tên mình.':choice===2?'Anh làm theo lời em, xuống tận bến đò tìm A Mộc. Cậu ấy nghe xong liền hỏi ai sẽ chèo thay nếu cậu lên núi dự lễ.':'Hôm làm lễ, anh cứ nhìn mãi đôi tay sạch sẽ của mình. Đến lượt đọc văn tế, anh gấp giấy lại và kể chuyện người chèo đò.')+'\n\nĐến chiều, nước sông dâng ngược lên tận chân núi. Người ta bảo trời nổi giận. A Mộc nhổ một cọc tre, chỉ cho anh thấy từng đám mùn cưa bám ở mặt bên kia. “Thượng nguồn có đập mới đắp. Đi với ta một chuyến không?”',
    'Em ơi, cái đập ấy giữ nước cho ba làng trên núi. Phá đập thì ruộng cạn. Giữ đập thì nước dềnh, người dưới bến phải bỏ nhà. Anh đã rút kiếm ra đến nửa chừng.\n\nA Mộc giắt nó trở lại bao. “Ngươi có chịu ở đây qua một mùa nước không?”\n\nVậy là đã mười mùa. Cả hai bờ cùng đào một con kênh, bắc thêm chiếc cầu. Lần này, lúc họ hỏi nên khắc tên ai lên cầu, anh xin một đêm về nghĩ.',
    (choice===1?'Mặt dưới cầu có tám trăm cái tên. Nước xuống mới đọc được, muốn đọc phải ngồi thuyền của A Mộc.':choice===2?'Bọn trẻ gọi nó là Cầu Vá Giày. A Mộc mở quán dưới chân cầu, chèo đò quen tay nên rót trà cũng rót thành hai lượt.':'Cuối cùng chẳng ai đợi anh đặt tên. Dân hai bờ cứ gọi là Cầu Mới, gọi đến lúc ba tấm ván đầu tiên đã phải thay.')+'\n\nHôm qua có người đến đón anh về núi nhận thiên mệnh. Anh hỏi đi bao lâu. Họ bảo người đắc đạo còn tính năm tháng làm gì. Anh chợt nghĩ, đã bao nhiêu năm anh chưa được nghe giọng em?',
    'Lá thư cuối chỉ có một dòng. “Em còn nhớ phải chờ bao lâu giữa hai tiếng còi không?”\n\nNgoài cửa chợt vang lên một tiếng huýt vụng về. Ngươi nín thở. Ngày nhỏ, hai đứa vẫn đợi cho đàn sẻ đậu lại trên mái nhà rồi mới gọi tiếng thứ hai.\n\nĐến khi con sẻ cuối cùng rụt đầu vào cánh, ngươi mở cửa. Anh tóc đã bạc, một tay cầm đôi giày mới, tay kia giấu sau lưng.\n\n“Bà ấy bảo anh hết nợ rồi.” Anh chìa ra hai cái bánh còn nóng. “Lần này anh mua đàng hoàng.”'
   ][i]
 }
 function show(i){
   const k=state(),n=count(s);
   if(!sane(i,n)||i>k.read)return;
   k.read=Math.max(k.read,i+1);
   const gift=k.gifts.find(x=>x.i===i);
   modal='kin37';
   dlg.innerHTML='<div class="spread modalHead"><h2>Thư nhà · '+titles[i]+'</h2>'+ib('close','close','Đóng')+'</div><small>'+age(s,i)+' tuổi · Thư '+(i+1)+' / '+dates.length+'</small>'+
     letter(i).split('\n\n').map(t=>'<p class="askText">'+esc(t)+'</p>').join('')+
     (gift?'<p class="perk16">Đã nhận · '+esc(gift.text)+'</p>':'')+
     (i===2&&!k.reply&&k.read===3?'<p>Ngươi viết gì trong thư hồi âm?</p><div class="row wrap">'+btn('kinReply:1','Khắc tên A Mộc lên bia')+btn('kinReply:2','Đến bến đò hỏi A Mộc')+'</div>':'')+
     (i===2&&k.reply?'<p>Đã hồi âm · '+(k.reply===1?'Khắc tên A Mộc':'Đến bến đò')+'</p>':'')+
     '<div class="spread">'+(i?btn('kinRead:'+(i-1),'Thư trước','back'):'<span></span>')+(i+1<n?btn('kinRead:'+(i+1),'Thư sau','next','primary'):i+1<dates.length?'<small>Thư tiếp theo năm '+age(s,i+1)+' tuổi</small>':'')+'</div>';
   if(!dlg.open)dlg.showModal();dlg.scrollTop=0;save();render()
 }
 function go(id,i){
   if(!active())return false;
   if(id==='kinOpen'&&!dlg.open){show(Math.min(state().read,count(s)-1));return true}
   if(!dlg.open||modal!=='kin37')return false;
   if(id==='kinRead'){show(i);return true}
   if(id==='kinReply'&&[1,2].includes(i)&&!state().reply&&state().read===3){state().reply=i;show(2);return true}
   return false
 }
 const row=make=>active()?make('kinOpen','Thư nhà · '+(unread()?titles[state().read]:'Huynh trưởng'),Birth.originName(s),'book',unread()?'Đọc thư':'Đọc lại',false,unread()?'event212':''):'';
 const end=()=>active()?(state().read===dates.length?'Đôi giày anh mang về đã mòn đế. Lần này, chính tay ngươi vá lại.':'Giữa những phong thư nhà còn có tờ giấy gói bánh. Trên đó, anh vẽ đường về.'):'';
 return {valid,annual,row,go,end,unread}
})();
const Life=(()=>{
 const limit=2000; // Exclusive upper bound shared by the save's age fields.
 const lines=[
 ['Dưới hiên trăm tuổi','Sáng ấy học trò đến sớm, thấy đôi giày vải của ngươi đặt ngay ngắn dưới hiên. Trong bếp còn ấm một nồi cháo. Trên án, dưới viên đá chặn giấy, là mảnh vườn ngươi đã vẽ từ mùa đông. Có đứa hỏi nên trồng gì vào chỗ bỏ trắng. Đứa bé nhất lật tờ giấy lên. Sau lưng là một dòng chữ nhỏ. “Mai kia các con thích ăn quả gì?”','Sống đến hết tuổi thọ hoặc nghỉ lại từ năm 35 tuổi'],
 ['Lời hẹn đã tròn','Ngày rời võ đường, ngươi bắc thang định tháo chiếc khánh mang theo. Dưới sân, một đứa nhỏ ôm kiếm gỗ chạy đến. “Thầy ơi, mai lấy gì gọi chúng con vào học?” Lạc Ninh đứng giữ thang, ngước mắt chờ. Ngươi thắt lại sợi dây cho thật chắc, hạ đầu dây xuống một gang vừa tầm tay đứa bé.','Thắng trận tái ngộ và chọn quy ẩn'],
 ['Người học trò tóc bạc','Mấy chục năm, trang sách ấy vẫn để ngỏ trên bàn. Một sáng Lạc Ninh ra sân, thấy ngươi chống gậy đứng chờ. Ngươi nghiêng đi nửa bước, đầu gậy vừa vặn gạt được mũi kiếm năm xưa. Lạc Ninh reo to đến nỗi người hàng xóm chạy sang. Ông chỉ thấy hai kẻ tóc bạc tranh nhau cây bút, ai cũng đòi vẽ lại trước khi quên.','Thua trận tái ngộ và chọn quy ẩn'],
 ['Bến không người đợi','Ngươi mở quán trà ở bến cũ. Khách lỡ đò uống chén đầu chẳng mất tiền, chỉ cần kể mình đang vội đi gặp ai. Đêm nọ, trong lúc ngươi cúi nhóm lò, một người gõ nhẹ lên quầy. Hai nửa ngọc chạm nhau. “Ta đến muộn thế này, còn được uống trà không?”','Để lỡ lời hẹn ba mươi năm rồi quy ẩn'],
 ['Sau mùa nước lớn','Đứa trẻ trên núi hỏi vì sao con dốc sau nhà lại tên là Ngõ Thuyền. Ngươi dắt nó lên mỏm đá, chờ đến lúc triều rút. Giữa hai vệt đá ngầm, một hàng cọc buộc thuyền trồi lên, thẳng tắp như con ngõ. Tối ấy nó xin ngươi hai tờ giấy, một tờ vẽ quê mình lúc nước lên, tờ kia để dành cho buổi sớm.','Sống qua đại triều rồi quy ẩn ở Biển Vong Triều'],
 ['Chuông tan trong gió','Cô bé bán dâu buộc miệng túi bằng một sợi chỉ đỏ. Nút thắt ấy làm ngươi đứng lặng giữa chợ. “Ai dạy cháu thế?” Nó chỉ sang bên sông, nơi tấm địa đồ trong tay ngươi chỉ còn một khoảng trắng. “Bà cháu. Bà bảo ở Làng Dâu ai cũng biết buộc như vậy.” Ngươi mua hết rổ, nhờ nó chỉ cho mình thêm lần nữa.','Để cổng đồng khép lại rồi quy ẩn ở Làng Dâu']
 ];
 lines.push(['Địa chí mười sáu miền','Ở Bến Sa Vân, một khách lạ nhờ ngươi sửa giúp cuốn địa chí sắp long gáy. Ngươi nhận ra nét chữ mình trên trang đầu. Sang trang thứ hai đã có người chua thêm một giếng nước ngọt. Qua mười sáu miền, chữ chen kín cả lề, riêng đoạn đường về bến có đến bảy lối đi. Ngươi khâu thêm một tay giấy trắng rồi trả sách cho người khách. Sáng mai, ngươi muốn thử lối thứ tám.','Ghi đủ mười sáu miền trong Tu tiên tự do rồi quy ẩn hoặc sống trọn thọ nguyên']);
 const offset=ends.length;ends.push(...lines);
 const oaths=['Chưa mở thư','Đã nhận lời','Thắng cuộc','Bại trận','Lỡ hẹn','Hòa giải'];
 const calendar=[[16,18,21,24,25,27,28,31,34,37,39,40],[16,20,25,30,36,43,49,52],[18,25,34,48,62],[]];
 const miss=[
 ['Nước mang nửa tấm bản đồ về hạ lưu. Trong làng không ai biết tên khách qua đò.','Khi tiếng chuông điểm danh dứt, người giữ cửa cuộn sổ lại. Tên ngươi vẫn ở ngoài danh sách đệ tử hôm ấy.','Chợ tan. Dấu vết mảnh chuông chìm dưới những tấm ván sàn.','Sáng ra, người gác ngõ gỡ lá thư khỏi chân đèn. Sáp đã đông cứng trên tên người nhận.','Kỷ vật ở lại đáy rương. Mỗi lần dọn nhà nó lại theo ngươi tới một nơi xa hơn.','Hai bờ đều đóng cổng. Không ai biết bên kia đã nói gì.','Bản giao ước bị cuộn vào sổ cũ.','Con đò cuối cùng rời bến. Miên đã tự chọn đường đi.','Dưới mưa, những dòng chữ trên vách đã phai.','Kha gấp sổ. Cậu để trống dòng cuối cho người đời sau.','Cánh cổng đồng khép lại. Từ nay dân làng sống rải khắp đôi bờ.','Mực trên giao ước đã khô. Tiếng chuông chỉ còn trong lời kể.'],
 ['Phong thư ướt bị trả lại biển.','Người trông kho dời thóc giống đi trong đêm.','Kỷ vật lặng lẽ trôi qua eo biển.','Cảng lớn đóng cửa với những thuyền không giấy.','Đảo thứ năm tan khi mặt trời mọc.','Khách rời cảng trước khi đèn được thắp.','Tàu đưa thư khuất sau đá ngầm.','Đại triều tràn bờ. Người sống sót dời lên sườn núi. Những bến mới mở dưới tên cũ.'],
 ['Người bán giấy rời đi. Ngươi tự vẽ con đường đầu tiên của mình.','Kỷ vật đã hóa bụi, mùi hương thì còn nguyên.','Giấy rách ở góc tây nam. Đầm Mộng mất 8 phồn thịnh.','Kho lương đóng cửa. Vùng nghèo nhất mất 10 phồn thịnh.','Bước chân người bán giấy xa dần. Hôm sau, bên gối ngươi còn một mẩu giấy trắng, vừa đủ viết mười hai chữ. Ngươi đã ngủ qua lời mời đổi lấy mười hai năm.']
 ];
 function init(){
  if(!s)return;
  s.practiceChain??=0;s.race??=0;Stage27.init();capXP();
  if(!s.asc21){
    if(s.chron&&s.ending===null){s.chron.limit+=[0,6,51,121,239,414,666][s.level];if(wMode())s.w.limit=s.chron.limit}
    s.asc21=true
  }
  if(!s.chron){
   const cap=(s.w?.limit||78)+[0,12,67,157,307,532,852][s.level];
   s.chron={limit:cap,study:[0,0,0,0,0,0],oath:0,due:0,read:false,echo:'',crossed:!s.campaign&&s.age===40};
   if(wMode())s.w.limit=cap;
  }
  Gear.init();Dao.init();Stock.init();Orders.init();Road.mark();Spirit26.init();Haven.init()
 }
 function valid(r){
  if(!Kin37.valid(r))return false;
  if(r.practiceChain!==undefined&&!sane(r.practiceChain,5))return false;
  const c=r.chron;
  return (r.race===undefined||sane(r.race,4))&&(!c||sane(c.limit,limit)&&c.limit>=r.age&&c.limit>=78&&(!r.w||r.w.limit===c.limit)&&Array.isArray(c.study)&&c.study.length===6&&c.study.every(x=>sane(x,21))&&(c.drills===undefined||sane(c.drills,2000))&&sane(c.oath,6)&&sane(c.due,2100)&&typeof c.read==='boolean'&&typeof c.echo==='string'&&typeof c.crossed==='boolean');
 }
 const extension=n=>Math.min(n,Math.max(0,limit-1-Stats.life()));
 function extend(n){s.chron.limit+=n;if(wMode())s.w.limit=s.chron.limit}
 function upcoming(age=s.age){
  return calendar[s.campaign||0].includes(age)&&!(age===40&&!s.campaign&&!s.chron.crossed)
 }
 function pending(){return s.chron.oath===1&&s.age>=s.chron.due&&s.age<=s.chron.due+2}
 function eventAt(age){
   if(upcoming(age))return 'Có biến cố';
   if(s.chron.oath===1&&age===s.chron.due)return 'Đến hẹn với Lạc Ninh';
   return ''
 }
 function crossing(){return Haven.imminent()||!!eventAt(s.age)}
 function advance(healingYear=false){
  const c=s.chron,then=s.age-1,mode=s.campaign||0;
  let details=[];
  if(!c.read&&upcoming(then)){
    let msg=miss[mode][calendar[mode].indexOf(then)];
    if(mode===2&&then===34)s.w.region[3]-=8;
    if(mode===2&&then===48)s.w.region[s.w.region.indexOf(Math.min(...s.w.region))]-=10;
    if(mode===1&&then===52){
      msg=seals()===4?'Bốn hải ấn giữ được bến cũ. Dân đảo lập hội thuyền và đặt tên ngươi cho hải đăng.':msg;
      apply(seals()===4?{good:4,coin:100}:{coin:-Math.min(s.coin,30)});
    }
    if(mode===0&&then===39||mode===0&&then===40||mode===1&&then===52)c.echo=msg;
    details.push(msg)
  }
  c.read=false;
  if(c.oath===1&&s.age>c.due+2){
    c.oath=4;details.push('Lạc Ninh rời đài sau ba mùa mưa. Trong lá thư cuối, người ấy chúc ngươi đi hết con đường mình đã chọn.');
  }
  if(details.length)s.log[0].body+=' • '+details.join(' ');
  Frontier.annual();SkyPractice.annual();
  if(typeof Festivals!=='undefined')Festivals.annual();
  PetCare.annual();RiverJobs.annual();Orders.annual();Cloister.annual();Domains.annual();SonMon.annual();Fate.annual();Haven.annual();Dao.year(healingYear);Kin37.annual();if(s.age>=c.limit)finish(outcome());
 }
 function outcome(){
   if(Free.active()&&Free.count()===Free.sites.length)return offset+6;
   const c=s.chron;return offset+(({2:1,3:2,4:3})[c.oath]||(c.echo?(seaMode()?4:5):0))
 }
 // Ordinary event XP receives campaign bonuses before conversion and a separate annual share.
 function campaignXP(pass){
   if(s.w)return ((pass||wBonus()).xp||0)+7*art(4)+3*s.w.estate[2];
   return s.sea?5+7*art(4):0
 }
 function roomAfterEvent(raw){
   return Stage27.need()-s.xp-xpGain(raw+campaignXP())-(s.insight27||0)-xpGain(annualPractice())
 }
 function yearOf(t,d,e,months=12){
   if(wMode())wYear(t,d,e,months);
   else if(seaMode())voyageYear(t,d,e,'',months);
   else year(t,d,e,0,months)
 }
 function rematchEnd(win){
  const c=s.chron;c.oath=win?2:3;s.battle=null;s.hp=Math.max(1,s.hp);
  if(win)s.won++;
  yearOf(win?'Trên đài còn hai người':'Một chiêu sau ba mươi năm',win?'Mũi kiếm vừa khều đứt sợi chỉ ở cổ tay áo, ngươi lập tức thu chiêu. Lạc Ninh nhìn vết sờn, rồi bật cười. “Ba mươi năm, ngươi vẫn nhớ.” Hai người trải hôn thư lên mặt đài. Lần này, bên dưới hai dấu chân trẻ nhỏ, mỗi người tự tay viết một chữ Giải.':'Ngươi khuỵu gối. Mũi kiếm của Lạc Ninh đã dừng ở vạt áo, đúng như lời hứa dưới gốc mai. “Ta thua rồi.” Ngươi đợi một câu đắc ý. Lạc Ninh lại ngồi bệt xuống cạnh ngươi. “Thế vừa rồi, nếu ta đứng ở chỗ ngươi, phải đỡ làm sao?”',win?{atk:8,good:3,xp:180,hp:65}:{mind:6,xp:110,hp:65})
 }
 function ribbon(tab){
   if(!alive()||Road.compulsory()||['event','duel','end'].includes(tab))return '';
   const open=upcoming(),due=pending()&&tab!=='roam'&&tab!=='oath';
   const warning=tab!=='haven'&&Haven.imminent();
   if(!open&&!due&&!warning&&s.roadTarget==null)return '';
   const link=(id,t)=>btn(id,t,'next','threadLink'+(id==='tab-oath'||id==='tab-event'?' event212':''));
   return '<div class="lifeNews">'+(warning?link('tab-haven',Haven.notice()+' · Dựng hộ trận'):'')+(open?link('tab-event',s.age+' tuổi · '+(s.age===52?'Đại triều':s.age===25?'Kỷ vật quê nhà':'Chuyện năm nay')):'')+(due?link('tab-oath','Lạc Ninh đang đợi'):'')+(s.roadTarget!=null&&tab!=='map'?link('tab-map','Đi tiếp tới '+Road.all()[s.roadTarget]):'')+(open?'<small>Tùy chọn · Qua năm, câu chuyện tự rẽ nhánh</small>':'')+'</div>'
 }
 function branches(row){
   const c=s.chron,wait=c.due-s.age,ready=pending(),canBreak=Notices.realmReady();
   const meet=c.oath===1;
   const meeting=Fate.notice()||Fate.otherNotice();
   return Kin37.row(row)+(meeting?row('tab-heart','Tình duyên · '+meeting,'Những người ngươi đã gặp','pair','Hồi đáp',false,'event212'):'')+
     row('tab-wander','Du ngoạn giang hồ',Wander.hint(),'compass','3 tháng – 1 năm',false,'prominent')+
     row('tab-train','Tu hành',canBreak?'Đã đủ tu vi để đột phá':'Bế quan, dưỡng thương, rèn căn cốt','leaf',canBreak?'Đột phá':'Vào tu luyện',false,canBreak?'event212':'')+
     (c.oath?row('tab-oath','Hẹn ước', 'Lạc Ninh · Thư dưới gốc mai'+(meet?' · '+c.due+'–'+(c.due+2)+' tuổi':''),'book',meet?(ready?'Đã tới hẹn':('Còn '+wait+' năm')):oaths[c.oath],false,'promise24'+(ready?' event212':'')):'')
 }
 function oath(){
  const foe=Clash.preview(680,48,'promise30'); const c=s.chron,n=c.oath,btns=(a,b,cls='')=>btn('pledge:'+a,b,'leaf',cls);
  let story=[
   '“Ngươi cầm lấy đầu kia, đừng để gió cuốn.” Lạc Ninh trải tờ hôn thư lên bàn đá. Dưới hai cái tên viết bằng son là hai dấu chân bé xíu. Người lớn đã bế cả hai đứa nhúng chân vào nghiên mực để thay lời ưng thuận.\n\n“Ta vừa xin mẹ cái khánh ngọc làm sính lễ.” Lạc Ninh mở tay. Khánh đã tách đôi. “Ta muốn đi học kiếm, còn ngươi hẳn cũng có việc muốn làm. Nếu vẫn muốn gặp lại, ba mươi năm sau ta chờ ngươi trên đài. Khi ấy, thắng thua gì cũng được, miễn là tự mình bước tới.”',
   'Nửa khánh theo ngươi qua bao lần đổi áo. Có bận ở quán ven đường, ngươi nghe tiếng ngọc chạm sứ, vội ngoảnh lại. Chỉ là đứa trẻ đang gõ thìa vào bát đòi thêm cơm.\n\nNăm ấy, hai người còn ngoắc tay hứa một điều. Kiếm chạm áo thì dừng. Dẫu ai thắng, người kia cũng phải còn một đôi tay lành lặn để tự viết lời mình muốn viết.',
   'Lạc Ninh ghép hai nửa khánh treo trước cửa học đường. Buổi đầu, đám trẻ cứ nhè lúc ngươi giảng đến đoạn khó mà giật dây. Ngươi tịch thu sợi dây, chúng bèn lấy sào chọc.\n\n“Ngày xưa thầy thắng thật à?” Một đứa hỏi. Lạc Ninh xoa đầu nó. “Ừ. Thắng ta một trận, rồi phải thay ta dạy cả lớp các con.”',
   'Sáng hôm sau trận đấu, Lạc Ninh đặt trước mặt ngươi một cuốn kiếm phổ, mở đúng trang có chiêu khiến ngươi ngã. Bên lề đã có ba cách hóa giải, cả ba đều bị gạch.\n\n“Ta nghĩ suốt đêm mà chưa ra. Ngươi thử xem?” Lần đầu tiên ngươi hiểu vì sao người này lại chịu đợi một đối thủ đến ba mươi năm.',
   'Lúc ngươi tới, người ta đang tháo ván đài. Ông lão quét sân lấy từ trong tay áo ra nửa chiếc khánh bọc bằng tờ lịch tàu. Một chuyến vượt biển đã được khoanh tròn.\n\nMặt sau là nét bút quen thuộc. “Ta đã đợi đủ phần mình rồi. Từ nay nếu có gặp nhau ở một bến đò, cứ gọi ta. Ta vẫn muốn biết ngươi học được chiêu gì.”',
   'Lạc Ninh đếm lại tiền sính lễ, đổi cả túi bạc lấy giấy bút và sách vỡ lòng. Đến chiều chỉ còn hai đồng, vừa đủ mua một xiên kẹo.\n\nMột đứa bé ngồi ngay dưới gốc mai tập viết tên. Nó nghiêm trang nhấc bút hỏi hai người chữ cuối nên viết thế nào. Lạc Ninh cúi xuống cầm tay nó. “Chậm thôi. Tên của mình, tự tay viết mới đẹp.”'
  ][n];
  return `<div class="sectionHead"><h2>Thư dưới gốc mai</h2><small>${oaths[n]}</small></div><div class="copy storyCopy">${Reading.html(story)}</div>
   ${n===0?'<p class="dedication">Nếu nhận lời, <strong class="instruction28">có thể tái đấu từ '+(s.age+30)+' đến hết năm '+(s.age+32)+' tuổi.</strong> Không đến cũng có đoạn kết riêng.</p>':n===1?'<p class="dedication"><strong class="instruction28">Đài mở từ '+c.due+' đến hết năm '+(c.due+2)+' tuổi</strong> · '+(pending()?'Lạc Ninh có '+foe.hp+' sinh lực, công lực '+foe.power+'.':'Còn '+(c.due-s.age)+' năm.')+'</p>':'<p class="dedication">Câu chuyện đã khép lại. Ngươi có thể tiếp tục tu hành.</p>'}
   <div class="row wrap">${!n?btns(0,'Nhận lời · 1 năm','primary')+btns(1,'Gác lại hôn ước · 1 năm'):pending()?btns(2,'Tái đấu · 1 năm','primary'):''}${n?btn('leaveBranch','Về Du ngoạn','back'):''}</div>`
 }
 
 function exercise(){
  const stage=s.chron.drills||0,hp=165+90*s.level+32*stage,power=12+5*s.level+stage*2;
  fight('Mộc nhân · Bậc '+(stage+1),false);
  Object.assign(s.battle,{tag:'exercise',pattern:stage%5,max:hp,hp,power});
  Desk.refresh()
 }
 function exercised(win){
  if(s.battle?.contest29)return Cloister.settle(win);
  const n=(s.chron.drills||0)+1;
  if(win){s.chron.drills=n;s.won++}
  s.battle=null;s.hp=Math.max(1,s.hp);
  yearOf('Diễn võ · Bậc '+n,win?'Mộc nhân thu tay, thả xuống một tấm thẻ gỗ. Trên thẻ là dấu mực của người đã vượt qua bậc này trước ngươi.':'Chuông vang trước khi đòn cuối chạm tới. Người giữ sân đặt một bát nước ấm vào tay ngươi. “Hãy thử đổi trang bị hoặc chiến thuật rồi quay lại.”',win?{xp:46,coin:realmPay(22),hp:25}:{hp:42,xp:14},Calendar22.cost.drill)
 }
 function epilogue(){
  const c=s.chron,words=[null,'Lạc Ninh chờ bên gốc mai. Người mang tin tới chỉ đem theo nửa chiếc khánh.','Khánh ngọc đã liền. Lạc Ninh thay ngươi mở cửa lớp mỗi mùa xuân.','Sau trận tỷ thí, Lạc Ninh còn cùng ngươi chép lại những thế võ cũ.','Nơi đặt đài năm xưa, một gốc mai mọc xuyên qua kẽ đá.','Hai nhà đã thôi nhắc đến hôn ước. Sách ngươi tặng ngày ấy vẫn được truyền tay.'];
  const items=[words[c.oath],c.echo,Kin37.end()].filter(Boolean).map(Reading.html);
  return items.length?'<div class="lifeEnd">'+items.join('<br>')+'</div>':''
 }
 function settings(){
   modal='battleSettings';dlg.innerHTML='<div class="spread modalHead"><h2>Chiến đấu tự động</h2>'+ib('close','close','Đóng')+'</div>'+Auto.settings();if(!dlg.open)dlg.showModal()
 }
 // Preview known deadlines and current rates without running a year or consuming RNG.
 const retreatFull=()=>s.xp>=Stage27.need();
 function retreatBlocked(){
   if(!retreatFull())return false;
   notify(Stage27.last()?(ImmortalRoad.next()?'Đã đầy tu vi. Mở Tiên lộ để xem điều kiện.':'Đã đạt kỳ cuối.'):'Đã đầy tu vi. Hãy đột phá trước khi bế quan.');
   return true
 }
 function revivalDue(age=s.age){return age>=HeartAlly.deadline(s.fate?.active)}
 function retreatReasons(watch,age,full){
   const reasons=QuietYears.stops(watch,age,full);
   if(revivalDue(age))reasons.push('đến hạn hồi sinh đạo lữ. Mở Tình duyên ngay');
   if(age>=Stats.life()-1)reasons.push('chỉ còn một năm để sống');
   if(upcoming(age))reasons.push('có biến cố cốt truyện');
   if(s.chron.oath===1&&age===s.chron.due)reasons.push('đến hẹn với Lạc Ninh');
   if(Haven.imminent(age))reasons.push('còn một năm trước kiếp nạn');
   return reasons
 }
 function confirmTraining(count,run,manual=null,watch=null){
   if(count>1&&revivalDue())return notify('Đến hạn hồi sinh đạo lữ. Mở Tình duyên ngay.');
   if(count<5&&!watch){run();return}
   const owner=s,start=s.age,c=s.chron,limit=Stage27.need()-s.xp,notes=[],rates=[];
   const lifespan=Stats.life(),annual=manual?xpGain(annualPractice()):0;
   const base=manual?18+campaignXP():0;
   let gain=0,years=0,stop='';
   const hall=(s.w?.guild||s.order20)?.hall29,q=s.dao.sys;
   for(let k=0;k<count;k++){
     const rate=trainingRate(k);
     const xp=manual?xpGain(Math.round(base*rate/100))+annual+(k?0:s.insight27||0):retreatGain(true,k);
     if(manual)rates.push(rate+'%');
     gain=Math.min(limit,gain+xp);
     const age=start+(++years);
     if(watch)stop=retreatReasons(watch,age,limit>0&&gain===limit).join(' · ');
     else if(revivalDue(age))stop='đến hạn hồi sinh đạo lữ. Mở Tình duyên ngay';
     else if(age>=lifespan-1)stop='chỉ còn một năm để sống';
     else if(upcoming(age))stop='có biến cố cốt truyện';
     else if(c.oath===1&&age===c.due)stop='đến hẹn với Lạc Ninh';
     else if(Haven.imminent(age))stop='còn một năm trước kiếp nạn';
     else if(q.busy&&age>=q.due)stop='đến hạn nhiệm vụ Hệ thống';
     else if(manual&&years>=manual.ready)stop='công pháp đủ kinh nghiệm';
     else if(limit>0&&gain===limit)stop='đầy tu vi';
     if(stop)break
   }
   const end=start+years;
   if(watch&&Haven.active())notes.push('Trong giới đến năm '+HavenClock.fmt((s.haven.clock.elapsed+years*HavenClock.quality().rate)/4)+'.');
   if(!c.read&&upcoming())notes.push('Bỏ lỡ biến cố năm '+start+' tuổi. '+miss[s.campaign||0][calendar[s.campaign||0].indexOf(start)]);
   if(c.oath===1&&end>c.due+2)notes.push('Lỡ hẹn tái đấu với Lạc Ninh.');
   if(s.order20?.parcel&&end>s.order20.parcel.due)notes.push('Thư tông môn quá hạn, mất tối đa 4 cống hiến.');
   if(hall?.task&&end>hall.task.due)notes.push('Ủy thác tông môn quá hạn, lòng người giảm 6.');
   if(s.w?.cargo&&years>=s.w.cargo.left)notes.push('Trễ chuyến hàng, mất tiền đặt cọc.');
   if(q.busy)notes.push('Nhiệm vụ Hệ thống đến hạn năm '+q.due+' tuổi, có thể bị phạt nếu chưa xong.');
   if(Haven.imminent())notes.push('Qua năm sẽ gặp kiếp nạn Phúc địa. Có thể dựng trận trước.');
   if(s.fate?.active?.fallen!==undefined)notes.push(Fate.notice()+'.');
   else if(Fate.notice()||Fate.otherNotice())notes.push('Lời mời tình duyên vẫn chờ ngươi hồi đáp.');
   if(end>=lifespan)notes.push('Năm tới bạn sẽ đến giới hạn tuổi thọ. Kiếp này sẽ kết thúc.');
   const description='Dự kiến +'+gain+' tu vi sau '+years+' năm ('+start+' → '+end+' tuổi).'+
    (stop?' Dừng khi '+stop+'.':'')+
    (manual?'\n\nHiệu suất tu vi chuyên tu từng năm: '+rates.join(' → ')+'. Bế quan và chuyên tu nối tiếp làm giảm phần tu vi từ chuyên tu 15 điểm phần trăm mỗi năm, tối thiểu 40%. Tu vi qua năm và kinh nghiệm công pháp giữ mức riêng. Làm một việc khác có tốn thời gian để về 100%.'+
     (manual.perYear[0]===manual.perYear[years-1]?'\nMỗi bộ đang luyện nhận khoảng '+manual.perYear[0]+' kinh nghiệm mỗi năm, đến khi đủ đột phá.':
      '\nKinh nghiệm từng năm của mỗi bộ đang luyện, đến khi đủ đột phá · '+manual.perYear.slice(0,years).join(' → ')+'.'):'')+
    '\n\n'+(notes.join('\n')||'Chưa có việc nào đã biết sẽ quá hạn.')+
    '\n\nƯớc tính theo chỉ số hiện tại. Biến cố hoặc nhiệm vụ có thể khiến ngươi xuất quan sớm.';
   askGame((manual?'Chuyên tu':'Bế quan')+' '+count+' năm?',description,'Bắt đầu',()=>{
     if(s===owner&&s.age===start&&alive()&&!s.battle&&!s.outcome16&&!Road.compulsory())run()
   },years*12)
 }
 function go(id,i){
   if(mode!=='play'||!s)return false;
   if(id==='battleSettings'){settings();return true}
   if(!alive()||s.battle||(Road.compulsory()&&id!=='passEncounter'))return false;
   const c=s.chron;
   
   if(Kin37.go(id,i))return true;
   if(id==='passEncounter'&&s.event!==null&&!s.campaign){s.event=null;yearOf('Rời bước','Ngươi đi tiếp, để lại một đoạn nhân duyên cho người đến sau.',{xp:8},Calendar22.cost.pass);Desk.go('tab-roam');return true}
   if(id==='pledge'){
    s.excursion=null;
    if(!c.oath&&s.wander?.scene24==='letter'&&(i===0||i===1)){
     Wander.spend();
     c.oath=i?5:1;c.due=i?0:s.age+30;
     yearOf(i?'Khánh ngọc trả người':'Lời hẹn sau ba mươi năm',i?'Hai người gỡ từng nút chỉ đỏ trên hôn thư. Lạc Ninh gói số bạc sính lễ, chỉ tay về hiệu sách đầu chợ. “Bọn trẻ vẫn phải dùng chung một quyển vỡ lòng. Mình đi mua thêm nhé?”':'Ngươi cất nửa chiếc khánh vào túi áo. Lạc Ninh gõ lên nửa còn lại một tiếng thật trong. “Để đến ngày ấy ta còn nhận ra nhau.” Hai người hẹn gặp lại lúc ngươi '+c.due+' tuổi.',i?{good:2,mind:2}:{xp:38,atk:2});
    }else if(pending()&&i===2){
     fight('Lạc Ninh',false);Object.assign(s.battle,{tag:'promise30',pattern:2,max:680,hp:680,power:48,qi:2*has(9)+has(70)});
    }else return true;
    Desk.refresh(!s.battle);return true;
   }
   if(Practice.go(id,i))return true;
   if(id==='retreat'&&[3,5,10].includes(i)||id==='untilRetreat'){
    if(retreatBlocked())return true;
    const selected=id==='untilRetreat'?QuietYears.until():null;
    if(id==='untilRetreat'&&!selected)return true;
    const watch=selected?.o,count=selected?.years??i;
    confirmTraining(count,()=>{
     if(retreatBlocked())return;
     const old=s.age,points=s.xp;
     for(let j=0;j<count&&alive();j++){
       const start=s.age;
       if(wMode()){s.w.area='train';wWork('train').options[0].cmd()}
       else if(seaMode())voyageYear('Bế quan','Gió biển tắt dần.',{xp:study(),pill:Number(s.path===1)});
       else action(0);
       if(s.age===start||QuietYears.stops(watch,s.age,retreatFull()).length||revivalDue()||retreatFull()||Road.compulsory()||Dao.justResolved()||crossing()||s.age>=Stats.life()-1)break;
     }
     if(alive()&&s.age>old){
       const delta=s.xp-points;
       const reasons=watch?retreatReasons(watch,s.age,retreatFull()):[];
       log('Xuất quan · '+(s.age-old)+' năm','Tu vi '+(delta>=0?'+':'')+delta+'. '+(reasons.length?'Dừng vì '+reasons.join(' · ')+'.':revivalDue()?'Đến hạn hồi sinh đạo lữ. Mở Tình duyên ngay.':retreatFull()?'Đã đầy tu vi.':crossing()?'Có tin mới, ngươi có thể xem hoặc tiếp tục tu luyện.':'Động phủ lại đón ánh sáng.'));
     }
     Desk.refresh(s.age>old)
    },null,watch);return true
   }
   return false
 }
 
 function voice(tab){
   let v=tab==='oath'?['Lạc Ninh','Ngươi có nhớ tiếng khánh ngày đó không? Chúng ta khi ấy sợ mình chẳng thể tự quyết chuyện gì. Giờ thì ngay cả việc có về đây hay không cũng do ngươi chọn.']:tab==='study'?['Người giữ sân','Hôm qua ta thấy con chạy khắp bờ suối để đuổi theo bóng mình. Thử bước chậm lại xem. Khi mặt nước lặng, con sẽ nhìn thấy chỗ đặt chân.']:tab==='wander'?['Kẻ dẫn đường','Từng có người bỏ cả gia tài chỉ để tìm một vòng hào quang. Ta lại thấy nó hiện ra trên vai một khách lỡ đường. Chọn cách đi của mình, rồi xem trời đất đáp lời.']:null;
   return v?'<div class="speaker"><div><b>'+v[0]+'</b><p>“'+v[1]+'”</p></div></div>':''
 }
 return {nextStory:()=>calendar[s.campaign||0].find(n=>n>s.age&&upcoming(n)),campaignXP,roomAfterEvent,exercise,exercised,epilogue,voice,init,valid,year:yearOf,advance,rematchEnd,settings,go,extend,extension,lines,upcoming,crossing,pending,branches,ribbon,school:Practice.panel,oath,outcome,eventAt,revivalDue,confirmTraining,retreatFull,retreatBlocked};
})();

'use strict';
// Tự do du hành. The site is the travel destination, land is its shrine/terrain family.
const Free=(()=>{
 const active=()=>s?.campaign===3;
 // name, terrain, shop, landscape, local encounter, resolution, bonus, guardian, art
 const sites=[
 ['Bến Sa Vân',0,'Chợ thuyền','“Của ai đánh rơi thì ghi vào đây.” Ông lái đò chỉ cuốn sổ kê dưới khuỷu, tay vẫn vá áo tơi. Ngoài bãi, cát trắng nổi từng đụn theo con nước ròng. Đã ba đêm làng chài bên kia tối đen. Chuyến chót ông chỉ chở một chiếc giỏ úp, bên trong có trăm đôi cánh cọ vào nan.','Chở chuyến đò cuối','Đò qua xoáy, ngươi ghì giỏ giữa hai gối. Vừa đến bờ, vành tre hé lên, đom đóm ùa vào ngõ, chớp hai nhịp ngắn một nhịp dài. “Cha gọi!” Một đứa nhỏ trèo lên mái thắp đèn đáp. Ông lái đò liếm bút, ghi vào cột của rơi hai chữ “nỗi sợ”.',{coin:50,good:1},'Ngư tinh dưới cầu','atlas l0'],
 ['Thạch Môn',3,'Xưởng khắc bia','Bà cụ mang hai bát cơm ra chân vách, ăn một bát, để nguội một bát. Từ vụ núi lở, con bà kẹt bên xóm đá đối diện. Vách mới chi chít sẹo búa. Bà lựa chiếc nhỏ nhất đưa ngươi. “Gõ thong thả thôi. Để nó có thì giờ trả lời.”','Gõ ba tiếng vào núi','Sau tiếng thứ ba, dưới má ngươi có gì khẽ nảy. Bà cụ cười móm mém. Hai xóm cứ thế dò tiếng búa của nhau mà đục qua mùa sương. Đá đổ, người con chui ra, búa mòn sát cán. Ngươi dựng bia chung ở cổng vừa thông. Anh xin khắc tên mẹ đầu tiên.',{ore:5,atk:2},'Thạch khôi','atlas l2'],
 ['Am Tùng',1,'Quán trà mây','Gió quất cành tùng vào hiên, sư cụ lại ngẩng lên. “Cứ ngỡ nó còn đấy.” Chuông am trôi xuống khe từ mùa lũ, người giữ rừng cũng mất hiệu báo sương độc tan. Cụ bới dưới bếp lấy ra một nắm đất sét ủ ẩm, trong lõi giấu cuộn dây.','Buộc chuông gió','Ngươi nặn chuông đất, hong bên bếp rồi treo lên cành tùng. Qua hết rét, cụ đã vá xong ba chiếc áo mà chuông vẫn câm. Sáng Thanh minh, sợi dây trong tay ngươi chợt căng. Một tiếng trong veo rơi xuống lối mòn vừa sạch sương. Dưới rừng, then cửa rút rào rào.',{mind:2,hp:36},'Tùng tinh','l1'],
 ['Vọng Hải',0,'Vựa muối','Triều chạm cửa hang, vách biển cất tiếng hát. Trên lầu, lũ trẻ đếm những cánh buồm, riêng ông gác đèn đếm tiếng gõ trong gió. Cha ông đi thuyền muối, về nhà bao giờ cũng gõ hai tiếng ngắn một tiếng dài. Đèn cạn dầu đã lâu, mặt kính vẫn sạch bong.','Thắp đèn dẫn thuyền','Ngươi châm dầu, xoay gương cho luồng sáng lướt qua đá ngầm. Đêm ấy biển vắng. Ông vẫn lên thắp mỗi chiều. Mùa bão sau, con thuyền biệt tích mười năm cập bến, muối trắng ngập boong. Hai tiếng cộc, một tiếng kéo dài trên cửa gỗ. “Cha ơi, cửa có cài đâu!”',{coin:68,ore:2},'Mãng xà biển','tidePic l0'],
 ['Lâm Khê',2,'Vườn dược','Suối chui xuống dưới thảm rêu khô. Ông hái thuốc nằm sấp ngửi đất, mũi dính đầy vụn lá. “Sen cạn bò ngược nước. Ngặt nó lại quấn lấy rễ giữ nguồn.” Trẻ trong xóm sốt đã mấy ngày, con dao trong tay ông mở ra gập vào đến nhẵn cả chốt.','Lần theo rễ sen','Lật lớp lá con, ngươi thấy vảy rồng kẹp giữa hai vòng rễ. Mũi dao vừa chạm, cả dòng nước rùng mình. Ngươi đỡ cổ tay ông, lần ra nhánh già đã tự tách, cắt vừa đủ chia khắp xóm. Hai người vun lá lấp gốc. Nước đuổi theo ướt gót chân.',{herb:7,pill:2},'Hồ ly xanh','l2'],
 ['Dốc Xích Hà',3,'Lò đúc đồng','Chiều xuống, sắc đá son nhuộm đỏ sông. Trong lò, thợ cả ho rũ bên khuôn đôi hạc. Mỗi nhà góp một món đồng cho nhà học mới, có đứa còn đem cả khoá rương. Lão chống tay đứng dậy rồi lại ngồi thụp xuống. “Giữ lửa hộ ta. Chân chúng mảnh lắm.”','Giữ lửa lò đồng','Ngươi kéo bễ theo tiếng than reo. Gần sáng, khuôn nẻ một đường, ngươi miết đất ướt vào khe rồi hãm lửa cho đồng lắng. Khuôn vỡ ra, hạc đứng cao hơn đầu lũ học trò, cánh đủ từng sợi lông. Lão dúi cho ngươi mẩu đồng ấm. Đứa mất khoá rương đòi xem trước.',{max:14,hp:14,ore:3},'Hạc lửa','tidePic l2'],
 ['Cồn Trăng',0,'Chợ đêm','Chợ đêm cong theo vành cát mới bồi. Người ta tranh nhau mua lược ngà, chén ngọc vớt dưới sông. Bà hàng chè cứ nhìn một quầng sáng mắc trong rong. “Từ hôm nó dạt vào, thằng cháu ta đi mua gừng cách ba hàng mà lạc đến canh hai.”','Vớt chiếc bóng dưới sông','Ngươi mượn lưới mau, gỡ rong từng búi. Trăng lên khỏi nước bỗng vỡ làm hai. Ngươi trả mảnh lớn cho sông, treo mảnh nhỏ trên hàng chè. Tối ấy lũ trẻ tự tìm về, đứa cháu ôm theo cả rổ gừng. Bát chè bà để phần ngươi cay đến chảy nước mắt.',{coin:30,good:3},'Ảnh nguyệt','tidePic l3'],
 ['Đài Sao',1,'Hiệu tinh bàn','Quanh chân bàn đá có chín vòng cỏ bạc. Cô bé ngồi lọt giữa, răng cắn đầu chỉ gai, tay tháo đường sao vừa nối. “Nó lại chạy rồi!” Cha em dẫn đoàn khách đi xa, để lại tinh bàn sứt góc. Mây sắp bít trời bắc mà em vẫn chưa tìm ra ngả ông về.','Vẽ lại đường sao','Ngươi phủi bụi bạc, lấy sỏi đánh dấu từng bến núi. Cô bé kéo chỉ qua chín điểm. Đầu chỉ thừa rơi vừa khít vào lỗ kim ở bến nhà. “Cha vẽ cả lượt về đây này!” Em gói cho ngươi nắm bụi bạc, dặn gặp mây dày cứ rắc lên đường.',{mind:2,coin:32},'Tinh thú','atlas l3'],
 ['Trúc Tịnh',2,'Phường làm giấy','Trên sườn núi, từng tờ giấy trúc phơi dưới hai hòn đá. Bà thợ giấy bảo qua một đêm, thư thiên hạ tự tìm đến đậu trên giấy. Riêng tờ trước nhà hoang vẫn sũng nước giữa trưa. Bà kéo ghế ra nắng. “Ngồi hong giúp ta. Người gửi chắc còn đang khóc.”','Hong một tờ giấy trắng','Nắng rút dần vào thớ trúc. “Chị ơi, gốc khế sét đánh còn đấy chứ? Em bỏ quên đôi guốc…” Ngươi gõ cửa đến cuối thôn mới gặp bà lão vừa nhìn nét chữ đã gọi tên em. Bà xin cả đôi đá chặn giấy. “Hồi nhỏ nó vẫn xỏ chân vào hai hòn này chơi bán guốc.”',{good:2,herb:3,xp:50},'Trúc yêu','atlas l1']
 ,['Tuyết Lĩnh',1,'Trạm sâm tuyết','Dưới vòm băng, hươu trắng ngoái đầu, trên gạc vướng đoạn chỉ đỏ sờn. Người coi trạm giơ cổ tay cho ngươi xem sợi giống hệt. “Dân hái sâm buộc để dễ tìm nhau. Còn thiếu lão Tề.” Khe núi rền tiếng đá lăn, hươu lại sốt ruột giậm chân.','Theo dấu hươu','Ngươi gỡ chỉ đánh dấu ngả về rồi bám dấu móng qua lớp tuyết xốp. Lão Tề kẹt chân dưới cành gãy, ôm khư khư giỏ thuốc. Nẹp xong, ngươi dìu lão về vừa lúc gió lấp khe. Hươu đã đi. Trong vết móng cuối có nhánh sâm trắng, lão cúi chào mãi.',{herb:5,hp:36},'Bạch lộc tinh','atlas l2'],
 ['Vân Quan',3,'Chợ biên ải','Mười một sợi xích còn căng, sợi thứ mười hai quất vào vách vực sau trận mưa. Một anh gánh hàng ôm gói thuốc cho mẹ, mắt dán vào đầu cầu bên kia. Ông coi ải có sẵn móc sắt. Mấy ngón tay từng bị cóng của ông cứ trượt khỏi cán.','Nối cầu treo','Buộc dây ngang lưng, ngươi lần xuống chỗ xích đập vào đá, gỡ từng sợi rễ siết quanh móc. Vừa nghe tiếng khớp sắt ăn nhau, đoàn người đã chuyền gói thuốc qua trước. Người cuối sang bờ thì tuyết rơi. Ông coi ải dùng cả hai tay nâng bát trà nóng cho ngươi.',{ore:4,coin:46},'Ưng đá','atlas l0'],
 ['Ngọc Hư',1,'Tàng thư lâu','Khách hành hương hùng hục leo theo vệt nắng, lát sau lại ngang qua gốc thông cũ. Người quét lá đã chào cùng một vị đủ sáu lần. “Thềm ở trong bóng kia. Hễ sốt ruột là hụt chân đấy.” Sau song cửa trên cao, một trang sách vừa lật.','Trèo thềm bóng','Bóng thông bò tới đâu, ngươi đặt chân tới đó. Có lần nắng rút nhanh, phải đứng thở mấy hơi bậc kế mới hiện. Trong tĩnh thất, giữa đống sách cũ có quyển ghi tên khách. Ngươi đề tên mình dưới hàng mực phai. Bên dưới vọng lên tiếng chào lần thứ bảy.',{mind:2,xp:42},'Kính linh','l1'],
 ['Hải Nguyệt',0,'Bến châu ngọc','Một vầng trăng vừa nhô ngoài khơi, một vầng đã mở mắt dưới rặng san hô. “Giao long thức rồi!” Thợ lặn ùa lên thuyền, bỏ cả giỏ ngọc lẫn chuông dẫn lối. Người canh biển điểm danh hai lượt. Giữa hai tiếng sóng, dưới đáy có tiếng chuông yếu dần.','Lặn tìm minh châu','Thắt dây vào mạn, ngươi lặn theo tiếng ngân. Mắt giao long tan thành bụi sáng, soi rõ vạt áo người thợ bị khe đá nghiến chặt. Ngươi cắt vải, kéo người theo dây lên. Đến khi nghe tiếng ho đầu tiên, tay ngươi mới buông chuông. Trong lòng tay còn một viên châu ấm.',{coin:84},'Giao long','tidePic l3'],
 ['Đào Khê',2,'Chợ rượu đào','Dưới cầu, hoa đào bơi ngược nước, quẩn quanh một chiếc hài bé xíu. Trống rước xuân vừa ngơi, từ hạ lưu vọng lên tiếng gọi mẹ. Bà hàng rượu vơ giấy hồng và sáp trên bàn dúi cho ngươi. “Lối đi ngập cả rồi. Thử hỏi đường bọn hoa xem.”','Thả thuyền hoa','Thuyền giấy chở đốm sáp rời vòng hoa, lách sát bờ đến gốc liễu. Đứa bé co ro ở đó, một chân trần tím ngắt. Ngươi bế nó lội theo đèn về đoàn rước. Mẹ con ôm nhau, bác đánh trống chuyển sang gõ thật khẽ, sợ át mất tiếng nó kể chuyện đi thuyền.',{good:2,pill:2},'Đào yêu','atlas l1'],
 ['Hắc Sa',3,'Lò luyện thiết','Gió trở, cát đen vun thành một đạo sĩ trỏ tay ra biển. Dưới ngón tay có vảy sắt và mảnh vỏ kiếm chạm hoa. Thợ lò kể họ giữ bến đã vùi binh khí trước ngày ly hương. Con cháu nay về xin nhận nhà tổ, gia phả chỉ còn nửa trang trên.','Đãi cát tìm sắt','Ngươi đãi dọc hướng tay chỉ qua mấy con triều. Dưới nền đá lộ đoản kiếm, trên vỏ khắc đủ các đời giữ bến. Thợ lò đọc giúp mấy chữ mòn. Khi người về quê đọc nối được tên ông nội, bàn tay đen rã xuống trước, rồi cả bóng đạo sĩ theo gió bay đi.',{ore:7,atk:1},'Sa ma','tidePic l2'],
 ['Long Uyên',0,'Thủy phủ','Ba hồi trống dội từ đáy vực. Ông chèo cứ để đò neo giữa khoảng nước im, vuốt bó thuốc khô treo cạnh mấy vết lõm trên mạn. “Xưa cứ đáp đúng là thủy phủ gửi thuốc lên. Làng quên mất điệu ấy lâu rồi.” Trong bờ, cơn sốt lại lan sang xóm mới.','Đáp lời trống biển','Áp tay lên gỗ, ngươi đợi hết dư âm rồi gõ hai tiếng ngắn, một tiếng dài. Nước xoay tròn, nâng lên chiếc trống thứ tư cùng từng bó thuốc bọc lá tươi. Chia xong phần các xóm, ông chèo đưa ngươi mũi dao. Hai người khắc hai vạch ngắn, một vạch dài lên mạn đò.',{herb:5,coin:42},'Hải long','tidePic l0']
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
   log('Trung tâm · Bến Sa Vân','Từ vùng đất tím giữa hai bờ Đông Tây, ngươi đặt bước đầu tiên lên đường tu. Ở Bến Sa Vân, ông lái đò trải địa đồ lên đầu gối ngươi. Mười sáu miền, mỗi miền chừa một khoảng để ghi chuyện ngươi tận tay làm. “Ở đây cũng được, đi cho thoả rồi chọn chỗ quy ẩn cũng được. Bút đây, tự ngươi viết lấy.”');
 }
 function valid(r){
   const z=r.free;
   return !r.w&&!r.sea&&z&&sane(r.job,6)&&sane(r.diff,diffNames.length)&&materialsFit(r)&&r.event===null&&sane(z.site,sites.length)&&sites[z.site][1]===r.land&&
    (z.half===null||sane(z.half,sites.length)&&distance(z.site,z.half)===1)&&Array.isArray(z.marks)&&z.marks.every(i=>sane(i,sites.length))&&new Set(z.marks).size===z.marks.length;
 }
 const jobs=()=>['Hộ tống thêm 14 linh thạch, bán nguyên liệu được giá hơn.','Mỗi lần thu hái thêm 2 sen và 1 linh đan.','Mỗi lần thu hái thêm 3 quặng.','Thêm 5 công lực ban đầu. Thắng thú giữ vùng nhận 2 sen và 2 quặng.','Hồi thêm 4 sinh lực mỗi năm, ghi địa chí nhận thêm 14 linh thạch.','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm).'].map((text,i)=>[professions[i][0],text]);
 const bonus=a=>['Hộ tống thêm 8 linh thạch','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm)','Thắng thú thêm '+xpGain(12)+' tu vi','Thắng thú thêm '+xpGain(24)+' tu vi'][a];
 const count=()=>s.free.marks.length;
 const stamped=i=>s.free.marks.includes(i);
 const region=i=>[RouteMark.scene(i)||sites[i][3],sites[i][2]+' · '+bonus(sites[i][1])+' · '+(stamped(i)?'Đã ghi địa chí':sites[i][4])];
 const gather=()=>({ore:2+gatheringBonus()+3*(s.land===3)+3*(s.job===2),herb:2+gatheringBonus()+3*(s.land===2)+2*(s.job===1),pill:Number(s.job===1)});
 const encounter=()=>{
   const n=s.free.site,scale=[.8,1,1.32,1][s.diff]*(1+n*.065);
   return {name:sites[n][7],hp:Math.round((63+s.level*65+s.won*5)*scale),power:Math.round((11+s.level*9+Math.floor(s.won/3))*scale)}
 };
 const gift=()=>({...sites[s.free.site][6],coin:(sites[s.free.site][6].coin||0)+18*(s.job===4)+12*has(28)});
 function act(i){
   if(i===9)return Seasons.travel();
   if(i===10||i===11)return Seasons.travel(i-10);
   const n=s.free.site,site=sites[n];
   if(i===6&&!stamped(n)){
     const found=Houses.encounter(Domains.here());
     s.free.marks.push(n);
     if(found)log('Đường khuất sau thác',found);
     year(site[4],site[5]+' • Địa chí '+count()+'/16',gift(),0,Calendar22.cost.record);
   }
   if(i===7)year('Thu hái ở '+site[0],'Giỏ vừa đầy, ngươi quay lại theo những nút cỏ đã thắt dọc đường.',gather(),0,Calendar22.cost.gather);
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
   return Seasons.markAction(row)+row('tab-map','Địa đồ',Domains.name(Domains.here())+' · 10 lãnh thổ, 16 địa danh','map','Lên đường')+
      row('orePit','Đào khoáng','Tìm nguyên liệu chế tác tại '+Domains.name(Domains.here()),'mountain','Vào mỏ')+
      row('act:6',site[4],stamped(i)?'Đã ghi vào địa chí':gains(gift()),'book',stamped(i)?'Đã xong':'2 tháng',stamped(i))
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
     const {years,range,rate}=air,energy=distance?RareArts.airCost(rate*distance):0;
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
   const old=s.age,from=at(),start=here();
   if(m===3){
     if(!Spirit26.spend(q.energy))return;
     reset();
     if(Free.active())Free.move(to);
     else{s.land=to;s.hike=0}
     s.roadTarget=null;
     RouteStudy.arrive();mark();
     const name=airMode().name+' · '+at();
     const body='Qua tầng mây cuối, ngươi thu linh khí, nhẹ chân đáp xuống '+at()+'. · −'+q.energy+' linh tức';
     if(q.years)Life.year(name,body,{});
     else log(name,body);
     Frontier.arrival(start);
     return {t:from+' → '+at(),body:'Đã đến '+at()+'. · '+(s.age-old)+' năm · '+q.energy+' linh tức'+HiddenRealms.discover()};
   }
   const dir=Math.sign(to-s.land);
   reset();let fee=0;
   for(let j=0;j<q.years||(!q.years&&!j);j++){
     const previous=here();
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
     if(previous!==here())RouteStudy.arrive();
     mark();s.coin-=cost;fee+=cost;
     const partial=Free.active()?s.free.half:s.hike?s.land+dir:null;
     const name=(q.lift&&!j?'Đi nhờ xe':modes[m])+' · '+at(),body=(partial!==null?'Đèn quán trọ vừa lên. Tính theo cột mốc trước sân, ngươi đã đi nửa đường tới '+all()[partial]+'.':[
       'Mây tạt ướt cả mạn. Qua khỏi dãy núi, tiếng gọi bến đã vang lên từ đầu thuyền.',
       'Đế cỏ mòn đến lớp cuối thì ngươi nghe tiếng rao bánh nóng vọng lên từ chân dốc.',
       'Vầng ngọc vụt tắt. Dưới chân ngươi, nét son của một trận đồ lạ đang nguội dần.'][m])+(cost?' · −'+cost+' linh thạch':'');
     if(!q.years)log(name,body);else Life.year(name,body,{});
     if(m!==2&&here()!==previous)Frontier.arrival(previous);
     if(compulsory()||m!==2&&Life.crossing())break;
   }
   if(m===2)Frontier.arrival(start);
   const pause=here()!==to;s.roadTarget=pause?to:null;
   const reason=s.battle?'có giao đấu':'có tin mới';
   const msg=(pause?'Dừng tại '+at()+' vì '+reason+'. Mở địa đồ để đi tiếp tới '+all()[to]+'.':'Đã đến '+at()+'.')+' · '+(s.age-old)+' năm · '+fee+' linh thạch';
   return {t:from+' → '+at(),body:msg+(here()!==start?HiddenRealms.discover():'')}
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
   if(layer===2&&Free.active()&&!Free.stamped(here()))return ['localRecord','Ghi địa chí · 2 tháng','book'];
   return ['localRoam','Du ngoạn','compass']
 }
 function crossingRisk(to){
   const warnings=[],places=all();
   let site=here();
   while(length(site,to)>1){
     site=Free.active()?Free.next(to,site):site+Math.sign(to-site);
     const chance=Frontier.risk(site);
     if(chance)warnings.push(places[site]+' '+chance+'%')
   }
   return warnings.length?'Nguy cơ phục kích dọc đường hiện tại · '+warnings.join(', '):''
 }
 function details(i){
   const [story,perk]=region(i),isHere=i===here(),f=Frontier.owner(i),dest=all()[i];
   const nextStop=Free.active()&&!isHere&&length(here(),i)>1?'Trạm đầu · '+all()[Free.next(i)]+'. ':'';
   const photo=Landscape.picture(i);
   const more=Orders.near(i).filter(name=>name!==f.name);
   const event=Atlas.news().find(x=>x.i===i);
   const live=event&&!event.done;
   const lead=f.ours?'Đồng môn':more.length?'Cùng địa bàn · '+more.join(' · '):'';
   const other=Orders.target()===i?'Điểm giao thư':Free.active()?(Free.stamped(i)?'Đã ghi địa chí':Free.sites[i][4]):'';
   const info=`<div class="facts25">
     <div>${icon('hall')}<span><small>Thế lực</small><strong>${f.name}</strong>${Frontier.warning(i)}${lead?'<em>'+esc(lead)+'</em>':''}</span></div>
     <div class="${event?'eventFact33':''}">${event?`<button data-do="atlasPreview:${i}" aria-label="Xem chuyện ${esc(event.title)}">${icon('next')}</button>`:''}${icon(event?.glyph||'book')}<span><small>Chuyện trong vùng</small><strong>${event?esc(event.title):other?esc(other):'Chưa có tin mới'}</strong>
     ${event?'<em>'+(live?'Còn '+Atlas.left()+' năm · '+esc(Atlas.prize(event)):'Đã hoàn thành')+'</em>':''}</span></div>
   </div>`;
   const air=airMode();
   const warning=crossingRisk(i);
   const options=(air?[...modes,air.name]:modes).map((n,k)=>{
      if(isHere)return '';
      const a=quote(i,k),late=live&&a.years>=Atlas.left();
      if(a.lift)n+=' · Đi nhờ chặng đầu';
      const time=a.years?a.years+' năm':'Tức thời';
      const money=k===3?a.energy+' linh tức':a.cost?a.cost+' linh thạch':'Miễn phí';
      const expected=a.lock||'Đến lúc '+(s.age+a.years)+' tuổi';
      return btn('journey:'+(10*i+k),`<i>${icon(['boat','walk25','portal25','shard'][k])}</i>
        <span><b>${n}</b><small>${time} · ${money}</small>
        ${warning&&k<2?'<small class="late25 riskStop">'+esc(warning)+'</small>':''}
        ${late&&!a.lock?'<small class="late25">Đến nơi thì sự kiện đã hết</small>':''}</span>
        <em>${expected}${icon(a.lock?'lock':'next')}</em>`,'','ride25 ride'+k,!!a.lock)
   }).join('');
   const actions=()=>{
     const a=currentLink(),possible=[a,['localRoam','Du ngoạn','compass'],['localGuild','Tông môn','hall']];
     if(Free.active()&&!Free.stamped(i))possible.push(['localRecord','Ghi địa chí · 2 tháng','book']);
     if(wMode())possible.push(['localNode','Địa mạch','shard']);
     return SkyContest.site(i)+(HiddenRealms.marker(i)?btn('realmBook','Xem bí cảnh','moon','local25 hot25'):'')+
       (live?btn('atlasPreview:'+i,event.action+' · Xem chi tiết',event.glyph,'local25 hot25',compulsory()):'')+
       possible.filter(([id],j)=>possible.findIndex(x=>x[0]===id)===j).map(([id,t,g])=>btn(id,t,g,'local25',compulsory())).join('')
   };
   const note=nextStop+(s.w?.cargo?'Đơn hàng còn '+s.w.cargo.left+' năm. ':'')+'Phi chu và bộ hành có thể dừng khi gặp biến cố. '+(air?'Truyền tống và ngự không đi thẳng.':'Truyền tống đi thẳng.');
   const airBalance=air&&!isHere?'<br>'+Spirit26.energy()+'/'+Spirit26.cap()+' linh tức':'';
   const status=isHere?'Đang ở đây':RouteStudy.seen(i)?'Đã đến':'Chưa đến';
   const compactPerk=Free.active()?perk.split(' · ').slice(0,2).join(' · '):perk;
   modal='province';
   dlg.innerHTML=`<section class="destination25" aria-label="Thông tin địa điểm">
    <div class="land25">
     <div class="banner16 routePic panorama25 ${photo}"><div><small>${icon('pin')}${status}${Orders.target()===i?' · Điểm giao thư':''}</small><h2>${esc(dest)}</h2></div></div>
     <div class="narrative25">${VanBao.newsAt(i)}<p>${esc(story)}</p>${isHere?'':RouteStudy.compare(i)}<div class="perk25">${icon('leaf')}<span>${esc(compactPerk)}</span></div></div>
     ${info}
    </div>
    <aside class="journey25">
     <header><small>${icon(isHere?'pin':'compass')}${isHere?'Việc ở đây':'Chọn cách đi'}</small><h3>${esc(at())}${isHere?'':' <span>→</span> '+esc(dest)}</h3></header>
     <div class="cost25"><span>${isHere?s.age+' tuổi':length(here(),i)+' chặng'}</span><b>${icon('coin')}<span>${s.coin} linh thạch${airBalance}</span></b></div>
     ${live&&!isHere?'<p class="route34">'+esc(Atlas.route(event))+'</p>':''}
     <div class="routes25">${isHere?actions():options}</div>
     ${isHere?'':'<p class="journeyHint25">'+esc(note)+'</p>'}
     ${isHere?'':SkyContest.site(i)}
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
   const price=WorkshopOrders.discount(VanBao.local(service(Math.max(1,Math.round(v*x.percent/100*(has(20)?.7:1))))),x.id);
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
   rows.push({name,e,run,plan,icon:tab==='house'?'home':tab==='relic'?'shard':['pill','atk','good','book','bag','crown'][i]||'shard',desc:[note||gains(earn),gains(cost)].filter(Boolean).join(' · '),lock:why||allowed(e),tag:''})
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
  return {total,rate,retail,e,jade:(x.jade||0)*n}
 }
 function transact(tab,i,n=1,expected){
  if(!alive()||s.battle||['forge','relic'].includes(tab))return;
  const x=goods(tab)[i];if(!x||x.lock)return;
  const bill=tab==='buy'?quote(x,n):null;
  if(tab==='buy'?!bill||expected&&(expected.stock!==x.stock||expected.total!==bill.total||(expected.jade||0)!==bill.jade):n!==1)return;
  return settle(tab,x,n,bill)
 }
 function settle(tab,x,n=1,bill=null){
  const effects=bill?.e||x.e;if(allowed(effects))return;
  const jade=bill?.jade||0;
  if(jade>Ferry.balance())return;
  if(jade)s.ferry.jade-=jade;
  const delta=[apply(effects),jade?'Thiên ngọc −'+jade:''].filter(Boolean).join(' · ');if(x.run)x.run(n);
  const label=({buy:n>1?'Mua sỉ':'Mua',sell:'Bán',forge:'Xưởng',house:'Xây dựng',relic:'Rèn'})[tab]+' · '+x.name+(n>1?' ×'+n+' · Giảm '+bill.rate+'%':'');
  log(label,delta);return {t:label,body:delta}
 }
 function workshop(tab,i,record,back){
   if(!['forge','relic'].includes(tab))return false;
   const x=goods(tab)[i],site=Road.here();
   if(!x||x.lock)return false;
   const current=()=>Road.here()===site?goods(tab).find(row=>row.plan===x.plan):null;
   return Blueprint.open({name:x.name,grade:Gear.plan(x.plan).grade,art:'<span class="gearIcon">'+icon(x.icon)+'</span>',record,back,
     quote:()=>{
       const y=current();
       if(y)return {lock:!!y.lock,reason:y.lock,coin:Math.max(0,-(y.e.coin||0)),
         ore:Math.max(0,-(y.e.ore||0)),herb:Math.max(0,-(y.e.herb||0))}
     },
     finish:()=>{
       const y=current();
       if(y&&!y.lock)return settle(tab,y)
     }})
 }
 return {init,valid,town,goods,transact,quote,workshop}
})();

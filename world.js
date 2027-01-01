'use strict';
const wMode=()=>s?.campaign===2;
const provinces=[
 ['Vân Kinh','Lúc cầu thứ nhất trên kênh Ngọc vừa lên đèn, cầu thứ chín đã dọn chợ. Người bán giấy đi ngược dòng, rao bản đồ cho khách lạc đường.','Mỗi chuyến hộ tống nhận thêm 17 linh thạch'],
 ['Trúc Hải','Gió lật từng tầng lá trúc. Giữa tiếng xào xạc như ai giở sách, hạc trắng đáp xuống thửa ruộng còn in dấu chân người gieo mạ.','Hái thêm 4 sen'],
 ['Lò Thiên Sơn','Tuyết rơi cách dãy lò mười dặm đã lẫn bụi than. Dọc đường đèo, trẻ con áp tai lên đá, thi xem ai nghe tiếng búa trước.','Khai thác thêm 4 quặng'],
 ['Đầm Mộng','Đêm quang, người chèo đò lấy sao dưới nước làm mốc. Gặp đêm rồng bơi ngang, cả một chòm sao dạt sang bờ bên kia.','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm)']
];
const weathers=[['Thái bình','Giá hàng ổn định.'],['Linh triều','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm).'],['Xuân muộn','Thu hái thêm 3 sen.'],['Chợ phiên','Mỗi chuyến hộ tống nhận thêm 20 linh thạch.'],['Nứt núi','Thu hái thêm 3 quặng.'],['Hàn thực','Giá sen tăng. Địch đánh mạnh hơn 10%.']];
const worldEnd=[
 ['Một mái nhà sáng đèn','Đêm tuyết, ngươi vừa giơ tay định gõ, người nhà đã kéo cửa. “Biết ngay tiếng chân mà. Vào ăn đi.” Từ dạo ấy, chiếc áo ngươi mặc khi đi khắp giang hồ vẫn treo sau cửa. Có khách đường xa hỏi phép trường sinh, ngươi lại nhích ghế, xới thêm một bát.','Có đạo lữ hoặc truyền nhân'],
 ['Chưởng môn đời cuối','Ngươi dùng quyền chưởng môn lần cuối, hạ biển cấm người ngoài. Đám trẻ ùa vào phòng sách, kéo tấm biển làm cầu trượt trên chính bậc đá ngươi từng quỳ suốt ba ngày. Trưởng lão chạy theo. Ông sợ chúng trượt phải đinh.','Đạt chức chưởng môn'],
 ['Người vá địa mạch','Bốn gói đất gửi về cùng ngày. Ngươi đổ đất vào kẽ nứt trên bản đồ, tưới nốt chén trà nguội. Một mầm cỏ xuyên qua giấy. Từ bốn châu, tin giếng đầy, lò đỏ, đồng xanh theo nhau về tới tận mùa gặt.','Cả bốn vùng đều đạt ít nhất 65 điểm phồn thịnh'],
 ['Thư sinh của muôn nhà','Sáu bản chép gửi về kể sáu chuyện, chẳng ai chịu nhận bản kia chép đúng. Ngươi giữ cả những dòng cãi nhau ngoài lề. Sách vừa đóng xong, bà bán giấy mang bút đến. “Dịch ra cho ta thêm một chuyện.”','Hoàn tất 6 chuỗi kỳ ngộ'],
 ['Thương lộ không thuế','Ngươi mua hết trạm thu phí, đem thanh chắn đường chẻ làm củi cho quán cháo. Người kéo xe gọi một bát như thường lệ. Chủ quán trả lại nửa tiền. Anh đếm đi đếm lại rồi gọi thêm một bát cho con.','Giao ít nhất 6 chuyến hàng và có 520 linh thạch'],
 ['Thiên ngoại hữu thiên','Vượt hết tầng sét, ngươi nghe tiếng mắng. “Ai vừa đánh gãy giàn mướp nhà ta?” Ngươi xắn áo dựng lại giàn cho ông lão. Chiều ấy trên thiên giới, vị tiên mới đắc đạo lĩnh tiền công bằng hai quả mướp.','Đạt cảnh giới thứ 7 và thắng lôi kiếp'],
 ['Vạn cổ cô vương','Ngươi bắt mọi con đường đi qua ngai đá. Mỗi sáng, cả thiên hạ quỳ xin lối. Một đêm ngươi cải trang đi gõ cửa, muốn nghe thử người đời kể gì về vua. Nhà nào cũng thuộc lệnh giới nghiêm ngươi ban.','Công đức từ −5 trở xuống và thắng ít nhất 6 trận'],
 ['Lời đáp của bốn mùa','Hai tiếng liền, một tiếng thưa. Đứa trẻ ngoài cửa ôm chuông Làng Dâu bọc trong hải đồ. Ngươi trải giấy lên bốn mạch đất đã liền, đặt chuông vào chỗ biển còn để trắng. Từ đầu kia con đường, có người gọi tên ngươi. Lần này ngươi kịp mở cửa trước tiếng gõ thứ ba.','Đã sống kiếp trước, khôi phục 4 mạch, có 2 tri kỷ và 8 công đức'],
 ['Cây cầu của phàm nhân','Ngươi thay một đốt trúc mục trên cầu rồi về nghỉ. Năm sau có người khác thay đốt kế. Đến khi đốt cuối cùng do tay ngươi buộc đã thôi kẽo kẹt, trẻ con vẫn chạy qua cây cầu ấy mỗi sáng đi học.','Sống tới lúc cuối đời hoặc chọn quy ẩn'],
 ['Giữa chợ có ngôi sao','Sáu pháp khí ghép vào guồng gỗ giữa chợ. Gió lên, cả trời sao quay dưới mái hiên. Bà cụ bán rau nắm tay ngươi kéo xuống thấp một chút. “Cho người ngồi xe cũng thấy với.” Ngươi cúi xuống, thấy ngôi sao đầu tiên trong mắt bà.','Rèn đủ 6 pháp khí, tu vi đạt Hóa Thần']
];
ends.push(...worldEnd.map(x=>x.slice(0,2)));
const wId=()=>s.w;
function wRoll(n){const w=s.w;w.seed=(Math.imul(w.seed,1664525)+1013904223)>>>0;return Math.floor(n*w.seed/4294967296)}
function wInit(){
 s.age=18;s.herb=4;s.ore=4;s.coin+=income(55);s.atk+=5*(s.job===3);
 s.w={seed:Math.floor(Math.random()*4294967295),area:'main',region:[55,50,50,45],renown:0,weather:0,limit:78,flags:[],marks:0,arts:[],gear:-1,inv:[],missions:0,cargo:null,profit:0,estate:[0,0,0],tower:0,sites:[0,0,0,0],choice:0,season:0,news:[],stele:0,plus:0};
 Folk.init();Guild.init();Tales.init();if(has(25))Folk.bond(0,25);if(has(26))Folk.bond(1,25)
}
const wClamp=n=>Math.max(0,Math.min(100,Math.round(n)));
const wBonus=()=>addEffects(Folk.bonus(),Guild.bonus());
function wAdjust(){
 const w=s.w;w.renown=Math.max(0,Math.round(w.renown));w.region=w.region.map(wClamp);
}
function wYear(title,body,e={},months=12){
 const w=s.w,now=s.age,pass=wBonus(),region=w.region.slice();
 const carry=w.cargo;if(carry&&carry.to===s.land&&carry.left>0&&w.area==='deliver'){
   w.cargo=null;w.missions++;w.profit+=income(carry.pay);w.renown+=3;w.region[s.land]+=6;
 }
 const e2=Calendar22.ageAfter(months)>now?
   addEffects({hp:(pass.hp||0)+4*(s.job===4)+w.estate[1]*3,xp:Life.campaignXP(pass)},e):{...e};
 if(e.bond)delete e2.bond;
 w.area='main';year(title,body,e2,(pass.coin||0)+9*art(5)+5*w.estate[0],months);
 if(!alive())return;
 if(s.age===now){wAdjust();return}
 const result=s.log[0];
 if(w.cargo&&--w.cargo.left<=0){log('Trễ hẹn','Khách đã xuống thuyền khác. Chủ bến gạch tên ngươi, giữ lại tiền đặt cọc.');w.cargo=null}
 w.sales=0;w.weather=wRoll(6);
 const i=wRoll(4);w.region[i]+=w.weather===5?-5:w.weather===4?-2:2;
 if(s.age%4===0){let j=wRoll(4);w.region[j]-=7;log('Dân tình · '+provinces[j][0],['Bà hàng cháo úp nồi. Tiền mua cả đấu hôm qua nay chỉ đủ một bơ gạo.','Đáy suối phơi trắng. Đôi hạc tha từng cọng rơm sang bờ khác làm tổ.','Xe than mắc trong tuyết. Lò cuối cùng vừa tắt, thợ đã chia nhau nhặt củi.','Sương dày đến nỗi đứng mũi chẳng thấy lái. Thuyền hàng đành thả neo giữa đầm.'][j]+' Vùng này mất 7 điểm phồn thịnh.')}
 wAdjust();Folk.tick();Guild.tick();Tales.tick();wAdjust();
 const changes=w.region.map((n,i)=>n-region[i]).filter(n=>n!==0);w.news=s.log.filter(x=>x!==result&&x.age===s.age).slice(0,4).map(x=>x.title);
 if(s.log[0]!==result){const idx=s.log.indexOf(result);if(idx>=0){s.log.splice(idx,1);s.log.unshift(result)}}
 if(s.hp<=0)check();
}
function wOpponent(hp,power,preview=true){
 const f=[.8,1,1.32,1][s.diff],max=Math.ceil(hp*f);
 const atk=Math.ceil(power*f*(s.w.weather===5?1.1:1));
 return preview?Clash.preview(max,atk):{hp:max,max,power:atk}
}
function wDuel(name,hp,power,tag){
 fight(name,false);
 Object.assign(s.battle,wOpponent(hp,power,false),{tag,pattern:wRoll(5),qi:Math.min(5,2*has(9)+art(2)+3*relic(5)),seal:false,chain:0});
}
function wVictory(b){
 const w=s.w;w.renown+=2;
 const loot={xp:has(11)*24+20*has(17),coin:32*has(40)+16*has(30),hp:30*has(33),herb:2*(s.job===3),ore:2*(s.job===3)};
 const gain=apply(loot);if(gain)log('Chiến lợi phẩm',gain);
 if(b.tag==='sky'){finish(21);return}
 const owner=b.tag.split(':')[0];if(['guild','tales','folk'].includes(owner)){({guild:Guild,tales:Tales,folk:Folk})[owner].win(b.tag);return}
 if(b.tag==='climb'){
  w.tower++;const i=w.tower;
  wYear('Vượt tầng '+i,'Trên đá hiện một dòng chữ. “'+['Ta khắc dòng này để người đến sau biết đã có kẻ lên tới đây.','Ta ngồi chờ một người. Tuyết vừa rơi.','Dấu chân ta ở tầng dưới lấp cả rồi.','Ai thắng được ta thì cứ đẩy cửa.','Mây đã ngập đến thềm. Dưới ấy còn nhà chứ?','Có người chờ ngươi về không?','Lạ thật. Ta quên mất mình giữ cửa cho ai.','Ngươi thử đẩy từ phía ấy xem. Bên ta chẳng có then cài.','Hóa ra bấy lâu người bị nhốt là ta. Đa tạ ngươi mở cửa.'][i-1]+'”',{atk:i%3===0?4:1,xp:40+5*i,coin:38+4*i,ore:3,herb:2});return
 }
 if(b.tag==='node'){wRestore();return}
 wYear('Khuất phục '+b.name,'Trà tạ ơn chuyền từ tay này sang tay khác. Đến lượt ngươi uống chỉ còn một ngụm, vẫn nóng.',{xp:32,coin:42,ore:2});
}
function wRestore(){
 const w=s.w,a=s.land;w.sites[a]=1;w.region[a]+=16;w.renown+=7;Guild.credit(3);
 wYear('Địa mạch · '+provinces[a][0],['Mực chạy đầy rãnh cầu. Tên những người gánh đá xây cầu hiện lên ngay dưới bước chân con cháu.','Một đốt trúc huýt gió. Rồi cả rừng phả ra mùi mưa đầu hạ.','Dưới núi, tim đất đập trở lại. Lửa các lò cùng cúi rạp một nhịp rồi vươn cao.','Sóng lặng. Rồng cúi chào bóng mình dưới đầm. Lần này cái bóng cũng cúi đầu.'][a],{xp:58,good:2})
}
const wTitles=['Vân Kinh','Trúc Hải','Lò Thiên Sơn','Đầm Mộng'];
const wGate=()=>[18,25,34,48,62].includes(s.age);
function wStory(){
 const p={title:'',body:'',options:[]},w=s.w,o=origins[s.origin];
 const ask=(title,body)=>Object.assign(p,{title,body});
 const choose=(t,r,e,fn,lock='')=>p.options.push({t,sub:gains(e),lock:lock||allowed(e),cmd:()=>{fn?.();wYear(t,r,e)}});
 if(s.age===18){
 ask('Địa đồ có mạch đập','Ông bán giấy giật phắt tấm địa đồ khỏi tay ngươi. “Đừng cuộn, nó đang thở.” Quả nhiên, bốn đường son phập phồng dưới thớ giấy. Ông đặt ngón tay ngươi lên một đường. Mạch yếu đến nỗi phải nín thở mới bắt được. “Đi đâu trước thì chấm vào đấy. Ta còn phải biết chỗ tìm ngươi sau này.”');
 choose('Cùng đoàn buôn vào kinh','Đoàn buôn cho ngươi đi nhờ tới Vân Kinh, đổi lại phải tính tiền cỏ cho cả đàn la. Tính xong còn dư một khoản. Bà chủ cười, đẩy sang. “Vốn đấy. Mai thử tự mua bán xem.”',{coin:78,good:1},()=>{w.estate[0]=1;w.flags.push('merchant')});
 choose('Bái sư dưới chân núi','Thầy bắt ngươi ngồi nghe suối qua một đêm gió bấc. “Đếm được mấy hơi?” Ngươi thú nhận chỉ nghe ra hơi thở của mình. Ông gật đầu trao tâm kinh, mở sẵn đúng trang ấy.',{xp:55,mind:2},()=>{s.land=2;w.flags.push('pupil')});
 choose('Chữa bệnh dọc đường','Ngươi dừng lại băng chân cho một người hái măng. Lúc ngẩng đầu, cả xóm đã ngồi chờ dưới trúc. Người xắn tay áo đến sắc thuốc cùng ngươi là '+Folk.name(0)+'.',{herb:8,good:3,pill:2},()=>{s.land=1;Folk.bond(0,22);w.flags.push('doctor')});
 choose('Đi theo ký ức kiếp trước','Vệt son len qua lau sậy ở Đầm Mộng. Ngươi chưa tới đây bao giờ, vậy mà biết dưới bậc thứ ba có hốc giấu chìa khóa. Chìa còn đó, buộc bằng sợi chỉ đỏ đã bạc.',{xp:38,ore:5,good:2},()=>{s.land=3;w.flags.push('echo');w.renown+=6},meta.lives?'':'Cần hoàn thành một kiếp');
 }
 if(s.age===25){
 ask('Kỷ vật · '+o[1],o[2]);
 choose(o[3],o[4]+' Ngươi cất kỷ vật vào chỗ cũ. Một người hàng xóm gọi trúng tên hồi nhỏ của ngươi. Chưa đi hết ngõ, ngươi đã phải quay lại chào đến lần thứ bảy.',{good:2,hp:-10,xp:45},()=>{w.region[s.land]+=10;w.renown+=9;w.flags.push('home')});
 choose('Đổi kỷ vật lấy lộ phí','Ông chủ hiệu hỏi có cần ghi tên để sau còn chuộc. Ngươi lắc đầu, nhận tiền đường. Ông vẫn buộc vào món đồ một mảnh giấy ghi ngày tháng.',{coin:120,good:-1},()=>w.flags.push('pawn'));
 }
 if(s.age===34){
 ask('Vết nứt trên giấy','Sợi chỉ khâu gáy tập bản đồ đứt phựt. Bốn vết rạn chạy ngang trang giấy. Vết rạn chạm đến đâu, tin dữ từ đó báo về. Giếng trơ đáy. Trúc chết ngọn. Than trong lò lạnh ngắt. Ông bán giấy ngồi xuống bên ngươi, đưa kim. “Vá giấy thì ta làm được. Còn những chỗ rách ngoài kia?”'+(w.flags.includes('home')?' Dưới gối, kỷ vật truyền sang tay ngươi chút hơi ấm.':''));
 choose('Vẽ lại bản đồ cùng dân làng','Ngươi trải giấy giữa sân. Người gánh nước sửa dòng suối, phu xe dịch đèo sang phía tây. Chỗ kim vừa xuyên qua, một cây cầu đã được hẹn ngày dựng. Phồn thịnh mỗi nơi tăng 8.',{good:2,coin:-92},()=>{w.region=w.region.map(n=>n+8)});
 choose('Cho thương hội thuê bản đồ','Bạc thuê bản đồ vừa đủ nặng tay thì thuyền hàng đã kín kênh kinh thành. Để kịp phiên chợ, đoàn xe mở đường tắt. Cả vạt trúc non nằm rạp dưới bánh.',{coin:185,good:-3},()=>{w.region[1]-=12;w.region[0]+=10});
 choose('Chép lại kinh mạch lên tay','Ngươi đồ từng mạch đất lên tay. Khép nét cuối, linh lực chạy một vòng bỏng rát dưới da. Từ nay mỗi khi suối cạn, ngươi biết trước ở chỗ khuỷu tay đau.',{xp:90,hp:-15,mind:1});
 }
 if(s.age===48){
 const i=w.region.indexOf(Math.min(...w.region));ask('Bát cháo ngày tuyết',provinces[i][0]+' rét đến nứt chum nước. Người đến cầu viện mang theo một bát cháo, bảo ngươi thử đếm hạt gạo. “Từng này cho một nhà một ngày. Tuyết còn rơi nửa tháng nữa.” Ngoài hiên, đứa bé đi cùng liếm chiếc thìa gỗ đã sạch bóng.');
 choose('Mở kho nuôi cả trấn','Ngươi tháo then kho, lấy luôn cánh cửa kê làm bàn đong gạo. Đêm ấy, khắp trấn có tiếng vét cơm cháy ở đáy nồi.',{coin:-159,good:4},()=>{w.region[i]+=24;w.renown+=10});
 choose('Nhờ bạn cũ giúp sức','Thư gửi đi chỉ kịp viết hai chữ “thiếu gạo”. Bạn cũ đến cùng đoàn xe, vừa phủi tuyết trên áo vừa mắng ngươi sao không viết sớm.',{good:3,xp:42},()=>w.region[i]+=20,Folk.best()?'':'Cần 1 tri kỷ');
 choose('Thu mua kho cũ','Ngươi mua dãy kho cũ khi giá xuống tận đáy. Người bán xin ở lại trông kho, tiền công chỉ cần tính bằng gạo.',{coin:190,good:-4},()=>w.region[i]-=12);
 choose('Đi phát thuốc một mình','Ngươi giắt thuốc ho trong ngực cho khỏi đông, đi hết các ngõ hẹp. Đến sáng giọng ngươi khàn hơn cả người bệnh.',{hp:-15,good:1},()=>w.region[i]+=8);
 }
 if(s.age===62){
 ask('Vị khách ngoài cửa','Người bán giấy gõ cửa. Tóc ông đen hơn buổi đầu gặp mặt, còn ngươi phải nheo mắt mới nhận ra. “Ta mang dư mười hai năm. Ngươi lấy gì đổi?”'+(w.flags.includes('pawn')?' Bên thắt lưng ông, kỷ vật ngươi bán năm xưa vẫn buộc mảnh giấy ghi ngày.':''));
 choose('Kể lại ba câu chuyện có thật','Đến chuyện thứ ba, ông đặt bút xuống ngồi nghe cho trọn. Mười hai vòng mực hiện trên cổ tay ngươi. “Để dành chuyện sau nhé.” Thọ nguyên tăng thêm 12 năm.',{mind:3},()=>Life.extend(12),Tales.solved()>=3?'':'Hoàn tất 3 chuỗi kỳ ngộ');
 choose('Đổi tu vi lấy thời gian','Ngươi đẩy tu vi qua đầu bút. Mực rút khỏi nghiên, tóc bạc rút khỏi thái dương. Thọ nguyên tăng thêm 12 năm.',{xp:-150},()=>Life.extend(12));
 choose('Để thời gian tự trôi','“Từng này đủ dùng rồi.” Ngươi tiễn ông ra ngõ. Trở vào, ngươi ngồi uống hết chén trà khi nó còn nóng.',{good:2,max:38,hp:38});
 }
 return p;
}
function wGoals(){
 const w=s.w;return [
 [Folk.family(),'Dựng mái ấm'],[Guild.rank()>=4,'Trao lại sơn môn'],[Math.min(...w.region)>=65,'Khép địa đồ'],[Tales.solved()>=6,'Chép sách'],[w.missions>=6&&s.coin>=520,'Mua lại thương lộ'],[s.level>=6,'Độ lôi kiếp'],[s.good<=-5&&s.won>=6,'Xưng vương'],[meta.lives>0&&w.sites.every(Boolean)&&Folk.best()>=2&&s.good>=8,'Gọi tên người xưa'],[true,'Trở về làm người bình thường'],[w.inv.length===6&&s.level>=5,'Đúc vòng tinh tú']
 ]
}
function wClose(){
 const p={title:'Để lại gì cho đời?',body:s.age>=s.w.limit?'Đêm cuối đời, ông bán giấy mang tới một tờ trắng. “Còn điều gì muốn nhắn người kiếp sau?”':'Ông bán giấy chờ ngươi viết dòng cuối khép lại kiếp này. Nếu còn việc trần gian, cứ gác bút quay về.',options:[]};
 wGoals().forEach(([ok,t],i)=>p.options.push({t,sub:i===5?'Trận cuối · Thất bại sẽ kết kiếp':worldEnd[i][2],lock:ok?'':worldEnd[i][2],cmd:()=>i===5?wDuel('Thiên lôi cửu sắc',1060,64,'sky'):finish(16+i)}));return p;
}
function wNeutral(t,sub,cmd,lock=''){return {t,sub,cmd,lock}}
const wMove=(area,t,sub)=>wNeutral(t,sub,()=>{s.w.area=area});
function wPage(){
 const w=s.w,land=s.land;
 if(w.marks){
  const j=(s.level-w.marks)*2;
  return {title:'Ngộ đạo · '+Stage27.title(),body:'Chọn một trong hai tâm pháp. Lựa chọn này theo ngươi đến hết kiếp.',options:[j,j+1].map(i=>wNeutral(...arts[i],()=>{w.marks--;w.arts.push(i);if(i===8)apply({max:42,hp:42});if(i===9)s.mind+=6;log('Tâm pháp',arts[i].join(' · '))}))}
 }
 if(s.age>=w.limit)return wClose();
 if(s.chron?.read&&wGate())return wStory();
 const full={folk:Folk,guild:Guild,tales:Tales}[w.area];
 let p;
 if(full)p=full.page();
 else if(w.area==='close')p=wClose();
 else if(w.area==='main'){
  const [zone,desc,boon]=provinces[land];
  return {title:zone,body:desc+' '+boon+'.',options:[
    wMove('train','Tu hành','Bế quan · Dưỡng thương · Thử thách'),
    wMove('craft','Mưu sinh','Thu hái · Hộ tống · Thương lộ'),
    wMove('folk','Nhân duyên','Gặp gỡ · Đạo lữ · Gia tộc'),
    wMove('guild','Tông môn','Nhập môn · Thăng chức · Thế lực'),
    wMove('tales','Kỳ ngộ','Điều tra những chuyện trong vùng'),
    wMove('node','Địa mạch','Bảo vệ dân · Vá địa mạch · Cứu trợ')
  ]};
 }else p=wWork(w.area);
 p.options=p.options.slice();
 if(!p.options.some(o=>o.t==='Về hành trình'))p.options.push(wMove('main','Về hành trình','Không mất năm'));
 return p;
}

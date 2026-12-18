'use strict';
const wMode=()=>s?.campaign===2;
const provinces=[
 ['Vân Kinh','Dọc kênh Ngọc có chín cây cầu. Chợ trên cầu mở từ khi đèn chưa tắt.','Hộ tống thêm 17 linh thạch'],
 ['Trúc Hải','Gió qua rừng trúc nghe như tiếng người lật sách. Mùa này hạc trắng đã về.','Hái thêm 4 sen'],
 ['Lò Thiên Sơn','Xa dãy lò rực lửa mười dặm, tuyết vẫn rơi trên những con đường mòn.','Khai thác thêm 4 quặng'],
 ['Đầm Mộng','Trên mặt nước phẳng, bóng một con rồng bơi ngang những vì sao.','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm)']
];
const weathers=[['Thái bình','Giá hàng ổn định.'],['Linh triều','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm).'],['Xuân muộn','Thu hái thêm 3 sen.'],['Chợ phiên','Hộ tống thêm 20 linh thạch.'],['Nứt núi','Thu hái thêm 3 quặng.'],['Hàn thực','Giá sen tăng. Địch đánh mạnh hơn 10%.']];
const worldEnd=[
 ['Một mái nhà sáng đèn','Đêm tuyết rơi, người trong nhà gọi ngươi trở vào ăn. Ngươi treo tấm áo giang hồ sau cửa. Năm sau, có kẻ tìm đến hỏi đường thành tiên. Ngươi đưa họ một chiếc ghế và bát canh nóng.','Có đạo lữ hoặc người thừa kế'],
 ['Chưởng môn đời cuối','Ngươi tháo tấm biển cấm người ngoài sơn môn. Đám trẻ trong vùng chạy thẳng vào thư các, nơi một đời ngươi từng phải quỳ ba ngày mới được bước chân qua.','Đạt chức chưởng môn'],
 ['Người vá địa mạch','Bốn nơi cùng gửi tới một nắm đất. Đặt cạnh nhau, bốn nắm đất tỏa mùi thơm sau mưa. Bản đồ trước mặt ngươi không còn một vết đứt nào.','Bốn vùng phồn thịnh, mỗi vùng đạt 65'],
 ['Thư sinh của muôn nhà','Các bản chép tay từ bốn châu trở về, mỗi bản kể một chuyện khác nhau về ngươi. Ngươi đóng chúng thành sách, để trống trang cuối cho người đọc.','Hoàn tất 6 chuỗi kỳ ngộ'],
 ['Thương lộ không thuế','Ngày từ giã thương hội, ngươi mua lại mọi trạm thu phí. Sáng hôm sau, chẳng ai hiểu vì sao cái giá một bát cháo lại vừa túi tiền cả người kéo xe.','Giao 6 chuyến hàng, giữ 520 linh thạch'],
 ['Thiên ngoại hữu thiên','Lên tới đầu kia lôi kiếp, ngươi bắt gặp một lão nông đang dựng lại giàn mướp vừa bị sét đánh gãy. Ngươi vén tay áo giúp ông. Hôm ấy là ngày đầu ngươi làm tiên.','Đạt cảnh giới thứ 7 và thắng lôi kiếp'],
 ['Vạn cổ cô vương','Ngai đá còn ấm khi ngươi đặt tay lên. Từ đây mọi con đường đều phải đi qua tên ngươi. Thứ duy nhất ngươi không ra lệnh được là lòng người.','Công đức ≤ −5, thắng 6 trận'],
 ['Lời đáp của bốn mùa','Đứa trẻ đến gõ cửa mang cả chiếc chuông làng và một mảnh hải đồ. Lần này ngươi đã biết đặt chúng vào đâu. Bốn mạch đất cùng đập một nhịp. Một người từng khuất sau màn sương bước ra, gọi đúng tên ngươi.','Đã sống kiếp trước, khôi phục 4 mạch, có 2 tri kỷ và 8 công đức'],
 ['Cây cầu của phàm nhân','Không ai nhớ người đầu tiên bắc cây cầu trúc qua kênh. Họ chỉ biết cây cầu chưa bao giờ gãy. Mỗi năm, lại có một người qua đường tự nguyện thay một đốt già.','Sống tới lúc cuối đời hoặc chọn quy ẩn'],
 ['Giữa chợ có ngôi sao','Sáu món pháp khí được gắn lên một vòng gỗ quay trước sân. Khi gió nổi, trong vòng gỗ ấy hiện lên cả bầu trời. Bao nhiêu người đã chen nhau đến xem buổi tối đầu tiên không có mây.','Rèn đủ 6 pháp khí, tu vi đạt Hóa Thần']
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
function wYear(title,body,e={}){
 const w=s.w,now=s.age,pass=wBonus(),region=w.region.slice();
 const carry=w.cargo;if(carry&&carry.to===s.land&&carry.left>0&&w.area==='deliver'){
   w.cargo=null;w.missions++;w.profit+=income(carry.pay);w.renown+=3;w.region[s.land]+=6;
 }
 const e2=addEffects({hp:(pass.hp||0)+4*(s.job===4)+w.estate[1]*3,xp:(pass.xp||0)+7*art(4)+3*w.estate[2]},e);
 if(e.bond)delete e2.bond;
 w.area='main';year(title,body,e2,(pass.coin||0)+9*art(5)+5*w.estate[0]);
 if(!alive())return;
 const result=s.log[0];
 if(w.cargo&&--w.cargo.left<=0){log('Trễ hẹn','Khách đã lên chuyến khác. Ngươi mất tiền đặt cọc.');w.cargo=null}
 w.sales=0;w.weather=wRoll(6);
 const i=wRoll(4);w.region[i]+=w.weather===5?-5:w.weather===4?-2:2;
 if(s.age%4===0){let j=wRoll(4);w.region[j]-=7;log('Dân tình · '+provinces[j][0],['Giá gạo tăng. Các lều cháo bên sông đã hết gạo.','Nước suối cạn. Hạc trắng bay sang bờ khác.','Tuyết lấp lối vận chuyển. Các xưởng phải ngừng lò.','Sương che lối. Thuyền hàng bỏ neo giữa đầm.'][j]+' Phồn thịnh −7.')}
 wAdjust();Folk.tick();Guild.tick();Tales.tick();wAdjust();
 const changes=w.region.map((n,i)=>n-region[i]).filter(n=>n!==0);w.news=s.log.filter(x=>x!==result&&x.age===s.age).slice(0,4).map(x=>x.title);
 if(s.log[0]!==result){const idx=s.log.indexOf(result);if(idx>=0){s.log.splice(idx,1);s.log.unshift(result)}}
 if(s.hp<=0)check();
}
function wOpponent(hp,power,preview=true){
 const f=[.8,1,1.32][s.diff],max=Math.ceil(hp*f);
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
  wYear('Vượt tầng '+i,'Trên đá hiện một dòng chữ. “'+['Đi một bước, đừng hỏi núi cao bao nhiêu.','Đứng yên cũng là một lựa chọn.','Ta đã đợi ngươi từ ngày tuyết đầu tiên.','Người thắng có quyền mở cửa.','Dưới chân ngươi là mây.','Có ai ở nhà chờ ngươi không?','Ta đã quên mình canh giữ thứ gì.','Cánh cửa cuối cùng không có khóa.','Thì ra ngươi tới đây để mở cửa cho ta.'][i-1]+'”',{atk:i%3===0?4:1,xp:40+5*i,coin:38+4*i,ore:3,herb:2});return
 }
 if(b.tag==='node'){wRestore();return}
 wYear('Khuất phục '+b.name,'Người trong trấn đem trà đến tạ ơn.',{xp:32,coin:42,ore:2});
}
function wRestore(){
 const w=s.w,a=s.land;w.sites[a]=1;w.region[a]+=16;w.renown+=7;Guild.credit(3);
 wYear('Địa mạch · '+provinces[a][0],['Mực chảy qua các rãnh đá. Hàng nghìn cái tên hiện ra dưới cầu.','Bụi trúc đầu tiên thở ra một đám mây nhỏ.','Trái tim dưới núi đập đều. Cả dãy lò tắt lửa trong một nhịp.','Mặt đầm phẳng lại. Rồng cúi đầu chào cái bóng dưới nước.'][a],{xp:58,good:2})
}
const wTitles=['Vân Kinh','Trúc Hải','Lò Thiên Sơn','Đầm Mộng'];
const wGate=()=>[18,25,34,48,62].includes(s.age);
function wStory(){
 const p={title:'',body:'',options:[]},w=s.w,o=origins[s.origin];
 const ask=(title,body)=>Object.assign(p,{title,body});
 const choose=(t,r,e,fn,lock='')=>p.options.push({t,sub:gains(e),lock:lock||allowed(e),cmd:()=>{fn?.();wYear(t,r,e)}});
 if(s.age===18){
 ask('Địa đồ có mạch đập','Ông lão bán giấy trải tấm địa đồ lên chiếc bàn gỗ xước. Bốn vùng đất hiện ra, mỗi nơi có một nét mực đỏ khẽ phập phồng như mạch dưới da. Ông bảo đã đi qua cả Tứ Châu, nhưng chưa từng chọn thay ai con đường phải bước. Ngươi đặt tay lên mép giấy; mực liền lan về phía đầu ngón tay. “Ta chỉ bán giấy. Đời mình, ngươi tự viết.”');
 choose('Cùng đoàn buôn vào kinh','Ngươi theo đoàn xe đến Vân Kinh, học cách cân hàng, tính đường và mặc cả giữa những thương nhân lão luyện. Phần vốn ban đầu đủ thuê một phòng trọ sát khu chợ, nơi mỗi sáng tiếng rao hàng đánh thức ngươi trước cả tiếng chuông thành.',{coin:78,good:1},()=>{w.estate[0]=1;w.flags.push('merchant')});
 choose('Bái sư dưới chân núi','Vị thầy ẩn cư dưới chân núi thử ngươi bằng một đêm ngồi giữa gió lạnh. Sáng ra, ông trao cuốn tâm kinh đã sờn góc, dặn hãy đọc chậm từng trang rồi quay lưng vào rừng. Ngươi giữ lời, ở lại bên suối tập thở theo nhịp nước.',{xp:55,mind:2},()=>{s.land=2;w.flags.push('pupil')});
 choose('Chữa bệnh dọc đường','Ngươi dừng chân ở những thôn xóm ven đường, hái thuốc, sắc thang và chỉ người bệnh cách chăm vết thương. Trong rừng trúc, ngươi gặp '+Folk.name(0)+'.',{herb:8,good:3,pill:2},()=>{s.land=1;Folk.bond(0,22);w.flags.push('doctor')});
 choose('Đi theo ký ức kiếp trước','Ngươi lần theo vệt son đang chảy trên địa đồ. Nó dừng ở Đầm Mộng, nơi lau sậy che kín lối xuống bến cũ. Cảnh vật khiến ngươi thấy thân thuộc dù chưa từng đặt chân tới; một tiếng gọi mơ hồ vọng lên từ mặt nước. Ký ức kiếp trước để lại hướng đi, còn bước tiếp hay không là do ngươi.',{xp:38,ore:5,good:2},()=>{s.land=3;w.flags.push('echo');w.renown+=6},meta.lives?'':'Cần hoàn thành một kiếp');
 }
 if(s.age===25){
 ask('Kỷ vật · '+o[1],o[2]);
 choose(o[3],o[4]+' Ngươi đặt kỷ vật lại đúng nơi cất giữ, dù cạnh viền đã sờn theo năm tháng. Người trong vùng nhận ra ngươi, có người gọi tên, có người chỉ lặng lẽ nhường lối. Những câu chuyện cũ trở lại trong tiếng cửa mở và mùi khói bếp. Từ nay dân trong vùng nhận ra ngươi.',{good:2,hp:-10,xp:45},()=>{w.region[s.land]+=10;w.renown+=9;w.flags.push('home')});
 choose('Đổi kỷ vật lấy lộ phí','Ngươi trao món đồ cho người buôn, nhận tiền đi đường rồi rời quán trước khi đổi ý. Suốt chuyến đi, bàn tay vẫn nhiều lần tìm đến ngăn túi cũ. Nơi đó giờ trống không, chỉ còn nếp vải hằn lại hình dáng món đồ đã theo ngươi qua bao năm.',{coin:120,good:-1},()=>w.flags.push('pawn'));
 }
 if(s.age===34){
 ask('Vết nứt trên giấy','Đêm ấy, đường chỉ khâu trên địa đồ bật tung, để lộ những vết rạn mảnh chạy khắp Tứ Châu. Mỗi vùng đều có một địa mạch yếu dần; đất khô, suối cạn, lò tắt lửa. Người bán giấy năm xưa tìm đến, đặt tấm bản đồ rách trước mặt ngươi và nhờ ngươi dò nguyên do. Ngươi nhớ từng con đường đã đi qua, nhưng lần này phải chọn cách cứu cả vùng đất.'+(w.flags.includes('home')?' Kỷ vật dưới gối vẫn còn ấm.':''));
 choose('Vẽ lại bản đồ cùng dân làng','Ngươi mời người các vùng cùng ngồi xuống, hỏi họ đường nước đổi dòng và lối núi nào đã sạt. Mỗi người góp một nét, sửa một địa danh, ghi thêm nơi cần khơi giếng hay dựng cầu. Khi bản đồ mới hoàn thành, đường nối giữa bốn phương đã rõ ràng hơn. Phồn thịnh mỗi nơi tăng 8.',{good:2,coin:-92},()=>{w.region=w.region.map(n=>n+8)});
 choose('Cho thương hội thuê bản đồ','Thương hội trả bạc để dùng đường đi trên bản đồ. Thuyền buôn sớm ken kín kênh, hàng hóa đổ về kinh thành, nhưng đoàn xe cũng chặt lối xuyên rừng trúc để đi nhanh hơn. Ngươi nhận tiền thuê, nhìn những vệt bánh xe in dày trên con đường vốn yên tĩnh.',{coin:185,good:-3},()=>{w.region[1]-=12;w.region[0]+=10});
 choose('Chép lại kinh mạch lên tay','Ngươi đặt tấm địa đồ cạnh đèn, lần theo các vết nứt rồi chép đường kinh mạch lên cánh tay. Nét cuối vừa khép, linh lực chạy thành vòng dưới da, hiện rõ mối liên hệ giữa những vùng đất. Cơn đau buốt nhắc ngươi rằng bản đồ giờ đã nằm ngay trên thân mình.',{xp:90,hp:-15,mind:1});
 }
 if(s.age===48){
 const i=w.region.indexOf(Math.min(...w.region));ask('Bát cháo ngày tuyết',provinces[i][0]+' vừa trải qua một mùa lạnh kéo dài. Kho thóc đã cạn, vài mái nhà sập dưới tuyết, trẻ nhỏ ho suốt đêm. Người quen từ phương xa tìm đến, đặt trước mặt ngươi một bát cháo loãng rồi hỏi có thể giúp mấy gia đình cầm cự đến ngày tan băng không. Ngoài cửa, dân làng đang chuyền củi cho nhau qua con ngõ phủ trắng.');
 choose('Mở kho nuôi cả trấn','Ngươi mở kho, chia gạo và củi theo từng nhà, dặn mọi người lấy vừa đủ dùng rồi báo lại khi đường bị tuyết vùi. Không ai giữ tờ ghi nợ; người nhận được phần ăn quay sang giúp nhà bên cạnh nhóm bếp. Qua vài ngày, khói lại bốc lên từ những mái nhà trong trấn. Phồn thịnh vùng suy yếu nhất tăng 24.',{coin:-159,good:4},()=>{w.region[i]+=24;w.renown+=10});
 choose('Gọi cố nhân giúp sức','Ngươi gửi lời nhắn đến những người từng cùng mình đi qua các vùng đất. Người đầu tiên gõ cửa mang một cái nồi, người tiếp theo vác bao gạo trên vai. Chẳng mấy chốc, căn bếp chung đỏ lửa, mọi người thay nhau nấu và chuyển thức ăn đến nhà neo người. Phồn thịnh tăng 20.',{good:3,xp:42},()=>w.region[i]+=20,Folk.best()?'':'Cần 1 tri kỷ');
 choose('Thu mua kho cũ','Ngươi dùng bạc mua lại những kho hàng bỏ không, sửa cửa và sang nhượng cho người có thể trữ lương thực. Một số căn nhà trống cũng đổi chủ theo cách ấy. Việc mua bán giúp ngươi thu lời, song không đủ bù những mái nhà đã đóng cửa vì thiếu ăn. Phồn thịnh giảm 12.',{coin:190,good:-4},()=>w.region[i]-=12);
 choose('Đi phát thuốc một mình','Ngươi mang thuốc ho và củi khô đến từng nhà, dừng lại lâu hơn ở những căn có trẻ nhỏ. Một nồi cháo gừng được đặt lên bếp đầu ngõ, rồi hàng xóm lần lượt đem thêm rau và nước. Chuyến đi khiến ngươi kiệt sức, nhưng đêm ấy cả xóm đều có bữa nóng. Phồn thịnh tăng 8.',{hp:-15,good:1},()=>w.region[i]+=8);
 }
 if(s.age===62){
 ask('Vị khách ngoài cửa','Người bán giấy trở về, trẻ hơn buổi gặp đầu tiên. Ông ta muốn một câu chuyện để đổi lấy mười hai năm tuổi thọ.'+(w.flags.includes('pawn')?' Trên thắt lưng ông có kỷ vật ngươi từng bán.':''));
 choose('Kể lại ba câu chuyện có thật','Ông vẽ thêm mười hai vòng tuổi lên cổ tay ngươi. Thọ nguyên tăng thêm 12 năm.',{mind:3},()=>Life.extend(12),Tales.solved()>=3?'':'Hoàn tất 3 chuỗi kỳ ngộ');
 choose('Đổi tu vi lấy thời gian','Sóng tóc bạc rút khỏi thái dương. Thọ nguyên tăng thêm 12 năm.',{xp:-150},()=>Life.extend(12));
 choose('Để thời gian tự trôi','Ngươi tiễn khách về trước lúc mặt trời lặn.',{good:2,max:38,hp:38});
 }
 return p;
}
function wGoals(){
 const w=s.w;return [
 [Folk.family(),'Dựng mái ấm'],[Guild.rank()>=4,'Trao lại sơn môn'],[Math.min(...w.region)>=65,'Khép địa đồ'],[Tales.solved()>=6,'Chép sách'],[w.missions>=6&&s.coin>=520,'Mua lại thương lộ'],[s.level>=6,'Độ lôi kiếp'],[s.good<=-5&&s.won>=6,'Xưng vương'],[meta.lives>0&&w.sites.every(Boolean)&&Folk.best()>=2&&s.good>=8,'Gọi tên người xưa'],[true,'Trở về làm người bình thường'],[w.inv.length===6&&s.level>=5,'Đúc vòng tinh tú']
 ]
}
function wClose(){
 const p={title:'Để lại gì cho đời?',body:s.age>=s.w.limit?'Đêm cuối đời đã tới. Chọn bút tích muốn lưu lại cho kiếp sau.':'Lựa chọn dưới đây sẽ khép lại kiếp này. Ngươi có thể trở về để tiếp tục tu hành.',options:[]};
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
    wMove('guild','Tông môn','Nhập môn · Tấn thăng · Thế lực'),
    wMove('tales','Kỳ ngộ','Điều tra những chuyện trong vùng'),
    wMove('node','Địa mạch','Bảo hộ · Trấn mạch · Cứu tế')
  ]};
 }else p=wWork(w.area);
 p.options=p.options.slice();
 if(!p.options.some(o=>o.t==='Về hành trình'))p.options.push(wMove('main','Về hành trình','Không mất năm'));
 return p;
}

Object.assign(labels,{herb:'Sen',ore:'Quặng',bond:'Tình nghĩa'});
const seaMode=()=>s?.campaign===1,art=i=>Number(!!(s?.sea||s?.w)?.arts.includes(i));
const island=()=>s.sea,season=()=>((s.age-16)%4),seals=()=>island().steps.filter(v=>v===3).length;
function setupSea(){
 s.sea={steps:[0,0,0,0],friends:[0,0,0,0],flags:[],arts:[],base:[0,0,0],comp:-1,marks:0,route:'port',abyss:0,trade:0,loot:0,rank:0,inv:[],gear:-1,visits:0};
 s.herb=3;s.ore=3;s.coin+=income(40);s.atk+=5*(s.job===3);
 s.sea.friends[0]+=2*has(25);s.sea.friends[3]+=2*has(26);
 log('Bức thư gửi người còn sống','Triều đen sẽ nhấn chìm quần đảo năm ngươi 52 tuổi. Ngươi có thể tìm bốn hải ấn trước lúc ấy hoặc đợi xem bến cảng đổi thay.');
}
const affinity=i=>island().comp===i;
const earnings=()=>37+22*has(22)+18*(s.job===0)+20*(s.land===0)+26*(season()===0)+12*affinity(0);
const study=()=>24+Stats.practice()+s.mind+16*has(14)+18*(s.land===3)+20*(season()===3)+14*(s.job===5)+island().base[2]*7;
const harvest=()=>[2+3*(s.land===1)+3*(season()===1)+2*(s.job===1),2+3*(s.land===2)+3*(season()===2)+2*(s.job===2)];
function gains(e){return Object.entries(e).filter(([k,v])=>v).map(([k,v])=>labels[k]+' '+(v>0?'+':'')+(k==='xp'?xpGain(v):k==='coin'?income(v):v)).join(' · ')}
function addEffects(...args){let obj={};for(let a of args)for(let k in a)obj[k]=(obj[k]||0)+a[k];return obj}
function allowed(e){
 for(let [k,v] of Object.entries(e))if(v<0&&['pill','coin','ore','xp','herb'].includes(k)&&s[k]+v<0)return 'Cần '+(-v)+' '+labels[k].toLowerCase();
 return '';
}
function voyageYear(t,r,e={},flag=''){
 const z=island(),a=s.land;
 if(allowed(e))return;
 if(flag)z.flags.push(flag);if(flag==='deer')r+=' • '+(Gear.giveEgg(28)||'Ngươi đã có Bạch Lộc hoặc trứng trong ổ.');
 let effects={...e};
 if(e.bond){
  const f=z.friends[a],v=e.bond+has(28)+Number(s.job===4);z.friends[a]+=v;
  r+=' '+isles[a][1]+' +'+v+' tình nghĩa.';
  [2,4,6].forEach((n,i)=>{if(f<n&&z.friends[a]>=n)r+=' “'+letters[a][i]+'”'});
  delete effects.bond;
 }
 z.route='port';
 year(t,r,addEffects(effects,{xp:5+art(4)*7,hp:4*(s.job===4)+3*z.base[1]+4*affinity(1),herb:z.base[1]>=2?1:0}),art(5)*9+z.base[0]*8);
}
const mainYears=[16,20,25,30,36,43,49];
function seaPage(){
 const z=island(),a=s.land,[place,npc,role,bonus,quest,boss]=isles[a];
 let p={title:place,body:'',options:[],land:a};
 const c=(t,sub,cmd,lock='')=>p.options.push({t,sub,cmd,lock});
 const y=(t,r,e,flag='',lock='')=>c(t,gains(e),()=>voyageYear(t,r,e,flag),lock||allowed(e));
 const to=(t,sub,v)=>c(t,sub,()=>z.route=v);
 const back=()=>to('Về bến','Không mất năm','port');
 if(z.marks){
 p.title='Ngộ đạo · '+Stage27.title();p.body='Chọn một tâm pháp đi theo ngươi đến hết kiếp. Không tốn năm.';
 const pair=(s.level-z.marks)*2;
 for(let i of [pair,pair+1])c(...arts[i],()=>{z.arts.push(i);z.marks--;if(i===8)apply({max:42,hp:42});if(i===9)s.mind+=6;log('Ngộ đạo',arts[i].join(' · '))});
 return p;
 }
 if(s.age===52&&s.chron?.read||z.route==='last'){
 p.land=3;p.title=s.age>52?'Những bến cảng hồi sinh':'Đêm triều chạm trời';p.body=(s.age>52?'Sau cơn đại triều, các đảo tìm đường gây dựng lại bến.':'Sóng đầu tiên sắp tới.')+' Ngươi đã giữ '+seals()+'/4 hải ấn. Một lựa chọn sẽ định đoạt số phận của những người còn ở đây.';
 const end=(t,i,ok,need)=>c(t,'Khép lại kiếp này',()=>finish(i),ok?'':need);
 end('Vẽ hải đồ thứ năm',15,seals()===4&&meta.lives>0&&s.good>=8&&z.flags.includes('memory'),'4 ấn · 8 công đức · nhớ kiếp trước lúc nhập thế');
 end('Cùng bốn người bạn hát gọi kình ngư',11,seals()===4&&Math.min(...z.friends)>=4,'4 ấn · tình nghĩa mỗi người ≥ 4');
 end('Cho cả thành cất cánh',12,seals()===4&&Math.min(...z.base)>=2,'4 ấn · cả 3 công trình bậc 2');
 end('Ký giao ước miễn thuế',10,seals()===4&&s.coin>=300&&z.trade>=3,'4 ấn · 300 linh thạch · 3 chuyến hàng');
 end('Độc chiếm đường biển',14,seals()===4&&s.good<=0,'4 ấn · công đức ≤ 0');
 c('Đương đầu với thần triều','Trận quyết chiến · Thắng để cứu bốn đảo',()=>challenge('last'),seals()===4?'':'Cần 4 ấn');
 if(s.age!==52)back();else if(seals()<4)end(seals()?'Đưa những người còn lại rời đảo':'Gửi lá thư cuối',seals()?9:8,true);
 return p;
 }
 if(s.chron?.read&&mainYears.includes(s.age)){
 p.land=[0,1,0,2,3,0,3][mainYears.indexOf(s.age)];
 if(s.age===16){
 p.title='Thư từ một hòn đảo đã chìm';p.body='Người đưa thư đứng trên bến trong lúc triều rút, nước nhỏ khỏi tay áo thành những vệt đen trên ván gỗ. Ngươi vừa định hỏi đường thì hắn đã tan vào màn sương mặn. Phong thư còn lại đề năm ngươi 52 tuổi, giấy sũng nước nhưng nét chữ bên trong giống hệt tay ngươi. “Đừng để người trên bờ quên tên người dưới nước.” Ngoài khơi, những mái nhà chìm thoáng hiện dưới mặt sóng. Lá thư không nói ai còn sống, chỉ để lại một lời nhắn và nhiều năm để tìm câu trả lời.';
 y('Đưa thư đến hội thuyền','Hải Đường cho ngươi chỗ ở trên tàu và một phần lợi nhuận.',{coin:50,good:1},'crew');
 y('Học bí quyết in chìm trong giấy','Nước mặn hiện lên hình một vòng kinh mạch.',{xp:55,mind:2},'ink');
 y('Nhớ lại người viết thư','Ngươi nhớ tiếng chuông và một cái tên. Làng Dâu.',{good:2,pill:1},'memory',meta.lives?'':'Cần kết thúc ít nhất một kiếp');
 }
 if(s.age===20){
 p.title='Chiếc thuyền đầy hạt giống';p.body='Nước lên sớm, tràn qua bậc đá trước khi dân làng kịp chuyển hết đồ lên cao. Chiếc thuyền chở hạt giống cuối cùng đã dạt vào kho của thương hội, cửa đóng kín và lính canh đứng thành hàng dưới mái hiên. Sau cánh cửa, ngươi nghe tiếng móng hươu cào lên gỗ, mỗi lúc một gấp. Những bao giống ấy có thể nuôi cả đảo qua mùa tới; cũng có thể bị nước cuốn mất nếu chần chừ. Mùi bùn mặn dâng lên quanh chân, còn người trên bờ đang chờ ngươi quyết định.';
 y('Phá khóa, để hươu dẫn dân làng vào kho','Bạch Lộc dẫn mọi người vào kho, rồi chỉ ngươi một ổ trứng dưới mái hiên.',{hp:-12,good:2},'deer');
 y('Mua lại hạt giống','Chủ kho giao cả chìa khóa. Có cả hạt sen đỏ và đá núi lửa trong bao.',{coin:-84,ore:5,herb:7,good:2},'seed');
 y('Dẫn thương hội đến bán đấu giá','Ngươi được chia phần đầu tiên.',{coin:90,good:-2},'guild');
 }
 if(s.age===25){
 const o=origins[s.origin];p.title='Cố hương · '+o[0];p.body=o[2]+' Gió biển kéo mùi muối len qua những con ngõ quen, làm ký ức cũ hiện về rõ đến nhói lòng. Người trong làng vẫn nhận ra ngươi, nhưng chẳng ai biết chuyến trở về này sẽ kéo dài bao lâu. Kỷ vật năm xưa nằm giữa những dấu chân mới trên cát. Ngươi có thể mang nó theo như chiếc la bàn, hoặc để thủy triều giữ lại điều thuộc về quá khứ.';
 y(o[3],o[4]+' Kỷ vật hóa thành la bàn giúp tìm thêm chiến lợi phẩm ở bí cảnh.',{good:2,hp:-10},'compass');
 y('Để kỷ vật theo thủy triều','Ngươi nhìn đến khi bàn tay đã trống không. Từ đó không gì còn níu chân ngươi.',{xp:80,coin:45,good:-1},'drift');
 }
 if(s.age===30){
 p.title='Tấm biển cấm người lên bờ';p.body='Tấm biển mới dựng chắn ngang bến, mực còn bóng dưới màn mưa. Hội thuyền ra luật: chỉ người giữ hải ấn mới được đưa dân qua eo biển. Đã có '+seals()+' đảo giao ấn cho ngươi. Phía bên kia, những người không giấy phép ôm con nhỏ đứng chen dưới mái chèo úp, nhìn ánh đèn thành xa dần. Thuyền tuần tra đang quay đầu về bến; một lời bảo lãnh có thể mở lối, nhưng cũng đặt ngươi trước luật lệ mà hội thuyền vừa ban.';
 y('Bảo lãnh người không có giấy','Những người qua eo tặng lại ngươi khoáng thạch từ quê nhà.',{ore:7,good:3},'vouch',seals()>=1?'':'Cần 1 hải ấn');
 y('Nhận việc tuần tra','Năm ấy không còn thuyền nhỏ nào qua eo.',{coin:110,atk:4,good:-3},'guard');
 y('Ngồi thuyền con qua đường vòng','Khi nước cạn nhất, ngươi phát hiện một lối bí mật.',{xp:65,hp:-12},'pass');
 }
 if(s.age===36){
 p.title='Đảo thứ năm';p.body='Trong giấc ngủ, ngươi đứng trên bờ cát giữa biển khơi. Một cây đa mọc rễ xuống tận đáy nước, tán lá che khuất cả đường chân trời. Mẹ đang phơi áo dưới gốc cây, như thể chưa từng rời ngôi làng xa xưa. Bà nhìn ngươi và nói: “Đừng tỉnh”. '+(z.flags.includes('memory')?'Bà gọi đúng đạo danh của kiếp trước.':'Ngươi không nhớ tên ngôi làng.')+' Sóng vỗ quanh rễ cây, mang theo tiếng gọi từ những hòn đảo đã chìm. Ngươi muốn níu giấc mộng này thêm một chút, hay thức dậy với điều mình còn nhớ?';
 y('Kể lại tên những người đã mất','Gốc đa mọc thêm bốn chiếc rễ, vươn đến bốn hòn đảo.',{good:3,mind:2},'roots');
 y('Hái quả chín trên ngọn','Khi tỉnh, vị ngọt vẫn ở trên môi. Cây đa không còn.',{max:40,hp:40,good:-2},'fruit');
 }
 if(s.age===43){
 p.title='Đêm kiểm đèn';p.body='Đêm xuống, thủy thủ lần lượt thắp đèn dọc bến cảng, mỗi ngọn lửa dành cho một người từng ra khơi. Gió lùa qua những mái lều, làm ánh sáng nghiêng ngả như sắp tắt. Những chiếc thuyền trở về nối nhau cập bờ; có người nhận ra tên bạn mình, có người chỉ lặng nhìn mặt nước. Những ai còn sống đều tìm về nơi có ánh sáng. Thành đang thiếu chỗ trú và thuốc men, nhưng cửa bến vẫn rộng mở trước mọi người. Ngươi có thể đón họ, chia phần cứu trợ, hoặc thu phí cập bến.';
 y('Đón họ vào thành','Tất cả cùng dựng lều, chẳng ai hỏi ngươi sẽ trả công ra sao.',{good:2,ore:5,herb:5},'welcome',z.base.some(v=>v>=1)?'':'Cần xây một công trình');
 y('Chia thuốc và lương khô','Một bà cụ tháo chiếc vòng tay cho ngươi, bên trong khắc một bài tâm pháp.',{pill:-2,xp:115,good:3},'relief');
 y('Thu phí cập bến','Đèn tắt dần ngoài khơi.',{coin:140,good:-3},'fee');
 }
 if(s.age===49){
 p.title='Còn ba mùa nước';p.body='Thư báo từ tương lai đến trong một ống tre bị muối ăn gần thủng. Vết mực cuối đã nhòe, nhưng dòng trước vẫn rõ: ba năm nữa triều sẽ chạm trời. Ngươi nhìn ra bến, nơi thuyền bè đang được kéo lên cao hơn từng ngày. Trong kho còn thuốc, quặng và vài món có thể biến thành giáp; thời gian thì không thể tích trữ. Có thể chuẩn bị để cứu người qua mùa nước, gia cố thành trì trước sóng lớn, hoặc thu nợ cũ khi còn kịp. Chỉ một lựa chọn đủ sức đổi thay những năm cuối.';
 y('Tích trữ thuốc và nguyên liệu','Kho thuốc thơm mùi sen.',{pill:3,herb:6,ore:6},'stores');
 y('Đúc giáp trấn hải','Từng mảnh giáp khớp vào nhau như vảy cá.',{atk:8,max:35,hp:65},'mail');
 y('Thu nợ cũ','Lần này chính ngươi đến gõ cửa từng nhà.',{coin:160,good:-1},'debt');
 }
 return p;
 }
 if(z.route==='plot'){
 const stage=z.steps[a],q=islandPlots[a][stage];p.title=q[0];p.body=q[1];
 if(stage===1){const m=memories.find(x=>z.flags.includes(x[0])&&Math.floor(memories.indexOf(x)/2)===a);if(m)p.body+=' '+m[1]+' ('+gains(m[2])+')'}
 if(stage<2){
 for(const [t,r,e,f] of q.slice(2)){
 let m=stage===1?memories.slice(a*2,a*2+2).find(x=>z.flags.includes(x[0])):null;
 c(t,gains(e),()=>{z.steps[a]++;voyageYear(t,r,addEffects(e,m?.[2]||{}),f)},allowed(e));
 }
 }else{
 const cost={...q[3]},mind=cost.mind||0;delete cost.mind;if(cost.coin)cost.coin=service(cost.coin);
 const e=Object.fromEntries(Object.entries(cost).map(([k,v])=>[k,-v]));
 c(q[2],(mind?'Ngộ tính ≥ '+mind+' · ':'')+gains(e),()=>sealPort(a,q[4],e),Stats.values()[3]<mind?'Cần '+mind+' ngộ tính':allowed(e));
 c('Nhờ '+npc+' hóa giải','Dùng tình nghĩa, không mất nguyên liệu',()=>sealPort(a,npc+' gọi tất cả những người ngươi từng giúp. Không ai từ chối.',{good:2}),z.friends[a]>=6?'':'Cần 6 tình nghĩa với '+npc);
 c('Giao đấu · '+boss,'Địch có '+enemyStats('seal')[0]+' máu · Thưởng pháp bảo',()=>challenge('seal'));
 }
 back();return p;
 }
 if(z.route==='life'){
 p.title='Đời sống ở '+place;p.body=bonus+'. '+seasons[season()][1];
 const [herb,ore]=harvest();
 c('Thu hái & khai khoáng','+'+herb+' sen · +'+ore+' quặng',()=>voyageYear('Thu hái',place+' đón một mùa thu hoạch mới.',{herb,ore,xp:14}));
 c('Chở hàng','+'+income(earnings())+' linh thạch · +1 công',()=>{z.trade++;voyageYear('Chuyến tàu thứ '+z.trade,'Gió đưa buồm về '+place+'.',{coin:earnings(),atk:1,xp:14})});
 c('Gặp '+npc,'+'+(2+has(28)+Number(s.job===4))+' tình nghĩa · +1 công đức',()=>voyageYear('Thăm '+npc,role+' mời ngươi dùng trà.',{bond:2,xp:24+24*(s.path===4),good:1,hp:22}));
 c('Dưỡng thương tại quán trọ',care().label,treat,care().lock);
 back();return p;
 }
 if(z.route==='deep'){
 p.title='Tháp chìm · Tầng '+(z.abyss+1);p.body='Chiến lợi phẩm tích lũy trong tháp. Đánh càng sâu, phần thưởng càng lớn. Rút lui để nhận vật tư. Một lần giao đấu mất một năm, rút lui không mất năm.';
 c('Thách đấu tầng '+(z.abyss+1),'Địch có '+enemyStats('tower')[0]+' máu · Tầng 3 và 6 có pháp bảo',()=>challenge('tower'),z.abyss>=6?'Đã chinh phục cả tháp':'');
 c('Đổi chiến lợi phẩm',gains(spoils()),()=>{log('Kho báu tháp chìm',apply(spoils()));z.loot=0;z.route='port'},z.loot?'':'Chưa có chiến lợi phẩm');
 back();return p;
 }
 p.title=place;p.body=seasons[season()][0]+' · '+seasons[season()][1]+' '+bonus+'.';
 if(z.steps[a]<3)to(quest+' · '+(z.steps[a]+1)+'/3',islandPlots[a][z.steps[a]][0],'plot');
 else c('Tu sửa bến cảng','+2 công đức · +23 tu vi · Tốn 4 quặng',()=>voyageYear('Tu sửa bến cảng','Đèn biển soi rõ đường về.',{ore:-4,xp:45,good:2}),s.ore<4?'Cần 4 quặng':'');
 to('Sinh hoạt','Thu hái · Chở hàng · Kết giao · Nghỉ ngơi','life');
 c('Bế quan','+'+retreatGain()+' tu vi'+(s.path===1?' · +1 linh đan':''),()=>voyageYear('Bế quan','Ngươi tập thở theo nhịp biển.',{xp:study(),pill:Number(s.path===1)}));
 to('Tháp chìm','Tầng '+z.abyss+'/6 · '+z.loot+' chiến lợi phẩm','deep');
 c('Đổi đảo','Hải đồ và tiến độ bốn đảo',()=>pop('map'));
 if(seals()===4)to('Đón đại triều','Chọn kết cục sớm hoặc tiếp tục chuẩn bị','last');
 else c('Xưởng & thương hội','Chế tạo · Công trình · Mua bán',()=>pop('shop'));
 return p;
}
function sealPort(a,r,e){
 const z=island();z.steps[a]=3;
 voyageYear('Thu phục hải ấn · '+isles[a][0],r,addEffects({xp:45,bond:1},e));
}
function spoils(){const n=island().loot;return {coin:n*12,ore:n,herb:n,xp:n*8}}
const relics=[['La bàn hỏa','+16 sát thương đòn thường'],['Bình lưu ly','Hồi 8 máu sau mỗi lượt địch'],['Khiên san hô','Giảm 8 sát thương'],['Mắt biển','+50 sát thương tuyệt kỹ'],['Vuốt giao long','Thủ thế phản thêm 26 sát thương'],['Đèn sao','Mỗi trận có sẵn 3 khí']];
const relic=i=>Number((s?.sea||s?.w)?.gear===i);
function acquire(i){
 const z=island();if(!z.inv.includes(i)){z.inv.push(i);if(z.gear<0)z.gear=i;log('Pháp bảo · '+relics[i][0],relics[i][1]+'. Trang bị tại Nhân vật → Mô tả.')}
}
function enemyStats(type,preview=true){
 let z=island(),n=type==='seal'?seals():z.abyss;
 let [hp,pow]=type==='last'?[890,58]:type==='tower'?[105+n*78,14+6*n]:[180+n*100,21+6*n];
 const f=[.8,1,1.32][s.diff],base=[Math.round(hp*f),Math.round(pow*f*(season()===3?1.15:1))];
 if(!preview)return base;
 const foe=Clash.preview(...base);return [foe.hp,foe.power]
}
const bosses=['Cua ngọc','Tiếng vọng','Kẻ trộm lửa','Hải yêu','Mặt nạ đá','Chúa vực'];
function challenge(type){
 let z=island(),a=s.land,[hp,power]=enemyStats(type,false);
 let name=type==='seal'?isles[a][5]:type==='last'?'Thần triều Vô Tận':bosses[z.abyss];
 fight(name,false);Object.assign(s.battle,{type,max:hp,hp,power,qi:Math.min(5,Number(affinity(3))+2*has(9)+art(2)+3*relic(5)),pattern:type==='last'?4:type==='seal'?a:z.abyss%4});
}
const patterns=[[1,1.85,.6,1.2],[.65,.75,2.1,1],[2,.45,1.6,.7],[.6,1.4,.7,2.3],[1.3,2.1,.5,1.75]];
function victory(b){
 const z=island();let e={hp:30*has(33),xp:24*has(11)+20*has(17),coin:32*has(40)+16*has(30),ore:s.job===3?2:0,herb:s.job===3?2:0};
 if(b.type==='last'){finish(13);return}
 if(b.type==='seal'){acquire(s.land);sealPort(s.land,'Ngươi khuất phục '+b.name+'.',e);return}
 z.abyss++;z.loot+=z.abyss+Number(z.flags.includes('compass'));if(z.abyss%3===0)acquire(z.abyss===3?4:5);
 voyageYear('Thắng '+b.name,'Tháp chìm tầng '+z.abyss+' · Kho còn '+z.loot+' chiến lợi phẩm.',addEffects(e,{xp:42,coin:15}));
}
const buildings=['Cầu tàu','Dược viên','Tĩnh thất'];
function offers(){
 const z=island(),discount=Number(s.job===2),h=season()===1?5:season()===3?12:8,o=season()===2?5:season()===0?12:8;
 const cost=i=>-service(Math.ceil(i*(has(20)?.7:1))),bonus=s.job===0?3:0;
 let a=[['Luyện linh đan',{herb:-6,pill:1+Number(s.job===1)+has(21)}],['Rèn vũ khí',{ore:-5+discount,coin:cost(45+s.weapon*27),atk:5},()=>s.weapon++],['Gia cố pháp y',{ore:-4+discount,coin:cost(45+s.robe*22),hp:22,max:22},()=>s.robe++],['Đọc tàn thư',{coin:cost(90),mind:3}],['Mua linh đan',{coin:cost(24),pill:1}]];
 for(let i=0;i<3;i++){let n=z.base[i];a.push([buildings[i]+' · '+n+'/2',{ore:-(7+5*n-discount),coin:cost(80+65*n)},()=>z.base[i]++,n===2?'Đã xây tối đa':'',['Mỗi bậc thêm 6 linh thạch mỗi năm','Hồi 3 máu mỗi bậc mỗi năm, bậc 2 thêm 1 sen','Mỗi bậc giúp bế quan thuận lợi hơn'][i]])}
 for(const [k,v] of [['herb',h],['ore',o]]){a.push(['Bán 3 '+labels[k].toLowerCase(),{[k]:-3,coin:3*(v+bonus)}],['Mua 3 '+labels[k].toLowerCase(),{[k]:3,coin:-service(3*(v+6))}])}
 return a;
}
function transact(i){
 const [title,e,run,lock]=offers()[i];if(lock||allowed(e)||s.battle||!alive())return;
 log(title,apply(e));if(run)run()
}

Object.assign(labels,{herb:'Sen',ore:'Quặng',bond:'Tình nghĩa'});
const seaMode=()=>s?.campaign===1,art=i=>Number(!!(s?.sea||s?.w)?.arts.includes(i));
const island=()=>s.sea,season=()=>((s.age-16)%4),seals=()=>island().steps.filter(v=>v===3).length;
function setupSea(){
 s.sea={steps:[0,0,0,0],friends:[0,0,0,0],flags:[],arts:[],base:[0,0,0],comp:-1,marks:0,route:'port',abyss:0,trade:0,loot:0,rank:0,inv:[],gear:-1,visits:0};
 s.herb=3;s.ore=3;s.coin+=income(40);s.atk+=5*(s.job===3);
 s.sea.friends[0]+=2*has(25);s.sea.friends[3]+=2*has(26);
 log('Bức thư gửi người còn sống','Phong thư ghi đúng năm ngươi tròn 52 tuổi. Hôm ấy triều đen sẽ ngập cả bốn đảo. Người gửi chừa bốn vòng tròn vừa khít hải ấn. Ngươi còn ba mươi sáu năm để tìm chúng.');
}
const affinity=i=>island().comp===i;
const earnings=()=>realmPay(37+22*has(22)+18*(s.job===0)+20*(s.land===0)+26*(season()===0)+12*affinity(0));
const study=()=>24+Stats.practice()+s.mind+16*has(14)+18*(s.land===3)+20*(season()===3)+14*(s.job===5)+island().base[2]*7;
// A ten-year cycle keeps expected gains small and previews identical to the actual harvest.
const gatheringBonus=()=>Number(((s.age-16)*3+(s.fairSeed>>>0))%10<s.level);
const harvest=()=>[2+3*(s.land===1)+3*(season()===1)+2*(s.job===1),2+3*(s.land===2)+3*(season()===2)+2*(s.job===2)].map(n=>n+gatheringBonus());
function gains(e){return Object.entries(e).filter(([k,v])=>v).map(([k,v])=>labels[k]+' '+(v>0?'+':'')+(k==='xp'?xpGain(v):k==='coin'?income(v):v)).join(' · ')}
function addEffects(...args){let obj={};for(let a of args)for(let k in a)obj[k]=(obj[k]||0)+a[k];return obj}
function allowed(e){
 for(let [k,v] of Object.entries(e))if(v<0&&['pill','coin','ore','xp','herb'].includes(k)&&s[k]+v<0)return 'Cần '+(-v)+' '+labels[k].toLowerCase();
 return '';
}
function voyageYear(t,r,e={},flag='',months=12){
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
 if(Calendar22.ageAfter(months)>s.age)effects=addEffects(effects,{xp:Life.campaignXP(),hp:4*(s.job===4)+3*z.base[1]+4*affinity(1),herb:z.base[1]>=2?1:0});
 year(t,r,effects,art(5)*9+z.base[0]*8,months);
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
 p.land=3;p.title=s.age>52?'Những bến cảng hồi sinh':'Đêm triều chạm trời';p.body=(s.age>52?'Nước vừa rút, người ta mang ván cửa ra bắc lại cầu tàu.':'Ngoài khơi, chân sóng đã nuốt mất trăng.')+' Trong tay ngươi có '+seals()+'/4 hải ấn. Từ bốn phía, những mũi thuyền cùng quay về chờ hiệu.';
 const end=(t,i,ok,need)=>c(t,'Khép lại kiếp này',()=>finish(i),ok?'':need);
 end('Vẽ hải đồ thứ năm',15,seals()===4&&meta.lives>0&&s.good>=8&&z.flags.includes('memory'),'Cần 4 hải ấn, 8 công đức và đã chọn Nhớ lại người viết thư ở tuổi 16 trong kiếp sau');
 end('Cùng bốn người bạn hát gọi kình ngư',11,seals()===4&&Math.min(...z.friends)>=4,'Cần 4 hải ấn và ít nhất 4 điểm tình nghĩa với mỗi người');
 end('Cho cả thành cất cánh',12,seals()===4&&Math.min(...z.base)>=2,'Cần 4 hải ấn và cả 3 công trình đều đạt bậc 2');
 end('Ký giao ước miễn thuế',10,seals()===4&&s.coin>=300&&z.trade>=3,'Cần 4 hải ấn, 300 linh thạch và đã chở hàng 3 chuyến');
 end('Độc chiếm đường biển',14,seals()===4&&s.good<=0,'Cần 4 hải ấn và công đức từ 0 trở xuống');
 c('Đương đầu với thần triều','Trận quyết chiến · Thắng để cứu bốn đảo',()=>challenge('last'),seals()===4?'':'Cần 4 hải ấn');
 if(s.age!==52)back();else if(seals()<4)end(seals()?'Đưa những người còn lại rời đảo':'Gửi lá thư cuối',seals()?9:8,true);
 return p;
 }
 if(s.chron?.read&&mainYears.includes(s.age)){
 p.land=[0,1,0,2,3,0,3][mainYears.indexOf(s.age)];
 if(s.age===16){
 p.title='Thư từ một hòn đảo đã chìm';p.body='Người đưa thư lội từ biển lên, xin ngươi ký nhận. Mới cúi xuống một thoáng, ngẩng lên chỉ còn dấu chân đầy cá bạc. Lá thư gửi từ hòn đảo đã chìm, đề năm ngươi năm mươi hai tuổi. Nét móc ngược này đích thị tay ngươi. “Khi kiểm đèn, nhớ đếm cả những ngọn đã tắt.” Ngươi lật mặt sau. Bốn dấu tròn còn trống.';
 y('Đưa thư đến hội thuyền','Hải Đường soi thư trước gió. “Có chỗ ngủ cạnh cuộn neo. Biết kéo dây thì được chia lãi. Biết viết nữa à? Tốt, ta ghét cộng sổ.”',{coin:50,good:1},'crew');
 y('Học bí quyết in chìm trong giấy','Muối kết tinh thành một vòng kinh mạch. Ngươi vận khí theo đường trắng ấy, tới nét cuối nghe thủy triều dội trong lồng ngực.',{xp:55,mind:2},'ink');
 y('Nhớ lại người viết thư','Ngươi lấy ngón tay gõ lên phong thư. Hai tiếng liền, một tiếng thưa. Tiếng chuông vọng lại từ một kiếp đã xa. Làng Dâu.',{good:2,pill:1},'memory',meta.lives?'':'Cần kết thúc ít nhất một kiếp');
 }
 if(s.age===20){
 p.title='Chiếc thuyền đầy hạt giống';p.body='Thuyền giống bị sóng hất lọt vào kho thương hội. Chủ kho đứng trên nóc rao giá, dân làng dầm nước dưới chân tường. “Thóc ướt hết thì sang năm ông bán cho ai?” Có tiếng móng hươu cào cửa từ bên trong. Nước đã dâng tới ổ khóa.';
 y('Phá khóa, để hươu dẫn dân làng vào kho','Khóa bật, Bạch Lộc dẫn người vào chuyển bao. Nó cứ kéo gấu áo ngươi cho đến khi ngươi bưng nốt ổ trứng trên xà xuống.',{hp:-12,good:2},'deer');
 y('Mua lại hạt giống','Tiền vừa đếm đủ, chìa khóa rơi vào lòng tay. Trong bao cuối có hạt sen đỏ bọc quanh mấy viên đá núi lửa, vẫn còn khô.',{coin:-84,ore:5,herb:7,good:2},'seed');
 y('Dẫn thương hội đến bán đấu giá','Thương hội trả công môi giới trước. Đến lượt bao giống cuối cùng, người làng chẳng còn ai giơ tay nổi với giá ấy.',{coin:90,good:-2},'guild');
 }
 if(s.age===25){
 const o=origins[s.origin];p.title='Cố hương · '+Birth.originName(s);p.body=o[2]+' Sóng đã bò qua ngõ. Một bên là dấu chân ngươi in từ thuở nhỏ, một bên là lối về tàu. Kỷ vật trong tay cứ xoay về phía mũi thuyền.';
 y(o[3],o[4]+' Kỷ vật xoay thêm một vòng rồi đứng kim. Chiếc la bàn này sẽ giúp ngươi nhận thêm một chiến lợi phẩm mỗi khi thắng một tầng Tháp Chìm.',{good:2,hp:-10},'compass');
 y('Để kỷ vật theo thủy triều','Ngươi mở tay. Bọt sóng xóa dấu chân nhỏ trước, đến dấu chân lớn. Lúc quay về tàu, ngươi thấy bước mình nhẹ hẳn.',{xp:80,coin:45,good:-1},'drift');
 }
 if(s.age===30){
 p.title='Tấm biển cấm người lên bờ';p.body='“Có ấn mới được đưa người qua eo.” Lính gác chỉ tấm biển vừa đóng. Ngươi đã được '+seals()+' đảo giao ấn. Dưới chiếc thuyền úp tránh mưa, một đứa nhỏ đang lấy ngón tay vẽ con dấu lên tay mẹ. Thuyền tuần đã quay mũi.';
 y('Bảo lãnh người không có giấy','Ngươi ký bảo lãnh đến mỏi cổ tay. Qua eo, mỗi nhà góp một viên quặng quê mình. Đứa nhỏ ấn thêm dấu tay lên miệng túi.',{ore:7,good:3},'vouch',seals()>=1?'':'Cần 1 hải ấn');
 y('Nhận việc tuần tra','Thuyền tuần đi hết một vòng, chẳng còn chiếc đò con nào dám vượt eo. Hết mùa mưa, dưới gầm thuyền úp vẫn còn hai mẹ con ngồi đợi.',{coin:110,atk:4,good:-3},'guard');
 y('Ngồi thuyền con qua đường vòng','Ngươi nằm rạp trong thuyền, đợi triều kiệt mới luồn qua vòm đá. Phía bên kia là luồng nước kín gió chưa hề có trên hải đồ.',{xp:65,hp:-12},'pass');
 }
 if(s.age===36){
 p.title='Đảo thứ năm';p.body='Đêm ấy ngươi mơ thấy mẹ đứng phơi áo dưới gốc đa giữa biển. Nước dâng đến ngọn, áo vẫn khô. “Khoan tỉnh đã con. Mẹ hỏi đường một tí.” '+(z.flags.includes('memory')?'Bà gọi đạo danh ngươi mang kiếp trước, đúng cả cái âm thường bị người ta đọc lẫn.':'Ngươi nhận ra từng vết dao trên thân đa, riêng tên làng thì quên bẵng.')+' Bốn rễ lớn chìa về bốn đảo. “Đi lối nào thì gặp được mọi người?”';
 y('Kể lại tên những người đã mất','Ngươi kể tên từng người đã gặp. Cứ mỗi cái tên, rễ đa lại bám sâu thêm một chút. Đến sáng, bốn cành đã chạm bờ.',{good:3,mind:2},'roots');
 y('Hái quả chín trên ngọn','Ngươi trèo lên ngọn, cắn quả chín. Vị ngọt theo đến tận lúc tỉnh. Câu mẹ hỏi vẫn mắc trong họng cùng một hạt đa.',{max:40,hp:40,good:-2},'fruit');
 }
 if(s.age===43){
 p.title='Đêm kiểm đèn';p.body='Người kiểm đèn đọc tên thủy thủ. Mỗi tiếng “có” đi cùng một chấm lửa. Hết sổ, ngoài cửa thành vẫn còn cả dải thuyền tối om. Từ chiếc gần nhất vọng vào tiếng gõ mạn dè dặt. “Nhà tôi đi nhờ, các ông có ghi tên đâu mà gọi.”';
 y('Đón họ vào thành','Cửa thành vừa mở, khách đi nhờ đã chia nhau dựng lều. Trước mỗi lều họ treo một ngọn đèn, dưới đèn viết đủ tên người nhà.',{good:2,ore:5,herb:5},'welcome',z.base.some(v=>v>=1)?'':'Cần xây một công trình');
 y('Chia thuốc và lương khô','Ngươi chuyền thuốc và lương khô xuống. Một bà cụ lồng chiếc vòng vào cổ tay ngươi. “Đọc mặt trong nhé. Tâm pháp nhà ta đấy.”',{pill:-2,xp:115,good:3},'relief');
 y('Thu phí cập bến','Mỗi lần lính hô giá, ngoài khơi lại tắt một ngọn. Đến lúc đếm tiền xong, người kiểm đèn phải gạch đi cả một trang.',{coin:140,good:-3},'fee');
 }
 if(s.age===49){
 p.title='Còn ba mùa nước';p.body='Ống thư năm xưa trôi về, muối gặm thủng một lỗ. Lần này ngươi đọc được hàng chữ sát mép. “Còn ba mùa nước. Đừng cất thứ quý nhất ở tầng dưới.” Ngươi bước xuống kho. Vạch nước cũ ngang tầm mắt.';
 y('Tích trữ thuốc và nguyên liệu','Ngươi chuyển thuốc và vật liệu lên xà cao, ghi rõ liều lên từng gói. Đi cách bến nửa dặm vẫn ngửi thấy mùi sen.',{pill:3,herb:6,ore:6},'stores');
 y('Đúc giáp trấn hải','Vảy giáp cuối cài vào sườn, ngươi bước thử xuống nước. Sóng xô mạnh đến bật cọc bến. Chân ngươi vẫn đứng vững.',{atk:8,max:35,hp:65},'mail');
 y('Thu nợ cũ','Ngươi mang sổ nợ gõ từng cửa. Có nhà trả bằng tiền, có nhà tháo cả chốt đồng. Đến cuối phố ngươi chẳng cần gõ, cửa đã mở sẵn.',{coin:160,good:-1},'debt');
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
 c(q[2],(mind?'Ngộ tính ít nhất '+mind+' · ':'')+gains(e),()=>sealPort(a,q[4],e),Stats.values()[3]<mind?'Cần '+mind+' ngộ tính':allowed(e));
 c('Nhờ '+npc+' hóa giải','Nhờ bạn giúp, không tốn nguyên liệu',()=>sealPort(a,npc+' gọi một tiếng. Từ bờ, những người ngươi từng giúp lội xuống, vai kề vai đón lấy sức nặng của hải ấn.',{good:2}),z.friends[a]>=6?'':'Cần 6 tình nghĩa với '+npc);
 c('Giao đấu · '+boss,'Địch có '+enemyStats('seal')[0]+' máu · Thắng trận nhận pháp bảo',()=>challenge('seal'));
 }
 back();return p;
 }
 if(z.route==='life'){
 p.title='Đời sống ở '+place;p.body=bonus+'. '+seasons[season()][1];
 const [herb,ore]=harvest();
 c('Hái sen và đào quặng','+'+herb+' sen · +'+ore+' quặng · 2 tháng',()=>voyageYear('Thu hái',place+' đón một mùa thu hoạch mới.',{herb,ore,xp:14},'',Calendar22.cost.gather));
 c('Chở hàng','+'+income(earnings())+' linh thạch · +1 công · 4 tháng',()=>{z.trade++;voyageYear('Chuyến tàu thứ '+z.trade,'Gió đưa buồm về '+place+'.',{coin:earnings(),atk:1,xp:14},'',Calendar22.cost.escort)});
 c('Gặp '+npc,'+'+(2+has(28)+Number(s.job===4))+' tình nghĩa · +1 công đức · 2 tháng',()=>voyageYear('Thăm '+npc,role+' mời ngươi dùng trà.',{bond:2,xp:24+24*(s.path===4),good:1,hp:22},'',Calendar22.cost.visit));
 c('Dưỡng thương tại quán trọ',care().label,treat,care().lock);
 back();return p;
 }
 if(z.route==='deep'){
 p.title=z.abyss>=6?'Tháp Chìm · Đã vượt 6/6 tầng':'Tháp Chìm · Tầng '+(z.abyss+1);
 p.body='Đang giữ '+z.loot+' chiến lợi phẩm. '+(z.abyss<6?'Mỗi lần giao đấu mất một năm. ':'')+'Chọn Đổi chiến lợi phẩm để nhận vật tư. Về bến sẽ giữ lại chiến lợi phẩm.';
 c(z.abyss>=6?'Tháp Chìm · 6/6 tầng':'Thách đấu tầng '+(z.abyss+1),z.abyss>=6?'Đã chinh phục đỉnh tháp':'Địch có '+enemyStats('tower')[0]+' máu · Tầng 3 và 6 có pháp bảo',()=>challenge('tower'),z.abyss>=6?'Đã vượt qua mọi tầng tháp':'');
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
 if(seals()===4)to('Đón đợt triều lớn','Chọn kết cục sớm hoặc tiếp tục chuẩn bị','last');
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
 const f=[.8,1,1.32,1][s.diff],base=[Math.round(hp*f),Math.round(pow*f*(season()===3?1.15:1))];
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
 if(b.type==='seal'){acquire(s.land);sealPort(s.land,'Sóng rẽ đôi khi ngươi đánh bại '+b.name+'. Hải ấn nằm yên giữa hai vệt bọt trắng.',e);return}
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

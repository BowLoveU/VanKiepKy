'use strict';
const Dao=(()=>{
 // IDs 0–5 belong to rare encounters. Keep existing IDs stable when adding schools.
 // Name, element, combat effect, starting bonus (optional).
 const manuals=[
   ['Nhất kích',0,0],['Kim chung',4,1],['Trường sinh',1,2],['Lôi âm',3,3],['Nghịch lưu',2,4],['Huyết nguyệt',3,5],
   // Làng Dâu
   ['Vân Đài Tâm Kinh',1,3,30],['Đăng Hà Bộ',2,4,11],['Minh Đăng Phạn Âm',3,2,5],
   ['Vô Ảnh Thứ',0,9,25],['Quế Nguyệt Quy Nguyên',1,2,6],['Kim Cương Trấn Nhạc',4,1,14],
   ['Tam Tài Quẻ',0,6,36],['Bạch Lộc Dưỡng Sinh',1,1,10],['Huyết Mai Quyền',3,7,32],['Phù Sinh Mộng',2,8,28],
   // Hải đảo
   ['Triều Âm Quyết',2,6,42],['Liên Tâm Kinh',1,2,7],['Xích Diệm Trảm',3,9,29],['Kính Hải Phản Chiếu',2,1,11],
   ['Kình Thôn Công',2,5,8],['Tử Châu Nhiếp Phách',1,5,9],['Hỏa Vân Trận',3,3,39],['Dạ Phàm Đoạt Mệnh',2,9,32],
   ['Thương Hải Điệp Lãng',2,11,11],['Hạc Vũ Thần Công',0,2,5],['Đoạn Lãng Tam Thức',0,6,46],['Trầm Châu Hộ Thể',4,1,16],
   // Tu tiên tự do
   ['Vân Hải Du Long',2,4,15],['Thanh Trúc Hồi Xuân',1,2,8],['Huyền Thiết Phá Giáp',0,10,19],['Tinh La Cửu Chuyển',0,3,42],
   ['Băng Hà Nhất Kiếm',2,0,2.2],['Thiết Quan Bất Động',4,1,18],['Ngọc Hư Thần Ấn',4,3,41],['Quảng Hàn Nguyệt Nhận',2,8,36],
   ['Đào Hoa Mê Tung',1,4,16],['Hắc Sa Phệ Hồn',4,5,10],['Long Uyên Nộ Đào',2,7,38],['Phá Sơn Kình',4,10,22],
   ['Phong Lôi Thiểm',3,6,48],['Vạn Thảo Chân Kinh',1,2,9],['Xích Nguyệt Tế Huyết',3,5,11],['Thanh Mặc Hộ Phù',1,1,15],
   // Tứ Châu
   ['Thủy Kính Liên Hoàn',2,11,14],['Trúc Tâm Tịnh Khí',1,2,10],['Lô Vân Kiếm Ý',0,0,2.4],['Mộng Đăng Dẫn Hồn',3,8,40]
 ];
 const names=manuals.map(a=>a[0]),kind=i=>manuals[i][2],original=[0,1,2,3,4,5];
 const ranks=['Nhập môn','Tiểu thành','Đại thành','Viên mãn','Tông sư'];
 const grades=['Linh','Huyền','Địa','Thiên'],caps=[2,3,5,6],costs=[110,295,630],goal=[520,1160,2180,3900];
 const here=()=>s.origin===48,dual=()=>has(65)||has(66)||s.dao.physique;
 const active=()=>[s.dao.main,s.dao.second].filter(i=>i>=0);
 const blocked=()=>s.level<6&&(s.dao.main<0||active().some(i=>s.level>=caps[s.dao.books[i].g]));
 const elements=manuals.map(a=>a[1]);
 // Elemental stance is granted only by the primary manual. Side manuals keep their own skills.
 const stance=[
   ['Kim','Từ lần ra tay thứ hai, tăng 12% sát thương','Nhận thêm 5% sát thương',12,5,0],
   ['Mộc','Hồi 3 sinh lực sau mỗi lượt địch','Giảm 5% sát thương gây ra',-5,0,3],
   ['Thủy','Giảm 8% sát thương nhận vào','Giảm 4% sát thương gây ra',-4,-8,0],
   ['Hỏa','Tăng 15% sát thương gây ra','Nhận thêm 10% sát thương',15,10,0],
   ['Thổ','Giảm 14% sát thương nhận vào','Giảm 9% sát thương gây ra',-9,-14,0]
 ];
 const element=i=>stance[elements[i]][0];
 const owned=()=>s.dao.owned;
 function findBook(i){
   const remain=(i>=6&&manuals[i]?[i]:original).filter(k=>!owned().includes(k));
   if(!remain.length)return '';
   if(!remain.includes(i))i=pick(remain);
   owned().push(i);s.dao.seek=0;
   return 'Nhận '+names[i]+' (Công pháp, hệ '+element(i)+'). Mở Công pháp sở hữu để học.'
 }
 const offers=[
  ['Người giữ cổng','Mưa xoá sạch chữ trên cổng thành. Riêng một hàng mực còn lơ lửng giữa trời. “Thân xác mới này có theo kịp ý ngươi chăng? Lên đài diễn võ thử một trận. Ta đợi.”','Thắng trận, kể cả Diễn võ',1,4],
  ['Mảnh bản đồ lỗi','Từ vết rách trên địa đồ, một con đường mảnh như sợi chỉ tuột xuống chân ngươi. Qua mỗi khúc quanh, ngươi lại nhớ thêm một quãng đường từng đi ở quê nhà.','Du ngoạn giang hồ',3,6],
  ['Tín hiệu trong gương','Ngươi đã hạ tay mà bóng trong gương còn siết chặt nắm đấm. “Chậm một nhịp thôi mà suýt lạc mất nhau đấy. Cùng luyện lại nhé?” Lần này, nó đợi ngươi gật đầu.','Rèn sáu chỉ số, chọn bất kỳ',2,5],
  ['Tiếng chuông ngược','Chuông đồng hồ vừa điểm, kim giây bỗng chạy ngược. Ngươi cuống quýt giở bí kíp tìm cách ngăn lại. Lạ thay, cứ mỗi lần giấy sột soạt, đầu kim lại đứng yên trong chốc lát.','Chuyên tu công pháp',2,5],
  ['Cửa ải vô danh','Hai người gác ải đứng tựa lưng nhau. Một người hỏi “Còn nhớ hàng chữ trong mưa chứ?” Người kia rút kiếm. “Thắng được cả hai chúng ta rồi hẵng hỏi ai viết.”','Thắng trận, kể cả Diễn võ',2,5],
  ['Dấu chân ngoài cõi','Bóng ngươi bỗng vượt lên trước, chạy vào rừng. Đến chỗ rẽ, nó ngoái lại giục “Nhanh lên!” Ngươi vẫn nhớ lối ấy dẫn về nhà, nhưng đã quên màu cánh cửa.','Du ngoạn giang hồ',4,7]
 ];
 function init(){
   if(s.dao){
     // Prior saves let every character use the entire catalogue.
     s.dao.owned??=[...original];s.dao.seek??=0;
     while(s.dao.books.length<names.length)s.dao.books.push({g:0,r:0,x:0});
     return;
   }
   const g=caps.findIndex(n=>n>=s.level);
   const old=s.level>0;
   s.dao={owned:old?[...original]:[],seek:0,main:old?s.path%6:-1,second:-1,physique:false,books:names.map((_,i)=>({g:i===s.path%6?g:0,r:0,x:0})),wins:s.won,study:0,
     sys:{id:0,busy:false,risk:0,start:0,due:0,done:0,hardDone:0,changed:0,last:'',stamp:-1}};
 }
 function valid(r){
   const d=r.dao;if(d===undefined)return r.origin!==48&&r.talents.every(n=>n<60);
   if(!d||!(d.main===-1||sane(d.main,d.books?.length))||!(d.second===-1||d.main>=0&&sane(d.second,d.books?.length)&&d.second!==d.main&&(d.physique||r.talents.some(n=>[65,66].includes(n))))||typeof d.physique!=='boolean'||!sane(d.study,10000)||!sane(d.wins,100000)||!Array.isArray(d.books)||![6,names.length].includes(d.books.length)||!d.books.every(b=>b&&sane(b.r,5)&&sane(b.g,4)&&sane(b.x,b.r===4?1:goal[b.r]*3+1)&&(b.falls===undefined||sane(b.falls,30))))return false;
   if(d.owned!==undefined&&(!Array.isArray(d.owned)||d.owned.length>d.books.length||new Set(d.owned).size!==d.owned.length||!d.owned.every(i=>sane(i,d.books.length))||!sane(d.seek,5)||![d.main,d.second,d.paused??-1].every(i=>i===-1||d.owned.includes(i))))return false;
   if(r.origin!==48&&r.talents.some(i=>i>=60&&i<66))return false;
   if([d.main,d.second].some(i=>i>=0&&caps[d.books[i].g]<r.level))return false;
   const q=d.sys;return !!q&&sane(q.id,offers.length)&&typeof q.busy==='boolean'&&sane(q.risk,2)&&sane(q.start,1e6)&&sane(q.due,2100)&&sane(q.done,2000)&&(q.hardDone===undefined||sane(q.hardDone,q.done+1))&&sane(q.changed,2100)&&sane(q.stamp+1,2101)&&typeof q.last==='string'&&q.last.length<600&&(!q.busy||r.origin===48&&q.due>r.age)
 }
 // Store thirds so changing the number of active manuals cannot multiply saved progress.
 const rate=()=>s.dao.second>=0?3:1;
 function amount(i,b){
   const k=kind(i),base=manuals[i][3]??[2,12,4,35,12,7][k];
   return base+[1,6,3,20,7,4,15,9,10,12,5,4][k]*b.r+[.5,4,2,10,4,2,8,5,6,6,3,2][k]*b.g
 }
 function detail(i,b){
   const n=amount(i,b);
   return ['Đòn đánh đầu tiên ×'+n,'Giảm '+n+'% sát thương nhận vào (công pháp và thế ngũ hành giảm tối đa 60%)','Hồi '+n+' máu sau mỗi lượt địch','Tuyệt kỹ thêm '+n+'% sát thương','Nếu tấn công ở lượt ra tay chẵn, gây thêm '+n+' sát thương','Hút máu bằng '+n+'% sát thương đòn đánh',
     'Mỗi lượt thứ ba, đòn đánh mạnh thêm '+n+'%','Khi còn nửa máu trở xuống, tăng '+n+'% sát thương',
     'Khi địch còn nửa máu trở xuống, tăng '+n+'% sát thương','Đòn đầu cộng '+n+' sát thương'+(i===18?'. Mỗi đòn trúng có 50% gây Cháy. Hai đòn trúng tiếp theo mỗi đòn thêm 8 sát thương. Kích hoạt lại sẽ làm mới thời hạn.':''),
     'Đánh thường thêm '+n+'% sát thương','Từ đòn thứ hai, sát thương tăng '+n+'%'][kind(i)]
 }
 const ready=b=>b.r<4&&b.x>=goal[b.r]*3;
 function train(x){
   const notes=[];
   for(const i of active()){
     const b=s.dao.books[i];if(b.r===4||ready(b))continue;
     const before=b.x;b.x=Math.min(goal[b.r]*3,b.x+x*3/rate());
     const n=Math.floor(b.x*rate()/3)-Math.floor(before*rate()/3);
     notes.push(names[i]+' (Công pháp) +'+n+' kinh nghiệm'+(ready(b)?' · Đủ sức đột phá':''))
   }
   return notes.join(' · ')
 }
 function insight(key,won,great){
   const d=s.dao,match=active().some(j=>[1,0,2,3,5,4,3,0,4,1,0,1][kind(j)]===key);
   const n=key==null?3:!won?4:great?12:match?9:6;
   const result=[];
   if(d.main>=0)result.push((great?'Đốn ngộ':match&&won?'Tâm pháp cộng hưởng':'Cảm ngộ')+' · '+(train(n)||'Công pháp đã đầy'));
   // Insight trains equipped techniques only. Rare trials grant their own rewards.
   return result.join(' · ')
 }
 function ascend(i,confirm=false){
   const b=s.dao.books[i];
   if(i!==selected||!active().includes(i)||!ready(b))return;
   const dc=[17,22,27,33][b.r],v=Stats.values(),plus=Math.floor((v[3]+v[5])/3)+3*(b.falls||0),loss=Math.ceil(goal[b.r]*.15)*3;
   const label=names[i]+' · '+ranks[b.r+1];
   let roll;
   if(b.g===3){
     if(!confirm){
       show('bookStorm',`<section class="thunderAsk"><div><small>THIÊN PHẨM　/　LÔI KIẾP</small><h2>${label}</h2><p>Mực trên quyển kinh chợt sáng. Từng chữ hóa thành một đạo lôi quang, thử thách thần hồn của ngươi.</p></div>
       <article><h3>Gieo trên ${Ritual.threshold(dc,plus)} để đạt · ${Ritual.chance(dc,plus)}% thành công</h3>
       <p>Ngộ tính · Thần thức${b.falls?' · +'+3*b.falls+' điểm từ lần thử trước':''}</p>
       <p>Thiên lôi có thể làm hao hụt kinh nghiệm công pháp.</p>
       <div class="spread">${btn('close','Để sau','back')}${btn('bookStorm:'+i,'Đón thiên lôi','mountain','primary')}</div></article></section>`);return
     }
     if(!dlg.open||modal!=='bookStorm')return;
     roll=Ritual.result(dc,plus,1+rand(Ritual.sides(dc)));dlg.close()
   }
   if(roll?.grade==='miss'){
     b.x-=loss;b.falls=(b.falls||0)+1;
     log('Kiếp nạn · '+names[i],'Mất '+loss*rate()/3+' kinh nghiệm · Lần sau +3 điểm.')
   }else{
     b.x=0;b.r++;b.falls=0;log('Đột phá · '+label,detail(i,b))
   }
   save();render();
   if(roll)Ritual.showRoll(roll,label,'hộ pháp',s.log[0].body,true);
   else notify(s.log[0].title+' · '+s.log[0].body)
 }

 const measure=id=>[s.won,s.wander?.turn||0,s.chron.study.reduce((a,b)=>a+b,0),s.dao.study,s.won,s.wander?.turn||0][id];
 const totalGoal=6,hardGoal=2;
 const haloGoal=`Hoàn thành ${totalGoal} ủy thác, trong đó có ít nhất ${hardGoal} lần Nghịch mệnh, để nhận vòng Đảo thời.`;
 const hasHalo=()=>s.pack.bag.includes(63)||s.pack.reserve.includes(63);
 const payout=risk=>({xp:(120+35*s.level)*(risk+1)*(1+has(61)),coin:45*(risk+1),pill:risk+1});
 const duration=(id,risk)=>offers[id][4]+2*has(60)-2*risk;
 const penalty=risk=>Math.ceil(s.max*(risk?1.05:.4)*(has(62)?.5:1));
 const loss=risk=>risk?100:35;
 function rotate(q){
   do{q.id=(q.id+1)%offers.length}while(q.id===2&&measure(2)>118);
   q.busy=false;q.changed=s.age
 }
 function year(healingYear=false){
   const d=s.dao,q=d.sys,wins=Math.max(0,s.won-d.wins);d.wins=s.won;
   const note=train(2+5*has(67)+wins*(12+18*has(63)));
   if(note)s.log[0].body+=' · '+note;
   if(!here())return;
   if(!healingYear&&has(64))apply({hp:12});
   if(!q.busy)return;
   const a=offers[q.id],done=measure(q.id)-q.start>=a[3];
   if(!done&&s.age<q.due)return;
   let txt;
   if(done){
     q.done++;
     q.hardDone=(q.hardDone||0)+q.risk;
     txt='Hoàn thành · '+a[0]+(q.risk?' · Nghịch mệnh':'')+' · '+apply(payout(q.risk));
     if(!hasHalo()&&q.done>=totalGoal&&q.hardDone>=hardGoal)txt+=' · '+Stock.storeRare(63);
   }else txt='Trễ hạn · '+a[0]+' · '+apply({hp:-penalty(q.risk),xp:-Math.min(s.xp,loss(q.risk))});
   q.last=txt;q.stamp=s.age;rotate(q);log('Hệ thống',txt);check()
 }
 const justResolved=()=>here()&&s.dao.sys.stamp===s.age;
 const title=(name,tag)=>`<div class="spread modalHead"><div><small class="eyebrow">${tag}</small><h2>${name}</h2></div>${ib('close','close','Đóng')}</div>`;
 function show(kind,html){
   modal=kind;dlg.innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0
 }
 function banner(tab){
   if(!here()||!alive()||Road.compulsory()||tab==='event')return '';
   const q=s.dao.sys,a=offers[q.id];
   const line=q.busy?a[2]+' · '+(measure(q.id)-q.start)+'/'+a[3]+' · Còn '+(q.due-s.age)+' năm':justResolved()?q.last:'Có ủy thác mới · '+a[0];
   return `<div class="sysBar"><span>${icon('shard')} ${esc(line)}</span>${btn('system','Hệ thống','next')}</div>`
 }
 function system(){
   const q=s.dao.sys,a=offers[q.id],count=measure(q.id)-q.start;
   show('system',title('Hệ thống','Người xuyên không · '+q.done+' ủy thác đã hoàn thành')+`<div class="daoBox"><div class="sysIntro"><small>${q.busy?'Đang thực hiện · Hạn '+q.due+' tuổi':'Ủy thác tùy chọn'}</small><h2>${a[0]}</h2><p>${a[1]}</p></div>
   <div class="haloGoal">${hasHalo()?'<b>Đã nhận hào quang Đảo thời</b>':`<b>Hào quang Đảo thời</b><span>Ủy thác ${Math.min(totalGoal,q.done)}/${totalGoal} · Nghịch mệnh ${Math.min(hardGoal,q.hardDone||0)}/${hardGoal}</span><small>${haloGoal}</small>`}</div>
   <h3>${a[2]} · ${q.busy?count:0}/${a[3]}</h3>
   <div class="pacts">${(q.busy?[q.risk]:[0,1]).map(r=>{
    const w=payout(r),years=q.busy?q.due-s.age:duration(q.id,r);
    return `<section class="${r?'danger':''}"><h3>${r?'Nghịch mệnh':'Thường'} · ${years} năm</h3>
    <b>+${xpGain(w.xp)} tu vi · +${income(w.coin)} linh thạch · +${w.pill} đan</b>
    <p>Trễ hạn mất ${loss(r)} tu vi và ${penalty(r)} máu (${r?105:40}% máu tối đa${has(62)?', đã giảm một nửa':''}). Có thể mất mạng.</p>
    ${q.busy?btn('sysJump',q.id===1||q.id===5?'Đi du ngoạn':q.id===3?'Mở công pháp':'Đi tu hành','next','primary'):btn('sysAsk:'+r,'Nhận ủy thác','next',r?'red':'primary')}</section>`
   }).join('')}</div>
   <small>Hạn được xét sau hành động cuối năm. Chỉ ủy thác thành công mới được tính.</small>
   ${!q.busy?btn('sysSkip',q.changed===s.age?'Năm sau có thể đổi':'Bỏ qua · Đổi một lần mỗi năm','back','',q.changed===s.age):''}
   ${q.last?'<p class="dedication">'+esc(q.last)+'</p>':''}</div>`)
 }
 let selected=0;
 const price=b=>service(Math.ceil(costs[b.g]*(has(69)?.75:1)));
 const canUse=b=>s.level<=caps[b.g];
 function focus(i){
   selected=i??active().find(n=>ready(s.dao.books[n]))??active().find(n=>caps[s.dao.books[n].g]<=s.level&&s.level<6)??s.dao.main
 }
 let returnRaise=false,inspected=-1;
 const studyXP=()=>18+(InnerWorld.law(1)?8:0)+Math.floor(Stats.values()[3]*.45);
 const bookArt=i=>Stock.bookArt(i);
 const bag=()=>btn('bookShelf','Công pháp sở hữu · '+owned().length,'book','owned17');
 const searchText=()=>'Qua khảo hạch rồi tích '+Orders.bookFee+' '+(wMode()?'công trạng':'cống hiến')+' để đổi bí kíp ở Thông tin. Mỗi lượt du ngoạn có '+Wander.rateText()+' cơ hội gặp Đại cơ duyên. Vượt thử thách mới được truyền công.';
 const findMore=()=>btn('tab-guild','Xem tông môn','hall','primary');
 function panel(){
   const d=s.dao;
   if(!active().includes(selected))focus();
   const first=owned()[0];
   return '<div class="sectionHead"><h2>Công pháp</h2>'+bag()+'</div>'+Chronicle.manual()+
     (d.main<0?`<div class="daoBox empty17">
       <section class="unopened28"><h3>${first==null?'Chưa có bí kíp':'Bí kíp chưa mở'}</h3>
       <span>${first==null?'Mỗi tông môn giữ một bí kíp riêng.':'Chọn bí kíp để tu chính. Lần đầu học không gây phản phệ.'}</span></section>
       ${first==null?'':`<button class="bookTile17" data-do="bookView:${first}">${bookArt(first)}<span><b>${names[first]}</b><small>${element(first)} · ${detail(first,d.books[first])}</small></span><strong>Sử dụng →</strong></button>`}
       <small>Cần học một công pháp trước khi đột phá cảnh giới.</small>
       ${owned().length<names.length?`<div class="upgradeLine"><span>${searchText()}</span>${findMore()}</div>`:''}</div>`:library(selected))
 }
 function shelf(){
   const d=s.dao;
   show('bookShelf',title('Công pháp sở hữu','Túi đồ · Ngăn bí kíp · '+owned().length+' bộ')+`
   <div class="daoBox"><div class="shelf17">${owned().map(i=>{
     const b=d.books[i],on=active().includes(i);
     return `<button class="bookTile17 ${on?'on17':''}" data-do="bookView:${i}">${bookArt(i)}<span><b>${names[i]}</b>
       <small>${element(i)} · ${grades[b.g]} · ${ranks[b.r]}</small></span><strong>${i===d.main?'✓ Chính':i===d.second?'✓ Phụ':'Sử dụng →'}</strong></button>`
   }).join('')}</div>
   <p>${owned().length?'Chọn một bộ để xem các cấp, nâng phẩm hoặc đổi công pháp.':'Ngăn bí kíp đang trống.'}</p>
   <div class="upgradeLine"><span>${searchText()}</span>${owned().length<names.length?btn('bookInspect','Xem tông môn','hall','primary'):''}</div></div>`)
 }
 function elementsTable(i){
   return `<div class="elem17">${stance.map(([name,good,bad],k)=>`<div class="${k===elements[i]?'this17':''}"><b>${name}</b><span>${good}</span><span>${bad}</span><strong>${k===elements[i]?'←':''}</strong></div>`).join('')}</div><small>Hệ số sát thương nhận vào do công pháp và thế ngũ hành thấp nhất là 0,40, tương đương giảm tối đa 60%.</small>`
 }
 function elementsPreview(i){
   show('bookInfo',title(names[i]+' (Công pháp)','Ngũ hành · '+element(i))+'<div class="daoBox">'+elementsTable(i)+'<small>Chỉ hệ của bộ tu chính tác động đến giao đấu. Bộ tu phụ vẫn dùng được kỹ năng riêng.</small></div>')
 }
 function rankPreview(i){
   const b=s.dao.books[i];
   show('ranks',title(names[i]+' (Công pháp)',Glossary.grade(b.g)+' · Năm cấp tinh thông')+`
     <div class="daoBox"><div class="levels17">${ranks.map((n,j)=>`<div class="${b.r===j?'this17':''}"><b>${Glossary.rank(j)}</b><span>${detail(i,{...b,r:j})}</span><strong>${b.r===j?'Đang ở đây':b.r>j?'✓ Đã đạt':goal[j-1]*rate()+' điểm'}</strong></div>`).join('')}</div>
     <small>Điểm cần cho từng lần đột phá theo chế độ tu hiện tại. Khi đầy, bấm Đột phá. Công pháp Thiên phẩm còn phải vượt lôi kiếp.</small>
     <div>${btn('bookView:'+i,'Xem bộ này','book')} ${btn('close','Đóng','back')}</div></div>`)
 }
 const upgrade=(i,b)=>b.g<3?`<div class="upgradeLine"><span><b>${Glossary.grade(b.g+1)} · tối đa ${Birth.realm(s.path,caps[b.g+1])}</b><small>${detail(i,{...b,g:b.g+1})} · Giữ nguyên cấp</small></span>${btn('bookRaise:'+i,'Nâng · '+price(b)+' linh thạch',s.coin<price(b)?'lock':'coin','',s.coin<price(b))}</div>`:'';
 function penaltyFor(i,side){
   const d=s.dao,old=side?(d.second>=0?d.second:d.paused??-1):d.main;
   const pct=old<0||old===i?0:elements[old]===elements[i]?10:20;
   return {pct,amount:Math.ceil(s.xp*pct/100)}
 }
 function inspect(i){
   inspected=i;
   const d=s.dao,b=d.books[i],main=i===d.main,second=i===d.second;
   const cost=penaltyFor(i,false),aux=penaltyFor(i,true);
   const label=main?'Đang tu chính':second?'Đang tu phụ':'Chưa trang bị';
   const lock=!canUse(b);
   show('bookInfo',title(names[i]+' (Công pháp)',label+' · '+Glossary.grade(b.g)+' · Hệ '+element(i))+`
     <div class="daoBox inspect17">
     <div class="spread"><div><b>${Glossary.rank(b.r)} · ${detail(i,b)}</b><small>Giới hạn · ${Birth.realm(s.path,caps[b.g])} ${lock?' · Cần nâng phẩm để học':''}</small></div>${btn('bookRanks:'+i,'Xem 5 cấp','book')}</div>
     ${elementsTable(i)}
     <small>Chỉ hệ tu chính tác động đến giao đấu. Tu phụ giữ kỹ năng riêng. Đổi bộ cùng hệ mất 10% tu vi, khác hệ mất 20%. Cấp và kinh nghiệm từng bộ được giữ lại.</small>
     ${!main&&!lock?`<div class="backlash17 ${cost.amount?'warn17':''}">${cost.pct?'Phản phệ khi đổi tu chính · −'+cost.amount+' tu vi ('+cost.pct+'%) · Còn '+(s.xp-cost.amount)+' / '+(Stage27.need()||0):'Học bộ đầu tiên · Không phản phệ'}</div>`:''}
     <div class="row wrap">${btn('bookShelf','Quay lại','back')}
     ${!main?btn('bookUse:'+i,d.main<0?'Học làm tu chính':second?'Đảo chính phụ':'Đổi tu chính','book','primary',lock):'<b>✓ Đang tu chính</b>'}
     ${dual()&&!main&&d.main>=0?(second?btn('bookPause:'+i,'Dừng tu phụ','pair'):btn('bookSide:'+i,'Tu phụ'+(aux.pct?' · −'+aux.amount+' tu vi':''),'pair','',lock)):''}</div>
     ${upgrade(i,b)}</div>`)
 }
 function switchBook(id,i){
   if(!dlg.open||modal!=='bookInfo'||inspected!==i||!owned().includes(i))return;
   const d=s.dao,side=id==='bookSide';
   if(i===d.main||!canUse(d.books[i]))return;
   if(id==='bookPause'&&i===d.second){d.paused=d.second;d.second=-1;log('Dừng tu phụ',names[i]+' (Công pháp) · Giữ tiến độ tu luyện.')}
   else if(side||id==='bookUse'){
     if(side&&(!dual()||d.main<0||i===d.second))return;
     const cost=penaltyFor(i,side);
     s.xp-=cost.amount;
     if(side){d.second=i;delete d.paused}
     else {if(i===d.second)d.second=d.main;d.main=i}
     log((side?'Tu phụ · ':'Tu chính · ')+names[i]+' (Công pháp)','Hệ '+element(i)+' · '+detail(i,d.books[i])+(cost.pct?' · Phản phệ −'+cost.amount+' tu vi':''));
   }else return;
   dlg.close();Desk.go('tab-manual');focus(active().includes(i)?i:d.main);render();
   notify(id==='bookPause'?'Đã dừng tu phụ':s.log[0].title+' · '+s.log[0].body)
 }
 const canStudy=()=>active().some(j=>s.dao.books[j].r<4&&!ready(s.dao.books[j]))||here()&&s.dao.sys.busy&&s.dao.sys.id===3;
 // A personal seal for each manual. Colours follow the elemental stance.
 // Brush paths follow the permanent manual IDs, in a 120 × 120 square.
 const strokes=[
 'M30 91L83 19 76 48 41 78M29 59L62 86M72 64L95 36',
 'M26 80Q40 77 39 40L60 22 81 40Q80 77 94 80H26M49 91Q60 100 71 91M60 43V67',
 'M52 99Q48 58 76 33M58 67Q24 62 24 38Q48 38 58 67M67 49Q64 22 95 21Q92 48 67 49M56 85L81 70',
 'M69 15L34 61H57L48 103 90 48H67ZM32 34L19 53M86 85L100 64',
 'M19 74Q46 27 81 39Q105 48 89 63Q72 73 69 53M91 82Q59 100 35 73L52 66M44 30L62 21',
 'M74 20C16 18 16 105 91 88Q49 75 74 20M82 43Q62 71 82 68T82 43',
 'M21 77H96M40 95H80M61 78V23L43 38M59 52C29 31 15 68 37 62M65 42Q100 16 89 57L76 54',
 'M43 21L64 36 51 50M24 63Q51 36 78 60L92 47M79 71Q68 88 38 97L52 73',
 'M59 17Q74 35 58 57Q40 50 48 38M29 57Q60 90 91 57M60 74V91M41 96H79',
 'M77 17L45 66 65 56 34 101M46 29L24 63M95 48L68 91',
 'M65 20C18 37 28 94 79 94Q38 67 65 20M69 74Q61 40 94 33Q97 58 69 74',
 'M23 78L41 41 51 55 63 21 97 78ZM62 51V94M39 94H85',
 'M41 24H79M29 42H53M67 42H91M19 60H101M36 82L60 60 84 82M60 75V100',
 'M60 98L42 73 47 45 27 39 23 24M47 45L44 19M60 98L78 73 73 45 93 39 97 24M73 45L76 19M52 62H68',
 'M59 99L61 40 43 24M61 56Q35 80 22 45Q30 25 61 56Q85 18 97 46Q91 79 61 56M58 36L71 19',
 'M26 36L53 23 44 66Q43 96 75 90Q99 78 77 59L56 66M65 30L92 42',
 'M22 63Q36 41 50 63T78 63T99 61M60 20V94M34 36L46 46M87 36L74 46M39 81L60 98 81 81',
 'M60 93C-6 41 41 17 60 49C79 17 126 41 60 93M60 49V72M50 20L60 30 70 20',
 'M58 89C27 75 63 60 65 44L63 12M53 25C47 43 22 53 41 62M78 37C76 63 105 77 48 106M61 74L66 69 70 74 65 79Z',
 'M28 56Q61 6 92 56M21 61H99M35 72Q60 111 85 72M60 36V84',
 'M25 40Q63 54 85 24L78 48 96 58Q66 65 49 92L44 72 23 69M61 55L53 65',
 'M61 20L86 54 61 91 35 54ZM62 40Q37 62 67 69L76 56M46 92L60 101 74 92',
 'M22 78Q35 57 56 72T97 65M49 59Q24 49 55 30L62 17Q82 41 64 58M40 91L70 92 82 84',
 'M61 18L32 73 61 61 88 72 61 18V95M26 84Q54 108 92 80',
 'M21 44Q41 19 60 43T99 42M21 65Q41 40 60 64T99 63M29 86Q45 68 61 86T91 85',
 'M60 95L55 53 68 24 83 21M56 53L21 31 36 63 56 71M56 71L94 39 84 69 68 77',
 'M35 29L86 50 43 72 76 87M54 18L28 49M92 68L63 99',
 'M33 27L60 43 87 27M60 43V99M22 59L33 81 60 99 87 81 98 59M44 56H76',
 'M25 76C20 41 89 83 82 38L67 24 52 38 69 42M84 70Q78 95 39 92L49 80',
 'M42 96L66 21M40 45L73 51M32 67L64 73M58 48Q88 17 92 38Q88 56 58 48',
 'M24 31L48 46 33 77 56 97M96 31L72 46 87 77 64 97M68 18L51 58H66L53 79',
 'M60 17L71 45 98 60 71 72 60 102 49 72 22 60 49 45ZM60 46L67 60 60 71 53 60Z',
 'M60 100L45 38 60 16 75 38ZM27 53L60 71 93 53M23 68L39 80M97 68L81 80',
 'M28 87V43L60 21 92 43V87M43 87V49H77V87M21 95H99',
 'M60 21L99 60 60 99 21 60ZM40 60H80M60 40V80M34 33H45M75 87H86',
 'M24 81Q81 86 75 19Q116 88 24 81M34 56L49 39 59 53M47 95L78 91',
 'M57 57Q12 57 32 28Q53 18 57 57Q74 13 92 40Q97 61 57 57Q95 82 66 96Q42 91 57 57L25 82',
 'M30 37L60 20 91 45 80 76 52 85 39 62 56 42 72 55 61 67M26 55L29 81 53 100',
 'M21 77Q34 71 41 40L58 21 56 47 81 39 70 62 95 61Q87 92 44 97L62 77',
 'M19 76L43 37 53 57 65 25 99 76H71M61 52L49 78 62 75 52 103',
 'M22 42Q57 20 86 37L50 59H74L36 96M40 22L61 22M73 83L94 61',
 'M60 99V51M60 77Q31 77 20 49Q45 41 60 77Q75 41 100 49Q89 77 60 77M60 51Q38 29 60 16Q82 29 60 51',
 'M89 38Q48 1 28 53Q18 93 74 98Q43 79 57 50M79 49L67 73 82 80 93 67Z',
 'M28 28Q60 45 92 28L85 76 60 98 35 76ZM46 51H74M60 52V74L73 64',
 'M60 60C12 3 7 95 60 60S110 117 60 60M60 17V42M60 78V103',
 'M58 99L59 21M42 34L76 33M40 61L78 57M59 79L91 62 85 81 59 88M58 53L24 32 30 52Z',
 'M61 17L52 57 60 101 68 57ZM19 60L46 73M101 60L74 73M35 41L23 31M85 41L97 31',
 'M61 21L30 47 42 77H80L92 47ZM61 41Q43 65 61 67Q79 65 61 41M60 78Q62 102 40 94'
 ];
 const seal=i=>`<path d="${strokes[i]}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
 const color=i=>['#ffbf32','#29ec84','#26bfff','#ff291c','#e4914a'][elements[i]];
 function sealArt(i,b){
   return `<div class="seal28">
     <h3>${names[i]}</h3>
     <div class="sigil28" aria-hidden="true">
       <svg viewBox="0 0 120 120" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="currentColor" fill-opacity=".2">
         <circle cx="60" cy="60" r="58" stroke-width=".8" fill="none" opacity=".38"/>
         <circle cx="60" cy="60" r="54" stroke-width="2" stroke-dasharray=".1 6" opacity=".6" fill="none"/>
         ${seal(i)}
       </svg>
       <i></i><i></i><i></i><i></i><i></i>
     </div>
     <div class="rank28"><b>${Glossary.rank(b.r)}</b>${btn('bookRanks:'+i,'Xem 5 cấp')}</div>
   </div>`
 }
 function durationButton(n){
   const average=Math.round(Array.from({length:n},(_,k)=>trainingRate(k)).reduce((a,b)=>a+b,0)/n);
   return btn(n===1?'bookTrain':'bookTrain:'+n,n+' năm<small>Tu vi '+average+'%</small>','',n===1?'primary':'',!canStudy())
 }
 function library(i){
   const d=s.dao,b=d.books[i],main=d.main===i,m=rate(),max=b.r===4;
   return `<div class="daoBox library28">
     ${m===3?`<div class="bookDuo17">${active().map(n=>btn('bookFocus:'+n,(n===d.main?'Chính':'Phụ')+' · '+names[n]+(ready(d.books[n])?' ◆':''),'',n===i?'primary':'')).join('')}</div>`:''}
     <section class="folio28 element28-${elements[i]}">
       ${sealArt(i,b)}
       <div class="facts28">
         <div class="spread"><b>${Glossary.group([main?'main':'side','grade'+b.g],(main?'Tu chính':'Tu phụ')+' · '+Dao.grades[b.g]+' phẩm')}</b>${btn('bookElements:'+i,'Hệ '+element(i),'leaf')}</div>
         <strong>${detail(i,b)}</strong>
         ${max?'<b>Đã đạt Tông sư</b>':meter('Kinh nghiệm',Math.floor(b.x*m/3),goal[b.r]*m)}
         <small>Giới hạn · ${Birth.realm(s.path,caps[b.g])} (${caps[b.g]+1}/7) · ${m===3?'Song tu':'Đơn tu'} · ${s.coin} linh thạch</small>
       </div>
       <div class="study28">
         ${ready(b)?btn('bookBreak:'+i,b.g===3?'Đột phá · Độ kiếp':'Đột phá · '+ranks[b.r+1],'mountain','primary golden16'):''}
         <div class="durations28"><b>Chuyên tu</b>${[1,5,10].map(durationButton).join('')}</div>
         <small>Hiệu suất tu vi trung bình nếu tu đủ số năm. Kinh nghiệm mỗi bộ giữ nguyên +${studyXP()} mỗi năm, cộng ${2+5*has(67)} khi qua năm.</small>
       </div>
     </section>
     ${upgrade(i,b)}
     <small>Đủ điểm phải tự đột phá. Du ngoạn thêm 3–12 điểm. Thắng trận +${12+18*has(63)}. Song tu cần gấp 3 kinh nghiệm mỗi bộ.</small>
     ${dual()?'<small>Đã mở song tu · '+(d.physique?'Thể chất Song mạch':'Thiên phú')+'</small>':btn('awakening','Khai Song mạch · Cần Căn cơ và Thần thức cơ bản ≥ 19','leaf','',!eligible())}
   </div>`
 }
 const eligible=()=>[2,5].every(k=>Stats.values()[k]-Gear.mods()[k]>=19);


 function defense(){
   const v=s.dao.main<0?1:1+stance[elements[s.dao.main]][4]/100;
   return Math.max(.4,active().reduce((m,i)=>kind(i)===1?m*(1-amount(i,s.dao.books[i])/100):m,v))
 }
 function regen(){
   return active().reduce((n,i)=>kind(i)===2?n+amount(i,s.dao.books[i]):n,s.dao.main<0?0:stance[elements[s.dao.main]][5])
 }
 const regenName=()=>active().filter(i=>kind(i)===2).map(i=>names[i]).join(' & ')||names[s.dao.main];
 function combat(b,i,m,hit,factor){
   const turn=Clash.state(b).hero;
   const notes=m.notes=[],pairs=Gear.duels(b),strike=i!==3&&hit>0;
   for(const j of active()){
     const n=amount(j,s.dao.books[j]),k=kind(j);let used=true;
     if(k===0&&strike&&!b.firstDao)hit=Math.floor(hit*n);
     else if(k===3&&i===2)hit+=Math.floor(hit*n/100);
     else if(k===4&&strike&&turn%2===1)hit+=n;
     else if(k===5&&strike)m.drain=(m.drain||0)+n/100;
     else if(k===9&&strike&&!b.firstDao)hit+=n;
     else if(strike&&(k===6&&turn%3===2||k===7&&2*s.hp<=s.max||k===8&&2*b.hp<=b.max||k===10&&i===0||k===11&&b.firstDao))hit+=Math.floor(hit*n/100);
     else used=false;
     if(used){(m.seals??=[]).push(j);notes.push('Công pháp '+names[j])}
   }
   if(s.dao.main>=0){
     const e=elements[s.dao.main], [,,,attack]=stance[e];
     if(e!==0||turn>0)hit=Math.floor(hit*(100+attack)/100);
     
   }
   if(strike)b.firstDao=true;
   // The attack bonus belongs to the character. Only the matching item is silenced.
   if(pairs.some(w=>w.edge===1))hit=Math.floor(hit*1.2);
   m.assists=[];
   if(turn%3===0){
     for(const w of pairs){
       if(w.id<0||w.edge===-1)continue;
       const a={w,heal:0};
       if(w.element===1)factor*=.4;
       if(w.element===2){
         const before=s.hp;apply({hp:w.power});a.heal=s.hp-before
       }
       m.assists.push(a)
     }
     m.ward=pairs.find(w=>w.edge!==1&&w.enemy===1)
   }
   return [hit,factor]
 }
 const enemyLine=b=>'<div class="enemyLine">'+Gear.forecast(b)+'</div>';
 function go(id,i){
   if(!['bookShelf','bookPause','bookInspect','bookElements','bookRanks','bookFocus','dao','bookBreak','bookStorm','bookView','bookUse','bookSide','bookTrain','bookRaise','bookPay','awakening','system','sysAsk','sysTake','sysJump','sysSkip'].includes(id))return false;
   if(!alive()||Road.compulsory()){if(alive()&&!s.battle)notify('Hoàn tất biến cố đang diễn ra trước.');return true}
   const d=s.dao,q=d.sys;
   if(id==='dao'){Desk.go('tab-manual');return true}
   if(id==='system'&&here()){system();return true}
   if(Desk.is('bag')||Desk.is('manual')){
     if(id==='bookFocus'&&active().includes(i)){focus(i);render();return true}
     if(id==='bookInspect'&&dlg.open&&modal==='bookShelf'){dlg.close();Desk.go('tab-guild');return true}
     if(id==='bookShelf'){shelf();return true}
     if(id==='bookElements'&&active().includes(i)){elementsPreview(i);return true}
     if(id==='bookRanks'&&owned().includes(i)){rankPreview(i);return true}
     if(id==='bookView'&&owned().includes(i)){inspect(i);return true}
     if(['bookUse','bookSide','bookPause'].includes(id)){
       switchBook(id,i);return true
     }
   }
   if(!dlg.open&&!Desk.is('manual'))return true;
   if(id.startsWith('sys')){
     if(!dlg.open||!here()||modal!=='system'&&modal!=='offer')return true;
     if(id==='sysJump'&&q.busy){
       dlg.close();if(q.id===3)Desk.go('tab-manual');else Desk.go(q.id===1||q.id===5?'tab-wander':q.id===2?'tab-study':'tab-train');return true
     }
     if(q.busy)return true;
     if(id==='sysSkip'&&q.changed!==s.age){rotate(q);save();render();system();return true}
     if(!sane(i,2))return true;
     if(id==='sysAsk'){
       const years=duration(q.id,i);
       show('offer',title(offers[q.id][0],i?'Nghịch mệnh':'Hệ thống')+`<div class="daoBox"><h3>${offers[q.id][2]} ×${offers[q.id][3]} trong ${years} năm</h3><p>Hạn ${s.age+years} tuổi. Sau khi nhận, ngươi không thể hủy. Trễ hạn mất tới ${loss(i)} tu vi và ${i?105:40}% sinh lực tối đa${has(62)?' (giảm một nửa nhờ Tường lửa)':''}. Nếu cạn máu, kiếp này có thể kết thúc.</p><div class="spread">${btn('system','Quay lại','back')}${btn('sysTake:'+i,'Nhận lời','next','primary')}</div></div>`)
     }else if(id==='sysTake'&&modal==='offer'){
       Object.assign(q,{busy:true,risk:i,start:measure(q.id),due:s.age+duration(q.id,i)});
       log('Hệ thống · '+offers[q.id][0],offers[q.id][2]+' ×'+offers[q.id][3]+' · Hạn '+q.due+' tuổi.');dlg.close();Desk.refresh()
     }
     return true
   }
   if(!Desk.is('manual')&&!(Desk.is('bag')&&dlg.open))return true;
   if(id==='bookStorm'){ascend(i,true);return true}
   if(dlg.open&&!['raise','bookInfo'].includes(modal))return true;
   if(id==='bookBreak'){ascend(i);return true}
   const b=d.books[i];
   if(id==='bookTrain'){
     const count=Number.isNaN(i)?1:i;
     if(![1,5,10].includes(count)||!active().includes(selected)||!canStudy())return true;
     const perYear=studyXP()+2+5*has(67);
     const untilReady=Math.min(...active().map(j=>d.books[j]).filter(b=>b.r<4&&!ready(b)).map(b=>Math.ceil((goal[b.r]*3-b.x)*rate()/(3*perYear))));
     Life.confirmTraining(count,()=>{
     const before=s.age,points=s.xp,books=active(),base=books.map(j=>Math.floor(d.books[j].x*rate()/3));
     let stop='';
     for(let k=0;k<count&&alive()&&canStudy();k++){
       const learning=books.filter(j=>!ready(d.books[j])&&d.books[j].r<4);
       d.study++;
       Life.year('Chuyên tu · '+books.map(n=>names[n]).join(' & '),train(studyXP()),{xp:18});
       if(!alive())break;
       if(learning.some(j=>ready(d.books[j])))stop='Đủ kinh nghiệm đột phá';
       else if(justResolved())stop='Ủy thác đã kết thúc';
       else if(Life.crossing()||Road.compulsory())stop='Có tin mới';
       else if(s.age>=Stats.life()-1)stop='Sắp hết thọ nguyên';
       else if(s.xp>=Stage27.need()&&points<Stage27.need())stop='Đã đầy tu vi';
       if(stop)break
     }
     const report=books.map((j,k)=>names[j]+' +'+(Math.floor(d.books[j].x*rate()/3)-base[k])+' kinh nghiệm').join(' · ')+' · Tu vi +'+(s.xp-points)+(stop?' · '+stop:'');
     if(alive()&&count>1)log('Chuyên tu · '+(s.age-before)+' năm',report);
     Desk.refresh(s.age>before)
     },{perYear,ready:untilReady});return true
   }
   if(id==='awakening'&&eligible()&&!dual()){d.physique=true;log('Song mạch','Hai luồng linh khí vận hành độc lập. Đã có thể tu luyện bộ công pháp thứ hai.')}
   else if(!owned().includes(i)||!b)return true;
   else if(id==='bookRaise'&&b.g<3&&s.coin>=price(b)){
     returnRaise=dlg.open;show('raise',title(names[i]+' · '+Glossary.grade(b.g+1),'Nâng phẩm công pháp')+`<div class="daoBox"><p>${detail(i,{...b,g:b.g+1})} · Giới hạn mới ${Birth.realm(s.path,caps[b.g+1])}.</p><p>Còn ${s.coin-price(b)} linh thạch sau khi nâng. Giữ nguyên độ tinh thông.</p><div class="spread">${btn(returnRaise?'bookView:'+i:'close','Quay lại','back')}${btn('bookPay:'+i,'Trả '+price(b)+' linh thạch','coin','primary')}</div></div>`);return true
   }else if(id==='bookPay'&&dlg.open&&modal==='raise'&&b.g<3&&s.coin>=price(b)){
     const bill=price(b);s.coin-=bill;b.g++;log('Nâng phẩm · '+names[i],grades[b.g]+' phẩm · −'+bill+' linh thạch.')
   }else return true;
   if(dlg.open)dlg.close();save();render();
   if(id==='bookPay'&&returnRaise)inspect(i);
   return true
 }
 return {reactive:k=>active().filter(i=>kind(i)===k),seal,color,grades,caps,ranks,haloGoal,defense,regen,regenName,go,init,year,valid,artIndex:i=>kind(i)%6,preview:i=>element(i)+' · '+detail(i,{g:0,r:0}),owned,names,findBook,bag,insight,panel,focus,canBreak:()=>active().some(i=>ready(s.dao.books[i])),banner,justResolved,blocked,combat,enemyLine}
})();


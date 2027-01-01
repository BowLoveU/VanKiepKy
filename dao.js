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
   ['Thủy Kính Liên Hoàn',2,11,14],['Trúc Tâm Tịnh Khí',1,2,10],['Lô Vân Kiếm Ý',0,0,2.4],['Mộng Đăng Dẫn Hồn',3,8,40],
   ...SchoolLibrary.manuals
 ];
 const names=manuals.map(a=>a[0]),kind=i=>manuals[i][2],original=[0,1,2,3,4,5];
 const ranks=['Nhập môn','Tiểu thành','Đại thành','Viên mãn','Tông sư'];
 const grades=['Linh','Huyền','Địa','Thiên'],caps=[2,3,5,6],costs=[110,295,630],goal=[520,1160,2180,3900];
 const here=()=>s.origin===48,dual=()=>has(65)||has(66)||s.dao.physique;
 const slots=6;
 const active=(d=s.dao)=>[d.main,d.second,...(d.support||[])].filter(i=>i>=0);
 function supportsValid(d){
   if(d.support===undefined)return true;
   if(!Array.isArray(d.support)||d.support.length>slots-2||d.support.length&&d.second<0)return false;
   return d.support.every(i=>sane(i,d.books.length)&&d.owned?.includes(i))&&new Set(active(d)).size===active(d).length
 }
 const role=(d,i)=>d.main===i?'Chính':d.second===i?'Phụ':'Trợ '+(d.support.indexOf(i)+1);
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
 function findBook(i,grade=0){
   const remain=(i>=6&&manuals[i]?[i]:original).filter(k=>!owned().includes(k));
   if(!remain.length)return '';
   if(!remain.includes(i))i=pick(remain);
   owned().push(i);s.dao.seek=0;
   s.dao.books[i].g=Math.max(s.dao.books[i].g,grade);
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
   if(!d||!(d.main===-1||sane(d.main,d.books?.length))||!(d.second===-1||d.main>=0&&sane(d.second,d.books?.length)&&d.second!==d.main&&(d.physique||r.talents.some(n=>[65,66].includes(n))))||typeof d.physique!=='boolean'||!sane(d.study,10000)||!sane(d.wins,100000)||!Array.isArray(d.books)||![6,48,SchoolLibrary.branchStart,SchoolLibrary.legacyCount,names.length].includes(d.books.length)||!d.books.every(b=>b&&sane(b.r,5)&&sane(b.g,4)&&sane(b.x,b.r===4?1:goal[b.r]*3+1)&&(b.falls===undefined||sane(b.falls,30))))return false;
   if(!ManualRoot.valid(r))return false;
   if(d.owned!==undefined&&(!Array.isArray(d.owned)||d.owned.length>d.books.length||new Set(d.owned).size!==d.owned.length||!d.owned.every(i=>sane(i,d.books.length))||!sane(d.seek,5)||![d.main,d.second,d.paused??-1].every(i=>i===-1||d.owned.includes(i))))return false;
   if(r.origin!==48&&r.talents.some(i=>i>=60&&i<66))return false;
   if(!supportsValid(d)||active(d).some(i=>caps[d.books[i].g]<r.level))return false;
   const q=d.sys;return !!q&&sane(q.id,offers.length)&&typeof q.busy==='boolean'&&sane(q.risk,2)&&sane(q.start,1e6)&&sane(q.due,2100)&&sane(q.done,2000)&&(q.hardDone===undefined||sane(q.hardDone,q.done+1))&&sane(q.changed,2100)&&sane(q.stamp+1,2101)&&typeof q.last==='string'&&q.last.length<600&&(!q.busy||r.origin===48&&q.due>r.age)
 }
 // Store thirds so changing the number of active manuals cannot multiply saved progress.
 const rate=()=>s.dao.second>=0?3:1;
 function amount(i,b,scale=affinity(i),level=s.level){
   const k=kind(i),base=manuals[i][3]??[2,12,4,35,12,7][k];
   const basePower=base+[1,6,3,20,7,4,15,9,10,12,5,4][k]*3*b.r+[.5,4,2,10,4,2,8,5,6,6,3,2][k]*b.g;
   // Flat bonuses otherwise fall behind health and attack at higher realms.
   const growth=k===2||k===4||k===9?1+level*level/4:1;
   const value=basePower*scale*growth;
   return k===0?Math.round(value*100)/100:Math.round(value)
 }
 const affinity=i=>s.root===elements[i]?2+s.level/10:.5;
 const resonance=i=>roots[s.root][0]+' linh căn · '+(s.root===elements[i]?'Hợp hệ +'+(100+s.level*10):'Lệch hệ −50')+'% uy lực';
 function detail(i,b,short=false){
   const n=amount(i,b);
   const base=['Đòn đánh đầu tiên ×'+n,'Giảm '+n+'% sát thương nhận vào (công pháp và thế ngũ hành giảm tối đa 60%)','Hồi '+n+' máu sau mỗi lượt địch','Tuyệt kỹ thêm '+n+'% sát thương','Nếu tấn công ở lượt ra tay chẵn, gây thêm '+n+' sát thương','Hút máu bằng '+n+'% sát thương đòn đánh',
     'Mỗi lượt thứ ba, đòn đánh mạnh thêm '+n+'%','Khi còn nửa máu trở xuống, tăng '+n+'% sát thương',
     'Khi địch còn nửa máu trở xuống, tăng '+n+'% sát thương','Đòn đầu cộng '+n+' sát thương'+(i===18?'. Mỗi đòn trúng có 50% gây Cháy. Hai đòn trúng tiếp theo mỗi đòn thêm 8 sát thương. Kích hoạt lại sẽ làm mới thời hạn.':''),
     'Đánh thường thêm '+n+'% sát thương','Từ đòn thứ hai, sát thương tăng '+n+'%'][kind(i)];
   const summary=short?base.split(/ \(|\. /)[0]+(i===18?' · 50% gây Cháy':''):base;
   return summary+ManualForms.detail(i)
 }
 const ready=b=>b.r<4&&b.x>=goal[b.r]*3;
 const readyBooks=()=>active().filter(i=>ready(s.dao.books[i]));
 const canBreak=()=>readyBooks().length>0;
 const bookGain=n=>s.dao.second>=0&&BirthCatalog.trait(66)?2*n:n;
 function train(x){
   const notes=[];
   x=bookGain(x);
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
   const n=(key==null?3:!won?4:great?12:match?9:6)+RealmLaws.insight();
   const result=[];
   if(d.main>=0)result.push((great?'Đốn ngộ':match&&won?'Tâm pháp cộng hưởng':'Cảm ngộ')+' · '+(train(n)||'Công pháp đã đầy'));
   // Insight trains equipped techniques only. Rare trials grant their own rewards.
   return result.join(' · ')+(won?LawInsight.offer('encounter'):'')
 }
 function advanceBook(i,b,label){
   b.x=0;b.r++;b.falls=0;
   return {title:'Đột phá · '+label,body:detail(i,b)}
 }
 function ascend(i,confirm=false){
   const b=s.dao.books[i];
   if(i!==selected||!active().includes(i)||!ready(b))return;
   const label=names[i]+' · '+ranks[b.r+1];
   const duel=b.g===3,loss=Math.ceil(goal[b.r]*(duel?.15:.05)),points=loss*rate();
   if(!confirm){show('bookStorm',BookStorm.ask(i,label,b,points));return}
   if(!dlg.open||modal!=='bookStorm'||!dlg.querySelector('[data-do="bookStorm:'+i+'"]'))return;
   const timing=BookStorm.timing(b);
   // Pay once before the first beat. A closed or reloaded trial keeps the loss.
   b.x-=loss*3;b.falls=Math.min(29,(b.falls||0)+1);
   const cost='Mất '+points+' kinh nghiệm công pháp. Lần sau hai vòng trùng khít lâu hơn '+BookStorm.bonus(b.falls)+' ms so với ban đầu.';
   log((duel?'Kiếp nạn':'Đột phá')+' · '+names[i],'Dở dang · '+cost);
   const note=s.log[0];
   save();render();
   show('bookTrial',BookStorm.arena(label));
   BookStorm.play(timing,result=>{
     if(s?.dao?.books[i]!==b)return;
     if(!duel){
       dlg.close();
       const message=result.total+'/500 điểm · ';
       if(result.total>=300){
         const next=advanceBook(i,b,label);
         note.title=next.title;note.body=message+next.body
       }else note.body=message+cost;
       Desk.refresh();notify(note.title+' · '+note.body);return
     }
     note.body=result.total+' điểm · Chờ quyết đấu. '+cost;
     Tribulation.manual(i,result)
   })
 }
 function resolveTrial(i,won){
   const b=s.dao.books[i];
   if(!won){log('Chưa vượt kiếp · '+names[i],'Còn 1 sinh lực. Đã mất '+Math.ceil(goal[b.r]*.15)*rate()+' kinh nghiệm công pháp.');return}
   const result=advanceBook(i,b,names[i]+' · '+ranks[b.r+1]);
   log(result.title,result.body)
 }
 const measure=id=>[s.won,s.wander?.turn||0,s.chron.study.reduce((a,b)=>a+b,0),s.dao.study,s.won,s.wander?.turn||0][id];
 const totalGoal=6,hardGoal=2;
 const haloGoal=`Hoàn thành ${totalGoal} ủy thác, trong đó có ít nhất ${hardGoal} lần Nghịch mệnh, để nhận vòng Đảo thời.`;
 const hasHalo=()=>s.pack.bag.includes(63)||s.pack.reserve.includes(63);
 const payout=risk=>({xp:(120+35*s.level)*(risk+1)*(1+has(61)),coin:45*(risk+1),pill:(risk+1+(BirthCatalog.origin(48)?2:0))*(BirthCatalog.trait(61)?2:1)});
 const duration=(id,risk)=>offers[id][4]+(BirthCatalog.trait(60)?4:2)*has(60)-2*risk;
 const penalty=risk=>Math.ceil(s.max*(risk?1.05:.4)*(has(62)?.5:1));
 const loss=risk=>Math.ceil((risk?100:35)*(BirthCatalog.trait(62) ? .5 : 1));
 const bookYear=()=>2+(BirthCatalog.trait(67)?8:5)*has(67);
 function rotate(q){
   do{q.id=(q.id+1)%offers.length}while(q.id===2&&measure(2)>118);
   q.busy=false;q.changed=s.age
 }
 function year(healingYear=false){
   const d=s.dao,q=d.sys,wins=Math.max(0,s.won-d.wins);d.wins=s.won;
   const note=train(bookYear()+wins*(12+18*has(63)));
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
 // A contract is settled after the action that reaches its due age.
 // Leave one action for each outstanding victory, journey or lesson.
 function systemWindow(){
   const q=s.dao.sys;
   if(!here()||!q.busy)return null;
   const offer=offers[q.id],left=Math.max(1,offer[3]-(measure(q.id)-q.start));
   const risk=q.due===s.age+1?'Qua năm sẽ trễ hạn, mất '+penalty(q.risk)+' sinh lực và tối đa '+loss(q.risk)+' tu vi. Có thể mất mạng.':'Dành thêm một năm cho việc khác có thể khiến ngươi trễ hạn.';
   const warning='Hệ thống · '+offer[0]+' còn '+left+' lượt cần làm, hạn '+q.due+' tuổi. '+risk;
   return {age:q.due-left,due:q.due,left,name:offer[0],warning}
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
 const canRaise=b=>b.g<3&&s.coin>=price(b);
 const upgradable=()=>active().filter(i=>canRaise(s.dao.books[i]));
 const canUse=b=>s.level<=caps[b.g];
 function focus(i){
   selected=i??active().find(n=>ready(s.dao.books[n]))??active().find(n=>caps[s.dao.books[n].g]<=s.level&&s.level<6)??s.dao.main
 }
 let returnRaise=false,inspected=-1;
 const studyXP=(years=1)=>18+RealmLaws.study(years)+Math.floor(Stats.values()[3]*.45);
 const bag=()=>btn('bookShelf','Công pháp sở hữu · '+owned().length,'book','owned17');
 const searchText=()=>'Vượt thử thách của phái rồi tích '+Orders.bookFee+' '+(wMode()?'công trạng':'cống hiến')+' để đổi bí kíp ở Thông tin. Mỗi lượt du ngoạn có '+Wander.rateText()+' cơ hội gặp Đại cơ duyên. Vượt qua thử thách để nhận bí kíp.';
 const findMore=()=>btn('tab-guild','Xem tông môn','hall','primary');
 function panel(){
   const d=s.dao;
   if(!active().includes(selected))focus();
   const first=owned()[0],story=Chronicle.manual();
   return '<div class="sectionHead"><h2>Công pháp</h2>'+bag()+'</div>'+
     (d.main<0?firstManual(first)+songGate():library(selected))+
     (story?'<details class="manualExtras storyManual"><summary>Tâm pháp bổ trợ</summary>'+story+'</details>':'')
 }
 function firstManual(first){
   return `<div class="daoBox empty17">
     <section class="unopened28"><h3>${first==null?'Chưa có bí kíp':'Bí kíp chưa mở'}</h3>
       <span>${first==null?'Học một công pháp để có thể đột phá cảnh giới.':'Chọn bộ công pháp chính. Lần đầu học không mất tu vi.'}</span>
     </section>
     ${first==null?`<div class="upgradeLine"><span>${SonMon.active()?'Mở vườn lấy 6 vật tư rồi vào Tông môn → Phân đường & công pháp.':'Qua khảo hạch, tích '+Orders.bookFee+' '+(wMode()?'công trạng':'cống hiến')+' rồi vào Tông môn → Đổi thưởng.'}</span>${findMore()}</div>
       <details class="manualExtras"><summary>Tìm bí kíp khi du ngoạn</summary>Mỗi lượt có ${Wander.rateText()} cơ hội gặp Đại cơ duyên. Vượt thử thách để được truyền công.</details>`:
       `<button class="bookTile17" data-do="bookView:${first}">${bookArt(first)}<span><b>${names[first]}</b><small>Hệ ${element(first)}</small></span><strong>Xem để học →</strong></button>`}
     </div>`
 }
 let coverObserver,bookmark;
 function drawCover(tile){
   const blank=tile.querySelector('[data-cover]');
   if(blank)blank.outerHTML=bookArt(Number(blank.dataset.cover))
 }
 function shelf(){
   const d=s.dao,back=dlg.open&&modal==='bookInfo'&&bookmark?.owner===s&&bookmark.i===inspected?bookmark:null;
   coverObserver?.disconnect();bookmark=null;
   show('bookShelf',title('Công pháp sở hữu','Túi đồ · Ngăn bí kíp · '+owned().length+' bộ')+`
   <div class="daoBox">${BookFilter.controls()}<div class="shelf17">${owned().map(i=>{
     const b=d.books[i],on=active().includes(i);
     return `<button class="bookTile17 ${on?'on17':''}" data-do="bookView:${i}"><span aria-hidden="true" class="gearIcon daoBook" data-cover="${i}"></span><span><b>${names[i]}</b>
       <small>${element(i)} · ${grades[b.g]} · ${ranks[b.r]} · ×${affinity(i)}</small>
       <span class="bookEffect">${detail(i,b,true)}</span><span class="bookPair"></span></span><strong>${on?'✓ '+role(d,i):'Sử dụng →'}</strong></button>`
   }).join('')}</div>
   <p>${owned().length?'Chọn một bộ để xem các cấp, nâng phẩm hoặc đổi công pháp.':'Ngăn bí kíp đang trống.'}</p>
   <div class="upgradeLine"><span>${searchText()}</span>${owned().length<names.length?btn('bookInspect','Xem tông môn','hall','primary'):''}</div></div>`)
   BookFilter.attach(dlg,back?.filters,dual());
   const tiles=dlg.querySelectorAll('.bookTile17');
   if(back){
     dlg.scrollTop=back.top;
     dlg.querySelector('[data-do="bookView:'+back.i+'"]')?.focus({preventScroll:true})
   }
   const frame=dlg.getBoundingClientRect();
   const visible=Array.from(tiles).filter(tile=>{
     if(tile.hidden)return false;
     const r=tile.getBoundingClientRect();
     return r.bottom>=frame.top&&r.top<=frame.bottom||tile===document.activeElement
   });
   if(!window.IntersectionObserver){tiles.forEach(drawCover);return}
   visible.forEach(drawCover);
   coverObserver=new IntersectionObserver(entries=>{
     for(const {target,isIntersecting} of entries){
       if(!target.isConnected)continue;
       if(isIntersecting)drawCover(target);
       target.classList.toggle('shelfAway',!isIntersecting)
     }
   },{root:dlg});
   tiles.forEach(tile=>coverObserver.observe(tile));
   const observer=coverObserver;
   dlg.addEventListener('close',()=>observer.disconnect(),{once:true})
 }
 function elementsTable(i){
   return `<div class="elem17">${stance.map(([name,good,bad],k)=>`<div class="${k===elements[i]?'this17':''}"><b>${name}</b><span>${good}</span><span>${bad}</span><strong>${k===elements[i]?'←':''}</strong></div>`).join('')}</div><small>Hệ số sát thương nhận vào do công pháp và thế ngũ hành thấp nhất là 0,40, tương đương giảm tối đa 60%.</small>`
 }
 function elementsPreview(i){
   show('bookInfo',title(names[i]+' (Công pháp)','Ngũ hành · '+element(i))+'<div class="daoBox">'+elementsTable(i)+'<small>Thế ngũ hành lấy từ bộ chính. Kỹ năng mỗi bộ được tính theo linh căn riêng. '+resonance(i)+'.</small></div>')
 }
 function rankPreview(i){
   const b=s.dao.books[i];
   show('ranks',title(names[i]+' (Công pháp)',Glossary.grade(b.g)+' · Năm cấp tinh thông')+`
     <div class="daoBox"><div class="levels17">${ranks.map((n,j)=>`<div class="${b.r===j?'this17':''}"><b>${Glossary.rank(j)}</b><span>${detail(i,{...b,r:j})}</span><strong>${b.r===j?'Đang ở đây':b.r>j?'✓ Đã đạt':goal[j-1]*rate()+' điểm'}</strong></div>`).join('')}</div>
     <small>Đủ kinh nghiệm, chọn Đột phá để bắt 5 nhịp. Linh, Huyền và Địa cần 300/500 điểm. Thiên phẩm phải thắng lôi ảnh.</small>
     <div>${btn('bookView:'+i,'Xem bộ này','book')} ${btn('close','Đóng','back')}</div></div>`)
 }
 function upgrade(i,b,compact=false){
   if(b.g===3)return '';
   const effect=detail(i,{...b,g:b.g+1})+' · Giữ nguyên cấp';
   return `<div class="upgradeLine"><div><b>${Glossary.grade(b.g+1)} · tối đa ${Birth.realm(s.path,caps[b.g+1])}</b>
     ${compact?`<details class="manualExtras"><summary>Hiệu quả nâng phẩm</summary>${effect}</details>`:'<small>'+effect+'</small>'}</div>
     ${btn('bookRaise:'+i,'Nâng · '+price(b)+' linh thạch',s.coin<price(b)?'lock':'coin','',s.coin<price(b))}</div>`
 }
 function penaltyFor(i,side){
   const d=s.dao,old=side?(d.second>=0?d.second:d.paused??-1):d.main;
   const pct=old<0||old===i?0:elements[old]===elements[i]?10:20;
   return {pct,amount:Math.ceil(s.xp*pct/100)}
 }
 function inspect(i){
   if(dlg.open&&modal==='bookShelf'){
     bookmark={owner:s,i,top:dlg.scrollTop,filters:BookFilter.values(dlg)};
     coverObserver?.disconnect()
   }
   inspected=i;
   const d=s.dao,b=d.books[i],main=i===d.main,second=i===d.second;
   const cost=penaltyFor(i,false),aux=penaltyFor(i,true);
   const assisting=d.support?.includes(i),full=active().length===slots;
   const label=main?'Đang tu chính':second?'Đang tu phụ':assisting?'Đang trợ tu':'Chưa trang bị';
   const lock=!canUse(b);
   show('bookInfo',title(names[i]+' (Công pháp)',label+' · '+Glossary.grade(b.g)+' · Hệ '+element(i))+`
     <div class="daoBox inspect17">
     <div class="daoPage element28-${elements[i]}">
       <div class="daoPlate" aria-hidden="true">${illustration(i)}</div>
       <div class="daoPageText"><div><b>${Glossary.rank(b.r)} · ${detail(i,b)}</b><small>Giới hạn · ${Birth.realm(s.path,caps[b.g])} ${lock?' · Cần nâng phẩm để học':''}</small></div>${btn('bookRanks:'+i,'Xem 5 cấp','book')}</div>
     </div>
     <b>${resonance(i)}</b>${elementsTable(i)}
     <small>Khi giao đấu, hệ ngũ hành lấy theo bộ chính. Các bộ phụ và trợ tu vẫn dùng kỹ năng. Thêm hoặc dừng trợ tu không mất tu vi. Đổi bộ cùng hệ mất 10% tu vi, khác hệ mất 20%. Cấp và kinh nghiệm từng bộ được giữ lại.</small>
     ${!main&&!lock?`<div class="backlash17 ${cost.amount?'warn17':''}">${cost.pct?'Đổi bộ chính sẽ mất '+cost.amount+' tu vi ('+cost.pct+'%) · Còn '+(s.xp-cost.amount)+' / '+(Stage27.need()||0):'Học bộ đầu tiên không mất tu vi'}</div>`:''}
     <div class="row wrap">${btn('bookShelf','Quay lại','back')}
     ${!main?btn('bookUse:'+i,d.main<0?'Học làm tu chính':second?'Đổi chỗ hai bộ':'Đổi tu chính','book','primary',lock):'<b>✓ Đang tu chính</b>'}
     ${dual()&&!main&&d.main>=0?(second?btn('bookPause:'+i,d.support?.length?'Dừng tu phụ và trợ tu':'Dừng tu phụ','pair'):btn('bookSide:'+i,'Tu phụ'+(aux.pct?' · −'+aux.amount+' tu vi':''),'pair','',lock)):''}
     ${d.second>=0&&!main&&!second?(assisting?btn('bookStop:'+i,'Dừng trợ tu','back'):btn('bookAssist:'+i,full?'Đã đủ 6 bộ':'Thêm trợ tu · '+active().length+'/'+slots,'book','primary',lock||full)):''}</div>
     ${upgrade(i,b)}</div>`)
 }
 function switchBook(id,i){
   if(!dlg.open||modal!=='bookInfo'||inspected!==i||!owned().includes(i))return;
   const d=s.dao,side=id==='bookSide',before=s.xp;
   if(i===d.main||!canUse(d.books[i]))return;
   const pos=d.support?.indexOf(i)??-1;
   if(id==='bookAssist'){
     if(!dual()||d.second<0||active().includes(i)||active().length>=slots)return;
     (d.support??=[]).push(i);log('Thêm trợ tu',names[i]+' · '+detail(i,d.books[i]))
   }else if(id==='bookStop'){
     if(pos<0)return;
     d.support.splice(pos,1);log('Dừng trợ tu',names[i]+' · Giữ tiến độ tu luyện.')
   }else if(id==='bookPause'&&i===d.second){d.paused=d.second;d.second=-1;delete d.support;log('Dừng tu phụ',names[i]+' (Công pháp) · Giữ tiến độ tu luyện.')}
   else if(side||id==='bookUse'){
     if(side&&(!dual()||d.main<0||i===d.second))return;
     const cost=penaltyFor(i,side);
     s.xp-=cost.amount;
     if(pos>=0)d.support[pos]=side?d.second:d.main;
     if(side){d.second=i;delete d.paused}
     else {if(i===d.second)d.second=d.main;d.main=i}
     log((side?'Tu phụ · ':'Tu chính · ')+names[i]+' (Công pháp)','Hệ '+element(i)+' · '+detail(i,d.books[i])+(cost.pct?' · Mất '+cost.amount+' tu vi':''));
   }else return;
   dlg.close();Desk.go('tab-manual');focus(active().includes(i)?i:d.main);render();
   const message=id==='bookAssist'?'Đã thêm trợ tu':id==='bookStop'?'Đã dừng trợ tu':id==='bookPause'?'Đã dừng tu phụ':(side?'Đã chọn tu phụ':'Đã chọn tu chính')+(s.xp<before?' · Mất '+(before-s.xp)+' tu vi':'');
   const status=document.querySelector('.library28 .manualStatus');
   if(status)status.textContent=message;
   else notify(message)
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
 // The newer volumes keep their school's central stamp and identify their grade on the rim.
 const rings=['M16 16H31M89 104H104','M13 32V13H32M88 107H107V88','M13 32V13H32M88 107H107V88M10 63L17 56M103 64L110 57','M13 32V13H32M88 107H107V88M10 63L17 56M103 64L110 57M28 107H13V92M92 13H107V28'];
 for(let i=48;i<names.length;i++){
   const {source,grade,alternate,volume}=SchoolLibrary.emblem(i);
   strokes[i]=strokes[source]+rings[grade]+(alternate?'M48 14L60 7 72 14 60 21Z':'')+(volume?'M'+(30+volume*12)+' 10v12':'')
 }
 const seal=i=>`<path d="${strokes[i]}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
 const color=i=>['#ffbf32','#29ec84','#26bfff','#ff291c','#e4914a'][elements[i]];
 // Each title has an illustrated plate and its own outer brushwork for the seal.
 // Both sets of paths are drawn around (0,0), within the 82-unit seal radius.
 const plates={
   'Nhất kích':['cut',
     'M-24 15L22-44 43-54 39-31-9 28ZM-33 8L-27 19-12 32 0 35M-18 26L-36 47M-40 42L-31 51',
     'M-55 28Q-21 0 8-42M-33 51Q10 29 49-25M-41-16L-37-27-33-16-23-12-33-9-37 2-41-9-51-12ZM31 9L34 18 43 21 34 24 31 33 28 24 19 21 28 18Z'],
   'Kim chung':['chime',
     'M-32 23Q-23 13-22-14Q-21-37 0-38Q21-37 22-14Q23 13 32 23ZM-32 23Q0 36 32 23M-7 30Q0 46 7 30M-8-38Q-12-55 0-55T8-38',
     'M-44-21Q-61 1-54 27M44-21Q61 1 54 27M-65-12Q-76 10-66 32M65-12Q76 10 66 32M-28 50Q0 68 28 50'],
   'Trường sinh':['bloom',
     'M-6 48Q-19 16-8-12T12-49M-11 14Q-48 18-50-19Q-18-21-11 14ZM-8-8Q-2-44 40-36Q32-5-8-8ZM-7 43Q11 31 27 35',
     'M-3 63Q-33 51-57 29T-49-46M5 62Q48 51 60 18Q69-2 52-26M-63-18Q-71-31-57-39Q-51-28-63-18ZM49 47Q59 34 68 39Q63 50 49 47Z'],
   'Lôi âm':['flash',
     'M8-55L-34 2H-8L-15 52 37-10H9L22-48ZM-28-46L-46-29-39-25-54-9M38 17L50 22 39 30 47 42',
     'M-71-12L-53-23-47-41-30-42-22-59M46-58L55-45 51-33 73-19M70 14L61 28 62 40 40 50 32 66M-64 25L-48 43-33 47-34 62'],
   'Nghịch lưu':['tide',
     'M-48 33Q-9 48 27 23Q60 0 36-30Q17-53-4-24Q-21-1 7 10Q27 11 25-7Q15 2 8-8Q6-24 21-23Q33-17 29-5Q18 31-22 17L-47 9M-43-9Q-30 0-21-3',
     'M64 23C42 53-4 69-47 53M57 20C78-26 42-66 0-62C-35-59-55-37-44-15M-61 30L-69 38-57 42M-49-27L-46-13-34-19'],
   'Huyết nguyệt':['orbit',
     'M18-51C-43-54-56 30-7 45Q13 52 35 34C-5 39-28-16 18-51ZM26-28Q8-6 23-4Q39-6 26-28ZM16 5Q7 18 14 21Q24 19 16 5Z',
     'M12-70A71 71 0 0 0-65 29M-60 43A70 70 0 0 0 39 60M47-51L51-42 59-39 51-36 47-27 43-36 35-39 43-42ZM62-8L68 2 62 11 57 2Z'],
   'Vân Đài Tâm Kinh':['mist',
     'M-32 14H32L39 22H-39ZM-22 14V-15M22 14V-15M-35-15Q-12-20 0-37Q12-20 35-15ZM-11 23V37H12M-52 34H-30Q-19 43-35 47H-46M35 4H48Q61 12 44 16',
     'M-72 20H-50Q-39 7-21 17M-69 39H-54M-56 53H-35Q-23 42-9 54H16M22-48H49Q64-48 62-34H46Q34-34 36-24H70M7-65H25'],
   'Đăng Hà Bộ':['tide',
     'M-43 32Q-23 47-4 32T33 23L49 24M-46 15L-25 15M-11 9L3-4M7-19L22-30M25-43L38-50M-36 5Q-41-5-30-14Q-14-18-16-7Q-24 4-36 5Z',
     'M-66 43Q-41 63-13 51T39 38L64 37M-70 22Q-53 28-40 23M-5 42L8 33M18 18L29 8M39-8L49-17M54-33L63-44'],
   'Minh Đăng Phạn Âm':['chime',
     'M-24-15L-17-28H17L24-15 19 18H-19ZM-23-15H24M-20 17H20M0 20V42M-9 47L0 41 9 47M0-29V-44M1-8C-20 18 14 17 1-8Z',
     'M-32-49Q-47-41-49-24M32-49Q47-41 49-24M-49-53Q-67-39-68-17M49-53Q67-39 68-17M-60 26Q-53 40-39 46M60 26Q53 40 39 46M-24 58Q0 72 24 58'],
   'Vô Ảnh Thứ':['cut',
     'M-40 30L-21 19 31-38 45-41 40-25-13 27-22 44M-26 16L-10 31M-48 39L-34 37M-21-10L-3-25M13-8L-4 11',
     'M-62 18L-35-2M-55 41L-37 29M-41 55L-21 38M19-34L37-50M33-30L59-54M42-22L61-40'],
   'Quế Nguyệt Quy Nguyên':['bloom',
     'M6-52C-59-49-60 36-7 42Q13 46 29 30C-14 36-32-26 6-52ZM-5 46Q29 21 34-22M20 20Q35-1 51 5Q46 20 20 20ZM29 6Q9-6 18-23Q32-17 29 6Z',
     'M-20-58A66 66 0 0 0-56 30M-48 44Q-33 63-4 64M26-52Q45-45 47-31Q31-32 26-52ZM40 42Q51 22 69 27Q63 45 40 42Z'],
   'Kim Cương Trấn Nhạc':['ward',
     'M-52 34L-28-9-15 7 8-43 51 34ZM-11 1L8-13 25 1M-37 34L-26 17-14 34M53 34V42H-54V34M0 16L8 8 16 16 8 25Z',
     'M-74 26L-58 40H58L74 26M-55 54H55M-36 65H36M-42-22L-34-32-28-22M25-44L34-55 45-40'],
   'Tam Tài Quẻ':['orbit',
     'M0-49L-47 36H47ZM-14-21H14M-17-10H-4M4-10H17M-32 15H-7M7 15H32M-34 27H-25M-18 27H-7M7 27H32M0 0L7 8 0 16-7 8Z',
     'M-12-67H12M0-73V-62M-58-11L-71 13M-69 39H-56M-63 33V45M58-11L71 13M56 39H69M63 33V45M-36 56H36'],
   'Bạch Lộc Dưỡng Sinh':['bloom',
     'M-29 32Q-18 12 5 16L19-7 34-9 46 2 35 13 24 12 16 33H-17L-29 44M7 32L15 46M23-8L14-23 17-40M16-29L5-35M31-10L32-30 42-45M33-28L44-29',
     'M-65 39Q-45 28-40 8Q-29 30-51 40M-51 57Q-13 67 22 58M38 51Q52 38 61 44Q55 56 38 51ZM-49-27L-43-35-37-27-43-19ZM56-23L63-30 65-20 58-13Z'],
   'Huyết Mai Quyền':['flash',
     'M-19 32L-26 10Q-31 1-25-5Q-20-9-15-2V-22Q-10-31-4-22V-27Q3-33 8-25Q15-31 20-22Q27-25 30-15L25 9 15 33ZM-11 32V43H13V32M-13 8L1-4 15-2',
     'M-54 4Q-71-8-60-16Q-57-20-53-15Q-48-24-43-17Q-36-12-43-2ZM44-28Q38-47 49-45Q55-49 58-40Q67-39 62-32ZM33 43Q47 28 57 36Q65 42 54 47Q52 59 43 53ZM-44 33L-38 47-49 43Z'],
   'Phù Sinh Mộng':['mist',
     'M-7 35C-16 6-53 4-49-22Q-45-45-22-30L0-7Q22-45 46-30Q59-16 39 0Q25 9 7 36M-8 20Q-29 34-41 13M11 19Q34 31 43 11M-7 3L-12-9M7 3L12-9',
     'M-70-6Q-57-46-27-54M31-53Q58-47 69-14M-60 27Q-48 55-20 51M60 27Q48 55 20 51M-55-16L-48-7-55 1-62-7ZM52 21L58 29 52 38 46 29Z'],
   'Triều Âm Quyết':['chime',
     'M-42 23Q-40-27-2-40Q33-48 38-20Q43 7 17 11Q4 13 2 3Q0-10 15-9M-42 23Q-20 2-2 23T40 21M-36 36Q-21 23-4 36T33 36',
     'M-69-4Q-50-44-19-54M-62 13Q-52-16-36-27M38-51Q59-43 66-22M45-22Q55-16 58-5M-57 40Q-36 65-9 55T43 50M-28 65Q-8 73 13 64'],
   'Liên Tâm Kinh':['bloom',
     'M0 29Q-28 11 0-39Q28 11 0 29ZM0 29Q-25 27-35-14Q-11-10 0 29Q11-10 35-14Q25 27 0 29ZM0 29Q-37 36-50 6Q-31 3-21 13M0 29Q37 36 50 6Q31 3 21 13M-22 44Q0 51 22 44',
     'M-70 8Q-55-2-48 7M70 8Q55-2 48 7M-57 33Q-36 58-8 56M57 33Q36 58 8 56M0-66L5-53 0-46-5-53ZM-36-39L-32-29M36-39L32-29'],
   'Xích Diệm Trảm':['cut',
     'M-38 43Q12 28 39-44Q47-35 45-19Q23 30-32 46ZM-19 33Q-38 28-29 12Q-26 26-17 16Q-6 2-15-12Q10-5 4 15M22-4Q35-29 20-50Q37-44 37-31',
     'M-64 44Q5 55 52-40Q56-47 51-58M-57 25Q-49 12-54-3Q-41 0-42 15M20 28Q54 3 68-25M3-25L8-40 17-49M-24-27L-18-34-15-23Z'],
   'Kính Hải Phản Chiếu':['ward',
     'M0-48L35-25 35 25 0 48-35 25V-25ZM0-32L22-17 22 17 0 32-22 17V-17ZM-17 6L17-8M-9 16L12 7',
     'M-53-40L-64-18-53-6M53-40L64-18 53-6M-53 40L-64 18-53 6M53 40L64 18 53 6M-22-58L0-72 22-58M-22 58L0 72 22 58'],
   'Kình Thôn Công':['tide',
     'M-48 5Q-26-31 11-19Q27-16 36-3L50-22 52-3 44 10Q21 39-13 25Q-43 20-48 5ZM-45 8Q-27 17-6 11M12 3L-1 23 19 16M-31 2H-29M-39-6Q-42-29-25-37M-42-16Q-52-30-56-25',
     'M-70 4Q-62-31-31-50Q-10-60 14-52M-60 33Q-47 55-8 58Q35 61 62 20M-30 63L-22 68M-68-22L-71-32M60-29Q67-24 73-15'],
   'Tử Châu Nhiếp Phách':['orbit',
     'M28 0A28 28 0 1 1-28 0A28 28 0 1 1 28 0ZM-12-3Q-5-20 9-14M-6 8Q5-8 15 6Q20 15 9 18M-42 6Q-29-25 9-40Q46-52 43-34M43-14Q43 16 1 37Q-38 54-47 40',
     'M-65 22C-38 56 49 53 65 8C74-17 47-32 28-25M65-21C38-55-49-51-65-8C-74 17-47 32-28 25M-32-52L-26-61-20-52-26-43ZM36 54L42 45 47 54 42 62Z'],
   'Hỏa Vân Trận':['ward',
     'M-46 27H46L0-44ZM-31 27L0-17 31 27ZM-9 19Q-19 3-5-1Q-4 6 1 6Q9-4 6-15Q22 7 8 20M-46 32H46M-8-45L0-53 8-45',
     'M-66 35L-45 48H45L66 35M-49 18Q-69 13-60-4Q-50-1-51-18Q-35-6-38 7M49 18Q69 13 60-4Q50-1 51-18Q35-6 38 7M-10-62L0-74 10-62'],
   'Dạ Phàm Đoạt Mệnh':['mist',
     'M-42 22Q0 30 44 20L29 40H-24ZM0-48V22M2-43L30 15H3M-6-37L-34 11H-6M20-47Q29-33 43-37Q36-23 26-30',
     'M-65 36Q-41 52-20 47M5 51Q35 59 63 38M-65 11H-46M50 5H69M-37-43L-31-52-26-43-31-36ZM-55-16L-49-25-43-16-49-9ZM42-54L48-62 53-54 48-47Z'],
   'Thương Hải Điệp Lãng':['tide',
     'M-52-13Q-30-48-6-26Q8-10 24-14Q36-18 35-32Q51-24 51-12Q49 7 22 5Q3 5-11-8Q-29-22-52-13ZM-52 11Q-29-4-8 16T33 22M-47 33Q-28 22-10 36T23 41',
     'M-68-23Q-44-61-10-57Q12-54 22-43M-70 5Q-50-12-38-7M-67 28Q-47 13-34 19M-54 48Q-37 42-24 47T10 59T54 38M45 16Q63 10 71-10'],
   'Hạc Vũ Thần Công':['mist',
     'M-46-21Q-11-16 5 19Q26 13 21-1Q11-17 29-33L43-25 30-21Q37 10 17 27L-7 34-29 41M5 19Q-27 16-46-21ZM-39-9L-13 6M-31 31L-46 44',
     'M-61-39Q-41-51-24-39M-66-20Q-53-29-42-26M-48 57Q-29 45-15 51M27 47Q53 31 61 9M31 58Q53 47 65 30M49-45L55-51 59-44 54-38Z'],
   'Đoạn Lãng Tam Thức':['cut',
     'M-48-27Q-17-48 19-25L31-18M-49-3Q-25-20 2-10M-47 21Q-26 8-12 17M-33 46L-25 50 49-34 43-48ZM4 22Q27 29 54 11M-11 42Q17 56 42 38',
     'M-68 3Q-58-19-36-24M-69 32Q-58 14-43 12M-56 56Q-46 42-35 41M14 48Q43 52 64 28M34 19Q52 11 62-3M35-48L47-61 57-54'],
   'Trầm Châu Hộ Thể':['ward',
     'M-38-29L0-41 38-29V-1Q34 26 0 47Q-34 26-38-1ZM-28-21L0-29 28-21V-3Q26 17 0 34Q-26 17-28-3ZM15 0A15 15 0 1 1-15 0A15 15 0 1 1 15 0Z',
     'M-50-44Q-69-15-57 17L-41 42M50-44Q69-15 57 17L41 42M-34 57L0 73 34 57M-9-58L0-67 9-58M-70-4L-67 12M70-4L67 12'],
   'Vân Hải Du Long':['orbit',
     'M-47 35Q-54 10-23 7Q0 15 19 3Q36-8 22-27L16-31 25-45 27-33 40-34 48-25 37-17 28-18Q37 28 3 34Q-24 38-30 23M-28 16Q-14 26 5 22M35-27H38M-51 16L-55 25-47 35',
     'M-65 15Q-74-7-49-17Q-24-23-26-34Q-30-48-12-55H9M-55 44Q-33 65-2 56H29Q51 55 58 34M44-48Q61-44 60-31H72M14 67H35'],
   'Thanh Trúc Hồi Xuân':['bloom',
     'M-17 51L10-52M-4 50L22-48M-13 31L1 33M-7 10L7 12M-1-11L12-8M5-33L17-29M6 12Q32-7 48-1Q37 17 6 12ZM-3-5Q-42-10-44-30Q-19-26-3-5Z',
     'M-55 43Q-47 25-28 19Q-30 34-55 43ZM38 44Q52 25 66 25Q64 42 38 44ZM-57-11Q-68-24-65-37Q-52-33-57-11ZM35-44Q46-55 57-54Q55-43 35-44ZM-31 61L-27 48M21 55L27 45'],
   'Huyền Thiết Phá Giáp':['flash',
     'M-49-17L-18-32-8-10 10-23 43-33 48-8 37 26 7 46-4 22-17 29-43 14ZM-8-10L-19 3 2 8-4 22M10-23L7-10 25-16 18-2M-45-15L-30-9',
     'M-65-34L-54-28-48-48ZM-65 3L-53 10-65 19ZM-49 49L-30 45-35 64ZM19 56L31 48 32 66ZM61 18L69 8 75 19ZM50-48L58-54 60-42Z'],
   'Tinh La Cửu Chuyển':['orbit',
     'M-42-4L-22-28 2-15 27-37 39-7 20 17 35 38 5 42-19 19ZM-42-8V0M-46-4H-38M-22-32V-24M2-20V-10M27-43V-31M21-37H33M39-11V-3M20 13V21M35 34V42M5 38V46M-19 15V23',
     'M-64-18C-20-70 63-64 69-8C77 40 9 67-43 52Q-63 45-68 29M-51-45L-51-55M-56-50H-46M52 37V51M45 44H59M-11 63V73M-16 68H-6'],
   'Băng Hà Nhất Kiếm':['cut',
     'M0-55L-10-30-8 26H8L10-30ZM0-42V20M-23 26H23M0 27V51M-8 48L0 55 8 48M-28-15L-36-22-45-15-36-7ZM25-5L32-11 39-5 32 2Z',
     'M-53 40L-44 12-34 28-27 1M53 40L44 12 34 28 27 1M-34-31L-54-49M-50-32L-46-42-56-43M34-31L54-49M50-32L46-42 56-43M-13-69H13'],
   'Thiết Quan Bất Động':['ward',
     'M-42 43V-25H42V43M-49-26L0-48 49-26ZM-28-18H28V43H-28ZM0-17V42M-28-12L0 9 28-12M-17 16V27M17 16V27M-53 44H53',
     'M-64 47V-22L-53-17V40M64 47V-22L53-17V40M-42 56H42M-26 66H26M-18-56L0-66 18-56M-39-35H39'],
   'Ngọc Hư Thần Ấn':['ward',
     'M-35-34H35V36H-35ZM-27-26H27V28H-27ZM-19 17V-17H-6V3H7V-17H18V18H4V11H-11V17ZM-35-34L-24-48H24L35-34',
     'M-55-31V-52H-30M55-31V-52H30M-55 31V52H-30M55 31V52H30M0-71L7-62 0-53-7-62ZM0 55L7 64 0 73-7 64Z'],
   'Quảng Hàn Nguyệt Nhận':['cut',
     'M24-50C17-17 0-2-39 10Q-10 24 19 7Q47-10 24-50ZM-28 13L-31 32-17 42M-39 26L-21 21M15 28L20 20 25 28 20 36Z',
     'M-63 4A65 65 0 0 0 60-23M-57 33A68 68 0 0 0 68 0M-13-51L-9-59-5-51-9-43ZM44 37L48 29 52 37 48 45Z'],
   'Đào Hoa Mê Tung':['orbit',
     'M0-8Q-30-35-10-43Q2-46 8-19Q31-39 42-24Q50-10 19 1Q46 15 34 31Q22 43 6 16Q4 48-15 40Q-31 32-9 13Q-41 20-45 3Q-47-15-14-6ZM6 2A6 6 0 1 1-6 2A6 6 0 1 1 6 2Z',
     'M-57 18Q-73 2-62-20Q-54-36-35-39M-7-61Q34-65 50-43M63-26Q75-4 61 12M50 32Q32 63-2 60M-20 59Q-47 53-50 34M-36-52Q-49-64-53-50Q-51-43-36-52Z'],
   'Hắc Sa Phệ Hồn':['mist',
     'M-43-12Q-27-32 1-24Q27-18 40-33Q38-8 16-3Q-7 5-12 14Q-1 12 4 22Q-3 33-20 27Q-38 21-30 7M-36-3L-20 0M31 4L43 11 35 17ZM17 22L24 27 17 36 11 28Z',
     'M-71-10Q-53-48-11-47M-66 2Q-49-22-31-21M-61 35L-54 30-48 37-55 44ZM-40 53L-33 47-27 54-34 61ZM37-51L43-57 49-49 43-43ZM56-16L62-23 68-16 62-9ZM60 29L66 22 72 28 66 36Z'],
   'Long Uyên Nộ Đào':['tide',
     'M-52 31Q-29 11-8 31T34 27M-38 17Q-21-18 1-12Q15-9 19-24L12-30 27-34 34-45 38-32 47-23 36-17 31-19Q27 15 2 10Q-10 9-17 16M-4 42Q14 50 27 38M37-26H40',
     'M-66 25Q-69-7-46-19Q-29-24-23-36Q-23-19-34-10M-64 43Q-48 37-38 44Q-16 63 2 52Q22 41 36 47Q53 49 66 22M44 15Q65 2 67-18M-4-29L5-39'],
   'Phá Sơn Kình':['flash',
     'M-55 31L-31-4-22 4 0-46 14-25 2-6 12 3-6 31ZM17 31L29-14 56 31ZM-41 38H-12M27 38H46M9-31L5-18M-15 4L-22 19',
     'M-71 32L-59 46-23 48-13 59M70 31L58 46 27 50 14 63M25-44L37-51 39-38ZM-16-42L-29-43-23-55ZM49-5L67-12 60 3ZM-58 9L-65-9-51-4Z'],
   'Phong Lôi Thiểm':['flash',
     'M-47-26Q-11-49 35-29L5-7H29L-27 48-9 9H-37L-5-17M-50-8L-28-13M-43 17L-25 15M37 4L51-6',
     'M-72-20Q-43-50-6-58M-71-4Q-48-32-22-33M-69 18Q-51 3-40 3M47-49L62-41 50-31 68-29 53-13M57 14Q37 42 5 59M45 34L33 52 14 59'],
   'Vạn Thảo Chân Kinh':['bloom',
     'M-41 45Q-39 11-19-15M-24 43Q-21-2-31-29M-3 44V-38M13 44Q14 2 32-18M29 45Q31 16 47 9M-5-19Q-26-20-24-39Q-7-39-5-19ZM-3-29Q5-51 21-47Q21-30-3-29ZM18 13Q23-11 44-8Q37 12 18 13Z',
     'M-57 49Q-66 31-58 14Q-46 29-57 49ZM-31 62Q-10 60-1 69Q-18 74-31 62ZM43 41Q54 23 68 24Q64 42 43 41ZM39-37Q48-51 60-47Q58-35 39-37ZM-44-36Q-61-37-58-50Q-47-53-44-36Z'],
   'Xích Nguyệt Tế Huyết':['orbit',
     'M26-23A26 26 0 1 1-26-23A26 26 0 1 1 26-23ZM-17-29Q-4-39 10-32M-45 10H45L29 40H-29ZM0 42V50M-17 50H17M0 12Q-12 27 0 31Q12 27 0 12Z',
     'M-63 1V18L-48 44H-34M63 1V18L48 44H34M-38 55Q0 72 38 55M-55-31Q-66-18-55-15Q-44-18-55-31ZM55-31Q44-18 55-15Q66-18 55-31ZM0-68V-59'],
   'Thanh Mặc Hộ Phù':['ward',
     'M-24-44H24V30L14 42H-24ZM-16-32H16M-14-17L0-31 14-17M0-27V12M-11-11H11M-11 4H11M-13 22H13M-24 31L-36 40M25-32L35-39',
     'M-44-48L-55-43-49-28-58-12-51 5M43-45L55-37 49-22 56-9M-51 29L-61 39-46 44M41 38L55 48 63 34M-20 56L-5 61 0 68 5 61 20 56M-62 14L-54 18M54 11L64 13'],
   'Thủy Kính Liên Hoàn':['orbit',
     'M12-13A25 25 0 1 1-38-13A25 25 0 1 1 12-13ZM38 13A25 25 0 1 1-12 13A25 25 0 1 1 38 13ZM-28-20L-17-28M19 26L29 18',
     'M-47-45A49 49 0 0 0-59 18Q-55 25-48 26M47 45A49 49 0 0 0 59-18Q55-25 48-26M-22-58L-14-66-6-58-14-50ZM22 58L14 66 6 58 14 50Z'],
   'Trúc Tâm Tịnh Khí':['mist',
     'M-32 38Q-14 46 0 29Q15 12 14-46M2 8L16 11M8-13L20-10M10-33L21-31M15-12Q-16-12-25-31Q-1-36 15-12ZM-34 10Q-14 2-5 14Q-4 24-22 24',
     'M-70 3Q-57-6-44 1T-18 2M-66 21Q-55 12-43 17M-38 55Q-13 69 10 50M19 35Q40 47 60 35M32 9Q47 19 64 8M35-15Q56-24 63-40'],
   'Lô Vân Kiếm Ý':['cut',
     'M-25 41L-19 24 27-43 40-48 38-34-10 30-20 47ZM-28 20L-7 33M-49 17Q-32 1-16 4M-47 31Q-38 24-32 25M10-4Q32-6 39-20M15 26Q37 29 51 18',
     'M-66 38Q-56 17-37 3Q-23-5-26-19M-62 50Q-47 40-37 41M-6 46Q33 51 55 26M27-44L40-61 52-59M42-10Q58-20 65-36M51 11Q63 4 71-5'],
   'Mộng Đăng Dẫn Hồn':['mist',
     'M-23-17L-14-28H14L23-17 19 16 8 30H-8L-19 16ZM-23-17H23M-18 16H18M-10-27Q-13-45 0-45T10-27M-8 29L0 45 8 29M0-10Q-13 7 0 10Q13 7 0-10Z',
     'M-58 41C-65 13-43-4-44-25Q-45-40-56-42M57 34C65 6 37 2 44-26Q47-40 61-42M-32 45Q-17 54-25 67M29 42Q28 61 42 58M-12-63L-7-71-2-63-7-56ZM38-17L43-24 48-17 43-10Z']
 };
 // The center shows the school. The outer brushwork follows the active effect.
 const motif=[0,1,2,3,4,5,12,14,15,9,30,44];
 for(let i=48;i<names.length;i++){
   const {source,grade,alternate,volume}=SchoolLibrary.emblem(i);
   const [motion,,brush]=plates[names[motif[kind(i)]]];
   const marks=['M-8 63H8','M-16 63H-3M3 63H16','M-23 63H-11M-6 63H6M11 63H23','M-32 63H-20M-15 63H-3M3 63H15M20 63H32'];
   plates[names[i]]=[motion,plates[names[source]][1]+marks[grade]+(alternate?'M-10-64L0-71 10-64 0-57Z':'')+(volume?'M'+(volume*12-30)+' -68v10':''),brush]
 }
 // Mount this fragment beside the original seal, without the old seal's -60 offset.
 function flourish(i){
   const plate=plates[names[i]];
   if(!plate)return '';
   const [motion,,brush]=plate;
   return `<g class="daoFlourish daoFlourish-${motion}" aria-hidden="true"><path d="${brush}" pathLength="1" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>`
 }
 function platePaths(i){
   const [motion,figure,brush]=plates[names[i]];
   return `<path class="daoBrush daoFlourish-${motion}" pathLength="1" d="${brush}"/><path class="daoFigure" d="${figure}"/>`
 }
 function stamp(i,x,y){
   return `<g class="daoStamp" transform="translate(${x} ${y})"><rect width="24" height="24" rx="2"/><g transform="scale(.2)">${seal(i)}</g></g>`
 }
 // The same title may be on the shelf and equipped at once. SVG paint IDs are document-wide.
 let coverId=0;
 function bookArt(i){
   if(!plates[names[i]])return '';
   const id='daoCover'+(++coverId);
   return `<span class="gearIcon daoBook element28-${elements[i]}" aria-hidden="true"><svg viewBox="0 0 112 134" focusable="false">
     <defs>
       <linearGradient id="${id}" x2=".65" y2="1">
         <stop stop-color="var(--silk28)"/><stop offset=".46" stop-color="var(--ink28)"/>
         <stop offset=".87" stop-color="var(--silk28)"/><stop offset="1" stop-color="var(--ink28)"/>
       </linearGradient>
       <linearGradient id="${id}Foil" x2=".3" y2="1">
         <stop stop-color="#ffe3a3"/><stop offset=".3" stop-color="#b77a37"/>
         <stop offset=".59" stop-color="#fff3bb"/><stop offset="1" stop-color="#ba7f40"/>
       </linearGradient>
     </defs>
     <path fill="#15120f" stroke="#ad7c41" d="M7 22L104 8V122L99 128H16Q6 128 6 118Z"/>
     <path fill="#f4d7a0" d="M10 110L101 105V120L97 124H17Q9 124 10 117Z"/>
     <path stroke="#ae824a" d="M13 120L96 118"/>
     <path fill="url(#${id})" stroke="url(#${id}Foil)" stroke-width="2" d="M16 6L99 4 103 8V109L99 113 16 116Q6 116 6 106V16Q6 6 16 6Z"/>
     <path fill="#060909" opacity=".4" d="M20 6V115Q6 116 6 105V16Q6 6 20 6Z"/>
     <g stroke="url(#${id}Foil)" fill="none">
       <path stroke-width="1.5" d="M21 6V115M26 13L97 11V106L26 109Z"/>
       <path stroke-width="3" d="M6 22H17V100H6M6 48H17M6 74H17M27 26V13H40M82 12H96V25M27 95V108H40M83 105H96V92"/>
     </g>
     <g transform="translate(61 51) scale(.46)">${platePaths(i)}</g>
     <path fill="none" stroke="url(#${id}Foil)" stroke-width="1.6" d="M27 97H46Q52 97 52 94T47 91H37Q34 86 41 86H59M43 101H69"/>
     <g transform="translate(74 84) scale(.8)">${stamp(i,0,0)}</g>
   </svg></span>`
 }
 function illustration(i){
   return `<svg viewBox="-82 -82 164 164" focusable="false">
     <path class="daoPageFrame" d="M-62-74H-74V-62M62-74H74V-62M-74 62V74H-62M74 62V74H62"/>
     ${platePaths(i)}
     ${stamp(i,47,47)}
   </svg>`
 }
 function sealArt(i,b){
   return `<div class="seal28 daoCover">
     <h3>${names[i]}</h3>
     ${bookArt(i)}
     <div class="rank28"><b>${Glossary.rank(b.r)}</b>${btn('bookRanks:'+i,'Xem 5 cấp')}</div>
   </div>`
 }
 function durationButton(n,highlight){
   const average=Math.round(Array.from({length:n},(_,k)=>trainingRate(k)).reduce((a,b)=>a+b,0)/n);
   return btn(n===1?'bookTrain':'bookTrain:'+n,n+' năm<small>Tu vi '+average+'%</small>','',highlight?'primary':'')
 }
 function studyControls(i,b){
   const full=ready(b),study=canStudy();
   if(!study&&!full)return '';
   return `<div class="study28">
     ${full?btn('bookBreak:'+i,b.g===3?'Đột phá · Độ kiếp':'Đột phá · '+ranks[b.r+1],'mountain','primary golden16'):''}
     ${study?`<div class="durations28"><b>Chuyên tu</b>${[1,5,10].map(n=>durationButton(n,n===1&&!full)).join('')}</div>`:''}
   </div>`
 }
 function songGate(){
   const mods=Gear.mods(),v=Stats.values();
   const msg=dual()?'<b>Đang học '+active().length+'/'+slots+'</b> · '+(s.dao.second<0?'Chọn Tu phụ trong Công pháp sở hữu để mở bốn ô trợ tu.':active().length<slots?'Mở Công pháp sở hữu, chọn bộ khác rồi Thêm trợ tu.':'Chọn một bộ để xem cấp hoặc dừng trợ tu.'):btn('awakening','Khai mở song tu · Song mạch','leaf','primary',!eligible())+
     '<small>Cơ bản · Căn cơ '+(v[2]-mods[2])+'/19 · Thần thức '+(v[5]-mods[5])+'/19. Tu hành → Rèn căn cốt.</small>';
   return '<section class="path09 songGate">'+msg+'</section>'
 }
 function manualNotes(){
   return `<details class="manualExtras"><summary>Kinh nghiệm và tu phụ${dual()?' · Đã mở song tu':eligible()?' · Có thể khai Song mạch':''}</summary>
     <p>Số tu vi dự kiến là mức trung bình nếu bạn luyện đủ số năm đã chọn. Mỗi bộ nhận ${bookGain(studyXP())} kinh nghiệm chuyên tu và ${bookGain(bookYear())} khi qua năm. Đủ điểm, chọn Đột phá.</p>
     <p>Du ngoạn thêm ${bookGain(3)}–${bookGain(12)} điểm. Thắng trận +${bookGain(12+18*has(63))}.</p>
     <p>Từ hai đến sáu bộ, mỗi bộ cần gấp 3 kinh nghiệm. Chỉ hai bộ đầu kết ấn. Các bộ trợ tu cùng tính phần tăng sát thương trên đòn của cặp chính và phụ. Dừng tu phụ sẽ cất cả bốn bộ trợ tu, giữ nguyên cấp và điểm.${BirthCatalog.trait(66)?' Song thức nhân đôi kinh nghiệm nhận được khi song tu.':''}</p>
     
   </details>`
 }
 function library(i){
   const d=s.dao,b=d.books[i],main=d.main===i,m=rate(),max=b.r===4;
   return `<div class="daoBox library28">
     ${m===3?`<div class="bookDuo17">${active().map(n=>btn('bookFocus:'+n,role(d,n)+' · '+names[n]+(ready(d.books[n])?' ◆':''),'',n===i?'primary':'')).join('')}</div>`:''}
     <section class="folio28 element28-${elements[i]}">
       ${sealArt(i,b)}
       <div class="facts28">
         <div class="spread"><b>${Glossary.group([main?'main':'side','grade'+b.g],(main?'Tu chính':i===d.second?'Tu phụ':role(d,i))+' · '+Dao.grades[b.g]+' phẩm')}</b>${btn('bookElements:'+i,'Hệ '+element(i),'leaf')}</div>
         <strong>${detail(i,b)}</strong><small>${resonance(i)}</small>
         ${max?'<b>Đã đạt Tông sư</b>':meter('Kinh nghiệm',Math.floor(b.x*m/3),goal[b.r]*m)}
         <small>Giới hạn · ${Birth.realm(s.path,caps[b.g])} (${caps[b.g]+1}/7)</small>
         <span class="manualStatus" role="status"></span>
       </div>
       ${studyControls(i,b)}
       ${d.support?.includes(i)?btn('bookView:'+i,'Đổi vai trò hoặc dừng trợ tu','book'):''}
     </section>
     ${songGate()}${ManualRoot.panel()}
     ${upgrade(i,b,true)}
     ${manualNotes()}
   </div>`
 }
 const eligible=()=>[2,5].every(k=>Stats.values()[k]-Gear.mods()[k]>=19);


 function defense(){
   const v=s.dao.main<0?1:1+stance[elements[s.dao.main]][4]/100;
   return Math.max(.4,active().reduce((m,i)=>kind(i)===1?m*Math.max(0,1-amount(i,s.dao.books[i])/100):m,v))
 }
 function regen(){
   return active().reduce((n,i)=>kind(i)===2?n+amount(i,s.dao.books[i]):n,s.dao.main<0?0:stance[elements[s.dao.main]][5])
 }
 const regenName=()=>active().filter(i=>kind(i)===2).map(i=>names[i]).join(' & ')||names[s.dao.main];
 function combat(b,i,m,hit,factor){
   const turn=Clash.state(b).hero;
   const notes=m.notes??=[],pairs=Gear.duels(b),strike=i!==3&&hit>0;
   // Preserve the original pair's order. Each support adds its own bonus to that
   // same strike, never multiplying the bonuses of the other support slots.
   let basis;
   for(const j of active()){
     const n=amount(j,s.dao.books[j]),k=kind(j);let used=true;
     if(j===s.dao.support?.[0])basis=hit;
     const origin=basis??hit;
     if(k===0&&strike&&!b.firstDao)hit+=Math.floor(origin*n)-origin;
     else if(k===3&&i===2)hit+=Math.floor(origin*n/100);
     else if(k===4&&strike&&turn%2===1)hit+=n;
     else if(k===5&&strike)m.drain=(m.drain||0)+n/100;
     else if(k===9&&strike&&!b.firstDao)hit+=n;
     else if(strike&&(k===6&&turn%3===2||k===7&&2*s.hp<=s.max||k===8&&2*b.hp<=b.max||k===10&&i===0||k===11&&b.firstDao))hit+=Math.floor(origin*n/100);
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
   if(!['bookShelf','bookPause','bookAssist','bookStop','bookInspect','bookElements','bookRanks','bookFocus','dao','bookBreak','bookStorm','bookView','bookUse','bookSide','bookTrain','bookRaise','bookPay','awakening','system','sysAsk','sysTake','sysJump','sysSkip'].includes(id))return false;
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
     if(['bookUse','bookSide','bookPause','bookAssist','bookStop'].includes(id)){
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
     const perYear=Array.from({length:count},(_,j)=>bookGain(studyXP(j+1)+bookYear()));
     let remaining=Math.min(...active().map(j=>d.books[j]).filter(b=>b.r<4&&!ready(b)).map(b=>(goal[b.r]*3-b.x)*rate()));
     const untilReady=perYear.findIndex(gain=>(remaining-=3*gain)<=0)+1||Infinity;
     Life.confirmTraining(count,()=>{
     const before=s.age,points=s.xp,books=active(),base=books.map(j=>Math.floor(d.books[j].x*rate()/3));
     let stop='';
     const title='Chuyên tu · '+books.map(n=>names[n]).join(' & ');
     for(let k=0;k<count&&alive()&&canStudy();k++){
       const learning=books.filter(j=>!ready(d.books[j])&&d.books[j].r<4);
       d.study++;
       Life.year(title,train(studyXP()),{xp:18});
       if(!alive())break;
       if(count>1&&Life.revivalDue())stop='Đến hạn hồi sinh đạo lữ. Mở Tình duyên ngay.';
       else if(learning.some(j=>ready(d.books[j])))stop='Đủ kinh nghiệm đột phá';
       else if(justResolved())stop='Ủy thác đã kết thúc';
       else if(Life.crossing()||Road.compulsory())stop='Có tin mới';
       else if(s.age>=Stats.life()-1)stop='Sắp đến giới hạn tuổi thọ';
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
   else if(id==='bookRaise'&&canRaise(b)){
     returnRaise=dlg.open;show('raise',title(names[i]+' · '+Glossary.grade(b.g+1),'Nâng phẩm công pháp')+`<div class="daoBox"><p>${detail(i,{...b,g:b.g+1})} · Giới hạn mới ${Birth.realm(s.path,caps[b.g+1])}.</p><p>Còn ${s.coin-price(b)} linh thạch sau khi nâng. Giữ nguyên độ tinh thông.</p><div class="spread">${btn(returnRaise?'bookView:'+i:'close','Quay lại','back')}${btn('bookPay:'+i,'Trả '+price(b)+' linh thạch','coin','primary')}</div></div>`);return true
   }else if(id==='bookPay'&&dlg.open&&modal==='raise'&&canRaise(b)){
     const bill=price(b);s.coin-=bill;b.g++;log('Nâng phẩm · '+names[i],grades[b.g]+' phẩm · −'+bill+' linh thạch.')
   }else return true;
   if(dlg.open)dlg.close();save();render();
   if(id==='bookPay'&&returnRaise)inspect(i);
   return true
 }
 const lesson=i=>({kind:kind(i),value:amount(i,{g:0,r:0},1,0)});
 return {active,lesson,elementId:i=>elements[i],affinity,resolveTrial,reactive:k=>active().filter(i=>kind(i)===k),seal,flourish,bookArt,color,grades,caps,ranks,haloGoal,defense,regen,regenName,go,init,year,valid,artIndex:i=>kind(i)%6,preview:(i,g=0)=>element(i)+' · '+detail(i,{g,r:0}),owned,names,findBook,bag,insight,panel,focus,upgradable,readyBooks,canBreak,banner,justResolved,systemWindow,blocked,combat,enemyLine}
})();


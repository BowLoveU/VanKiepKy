'use strict';
function changeReputation(delta){
 const before=s.reputation??0;
 s.reputation=Math.max(-100,Math.min(100,before+delta));
 return s.reputation-before
}
const Admission=(()=>{
 // Indices follow the saved order of each campaign's factions. Zero admits all paths.
 const rules=[
   [0,1,1,-1,1,1,0,1,-1,-1],
   [0,1,-1,1,0,-1,0,-1,0,1,1,-1],
   [0,1,0,-1],
   [0,1,-1,0,1,1,1,0,0,-1,1,0,-1,1,-1,-1]
 ];
 const book=i=>[6,16,44,28][s.campaign||0]+i;
 const rule=i=>rules[s.campaign||0][i];
 const path=n=>n>0?'Chính đạo':n<0?'Ma đạo':'Trung lập';
 const label=i=>rule(i)?'Chỉ tuyển '+path(rule(i)):'Không xét chính ma';
 const status=()=>'Thanh danh '+(s.reputation>0?'+':'')+s.reputation+' · '+path(s.reputation);
 const lock=i=>rule(i)&&Math.sign(s.reputation)!==rule(i)?'Cần thanh danh '+(rule(i)>0?'dương':'âm')+' để dự thi.':'';
 const stat=i=>wMode()?[1,2,0,5][i]:Orders.schoolStat(i);
 const trials=['Gánh đỉnh đồng lên trăm bậc đá','Vượt cầu dây trước khi chuông dứt','Dẫn khí qua chín huyệt','Giải mật ngữ trên bia đá','Tìm sinh môn giữa mê trận','Phân biệt tiếng chuông trong ảo cảnh'];
 const baseChance=i=>Math.min(95,35+Stats.values()[stat(i)]*4);
 const bonus=i=>Math.min(95-baseChance(i),Math.floor(Math.max(0,rule(i)*s.reputation)/10));
 const chance=i=>baseChance(i)+bonus(i);
 const boostText=i=>bonus(i)?' (đã cộng '+bonus(i)+' điểm % nhờ thanh danh)':'';
 const exam=i=>trials[stat(i)]+' · '+Stats.names[stat(i)]+' '+Stats.values()[stat(i)]+' · '+chance(i)+'% đỗ'+boostText(i)+'. Trượt mất 50 máu, giữ lại ít nhất 1. Mỗi lần thi tốn 1 năm.';
 const info=i=>label(i)+' · '+status()+'. Bí kíp '+Dao.names[book(i)]+' ('+Dao.preview(book(i))+'). Đổi tại Thông tin với '+Orders.bookFee+' '+(wMode()?'công trạng':'cống hiến')+'. '+(lock(i)||exam(i));
 function test(i){
   if(lock(i))return null;
   const roll=Ritual.test(chance(i)),loss=roll.win?0:Math.min(50,Math.max(0,s.hp-1));
   return {win:roll.win,loss,text:trials[stat(i)]+'. '+roll.text+(roll.win?' Đỗ khảo hạch.':' Chưa đạt. Rèn thêm '+Stats.names[stat(i)]+' rồi trở lại.')}
 }
 function card(i,description=''){
   const blocked=lock(i),j=stat(i),id=book(i);
   return `<div class="admission33">
    <p>${esc(label(i))} · ${esc(status())}</p>
    ${description?'<p>'+esc(description)+'</p>':''}
    <section><b>${icon('book')} ${esc(Dao.names[id])}</b>
     <span>${esc(Dao.preview(id))}</span><small>Đổi tại Thông tin · ${Orders.bookFee} ${wMode()?'công trạng':'cống hiến'}</small></section>
    <section><b>${icon('hall')} Khảo hạch nhập môn</b>
     <span>${trials[j]}</span><small>${Stats.names[j]} ${Stats.values()[j]} · ${chance(i)}% đỗ${boostText(i)} · 1 năm</small>
     ${rule(i)?'<small>Mỗi 10 điểm thanh danh cùng đạo tăng 1 điểm % cơ hội đỗ, tối đa 95%.</small>':''}
     <small>Trượt mất 50 máu, còn ít nhất 1 máu.</small></section>
    ${blocked?'<p class="gate33">'+esc(blocked)+'</p>':''}
   </div>`
 }
 function bar(){
   const n=s.reputation;
   return '<section class="repute33"><b>'+status()+'</b><div class="scale33" aria-hidden="true"><i style="left:'+((100+n)/2)+'%"></i></div><small>−100 Ma đạo　·　0 Trung lập　·　+100 Chính đạo</small></section>'
 }
 function ways(){
   return bar()+'<div class="ways33">'+btn('oPath:1','Hộ tống dân làng · +5 thanh danh','hall','',s.reputation>=100)+btn('oPath:0','Đòi nợ thuê · −5 thanh danh','coin','',s.reputation<=-100)+'</div>'
 }
 return {label,status,lock,book,info,test,card,ways}
})();
// The four political factions in Tứ Châu keep their existing diplomacy and succession rules.
const Orders=(()=>{
 const ranks=['Tán tu','Ngoại môn','Nội môn','Chấp sự','Chưởng môn'];
 const thresholds=[0,72,180,360],fees=[0,32,80,160],bookFee=64,pillFee=20;
 const oldMin=[0,24,66,126];
 // Name, home, attribute, crafting specialty, duty, story, principle, badge.
 const village=[
  ['Thính Vân',1,3,1,'Chép kinh trên đỉnh núi','Ngươi đối chiếu những chữ nhòe trong kinh với tiếng chuông ngân từ đáy hồ.','Giữ ký ức của làng trong từng trang kinh.','book'],
  ['Hội Đèn Sông',0,1,4,'Dẫn đò qua bãi cạn','Đèn treo dọc bờ soi rõ lối về cho chuyến đò cuối.','Giữ đường sông, đưa người lạc trở về.','compass']
 ];
 const islands=[
  ['Triều Âm Các',0,1,4,'Dò luồng nước ngầm','Ngươi căng những sợi chỉ bạc dưới mạn tàu, đọc hướng con nước trước bình minh.','Mượn sức thủy triều để luyện thân pháp.','compass'],
  ['Bạch Liên Phái',1,2,2,'Cứu sen sau bão','Ngươi buộc từng nhành sen vào cọc trúc. Cuối mùa, hạt đầu tiên đã nảy.','Dưỡng căn cơ bằng nghề trồng linh dược.','leaf'],
  ['Xích Diệm Môn',2,0,0,'Trấn miệng lò','Mẻ thép đã nguội. Một lưỡi kiếm đỏ dành cho đội giữ bờ được khắc tên ngươi.','Dùng lửa đảo rèn thân và kiếm.','atk'],
  ['Kính Hải Đường',3,5,3,'Canh tháp trong sương','Ngươi gõ chuông ba nhịp, đánh thức những người thủy thủ đang mộng du.','Dùng tiếng chuông rèn thần thức.','mind']
 ];
 const frontier=[
  ['Vân Hải Các',0,1,4,'Hộ tống thương thuyền','Con thuyền qua khỏi bãi cát khi thủy triều vừa rút. Chủ đò cúi chào ngươi từ xa.','Luyện bộ pháp trên dòng nước xiết.','compass'],
  ['Thanh Trúc Am',2,3,2,'Sao chép dược phổ','Ngươi chép lại màu lá và giờ hoa nở, để mùa sau người hái thuốc không nhầm cây độc.','Lấy y đạo và tĩnh tâm làm gốc.','leaf'],
  ['Huyền Thiết Môn',5,0,0,'Đúc kiếm giữ ải','Sau ngàn nhát búa, lưỡi kiếm đầu tiên cũng soi rõ được bóng trời.','Rèn nhục thân trong lửa của Xích Hà.','atk'],
  ['Tinh La Điện',7,5,3,'Vẽ tinh đồ','Ngươi đánh dấu sao dẫn đường để người đi đêm không lạc giữa núi.','Quan sát tinh tú để mở rộng thần thức.','shard']
 ];
 // Append only. Region and faction indices are part of the save format.
 village.push(
  ['Linh Đăng Tự',0,5,3,'Gác đèn đầu bến','Theo ánh đèn của ngươi, ba chiếc thuyền vượt qua màn sương.','Giữ tâm vững giữa sương sông.','mind'],
  ['Vô Ảnh Cốc',3,1,0,'Trinh sát khe núi','Ngươi mang về địa hình lối đá mới mở sau vụ lở núi.','Lấy tốc độ làm kiếm.','atk'],
  ['Nguyệt Dược Cung',2,2,2,'Gieo mầm nguyệt thảo','Sương tan, vườn thuốc đã phủ đầy mầm xanh.','Dưỡng linh căn bằng dược thảo.','leaf'],
  ['Kim Thạch Viện',3,0,1,'Đội đá xây đập','Con đập mới đã giữ được nước cho ba xóm hạ lưu.','Lấy đá làm thầy, lấy sức hộ dân.','mountain'],
  ['Thiên Cơ Quán',1,4,4,'Giải quẻ mở đường','Ba đồng tiền chỉ đúng con đường không có mai phục.','Tìm vận may trong những điều nhỏ nhặt.','coin'],
  ['Bạch Lộc Đường',2,3,2,'Lần theo dấu hươu','Bên giếng cũ, ngươi tìm thấy một tập y án thất truyền.','Học cách chữa bệnh từ muông thú.','leaf'],
  ['Huyết Mai Trang',2,0,5,'Luyện quyền dưới mai','Trận tuyết qua đi, những cành mai trên vai ngươi vẫn nguyên vẹn.','Luyện huyết khí giữa mùa đông.','good'],
  ['Phù Sinh Các',0,5,4,'Vớt thư dưới đáy sông','Những lá thư mất tích đã về đúng nhà trước mùa lũ.','Đọc ký ức trong dòng chảy.','book']
 );
 islands.push(
  ['Huyền Kình Bang',0,0,1,'Kéo neo trong bão','Cả đoàn tàu đã neo đúng vịnh khuất gió.','Gánh sóng lớn để luyện gân cốt.','boat'],
  ['Tử San Hô',1,4,5,'Nhặt ngọc san hô','Một viên châu tím lăn vào lưới của ngươi khi thủy triều rút.','Tìm báu vật ở đáy triều.','shard'],
  ['Hỏa Vân Động',2,3,3,'Giải trận dung nham','Ngươi tìm thấy mắt trận giữa những dòng nham thạch.','Đọc thế trận qua luồng lửa.','mind'],
  ['Dạ Phàm Hội',3,1,0,'Vượt biển không đèn','Dưới bóng buồm, ngươi thoát vòng vây trước khi trời sáng.','Nương gió đêm, ra đòn bất ngờ.','moon'],
  ['Thương Hải Lâu',0,4,4,'Tìm thuyền buôn mất tích','Ngươi nhận ra màu cờ quen giữa đoàn thương thuyền.','Thấu hiểu vận hội trên thương lộ.','coin'],
  ['Hạc Trắng Am',1,5,2,'Gọi hạc hồi hương','Tiếng sáo gọi được cả đàn hạc về tổ cũ.','Điều hòa hơi thở cùng linh thú.','leaf'],
  ['Đoạn Lãng Tông',2,1,0,'Thử kiếm giữa sóng','Một đường kiếm mở ra lối nhỏ giữa hai bức tường nước.','Xuất kiếm nhanh hơn đầu sóng.','atk'],
  ['Trầm Châu Điện',3,2,1,'Trục vớt chuông cổ','Ngươi đưa quả chuông bị vùi trong cát về lại điện thờ.','Tôi luyện căn cơ dưới biển sâu.','hall']
 );
 frontier.push(
  ['Băng Hà Kiếm Tông',9,1,0,'Hộ tống qua băng','Ngươi dùng kiếm dò trước từng bước, đưa khách qua mặt hồ mỏng.','Kiếm đi trước tiếng băng vỡ.','atk'],
  ['Thiết Quan Trại',10,0,1,'Canh đèo Vân Quan','Ngươi gánh gỗ chống lại cổng ải đã mục.','Dùng thân làm khiên giữ ải.','mountain'],
  ['Ngọc Hư Đạo Viện',11,3,3,'Giải cổ tự','Ngươi đọc được dòng cuối trên tấm bia sau chín lần đối chiếu.','Từ một nét bút ngộ lẽ trời.','book'],
  ['Quảng Hàn Cung',12,5,4,'Thu ánh nguyệt','Bóng trăng trong gương đồng soi tỏ đường về của ngư dân.','Mượn trăng sáng để định thần.','moon'],
  ['Đào Hoa Ổ',13,4,2,'Tìm hạt giống quý','Từ chiếc bình vỡ, ngươi nhặt được hạt đào nở hoa giữa tuyết.','Gieo duyên lành dưới tán đào.','leaf'],
  ['Hắc Sa Giáo',14,2,5,'Thu phục sa linh','Luồng cát đen xoáy quanh người rồi lặng xuống trong lòng tay.','Luyện căn cơ trong cát độc.','shard'],
  ['Long Uyên Phủ',15,0,4,'Trấn thủy nhãn','Ngươi nén được dòng nước xoáy trước khi nó nuốt cả xóm chài.','Luyện sức lực dưới vạn trượng nước.','boat'],
  ['Phá Sơn Môn',1,2,0,'Đục lối thông sơn','Một đường hầm mở ra sau lớp đá chắn cuối cùng.','Ý chí bền bỉ xuyên núi đá.','mountain'],
  ['Phong Lôi Các',3,1,3,'Đón sét trên vách đá','Ngươi lướt qua khe núi khi tiếng sấm còn chưa dứt.','Mượn thế sấm gió để tiến lui.','compass'],
  ['Vạn Thảo Cốc',4,2,2,'Chăm vườn thuốc','Linh thảo hồi sinh từ rễ cây cháy dở trong trận lửa rừng.','Đào sâu căn cơ bằng thảo mộc.','leaf'],
  ['Xích Nguyệt Tông',6,4,5,'Tìm châu dưới trăng','Con trai già hé vỏ, để lộ hạt châu màu máu.','Dõi theo hồng nguyệt tìm kỳ duyên.','moon'],
  ['Thanh Mặc Lâu',8,5,1,'Vẽ phù hộ thân','Lá phù trên cửa bảo vệ cả thư viện qua cơn hỏa hoạn.','Lấy thần thức dẫn ngòi bút.','book']
 );
 let schoolFilter=-1,ownerRun=null;
 const list=()=>Free.active()?frontier:seaMode()?islands:village;
 const blank=id=>({id,rank:id<0?0:1,total:0,credit:0,jobs:0,parcel:null,works:0});
 const legacy=()=>!s.campaign&&(s.sect===1||s.sect===2)?s.sect-1:-1;
 const get=()=>s.order20;
 function init(){
   if(!s)return;
   s.reputation??=0;
   if(wMode())return;
   if(ownerRun!==s){ownerRun=s;schoolFilter=-1}
   if(!get()||(!s.campaign&&get().id<2&&get().id!==legacy()))s.order20=blank(legacy());
 }
 function valid(r){
   if(r.reputation!==undefined&&(!Number.isInteger(r.reputation)||Math.abs(r.reputation)>100))return false;
   const n=r.campaign===3?Free.sites.length:4,g=r.order20;
   if(r.places20!=null&&(!Array.isArray(r.places20)||r.places20.length>n||new Set(r.places20).size!==r.places20.length||!r.places20.every(i=>sane(i,n))))return false;
   if(g==null)return true;
   if(r.campaign===2||!Number.isInteger(g.id)||!sane(g.id+1,1+(r.campaign===3?frontier:r.campaign?islands:village).length)||!sane(g.rank,5)||(g.id<0)!==(g.rank===0))return false;
   if(![g.total,g.credit,g.jobs,g.works].every(x=>sane(x,100000))||g.credit>g.total||g.total<(oldMin[g.rank-1]||0))return false;
   if(!r.campaign&&(g.id>=2?r.sect!==0:g.id!==([1,2].includes(r.sect)?r.sect-1:-1)))return false;
   if(!g.rank&&(g.total||g.jobs||g.works))return false;
   const p=g.parcel;
   return p==null||g.rank>0&&sane(p.to,n)&&sane(p.from,n)&&p.to!==p.from&&sane(p.due,2100)&&p.due>=r.age
 }
 function owner(i){
   if(wMode())return Guild.leading(i);
   const key=Free.active()?frontier.findIndex(a=>a[1]===i):seaMode()?i:[1,0,4,3][i];
   return {id:key,name:list()[key][0],home:list()[key][1]===i,ours:key===get()?.id}
 }
 const target=()=>wMode()?null:get()?.parcel?.to??null;
 const boost=j=>{const g=get();return !wMode()&&g?.rank&&list()[g.id][2]===j?g.rank:0};
 function status(){
   const g=get();return g.rank?ranks[g.rank]+' · '+g.credit+' cống hiến':'Tán tu · Chưa bái sư'
 }
 function annual(){
   const g=get();if(wMode()||!g?.rank||!g.parcel||s.age<=g.parcel.due)return;
   const loss=Math.min(4,g.credit);g.credit-=loss;g.parcel=null;
   const message='Thư quá hạn. Mất '+loss+' cống hiến.';
   s.log[0].body+=' · '+message
 }
 const earn=n=>{get().total+=n;get().credit+=n};
 function duty(){
   const a=list()[get().id],reward={coin:20,xp:10};
   return {title:a[4],reward,rate:8,run(){
     earn(8);get().jobs++;Life.year(a[4],a[5]+' +8 cống hiến.',reward)
   }}
 }
 function route(){
   const g=get(),from=Road.here(),n=Road.all().length;
   const to=(from+1+g.jobs%(n-1))%n,d=Road.length(from,to);
   return {to,from,due:s.age+2*d+1}
 }
 function promotion(){
   if(wMode())return Guild.promotion();
   const g=get(),n=thresholds[g.rank];
   return !!n&&g.total>=n&&g.credit>=fees[g.rank]&&s.level>=g.rank-1
 }
 function progress(){
   const g=get(),a=list()[g.id],n=thresholds[g.rank];
   return `<div class="orderHead"><div><h3>${a[0]}</h3><span>${ranks[g.rank]} · ${Glossary.stat(a[2])} +${g.rank}</span></div><div><b>${g.credit}</b> cống hiến</div></div>
    <div class="rank20">${ranks.slice(1).map((t,i)=>'<span class="'+(i<g.rank?'obtained':'')+'">'+(i<g.rank?'✓ ':'')+t+'</span>').join('')}</div>
    <div class="orderLine"><b>Công trạng · ${g.total}${n?' / '+n:''}</b><span>${n?'Lên '+ranks[g.rank+1]+' · Cần '+Birth.realm(s.path,g.rank-1)+' · Nộp '+fees[g.rank]+' cống hiến':'Đã lập '+g.works+' công trình'}</span></div>`
 }
 function side(){
  const g=get(),a=list()[g.id];
  return `<section class="orderSide"><h3>${a?a[0]:'Sơn môn'}</h3><p>${a?a[6]:'Mỗi người chỉ được theo một phái. Sứ giả nhận đệ tử tại mọi vùng. Bấm vào một phái để xem quyền lợi trước khi bái sư.'}</p>
  ${a?'<small>Đại điện · '+Road.all()[a[1]]+'</small><p>'+Glossary.stat(a[2])+' +'+g.rank+' · '+g.jobs+' việc đã xong</p>':''}
  ${g.parcel?'<p>Đưa thư đến '+Road.all()[g.parcel.to]+' trước khi bước sang tuổi '+(g.parcel.due+1)+'.</p>'+btn('tab-map','Xem đường đi','map'):''}</section>`
 }
 function card(id,name,detail,ic,label,lock=false){
   return btn(id,icon(ic)+'<div><b>'+name+'</b><small>'+detail+'</small></div><em>'+label+'</em>','','orderTask',lock)
 }
 function panel(){
   const g=get(),a=list()[g.id],towns=Road.all();
   const head='<div class="sectionHead"><h2>Tông môn</h2><small>'+Road.at()+' · '+s.age+' tuổi</small></div>';
   if(!a){
    const choices=list().map((data,i)=>({data,i})).filter(({data})=>schoolFilter<0||data[2]===schoolFilter);
    return head+Admission.ways()+`<div class="filterSchools">${['Tất cả',...Stats.names].map((v,j)=>'<button data-do="oFilter:'+(j-1)+'" aria-pressed="'+(schoolFilter===j-1)+'">'+v+'</button>').join('')}</div>
    <p class="orderHint">${choices.length} môn phái · Chọn một phái để xem bí kíp và điều kiện khảo hạch.</p>
    <div class="schools21">${choices.map(({data:[name,site,j,,,,motto,ic],i})=>
     `<button data-do="oJoin:${i}"><div class="schoolPic ${['atlas','tidePic','rooms','atlas'][Math.floor(i/4)]} l${(i+Math.floor(i/4))%4}"><small>${towns[site]}</small><b>${icon(ic)}${name}</b></div><div class="schoolText"><span>${motto}</span><strong>${Stats.names[j]} +1 · ${Dao.names[Admission.book(i)]}</strong><span class="rule33">${Admission.label(i)}${Admission.lock(i)?' · Chỉ xem':''}</span></div></button>`).join('')}</div>`
   }
   const q=g.parcel||route(),ready=q.to===Road.here(),n=thresholds[g.rank],eligible=promotion();
   return `<small class="sectHome21">Đại điện · ${towns[a[1]]}　·　${g.jobs} nhiệm vụ đã xong</small><div class="orderTasks">
    ${card('oWork',a[4],'+8 cống hiến · '+gains({coin:20,xp:10}),'hall','1 năm')}
    ${card('oStudy','Thỉnh giáo sư phụ','+4 cống hiến · '+gains({xp:28,hp:10}),'book','1 năm')}
    ${card(!g.parcel?'oTake':ready?'oDeliver':'tab-map','Đưa thư · '+towns[q.to],(g.parcel?'Hạn '+q.due+' tuổi':'Có '+(q.due-s.age)+' năm')+' · +18 cống hiến · '+gains({coin:44}),'map',!g.parcel?'Nhận thư':ready?'Giao thư':'Mở bản đồ')}
    ${n?card('oRank','Khảo hạch · '+ranks[g.rank+1],eligible?'Nộp '+fees[g.rank]+' cống hiến · '+Stats.names[a[2]]+' +1':'Cần '+n+' công trạng · '+fees[g.rank]+' cống hiến · '+Birth.realm(s.path,g.rank-1),'crown','1 năm',!eligible):
       card('oBuild','Dựng trạm cứu tế','Tốn 54 linh thạch · +3 công đức · +10 cống hiến','hall','1 năm',s.coin<54)}
   </div><div class="orderLine">${btn('oLeave','Rời phái','back','plain')}</div>`
 }
 function go(id,i,ask){
   if(id==='oPath'){
     if(!Desk.is('guild')||dlg.open||Road.compulsory()||s.outcome16||s.victory18||s.battle||!alive()||(wMode()?s.w.guild.rank:get().rank)||![0,1].includes(i))return true;
     const run=s,title=i?'Hộ tống dân làng':'Đòi nợ thuê',body=i?'Đưa người già và trẻ nhỏ qua đường núi có sơn tặc.':'Đứng về phía chủ nợ, ép dân nghèo giao thóc.';
     ask(title,body+' Thanh danh '+(i?'+5':'−5')+'. '+Admission.status()+'.','Nhận việc · 1 năm',()=>{
       if(run!==s||!Desk.is('guild')||Road.compulsory())return;
       const delta=changeReputation(i?5:-5);
       Life.year(title,body+' Thanh danh '+(delta>0?'+':'')+delta+' · '+Admission.status()+'.',{});Desk.refresh(true)
     });return true
   }
   if(!id.startsWith('o')||!['oFilter','oJoin','oLeave','oWork','oStudy','oRank','oPill','oTake','oDeliver','oBuild'].includes(id))return false;
   if(wMode()||!Desk.is('guild')||Road.compulsory()||s.victory18||dlg.open)return true;
   const g=get(),a=list()[g.id];
   const done=(title,story,e)=>{Life.year(title,story,e);Desk.refresh(true)};
   const quick=(t,m)=>{log(t,m);save();render();notify(m)};
   const confirm=(t,m,b,fn)=>ask(t,m,b,()=>{if(g===get()&&!Road.compulsory()&&Desk.is('guild'))fn()});
   if(!a){
     if(id==='oFilter'&&sane(i+1,7)){schoolFilter=i;render();return true}
     if(id==='oJoin'&&list()[i]){
       const [name,place,j,,duty,,motto]=list()[i];
       const desc=motto+' Đại điện ở '+Road.all()[place]+'. '+Stats.names[j]+' +1 mỗi bậc. Nhiệm vụ “'+duty+'”.';
       ask(name,'',Admission.lock(i)?null:'Dự thi · 1 năm',()=>{
         if(g!==get()||g.rank||Road.compulsory()||!Desk.is('guild'))return;
         const trial=Admission.test(i);if(!trial)return;
         if(!trial.win)return done('Trượt khảo hạch · '+name,trial.text,{hp:-trial.loss});
         s.order20=blank(i);if(!s.campaign)s.sect=i<2?i+1:0;
         done('Bái nhập '+name,trial.text+' Ngươi nhận lệnh bài ngoại môn. '+Stats.names[j]+' +1.',{})
       },Admission.card(i,desc))
     }
     return true
   }
   if(id==='oLeave')confirm('Rời '+a[0]+'?','Mất chức vị, điểm cộng của phái, công trạng, cống hiến và thư chưa giao. Cũng mất sư đồ, công trình, giải đấu và ủy thác tại đây. Bí kíp đã đổi vẫn thuộc về ngươi.','Rời phái · 1 năm',()=>{
     s.order20=blank(-1);if(!s.campaign)s.sect=3;done('Rời '+a[0],'Ngươi trao lại lệnh bài, trở về làm tán tu.',{})
   });
   if(id==='oWork'){duty().run();Desk.refresh(true)}
   if(id==='oStudy'){earn(4);done('Thỉnh giáo sư phụ','Ngươi học một bài tâm pháp của '+a[0]+'. +4 cống hiến.',{xp:28,hp:10})}
   if(id==='oRank'&&promotion()){
     g.credit-=fees[g.rank];g.rank++;done('Khảo hạch · '+ranks[g.rank],'Ngươi được thăng chức. '+Stats.names[a[2]]+' +1.',{})
   }
   if(id==='oBuild'&&g.rank===4&&s.coin>=54){g.works++;earn(10);done('Dựng trạm cứu tế','Dân làng đã có chỗ nghỉ chân. +10 cống hiến.',{coin:-54,good:3})}
   if(id==='oTake'&&!g.parcel){
     const q=route();confirm('Đưa thư đến '+Road.all()[q.to]+'?', 'Giao tại mục Tông môn chậm nhất năm '+q.due+' tuổi. Nhận 18 cống hiến và '+income(44)+' linh thạch. Nếu trễ hạn sẽ mất tối đa 4 cống hiến.','Nhận thư',()=>{g.parcel=q;quick('Nhận thư','Đến '+Road.all()[q.to]+' rồi mở Tông môn để giao thư.')})
   }
   if(id==='oDeliver'&&g.parcel?.to===Road.here()&&s.age<=g.parcel.due){g.parcel=null;earn(18);g.jobs++;quick('Đã giao thư','+18 cống hiến · '+apply({coin:44}))}

   if(id==='oPill'&&g.credit>=pillFee){g.credit-=pillFee;quick('Đổi linh đan',apply({pill:1}))}
   return true
 }
 return {duty,progress,bookFee,pillFee,schoolStat:i=>list()[i][2],specialty:()=>list()[get().id][3],schoolBook:()=>Admission.book(get().id),promotion,near:i=>wMode()?[Guild.leading(i).name]:list().filter(x=>x[1]===i).map(x=>x[0]),ownerName:()=>list()[get().id][0],init,valid,status,annual,boost,panel,side,go,owner,target,ranks};
})();

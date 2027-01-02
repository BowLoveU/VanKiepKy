'use strict';
// House ids 0–15 preserve the original order20 schools, including their books and examinations.
const Houses=(()=>{
 const tiers=['Nhỏ','Vừa','Lớn','Viễn cổ'],caps=[12,24,48,80];
 const rulers=[0,4,1,13,9,6,7,3,2,10],district=[0,2,8,7,1,1,5,6,6,4,9,3,9,3,0,2];
 const branches=['Bạch Phàm','Tuyết Lĩnh','Trúc Đài','Phi Nham','Sa Môn','Hạc Lâu','Nguyệt Quế','Thiên Khu','Kim Lô','Vân Long'];
 const ancients=['','Cửu Dương Tông','Vô Trần Am','','Lưu Sa Điện','Cổ Kính Các','','Thái Vi Cung','','Huyền Uyên Phủ'];
 const ancientTraditions={
   1:'Từ buổi Băng Nguyên chưa có đường qua, Cửu Dương đã giữ các lò hỏa luyện để rèn pháp khí chịu rét.',
   2:'Sau loạn binh Trúc Đài, Vô Trần Am thu nhặt văn tự thất lạc. Người trong am nổi tiếng dùng âm thuật để trấn tâm.',
   4:'Lưu Sa Điện từng nối lại ba tuyến buôn bị cát chôn. Các thương đội vẫn mượn trận dẫn lộ của điện.',
   5:'Cổ Kính Các giữ những mặt gương từng vớt lên từ đáy đầm. Môn nhân soi thủy khí để tìm mạch ngầm.',
   7:'Thái Vi Cung khởi từ đài quan tinh. Những trận đồ do cung lập từng che chở ba trấn khỏi mưa sao.',
   9:'Huyền Uyên Phủ đóng cửa từ trận lụt Vân Long. Thủy pháp của phủ được ghi trên đá dưới lòng vực.'
 };
 const hidden=r=>[2,5,9].includes(r);
 const founder=()=>SonMon.active()&&s.sonMon.path==='founder'?s.sonMon:null;
 const seats=['Tạp dịch','Ngoại môn','Nội môn','Trưởng lão','Tông chủ'];
 const seat=g=>g?.houseSeat??g?.rank??0;
 // Keep the five arena seats stable in old saves. A succession right is attached to a teacher.
 const offices=[...seats.slice(0,3),'Trưởng lão dự bị','Tông chủ dự bị',...seats.slice(3)];
 const officeOfSeat=n=>n<3?n:n+2;
 function office(g){
   const n=seat(g),x=g?.hall29;
   if(n!==2||!x?.innerHeir||!sane(x.teacher,80))return officeOfSeat(n);
   const master=x.chairs?.find(([k])=>k===x.teacher)?.[1]??(x.teacher===0?4:3);
   return Math.max(2,master)
 }
 const title=g=>offices[office(g)];
 function rewardOffice(tier,type){
   if(tier===3&&type===3)return 3;
   if(tier===3&&type===5)return 4;
   return officeOfSeat(tier)
 }
 function identify(id){
   if(id===90){
     const x=founder();if(!x)return null;
     const region=x.district??Domains.here();
     return {id,region,name:x.name,tier:x.size??0,school:rulers[region],mine:true,people:x.pupils.length+1}
   }
   const region=id<16?district[id]:id%10,school=id<16?id:rulers[region];
   if(!sane(region,10)||!sane(id,60))return null;
   let tier,name;
   if(id<16){tier=rulers[region]===id?2:1;name=Orders.schoolNames(3)[id]}
   else if(id>=20&&id<50){
     tier=Number(id<30);name=branches[region]+(tier?' Viện':id<40?' Đường':' Trại')
   }else if(id>=50&&ancients[region]){tier=3;name=ancients[region]}
   else return null;
   const x=founder();
   if(tier===2&&x?.size===2&&x.district===region)tier=1;
   const mine=!!s.order20?.rank&&(s.order20.houseId??s.order20.id)===id;
   return {id,name,tier,region,school,mine,hidden:tier===3&&hidden(region),people:caps[tier]-1-(id*5+region)%Math.ceil(caps[tier]/3)+Number(mine)}
 }
 // A 1.6 journal may already contain every local story. Reading it must not mutate the save.
 const known=region=>s.hiddenHouses?.includes(region)||s.free?.marks?.some(i=>Domains.of(i)===region);
 function list(region){
   if(!sane(region,10))return [];
   const ids=district.flatMap((r,i)=>r===region?[i]:[]);
   if(ids.length<2)ids.push(20+region);
   ids.push(30+region,40+region);
   if(ancients[region]&&(!hidden(region)||known(region)))ids.push(50+region);
   if(founder()&&identify(90).region===region)ids.push(90);
   return ids.map(identify).sort((a,b)=>b.tier-a.tier||a.id-b.id)
 }
 function mine(){
   if(!Free.active())return null;
   return founder()?identify(90):s.order20?.rank?identify(s.order20.houseId??s.order20.id):null
 }
 function encounter(region){
   if(!Free.active()||!hidden(region)||known(region))return '';
   (s.hiddenHouses??=[]).push(region);
   return 'Sau rèm nước, một bậc đá khắc hai chữ “vô tranh”. Đã tìm thấy '+ancients[region]+' · Ẩn tu, không thu đệ tử.'
 }
 function valid(r){
   if(r.hiddenHouses!==undefined&&(!Array.isArray(r.hiddenHouses)||new Set(r.hiddenHouses).size!==r.hiddenHouses.length||!r.hiddenHouses.every(hidden)))return false;
   const g=r.order20,x=r.sonMon,h=g?.hall29;
   if(!Lineage.valid(h)||typeof HouseArena!=='undefined'&&!HouseArena.valid(r))return false;
   if(g?.houseId!==undefined){
     if(!sane(g.houseId,60)||g.houseId<20||!g.rank||g.id!==rulers[g.houseId%10])return false;
     if(g.houseId>=50&&(!ancients[g.houseId%10]||hidden(g.houseId%10)))return false
   }
   if(g?.houseSeat!==undefined&&(!sane(g.houseSeat,5)||g.rank!==Math.max(1,g.houseSeat)))return false;
   if(x?.district!==undefined&&(!sane(x.district,10)||!sane(x.size,3)||!sane(x.policy17,3)||!sane(x.arrears,1000000)||!sane(x.lastLevy,2100)||x.lastLevy>r.age))return false;
   return true
 }
 function bind(x){
   if(!Free.active()||!x||x.district!==undefined)return;
   Object.assign(x,{district:Domains.here(),size:0,policy17:1,arrears:0,lastLevy:0})
 }
 function parent(h){
   if(!h||h.hidden||h.tier===3)return null;
   const candidates=list(h.region).filter(v=>!v.hidden&&v.tier===h.tier+1);
   return candidates.find(v=>v.id===90)||candidates[0]||null
 }
 function tariff(h,year){
   if(!parent(h))return 0;
   return [10,24,52][h.tier]*(8+(Math.floor(year/10)*3+h.region)%5)
 }
 function price(target){
   const h=Number.isInteger(target)?identify(target):mine();
   if(!h||h.id===90||!parent(h))return 100;
   const year=s.age-s.age%10;
   return 100+Math.sign(tariff(h,year)-tariff(h,year-10))*10
 }
 function account(h){
   const top=parent(h),thisYear=s.age-s.age%10;
   const tax=tariff(h,thisYear),next=tariff(h,thisYear+10);
   const mode=h.hidden?'Ẩn tu, không chiêu sinh':h.tier===3?'Cai quản ba cấp môn phái':h.tier===2?'Điều phối toàn lãnh thổ':'Thuộc quyền điều phối';
   const levy=top?'Nộp '+tax+' linh thạch cho '+esc(top.name)+' kỳ này. Kỳ '+(thisYear+10)+' tuổi dự tính '+next+'.':'Không phải nộp lên trên.';
   const history=h.tier===3?'<p>'+ancientTraditions[h.region]+'</p>':'';
   return '<p>'+mode+' · '+levy+'</p>'+history
 }
 function hall(){
   const h=mine();if(!h)return '';
   return '<section class="districtHall"><div class="sectSeal">'+icon('hall')+'<div><b>'+esc(h.name)+' · '+tiers[h.tier]+'</b><small>'+Domains.name(h.region)+' · '+h.people+'/'+caps[h.tier]+' người</small></div></div>'+
     WarTable.panel()+'<details><summary>Vị trí các tông môn · '+Domains.name(h.region)+'</summary>'+Domains.map(h.region,true)+directory(h.region)+'</details>'+'</section>'
 }
 function directory(region){
   return '<details class="houseDirectory"><summary>Tông môn tại '+Domains.name(region)+'</summary>'+list(region).map(h=>
     btn('houseVisit:'+h.id,'<b>'+esc(h.name)+(h.mine?' · Bản môn':'')+'</b><small>'+tiers[h.tier]+' · '+h.people+'/'+caps[h.tier]+' người'+(h.hidden?' · Ẩn tu':'')+'</small>')).join('')+'</details>'
 }
 function dossier(h){
   const i=h.school,place=Orders.schoolSite(i);
   const status=h.mine?'Đây là bản môn.':h.hidden?'Ẩn tu, không chiêu sinh.':h.people>=caps[h.tier]?'Đã đủ môn nhân.':'';
   const rules=status||Admission.label(i)+' · '+Admission.status();
   const exam=status?'':'<p>'+Admission.score(i)+' · '+Admission.readiness(i)+'</p>';
   const intro='<header class="houseScene '+Landscape.picture(place)+'"><b>'+Domains.name(h.region)+' · '+Free.sites[place][0]+'</b>'+
      '<span>Tông '+tiers[h.tier]+' · '+h.people+'/'+caps[h.tier]+' người</span></header>';
   const entry='<section><b>Điều kiện</b><p>'+esc(rules)+'</p>'+exam+'</section>';
   const perks=h.hidden||h.id===90?'':'<section><b>Quyền lợi khi nhập môn</b><p>'+esc(Orders.bonuses(i))+'</p><p>Đổi bí kíp từ Ngoại môn.</p></section>';
   const risk=status?'':'<section><b>Rủi ro dự thi</b><p>Mất 1 năm. Trượt mất tối đa 50 máu, giữ ít nhất 1 máu.</p></section>';
   return '<article class="houseDossier">'+intro+entry+perks+risk+'<section><b>Cống nạp · 10 năm một kỳ</b>'+account(h)+'</section>'+(perks?Admission.catalogue(i,price(h.id)):'')+'</article>'
 }
 function visit(id,ask){
   const h=identify(id);
   if(!h||!list(h.region).some(v=>v.id===id))return;
   const blocked=h.hidden||h.mine||h.id===90||h.people>=caps[h.tier]||Admission.lock(h.school);
   const owner=s;
   ask(h.name,'',blocked?null:'Dự thi · 1 năm',()=>{
     if(owner!==s||Admission.lock(h.school)||Road.compulsory())return;
     Admission.test(h.school,h.name,trial=>{
       if(owner!==s||Admission.lock(h.school)||Road.compulsory())return;
       if(trial.win){
         s.order20={id:h.school,rank:1,houseSeat:0,total:0,credit:0,jobs:0,parcel:null,works:0};
         if(id>=20)s.order20.houseId=id
       }
       Life.year((trial.win?'Bái nhập ':'Trượt khảo hạch · ')+h.name,trial.text+(trial.win?' Đã nhận lệnh bài Tạp dịch.':''),{hp:-trial.loss});
       Desk.refresh(true)
     })
   },dossier(h),blocked?undefined:12)
 }
 const policies=['Thu ít','Vừa đủ','Thu nhiều'];
 function balance(x){
   const h=identify(90),children=list(h.region).filter(v=>v.id!==90&&parent(v)?.id===90);
   const income=children.reduce((n,v)=>n+tariff(v,s.age),0);
   return {children,gross:Math.floor(income*[.5,1,1.5][x.policy17]),trust:income?[3,1,-3][x.policy17]:0}
 }
 function annual(){
   if(!Free.active())return;
   const x=founder();if(x)bind(x);
   const h=mine();if(!h||s.age%10)return;
   const cost=tariff(h,s.age);
   if(x){
     if(x.lastLevy===s.age)return;
     x.lastLevy=s.age;
     const {gross,trust}=balance(x);
     x.arrears+=cost;x.trust=Math.max(0,Math.min(1000000,x.trust+trust));s.coin+=gross;
     const msg=x.name+' · Kỳ cống nạp '+s.age+' tuổi · Phải nộp '+cost+' linh thạch · Thu '+gross+' · Lòng tin '+(trust>=0?'+':'')+trust+(x.arrears?' · Mở Sơn môn để nộp.':'');
     s.log[0].body+=' • '+msg;notify(msg)
   }else if(cost){
     s.log[0].body+=' • '+h.name+' cống nạp '+cost+' linh thạch · Giá đổi thưởng '+price()+'% đến kỳ tới.'
   }
 }
 function notice(){
   const h=mine();if(!h)return '';
   return '<div class="houseTax"><b>'+esc(h.name)+' · '+tiers[h.tier]+'</b>'+account(h)+'<small>Giá vật phẩm và cống hiến kỳ này · '+price()+'%</small></div>'
 }
 function founderPanel(x){
   bind(x);
   const t=x.size,{children}=balance(x),need=[2,6][t];
   const next=t<2?btn('houseGrow','Lên tông '+tiers[t+1]+' · '+need+' đệ tử và '+(t+1)*6+' vật tư','crown','',x.pupils.length<need||x.stock<(t+1)*6||!!x.arrears):'';
   return hall()+'<div class="houseTax"><h3>Nội vụ · Kỳ cống nạp</h3>'+account(identify(90))+
     (x.arrears?btn('housePay','Nộp '+x.arrears+' linh thạch · Có '+s.coin,'coin','primary',s.coin<x.arrears):'<small>Không còn nợ kỳ trước.</small>')+next+
     (children.length?'<h4>Thu từ '+children.map(v=>esc(v.name)).join(', ')+'</h4><div class="levyOptions">'+policies.map((name,j)=>{
       const b=balance({...x,policy17:j});return btn('housePolicy:'+j,'<b>'+name+'</b><small>'+b.gross+' linh thạch · Lòng tin '+(b.trust>0?'+':'')+b.trust+'</small>','',x.policy17===j?'picked':'',x.policy17===j)
     }).join('')+'</div><small>Mức dự tính theo giá kỳ này. Sổ kết toán mỗi 10 năm.</small>':'')+'</div>'
 }
 function go(id,key,tab,ask){
   if(!Free.active()||!id.startsWith('house'))return false;
   if(!alive()||s.battle||s.outcome16||s.victory18||dlg.open||Road.compulsory())return true;
   if(id==='houseVisit'){visit(key,ask);return true}
   if(tab!=='guild')return true;
   const x=founder();
   if(x){
     bind(x);
     if(id==='housePolicy'&&x.size&&sane(key,3))tradeOnce(()=>{x.policy17=key;return true});
     if(id==='housePay'&&x.arrears&&s.coin>=x.arrears)tradeOnce(()=>{s.coin-=x.arrears;x.arrears=0;return true});
     if(id==='houseGrow'&&!x.arrears&&x.size<2&&x.pupils.length>=[2,6][x.size]&&x.stock>=(x.size+1)*6)tradeOnce(()=>{x.stock-=(x.size+1)*6;x.size++;return true});
     render();return true
   }
   const h=s.order20?.hall29;
   if(h?.page===2)Lineage.go(h,id,key,ask);
   if(h?.page===1||h?.page===4)HouseArena.go(h,id,key,ask);
   return true
 }
 return {list,encounter,mine,valid,annual,go,tiers,seats,seat,offices,office,title,rewardOffice,price,notice,founderPanel,bind,caps,hall,directory,schoolRegion:id=>district[id]}
})();

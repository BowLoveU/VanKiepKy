'use strict';
const Stock=(()=>{
 const grades=['Vải bố','Linh','Huyền','Địa','Thiên'],caps=[30,42,56,72,96];
 const charges=[0,110,255,540,1000];
 const cats=['Tất cả','Tiêu hao','Đan dược','Vũ khí','Giáp','Phụ kiện','Bảo vật','Linh thú','Nhẫn trữ vật','Bản vẽ'];
 const group=[3,4,5,6,7,6,6,6];
 const longevityId=24,longevityYears=10;
 const longevityDetail='+'+longevityYears+' năm thọ nguyên tối đa · Dùng ngoài trận';
 const longevityLock=()=>Life.extension(longevityYears)===longevityYears?'':'Thọ nguyên đã gần hoặc chạm giới hạn';
 const wares=[
  ['Trà sen sớm','leaf',15,{hp:32}],['Tàn thư Vân Hải','book',38,{xp:74}],['Túi dược tán','bag',33,{hp:56,xp:22}],['Mật quả rừng','leaf',55,{max:9,hp:24}],
  ['Hồi xuân đan','pill',37,{hp:95}],['Tụ khí đan','pill',72,{xp:145}],['Tẩy tủy đan','pill',108,{mind:2,max:8,hp:8}],['Kim cương đan','pill',99,{atk:3,max:5,hp:5}],
  ['Hương an thần','leaf',28,{hp:28,xp:30}],['Linh tuyền tửu','good',43,{xp:94}],['Chu quả','leaf',78,{max:14,hp:14}],['Bút điểm tinh','book',80,{mind:2,xp:25}],
  ['Mứt thanh mai','leaf',22,{hp:20,xp:24}],['Nước giếng ngọc','leaf',29,{hp:65}],['Cao linh chi','leaf',46,{max:6,hp:48}],['Kiếm phổ cũ','book',68,{atk:2,xp:30}],
  ['Ngũ vị đan','pill',46,{hp:46,xp:54}],['Tráng cốt đan','pill',78,{atk:2,max:7,hp:7}],['Minh tâm đan','pill',92,{mind:2,xp:60}],['Huyết liên đan','pill',105,{max:16,hp:95}],
  ['Rượu hạt dẻ','good',32,{hp:18,xp:52}],['Mật ong tuyết','leaf',52,{hp:122}],['Thẻ tre khắc trận','book',49,{mind:1,xp:38}],['Canh giao cốt','good',84,{atk:2,hp:82}],
  ['Nguyên Thọ Đan','pill',2400],
   ['Ngọc Tủy Đan','pill',600],['Huyết Phách Đan','pill',1500],
   ['Hồi Tức Đan','pill',110],['Tỉnh Tâm Đan','pill',195],['Hộ Kiếp Đan','pill',310]
 ];
 // Stable inventory IDs. Earlier saves end just after Nguyên Thọ Đan.
 const restorative=new Map([[25,30],[26,50]]);
 const rareIds=[longevityId,...restorative.keys()];
 const remedies=[0,...restorative.keys()]; // 0 selects ordinary pills in the separate combat supply.
 function medicine(id=0){
   if(!id)return {name:'linh đan',amount:healing(),count:s.pill};
   const percent=restorative.get(id);
   return {name:wares[id][0],amount:Math.ceil(s.max*percent/100),count:s.storage?.count[id]||0,percent}
 }
 function drink(id){
   const dose=medicine(id);
   if(!dose.count||s.hp>=s.max)return '';
   s.storage.count[id]--;
   const delta=apply({hp:dose.amount});
   log('Dùng '+dose.name,delta);
   return delta
 }
 function pillArt(id){
   const jade=id===25,ink=jade?'#63daba':'#ff7b69',core=jade?'#115048':'#76233a';
   const mark=jade?'M24 35Q8 26 24 12Q40 26 24 35M24 33V21M17 19Q12 12 9 14Q9 28 18 32M31 19Q36 12 39 14Q39 28 30 32':
    'M24 36C10 31 22 21 19 17L23 20Q29 15 25 10Q41 24 30 33Q25 36 24 36ZM24 33Q20 29 26 24Q30 30 24 33';
   return '<span class="gearIcon" aria-hidden="true"><svg viewBox="0 0 48 48" width="100%" height="100%"><circle cx="24" cy="24" r="21" fill="'+core+'" stroke="'+ink+'"/><circle cx="24" cy="24" r="18" fill="none" stroke="#edc884" stroke-dasharray="22 6.27"/><path d="'+mark+'" stroke="'+ink+'" stroke-width="2" stroke-linejoin="round" fill="none"/></svg></span>'
 }
 const wareCat=i=>wares[i][1]==='pill'?2:1;
 // Later goods reuse artwork by subject, independently of the order of sale.
 const wareCells=[12,13,14,15,16,17,18,19,20,21,22,23,15,7,28,11,16,19,17,18,6,21,5,12,19,null,null,16,17,18];
 const wareArt=i=>restorative.has(i)?pillArt(i):painted(wareCells[i]??8);
 function elixirLock(i){
   const z=s.spirit26;
   if(i===27)return z.q>=Spirit26.cap()?'Linh tức đã đầy':'';
   if(i===28)return z.used!==s.age?'Chưa vận công năm nay':'';
   if(i===29)return s.level<3||s.level>=6?'Chỉ dùng ở bậc 4–6':z.bless?'Đã kết ấn':'';
   return ''
 }
 function elixir(i){
   if(!s.storage.count[i]||elixirLock(i))return;
   const z=s.spirit26;
   if(i===27)z.q=Spirit26.cap();
   if(i===28)z.used=-1;
   if(i===29)z.bless=true;
   s.storage.count[i]--;
   const text=wareDetail(i);
   log('Dùng '+wares[i][0],text);notify(text)
 }
 function wareDetail(i){
   if(i>=27)return ['Hồi đầy linh tức','Cho phép vận công thêm một lần trong năm','Kết ấn hộ kiếp cho lần vượt lôi kiếp tới, dùng ở bậc 4–6'][i-27];
   if(i===longevityId)return longevityDetail;
   if(!restorative.has(i))return gains(wares[i][3]);
   const {percent,amount}=medicine(i);
   return 'Hồi '+percent+'% sinh lực tối đa ('+amount+' máu) · Dùng trong túi hoặc chọn ở Cài đặt giao đấu'
 }
 const specialties=['Thương cảng','Dược cốc','Lò rèn','Mật các'];
 const gearStockId=id=>(id<88?100:600)+id;
 const stockGear=id=>id>=688&&id<788?id-600:id>=100&&id<188?id-100:-1;
 const stockPlan=id=>id>=300&&id<600?id-300:-1;
 const cap=()=>caps[s.storage.ring],used=()=>s.pack.bag.length+s.storage.count.filter(Boolean).length,full=()=>used()>=cap();
 let bagTab=0,shopTab=0,owner;
 function init(){
   if(owner!==s){owner=s;bagTab=shopTab=0}
   s.storage??={ring:0,count:wares.map(()=>0)};
   while(s.storage.count.length<wares.length)s.storage.count.push(0);
   s.pack.reserve??=[];
   if(!s.fair)return;
   s.fair.towns.forEach((t,l)=>{
     if(t.extra?.some(x=>stockPlan(x.id)>=0))return;
     let seed=(t.seed+9631*s.campaign+l)>>>0;
     const pick=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
     const lines=t.extra??=[];
     const add=(id,n)=>{if(!lines.some(x=>x.id===id))lines.push({id,n,p:88+pick(25)})};
     const typeHome=l%4;
     const sample=(pool,n,qty)=>{
       const remaining=pool.filter(id=>!lines.some(x=>x.id===id));
       for(let j=0;j<n&&remaining.length;j++)add(remaining.splice(pick(remaining.length),1)[0],qty?qty():1)
     };
     for(let i=0;i<longevityId;i+=4)add(i+typeHome,4+pick(7));
     sample([...wares.keys()].slice(0,longevityId),Math.max(0,13-lines.filter(x=>x.id<longevityId).length),()=>3+pick(6));
     for(const type of [0,1,2,3,4,6,7]){
       const pool=Gear.items.flatMap((x,i)=>x[1]===type&&(Gear.craftable(i)||Gear.commonPet(i))?[i]:[]);
       const current=lines.filter(x=>pool.includes(stockGear(x.id))).length;
       sample(pool.map(gearStockId),[9,8,7,4,4,4,3][type>5?type-1:type]-current);
       if(type!==4)sample(pool.filter(id=>!s.pack.plans.includes(Gear.planKey(id))&&!s.pack.bag.includes(id)).map(id=>300+Gear.planKey(id)),type<2?3:1)
     }
     for(const id of Gear.plans().filter(i=>i>=100&&i<110))add(300+id,1);
     if(wMode())sample(relics.map((_,i)=>410+i),3);
     for(const g of [1,2,3,4])add(200+g,1)
   });
   for(const t of s.fair.towns){
     for(const id of rareIds)if(!t.extra.some(x=>x.id===id))t.extra.push({id,n:1,p:100})
   }
 }
 function valid(r){
   const kept=r.storage?.kept;
   if(kept!==undefined&&(!Array.isArray(kept)||kept.length>wares.length+Gear.items.length||new Set(kept).size!==kept.length||
     !kept.every(key=>Number.isInteger(key)&&(key<0?sane(-1-key,wares.length):r.pack?.bag?.includes?.(key)))))return false;
   const x=r.storage;
   if(x!==undefined&&(!x||!sane(x.ring,5)||!Array.isArray(x.count)||![12,longevityId,25,27,wares.length].includes(x.count.length)||!x.count.every(n=>sane(n,100000))))return false;
   const q=r.pack?.reserve;
   if(q!==undefined&&(!Array.isArray(q)||new Set(q).size!==q.length||!q.every(i=>[28,34,35,36,37,63].includes(i)&&Array.isArray(r.pack.bag)&&!r.pack.bag.includes(i))))return false;
   const pending=r.pack?.pendingHalos;
   if(pending!==undefined&&(!Array.isArray(pending)||pending.length>5||new Set(pending).size!==pending.length||
     !pending.every(i=>[34,35,36,37,63].includes(i)&&(q?.includes(i)||Array.isArray(r.pack.bag)&&r.pack.bag.includes(i)))))return false;
   if(!r.fair)return true;
   return Array.isArray(r.fair.towns)&&r.fair.towns.every(t=>{
     if(!t||t.extra!==undefined&&!Array.isArray(t.extra))return false;
     if(!t.extra)return true;
     const rare=t.extra.filter(a=>rareIds.includes(a?.id));
     return new Set(rare.map(a=>a.id)).size===rare.length&&t.extra.length-rare.length<=86&&t.extra.every(a=>{
       if(!a||!Number.isInteger(a.id)||!sane(a.p-88,25))return false;
       const id=a.id,gear=stockGear(id),key=stockPlan(id);
       if(rareIds.includes(id))return a.p===100&&sane(a.n,2);
       if(sane(id,longevityId))return sane(a.n,11);
       return sane(a.n,2)&&(Gear.craftable(gear)||Gear.isPet(gear)||sane(id-201,4)||Gear.validPlan(key,r.campaign)||Gear.isPet(Gear.planItem(key)))
     })
   })
 }
 function storeRare(id){
   const name=Gear.items[id][0];
   if(s.pack.reserve.includes(id)||s.pack.bag.includes(id))return 'Đã giữ '+name;
   if(Gear.items[id][1]===5)(s.pack.pendingHalos??=[]).push(id);
   if(full()){s.pack.reserve.push(id);return 'Túi đầy · '+name+' đang được giữ hộ trong Túi đồ'}
   s.pack.bag.push(id);return 'Nhận '+name+' · Vào Túi đồ để trang bị.'
 }
 const art=id=>`<span class="gearIcon quality${Gear.items[id][2]}">${Gear.gem(0,id)}</span>`;
 const gearCost=id=>[26,78,159,294,500][Gear.items[id][2]];
 const info=id=>Gear.tier[Gear.items[id][2]]+' · '+Gear.desc(Gear.items[id]);

 // All products use a fixed position in one of two embedded painted atlases.
 const goodsCrops={
   16:[839,430,200],17:[1050,430,200],20:[421,619,205],21:[630,624,207],
   24:[5,831,202],25:[210,831,202],26:[415,831,202],27:[630,831,202],
   28:[839,831,202],29:[1044,832,202]
 };
 const keepsakeCrops={
   5:[315,312,305],6:[618,309,313],7:[941,308,313],
   10:[620,607,314],12:[1,930,302],13:[303,926,318]
 };
 function painted(i,second=false){
   const position=Gear.atlasPosition(i,second?4:6,(second?keepsakeCrops:goodsCrops)[i]);
   return `<span class="gearIcon painted17 ${second?'second17':''}" aria-hidden="true" style="${position}"></span>`
 }
 const bookArt=i=>Dao.bookArt(i);
 const ringIcon=g=>g?painted(23+g):painted(11,true);
 function supply(name){
   const a=wares.findIndex(w=>w[0]===name);if(a>=0)return wareArt(a);
   const id=relics.findIndex(r=>r[0]===name);if(id>=0)return painted(id,true);
   const k=['Linh đan','Giỏ sen','Quặng thô','Trà ngộ đạo','Quả trường sinh','Tàn quyển','Rượu luyện thể','Sương mai','Túi thuốc','Bút khai tâm','Ngọc dưỡng khí','Bản chép võ kinh'].indexOf(name);
   if(k>=0)return painted(k);
   if(name==='Chế bùa hộ mệnh')return painted(29);
   const j={'Dược viên':6,'Cầu tàu':7,'Thương quán':8,'Tĩnh thất':9,'Tàng thư':10,'Luyện linh đan':12,'Gia cố pháp y':13,'Rèn vũ khí':14,'Rèn binh khí':14,'Học tâm kinh':15,'Đọc tàn thư':15,'Nghiên cứu cổ thư':15}[name.split(' · ')[0]];
   return j!=null?painted(j,true):''
 }
 function goods(tab){
   const t=Bazaar.town(),p=s.pack,x=s.storage;
   if(tab==='sell'){
     const out=[],lock=s.fair.sales>=2?'Đã đủ hai lô':'';
     const sold=()=>{s.fair.sales++;if(wMode())s.w.sales=s.fair.sales};
     x.count.forEach((qty,i)=>{
       if(!qty)return;
       const [name,icon,base]=wares[i],price=VanBao.local(Math.floor(base*.36));
       out.push({name,key:-1-i,icon,price:income(price),lock:x.kept?.includes(-1-i)?'Đã giữ lại':lock,tag:'Có '+qty,desc:'Bán một vật phẩm',cat:wareCat(i),e:{coin:price},run:()=>{x.count[i]--;sold()}})
     });
     for(const id of p.bag){
       const [name,k]=Gear.items[id];if(p.worn.includes(id)||k===5||id===28&&s.pet||k===4&&PetSchool.busy(id))continue;
       const price=VanBao.local(Math.floor(gearCost(id)*.31));
       const cared=Gear.isPet(id)&&p.care?.[id];
       const loss=cared?' · Bán sẽ mất thân thiết, tinh huyết, thức ăn dự trữ và kỹ năng đã chọn.':p.temper?.[id]!==undefined?' · Bán sẽ mất điểm cộng khi rèn tay.':'';
       out.push({name,key:id,gear:id,price:income(price),lock:x.kept?.includes(id)?'Đã giữ lại':lock,tag:'',cat:group[k],art:art(id),desc:info(id)+loss,e:{coin:price},run:()=>{
         p.bag.splice(p.bag.indexOf(id),1);
         Workshop.sold(id);GemArts.remove(id);
         if(cared)delete p.care[id];
         if(p.temper)delete p.temper[id];
         sold()
       }})
     }
     return out
   }
   // Old town inventories may contain a second, blueprint-priced row for one species.
   return t.extra.filter(row=>{
     const pet=Gear.planItem(stockPlan(row.id));
     return !Gear.isPet(pet)||!t.extra.some(other=>other.id===gearStockId(pet))
   }).map(row=>{
     let name,icon,base,desc,cat,pic,lock,run,gear;
     const id=row.id,j=stockGear(id),key=stockPlan(id);
     const pet=key>=0?Gear.planItem(key):j;
     if(Gear.isPet(pet)){
       gear=pet;name=Gear.eggName(pet);base=gearCost(pet);cat=7;pic=Gear.eggArt();
       desc='Linh thú · Ấp '+Gear.eggYears(pet)+' năm · '+info(pet);
       lock=p.eggs.some(e=>e.id===pet)?'Đã có trong ổ ấp':Gear.hasPet(pet)?'Đã sở hữu':'';
       run=()=>Gear.giveEgg(pet)
     }else if(key>=0){
       const plan=Gear.plan(key),item=Gear.planItem(key);
       name=plan.name;base=[9,22,48,88][Math.min(plan.grade,3)];cat=9;pic=painted(5);desc=plan.detail;
       if(item>=0)gear=item;
       lock=p.plans.includes(key)?'Đã học':'';run=()=>Gear.learn(key)
     }else if(j>=0){
       const k=Gear.items[j][1];gear=j;name=Gear.items[j][0];base=gearCost(j);cat=group[k];pic=art(j);desc=Gear.groups[k]+' · '+info(j);
       lock=s.workshop?.pawn?.id===j?'Đang cầm tại tiệm':p.bag.includes(j)||p.reserve.includes(j)?'Đã sở hữu':full()?'Túi đầy':'';run=()=>p.bag.push(j)
     }else if(id>=200){
       const g=id-200;name='Nhẫn trữ vật · '+grades[g];base=charges[g];cat=8;pic=ringIcon(g);
       desc='Tổng '+caps[g]+' ô · Thay túi hiện tại, giữ nguyên đồ';
       lock=g<=x.ring?'Đã có sức chứa tương đương hoặc hơn':'';run=()=>x.ring=g
     }else{
       [name,icon,base]=wares[id];cat=wareCat(id);
       desc=wareDetail(id)+' · Cất vào túi';lock=x.count[id]>=99999?'Đã đủ số lượng':!x.count[id]&&full()?'Túi đầy':'';run=n=>x.count[id]+=n
     }
     const basePrice=VanBao.local(service(Math.ceil(base*row.p/100*(has(20)?.7:1))));
     const {coin:price,jade}=Ferry.price(id,gear,basePrice);
     if(!lock&&jade>Ferry.balance())lock='Thiếu '+(jade-Ferry.balance())+' Thiên ngọc · Đến Bến Vô Nhật';
     return {name,icon,desc,price,jade,cat,art:pic,gear,stock:row,limit:id<100?Math.min(row.n,99999-x.count[id]):1,
       tag:'Còn '+row.n,e:{coin:-price},lock:!row.n?'Đã hết':lock|| (s.coin<price?'Thiếu '+(price-s.coin):''),run:(n=1)=>{run(n);row.n-=n}}
   })
 }
 const filters=(id,tab,types)=>'<div class="types16">'+cats.map((t,i)=>i&&!types.includes(i)?'':`<button data-do="${id}:${i}" aria-pressed="${i===tab}">${t}</button>`).join('')+'</div>';
 function shop(rows,sub){
   if(!['buy','sell'].includes(sub))return '';
   const types=rows.map(x=>x.cat);
   if(!types.includes(shopTab))shopTab=0;
   return Mining.market()+(RiverJobs.market()?'<small>'+RiverJobs.market()+' · Mưu sinh → Chuyện bến Sa Vân</small>':'')+VanBao.newsAt(Road.here())+`<div class="storeMeta"><b>${Free.active()?Free.sites[s.free.site][2]:specialties[s.land]} · ${Road.at()}</b><span>${VanBao.power()} · Túi ${used()}/${cap()} ô</span></div>`+filters('shopFilter',shopTab,types)
 }
 function panel(){
   const p=s.pack,x=s.storage,buttons=[],types=[];
   const row=(type,img,name,desc,action,key)=>{
     if(!TravelPouch.visible(key))return;
     types.push(type);
     buttons.push([type,`<article class="bagCard">${img}<div><b>${name}</b><small>${desc}</small>${key===undefined?'':TravelPouch.badge(key)}</div>${action}</article>`])
   };
   row(2,painted(0),'Linh đan ×'+s.pill,'Hồi '+healing()+' máu · Ngăn riêng',btn('heal','Uống','','',s.pill<=0||s.hp>=s.max));
   if(s.campaign)for(const k of ['herb','ore'])row(1,painted(k==='ore'?2:1),labels[k]+' ×'+s[k],'Nguyên liệu chế tác · Ngăn riêng',btn('forge:0','Chế tác'));
   x.count.forEach((qty,i)=>{
     if(!qty)return;
     const [name,,,gain]=wares[i],lock=i===longevityId?longevityLock():elixirLock(i);
     row(wareCat(i),wareArt(i),name+' ×'+qty,[wareDetail(i),lock].filter(Boolean).join(' · '),btn('consume:'+i,'Dùng','','primary',i===longevityId||i>=27?!!lock:restorative.has(i)?s.hp>=s.max:!useful(gain)),-1-i)
   });
   for(const egg of p.eggs){
     const ready=Gear.eggReady(egg);
     row(7,Gear.eggArt(ready),ready?Gear.items[egg.id][0]:Gear.eggName(egg.id),Gear.eggState(egg),btn('openEgg:'+egg.id,ready?'Đến nhận':'Ổ ấp','',ready?'primary':''))
   }
   p.bag.forEach(id=>{
     const [name,t]=Gear.items[id],j=p.worn.indexOf(id);
     row(group[t],art(id),name,Glossary.equipment(info(id))+(t===4?' · '+PetCare.summary(id):''),btn('bagView:'+id,j<0?'Xem':'Đang đeo','',''+(j<0?'':'equipped16')),id)
   });
   if(!types.includes(bagTab))bagTab=0;
   return `<div class="sectionHead"><h2>Túi đồ</h2><small>${used()} / ${cap()} ô</small></div>
    ${TravelPouch.bar()}
    <div class="bagTop">${ringIcon(x.ring)}<div><b>${x.ring?'Nhẫn trữ vật · '+grades[x.ring]:'Túi vải bố'}</b><small>Linh đan, sen và quặng có ngăn riêng.</small></div>${btn('rings','Mua nhẫn','store','',x.ring===4)}</div>
    ${p.reserve.map(i=>btn('claimGear:'+i,'Nhận '+Gear.items[i][0]+' · Đang giữ hộ','bag','',full())).join('')}
    ${full()?'<p class="blocked">Túi đã đầy. Bán bớt đồ hoặc mua nhẫn để có thêm chỗ. Đồ thường nhặt được sẽ đổi lấy 32 linh thạch.</p>':''}
    <div class="shelfOpen17">${btn('bagSort','Giữ lại · Bán theo lô ('+(2-s.fair.sales)+' lượt còn lại)','bag','owned17')}</div>
    ${Mining.bag()}
    ${VanBao.bag()}
    <div class="shelfOpen17">${Dao.bag()}</div>
    ${filters('bagFilter',bagTab,types)}
    <div class="bagList">${buttons.filter(([type])=>!bagTab||type===bagTab).map(r=>r[1]).join('')||'<p>Không có vật phẩm khớp. Hãy bỏ bớt nhãn.</p>'}</div>`
 }
 const useful=e=>Object.keys(e).some(k=>k==='hp'?s.hp<s.max:k==='xp'?s.xp<Stage27.need():true);
 function sortBag(){
   const selected=new Set(),player=s,age=s.age;
   const live=()=>player===s&&age===s.age&&alive()&&Desk.is('bag')&&dlg.open&&modal==='sortBag'&&!s.battle;
   modal='sortBag';
   dlg.innerHTML='<div class="spread modalHead"><h2>Dọn túi</h2>'+ib('close','close','Đóng')+'</div><div class="lotBill"></div><div class="lotList"></div>';
   const list=dlg.querySelector('.lotList'),bill=dlg.querySelector('.lotBill');
   const rows=()=>goods('sell');
   function quote(){
     const picked=rows().filter(x=>selected.has(x.key)&&!x.lock);
     const freed=picked.filter(x=>x.key>=0||s.storage.count[-1-x.key]===1).length;
     const price=picked.reduce((a,x)=>a+x.price,0);
     return {picked,summary:'+'+price+' linh thạch · Trống '+Math.max(0,cap()-used()+freed)+'/'+cap()+' ô · Còn '+(2-s.fair.sales-picked.length)+' lượt bán năm nay'}
   }
   function display(){
     const {picked,summary}=quote();
     bill.innerHTML='<small role="status">'+summary+'</small><button class="primary" '+(!picked.length?'disabled':'')+'>Bán '+picked.length+' lô</button>';
     list.innerHTML=rows().map(x=>{
       const keep=s.storage.kept?.includes(x.key),on=selected.has(x.key);
       return '<article><div><b>'+x.name+' '+(x.tag||'')+'</b><small>'+x.price+' linh thạch'+(x.key>=0&&Gear.isPet(x.key)?' · Bán mất cả kỹ năng và thân thiết':'')+'</small></div>'+
         '<button data-keep="'+x.key+'" aria-pressed="'+!!keep+'">'+(keep?'Đã giữ ✓':'Giữ lại')+'</button><button data-pick="'+x.key+'" aria-pressed="'+on+'" '+(x.lock||!on&&s.fair.sales+picked.length>=2?'disabled':'')+'>'+(on?'Bỏ chọn':'Chọn')+'</button></article>'
     }).join('')||'<p>Chưa có món nào có thể bán. Đồ đang đeo luôn được giữ lại.</p>'
   }
   list.onclick=e=>{
     const button=e.target.closest('button');if(!button||button.disabled||!live())return;
     const key=Number(button.dataset.keep??button.dataset.pick);
     const toggle=button.hasAttribute('data-keep'),target=toggle?'keep':'pick';
     if(toggle){
       const kept=new Set(s.storage.kept);
       if(kept.has(key))kept.delete(key);else kept.add(key);
       s.storage.kept=[...kept];selected.delete(key);save()
     }else if(selected.has(key))selected.delete(key);else selected.add(key);
     display();list.querySelector('[data-'+target+'="'+key+'"]')?.focus({preventScroll:true})
   };
   bill.onclick=e=>{
     if(!e.target.closest('button')||!live())return;
     const {picked,summary}=quote();
     if(!picked.length)return;
     askGame('Bán '+picked.length+' lô?',picked.map(x=>x.name+' ×1').join(', ')+'. '+summary+'. Đã bán không thể lấy lại.','Bán',()=>{
       if(!live())return;
       const now=quote();
       if(now.summary!==summary||now.picked.length!==picked.length||picked.some((x,i)=>x.key!==now.picked[i].key)||s.fair.sales+picked.length>2)return;
       const sold=tradeOnce(()=>{
         for(const item of now.picked){apply(item.e);item.run()}
         log('Bán '+picked.length+' lô',picked.map(x=>x.name).join(', ')+' · '+summary);
         s.lastNotice=null;return true
       });
       if(sold){dlg.close();render();notify(summary)}
     })
   };
   display();dlg.showModal();dlg.scrollTop=0
 }
 function go(id,i){
   if(id==='bagSort'){
     if(alive()&&!s.battle&&!dlg.open&&Desk.is('bag'))sortBag();
     return true
   }
   if((id==='shopPlans'||id==='shopEggs')&&alive()&&!s.battle){
     if(dlg.open)dlg.close();Desk.go('tab-market');Desk.go('mart-buy');
     shopTab=id==='shopEggs'?7:9;Desk.searchShop(id==='shopPlans'&&Number.isInteger(i)?Gear.groups[i]||'':'');render();return true
   }
   if(!['shopFilter','bagFilter','bagView','consume','claimGear','rings'].includes(id))return false;
   if(!alive()||s.battle||dlg.open)return true;
   if(id==='rings'){Desk.go('tab-market');Desk.go('mart-buy');shopTab=8;render();return true}
   if(id==='shopFilter'&&sane(i,cats.length)){shopTab=i;render();return true}
   if(!Desk.is('bag'))return true;
   if(id==='bagFilter'&&sane(i,cats.length))bagTab=i;
   const p=s.pack;
   if(id==='claimGear'&&!full()&&p.reserve.includes(i)){p.reserve.splice(p.reserve.indexOf(i),1);p.bag.push(i)}
   if(id==='bagView'&&p.bag.includes(i)){
     const t=Gear.items[i][1],j=p.worn.indexOf(i);
     Gear.open(j>=0?j:t===2&&p.worn[2]>=0&&p.worn[3]<0?3:Gear.category.indexOf(t),i);return true
   }
   if(id==='consume'&&i>=27&&sane(i,wares.length))elixir(i);
   else if(id==='consume'&&restorative.has(i)){
     const delta=drink(i);
     if(!delta)return true;
     notify(wares[i][0]+' · '+delta)
   }else if(id==='consume'&&i===longevityId){
     if(!s.storage.count[i])return true;
     const lock=longevityLock();
     if(lock){notify(lock);return true}
     Life.extend(longevityYears);
     s.storage.count[i]--;
     const delta='Thọ nguyên tối đa +'+longevityYears+' năm · Hiện có '+Stats.life()+' năm';
     log('Dùng '+wares[i][0],delta);notify(delta)
   }else if(id==='consume'&&s.storage.count[i]>0&&useful(wares[i][3])){
     s.storage.count[i]--;const delta=apply(wares[i][3]);log('Dùng '+wares[i][0],delta);notify(delta)
   }
   save();render();return true
 }
 function reward(i){
   const [name]=wares[i],items=s.storage.count;
   const lock=items[i]>=99999?'Đã đủ số lượng':!items[i]&&full()?'Túi đầy':'';
   return {name,lock,price:wares[i][2],detail:wareDetail(i),add(){items[i]++;return 'Đã cất '+name+' vào Túi đồ.'}}
 }
 return {wares,gearCost,rareIds,wareArt,longevityId,remedies,medicine,drink,reward,bookArt,supply,init,valid,full,storeRare,goods,shop,panel,go,categoryName:i=>cats[i]||'',filter:()=>shopTab,accept:x=>!shopTab||x.cat===shopTab,reset:()=>shopTab=0}
})();

// Native dialogs capture pointer events over their backdrop. Never let a dismiss click hit the page below.
dlg.addEventListener('click',e=>{
 if(!dlg.open||e.target!==dlg)return;
 const r=dlg.getBoundingClientRect();
 if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)return;
 e.preventDefault();e.stopPropagation();
 if(dlg.querySelector('[data-do=orbSkip]')){go('orbSkip');return}
 if(dlg.querySelector('[data-do=confirmOutcome]')){go('confirmOutcome');return}
 dlg.close()
});

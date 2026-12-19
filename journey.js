'use strict';
const Stock=(()=>{
 const grades=['Vải bố','Linh','Huyền','Địa','Thiên'],caps=[30,42,56,72,96];
 const charges=[0,110,255,540,1000];
 const cats=['Tất cả','Tiêu hao','Đan dược','Vũ khí','Giáp','Phụ kiện','Bảo vật','Linh thú','Nhẫn trữ vật'];
 const group=[3,4,5,6,7,6,6,6];
 const wares=[
  ['Trà sen sớm','leaf',15,{hp:32}],['Tàn thư Vân Hải','book',38,{xp:74}],['Túi dược tán','bag',33,{hp:56,xp:22}],['Mật quả rừng','leaf',55,{max:9,hp:24}],
  ['Hồi xuân đan','pill',37,{hp:95}],['Tụ khí đan','pill',72,{xp:145}],['Tẩy tủy đan','pill',108,{mind:2,max:8,hp:8}],['Kim cương đan','pill',99,{atk:3,max:5,hp:5}],
  ['Hương an thần','leaf',28,{hp:28,xp:30}],['Linh tuyền tửu','good',43,{xp:94}],['Chu quả','leaf',78,{max:14,hp:14}],['Bút điểm tinh','book',80,{mind:2,xp:25}]
 ];
 const specialties=['Thương cảng','Dược cốc','Lò rèn','Mật các'];
 const cap=()=>caps[s.storage.ring],used=()=>s.pack.bag.length+s.storage.count.filter(Boolean).length,full=()=>used()>=cap();
 let bagTab=0,shopTab=0,owner;
 function init(){
   if(owner!==s){owner=s;bagTab=shopTab=0}
   s.storage??={ring:0,count:wares.map(()=>0)};
   s.pack.reserve??=[];
   if(!s.fair)return;
   s.fair.towns.forEach((t,l)=>{
     if(t.extra)return;
     let seed=(t.seed+9631*s.campaign+l)>>>0;
     const pick=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
     const lines=t.extra=[];
     const add=(id,n)=>lines.push({id,n,p:88+pick(25)});
     const typeHome=l%4;
     for(const id of [typeHome,4+typeHome,8+typeHome,(typeHome+1+pick(3))%4,4+(typeHome+1+pick(3))%4])add(id,1+pick(3));
     for(const type of [0,1,2,3,4,6,7]){
       const pool=Gear.items.flatMap((x,i)=>x[1]===type&&!Gear.jewels.includes(i)?[i]:[]);
       const home=(l+s.campaign*4)%pool.length;
       add(100+pool[home],1);
       if(type<3||l===2&&type===6||l===3&&type===4)add(100+pool[(home+1+pick(pool.length-1))%pool.length],1)
     }
     for(const g of [1,2,3,4])add(200+g,1)
   })
 }
 function valid(r){
   const x=r.storage;
   if(x!==undefined&&(!x||!sane(x.ring,5)||!Array.isArray(x.count)||x.count.length!==wares.length||!x.count.every(n=>sane(n,100000))))return false;
   const q=r.pack?.reserve;
   if(q!==undefined&&(!Array.isArray(q)||new Set(q).size!==q.length||!q.every(i=>[28,34,35,36,37,63].includes(i)&&Array.isArray(r.pack.bag)&&!r.pack.bag.includes(i))))return false;
   const pending=r.pack?.pendingHalos;
   if(pending!==undefined&&(!Array.isArray(pending)||pending.length>5||new Set(pending).size!==pending.length||
     !pending.every(i=>[34,35,36,37,63].includes(i)&&(q?.includes(i)||Array.isArray(r.pack.bag)&&r.pack.bag.includes(i)))))return false;
   if(!r.fair)return true;
   return Array.isArray(r.fair.towns)&&r.fair.towns.every(t=>t&&(t.extra===undefined||Array.isArray(t.extra)&&t.extra.length<=24&&t.extra.every(a=>a&&sane(a.n,5)&&sane(a.p-88,25)&&(sane(a.id,wares.length)||sane(a.id-100,64)&&Gear.items[a.id-100][1]!==5||sane(a.id-201,4)))))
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
 function painted(i,second=false){
   const n=second?4:6;
   return `<span class="gearIcon painted17 ${second?'second17':''}" aria-hidden="true" style="background-position:${i%n*100/(n-1)}% ${Math.floor(i/n)*100/(n-1)}%"></span>`
 }
 const bookArt=i=>painted(i+30);
 const ringIcon=g=>g?painted(23+g):painted(11,true);
 function supply(name){
   const a=wares.findIndex(w=>w[0]===name);if(a>=0)return painted(12+a);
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
       out.push({name,icon,price:income(price),lock,tag:'Có '+qty,desc:'Bán một vật phẩm',cat:i>=4&&i<8?2:1,e:{coin:price},run:()=>{x.count[i]--;sold()}})
     });
     for(const id of p.bag){
       const [name,k]=Gear.items[id];if(p.worn.includes(id)||k===5||id===28&&s.pet)continue;
       const price=VanBao.local(Math.floor(gearCost(id)*.31));
       out.push({name,price:income(price),lock,tag:'',cat:group[k],art:art(id),desc:info(id),e:{coin:price},run:()=>{p.bag.splice(p.bag.indexOf(id),1);sold()}})
     }
     return out
   }
   return t.extra.map(row=>{
     let name,icon,base,desc,cat,pic,lock,run;
     const id=row.id;
     if(id>=200){
       const g=id-200;name='Nhẫn trữ vật · '+grades[g];base=charges[g];cat=8;pic=ringIcon(g);
       desc='Tổng '+caps[g]+' ô · Thay túi hiện tại, giữ nguyên đồ';
       lock=g<=x.ring?'Đã có sức chứa tương đương hoặc hơn':'';run=()=>x.ring=g
     }else if(id>=100){
       const j=id-100,k=Gear.items[j][1];name=Gear.items[j][0];base=gearCost(j);cat=group[k];pic=art(j);desc=info(j);
       lock=p.bag.includes(j)||p.reserve.includes(j)?'Đã sở hữu':full()?'Túi đầy':'';run=()=>p.bag.push(j)
     }else{
       [name,icon,base]=wares[id];cat=id>=4&&id<8?2:1;
       desc=gains(wares[id][3])+' · Cất vào túi';lock=!x.count[id]&&full()?'Túi đầy':'';run=()=>x.count[id]++
     }
     const price=VanBao.local(service(Math.ceil(base*row.p/100*(has(20)?.7:1))));
     return {name,icon,desc,price,cat,art:pic,tag:'Còn '+row.n,e:{coin:-price},lock:!row.n?'Đã hết':lock|| (s.coin<price?'Thiếu '+(price-s.coin):''),run:()=>{run();row.n--}}
   })
 }
 const filters=(id,tab,types)=>'<div class="types16">'+cats.map((t,i)=>i&&!types.includes(i)?'':`<button data-do="${id}:${i}" aria-pressed="${i===tab}">${t}</button>`).join('')+'</div>';
 function shop(rows,sub){
   if(!['buy','sell'].includes(sub))return '';
   const types=rows.map(x=>x.cat);
   if(!types.includes(shopTab))shopTab=0;
   return VanBao.newsAt(Road.here())+`<div class="storeMeta"><b>${Free.active()?Free.sites[s.free.site][2]:specialties[s.land]} · ${Road.at()}</b><span>${VanBao.power()} · Túi ${used()}/${cap()} ô</span></div>`+filters('shopFilter',shopTab,types)
 }
 function panel(){
   const p=s.pack,x=s.storage,buttons=[],types=[];
   const row=(type,img,name,desc,action)=>{types.push(type);buttons.push([type,`<article class="bagCard">${img}<div><b>${name}</b><small>${desc}</small></div>${action}</article>`])};
   row(2,painted(0),'Linh đan ×'+s.pill,'Hồi '+healing()+' máu · Ngăn riêng',btn('heal','Uống','','',s.pill<=0||s.hp>=s.max));
   if(s.campaign)for(const k of ['herb','ore'])row(1,painted(k==='ore'?2:1),labels[k]+' ×'+s[k],'Nguyên liệu · Ngăn riêng',btn('forge:0','Chế tác'));
   x.count.forEach((qty,i)=>{
     if(qty){const [n,sym,,gain]=wares[i];row(i>=4&&i<8?2:1,painted(i+12),n+' ×'+qty,gains(gain),btn('consume:'+i,'Dùng','','primary',!useful(gain)))}
   });
   p.bag.forEach(id=>{
     const [name,t]=Gear.items[id],j=p.worn.indexOf(id);
     row(group[t],art(id),name,Glossary.equipment(info(id)),btn('bagView:'+id,j<0?'Xem':'Đang đeo','',''+(j<0?'':'equipped16')))
   });
   if(!types.includes(bagTab))bagTab=0;
   return `<div class="sectionHead"><h2>Túi đồ</h2><small>${used()} / ${cap()} ô</small></div>
    <div class="bagTop">${ringIcon(x.ring)}<div><b>${x.ring?'Nhẫn trữ vật · '+grades[x.ring]:'Túi vải bố'}</b><small>Đồ cùng loại xếp chồng. Linh đan, sen và quặng có ngăn riêng.</small></div>${btn('rings','Mua nhẫn','store','',x.ring===4)}</div>
    ${p.reserve.map(i=>btn('claimGear:'+i,'Nhận '+Gear.items[i][0]+' · Đang giữ hộ','bag','',full())).join('')}
    ${full()?'<p class="blocked">Túi đã đầy. Bán đồ hoặc mua nhẫn trước khi nhận thêm. Đồ thường nhặt được sẽ đổi lấy 32 linh thạch.</p>':''}
    ${VanBao.bag()}
    <div class="shelfOpen17">${Dao.bag()}</div>
    ${filters('bagFilter',bagTab,types)}
    <div class="bagList">${buttons.filter(([type])=>!bagTab||type===bagTab).map(r=>r[1]).join('')}</div>`
 }
 const useful=e=>Object.keys(e).some(k=>k==='hp'?s.hp<s.max:k==='xp'?s.xp<Stage27.need():true);
 function go(id,i){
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
   if(id==='consume'&&s.storage.count[i]>0&&useful(wares[i][3])){
     s.storage.count[i]--;const delta=apply(wares[i][3]);log('Dùng '+wares[i][0],delta);notify(delta)
   }
   save();render();return true
 }
 function reward(i){
   const [name,,,effect]=wares[i],items=s.storage.count;
   const lock=items[i]>=99999?'Đã đủ số lượng':!items[i]&&full()?'Túi đầy':'';
   return {name,lock,detail:gains(effect),add(){items[i]++;return 'Đã cất '+name+' vào Túi đồ.'}}
 }
 return {reward,bookArt,supply,init,valid,full,storeRare,goods,shop,panel,go,accept:x=>!shopTab||x.cat===shopTab,reset:()=>shopTab=0}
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

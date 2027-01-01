'use strict';
const Gear=(()=>{
 const stats=['Nhục thân','Thân pháp','Căn cơ','Ngộ tính','Khí vận','Thần thức'];
 const races=['Nhân','Quỷ','Yêu','Tiên'];
 const slotsList=['Vũ khí','Giáp','Phụ kiện 1','Phụ kiện 2','Cổ vật','Linh thú','Vòng hào quang','Bản mệnh pháp bảo','Bản mệnh pháp khí'];
 const category=[0,1,2,2,3,4,5,6,7];
 const bondSlots=[7,8];
 const tier=['Linh phẩm','Huyền phẩm','Địa phẩm','Thiên phẩm','Thần phẩm'];
 const arts=[
    ['Đồng tâm','Hồi 20% sinh lực tối đa và nhận 2 khí.'],
    ['Đoạt hồn','Gây thêm 100% công và hồi một nửa lượng sát thương cộng thêm.'],
    ['Cuồng vũ','Gây thêm 150% công.'],
    ['Thanh giới','Chặn đòn kế tiếp của địch và nhận 1 khí.'],
    ['Đảo thời','Gây thêm 100% công, chặn đòn kế tiếp của địch và hồi 15% sinh lực tối đa.']
 ];
 // Stable numeric IDs are part of the save format. Append to the catalogue only.
 const items=[
 // Name, type, rarity, six attribute bonuses, governing stat, effect (0 power, 1 guard, 2 recovery)
 ['Trúc Thanh',0,0,[0,1,0,0,0,0],1,0],
 ['Phiến Bạch Lộ',0,1,[0,0,0,2,0,1],3,0],
 ['Kiếm Phù Vân',0,1,[1,2,0,0,0,0],1,0],
 ['Cầm Gọi Sương',0,2,[0,0,0,1,1,3],5,0],
 ['Thiên Lôi Ấn',0,2,[3,0,2,0,0,0],0,0],
 ['Huyền Nguyệt',0,3,[0,4,0,0,2,1],1,0],
 ['Áo Vải',1,0,[1,0,0,0,0,0],0,1],
 ['Áo Tằm Băng',1,1,[1,0,2,0,0,0],2,1],
 ['Y Phù Dung',1,1,[0,1,0,0,2,0],4,1],
 ['Giáp Huyền Quy',1,2,[3,0,2,0,0,0],0,1],
 ['Vân Sa',1,2,[0,3,0,2,0,0],1,1],
 ['Long Lân',1,3,[3,0,3,0,0,1],2,1],
 ['Kết Bình An',2,0,[0,0,0,0,1,0],4,2],
 ['Nhẫn Lưu Ly',2,1,[0,0,0,2,0,1],3,0],
 ['Bội Ngọc Trúc',2,1,[0,0,2,0,1,0],2,1],
 ['Dây Tơ Hồng',2,1,[0,0,0,0,2,1],4,2],
 ['Chuông Ngân',2,1,[0,1,0,0,0,2],5,0],
 ['Thạch Tủy',2,2,[3,0,1,0,0,0],0,1],
 ['Sa Hoàng Giới',2,2,[0,0,0,0,3,1],4,0],
 ['Vòng Nguyệt',2,2,[0,0,1,1,0,2],5,2],
 ['Hổ Phách',2,3,[3,2,0,0,1,0],0,0],
 ['Hải Tâm Châu',2,3,[0,0,2,1,0,3],2,2],
 ['Kính Soi Tâm',3,1,[0,0,0,1,0,2],5,1],
 ['Lư Trầm',3,1,[0,0,1,2,0,0],3,2],
 ['Cờ Trấn Hải',3,2,[0,0,3,0,0,2],2,1],
 ['Đèn Mộng',3,2,[0,0,0,2,2,1],4,2],
 ['Tinh Bàn',3,3,[0,2,0,3,0,2],3,0],
 ['Hồ Lô Càn Khôn',3,3,[1,0,2,0,1,3],5,0],
 ['Bạch Lộc',4,1,[0,0,1,0,2,0],4,2],
 ['Hỏa Hồ',4,1,[0,2,0,0,0,1],1,0],
 ['Linh Hạc',4,2,[0,1,0,3,1,0],3,2],
 ['Nguyệt Lang',4,2,[2,2,0,0,0,1],0,0],
 ['Giao Long',4,3,[2,0,2,0,0,3],5,0],
 ['Thần Quy',4,3,[3,0,4,0,0,0],2,1],
 ['Nhân · Vạn Gia',5,4,[5,0,6,0,5,0],2,1],
 ['Quỷ · U Minh',5,4,[4,4,0,0,0,8],5,0],
 ['Yêu · Xích Vũ',5,4,[8,6,0,0,2,0],0,0],
 ['Tiên · Cửu Thiên',5,4,[0,0,5,6,0,5],3,2],
 ['Hỏa Kiếm',0,1,[2,2,0,0,0,1],1,0],
 ['Hàn Sương Thương',0,1,[2,0,2,0,0,1],2,0],
 ['Song Đao Truy Phong',0,2,[0,5,0,0,1,1],1,0],
 ['Tử Lôi Chùy',0,2,[4,0,1,0,0,2],0,0],
 ['Thực Nhật Đao',0,3,[3,3,0,0,0,4],5,0],
 ['Thái Dương Kiếm',0,3,[0,4,0,3,3,0],3,0],
 ['Xích Vũ Y',1,0,[0,1,1,0,0,0],1,1],
 ['Thiết Giáp',1,1,[3,0,1,0,0,0],0,1],
 ['Thanh Loan Y',1,2,[0,3,1,0,2,0],1,1],
 ['Cửu Tiêu Giáp',1,3,[3,0,5,0,0,2],2,1],
 ['Đồng Tiền Chiêu Tài',2,0,[0,0,0,0,2,0],4,2],
 ['Tinh Nguyệt Quan',2,2,[0,0,0,2,0,4],5,0],
 ['Trâm Mộng Điệp',2,3,[0,0,0,3,3,3],4,2],
 ['Phượng Hoàng',4,3,[1,2,0,4,0,3],3,2],
 ['Kim Hổ',4,2,[3,2,1,0,0,0],0,0],
 ['Trấn Thủy Tháp',6,2,[2,0,4,0,0,1],2,1,1],
 ['Kim Liên',6,3,[0,0,3,3,0,4],3,2,2],
 ['Xích Hỏa Phù',6,0,[0,0,0,1,0,2],5,0,0],
 ['Tịnh Thủy Bình',6,1,[0,1,2,0,1,0],2,1,1],
 ['Bích Trúc Tiêu',6,1,[0,1,0,2,1,0],3,2,2],
 ['Phong Hỏa Luân',7,1,[1,3,0,0,0,1],1,0,0],
 ['Hàn Băng Đỉnh',7,0,[1,0,2,0,0,0],0,1,1],
 ['Trượng Trường Sinh',7,2,[0,0,3,3,1,0],2,2,2],
 ['Liệt Nhật Châu',7,3,[3,0,0,2,0,5],5,0,0],
 ['Kim Long Trượng',7,3,[4,0,2,3,0,1],0,0,2],
 ['Người xuyên không',5,4,[2,2,2,5,4,5],5,0]

 ];
 // The original 64 IDs are fixed in the save format and icon sheets.
 const jewels=[
   ['Bội Sương Mai',2,0,[0,1,0,0,2,0],4,2],
   ['Nhẫn Lưu Vân',2,1,[0,2,0,0,3,1],4,2],
   ['Trâm Tinh Hà',2,2,[0,0,3,2,4,1],4,1],
   ['Ấn Nhật Nguyệt',2,3,[2,2,0,3,6,3],4,0]
 ].map(item=>{item[3]=item[3].map(n=>3*n);return items.push(item)-1});
 // IDs 68–87 occupy the first painted treasure sheet.
 items.push(
   ['Đoản Kiếm Gió Đồng',0,0,[1,1,0,0,0,0],0,0],
   ['Cung Trường Phong',0,1,[0,3,0,0,1,1],1,0],
   ['Bút Họa Lôi',0,2,[0,0,0,4,2,1],3,0],
   ['Liêm Đoạt Phách',0,3,[4,1,0,0,1,4],0,0],
   ['Trượng Tầm Xuân',0,2,[1,0,4,2,0,0],2,0],
   ['Thương Định Hải',0,3,[2,0,5,0,0,3],2,0],
   ['Áo Cỏ Bồ',1,0,[0,1,0,0,1,0],4,1],
   ['Giáp Trúc Đan',1,1,[2,2,0,0,0,0],1,1],
   ['Áo Mây Bạc',1,1,[0,0,1,2,0,2],3,1],
   ['Giáp Đồi Mồi',1,2,[2,0,3,0,2,0],2,1],
   ['Pháp Y Thiên Nhãn',1,2,[0,0,1,2,0,4],5,1],
   ['Cẩm Bào Vạn Phúc',1,3,[1,2,0,1,6,0],4,1],
   ['Bao Tay Luyện Sắt',2,1,[3,1,0,0,0,0],0,0],
   ['Bội Đan Hà',2,2,[0,0,2,3,0,2],3,2],
   ['Hộ Tâm Kính',2,3,[3,0,5,0,1,0],2,1],
   ['Địa Đồ Cổ',3,1,[0,1,0,1,2,0],4,0],
   ['Ấn Vân Triện',3,3,[0,1,2,2,0,5],5,1],
   ['Quạt Ly Hỏa',6,2,[0,2,0,4,0,1],3,0,0],
   ['Lá Bùa Hồi Xuân',6,1,[0,0,1,0,2,1],4,2,2],
   ['Chuông Hàn Triều',7,2,[0,1,4,0,0,2],2,1,1]
 );
 items.push(...Heirlooms.items,...Companions.items);
 const validId=i=>Number.isInteger(i)&&i>=0&&i<items.length;
 const isPet=i=>validId(i)&&items[i][1]===4;
 const commonPet=i=>isPet(i)&&!Companions.isNew(i);
 const craftable=i=>validId(i)&&!isPet(i)&&items[i][1]!==5&&!jewels.includes(i);
 const petIds=items.map((_,i)=>i).filter(isPet);
 const eggName=id=>'Trứng '+items[id][0];
 function hasPet(id,p=s.pack){
   return p.bag.includes(id)||p.reserve?.includes(id)||p.eggs?.some(e=>e.id===id)||id===28&&!!s.pet
 }
 function giveEgg(id){
   const p=init();
   if(!isPet(id)||hasPet(id,p))return '';
   p.eggs.push({id,since:null});
   return 'Nhận '+eggName(id)+' · Mở Túi đồ → Linh thú để ấp'
 }
 // A running nest without a duration is a pre-0.2 egg. Honour its original due date.
 function eggYears(id){
   const [,,grade,stats]=items[id],power=stats.reduce((n,v)=>n+v,0);
   return Math.min(50,10*grade+Math.min(10,2*Math.max(0,power-3)))
 }
 const due=e=>e.since+(e.years??1);
 const eggReady=e=>e.since!==null&&s.age>=due(e);
 function eggState(e){
   return e.since===null?'Chưa ấp · '+eggYears(e.id)+' năm':eggReady(e)?'Đã nở':'Đang ấp · Còn '+(due(e)-s.age)+' năm'
 }
 function incubate(p,e,food,bond=0){
   if(!p.eggs.includes(e)||eggReady(e)||e.bond!==undefined)return false;
   if(food){
     if(Stock.full())return false;
     if(food==='nestCoin'&&s.coin>=20)s.coin-=20;
     else if(food==='nestHerb'&&s.herb>0)s.herb--;
     else return false;
     e.bond=bond
   }else if(e.since!==null)return false;
   if(e.since===null){e.since=s.age;e.years=eggYears(e.id)}
   const note='Trứng sẽ nở khi ngươi '+due(e)+' tuổi.'+(food?' Dùng '+(food==='nestCoin'?'20 linh thạch':'1 sen')+' · Thân thiết khi nở +'+bond:'');
   log('Ấp trứng · '+items[e.id][0],note);
   save();render();forge(4,e.id);return true
 }
 function eggTurn(action,id){
   if(!dlg.open||modal!=='forge'||category[currentSlot]!==4||id!==chosen)return;
   const p=init(),e=p.eggs.find(a=>a.id===id);
   if(!e||p.bag.includes(id)||p.reserve.includes(id))return;
   if(action==='eggTend'&&!Stock.full()&&!eggReady(e)&&e.bond===undefined){
     Handcraft.begin({id,name:items[id][0],grade:items[id][2],draw,art:eggArt,finish:(food,bond)=>incubate(p,e,food,bond)})
   }else if(action==='eggStart')incubate(p,e);
   else if(action==='eggClaim'&&eggReady(e)&&!Stock.full()){
     p.eggs.splice(p.eggs.indexOf(e),1);
     p.bag.push(id);
     if(id===28)s.pet=true;
     (p.care??={})[id]={...PetCare.read(id),bond:e.bond||0,home:Road.here()%3,known:s.age};
     const name=items[id][0];
     log('Trứng nở · '+name,'Đã nhận linh thú vào túi.'+(e.bond?' Thân thiết +'+e.bond:''));
     save();render();open(5,id);notify(name+' đã nở. Chọn Trang bị để đồng hành.')
   }
 }
 const validSmith=(i,stat)=>items[i]?.[1]===0&&sane(stat,stats.length)&&[items[i][4],secondary(i)].includes(stat);
 function validTemper(p){
   const t=p.temper;
   if(t===undefined)return true;
   return !!t&&typeof t==='object'&&!Array.isArray(t)&&Array.isArray(p.bag)&&Object.entries(t).every(([key,stat])=>{
     const i=Number(key);
     return String(i)===key&&p.bag.includes(i)&&validSmith(i,stat)
   })
 }
 function valid(r){
   if(!Workshop.valid(r))return false;
   const p=r.pack;
   if(p===undefined)return true;
   if(!p||!PetCare.valid(r)||!validTemper(p))return false;
   if(p.forgeSeen!==undefined&&(!Array.isArray(p.forgeSeen)||p.forgeSeen.length>items.length||
      new Set(p.forgeSeen).size!==p.forgeSeen.length||!p.forgeSeen.every(id=>craftable(id)||isPet(id))))return false;
   if(p?.plans!==undefined&&(!Array.isArray(p.plans)||new Set(p.plans).size!==p.plans.length||!p.plans.every(id=>validPlan(id,r.campaign)||p.eggs===undefined&&isPet(id))))return false;
   if(p?.eggs!==undefined&&(!Array.isArray(p.eggs)||p.eggs.length>petIds.length||
      !p.eggs.every(e=>e&&isPet(e.id)&&(e.since===null||Number.isSafeInteger(e.since)&&e.since>=0&&e.since<=r.age)&&
        (e.years===undefined||e.since!==null&&e.years===eggYears(e.id))&&
        (e.bond===undefined||e.since!==null&&sane(e.bond,25)&&e.bond%4===0)&&
        Array.isArray(p.bag)&&!p.bag.includes(e.id)&&!p.reserve?.includes?.(e.id)&&!(r.pet&&e.id===28))||
      new Set(p.eggs.map(e=>e.id)).size!==p.eggs.length))return false;
   return !!p&&Array.isArray(p.bag)&&p.bag.length<=items.length&&p.bag.every(validId)&&new Set(p.bag).size===p.bag.length&&
    Array.isArray(p.worn)&&(p.worn.length===7||p.worn.length===9)&&p.worn.every((id,i)=>id===-1||p.bag.includes(id)&&items[id][1]===category[i]&&p.worn.indexOf(id)===i);
 }
 function init(){
   if(!s)return;
   s.pack??={bag:[0,6,12],worn:[0,6,12,-1,-1,-1,-1]};
   // Preserve the classic deer boon when importing a previous life.
   const p=s.pack;
   p.plans??=[];
   // Older saves kept animal IDs among blueprints. Convert each unowned species only once.
   if(!p.eggs){
     p.eggs=p.plans.filter(id=>isPet(id)&&!hasPet(id,p)).map(id=>({id,since:null}));
     p.plans=p.plans.filter(id=>!isPet(id))
   }
   if(p.worn.length===7)p.worn.push(-1,-1);
   if(s.pet&&!p.bag.includes(28)&&!p.reserve?.includes(28)){if(s.storage&&Stock.full()){Stock.storeRare(28);return p}p.bag.push(28);if(p.worn[5]===-1)p.worn[5]=28}
   return p;
 }
 function loot(race=-1){
   const p=init();if(!p)return '';
   const halo=Number.isInteger(race)&&race>=0&&race<4;
   if(halo){
     const id=34+race;
     if(!p.bag.includes(id)&&!p.reserve.includes(id))return Stock.storeRare(id);
     const cash=income(80);s.coin+=cash;
     return 'Hào quang trùng cộng hưởng · +'+cash+' linh thạch'
   }
   const pool=items.map((_,i)=>i).filter(i=>items[i][1]!==5&&!jewels.includes(i)&&!p.bag.includes(i)&&s.workshop?.pawn?.id!==i&&(!isPet(i)||commonPet(i)&&!hasPet(i,p)));
   const id=pool[Math.floor(Math.random()*pool.length)];
   if(id===undefined){
     const cash=income(24);s.coin+=cash;
     return 'Bảo vật trùng trong túi · +'+cash+' linh thạch';
   }
   if(isPet(id))return giveEgg(id);
   if(Stock.full()){
     s.coin+=income(40);return 'Túi đã đầy · Đổi '+items[id][0]+' lấy 32 linh thạch'
   }
   p.bag.push(id);
   return 'Nhận '+items[id][0]+' · Mở Nhân vật → '+slotsList[category.indexOf(items[id][1])]+' để trang bị';
 }
 const ringId=id=>id===63?4:id-34;
 const compatible=id=>id===4?s.origin===48:id===s.race;
 function aura(){const p=init();return p&&p.worn[6]>=0?ringId(p.worn[6]):-1}
 function mods(worn=init()?.worn||[]){
   const total=[0,0,0,0,0,0];
   for(const i of worn)if(i>=0){
     GearGrades.weights(items[i]).forEach((x,k)=>total[k]+=RealmGear.attribute(x,items[i]));
     if(i===jewels[0])for(const k of GemArts.fixed(i))total[k]++;
     const extra=s?.pack?.temper?.[i];
     if(extra!==undefined)total[extra]++
   }
   return total;
 }
 const effects=['công','thủ','hồi máu/lượt địch'];
 // The first field also selects the secondary tempering stat for Linh weapons.
 const weapons={
  0:[2],
  1:[5,'Sương độc',20,'Gây độc 7 máu trong 3 lượt của ngươi, tính cả lượt kích hoạt','poison'],
  2:[0,'Phân vân',30,'Gây thêm 12 sát thương','cut'],
  3:[3,'Thanh âm',35,'Hồi 14 sinh lực','heal'],
  4:[5,'Chấn lôi',30,'Làm choáng, chặn đòn kế tiếp của địch','stun'],
  5:[4,'Nguyệt thực',40,'Hút 25% sát thương thành sinh lực','drain'],
  38:[2,'Liệt diễm',35,'Gây thêm 16 sát thương hỏa','fire'],
  39:[1,'Đông kết',28,'Đóng băng, chặn đòn kế tiếp của địch','stun'],
  40:[3,'Truy ảnh',35,'Tăng 40% sát thương đòn đánh','wind'],
  41:[2,'Lôi đình',40,'Gây thêm 22 sát thương','bolt'],
  42:[1,'Thôn nguyệt',45,'Hút 25% sát thương thành sinh lực','drain'],
  43:[2,'Nhật quang',40,'Tăng 40% sát thương đòn đánh','wind'],
  68:[1],
  69:[4,'Liên tiễn',24,'Tăng 40% sát thương đòn đánh','wind'],
  70:[5,'Lôi văn',32,'Gây thêm 22 sát thương','bolt'],
  71:[5,'Nhiếp hồn',40,'Hút 25% sát thương thành sinh lực','drain'],
  72:[3,'Tân sinh',42,'Hồi 14 sinh lực','heal'],
  73:[0,'Trấn hải',34,'Làm choáng, chặn đòn kế tiếp của địch','stun']
 };
 function weaponRound(b,action,m,hit,factor,visual){
   const id=init().worn[0],skill=weapons[id];
   if(skill&&items[id][2]>0&&action!==3&&hit>0&&Math.random()*100<skill[2]){
     if(visual)visual.weapon=s.pack.worn[0];
     const type=skill[4];m.notes.push(skill[1]);
     if(type==='stun'){factor=CombatEffects.block(m,skill[1])}
     if(type==='poison')b.poison=3;
     if(type==='cut')hit+=RealmGear.scale(12,items[id]);
     if(type==='fire')hit+=RealmGear.scale(16,items[id]);
     if(type==='bolt')hit+=RealmGear.scale(22,items[id]);
     if(type==='wind')hit=Math.floor(hit*1.4);
     if(type==='heal')apply({hp:RealmGear.scale(14,items[id])});
     if(type==='drain')m.drain=(m.drain||0)+.25
   }
   ;[hit,factor]=Heirlooms.proc(s.pack.worn,b,action,m,hit,factor,visual);
   // The last tick still qualifies this strike for active and reserve poison seals.
   m.poisonAtStrike=b.poison||0;
   if(b.poison>0){b.poison--;hit+=7;m.notes.push('Độc +7')}
   return [hit,factor]
 }
 const secondary=id=>weapons[id]?.[0]??Heirlooms.secondary(id);
 // Contract elements use the duel order Fire, Water, Wood. Roots use the five-element order.
 const bondRoots=[3,2,1];
 const resonance=(it,root)=>it[2]>=3&&s.level>=2&&it[1]>=6&&bondRoots[it[6]]===root?4:0;
 function rootChanges(to){
   const changes=[],now=Stats.values(),base=Stats.base(s),future=Stats.base({...s,root:to});
   const after=now.map((v,i)=>v+future[i]-base[i]);
   for(const id of s.pack.worn){
     const it=items[id];
     if(!it)continue;
     const diff=calc(it,after,to)-calc(it,now);
     if(diff)changes.push(it[0]+' '+(diff>0?'+':'')+diff+' '+effects[it[5]])
   }
   return changes
 }
 function calc(it,v,root=s.root){return RealmGear.calc(basePower(it,v),it)+resonance(it,root)}
 function basePower(it,v){
   if(it[2]<3)return [[2,6,11],[1,3,6],[1,2,4]][it[5]][it[2]];
   if(it[1]===0){
     const second=secondary(items.indexOf(it));
     return (it[2]===3?14:20)+Math.floor((2*v[it[4]]+v[second])/6)
   }
   const base=it[2]===3?[14,8,5]:[20,12,8];
   return base[it[5]]+Math.floor(Math.min(65,v[it[4]])/[5,8,13][it[5]])
 }
 function ability(id){
   const w=weapons[id],it=items[id];if(!it?.[2])return null;
   if(jewels.includes(id)){
     const x=GemArts.equipped(id)||GemArts.pools[it[2]][0];
     return [x.skill,GemArts.describe(x).split(' · ').slice(1).join(' · ')]
   }
   if(Companions.isNew(id))return Companions.ability(id);
   if(id>=88){
     const skill=Heirlooms.ability(id);
     if(it[1]>=6)skill[1]+=' · '+bondSkill(id);
     return skill
   }
   if(w){
     const flat=['cut','fire','bolt','heal'].includes(w[4]);
     return [w[1],w[2]+'% khi tấn công · '+(flat?w[3].replace(/\d+/,n=>RealmGear.scale(+n,it)):w[3])]
   }
   if(it[1]===5){const a=ringId(id);return [arts[a][0],compatible(a)?'Mỗi 3 lượt của ngươi · '+arts[a][1]:'Chỉ hưởng chỉ số · '+(a===4?'Cần Người xuyên không':'Cần tộc '+races[a])]}
   if(it[1]>=6)return [it[0],bondSkill(id)];
   if(id===28)return ['Lộc tức','Hồi thêm '+RealmGear.deer()+' máu sau mỗi lượt địch'];
   return GearGrades.ability(it)
 }

 function bonus(worn=init().worn,v=Stats.values()){
   const sum=[0,0,0];
   for(const i of worn)if(i>=0){const it=items[i];sum[it[5]]+=calc(it,v)}
   if(GearGrades.harmony(worn))sum.forEach((value,k)=>sum[k]=Math.floor(value*112/100));
   const petHeal=worn[5]===28?RealmGear.deer():0;sum[2]+=petHeal;
   return {attack:sum[0],defense:sum[1],heal:sum[2],petHeal}
 }
 const pathsSVG=[
  'M8 33l7-7m-5 2 6 6m-4-11 9 9m-5-5L30 7l7-3-2 8-16 17m-1-2L34 8M6 34l4 4-3 3-4-4z',
  'M16 6L5 11l-3 9 8 3 2-4v17l10 4 10-4V19l2 4 8-3-3-9-11-5-6 7z M16 6l13 17m-1-17L15 23m-3 2 10 3 10-3m-20 6 10 3 10-3M22 34v6',
  'M13 10L22 3l9 7-9 9zM13 10h18M19 5l3 5 3-5M13 11a15 15 0 1 0 18 0M16 15a11 11 0 1 0 12 0M33 28l2-1',
  'M22 2l3 6a12 12 0 1 1-6 0zM22 10l7 9-7 7-7-7zM18 10l8 16M17 32l10 0m-8-1-3 9m9-9 3 9m-6-9v11',
  'M22 14C11 5 3 5 3 5l6 16-3 7 16 12 16-12-3-7 6-16s-8 0-19 9zM7 10l9 8-7 3m28-11-9 8 7 3M14 25l4 2m12-2-4 2m-6 4h4l-2 3zM22 16v6',
  'M22 1l4 7 7-2-1 7 9 2-5 7 5 7-8 1 1 8-8-2-4 7-4-7-8 2 1-8-8-1 5-7-5-7 9-2-1-7 7 2zM22 10a12 12 0 1 0 .01 0M22 15l2 5 5 2-5 2-2 5-2-5-5-2 5-2z'
 ];
 function painted(id){
   const index=id-68,cell=index%20;
   return `<span class="itemArt painted treasures${Math.floor(index/20)}" style="background-position:${cell%5*25}% ${Math.floor(cell/5)*100/3}%" aria-hidden="true"></span>`
 }
 // The original square sheets are 1254 px. Some rows of hand-painted art
 // cross the nominal grid. A measured square keeps them whole at any UI scale.
 function atlasPosition(cell,n,crop){
   if(!crop)return `background-position:${cell%n*100/(n-1)}% ${Math.floor(cell/n)*100/(n-1)}%`;
   const [x,y,size]=crop,scale=1254/size*100,offset=100/(1254-size);
   return `background-size:${scale}% ${scale}%;background-position:${x*offset}% ${y*offset}%`
 }
 const iconCrops={
   1:[320,29,300],19:[957,31,281],
   40:[4,613,306],41:[322,613,306],42:[633,613,306],43:[942,613,306],
   44:[0,919,314],45:[313,919,314],46:[625,919,314],47:[940,919,314],
   56:[11,618,310],57:[307,621,310],58:[632,619,306],59:[946,620,306],
   60:[4,926,314],61:[310,926,314],62:[622,926,314],63:[939,926,314]
 };
 function gem(t,id){
   if(id===0)return Signature.bambooBlade();
   if(Companions.isNew(id))return Avatar24.emblem(id);
   if(validId(id)&&id>=68)return painted(id);
   if(jewels.includes(id))return VanBao.jewel(items[id][2]);
   if(validId(id)&&id<64)return `<span class="itemArt atlas${Math.floor(id/16)}" style="${atlasPosition(id%16,4,iconCrops[id])}" aria-hidden="true"></span>`;
   const type=items[id]?.[1]??t,path=pathsSVG[type]||[pathsSVG[3],pathsSVG[0]][type-6];
   return `<svg class="gearGem" viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>`
 }
 function desc(it){
   const id=items.indexOf(it),extra=s?.pack?.temper?.[id];
   const pet=it[1]===4?Clash.petChance(id)+'% đánh tiếp nếu địch còn sống, gây '+RealmGear.petRate(id)+'% công · ':'';
   const heal=it===items[28]?'Hồi thêm '+RealmGear.deer()+' máu/lượt địch · ':'';
   return pet+heal+GearGrades.weights(it).map((v,k)=>v?stats[k]+' +'+RealmGear.attribute(v,it):'').filter(Boolean).join(' · ')+
     (extra===undefined?'':' · Rèn tay thêm '+stats[extra]+' +1')+GemArts.benefit(id)
 }
 const haloLine=id=>id<0?'Tìm cơ duyên khi du ngoạn':(compatible(id)?'Đã khai mở · ':'Chỉ hưởng chỉ số · ')+arts[id][0]+(compatible(id)?'':id===4?' cần Người xuyên không':' cần tộc '+races[id]);
 function slots(){
   const p=init(),race=s.race??0;
   const square=j=>{
     const it=items[p.worn[j]],name=slotsList[j];
     const tip=name+' · '+(it?it[0]+' · '+tier[it[2]]+' · '+desc(it)+' · +'+calc(it,Stats.values())+' '+effects[it[5]]:'Ô trống')+(j===6?' · '+haloLine(aura()):'');
     return `<div class="socket s${j}">${btn('gearSlot:'+j,gem(category[j],p.worn[j])+'<i>'+(it?'✓':'+')+'</i>','','gearCell quality'+(it?it[2]:'Empty'),false,tip)}<span>${j===6?Glossary.mark('halo',name):j>=7?Glossary.mark('bond',groups[category[j]]):name}</span></div>`
   };
   const contracts=bondSlots.map(j=>slotsList[j]+'<br><b>'+(items[p.worn[j]]?.[0]||'Chưa kết khế')+'</b>').join('<br>');
   return `<section class="gearDeck">
     <div class="gearCaption"><h3>Trang bị</h3><span>${p.bag.length}/${items.length}</span>${btn('forge:0','Xưởng chế tác','store')}</div>
     <div class="paperDoll">${SkyArt.presence()}${Avatar24.draw(p.worn,race,items)}
       ${[0,1,2,3,4,5,7,8].map(square).join('')}</div>
     <div class="haloRow"><small>${aura()<0?'Tìm hào quang khi du ngoạn':haloLine(aura())}</small>${square(6)}<small>${contracts}</small></div>
   </section>`
 }
 const roles=['Tăng công khi giao đấu','Giành lượt đầu và né đòn','Tích lũy tu vi qua năm','Tăng tu vi khi bế quan','Tìm cơ duyên khi du ngoạn','Tăng thọ khi đột phá'];
 function biography(){
   const keys=['atk','good','coin','pill',...(s.campaign?['herb','ore']:['shard','mien','kha'])];
   const stash=keys.map(k=>[labels[k],s[k]]);
   if(wMode())stash.push(['Danh vọng',s.w.renown],['Bùa hộ mệnh',s.w.plus+'/3'],['Pháp khí Tứ Châu',s.w.gear<0?'Chưa có':relics[s.w.gear][0]]);
   if(seaMode())stash.push(['Hải ấn',seals()+'/4']);
   if(!wMode()&&s.order20?.rank)stash.push(['Tông môn',Orders.ownerName()],['Công trạng',s.order20.total],['Cống hiến',s.order20.credit]);
   const home=Free.active()?'Địa chí · '+Free.count()+'/16':wMode()?Guild.summary().split(' • ')[0]+' · '+s.w.guild.merit+' công trạng':seaMode()?isles[s.land][1]+' · Tình nghĩa '+s.sea.friends[s.land]:s.order20?.rank?Orders.ownerName():sects[s.sect];
   const books=Dao.active();
   return `<section class="bio17">
    <div class="bioHead17"><div><small>${Road.at()}　·　${s.age} / ${Stats.life()} tuổi</small>
    <h3>${Birth.originName(s)} · ${Glossary.mark('realm',Stage27.title())}</h3>
    <div>${s.gender?esc(s.gender)+' · ':''}Tộc ${races[s.race??0]} · ${paths[s.path][0]} · ${roots[s.root][0]} linh căn</div><div>${Admission.status()}</div></div>
    <div class="bioBooks17">${books.map(i=>Stock.bookArt(i)).join('')}<div><small>Công pháp</small><b>${books.map(i=>Dao.names[i]).join(' · ')||'Chưa học'}</b></div></div></div>
    ${attributeChart(Stats.values(),mods())}<div class="gearSection"><h3>Hành trang</h3><small>${esc(home)}</small></div>
    <div class="gearStash">${stash.map(([k,v])=>`<div><span>${Glossary.resource(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
    <div class="gearSection"><h3>Thiên phú</h3></div>
    <div class="talentsList">${s.talents.map(i=>'<div><b>'+talents[i][0]+'</b><small>'+talentText(i,talents[i][2],s)+'</small></div>').join('')}</div>
    ${BirthCatalog.current(s)?'<p class="dedication"><b>'+BirthCatalog.heritage(s.origin)[0]+'</b> · '+BirthCatalog.heritage(s.origin)[1]+'</p>':''}
    <p class="dedication">${origins[s.origin][1]} · ${origins[s.origin][2]}</p>
    <h3>Giao đấu tại ${Road.at()}</h3><p class="enemyLine"><b>Trang bị bản mệnh của đối thủ</b><br>${forecast({})}</p>
   </section>`
 }
 // Both silhouettes share an axis scale, rounded up to the next multiple of five.
 function attributeChart(v,m,details=true){
   const limit=Math.max(15,Math.ceil(Math.max(...v)/5)*5);
   const xy=(i,r)=>[150+Math.sin(Math.PI*i/3)*r,110-Math.cos(Math.PI*i/3)*r].map(x=>x.toFixed(2));
   const poly=values=>values.map((n,i)=>xy(i,78*n/limit).join(',')).join(' ');
   return `<div class="compass19 ${details?"full24":"brief24"}">${details?`<div class="radar19">
    <svg viewBox="0 0 300 220" role="group" aria-label="Chỉ số trước và sau khi mặc trang bị. Mỗi trục tối đa ${limit} điểm trên biểu đồ.">
    <g stroke="#c8b898" fill="none">${[1,2,3,4].map(n=>'<polygon points="'+poly(stats.map(()=>n*limit/4))+'"/>').join('')}
    ${stats.map((_,i)=>'<path d="M150,110L'+xy(i,78).join(',')+'"/>').join('')}</g>
    <polygon points="${poly(v)}" fill="#21846b40" stroke="#14664f" stroke-width="2.3" stroke-linejoin="round"/>
    <polygon points="${poly(v.map((x,i)=>x-m[i]))}" fill="#edb85b29" stroke="#af692e" stroke-width="1.7" stroke-dasharray="4 3"/>
    ${v.map((x,i)=>{const [a,b]=xy(i,78*x/limit),[c,d]=xy(i,96),anchor=i%3===0?'middle':i>3?'end':'start';return `<circle cx="${a}" cy="${b}" r="4" stroke="#fff8df" stroke-width="1.5" fill="#12634e"/>${Glossary.svgMark('stat'+i,c,d,stats[i],anchor)}`}).join('')}
    </svg>
    <div><span>Cơ bản</span><span>Đã trang bị</span></div></div>`:""}
    <div class="values19">${stats.map((name,i)=>`<div><div class="valueHead"><b>${name}</b>${Glossary.help('stat'+i,name)}<strong><button class="outfitTrace" data-do="traceStat:${i}" aria-label="Nguồn ${name} · ${v[i]}">${v[i]}</button></strong></div><small>${roles[i]}</small><span>${v[i]-m[i]-Orders.boost(i)} cơ bản${Orders.boost(i)?(Orders.boost(i)>0?' +':' −')+Math.abs(Orders.boost(i))+' môn phái':''}${m[i]?' <em>+'+m[i]+' trang bị</em>':''}</span></div>`).join('')}</div></div>`
 }
 function panel(){
   const v=Stats.values(),m=mods(),b=bonus(),n=Stage27.last()&&s.xp===Stage27.need()?0:Stage27.need(),cost=breakCost();
   const lock=!alive()||!!s.battle,block=Stage27.block(),main=s.dao.main,hasBook=Dao.owned().length>0;
   const next=block?(main<0?(hasBook?'Chọn một bí kíp để bắt đầu tu luyện.':'Vào tông môn, tích điểm đổi bí kíp hoặc tìm Đại cơ duyên.'):'Công pháp đã chạm giới hạn cảnh giới.'):
    !n?(ImmortalRoad.next()?'Tiên lộ · '+ImmortalRoad.next():'Đã đạt cảnh giới cao nhất.'):s.xp<n?'Cần thêm '+(n-s.xp)+' tu vi để đột phá.':s.hp<=cost?'Hồi sinh lực trước khi đột phá.':'Đã đủ tu vi để đột phá.';
   const action=block?btn(main<0&&!hasBook?'tab-guild':'dao',main<0?(hasBook?'Học công pháp':'Xem tông môn'):'Nâng phẩm','book','primary',lock):
    !n&&ImmortalRoad.next()?btn('lampOpen','Mở Tiên lộ','moon','primary',lock):n&&s.xp<n?btn('tab-train','Tu hành','mountain','primary',lock):n&&!Stage27.last()?btn('level',(Haven.active()?'Thăng Phúc địa':Stage27.thunder()?'Độ kiếp':'Đột phá')+(Stage27.major()?' · Hồi đầy máu':' · −'+cost+' máu'),'mountain','primary',lock||s.hp<=cost||!!s.w?.marks||!!s.sea?.marks):'';
   return `<div class="sectionHead"><h2>Nhân vật</h2><small>${icon('pin')} ${Road.at()} · ${Glossary.mark('age',s.age+' / '+Stats.life()+' tuổi')}</small></div>
    <div class="identity"><div><b>${Glossary.mark('realm',Stage27.title())} · ${paths[s.path][0]}</b><small>${s.gender?esc(s.gender)+' · ':''}${races[s.race??0]} tộc · ${roots[s.root][0]} linh căn${s.campaign?' · '+professions[s.job][0]:''} · ${main<0?'Chưa học công pháp':Dao.names[main]}</small></div>${btn('profile','Mô tả','person','bioBtn17')}</div>
    ${Chronicle.identity()}
    <div class="mobileMeters19">${meter('Sinh lực',s.hp,s.max,'hp')}${n?meter('Tu vi',s.xp,n):'<b>Viên mãn</b>'}</div>
    <div class="goal19"><span>${icon('next')}${next}</span>${action}</div>
    ${SkyLand.gallery(s.haven)}
    ${Vow.panel()}
    ${attributeChart(v,m,false)}
    <div class="row wrap gearControls">${Stage27.pointButton()}${btn('heal','Uống đan · +'+healing()+' máu','pill','',lock||!s.pill||s.hp>=s.max)}${btn('battleSettings','Tự động chiến đấu','atk')}${wMode()?btn('ledger','Gia phả & sổ đời','book'):''}${s.carry>=0?btn('echo','Tín vật','leaf'):''}${btn('files','Bản lưu','save')}</div>
    <div class="gearPassive">${icon('shard')}Trang bị · +${b.attack} công · +${b.defense} thủ · +${b.heal} máu/lượt địch</div>
`;
 }
 function recipe(i,preview=false,pattern=-1){
   if(!craftable(i)||!preview&&!init().plans.includes(planKey(i)))return null;
   const [,t,grade]=items[i],r=Math.min(grade,3);
   let coin=[15,42,92,168][r],ore=0,herb=0;
   if(s.campaign){
     if(t<2||t>=6)ore=[0,2,5,9][r];
     if(t===2||t===3)ore=herb=[0,1,3,5][r];
     if(t===4)herb=[0,3,7,11][r];
   }else coin+=r*16;
   if(has(71))coin=Math.ceil(coin*(BirthCatalog.trait(71) ? .7 : .8));coin=service(coin);
   const saving=pattern===1?Math.floor(coin/10):0;
   coin-=saving;
   if(Free.active()&&grade===0&&!ore&&!herb)ore=1;
   const parts=Mining.supply(i,grade);
   const missing=[[coin-s.coin,'linh thạch'],[ore-(s.ore||0),'quặng'],[herb-(s.herb||0),'sen']].filter(([n])=>n>0).map(x=>x.join(' ')).concat(parts.filter(x=>x.missing).map(x=>x.label+' hoặc khoáng loại '+x.kind)).join(', ');
   const reason=Stock.full()?'Túi đã đầy':missing?'Thiếu '+missing:'';
   const text=[coin+' linh thạch',ore?ore+' quặng':'',herb?herb+' sen':'',...parts.map(x=>x.n+' '+x.label)].filter(Boolean).join(' · ');
   return {coin,ore,herb,parts,lock:!!reason,text,reason,saving};
 }
 const elements=['Hỏa','Thủy','Mộc'];
 const legacyEnemies=[168,87,57];
 const bondEnemies={7:[168,56,57],8:[58,87,60]};
 const bondPower=[12,21,34,52];
 const fee=id=>id<0?0:Math.ceil([25,75,180,400][items[id][2]]*(has(68)?.5:1));
 function duels(b){
   const worn=init().worn,base=(s.land+s.level+(b.tag==='exercise'?(s.chron.drills||0):0))%3;
   const legacy=legacyEnemies[base],legacySlot=category.indexOf(items[legacy][1]);
   const empty=bondSlots.every(slot=>GearGrades.grade(worn[slot])<=0);
   return bondSlots.map(slot=>{
     const id=GearGrades.grade(worn[slot])>0?worn[slot]:-1,it=items[id],element=it?.[6]??-1;
     // The other contract must never change this slot’s matchup.
     const enemy=id>=0?(base+Number(slot===8))%3:empty&&slot===legacySlot?base:-1;
     const foeId=enemy<0?-1:empty?legacy:bondEnemies[slot][enemy],foe=items[foeId]?.[0];
     const edge=element<0||enemy<0||element===enemy?0:(element+2)%3===enemy?1:-1;
     return {slot,id,foeId,element,power:it?RealmGear.scale(bondPower[it[2]],it):0,enemy,edge,title:it?.[0],foe}
   })
 }
 function duel(b){
   const {slot,...match}=duels(b).find(v=>v.enemy>=0);
   return match
 }
 function forecast(b){
   const pairs=duels(b).filter(w=>w.enemy>=0);
   const heal=b.name?(6+3*(b.flow22?.level??Clash.foeStats(b).level))+' máu':'6 máu, thêm 3 mỗi bậc';
   const lines=pairs.map(w=>{
     const name=groups[category[w.slot]]+' '+w.foe+' ('+elements[w.enemy]+')';
     const action=['tăng 25% công','giảm 20% sát thương nhận','hồi '+heal][w.enemy];
     if(w.edge===1)return name+' bị ngươi phong ấn';
     return name+' '+action+(w.edge===-1?', khóa '+w.title:'')
   });
   
   return 'Địch · '+lines.join('. ')+'. Kích hoạt lần 1, 4, 7…'+(pairs.some(w=>w.edge===1)?' Ngươi được +20% sát thương.':'')

 }
 function charge(id){
   const cost=fee(id),xp=Math.min(Stage27.need()||0,cost),coin=service(cost-xp);
   return {xp,coin,label:[xp&&xp+' tu vi',coin&&coin+' linh thạch'].filter(Boolean).join(' và ')||'0 tu vi'}
 }
 function bondSkill(id){
   const it=items[id],e=it[6],n=RealmGear.scale(bondPower[it[2]],it);
   return elements[e]+(resonance(it,s.root)?' · Hợp linh căn +4 '+effects[it[5]]:'')+' · Khắc '+elements[(e+2)%3]+' · Lần ra tay 1, 4, 7… '+['gây thêm '+n+' sát thương','giảm 60% sát thương của đòn tới','hồi '+n+' máu'][e]
 }
 function effect(id){return '<div class="skillNote">'+(ability(id)?.join(' · ')||'Linh phẩm · Chỉ cộng chỉ số.')+'</div>'}
 let pendingBond=null;
 function bind(id,accept){
   const p=init(),slot=currentSlot;
   if(!bondSlots.includes(slot)||!p.bag.includes(id)||id!==chosen||items[id]?.[1]!==category[slot])return;
   const old=p.worn[slot],{xp:cost,coin,label}=charge(old),short=s.xp<cost||s.coin<coin,release=id===old;
   if(!accept){
     pendingBond={owner:s,slot,old,id,cost,coin};modal='bond';
     draw(slotsList[slot],`<div class="daoBox"><h3>${release?'Gỡ khế ước với ': 'Kết khế với '}${items[id][0]}</h3>
     <p>${old<0?'Ô này đang trống. Kết khế miễn phí.':(release?'Món này':items[old][0])+' sẽ trở về túi. Mất '+label+' để gỡ khế ước cũ.'}</p>
     ${effect(id)}<b class="${s.xp<cost?'loss':''}">Tu vi · ${s.xp} ${s.xp<cost?'· Còn thiếu '+(cost-s.xp):'→ '+(s.xp-cost)}</b>
     ${coin?`<p>Phần vượt trần tu vi đổi sang linh thạch theo tỷ lệ 5/3, làm tròn lên.</p><b class="${s.coin<coin?'loss':''}">Linh thạch · ${s.coin} ${s.coin<coin?'· Còn thiếu '+(coin-s.coin):'→ '+(s.coin-coin)}</b>`:''}
     <div class="spread">${btn('gearSlot:'+slot,'Hủy','back')}${btn('bondOK:'+id,release?'Xác nhận gỡ':'Xác nhận kết khế',short?'lock':'shard','primary',short)}</div></div>`);return
   }
   if(modal!=='bond'||short||pendingBond?.owner!==s||pendingBond.slot!==slot||pendingBond.old!==old||
     pendingBond.id!==id||pendingBond.cost!==cost||pendingBond.coin!==coin)return;
   pendingBond=null;s.xp-=cost;s.coin-=coin;p.worn[slot]=release?-1:id;
   const msg=(release?'Gỡ khế · ':'Kết khế · ')+items[id][0];
   log(msg,'Phí gỡ · '+label);dlg.close();save();render();notify(msg+' · Phí gỡ '+label)
 }

 let currentSlot=-1,chosen=-1;
 function draw(title,body){
   const y=dlg.open?dlg.querySelector('.lootGrid')?.scrollTop||0:0;
   const x=dlg.open?dlg.querySelector('.lootGrid')?.scrollLeft||0:0;
   const same=dlg.querySelector('.modalHead h2')?.textContent===title;
   dlg.innerHTML=`<div class="spread modalHead"><h2 id="gearHeading">${title}</h2>${ib('close','close','Đóng')}</div>`+body;
   if(dlg.getAttribute('aria-labelledby')!=='gearHeading'){
     dlg.setAttribute('aria-labelledby','gearHeading');
     dlg.addEventListener('close',()=>{if(!dlg.open)dlg.removeAttribute('aria-labelledby')},{once:true})
   }
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=0;
   const list=dlg.querySelector('.lootGrid');
   if(list&&same){list.scrollTop=y;list.scrollLeft=x}
   revealSelected(list)
 }
 // Keep the active item in view when the inventory switches between a strip and a column.
 function revealSelected(list){
   const tile=list?.querySelector('[aria-pressed=true]');
   if(tile&&tile.offsetParent){
     const a=tile.getBoundingClientRect(),box=list.getBoundingClientRect();
     if(a.left<box.left)list.scrollLeft+=a.left-box.left-3;
     if(a.right>box.right)list.scrollLeft+=a.right-box.right+3;
     if(a.top<box.top)list.scrollTop+=a.top-box.top-4;
     if(a.bottom>box.bottom)list.scrollTop+=a.bottom-box.bottom+4
   }
 }
 if(typeof window!=='undefined')window.addEventListener('resize',()=>{
   if(dlg.open)revealSelected(dlg.querySelector('.inventory15 .lootGrid'))
 });
 const wornLabel=slot=>'<span class="wornSlot">Đã trang bị · '+slotsList[slot]+'</span>';
 function tile(id,slot,make){
   const [name,t,r]=items[id];
   const equipped=!make&&slot>=0;
   const status=equipped?(t===2?wornLabel(slot):'✓ Đang dùng'):
     make&&recipe(id).lock?icon('lock')+' Thiếu vật tư':tier[r];
   return `<button class="lootTile quality${r}" data-do="inspect:${id}" ${make?'data-op="forgeItem:'+id+'"':''} ${equipped?'data-equipped':''} aria-pressed="${id===chosen}"><span class="gearIcon">${gem(t,id)}</span><b>${name}</b><small>${status}</small></button>`
 }
 const projection=(j,id,remove=false)=>OutfitPreview.compute(j,id,remove,calc,secondary);
 function compare(j,id,make=false,draft=null){
   const it=items[id],p=init(),on=p.worn[j]===id;
   const forecast=draft||projection(j,id,on);
   const {next,prev,after,from,to}=forecast;
   const projected=on?from:after,atk=calc(it,projected);
   const old=p.worn.find(n=>n>=0&&!next.includes(n)),lost=ability(old),gain=ability(id);
   const names=[...stats,'Công từ đồ','Thủ từ đồ','Hồi/lượt'];
   const powerDelta=atk-(items[old]?calc(items[old],from):0);
   const arrow=!on&&it[1]===0&&old!==undefined&&powerDelta?` <em class="${powerDelta>0?'up':'down'}">(${powerDelta>0?'+':''}${powerDelta})</em>`:'';
   const statRows=names.map((n,k)=>{
     const a=from[k],b=to[k],delta=b-a;
     return delta?`<div class="statDiff ${delta>0?'up':'down'}"><span>${k<6?Glossary.stat(k):n}</span><b>${a} → ${b}</b><strong>${delta>0?'+':''}${delta}</strong></div>`:''
   }).join('');
   const skill=gain?`<div class="ability skill39 ${on||prev>=0?'':'up'}">${Signature.badge(id)}<b>${on?'Đang dùng':prev>=0?'Giữ lại':'＋'} · ${gain[0]}</b><small>${gain[1]}</small></div>`:'';
   const loss=lost&&!on?`<div class="ability skill39 down">${Signature.badge(old)}<b>− Mất · <s>${lost[0]}</s></b><small>${lost[1]}</small></div>`:'';
   const dir=j>=7?(on?'Nếu gỡ khế ước':make?'Nếu chế tác và kết khế':'Nếu kết khế'):on?'Nếu tháo xuống':prev>=0?'Chuyển từ '+slotsList[prev]:make?'Nếu chế tác và trang bị':'Nếu trang bị';
   const contract=j<7?'':on?'Phí gỡ '+it[0]+' · '+charge(id).label+'.':
     (old===undefined?'Ô này đang trống. Kết khế miễn phí.':'Phí gỡ '+items[old][0]+' khi đổi món · '+charge(old).label+'.')+' Phí gỡ '+it[0]+' sau khi kết khế · '+charge(id).label+'.';
   const worn=!make&&it[1]===2&&prev>=0;
   return `<article class="details15">
     <div class="gearName identity39"><span class="gearIcon quality${it[2]}">${gem(it[1],id)}</span><div><small>${Glossary.gear(it[2])}${worn?'':' · '+slotsList[j]}</small><h3>${it[0]}</h3>${worn?wornLabel(prev):''}${jewels.includes(id)?VanBao.seal():''}</div>${Signature.card(id)}</div>
     <div class="itemPower"><b>+${atk} ${effects[it[5]]}${arrow}</b><span>${it[2]<3?'Chỉ số cố định':'Tăng theo đại cảnh giới · '+Glossary.stat(it[4])+(it[1]===0?' và '+Glossary.stat(secondary(id)):'')}</span></div>
     <p>${Glossary.equipment(desc(it))}</p>
     ${RealmGear.detail(it,it[1]!==5||compatible(ringId(id)))}
     <div class="compareTitle">${dir}${!on&&old!==undefined?' · Thay '+items[old][0]:''}</div>
     <div class="changeList">${statRows||'<small>Chỉ số giữ nguyên</small>'}</div>
     ${skill}${loss}
     ${make?WorkshopSupply.tree(id):Workshop.history(s.workshop?.book?.[id])}
     ${contract?'<small class="contractLine">'+contract+'</small>':''}
     ${draft?'':OutfitPreview.summary(forecast)}
   </article>`
 }
 function eggArt(ready=false){
   return `<svg class="eggArt" aria-hidden="true" viewBox="0 0 180 158" fill="none">
     <circle cx="90" cy="78" r="66" stroke="#f3ce884d" stroke-dasharray="38 6 3 6"/>
     <circle cx="90" cy="78" r="58" stroke="#f3ce882b"/>
     <path d="M30 100Q40 123 85 129Q38 132 26 114M150 100Q140 123 95 129Q142 132 154 114" fill="#669882" stroke="#cbba78"/>
     <ellipse cx="90" cy="132" rx="57" ry="12" fill="#041c1b"/>
     <ellipse cx="90" cy="127" rx="53" ry="8" stroke="#c7a670" stroke-width="3"/>
     <g class="eggShell"><path d="M90 24C66 24 49 73 50 91C51 139 129 139 130 91C131 73 114 24 90 24Z" fill="#337869" stroke="#edcd82" stroke-width="2.6"/>
     <path d="M90 26C120 25 130 79 128 96Q123 125 90 125C63 125 53 102 53 94C81 116 127 96 90 26" fill="#14483f"/>
     <path d="M61 75Q66 52 80 41" stroke="#c1f8d8" stroke-linecap="round" stroke-width="6"/>
     <g stroke="#ffdc91" stroke-width="2"><path d="M51 82Q68 80 90 58Q110 80 129 82M51 96Q69 93 90 111Q111 93 129 96M90 73L101 86 90 99 79 86Z"/>
     <path d="M90 79L95 86 90 93 85 86Z" fill="#fff0ba"/></g>
     ${ready?'<path d="M70 41l16 11-5 9 12 5-8 11" stroke="#fff2c0" stroke-width="3"/>':''}</g>
     <path d="M31 40l2 8 7 2-7 2-2 8-2-8-7-2 7-2zm109-15 2 9 8 2-8 2-2 9-2-9-8-2 8-2zm8 50 1 5 5 1-5 1-1 5-1-5-5-1 5-1z" fill="#ffe4a2"/>
   </svg>`
 }
 // Gear and eggs use disjoint catalogue IDs, stable even when the inventory is sorted.
 function forgeNews(){
   const p=s.pack;
   if(!p||!s.storage)return [];
   const seen=new Set(p.forgeSeen);
   const fresh=[];
   for(const e of p.eggs||[])if(e.since===null&&!seen.has(e.id))fresh.push(e.id);
   for(const key of p.plans||[]){
     const id=planItem(key);
     if(craftable(id)&&!seen.has(id)&&!p.bag.includes(id)&&!p.reserve?.includes(id)&&!recipe(id,true).lock)fresh.push(id)
   }
   return fresh
 }
 function inspectForge(id){
   if(forgeNews().includes(id)){
     (s.pack.forgeSeen??=[]).push(id);
     save()
   }
   forge(items[id][1],id);
   dlg.querySelector('[data-do="inspect:'+id+'"]')?.focus({preventScroll:true})
 }
 function forgeTabs(p,t){
   return '<div class="bTabs forgeTabs">'+groups.map((g,k)=>!g?'':'<button class="bPick" data-do="forge:'+k+'" data-op="forgeGroup:'+k+'" aria-pressed="'+(k===t)+'">'+g+' · '+(k===4?p.eggs.length:p.plans.filter(key=>items[planItem(key)]?.[1]===k).length)+'</button>').join('')+btn('artisan','Luyện đan và vẽ phù','','pill')+'</div>'
 }
 function nursery(p){
   const e=p.eggs.find(a=>a.id===chosen),ready=e&&eggReady(e);
   const title=e?items[e.id][0]:'Ổ ấp còn trống';
   const hint=!e?'Mua trứng ở Phường thị hoặc tìm khi du ngoạn.':
     !ready?(e.since===null?'Ấp tự nhiên miễn phí. ':'Trứng nở khi ngươi '+due(e)+' tuổi. ')+
       (e.bond!==undefined?'Đã chăm ổ · Thân thiết khi nở +'+e.bond:Stock.full()?'Dọn một ô trước khi tự ấp.':'Tự tay ấp để tăng thân thiết · 1 sen hoặc 20 linh thạch. Thời gian ấp tính theo tuổi, không đổi.'):
     Stock.full()?'Túi đầy. Hãy dọn một ô rồi quay lại nhận linh thú.':'Linh thú đã phá vỏ. Nhận vào túi rồi trang bị để cùng chiến đấu.';
   const pick=p.eggs.map(a=>'<button class="eggPick" data-do="inspect:'+a.id+'" data-op="forgeItem:'+a.id+'" aria-pressed="'+(a.id===chosen)+'"><b>'+items[a.id][0]+'</b><small>'+eggState(a)+'</small></button>').join('');
   const action=!e?btn('shopEggs','Tìm trứng ở chợ','store','primary'):ready?btn('eggClaim:'+e.id,'Nhận linh thú','bag','primary',Stock.full()):
     (e.bond!==undefined?'':btn('eggTend:'+e.id,'Tự tay ấp','leaf','primary',Stock.full()))+
     (e.since===null?btn('eggStart:'+e.id,'Ấp tự nhiên · '+eggYears(e.id)+' năm'):btn('close','Quay lại tu luyện','back'));
   draw('Xưởng chế tác & ấp trứng','<section class="inventory15 nursery">'+forgeTabs(p,4)+
     (pick?'<div class="eggList" aria-label="Trứng linh thú">'+pick+'</div>':'')+
     '<div class="eggNest">'+(ready?'<span class="hatchedPet">'+gem(4,e.id)+'</span>':eggArt())+
     '<div class="eggCopy"><small>'+(e?eggState(e):'Linh thú')+'</small><h3>'+title+'</h3><p>'+hint+'</p>'+
     '<div class="eggActions">'+action+(e?btn('shopEggs','Mua thêm trứng','store'):'')+'</div>'+
     (e?'<p class="eggTraits">'+tier[items[e.id][2]]+' · '+desc(items[e.id])+'</p>':'')+'</div></div>'+
     '<footer>'+btn('gearSlot:5','Linh thú trong túi','bag')+'</footer></section>')
 }
 function catalogue(title,ids,j,message,money,make=false){
   const p=init(),id=chosen,on=p.worn[j]===id,other=p.worn.indexOf(id);
   const draft=!make&&ids.length?projection(j,id,on):null;
   const tabs=make?forgeTabs(p,category[j]):'';
   const list=ids.map(n=>tile(n,p.worn.indexOf(n),make)).join('');
   let action='',note='';
   if(ids.length&&make){
     const r=recipe(id);
     note=`<div class="recipeCost">Cần ${r.text}${r.reason?'<b>'+r.reason+'</b>':''}${r.parts.length?'<small>Đào khoáng hoặc mua tại Quầy khoáng. Kỳ trân chỉ qua mạch sâu hoặc đấu giá.</small>':''}</div>`;
     action=btn('gearMake:'+id,'Chế tác',r.lock?'lock':'',j===0?'':'primary',r.lock);
     if(j===0)action+=btn('gearSmith:'+id,'Tự tay rèn','','primary',Stock.full())
   }else if(ids.length){
     action=j>=7?btn('bind:'+id,on?'Gỡ khế ước':'Ràng buộc bản mệnh','shard','primary'):on?btn('gearOff:'+j,'Tháo xuống','','primary'):btn('gearOn:'+id,other>=0?'Chuyển sang '+slotsList[j]:'Trang bị','','primary')
   }
   draw(title,`<section class="inventory15">${tabs}<div class="gearFunds" role="status"><span>${message}</span><span>${money}</span></div>
     ${ids.length?`<div class="columns15"><div class="lootGrid" aria-label="Danh sách vật phẩm">${list}</div><section class="right15">${compare(j,id,make,draft)}</section></div>`:emptyPlans(p.plans.some(key=>items[planItem(key)]?.[1]===category[j]),category[j])}
     ${draft?OutfitPreview.summary(draft):''}
     <footer>${make?btn('gearSlot:'+j,'Túi đồ','bag'):btn('close','Quay lại','back')}${!make&&j===5?btn('petCare:'+id,'Chăm sóc','','careOpen'):''}${note}${action}</footer></section>`)
 }
 const hereHint=()=>s.origin===48?Dao.haloGoal+' Hoặc du ngoạn để tìm vòng của bốn tộc.':'Tìm hào quang của bốn tộc khi du ngoạn.';
 function spare(j,p=s.pack){
   if(!p||p.worn[j]!==-1)return;
   return p.bag.find(n=>items[n][1]===category[j]&&!p.worn.includes(n))
 }
 function open(j,id){
   const p=init(),type=category[j],equipped=p.worn[j],owned=p.bag.filter(n=>items[n][1]===type);
   currentSlot=j;modal='gear';
   chosen=owned.includes(id)?id:equipped>=0?equipped:spare(j,p)??owned[0]??-1;
   const title='Túi đồ · '+slotsList[j];
   if(!owned.length){
     draw(title,`<div class="emptyBag">${gem(type)}<h3>Chưa có ${type===2?'phụ kiện':slotsList[j].toLowerCase()}</h3><p>${type===5?hereHint():type===4?(p.eggs.length?'Ngươi có '+p.eggs.length+' trứng trong ổ ấp.':'Mua trứng ở Phường thị rồi ấp tại xưởng.'):'Du ngoạn hoặc đến Xưởng chế tác để làm món đầu tiên.'}</p>${type===5?'':btn('forge:'+type,type===4?'Đến ổ ấp':'Đến xưởng','store')}</div>`);return
   }
   catalogue(title,owned,j,owned.length+' món phù hợp','Đang dùng · '+(items[equipped]?.[0]||'Ô trống'))
 }
 const groups=['Vũ khí','Giáp','Phụ kiện','Cổ vật','Linh thú',null,'Pháp bảo','Pháp khí'];
 // Keep the original equipment, service and Tứ Châu relic keys stable in saves.
 const planKey=id=>id>=88?id+112:id;
 function planItem(key){
   if(!Number.isInteger(key))return -1;
   if(key>=0&&key<88)return key;
   return key>=200&&key<300?key-112:-1
 }
 const services=[
   ['Luyện linh đan',4,0,'Dùng sen luyện đan'],
   ['Rèn binh khí',0,1,'Tăng 5 công lực'],
   ['Gia cố pháp y',1,1,'Tăng sinh lực tối đa'],
   ['Nghiên cứu cổ thư',3,1,'Tăng 3 ngộ tính'],
   ['Chế bùa hộ mệnh',6,1,'Giảm 50% sát thương trong một lượt']
 ];
 function validPlan(key,campaign){
   return Number.isInteger(key)&&(craftable(planItem(key))||sane(key-101,3)||[1,2].includes(campaign)&&key===100||
     campaign===2&&(key===104||sane(key-110,relics.length)))
 }
 function plans(){
   return [...items.map((_,id)=>planKey(id)),100,101,102,103,104,...relics.map((_,i)=>110+i)].filter(key=>validPlan(key,s.campaign))
 }
 function plan(key){
   const id=planItem(key),item=items[id];
   if(isPet(id))return {name:eggName(id),type:4,grade:items[id][2],detail:'Trứng linh thú · Ấp '+eggYears(id)+' năm',cost:''};
   const relic=relics[key-110];
   const [name,type,grade,detail]=item||services[key-100]||[relic[0],7,1+Math.floor((key-110)/2),relic[1]];
   return {name:'Bản vẽ · '+name,type,grade,detail:(item?groups[type]+' · '+tier[grade]+' · '+desc(item):detail)+' · '+(item?'Xưởng chế tác':key<110?'Chợ → Chế tác':'Chợ → Pháp khí'),cost:item?recipe(id,true).text:''}
 }
 function learn(key){
   const p=init();
   const id=planItem(key);
   if(isPet(id))return giveEgg(id);
   if(!validPlan(key,s.campaign)||p.plans.includes(key))return '';
   p.plans.push(key);return 'Đã học '+plan(key).name
 }
 function findPlan(){
   const p=init(),pool=[...plans(),...petIds.filter(i=>commonPet(i)&&!hasPet(i,p))].filter(key=>{
     const id=planItem(key),relic=key-110;
     return !p.plans.includes(key)&&!p.bag.includes(id)&&!p.reserve?.includes(id)&&!(sane(relic,relics.length)&&s.w.inv.includes(relic))
   });
   return pool.length?learn(pick(pool)):''
 }
 function emptyPlans(owned=false,type){
   return '<div class="planHint"><p>'+(owned?'Đã có mọi món trong các bản vẽ của nhóm này.':'Chưa học bản vẽ cho nhóm này.')+' Mua bản vẽ ở chợ, tìm khi du ngoạn hoặc đổi tại Tông môn → Thông tin. Mỗi bản vẽ dùng được suốt kiếp.</p>'+btn('shopPlans'+(type===undefined?'':':'+type),'Tìm bản vẽ ở chợ','store')+'</div>'
 }
 function preview(id){
   const t=items[id][1],worn=init().worn,j=worn.indexOf(id);
   return compare(j>=0?j:t===2&&worn[2]>=0&&worn[3]<0?3:category.indexOf(t),id)
 }
 function forge(t,id,message=''){
   modal='forge';currentSlot=category.indexOf(t);
   const p=init();
   if(t===4){
     chosen=p.eggs.find(e=>e.id===id)?.id??p.eggs.find(eggReady)?.id??p.eggs[0]?.id??-1;
     nursery(p);return
   }
   const ids=p.plans.map(planItem).filter(n=>items[n]?.[1]===t&&!p.bag.includes(n)&&!p.reserve.includes(n)&&s.workshop?.pawn?.id!==n);
   chosen=ids.includes(id)?id:ids[0]??-1;
   const money=s.coin+' linh thạch'+(s.campaign?' · '+s.ore+' quặng · '+s.herb+' sen':'');
   catalogue('Xưởng chế tác & ấp trứng',ids,currentSlot,message||'Vật tư',money,true)
 }

 function makeGear(i,pattern=-1){
   const p=init(),r=recipe(i,false,pattern);
   if(!r||r.lock||p.bag.includes(i)||p.reserve.includes(i)||s.workshop?.pawn?.id===i)return;
   if(!Mining.spend(r.parts))return;
   s.coin-=r.coin;if(r.ore)s.ore-=r.ore;if(r.herb)s.herb-=r.herb;p.bag.push(i);
   let result='';
   if(pattern===0||pattern===2){
     const stat=pattern===0?items[i][4]:secondary(i);
     (p.temper??={})[i]=stat;
     result=' · '+stats[stat]+' +1 khi trang bị'
   }else if(r.saving)result=' · Bớt '+r.saving+' linh thạch';
   const name=items[i][0];
   Workshop.sign(i);
   const receipt={t:'Nhận '+name,body:'Đã dùng '+r.text+result+'.'};
   log(receipt.t,receipt.body);
   return receipt
 }
 function blueprint(i,pattern=-1){
   const [name,type]=items[i];
   const quote=()=>{
     const p=init();
     if(!p.bag.includes(i)&&!p.reserve.includes(i)&&s.workshop?.pawn?.id!==i)return recipe(i,false,pattern)
   };
   return Blueprint.open({name,grade:items[i][2],art:'<span class="gearIcon">'+gem(type,i)+'</span>',quenched:pattern>=0,quote,
     finish:()=>makeGear(i,pattern),back:result=>{
       if(pattern>=0&&init().bag.includes(i))open(0,i);
       else forge(type,i,result?.t)
     }})
 }
 function go(id,i){
   if(Workshop.go(id,i)||PetCare.go(id,i,chosen,draw)||Handcraft.go(id,i)||Blueprint.go(id,i))return true;
   if(id==='gearShow'){
     if(dlg.open&&chosen===i)Signature.replay(dlg.querySelector('.show39'));
     return true
   }
   if(!['bind','bondOK','gearSlot','gearOff','gearOn','gearMake','gearSmith','inspect','forge','eggStart','eggClaim','eggTend','openEgg'].includes(id))return false;
   if(mode!=='play'||!alive()||s.battle)return true;
   if(['eggStart','eggClaim','eggTend'].includes(id)){eggTurn(id,i);return true}
   if(id==='openEgg'){if(isPet(i))inspectForge(i);return true}
   if(id==='gearSlot'){if(Number.isInteger(i)&&i>=0&&i<category.length)open(i);return true}
   if(id==='forge'){if(Number.isInteger(i)&&groups[i])forge(i);return true}
   if(id==='bind'||id==='bondOK'){
     if(dlg.open&&modal===(id==='bind'?'gear':'bond'))bind(i,id==='bondOK');
     return true
   }
   if(!dlg.open||!['gear','forge'].includes(modal)||currentSlot<0)return true;
   const p=init(),j=currentSlot;
   if(id==='gearSmith'){
     if(modal==='forge'&&j===0&&i===chosen&&recipe(i)&&!Stock.full()){
       const [name,,grade,,main]=items[i];
       Handcraft.begin({id:i,name,grade,draw,art:gem(0,i),labels:[stats[main],stats[secondary(i)]],
         recipe:pattern=>recipe(i,false,pattern),finish:pattern=>blueprint(i,pattern)})
     }
     return true
   }
   if(id==='inspect'){
     if(validId(i)&&items[i][1]===category[j])modal==='forge'?inspectForge(i):open(j,i);
     return true
   }
   if(j>=7&&id!=='gearMake')return true;
   if((id==='gearMake')!==(modal==='forge'))return true;
   if(id==='gearOff'){
     if(j!==i||p.worn[j]<0||p.worn[j]!==chosen)return true;
     const title=items[p.worn[j]][0];p.worn[j]=-1;
     log('Tháo '+title,slotsList[j]+' đã trống.');dlg.close();save();render();notify('Đã tháo '+title);return true
   }
   if(!validId(i)||i!==chosen||items[i][1]!==category[j])return true;
   const name=items[i][0];
   if(id==='gearMake'){blueprint(i);return true}
   if(!p.bag.includes(i)||p.worn[j]===i)return true;
   if(j===5&&PetSchool.busy(i)){notify('Linh thú đang học hoặc giữ hạt giống. Mở Nuôi thú để gọi về.');return true}
   const prior=p.worn.indexOf(i);if(prior>=0)p.worn[prior]=-1;
   p.worn[j]=i;
   const report=desc(items[i])+(j===6?' · '+haloLine(aura()):'');
   log('Trang bị '+name,report);dlg.close();save();render();notify(name+' · '+report);return true;
 }
 // Store the notification with the item. The presentation never grants or equips it.
 function showHalo(){
   const id=s?.pack?.pendingHalos?.[0];
   if(mode!=='play'||id==null||s.battle||s.victory18||s.outcome16?.roll212||document.querySelector('dialog[open],.fortune'))return;
   const owner=s,ring=ringId(id),item=items[id],held=s.pack.reserve.includes(id);
   const [skill,effect]=arts[ring],fits=compatible(ring);
   const box=document.createElement('dialog');
   box.id='haloAward';
   box.setAttribute('aria-labelledby','haloTitle');
   box.style.setProperty('--light',['#78ebc3','#d6a1ff','#ff966f','#89d9ff','#ffda78'][ring]);
   box.innerHTML=`<div class="haloSeal" aria-hidden="true">${gem(5,id)}</div>
    <div class="haloCaption">Đã nhận hào quang · ${Glossary.gear(item[2])}</div>
    <h2 id="haloTitle">${item[0]}</h2>
    <p class="haloStats">${Glossary.equipment(desc(item))}</p>
    <section><b>${skill}</b><p>${fits?'Khi trang bị, cứ mỗi 3 lượt ra tay của ngươi sẽ kích hoạt.':'Chỉ tộc '+races[ring]+' kích hoạt được kỹ năng này. Ngươi vẫn nhận chỉ số khi trang bị.'}</p><p>${effect}</p></section>
    <p class="haloPlace">${held?'Túi đầy. Vòng đang được giữ hộ. Hãy dọn chỗ rồi nhận trong Túi đồ.':'Đã cất vào Túi đồ. Để đeo vòng, mở Nhân vật → Vòng hào quang.'}</p>
    <button type="button" autofocus>Xác nhận</button>`;
   function dismiss(){
     if(!box.open)return;
     box.close();box.remove();
     if(owner!==s)return;
     s.pack.pendingHalos.shift();
     if(!s.pack.pendingHalos.length)delete s.pack.pendingHalos;
     save();showHalo()
   }
   box.oncancel=e=>{e.preventDefault();dismiss()};
   box.querySelector('button[autofocus]').onclick=dismiss;
   document.body.append(box);box.showModal();chime(1)
 }
 document.addEventListener('close',showHalo,true);
 const petName=()=>items[init().worn[5]]?.[0]||'Chưa có linh thú đồng hành';return {rootChanges,recipe,forge,projection,validSmith,biography,items,jewels,gem,atlasPosition,tier,desc,open,spare,category,slotsList,weaponRound,compatible,ringId,duels,duel,forecast,petName,panel,slots,go,init,mods,bonus,aura,loot,valid,showHalo,groups,ability,preview,plans,planKey,planItem,plan,learn,findPlan,emptyPlans,validPlan,craftable,isPet,commonPet,petIds,hasPet,giveEgg,eggName,eggYears,eggReady,eggState,eggArt,forgeNews};
})();

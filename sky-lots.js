'use strict';
// Keep the original scene and gear keys. The separate range belongs to Stock.
const SkyLots=(()=>{
 const scenes=15,pills=1000,crystals=2000;
 const mineral=id=>sane(id-crystals,50)&&id%5===4;
 const scene=id=>sane(id,scenes);
 const pill=id=>id>=pills&&id<crystals;
 const pet=id=>Gear.isPet(id-scenes);
 const eligible=id=>Number.isInteger(id)&&(mineral(id)||scene(id)||(
   pill(id)?Stock.rareIds.includes(id-pills):Gear.items[id-scenes]?.[2]>=3));
 const drug=id=>Stock.reward(id-pills);
 const name=id=>mineral(id)?Mining.title(id-crystals):scene(id)?SkyLand.names[id]:pill(id)?drug(id).name:pet(id)?Gear.eggName(id-scenes):Gear.items[id-scenes][0];
 const owner=id=>SkyRace.holdings().find(row=>row.id===id)?.npc;
 function held(id){
   if(mineral(id))return Mining.count(id-crystals)>=Mining.capacity;
   if(scene(id))return !!s.haven.sky?.owned.includes(id)||owner(id)!==undefined;
   if(pill(id))return !!s.storage.count[id-pills];
   return pet(id)?Gear.hasPet(id-scenes):s.workshop?.pawn?.id===id-scenes||s.pack.bag.includes(id-scenes)||s.pack.reserve?.includes(id-scenes)
 }
 function crowd(id){
   if(mineral(id))return held(id);
   if(scene(id)||pet(id))return false;
   return pill(id)?!!drug(id).lock:Stock.full()
 }
 function deliver(id,paid=false){
   if(mineral(id))return Mining.grant(id-crystals);
   if(scene(id))return SkyRace.award(id);
   // A paid duel reserved its slot at confirmation. Never reassign that prize on victory.
   if(held(id))return paid;
   if(!paid&&crowd(id))return false;
   if(pill(id))drug(id).add();
   else if(pet(id))return !!Gear.giveEgg(id-scenes);
   else s.pack.bag.push(id-scenes);
   return true
 }
 function grant(id,npc){
   if(!scene(id))return;
   const claims=SkyRace.init().lords,claim=claims.find(row=>row.id===id);
   if(claim)claim.npc=npc;
   else if(!s.haven.sky?.owned.includes(id))claims.push({id,npc})
 }
 // Draw from the entire high-grade catalogue. Freeze the list on first entry.
 function draw(round,closed){
   const used=new Set(closed.map(row=>row.id));
   const seed=(((s.fairSeed||0)>>>0)+round*17);
   function choose(pool,count){
     const ids=pool.filter(id=>!used.has(id)&&!held(id));
     const start=seed%ids.length||0;
     return ids.slice(start).concat(ids.slice(0,start)).slice(0,count)
   }
   const gear=Gear.items.map((_,i)=>i+scenes).filter(eligible);
   const gems=Free.active()?choose(Array.from({length:10},(_,i)=>crystals+i*5+4),1):[];
   return [...choose(SkyLand.names.map((_,i)=>i),2),...choose(gear,4),...choose(Stock.rareIds.map(i=>i+pills),1),...gems]
 }
 const delivery=id=>mineral(id)?'Túi đồ → Kho khoáng':scene(id)?'Kho Thiên cảnh':pill(id)?'Túi đồ → Đan dược':pet(id)?'Túi đồ → Linh thú để ấp':'Túi đồ để trang bị';
 function prices(id,x){
   if(mineral(id))return {opening:32,step:4,jade:false};
   if(x.legacy===id)return {opening:scene(id)?90+10*id:150,step:scene(id)?15+5*Math.floor(id/5):15,jade:false};
   const base=scene(id)?450+25*id:pill(id)?drug(id).price:Stock.gearCost(id-scenes);
   const jade=x.premium&&(pill(id)?base>=1500:!scene(id)&&Gear.items[id-scenes][2]===4);
   // An ongoing auction started before the rate change keeps its called price.
   const rate=x.bids&&x.lot===id&&!x.rate?1000:Ferry.rate;
   const opening=jade?Math.ceil(base*4/rate):4*base;
   return {opening,step:Math.ceil(opening/10),jade}
 }
 function describe(id){
   if(mineral(id))return {art:Mining.gem(id-crystals),type:'Nguyên liệu chế tác · Hiếm',info:'Mạch sâu ở '+Domains.name(Math.floor((id-crystals)/5))+' · Dùng chế tác trang bị Thiên phẩm trở lên',skill:''};
   if(scene(id))return {art:SkyArt.seal(id),type:'Thiên cảnh',info:'An vị trong Phúc địa · +1 '+SkyLand.goods[id%4].toLowerCase()+'/năm trong giới. '+(SkyLand.extras[id]||''),skill:SkyPowers.skills[id].join(' · ')};
   if(pill(id))return {art:Stock.wareArt(id-pills),type:'Đan dược quý',info:drug(id).detail,skill:''};
   const key=id-scenes,item=Gear.items[key],ability=Gear.ability(key);
   const use=pet(id)?'Ấp '+Gear.eggYears(key)+' năm rồi cho đồng hành':'Trang bị';
   return {art:'<span class="gearIcon quality'+item[2]+'">'+Gear.gem(item[1],key)+'</span>',
     type:Gear.groups[item[1]]+' · '+Gear.tier[item[2]],info:use+' · '+Gear.desc(item),skill:ability?.join(' · ')||'',unlocks:RealmGear.skillLines(item).concat(RealmGear.gradeLines(item))}
 }
 function view(id,x){
   return {id,name:name(id),delivery:delivery(id),...prices(id,x),...describe(id)}
 }
 const money=(n,jade=false)=>n.toLocaleString('vi-VN')+(jade?' Thiên ngọc':' linh thạch');
 const balance=jade=>jade?Ferry.balance():s.coin;
 function pay(n,jade){
   if(jade)s.ferry.jade-=n;
   else s.coin-=n
 }
 return {eligible,mineral,owner,held,crowd,draw,deliver,grant,view,delivery,name,prices,money,balance,pay}
})();

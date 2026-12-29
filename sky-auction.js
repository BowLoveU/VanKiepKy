'use strict';
const SkyAuction=(()=>{
 const period=100,sceneCount=15,maxCounters=5,duelPrize=-3;
 let owner;
 const round=age=>Math.floor(age/period);
 // Scene IDs 0–14 keep their old prices and save format. The other IDs encode Gear catalogue keys.
 const stock=[[5,11,42,47,43],[20,26,21,27,50],[54,61,62],[32,33,51]];
 const gearId=id=>id-sceneCount;
 const treasure=id=>id>=sceneCount;
 const opening=id=>treasure(id)?150:90+10*id;
 const name=id=>!treasure(id)?SkyLand.names[id]:Gear.isPet(gearId(id))?Gear.eggName(gearId(id)):Gear.items[gearId(id)][0];
 function owned(id){
   const key=gearId(id);
   return Gear.isPet(key)?Gear.hasPet(key):s.pack.bag.includes(key)||s.pack.reserve?.includes(key)
 }
 const crowded=id=>treasure(id)&&!Gear.isPet(gearId(id))&&Stock.full();
 function offers(run,n){
   return stock.map((pool,i)=>sceneCount+pool[((run.fairSeed>>>0)+n+i)%pool.length])
 }
 const step=id=>treasure(id)?15:15+5*Math.floor(id/5);
 const inactive=x=>x.lot===-1&&x.seller===-1&&x.bids===0;
 const fresh=()=>({round:round(s.age),lot:-1,seller:-1,bids:0,passed:[],won:-1});
 const current=()=>s.haven?.auction?.round===round(s.age)?s.haven.auction:null;
 const money=n=>n.toLocaleString('vi-VN')+' linh thạch';
 const available=()=>mode==='play'&&alive()&&!s.battle&&Haven.grade()>=3&&round(s.age)>0&&
   !Road.compulsory()&&!s.outcome16&&!s.victory18&&!s.wander?.scene24&&!s.thunder27;

 function valid(r){
   const x=r.haven?.auction;
   if(x===undefined)return true;
   if(!x||Haven.grade(r.level,r.phase27??0)<3||!sane(x.round,round(r.age)+1)||!x.round||
     (x.roster!==undefined&&(!sane(x.roster,SkyRace.names.length+1)||x.roster<5))||
     !Array.isArray(x.passed)||x.passed.length>sceneCount+stock.length||new Set(x.passed).size!==x.passed.length||
     !x.passed.every(id=>sane(id,sceneCount)||offers(r,x.round).includes(id)))return false;
   if(x.replies!==undefined&&!validReplies(x,r))return false;
   if(x.lost!==undefined)return inactive(x)&&x.won===-1&&!x.passed.includes(x.lost)&&
     (sane(x.lost,sceneCount)||offers(r,x.round).includes(x.lost))&&sane(x.thief,SkyRace.names.length);
   if(treasure(x.won))return inactive(x)&&offers(r,x.round).includes(x.won)&&!x.passed.includes(x.won);
   if(x.won!==-1)return sane(x.won,sceneCount)&&inactive(x)&&!x.passed.includes(x.won)&&
     !!r.haven.sky?.owned?.includes(x.won);
   if(inactive(x))return true;
   if(!sane(x.bids,maxCounters+1)||x.passed.includes(x.lot))return false;
   return treasure(x.lot)?x.seller===-1&&offers(r,x.round).includes(x.lot):
     sane(x.lot,sceneCount)&&sane(x.seller,SkyRace.names.length)
 }
 function reset(x){
   delete x.replies;
   Object.assign(x,{lot:-1,seller:-1,bids:0})
 }
 function validReplies(x,r){
   if(!Array.isArray(x.replies)||!sane(x.bids,maxCounters+1)||!x.bids||x.replies.length>x.bids||
     !(sane(x.lot,sceneCount)||offers(r,x.round).includes(x.lot)))return false;
   const order=counters(x,r);
   return order.length>=x.bids&&x.replies.every((reply,i)=>reply&&sane(reply.bid,x.bids+1)&&
     reply.bid>(x.replies[i-1]?.bid??0)&&['persuade','bribe','mock'].includes(reply.action))
 }
 function validDuel(r,b){
   const x=r.haven?.auction;
   if(!x||x.round!==round(r.age)||!valid(r))return false;
   if(b!==r.battle)return b.hp>0?x.lost!==undefined&&x.thief===b.rival:x.won>=0;
   if(!b.hp||!x.replies)return false;
   const order=counters(x,r);
   return order.length===x.bids&&challenger(x,order)===b.rival
 }
 function listings(x){
   const n=x?.round??round(s.age);
   const scenes=SkyRace.holdings().slice().sort((a,b)=>a.id-b.id);
   const start=scenes.length?(n-1)%scenes.length:0;
   const featured=scenes.slice(start).concat(scenes.slice(0,start)).slice(0,2);
   const goods=offers(s,n).filter(id=>!owned(id)).map(id=>({id,npc:-1}));
   return featured.concat(goods).filter(({id})=>!x?.passed.includes(id))
 }
 const held=x=>treasure(x.lot)?!owned(x.lot):SkyRace.holdings().some(({id,npc})=>x.lot===id&&x.seller===npc);
 function hint(){
   if(Haven.grade()<3)return 'Mở ở Phúc địa cấp 3';
   const age=round(s.age)*period;
   if(!age)return 'Phiên đầu mở lúc 100 tuổi';
   const x=current();
   if(x?.won>=0||x?.lost!==undefined)return age===1900?'Đã mua ở phiên cuối':'Phiên mới lúc '+(age+period)+' tuổi';
   if(x?.lot>=0&&held(x))return 'Tiếp tục trả giá · '+name(x.lot);
   return listings(x).length?'Phiên '+age+' tuổi đang mở':'Không còn lô trong phiên'
 }

 // The seller never competes. Independent, fixed limits keep a reload from changing the bidders.
 function counters(x,run=s){
   const seed=((run.fairSeed||0)+97*x.round+41*x.lot+13*x.seller)>>>0;
   // Pre-expansion saves keep the five original bidders in the original order.
   const roster=x.roster??5;
   const buyers=Array.from({length:roster},(_,index)=>{
     const npc=x.roster?(seed+index)%roster:index;
     return {npc,limit:2+((seed+11*npc)%4)}
   })
     .filter(({npc})=>npc!==x.seller);
   let last=x.seller;
   const replies=[],retired=new Set();
   // Each withdrawal also removes one future bid from the floor, never a price already called.
   for(let i=0;i<maxCounters-retired.size;i++){
     const buyer=buyers.find(({npc,limit})=>npc!==last&&!retired.has(npc)&&limit>=i+1);
     if(!buyer)break;
     last=buyer.npc;
     replies.push(last);
     if(x.replies?.some(reply=>reply?.bid===i+1))retired.add(last)
   }
   return replies
 }
 const quote=x=>opening(x.lot)+x.bids*2*step(x.lot);
 function challenger(x,order){
   const insult=x.replies?.find(reply=>reply.action==='mock');
   return insult?order[insult.bid-1]:undefined
 }
 function delivery(id){
   if(!treasure(id))return 'Kho Thiên cảnh';
   return Gear.isPet(gearId(id))?'Túi đồ → Linh thú để ấp':'Túi đồ để trang bị'
 }
 function entry(){
   return btn('skyBidOpen','Sàn đấu giá · Thương Hội Vạn Bảo<small>'+esc(hint())+'</small>','store','skyMarket',Haven.grade()<3||s.age<100)
 }
 function view(id,npc){
   const key=gearId(id),item=treasure(id)?Gear.items[key]:null;
   return {id,name:name(id),art:item?'<span class="gearIcon quality3">'+Gear.gem(item[1],key)+'</span>':SkyArt.seal(id),
     type:item?Gear.groups[item[1]]+' · '+Gear.tier[item[2]]:'Thiên cảnh · '+SkyRace.names[npc],
     info:item?Gear.desc(item):'',delivery:delivery(id),opening:opening(id),step:step(id)}
 }
 const answered=x=>x.replies?.at(-1)?.bid===x.bids;
 const finished=x=>x.won>=0||x.lost!==undefined;
 function show(note=''){
   const x=current()||fresh(),first=x.round*period;
   const remaining=finished(x)?[]:listings(x);
   const active=x.lot>=0?x:{...x,lot:remaining[0]?.id,seller:remaining[0]?.npc,roster:SkyRace.names.length};
   const lot=active.lot,rows=remaining.map(({id,npc})=>view(id,npc));
   const summary=x.won>=0?'Đã đưa '+name(x.won)+' về '+delivery(x.won)+'. '+hint()+'.':
     x.lost!==undefined?SkyRace.names[x.thief]+' đã cướp '+name(x.lost)+'. '+hint()+'.':
     lot===undefined?'Không còn lô phù hợp. Hãy trở lại vào phiên sau.':'';
   const order=summary?[]:counters(active),price=summary?0:quote(active),bids=x.bids;
   const currentBidder=bids<order.length&&bids&&!answered(x)?order[bids-1]:undefined;
   const blocked=summary?'':crowded(lot)?'Túi đầy. Dọn một ô rồi quay lại trả giá.':s.coin<price?'Cần thêm '+money(price-s.coin)+'.':'';
   SkyStage.show({first,until:first+period-1,rows,summary,note,price,blocked,bids,order,currentBidder,
     item:summary?null:view(lot,active.seller),threat:challenger(x,order),replies:x.replies||[],
     canPersuade:SkyBonds.affinity(currentBidder)>=2,selected:x.lot>=0,seller:active.seller})
 }
 function update(note){
   save();render();show(note)
 }
 function removeStale(x){
   if(x.lot<0||held(x))return false;
   const note=treasure(x.lot)?'Đã sở hữu bảo vật.':'Chủ lô đã đổi.';
   reset(x);
   update(note+' Hãy chọn lô khác.');
   return true
 }
 function deliver(x){
   const lot=x.lot;
   if(treasure(lot)){
     const id=gearId(lot);
     if(Gear.isPet(id))Gear.giveEgg(id);
     else s.pack.bag.push(id)
   }else if(!SkyRace.award(lot))return false;
   x.won=lot;reset(x);
   return true
 }
 // Payment and the first battle state are saved together. No item enters inventory before the outcome.
 function settle(b,won){
   const x=current(),lot=x.lot;
   if(won&&deliver(x)){
     s.won++;
     log('Giữ được '+name(lot),'Nhận '+name(lot)+' tại '+delivery(lot)+'.')
   }else{
     if(!treasure(lot)){
       const claim=SkyRace.holdings().find(row=>row.id===lot);
       if(claim)claim.npc=b.rival
     }
     x.lost=lot;x.thief=b.rival;reset(x);
     log('Mất '+name(lot),b.name+' cướp món đấu giá. Thương Hội không hoàn tiền.')
   }
 }
 function confirm(x,price,enemy){
   const bidder=s,lot=x.lot;
   const rival=enemy===undefined?null:SkyRace.roster().find(r=>r.npc===enemy);
   const stats=rival&&SkyContest.stats(rival);
   const risk=rival?rival.name+' ('+stats.hp+' máu · '+stats.power+' công) khiêu chiến để cướp món này! Thắng mới nhận món. Thua vẫn sống, mất món và tiền. Không tốn năm.':
     'Các Thiên kiêu đã dừng trả giá. Nhận tại '+delivery(lot)+'.';
   askGame('Chốt '+name(lot)+'?',risk,(rival?'Mua và giao đấu':'Mua')+' · '+money(price),()=>{
     if(s!==bidder||!available()||current()!==x||x.lot!==lot||quote(x)!==price||s.coin<price||removeStale(x))return;
     if(crowded(lot)){show();return}
     if(!rival&&!deliver(x)){reset(x);update('Lô không còn được chào bán.');return}
     s.coin-=price;
     log('Đấu giá · '+name(lot),'Trả '+money(price)+'. '+(rival?rival.name+' chặn đường cướp bảo vật.':'Nhận tại '+delivery(lot)+'.'));
     if(rival)SkyContest.engage(rival,duelPrize);
     else update('Thắng lô · Đã trả '+money(price)+'.')
   })
 }
 function raise(x,price){
   if(x.lot<0||price!==quote(x)||crowded(x.lot)||s.coin<price)return;
   const order=counters(x),npc=order[x.bids];
   if(npc===undefined){confirm(x,price,challenger(x,order));return}
   x.bids++;
   update(SkyRace.names[npc]+' đã trả '+money(price+step(x.lot))+'.')
 }
 const moves={skyBidPersuade:'persuade',skyBidBribe:'bribe',skyBidMock:'mock'};
 function respond(x,id,bid){
   if(!bid||bid!==x.bids||answered(x))return;
   const action=moves[id],order=counters(x),npc=order[bid-1],cost=step(x.lot);
   if(npc===undefined||bid>=order.length||action==='persuade'&&SkyBonds.affinity(npc)<2)return;
   if(action==='bribe'){
     if(s.coin<cost)return;
     s.coin-=cost;
     log('Đút lót tại Thương Hội',SkyRace.names[npc]+' nhận '+money(cost)+' để ngừng cạnh giá.')
   }
   (x.replies??=[]).push({bid,action});
   const message=action==='mock'?' ôm hận rời ghế.':action==='bribe'?' nhận '+money(cost)+' rồi rút lui.':' nể tình, không tranh nữa.';
   update(SkyRace.names[npc]+message)
 }
 function select(x,lot){
   x??=s.haven.auction=fresh();
   x.lot=lot.id;x.seller=lot.npc;x.roster=SkyRace.names.length;
   return x
 }
 function go(id,i){
   if(!id.startsWith('skyBid'))return false;
   if(!available()||gamePrompt.open)return true;
   let x=current();
   if(id==='skyBidOpen'&&!dlg.open){
     owner=s;
     if(!x||!removeStale(x))show();
     return true
   }
   if(owner!==s||!dlg.open||modal!=='skyAuction'||x&&(finished(x)||removeStale(x)))return true;
   if(id==='skyBidLot'&&!x?.bids){
     const lot=listings(x).find(({id})=>id===i);
     if(lot){select(x,lot);update('')}
   }else if(id==='skyBidRaise'){
     if(!x||x.lot<0){
       const lot=listings(x)[0];
       if(!lot||opening(lot.id)!==i||crowded(lot.id)||s.coin<i)return true;
       x=select(x,lot)
     }
     raise(x,i)
   }else if(!x||x.lot<0)return true;
   else if(moves[id])respond(x,id,i);
   else if(id==='skyBidBack'&&!x.bids){
     reset(x);update('')
   }else if(id==='skyBidWithdraw'&&x.bids){
     const title=name(x.lot);
     x.passed.push(x.lot);reset(x);
     update('Đã bỏ lô '+title+'.')
   }
   return true
 }
 return {valid,validDuel,go,entry,settle,duelPrize}
})();

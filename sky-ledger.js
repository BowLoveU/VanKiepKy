'use strict';
const SkyLedger=(()=>{
 const period=100,sceneCount=15,maxCounters=5;
 const round=age=>Math.floor(age/period);
 // These pools and rules only validate and recover in-progress pre-1.3 auctions.
 const stock=[[5,11,42,47,43],[20,26,21,27,50],[54,61,62],[32,33,51]];
 const treasure=id=>id>=sceneCount;
 function offers(run,n){
   return stock.map((pool,i)=>sceneCount+pool[((run.fairSeed>>>0)+n+i)%pool.length])
 }
 const inactive=x=>x.lot===-1&&x.seller===-1&&x.bids===0;
 function valid(r){
   const x=r.haven?.auction;
   if(x===undefined)return true;
   if(x?.lots!==undefined)return validBook(x,r);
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
 function validReplies(x,r){
   if(!Array.isArray(x.replies)||!sane(x.bids,maxCounters+1)||!x.bids||x.replies.length>x.bids||
     !(sane(x.lot,sceneCount)||offers(r,x.round).includes(x.lot)))return false;
   const order=counters(x,r);
   return order.length>=x.bids&&x.replies.every((reply,i)=>reply&&sane(reply.bid,x.bids+1)&&
     reply.bid>(x.replies[i-1]?.bid??0)&&['persuade','bribe','mock'].includes(reply.action))
 }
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
 function challenger(x,order){
   const insult=x.replies?.find(reply=>reply.action==='mock');
   return insult?order[insult.bid-1]:undefined
 }
 const current=()=>s.haven?.auction?.round===round(s.age)?s.haven.auction:null;
 const player=-1,expired=-2;
 const isNpc=n=>sane(n,SkyRace.names.length);
 const unused=(lot,seller)=>seller<0?!SkyLots.held(lot):SkyLots.owner(lot)===seller;
 const stillHere=(x,id)=>unused(id,id===x.lot?x.seller:-1);
 const hasStale=x=>x.lots.some(id=>!stillHere(x,id));
 function validBook(x,r){
   if(Haven.grade(r.level,r.phase27??0)<3||!sane(x.round,round(r.age)+1)||!x.round||
     x.rate!==undefined&&x.rate!==Ferry.rate||typeof x.premium!=='boolean'||x.premium&&r.level<4||!Array.isArray(x.lots)||x.lots.length>8||
     !Array.isArray(x.closed)||!x.closed.every(row=>row&&sane(row.round,x.round+1)&&row.round>0&&
       (row.npc===player||row.npc===expired||isNpc(row.npc))))return false;
   const ids=[...x.lots,...x.closed.map(row=>row.id)];
   if(new Set(ids).size!==ids.length||!ids.every(id=>SkyLots.eligible(id)&&(!SkyLots.mineral(id)||r.campaign===3)))return false;
   if(x.legacy!==undefined&&x.legacy!==x.lot)return false;
   if(x.lot===-1?!inactive(x):!x.lots.includes(x.lot)||x.seller!==-1&&!(x.legacy===x.lot&&x.lot<sceneCount&&isNpc(x.seller)))return false;
   if(!Array.isArray(x.order)||x.order.length!==x.bids||!Array.isArray(x.replies)||!Array.isArray(x.rolls))return false;
   if(!x.replies.every((reply,i)=>reply&&sane(reply.bid,x.bids+1)&&reply.bid>(x.replies[i-1]?.bid??0)&&
     ['persuade','bribe','mock'].includes(reply.action)))return false;
   const retired=new Set(),answers=new Set(x.replies.map(reply=>reply.bid));
   for(const [i,npc] of x.order.entries()){
     if(!isNpc(npc)||npc===x.seller||retired.has(npc))return false;
     if(answers.has(i+1))retired.add(npc)
   }
   return x.rolls.every((roll,i)=>roll&&sane(roll.bid,x.bids+1)&&roll.bid>0&&roll.bid>=(x.rolls[i-1]?.bid??0)&&
     sane(roll.die-1,6)&&(roll.die<4||x.replies.some(r=>r.bid===roll.bid&&r.action==='bribe')))
 }
 function validDuel(r,b){
   const x=r.haven?.auction;
   if(!x||x.round!==round(r.age)||!valid(r))return false;
   if(b!==r.battle){
     if(!x.closed)return b.hp>0?x.lost!==undefined&&x.thief===b.rival:x.won>=0;
     const last=x.closed.at(-1);
     return last?.round===x.round&&last.npc===(b.hp>0?b.rival:player)
   }
   if(!b.hp||!x.replies)return false;
   const order=x.order||counters(x,r);
   return order.length===x.bids&&challenger(x,order)===b.rival
 }
 function reset(x){
   delete x.legacy;x.rate=Ferry.rate;
   Object.assign(x,{lot:-1,seller:-1,bids:0,order:[],replies:[],rolls:[]})
 }
 function close(x,id,npc){
   x.closed.push({id,npc,round:x.round});
   x.lots.splice(x.lots.indexOf(id),1);
   if(x.lot===id)reset(x)
 }
 function history(old){
   if(!old)return [];
   if(old.closed)return old.closed.concat(old.lots.map(id=>({id,npc:expired,round:old.round})));
   const rows=old.passed.map(id=>({id,npc:expired,round:old.round}));
   if(old.won>=0)rows.push({id:old.won,npc:player,round:old.round});
   if(old.lost!==undefined)rows.push({id:old.lost,npc:old.thief,round:old.round});
   if(old.lot>=0&&old!==current())rows.push({id:old.lot,npc:expired,round:old.round});
   return rows
 }
 function prepare(){
   const old=current();
   if(old?.lots)return old;
   const year=round(s.age),closed=history(s.haven.auction);
   const x={round:year,premium:Ferry.active(),lots:SkyLots.draw(year,closed),closed};
   reset(x);
   if(old?.lot>=0){
     x.lots=[old.lot,...x.lots.filter(id=>id!==old.lot).slice(0,7)];
     Object.assign(x,{lot:old.lot,legacy:old.lot,seller:old.seller,bids:old.bids,
       order:counters(old).slice(0,old.bids),replies:old.replies||[]})
   }
   return x
 }
 function clean(x){
   let note='';
   for(const id of [...x.lots]){
     if(stillHere(x,id))continue;
     note='Chủ lô đã đổi · '+SkyLots.name(id)+'.';
     close(x,id,SkyLots.owner(id)??player)
   }
   return note
 }
 // The chance of another raise declines with the price. There is no bid count ceiling.
 function bidder(x){
   const retired=new Set(x.replies.map(reply=>x.order[reply.bid-1]));
   const pool=SkyRace.names.map((_,n)=>n).filter(n=>n!==x.seller&&!retired.has(n));
   if(!pool.length)return;
   const seed=((s.fairSeed||0)+97*x.round+41*x.lot)>>>0;
   const v=Math.imul(seed^Math.imul(x.bids+1,2654435761),2246822519)>>>0;
   if(x.bids>=2&&v/4294967296>=4/(x.bids+3))return;
   return pool[(seed+x.bids)%pool.length]
 }
 function choose(x,id){
   if(x.bids||x.legacy!==undefined||!x.lots.includes(id))return false;
   for(const previous of x.lots.slice(0,x.lots.indexOf(id)))close(x,previous,expired);
   reset(x);x.lot=id;
   return true
 }
 function finish(x,npc){
   if(isNpc(npc))SkyLots.grant(x.lot,npc);
   close(x,x.lot,npc)
 }
 return {valid,validDuel,round,current,prepare,reset,choose,clean,hasStale,finish,bidder,challenger,period,player}
})();

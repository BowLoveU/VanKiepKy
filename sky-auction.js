'use strict';
const SkyAuction=(()=>{
 const {current,round,period,valid,validDuel,player}=SkyLedger;
 const {view,name,delivery,money,balance}=SkyLots;
 const duelPrize=-3;
 let owner;
 const available=()=>mode==='play'&&alive()&&!s.battle&&Haven.grade()>=3&&round(s.age)>0&&
   !Road.compulsory()&&!s.outcome16&&!s.victory18&&!s.wander?.scene24&&!s.thunder27;
 const unread=()=>available()&&!current()&&SkyLedger.prepare().lots.length>0;
 function hint(){
   if(Haven.grade()<3)return 'Mở ở Phúc địa cấp 3';
   const age=round(s.age)*period;
   if(!age)return 'Phiên đầu mở lúc 100 tuổi';
   const x=SkyLedger.prepare();
   if(x.lot>=0)return 'Tiếp tục trả giá · '+name(x.lot);
   if(x.lots.length)return 'Phiên '+age+' tuổi · '+x.lots.length+' lô';
   return age>=1900?'Đã khép phiên cuối':'Phiên mới lúc '+(age+period)+' tuổi'
 }
 function entry(){
   const open=available()&&SkyLedger.prepare().lots.length>0;
   return '<div class="marketBell17'+(open?' bidding17':'')+'">'+
     (open?'<p role="status"><b>Sàn đấu giá đã mở</b> · '+esc(hint())+'</p>':'')+
     btn('skyBidOpen',open?'Vào đấu giá · Thương Hội Vạn Bảo':'Sàn đấu giá · Thương Hội Vạn Bảo<small>'+esc(hint())+'</small>','store','skyMarket',!open)+'</div>'
 }
 const active=x=>x.lot>=0?x.lot:x.lots[0];
 const quote=(x,item)=>item.opening+x.bids*2*item.step;
 const leader=x=>x.replies.at(-1)?.bid===x.bids?undefined:x.order.at(-1);
 const threat=x=>SkyLedger.challenger(x,x.order);
 function fee(x,item){
   const npc=leader(x);
   const missed=x.rolls.filter(r=>x.order[r.bid-1]===npc&&r.die<4).length;
   return item.step*(2+missed)
 }
 function bill(x,item,price){
   const misses=new Map();
   let paid=0;
   for(const roll of x.rolls){
     const npc=x.order[roll.bid-1],prior=misses.get(npc)||0;
     paid+=item.step*(2+prior);
     if(roll.die<4)misses.set(npc,prior+1)
   }
   const unit=item.jade?'◇ ':'● ';
   const amount=n=>unit+money(n,item.jade);
   return ['Giá lô '+amount(price),'Đã đút lót '+amount(paid),'Trừ lần này '+amount(price),
     (balance(item.jade)>=price?'Còn lại ':'Thiếu ')+amount(Math.abs(balance(item.jade)-price))]
 }
 function show(note=''){
   const x=current(),first=x.round*period,rows=x.lots.map(id=>view(id,x));
   const item=rows.find(row=>row.id===active(x)),price=item?quote(x,item):0;
   const currentBidder=leader(x),short=item?price-balance(item.jade):0;
   const blocked=!item?'':SkyLots.crowd(item.id)?'Túi đầy. Dọn một ô rồi quay lại trả giá.':short>0?'Cần thêm '+money(short,item.jade)+'.':'';
   SkyStage.show({...x,first,until:first+period-1,rows,note,price,blocked,currentBidder,
     item,bill:item?bill(x,item,price):[],threat:threat(x),fee:item?fee(x,item):0,canPersuade:SkyBonds.affinity(currentBidder)>=2})
 }
 function commit(work){
   const message=tradeOnce(work);
   if(message==null)return;
   render();show(message)
 }
 function stale(x){
   if(!SkyLedger.hasStale(x))return false;
   commit(()=>SkyLedger.clean(x));
   return true
 }
 function settle(b,won){
   const x=s.haven.auction=SkyLedger.prepare(),lot=x.lot;
   if(won){
     SkyLots.deliver(lot,true);
     SkyLedger.finish(x,player);
     s.won++;
     log('Giữ được '+name(lot),'Nhận '+name(lot)+' tại '+delivery(lot)+'.')
   }else{
     SkyLedger.finish(x,b.rival);
     log('Mất '+name(lot),b.name+' cướp món đấu giá. Thương Hội không hoàn tiền.')
   }
 }
 const live=x=>owner===s&&available()&&current()===x&&dlg.open&&modal==='skyAuction';
 function confirm(x,item,price){
   const enemy=threat(x),lot=x.lot,cost=money(price,item.jade);
   const rival=enemy===undefined?null:SkyRace.roster().find(r=>r.npc===enemy);
   const stats=rival&&SkyContest.stats(rival);
   const risk=rival?rival.name+' ('+stats.hp+' máu · '+stats.power+' công) khiêu chiến để cướp món này! Thắng mới nhận món. Thua vẫn sống, mất món và tiền. Không tốn năm. '+HeavenWard.warning:
     'Các Thiên kiêu đã dừng trả giá. Nhận tại '+delivery(lot)+'.';
   askGame('Chốt '+name(lot)+'?',bill(x,item,price).join(' · ')+'. '+risk,(rival?'Mua và giao đấu':'Mua')+' · '+cost,()=>{
     if(!live(x)||x.lot!==lot||quote(x,item)!==price||stale(x))return;
     if(SkyLots.crowd(lot)||balance(item.jade)<price){show();return}
     const purchased=tradeOnce(()=>{
       if(!rival){
         if(!SkyLots.deliver(lot)){show('Lô không còn được chào bán.');return false}
         SkyLedger.finish(x,player)
       }
       SkyLots.pay(price,item.jade);
       log('Đấu giá · '+name(lot),'Trả '+cost+'. '+(rival?rival.name+' chặn đường cướp bảo vật.':'Nhận tại '+delivery(lot)+'.'));
       if(rival)SkyContest.prepareDuel(rival,duelPrize);
       return true
     });
     if(!purchased)return;
     if(rival)dlg.close();
     render();
     if(rival)SkyStage.seal('Ngươi','Kiện chờ ở cửa kho',false);
     else show('Thắng lô '+name(lot)+' · Đã trả '+cost+'.')
   })
 }
 function raise(x,price){
   const item=view(active(x),x);
   if(price!==quote(x,item)||SkyLots.crowd(item.id)||balance(item.jade)<price)return;
   const npc=SkyLedger.bidder({...x,lot:item.id});
   if(npc===undefined){confirm(x,item,price);return}
   commit(()=>{
     if(!x.bids)x.rate=Ferry.rate;
     x.lot=item.id;x.order.push(npc);x.bids++;
     return SkyRace.names[npc]+' đã trả '+money(price+item.step,item.jade)+'.'
   })
 }
 const moves={skyBidPersuade:'persuade',skyBidBribe:'bribe',skyBidMock:'mock'};
 function respond(x,id,bid){
   if(!bid||bid!==x.bids)return;
   const action=moves[id],npc=leader(x),lot=x.lot;
   if(npc===undefined||action==='persuade'&&SkyBonds.affinity(npc)<2)return;
   const who=SkyRace.names[npc];
   if(action!=='bribe'){
     commit(()=>{
       x.replies.push({bid,action});
       return who+(action==='mock'?' ôm hận rời ghế.':' nể tình, không tranh nữa.')
     });
     return
   }
   const item=view(lot,x),cost=fee(x,item),paid=money(cost,item.jade);
   if(balance(item.jade)<cost)return;
   askGame('Đút lót '+who+'?','Gieo được 4–6 thì đối thủ rút khỏi lô này. Nếu được 1–3, họ vẫn tranh và lần sau đắt hơn. Mất tiền dù thành hay bại.','Gieo xúc xắc · '+paid,()=>{
     if(!live(x)||x.lot!==lot||bid!==x.bids||leader(x)!==npc||fee(x,item)!==cost||balance(item.jade)<cost||stale(x))return;
     commit(()=>{
       const die=rand(6)+1;
       SkyLots.pay(cost,item.jade);
       x.rolls.push({bid,die});
       if(die>=4)x.replies.push({bid,action});
       const message='Gieo '+die+'/6 · Trả '+paid+'. '+who+(die>=4?' rút khỏi lô này.':' vẫn tranh giá.');
       log('Đút lót tại Thương Hội',message);
       return message
     })
   })
 }
 function inspect(x,id){
   if(!x.lots.includes(id))return;
   const item=view(id,x);
   const skill=item.skill&&'Kỹ năng riêng · '+item.skill;
   const unlocks=item.unlocks?.map(x=>(x.active?'Đã mở · ':'')+x.realm+' · '+x.text);
   const currentPrice=x.lot===id&&x.bids?'Giá đang gọi · '+money(quote(x,item),item.jade):'';
   const detail=[item.type,...item.info.split(' · '),skill,unlocks?.length?'Kỹ năng cảnh giới và phẩm':'',...unlocks||[],
     'Nhận tại '+item.delivery,'Khởi giá · '+money(item.opening,item.jade),'Bước giá · '+money(item.step,item.jade),currentPrice].filter(Boolean).join('\n');
   if(x.bids||x.legacy!==undefined||id===x.lot){
     askGame(item.name,detail+(x.legacy!==undefined?' · Chốt hoặc bỏ lô cũ trước khi chuyển lô.':''));
     return
   }
   const skipped=x.lots.indexOf(id);
   const alert=skipped?'Chọn lô này đồng nghĩa với việc bạn từ bỏ các vật phẩm chưa đấu giá ở bên trên.\nSố lô bỏ qua · '+skipped+'. Không thể đấu lại.\n\n':'';
   askGame(item.name,alert+detail,'Chọn lô',()=>{
     if(!live(x)||x.bids||!x.lots.includes(id)||stale(x))return;
     commit(()=>SkyLedger.choose(x,id)?(skipped?'Đã bỏ qua '+skipped+' lô.':''):false)
   })
 }
 function pass(x){
   const lot=active(x),retired=new Set(x.replies.map(r=>x.order[r.bid-1]));
   const npc=x.order.findLast(n=>!retired.has(n));
   const receiver=npc===undefined?'Thương Hội':SkyRace.names[npc];
   askGame('Bỏ lô '+name(lot)+'?',receiver+' sẽ nhận món này. Không thể đấu lại lô đã bỏ.','Bỏ lô',()=>{
     if(!live(x)||active(x)!==lot||stale(x))return;
     commit(()=>{
       x.lot=lot;SkyLedger.finish(x,npc??-2);
       return receiver+' đã nhận '+name(lot)+'.'
     })
   })
 }
 function go(id,i){
   if(!id.startsWith('skyBid'))return false;
   if(!available()||gamePrompt.open)return true;
   if(id==='skyBidOpen'&&!dlg.open){
     owner=s;
     const x=SkyLedger.prepare();
     if(x===current()&&!SkyLedger.hasStale(x))show();
     else commit(()=>{
       s.haven.auction=x;
       return SkyLedger.clean(x)
     });
     return true
   }
   const x=current();
   if(!x||!live(x)||stale(x)||!x.lots.length)return true;
   if(id==='skyBidLot'||id==='skyBidInfo')inspect(x,i);
   else if(id==='skyBidRaise')raise(x,i);
   else if(moves[id])respond(x,id,i);
   else if(id==='skyBidWithdraw')pass(x);
   return true
 }
 return {valid,validDuel,go,entry,settle,duelPrize,unread,bill}
})();

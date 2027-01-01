'use strict';
const SkyStage=(()=>{
 const readers=new WeakMap();
 function seal(winner,location,delivered){
   document.querySelector('.auctionSeal15')?.remove();
   const note=document.createElement('div');
   note.className='auctionSeal15'+(delivered?' delivered':'');
   note.setAttribute('role','status');
   note.innerHTML='<span aria-hidden="true" class="gavel15"></span><b>'+esc(winner)+'</b><span class="lotParcel15" aria-hidden="true">▣</span>'+esc(location);
   (dlg.open?dlg:document.body).append(note);
   setTimeout(()=>note.remove(),2400)
 }
 const money=SkyLots.money;
 const button=(id,text,style='',off=false)=>btn('skyBid'+id,text,'',style,off);
 // The auctioneer stands apart from the portraits of the actual bidders.
 const host=`<svg class="auctionHost" viewBox="0 0 110 130" aria-hidden="true">
   <ellipse cx="45" cy="121" rx="40" ry="5" fill="#0a121d" opacity=".65"/>
   <g stroke-linejoin="round" stroke="#14202b" stroke-width="1.7">
   <path fill="#121824" d="M20 61Q18 39 28 24Q33 17 36 15Q30 6 42 5Q54 5 49 17Q64 23 57 44L65 74Z"/>
   <path fill="#dfaa5b" d="M28 12L55 15L52 20L29 16Z"/>
   <path fill="#ffd8a4" d="M30 29Q38 30 43 22Q50 30 58 30Q62 42 47 50L45 57L35 51L36 46Q24 40 30 29Z"/>
   <path fill="none" d="M36 35L42 36M50 34L55 33M44 42Q49 44 52 40"/>
   <path fill="#9c4337" d="M36 48Q10 49 6 85L21 91L12 118Q40 126 71 119L56 72Q79 87 89 55L77 49Q63 66 51 51L46 56Z"/>
   <path fill="#4e2230" d="M33 76L48 76L58 121L30 121Z"/>
   <path fill="#ffdd97" d="M31 47L43 58L51 49L55 53L35 76L30 72L40 62L26 51Z"/>
   <path fill="#212d3a" stroke="#ebb96d" d="M25 72H52V81H25Z"/>
   <path fill="#ffd8a4" d="M79 50L88 45L99 45Q96 51 86 54ZM23 69L33 62L40 66L26 73Z"/>
   <path fill="#663042" stroke="#ffce7e" d="M6 82L18 65L29 72L22 89ZM76 50L80 46L91 54L88 59Z"/>
   <path fill="#eec374" d="M32 63L49 47L53 50L37 67Z"/>
   <path fill="none" stroke="#f7c879" d="M14 113Q40 120 68 114M39 81L35 105M43 81L48 100"/>
   </g></svg>`;

 function seats({order,currentBidder,replies,seller}){
   const chairs=[...new Set([...order.slice().reverse(),...SkyRace.names.map((_,i)=>i)])].filter(i=>i!==seller).slice(0,5);
   return '<div class="auctionSeats" aria-label="Khách dự phiên">'+chairs.map(n=>{
     const left=replies.some(r=>order[r.bid-1]===n);
     const lead=currentBidder===n;
     const label=SkyRace.names[n]+(lead?' đang dẫn giá':left?' đã rút lui':'');
     return '<span class="auctionSeat'+(lead?' leading':left?' left':'')+'" title="'+label+'">'+
       SkyPortraits.mini(n)+'<small>'+SkyRace.names[n].split(' ').at(-1)+'</small></span>'
   }).join('')+'</div>'
 }
 function history({bids,order,item,replies,rolls}){
   if(!bids)return '';
   const repliesText={persuade:'nể tình rút lui',bribe:'nhận tiền rút lui',mock:'ôm hận rút lui'};
   return '<details><summary>Lịch sử · '+bids+' lượt</summary><ol class="skyAuctionBids">'+order.map((n,i)=>{
     const price=item.opening+2*i*item.step;
     const reply=replies.find(r=>r.bid===i+1);
     const dice=rolls.filter(r=>r.bid===i+1).map(r=>' · Gieo '+r.die+'/6').join('');
     return '<li>Ngươi trả '+money(price,item.jade)+' · '+SkyRace.names[n]+' nâng lên '+money(price+item.step,item.jade)+dice+(reply?' · '+repliesText[reply.action]:'')+'</li>'
   }).join('')+'</ol></details>'
 }
 function catalogue({rows,item,bids},expanded){
   return '<details class="auctionCatalogue"'+(expanded?' open':'')+'><summary>Xem bảo vật · '+rows.length+' lô</summary>'+
     '<ul class="skyAuctionLots">'+rows.map(row=>{
       const selected=row.id===item.id;
       return '<li><button data-do="skyBidLot:'+row.id+'" aria-current="'+selected+'" aria-haspopup="dialog">'+row.art+
       '<span><b>'+esc(row.name)+'</b><small>'+(selected?(bids?'Đang đấu · ':'Đang chọn · '):'')+money(row.opening,row.jade)+'</small></span></button></li>'
     }).join('')+'</ul>'+(bids?'<small>Có thể xem lô sau. Chốt hoặc bỏ lô đang đấu để chuyển lô.</small>':'')+'</details>'
 }
 function negotiation({item,bids,currentBidder,canPersuade,threat,fee}){
   const warning=threat===undefined?'': '<p class="auctionRisk" data-reading-frame>'+SkyRace.names[threat]+' ôm hận, sẽ khiêu chiến cướp món này nếu ngươi mua. Thua mất cả tiền lẫn món.</p>';
   if(currentBidder===undefined)return warning;
   return '<div class="auctionTalk"><b data-reading-frame>Khuyên '+SkyRace.names[currentBidder]+' rút lui</b>'+
     button('Persuade:'+bids,canPersuade?'Khuyên nhủ':'Khuyên · Cần 2 hảo cảm','',!canPersuade)+
     button('Bribe:'+bids,'Đút lót · −'+money(fee,item.jade),'',SkyLots.balance(item.jade)<fee)+
     button('Mock:'+bids,'Chế nhạo · Gây thù','auctionMock')+
     '<small data-reading-frame>Gieo 4–6 để đối thủ bỏ lô này. Trượt vẫn mất tiền và lần sau đắt hơn. Kẻ ôm hận đầu tiên sẽ chặn đường cướp món.</small></div>'+warning
 }
 function receipts({closed,round}){
   const records=closed.filter(row=>row.round===round);
   if(!records.length)return '';
   return '<details class="auctionReceipts" data-reading-frame><summary>Đã chốt · '+records.length+' lô</summary><ul class="skyAuctionBids">'+
     records.map(({id,npc})=>'<li>'+esc(SkyLots.name(id))+' · '+(npc===-1?'Ngươi':SkyRace.names[npc]??'Đã rút')+'</li>').join('')+'</ul></details>'
 }
 function stage(model,expanded){
   const {item,price,bids,note,order,blocked}=model;
   const words=bids?note||SkyRace.names[order[bids-1]]+' đã trả '+money(price-item.step,item.jade)+'.':
     (note?note+' ':'')+'“Mời chư vị xem '+item.name+'! Khởi giá '+money(price,item.jade)+', mỗi bước '+money(item.step,item.jade)+'.”';
   return '<div class="auctionRoom"><section class="auctionRound"><div class="auctionStage">'+host+
     '<div class="auctionPedestal">'+item.art+'</div><div class="auctionPlaque"><small>'+esc(item.type)+'</small><h3>'+esc(item.name)+'</h3></div>'+
     seats(model)+'</div><p class="auctionSpeech" role="status"><b>Chủ hội · Lượt '+(bids+1)+'</b> '+esc(words)+'</p>'+
     '<div class="skyAuctionActions">'+button('Raise:'+price,(bids?'Nâng lên ':'Trả ')+money(price,item.jade),'primary',!!blocked)+
     button('Info:'+item.id,'Xem chi tiết')+button('Withdraw','Bỏ lô')+'</div>'+
     (blocked?'<p class="auctionRisk" data-reading-frame>'+blocked+'</p>':'')+negotiation(model)+
     '<div data-reading-frame class="auctionFoot"><details><summary>Phiếu thanh toán</summary><div class="lotBill15">'+model.bill.map(line=>'<span>'+esc(line)+'</span>').join('')+'</div></details><p>'+esc(item.info)+' Nhận tại '+item.delivery+'.</p>'+history(model)+'</div></section>'+
     '<aside data-reading-frame>'+catalogue(model,expanded)+'</aside></div>'
 }
 function show(model){
   const previous=dlg.querySelector('.auctionCatalogue');
   const expanded=dlg.open&&previous?previous.open:true;
   const continuing=dlg.open&&modal==='skyAuction';
   modal='skyAuction';
   dlg.innerHTML='<article class="skyAuction" aria-labelledby="skyAuctionTitle"><header><div><h2 id="skyAuctionTitle">Thương Hội Vạn Bảo</h2>'+
     '<small>Đấu giá · Tuổi '+model.first+'–'+model.until+' · Còn '+model.rows.length+' lô</small></div>'+
     btn('close','Rời sàn','close','',false,'Đóng đấu giá')+'</header>'+
     '<div class="skyAuctionWallet"><b>'+money(s.coin)+(Ferry.active()?' · '+money(Ferry.balance(),true):'')+'</b><small>Chốt mua mới trừ giá lô</small></div>'+
     (model.item?stage(model,expanded):'<p role="status">'+esc(model.note)+' Đã khép phiên. Không còn lô để đấu.</p>')+receipts(model)+'</article>';
   if(!dlg.open){
     dlg.setAttribute('aria-labelledby','skyAuctionTitle');
     dlg.addEventListener('close',()=>{
       if(!dlg.open&&dlg.getAttribute('aria-labelledby')==='skyAuctionTitle')dlg.removeAttribute('aria-labelledby')
     },{once:true});
     dlg.showModal()
   }
   dlg.scrollTop=0;
   if(model.note?.startsWith('Thắng lô ')||model.note?.includes(' đã nhận ')){
     const last=model.closed.at(-1);
     if(last)seal(last.npc===-1?'Ngươi':SkyRace.names[last.npc]||'Thương Hội',last.npc===-1?SkyLots.delivery(last.id):'Đã nhận lô',last.npc===-1)
   }
   const line=dlg.querySelector('.auctionSpeech');
   if(line){
     const key=[model.first,model.item.id,model.bids,model.replies.length,model.rolls.length].join('/');
     let state=readers.get(s);
     if(state?.key!==key){
       state={key,start:performance.now(),done:false};readers.set(s,state)
     }
     Reading.reveal([line],state,line)
   }
   if(continuing)(dlg.querySelector('.skyAuctionActions button:enabled:not([data-vkk36-wait])')||
     dlg.querySelector('[data-do=close]'))?.focus({preventScroll:true})
 }
 return {show,seal}
})();

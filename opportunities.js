'use strict';
// One list of available actions feeds both navigation and the controls behind it.
const Opportunities=(()=>{
 function list(){
   const ids=new Map();
   function mark(id,why){ids.set(id,why)}
   if(!alive()||s.battle||s.victory18||s.outcome16||Road.compulsory()||s.wander?.scene24)return ids;
   if(SkyAuction.unread())mark('skyBidOpen','Thương Hội vừa mở phiên đấu giá');
   if(Stage27.pointsLeft())mark('points27','Còn điểm tự do');
   const gear=[];
   Gear.slotsList.forEach((slot,j)=>{
     const id=Gear.spare(j);
     if(id===undefined)return;
     const note=slot+' · Có thể trang bị '+Gear.items[id][0];
     gear.push(note);
     mark('gearSlot:'+j,note)
   });
   if(gear.length)mark('tab-hero',gear.join(' · '));
   for(const id of Gear.forgeNews()){
     const [name,type]=Gear.items[id],egg=Gear.isPet(id);
     const note=egg?'Có trứng có thể ấp':'Đủ vật tư chế tác';
     mark('forge:0','Xưởng có món mới đủ điều kiện');
     mark('forgeGroup:'+type,note);
     mark('forgeItem:'+id,note+' · '+name);
     if(egg){
       mark('forge:4',note);
       mark('openEgg:'+id,note+' · '+name)
     }else mark('forge:'+type,note)
   }
   if(!Stage27.lock()){
     mark('level','Đủ điều kiện đột phá');
     mark('roll27','Có thể thử đột phá');
     mark('tab-train','Đủ điều kiện đột phá');
   }
   for(const id of Dao.upgradable()){
     for(const key of ['bookFocus','bookView','bookRaise','bookPay'])mark(key+':'+id,'Đủ tiền nâng phẩm công pháp');
     mark('tab-manual','Đủ tiền nâng phẩm công pháp')
   }
   for(const id of Dao.readyBooks()){
     for(const key of ['bookFocus','bookView','bookBreak','bookStorm'])mark(key+':'+id,'Công pháp đủ điểm đột phá');
   }
   if(Dao.canBreak())mark('tab-manual','Công pháp đủ điểm đột phá');
   if(ids.has('tab-manual')){
     mark('dao',ids.get('tab-manual'));
     mark('bookShelf',ids.get('tab-manual'))
   }
   for(const key of Object.keys(s.pack?.care||{})){
     const choices=PetCare.ready(key);
     if(!choices.length)continue;
     const note=choices.includes('careAwake')?'Có thể thức tỉnh linh thú':'Có thể chọn kỹ năng linh thú';
     for(const action of ['tab-pets','tab-bag','bagFilter:7','gearSlot:5'])mark(action,note);
     for(const action of ['bagView','inspect','petCare',...choices])mark(action+':'+key,note)
   }
   if(s.pack&&s.storage&&!Stock.full()){
     for(const egg of s.pack.eggs||[]){
       if(!Gear.eggReady(egg))continue;
       for(const id of ['tab-pets','tab-bag','bagFilter:7','openEgg:'+egg.id,'eggClaim:'+egg.id])mark(id,'Có linh thú đã nở')
     }
     for(const item of s.pack.reserve||[]){
       mark('tab-bag','Có trang bị đang giữ hộ');
       mark('claimGear:'+item,'Nhận trang bị')
     }
   }
   if(Life.pending()){
     mark('tab-oath','Đã đến hẹn với Lạc Ninh');
     mark('pledge:2','Đã đến hẹn tái đấu')
   }
   if(Orders.promotion()){
     mark('hallPage:0','Có thể khảo hạch thăng chức');
     if(!wMode())mark('oRank','Có thể khảo hạch thăng chức')
   }
   if(Orders.target()===Road.here()){
     mark('hallPage:0','Đã đến nơi giao thư');
     mark('oDeliver','Đã đến nơi giao thư')
   }
   const hall=(wMode()?s.w.guild:s.order20)?.hall29;
   if(Peers.ready(hall)){
     if(hall.page!==0&&hall.page!==7)mark('hallPage:0','Đồng môn đang chờ');
     mark('peerOpen:0','Có thể gặp đồng môn');
     if(hall.page===7)hall.peers.paths.forEach((a,i)=>{
       if(a.length&&Peers.firstInvite(hall)){
         mark('peerView:'+i,'Có thể mời đồng hành');
         mark('peerInvite:'+i,'Có thể mời đồng hành')
       }
       if(!Peers.unlocked(hall,a.length)||Calendar22.ageAfter(Calendar22.cost.visit)>=Stats.life())return;
       mark('peerView:'+i,'Có thể gặp mặt');
       if(i===hall.peers.focus)for(let k=0;k<2;k++)mark('peerAct:'+(i*4+a.length*2+k),'Có thể gặp mặt')
     })
   }
   if(hall?.task)mark('hallPage:1','Có ủy thác đang chờ');
   if(hall?.due<=s.age){
     mark('hallPage:3','Chờ nghị sự');
     if(hall.page===3)for(const i of [10,11])mark('hallDo:'+i,'Quyết định nội vụ')
   }
   const buffs=Spirit26.available();
   const points=DaoTree.balance();
   if(points>0||buffs.length){
     const notes=buffs.map(a=>a.title);
     if(points>0)notes.unshift('Còn '+points+' điểm chưa phân bổ');
     mark('spirit26','Đạo đồ · '+notes.join(', '));
     mark('tab-train','Đạo đồ có lựa chọn mới');
     for(const a of buffs)mark('cast26:'+a.id,a.title)
   }
   if(Haven.active()){
     if(s.haven?.unread)mark('hvRead','Có tin độ kiếp');
     for(const [i,actions] of Haven.available()){
       if(!actions.length)continue;
       mark('hvPage:'+i,'Có thể thao tác');
       for(const id of actions)mark(id,'Đủ điều kiện')
     }
   }
   return ids
 }
 function refresh(){
   if(mode!=='play'||!s)return;
   const ids=list();
   const canChoose=alive()&&!s.battle&&!s.victory18&&!s.outcome16&&!Road.compulsory();
   for(const button of document.querySelectorAll('#dlg[open] button[data-do],.desk button[data-do]')){
     if(button.closest('.dock,.hud'))continue;
     const note=!button.disabled&&(ids.get(button.dataset.op||button.dataset.do)||canChoose&&button.classList.contains('pendingChoice')&&'Đã đủ điều kiện');
     if(note){
       if(button.classList.contains('opReady'))continue;
       button.classList.add('opReady');
       const tag=document.createElement('i');
       tag.className='opDot';tag.role='img';tag.setAttribute('aria-label',note);
       button.append(tag)
     }else if(button.classList.contains('opReady')){
       button.classList.remove('opReady');button.querySelector('.opDot')?.remove()
     }
   }
 }
 new MutationObserver(()=>{if(dlg.open)refresh()}).observe(dlg,{attributes:true,attributeFilter:['open'],childList:true});
 return {refresh,list}
})();

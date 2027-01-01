'use strict';
const Workshop=(()=>{
 const pages=['Đơn thợ','Chợ ven sông','Mua vật tư','Cầm đồ','Dấu thợ'];
 const seals=['Trăng non','Núi đôi','Hạc trắng'];
 const available=()=>mode==='play'&&alive()&&!s.battle&&!s.thunder27&&!Road.compulsory()&&!s.outcome16&&!s.victory18;
 let owner,tab=0;
 const live=k=>dlg.open&&modal==='workshop'&&owner===s&&tab===k&&available();
 const stamps=new WeakSet();
 function stamp(item,who,mark,age=s.age){
   const rows=item.owners??=[];
   if(rows.at(-1)?.who===who&&rows.at(-1)?.life===(s.chapters?.life||0))return;
   rows.push({who,mark,age,life:s.chapters?.life||0});stamps.add(item)
 }
 function history(item){
   if(!Array.isArray(item?.owners)||!item.owners.length)return '';
   const fx=stamps.delete(item);
   const layers=item.owners.slice().reverse().map((row,i)=>
     '<li><b>'+esc(row.mark)+'</b><span>'+esc(row.who)+'<small>'+(i?'Chủ trước':'Chủ hiện tại')+' · '+(row.life?'Kiếp '+row.life+' · ':'')+row.age+' tuổi</small></span></li>');
   const rest=layers.length>2?'<details><summary>Lịch sử · '+(layers.length-2)+' dấu cũ hơn</summary><ol>'+layers.slice(2).join('')+'</ol></details>':'';
   return '<div class="makerMarks'+(fx?' signedNow':'')+'"><ol>'+layers.slice(0,2).join('')+'</ol>'+rest+'</div>'
 }
 function sign(id){
   const w=s.workshop;
   if(w?.seal===undefined)return;
   const book=w.book??={};
   const item=book[id]={};stamp(item,s.name,seals[w.seal])
 }
 function sold(id){
   const item=s.workshop?.book?.[id];
   if(!item||item.departed!==undefined)return;
   item.departed=s.age;stamp(item,'Chủ quầy '+Road.at(),item.owners[0].mark)
 }
 function settle(){
   const w=s?.workshop;if(!w)return;
   if(w.pawn&&s.age>w.pawn.due){
     const id=w.pawn.id;
     sold(id);delete w.pawn;
     log('Quá hạn cầm đồ','Tiệm đã bán '+Gear.items[id][0]+'.')
   }
   for(const item of Object.values(w.book||{})){
     if(item.departed===undefined)continue;
     const age=item.departed;
     if(s.age>=age+1&&item.owners.length===2)stamp(item,'Người buôn Trì Vân',item.owners[0].mark,age+1);
     if(s.age>=age+3&&item.owners.length===3)stamp(item,'Kho binh thành Nam',item.owners[0].mark,age+3)
   }
 }
 function ledger(w){
   return '<h3>Dấu thợ trên đồ mới</h3><small>Chọn trước khi rèn. Xem lịch sử tại chợ sau khi bán.</small>'+
     '<div class="pouchTabs">'+[...seals,'Không đóng dấu'].map((x,i)=>'<button data-do="guildMark:'+i+'" aria-pressed="'+((w.seal??3)===i)+'">'+x+'</button>').join('')+'</div>'+
     (Object.entries(w.book||{}).map(([id,item])=>'<h3>'+Gear.items[id][0]+'</h3>'+history(item)).join('')||'<p>Chưa có món nào mang dấu.</p>')+
     btn('forge:0','Đến xưởng rèn','store')
 }
 const eligible=id=>Gear.craftable(id)&&s.pack.bag.includes(id)&&!s.pack.worn.includes(id)&&!s.storage.kept?.includes(id);
 const loan=id=>Math.floor(Stock.gearCost(id)*.20);
 const interest=id=>Math.ceil(loan(id)/5);
 function pawn(w){
   const p=w.pawn;
   if(!p){
     const list=s.pack.bag.filter(eligible);
     return '<h3>Tiệm cầm đồ</h3><small>Chuộc trong 3 năm kể cả năm đến hạn. Sau hạn, tiệm bán món đó. Chỉ cầm đồ chưa đeo và không đánh dấu giữ.</small>'+
       (list.map(id=>btn('guildPawn:'+id,Gear.items[id][0]+' · Vay '+loan(id)+' · Chuộc '+(loan(id)+interest(id)),'coin')).join('')||'<p>Chưa có trang bị phù hợp.</p>')
   }
   const cost=loan(p.id)+interest(p.id);
   return '<h3>'+Gear.items[p.id][0]+' · Hạn '+p.due+' tuổi</h3><p>Hiện '+s.age+' tuổi · Đến hạn vẫn chuộc được. Sau đó tiệm tự bán.</p>'+
     btn('guildRedeem',Stock.full()?'Túi đầy · Dọn một ô trước':s.coin<cost?'Cần thêm '+(cost-s.coin)+' linh thạch':'Chuộc · −'+cost+' linh thạch','coin','primary',Stock.full()||s.coin<cost)+
     (p.extended?'<small>Đã gia hạn một lần.</small>':'<small>Đóng ba thùng gỗ giúp tiệm để gia hạn một năm. Nện theo dấu '+['trái','giữa','phải'][p.work]+'.</small>'+
       '<div class="pouchTabs">'+['Trái','Giữa','Phải'].map((x,i)=>btn('guildWork:'+i,x)).join('')+'</div>')+
     btn('guildRelease','Để tiệm bán ngay')
 }
 function action(w,id,i){
   const p=w.pawn;
   if(tab===4&&id==='guildMark'&&sane(i,4)){
     if(i===3)delete w.seal;else w.seal=i;
     return i===3?'Không đóng dấu khi rèn.':'Dấu mới · '+seals[i]
   }
   if(tab<2)return WorkshopOrders.action(w,id,i);
   if(tab!==3)return;
   if(id==='guildPawn'&&!p&&eligible(i)){
     const temper=s.pack.temper?.[i];
     if(temper!==undefined)delete s.pack.temper[i];
     s.pack.bag.splice(s.pack.bag.indexOf(i),1);
     w.pawn={id:i,due:s.age+3,work:0,temper};
     s.coin+=loan(i);
     return 'Cầm '+Gear.items[i][0]+' · Nhận '+loan(i)+' linh thạch.'
   }
   if(!p)return;
   if(id==='guildRedeem'){
     const cost=loan(p.id)+interest(p.id);
     if(Stock.full()||s.coin<cost||s.age>p.due||s.pack.bag.includes(p.id))return;
     s.coin-=cost;s.pack.bag.push(p.id);
     if(p.temper!==undefined)(s.pack.temper??={})[p.id]=p.temper;
     delete w.pawn;return 'Đã chuộc '+Gear.items[p.id][0]+' · −'+cost+' linh thạch.'
   }
   if(id==='guildWork'&&!p.extended&&sane(i,3)){
     if(i!==p.work)return 'Chưa trúng dấu. Hãy thử lại.';
     if(++p.work===3){p.extended=true;p.due++;return 'Gia hạn đến '+p.due+' tuổi.'}
     return 'Đã đóng '+p.work+'/3 thùng gỗ.'
   }
   if(id==='guildRelease'){
     sold(p.id);delete w.pawn;return 'Đã để tiệm bán '+Gear.items[p.id][0]+'.'
   }
 }
 function show(message='',focus=''){
   const scroll=dlg.open&&modal==='workshop'?dlg.scrollTop:0,w=s.workshop||{};
   const body=tab<2?WorkshopOrders.panel(w,tab,focus.split(':')[0]):tab===2?WorkshopSupply.panel():tab===3?pawn(w):ledger(w);
   modal='workshop';
   dlg.innerHTML='<div class="spread modalHead"><h2 id="guildHeading">Phường thợ</h2>'+ib('close','close','Đóng')+'</div>'+
     '<section class="artisan workshop"><div class="pouchTabs">'+pages.map((x,i)=>'<button data-do="guildPage:'+i+'" aria-pressed="'+(tab===i)+'">'+x+'</button>').join('')+'</div>'+
     tradeWallet()+(message?'<p role="status" class="craftDone">'+esc(message)+'</p>':'')+body+'</section>';
   dlg.setAttribute('aria-labelledby','guildHeading');
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=scroll;
   (focus&&dlg.querySelector('[data-do="'+focus+'"]:enabled')||dlg.querySelector('[aria-pressed=true]'))?.focus({preventScroll:true})
 }
 function open(k=0){
   if(!available())return;
   if(k!==2)WorkshopSupply.reset();
   owner=s;tab=k;show();dlg.scrollTop=0;
   dlg.addEventListener('close',()=>{if(dlg.getAttribute('aria-labelledby')==='guildHeading')dlg.removeAttribute('aria-labelledby')},{once:true})
 }
 function execute(id,i){
   const message=tradeOnce(()=>{
     const w=s.workshop||{};
     const text=action(w,id,i);
     if(!text)return false;
     s.workshop=w;
     if(!['guildAsk','guildBuyer','guildPitch','guildEdge','guildWork','guildPeel','guildMark'].includes(id))log('Phường thợ',text);
     return text
   });
   if(!message)return;
   render();show(message,id+(Number.isInteger(i)?':'+i:''))
 }
 function go(id,i){
   if(TravelPouch.go(id,i)||OutfitPreview.go(id,i)||WorkshopSupply.go(id,i))return true;
   if(id==='openWorkshop'){open();return true}
   if(!id.startsWith('guild')||!live(tab))return false;
   if(id==='guildPage'&&sane(i,pages.length)){
     tab=i;show();dlg.scrollTop=0;return true
   }
   if(id==='guildRelease'&&s.workshop?.pawn){
     const p=s.workshop.pawn;
     askGame('Giao hẳn món đồ?','Tiệm sẽ bán '+Gear.items[p.id][0]+'. Không thể chuộc lại.','Giao cho tiệm',()=>{if(live(3)&&s.workshop?.pawn===p)execute(id,i)});
     return true
   }
   execute(id,i);return true
 }
 const optional=(n,max)=>n===undefined||sane(n,max);
 const numbers=(xs,n,max)=>xs===undefined||Array.isArray(xs)&&xs.length<=n&&xs.every(x=>sane(x,max));
 function valid(r){
   if(!TravelPouch.valid(r))return false;
   const w=r.workshop;
   if(w===undefined)return true;
   if(!w||typeof w!=='object'||Array.isArray(w))return false;
   const p=w.pawn;
   if(w.kiln!==undefined&&(!w.kiln||w.shift||typeof w.kiln.mold!=='boolean'||!sane(w.kiln.mask,w.kiln.mold?1:3)))return false;
   if(p!==undefined&&(!p||!Gear.craftable(p.id)||r.pack?.bag?.includes(p.id)||!sane(p.due,2005)||!sane(p.work,4)||
      !optional(p.temper,6)||p.temper!==undefined&&!Gear.validSmith(p.id,p.temper)))return false;
   if(w.book!==undefined&&(!w.book||typeof w.book!=='object'||!Object.entries(w.book).every(([id,item])=>String(+id)===id&&Gear.craftable(+id)&&
     item&&optional(item.departed,2000)&&Array.isArray(item.owners)&&item.owners.length>0&&item.owners.length<=4&&item.owners.every(x=>x&&
     typeof x.mark==='string'&&x.mark.length<=30&&typeof x.who==='string'&&x.who.length<=100&&sane(x.age,2000)))))return false;
   return optional(w.seal,3)&&optional(w.rust,3)&&optional(w.buyer,2)&&optional(w.pitch,3)&&optional(w.used,64)&&optional(w.edge,7)&&
     (w.news===-1||optional(w.news,16))&&numbers(w.answers,2,3)&&numbers(w.study,2,4)&&(w.study===undefined||w.study.length===2)&&numbers(w.fixed,2,2)&&
     ['delivery','sword','relic','cargo','mine','shift','barter'].every(k=>w[k]===undefined||typeof w[k]==='string'&&w[k].length<=350)
 }
 return {open,show,live,go,valid,settle,history,stamp,sign,sold}
})();

'use strict';
// Positive keys are equipment IDs, negative keys follow Stock's existing keep-list.
const TravelPouch=(()=>{
 const presets=['Để rèn','Chờ bán','Làm quà'];
 let current,filter=[];
 const info=()=>s.pouch||{pins:[],tags:{},names:presets};
 const fit=key=>key>=0?sane(key,Gear.items.length):sane(-1-key,Stock.wares.length);
 const owned=key=>key>=0?s.pack.bag.includes(key):!!s.storage.count[-1-key];
 const name=key=>key>=0?Gear.items[key][0]:Stock.wares[-1-key][0];
 const art=key=>key>=0?Gear.gem(0,key):Stock.wareArt(-1-key);
 const marks=key=>info().tags[key]||[];
 const list=(xs,max,fn)=>Array.isArray(xs)&&xs.length<=max&&new Set(xs).size===xs.length&&xs.every(fn);
 function valid(r){
   const p=r.pouch;
   return p===undefined||!!p&&list(p.pins,4,fit)&&list(p.names,16,n=>typeof n==='string'&&n.trim()&&n.length<=24)&&
     p.tags&&typeof p.tags==='object'&&!Array.isArray(p.tags)&&Object.entries(p.tags).every(([key,tags])=>
       String(+key)===key&&fit(+key)&&list(tags,16,i=>sane(i,p.names.length)))
 }
 function init(){
   if(current!==s){current=s;filter=[]}
   return info()
 }
 function visible(key){
   init();
   return filter.every(id=>marks(key).includes(id))
 }
 function badge(key){
   return '<div class="pouchBadge">'+btn('pouchEdit:'+key,marks(key).map(i=>esc(info().names[i])).join(' · ')||'Nhãn và ghim','pin')+'</div>'
 }
 function bar(){
   const p=init();
   return '<div class="pouchBar">'+(p.pins.length?'<div class="pouchPins">'+p.pins.map(key=>
     '<button data-do="pouchEdit:'+key+'" class="'+(owned(key)?'':'pouchEmpty')+'"><span class="gearIcon">'+art(key)+'</span><b>'+esc(name(key))+'</b>'+
     (owned(key)?'':'<small>Hết · Tìm nơi bổ sung</small>')+'</button>').join('')+'</div>':'')+
     '<details'+(filter.length?' open':'')+'><summary>Lọc theo nhãn · '+filter.length+'/2 · Ghim '+p.pins.length+'/4</summary><div class="pouchTabs">'+
     p.names.map((n,k)=>'<button data-do="pouchFilter:'+k+'" aria-pressed="'+filter.includes(k)+'" '+(filter.length>=2&&!filter.includes(k)?'disabled':'')+'>'+esc(n)+'</button>').join('')+
     btn('pouchClear','Bỏ lọc','','',!filter.length)+'</div><small>Hiện món có đủ các nhãn đã chọn. Dấu giữ chống bán được quản lý riêng.</small></details></div>'
 }
 let selected;
 function edit(key,focus='',note=''){
   const p=init(),pinned=p.pins.includes(key),live=owned(key);
   selected=key;modal='pouch';
   dlg.innerHTML='<div class="spread modalHead"><h2>'+esc(name(key))+'</h2>'+ib('close','close','Đóng')+'</div>'+
     '<section class="artisan"><small>'+(s.storage.kept?.includes(key)?'Đã giữ chống bán':'Nhãn không thay thế dấu giữ chống bán.')+'</small>'+
     btn('pouchPin',pinned?'Bỏ ghim':p.pins.length>=4?'Bỏ một ghim trước':'Ghim vào túi đi đường','pin','',!pinned&&p.pins.length>=4)+
     (live?(key>=0?btn('pouchOpen','Xem trang bị','bag'):btn('pouchUse','Dùng từ túi · Còn '+s.storage.count[-1-key],'pill')):
       btn('pouchFind','Tìm nơi bổ sung','store'))+
     '<div class="pouchTabs">'+p.names.map((n,k)=>'<button data-do="pouchTag:'+k+'" aria-pressed="'+marks(key).includes(k)+'">'+esc(n)+'</button>').join('')+'</div>'+
     '<label>Nhãn mới <input name="pouchName" autocomplete="off" maxlength="24" placeholder="Tặng A Lam…"></label>'+
     btn('pouchAdd','Thêm và gắn nhãn','','',p.names.length>=16)+
     (p.names.length>presets.length?'<details><summary>Xóa nhãn tự đặt</summary>'+p.names.slice(presets.length).map((n,k)=>btn('pouchDelete:'+(k+presets.length),'Xóa '+esc(n))).join('')+'</details>':'')+
     (note?'<span role="status">'+esc(note)+'</span>':'')+'</section>';
   if(!dlg.open)dlg.showModal();
   dlg.querySelector('[data-do="'+(focus||'pouchPin')+'"]:enabled')?.focus({preventScroll:true})
 }
 function find(key){
   dlg.close();Desk.go('tab-market');Desk.go('mart-buy');Stock.reset();Desk.searchShop(name(key));render();
   if(!Bazaar.goods('buy').some(x=>x.name===name(key)&&x.stock.n)){
     notify(key>=0?(Gear.isPet(key)?'Tìm trứng trong ổ ấp hoặc ở chợ khác.':'Thử tìm bản vẽ ở chợ khác hoặc xem Xưởng chế tác.'):
       -1-key>=27?'Mở Chế tác → Luyện đan.':'Chợ này chưa có. Thử phiên mới hoặc chợ vùng khác.')
   }
 }
 function toggle(values,i,cap){
   const idx=values.indexOf(i);
   if(idx>=0)values.splice(idx,1);
   else if(values.length<cap)values.push(i)
 }
 function go(id,i){
   if(!id.startsWith('pouch'))return false;
   if(!alive()||s.battle||!Desk.is('bag'))return true;
   const p=init();
   if(!dlg.open){
     if(id==='pouchEdit'&&fit(i)&&(owned(i)||p.pins.includes(i)))edit(i);
     if(id==='pouchClear'||id==='pouchFilter'&&sane(i,p.names.length)){
       if(id==='pouchClear')filter=[];
       else toggle(filter,i,2);
       render();
       const el=document.querySelector('.pouchBar details');
       if(el){el.open=true;el.querySelector('[data-do="pouchFilter:'+i+'"]')?.focus({preventScroll:true})}
     }
     return true
   }
   if(modal!=='pouch'||current!==s)return true;
   const key=selected;
   if(id==='pouchFind'){find(key);return true}
   if((id==='pouchOpen'||id==='pouchUse')&&owned(key)){
     dlg.close();Stock.go(key>=0?'bagView':'consume',key>=0?key:-1-key);return true
   }
   const next=s.pouch??={pins:[],tags:{},names:[...presets]};
   if(id==='pouchDelete'&&i>=presets.length&&sane(i,next.names.length)){
     askGame('Xóa nhãn “'+next.names[i]+'”?','Gỡ nhãn này khỏi mọi món. Dấu giữ chống bán và ghim được giữ nguyên.','Xóa nhãn',()=>{
       if(current!==s||!dlg.open||modal!=='pouch'||s.pouch!==next)return;
       const without=ids=>ids.filter(n=>n!==i).map(n=>n>i?n-1:n);
       next.names.splice(i,1);
       for(const k of Object.keys(next.tags))next.tags[k]=without(next.tags[k]);
       filter=without(filter);save();render();edit(key,'pouchAdd','Đã xóa nhãn.')
     });
     return true
   }
   if(id==='pouchPin')toggle(next.pins,key,4);
   else if(id==='pouchTag'&&sane(i,next.names.length))toggle(next.tags[key]??=[],i,16);
   else if(id==='pouchAdd'&&next.names.length<16){
     const label=dlg.querySelector('[name=pouchName]').value.trim().slice(0,24);
     if(!label||next.names.includes(label)){edit(key,'pouchAdd','Nhập nhãn mới, khác các nhãn hiện có.');return true}
     (next.tags[key]??=[]).push(next.names.push(label)-1)
   }else return true;
   save();render();edit(key,id+(Number.isInteger(i)?':'+i:''));
   return true
 }
 return {valid,bar,badge,visible,go}
})();

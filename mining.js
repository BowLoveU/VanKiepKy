'use strict';
const Mining=(()=>{
 // The region and seam numbers are permanent save keys, independent of the current map position.
 const stones=[
  ['Vân mẫu tím','Ngân sa nổi','Thuỷ tinh mắt sóng','Thiết san hô','Tử tâm ngọc'],
  ['Sa kim','Đá mật ong','Hoàng đồng','Hổ phách gió','Kim ô tinh'],
  ['Hắc sa','Thạch anh khói','Thiết xám','Lam sa khoáng','Thiên vẫn thạch'],
  ['Đá tổ ong','Diêm tinh','Vân đồng','Ngọc lưu ly','Cốt long châu'],
  ['Bạch diệp thạch','Thạch nhũ vàng','Thép cát','Thanh phách','Nhật luân ngọc'],
  ['Hồng sa','Đá son','Chu đồng','Xích anh','Tâm núi lửa'],
  ['Bích diệp khoáng','Thạch anh rêu','Trúc thiết','Ngọc mắt mèo','Thanh long tủy'],
  ['Hải sa','Tinh thể băng','Bạch kim','Lam châu','Nguyệt ảnh thạch'],
  ['Đá dải mây','Tuyết tinh','Lôi thiết','Ngọc vân lam','Lôi tâm thạch'],
  ['Phấn thạch','Lưu huỳnh đỏ','Huyền đồng','Thạch anh đào','Phượng huyết ngọc']
 ];
 const name=(region,k)=>stones[region][k],at=(region,k)=>5*region+k;
 const enabled=()=>Free.active();
 const region=()=>Domains.here();
 const title=i=>name(Math.floor(i/5),i%5);
 const count=id=>s.minerals?.stock[id]??0;
 const ore=()=>s.minerals??={stock:Array(50).fill(0),pit:null};
 const capacity=9999,fee=12,cost=[8,13,20,35],types=['cát','tinh thể','kim loại','ngọc','kỳ trân'];
 function valid(r){
   const m=r.minerals;
   if(m===undefined)return true;
   if(r.campaign!==3||!m||!Array.isArray(m.stock)||m.stock.length!==50||!m.stock.every(n=>sane(n,capacity+1)))return false;
   const p=m.pit;
   return p===null||!!p&&sane(p.region,10)&&sane(p.target,20)&&Array.isArray(p.picks)&&p.picks.length<4&&
     new Set(p.picks).size===p.picks.length&&p.picks.every(i=>sane(i,20)&&i!==p.target)
 }
 const tint=['#b8a3f4','#ffc467','#abaed1','#d6b381','#ffdf8b','#ff8962','#7bc899','#72d6ea','#b3c6ff','#ff9eae'];
 function gem(id){
   return '<svg class="oreGem17" aria-hidden="true" viewBox="0 0 48 48" style="color:'+tint[Math.floor(id/5)]+'"><ellipse cx="23" cy="39" rx="21" ry="5" fill="#060e18" opacity=".6"/><g stroke="currentColor" stroke-linejoin="round">'+
     [0,1,2].map((_,j)=>'<g transform="translate('+(j*12+1)+' '+(j===1?2:14)+') rotate('+((j-1)*(12+id%5*3))+' 10 26) scale('+(j===1?1:.7)+')"><path fill="currentColor" d="M3 10L11 1L19 10L17 34L10 38L3 34Z"/><path d="M3 10L11 14V37L3 34Z" fill="#1b132f" opacity=".52"/><path d="M11 14L19 10L17 34L11 37Z" fill="#0e143d" opacity=".25"/><path d="M11 1L11 14L19 10Z" fill="#fff" opacity=".65"/></g>').join('')+
     (id%5===4?'<path fill="#fff4b2" d="M36 1L38 9L46 11L38 13L36 21L34 13L26 11L34 9Z"/>':'')+'</g></svg>'
 }
 function itemArt(label,gearId=null,art=''){
   const key=label.split(' ×')[0].trim();
   const item=Gear.items[gearId];
   const image=art||(item?Gear.gem(item[1],gearId):Stock.supply(key))||
     (/sen|thảo|dược liệu/i.test(key)?Stock.supply('Giỏ sen'):/đan|thuốc/i.test(key)?Stock.supply('Linh đan'):
     /quặng|vật tư|tủy/i.test(key)?Stock.supply('Quặng thô'):/công pháp|quyển|bản vẽ|thư/i.test(key)?Stock.supply('Tàn quyển'):icon('shard'));
   return '<span class="tradeArt17" aria-hidden="true">'+image+'</span>'
 }
 function panel(){
   return enabled()?btn('orePit','Đào khoáng<small>'+esc(Domains.name(region()))+' · '+(s.minerals?.pit?'Tiếp tục dò mạch':'5 loại khoáng')+'</small>','mountain','oreEntry17'):''
 }
 function market(){
   return enabled()?btn('oreMarket','Quầy khoáng · '+esc(Domains.name(region()))+'<small>Mua bán nguyên liệu chế tác</small>','shard','oreEntry17'):''
 }
 function bag(){
   if(!enabled())return '';
   const entries=(s.minerals?.stock||[]).map((n,i)=>n?'<li>'+gem(i)+'<span>'+title(i)+' ×'+n+'</span></li>':'').join('');
   return entries?'<details class="oreVault17"><summary>Nguyên liệu chế tác · Kho khoáng</summary><ul>'+entries+'</ul></details>':''
 }
 let owner,place;
 function show(view,note='',focus=''){
   owner=s;place=region();modal=view;
   const pit=view==='orePit',heading=pit?'Đào khoáng':'Quầy khoáng';
   const scroll=dlg.open?dlg.scrollTop:0;
   dlg.innerHTML='<div class="oreWindow17"><header class="spread modalHead"><div><small>'+esc(Domains.name(place))+' · '+s.coin.toLocaleString('vi-VN')+' linh thạch</small><h2>'+heading+'</h2></div>'+ib('close','close','Đóng')+'</header>'+
    '<p class="oreMessage17" role="status">'+esc(note)+'</p>'+(pit?board():shelf())+bag()+'</div>';
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=scroll;
   const node=focus&&dlg.querySelector('[data-do="'+focus+'"]:enabled');
   (node||dlg.querySelector('.oreWindow17 button:not([data-do=close]):enabled')||dlg.querySelector('[data-do=close]')).focus({preventScroll:true})
 }
 function shelf(){
   return '<p>Nguyên liệu chế tác · Chỉ mua bán khoáng thường tại nơi khai thác. Mỗi lượt trao đổi một viên.</p><div class="oreMarket17">'+
     stones[place].map((label,k)=>{
       const id=at(place,k),n=count(id),price=cost[k];
       return '<article>'+gem(id)+'<div><b>'+label+'</b><small>'+types[k]+' · Có '+n+'</small></div>'+
         (k===4?'<small>Khoáng hiếm · Đào mạch sâu, đấu giá hoặc tìm đá trong sự kiện Sao băng</small>':
           '<div>'+btn('oreBuy:'+id,'Mua · −'+price,'','',s.coin<price||n>=capacity)+btn('oreSell:'+id,'Bán · +'+Math.floor(price/2),'','',!n)+'</div>')+'</article>'
     }).join('')+'</div>'
 }
 function trade(id,buy){
   const k=id%5,n=count(id),price=cost[k];
   if(!sane(id,50)||Math.floor(id/5)!==place||k===4)return false;
   if(buy?(s.coin<price||n>=capacity):!n)return false;
   const delta=buy?-price:Math.floor(price/2);
   if(!Number.isSafeInteger(s.coin+delta))return false;
   s.coin+=delta;ore().stock[id]+=buy?1:-1;
   return (buy?'Đã mua ':'Đã bán ')+title(id)+' · '+(delta>0?'+':'−')+Math.abs(delta)+' linh thạch.'
 }
 const row=n=>Math.floor(n/5),column=n=>n%5;
 function clue(i,p){
   const vertical=row(i)-row(p.target),horizontal=column(i)-column(p.target);
   return [vertical>0?'↑':vertical<0?'↓':'',horizontal>0?'←':horizontal<0?'→':''].join('')
 }
 function direction(i,p){
   return clue(i,p).split('').map(c=>({'↑':'lên','↓':'xuống','←':'trái','→':'phải'})[c]).join(' ')
 }
 function board(){
   const p=s.minerals?.pit,away=p&&p.region!==place;
   const oreList='<ul class="oreList17">'+stones[place].map((n,k)=>'<li>'+gem(at(place,k))+'<span>'+n+(k===4?' · Hiếm':'')+'</span><b>×'+count(at(place,k))+'</b></li>').join('')+'</ul>';
   const intro='<p>Tìm mạch sáng trong bốn nhát. Sau mỗi lần đào trượt, mũi tên chỉ hướng đến mạch. Tìm đúng sẽ nhận khoáng của hàng vừa đào và một kỳ trân.</p>';
   if(away)return '<p>Mạch đang đào nằm ở '+esc(Domains.name(p.region))+'. Quay về để tiếp tục hoặc bỏ mạch cũ.</p>'+btn('oreLeave','Bỏ mạch cũ')+oreList;
   const full=stones[place].some((_,k)=>count(at(place,k))>=capacity);
   const grid='<div class="oreBoard17">'+Array.from({length:20},(_,i)=>{
     const opened=p?.picks.includes(i);
     const label='Hàng '+(row(i)+1)+', cột '+(column(i)+1)+' · '+name(place,row(i))+(opened?' · Hướng '+direction(i,p):'');
     return btn('oreDig:'+i,opened?clue(i,p):'<span aria-hidden="true"></span>','','oreRock17 rock'+(i*7+place)%5,!p||opened,label)
   }).join('')+'</div>';
   const action=p?'<div class="spread"><b>Còn '+(4-p.picks.length)+' nhát</b>'+btn('oreLeave','Bỏ mạch')+'</div>':
    btn('oreStart',full?'Kho khoáng đầy':s.coin<fee?'Thiếu '+(fee-s.coin)+' linh thạch':'Mở mạch · −'+fee+' linh thạch','','primary',full||s.coin<fee);
   return intro+action+grid+'<small>Bốn hàng đầu bảng khoáng bên dưới ứng với bốn hàng đá. Khoáng hiếm không bán ở chợ.</small>'+oreList
 }
 function strike(i){
   const p=s.minerals?.pit;
   if(!p||p.region!==place||!sane(i,20)||p.picks.includes(i))return false;
   const struck=i===p.target,k=row(i),id=at(place,k),rare=at(place,4);
   if(struck){
     if(count(id)>=capacity||count(rare)>=capacity)return false;
     ore().stock[id]++;ore().stock[rare]++;ore().pit=null;
     return 'Đã mở mạch · '+title(id)+' +1 · '+title(rare)+' +1.'
   }
   if(p.picks.length===3){
     ore().pit=null;
     return 'Hết nhát. Mạch nằm ở hàng '+(row(p.target)+1)+', cột '+(column(p.target)+1)+'.'
   }
   p.picks.push(i);
   return 'Hàng '+(row(i)+1)+', cột '+(column(i)+1)+' · Dò về hướng '+direction(i,p)+'.'
 }
 function settle(cmd,i){
   if(modal==='oreMarket'){
     if(cmd==='oreBuy'||cmd==='oreSell')return trade(i,cmd==='oreBuy');
     return false
   }
   if(cmd==='oreStart'&&!s.minerals?.pit&&s.coin>=fee&&!stones[place].some((_,k)=>count(at(place,k))>=capacity)){
     s.coin-=fee;ore().pit={region:place,target:rand(20),picks:[]};
     return 'Đã mở mạch · −'+fee+' linh thạch. Chọn một ô để bắt đầu.'
   }
   if(cmd==='oreDig')return strike(i);
   if(cmd==='oreLeave'&&s.minerals?.pit){ore().pit=null;return 'Đã bỏ mạch, không hoàn phí.'}
   return false
 }
 function go(id,i){
   if(!['orePit','oreMarket','oreBuy','oreSell','oreStart','oreDig','oreLeave'].includes(id))return false;
   if(!enabled()||mode!=='play'||!alive()||s.battle||Road.compulsory()||s.outcome16||s.victory18||gamePrompt.open)return true;
   if(!dlg.open){
     if(id==='orePit'&&Desk.is('roam')||id==='oreMarket'&&Desk.is('market'))show(id);
     return true
   }
   if(owner!==s||place!==region()||!['oreMarket','orePit'].includes(modal))return true;
   const attempt=()=>{
     if(owner!==s||place!==region()||!dlg.open||!['oreMarket','orePit'].includes(modal))return;
     const note=tradeOnce(()=>{
       const text=settle(id,i);
       if(!text)return false;
       if(id!=='oreDig'||!s.minerals.pit)log(modal==='orePit'?'Đào khoáng':'Quầy khoáng',text);
       return text
     });
     if(note){const view=modal;render();show(view,note,id==='oreDig'?'oreDig:'+((i+1)%20):id+':'+i)}
   };
   if(id==='oreLeave')askGame('Bỏ mạch đang đào?','Mất các manh mối đã dò và không được hoàn phí.','Bỏ mạch',attempt);
   else attempt();
   return true
 }
 // Common seams of the same kind are interchangeable. A local seam is used first.
 function supply(id,grade){
   if(!enabled()||grade<2)return [];
   const wanted=[id%4];if(grade>=3)wanted.push(4);
   return wanted.map(k=>{
     const home=region();
     let source=at(home,k);
     for(let i=1;i<10&&!count(source);i++)source=at((home+i)%10,k);
     return {id:source,n:1,label:title(source),kind:types[k],missing:!count(source)}
   })
 }
 function spend(parts){
   if(parts.some(part=>count(part.id)<part.n))return false;
   for(const part of parts)ore().stock[part.id]-=part.n;
   return true
 }
 function meteor(site){
   if(!enabled())return null;
   const id=at(Domains.of(site),4);
   return {id,label:title(id)+' ×1',full:count(id)>=capacity}
 }
 function grant(id){
   if(!enabled()||!sane(id,50)||id%5!==4||count(id)>=capacity)return false;
   ore().stock[id]++;return true
 }
 return {valid,panel,go,supply,spend,market,bag,name,itemArt,title,gem,count,grant,capacity,meteor}
})();

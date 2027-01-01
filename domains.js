'use strict';
// Stable site numbers also identify old travel, half-steps, trade stock and story stamps.
const Domains=(()=>{
 const groups=[[0,6],[9,10],[2,8],[4,1],[14],[11],[12,13],[7],[5],[3,15]];
 const names=['Trung tâm','Tuyết Quan','Thanh Trúc','Thạch Khê','Hắc Sa','Ngọc Hư','Đào Nguyệt','Tinh La','Xích Hà','Long Uyên'];
 const name=r=>names[r],site=r=>groups[r][0],of=i=>groups.findIndex(g=>g.includes(i)),here=()=>of(Road.here());
 const region=r=>r===0?'Trung tâm':r<5?'Tây vực':'Đông vực';
 // Keep region zero in saves and orders. Its visible number follows the original nine.
 const number=r=>r||groups.length;
 
 let run,focus=null,classic=false;
 function reset(){run=s;focus=null;classic=false}
 function selected(){if(run!==s)reset();return focus}
 function onRoad(){if(run!==s)reset();return classic}
 const seal=(x,y)=>'left:'+x+'%;top:'+y+'%';
 // The painted land and its keyboard-accessible marker open the same district.
 if(typeof document!=='undefined')document.addEventListener('click',e=>{
   const land=e.target.closest?.('.domWorld [data-region]');
   if(land)land.closest('.domWorld').querySelector('[data-do="domZoom:'+land.dataset.region+'"]')?.click()
   const town=e.target.closest?.('.domDistrict:not(.domHall) [data-town]');
   if(town)town.closest('.domDistrict').querySelectorAll('.domStops button')[town.dataset.town]?.click()
 });
 function overview(){
   const marks=groups.map((sites,r)=>{
     const [x,y]=DomainArt.point(r),local=here()===r;
     const note=sites.includes(Orders.target())?'Giao thư':local?'Đang ở đây':'';
     const label=number(r)+' · '+name(r)+(note?' · '+note:'');
     return '<button data-do="domZoom:'+r+'" aria-label="'+label+'" title="'+label+'" '+(local?'aria-current="location"':'')+' class="domMark'+(local?' domHere':'')+'" style="'+seal(x/12.4,y/6.8)+'"><i>'+number(r)+'</i><b>'+name(r)+'</b></button>'
   }).join('');
   return '<div class="domChart domWorld">'+DomainArt.sheet(null,'ocean17')+marks+
    '<button class="domFerry" data-do="trip:6" data-site="6" style="'+seal(30.5,19.4)+'" aria-label="Đảo lớn · Cồn Trăng">'+icon('boat')+'</button></div>'
 }
 function map(r,hall=false){
   const houses=Houses.list(r);
   const [cx,cy]=DomainArt.point(r);
   const nodes=houses.map((h,j)=>{
     const angle=(j-1)*2*Math.PI/(houses.length-1);
     const x=j===0?50:50+Math.sin(angle)*32;
     const y=j===0?50:47-Math.cos(angle)*29;
     const leader='<span aria-hidden="true" class="domLeader" style="--label-x:'+x+'cqw;--label-y:'+y+'cqh;'+DomainArt.pin(r,j)+'"></span>';
     const title=h.name+' · '+Houses.tiers[h.tier]+(h.mine?' · Bản môn':'');
     return leader+'<button class="domHouse'+(h.mine?' domMine':'')+'" data-do="houseVisit:'+h.id+'" aria-label="'+esc(title)+'" title="'+esc(title)+'" style="'+seal(x,y)+';--tier:'+h.tier+'"><i>'+icon('hall')+'</i><b>'+esc(h.name)+'</b></button>'
   }).join('');
   const mines=btn('domVein:'+r,'Mỏ','mountain','domVein');
   const story=btn('domStory:'+r,'Chuyện','book','domStory');
   const stops=hall?'':'<div class="domStops">'+groups[r].map(i=>
     btn('trip:'+i,Free.sites[i][0],i===Road.here()?'pin':'boat','',false,(i===Road.here()?'Đang ở ':'Đi đến ')+Free.sites[i][0])).join('')+'</div>';
   const plot='<div class="domPlot">'+DomainArt.sheet(r,hall?'hall17':'district17',houses.length)+nodes+'</div>';
   return '<div class="domChart domDistrict'+(hall?' domHall':'')+'" style="--origin:'+cx/12.4+'% '+cy/6.8+'%">'+plot+mines+stops+story+'</div>'
 }
 function siteLinks(r){
   return groups[r].map(i=>{
     const q=Road.quote(i,0),at=Road.here()===i,walk=Road.quote(i,1);
     const fare=at?'Đang ở đây':'Phi chu · '+q.years+' năm · '+q.cost+' linh thạch';
     const foot=at?'':'<small>Bộ hành · '+(walk.lock||walk.years+' năm · Miễn phí')+'</small>';
     return '<button data-do="trip:'+i+'" data-site="'+i+'" class="'+(at?'domLocal':'domTravel')+'">'+icon(at?'pin':'boat')+
       '<span><b>'+(at?'':'Đi đến ')+Free.sites[i][0]+'</b><small>'+esc(Frontier.owner(i).name)+'</small><small>'+fare+'</small>'+foot+'</span>'+(at?'':icon('next'))+'</button>'
   }).join('')
 }
 function deposits(r){
   const home=r===here();
   const stones=Array.from({length:5},(_,k)=>Mining.name(r,k)).join(' · ');
   return '<details class="domDeposits"><summary>'+icon('mountain')+' Khoáng mạch · 5 loại</summary><p>'+esc(stones)+'</p>'+
    (home?btn('domDig','Vào Đào khoáng','mountain'):siteLinks(r))+'</details>'
 }
 const posts=['Sơn Hà','Tinh La Điện'];
 function valid(r){
   const v=r.estates17;
   if(v===undefined)return true;
   if(r.campaign!==3||!v||typeof v!=='object'||Array.isArray(v))return false;
   return Object.entries(v).every(([k,t])=>String(+k)===k&&sane(+k,20)&&t&&(sane(t.owner,16)||t.owner===90||sane(t.owner,60)&&t.owner>=20)&&sane(t.since,r.age+1)&&Number.isInteger(t.last)&&sane(t.last+1,r.age+2))
 }
 function lease(r,k){
   const h=Houses.mine(),key=r*2+k,t=s.estates17?.[key];
   const own=h&&h.region===r&&t?.owner===h.id;
   
   const cost=k?90:60,qty=k?3:5;
   const reason=!h?'Cần gia nhập tông môn':h.region!==r?'Ngoài lãnh thổ bản môn':r!==here()?'Cần đến lãnh thổ này':
     own?t.last===s.age?'Đã khai thác năm nay':!materialsFit(s,s.ore+(k?0:qty),s.herb+(k?qty:0))?'Kho đã đầy':'':
     WarCouncil.rank()!==4?'Chỉ Tông chủ được chiếm đóng':s.frontier?.last===s.age?'Đã ra lệnh năm nay':s.coin<cost?'Thiếu '+(cost-s.coin)+' linh thạch':'';
   const owner=t?Houses.list(r).find(x=>x.id===t.owner)?.name:null;
   return {h,key,t,own,cost,qty,reason,owner}
 }
 function resources(r){
   return '<div class="domPosts">'+posts.map((p,k)=>{
     const {key,own,owner,qty,cost,reason}=lease(r,k);
     return '<section><b>'+icon(k?'shard':'mountain')+p+'</b><small>'+(owner?esc(owner):'Chưa có chủ')+' · '+qty+(k?' sen':' quặng')+'/năm</small>'+
       btn('domClaim:'+key,reason||(own?'Khai thác':(owner?'Đổi chủ':'Chiếm đóng')+' · −'+cost+' linh thạch'),'','',!!reason)+'</section>'
   }).join('')+'</div>'
 }
 function occupy({key,cost,h,t}){
   s.coin-=cost;
   (s.estates17??={})[key]={owner:h.id,since:s.age,last:t?.last??-1};
   const msg=h.name+' trấn giữ '+posts[key%2]+' · −'+cost+' linh thạch';
   Frontier.state().report=msg;
   log(posts[key%2]+' · '+name(h.region),msg);
   return msg
 }
 function claim(i){
   const r=Math.floor(i/2),k=i%2;
   if(!sane(i,20)||!canView(r))return;
   const quote=lease(r,k),{t,own,qty,reason}=quote;
   if(reason)return notify(reason);
   const message=tradeOnce(()=>{
     if(!own){
       Frontier.state().last=s.age;
       return occupy(quote)
     }
     s[k?'herb':'ore']+=qty;t.last=s.age;
     const msg='Nhận '+qty+(k?' sen':' quặng');
     log(posts[k]+' · '+name(r),msg);return msg
   });
   if(message){render();notify(message)}
 }
 function island(){
   return '<details class="domNorth"><summary>'+icon('boat')+' Ba đảo phía bắc</summary><p><b>Cồn Trăng</b> đón thuyền. Vân Hải Các điều phối hai đảo cấm cập bến. Mỗi năm thu 5 quặng ở đảo Thiết Sa và 3 sen ở đảo Ngọc Liên, cộng 8 vật tư vào kho Vân Hải Các.</p>'+btn('trip:6','Xem đường tới Cồn Trăng','boat')+'</details>'
 }
 function annual(){
   if(!Free.active())return;
   const h=Houses.mine();
   if(h?.id===0&&s.order20?.hall29){
     const hall=s.order20.hall29;
     if(Number.isInteger(hall.stock))HallCouncil.stock(hall,8)
   }
 }
 function view(layer,stories){
   let r=selected();
   if(classic)return Landscape.view(layer,stories).replace('<h2>Địa đồ</h2>',btn('domWorld','Tam vực','map'));
   const arrived=RouteStudy.takeArrival();
   if(arrived!==null)r=focus=of(arrived);
   const overviewMode=r===null;
   const place=overviewMode?here():r;
   const header=overviewMode?'<h2>Địa đồ</h2>':btn('domWorld','Tam vực','back');
   const mapBody=overviewMode?overview():map(place);
   const houses=Houses.list(place),house=houses.find(h=>h.tier===2);
   const label=number(place)+' · '+name(place)+(place?' · '+region(place):'');
   return '<section class="atlas23 domAtlas"><header class="domBar">'+header+RouteStudy.heading()+HiddenRealms.launcher()+btn('domRoad','Lộ trình')+'</header>'+
    '<div class="domScroll"><div class="domMap"><div class="domCanvas">'+mapBody+RouteStudy.effects()+'</div>'+
    (overviewMode?'<div class="domKey"><span>Tây vực · 4</span><span>Trung tâm · 1</span><span>Đông vực · 5</span></div>':'')+
    '</div><div class="domMeta"><div class="domTitle"><h3 tabindex="-1">'+label+'</h3>'+btn('skyRace','Bảng Thiên kiêu','crown')+'</div>'+
    '<div class="domRoutes">'+siteLinks(place)+'</div>'+Festivals.panel(place)+
    '<p>'+icon('hall')+' '+esc(house.name)+' · '+houses.length+' tông môn</p>'+
    (place===0?island():'')+deposits(place)+
    (overviewMode?'':Houses.directory(place)+resources(place))+'</div></div></section>'
 }
 function canView(r){return Desk.is('guild')?Houses.mine()?.region===r:Desk.is('map')&&selected()===r&&!classic}
 function detail(id,r){
   const mine=id==='domVein';
   const events=mine||!Desk.is('map')?'':Atlas.news().filter(x=>groups[r].includes(x.i)&&!x.done)
     .map(x=>btn('atlasPreview:'+x.i,x.title+' · '+Free.sites[x.i][0]+' · Còn '+Atlas.left()+' năm',x.glyph)).join('');
   const text=mine?deposits(r):groups[r].map(i=>'<p><b>'+Free.sites[i][0]+'</b> · '+Free.sites[i][4]+(Free.stamped(i)?' · Đã ghi':'')+'</p>').join('')+events+siteLinks(r);
   modal='domDetail';dlg.innerHTML='<div class="spread modalHead"><h2>'+name(r)+'</h2>'+ib('close','close','Đóng')+'</div>'+text;
   if(mine)dlg.querySelector('details').open=true;
   dlg.showModal()
 }
 function go(id,i){
   if(!Free.active()||!id.startsWith('dom'))return false;
   if(!alive()||s.battle)return true;
   if((!Desk.is('map')&&!Desk.is('guild'))||s.outcome16||s.victory18||Road.compulsory()||dlg.open&&modal!=='domDetail')return true;
   if(id==='domDig'){
     if(!canView(here())&&!(Desk.is('map')&&selected()===null&&!classic))return true;
     if(dlg.open)dlg.close();
     window.go('tab-roam');Reading.finishIn(app);window.go('orePit');return true
   }
   if(dlg.open)return true;
   if(id==='domClaim'){claim(i);return true}
   if((id==='domStory'||id==='domVein')&&canView(i)){detail(id,i);return true}
   if(!Desk.is('map'))return true;
   const previous=selected();
   if(id==='domZoom'&&sane(i,10)&&!classic){
     focus=i;Road.setLayer(0);
   }else if(id==='domWorld'||id==='domRoad'){
     classic=id==='domRoad';focus=null
   }else return true;
   render();
   const target=app.querySelector(id==='domWorld'&&previous!==null?'[data-do="domZoom:'+previous+'"]':'.domBar button,.heading21 button');
   target?.focus({preventScroll:true});return true
 }
 return {name,site,here,of,region,view,reset,onRoad,resources,lease,occupy,map,go,valid,annual}
})();

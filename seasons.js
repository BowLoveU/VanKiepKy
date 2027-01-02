'use strict';
// Optional routes in the free campaign. The ordinary map and travel quotes stay intact.
const Seasons=(()=>{
 const routes=[
   {name:'Như thường lệ',summary:'Đi theo các đường cũ trên địa đồ.'},
   {name:'Mùa nước lớn',to:4,item:'herb',label:'sen',out:'Chở thuốc theo con nước',back:'Đưa thuyền hái sen về bến',
    bonus:{good:1},summary:'Bến Sa Vân ↔ Lâm Khê. Giao 2 sen lấy tiền công và công đức. Lượt về hái bù 2 sen.',
    outward:'Nước ngập ngang hàng rào. Đứa bé ngồi trên nóc bếp chìa xuống một chiếc rá. Ngươi đặt thuốc vào, đợi nó kéo lên rồi mới tháo dây neo.',
    home:'Thuyền lướt qua bờ ruộng chìm. Bà lão lái đò chỉ ngươi chỗ cuống sen còn rung dưới nước. Khi cập bến, trong rá đã có hai đóa.'},
   {name:'Đường núi khai thông',to:1,item:'ore',label:'quặng',out:'Hộ tống xe quặng',back:'Theo thợ mỏ xuống núi',
    bonus:{atk:1},summary:'Bến Sa Vân ↔ Thạch Môn. Giao 2 quặng lấy tiền công và công lực. Lượt về nhặt bù 2 quặng.',
    outward:'Giữa dốc đá, chốt trục bật ra. Ngươi ghé vai giữ cả xe cho người thợ đóng lại chốt. Tới cửa thành, trên vai áo còn nguyên một vệt son của càng xe.',
    home:'Người thợ già gõ búa lên vách đá hai lần. Nghe tiếng thứ hai đục hơn, ngươi cúi xuống nhặt hai mẩu quặng vừa lộ ra dưới chân.'}
 ];
 function valid(r){
   return (r.season===undefined||r.campaign===3&&Number.isInteger(r.season)&&sane(r.season,routes.length))&&RouteRumor.valid(r)&&RouteMark.valid(r,routes[r.season]?.to)
 }
 const preview=i=>(i?'Mưu sinh · 4 tháng mỗi lượt. ':'')+routes[i].summary;
 function picker(d){
   if(d.campaign!==3)return '';
   const selected=d.season||0;
   return '<div class="seasonPick"><label for="seasonChoice">Thời cuộc</label>'+
     '<select id="seasonChoice" aria-describedby="seasonInfo">'+routes.map((r,i)=>'<option value="'+i+'" '+(i===selected?'selected':'')+'>'+r.name+'</option>').join('')+
     '</select><p id="seasonInfo" aria-live="polite">'+preview(selected)+'</p></div>'
 }
 document.addEventListener('change',e=>{
   if(e.target.id!=='seasonChoice'||mode!=='setup'||step!==3||draft.campaign!==3)return;
   const i=Number(e.target.value);
   if(!sane(i,routes.length))return;
   draft.season=i;
   document.getElementById('seasonInfo').textContent=preview(i)
 });
 function route(choice){
   if(!Free.active()||!s.season)return null;
   const r=routes[s.season],site=Road.here();
   if(site!==0&&site!==r.to)return null;
   const out=site===0,to=out?r.to:0;
   const gain=out?{[r.item]:-2,coin:wage(),...r.bonus}:{[r.item]:2};
   const lock=Road.compulsory()||s.wander?.scene24||s.outcome16||s.victory18?'Hãy hoàn tất việc đang dở':
     s.roadTarget!=null||s.free.half!=null?'Đi hết chặng đang dở trước':
     s.age+1>Road.last()?'Không đủ thọ nguyên':out&&s[r.item]<2?'Cần 2 '+r.label+' để giao':'';
   return RouteRumor.adapt({to,gain,lock,title:out?r.out:r.back,story:out?r.outward:r.home},r,choice)
 }
 function job(){
   const trip=route();
   if(!trip)return null;
   return ['act:9',trip.title+' → '+Road.all()[trip.to],trip.lock||gains(trip.gain),'map',!!trip.lock]
 }
 function ask(confirm,proceed,choice){
   const trip=route(choice);
   if(!trip||trip.lock)return;
   const owner=s,prior=s.routeRumor;
   confirm(trip.title,'Từ '+Road.at()+' tới '+Road.all()[trip.to]+' · 4 tháng · '+(trip.note?gains(route().gain)+trip.note:gains(trip.gain)),'Khởi hành · 4 tháng',()=>{
     const live=route(choice);
     if(owner===s&&prior===s.routeRumor&&live&&!live.lock&&live.to===trip.to&&Desk.is('work'))proceed()
   },null,Calendar22.cost.route)
 }
 function travel(choice){
   const trip=route(choice);
   if(!trip||trip.lock||!Desk.is('work'))return;
   if(trip.next)s.routeRumor=trip.next;
   Free.move(trip.to);
   Road.mark();
   s.excursion=null;
   year(trip.title+' · '+Road.at(),trip.story,trip.gain,0,Calendar22.cost.route)
 }
 function mapRoute(layer){
   if(layer!==0||!Free.active()||!s.season)return null;
   return routes[s.season]
 }
 function mapEntry(layer){
   const r=mapRoute(layer);
   if(!r)return '';
   const trip=route(),place=Road.all()[r.to];
   const note=trip?(trip.lock||trip.title+' · 4 tháng'):'Đến Bến Sa Vân hoặc '+place+' để nhận việc';
   return btn(trip?'tab-work':'trip:0','<span><b>'+r.name+'</b><small>Sa Vân ↔ '+place+' · '+note+'</small></span><strong>'+(trip?'Mưu sinh':'Xem bến')+'</strong>',s.season===1?'boat':'mountain','dest21 seasonRoute')
 }
 const markAction=row=>s.season?RouteMark.action(row,routes[s.season].to):'';
 function askMark(confirm){
   if(Free.active()&&s.season)RouteMark.ask(confirm,routes[s.season].to)
 }
 return {mapRoute,mapEntry,valid,picker,job,ask,travel,markAction,askMark,panel:()=>RouteRumor.panel(route()),question:()=>RouteRumor.question(route())}
})();

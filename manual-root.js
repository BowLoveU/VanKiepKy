'use strict';
// Each major realm keeps a snapshot. Changing books never recalculates an older seal.
const ManualRoot=(()=>{
 const weights=[2,3,5,8],routes=['Kiếm ấn','Tĩnh ấn'];
 function value(d){
   const a=d.books[d.main],b=d.books[d.second];
   return a?weights[a.g]+Math.floor(a.r/2)+(b?Math.ceil(weights[b.g]/2)+Number(b.r===4):0):0
 }
 function valid(r){
   const d=r.dao;
   if(!d)return true;
   const seals=d.imprints;
   return (d.imprintMode===undefined||sane(d.imprintMode,2))&&(seals===undefined||
    Array.isArray(seals)&&seals.length<=6&&seals.every((x,i)=>x&&sane(x.level,r.level+1)&&x.level>(seals[i-1]?.level||0)&&
     sane(x.id,d.books.length)&&sane(x.path,2)&&sane(x.points,16)&&x.points>=2))
 }
 function total(path){
   return (s.dao?.imprints||[]).reduce((n,x)=>n+(x.path===path?x.points:0),0)
 }
 function condense(){
   const d=s.dao,path=d.imprintMode||0,points=value(d);
   if(!points||d.imprints?.at(-1)?.level>=s.level)return '';
   (d.imprints??=[]).push({level:s.level,id:d.main,path,points});
   return ' · '+routes[path]+' +'+points+' từ '+Dao.names[d.main]
 }
 function choose(i){
   if(!sane(i,2)||!Desk.is('manual')||Road.compulsory()||dlg.open||s.level===6||s.dao.main<0)return;
   s.dao.imprintMode=i;save();render();
   const card=app.querySelector('.root09');if(card)card.open=true
 }
 function panel(){
   const d=s.dao,path=d.imprintMode||0,points=value(d);
   const history=(d.imprints||[]).map(x=>'<small>Bậc '+(x.level+1)+' · '+Dao.names[x.id]+' · '+routes[x.path]+' +'+x.points+'</small>').join('');
   return '<details class="path09 root09"><summary>Căn cơ công pháp · +'+total(0)+' công · +'+total(1)+' tu vi/năm bế quan</summary>'+
     (s.level<6?'<p>Khi vượt đại cảnh giới, kết '+routes[path]+' từ bộ đang luyện. Mỗi điểm tăng 1 công khi ra đòn hoặc 1 tu vi mỗi năm bế quan. Đổi hướng miễn phí trước khi đột phá.</p><div class="row">'+
       routes.map((t,i)=>btn('rootChoice:'+i,(path===i?'✓ ':'')+t+' · +'+points+(i?' tu vi':' công'),'',i===path?'primary':'')).join('')+'</div>':'')+
     '<small>Linh → Huyền → Địa → Thiên cho 2 → 3 → 5 → 8 điểm. Bộ chính thêm 1 ở Đại thành và 1 ở Tông sư. Bộ phụ thêm nửa điểm phẩm làm tròn lên, thêm 1 ở Tông sư. Ấn đã kết giữ suốt kiếp.</small>'+history+'</details>'
 }
 return {choose,panel,valid,condense,total}
})();

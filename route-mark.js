'use strict';
const RouteMark=(()=>{
 const keepsakes={
  1:[
   {item:'bát cơm',home:'Bên sổ của rơi có chiếc bát bà lái đò tặng ngươi. Ai lỡ chuyến cũng được xới một bát cơm. Ông lái đò chỉ ghi tên những người quay lại góp gạo.',
    away:'Chiếc bát của bà lái đò úp trên cọc tre bên đầm. Mỗi khi nước dâng đến vành bát, đám trẻ lại chèo đi đón các cụ ở xóm Đình.'},
   {item:'hạt sen',home:'Từ hạt sen ngươi vùi xuống bãi, một vạt sen đã mọc tới chân cầu. Bà lái đò để dành bông nở đầu tiên cho đứa trẻ tự chèo đến lớp.',
    away:'Hai hàng sen mọc dọc luồng đi học. Đứa bé ngồi mũi thuyền tách một hạt đưa ngươi. “Thầy bảo trồng tiếp tới xóm bên.”'}
  ],
  2:[
   {item:'túi than',home:'Túi than của người giữ lò treo dưới mái quán nước. Người xuống núi bỏ vào một hòn, người lên núi lấy một hòn ủ trong lồng sưởi.',
    away:'Bên cửa lò Đông, chiếc túi ngươi để lại đựng đầy than trắng nét phấn. Mỗi người ra khỏi lò tự tay gạch một nét. Người giữ lò đếm xong mới về ăn cơm.'},
   {item:'nút dây',home:'Người thợ trẻ nhận ra nút dây bên cọc neo. Anh tháo đòn gánh, ngồi xuống dạy lũ trẻ cách thắt bằng một tay, tay kia vẫn giữ chặt mạn thuyền.',
    away:'Ở miệng giếng cạn, mỗi bậc thang dây đều thắt theo nút dây ngươi để lại. Anh thợ trẻ đợi người cuối cùng lên khỏi giếng rồi mới cuộn thang.'}
  ]
 };
 const current=()=>s.routeRumor?.stage==='done'&&keepsakes[s.season][s.routeRumor.choice];
 function valid(r,to){
   const q=r.routeRumor,m=q?.mark;
   return m===undefined||!!(q.stage==='done'&&m&&(m.site===0||m.site===to)&&Number.isInteger(m.age)&&m.age>=16&&m.age<=r.age)
 }
 function scene(i){
   if(s.routeRumor?.mark?.site!==i)return '';
   const k=current();
   return i===0?k.home:k.away
 }
 function memory(){
   const mark=s.routeRumor?.mark;
   if(mark)return {age:mark.age,title:'Dấu người qua · '+Free.sites[mark.site][0],body:scene(mark.site)}
 }
 function offer(to){
   const k=current(),site=Road.here();
   if(!k||s.routeRumor.mark||site!==0&&site!==to||s.roadTarget!=null||s.free.half!=null)return null;
   return {site,title:'Để lại '+k.item,other:Free.sites[site===0?to:0][0]}
 }
 function action(row,to){
   const option=offer(to);
   return option?row('routeMark',option.title,'Kiếp này chỉ được chọn một nơi, tại đây hoặc ở '+option.other,'book','Miễn phí'):''
 }
 function ask(confirm,to){
   const option=offer(to),owner=s,q=s.routeRumor;
   const ready=()=>owner===s&&q===s.routeRumor&&alive()&&Desk.is('roam')&&!dlg.open&&!s.battle&&!s.outcome16&&!s.victory18&&!Road.compulsory()&&!s.wander?.scene24;
   if(!option||!ready())return;
   confirm(option.title+' ở '+Road.at()+'?','Cảnh vật ở đây sẽ thay đổi đến hết kiếp. Khi đã chọn nơi này, ngươi không thể chọn lại ở '+option.other+'. Không tốn năm hay vật phẩm.','Để lại tại đây',()=>{
     if(!ready()||offer(to)?.site!==option.site)return;
     q.mark={site:option.site,age:s.age};
     const entry=memory();
     log(entry.title,entry.body);
     save();render()
   })
 }
 return {valid,scene,memory,action,ask}
})();

'use strict';
// Node numbers are part of the journal. Paths run from the foot of the map to the summit.
const RealmTrails=(()=>{
 const next=[[1,2],[3,4],[4,5],[6],[6],[6],[]];
 const offset=[3,2,4,1,3,5,3];
 const trails=[
  {names:['Đầu bến','Cọc đò','Cầu tre','Đèn cũ','Doi cát','Mái chèo','Kho đò'],
   side:[
    ['Đò cách bờ một nhịp cầu. Trên tre còn vết chân ướt, còn tấm ván bên cạnh đã mục đến nỗi ánh trăng lọt qua.','Đi trên tre','Bước lên ván'],
    ['Chiếc guốc con nằm giữa doi cát. Một hàng dấu chân nhỏ bị nước xóa dần, dẫn đến bụi lau có tiếng khóc.','Vén lau tìm đứa trẻ','Đợi nước lên'],
    ['Người lái đò hỏi mượn tay chèo. Ông chỉ bãi đá ngầm ngay chỗ con nước tung bọt trắng.','Lách qua làn nước êm','Rẽ vào giữa bọt']
   ],last:'Đò vừa cập bến. Trong khoang có túi linh thạch và bình đan nhỏ. Người lái đò đẩy cả hai tới. “Chọn một món làm lộ phí đi.”'},
  {names:['Sân trà','Phên trúc','Lò đất','Bia đá','Hồ sen','Vườn cổ','Trà linh'],
   side:[
    ['Một cậu bé ngủ gục bên lò. Nước vừa sôi, cậu còn cầm mảnh giấy ghi “Nhấc ấm ngay khi sủi bọt”.','Nhấc ấm khỏi lò','Thêm củi khô'],
    ['Trong bóng lá sen, chiếc chén nổi bồng bềnh. Mỗi lần tay ngươi chạm mặt nước, nó lại trôi xa một thước.','Dùng lá sen kéo lại','Lội xuống vớt'],
    ['“Búp non để dành cho mùa sau.” Tờ giấy buộc trên cành vẫn còn thơm mực. Dưới gốc có nong trà đã sao.','Lấy trà trong nong','Bứt búp đầu cành']
   ],last:'Từ làn hơi nóng, một thiếu nữ khoác áo lá trà nâng chén mời ngươi. “Đỡ thử vài chiêu trước khi trà nguội nhé?”',
   keeper:'Trà Linh',hp:95,power:12,books:[29,41,45]},
  {names:['Lối mây','Cầu dây','Dốc sương','Gùi đá','Khe núi','Am đá','Vân hạc'],
   side:[
    ['Mỗi tiếng gậy gõ khiến sương mỏng đi trong một nhịp thở. Những bậc thang chỉ hiện ra lúc tiếng vang chưa tắt.','Bước theo nhịp gậy','Đợi hết tiếng vang'],
    ['Trên vách có ba vết khía. Gió hú dọc khe núi, đến cơn thứ ba thì im bặt. Lão tiều chờ sẵn bên kia.','Đếm đủ ba cơn rồi qua','Nhảy theo cơn đầu'],
    ['Trong am, lão tiều để lại lời nhắn “Hãy đi về phía mặt trời mọc”. Chiếc la bàn đồng còn nguyên kim.','Mở cửa đông','Mở cửa tây']
   ],last:'Hạc trắng xếp cánh, đáp xuống bậc thềm cuối. “Vượt được đôi cánh này, ngươi sẽ nhận bảo vật của núi.”',
   keeper:'Vân Hạc',hp:190,power:21,books:[6,28,25],eggs:[30,31]},
  {names:['Nghiên','Tinh đồ','Bút son','Hiên mưa','Ô cửa','Trăng soi','Tinh quân'],
   side:[
    ['Hai chiếc bút, chỉ một chiếc chấm được sao. Bên giá có câu “Mực trời chẳng bén đầu lông”.','Dùng bút ngọc','Dùng bút lông'],
    ['Bên cửa sổ có hai vì sao. Một ngôi biến mất khi ngươi khép mắt trái. Người giữ lầu muốn ngươi chọn ngôi cả hai mắt cùng thấy.','Chỉ ngôi còn sáng','Chỉ ngôi vừa khuất'],
    ['Trong chậu có hai vầng trăng. Ngươi chạm nhẹ mặt nước, một vầng vỡ vụn. “Nhặt giúp ta miếng ngọc hình trăng.”','Lấy vầng còn nguyên','Vớt những mảnh sáng']
   ],last:'Những nét mực cuối cuộn lại thành áo bào. Tinh quân gõ cán bút lên nghiên. “Viết nốt đường kiếm của ngươi đi.”',
   keeper:'Tinh Quân',hp:315,power:31,books:[31,35,40],eggs:[32,33]}
 ];
 // Legacy journals kept answers only. Place them on the route that retains those same stories.
 const route=n=>n.trail??'013'.slice(0,Math.max(1,n.path.length));
 const current=n=>Number(route(n).at(-1));
 const exits=n=>route(n).length===n.path.length?next[current(n)]:[];
 function valid(n){
   if(n.trail===undefined)return n.done||n.path.length<3;
   if(typeof n.trail!=='string'||!/^0[1-5]{0,2}6?$/.test(n.trail))return false;
   const length=n.trail.length;
   return length>=n.path.length&&length<=n.path.length+1&&
     [...n.trail].every((v,i)=>!i||next[n.trail[i-1]].includes(Number(v)))
 }
 function trial(n,realm){
   const k=current(n),original=[0,1,3].indexOf(k);
   return original<0?trails[n.id].side[[2,4,5].indexOf(k)]:realm.trials[original]
 }
 function map(n,realm,lock){
   const path=route(n),here=current(n),open=RealmDepths.pending(n)?[]:exits(n),labels=trails[n.id].names;
   const glyphs=[realm.glyph,'book','leaf','moon','compass','mountain',n.id?'atk':'bag'];
   const layers=[],rows=RealmDepths.rows(n),last=RealmDepths.count(n);
   const stepped=last>0&&rows[last-1].after===path.length||!!n.room;
   for(const [level,ids] of [[0],[1,2],[3,4,5],[6]].entries()){
     layers.push(ids.map(i=>({i,x:offset[i],name:labels[i],glyph:glyphs[i],used:path.includes(i),current:i===here&&!stepped,active:open.includes(i)})));
     for(const [idx,row] of rows.entries()){
       if(row.after!==level+1)continue;
       layers.push(row.lanes.map((p,j)=>({
         ...p,x:row.lanes.length===1?3:j?4.55:1.45,
         used:idx<last&&Math.max(0,n.pass[idx])===j,
         failed:idx<last&&n.pass[idx]===-1,
         current:idx===last&&n.room?.lane===j||idx===last-1&&!n.room&&stepped&&Math.max(0,n.pass[idx])===j,
         offered:idx===last&&RealmDepths.pending(n)&&!n.room
       })))
     }
   }
   const links=[],still=[],actions=[],height=layers.length*2;
   for(const [r,layer] of layers.entries()){
     const y=height-1-2*r;
     for(const a of layer){
       for(const b of layers[r+1]||[]){
         if(a.i!==undefined&&b.i!==undefined&&!next[a.i].includes(b.i))continue;
         const cls=a.used&&(b.used||b.current)?'used':a.current&&(b.active||b.offered)?'open':'';
         links.push('<path class="'+cls+'" d="M'+a.x+' '+y+' L'+b.x+' '+(y-2)+'"/>')
       }
       const cls=a.current?'here':a.active?'open':a.used?'used':a.offered?'offered':'';
       const label=icon(a.glyph)+'<span>'+a.name+(a.kind?'<small>'+(a.failed?'Trượt':a.kind)+'</small>':'')+'</span>';
       const text=a.active?btn('realmMove:'+(10*n.id+a.i),label,'','',lock,'Đi tới '+a.name):label;
       (a.active?actions:still).push('<div class="realmStop '+cls+(a.elite?' elite':'')+'" style="--x:'+a.x+';--y:'+y+'"'+(a.current?' aria-current="step"':'')+'>'+text+'</div>')
     }
   }
   // The backdrop is one Reading frame. Each reachable stop follows on its own beat.
   return '<div class="realmBoard terrain'+n.id+'" style="--layers:'+layers.length+'" role="group" aria-label="Đường từ dưới lên"><div class="realmTrail" data-reading-frame="trail-'+n.id+'-'+path+'"><svg aria-hidden="true" viewBox="0 0 6 '+height+'" preserveAspectRatio="none">'+links.join('')+'</svg>'+still.join('')+'</div>'+actions.join('')+'</div>'
 }
 return {route,current,exits,valid,trial,map,at:id=>trails[id],next:id=>next[id]}
})();

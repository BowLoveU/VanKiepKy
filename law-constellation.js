'use strict';
// The order of the glyphs is part of a saved trial. Append new ones at the end.
const LawConstellation=(()=>{
 const glyphs=[
   ['Sơn','Tựa đất mà đầu chạm mây'],['Thủy','Trăm dòng cùng đổ về biển'],['Hỏa','Nuốt củi, sợ mưa'],
   ['Phong','Không hình mà làm lay cành'],['Lôi','Chưa thấy mưa, đã nghe trời gầm'],['Vân','Bóng trắng trôi giữa trời'],
   ['Vũ','Từ mây gieo giọt xuống đồng'],['Tuyết','Hoa sáu cánh tan trong lòng bàn tay'],['Nguyệt','Tròn khuyết theo tuần trăng'],
   ['Nhật','Lên ở đông, lặn ở tây mỗi ngày'],['Tinh','Muôn đốm đêm xa kết thành chòm'],['Lâm','Nhiều cây chung một tán rậm'],
   ['Hải','Mặn hơn sông, sâu hơn hồ'],['Thạch','Ruột núi, đẽo được thành bia'],['Trúc','Thân rỗng, đời chia từng đốt'],
   ['Mai','Cành khẳng khiu đưa hoa đón Tết'],['Kiếm','Hai lưỡi sắc chung một chuôi'],['Cung','Thân cong, một dây phóng tên'],
   ['Cầm','Lấy ngón gảy dây dệt khúc'],['Kính','Trả lại mặt người soi'],['Mặc','Thỏi đen mài nước để đề thơ'],
   ['Chung','Đồng rỗng treo cao, một tiếng ngân chùa'],['Đăng','Bấc nhỏ uống dầu, soi đêm'],['Chu','Nương mái chèo để qua sông']
 ];
 const directions=['Bắc','Đông Bắc','Đông','Đông Nam','Nam','Tây Nam','Tây','Tây Bắc'];
 const arrows=['↑','↗','→','↘','↓','↙','←','↖'];
 const offsets=[-4,-3,1,5,4,3,-1,-5];
 const near=(a,b)=>Math.abs(a%4-b%4)<=1&&Math.abs((a>>2)-(b>>2))<=1&&a!==b;
 const unique=(list,size)=>Array.isArray(list)&&new Set(list).size===list.length&&list.every(n=>sane(n,size));
 const length=(round,rank)=>5+round+Math.min(2,rank);
 function valid(t,rank){
   return !!t&&sane(t.round,3)&&sane(t.errors,2)&&sane(t.north,4)&&
     unique(t.sky,glyphs.length)&&t.sky.length===16&&unique(t.path,16)&&t.path.length===length(t.round,rank)&&
     t.path.every((pos,i)=>!i||near(pos,t.path[i-1]))&&unique(t.line,16)&&t.line.length<=t.path.length
 }
 function shuffled(size){
   const cells=Array.from({length:size},(_,i)=>i);
   for(let i=size-1;i>0;i--){
     const j=rand(i+1);
     [cells[i],cells[j]]=[cells[j],cells[i]]
   }
   return cells
 }
 // Backtrack from dead ends. Each move always has a unique inverse on the compass.
 function trace(order,size,path=[]){
   if(path.length===size)return path;
   for(const pos of order){
     if(path.includes(pos)||path.length&&!near(path.at(-1),pos))continue;
     const result=trace(order,size,[...path,pos]);
     if(result)return result
   }
 }
 function draw(id,rank,round=0,errors=0){
   const sky=shuffled(glyphs.length).slice(0,16);
   return {id,round,errors,sky,path:trace(shuffled(16),length(round,rank)),line:[],north:rand(4)}
 }
 function bearings(t){
   const turn=[0,2,-2][t.round];
   return t.path.slice(1).map((pos,i)=>{
     const angle=offsets.indexOf(pos-t.path[i]);
     const relative=angle-2*t.north-turn*i;
     return directions[((t.round===2?-relative:relative)+32)%8]
   })
 }
 const complete=t=>t.path.every((pos,i)=>pos===t.line[i]);
 function chart(t){
   const points=t.line.map(n=>(n%4*2+1)+','+((n>>2)*2+1)).join(' ');
   const thread='<svg viewBox="0 0 8 8" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+points+'" fill="none" stroke="#ffe2a0" stroke-width=".06"/></svg>';
   const stars=t.sky.map((word,i)=>{
     const n=t.line.indexOf(i)+1,text=glyphs[word][0];
     const label=text+', hàng '+(1+(i>>2))+', cột '+(i%4+1)+(n?', nét '+n:'');
     return '<button data-do="lawStar:'+i+'" aria-label="'+label+'" aria-pressed="'+!!n+'" aria-disabled="'+!!(n||t.line.length===t.path.length)+'"><b aria-hidden="true">'+(n||'✦')+'</b><span>'+text+'</span></button>'
   });
   return '<div class="lawSky" role="group" aria-label="Tinh đồ bốn hàng bốn cột">'+thread+stars.join('')+'</div>'
 }
 function panel(t){
   const rule=['Giữ hướng Bắc cố định.','Sau mỗi bước, xoay Bắc 90° theo chiều kim đồng hồ.','Đổi chỗ Đông và Tây. Sau mỗi bước, xoay Bắc 90° ngược chiều kim đồng hồ.'][t.round];
   const list=bearings(t).map((d,i)=>'<li'+(i+1===t.line.length?' aria-current="step"':'')+'>'+d+'</li>').join('');
   const clue=glyphs[t.sky[t.path[0]]][1];
   const count=t.line.length;
   return '<div class="lawCipher"><div><div class="lawNorth"><b>Bắc ban đầu '+arrows[2*t.north]+'</b><span>Chặng '+(t.round+1)+'/3 · Đã sai '+t.errors+'/2</span></div>'+
     '<p>Tìm chữ đầu theo câu đố, rồi đi từng ô theo các hướng dưới đây. '+rule+'</p>'+
     '<blockquote>“'+clue+'”</blockquote><ol>'+list+'</ol></div>'+
     '<div>'+chart(t)+'<div class="lawActions">'+btn('lawUndo','Lùi 1 nét','','',!count)+
     btn('lawCheck','Đối chiếu · '+count+'/'+t.path.length,'','primary',count!==t.path.length)+'</div></div></div>'
 }
 return {draw,valid,complete,panel}
})();

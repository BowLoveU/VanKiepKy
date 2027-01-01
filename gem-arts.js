'use strict';
// Indices are saved on loose stones and crafted accessories. Append new entries only.
const GemArts=(()=>{
 const catalog=[
   // Linh phẩm
   ['Thanh Vân Tụ Linh Thạch','Thanh Vân Trảm',0,'first','hit',35],
   ['Bích Lạc Tinh Ngọc','Thanh Hộ',0,'guard','guard',15],
   ['Tử Hà Huyền Châu','Linh Tuyền',0,'third','heal',4],
   ['Hàn Nguyệt Ngưng Thạch','Khí Tức',0,'first','qi',1],
   ['Xích Diễm Tâm Tinh','Liệt Kích',0,'crit','hit',30],
   ['Bạch Lộ Minh Ngọc','Nhuận Mạch',0,'guard','heal',2],
   ['Kim Phong Tụ Châu','Phong Thứ',0,'normal','hit',8],
   ['Mộc Linh Uẩn Thạch','Sinh Khí',0,'weak','heal',3],
   // Huyền phẩm
   ['Cửu Tiêu Huyền Tinh','Tiêu Lôi',1,'ult','hit',38],
   ['Thương Hải Minh Châu','Hải Triều',1,'even','hit',19],
   ['Hỏa Phượng Xích Ngọc','Phượng Vũ',1,'low','heal',4],
   ['Lôi Văn Cương Thạch','Lôi Chấn',1,'full','hit',20],
   ['Ngân Hà Tụ Linh Tinh','Tinh Thuẫn',1,'third','guard',32],
   ['U Minh Bích Châu','Âm Ảnh',1,'weak','hit',25],
   ['Long Cốt Hóa Ngọc','Long Uy',1,'first','guard',40],
   ['Sương Hoa Tịnh Thạch','Băng Phong',1,'normal','guard',10],
   ['Hạo Nguyệt Tâm Châu','Nguyệt Hồi',1,'ult','heal',6],
   ['Đan Hà Tụ Khí Tinh','Đan Tức',1,'third','qi',1],
   ['Phong Lôi Song Văn Thạch','Cuồng Phong',1,'rich','hit',22],
   // Địa phẩm
   ['Cổ Mộc Thanh Ngọc','Mộc Giáp',2,'guard','duo',16],
   ['Địa Mạch Trầm Thạch','Địa Chấn',2,'third','hit',52],
   ['Hoàng Sa Linh Châu','Sa Vũ',2,'first','hit',75],
   ['Huyền Băng Tủy Tinh','Băng Nhận',2,'even','guard',18],
   ['Xích Kim Hộ Tâm Ngọc','Kim Cương',2,'low','guard',24],
   ['Vạn Niên Ôn Thạch','Ôn Dưỡng',2,'even','heal',4],
   ['Thanh Đồng Cổ Châu','Đồng Bích',2,'ult','guard',35],
   ['Lưu Ly Tụ Hồn Tinh','Hồn Khóa',2,'third','drain',18],
   ['Tử Điện Phá Cương Thạch','Điện Kích',2,'crit','hit',68],
   ['Trầm Uyên Hải Ngọc','Thủy Mạc',2,'rich','guard',19],
   ['Ngũ Sắc Vân Châu','Ngũ Quang',2,'ult','qi',1],
   ['Bất Hoại Kim Thạch','Bất Hoại',2,'guard','guard',38],
   ['Huyết Ngọc Dưỡng Nguyên Châu','Huyết Hồi',2,'low','drain',22],
   ['Bạch Hổ Trấn Sơn Tinh','Hổ Phách',2,'normal','hit',19],
   // Thiên phẩm
   ['Thái Sơ Hỗn Nguyên Thạch','Hỗn Độn Phá',3,'first','duo',66],
   ['Tinh Hà Vạn Tượng Ngọc','Tinh Hà Trảm',3,'ult','hit',90],
   ['Cửu U Huyền Minh Châu','U Minh Hộ Thể',3,'weak','guard',36],
   ['Thái Dương Chân Hỏa Tinh','Nhật Viêm Bạo',3,'full','hit',45],
   ['Thái Âm Ngưng Phách Ngọc','Nguyệt Hoa Hồi',3,'third','heal',12],
   ['Thanh Long Khai Thiên Thạch','Long Khiếu',3,'first','qi',3],
   ['Chu Tước Niết Bàn Châu','Niết Bàn Sinh',3,'low','heal',10],
   ['Bạch Hổ Sát Phạt Tinh','Sát Tâm',3,'weak','hit',61],
   ['Huyền Vũ Trấn Hải Ngọc','Huyền Giáp',3,'guard','guard',55],
   ['Thiên Cương Tụ Linh Thạch','Thiên Cương Tụ Khí',3,'even','qi',1],
   ['Vạn Kiếp Lôi Tâm Châu','Vạn Lôi Diệt',3,'third','hit',112],
   ['Càn Khôn Định Mệnh Tinh','Càn Khôn Trấn',3,'even','duo',25],
   ['Lăng Tiêu Phá Vân Ngọc','Phá Vân Thức',3,'normal','hit',30],
   ['Vô Cực Quy Nguyên Thạch','Quy Nguyên Pháp',3,'ult','heal',15],
   ['Hồng Mông Khai Vận Châu','Hồng Mông Kích',3,'crit','duo',47],
   ['Thất Diệu Luân Hồi Tinh','Luân Hồi Ấn',3,'rich','drain',30],
   ['Đế Tinh Chiếu Mệnh Ngọc','Đế Quang Tuyệt',3,'ult','duo',56]
 ].map(([name,skill,grade,when,effect,value],id)=>({id,name,skill,grade,when,effect,value}));
 const pools=[0,1,2,3].map(g=>catalog.filter(x=>x.grade===g));
 const conditions={
   first:['Đòn đầu',a=>a.turn===1],
   even:['Mỗi lượt ra tay chẵn',a=>a.turn%2===0],
   third:['Mỗi lượt ra tay thứ ba',a=>a.turn%3===0],
   normal:['Khi Xuất chiêu',a=>a.move===0],
   guard:['Khi Thủ thế',a=>a.move===1],
   ult:['Khi dùng Tuyệt kỹ',a=>a.move===2],
   crit:['Khi bạo kích',a=>a.critical],
   low:['Khi còn tối đa 40% máu',a=>a.hp*5<=s.max*2],
   weak:['Khi địch còn tối đa 40% máu',a=>a.foe.hp*5<=a.foe.max*2],
   full:['Khi địch còn trên 75% máu',a=>a.foe.hp*4>a.foe.max*3],
   rich:['Khi có ít nhất 3 khí trước đòn',a=>a.qi>=3]
 };
 const effects={
   hit:n=>'thêm '+n+'% công vào đòn đánh',
   guard:n=>'giảm '+n+'% sát thương đòn tới',
   heal:n=>'hồi '+n+'% máu tối đa',
   qi:n=>'nhận '+n+' khí, tối đa 5',
   drain:n=>'hút máu thêm '+n+'% sát thương',
   duo:n=>'thêm '+n+'% công và giảm '+Math.ceil(n/2)+'% sát thương đòn tới'
 };
 const pairs=[[0,1],[0,2],[2,5],[3,5],[1,4],[2,4],[1,3],[0,5]];
 const describe=x=>x.grade===0?pairs[x.id].map(k=>Stats.names[k]+' +1').join(' · '):x.skill+' · '+conditions[x.when][0]+', '+effects[x.effect](x.value)+'.';
 const belongs=(id,g)=>sane(id,catalog.length)&&catalog[id].grade===g;
 const first=g=>pools[g][0].id;
 const empty=()=>catalog.map(()=>0);
 // Old saves only counted grades. Their unlabelled stock belongs to the first named stone.
 function inventory(v){
   const amounts=empty();
   for(let g=0;g<4;g++)amounts[first(g)]=v.stones[g];
   for(const x of catalog){
     if(x.id===first(x.grade))continue;
     const n=v.named?.[x.id]||0;
     amounts[x.id]=n;amounts[first(x.grade)]-=n
   }
   return amounts
 }
 function valid(v,r){
   if(v.pendingName!==undefined&&!belongs(v.pendingName,v.pending))return false;
   if(v.named!==undefined&&(!Array.isArray(v.named)||v.named.length!==catalog.length||
    !catalog.every(x=>sane(v.named[x.id],1000001)&&(x.id!==first(x.grade)||!v.named[x.id]))||
    inventory(v).some(n=>n<0)))return false;
   return v.inlays===undefined||Array.isArray(v.inlays)&&v.inlays.length===4&&pools.every((_,g)=>
    v.inlays[g]===-1||belongs(v.inlays[g],g)&&r.pack?.bag.includes(Gear.jewels[g]))
 }
 function change(v,id,n){
   const g=catalog[id].grade;
   v.stones[g]+=n;
   if(id!==first(g))(v.named??=empty())[id]+=n
 }
 function equipped(id){
   const g=Gear.jewels.indexOf(id);
   if(g<0||!s?.pack?.bag.includes(id))return null;
   const selected=s.vanBao?.inlays?.[g]??-1;
   return catalog[selected<0?first(g):selected]
 }
 function bind(v,id){
   (v.inlays??=[-1,-1,-1,-1])[catalog[id].grade]=id
 }
 function remove(id){
   const g=Gear.jewels.indexOf(id);
   if(g>=0&&s.vanBao?.inlays)s.vanBao.inlays[g]=-1
 }
 function fixed(id){
   const stone=equipped(id);
   return stone?.grade===0?pairs[stone.id]:[]
 }
 function benefit(id){
   const x=equipped(id);
   return x?' · '+x.name+' · '+describe(x):''
 }
 function applyMove(b,i,atk,m,hit,factor,hp,qi){
   if(i===3||gearSealed(b))return [hit,factor];
   const a={foe:b,turn:b.flow22.hero+1,move:i,critical:m.critical,hp,qi};
   for(const id of s.pack.worn){
     const x=equipped(id);
     if(!x?.grade||!conditions[x.when][1](a))continue;
     const n=x.value,k=x.effect;
     if(k==='hit'||k==='duo')hit+=Math.ceil(atk*n/100);
     if(k==='guard'||k==='duo')factor*=1-(k==='duo'?Math.ceil(n/2):n)/100;
     if(k==='heal')apply({hp:Math.ceil(s.max*n/100)});
     if(k==='qi')b.qi=Math.min(5,b.qi+n);
     if(k==='drain')m.drain=(m.drain||0)+n/100;
     m.notes.push(x.skill+' · '+effects[k](n))
   }
   return [hit,factor]
 }
 return {fixed,catalog,pools,first,valid,inventory,change,equipped,bind,remove,describe,benefit,applyMove}
})();

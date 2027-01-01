'use strict';
const Heirlooms=(()=>{
 // Stable order in saves and in the five painted sheets. Columns are name, skill,
 // grade, primary and secondary stats, condition, effect, optional bond element.
 const catalogue=[
  ['Đao Lam Tuyết','Sương cắt',1,1,0,'opening','slash'],
  ['Kích Xích Diệm','Hỏa phá doanh',3,0,2,'even','ember'],
  ['Roi Tật Lê','Gai rút máu',0,2,1,'third','venom'],
  ['Kiếm Tố Liên','Sen che bóng',2,3,5,'guard','guard'],
  ['Song Đao Câu Nguyệt','Trăng đuổi trăng',2,1,5,'ultimate','siphon'],
  ['Chùy Kim Nghê','Sư tử hống',2,0,4,'critical','charge'],
  ['Nỏ Tử Điện','Lôi tiễn',1,5,3,'wounded','retort'],
  ['Thương Hồng Thược','Hoa nhuộm máu',0,1,4,'finish','ember'],
  ['Búa Quy Sơn','Khai nham',1,2,0,'steady','echo'],
  ['Trượng Bích Giao','Rồng chuyển mình',3,5,2,'fourth','rush'],
  ['Cung Dạ Tinh','Tên xuyên đêm',3,1,5,'opening','ember'],
  ['Tiêu Thanh Trúc','Khúc hồi xuân',0,3,2,'even','mend'],
  ['Quạt Ô Vũ','Quạ vờn trăng',1,5,4,'third','rush'],
  ['Trảo Ngân Lang','Sói xé mồi',2,0,1,'guard','slash'],
  ['Song Câu Hồ Điệp','Điệp vũ',1,1,4,'ultimate','retort'],
  ['Đại Kiếm Chước Dương','Nắng thiêu thành',3,0,3,'critical','ember'],
  ['Bút Vẩy Mực','Mực đọng',0,3,5,'wounded','echo'],
  ['Đinh Ba Kình Hải','Sóng dồn',2,2,0,'finish','siphon'],
  ['Liêm Xích Tỏa','Liềm khát',2,5,0,'steady','guard'],
  ['Đàn Phượng Ngâm','Phượng thức',3,3,4,'fourth','charge'],
  ['Áo Đằng La','Rễ bám',0,2,1,'opening','guard'],
  ['Giáp Vảy Đồng','Dội lực',1,0,2,'even','retort'],
  ['Áo Hạc Quy Vân','Hạc sải cánh',2,1,4,'third','mend'],
  ['Bào Tử Vi','Tinh tú hộ thân',2,5,3,'guard','charge'],
  ['Áo Choàng Hồ Ly','Đuôi cáo',1,4,1,'ultimate','ember'],
  ['Giáp Quỷ Diện','Quỷ gõ cửa',3,0,5,'critical','echo'],
  ['Áo Giao Lam','Giao tức',2,2,5,'wounded','siphon'],
  ['Giáp Sư Vương','Gầm vang',3,0,2,'finish','slash'],
  ['Áo Trăng Non','Trăng lên',1,3,1,'steady','venom'],
  ['Giáp Bạch Cốt','Cốt tủy',2,2,0,'fourth','ember'],
  ['Hộ Kiên Hắc Thiết','Vai đỡ núi',0,0,2,'opening','brace'],
  ['Áo Lụa Hồng Liên','Sen hé',1,4,3,'even','guard'],
  ['Đạo Bào Hoàng Đình','Hơi thở dài',0,3,2,'third','charge'],
  ['Áo Choàng Dạ Vũ','Cánh khuya',1,1,5,'guard','echo'],
  ['Giáp Băng Xuyên','Băng vỡ',2,2,5,'ultimate','shatter'],
  ['Bào Nhật Miện','Vầng dương',3,5,4,'critical','sunlight'],
  ['Giáp Thanh Quy','Quy tức',2,2,0,'wounded','mend'],
  ['Giáp Hồng Long','Vảy ngược',3,0,1,'finish','rush'],
  ['Áo Sương Sớm','Sương tan',0,1,4,'steady','siphon'],
  ['Pháp Y Vạn Tinh','Sao sa',3,5,3,'fourth','slash'],
  ['Nhẫn Hồng Ngọc','Đỏ lửa',1,0,4,'opening','blood'],
  ['Khuyên Ngọc Xoáy','Mạch nước',0,2,3,'even','echo'],
  ['Miện Xích Phượng','Phượng uy',3,5,4,'third','ember'],
  ['Trâm Tuyết Mai','Hương mai',1,1,3,'guard','mend'],
  ['Vòng Cốt Thú','Bản năng',2,0,2,'ultimate','charge'],
  ['Ghim Lông Hạc','Nhẹ cánh',0,1,4,'critical','slash'],
  ['Bội Ngọc Thiền','Ve thoát xác',1,2,5,'wounded','guard'],
  ['Chuỗi Phách Vàng','Giọt nắng',2,4,3,'finish','venom'],
  ['Khuyên Giọt Biển','Giọt triều',1,5,3,'steady','rush'],
  ['Đai Kim Tuyến','Đai siết',2,0,1,'fourth','retort'],
  ['Nhẫn Tử Khí','Mây tía',2,3,5,'opening','charge'],
  ['Cài Áo Kim Thiềm','Cóc ngậm châu',0,4,2,'even','rush'],
  ['Bội Lý Ngư','Vượt thác',1,4,1,'third','leap'],
  ['Trâm Đào Phai','Hoa rụng',0,3,4,'guard','ember'],
  ['Vòng Thương Long','Rồng cuộn',3,0,2,'ultimate','undertow'],
  ['Bội Thanh Liên','Tâm sen',2,2,3,'critical','siphon'],
  ['Miện Ngân Nguyệt','Đêm rằm',3,5,1,'wounded','venom'],
  ['Trâm Hỏa Điểu','Cánh lửa',3,1,5,'finish','retort'],
  ['Chuỗi Đàn Hương','Định tâm',1,3,2,'steady','mend'],
  ['Khuyên Điệp Lam','Bướm lạc',2,1,4,'fourth','guard'],
  ['Lư Hương Cổ Tự','Khói quẩn',0,3,2,'opening','incense'],
  ['Quyển Thư Niêm Mật','Phá niêm',1,5,3,'even','charge'],
  ['La Bàn Ngọc Bích','Chỉ mạch',2,4,5,'third','retort'],
  ['Sọ Hổ Phách','Oán linh',2,5,0,'guard','rush'],
  ['Lược Bạch Ngọc','Gỡ rối',0,3,1,'ultimate','guard'],
  ['Sách Tử Huyền','Lật trang',2,3,5,'critical','mend'],
  ['Mặt Nạ Sơn Quỷ','Dọa hồn',1,0,4,'wounded','ember'],
  ['Ấn Long Đình','Chiếu lệnh',3,5,2,'finish','echo'],
  ['Chìa Khóa U Môn','Mở u môn',1,1,4,'steady','slash'],
  ['Bút Lông Chu Tước','Nét son',2,3,0,'fourth','venom'],
  ['Bia Vỡ Lam Thành','Vết nứt',0,2,0,'opening','venom'],
  ['Đồng Hồ Cát Kim Sa','Cát chảy ngược',3,5,1,'even','rewind'],
  ['Thẻ Trúc Cố Nhân','Lời hẹn',0,3,4,'third','echo'],
  ['Tinh Động Tím','Thạch quang',2,5,2,'guard','siphon'],
  ['Ốc Gọi Triều','Tiếng biển',1,2,4,'ultimate','mend'],
  ['Đèn Dẫn Lộ','Lửa dẫn đường',1,4,3,'critical','guard'],
  ['Thiên Bàn Bắc Đẩu','Dời sao',3,5,3,'wounded','slash'],
  ['Nhật Quỹ Cổ Thành','Bóng đứng',3,3,1,'finish','charge'],
  ['Tượng Quy Ngọc','Núi trên lưng',2,2,0,'steady','shell'],
  ['Chuông Đồng Lục Bảo','Dư âm',1,5,4,'fourth','siphon'],
  ['Hồ Lô Luyện Hỏa','Hút lửa',1,0,3,'opening','echo',0],
  ['Kính Vạn Triều','Sóng ngược',2,5,3,'even','slash',1],
  ['Chén Ngọc Liên','Giọt cam lộ',1,2,4,'third','guard',2],
  ['Luân Đại Nhật','Vệt nhật thực',3,0,5,'guard','retort',0],
  ['Bình Tàng Vân','Mây tụ',0,3,1,'ultimate','rush',1],
  ['Giỏ Trúc Hái Sao','Gom sương',0,4,2,'critical','rush',2],
  ['Châu Hỏa Long','Rồng phun lửa',3,5,0,'wounded','charge',0],
  ['Tháp Băng Tâm','Vách băng',2,2,5,'finish','guard',1],
  ['Đỉnh Dưỡng Linh','Ủ thuốc',2,3,2,'steady','charge',2],
  ['Đèn Phượng Vũ','Tàn lửa',3,4,1,'fourth','mend',0],
  ['Chủy Thủ Sương Giá','Lạnh thấu xương',0,1,5,'opening','rush',1],
  ['Châm Gai Bích','Châm mạch',1,3,1,'even','venom',2],
  ['Phi Kiếm Xích Hà','Ráng chiều',2,0,1,'third','siphon',0],
  ['Nguyệt Nhận Triều Sinh','Trăng đáy nước',2,1,5,'guard','venom',1],
  ['Quạt Thanh Long','Gió chướng',1,3,4,'ultimate','slash',2],
  ['Thương Viêm Long','Long nha',3,0,2,'critical','retort',0],
  ['Chùy Lôi Vũ','Sấm đầu mùa',2,0,5,'wounded','rush',1],
  ['Cung Mộc Linh','Mũi tên nảy lộc',1,1,2,'finish','mend',2],
  ['Xích Hồng Tinh','Khóa huyết',2,5,4,'steady','ember',0],
  ['Kiếm Khổng Tước','Mở đuôi',3,1,5,'fourth','plume',1],
 ];
 const at=id=>catalogue[id-88];
 const items=catalogue.map(([name,,grade,main,second,,,element],i)=>{
   const type=[0,0,1,1,2,2,3,3,6,7][Math.floor(i/10)];
   const mods=[0,0,0,0,0,0];
   mods[main]=[1,3,4,6][grade];mods[second]=[1,1,2,3][grade];
   const bonus=type<2?type:element??[0,0,1,2,2,1][main];
   const item=[name,type,grade,mods,main,bonus];
   if(element!==undefined)item.push(element);
   return item
 });
 const triggers={
   opening:['Lần ra tay đầu tiên',c=>c.turn===1],
   even:['Mỗi 2 lượt của ngươi',c=>c.turn%2===0],
   third:['Mỗi 3 lượt của ngươi',c=>c.turn%3===0],
   guard:['Khi thủ thế',c=>c.action===1],
   ultimate:['Khi dùng tuyệt kỹ tiêu khí',c=>c.action===2],
   critical:['Khi bạo kích',c=>c.m.critical],
   wounded:['Khi còn tối đa 35% máu',c=>c.hp<=s.max*.35],
   finish:['Khi địch còn tối đa 30% máu',c=>c.b.hp<=c.b.max*.3],
   steady:['Khi còn ít nhất 80% máu',c=>c.hp>=s.max*.8],
   fourth:['Mỗi 4 lượt của ngươi',c=>c.turn%4===0]
 };
 // Trigger conditions and bonuses read the same snapshot, independent of slot order.
 const effects={
   brace:[()=>'Đỡ 18% sát thương đòn tới và phản công ngay 4 sát thương',c=>{c.factor*=.82;c.extra+=4}],
   incense:[()=>'Hồi 4% sinh lực tối đa. Nếu đã đầy máu, nhận 1 khí',c=>{
     if(c.hp===s.max)c.b.qi=Math.min(5,c.b.qi+1);else apply({hp:Math.ceil(s.max*.04)})
   }],
   blood:[()=>'Gây thêm 6 sát thương và hút 6% sát thương gây ra',c=>{c.extra+=6;c.m.drain=(c.m.drain||0)+.06}],
   undertow:[()=>'Nếu dùng hết khí, nhận lại 1 khí. Nếu còn khí, tăng 16% sát thương',c=>{
     if(!c.qi)c.b.qi=Math.min(5,c.b.qi+1);else c.extra+=Math.ceil(c.hit*.16)
   }],
   shell:[()=>'Thêm sát thương bằng 3% máu hiện có, tối đa 18',c=>c.extra+=Math.min(18,Math.ceil(c.hp*.03))],
   shatter:[()=>'Gây thêm 16 sát thương và giảm 18% sát thương đòn tới',c=>{c.extra+=16;c.factor*=.82}],
   rewind:[()=>'Rút ngắn hồi đan 1 lượt. Nếu đan đã sẵn sàng, hồi 2% sinh lực tối đa',c=>{
     if(c.b.flow22.pillWait)c.b.flow22.pillWait--;else apply({hp:Math.ceil(s.max*.02)})
   }],
   sunlight:[()=>'Nếu địch đang Cháy, gây thêm 22 sát thương. Nếu chưa, gây Cháy trong 2 đòn',c=>{
     if(c.burning)c.extra+=22;else c.b.burn37=2
   }],
   plume:[()=>'Thêm 10 sát thương và 5 sát thương mỗi điểm khí đang có',c=>c.extra+=10+5*c.qi],
   leap:[()=>'Địch còn hơn nửa máu thì gây thêm 12 sát thương. Nếu không, nhận 1 khí',c=>{
     if(c.b.hp*2>c.b.max)c.extra+=12;else c.b.qi=Math.min(5,c.b.qi+1)
   }],
   slash:[n=>'Tăng '+(9+n*4)+'% sát thương đòn này',(c,n)=>c.extra+=Math.ceil(c.hit*(9+n*4)/100)],
   siphon:[n=>'Hút máu bằng '+(5+n*2)+'% sát thương gây ra',(c,n)=>c.m.drain=(c.m.drain||0)+(5+n*2)/100],
   guard:[n=>'Giảm '+(12+n*4)+'% sát thương của đòn tới',(c,n)=>c.factor*=1-(12+n*4)/100],
   mend:[n=>'Hồi '+(2+n)+'% sinh lực tối đa',(_,n)=>apply({hp:Math.ceil(s.max*(2+n)/100)})],
   ember:[()=>'Gây Cháy, thêm 8 sát thương trong 2 đòn tính từ đòn này',c=>c.b.burn37=2],
   venom:[()=>'Gây độc, thêm 7 sát thương trong 3 lượt tính từ lượt này',c=>c.b.poison=3],
   charge:[()=>'Nhận 1 khí, tối đa 5',c=>c.b.qi=Math.min(5,c.b.qi+1)],
   echo:[n=>'Thêm '+(3+n)+' sát thương mỗi điểm khí sau khi ra chiêu',(c,n)=>c.extra+=(3+n)*c.qi],
   retort:[n=>'Gây thêm sát thương bằng '+(3+n)+'% máu đã mất, tối đa '+(12+n*6),(c,n)=>c.extra+=Math.min(12+n*6,Math.ceil((s.max-c.hp)*(3+n)/100))],
   rush:[n=>'Thêm '+(5+n*3)+' sát thương và giảm 8% sát thương đòn tới',(c,n)=>{c.extra+=5+n*3;c.factor*=.92}]
 };
 function ability(id){
   const [,title,n,,,trigger,effect]=at(id);
   if(!n)return null;
   return [title,triggers[trigger][0]+' · '+effects[effect][0](n)]
 }
 function proc(worn,b,action,m,hit,factor,visual){
   if(action===3||hit<=0)return [hit,factor];
   const c={b,action,m,hit,factor,turn:(b.flow22?.hero??0)+1,hp:s.hp,qi:b.qi,burning:b.burn37>0,extra:0};
   for(const id of worn){
     const row=at(id);if(!row||row[2]===0)continue;
     const [,name,n,,,trigger,effect,element]=row;
     if(!triggers[trigger][1](c))continue;
     if(element!==undefined&&Gear.duels(b).some(w=>w.id===id&&w.edge===-1))continue;
     effects[effect][1](c,n);
     m.notes.push(name);
     if(visual)visual.weapon??=id
   }
   return [hit+c.extra,c.factor]
 }
 return {items,ability,proc,effect:id=>at(id)[6],secondary:id=>at(id)[4]}
})();

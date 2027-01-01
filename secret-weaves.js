'use strict';
// Stable order: five sizes, then two schools of casting per element pair and four rare counterforms.
const SecretWeaves=(()=>{
 const images=[
   'Kim Ô','Ngân Trúc','Kiếm Vũ','Xích Nhận','Thiết Sơn',
   'Diệp Kiếm','Thanh Tùng','Liên Trì','Đào Hỏa','Mộc Thành',
   'Hàn Đao','Vũ Lâm','Huyền Thủy','Vân Lôi','Triều Nham',
   'Diệm Luân','Hồng Liên','Vụ Hải','Liệt Nhật','Dung Sơn',
   'Thạch Kiếm','Bàn Căn','Sa Hà','Địa Diệm','Hoàng Thành'
 ];
 const schools=[
   ['Truy Phong','Phá Lãng','Toái Tinh','Xuyên Nguyệt','Khai Thiên Môn'],
   ['Hồi Tức','Thủ Tâm','Hộ Mệnh','Định Càn Khôn','Trấn Sơn Hà'],
   ['Phản Chiếu','Đoạn Mạch','Tỏa Hồn','Nghịch Âm Dương','Diệt Ma Trận']
 ];
 // The secondary element determines the moment to strike or protect yourself.
 const attack=[
   ['địch còn trên nửa máu',c=>!c.wounded],
   ['địch còn tối đa nửa máu',c=>c.wounded],
   ['có từ 3 khí trước đòn',c=>c.qi>=3],
   ['địch đang Cháy hoặc trúng độc',c=>c.burn||c.poison],
   ['dùng cùng Xuất chiêu',c=>c.move===0]
 ];
 const protect=[
   ['chưa đủ nửa máu',c=>c.hurt],
   ['có sẵn khiên Đạo đồ',c=>c.shield],
   ['máu theo tỉ lệ thấp hơn địch',c=>c.behind],
   ['có tối đa 1 khí trước đòn',c=>c.qi<=1],
   ['dùng cùng Thủ thế',c=>c.move===1]
 ];
 // Rows follow the leading element (the second book for mirror breakers).
 // Columns follow the number of books.
 // A deeper formation changes the secondary effects instead of collecting all five.
 const assault=[
   [{guard:20},{guard:25,burn:2},{guard:30,qi:1},{guard:35,burn:2,ward:8},{guard:40,qi:2,poison:4}],
   [{poison:3},{poison:3,heal:8},{poison:3,qi:1},{poison:3,guard:35,heal:10},{poison:4,ward:12,heal:14}],
   [{qi:1},{qi:1,heal:8},{qi:2,ward:10},{qi:2,ward:12,burn:2},{qi:2,ward:12,heal:14}],
   [{burn:2},{burn:2,poison:3},{burn:2,ward:10},{burn:2,qi:2,guard:35},{burn:2,poison:4,qi:2}],
   [{ward:8},{ward:10,guard:25},{ward:10,poison:3},{ward:12,guard:35,qi:1},{ward:12,poison:4,guard:40}]
 ];
 const shelter=[
   [{ward:10},{ward:12,guard:35},{ward:14,qi:1},{ward:15,guard:45,burn:2},{ward:16,guard:50,poison:3}],
   [{heal:15},{heal:16,poison:3},{heal:18,guard:40},{heal:20,qi:1,poison:3},{heal:24,guard:50,qi:2}],
   [{qi:2},{qi:2,guard:35},{qi:2,ward:12},{qi:2,ward:14,guard:40},{qi:3,guard:45,heal:20}],
   [{heal:10,burn:2},{ward:10,burn:2},{guard:40,burn:2},{ward:13,heal:18,burn:2},{guard:50,heal:20,ward:15}],
   [{guard:35},{guard:40,poison:3},{guard:45,heal:14},{guard:50,heal:18,poison:3},{guard:55,ward:15,qi:2}]
 ];
 const reflect=[
   [{guard:25},{guard:30,qi:1},{guard:35,poison:3},{guard:40,ward:12,burn:2},{guard:45,burn:2,poison:4}],
   [{poison:3},{poison:3,qi:1},{poison:3,ward:10},{poison:3,guard:40,qi:1},{poison:4,ward:15,qi:2}],
   [{ward:9},{ward:10,heal:10},{ward:12,burn:2},{ward:13,guard:40,heal:12},{ward:15,guard:45,poison:4}],
   [{burn:2},{burn:2,qi:1},{burn:2,heal:15},{burn:2,heal:18,qi:1},{burn:2,ward:15,qi:2}]
 ];
 // Conditional actions are keyed to the primary element, except the four
 // mirror breakers, which all start with Metal and follow the second book.
 const attackBonus=[
   {power:125,qi:1},{power:95,heal:14},{power:110,guard:35,heal:6},{power:210},{power:100,ward:12}
 ];
 const protectBonus=[
   {guard:40,qi:1},{heal:20,ward:8},{qi:3,heal:10},{guard:35,heal:16},{ward:10,qi:2}
 ];
 const reflectBonus=[{power:300,qi:1},{heal:24},{qi:3},{guard:50}].map(gift=>({breakMirror:true,...gift}));
 const schoolStyles=[
   {role:'Công phá',rate:1,moves:assault,bonus:attackBonus,signs:attack},
   {role:'Hộ trì',rate:.86,moves:shelter,bonus:protectBonus,signs:protect},
   {role:'Phá kính',rate:.91,moves:reflect,bonus:reflectBonus,signs:[['địch còn Kính',c=>c.mirror]]}
 ];
 function recipe(main,side,path,depth){
   const other=Array.from({length:4},(_,i)=>(main+i+1)%5).filter(e=>e!==side);
   if(!path)return {support:[...other,side].slice(0,depth)};
   const reverse=other.reverse(),legacySupport=[...reverse,side].slice(0,depth);
   // Hộ trì doubles the primary seal. Phá kính starts by repeating the second.
   if(!depth||path===1&&depth<reverse.length)return {support:legacySupport};
   const order=path===1?[...reverse.slice(0,-1),main,reverse.at(-1)]:[side,...reverse.slice(0,2),main===side?reverse.at(-1):main];
   return {support:order.slice(0,depth),legacySupport}
 }
 function weave(depth,n){
   const pair=n%25,main=Math.floor(pair/5),side=pair%5,path=Math.floor(n/25);
   const style=schoolStyles[path],element=path===2?side:main;
   const [when,test]=style.signs[path===2?0:side];
   const base=[430,610,830,1100,1420][depth]+main*4;
   return {
     name:images[pair]+' '+schools[path][depth],size:depth+2,pair,path,
     role:style.role,...recipe(main,side,path,depth),
     wait:depth,delay:depth+4,power:Math.round(base*style.rate),
     ...style.moves[element][depth],when,test,extra:style.bonus[element]
   }
 }
 return Array.from({length:5},(_,d)=>Array.from({length:54},(_,n)=>weave(d,n))).flat()
})();


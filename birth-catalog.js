'use strict';
// Stable IDs also index childhood stories, saved lives and the archive.
const BirthCatalog=(()=>{
 const groups={
  origin:[
   ['Nhân gian',0,1,3,5,10],
   ['Sơn hải',4,16,31],
   ['Kỳ ngộ',22,41,48,49]
  ],
  tal:[
   ['Hộ thân',0,1,2,4,5],
   ['Giao đấu',6,7,8,9,31,32],
   ['Tu luyện',12,14,16,34,66,67],
   ['Cơ duyên',18,20,29,35,46,71],
   ['Xuyên không',60,61,62]
  ]
 };
 const originsById={
  0:['Mượn sức dòng sông','Mỗi lần thủ thế, bạn hồi 6% máu tối đa.'],
  1:['Tích tự thành thư','Từ 20 đến 70 tuổi, cứ 10 năm tăng 1 Ngộ tính.'],
  3:['Dư âm đồng cổ','Mỗi lượt thứ ba, đòn đánh được cộng 60% công.'],
  5:['Lãi đoàn buôn','Mỗi năm nhận 4% số linh thạch đang giữ, tối đa 12 mỗi bậc cảnh giới.'],
  10:['Hòm thuốc hành y','Mỗi khi tuổi của bạn chia hết cho 4, bạn nhận 2 linh đan.'],
  4:['Tiếng gọi đại ngàn','Cơ hội linh thú đánh tiếp tăng thêm 15 điểm phần trăm.'],
  16:['Uy núi','Khi còn ít nhất 80% sinh lực, đòn đánh được cộng 20% công.'],
  31:['Long mạch','Ngay từ đầu kiếp, tuổi thọ tăng thêm 24 năm.'],
  22:['Ảnh trong gương','Dùng tuyệt kỹ lúc đầy 5 khí được cộng 100% công vào sát thương.'],
  41:['Qua cửa tử','Khi còn dưới nửa máu, mỗi đòn thường cho thêm 1 khí.'],
  48:['Hệ thống','Mở ủy thác Hệ thống và ba thiên phú riêng. Mỗi lần hoàn thành nhận thêm 2 linh đan.'],
  49:['Thư nhà','Lá thư thứ hai tặng một bí kíp Địa hoặc Thiên phẩm nếu còn bộ chưa học.']
 };
 // Each choice has an effect and a secondary attribute, shown by the live preview.
 const talentsById={
  0:[0,'Thêm 60 sinh lực tối đa khi bắt đầu kiếp mới.'],
  1:[0,'Qua năm hồi thêm 5 máu và 2% sinh lực tối đa, trừ năm dưỡng thương.'],
  2:[2,'Thêm 4 giáp, tăng 2 giáp mỗi lần lên đại cảnh giới.'],
  4:[5,'Linh đan hồi thêm 30 máu và 10% sinh lực tối đa.'],
  5:[4,'Thoát chết một lần, hồi nửa sinh lực, tối thiểu 50 máu.'],
  6:[0,'Thêm 10 công lực khi bắt đầu kiếp mới.'],
  7:[1,'Tấn công ở lượt đầu gây thêm 25 sát thương và 50% công.'],
  8:[2,'Thủ thế gây thêm 16 sát thương và tích thêm 1 khí.'],
  9:[5,'Vào trận với 2 khí sẵn có.'],
  31:[0,'Dưới nửa sinh lực, tăng 14 công lực và cộng 20% công vào đòn đánh.'],
  32:[1,'Chặn hoàn toàn đòn đầu tiên của đối thủ.'],
  12:[3,'Tăng hiệu quả tu luyện ngay từ đầu. Ngộ tính gốc +5.'],
  14:[2,'Bế quan được thêm 3 tu vi mỗi năm, trần cơ bản tăng lên 28.'],
  16:[0,'Không mất máu khi trả chi phí đột phá. Vẫn chịu thương tổn khi thất bại.'],
  34:[1,'Mỗi lần vượt đại cảnh giới tăng thêm 5 công lực.'],
  66:[5,'Mở song tu. Mỗi bộ nhận gấp đôi kinh nghiệm khi luyện cùng nhau, cần gấp ba để đột phá.'],
  67:[3,'Mỗi năm thêm 8 điểm kinh nghiệm công pháp.'],
  18:[4,'Bạn có thêm 144 linh thạch lúc bắt đầu.'],
  20:[3,'Giảm 30% giá gốc hàng hóa thông thường ở Phường thị.'],
  29:[4,'Bạch Lộc đồng hành từ đầu với 25 thân thiết, hồi máu sau lượt địch.'],
  35:[5,'Kết kiếp nhận thêm 3 mảnh ký ức.'],
  46:[4,'Mỗi lần tăng công đức qua sự kiện, nhận thêm 8 tu vi.'],
  71:[3,'Giảm 30% phí linh thạch khi chế tác trang bị.'],
  60:[5,'Hạn hoàn thành ủy thác Hệ thống dài thêm 4 năm.'],
  61:[2,'Nhân đôi cả tu vi và linh đan thưởng của ủy thác Hệ thống.'],
  62:[0,'Trễ hạn ủy thác chỉ mất một nửa máu phạt và một nửa tu vi phạt.']
 };
 const pairs={
   0:[8,'Vừa hồi máu vừa phản đòn, tích 3 khí khi thủ thế.'],
   1:[14,'Càng lớn tuổi, Ngộ tính càng giúp bế quan hiệu quả.'],
   3:[9,'Giữ khí để tung tuyệt kỹ vào lượt thứ ba.'],
   5:[18,'Vốn lớn từ đầu giúp sinh lãi ngay năm đầu.'],
   10:[4,'Tự tích linh đan và hồi nhiều máu hơn mỗi lần uống.'],
   4:[29,'Bạch Lộc đánh tiếp thường xuyên hơn ngay từ trận đầu.'],
   16:[7,'Mở trận khi đầy máu để dồn sát thương vào đòn đầu.'],
   31:[67,'Thêm 24 năm để tích kinh nghiệm công pháp.'],
   22:[8,'Thủ thế tích 3 khí, dễ đạt mốc 5 khí cho tuyệt kỹ.'],
   41:[31,'Càng nguy cấp, đòn thường càng mạnh và nhanh đầy khí.'],
   48:[61,'Nhân đôi cả phần linh đan cộng thêm của Hệ thống.'],
   49:[66,'Dùng bí kíp trong thư để luyện cùng công pháp đang học.']
 };
 const current=d=>d?.birthSet===1;
 const origin=id=>current(s)&&s.origin===id;
 const trait=id=>current(s)&&has(id);
 const armor=()=>has(2)*(4+(current(s)?2*s.level:0));
 const groupsFor=(k,d)=>k==='tal'&&d.origin!==48?groups.tal.slice(0,-1):groups[k];
 const list=(k,d,group=-1)=>groupsFor(k,d).flatMap((row,j)=>group<0||j===group?row.slice(1):[]);
 const heading=(k,i)=>groups[k].find(row=>row.includes(i))?.[0];
 const labels=(k,d)=>groupsFor(k,d).map(row=>row[0]);
 // One old purchase becomes one entitlement. Return the original cost of each
 // retired key, including the second copy of an entitlement already owned.
 function reconcile(profile,prices){
   if(!profile.keys?.length)return 0;
   const keys=new Set(profile.keys),aliases={origin43:'origin31',tal65:'tal66'};
   let refund=0;
   for(const key of new Set(profile.keys)){
     const match=/^(origin|tal)(\d+)$/.exec(key);
     if(!match)continue;
     const [,k,n]=match;
     if(!prices[k][n]||heading(k,Number(n)))continue;
     keys.delete(key);
     const replacement=aliases[key];
     if(replacement&&!keys.has(replacement)){
       keys.add(replacement);
       refund+=Math.max(0,prices[k][n]-prices[k][Number(replacement.slice(k.length))])
     }
     else refund+=prices[k][n]
   }
   if(profile.points+refund>=1e8)return 0;
   profile.keys=[...keys];profile.points+=refund;
   return refund
 }
 function enter(){
   if(!current(s))return;
   if(origin(31))Life.extend(24);
   if(has(29))s.pack.care={28:{...PetCare.read(28),bond:25}}
 }
 function annual(){
   if(origin(5)){
     const n=Math.min(12*(s.level+1),Math.floor(s.coin/25));
     if(n>0){s.coin+=n;s.log[0].body+=' · Lãi đoàn buôn +'+n+' linh thạch'}
   }
   if(origin(10)&&s.age%4===0){s.pill+=2;s.log[0].body+=' · Hòm thuốc hành y +2 linh đan'}
   if(origin(1)&&s.age%10===0&&s.age<=70)s.log[0].body+=' · Tích tự thành thư · Ngộ tính +1'
 }
 function combat(i,b,turn,atk,notes){
   if(!current(s)||i===3)return 0;
   if(origin(0)&&i===1&&s.hp<s.max){
     apply({hp:Math.ceil(s.max*.06)});notes.push(originsById[0][0])
   }
   let bonus=0;
   if(origin(3)&&turn%3===2)bonus=.6;
   if(origin(16)&&s.hp*5>=s.max*4)bonus=.2;
   if(origin(22)&&i===2&&b.qi===5)bonus=1;
   if(bonus)notes.push(originsById[s.origin][0]);
   return Math.floor(atk*bonus)+Math.floor(atk*.2)*Number(has(31)&&s.hp*2<s.max)
 }
 return {list,labels,heading,reconcile,current,origin,trait,enter,annual,combat,
   armor,pair:id=>pairs[id],heritage:id=>originsById[id],talent:id=>talentsById[id]}
})();

'use strict';
// Shared technique rules. Preview, duel and tournament calculations never mutate either combatant.
const DaoMaster=(()=>{
 const moves=[
  ['Kiếm rẽ sóng','Thêm 65% công. Nếu địch còn ít nhất 75% máu, thêm 135% công thay thế.'],
  ['Thủ trung phản','Giảm 45% đòn tới. Khi còn tối đa nửa máu, đánh thêm 80% công.'],
  ['Tích tinh','Thêm 50% công và 20% mỗi lượt của mình đã qua, tối đa 150% công.'],
  ['Huyết đăng','Dùng 5% máu hiện tại, giữ ít nhất 1 máu. Thêm 75% công và gấp đôi máu đã dùng, tổng tối đa 180% công.'],
  ['Sương cấm','Giảm 65% đòn tới. Nếu địch còn nhiều máu hơn mình theo tỉ lệ, giảm 85% thay thế.'],
  ['Lộc biếc','Hồi 30% máu thiếu. Nếu đã đầy máu, chuyển thành đòn đánh thêm 80% công.'],
  ['Nhất tuyến thiên','Thêm 95% công. Khi địch còn tối đa một phần ba máu, tăng thành 220% công.'],
  ['Sơn hà bất động','Giảm 75% đòn tới. Thêm sát thương bằng 15% máu đã mất, tối đa 120% công.'],
  ['Tinh hà đảo chuyển','Nếu tỉ lệ máu của mình thấp hơn địch, hồi 15% máu tối đa và giảm 35% đòn tới. Nếu không, thêm 160% công.'],
  ['Phượng hoàng huyết','Trên nửa máu, dùng 10% máu hiện tại để thêm 210% công. Còn tối đa nửa máu, thêm 90% công và hồi 12% máu tối đa.'],
  ['Tuyết phủ quan san','Giảm 50% đòn tới và thêm 110% công. Khi địch còn đầy máu, chặn trọn đòn tới thay cho cả hai hiệu ứng.'],
  ['Cội nguồn sinh mệnh','Hồi 18% máu tối đa. Nếu còn tối đa nửa máu, hồi 25% và giảm 40% đòn tới.']
 ];
 // Stagger branch rotation by roster group. Only the highest realm can use crown techniques.
 function pick(npc,level,turn){
   const round=Math.floor(turn/4);
   const branch=(npc+Math.floor(npc/6)+Math.floor(round/2))%6;
   return branch+(level>=6&&(round+Math.floor(npc/6))%2===1?6:0)
 }
 function plan(k,hp,max,targetHp,targetMax,power,turn){
   const low=hp*2<=max,behind=hp*targetMax<targetHp*max;
   const attack=p=>Math.floor(power*p/100);
   const price=p=>Math.min(Math.max(0,hp-1),Math.max(1,Math.floor(hp*p/100)));
   let bonus=0,cost=0,heal=0,guard=0;
   switch(k){
     case 0:bonus=attack(targetHp*4>=targetMax*3?135:65);break;
     case 1:guard=45;if(low)bonus=attack(80);break;
     case 2:bonus=attack(Math.min(150,50+20*turn));break;
     case 3:cost=price(5);bonus=Math.min(attack(180),attack(75)+2*cost);break;
     case 4:guard=behind?85:65;break;
     case 5:if(hp===max)bonus=attack(80);else heal=(max-hp)*.3;break;
     case 6:bonus=attack(targetHp*3<=targetMax?220:95);break;
     case 7:guard=75;bonus=Math.min(attack(120),Math.floor((max-hp)*.15));break;
     case 8:if(behind){heal=max*.15;guard=35}else bonus=attack(160);break;
     case 9:if(low){bonus=attack(90);heal=max*.12}else{cost=price(10);bonus=attack(210)}break;
     case 10:if(targetHp===targetMax)guard=100;else{guard=50;bonus=attack(110)}break;
     case 11:heal=max*(low?.25:.18);if(low)guard=40;break
   }
   const rawHeal=Math.floor(heal);
   return {bonus,cost,heal:Math.min(max-hp,rawHeal),rawHeal,guard}
 }
 function cast(k,b,m,hit,factor){
   const name=moves[k][0],a=plan(k,s.hp,s.max,b.hp,b.max,s.atk,b.flow22.hero);
   m.notes.push('Tinh chiêu · '+name);
   if(a.cost){s.hp-=a.cost;m.notes.push('Dùng '+a.cost+' máu')}
   if(a.rawHeal)DaoWard.recover(b,a.rawHeal,m.notes,name);
   if(a.guard){
     m.notes.push('Giảm '+a.guard+'% đòn tới');
     factor=a.guard===100?CombatEffects.block(m,name):factor*(100-a.guard)/100
   }
   return [hit+a.bonus,factor]
 }
 return {moves,pick,plan,cast}
})();

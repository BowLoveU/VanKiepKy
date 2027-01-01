'use strict';
// Test at the same point as StarSkills.applyMove. Qi now includes the action's gain or cost.
const StarTiming=(()=>{
 const choices=['Khi sẵn sàng','Tùy chiêu','Nửa máu','Tuyệt kỹ','Đủ 3 khí'];
 const conditions=[
   'Chờ tuyệt kỹ để giữ dư ảnh mạnh.',
   'Chờ đòn địch được dự báo lấy ít nhất 15% máu tối đa.',
   'Chờ khi còn tối đa 2 khí sau đòn.',
   'Chờ khi còn ít nhất 2 khí sau đòn.',
   'Chờ đòn địch có thể lấy ít nhất 15% máu tối đa hoặc lượt địch sắp tung thần thông.',
   'Chờ khi máu lúc chọn đòn còn tối đa 65%.',
   'Gieo dấu ở đòn đầu để duy trì sát thương.',
   'Chờ khi địch mang Băng giá để phá băng.',
   'Chờ có 4 tầng Liên hoàn hoặc máu còn tối đa 60%.',
   'Chờ đòn địch có thể lấy ít nhất 15% máu tối đa.',
   'Chờ đòn địch có thể lấy ít nhất 15% máu tối đa.',
   'Chờ khi máu còn tối đa 65%.',
   'Chờ khi còn ít nhất 3 khí sau đòn để nhóm đủ 3 tầng Thiêu đốt.',
   'Chờ có ít nhất 3 khí khi bắt đầu lượt để khóa trang bị địch.',
   'Chờ khi máu còn tối đa 65% hoặc đan đang hồi.',
   'Ghép ngay để tăng sát thương.',
   'Dựng khiên khi đòn tới có thể lấy ít nhất 15% máu tối đa.',
   'Chờ khi còn tối đa 3 khí sau đòn hoặc có thể nối chiêu để nạp đầy khí.',
   'Gieo Thiêu đốt ngay khi sẵn sàng, không cần khí.',
   'Gieo Băng giá ngay khi sẵn sàng.',
   'Chờ khi thiếu ít nhất 12% máu hoặc có thể nối chiêu để tấn công.',
   'Phá vân ngay khi sẵn sàng.',
   'Dựng khiên khi có thể nối chiêu hoặc đòn tới có thể lấy ít nhất 15% máu tối đa.',
   'Chờ khi còn tối đa 2 khí sau đòn hoặc có thể nối chiêu.',
   'Gieo Thiêu đốt ngay khi sẵn sàng.',
   'Gieo Băng giá ngay khi sẵn sàng.',
   'Chờ khi thiếu ít nhất 15% máu hoặc có thể nối chiêu.'
 ];
 const ready=['Ghép ngay khi sẵn sàng.',()=>true];
 const threatened=['Chờ đòn tới có thể lấy ít nhất 15% máu tối đa.',b=>Clash.threat(b)*100>=s.max*15];
 const steady=['Chờ khi còn trên nửa máu.',(b,hp)=>hp*2>s.max];
 const mastery=[ready,threatened,ready,steady,threatened,
   ['Chờ khi thiếu ít nhất 20% máu.',(b,hp)=>hp*5<=s.max*4],
   ['Chờ khi địch còn tối đa một phần ba máu.',b=>b.hp*3<=b.max],
   threatened,ready,ready,threatened,
   ['Chờ khi còn tối đa nửa máu.',(b,hp)=>hp*2<=s.max]];
 const index=skill=>skill>6?skill+8:skill<6?skill:6+s.spirit26.base*3+s.spirit26.field;
 const valid=a=>a?.starTiming===undefined||sane(a.starTiming,choices.length);
 function trigger(skill,b,i,hp,qi,mode=s.auto?.starTiming||0){
   if(!mode)return true;
   if(mode===2)return hp*2<=s.max;
   if(mode===3)return i===2;
   if(mode===4)return qi>=3;
   const rule=mastery[skill-StarSkills.masterId];
   if(rule)return rule[1](b,hp);
   const hurt=hp*100<=s.max*65;
   switch(index(skill)){
     case 0:return i===2;
     case 1:case 9:case 10:case 16:return Clash.threat(b)*100>=s.max*15;
     case 2:return b.qi<=2;
     case 3:return b.qi>=2;
     case 4:return Clash.threat(b)*100>=s.max*15||b.tag==='skyRival'&&b.flow22.foe%4===2;
     case 5:case 11:return hurt;
     case 6:case 15:case 18:case 19:return true;
     case 17:return b.qi<=3||DaoChain.linked(2,b.starCast?.used);
     case 20:return hp*100<=s.max*88||DaoChain.linked(5,b.starCast?.used);
     case 21:case 24:case 25:return true;
     case 22:return DaoChain.linked(7,b.starCast?.used)||Clash.threat(b)*100>=s.max*15;
     case 23:return b.qi<=2||DaoChain.linked(8,b.starCast?.used);
     case 26:return hp*100<=s.max*85||DaoChain.linked(11,b.starCast?.used);
     case 7:return !!b.meridian?.frost;
     case 8:return b.meridian?.combo>=4||hp*100<=s.max*60;
     case 12:return b.qi>=3;
     case 13:return qi>=3;
     case 14:return hurt||!!b.flow22.pillWait
   }
 }
 function text(skill){
   const rule=mastery[skill-StarSkills.masterId];
   return ['Ghép vào đòn đánh đầu tiên khi sẵn sàng.',rule?.[0]??conditions[index(skill)],'Chờ khi bắt đầu lượt với tối đa nửa máu.',
     'Ghép vào tuyệt kỹ kế tiếp.','Chờ khi bắt đầu lượt với ít nhất 3 khí.'][s.auto?.starTiming||0]
 }
 function settings(skill,option){
   const mode=s.auto?.starTiming||0;
   return '<div class="autoField"><b>Thời điểm ghép</b></div><div class="autoSet">'+
     choices.map((label,n)=>option('starTiming:'+n,label,n===mode)).join('')+
     '</div><p>'+text(skill)+' Chọn tay được ưu tiên. Uống đan giữ chiêu chờ.</p>'
 }
 return {valid,trigger,text,settings}
})();

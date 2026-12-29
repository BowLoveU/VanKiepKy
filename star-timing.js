'use strict';
// Test at the same point as StarSkills.applyMove. Qi now includes the action's gain or cost.
const StarTiming=(()=>{
 const choices=['Đòn đầu','Tùy chiêu','Nửa máu','Tuyệt kỹ','Đủ 3 khí'];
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
   'Chờ khi máu còn tối đa 65% hoặc đan đang hồi.'
 ];
 const index=skill=>skill<6?skill:6+s.spirit26.base*3+s.spirit26.field;
 const valid=a=>a?.starTiming===undefined||sane(a.starTiming,choices.length);
 function trigger(skill,b,i,hp,qi){
   const mode=s.auto?.starTiming||0;
   if(!mode)return true;
   if(mode===2)return hp*2<=s.max;
   if(mode===3)return i===2;
   if(mode===4)return qi>=3;
   const hurt=hp*100<=s.max*65;
   switch(index(skill)){
     case 0:return i===2;
     case 1:case 9:case 10:return Clash.threat(b)*100>=s.max*15;
     case 2:return b.qi<=2;
     case 3:return b.qi>=2;
     case 4:return Clash.threat(b)*100>=s.max*15||b.tag==='skyRival'&&b.flow22.foe%4===2;
     case 5:case 11:return hurt;
     case 6:return true;
     case 7:return !!b.meridian?.frost;
     case 8:return b.meridian?.combo>=4||hp*100<=s.max*60;
     case 12:return b.qi>=3;
     case 13:return qi>=3;
     case 14:return hurt||!!b.flow22.pillWait
   }
 }
 function text(skill){
   return ['Ghép vào đòn đánh đầu tiên.',conditions[index(skill)],'Chờ khi bắt đầu lượt với tối đa nửa máu.',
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

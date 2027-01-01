'use strict';
// Match permanent combat stats at entry, never the damage of a particular hit.
const Inferno=(()=>{
 const active=()=>s?.diff===3;
 const rival=b=>active()&&b.tag==='skyRival';
 const charged=b=>rival(b)&&b.flow22.foe%3===2;
 function opponent(sky=false){
   const ratio=sky?10:2+Math.floor(s.level/2);
   const attack=s.atk+Math.floor(Gear.bonus().attack+Stats.values()[0]/4)+(wMode()?wBonus().atk||0:0);
   const max=s.max*ratio;
   return {hp:max,max,power:Math.max(1,attack)*ratio}
 }
 function hint(b){
   if(!active())return '';
   if(!rival(b))return '<span>Địa ngục · Máu và công cơ bản ×'+(2+Math.floor(s.level/2))+'</span>';
   if(SealLaw.state(b,0).reflect)return '<span>Địa ngục · Tĩnh Phản cấm phản đòn. Thủ thế vẫn chặn Thiên phạt và thêm 1 khí.</span>';
   return '<span>Địa ngục · '+(charged(b)?'Thiên phạt sắp giáng! Thủ thế để chặn và phản đòn.':'Còn '+(2-b.flow22.foe%3)+' đòn trước Thiên phạt · Thủ thế đúng lúc để phản đòn.')+'</span>'
 }
 function answer(b,i,factor,notes){
   if(i!==1||!charged(b))return factor;
   b.qi=Math.min(5,b.qi+1);
   notes.push((SealLaw.state(b,0).reflect?'Đỡ':'Phản')+' Thiên phạt · chặn đòn, thêm 1 khí');
   return 0
 }
 function counter(b,i,hit,notes){
   if(i!==1||!charged(b)||SealLaw.state(b,0).reflect)return hit;
   const extra=Math.ceil(b.max*.08);
   if(extra)notes.push('Trả lại '+extra+' sát thương');
   return hit+extra
 }
 return {active,opponent,charged,hint,answer,counter}
})();

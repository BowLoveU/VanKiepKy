'use strict';
const DaoAssault=(()=>{
 const {active:on,state,charge}=DaoPassives;
 const {shield,recover}=DaoWard;
 function power(b,i,m,hp,qi,hit){
   if(i===3||!hit)return hit;
   const a=b.meridian,turn=b.flow22.hero,even=turn%2===1;
   let percent=100;
   if(on(4))percent+=(a?.combo||0)*2;
   if(on(7)&&b.hp*4<b.max)percent+=15;
   if(on(10))percent+=Math.min(5,Math.floor(turn/3))*4;
   if(on(11))percent+=even?40:-15;
   if(on(25)&&a?.wounded){percent+=15;delete a.wounded;m.notes.push('Nghịch kình')}
   if(on(26)&&even)percent-=20;
   if(on(33))percent+=4*(m.spentBefore||0);
   if(on(34)&&a?.echo&&i===0){percent+=50;delete a.echo;m.notes.push('Dư âm')}
   if(on(36)&&i===2)percent+=8*(qi-ult());
   if(on(50)&&DaoAfflictions.kinds(b))percent+=10;
   if(on(51))percent+=5*(a?.flame?.length||0);
   if(on(54)&&hp*2<s.max)percent+=14;
   if(on(56))percent+=15;
   if(on(64))percent+=5*Math.min(4,DaoAfflictions.kinds(b));
   if(on(86)&&i===2&&hp*2>s.max){
     const price=Math.min(s.hp-1,Math.floor(hp*.08));
     if(price>0){percent+=30;s.hp-=price;m.notes.push('Huyết tế −'+price+' máu')}
   }
   if(percent!==100)m.notes.push('Đạo đồ '+(percent>100?'+':'')+(percent-100)+'%');
   if(on(13)&&!a?.opened)m.opener=Math.floor(hit*.55);
   return Math.floor(hit*percent/100)
 }
 function prepare(b,i,qi,m,factor){
   if(i===3)return factor;
   const lines=m.notes;
   if(on(20)&&i===1)shield(b,s.max*.04,lines);
   if(on(26)&&b.flow22.hero%2)shield(b,s.max*.06,lines);
   if(on(33)&&!b.meridian?.opened){charge(b,1,lines,'Tụ tức');state(b).opened=true}
   if(on(39)&&(i===1&&!qi||i===2))shield(b,s.max*.07,lines);
   if(on(41)&&i===1)charge(b,1,lines,'Tĩnh thủ');
   if(on(85)&&i===1)recover(b,(s.max-s.hp)*.08,lines,'Thay lá',true);
   if(on(33)){
     const a=state(b);
     m.spentBefore=a.spent||0;
     if(i===2)a.spent=Math.min(10,m.spentBefore+ult())
   }
   if(i!==2)return factor;
   if(on(34))state(b).echo=true;
   if(on(35)){
     const a=state(b);
     a.ults=((a.ults||0)+1)%2;
     if(!a.ults)charge(b,1,lines,'Lưu chuyển')
   }
   if(on(42)&&qi===5)recover(b,s.max*.07,lines,'Dưỡng thần');
   if(on(44)&&qi===5&&!b.meridian?.full){
     state(b).full=true;charge(b,ult(),lines,'Ngũ khí triều tông');
     factor=CombatEffects.block(m,'Ngũ khí triều tông')
   }
   return factor
 }
 function bonus(b,i,m,hit,room){
   if(i===3||!hit)return hit;
   const lines=m.notes;
   let percent=DaoAfflictions.burst(b,i,lines);
   if(on(14)||on(37)&&i===2){
     const a=state(b);
     a.hits=((a.hits||0)+1)%3;
     if(!a.hits){percent+=on(14)?35:45;lines.push(on(14)?'Vạn kiếm quy tông':'Triều nguyên')}
   }
   if(m.opener){state(b).opened=true;lines.push('Nhất kiếm')}
   const extra=Math.min(Math.max(0,room-hit),Math.floor(hit*percent/100)+(m.opener||0));
   if(extra)lines.push('Sát thương chuẩn +'+extra);
   return hit+extra
 }
 function landed(b,i,m,hit){
   if(i===3||!hit)return;
   const lines=m.notes;
   if(on(5)){
     const a=state(b);
     a.drain=Math.min(8,(a.drain||0)+1);
     recover(b,hit*a.drain/100,lines,'Ẩm huyết')
   }
   if(on(12)&&b.flow22.hero%2&&Math.random()<.5)recover(b,Math.min(hit/4,s.max*.08),lines,'Hồi phong');
   if(on(70)&&i===1)shield(b,s.max*.04,lines);
   if(on(71)&&!i&&b.meridian?.frost)charge(b,1,lines,'Hàn triều');
   if(on(78)){
     const extra=on(88)&&s.hp*3<s.max;
     recover(b,s.max*(extra?.06:.02),lines,extra?'Nở muộn':'Sinh cơ',true)
   }
   if(b.hp)DaoAfflictions.inflict(b,i,lines,m.seeds)
 }
 function combo(b,n){
   if(n&&on(4)){
     const a=state(b);
     a.combo=Math.min(10,(a.combo||0)+n)
   }
 }
 return {power,prepare,bonus,landed,combo}
})();

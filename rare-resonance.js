'use strict';
// Each school shares a second use for its seals. Combat and the catalogue
// read the same rules. The catalogue order is also the persisted art id.
const RareResonance=(()=>{
 const releaseText='Tuyệt kỹ hoặc Thiên Lôi Ấn tiêu hết Kiếm ý, cộng 100% công lực mỗi tầng.';
 function gather(b,n,notes){
   const old=b.swordWill||0;
   b.swordWill=Math.min(5,old+n);
   if(b.swordWill>old)notes.push('Kiếm ý '+b.swordWill+'/5')
 }
 function release(b,atk,notes){
   if(!b.swordWill)return 0;
   const hit=atk*b.swordWill;
   notes.push('Rút kiếm ×'+b.swordWill+' · +'+hit+' sát thương gốc');
   delete b.swordWill;
   return hit
 }
 function cleanse({b,notes}){
   if(b.flow22.pillWait){b.flow22.pillWait=0;notes.push('Gỡ Khóa đan')}
   else DaoWard.shield(b,s.max*.12,notes)
 }
 function breakStance({b,notes,m}){
   if(b.tactic?.guard){delete b.tactic.guard;notes.push('Phá Hộ trận')}
   else (m.seeds??=[]).push(['bleed',1])
 }
 const poisons=[
   {text:'Gieo độc cho 3 lượt tới, kể cả khi địch chưa trúng độc.',always:true,
     cast({b,notes}){b.poison=3;notes.push('Gieo độc · 3 lượt')}},
   {text:'Mỗi lượt độc cho khiên bằng 6% máu tối đa.',
     cast({b,c,notes}){DaoWard.shield(b,s.max*.06*c.poison,notes)}},
   {text:'Rút hết độc, cộng 100% công lực mỗi lượt độc.',
     cast({b,c,notes}){delete b.poison;notes.push('Rút độc ×'+c.poison);return 100*c.poison}},
   {text:'Kéo dài độc về 3 lượt và gieo Băng giá nếu đòn chính trúng.',
     cast({b,m,notes}){b.poison=3;notes.push('Nuôi độc · 3 lượt');(m.seeds??=[]).push(['frost',1])}},
   {text:'Đòn chính trúng gieo 1 tầng Thiêu đốt mỗi lượt độc còn lại.',
     cast({c,m}){(m.seeds??=[]).push(['burn',c.poison])}}
 ];
 function overHeal({b,excess,notes}){
   if(excess)DaoWard.shield(b,excess,notes)
 }
 function link({b,realm,notes}){
   if(!realm?.id)return;
   b.art26.ready[realm.id]--;
   notes.push('Hợp kích · chiêu cảnh giới hồi sớm 1 lượt');
   return 120
 }
 const schools=[
   {text:'Tích 2 Kiếm ý (tối đa 5). '+releaseText,cast({b,notes}){gather(b,2,notes)}},
   {text:'Gỡ Khóa đan. Nếu đan đã sẵn sàng, tạo khiên bằng 12% máu tối đa.',cast:cleanse},
   {text:'Tích 1 Kiếm ý (tối đa 5). Đòn chính trúng gieo 1 tầng Hỏa diễm.',
     cast({b,m,notes}){gather(b,1,notes);(m.seeds??=[]).push(['flame',1])}},
   {text:'Phá Hộ trận. Nếu địch không có Hộ trận, đòn chính trúng gây Xuất huyết.',cast:breakStance},
   null, // Each poison seal has a different role in the sequence.
   {text:'Giảm một nửa hồi máu địch trong 2 lượt và hút 12% máu địch mất từ đòn chính.',
     cast({b,m,notes}){b.flow22.woundTurns=2;m.drain=(m.drain||0)+.12;notes.push('Đoạt sinh · 2 lượt')}},
   {text:'Tích 1 Kiếm ý và thêm 1 tầng mỗi khí từ phép này vượt 5. Tối đa 5 tầng.',
     cast({b,overflow,notes}){gather(b,1+overflow,notes)}},
   {text:'Lượng hồi dư từ phép này hóa khiên, kể cả ngoài điều kiện.',always:true,cast:overHeal},
   {text:'Tạo khiên bằng 10% máu tối đa. Nếu đã có khiên Đạo đồ, cộng thêm 150% công lực.',
     cast({b,notes}){const held=DaoWard.reserve(b);DaoWard.shield(b,s.max*.10,notes);return held?150:0}},
   {text:'Ghép với chiêu cảnh giới để thêm 120% công lực và rút 1 lượt hồi của chiêu ấy.',cast:link}
 ];
 function rule(i){
   if(i===1)return schools[7];
   if(i>=24&&i<=28)return poisons[i-24];
   return schools[Math.floor((i-4)/5)]
 }
 function describe(i){
   if(!i)return ' '+releaseText;
   const r=rule(i);
   return r.always?' '+r.text:' Khi ấy, '+r.text[0].toLowerCase()+r.text.slice(1)
 }
 function damage(i,ctx){
   if(!i)return release(ctx.b,ctx.atk,ctx.notes);
   const r=rule(i);
   if(!r.always&&!RareCatalog.favored(i,ctx.c))return 0;
   const rate=r.cast(ctx)||0;
   const gain=Math.floor(ctx.atk*rate/100);
   if(gain)ctx.notes.push('Liên chiêu +'+gain+' sát thương gốc');
   return gain
 }
 return {describe,damage,release,releaseText}
})();

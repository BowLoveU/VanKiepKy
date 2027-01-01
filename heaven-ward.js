'use strict';
// A ward belongs to this rival in this fight. It is never part of a title or a transferable landscape.
const HeavenWard=(()=>{
 const rank=b=>b?.tag==='skyRival'?1+(b.flow22?.level||0):0;
 const pierces=b=>rank(b)>=3;
 const limit=b=>Math.max(1,Math.floor(b.max*3/10));
 const cap=(b,hit)=>rank(b)?Math.min(hit,limit(b)-(b.wardLoss||0)):hit;
 const waiting=b=>b.wardAnswer!==undefined;
 const reserve=b=>rank(b)>=5&&!b.wardSpent?(b.wardQi??0)+(b.studyQi||0):0;
 const path=b=>rank(b)>=3&&!b.wardUsed?b.rival%3:-1;
 const protects=b=>waiting(b)||rank(b)>=2&&(!b.lampBroken||reserve(b)>0||path(b)===0||path(b)===1&&b.hp*100>=15*b.max);
 const response=b=>b.wardAnswer?'Thủ thế':'Xuất chiêu';
 function valid(b){
   if(!b)return true;
   return (b.lampBroken===undefined||rank(b)>=2&&b.lampBroken===true)&&
     (b.wardUsed===undefined||rank(b)>=3&&b.wardUsed===true)&&
     (b.wardWeak===undefined||rank(b)>0&&b.wardWeak===true)&&
     (b.wardLoss===undefined||rank(b)>0&&sane(b.wardLoss,limit(b)+1)&&b.wardLoss>0)&&
     (b.wardQi===undefined||rank(b)>=5&&b.wardQi===1&&!b.wardSpent)&&
     (b.wardSpent===undefined||rank(b)>=5&&b.wardSpent===true&&b.lampBroken===true)&&
     (b.wardThreads===undefined||waiting(b)&&sane(b.wardThreads,7)&&b.wardThreads>0)&&
     (!waiting(b)||!!b.wardSpent&&sane(b.wardAnswer,2)&&b.hp===1)
 }
 const arts=[
   ['Trấn Mạch','Chặn sát thương chí tử từ Xuất huyết, Thiêu đốt hoặc Hỏa diễm.'],
   ['Thế Ngọc','Khi còn ít nhất 15% máu, chặn một nhát chí tử trước Tàn Đăng.'],
   ['Hồi Mạch','Cuối lượt địch, nếu còn tối đa 20% máu, hồi thêm 12% máu tối đa.']
 ];
 const warning='Khi thắng, ngươi mất 5% máu tối đa (còn ít nhất 1), đối thủ mất tối đa 40 tu vi trong bậc.';
 function entries(tier,b,n=b?.rival){
   const rows=[['Hộ thể','Mỗi lượt chỉ mất tối đa 30% máu tối đa'+(b?' ('+limit(b)+' máu)':'')+', trừ sát thương thật của Pháp tắc.'],
     ['Kiệt lực',b?.wardWeak?'Đang chịu · Giảm 50% sát thương gây ra trong lượt địch tới.':'Chạm trần sẽ giảm 50% sát thương gây ra ở lượt địch kế tiếp.']];
   if(tier>=2)rows.push(['Tàn Đăng',b?.lampBroken?'Đã vỡ.':'Giữ 1 máu khi trúng đòn chí tử và chặn các nhát còn lại của liên kích.',b?.lampBroken]);
   if(tier>=3){
     const [name,effect]=arts[n%3];
     rows.push([name,b?.wardUsed?'Đã dùng.':effect+' Một lần mỗi trận.',b?.wardUsed],['Phá giáp','Mọi đòn xuyên giáp cơ bản.'])
   }
   if(tier>=4)rows.push(['Sinh tức','Cuối lượt địch hồi 10% máu tối đa.']);
   if(tier>=5){
     const active=b&&waiting(b);
     const text=active?'Dùng '+response(b)+' ngay lượt tới để phá thế. Nếu bỏ lỡ, địch hồi 20% máu.':
       b?.wardSpent?'Đã dùng.':'Khi nguy tử, địch tiêu toàn bộ khí'+(b?' (còn '+reserve(b)+')':'')+' để giữ 1 máu và chờ phá thế. Cần ít nhất 1 khí, một lần mỗi trận.';
     rows.push(['Mượn Mệnh',text,b?.wardSpent&&!active])
   }
   rows.push(['Lưỡng thương',warning]);
   return rows
 }
 const describe=(tier,b)=>entries(tier,b).map(([name,text])=>name+' · '+text).join(' ');
 const list=(tier,b,n)=>'<ul class="wardList">'+entries(tier,b,n).map(([name,text,used])=>
   '<li'+(used?' class="spent"':'')+'><b>'+name+'</b><span>'+text+'</span></li>').join('')+'</ul>';
 function spend(b,lines,note){
   lines.push('Thiên Hộ · '+arts[path(b)][0]+' '+note);
   b.wardUsed=true
 }
 function receive(b,raw,lines,periodic=false){
   if(!rank(b)){b.hp=Math.max(0,b.hp-raw);return raw}
   if(!b.hp||waiting(b)||!raw)return 0;
   const before=b.hp,amount=cap(b,raw);
   if(!amount)return 0;
   if(amount>=before&&!LawMandate.blocked(b,1)&&(periodic&&path(b)===0||path(b)===1&&before*100>=b.max*15)){
     spend(b,lines,'chặn nhát chí tử');return 0
   }
   b.hp=Math.max(0,b.hp-amount);
   if(!b.hp&&rank(b)>=2&&!LawMandate.blocked(b,1)){
     if(!b.lampBroken){
       b.lampBroken=true;b.hp=1;
       lines.push('Thiên Hộ · Tàn Đăng vỡ, giữ 1 máu')
     }else if(reserve(b)){
       const qi=reserve(b);
       delete b.studyQi;delete b.wardQi;
       b.wardSpent=true;b.wardThreads=qi;b.hp=1;
       b.wardAnswer=(b.tactic?.school||0)%2;
       lines.push('Thiên Hộ · Mượn Mệnh tiêu hết '+qi+' khí, giữ 1 máu · Phá bằng '+response(b))
     }
   }
   const lost=before-b.hp;
   if(lost)b.wardLoss=(b.wardLoss||0)+lost;
   if(b.wardLoss===limit(b))lines.push('Thiên Hộ chạm trần '+b.wardLoss+' máu trong lượt · Kiệt lực ở lượt địch kế tiếp');
   return lost
 }
 // Every source shares the active turn. A reflected hit can arm the following enemy turn.
 function closeTurn(b,hero,lines){
   if(!rank(b))return;
   if(!hero&&b.wardWeak){
     lines.push('Thiên Hộ · Kiệt lực giảm 50% sát thương gây ra');
     delete b.wardWeak
   }
   if(b.wardLoss===limit(b)&&b.hp)b.wardWeak=true;
   delete b.wardLoss
 }
 function heal(b,ratio,label,lines){
   const hp=CombatEffects.recovery(b,Math.floor(b.max*ratio));
   if(hp>0){b.hp+=hp;lines.push(label+' hồi '+hp+' máu')}
 }
 function endEnemy(b,lines){
   if(!b.hp||!s.hp||waiting(b))return;
   if(path(b)===2&&b.hp*5<=b.max){
     b.wardUsed=true;heal(b,.12,'Thiên Hộ · Hồi Mạch',lines)
   }
   if(rank(b)>=4)heal(b,.1,'Thiên Hộ',lines)
 }
 function answer(b,move,lines){
   const broken=move===b.wardAnswer;
   delete b.wardAnswer;delete b.wardThreads;
   if(broken){b.hp=0;lines.push('Phá thế Mượn Mệnh · Thiên kiêu gục ngã')}
   else heal(b,.2,'Thoát Mượn Mệnh, địch',lines);
   return broken
 }
 return {valid,rank,cap,protects,pierces,describe,list,warning,receive,closeTurn,endEnemy,waiting,response,answer}
})();

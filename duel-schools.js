'use strict';
// Practice bouts have their own turn clock and never change the player's purse or wounds.
const DuelSchools=(()=>{
 const drills=[
   ['Kiếm chặn đường lui','Ghim kiếm vào nơi địch sẽ tụ lực sau hai lượt. Nếu hụt, rút về để đấu thường.'],
   ['Đấu trên cầu gãy','Đẩy đối thủ qua mép cầu hoặc đánh cạn máu trước khi cả ba nhịp sập.'],
   ['Đấu giữ người','Giải vây trước khi con tin bị thương. Mỗi lời nói chỉ có tác dụng một lần.'],
   ['Song kiếm cách bờ','Hai kiếm khách luân phiên đánh và đỡ. Cắt dây nối hoặc dụ đối phương chém đứt.'],
   ['Ấn không sát sinh','Bẻ gãy binh khí và buộc đối thủ chịu thua. Lửa và độc vẫn cháy vào cuối lượt.'],
   ['Khán đài đổi phe','Mỗi ba lượt, khán giả gọi một thế. Thuận ý lấy sức, trái ý dụ đối thủ vào bẫy.']
 ];
 const banks=['tả','trung','hữu'],stances=['công','thủ','phản'];
 function begin(id){
   return {id,hp:24,foe:24,taken:0,turn:0,blade:-1,chargeAt:2,edge:0,planks:3,hostage:3,trust:0,wire:3,weapon:2,poison:0,burn:0,boon:0,trap:0,sprung:0,log:[]}
 }
 const location=x=>[0,1,2,1][x.turn%4];
 const chant=x=>Math.floor(x.turn/3)%3;
 function mortalBlow(x,i){
   const poison=i===3?3:x.poison,burn=i===4?2:x.burn;
   const hit=(i===0&&x.weapon?4:i===2?12:0)+(poison?3:0)+(burn?5:0);
   return {hit,poison:Math.max(0,poison-1),burn:Math.max(0,burn-1)}
 }
 function captureChoices(x){
   if(!x.vow)return ['Thề bắt sống','Đấu tự do'];
   return ['Phá binh khí','Ép hàng · cần ≤ 16 máu','Đánh mạnh','Gieo độc · 3 × 3','Châm lửa · 5 × 2'].map((name,i)=>{
     const {hit}=mortalBlow(x,i);
     const result=x.vow===1&&hit>=x.foe?'Vỡ lời thề':'Địch còn '+Math.max(0,x.foe-hit)+' máu';
     return name+'<small>'+result+'</small>'
   })
 }
 function choices(x){
   switch(x.id){
    case 0:return x.blade<0?['Cắm tả','Cắm trung','Cắm hữu','Đánh thường · 5']:['Rút kiếm · 3','Nép mình'];
    case 1:return ['Đẩy một bước',x.planks===1?'Trọng kích · Cầu sẽ sập':'Trọng kích · 10 · Vỡ 1 nhịp','Đón thế địch · 3'];
    case 2:return ['Đánh lệch tay','Hạ vũ khí','Đổi con tin','Đỡ thay'];
    case 3:return ['Chém dây','Nhử vào tầm','Né mũi kiếm','Song kích · 8'];
    case 4:return captureChoices(x);
    case 5:return ['Công · 6','Thủ · 2','Phản · 4']
   }
 }
 function state(x){
   switch(x.id){
    case 0:return 'Địch đi tả → trung → hữu → trung → tả. Đang ở '+banks[location(x)]+'. '+(x.blade<0?'Kiếm trong tay.':'Kiếm ở '+banks[x.blade]+'. ')+(x.turn===x.chargeAt?'Địch tụ lực lượt này.':'Địch tụ lực ở lượt '+(x.chargeAt+1)+'.');
    case 1:return 'Còn '+x.planks+' nhịp · Cách mép '+(3-x.edge)+' bước. '+(x.turn%2?'Địch lao tới, đón thế để đẩy 2 bước.':'Địch phòng bị, bước đẩy tiêu 4 máu.');
    case 2:return 'Con tin còn '+x.hostage+' sức · Viện binh sau '+(4-x.turn)+' lượt. '+(x.turn%2?'Cánh tay địch đang hở.':'Địch nấp sau con tin.')+(x.trust?' Hắn đang chờ đổi người.':'');
    case 3:return (x.turn%2?'Mạc công, Vân thủ':'Vân công, Mạc thủ')+' · Dây còn '+x.wire+' nút. '+(x.lure?'Đòn tới trúng dây nếu né.':x.wire?'Mỗi đòn trực diện bị đỡ, chỉ gây 2 máu.':'Mất hộ vệ, địch chỉ gây 1 máu.');
    case 4:return !x.vow?'Chọn lời thề trước khi vào trận.':'Vũ khí còn '+x.weapon+' độ bền · Độc '+x.poison+' lượt · Lửa '+x.burn+' lượt. Cuối lượt rút '+(3*!!x.poison+5*!!x.burn)+' máu trước khi xét đầu hàng.';
    case 5:return 'Khán đài hô “'+stances[chant(x)]+'” · '+(x.turn%3?'Hô lại sau '+(3-x.turn%3)+' lượt.':'Làm theo hồi 4 máu. Trái ý gài bẫy.')+' '+(x.turn%3===1?'Địch xông lên!':'Địch thăm dò.')+' Bẫy đã gài '+x.trap+'.'
   }
 }
 function resolve(x,i){
   let hurt=4,hit=0,note='';
   switch(x.id){
    case 0:{
     if(x.blade<0){
       if(i===3)hit=5;
       else{x.blade=i;x.chargeAt=x.turn+2}
     }
     else if(!i){x.blade=-1;hit=3}else hurt=1;
     if(x.turn===x.chargeAt){
       x.chargeAt+=3;
       if(x.blade===location(x)){hurt=0;hit=16;note='Ngắt tụ lực';x.blade=-1}
       else{hurt=11;note='Địch tụ lực thành công'}
     }
     break
    }
    case 1:
     if(!i){x.edge++;hurt=x.turn%2?8:4}
     if(i===1){x.planks--;if(x.planks)hit=10}
     if(i===2){hit=3;hurt=1;if(x.turn%2)x.edge+=2}
     if(x.edge>=3)x.end='Đối thủ rơi khỏi cầu.';
     else if(!x.planks)x.fail='Cầu sập trước khi giao đấu kết thúc.';
     break;
    case 2:
     if(!i&&x.turn%2)x.end='Kiếm rơi xuống nước. Con tin tự chạy về bờ.';
     else if(i===2&&x.trust)x.end='Đổi người thành công. Ngươi theo hắn tới tận cửa quan.';
     else if(i===1&&!x.trust){x.trust=1;note='Địch chịu nghe lời thương lượng'}
     else if(i===3)hurt=6;
     else x.hostage-=2;
     if(x.hostage<=0)x.fail='Con tin bị thương.';
     else if(!x.end&&x.turn===3)x.end='Viện binh đến. Dân chài đưa con tin về nhà.';
     break;
    case 3:{
     hurt=x.wire?4:1;
     if(i===0&&x.wire)x.wire--;
     if(i===2){hurt=1;if(x.lure&&x.wire){note='Mũi kiếm cắt đứt dây';x.wire=0}}
     if(i===3)hit=x.wire?2:8;
     x.lure=i===1;
     break
    }
    case 4:{
     if(!x.vow){x.vow=i+1;return}
     const blow=mortalBlow(x,i);
     if(i===0&&x.weapon)x.weapon--;
     hit=blow.hit;x.poison=blow.poison;x.burn=blow.burn;
     if(x.vow===1&&hit>=x.foe)x.fail='Đối thủ gục ngã. Lời thề đã vỡ.';
     else if(i===1&&!x.weapon&&x.foe-hit<=16)x.end='Đối thủ giao ấn và nhận thua.';
     if(!x.weapon)hurt=1;
     break
    }
    case 5:{
     const rush=x.turn%3===1;
     hurt=i===1?0:rush?9:3;hit=[6,2,4][i];
     if(!(x.turn%3)){
       if(i===chant(x)){x.boon++;x.hp=Math.min(24,x.hp+4);note='Khán giả tiếp sức'}
       else x.trap++
     }else if(rush&&x.trap){x.trap--;x.sprung++;hit+=6;hurt=0;note='Địch mắc bẫy'}
    }
   }
   x.foe=Math.max(0,x.foe-hit);
   if(!x.foe&&!x.fail)x.end='Thắng bằng thực lực.';
   if(!x.end&&!x.fail){hurt=Math.min(hurt,x.hp);x.hp-=hurt;x.taken+=hurt}
   else hurt=0;
   if(!x.hp)x.fail='Ngươi đã kiệt sức.';
   x.turn++;
   x.log.unshift([note,hit?'Gây '+hit+' máu':'',hurt?'Mất '+hurt+' máu':''].filter(Boolean).join(' · ')||'Đã hóa giải đòn.');
   x.log.length=Math.min(3,x.log.length)
 }
 let match;
 const action=(key,text)=>'<button data-duel-school="'+key+'">'+text+'</button>';
 function draw(x,focus){
   const result=x&&(x.end||x.fail);
   const score=result?'Đã đấu '+x.turn+' lượt · Mất '+x.taken+' máu':x?'Lượt '+(x.turn+1):'';
   const crowd=result&&x.id===5?'<p>Thuận ý '+x.boon+' lần · Trái ý '+(x.sprung+x.trap)+' lần · Địch mắc bẫy '+x.sprung+' lần.</p>':'';
   const body=!x?drills.map(([name,note],id)=>action(id,'<b>'+name+'</b><small>'+note+'</small>')).join(''):
    '<h3>'+drills[x.id][0]+'</h3><p>'+drills[x.id][1]+'</p><div class="schoolState" role="status"><b>'+score+' · Ta '+x.hp+' máu · Địch '+x.foe+' máu</b><p>'+(result||state(x))+'</p>'+crowd+'</div>'+
    (result?action(x.id,'Thử lại'):choices(x).map((name,i)=>action('move-'+i,name)).join(''))+
    '<small>'+x.log.join('<br>')+'</small>'+action('open','Chọn trận khác');
   dlg.innerHTML='<div class="spread modalHead"><h2>Võ đài · Diễn luyện</h2>'+ib('close','close','Đóng')+'</div><section class="schoolBoard">'+body+'</section>';
   if(!dlg.open)dlg.showModal();
   const target=dlg.querySelector('[data-duel-school="'+focus+'"]')||dlg.querySelector('[data-duel-school]');
   dlg.scrollTop=0;
   target.focus()
 }
 document.addEventListener('click',event=>{
   const node=event.target.closest('[data-duel-school]');
   if(!node||!node.isConnected||mode!=='play'||!alive()||s.battle||s.victory18)return;
   const key=node.dataset.duelSchool;
   if(key==='open'){modal='duelSchool';match=null}
   else if(modal!=='duelSchool'||!dlg.open)return;
   else if(drills[+key])match=begin(+key);
   else if(match&&!match.end&&!match.fail&&key.startsWith('move-')&&choices(match)[+key.slice(5)])resolve(match,+key.slice(5));
   else return;
   draw(match,key)
 });
 return {begin,resolve,choices,state}
})();

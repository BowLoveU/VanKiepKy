'use strict';
// Each cultivator alternates two stances. The response window is the last hero action before release.
const DuelTactics=(()=>{
 const stances=[
   ['Khai sơn',1,'Sức đòn +80%'],
   ['Hấp nguyên',0,'Hút 2 khí và hồi 4% máu'],
   ['Hộ trận',2,'Dựng Kính và giảm 55% đòn chính kế tiếp'],
   ['Tẩy trần',0,'Giải độc, Cháy và các dấu Đạo đồ'],
   ['Tỏa mạch',1,'Khóa đan 2 lượt và tăng 35% sức đòn']
 ];
 const moves=['Xuất chiêu','Thủ thế','Tuyệt kỹ'];
 const openings=[
   ['Tụ khí','Vào trận thêm 1 khí.'],
   ['Thủ sơn','Chặn đòn địch đầu tiên. Đòn đầu của ngươi giảm 50% sát thương.'],
   ['Kỳ tập','Đòn đầu của ngươi mạnh thêm 60%. Đòn đầu của địch mạnh thêm 25%.'],
   ['Phục kích','Phá thế thành công chặn trọn đòn đó thay vì giảm một nửa.']
 ];
 function select(opening){
   return '<section class="openingChoice"><b>Thế nhập trận</b><div>'+openings.slice(0,SkyTrials.mastered()?4:3).map(([name],n)=>
     '<button data-do="skyOpening:'+n+'" aria-pressed="'+(n===opening)+'">'+name+'</button>').join('')+
     '</div><small aria-live="polite">'+openings[opening][1]+'</small></section>'
 }
 function enter(b,opening){
   b.tactic.opening=opening;
   if(!opening)b.qi=Math.min(5,b.qi+1);
   b.note=openingText(opening)+' '+b.note
 }
 const openingText=i=>openings[i].join(' · ');
 function attack(b,value,lines){
   const opening=b.tactic?.opening;
   if(!opening||b.tactic.struck||!value)return value;
   b.tactic.struck=true;lines.push(openings[opening][0]+(opening===1?' −50%':' +60%'));
   return Math.floor(value*(opening===1?.5:1.6))
 }
 const enabled=b=>!!b.tactic;
 function valid(b){
   const a=b?.tactic;
   if(a===undefined)return true;
   return !!a&&typeof a==='object'&&!Array.isArray(a)&&sane(a.school,10)&&
    (a.opening===undefined||sane(a.opening,4))&&(a.struck===undefined||a.struck===true)&&
    (a.broken===undefined||a.broken===true)&&(a.guard===undefined||a.guard===true)
 }
 function create(b,school){
   b.tactic={school}
 }
 function stance(b,turn=b.flow22.foe){
   const n=b.tactic.school;
   return (n+(Math.floor(turn/4)%2)*(n<5?2:3))%5
 }
 function due(b){
   return enabled(b)&&b.flow22.foe%4===1
 }
 const enraged=b=>enabled(b)&&b.hp*5<=b.max*2;
 function banner(b,brief=false){
   if(!enabled(b))return '';
   const f=b.flow22,wait=(5-f.foe%4)%4;
   const [name,move,effect]=stances[stance(b,f.foe+wait)];
   const cost=move===2?' ('+ult()+' khí)':'';
   const timing=wait?'Sau '+wait+' lượt địch':b.tactic.broken?'Đã phá thế':Clash.ours(b)?'Phá bằng '+moves[move]+cost:'Sắp ra đòn';
   if(brief)return name+' · '+timing;
   const flags=[SkyTrials.hint(b),enraged(b)&&'Quyết tử +20% công',b.tactic.guard&&'Hộ trận đang chắn'].filter(Boolean);
   return '<div class="rivalOmen'+(wait||b.tactic.broken?'':' ready')+'"><b>'+name+' · '+timing+'</b>'+
     (b.tactic.broken?'':' · '+effect)+(flags.length?' · '+flags.join(' · '):'')+'</div>'
 }
 function advice(b){
   if(HeavenWard.waiting(b))return 'Mượn Mệnh · Phá bằng '+HeavenWard.response(b)+' ở lượt của ngươi, nếu lỡ địch hồi 20% máu.';
   if(!enabled(b))return '';
   const f=b.flow22;
   if(due(b)){
     const [name,move]=stances[stance(b)];
     return b.tactic.broken?'Đã phá '+name:name+' · '+(Clash.ours(b)?'Dùng '+moves[move]+(move===2?' ('+ult()+' khí)':''):'Sắp ra đòn')
   }
   if(b.tag==='skyRival'&&f.foe%4===2)return RivalArts.name(b)+' · '+(gearSealed(b)?'Đang bị khóa':'Sắp ra đòn');
   if(!f.foe&&b.tactic.opening!==undefined)return openings[b.tactic.opening][0]+' · '+(f.first?'Ngươi':'Địch')+' đánh trước';
   if(b.trial)return SkyTrials.hint(b);
   return b.tactic.guard?'Hộ trận · Chắn 55%':enraged(b)?'Quyết tử · Địch tăng 20% công':''
 }
 function recommend(b,style){
   if(HeavenWard.waiting(b))return b.wardAnswer;
   if(!due(b)||style===1||b.tactic.broken)return -1;
   const move=stances[stance(b)][1];
   if(move===2&&b.qi<ult())return -1;
   return move
 }
 function answer(b,i,lines){
   if(!due(b)||b.tactic.broken)return;
   const [name,move]=stances[stance(b)];
   if(i!==move)return;
   b.tactic.broken=true;
   lines.push('Phá thế '+name+(b.tactic.opening===3?' · Phục kích chặn đòn':' · sức đòn địch còn một nửa'));
   DaoPassives.charge(b,1,lines,'Phá thế')
 }
 function power(b,raw){
   if(!enabled(b))return raw;
   raw=SkyTrials.power(b,raw);
   const opening=b.flow22.foe?0:b.tactic.opening;
   const amp=(enraged(b)?1.2:1)*(opening===1?0:opening===2?1.25:1);
   if(!due(b))return raw*amp;
   if(b.tactic.broken&&b.tactic.opening===3)return 0;
   const id=stance(b);
   return raw*amp*(b.tactic.broken?.5:id===0?1.8:id===4?1.35:1)
 }
 function block(b,hit,lines){
   if(!hit||!b.tactic?.guard)return hit;
   delete b.tactic.guard;
   const amount=Math.floor(hit*.55);
   lines.push('Hộ trận chặn '+amount);return hit-amount
 }
 function release(b,lines){
   if(!due(b)||b.tactic.broken||!s.hp||!b.hp||SkyPowers.sleep(b)||StarSkills.frost(b)||PaperCharms.freeze(b))return;
   const id=stance(b),f=b.flow22;
   lines.push(stances[id][0]);
   if(id===1){
     const qi=Math.min(b.qi,2),hp=CombatEffects.recovery(b,Math.floor(b.max*.04));
     b.hp+=hp;b.qi-=qi;lines.push('Hút '+qi+' khí, hồi '+hp+' máu')
   }
   if(id===2){
     b.tactic.guard=true;
     if(f.counter)CombatEffects.raiseMirror(f.counter)
   }
   if(id===3){
     delete b.poison;delete b.burn37;
     if(b.meridian)for(const key of ['bleed','burn','flame','frost'])DaoAfflictions.remove(b.meridian,key);
     lines.push('Gột sạch dấu trên người')
   }
   if(id===4)f.pillWait=2
 }
 function finish(b){
   if(enabled(b))delete b.tactic.broken
 }
 return {select,enter,openingText,attack,advice,create,valid,banner,recommend,answer,power,block,release,finish}
})();

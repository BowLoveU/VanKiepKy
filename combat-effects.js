'use strict';
const CombatEffects=(()=>{
 const moves=[
   'Hút 10% máu địch mất',
   'Phản 25% máu mất ở đòn tới',
   'Thêm 25% công thành sát thương chuẩn · Địch giảm 50% hồi máu trong 2 lượt'
 ];
 const moveText=i=>moves[i]||'';
 function valid(f){
   if(!f)return true;
   const q=f.blocks,c=f.counter;
   if(c?.extra!==undefined&&(!c.ready||!sane(c.extra,500001)||!c.extra))return false;
   return (q===undefined||Array.isArray(q)&&q.length>0&&q.length<=100000&&f.shield===0&&f.blocker===q[0]&&
     q.every(name=>typeof name==='string'&&name.length>0&&name.length<=100))&&
     (f.return23===undefined||sane(f.return23,97))&&
     (f.reflect===undefined||f.reflect===true)&&
     (f.woundTurns===undefined||[1,2].includes(f.woundTurns))
 }
 // Keep the original shield multiplier for previews and legacy turns.
 function block(move,name){
   (move.blocks??=[]).push(name);
   return 0
 }
 function raiseMirror(c){
   if(c.ready)c.extra=(c.extra||0)+1;
   c.ready=true
 }
 function lowerMirror(c,shatter=false){
   if(c.extra&&!shatter){
     if(!--c.extra)delete c.extra
   }else{c.ready=false;delete c.extra}
 }
 function scripture(chapter,b,m){
   if(!chapter?.won)return null;
   const move=LoreCatalog.opening(chapter.book,chapter.bookGranted?chapter.prof:undefined);
   if(!move)return null;
   const hp=Math.min(SealLaw.heal(b,0,move.heal),s.max-s.hp),qi=Math.min(move.qi,5-b.qi);
   s.hp+=hp;b.qi+=qi;
   const effects=[move.hit&&'sức đòn +'+move.hit,hp&&'hồi '+hp+' máu',qi&&'+'+qi+' khí',move.guard&&'giảm '+move.guard+'% sức đòn tới'];
   m.notes.push(move.name+' · '+(effects.filter(Boolean).join(', ')||'Đã đầy'));
   return move
 }
 function arm(f,m,i,factor){
   if(i===1)f.reflect=true;
   if(m.blocks)(f.blocks??=[]).push(...m.blocks);
   f.shield=f.blocks?.length?0:factor;
   if(f.blocks)f.blocker=f.blocks[0]
 }
 function fixedBlocks(b){
   const f=b.flow22,labels=[];
   if(SkyPowers.sleep(b))labels.push('Lầu Mây Ngủ');
   if(StarSkills.frost(b))labels.push('Sương giáp');
   if(PaperCharms.freeze(b))labels.push('Phù Định Thân');
   if(!f.foe&&has(32))labels.push(talents[32][0]);
   if(f.foe===2&&art(10))labels.push(arts[10][0]);
   if(!f.foe&&b.tactic?.opening===1)labels.push('Thủ sơn');
   if(b.tactic?.opening===3&&b.tactic.broken)labels.push('Phục kích');
   return labels
 }
 // When two sources coincide, report only the one that paid for this turn.
 function blocker(b){
   return fixedBlocks(b)[0]||b.flow22.blocker||''
 }
 function endTurn(b,skipped){
   const f=b.flow22;
   // A skipped action or a scheduled immunity preserves the next-hit queue.
   if(f.shield===0&&!f.blocks)f.blocks=[f.blocker||'Hộ thể'];
   const fixed=fixedBlocks(b);
   if(fixed.length>(skipped?0:1))(f.blocks??=[]).push(...fixed.slice(skipped?0:1));
   if(!skipped&&!fixed.length)f.blocks?.shift();
   if(!f.blocks?.length){delete f.blocks;delete f.blocker;f.shield=1}
   else{f.shield=0;f.blocker=f.blocks[0]}
   delete f.reflect;delete f.return23;
   if(f.woundTurns&&!--f.woundTurns)delete f.woundTurns
 }
 function rows(b){
   const f=b.flow22;
   return f?BattleStatuses.rows(b,[...fixedBlocks(b),...(f.blocks||(f.shield===0?[f.blocker||'Hộ thể']:[]))]):[]
 }
 function recovery(b,amount){
   if(HeavenWard.waiting(b))return 0;
   return Math.min(b.max-b.hp,SealLaw.heal(b,1,amount))
 }
 function ultimate(b,i,atk,hit,move){
   if(i!==2||move.negated)return hit;
   const lines=move.notes;
   const extra=Math.floor(atk/4);
   if(extra)lines.push('Sát thương chuẩn +'+extra);
   if(hit+extra>0){
     b.flow22.woundTurns=2;
     lines.push('Giảm hồi máu địch 50% trong 2 lượt')
   }
   return hit+extra
 }
 function drain(i,m,damage){
   const rate=(m.drain||0)+(i===0?.1:0);
   const gain=Math.min(s.max-s.hp,SealLaw.heal(s.battle,0,Math.floor(damage*rate+1e-8)));
   if(gain>0&&s.hp>0){s.hp+=gain;m.notes.push('Hút máu +'+gain)}
 }
 function reflect(b,taken,lines){
   if(!taken||!s.hp)return;
   const percent=(b.flow22.return23||0)+(b.flow22.reflect?25:0)+(DaoPassives.active(19)?15:0);
   const raw=Math.floor(taken*percent/100);
   if(raw&&b.hp&&SealLaw.state(b,0).reflect){lines.push("Tĩnh Phản · Cấm phản sát thương");return}
   if(raw&&b.hp){
     const sent=BattleChoices.deal(b,raw,lines,10);
     lines.push((DaoPassives.active(19)?'Chấn sơn · ':'')+'Phản sát thương '+sent)
   }
 }
 return {valid,scripture,raiseMirror,lowerMirror,block,arm,blocker,endTurn,rows,recovery,ultimate,drain,reflect,moveText}
})();

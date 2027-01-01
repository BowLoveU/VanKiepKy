'use strict';
// Only fresh contests get a deck. A 1.7 fight already in progress keeps its original turn order and damage.
const RivalStars=(()=>{
 const guards=[35,40,45,50,65,75,85,100];
 function valid(b){
   const a=b?.daoRival;
   if(a===undefined)return true;
   return b.tag==='skyRival'&&!!b.flow22&&a&&typeof a==='object'&&!Array.isArray(a)&&
    Object.keys(a).every(key=>{
      const n=a[key];
      if(key==='guard')return guards.includes(n);
      if(key==='echo')return n>0&&sane(n,Number.MAX_SAFE_INTEGER);
      if(key==='bloom')return n===1||n===2;
      return key==='shield'&&n>0&&sane(n,Math.floor(b.max/4)+1)
    })
 }
 // The fourth turn leaves a separate response window after stance (2) and divine art (3).
 function choose(npc,level,turn){
   const round=Math.floor(turn/4);
   if(level<3)return (npc+round)%2?5:0;
   if(round%3===2){
     const early=level<5?[7,8,13,14]:[7,8,12,13,14,18];
     return early[(npc+Math.floor(round/3))%early.length]
   }
   const k=DaoMaster.pick(npc,level,turn);
   return 19+(level<5?k%3:k)
 }
 const wait=b=>3-b.flow22.foe%4;
 const stopped=b=>gearSealed(b)||SkyPowers.sleep(b)||StarSkills.frost(b)||PaperCharms.freeze(b);
 function prepare(b){
   if(!b.daoRival||stopped(b))return null;
   const {foe,level}=b.flow22;
   const echo=b.daoRival.echo||0;
   if(wait(b))return echo?{bonus:echo,echo}:null;
   const id=choose(b.rival,level,foe);
   const a={id,echo,bonus:0};
   if(id>=19)Object.assign(a,DaoMaster.plan(id-19,b.hp,b.max,s.hp,s.max,b.power,foe));
   else if(id===7||id===13)a.bonus=Math.floor(b.power*(id===7?.65:.9));
   else if(id===8||id===14)a.shield=Math.floor(b.max*(id===8?.12:.16));
   else if(id===12||id===18)a.heal=Math.floor(b.max*(id===12?.12:.15));
   a.bonus+=echo;
   return a
 }
 function restore(b,n,lines){
   const gain=CombatEffects.recovery(b,n);
   if(gain&&!SkyPowers.steal(gain,lines)){b.hp+=gain;lines.push('Địch hồi '+gain+' máu')}
 }
 function resolve(b,a,taken,lines){
   if(!a||!b.hp)return;
   const state=b.daoRival;
   if(a.echo){delete state.echo;lines.push('Lưu ảnh cộng '+a.echo+' công')}
   if(a.id===undefined)return;
   lines.push('Tinh chiêu · '+StarSkills.name(a.id));
   if(a.id===0&&taken>=2){state.echo=Math.floor(taken/2);lines.push('Giữ '+state.echo+' công')}
   if(a.id===5)state.bloom=2;
   if(a.cost){const cost=Math.min(b.hp-1,a.cost);b.hp-=cost;lines.push('Địch dùng '+cost+' máu')}
   if(a.heal)restore(b,a.rawHeal??a.heal,lines);
   if(a.guard){state.guard=a.guard;lines.push('Giảm '+a.guard+'% đòn chính kế')}
   if(a.shield){
     const before=state.shield||0;
     const gain=Math.min(Math.floor(b.max/4)-before,SealLaw.shield(b,1,a.shield));
     if(gain>0){
       state.shield=before+gain;
       lines.push('Khiên địch '+state.shield)
     }
   }
 }
 function defend(b,hit,lines){
   const a=b.daoRival;
   if(!a||!hit)return hit;
   const before=hit;
   if(a.guard){hit=Math.floor(hit*(100-a.guard)/100);delete a.guard}
   if(a.shield){
     const stopped=Math.min(hit,a.shield);hit-=stopped;a.shield-=stopped;
     if(!a.shield)delete a.shield
   }
   if(before!==hit)lines.push('Tinh chiêu địch chặn '+(before-hit));
   return hit
 }
 function afterHero(b,lines){
   const a=b.daoRival;
   if(!a?.bloom||!b.hp)return;
   if(!--a.bloom)delete a.bloom;
   lines.push('Mầm xuân');
   restore(b,Math.floor((b.max-b.hp)/3),lines)
 }
 const effect=id=>id>=19?DaoMaster.moves[id-19][1]:id===0?'Giữ nửa máu đã gây để cộng công vào đòn kế.':id===5?'Hồi một phần ba máu thiếu sau mỗi lượt của ngươi trong hai lượt.':DaoChain.moves[id-7][1].split('.')[0]+'.';
 function profile(r){
   const ids=[3,7,11].map(turn=>choose(r.npc,r.level,turn));
   return '<p><b>Tinh chiêu · Lượt 4, 8, 12…</b> '+ids.map(StarSkills.name).join(' → ')+'. Phong mạch trước lượt ra chiêu để ngăn đối thủ.</p>'
 }
 function banner(b,brief=false){
   const a=b.daoRival;if(!a)return '';
   const left=wait(b),id=choose(b.rival,b.flow22.level,b.flow22.foe+left);
   const label=StarSkills.name(id)+' · '+(left?'Sau '+left+' lượt địch':stopped(b)?'Đã khóa':'Sắp thi triển');
   const status=[a.guard&&'Chắn '+a.guard+'%',a.shield&&'Khiên '+a.shield,a.bloom&&'Mầm xuân '+a.bloom+' lượt',a.echo&&'Lưu ảnh +'+a.echo].filter(Boolean).join(' · ');
   if(brief)return left&&status?status:label;
   return '<div class="rivalOmen'+(left?'':' ready')+'"><b>Tinh chiêu · '+label+'</b> · '+effect(id)+(status?'<br>'+status:'')+'</div>'
 }
 return {valid,prepare,resolve,defend,afterHero,profile,banner,wait,choose}
})();

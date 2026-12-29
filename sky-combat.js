'use strict';
// Only human opponents learn from the common catalogues. Previews must never spend qi or trigger healing.
const SkyCombat=(()=>{
 function partner(b){
   if(!s.skyPractice||!b.flow22||!(b.contest29||b.tag==='promise30'||/^guild:trial[12]$/.test(b.tag))||gearSealed(b))return;
   const n=b.pattern??0;
   return SkyPractice.loadout(n,b.flow22.level)
 }
 // The forecast and actual cast use the same opening state. A landed fourth hit
 // primes venom for the next two enemy actions. The fifth action can crit.
 const trained=p=>p.book>=0&&p.skill>0;
 function casting(b,p,targetHP=s.hp){
   const turn=b.flow22.foe;
   if(p.spell>=0){
     const art=RareArts.arts[p.spell],first=Math.max(4,art.wait);
     if(turn>=first&&(turn-first)%(art.cooldown+1)===0){
       const c={hp:b.hp,max:b.max,foeHP:targetHP,foeMax:s.max,turn:turn+1,qi:b.studyQi||0,
         move:turn%4===2?2:turn%4===1?1:0,critical:trained(p)&&turn%5===4,poison:b.studyPoison||0};
       return {name:art.name,...RareCatalog.resolve(p.spell,1,c)}
     }
   }
   if(p.skill>0){
     const [wait,cooldown]=Arts26.timings[p.skill],first=Math.max(1,wait);
     if(turn>=first&&(turn-first)%(cooldown+1)===0){
       const [name,power,guard]=Arts26.art(p.skill,SkyRoster.path(p.n));
       return {name,power:p.skill===5&&2*s.hp<=s.max?200:power,guard:p.skill===4?45:guard,duration:p.skill===4?2:1}
     }
   }
 }
 function attack(b,p){
   const t=b.flow22.foe;
   if(p.book<0)return 0;
   const {kind:k,value:v}=Dao.lesson(p.book);
   if(!t&&k===0)return v-1;
   if((!t&&k===9)||(t%2&&k===4))return v/Math.max(1,b.power);
   if(k===3&&t%4===2||k===6&&t%3===2||k===7&&2*b.hp<=b.max||k===8&&2*s.hp<=s.max||
      k===10&&t%4!==2||k===11&&t)return v/100;
   return 0
 }
 function strike(b,p=SkyPractice.loadout(b.rival)){
   const power=casting(b,p)?.power||0;
   return attack(b,p)+(power+10*(b.studyQi||0))/100
 }
 function guard(b,hit,lines,p=SkyPractice.loadout(b.rival)){
   if(p.book>=0){
     const {kind,value}=Dao.lesson(p.book);
     if(kind===1){hit=Math.floor(hit*(100-value)/100);lines.push(Dao.names[p.book])}
   }
   if(b.studyWard){
     hit=Math.floor(hit*(100-b.studyWard)/100);lines.push('Hộ thể · giảm '+b.studyWard+'%');
     if(--b.studyTurns===0){delete b.studyWard;delete b.studyTurns}
   }
   return hit
 }
 function release(b,taken,lines,p=SkyPractice.loadout(b.rival)){
   function heal(value,name){
     const gain=CombatEffects.recovery(b,Math.ceil(value));
     if(gain>0){b.hp+=gain;lines.push(name+' hồi '+gain+' máu')}
   }
   const cast=casting(b,p,Math.min(s.max,s.hp+taken));
   if(b.studyPoison&&!--b.studyPoison)delete b.studyPoison;
   if(trained(p)&&p.spell>=0&&b.flow22.foe%4===3&&taken>0){
     b.studyPoison=2;
     lines.push('Độc ấn · cường hóa độc thuật trong 2 lượt địch')
   }
   if(b.studyQi){lines.push('Dùng '+b.studyQi+' khí · +'+10*b.studyQi+'% công');delete b.studyQi}
   if(p.book>=0){
     const {kind,value}=Dao.lesson(p.book);
     if(kind===2||kind===5)heal(kind===2?value:taken*value/100,Dao.names[p.book]);
     else if(attack(b,p))lines.push(Dao.names[p.book])
   }
   if(!cast)return;
   lines.push(cast.name);
   if(cast.guard){b.studyWard=cast.guard;b.studyTurns=cast.duration||1}
   if(cast.heal)heal(b.max*cast.heal/100,cast.name);
   if(cast.qi)b.studyQi=cast.qi
 }
 function valid(b){
   if(!b)return true;
   return (b.studyQi===undefined||sane(b.studyQi,6))&&(b.studyPoison===undefined||[1,2].includes(b.studyPoison))&&
    (b.studyWard===undefined&&b.studyTurns===undefined||sane(b.studyWard,101)&&b.studyWard>0&&sane(b.studyTurns,3)&&b.studyTurns>0)
 }
 function bonus(b){
   const p=partner(b);
   return p?strike(b,p):0
 }
 function defend(b,hit,lines){
   const p=partner(b);
   return p&&hit?guard(b,hit,lines,p):hit
 }
 function afterAttack(b,taken,lines){
   const p=partner(b);
   if(p&&b.hp&&s.hp&&!SkyPowers.sleep(b))release(b,taken,lines,p)
 }
 return {valid,strike,guard,release,bonus,defend,afterAttack}
})();

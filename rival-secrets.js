'use strict';
// Enemy disciplines scale from the opponent's own attack and personal turn counter.
const RivalSecrets=(()=>{
 const moves=[
   ['Yến lạc',18,4,'khi ngươi còn đầy máu',b=>s.hp===s.max],
   ['Trúc ẩn',22,5,'khi địch còn nửa máu trở xuống',b=>b.hp*2<=b.max],
   ['Hàn vũ',20,4,'khi ngươi có ít nhất 3 khí',b=>b.qi>=3],
   ['Xích hà',28,6,'khi ngươi còn nửa máu trở xuống',b=>s.hp*2<=s.max],
   ['Thạch phá',24,5,'khi ngươi đang có khiên',b=>DaoWard.reserve(b)>0],
   ['Vân tán',30,7,'khi địch đã đánh ít nhất 5 lượt',b=>b.flow22.foe>=5]
 ];
 function list(b){
   if(!b.rivalSecrets||!b.flow22||Tribulation.is(b)||b.tag==='wild17')return [];
   const n=Math.min(6,1+b.flow22.level),seed=Array.from(b.name).reduce((k,c)=>k+c.codePointAt(0),0);
   return Array.from({length:n},(_,i)=>(seed+i)%6)
 }
 function valid(b){
   const timers=b?.rivalSecrets;
   if(timers===undefined)return true;
   return !!timers&&typeof timers==='object'&&!Array.isArray(timers)&&Object.entries(timers).every(([k,n])=>
     String(+k)===k&&list(b).includes(+k)&&sane(n,b.turn+8))
 }
 const left=(b,k)=>Math.max(0,(b.rivalSecrets[k]??2)-b.flow22.foe);
 const percent=(b,k)=>moves[k][1]+(moves[k][4](b)?10:0);
 function choose(b){
   if(!b.rivalSecrets||b.flow22.foe%3!==2||gearSealed(b)||SkyPowers.sleep(b)||StarSkills.frost(b)||PaperCharms.freeze(b))return;
   return list(b).filter(k=>!left(b,k)).sort((a,c)=>percent(b,c)-percent(b,a))[0]
 }
 function bonus(b){
   const key=choose(b);
   return key===undefined?0:Math.floor(b.power*percent(b,key)/100)
 }
 function resolve(b,key,lines){
   if(key===undefined)return;
   const [name,,delay]=moves[key];
   b.rivalSecrets[key]=b.flow22.foe+delay;
   lines.push('Bí Pháp · '+name)
 }
 function describe(key){
   const [,power,,when]=moves[key];
   return 'Đánh thêm '+power+'% công của địch, tăng lên '+(power+10)+'% '+when+'.'
 }
 return {list,valid,left,choose,bonus,resolve,moves,describe}
})();

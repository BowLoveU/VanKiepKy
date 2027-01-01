'use strict';
const DaoAfflictions=(()=>{
 const {active:on,state,charge}=DaoPassives;
 const count=(a,key)=>a?.[key]?.length||0;
 const kinds=b=>[b.poison,b.burn37,count(b.meridian,'bleed'),count(b.meridian,'burn'),count(b.meridian,'flame'),b.meridian?.frost,gearSealed(b)].filter(Boolean).length;
 function add(b,key,label,lines,n=1){
   const stack=state(b)[key]??=[];
   stack.push(...Array(n).fill(3));
   const cap=DaoPassives.limit(key);
   if(stack.length>cap)stack.splice(0,stack.length-cap);
   lines.push(label+' ×'+stack.length)
 }
 function inflict(b,i,lines,seeds=[]){
   const a=b.meridian;
   if(a?.flame?.length){
     if(i===1&&on(55)){a.holdBurn=true;lines.push('Dung nham giữ lửa 1 lượt')}
     if(i!==2&&on(50)&&a.burn?.length&&(a.heat||0)<3){
       a.heat=(a.heat||0)+1;
       lines.push('Hỏa lực ×'+a.heat)
     }
   }
   for(const [key,n] of seeds){
     if(key==='frost'){state(b).frost=3;lines.push('Băng giá · 3 lượt');continue}
     add(b,key,{bleed:'Xuất huyết',burn:'Thiêu đốt',flame:'Hỏa diễm'}[key],lines,n)
   }
   const chance=on(65)&&b.flow22.hero%2?.25:0;
   if(on(3)&&Math.random()<.2+chance)add(b,'bleed','Xuất huyết',lines);
   if(on(48)&&Math.random()<.5)add(b,'burn','Thiêu đốt',lines);
   if(on(55)&&i===1)add(b,'burn','Thiêu đốt',lines);
   if(on(49)&&Math.random()<.25)add(b,'flame','Hỏa diễm',lines);
   if(on(63)&&(on(66)&&i===1||Math.random()<.35+chance)){
     state(b).frost=3;lines.push('Băng giá · 3 lượt')
   }
 }
 function remove(a,key){
   delete a[key];
   if(key==='burn'||key==='flame')delete a.holdBurn
 }
 function burst(b,i,lines){
   const a=b.meridian;
   if(i!==2||!a)return 0;
   let percent=0;
   if(a.heat&&on(50)){
     percent+=4*a.heat;lines.push('Hỏa lực ×'+a.heat);delete a.heat
   }
   for(const [id,key,rate] of [[6,'bleed',20],[52,'burn',16],[67,'frost',35]]){
     if(!on(id))continue;
     const n=key==='frost'?Number(!!a.frost):count(a,key);
     if(n){
       percent+=rate*n;remove(a,key);lines.push(DaoPassives.info(id).name+' ×'+n)
     }
   }
   return percent
 }
 // All stacks see the same health snapshot. Limit the combined cost against higher realms.
 function loss(b){
   const a=b.meridian;
   if(!a)return 0;
   const raw=b.hp*(3*count(a,'bleed')+count(a,'flame'))+b.max*2*count(a,'burn');
   return raw?HeavenWard.cap(b,Math.min(Math.max(1,Math.floor(s.atk/2)),Math.max(1,Math.floor(raw/100)))):0
 }
 function begin(b,lines){
   const a=b.meridian;
   if(!a)return false;
   const amount=loss(b);
   if(amount){
     const source=[count(a,'bleed')&&'Xuất huyết',count(a,'burn')&&'Thiêu đốt',count(a,'flame')&&'Hỏa diễm'].filter(Boolean);
     const taken=BattleChoices.deal(b,amount,lines,9);
     if(taken)lines.push(source.join(' + ')+' −'+taken+' máu');
     if(on(58)&&a.burn?.length)DaoWard.recover(b,s.max*.02,lines,'Tro ấm');
     if(!b.hp)return true
   }
   if(!a.frost||a.resist||SkyPowers.sleep(b)||StarSkills.frost(b)||PaperCharms.freeze(b)||Math.random()>=.15)return false;
   a.resist=3;lines.push('Băng giá · địch bỏ lượt');
   if(on(72)){
     charge(b,1,lines,'Băng phách');
     DaoWard.shield(b,s.max*.05,lines)
   }
   return true
 }
 function expire(b,lines){
   const a=b.meridian;
   if(!a)return;
   for(const key of ['bleed','burn','flame']){
     if(key==='burn'&&a.holdBurn)continue;
     if(a[key])a[key]=a[key].map(n=>n-1).filter(Boolean)
   }
   delete a.holdBurn;
   if(a.resist)a.resist--;
   if(a.frost&&!--a.frost&&on(73)&&s.hp)DaoWard.recover(b,s.max*.06,lines,'Tuyết tan')
 }
 return {inflict,remove,burst,begin,expire,kinds,loss}
})();

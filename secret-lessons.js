'use strict';
const SecretLessons=(()=>{
 // Each legal press is its own inverse. First visit from the dark board gives the exact minimum.
 const masks=Array.from({length:16},(_,i)=>{
   let mask=0;
   for(const j of [i,i-4,i+4,i-1,i+1])if(j>=0&&j<16&&Math.abs(i%4-j%4)<=1)mask|=1<<j;
   return mask
 });
 const flip=(mask,i)=>mask^masks[i];
 const layers=[[0]],visited=new Set([0]);
 function start(v,size){
   const depth=size+1;
   while(layers.length<=depth){
     const next=[];
     for(const board of layers.at(-1))for(const mask of masks){
       const target=board^mask;
       if(!visited.has(target)){visited.add(target);next.push(target)}
     }
     layers.push(next)
   }
   v.board=pick(layers[depth]);v.moves=7
 }
 const progress=(v,key)=>v?.forms?.[key]??(key===25+v?.chain&&v.done?v:undefined);
 const knows=(v,key)=>progress(v,key)?.done===true;
 function valid(v,main,second){
   if(v.forms===undefined)return true;
   if(!v.done||!v.forms||Array.isArray(v.forms)||typeof v.forms!=='object')return false;
   return Object.entries(v.forms).every(([key,state])=>{
     const id=Number(key),a=SecretArts.chains[id-25];
     if(!a||String(id)!==key||a.pair!==undefined&&a.pair!==5*Dao.elementId(main)+Dao.elementId(second))return false;
     if(!state||typeof state!=='object'||Array.isArray(state))return false;
     if(state.done===true)return state.board===undefined&&state.moves===undefined&&
       (state.tier===undefined||sane(state.tier,5))&&(state.waves===undefined||(state.tier??0)<4&&sane(state.waves,10));
     return state.done===undefined&&state.tier===undefined&&state.waves===undefined&&
       sane(state.board,65536)&&state.board>0&&sane(state.moves,8)&&state.moves>0
   })
 }
 // A previously equipped formation is positive evidence of use on beta 1.9.
 function preserve(v){
   if(v?.chain===undefined)return;
   const old=25+v.chain;
   (v.forms??={})[old]??={done:true,tier:v.tier||0}
 }
 return {flip,start,progress,knows,valid,preserve}
})();

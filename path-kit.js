'use strict';
const PathKit=(()=>{
 // Stable Gear IDs by path. Empty slots are intentional.
 const kits=[
   [0,6,12,0],[-1,74,12,36],[-1,45,-1,24],[1,-1,-1,24],[-1,6,16,14],
   [68,44,-1,22],[0,-1,14,10],[-1,8,12,12],[2,6,-1,0],[-1,74,15,16]
 ];
 const fox=29;
 function grant(r){
   const [weapon,armor,charm,bonus]=kits[r.path],gear=[weapon,armor,charm];
   r.pack={bag:gear.filter(id=>id>=0),worn:[...gear,-1,-1,-1,-1,-1,-1]};
   if(r.path===7)r.pack.eggs=[{id:fox,since:null}];
   r.coin+=bonus
 }
 function summary(path){
   const kit=kits[path],parts=kit.slice(0,3).map((id,i)=>id<0?'thiếu '+['vũ khí','giáp','phụ kiện'][i]:Gear.items[id][0]);
   if(path===7)parts.push('Trứng '+Gear.items[fox][0]+' · Ấp '+Gear.eggYears(fox)+' năm');
   if(kit[3])parts.push('+'+kit[3]+' linh thạch');
   return 'Hành trang · '+parts.join(' · ')
 }
 return {grant,summary}
})();

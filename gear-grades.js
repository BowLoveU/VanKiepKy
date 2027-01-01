'use strict';
// The raw weights also determine incubation times in old saves. Keep them intact.
const GearGrades=(()=>{
 const distribution=new WeakMap();
 function weights(it){
   if(distribution.has(it))return distribution.get(it);
   const budget=[2,5,8,12,18][it[2]],sum=it[3].reduce((a,b)=>a+b);
   const portions=it[3].map(x=>x*budget/sum),base=portions.map(Math.floor);
   const order=base.map((_,i)=>i).sort((a,b)=>(portions[b]-base[b])-(portions[a]-base[a]));
   const rest=budget-base.reduce((a,b)=>a+b);
   for(const k of order.slice(0,rest))base[k]++;
   distribution.set(it,base);return base
 }
 const grade=id=>Gear.items[id]?.[2]??-1;
 const pair=worn=>Math.min(grade(worn[2]),grade(worn[3]));
 const harmony=worn=>s.level>=2&&pair(worn)>0;
 function usable(id){
   const it=Gear.items[id];
   return it&&it[2]>0&&(it[1]!==5||Gear.compatible(Gear.ringId(id)))
 }
 const lawId=it=>it[1]===4?46:45;
 function laws(){
   return (s?.pack?.worn||[]).filter(id=>grade(id)===4&&usable(id))
     .map(id=>({id:lawId(Gear.items[id]),rank:1}))
 }
 const edge=()=>6+2*s.level;
 function gradeLines(it){
   const lines=[];
   if(it[2]>=2)lines.push(['Phẩm Địa','Thạch tâm · Thủ thế giảm thêm 10% sát thương đòn tới.']);
   if(it[2]>=3)lines.push(['Phẩm Thiên','Lôi dẫn · Lượt chẵn, đánh thêm '+edge()+'% công.'],
     ['Tối Cao','Phá kính · Tuyệt kỹ xuyên Kính Hồi Quang và Giáp Hộ Mạch. Pháp tắc vẫn có hiệu lực.']);
   if(it[2]===4)lines.push(['Phẩm Thần','Quy khí · Sau Tuyệt kỹ nhận lại 1 khí.'],
     ['Pháp tắc',lawId(it)===45?'Sinh Mạch bậc 1 · Hóa giải giảm và cấm hồi máu thường bậc 1.':'Hộ Giáp bậc 1 · Hóa giải giảm và cấm tạo khiên thường bậc 1.']);
   return lines.map(([realm,text])=>({realm,text,active:true}))
 }
 // Resolve each shared ability once, regardless of equipment order.
 function strike(b,i,atk,m,hit,factor){
   if(i===3||!hit)return [hit,factor];
   const rank=s.pack.worn.reduce((best,id)=>grade(id)>best&&usable(id)?grade(id):best,0);
   if(rank>=2&&i===1){factor*=.9;m.notes.push('Thạch tâm')}
   if(rank>=3){
     if(b.flow22.hero%2===1){
       const n=Math.ceil(atk*edge()/100);
       hit+=n;m.notes.push('Lôi dẫn +'+n)
     }
     if(i===2){m.pierceGear=true;m.notes.push('Tối Cao · Phá kính')}
   }
   if(rank===4&&i===2&&b.qi<5){b.qi++;m.notes.push('Quy khí +1 khí')}
   return [hit,factor]
 }
 // For legacy pieces that had attributes only, use the item's combat role.
 const arts=[['Khai phong','Đòn đầu thêm 8% công.'],['Hộ tâm','Thủ thế giảm thêm 8% sát thương đòn tới.'],['Tĩnh dưỡng','Mỗi lượt đánh thứ ba hồi 2% máu tối đa.']];
 function ability(it){
   return it[1]===4?['Đồng hành','Có cơ hội đánh tiếp sau mỗi lần ra tay.']:arts[it[5]]
 }
 function legacy(b,i,atk,m,hit,factor){
   if(i===3||!hit)return [hit,factor];
   for(const id of s.pack.worn){
     if(id<6||id>=88||grade(id)<1)continue;
     const it=Gear.items[id],role=it[5];
     if(it[1]===0||it[1]>3||Gear.jewels.includes(id))continue;
     if(role===0&&!b.flow22.hero)hit+=Math.ceil(atk*.08);
     else if(role===1&&i===1)factor*=.92;
     else if(role===2&&b.flow22.hero%3===2)apply({hp:Math.ceil(s.max*.02)});
     else continue;
     m.notes.push(it[0]+' · '+arts[role][0])
   }
   return [hit,factor]
 }
 return {weights,grade,pair,harmony,laws,gradeLines,strike,legacy,ability,usable}
})();

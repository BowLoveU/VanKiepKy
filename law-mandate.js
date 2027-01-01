'use strict';
const LawMandate=(()=>{
 const special=[
   [1,'Cấm Hồi Sinh','Khóa mọi cách thoát chết của đối thủ. Chỉ Pháp tắc hồi sinh hoặc giữ mạng ngang bậc trở lên mới vượt được.'],
   [2,'Luân Hồi','Hồi sinh một lần với 35% sinh lực. Mỗi bậc sau thêm 5 điểm %, tối đa 80%.'],
   [2,'Tục Mệnh','Một lần giữ mạng, hồi 25% sinh lực. Mỗi bậc sau thêm 5 điểm %, tối đa 70%.'],
   [1,'Thiên Phạt','Mỗi lượt công kích gây sát thương thật bằng 16% máu tối đa của địch, mỗi bậc sau thêm 2 điểm %.'],
   [1,'Đoạn Nhân Quả','Từ lượt công kích thứ hai, gây sát thương thật bằng 24% máu tối đa của địch, mỗi bậc sau thêm 2 điểm %.']
 ];
 const triggers=['Lượt đầu','Mỗi lượt thứ ba','Địch còn tối đa ⅓ máu','Bản thân còn tối đa ⅓ máu','Từ lượt thứ tư','Địch còn trên nửa máu','Bản thân còn ít nhất 80% máu','Mỗi lần công kích','Tỉ lệ máu thấp hơn địch'];
 const entries=RealmLaws.entries.map(e=>e.group===1?{...e,text:triggers[e.id-3]+' · Sát thương thật bằng '+(e.id===3?'20':'12')+'% máu tối đa của địch, mỗi bậc sau thêm 2 điểm %.'}:e).concat(special.map(([group,name,text],i)=>({id:i+36,group,name,text})),SealLaw.entries);
 const catalog=()=>entries;
 // The two life-saving laws compete for one rescue. Both unconditional attacks share a trigger.
 const family=id=>id===38?37:id===39?10:id;
 const strength=id=>id===39?16:id===40?24:id===3?20:12;
 const rescue=id=>family(id)===37;
 function resolve(left,right){
   const sides=[left,right].map(list=>{
     const unique=new Map();
     for(const x of list)if(!unique.has(x.id)||unique.get(x.id).rank<x.rank)unique.set(x.id,x);
     return [...unique.values()].map(({id,rank})=>({...entries[id],rank,reason:''})).sort((a,b)=>b.rank-a.rank||strength(b.id)-strength(a.id)||a.id-b.id)
   });
   for(const [side,rows] of sides.entries()){
     const seen=new Set();
     for(const row of rows){
       const key=family(row.id),other=sides[1-side].find(x=>family(x.id)===key);
       if(seen.has(key))row.reason='Trùng với luật mạnh hơn hoặc cùng bậc của mình';
       else if(row.id<47&&other&&row.rank<other.rank)row.reason='Bị '+other.name+' bậc '+other.rank+' áp chế';
       seen.add(key)
     }
   }
   for(const [side,rows] of sides.entries()){
     const ban=sides[1-side].find(x=>x.id===36&&!x.reason);
     if(!ban)continue;
     for(const x of rows)if(!x.reason&&rescue(x.id)&&x.rank<ban.rank)x.reason='Thấp hơn Cấm Hồi Sinh bậc '+ban.rank
   }
   return sides
 }
 function mine(){
   const worn=GearGrades.laws();
   if(s.level<5)return worn;
   return [...worn,...LawInsight.learned(),...RealmLaws.running(s.haven?.world).map(a=>({id:a.id,rank:1}))]
 }
 function opponent(id,level,npc){
   if(!(id>=0)||level<5)return [];
   const rank=level===6?2:1;
   const list=[{id,rank}];
   if(Number.isInteger(npc)){
     list.push({id:39,rank});
     const power=1+npc%5;
     list.push({id:[36,37,38][npc%3],rank:power})
   }
   return list
 }
 const battles=new WeakMap();
 function pair(b){
   if(!b?.mandate22||!b.flow22)return [[],[]];
   if(!battles.has(b))battles.set(b,resolve(mine(),opponent(b.law18,b.flow22.level,b.rival).concat(b.seals24||[])));
   return battles.get(b)
 }
 function active(rows){return rows.filter(e=>!e.reason)}
 function wards(sides,enemy,style){
   const both=sides.map(rows=>active(rows).filter(e=>e.group===2&&e.rule));
   LawStyles.pair(...both,enemy,style);
   return both
 }
 function blocked(b,side){
   return pair(b)[1-side].some(x=>x.id===36&&!x.reason)
 }
 function rescueHp(b,rows,side,max,lines){
   const key=side?'foeLife22':'heroLife22';
   if(b[key])return 0;
   const law=rows.find(x=>!x.reason&&rescue(x.id));
   if(!law)return 0;
   const pct=(law.id===37?35:25)+5*Math.min(9,law.rank-1);
   const hp=Math.ceil(max*pct/100);
   b[key]=true;lines.push(law.name+' bậc '+law.rank+' · hồi '+hp);
   return hp
 }
 function saveLife(b,side,lines){
   const target=side?b:s;
   if(target.hp===0)target.hp=rescueHp(b,pair(b)[side],side,target.max,lines)
 }
 function amount(rows,a,b){
   let pct=0;
   for(const x of rows){
     if(x.reason||x.group!==1||x.id===36||x.id>=41)continue;
     if(x.rule?!x.rule(a,b):x.id===40&&a.turn<2)continue;
     pct+=strength(x.id)+2*(x.rank-1)
   }
   return pct?Math.min(b.hp,Math.ceil(b.max*Math.min(100,pct)/100)):0
 }
 function forecast(b,side){
   if(!b.mandate22)return 0;
   const a=side?b:s,other=side?s:b;
   return amount(pair(b)[side],{hp:a.hp,max:a.max,turn:(side?b.flow22.foe:b.flow22.hero)+1},other)
 }
 function apply(b,side,value,lines){
   const target=side?s:b,hit=Math.min(target.hp,value);
   if(!hit)return;
   target.hp-=hit;
   if(side)b.flow22.lost=(b.flow22.lost||0)+hit;
   else if(!target.hp){delete b.wardAnswer;delete b.wardThreads}
   lines.push('Pháp tắc · '+hit+' sát thương thật')
 }
 function valid(b){
   return SealLaw.valid(b)&&(!b||b.mandate22===undefined||b.mandate22===true)&&['heroLife22','foeLife22'].every(k=>b?.[k]===undefined||b.mandate22&&b[k]===true)
 }
 return {catalog,rescueHp,resolve,mine,opponent,pair,wards,blocked,saveLife,amount,forecast,apply,valid}
})();

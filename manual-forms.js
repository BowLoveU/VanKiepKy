'use strict';
// A school's situation and speciality intersect with each volume's move sequence.
// Six encounter manuals retain their standalone effects and need no sequence.
const ManualForms=(()=>{
 const moves=['Xuất chiêu','Thủ thế','Tuyệt kỹ'];
 const sequences=[[0],[1],[2],[0,0],[0,1],[0,2],[1,0],[2,0],[1,2],[2,1]];
 const situations=[
   ['máu ta trên nửa',c=>2*c.hp>s.max],
   ['máu địch còn nửa trở xuống',c=>2*c.b.hp<=c.b.max],
   ['lượt lẻ',c=>c.turn%2===1],
   ['tỉ lệ máu ta thấp hơn địch',c=>c.hp*c.b.max<c.b.hp*s.max],
   ['máu ta còn nửa trở xuống',c=>2*c.hp<=s.max],
   ['',()=>true],
   ['lượt chẵn',c=>c.turn%2===0],
   ['tỉ lệ máu ta cao hơn địch',c=>c.hp*c.b.max>c.b.hp*s.max],
   ['máu địch trên nửa',c=>2*c.b.hp>c.b.max]
 ];
 // Each school teaches two complementary ways to answer the same situation.
 const paths=[
   [{ward:12},{ward:6,heal:2}],
   [{reflect:16},{power:6,drain:4}],
   [{qi:2},{qi:1,ward:6}],
   [{heal:4},{reflect:8,heal:2}],
   [{qi:1,heal:2},{ward:6,reflect:8}]
 ];
 function describe({power,ward,heal,drain,qi,reflect}){
   return [power&&'tăng '+power+'% sát thương đòn này',ward&&'giảm '+ward+'% sát thương đòn tới',
     heal&&'hồi '+heal+'% máu tối đa',drain&&'hút '+drain+'% sát thương thực',qi&&'thêm '+qi+' khí',
     reflect&&'phản '+reflect+'% máu mất ở đòn tới'].filter(Boolean).join(', ')
 }
 const rules=SchoolLibrary.positions.map(({school,slot})=>{
   const sequence=sequences[slot%10],move=sequence.at(-1),prior=sequence.at(-2);
   const [when,test]=situations[school%9];
   const path=(Math.floor(school/9)+school%9)%5;
   const benefit=paths[path][Number(slot>=10)];
   const effect=describe(benefit);
   const text=sequence.map(i=>moves[i]).join(' → ')+(when?' khi '+when:'')+' để '+effect;
   return {move,prior,test,benefit,text}
 });
 const detail=id=>rules[id]?' · '+rules[id].text:'';
 function matching(b,move,hp){
   const context={b,hp,turn:Clash.state(b).hero+1};
   return Dao.active().filter(id=>{
     const rule=rules[id];
     return rule?.move===move&&(rule.prior===undefined||rule.prior===b.lastMove23)&&rule.test(context)
   })
 }
 function benefits(b,id){
   const r=rules[id].benefit,cut=SealLaw.state(b,0);
   if(!cut.reflect&&!cut.heal)return r;
   return {...r,reflect:cut.reflect?0:r.reflect,heal:cut.heal===100?0:r.heal,drain:cut.heal===100?0:r.drain}
 }
 function current(b,r,amount){
   const parts=[describe({...r,heal:0,drain:0})];
   if(r.heal)parts.push('hồi '+amount+' máu');
   if(r.drain)parts.push('hút '+r.drain*(100-SealLaw.state(b,0).heal)/100+'% sát thương thực');
   return parts.filter(Boolean).join(', ')
 }
 function hint(b,move){
   return matching(b,move,s.hp).map(id=>{
     const r=benefits(b,id),heal=r.heal?Math.min(s.max-s.hp,SealLaw.heal(b,0,Math.ceil(s.max*r.heal/100))):0;
     const text=current(b,r,heal);
     return text?' · '+Dao.names[id]+' — '+text:''
   }).join('')
 }
 function resolve(b,move,hp,m,hit,factor){
   const ids=move<3&&hit>0?matching(b,move,hp):[];
   // Record only a committed action. A pill, charm or special move breaks the chain.
   b.lastMove23=move;
   let power=0;
   for(const id of ids){
     const r=benefits(b,id),before=s.hp;
     power+=r.power||0;
     if(r.ward)factor*=1-r.ward/100;
     if(r.reflect)b.flow22.return23=(b.flow22.return23||0)+r.reflect;
     if(r.heal)apply({hp:Math.ceil(s.max*r.heal/100)});
     if(r.drain)m.drain=(m.drain||0)+r.drain/100;
     if(r.qi)b.qi=Math.min(5,b.qi+r.qi);
     const effect=current(b,r,s.hp-before);
     if(!effect)continue;
     const seals=m.seals??=[];
     if(!seals.includes(id))seals.push(id);
     m.notes.push(Dao.names[id]+' · '+effect)
   }
   return [hit+Math.floor(hit*power/100),factor]
 }
 return {detail,hint,resolve}
})();

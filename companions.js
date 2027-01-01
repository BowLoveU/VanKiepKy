'use strict';
// Ferry companions have no recipe, random loot or ordinary market stock ID.
const Companions=(()=>{
 const first=188;
 const creatures=[
  ['Lôi Điêu',2,[2,4,0,0,1,0],1,0,'Lôi trảo','Hai lượt đầu của chủ nhân, đòn đánh tiếp cộng thêm 40% công.',
    (b,turn,atk,rate)=>turn<=2?Math.floor(atk*(rate+40)/100)-Math.floor(atk*rate/100):0,'#9edfff','dash',
    `<path fill="#43539e" d="M1 6L-17-8-42-31-38-9-28-2-35-1-17 11-26 14-5 18 18 33 11 17 34 30 21 7 38 5 22-5 35-9 18-16Z"/>
    <path fill="#92cdff" d="M-38-25L0 1 34-31 27-12 14 1 24-1 6 13-4 9-13-2-24-6Z"/>
    <path fill="#e6f7ff" d="M-22-4Q-20-19-2-12L6-17 0-4 7 7-5 15-9 3Z"/>
    <path fill="#faca65" d="M-20-7L-31 0-19 1ZM-16 12L-7 17-15 22-4 20-21 36-16 25-26 27Z"/>
    <path stroke-width="4" d="M-17-7l6 2"/>`],
  ['Đào Hoa Thố',2,[0,2,0,3,2,0],3,2,'Nguyệt ảnh','Mỗi điểm khí còn lại thêm 6 sát thương và 1% công cho mỗi bậc trên Phàm nhân, tối đa 5 khí.',
    (b,turn,atk)=>(6+Math.floor(atk*s.level/100))*Math.min(b.qi,5),'#ffabcd','rise',
    `<circle cx="31" cy="6" r="9" fill="#fcdbd6"/><path fill="#fae6da" d="M-20 27Q-35 22-32 3L-22-9Q-31-35-23-40Q-13-40-11-14Q0-40 12-35Q16-28-1-6Q32-16 33 18L27 27 4 29 0 22-8 32-20 31Z"/>
    <path fill="#efa6ae" d="M-21-32L-16-14-20-15ZM-6-11L7-29 0-12Z"/><circle cx="-22" cy="4" r="3" fill="#a83c4d"/>
    <path d="M-32 12l5 2m46 11q-17-10-1-18"/><path fill="#ce6276" d="M-9-3L0-12 1-2 10-3 4 5 9 13-1 10-7 19-10 8-19 6Z"/><circle r="4" cx="-5" cy="3" fill="#ffdd87"/>`],
  ['Thanh Loan',3,[1,2,0,4,0,3],3,0,'Thanh âm','Khi chủ nhân còn dưới nửa sinh lực, đòn đánh tiếp cộng thêm 60% công.',
    (b,turn,atk,rate)=>s.hp*2<s.max?Math.floor(atk*(rate+60)/100)-Math.floor(atk*rate/100):0,'#81f8db','fan',
    `<path fill="#127d87" d="M-8 8Q24 2 39 30Q12 14-2 14Q15 28 31 37Q-2 38-13 14Z"/>
    <path fill="#abeccf" d="M-24-14Q-14-27-4-14L-10-7Q-27 8 5 2L21 9Q-22 26-24 2L-16-11Z"/>
    <path fill="#3fc4b9" d="M-5 6Q-6-14 34-35L21-14 36-20 20-3 31-6Q20 12-5 6Z"/>
    <path fill="#ffcf74" d="M-22-15L-38-6-20-9ZM-16-20L-24-36-11-25-7-37-4-21ZM4 1L20-14 12-2Z"/>
    <circle cx="-15" cy="-14" r="2" fill="#11232c"/><path d="M-6 16l-5 12h-9m21-12 3 10h-6"/>`],
  ['Huyền Giáp Tê',3,[4,0,4,0,0,2],2,1,'Thiết sơn','Thêm 4% máu tối đa của chủ nhân vào sát thương gốc. Giới hạn tăng từ 80 lên 800 theo cảnh giới.',
    ()=>Math.min(80+20*s.level*s.level,Math.floor(s.max*.04)),'#d6bdff','ring',
    `<path fill="#515570" d="M-21-14Q-3-30 25-13L38-1 34 22 23 26 18 14-2 15-5 28-17 28-20 16-35 13-38 2Z"/>
    <path fill="#979aca" d="M-21-12L-10-24 7-21 13-6 3 11-8 10ZM9-20L24-18 36-6 30 8 15 11 19-4Z"/>
    <path fill="#d8cdfa" d="M-38 2L-39-21-24-4-17-19-16-4-28 3Z"/>
    <path stroke="#ffc979" stroke-width="3" d="M-26 5l5-2M-4-18L4-6-2 3M21-12l5 6-4 9"/>`],
  ['Xích Diệm Ly',3,[3,4,0,1,2,1],1,0,'Liệt hỏa','Thêm 5% công mỗi bậc trên Phàm nhân và gây cháy, thêm 8 sát thương trong hai đòn tiếp theo của chủ nhân.',
    (b,turn,atk)=>{b.burn37=2;return Math.floor(atk*s.level/20)},'#ff986c','turn',
    `<path fill="#ed6845" d="M13 7Q4-10 24-16L23-33 35-23Q48-5 22 16Z"/><path fill="#ffcf7c" d="M21 4Q11-7 30-18L30-10 36-12Z"/>
    <path fill="#cc4e40" d="M-30 9L-36-20-21-12-12-14-2-26 1-6Q22-7 26 13L24 27 13 27 5 16-9 15-18 28-31 26-22 14Z"/>
    <path fill="#f8dda8" d="M-30 5Q-20 0-10 6L-19 16 1 9-10 20-21 16Z"/>
    <path stroke="#311f32" stroke-width="3" d="M-29-4L-23-1M-8-5L-15-2"/><path fill="#ffe385" d="M-22-11L-19-16-16-10-19-4Z"/>`],
  ['Tinh Hải Kình',4,[2,0,3,3,1,4],5,2,'Triều tinh','Mỗi lần đánh tiếp nhận 1 khí, tối đa 5 khí.',
    b=>{b.qi=Math.min(5,b.qi+1);return 0},'#8cbaff','rise',
    `<path fill="#427fc0" d="M-37 9Q-37-21-9-17Q27-7 26-17L16-29 28-27 36-39Q44-18 33-7Q22 26-16 23Q-31 21-37 9Z"/>
    <path fill="#c2ecff" d="M-37 9Q-5 16 21 5Q-6 39-37 9Z"/><path fill="#235698" d="M-4 6Q-6 22 16 28L6 9"/>
    <circle cx="-23" cy="1" r="3" fill="#16162e"/><path stroke="#f5d688" d="M-12-6L0 0 9-5 16-1"/>
    <path fill="#ffe7a1" d="M-3-39L1-31 9-27 0-24-3-16-6-24-15-27-6-31Z"/>`]
 ];
 const get=id=>creatures[id-first];
 const items=creatures.map(([name,grade,stats,main,bonus])=>[name,4,grade,stats,main,bonus]);
 const entry=id=>get(id)?{box:[-46,-46,92],art:get(id)[10]}:null;
 const ability=id=>get(id)?.slice(5,7);
 const ink=id=>[get(id)[8],get(id)[9],'M-5-14Q-17-31 0-49Q17-31 5-14L0-25Z','',3+id%5];
 function strike(id,b,atk){
   const row=get(id),rate=RealmGear.petRate(id),base=Math.floor(atk*rate/100);
   if(!row)return {damage:base,technique:''};
   const effect=row[7](b,b.flow22.hero+1,atk,rate);
   return {damage:base+effect,technique:' dùng '+row[5]}
 }
 function offers(){
   return creatures.map(([name,,,,,skill,detail],i)=>{
     const id=first+i;
     return ['Trứng '+name,2+i,skill+' · '+detail, Gear.hasPet(id)?'Đã sở hữu hoặc đang ấp':'',()=>Gear.giveEgg(id),4+Math.floor(i/2),id]
   })
 }
 return {items,entry,ability,ink,strike,offers,isNew:id=>!!get(id)}
})();

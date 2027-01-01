'use strict';
// Three distinct seals per rival, earned once per life. No claim or title changes hands.
const SkyTrials=(()=>{
 const list=[
   ['Tuyệt đan','Không thể uống đan trong trận.'],
   ['Biến chiêu','Lặp đòn vừa dùng giảm 60% sức đánh. Uống đan không đổi nhịp.'],
   ['Tàn canh','Sau mỗi lượt địch, sức đòn của họ tăng 10%, tối đa 80%.']
 ];
 const code=(npc,id)=>npc*3+id;
 const owns=(r,npc,id)=>!!r.skySeals?.includes(code(npc,id));
 const mastered=(r=s)=>!!r.skyTitles?.some(n=>list.every((_,i)=>owns(r,n,i)));
 const available=(r,id)=>r.defeated&&sane(id,list.length)&&!owns(s,r.npc,id);
 function valid(r){
   const seals=r.skySeals,max=SkyRace.names.length*list.length;
   if(seals!==undefined&&(!Array.isArray(seals)||seals.length>max||new Set(seals).size!==seals.length||
     !seals.every(k=>sane(k,max)&&r.skyTitles?.includes(Math.floor(k/3)))))return false;
   for(const b of [r.battle,r.victory18?.b]){
     if(!b)continue;
     if(b.tactic?.opening===3&&!mastered(r))return false;
     const t=b.trial;
     if(t===undefined){if(b.prize===-2)return false;continue}
     if(!t||b.tag!=='skyRival'||b.prize!==-2||!b.tactic||!sane(t.id,list.length)||
       !r.skyTitles?.includes(b.rival)||owns(r,b.rival,t.id)!==(!b.hp&&b!==r.battle))return false;
     if(t.last!==undefined&&(t.id!==1||t.last===3||!sane(t.last,6)))return false
   }
   return true
 }
 function stats({max,power,step}){
   if(Inferno.active())return {hp:max,max,power,step};
   const hp=Math.round(max*1.25);
   return {hp,max:hp,power:Math.round(power*1.15),step}
 }
 const name=id=>list[id][0];
 function panel(r,enemy,lock){
   if(!r.defeated)return '';
   const progress=list.filter((_,i)=>owns(s,r.npc,i)).length;
   if(progress===3)return '<p class="skyReply">Đủ 3 ấn · Đã mở thế Phục kích trong kiếp này.</p>';
   const {hp,power}=stats(enemy);
   const rows=list.map(([label,rule],i)=>owns(s,r.npc,i)?'<small>✓ '+label+' · Đã có ấn</small>':
     btn('skyTrial:'+i,'<b>'+label+'</b><small>'+rule+'</small>','','',lock)).join('');
   return '<section class="skyTrials"><b>Tái đấu · '+progress+'/3 ấn</b><small>'+combatNumber(hp)+' máu · '+combatNumber(power)+' công · 1 năm mỗi trận</small>'+
    '<small>Thắng cả ba thử thách của cùng một người để mở thế Phục kích trong kiếp này.</small>'+rows+'</section>'
 }
 function prompt(id,enemy){
   const {hp,power}=stats(enemy);
   return name(id)+' · '+combatNumber(hp)+' máu · '+combatNumber(power)+' công. '+list[id][1]+' '
 }
 function hint(b){
   if(!b.trial)return '';
   const {id,last}=b.trial;
   const note=id===2?'Công địch +'+Math.min(80,b.flow22.foe*10)+'%':id===1&&last!==undefined?
     'Đổi đòn sau '+['Xuất chiêu','Thủ thế','Tuyệt kỹ','','Bí chiêu','Bùa'][last]:list[id][1];
   return name(id)+' · '+note
 }
 function attack(b,i,value,lines){
   const t=b.trial;
   if(t?.id!==1||i===3)return value;
   const same=t.last===i;
   t.last=i;
   if(!same)return value;
   lines.push('Biến chiêu · lặp đòn −60%');
   return Math.floor(value*.4)
 }
 function power(b,amount){
   return b.trial?.id===2?amount*(1+Math.min(8,b.flow22.foe)/10):amount
 }
 function finish(b,won){
   const id=b.trial.id,seal=name(id);
   if(!won){Life.year('Lỡ ấn '+seal,'Ngươi lùi khỏi đài. Hẹn '+b.name+' ngày tái đấu.',{});return}
   const known=mastered();
   (s.skySeals??=[]).push(code(b.rival,id));s.won++;
   const unlocked=!known&&mastered()?' Đủ ba ấn, từ nay có thể chọn thế Phục kích khi gặp Thiên kiêu.':'';
   Life.year('Đoạt ấn '+seal,b.name+' khắc tên ngươi lên ấn '+seal+'.'+unlocked,{})
 }
 return {available,mastered,valid,stats,name,panel,prompt,hint,attack,power,finish}
})();

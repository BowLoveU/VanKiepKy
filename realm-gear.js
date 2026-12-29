'use strict';
// Resolve bonuses from the currently worn pieces. Never persist a second set of item stats.
const RealmGear=(()=>{
 const power=[100,140,200,295,435,640,900];
 const attributes=[100,115,135,165,205,255,320];
 const level=()=>s?.level??0;
 function attribute(x,it){
   const l=level();
   return Math.round(x*(attributes[l]+l*it[2]*3)/100)
 }
 function scale(n,it){
   const l=level();
   return Math.floor(n*(power[l]+l*it[2]*5)/100)
 }
 function calc(base,it){
   const l=level();
   if(!l)return base;
   // A weapon already uses two attributes without a cap.
   const rate=it[1]===0?attributes[l]:power[l];
   const source=it[5]===2?s.max/20:s.atk;
   return Math.floor(base*(rate+l*it[2]*4)/100+source*l*(2+it[2])/200)
 }
 const deer=()=>scale(s.bond?10:5,Gear.items[28])+Math.floor(s.max*level()/200);
 const petRate=()=>50+level()*6+(level()>=2?25:0);
 function petChance(id,action){
   const it=Gear.items[id],l=level();
   if(!it||it[1]!==4)return 0;
   if(l===6&&action===2)return 100;
   return Math.min(90,15+it[2]*10+(BirthCatalog.origin(4)?15:0)+l*2+(l>=2?8+it[2]*3:0))
 }
 function petHeal(id){
   return level()>=4?Math.floor(s.max*(2+Gear.items[id][2])/100):0
 }
 // Same timing as Dao.combat and the existing elemental seals.
 function strike(b,i,atk,m,hit,factor){
   const l=level(),w=s.pack.worn,turn=b.flow22.hero+1;
   if(l<2)return [hit,factor];
   const add=(value,name)=>{const n=Math.floor(value);hit+=n;m.notes.push(name+' +'+n)};
   const qi=name=>{if(b.qi<5){b.qi++;m.notes.push(name+' +1 khí')}};
   if(w[0]>=0&&i!==3&&hit>0){
     const grade=Gear.items[w[0]][2];
     add(atk*(.18+.04*grade),'Phá phong');
     if(l>=4&&turn%2===0){m.drain=(m.drain||0)+.12;m.notes.push('Huyết sát')}
     if(l===6&&(turn%3===0||i===2))add(atk*(.55+.12*grade),'Trảm thiên')
   }
   if(w[1]>=0){
     if(i===1){factor*=.75;m.notes.push('Thiết bích')}
     if(l>=4&&turn%3===0){factor*=.7;m.notes.push('Hộ thân')}
     if(l===6&&turn%5===0)factor=CombatEffects.block(m,'Kim cang')
   }
   if(w[2]>=0&&w[3]>=0){
     if(l>=4&&turn===1)qi('Song ngọc');
     if(l===6&&i===2){m.drain=(m.drain||0)+.15;m.notes.push('Hồi nguyên')}
   }
   if(w[4]>=0){
     const grade=Gear.items[w[4]][2];
     if(turn===1)qi('Cổ vận');
     if(l>=4&&turn%3===0&&i!==3){
       add(atk*(.35+.08*grade),'Thiên cơ');apply({hp:Math.floor(s.max*.05)})
     }
     if(l===6&&(i===2||i===4)&&hit>0)add(hit*.3,'Đạo ấn')
   }
   if(m.aura>=0){
     qi('Cộng hưởng');
     if(l>=4)factor*=.8;
     if(l===6&&i!==3)add(atk*.6,'Quang trảm')
   }
   for(const {w:bond} of m.assists){
     if(bond.slot===7){
       factor*=.85;
       if(l>=4)apply({hp:Math.floor(s.max*.03)});
       if(l===6&&s.hp*2<s.max)factor=CombatEffects.block(m,'Bảo hộ')
     }else{
       qi('Khế khí');
       if(i!==3&&l>=4)add(atk*.25,'Linh kích');
       if(l===6&&i!==3)m.drain=(m.drain||0)+.1
     }
   }
   return [hit,factor]
 }
 const unlocks=[
  ['Phá phong · thêm công khi đánh','Huyết sát · hút 12% ở lượt chẵn','Trảm thiên · thêm công mỗi lượt thứ ba hoặc khi tung tuyệt kỹ'],
  ['Thiết bích · Thủ thế giảm thêm 25% sát thương','Hộ thân · mỗi 3 lượt giảm 30% đòn tới','Kim cang · mỗi 5 lượt chặn một đòn'],
  ['Song bội · đeo đủ đôi tăng 12% công, thủ, hồi từ đồ','Song ngọc · đủ đôi nhận 1 khí ở lượt đầu','Hồi nguyên · đủ đôi hút 15% khi dùng tuyệt kỹ'],
  ['Cổ vận · lượt đầu thêm 1 khí','Thiên cơ · mỗi 3 lượt đánh thêm và hồi 5% máu','Đạo ấn · tuyệt kỹ và bí chiêu thêm 30% sát thương'],
  ['Truy kích · tăng cơ hội đánh tiếp và thêm 25% công','Linh khế · hồi máu mỗi lần đánh tiếp','Đồng tâm · chắc chắn đánh tiếp sau tuyệt kỹ nếu địch còn sống'],
  ['Cộng hưởng · thêm 1 khí khi hào quang phát động','Hộ quang · giảm 20% đòn tới khi phát động','Quang trảm · thêm 60% công khi đánh lúc phát động'],
  ['Khế bảo · khi kích hoạt giảm 15% đòn tới','Dưỡng nguyên · hồi 3% máu khi kích hoạt','Bảo hộ · khi kích hoạt dưới nửa máu chặn một đòn'],
  ['Khế khí · khi kích hoạt thêm 1 khí','Linh kích · thêm 25% công khi kích hoạt và tấn công','Huyết khế · thêm 10% hút máu khi kích hoạt và tấn công']
 ];
 function detail(it,compatible=true){
   const l=level(),type=it[1],rank=Math.floor(l/2);
   const skills=unlocks[type].slice();
   if(type===0){
     skills[0]='Phá phong · thêm '+(18+4*it[2])+'% công khi đánh';
     skills[2]='Trảm thiên · thêm '+(55+12*it[2])+'% công mỗi lượt thứ ba hoặc khi tung tuyệt kỹ'
   }
   if(type===5&&!compatible)return '<small>Khác tộc · chỉ nhận chỉ số của vòng hào quang.</small>';
   if(type===4)skills[1]='Linh khế · mỗi lần đánh tiếp hồi '+(2+it[2])+'% máu tối đa';
   if(type===3)skills[1]='Thiên cơ · đánh ở lượt thứ 3, 6… thêm '+(35+8*it[2])+'% công và hồi 5% máu';
   return '<details class="realmSkills"><summary>Kỹ năng cảnh giới · '+rank+'/3'+(rank<3?' · Mốc tới '+realms[rank*2+2]:'')+'</summary>'+
     skills.map((text,k)=>'<p><b>'+(k<rank?'✓ ':'')+realms[k*2+2]+'</b> · '+text+'</p>').join('')+'</details>'
 }
 return {attribute,scale,calc,deer,petRate,petChance,petHeal,strike,detail}
})();

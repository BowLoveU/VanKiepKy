'use strict';
// Resolve bonuses from the currently worn pieces. Never persist a second set of item stats.
const RealmGear=(()=>{
 const power=[100,140,200,295,435,640,900];
 const attributes=[100,115,135,165,205,255,320];
 const level=()=>s?.level??0;
 function attributeHundredths(x,it){
   const l=it[2]>=3?level():0;
   return x*(attributes[l]+l*it[2]*3)
 }
 const attribute=(x,it)=>Math.round(attributeHundredths(x,it)/100);
 function scale(n,it){
   const l=it[2]>=3?level():0;
   return Math.floor(n*(power[l]+l*it[2]*5)/100)
 }
 function calc(base,it){
   const l=it[2]>=3?level():0;
   if(!l)return base;
   // A weapon already uses two attributes without a cap.
   const rate=it[1]===0?attributes[l]:power[l];
   const source=it[5]===2?s.max/20:s.atk;
   return Math.floor(base*(rate+l*it[2]*4)/100+source*l*(2+it[2])/200)
 }
 const deer=()=>s.bond?10:5;
 const petRate=(id=s.pack.worn[5])=>50+(GearGrades.grade(id)>=3?level()*6:0)+(level()>=2?25:0);
 function petChance(id,action){
   const it=Gear.items[id],l=level();
   if(!it||it[1]!==4)return 0;
   if(it[2]>=2&&l===6&&action===2)return 100;
   return Math.min(90,15+it[2]*10+(BirthCatalog.origin(4)?15:0)+(it[2]>=3?l*2:0)+(l>=2?8+it[2]*3:0))
 }
 function petHeal(id){
   return level()>=4?Math.floor(s.max*(2+Gear.items[id][2])/100):0
 }
 // Same timing as Dao.combat and the existing elemental seals.
 function strike(b,i,atk,m,hit,factor){
   const l=level(),w=s.pack.worn,turn=b.flow22.hero+1;
   [hit,factor]=GearGrades.legacy(b,i,atk,m,hit,factor);
   [hit,factor]=GearGrades.strike(b,i,atk,m,hit,factor);
   if(l>=1&&turn===1&&i!==3&&hit>0&&w.some(id=>GearGrades.grade(id)>=3&&GearGrades.usable(id))){
     const n=Math.ceil(atk*(5+l)/100);hit+=n;m.notes.push('Khai linh +'+n)
   }
   if(l<2)return [hit,factor];
   const add=(value,name)=>{const n=Math.floor(value);hit+=n;m.notes.push(name+' +'+n)};
   const qi=name=>{if(b.qi<5){b.qi++;m.notes.push(name+' +1 khí')}};
   if(GearGrades.grade(w[0])>0&&i!==3&&hit>0){
     const grade=Gear.items[w[0]][2];
     add(atk*(.18+.04*grade),'Phá phong');
     if(l>=4&&turn%2===0){m.drain=(m.drain||0)+.12;m.notes.push('Huyết sát')}
     if(grade>=2&&l===6&&(turn%3===0||i===2))add(atk*(.55+.12*grade),'Trảm thiên')
   }
   if(GearGrades.grade(w[1])>0){
     if(i===1){factor*=.75;m.notes.push('Thiết bích')}
     if(l>=4&&turn%3===0){factor*=.7;m.notes.push('Hộ thân')}
     if(GearGrades.grade(w[1])>=2&&l===6&&turn%5===0)factor=CombatEffects.block(m,'Kim cang')
   }
   if(GearGrades.harmony(w)){
     if(l>=4&&turn===1)qi('Song ngọc');
     if(GearGrades.pair(w)>=2&&l===6&&i===2){m.drain=(m.drain||0)+.15;m.notes.push('Hồi nguyên')}
   }
   if(GearGrades.grade(w[4])>0){
     const grade=Gear.items[w[4]][2];
     if(turn===1)qi('Cổ vận');
     if(l>=4&&turn%3===0&&i!==3){
       add(atk*(.35+.08*grade),'Thiên cơ');apply({hp:Math.floor(s.max*.05)})
     }
     if(grade>=2&&l===6&&(i===2||i===4)&&hit>0)add(hit*.3,'Đạo ấn')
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
       if(GearGrades.grade(bond.id)>=2&&l===6&&s.hp*2<s.max)factor=CombatEffects.block(m,'Bảo hộ')
     }else{
       qi('Khế khí');
       if(i!==3&&l>=4)add(atk*.25,'Linh kích');
       if(GearGrades.grade(bond.id)>=2&&l===6&&i!==3)m.drain=(m.drain||0)+.1
     }
   }
   return [hit,factor]
 }
 const unlocks=[
  ['Phá phong · thêm công khi đánh','Huyết sát · hút 12% ở lượt chẵn','Trảm thiên · thêm công mỗi lượt thứ ba hoặc khi tung tuyệt kỹ'],
  ['Thiết bích · Thủ thế giảm thêm 25% sát thương','Hộ thân · mỗi 3 lượt giảm 30% đòn tới','Kim cang · mỗi 5 lượt chặn một đòn'],
  ['Song bội · đeo hai món từ Huyền tăng 12% công, thủ, hồi từ đồ','Song ngọc · hai món từ Huyền cho 1 khí ở lượt đầu','Hồi nguyên · hai món từ Địa cho 15% hút máu khi dùng tuyệt kỹ'],
  ['Cổ vận · lượt đầu thêm 1 khí','Thiên cơ · mỗi 3 lượt đánh thêm và hồi 5% máu','Đạo ấn · tuyệt kỹ và bí chiêu thêm 30% sát thương'],
  ['Truy kích · tăng cơ hội đánh tiếp và thêm 25% công','Linh khế · hồi máu mỗi lần đánh tiếp','Đồng tâm · chắc chắn đánh tiếp sau tuyệt kỹ nếu địch còn sống'],
  ['Cộng hưởng · thêm 1 khí khi hào quang phát động','Hộ quang · giảm 20% đòn tới khi phát động','Quang trảm · thêm 60% công khi đánh lúc phát động'],
  ['Khế bảo · khi kích hoạt giảm 15% đòn tới','Dưỡng nguyên · hồi 3% máu khi kích hoạt','Bảo hộ · khi kích hoạt dưới nửa máu chặn một đòn'],
  ['Khế khí · khi kích hoạt thêm 1 khí','Linh kích · thêm 25% công khi kích hoạt và tấn công','Huyết khế · thêm 10% hút máu khi kích hoạt và tấn công']
 ];
 function skillLines(it){
   const type=it[1];
   const skills=unlocks[type].slice();
   if(type===0){
     skills[0]='Phá phong · thêm '+(18+4*it[2])+'% công khi đánh';
     skills[2]='Trảm thiên · thêm '+(55+12*it[2])+'% công mỗi lượt thứ ba hoặc khi tung tuyệt kỹ'
   }

   if(type===4)skills[1]='Linh khế · mỗi lần đánh tiếp hồi '+(2+it[2])+'% máu tối đa';
   if(type===3)skills[1]='Thiên cơ · đánh ở lượt thứ 3, 6… thêm '+(35+8*it[2])+'% công và hồi 5% máu';
   const rows=skills.slice(0,[0,2,3,3,3][it[2]]).map((text,k)=>({text,realm:realms[k*2+2],active:level()>=k*2+2}));
   if(it[2]>=3)rows.unshift({text:'Khai linh · Đòn đầu thêm '+(5+level())+'% công. Chỉ tính một lần.',realm:realms[1],active:level()>=1});
   return rows
 }
 function detail(it,compatible=true){
   if(it[1]===5&&!compatible)return '<small>Khác tộc · chỉ nhận chỉ số của vòng hào quang.</small>';
   if(!it[2])return '<small>Linh phẩm · Chỉ cộng chỉ số, không có kỹ năng.</small>';
   const rows=skillLines(it),rank=rows.filter(row=>row.active).length,grades=GearGrades.gradeLines(it);
   return '<details class="realmSkills"><summary>Kỹ năng cảnh giới'+(grades.length?' và phẩm':'')+' · '+rank+'/'+rows.length+(rank<rows.length?' · Mốc tới '+rows[rank].realm:'')+'</summary>'+
     rows.concat(grades).map(({text,realm,active})=>'<p><b>'+(active?'✓ ':'')+realm+'</b> · '+text+'</p>').join('')+(grades.length?'<p>Kỹ năng cùng phẩm trùng tên chỉ tính một lần.</p>':'')+'</details>'
 }
 return {gradeLines:GearGrades.gradeLines,attribute,attributeHundredths,scale,calc,deer,petRate,petChance,petHeal,strike,detail,skillLines}
})();

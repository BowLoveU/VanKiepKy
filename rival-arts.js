'use strict';
// Rivals bind their own version of each landscape at the start of combat.
const RivalArts=(()=>{
 const arts=[
   ['Vạn Liên Triều Hải','Hút sinh lực bằng 70% máu đã gây.'],
   ['Đoạn Nhật','Công ×3,6 khi ngươi còn dưới nửa máu.'],
   ['Thiên Kim Phong Tỏa','Đánh trúng sẽ rút sạch khí.'],
   ['Bất Động Minh Vương','Chắn 65% đòn tiếp theo.'],
   ['Tinh Hà Nghịch Chuyển','Đánh trúng sẽ khóa uống đan 2 lượt.'],
   ['Băng Thành','Dựng Kính và hồi 8% máu tối đa.'],
   ['Vạn Trúc Hồi Xuân','Hồi 30% phần máu đang thiếu.'],
   ['Cửu Thiên Phong Nhận','Mỗi khí ngươi đang giữ tăng thêm 35% công.'],
   ['Cửu Vĩ Mê Tâm','Đánh trúng sẽ lấy 2 khí để hồi 8% máu mỗi khí.'],
   ['Thiên La Địa Võng','Dựng Kính và tăng 60% công cho đòn sau.']
 ];
 for(const {art,path} of SkyRoster.rows)arts.push([art,arts[path][1]]);
 const traits=['Dồn nửa sức đòn đầu của ngươi vào đòn trả','Triệt tiêu tuyệt kỹ đầu tiên','Thoát chết một lần với 15% máu','Dựng Kính ngay khi khai trận','Lặp nửa sát thương đã gây ở đòn sau','Mỗi lượt thứ tư tránh được nửa sát thương','Phản kích sau khi ngươi dùng Thủ thế','Đoạt tiên cơ nếu ngươi thiếu Tháp Đón Sao','Dưới nửa máu tăng 40% công','Hút máu sau mỗi đòn trúng','Hồi máu khi ngươi uống đan','Mỗi lượt thứ ba khóa đan','Đòn trúng mồi lửa cho đòn sau','Phục hồi một phần khi trúng tuyệt kỹ','Luân mùa hồi máu, tăng công, hút khí, dựng Kính'];
 const has=(b,id)=>!!b.rivalSky?.includes(id);
 const due=b=>b.flow22.foe%4===2;
 const note=(lines,id,msg)=>lines.push(SkyLand.names[id]+' · '+msg);
 function valid(b){
   const a=b.rivalSky;
   if(a===undefined)return true;
   return Array.isArray(a)&&a.length<=15&&new Set(a).size===a.length&&a.every(id=>sane(id,15))&&
    ['rivalStored','rivalWard','rivalMist','rivalSaved'].every(k=>b[k]===undefined||(k==='rivalStored'?Number.isSafeInteger(b[k])&&b[k]>=0:b[k]===true))
 }
 function description(r,local){
   const [name,effect]=arts[r.npc];
   const seals=local?r.claims.map(({id})=>'<p>'+SkyLand.names[id]+' · '+traits[id]+'</p>').join(''):'';
   return '<div class="wardPanel"><strong>Thiên Hộ</strong> · Không thể đoạt'+HeavenWard.list(r.level+1,null,r.npc)+'</div><p><b>Thần thông · '+name+'</b> · Lượt 3, 7, 11… '+effect+'</p>'+RivalStars.profile(r)+seals
 }
 function banner(b){
   const n=b.flow22.foe,k=(6-n%4)%4;
   return RivalStars.banner(b)+'<div class="wardPanel"><strong>Thiên Hộ</strong>'+HeavenWard.list(HeavenWard.rank(b),b)+'</div><div class="rivalOmen'+(k?'':' ready')+'">'+arts[b.rival][0]+' · '+(gearSealed(b)?'Đang bị phong ấn':k?'Sau '+k+' lượt địch':'Sắp thi triển')+(b.rivalSky?.length?' · '+b.rivalSky.length+' cảnh hộ thân':'')+'</div>'
 }
 function power(b,ratio){
   if(gearSealed(b))return b.power*ratio;
   const n=SkyRoster.path(b.rival),turn=b.flow22.foe;
   if(due(b))ratio=n===1&&s.hp*2<s.max?3.6:n===7?2.2+.35*b.qi:2.45;
   if(has(b,8)&&b.hp*2<b.max)ratio+=.4;
   if(has(b,14)&&turn%4===1)ratio+=.6;
   return b.power*(ratio+SkyCombat.strike(b))+(b.rivalStored||0)
 }
 function heal(b,amt,lines,label){
   const value=CombatEffects.recovery(b,Math.ceil(amt));
   if(value>0){b.hp+=value;lines.push(label+' hồi '+value+' máu')}
 }
 function guard(b,hit,i,m){
   if(gearSealed(b))return hit;
   const f=b.flow22,lines=m.notes;
   if(i===3&&has(b,10))heal(b,b.max*.08,lines,SkyLand.names[10]);
   if(i===1&&has(b,6)&&!SealLaw.state(b,1).reflect){b.rivalStored=(b.rivalStored||0)+Math.floor(b.power*.6);note(lines,6,'tụ lực phản kích')}
   if(!hit)return 0;
   if(i===2&&has(b,1)&&!b.rivalMist){b.rivalMist=true;m.negated=true;note(lines,1,'che khuất tuyệt kỹ');return 0}
   if(b.rivalWard){hit=Math.floor(hit*.35);delete b.rivalWard;lines.push('Minh Vương hộ thể')}
   if(has(b,5)&&f.hero%4===3){hit=Math.floor(hit*.5);note(lines,5,'lướt qua đòn')}
   if(has(b,0)&&!f.hero&&!SealLaw.state(b,1).reflect){b.rivalStored=(b.rivalStored||0)+Math.floor(Math.min(hit,b.hp)/2);note(lines,0,'giữ sức phản chấn')}
   if(has(b,13)&&i===2)heal(b,Math.min(hit*.3,b.max*.1),lines,SkyLand.names[13]);
   return SkyCombat.guard(b,hit,lines)
 }
 function survive(b,lines){
   if(!b.hp&&has(b,2)&&!b.rivalSaved&&!gearSealed(b)){
     if(DaoPassives.active(7)){lines.push('Tuyệt sinh ngăn thoát chết');return}
     b.rivalSaved=true;b.hp=Math.ceil(b.max*.15);note(lines,2,'thoát chết')
   }
 }
 function release(b,taken,lines){
   const n=SkyRoster.path(b.rival),f=b.flow22,t=f.foe;
   SkyCombat.release(b,taken,lines);
   if(b.rivalStored){lines.push('Giải phóng '+b.rivalStored+' công tích tụ');delete b.rivalStored}
   if(due(b)){
     const label=arts[b.rival][0];
     if(!n)heal(b,taken*.7,lines,label);
     if(n===2&&taken)b.qi=0;
     if(n===3)b.rivalWard=true;
     if(n===4&&taken)f.pillWait=2;
     if(n===5)heal(b,b.max*.08,lines,label);
     if(n===6)heal(b,(b.max-b.hp)*.3,lines,label);
     if(n===8&&taken){
       const stolen=Math.min(2,b.qi);b.qi-=stolen;
       heal(b,b.max*.08*stolen,lines,label)
     }
     if(n===9)b.rivalStored=Math.floor(b.power*.6);
     if((n===5||n===9)&&f.counter)CombatEffects.raiseMirror(f.counter)
   }
   if(taken&&has(b,4)){b.rivalStored=(b.rivalStored||0)+Math.floor(taken/2);note(lines,4,'dội âm')}
   if(taken&&has(b,9))heal(b,taken*.35,lines,SkyLand.names[9]);
   if(has(b,11)&&t%3===2){f.pillWait=Math.max(1,f.pillWait||0);note(lines,11,'khóa đan')}
   if(taken&&has(b,12)&&DaoPassives.active(57))lines.push('Tị hỏa dập lửa');
   else if(taken&&has(b,12)){b.rivalStored=(b.rivalStored||0)+Math.ceil(b.power*.4);note(lines,12,'nhóm lửa')}
   if(has(b,14)){
     if(t%4===0)heal(b,b.max*.05,lines,SkyLand.names[14]);
     if(t%4===2&&b.qi)b.qi--;
     if(t%4===3&&f.counter)CombatEffects.raiseMirror(f.counter);
     note(lines,14,['xuân','hạ','thu','đông'][t%4])
   }
 }
 return {valid,description,banner,power,guard,survive,release,name:b=>arts[b.rival][0]}
})();


'use strict';
// Describe the current state only. Viewing a battle must never roll an effect or spend a charge.
const BattleStatuses=(()=>{
 function hero(b,blocks,add){
   const f=b.flow22,a=b.meridian||{},star=b.starCast||{},sky=b.skyPower||{};
   if(DaoPassives.active(22)&&!a.parry)blocks.push('Kim chung');
   if(blocks.length){
     const sources=new Map();
     for(const name of blocks)sources.set(name,(sources.get(name)||0)+1);
     const labels=[...sources].map(([name,n])=>n===1?name:name+' ×'+n);
     add('block','Chặn đòn','Mỗi đòn dùng một lần chặn. '+labels.join(', ')+'.',blocks.length)
   }
   const rescues=DaoWard.remaining(b).map(DaoPassives.info);
   if(SkyLand.placed(2)&&!sky.deer)rescues.push({name:'Hươu dẫn lối',text:SkyPowers.skills[2][1]});
   if(!['exercise','promise30','realmKeeper','skyRival','bookTrial','havenTrial'].includes(b.tag)){
     if(has(5)&&!s.revived)rescues.push({name:'Phượng sinh',text:'Hồi '+(BirthCatalog.trait(5)?Math.max(50,Math.ceil(s.max/2)):50)+' máu một lần mỗi kiếp.'});
     if(s.carry===0&&!s.spent)rescues.push({name:'Đèn không tắt',text:'Dùng tín vật tiền kiếp để hồi 60% máu.'});
     if(Spirit26.canRevive())rescues.push({name:'Nguyên thần quy khiếu',text:'Tiêu 6 linh tức để hồi '+DaoTree.revival()+'% máu.'})
   }
   if(rescues.length)add('revive','Cứu mạng',rescues.map(x=>x.name+' · '+x.text).join(' '),rescues.length);
   if(DaoWard.reserve(b))add('shield','Khiên Đạo đồ','Hấp thụ thêm '+DaoWard.reserve(b)+' sát thương trước khi mất máu.');
   if(b.sonArt?.shield)add('shield','Khiên truyền thừa','Còn '+b.sonArt.shield+' điểm giáp từ bí kíp tông môn.');
   if(f.shield>0&&f.shield<1)add('guard','Giảm đòn','Giảm '+Math.round(100*(1-f.shield))+'% sức đòn tới.');
   if(b.charmGuard)add('guard','Phù Hộ Thân','Giảm một nửa sát thương trực tiếp của đòn tới.');
   if(Arts26.remaining(b))add('guard','Linh giới','Giảm '+Math.round(100*(1-Arts26.ward(b)))+'% sức đánh của địch.',null,Arts26.remaining(b));
   const rate=(f.reflect?25:0)+(DaoPassives.active(19)?15:0);
   if(rate)add('reflect','Phản sát thương','Trả lại '+rate+'% máu thực mất nếu sống sót.'+(f.reflect?' Thủ thế góp 25% ở đòn tới.':''));
   if(a.drain)add('heal','Ẩm huyết','Hút '+a.drain+'% sát thương đòn chính, tối đa 8%.',a.drain);
   if(a.combo)add('attack','Liên hoàn','Sát thương tăng '+2*a.combo+'%.',a.combo);
   if(a.spent)add('charge','Tụ tức','Sát thương tăng '+4*a.spent+'%.',a.spent);
   if(a.wounded)add('attack','Nghịch kình','Đòn chính tới tăng 15% sát thương.');
   if(a.echo)add('attack','Dư âm','Xuất chiêu lần tới tăng 50% sát thương.');
   if(sky.bamboo)add('crit','Trúc phản kích','Đòn đánh tiếp theo chắc chắn bạo kích.');
   if(sky.wound)add('heal','Nghịch lưu','Tung tuyệt kỹ ngay để hồi tối đa '+Math.min(sky.wound,Math.ceil(s.max/4))+' máu.');
   if(sky.echo)add('attack','Dội âm','Đòn chính trúng kế tiếp thêm '+sky.echo+' sát thương.');
   if(star.echo||star.borrow)add('attack',StarSkills.name(star.used),'Đòn tiếp theo thêm '+(star.echo||star.borrow)+' sát thương.');
   if(star.bloom)add('heal','Mầm xuân','Hồi một phần ba máu thiếu cuối lượt địch.',null,star.bloom);
   if(star.nextUlt)add('charge','Nạp khí','Tuyệt kỹ tiếp theo nạp lại khí.')
 }
 function foe(b,add){
   const f=b.flow22,c=f.counter;
   if(c?.ready&&!gearSealed(b))add('guard','Kính Hồi Quang','Giảm '+(20+c.tier*10)+'% sát thương đòn tới.',1+(c.extra||0));
   if(b.rivalWard)add('guard','Minh Vương','Chắn 65% sát thương đòn kế.');
   if(b.tactic?.guard)add('guard','Hộ trận','Giảm 55% sát thương đòn chính kế tiếp.');
   if(b.studyWard)add('guard','Hộ thể','Chắn '+b.studyWard+'% sát thương.',null,b.studyTurns);
   if(b.meridian?.resist)add('frost','Kháng đóng băng','Băng giá chưa thể làm mất lượt.',null,b.meridian.resist);
   if(b.rivalStored)add('attack','Tụ lực','Đòn tới thêm '+b.rivalStored+' công.');
   if(b.rivalSky?.includes(2)&&!b.rivalSaved&&!gearSealed(b)&&!DaoPassives.active(7))add('revive','Hươu dẫn lối','Hồi sinh một lần với 15% máu.');
   if(b.tactic&&b.hp*5<=b.max*2)add('attack','Quyết tử','Tăng 20% công khi còn tối đa 40% máu.');
   if(b.studyQi)add('charge','Tụ khí','Tăng '+10*b.studyQi+'% công ở đòn tới.',b.studyQi);
   if(b.studyPoison)add('poison','Độc ấn','Cường hóa độc thuật.',null,b.studyPoison)
 }
 function afflictions(b,add){
   const f=b.flow22,a=b.meridian||{};
   if(f.woundTurns)add('wound','Giảm hồi phục','Giảm 50% lượng máu hồi, trừ hồi sinh.',null,f.woundTurns);
   if(b.poison)add('poison','Trúng độc','Thêm 7 sát thương gốc mỗi lần ngươi ra tay.',null,b.poison);
   if(b.burn37)add('burn','Cháy','Mỗi đòn chính trúng thêm 8 sát thương.',b.burn37);
   if(a.frost)add('frost','Băng giá','Có 15% cơ hội đóng băng, khiến địch bỏ lượt nếu không kháng.',null,a.frost);
   for(const [key,name,amount] of [['bleed','Xuất huyết','3% máu hiện tại'],['burn','Thiêu đốt','2% máu tối đa'],['flame','Hỏa diễm','1% máu hiện tại và giảm 5% sức đòn']]){
     const stack=a[key];
     if(stack?.length)add(key==='bleed'?key:'burn',name,'Mỗi tầng rút '+amount+'. Còn '+stack.join(', ')+' lượt theo từng tầng.',stack.length,Math.max(...stack))
   }
   if(gearSealed(b))add('lock','Khóa trang bị','Vô hiệu trang bị địch.',null,Math.max(b.starCast?.lockUntil||0,PaperCharms.sealed(b)?b.charmUntil:0)-f.foe);
   if(b.tactic?.broken)add('attack','Bị phá thế',b.tactic.opening===3?'Mất đòn sắp tới.':'Sức đòn tới còn một nửa.')
 }
 function rows(b,blocks){
   const list=[];
   if(!b.flow22||!b.hp||!s.hp)return list;
   const push=(enemy,harm)=>(kind,name,detail,count,turns)=>list.push({enemy,harm,kind,name,detail,count,turns});
   hero(b,blocks,push(false,false));
   const wait=b.flow22.pillWait;
   if(wait)push(false,true)('lock','Khóa đan','Chưa thể uống đan. Đếm theo lượt của ngươi.',null,wait);
   foe(b,push(true,false));
   afflictions(b,push(true,true));
   return list
 }
 return {rows}
})();

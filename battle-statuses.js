'use strict';
// Describe the current state only. Viewing a battle must never roll an effect or spend a charge.
const BattleStatuses=(()=>{
 // The log, law review and status rail all describe the same resolved restrictions.
 function seals(b,side){
   const state=SealLaw.state(b,side),items=[];
   const {heal,shield,reflect,round,next,healWhy,shieldWhy,reflectWhy}=state;
   if(next===0)items.push({kind:'lock',name:'Cấm hồi máu và tạo khiên',detail:healWhy+' · Vòng '+round,harm:true});
   else{
     if(healWhy)items.push({kind:heal?'wound':'heal',name:heal===100?'Cấm hồi máu':heal?'Hồi máu −50%':'Được hồi máu',
       detail:healWhy,harm:heal>0,turns:side&&state.healSource===-1?b.flow22.woundTurns:null});
     if(shieldWhy)items.push({kind:'shield',name:shield===100?'Cấm tạo khiên':shield?'Khiên mới −50%':'Được tạo khiên',
       detail:shieldWhy,harm:shield>0});
     if(next)items.push({kind:'lock',name:'Song Tuyệt ở vòng '+(round+next),detail:'Còn '+next+' vòng trước khi bị cấm hồi máu và tạo khiên.',harm:true})
   }
   if(reflect)items.push({kind:'reflect',name:'Cấm phản sát thương',detail:reflectWhy+' · Tuyệt đối',harm:true});
   return {state,items}
 }
 function hero(b,blocks,add,seal){
   const f=b.flow22,a=b.meridian||{},star=b.starCast||{},sky=b.skyPower||{};
   if(b.swordWill)add('attack','Kiếm ý',RareResonance.releaseText,b.swordWill);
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
   if(rescues.length&&!LawMandate.blocked(b,0))add('revive','Cứu mạng',rescues.map(x=>x.name+' · '+x.text).join(' '),rescues.length);
   if(DaoWard.reserve(b))add('shield','Khiên Đạo đồ','Hấp thụ thêm '+DaoWard.reserve(b)+' sát thương trước khi mất máu.');
   if(b.sonArt?.shield)add('shield','Khiên truyền thừa','Còn '+b.sonArt.shield+' điểm giáp từ bí kíp tông môn.');
   if(f.shield>0&&f.shield<1)add('guard','Giảm đòn','Giảm '+Math.round(100*(1-f.shield))+'% sức đòn tới.');
   if(b.charmGuard)add('guard','Phù Hộ Thân','Giảm một nửa sát thương trực tiếp của đòn tới.');
   if(Arts26.remaining(b))add('guard','Linh giới','Giảm '+Math.round(100*(1-Arts26.ward(b)))+'% sức đánh của địch.',null,Arts26.remaining(b));
   const rate=(f.return23||0)+(f.reflect?25:0)+(DaoPassives.active(19)?15:0);
   if(rate&&!seal.reflect)add('reflect','Phản sát thương','Trả lại '+rate+'% máu thực mất nếu sống sót.'+(f.reflect?' Thủ thế góp 25% ở đòn tới.':''));
   if(a.drain&&seal.heal<100)add('heal','Ẩm huyết','Hút '+a.drain+'% sát thương đòn chính, tối đa 8%.'+(seal.heal?' Máu nhận giảm một nửa.':''),a.drain);
   if(a.combo)add('attack','Liên hoàn','Sát thương tăng '+2*a.combo+'%.',a.combo);
   if(a.heat)add('attack','Hỏa lực','Tuyệt kỹ trúng tiêu hết Hỏa lực, thêm '+4*a.heat+'% sát thương chuẩn.',a.heat);
   if(a.spent)add('charge','Tụ tức','Sát thương tăng '+4*a.spent+'%.',a.spent);
   if(a.wounded)add('attack','Nghịch kình','Đòn chính tới tăng 15% sát thương.');
   if(a.echo)add('attack','Dư âm','Xuất chiêu lần tới tăng 50% sát thương.');
   if(sky.bamboo)add('crit','Trúc phản kích','Đòn đánh tiếp theo chắc chắn bạo kích.');
   if(sky.wound&&seal.heal<100)add('heal','Nghịch lưu','Tung tuyệt kỹ ngay để hồi tối đa '+SealLaw.heal(b,0,Math.min(sky.wound,Math.ceil(s.max/4)))+' máu.');
   if(sky.echo)add('attack','Dội âm','Đòn chính trúng kế tiếp thêm '+sky.echo+' sát thương.');
   if(star.echo||star.borrow)add('attack',StarSkills.name(star.used),'Đòn tiếp theo thêm '+(star.echo||star.borrow)+' sát thương.');
   if(star.bloom)add('heal','Mầm xuân','Hồi một phần ba máu thiếu cuối lượt địch.'+(seal.heal?' Lượng hồi chịu hiệu ứng khắc chế khi đến lượt.':''),null,star.bloom,2+DaoTree.has(83));
   if(star.nextUlt)add('charge','Nạp khí','Tuyệt kỹ tiếp theo nạp lại khí.')
 }
 function foe(b,add){
   const f=b.flow22,c=f.counter;
   if(HeavenWard.rank(b))add('heaven','Thiên Hộ',HeavenWard.describe(HeavenWard.rank(b),b));
   if(c?.ready&&!gearSealed(b))add('guard','Kính Hồi Quang','Giảm '+(20+c.tier*10)+'% sát thương đòn tới.',1+(c.extra||0));
   if(b.rivalWard)add('guard','Minh Vương','Chắn 65% sát thương đòn kế.');
   if(b.tactic?.guard)add('guard','Hộ trận','Giảm 55% sát thương đòn chính kế tiếp.');
   if(b.studyWard)add('guard','Hộ thể','Chắn '+b.studyWard+'% sát thương.',null,b.studyTurns,2,'đòn');
   if(b.meridian?.resist)add('frost','Kháng đóng băng','Băng giá chưa thể làm mất lượt.',null,b.meridian.resist);
   if(b.rivalStored)add('attack','Tụ lực','Đòn tới thêm '+b.rivalStored+' công.');
   if(!LawMandate.blocked(b,1)&&b.rivalSky?.includes(2)&&!b.rivalSaved&&!gearSealed(b)&&!DaoPassives.active(7))add('revive','Hươu dẫn lối','Hồi sinh một lần với 15% máu.');
   if(b.tactic&&b.hp*5<=b.max*2)add('attack','Quyết tử','Tăng 20% công khi còn tối đa 40% máu.');
   if(b.studyQi)add('charge','Tụ khí','Tăng '+10*b.studyQi+'% công ở đòn tới.',b.studyQi);
   if(b.studyPoison)add('poison','Độc ấn','Cường hóa độc thuật.',null,b.studyPoison)
 }
 function afflictions(b,add){
   const f=b.flow22,a=b.meridian||{};
   if(b.wardWeak)add('wound','Kiệt lực','Thiên Hộ đã chạm trần. Thiên kiêu gây ít hơn 50% sát thương trong lượt địch kế tiếp.',null,1,1);
   if(b.poison)add('poison','Trúng độc','Thêm 7 sát thương gốc mỗi lần ngươi ra tay.',null,b.poison,3);
   if(b.burn37)add('burn','Cháy','Mỗi đòn chính trúng thêm 8 sát thương.',null,b.burn37,2,'đòn');
   if(a.frost)add('frost','Băng giá','Có 15% cơ hội đóng băng, khiến địch bỏ lượt nếu không kháng.',null,a.frost,3);
   for(const [key,name,amount] of [['bleed','Xuất huyết','3% máu hiện tại'],['burn','Thiêu đốt','2% máu tối đa'],['flame','Hỏa diễm','1% máu hiện tại và giảm 5% sức đòn']]){
     const stack=a[key];
     if(!stack?.length)continue;
     const separate=stack.some(n=>n!==stack[0])?' Còn '+stack.join(', ')+' lượt theo từng tầng.':'';
     const held=key==='burn'&&a.holdBurn?' Dung nham giữ nguyên thời hạn trong lượt địch kế.':'';
     add(key==='bleed'?key:'burn',name,'Mỗi tầng rút '+amount+' mỗi lượt địch.'+separate+held,stack.length,Math.max(...stack),3)
   }
   if(gearSealed(b)){
     const spell=b.starCast?.lockUntil||0,charm=PaperCharms.sealed(b)?b.charmUntil:0;
     const extended=spell>=charm&&b.starCast?.used===4&&DaoTree.has(62);
     add('lock','Khóa trang bị','Vô hiệu trang bị địch.',null,Math.max(spell,charm)-f.foe,extended?3:2)
   }
   if(b.tactic?.broken)add('attack','Bị phá thế',b.tactic.opening===3?'Mất đòn sắp tới.':'Sức đòn tới còn một nửa.')
 }
 function rows(b,blocks){
   const list=[];
   if(!b.flow22||!b.hp||!s.hp)return list;
   const push=(enemy,harm)=>(kind,name,detail,count,turns,duration=2,unit='lượt')=>
     list.push({enemy,harm,kind,name,detail,count,turns,duration,unit});
   const mine=seals(b,0),theirs=seals(b,1);
   for(const [side,effects] of [mine,theirs].entries()){
     for(const x of effects.items)push(!!side,x.harm)(x.kind,x.name,x.detail,null,x.turns)
   }
   hero(b,blocks,push(false,false),mine.state);
   const wait=b.flow22.pillWait;
   if(wait)push(false,true)('lock','Khóa đan','Chưa thể uống đan. Đếm theo lượt của ngươi.',null,wait);
   foe(b,push(true,false));
   afflictions(b,push(true,true));
   return list
 }
 return {rows,seals}
})();

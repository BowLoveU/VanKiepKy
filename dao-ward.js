'use strict';
const DaoWard=(()=>{
 const {active:on,state,charge}=DaoPassives;
 const initial=b=>on(18)&&!b.flow22?.foe?SealLaw.shield(b,0,s.max*.1):0;
 const reserve=b=>b.meridian?.shield??initial(b);
 function start(b){
   if(on(18)&&!b.flow22?.foe&&b.meridian?.shield===undefined)state(b).shield=initial(b)
 }
 function shield(b,value,lines){
   const before=reserve(b),amount=SealLaw.shield(b,0,value);
   const gain=Math.min(amount,Math.max(0,Math.floor(s.max/4)-before));
   if(gain){state(b).shield=before+gain;lines.push('Khiên +'+gain)}
   // Only permitted points beyond capacity can fuel overflow effects.
   return amount-gain
 }
 function recover(b,value,lines,name,spring=false){
   const amount=SealLaw.heal(b,0,value*(spring&&on(80)?1.25:1));
   const gain=Math.min(s.max-s.hp,amount);
   if(gain){s.hp+=gain;if(name)lines.push(name+' hồi '+gain)}
   if(spring&&on(81))shield(b,(amount-gain)/2,lines)
   return amount-gain
 }
 function force(b,amount){
   let percent=100-5*(b.meridian?.flame?.length||0);
   if(on(27)&&reserve(b))percent-=10;
   if(on(40))percent-=2*b.qi;
   if(on(56))percent+=10;
   if(on(69)&&b.flow22.foe%2)percent-=6;
   if(on(84)&&s.hp*2>s.max)percent-=8;
   return Math.floor(amount*percent/100)
 }
 function cap(amount){
   if(on(21)&&s.hp*2>s.max)amount=Math.min(amount,Math.max(1,Math.floor(.3*s.hp)));
   if(on(87)&&s.hp*5>s.max*2)amount=Math.min(amount,Math.max(1,Math.floor(.35*s.hp)));
   return amount
 }
 // Beta 0.5 stored one flag. The turn log identifies which effect fired.
 function spent(b){
   const saved=b.meridian?.saved;
   if(saved!==true)return saved||[];
   const candidates=DaoPassives.rescues.filter(on);
   const used=candidates.find(id=>b.rounds?.some(line=>line.includes(DaoPassives.info(id).name+' cứu mạng')));
   return candidates.length?[used??candidates[0]]:[]
 }
 function remaining(b){
   if(LawMandate.blocked(b,0))return [];
   const used=spent(b);
   return DaoPassives.rescues.filter(id=>on(id)&&!used.includes(id))
 }
 function rescue(b){
   const a=b.meridian;
   return remaining(b).find(id=>{
     if(id===43)return b.qi>=3;
     if(id===59)return a?.burn?.length||a?.flame?.length;
     if(id===74)return a?.frost;
     return true
   })||0
 }
 function forecast(b,amount){
   if(on(22)&&!b.meridian?.parry||DaoAfflictions.loss(b)>=b.hp&&!HeavenWard.protects(b))return {damage:0,save:0};
   const damage=cap(Math.max(0,amount-reserve(b)));
   return {damage,save:damage>=s.hp?rescue(b):0}
 }
 function receive(b,amount,lines){
   if(!amount)return 0;
   if(on(22)&&!b.meridian?.parry){
     state(b).parry=true;lines.push('Kim chung chặn đòn');return 0
   }
   const used=Math.min(reserve(b),amount);
   if(used){state(b).shield=reserve(b)-used;lines.push('Khiên Đạo đồ chặn '+used)}
   const hit=cap(amount-used);
   if(hit<amount-used)lines.push('Giới hạn đòn còn '+hit);
   const id=hit>=s.hp?rescue(b):0;
   if(!id)return hit;
   const a=state(b);
   a.saved=[...spent(b),id];
   const name=DaoPassives.info(id).name;
   lines.push(name+' cứu mạng');
   if(id===29)charge(b,2,lines,name);
   if(id===43){b.qi-=3;lines.push('Tiêu 3 khí');return s.hp-1}
   if(id===59||id===74){
     if(id===59){DaoAfflictions.remove(a,'burn');delete a.flame}else delete a.frost;
     const fullFrost=id===74&&b.qi>=2;
     if(fullFrost){b.qi-=2;lines.push('Tiêu 2 khí')}
     s.hp=Math.ceil(s.max*(id===59?.35:fullFrost?.4:.2));lines.push('Hồi sinh với '+s.hp+' máu')
   }
   if(id===89){
     const excess=recover(b,Math.floor(hit/2),lines,name);
     if(excess)shield(b,excess,lines)
   }
   return 0
 }
 function wound(b,taken,lines){
   if(!taken||!s.hp)return;
   CombatEffects.reflect(b,taken,lines);
   if(on(25))state(b).wounded=true;
   if(s.hp*2>=s.max||(s.hp+taken)*2<s.max||b.meridian?.low||!(on(28)||on(79)))return;
   state(b).low=true;
   if(on(28))shield(b,s.max*.12,lines);
   if(on(79))recover(b,s.max*.15,lines,'Hồi xuân',true)
 }
 function end(b,lines){
   if(on(82)&&s.hp&&b.hp)recover(b,s.max*.02,lines,'Trường sinh',true)
 }
 function counter(b,taken,lines){
   const safe=on(24)&&b.flow22.foe%2===0,qi=b.qi,wait=b.flow22.pillWait||0;
   SkyContest.counter(b,taken,lines);
   if(safe&&(b.qi<qi||(b.flow22.pillWait||0)>wait)){
     b.qi=qi;b.flow22.pillWait=wait;lines.push('Thanh tâm giải khống chế')
   }
 }
 return {remaining,start,force,forecast,receive,wound,shield,recover,end,counter,reserve}
})();

// Income is converted once at settlement. Service quotes are already final costs.
// Match the inventory range of each campaign when quoting or granting materials.
function materialsFit(r,ore=r.ore,herb=r.herb){
 const limit=r.campaign===1?10000:r.campaign===3?100000:1000000;
 return sane(ore,limit)&&sane(herb,limit)
}
const income=n=>n>0?Math.floor(n*4/5):n;
const service=n=>Math.ceil(n*5/3);
const trainingRate=(offset=0)=>Math.max(40,100-15*((s.practiceChain||0)+offset));
const trainingXP=n=>Math.round(n*trainingRate()/100);
function care(budget=s?.coin){
 const busy=!alive()||Road.compulsory()||s.outcome16||s.victory18||s.wander?.scene24;
 const amount=busy||!Number.isSafeInteger(budget)?0:Math.max(0,Math.min(s.max-s.hp,Math.floor(Math.min(budget,s.coin)/2)));
 const lock=busy?'Đang có việc chưa hoàn thành':s.hp>=s.max?'Đã đầy sinh lực':!amount?'Cần ít nhất 2 linh thạch':'';
 return {amount,cost:amount*2,lock,label:lock||'Chọn mức hồi phục · 2 linh thạch mỗi sinh lực · '+Calendar22.label(Calendar22.cost.heal)}
}
function treat(budget){
 if(budget===undefined)return Treatment.open();
 const {amount,cost,lock}=care(budget);
 if(lock)return false;
 Life.year('Dưỡng thương','Y sư thay băng, gói thuốc rồi dặn ngươi lần sau đừng đợi đến khi đau quá mới tìm đến.',{coin:-cost,hp:amount,max:5*has(23),pill:1+has(21),xp:wMode()?18:seaMode()?14:16},Calendar22.cost.heal);
 return true
}
const fresh=()=>({v:1,lives:0,points:0,gift:[0,0,0],book:[],unlocked:[],run:null});
let meta=fresh(),s=null;
function start(d){
 let a=d.talents,r=d.root,p=d.path,o=origins[d.origin][5],t=i=>Number(a.includes(i));
 let max=100+18*t(36)+(BirthCatalog.current(d)?60:35)*t(0)+22*(r===4)+45*(p===2)+15*meta.gift[0]+22*(o==='hp');
 s=meta.run={...d,talents:[...a],hp:max,max,age:16,level:0,atk:12+3*t(36)+(BirthCatalog.current(d)?10:6)*t(6)+3*(r===0)+3*meta.gift[2],mind:4+2*t(43)+5*t(12)+3*(r===2)+2*meta.gift[1],xp:10*t(43)+23*t(13)+13*(r===3),coin:income(35)+income(BirthCatalog.current(d)?180:90)*t(18),pill:2+4*t(3),good:4*t(24),mien:2*t(25),kha:2*t(26),pet:!!t(29),land:0,sect:0,shard:0,log:[],seen:[],weapon:0,robe:0,battle:null,event:null,ending:null,won:0};
 if(o!=='hp')s[o]+=o==='coin'?income(baseGift[o]):baseGift[o];
 PathKit.grant(s);
 s.fairSeed=Math.floor(Math.random()*4294967295);if(wMode())wInit();if(seaMode())setupSea();if(Free.active())Free.init();Bazaar.init();Life.init();BirthCatalog.enter();NextLife.enter();log('Nhập thế',Birth.originName(s)+' · '+paths[p][0]+' · '+roots[r][0]+' linh căn. Kỷ vật là '+origins[s.origin][1].toLowerCase()+'.'+(BirthCatalog.current(s)?' '+BirthCatalog.heritage(s.origin)[1]:''));
}
const has=i=>Number(s.talents.includes(i)), alive=()=>s&&s.ending===null;
function log(title,body){s.log.unshift({age:s.age,month22:Calendar22.current(),title,body});s.log.length=Math.min(180,s.log.length)}
// Realm rewards use raw units in event data. Convert once, at the point of credit or preview.
// Costs, stored XP and threshold values are never scaled.
function xpGain(n){return n>0?Math.round(n/2):n}
function capXP(){Stage27.init();s.xp=Math.min(Stage27.need()||0,Math.max(0,s.xp))}
function apply(e){
 if(s.battle&&e.hp>0)e={...e,hp:SealLaw.heal(s.battle,0,e.hp)};
 if(e.xp>0&&s.insight27){e={...e,xp:e.xp+2*s.insight27};s.insight27=0}
 if(e.shard&&s.shard>=3)e={...e,shard:0,xp:(e.xp||0)+35};
 if(e.good>0&&has(46))e={...e,xp:(e.xp||0)+(BirthCatalog.trait(46)?16:8)};if(e.good>0&&has(27))e={...e,hp:(e.hp||0)+16};
 let a=[];
 for(const k of Object.keys(e).sort((a,b)=>Number(b==='max')-Number(a==='max'))){
  const before=s[k];s[k]+=k==='xp'?xpGain(e[k]):k==='coin'?income(e[k]):e[k];if(k==='xp')capXP();if(k==='hp')s.hp=Math.min(s.max,Math.max(0,s.hp));
  const diff=s[k]-before;if(diff)a.push(labels[k]+' '+(diff>0?'+':'')+diff);
 }
 return a.join(' · ');
}
function finish(n){
 if(!alive())return;
 NextLife.leave();Chronicle.claim();s.ending=n;s.battle=null;s.event=null;
 meta.unlocked??=[...new Set(meta.book.map(x=>x.n))];const points=1+Number((seaMode()||wMode()||Free.active())&&s.diff===2)+Math.floor((s.age-16)/8)+(BirthCatalog.trait(35)?3:2)*has(35)+Number(!meta.unlocked.includes(n));if(!meta.unlocked.includes(n))meta.unlocked.push(n);
 s.reward=points;meta.lives++;meta.points+=points;
 meta.book.unshift({n,name:s.name,age:s.age,level:s.level,origin:s.origin});
 ImmortalRoad.legacy(meta.book[0]);
 if(s.lantern?.blessing)meta.book[0].blessing=s.lantern.blessing;
 if(s.river?.heir)meta.book[0].apprentice=s.river.heir;
 if(s.snowPass)meta.book[0].snowPass=s.snowPass;
 meta.book.length=Math.min(meta.book.length,200);
 log(ends[n][0],ends[n][1]);
}
function check(){
 if(s.hp<=0&&s.battle&&LawMandate.blocked(s.battle,0)){finish(0);return false}
 if(s.hp<=0){if(has(5)&&!s.revived){s.revived=true;s.hp=BirthCatalog.trait(5)?Math.max(50,Math.ceil(s.max/2)):50;log('Phượng sinh','Giữa lúc tim vừa ngừng đập, một đốm lửa phượng bùng lên trong ngực. Ngươi bật thở.')}else if(s.carry===0&&!s.spent){s.spent=true;s.hp=Math.ceil(s.max*.6);log('Đèn không tắt','Trong bóng tối hiện lên một ngọn đèn quen. Ngươi lần theo ánh lửa trở về, tay vẫn nắm chặt tín vật tiền kiếp.')}else if(!Spirit26.revive()){finish(0);return false}}
 return true;
}
const annualPractice=()=>3+Math.floor(Stats.values()[2]/3)+6*has(15);
function retreatGain(preview=true,offset=0,room=Math.max(0,(Stage27.need()||0)-s.xp)){
 const score=wMode()?29+Stats.practice()+s.mind+16*has(14)+18*(s.land===3)+16*(s.w.weather===1)+14*(s.job===5)+(wBonus().xp||0)+7*art(4)+3*s.w.estate[2]:
   seaMode()?study()+5+7*art(4):meditation();
 const bonus=Math.floor((score+annualPractice()-22)/16)-Math.min(4,(s.practiceChain||0)+offset);
 return Math.min(20+ManualRoot.total(1)+(BirthCatalog.trait(14)?3:0)+Math.min(5,Math.max(0,bonus))+Spirit26.gain(offset)+RareArts.restBonus()+(ImmortalRoad.pulse(1,offset)?12:0)+RealmLaws.retreat(offset+1)+(preview&&!offset?s.insight27||0:0),room)
}
function year(title,body,e={},passiveCoin=0,months=12){
 body=LongTale(title,body);
 const training=title==='Bế quan'||title.startsWith('Chuyên tu · ');
 const healingYear=title==='Dưỡng thương';
 const resting=title==='Bế quan',total=resting?retreatGain(false):0;
 const annualPart=resting?Math.min(total,xpGain(annualPractice())):0;
 if(resting){
   // apply() halves positive XP. Include the annual share once in the displayed total.
   const gift=RealmLaws.meditate();
   e={...e,hp:(e.hp||0)+gift.hp,pill:(e.pill||0)+gift.pill,xp:2*(total-annualPart)};
   if(total>0)body+=RareArts.discover('retreat')+LawInsight.offer('practice');
 }else if(training){
   body+=LawInsight.offer('manual');
   const rate=trainingRate();
   e={...e,xp:trainingXP(e.xp||0)};
   if(rate<100)body+=' · Hiệu suất tu vi '+rate+'%';
 }
 s.practiceChain=training?Math.min(4,(s.practiceChain||0)+1):0;
 if(healingYear)e={...e,hp:-e.coin/2};
 const change=apply(e);log(title,body+(change?' • '+change:''));
 if(!check())return;
 s.event=null;
 if(!Calendar22.settle(months))return;
 s.age++;if(typeof Workshop!=='undefined')Workshop.settle();GatePaths.annual();if(s.debt27)s.debt27--;Spirit26.year(resting);if(typeof Bazaar!=='undefined')Bazaar.init();
 const extra=apply({pill:has(39)*Number(s.age%4===0),hp:healingYear?0:3+4*Number(Free.active()&&s.job===4)+5*has(1)+(BirthCatalog.trait(1)?Math.ceil(s.max*.02):0)+3*(s.root===1),xp:resting?2*annualPart:annualPractice(),coin:6*has(19)+passiveCoin});
 if(extra)s.log[0].body+=' • Qua năm: '+extra;ImmortalRoad.annual(resting);BirthCatalog.annual();Life.advance(healingYear);GatePaths.endYear();
}
function current(){
 if(wMode())return wPage();if(seaMode())return seaPage();if(s.event!==null){
 const [title,body,t,e,u,f,enemy]=encounters[s.event];
 return {title,body,land:s.land,options:[{t,e,r:'Tại '+lands[s.land][0]+', ngươi chọn giúp một tay.'},{t:u,e:f,r:'Ngươi lên đường khi trời vừa rạng.'},{t:'Đối đầu '+enemy,battle:true,enemy}]};
 }
 return s.chron?.read?story(s,meta):null;
}
const roam=()=>({xp:12+20*has(17)+12*(s.land===2)+15*(s.sect===3),coin:16*has(30)});
function select(i,trial){
 const page=current(),c=page?.options[i];if(!c||c.lock)return;
 if(seaMode()||wMode()){if(trial)c.cmd(trial);else c.cmd();return}
 if(c.end!==undefined){finish(c.end);return}
 if(c.battle){fight(c.enemy||'Cự thần đồng',!c.enemy);return}
 if([1,2].includes(c.set?.sect)){
   if(!trial||Admission.lock(c.set.sect-1))return;
   if(!trial.win){year('Trượt khảo hạch nhập môn',trial.text,{hp:-trial.loss});return}
   c.r=trial.text+' '+c.r
 }
 if(c.set?.deerEgg)c.r+=' • '+(Gear.giveEgg(28)||'Ngươi đã có Bạch Lộc hoặc trứng trong ổ.');
 else if(c.set)Object.assign(s,c.set);
 const e={...c.e};if(s.event!==null){const note=Dao.insight(null,true,false);if(note)c.r+=' · '+note}if(e.shard&&s.shard>=3)c.r+=" Ba mảnh đã đủ. Dư âm hóa thành 18 tu vi.";if(s.event!==null)for(const [k,v] of Object.entries(roam()))e[k]=(e[k]||0)+v;
 year(c.t,c.r,e,0,s.event!==null?Calendar22.cost.wander:12);
}
const meditation=()=>24+Stats.practice()+s.mind+16*has(14)+10*(s.land===1)+10*(s.sect===1)+14*Number(Free.active()&&s.job===5);
// Scale earned rewards only. Sales, refunds and purchases keep their original prices.
const realmPay=amount=>amount*[1,1,1,1,5,10,20][s.level];
const wage=()=>realmPay(32+22*has(22)+10*(s.land===0)+15*(s.sect===2)+18*Number(Free.active()&&s.job===0));
function action(i){
 if(current()||s.battle||!alive())return;
 if(Free.active()&&i>=6){Free.act(i);return}
 if(i===0)year('Bế quan','Đến mùa thay lá năm sau, dòng khí đã đi qua được những chỗ từng tắc nghẽn.',{xp:meditation(),pill:Number(s.path===1)});
 if(i===1){
 const zone=encounters.map((_,i)=>i).filter(i=>Math.floor(i/6)===s.land);
 let a=zone.filter(i=>!s.seen.includes(i));if(!a.length){s.seen=s.seen.filter(i=>!zone.includes(i));a=zone}
 s.event=a[Math.floor(Math.random()*a.length)];s.seen.push(s.event);
 }
 if(i===2)year('Làm việc','Ngươi hộ tống một đoàn xe qua đèo.',{coin:wage(),xp:12,atk:1},0,Calendar22.cost.escort);
 if(i===3)treat();
 if(i===4||i===5){let k=i===4?'mien':'kha';year('Đồng hành cùng '+labels[k],i===4?'Miên lấy tay che gió cho ngươi châm bấc. Hai người đi dọc bờ sông, thả từng ngọn đèn xuống nước.':'Kha vạch đám cỏ cao ngang ngực, để lộ một lối mòn. Hai người lần tìm những ngả cũ, đến mỗi chỗ rẽ lại buộc một túm cỏ làm dấu.',{[k]:2+has(28),xp:22+24*(s.path===4),good:1,hp:14},0,Calendar22.cost.visit)}
}
const breakCost=()=>Stage27.cost();
function levelUp(){Stage27.show()}
const price=i=>service(Math.ceil([22,95+45*s.weapon,80+45*s.robe,115][i]*(has(20)?.7:1)));
const stock=()=>[{pill:1},{atk:5},{max:22,hp:22},{mind:3}];
function buy(i){
 if(!alive()||s.battle||s.coin<price(i))return;
 const delta=apply({coin:-price(i),...stock()[i]});if(i===1)s.weapon++;if(i===2)s.robe++;log('Giao dịch',delta)
}
const healing=()=>45+24*art(3)+30*has(4)+(BirthCatalog.trait(4)?Math.ceil(s.max*.1):0)+20*(s.path===1);
const pillCooldown=2;
function battleDose(){
 const dose=Stock.medicine(s.auto?.remedy);
 return {...dose,amount:SealLaw.heal(s.battle,0,dose.amount)}
}
function pillLock(b){
 if(b?.trial?.id===0)return 'Tuyệt đan · Không thể uống đan';
 if(b&&SealLaw.state(b,0).heal===100)return 'Cấm hồi máu · Giữ lại đan';
 const wait=b?.flow22?.pillWait;
 return !(b?battleDose().count:s.pill)?'Hết đan':wait?'Đan hồi sau '+wait+' lượt':s.hp>=s.max?'Đầy máu':''
}
function heal(b=null){
 if(!alive()||s.battle&&s.battle!==b||pillLock(b))return;
 if(b&&s.auto?.remedy){Stock.drink(s.auto.remedy);return}
 log('Dùng linh đan',apply({pill:-1,hp:healing(),xp:9*has(44)}));
}
const combatNumber=n=>n>=100000?n.toLocaleString('vi-VN'):String(n);
const roamingStats=()=>({max:60+(s.age-16)*5,power:10+Math.floor((s.age-16)*.65)});
function fight(name,boss){
 const {max,power}=boss?{max:435,power:s.ward?30:38}:roamingStats();
 s.battle={name,boss,mandate22:true,rivalSecrets:{},max,hp:max,turn:0,newFoe28:true,power,qi:2*has(9)+has(70),note:'Nhấn Chọn đòn để tự quyết lượt tới, kể cả khi đang tự động.',paused:false,rounds:[]};
 Soundscape.enter(s.battle);
}
const ult=()=>s.path===3?2:3;
// A turn is one action. Keep individual action counters for recurring abilities.
const gearSealed=b=>StarSkills.locked(b)||PaperCharms.sealed(b);
const Clash=(()=>{
 const phases=['Sơ kỳ','Trung kỳ','Hậu kỳ'];
 const warning='Trời đố kỵ sức mạnh của ngươi. Từ nay, những kẻ tìm đến thách đấu sẽ mạnh hơn.';
 const quality=()=>Gear.init().worn.reduce((n,id)=>n+(id<0?0:1+Gear.items[id][2]),0);
 const envy=(gear=quality())=>Math.min(100,(s.envy||0)+Math.max(0,gear-3)*2);
 const petChance=RealmGear.petChance;
 function warn(score){
   if(score<70){delete s.envyWarned;return}
   if(!s.envyWarned){
     s.envyWarned=true;
     log('Thiên kỵ',warning);notify(warning,8000);el('notice').classList.add('envy28')
   }
 }
 function settle(f,won){
   const easy=f.hero<=3&&(f.lost||0)<=s.max*.2;
   s.envy=Math.min(100,Math.max(0,(s.envy||0)+(won?(easy?24:4):-8)));
   warn(envy())
 }
 // Use only stable inputs so revisiting a preview or loading the game cannot reroll it.
 function intrinsic(b){
   return b.tag==='exercise'||Tribulation.is(b)?s.level:
    Math.max([135,240,420,700,1080,1580].filter(x=>b.max>=x).length,
             [17,27,39,54,74,100].filter(x=>b.power>=x).length)
 }
 function match(b){
   const gear=quality(),score=envy(gear),roll=(s.age*31+s.won*17+s.land*7+b.max*13+b.power*11)%100;
   const roaming=!b.boss&&!b.type&&[undefined,'road24','wild17','patrol','heartQuest'].includes(b.tag);
   let level=intrinsic(b);
   if(roaming){
     const gap=score>=70&&roll<score-35?1:score<30&&roll<25?(roll<7?-2:-1):0;
     level=Math.max(0,Math.min(6,s.level+gap))
   }
   const phase=score>=70?2:(roll+Math.floor(roll/3))%3;
   const tier=Math.max([20,32,48].filter(n=>score>=n).length,level===s.level&&level>=2&&gear>=10?1:0);
   return {level,phase,tier,score}
 }
 const title=f=>realms[f.level]+' · '+phases[f.phase??(f.step%3)];
 function foeStats(b){
   if(b.flow22)return {level:b.flow22.level,step:b.flow22.step,phase:b.flow22.phase};
   const foe=b.newFoe28&&!b.turn&&b.hp===b.max?match(b):{level:intrinsic(b)};
   const hash=Array.from(b.name||'').reduce((h,c)=>(h*31+c.codePointAt(0))>>>0,17);
   return {...foe,step:5+foe.level*2+hash%6+(foe.phase||0)}
 }
 // Set the realm before the boost so it does not also raise initiative or realm pressure.
 function preview(hp,power,tag='fixed',foe=match({max:hp,power,tag})){
   if(Inferno.active())return {...Inferno.opponent(tag==='skyRival'),level:foe.level,phase:foe.phase};
   const b={max:hp,hp,power,tag};
   Stage27.scale(b,foe.level);
   const boost=Math.max(0,foe.score-20);
   const duel=tag==='promise30';
   const max=Math.round(b.max*1.7*(1+boost*.005)*(duel?2.5:1));
   return Stage27.strengthen({max,power:Math.round(b.power*1.45*(1+boost*.003)*(duel?2:1)),level:foe.level,phase:foe.phase},foe.level)
 }
 function state(b){
   if(!b.flow22){
     const foe=foeStats(b),{level,step,tier}=foe,mine=Stats.values()[1];
     const freshFoe=foe.phase!==undefined;
     if(freshFoe){
       const stats=preview(b.max,b.power,b.tag,foe);
       b.max=b.hp=stats.max;b.power=stats.power;
       if(b.tag==='promise30')DuelTactics.create(b,3);
       if(b.contest29)DuelTactics.create(b,b.pattern);
       warn(foe.score)
     }
     else Stage27.scale(b,level);
     delete b.newFoe28;
     // A completed turn in a legacy save comprised one action on each side.
     b.flow22={level,step,mine,first:mine>=step||!b.turn&&SkyLand.placed(7),hero:b.turn||0,foe:b.turn||0,shield:1};
     if(freshFoe){
       b.flow22.phase=foe.phase;
       b.law18=Tribulation.is(b)?-1:RealmLaws.npc(b.name,level);
       b.style19=LawStyles.current();
       if(tier)b.flow22.counter={tier,ready:false}
     }
     Spirit26.enterBattle(b);
   }
   return b.flow22
 }
 function valid(b){
   if(!RealmLaws.valid(b)||!RivalStars.valid(b)||!HeavenWard.valid(b)||!CombatEffects.valid(b?.flow22)||!DuelTactics.valid(b)||!SkyPowers.valid(b)||!DaoPassives.valid(b))return false;
   if(b?.lastMove23!==undefined&&!sane(b.lastMove23,6))return false;
   if(b?.heartHits!==undefined&&!sane(b.heartHits,7))return false;
   if(b?.burn37!==undefined&&!sane(b.burn37,3))return false;
   const f=b?.flow22;
   return f==null||sane(f.level,7)&&sane(f.step,10000)&&sane(f.mine,10000)&&typeof f.first==='boolean'&&
    (f.phase===undefined||sane(f.phase,3))&&(f.lost===undefined||sane(f.lost,Number.MAX_SAFE_INTEGER))&&
    (f.pillWait===undefined||sane(f.pillWait,pillCooldown+1))&&
    sane(f.hero,100000)&&sane(f.foe,100000)&&[0,1].includes((f.hero-f.foe)*(f.first?1:-1))&&
    Number.isFinite(f.shield)&&f.shield>=0&&f.shield<=2&&
    (f.counter===undefined||f.counter&&[1,2,3].includes(f.counter.tier)&&typeof f.counter.ready==='boolean')&&
    (f.blocker===undefined||typeof f.blocker==='string'&&f.blocker.length<=100)
 }
 function ours(b){
   const f=state(b);return f.hero===f.foe?f.first:f.hero<f.foe
 }
 const amp=d=>1+.45*Math.max(0,d);
 const guard=d=>1/(1+.55*Math.max(0,d));
 function damage(raw,d){
   if(raw<=0)return 0;
   return Math.max(1,Math.floor(raw*amp(d)*guard(-d)+1e-7))
 }
 function banner(b){
   const f=state(b),gap=s.level-f.level,n=Math.abs(gap);
   const pressure=gap?(gap>0?'Ngươi':'Địch')+' hơn '+n+' đại cảnh giới · Sát thương +'+45*n+'% · Giảm sát thương nhận '+Math.round((1-guard(n))*100)+'%':'Cùng cảnh giới · Không bên nào được tăng sát thương';
   return '<div class="pressure22 '+(gap<0?'lower22':'')+'"><b>'+(f.first?'Ngươi':'Địch')+' đánh trước'+(f.step===f.mine?' · Bằng Thân pháp':'')+'</b><span>'+pressure+'</span>'+Inferno.hint(b)+'</div>'
 }
 function arsenal(b){
   const c=b.flow22?.counter;
   if(!c)return '';
   return ' · Pháp bảo Kính Hồi Quang '+(c.ready?'[đã dựng chắn] ':'')+'chặn '+(20+c.tier*10)+'% đòn kế sau khi trúng bạo kích'+
    (c.tier>=2?' · Giáp Hộ Mạch giảm 12% đòn thứ 3, 6, 9…':'')+
    (c.tier===3?' · Kích Phá Trận tăng 15% công mỗi lượt địch thứ 3':'')
 }
 function intercept(f,hit,m,locked=false){
   const c=f.counter;
   if(!c||!hit||locked||m.pierceGear)return hit;
   if(c.ready){
     const block=Math.floor(hit*(20+c.tier*10)/100);
     hit-=block;CombatEffects.lowerMirror(c);m.notes.push('Kính Hồi Quang của địch chặn '+block+' sát thương')
   }
   if(c.tier>=2&&f.hero%3===2){
     const block=Math.floor(hit*.12);hit-=block;m.notes.push('Giáp Hộ Mạch của địch chặn '+block+' sát thương')
   }
   if(m.critical){CombatEffects.raiseMirror(c);m.notes.push('Địch dựng Kính Hồi Quang')}
   return hit
 }
 function raw(b){
   const turn=state(b).foe;
   if(has(32)&&turn===0||art(10)&&turn===2)return 0;
   const cycle=(b.tag==='skyRival'||seaMode()||wMode())?(patterns[b.pattern]||patterns[0]):[1,1.75,.65,1.25];
   const spear=b.flow22.counter?.tier===3&&turn%3===2&&!gearSealed(b);
   const press=b.tag==='skyRival'&&s.hp*3<=s.max;
   const power=b.tag==='skyRival'?RivalArts.power(b,cycle[turn%4]):b.power*(cycle[turn%4]+SkyCombat.bonus(b));
   return Math.floor(DuelTactics.power(b,power+RivalSecrets.bonus(b)+(RivalStars.prepare(b)?.bonus||0))*(spear?1.15:1)*(press?1.3:1)*(Inferno.charged(b)?2:1))
 }
 function foeSkills(b){
   return !gearSealed(b)&&state(b).foe%3===0&&!SkyPowers.sleep(b)?Gear.duels(b).filter(w=>w.enemy>=0&&w.enemy!==1&&w.edge!==1):[]
 }
 function armor(){
   return Stage27.armor()+Math.floor(Gear.bonus().defense+Stats.values()[2]/8)+BirthCatalog.armor()+
     3*(s.path===2)+9*has(45)*(s.hp*2<s.max)+6*art(7)+8*relic(2)
 }
 function threat(b,boosted=foeSkills(b).some(w=>w.enemy===0),forecast=true,notes){
   const f=state(b),boost=boosted?1.25:1;
   if(PaperCharms.freeze(b)||StarSkills.frost(b)||SkyPowers.sleep(b))return 0;
   const factor=f.shield*Dao.defense()*boost*Arts26.ward(b)*Spirit26.guard()*Chronicle.guard()*HeartAlly.guard(b);
   const direct=Math.max(0,damage(Math.floor(factor*raw(b))-(HeavenWard.pierces(b)?0:armor()),f.level-s.level)-(b.sonArt?.shield||0));
   const amount=b.charmGuard?Math.floor(direct/2):direct;
   const outgoing=GatePaths.guard(DaoWard.force(b,amount));
   const incoming=RealmLaws.duel(b,b.wardWeak?Math.floor(outgoing/2):outgoing,false,notes);
   if(!forecast)return incoming;
   if(SkyPowers.mist(b,incoming,raw(b)))return 0;
   const {damage:hit,save}=DaoWard.forecast(b,incoming);
   return save===43?s.hp-1:save?0:hit
 }
 function warningText(b){
   const law=LawMandate.forecast(b,1);
   if(law)return 'Đòn tới · '+threat(b)+' thường + '+law+' thật';
   const incoming=threat(b,undefined,false);
   if(!SkyPowers.mist(b,incoming,raw(b))){
     const {damage:hit,save}=DaoWard.forecast(b,incoming);
     if(save)return 'Chí tử · '+DaoPassives.info(save).name;
     if(hit>=s.hp)return 'Chí tử · '+hit+' sát thương'
   }
   return 'Đòn tới · '+threat(b)+' sát thương'
 }
 function record(b,hero,lines){
   HeavenWard.closeTurn(b,hero,lines);
   const f=state(b);if(hero)f.hero++;else f.foe++;
   // Keep damage and last stands readable when a long chain exceeds the save's note limit.
   const prefix=(hero?'Ngươi':'Địch')+' · ';
   let text=prefix+lines.join(' · ');
   if(text.length>800){
     const important=t=>/^(Gây |Bạo kích |Thiên Hộ|Tàn Đăng|Mượn Mệnh|Phá thế Mượn Mệnh)/.test(t);
     const effects=lines.slice(1).sort((a,b)=>Number(important(b))-Number(important(a)));
     text=prefix+[lines[0],...effects].join(' · ')
   }
   b.turn++;b.note=text.slice(0,800);
   b.rounds=[b.note,...(b.rounds||[])].slice(0,300);
   if(b.sequences)delete b.sequences[b.turn-300];
   if(!b.hp||!s.hp&&(LawMandate.blocked(b,0)||['exercise','promise30','realmKeeper','skyRival','bookTrial','havenTrial'].includes(b.tag)||!(has(5)&&!s.revived)&&!(s.carry===0&&!s.spent)&&!Spirit26.canRevive())){
     log((b.hp?'Bại trận':'Thắng trận')+' · '+b.name,'Sau '+b.turn+' lượt. '+b.note+'.')
     settle(f,!b.hp)
   }
 }
 function attackHero(b,f,lines,seals){
   const skills=foeSkills(b),star=RivalStars.prepare(b),secret=RivalSecrets.choose(b);
   if(Inferno.charged(b))lines.push('Thiên phạt · sức đòn gấp đôi');
   if(!f.foe&&b.tactic?.opening===1)lines.push('Thủ sơn chặn đòn đầu');
   if(PaperCharms.freeze(b))lines.push('Phù Định Thân chặn đòn');
   if(StarSkills.frost(b))lines.push('Sương giáp chặn đòn');
   if(!SkyPowers.sleep(b)&&f.counter?.tier===3&&f.foe%3===2&&raw(b)&&!gearSealed(b))lines.push('Kích Phá Trận tăng 15% công');
   if(b.tag==='skyRival'&&!SkyPowers.sleep(b)){
     if(f.foe%4===2&&!gearSealed(b))lines.push('Thần thông '+RivalArts.name(b));
     if(s.hp*3<=s.max)lines.push('Truy kích khi ngươi yếu');
     if(b.qi>=ult()&&f.counter&&!gearSealed(b)){CombatEffects.raiseMirror(f.counter);lines.push('Địch thấy ngươi đủ khí, dựng Kính Hồi Quang')}
   }
   const base=threat(b,false,false);
   const fog=SkyPowers.mist(b,threat(b,undefined,false),raw(b));
   if(fog){(b.skyPower??={}).mist=true;lines.push('Đầm Sương Sớm · vô hiệu hóa đòn nặng')}
   if(SkyPowers.sleep(b))lines.push('Lầu Mây Ngủ · địch bỏ lượt');
   const attack=fog?0:threat(b,undefined,false,lines),reflected=attack>0&&SkyLand.placed(0)&&!SealLaw.state(b,0).reflect&&Math.random()<.35;
   const dodge=!reflected&&attack>0&&Math.random()<Math.min(.24,Stats.values()[1]/150);
   const impact=dodge||reflected?0:DaoWard.receive(b,attack,lines);
   const taken=SkyPowers.receive(b,Math.min(s.hp,impact),dodge,lines);
   const dealt=taken===s.hp?impact:taken;
   if(HeavenWard.pierces(b)&&dealt)lines.push('Thiên Hộ xuyên giáp');
   if(!fog&&!dodge&&b.sonArt?.shield){
     const shield=b.sonArt.shield;b.sonArt.shield=0;
     const used=Math.min(shield,threat(b,undefined,false));b.sonArt.shield=shield-used;
     if(used)lines.push('Khiên chặn '+used)
   }
   if(b.charmGuard&&attack>0&&!dodge&&!reflected){b.charmGuard=false;lines.push('Phù Hộ Thân')}
   if(reflected){
     const sent=BattleChoices.deal(b,attack,lines,10);
     lines.push('Núi Quay Đầu trả lại '+sent+' sát thương')
   }else if(!dodge&&attack>0)seals.push(...Dao.reactive(1));
   if(s.hp*4>=s.max&&(s.hp-taken)*4<s.max)b.firstLowHpTurn??=b.turn+1;
   s.hp-=taken;
   RivalSecrets.resolve(b,secret,lines);
   RivalStars.resolve(b,star,taken,lines);
   SkyCombat.afterAttack(b,taken,lines);
   DaoWard.wound(b,taken,lines);
   if(b.tag==='skyRival'&&b.hp&&s.hp&&!SkyPowers.sleep(b)&&!gearSealed(b))DaoWard.counter(b,taken,lines);
   f.lost=(f.lost||0)+taken;
   const direct=Math.min(base,dealt);
   const source=CombatEffects.blocker(b);
   if(!reflected)lines.push(dodge?'Ngươi né đòn':direct?'Gây '+direct+' sát thương':f.shield===0||!raw(b)?'Bị vô hiệu hóa'+(source?' bởi '+source:''):'Ngươi đỡ trọn đòn');
   for(const w of skills){
     const name=(w.slot===7?'Pháp bảo địch ':'Pháp khí địch ')+w.foe;
     if(w.enemy===2&&b.hp>0){
       const heal=CombatEffects.recovery(b,6+3*f.level);
       if(!heal)continue;
       if(SkyPowers.steal(heal,lines))continue;
       b.hp+=heal;lines.push(name+' Tự hồi '+heal)
     }else if(dealt>direct)lines.push(name+' gây '+(dealt-direct)+' máu')
   }
 }
 function enemy(b,seals=[]){
   const f=state(b),lines=['Xuất chiêu'];
   DaoWard.start(b);
   const skipped=DaoAfflictions.begin(b,lines);
   if(!skipped){
     const law=LawMandate.forecast(b,1);
     attackHero(b,f,lines,seals);
     DuelTactics.release(b,lines);
     LawMandate.apply(b,1,law,lines)
   }
   HeavenWard.endEnemy(b,lines);
   CombatEffects.endTurn(b,skipped);
   DuelTactics.finish(b);
   DaoAfflictions.expire(b,lines);
   DaoWard.end(b,lines);
   if(s.hp>0){
      StarSkills.enemyEnd(b,lines);
      const before=s.hp,regen=Dao.regen();
      if(regen){
        apply({hp:regen});
        if(s.hp>before)seals.push(...Dao.reactive(2));
        if(s.hp>before)lines.push('Công pháp '+Dao.regenName()+' hồi '+(s.hp-before))
      }
      const hp=s.hp,{heal,petHeal}=Gear.bonus();
      apply({hp:Math.floor(heal)-petHeal+8*relic(1)+Chronicle.heal(f.foe)});
      if(s.hp>hp)lines.push('Ngươi hồi '+(s.hp-hp));
      if(petHeal&&s.hp<s.max){
        const beforePet=s.hp;apply({hp:petHeal});
        if(s.hp>beforePet)lines.push('Linh thú Bạch Lộc dùng Lộc tức hồi '+(s.hp-beforePet)+' máu')
      }
   }
   LawMandate.saveLife(b,1,lines);
   LawMandate.saveLife(b,0,lines);
   if(b.tag==='skyRival'&&!LawMandate.blocked(b,1))RivalArts.survive(b,lines);
   if(!LawMandate.blocked(b,0))HeartAlly.sacrifice(b,lines);
   record(b,false,lines);
   if(!b.hp){finishVictory(b);return}
   if(!s.hp&&Tribulation.settle(b,false))return;
   if(!s.hp&&b.tag==='skyRival'){SkyContest.finish(b,false);return}
   if(!s.hp&&b.tag==='exercise'){Life.exercised(false);return}
   if(!s.hp&&b.tag==='realmKeeper'){HiddenRealms.finishBattle(b,false);return}
   if(!s.hp&&b.tag==='promise30'){Life.rematchEnd(false);return}
   check()
 }
 return {state,foeStats,preview,valid,ours,banner,raw,armor,threat,warningText,damage,record,enemy,arsenal,intercept,title,petChance}
})();
function intent(){return Clash.threat(s.battle)}
function strike(i,seals=[],visual={}){
 const b=s.battle;if(!b||!alive())return;
 if(!Clash.ours(b)){Clash.enemy(b,seals);return}
 const f=Clash.state(b);
 if(!sane(i,6)||(i===5&&(!wMode()||s.w.plus<1))||(i===4&&(!(seaMode()||wMode())||b.used))||(i===2&&b.qi<ult())||(i===3&&pillLock(b)))return;
 const resolvingWard=HeavenWard.waiting(b);
 const m=Auto.modifiers(b,i),hpBefore=s.hp,qiBefore=b.qi;
 SkyPowers.prepare(b,i,m);
 const atk=s.atk+ManualRoot.total(0)+m.attack+(wMode()?wBonus().atk||0:0)+10*has(41)*(s.good<=0)+6*has(47)*(s.pack.worn[5]===-1)+(14*has(31)+22*art(11))*(s.hp*2<s.max)+6*Number(seaMode()&&affinity(2));
 let hit=[atk+12*(s.path===0),Math.floor(atk*.45)+16*has(8),Math.floor(atk*2.6)+40*has(10)+18*(s.path===5),0][i];
 let factor=1,bonus=0;if(i===5){s.w.plus--;factor=.5;hit=atk+10;}
 if(i===4){
  b.used=true;
  hit=[atk+Math.floor((b.max-b.hp)*.26),Math.floor(atk*.65),atk+Math.floor(Clash.raw(b)*1.5),Math.floor(atk*.8),Math.floor(atk*.55),2*atk,atk,Math.floor(atk*1.4),Math.floor(atk*2.3),Math.floor(atk*.8)][s.path]+m.spell;
  if(s.path===1)apply({hp:Math.ceil(s.max*.33)});
  if(s.path===2||s.path===3)factor=0;
  if(s.path===4)bonus=3;
  if(s.path===5)m.drain=.38;
  if(s.path===6){factor=.3;bonus=1}
  if(s.path===7)apply({hp:Math.ceil(s.max*.2)});
  if(s.path===9){factor=0;bonus=1}
 }
 if(i===0&&b.sonArt?.next)hit=SonMon.technique(b,atk,m,hit,visual);
 if(i===3){
   heal(b);f.pillWait=pillCooldown
 }else{
 // Only a subsequent, valid player action advances the cooldown.
 if(f.pillWait)f.pillWait--;
 if(i===0)hit+=9*art(0)+16*relic(0);if(i===1)hit+=26*relic(4);if(i===2)hit+=38*art(6)+50*relic(3);if(f.hero===0)hit+=25*has(7)+(BirthCatalog.trait(7)?Math.floor(atk/2):0);
 hit+=BirthCatalog.combat(i,b,f.hero,atk,m.notes);
 if(i===2)hit+=m.ult;
 if(m.critical)hit=Math.floor(hit*1.5);
 apply({hp:4*has(38)*(i===0)+9*art(1)*(i===1)+7*(s.path===5)+10*(s.path===4&&i===1)});
 }
 b.qi=Math.min(5,b.qi+[1+Number(BirthCatalog.origin(41)&&hpBefore*2<s.max),2+has(42)+Number(BirthCatalog.trait(8)),-ult(),0,bonus,1][i]+m.qi);
 if(!factor&&i===4)CombatEffects.block(m,techniques[s.path][0]);
 if(m.aura===0)apply({hp:Math.ceil(s.max*.2)});
 if(m.aura===1){hit+=atk;apply({hp:Math.floor(atk/2)})}
 if(m.aura===2)hit+=Math.floor(atk*1.5);
 if(m.aura===3)factor=CombatEffects.block(m,'Thanh giới');
 if(m.aura===4){hit+=atk;factor=CombatEffects.block(m,'Đảo thời');apply({hp:Math.ceil(s.max*.15)})}
 ;[hit,factor]=Dao.combat(b,i,m,hit,factor);
 ;[hit,factor]=ManualForms.resolve(b,i,hpBefore,m,hit,factor);
 ;[hit,factor]=SecretArts.applyMove(b,i,atk,m,hit,factor,visual,qiBefore,hpBefore);
 ;[hit,factor]=Gear.weaponRound(b,i,m,hit,factor,visual);
 ;[hit,factor]=RealmGear.strike(b,i,atk,m,hit,factor);
 ;[hit,factor]=GemArts.applyMove(b,i,atk,m,hit,factor,hpBefore,qiBefore);
 if(visual&&m.aura>=0)visual.aura=s.pack.worn[6];
 hit+=Chronicle.attack(f.hero,i,m.notes);
 if(s.level>=3&&f.hero%4===3){hit+=10*s.level;m.notes.push('Lôi Kiếm +'+10*s.level)}
 const art26=Arts26.modify(b,i,atk);
 ;[hit,factor]=RareCombat.modify(b,i,atk,hpBefore,m,hit,factor,qiBefore,art26);
 ;[hit,factor]=ArtDeck.assist(b,i,atk,hpBefore,m,hit,factor,qiBefore,art26);
 ;[hit,factor]=StarSkills.applyMove(b,i,m,hit,factor,hpBefore,qiBefore);
 if(visual&&m.star!==undefined)visual.star=m.star;
 if(visual&&m.support)visual.support=m.support;
 if(visual&&m.fuel){visual.fuel=m.fuel;visual.refund=m.refund}
 factor=SkyPowers.technique(b,i,m,factor);
 factor=DaoAssault.prepare(b,i,qiBefore,m,factor);
 DuelTactics.answer(b,i,m.notes);
 const fire=m.assists.filter(a=>a.w.element===0);
 const mainPower=HeartAlly.power(b,hit+art26.hit,m.notes)+(i!==3?SkyBonds.assist(b,m.notes):0);
 const power=mainPower+fire.reduce((n,a)=>n+a.w.power,0);
 hit=DaoAssault.power(b,i,m,hpBefore,qiBefore,Math.floor(power*Spirit26.power()));
 if(i!==3)hit=DuelTactics.attack(b,hit,m.notes);
 hit=SkyTrials.attack(b,i,hit,m.notes);
 if(!hit)m.ward=null;
 if(gearSealed(b))m.ward=null;
 if(m.ward)hit=Math.floor(hit*.8);
 if(!art26.shield)CombatEffects.block(m,art26.note.split(' · ')[0]);
 factor*=art26.shield;if(art26.note)m.notes.push(art26.note);
 if(!f.hero&&i!==3&&s.chapters?.[275]?.won){
   const move=CombatEffects.scripture(s.chapters[275],b,m);
   if(move){hit+=move.hit;factor*=1-move.guard/100}
 }
 factor=Inferno.answer(b,i,factor,m.notes);
 if(i===1&&Inferno.charged(b))CombatEffects.block(m,SealLaw.state(b,0).reflect?'Đỡ Thiên phạt':'Phản Thiên phạt');
 CombatEffects.arm(f,m,i,factor*(i===1?.2:1));
 // Resolve mitigation once, then attribute actual damage in attack order, including overkill.
 hit=GatePaths.strike(b,i,hit,f,m);
 const reduced=Clash.intercept(f,Clash.damage(hit,s.level-f.level),m,gearSealed(b)||DaoPassives.active(9)&&f.hero%2===0);
 const total=DuelTactics.block(b,b.tag==='skyRival'?RivalArts.guard(b,reduced,i,m):SkyCombat.defend(b,reduced,m.notes),m.notes);
 let remaining=total,weight=power;
 for(const a of [...fire].reverse()){
   const part=Math.floor(remaining*a.w.power/weight);
   remaining-=part;weight-=a.w.power;
   a.hit=part
 }
 hit=DaoAssault.bonus(b,i,m,remaining);
 hit=StarSkills.follow(b,i,m,hit);
 hit=Inferno.counter(b,i,hit,m.notes);
 hit=CombatEffects.ultimate(b,i,atk,hit,m);
 if(i!==3&&hit){
   seals.push(...(m.seals||[]));
   if(b.burn37){
     b.burn37--;hit+=8;m.notes.push('Cháy +8')
   }
   if(hit<b.hp&&Dao.active().includes(18)&&Math.random()<.5){
     b.burn37=2;
     if(!seals.includes(18))seals.push(18);
     m.notes.push('Xích Diệm Trảm gây Cháy · 2 đòn')
   }
   hit=SkyPowers.strike(b,m,hit,b.hp);
 }
 // The combat log shows post-mitigation power. Only real HP loss feeds healing.
 if(i!==3)hit=RivalStars.defend(b,RealmLaws.duel(b,hit,true,m.notes),m.notes);
 const lawHit=i===3?0:LawMandate.forecast(b,0);
 const enemyBefore=b.hp;
 hit=BattleChoices.deal(b,hit,m.notes,i,visual);
 const mainLoss=enemyBefore-b.hp;
 for(const a of fire)a.hit=b.hp?BattleChoices.deal(b,a.hit,m.notes,7):0;
 DaoAssault.landed(b,i,m,mainLoss);
 DaoAssault.combo(b,Number(i!==3&&hit>0)+fire.filter(a=>a.hit>0).length);
 CombatEffects.drain(i,m,enemyBefore-b.hp);
 const pet=s.pack.worn[5],chance=Clash.petChance(pet,i);
 if(b.hp&&chance&&Math.random()*100<chance){
   const follow=Companions.strike(pet,b,atk),care=PetCare.strike(pet,atk);
   const priorPet=b.hp;
   BattleChoices.deal(b,Clash.damage(follow.damage+care.damage,s.level-f.level),m.notes,8);
   const extra=priorPet-b.hp;
   if(extra)DaoAssault.combo(b,1);
   const recovery=RealmGear.petHeal(pet);
   m.petHeal=Math.min(s.max-s.hp,SealLaw.heal(b,0,care.heal+recovery));
   s.hp+=m.petHeal;
   m.pet=Gear.items[pet][0]+follow.technique+(care.name?' · '+care.name:'')+(recovery?' · Linh khế':'')+' gây '+extra+' máu'+(m.petHeal?', hồi '+m.petHeal+' sinh lực':'')
 }
 const broken=resolvingWard&&HeavenWard.answer(b,i,m.notes);
 LawMandate.apply(b,0,lawHit,m.notes);
 LawMandate.saveLife(b,1,m.notes);
 if(!broken&&b.tag==='skyRival'&&!LawMandate.blocked(b,1))RivalArts.survive(b,m.notes);
 RivalStars.afterHero(b,m.notes);
 Auto.record(b,i,m,hit,s.hp-hpBefore);
  if(!b.hp)finishVictory(b)
}
function finishVictory(b){
 if(Tribulation.settle(b,true))return;
 if(b.tag==='skyRival'){SkyContest.finish(b,true);return}
 if(b.tag==='exercise'){Life.exercised(true);return}
 if(b.tag==='realmKeeper'){HiddenRealms.finishBattle(b,true);return}
 if(b.tag==='promise30'){Life.rematchEnd(true);return}
 s.won++;s.battle=null;
 if(b.tag==='heartQuest'){HeartChat.victory(b,Fate.name(s.fate.active));return}
 if(b.tag==='road24'){
   if(b.guard32){
     log('Thắng '+b.name,'Ngươi đánh bật lưỡi đao, trao túi tiền cho chủ cũ rồi lách khỏi đám đông khi người ấy còn đang cúi đầu cảm tạ. · '+apply({xp:24}));return
   }
   Life.year('Thắng '+b.name,'Đường đã thông. Ngươi nhặt lại hành trang, băng vết xước trên tay rồi quay lại tìm những người bị kẹt phía sau. Đoàn người qua khỏi chỗ hiểm khi nắng vừa lên.',{xp:42+24*has(11),coin:30+32*has(40),hp:30*has(33)},Calendar22.cost.wander);return
 }
 if(wMode()){wVictory(b);return}if(seaMode()){victory(b);return}let e=b.boss?{xp:80,hp:30}:{...roam(),xp:roam().xp+42+24*has(11)+24*(s.land===3),coin:roam().coin+30,hp:30*has(33)};
 if(Free.active()&&s.job===3){e.herb=2;e.ore=2}
 e.coin=(e.coin||0)+32*has(40);year('Thắng '+b.name,b.boss?'Hai cánh cổng đồng hé dần. Qua khe cửa, một vệt sáng dài trườn tới chân ngươi.':'Ngươi thu lấy linh khí còn sót lại.',e,0,b.boss?12:Calendar22.cost.wander);return;
}

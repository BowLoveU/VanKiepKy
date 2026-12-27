'use strict';
const Auto=(()=>{
 const limits=[0,10,20,30,40,50,60,70,80,90];
 const speeds=[1,2,3],styles=['Cân bằng','Áp đảo','Thận trọng'];
 const races=['Nhân','Quỷ','Yêu','Tiên'],skills=['Đồng tâm','Đoạt hồn','Cuồng vũ','Thanh giới','Đảo thời'];
 const tactics=[
  'Để dành bí chiêu khi cần hồi máu, chặn đòn mạnh hoặc kết liễu đối thủ.',
  'Ưu tiên sát thương. Dùng bí chiêu sớm, tung tuyệt kỹ ngay khi đủ khí.',
  'Thủ thế trước đòn mạnh và dùng bùa hộ mệnh khi nguy cấp. Vẫn tung tuyệt kỹ khi đủ khí.'
 ];
 const pace=1500;
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 let timerId,held=false,pendingStrike=null;
 function valid(r){
  const a=r.auto,b=r.battle,v=r.victory18;
  if((r.envy!==undefined&&!sane(r.envy,101))||(r.envyWarned!==undefined&&typeof r.envyWarned!=='boolean'))return false;
  for(const fight of [b,v?.b])if(fight?.firstLowHpTurn!==undefined&&(!sane(fight.firstLowHpTurn,fight.turn+1)||!fight.firstLowHpTurn))return false;
  if(!Clash.valid(b)||!Clash.valid(v?.b))return false;
  if(!Arts26.valid(b,r.level)||!Arts26.valid(v?.b,r.level))return false;
  if(v!=null&&(b||!v.b||(v.lost===true?(!sane(v.b.hp,v.b.max+1)||!v.b.hp):v.b.hp!==0)||!sane(v.b.turn,100000)||!sane(v.b.max,100000)||!v.b.max||!sane(v.b.qi,6)||typeof v.b.name!=='string'||!Array.isArray(v.b.rounds)||v.b.rounds.length>300||!v.b.rounds.every(x=>typeof x==='string'&&x.length<=800)||typeof v.reward!=='string'||typeof v.details!=='string'||typeof v.trait!=='string'))return false;
  return (!a||speeds.includes(a.speed)&&(a.arts===undefined||sane(a.arts,Arts26.modes.length))&&limits.includes(a.pill)&&(a.remedy===undefined||Stock.remedies.includes(a.remedy))&&[0,1,2].includes(a.style))
    && (!b||(b.paused===undefined||typeof b.paused==='boolean')&&(!b.rounds||Array.isArray(b.rounds)&&b.rounds.length<=300&&b.rounds.every(x=>typeof x==='string'&&x.length<=800)));
 }
 function config(){
  if(!s.auto||!valid({auto:s.auto}))s.auto={speed:1,pill:50,style:0};
  return s.auto
 }
 function resonance(b){
  const id=Gear.aura();return id>=0&&Gear.compatible(id)&&Clash.state(b).hero%3===2?id:-1
 }
 const dodgeRate=step=>Math.min(.24,step/150);
 const critRate=luck=>Math.min(.35,luck/115);
 function insight(){
  const b=s.battle||s.victory18.b,v=Stats.values(),g=Gear.bonus(),t=techniques[s.path];
  const note=(wMode()||seaMode())&&t
   ?'<b>'+esc(t[0])+' · '+(b.used?'Đã dùng':'Sẵn sàng')+'</b><p>'+esc(t[1])+'</p>'
   :'<b>'+esc(paths[s.path][2])+' · '+ult()+' khí</b><p>'+esc(paths[s.path][1])+'</p>';
  return '<section class="autoInsight"><div><span>'+Glossary.mark('dodge','Né đòn')+'<b>'+Math.round(100*dodgeRate(v[1]))+'%</b></span><span>'+Glossary.mark('crit','Bạo kích')+'<b>'+Math.round(100*critRate(v[4]))+'%</b></span><span>'+Glossary.mark('armor','Giáp cơ bản')+'<b>'+(Math.floor(g.defense+v[2]/8)+BirthCatalog.armor()+3*(s.path===2)+6*art(7)+8*relic(2))+'</b></span></div>'+note+(s.level>=3?'<p>Lôi Kiếm · +'+s.level*10+' sát thương sau '+(4-Clash.state(b).hero%4)+' lần ra tay</p>':'')+(b.poison?'<p>Địch trúng độc · Còn '+b.poison+' lượt</p>':'')+'</section>'
 }
 function modifiers(b,i){
  const [body,step,base,mind,luck,sense]=Stats.values(),g=Gear.bonus(),aura=resonance(b);
  return {
   aura,notes:[],attack:Math.floor(g.attack+body/4),defense:Math.floor(g.defense+base/8),
   heal:Math.floor(g.heal),qi:aura===0?2:aura===3?1:0,

   critical:i!==3&&Math.random()<critRate(luck),
   ult:Math.floor(.9*mind),spell:Math.floor(.85*sense)
  }
 }
 function name(i){
  return ['Xuất chiêu','Thủ thế',paths[s.path][2],'Uống '+battleDose().name,techniques[s.path]?.[0]||'Bí chiêu','Bùa hộ mệnh'][i]
 }
 function record(b,i,m,hit,gain){
   const lines=[m.sonMove||name(i),...(m.notes||[])];
   if(m.aura>=0)lines.push('Hào quang '+skills[m.aura]);
   if(hit)lines.push((m.critical?'Bạo kích ':'Gây ')+hit+' sát thương');
   const ownHeal=gain-(m.petHeal||0)-m.assists.reduce((n,a)=>n+a.heal,0);
   if(ownHeal>0)lines.push('Hồi '+ownHeal);
   for(const {w,hit,heal} of m.assists){
     if(w.element===0&&!hit)continue;
     const label=(w.slot===7?'Pháp bảo ':'Pháp khí ')+w.title;
     lines.push(label+(w.element===0?' gây '+hit+' máu':w.element===1?' giảm 60% sát thương đòn tới':' hồi '+heal+' máu'))
   }
   if(m.ward)lines.push((m.ward.slot===7?'Pháp bảo địch ':'Pháp khí địch ')+m.ward.foe+' giảm 20% sát thương đòn này');
   if(m.pet)lines.push('Linh thú '+m.pet);
   Clash.record(b,true,lines)
 }
 function choose(b){
  if(b.sonArt?.next)return 0;
  const a=config(),i=s.path;
  if(a.pill&&s.hp*100<s.max*a.pill&&!pillLock(b))return 3;
  const canSpecial=(wMode()||seaMode())&&!b.used;
  const danger=resonance(b)===3?0:intent(),critical=danger>=s.hp;
  const heavy=danger>=b.power*(a.style===2?1.2:1.65);
  const reactive=[2,3,6,9].includes(i);
  if(canSpecial&&(a.style===1||reactive&&(heavy||critical)||i===4&&b.qi<2||i===8))return 4;
  if(b.qi>=ult())return 2;
  if(canSpecial){
   if(i===0&&b.hp<=b.max*.55)return 4;
   if([1,5,7].includes(i)&&s.hp<=s.max*.75)return 4;
   if(Clash.state(b).hero>=3)return 4;
  }
  if(a.style!==1&&(critical||heavy)){
   if(wMode()&&s.w.plus>0&&(critical||a.style===2))return 5;
   return 1
  }
  return 0
 }
 function artBar(b){
  const n=Arts26.waiting(b),turns=Arts26.remaining(b),left=Arts26.left(b,s.level);
  const label=n?'Đòn kế · '+Arts26.detail(n,s.path).name:'Thần thông'+(config().arts?' tự động':'')+' · '+left+'/'+Arts26.limit(s.level);
  return '<div class="artBar26">'+(turns?'<span>Linh giới · '+turns+' lượt địch</span>':'')+
   btn('arts26',label,'','artOpen26'+(n?' armed26':''),!left)+'</div>'
 }
 function artMenu(b){
  const left=Arts26.left(b,s.level),next=Arts26.waiting(b);
  modal='arts26';
  const options=Array.from({length:s.level},(_,j)=>{
   const n=j+1,used=b.art26?.spent.includes(n),on=next===n,a=Arts26.detail(n,s.path);
   const status=used?'Đã dùng':on?'Hủy chọn':n===3?paths[s.path][0]:Birth.realm(s.path,n);
   return '<button data-do="art26:'+n+'" aria-pressed="'+on+'" '+(used||!left?'disabled':'')+'>'+TechniqueArt.art(n,s.path)+'<span><b>'+a.name+'</b><small>'+status+'</small></span><span>'+a.text+'</span></button>'
  }).join('');
  dlg.innerHTML='<div class="spread modalHead"><h2>Thần thông · Còn '+left+' lần</h2>'+ib('close','close','Đóng')+'</div>'+
   '<p class="artHint26">Chọn một chiêu cho đòn đánh kế tiếp. Uống đan vẫn giữ chiêu. Mỗi chiêu chỉ dùng một lần trong trận.</p>'+
   '<div class="artMenu26">'+options+'</div>';
  dlg.showModal();dlg.scrollTop=0
 }
 function moments(b){
   const rounds=b.rounds||[];
   let pill,heavy,peak=0;
   rounds.forEach((note,index)=>{
     const n=b.turn-index;
     if(!pill&&note.startsWith('Ngươi · Uống '))pill=n;
     for(const part of turnParts(note)){
       const damage=damageText.exec(part)?.[2]||petText.exec(part)?.[2]||/^Pháp (?:bảo|khí) .+ gây (\d+) máu$/.exec(part)?.[1];
       if(Number(damage)>peak){peak=Number(damage);heavy=n}
     }
   });
   const links=[[b.firstLowHpTurn,'Máu dưới 25%'],[pill,'Đan cuối'],[heavy,'Đòn mạnh nhất · '+peak+' máu']]
     .filter(([n])=>n>b.turn-rounds.length&&n<=b.turn)
     .map(([n,t])=>'<option value="'+n+'">'+t+' · Lượt '+n+'</option>').join('');
   return links?'<select class="battleMarks" aria-label="Xem lại mốc giao đấu"><option value="">Xem lại mốc giao đấu</option>'+links+'</select>':''
 }
 function jump(n){
   const list=app.querySelector('.duelNotes');
   if(!list||!s.victory18||!sane(n,100000))return;
   const target=list.querySelector('[data-turn="'+n+'"]');
   if(!target)return;
   list.querySelectorAll('.markedTurn').forEach(el=>el.classList.remove('markedTurn'));
   list.querySelectorAll('[data-turn="'+n+'"]').forEach(el=>el.classList.add('markedTurn'));
   const prior=list.querySelector('[data-turn="'+(n-1)+'"]');
   const offset=prior?Math.min(target.getBoundingClientRect().top-prior.getBoundingClientRect().top,Math.max(0,list.clientHeight-target.offsetHeight)):0;
   list.scrollTop+=target.getBoundingClientRect().top-list.getBoundingClientRect().top-offset-2;
   target.tabIndex=-1;target.focus({preventScroll:true})
 }
 app.addEventListener('change',event=>{
   const menu=event.target;
   if(!menu.matches('.battleMarks')||!menu.value)return;
   const n=Number(menu.value);menu.selectedIndex=0;jump(n)
 });
 function go(id,i){
  if(mode==='play'&&s&&SonMon.fight(id,i))return true;
  if(id==='battleDetail28'){
   const b=s.battle;
   if(!b||dlg.open)return true;
   modal=id;
   dlg.innerHTML='<div class="spread modalHead"><h2>Thế trận</h2>'+ib('close','close','Đóng')+'</div>'+
    '<div class="readout28">'+Clash.banner(b)+insight()+
    '<p>'+esc(document.querySelector('.score28 .trait18').textContent)+'</p><p><b>'+esc(b.name)+'</b> · '+
    esc(Gear.forecast(b).replace(/^Địch · /,'')+Clash.arsenal(b))+'</p></div>';
   dlg.showModal();dlg.scrollTop=0;return true
  }
  if(id==='arts26'||id==='art26'){
   if(mode!=='play'||!alive()||!s.battle||!s.level)return true;
   if(id==='arts26'){
    if(!dlg.open)artMenu(s.battle);
   }else if((!dlg.open||modal==='arts26')&&Arts26.select(s.battle,i)){
    if(dlg.open)dlg.close();
    save();render()
   }
   return true
  }
  if(id==='stepFight'){
   if(s.battle?.paused&&alive()&&!dlg.open&&!finishSequence())Desk.go('hit',Clash.ours(s.battle)?choose(s.battle):0);
   return true
  }
  if(id==='pauseFight'&&s.battle?.paused&&finishSequence())return true;
  if(!['speed','pauseFight','pillLimit','remedy','battleStyle','autoArts'].includes(id)||!s||mode!=='play')return false;
  const a=config();
  if(id==='speed'&&speeds.includes(i))a.speed=i;
  if(id==='pauseFight'&&s.battle)s.battle.paused=!s.battle.paused;
  if(id==='pillLimit'&&limits.includes(i))a.pill=i;
  if(id==='remedy'&&Stock.remedies.includes(i)&&dlg.open&&modal==='battleSettings')a.remedy=i;
  if(id==='autoArts'&&sane(i,Arts26.modes.length)&&dlg.open&&modal==='battleSettings')a.arts=i;
  if(id==='battleStyle'&&[0,1,2].includes(i))a.style=i;
  save();render();
  if(dlg.open&&modal==='battleSettings')Life.settings();
  return true;
 }
 // strike() settles a turn once. Playback only changes the current view.
 let sequence=null;
 function finishSequence(){
   if(!sequence)return false;
   const {stage,rows,restore,timeout}=sequence;
   sequence=null;clearTimeout(timeout);
   if(!stage.isConnected)return false;
   for(const row of rows)row.classList.remove('pending38','enter38');
   stage.querySelectorAll('.a28-acts').forEach(el=>el.classList.remove('a28-acts'));
   stage.classList.remove('a28-hit','a28-miss');
   delete stage.dataset.actor;delete stage.dataset.kind;delete stage.dataset.defense;
   stage.querySelectorAll('[data-seal],.a28-critical,.a28-lineage,.a28-bookFx,.cast39,.fxStrike,.fxSeals').forEach(el=>el.remove());
   restore();
   return true
 }
 function replay(move,stage){
   const box=stage.closest('.duelBox'),log=box.querySelector('.duelNotes');
   const rows=[...log.querySelectorAll('[data-turn="'+move.b.turn+'"]')];
   if(!rows.length){if(move.defeated||s.victory18)render();return 0}
   const reduced=reducedMotion.matches;
   const speed=config().speed,ms=rows.length===1?Math.min(990,pace/speed):Math.max(270,720/speed);
   const ending=move.defeated||box.classList.contains('finishing28');
   const meters=[...box.querySelectorAll('.duelSide .meter')];
   const final=[[move.defeated?0:s.hp,s.max],[move.b.hp,move.b.max]];
   function showHealth(index){
     const hp=final.map(pair=>pair[0]);
     for(const row of rows.slice(index+1)){
       const {actor,kind,value}=row.dataset,side=actor.startsWith('enemy')?1:0;
       if(kind==='attack')hp[1-side]+=Number(value);
       if(kind==='heal')hp[side]-=Number(value)
     }
     meters.forEach((meter,i)=>{
       const max=final[i][1],n=Math.max(0,Math.min(hp[i],max));
       meter.querySelector('.spread>span').textContent=n+' / '+max;
       meter.querySelector('.bar>div').style.width=100*n/max+'%'
     })
   }
   const follow=log.scrollHeight-log.clientHeight-log.scrollTop<20;
   const scroll=()=>{if(follow)log.scrollTop=log.scrollHeight};
   function restore(){
     if(ending){render();return}
     showHealth(rows.length);scroll();
   }
   function show(i){
     const row=rows[i],{actor,kind}=row.dataset;
     row.classList.remove('pending38');
     if(!reduced)row.classList.add('enter38');
     if(rows.length>1||move.defeated)showHealth(i);
     scroll();
     if(!i){
       if(move.defense)stage.dataset.defense=move.defense;
       if(!move.pill)Arena28.play(move.actor,ms,move.hit,move.critical,'attack',move.visual);
       if(move.lineage&&!reduced)Arena28.lineage(stage,move.lineage,move.visual.book);
       if(move.seals.length)Arena28.runes(move.seals,ms)
     }else{
       delete stage.dataset.defense;
       const branch=actor==='pet'&&move.actor==='player'?PetCare.read(s.pack.worn[5]).branch:'';
       Arena28.play(actor,ms,kind==='attack',null,kind,{branch})
     }
     if(reduced||rows.length===1&&!ending){sequence=null;return}
     const timeout=setTimeout(()=>{
       sequence=null;
       if(!stage.isConnected)return;
       if(i+1<rows.length)show(i+1);
       else if(ending)restore()
     },ms);
     sequence={stage,rows,restore,timeout,until:performance.now()+ms*(rows.length-i)}
   }
   if(!reduced)rows.slice(1).forEach(row=>row.classList.add('pending38'));
   if(reduced&&rows.length>1){restore();return 0}
   show(0);
   return reduced?0:ms*rows.length
 }
 function tick(){
  Soundscape.sync();
  clearTimeout(timerId);
  // Closing a previous dialog can dispatch after the next turn has already rendered.
  if(pendingStrike||!sequence?.stage.isConnected||document.hidden)finishSequence();
  const move=pendingStrike;
  pendingStrike=null;
  let duration=sequence?sequence.until-performance.now():0;
  if(move&&mode==='play'&&(s.battle===move.b||s.victory18?.b===move.b)){
   const stage=document.querySelector('.arena28');
   if(stage)duration=replay(move,stage)
  }
  if(typeof mode==='undefined'||mode!=='play'||FirstSteps.holding()||!alive()||!s.battle||s.battle.paused||document.hidden||dlg.open||el('termCard').open)return;
  const run=s,b=s.battle;
  const loop=()=>{
   if(mode!=='play'||FirstSteps.holding()||run!==s||s.battle!==b||!alive()||b.paused||document.hidden||dlg.open||el('termCard').open)return;
   if(held||sequence){timerId=setTimeout(loop,100);return}
   const mobile=document.querySelector('.deskBody'),sheet=document.querySelector('.paper');
   const y=mobile?.scrollTop||0,y2=sheet?.scrollTop||0;
   Desk.go('hit',Clash.ours(b)?choose(b):0);
   if(s.battle===b){
    const strip=document.querySelector('.deskBody'),paper=document.querySelector('.paper');
    if(strip)strip.scrollTop=y;
    if(paper)paper.scrollTop=y2;
   }
  };
  const delay=Math.max(duration,(b.turn?pace:Math.max(pace,1700))/config().speed);
  document.querySelector('.duelBox')?.style.setProperty('--duelPace',delay+'ms');
  timerId=setTimeout(loop,delay)
 }
 document.addEventListener('visibilitychange',tick);
 reducedMotion.addEventListener?.('change',e=>{
   if(e.matches){
     finishSequence();
     document.querySelectorAll('.arena28 :is(.a28-lineage,.a28-bookFx,.cast39,.fxStrike,.fxSeals)').forEach(n=>n.remove())
   }
 });
 document.getElementById('dlg')?.addEventListener('close',tick);
 document.addEventListener('pointerdown',e=>{held=!!e.target.closest?.('.duelBox button,.hud button,.dock button')},true);
 for(const e of ['pointerup','pointercancel','blur'])window.addEventListener(e,()=>held=false,true);
 const option=(id,t,sel)=>`<button data-do="${id}" aria-pressed="${sel}" class="autoOption${sel?' autoSelected':''}">${t}</button>`;
 const speedBar=a=>`<div class="autoSet" aria-label="Tốc độ trận đấu">${speeds.map(n=>option('speed:'+n,'×'+n,n===a.speed)).join('')}</div>`;
 function settings(){
  const a=config(),dose=battleDose();
  return `<section class="autoConfig">
   <div class="autoField"><b>Tốc độ mặc định</b>${speedBar(a)}</div>
   <div class="autoField"><b>${icon('pill')} Đan dùng trong trận</b><span>${dose.count?'Còn '+dose.count+' viên':'Đã hết đan'}</span></div>
  <div class="autoSet doseChoices">${Stock.remedies.map(id=>{
    const item=Stock.medicine(id);
    return option('remedy:'+id,(id?item.name:'Linh đan')+'<small>'+(id?item.percent+'% máu tối đa':'+'+item.amount+' máu')+' · ×'+item.count+'</small>',id===(a.remedy??0))
  }).join('')}</div>
  <div class="autoField"><b>Tự uống khi máu dưới</b></div>
   <div class="autoSet autoLimits">${limits.map(n=>option('pillLimit:'+n,n?n+'%':'Tắt',n===a.pill)).join('')}</div>
   <p>${a.pill&&!dose.count?'Đã hết '+dose.name+'. Chọn loại khác để tự uống trong trận.':a.pill?'Khi sinh lực dưới <b>'+a.pill+'%</b>, nhân vật dùng một lượt để uống '+dose.name+' và hồi tối đa '+dose.amount+' máu. Hết loại này sẽ ngừng uống.':'Nhân vật sẽ giữ toàn bộ đan trong túi suốt trận đấu.'} Sau khi uống, phải chờ ${pillCooldown} lượt của nhân vật mới được uống tiếp.</p>
   <div class="autoField"><b>Tự dùng thần thông</b><span>${s.level?Arts26.limit(s.level)+' lần mỗi trận':'Mở từ bậc 2'}</span></div>
   <div class="autoSet">${Arts26.modes.map((n,i)=>option('autoArts:'+i,n,i===(a.arts??0))).join('')}</div>
   <p>${a.arts===2?'Ưu tiên phòng thủ khi địch sắp đánh mạnh hoặc ngươi còn nửa máu. Giữ Truy mệnh đến khi địch còn tối đa nửa máu.':a.arts===1?'Tung ngay ở các đòn đầu. Ưu tiên Cửu thiên, '+Arts26.detail(3,s.path).name+', Truy mệnh, Linh giới, Hộ thân rồi Tụ khí.':'Tự chọn thần thông cho đòn kế tiếp trong trận.'} Chiêu chọn tay luôn được ưu tiên. Uống đan không tốn lượt thần thông.</p>
   <div class="autoField"><b>Chiến thuật</b></div>
   <div class="autoSet">${styles.map((n,i)=>option('battleStyle:'+i,n,i===a.style)).join('')}</div>
   <p>${tactics[a.style]}</p>
   <div class="autoTip">Thay đổi được lưu ngay cho kiếp này.${s.battle?' Trận đấu dừng khi mở bảng này.':''}</div>
  </section>`
 }
 // Capture the settled fight without putting a live enemy back into the turn loop.
 function resolve(i){
   const b=s.battle;if(!b)return;
   const trait=Gear.forecast(b),first=s.log[0],points=meta.points;
   const ours=Clash.ours(b),turn=b.turn;
   pendingStrike=null;
   const seals=[],visual={};strike(i,seals,visual);
   if(b.turn===turn)return;
   if(s.battle!==b)Soundscape.settle(b);
   const parts=turnParts(b.note),hit=parts.some(part=>damageText.test(part)),pet=parts.some(part=>petText.test(part));
   Soundscape.effect(ours&&i===3&&!hit?'pill':!hit&&!pet?'miss':b.note.includes('Bạo kích')?'crit':ours?'player':'enemy');
   const defense=ours?'':parts.includes('Ngươi né đòn')?'dodge':
      parts.some(t=>/^(Khiên chặn |Ngươi đỡ trọn đòn|Bị vô hiệu hóa)/.test(t))?'guard':'';
   const critical=ours&&parts.find(t=>t.startsWith('Bạo kích ')&&damageText.test(t));
   pendingStrike={b,seals,visual,lineage:visual.lineage,actor:ours?'player':'enemy',hit,pill:ours&&i===3&&!hit,defense,
      critical:critical?damageText.exec(critical)[2]:null}
   if(s.battle)return;
   const lost=b.hp>0;
   pendingStrike.defeated=lost;
   const entries=s.log.slice(0,s.log.indexOf(first)<0?10:s.log.indexOf(first)).reverse();
   const changes=entries.slice(1).flatMap(e=>[e.title,...e.body.split(/ • | · /)]);
   const earned=changes.filter(x=>/([+-]\d+|^Pháp bảo|^Nhận |^Thu phục |^Đủ sức|chiến lợi phẩm|^Vượt tầng|^Địa mạch)/i.test(x));
   if(meta.points>points)earned.push('Mảnh ký ức +'+(meta.points-points));
   const details=changes.filter(x=>!earned.includes(x)&&x&&!x.startsWith('Thắng ')).join(' · ');
   s.victory18={b,trait,lost,reward:earned.join('  ·  ')||(lost?'Bại trận':'Đã hoàn tất thử thách'),details};
   s.outcome16=null;s.excursion=null
 }
 const damageText=/^(Gây|Bạo kích) (\d+) sát thương$/;
 // Saved rounds use the same separator between effects and before a companion's skill.
 const turnParts=note=>note.split(/ · (?!(?:Liệt Nha|Hộ Tâm) gây \d+ máu)/);
 const petText=/^Linh thú (.+) gây (\d+) máu(?:, hồi (\d+) sinh lực)?$/;
 function effectText(part){
   const heal=/^(Ngươi hồi|Hồi|Tự hồi|Công pháp .+ hồi) (\d+)$/.exec(part);
   if(heal){
     const subject=heal[1]==='Hồi'?'hồi phục':heal[1]==='Tự hồi'?'tự hồi':heal[1];
     return '<strong class="'+(heal[1]==='Tự hồi'?'foeHeal28':'heal28')+'">'+esc(subject)+' '+heal[2]+' máu</strong>'
   }
   if(/Đông kết|đóng băng|vô hiệu hóa|đỡ trọn đòn|né đòn|Trúc chấn|Chấn lôi|chặn đòn kế/i.test(part)){
     const label=part==='Đông kết'?'Đông kết đóng băng đối thủ':/^(Trúc chấn|Chấn lôi)$/.test(part)?part+' làm choáng đối thủ':part;
     return '<strong class="ward28">'+esc(label)+'</strong>'
   }
   if(/^(Sương độc|Độc \+)/.test(part))return '<strong class="poison28">'+esc(part)+'</strong>';
   if(/^(Công pháp|Pháp bảo|Pháp khí|Hào quang) /.test(part))return '<strong class="art28">'+esc(part)+'</strong>';
   return esc(part)
 }
 function roundLine(r,n,b){
  const parts=turnParts(r),actor=parts.shift();
  const mine=actor==='Ngươi',enemy=actor==='Địch';
  const side=mine?'mine22':enemy?'foe22':'';
  const who=mine?s.name:enemy?b.name:actor;
  if(enemy&&parts[0]==='Xuất chiêu'&&/sói|dạ lang/i.test(b.name))parts[0]='Cắn';
  const row=(cls,text,actor,kind='attack',amount=0)=>'<div class="'+cls+'" data-turn="'+n+'" data-actor="'+actor+'" data-kind="'+kind+'" data-value="'+amount+'"><b>Lượt '+n+'</b><span>'+text+'</span></div>';
  const action=parts.shift()||'';
  const verb=action.startsWith('Uống ')?'uống '+esc(action.slice(5)):['Xuất chiêu','Thủ thế','Cắn'].includes(action)?action.toLowerCase():action?'dùng '+esc(action):'';
  let main=esc(who)+' '+verb,extras='';
  const details=[];
  for(const part of parts){
    const damage=damageText.exec(part),assist=petText.exec(part);
    if(damage){
      const crit=damage[1]==='Bạo kích';
      main+=' gây <strong class="damage28'+(crit?' critical28':'')+'">'+damage[2]+(crit?Arena28.burst:'')+' máu</strong>'
    }
    else if(assist){
      const [,name,hit,heal]=assist;
      extras+=row('mine22 pet28','Linh thú '+esc(name)+' ra đòn, gây <strong class="damage28">'+hit+' máu</strong>.','pet','attack',hit);
      if(heal)extras+=row('mine22 pet28','Hộ Tâm <strong class="heal28">hồi '+heal+' máu</strong> cho '+esc(s.name)+'.','pet','heal',heal)
    }
    else if(/^Linh thú Bạch Lộc dùng Lộc tức hồi \d+ máu$/.test(part)){
      const amount=Number(part.match(/\d+/)[0]);
      extras+=row('mine22 pet28','Linh thú Bạch Lộc dùng Lộc tức, <strong class="heal28">hồi '+amount+' máu</strong>.','pet','heal',amount)
    }
    else if(/^Pháp (bảo|khí) /.test(part)&&/ (gây |hồi |giảm |Tự hồi )/.test(part)){
      const foe=/^Pháp (bảo|khí) địch | của địch /.test(part),bao=part.startsWith('Pháp bảo');
      const unit=foe?(bao?'enemyBao':'enemyKhi'):(bao?'bao':'khi');
      const damage=/ gây (\d+) máu$/.exec(part),heal=/ (?:Tự hồi|hồi) (\d+)(?: máu)?$/.exec(part);
      const skill=damage?'attack':heal?'heal':'shield',amount=Number(damage?.[1]||heal?.[1]||0);
      let text=esc(part);
      if(damage)text=esc(part.slice(0,damage.index))+' gây <strong class="damage28">'+amount+' máu</strong>';
      if(heal)text=esc(part.slice(0,heal.index))+' <strong class="'+(foe?'foeHeal28':'heal28')+'">'+(amount?'hồi '+amount+' máu':'kích hoạt khi sinh lực đã đầy')+'</strong>';
      extras+=row(foe?'foe22':'mine22',text+'.',unit,skill,amount)
    }
    else if(/^Hồi \d+$/.test(part))main+=', '+effectText(part);
    else details.push(effectText(part))
  }
  return row(side,[main,...details].join('. ')+'.',mine?'player':'enemy')+extras
 }
 function arena(){
  const a=config(),v=s.victory18,b=s.battle||v.b,paused=!!b.paused,ring=Gear.aura();
  // Keep the arena at combat size and start reading the saved reward only after the last action.
  const finishing=v&&pendingStrike?.b===b&&!document.hidden&&!reducedMotion.matches;
  const legacy=!!v&&!b.flow22,flow=Clash.state(b),heroTurn=Clash.ours(b);
  if(legacy)b.turn++;
  const aura=ring<0?'':!Gear.compatible(ring)?'Hào quang '+races[ring]+' · Chỉ nhận nội tại':skills[ring]+' · '+(heroTurn&&flow.hero%3===2?'Thi triển lượt này':'Kích hoạt khi ra tay lần '+(Clash.state(b).hero+3-Clash.state(b).hero%3));
  const timing=(b.turn?pace:Math.max(pace,1700))/a.speed,turn=b.turn;
  const trait=(v?v.trait:Gear.forecast(b)).replace(/^Địch · /,'');
  const rounds=(b.rounds||[]).map((r,n)=>roundLine(r,turn-n,b)).reverse().join('');
  return `<div class="duelBox${paused?' duelPause':''}${finishing?' finishing28':''}" style="--duelPace:${timing}ms">
    <div class="field28">${Arena28.draw(b)}${v?'':btn('battleDetail28','<span>Thế trận</span>','book','detail28',false,'Thế trận')}</div>
    <section class="score28">
    <div class="duelTools">
     <h2>Giao đấu <small>· Lượt ${turn||1}</small></h2>
     ${v?'<b class="won18">'+(v.lost?'Bại trận':'Chiến thắng')+'</b>':'<button data-do="pauseFight" class="autoPause" aria-keyshortcuts="Space" title="Tạm dừng / tiếp tục (Space)">'+(paused?'Tiếp tục':'Tạm dừng')+'</button>'+(paused?btn('stepFight','Từng lượt','','autoPause'):'')+speedBar(a)+btn('battleSettings','Cài đặt','pill','autoOpen')+
     '<div class="pace18"><b>'+(turn?'Kế tiếp · ':'Mở trận · ')+(heroTurn?'Ngươi':'Địch')+'</b><div class="duelProgress"><i></i></div></div>'}
    </div>
    ${!v&&s.sonMon?.books.length?btn('smArts',b.sonArt?.next?'Đã chọn · '+esc(b.sonArt.next):'Truyền thừa · '+Spirit26.energy()+' linh tức','book','smBattle'):''}
    ${Clash.banner(b)}${HeartAlly.banner(b)}
    <div class="duelBoard">
     <div class="duelSide ${!v&&heroTurn?'turn22':''}">
      <strong>${esc(s.name)}${!v&&flow.pillWait?'<span class="pillWait" title="Lượt của địch không tính vào thời gian hồi">Đan · '+flow.pillWait+' lượt</span>':''}</strong>
      <div class="stats22">${Stage27.title()} · Thân pháp ${flow.mine}</div>
      <div class="trait18">${paths[s.path][0]} · ${styles[a.style]} · ${battleDose().count} ${battleDose().name}${a.pill?' (dùng dưới '+a.pill+'% máu)':''}${aura?' · '+esc(aura):''}</div>
      ${meter('Sinh lực',v?.lost?0:s.hp,s.max)}
      <div class="qiTrack" aria-label="${b.qi} trên 5 khí">${Array.from({length:5},(_,j)=>'<i class="'+(j<b.qi?'lit':'')+'"></i>').join('')}<span>${b.qi}/5 khí</span></div>
     </div>
     <div class="duelDivider">${icon('atk')}</div>
     <div class="duelSide other ${!v&&!heroTurn?'turn22':''}">
      <strong>${esc(b.name)}</strong>
      <div class="stats22">${Clash.title(flow)} (${flow.level+1}/7) · Thân pháp ${flow.step}</div>
      <div class="trait18">${flow.counter?'Kính Hồi Quang '+(flow.counter.ready?'· Chắn sẵn':'· Bậc '+flow.counter.tier)+' · ':''}${esc(trait)}</div>
      ${meter('Sinh lực',b.hp,b.max,'hp')}
      <div class="duelThreat">${v?v.lost?'Đối thủ thắng':'Đã bị đánh bại':'Đòn tới · '+intent()+' sát thương'}</div>
     </div>
    </div>
    <div class="duelHead26"><h3 class="diaryHead18">${icon('book')} Diễn biến</h3>${!v&&s.level?artBar(b):''}</div>
    <div class="duelNotes" tabindex="0" role="log" aria-label="Diễn biến giao đấu">
     ${rounds||'<p>'+esc(b.note)+'</p>'}
     ${v&&!finishing?moments(b)+`<details class="reward18"><summary>${icon(v.lost?'book':'crown')} ${v.lost?'Xem kết quả trận đấu':'Xem phần thưởng'}</summary>${Receipt.html({t:v.lost?'Bại trận':'Chiến thắng',body:[v.reward,v.details].filter(Boolean).join(' · ')},true)}</details>`:''}
    </div>
    ${v&&!finishing?btn('confirmFight','Xác nhận','next','primary confirmFight18'):''}
    </section>
   </div>`
 }
 return {dodgeRate,critRate,resolve,go,tick,arena,settings,modifiers,record,valid,choose,insight}
})();

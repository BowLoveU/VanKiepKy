'use strict';
const Auto=(()=>{
 const limits=[0,10,20,30,40,50,60,70,80,90];
 const speeds=[1,2,3],styles=['Cân bằng','Áp đảo','Thận trọng'];
 const races=['Nhân','Quỷ','Yêu','Tiên'],skills=['Đồng tâm','Đoạt hồn','Cuồng vũ','Thanh giới','Đảo thời'];
 const tactics=[
  'Ưu tiên phá thế. Nếu đã học Ngũ khí triều tông, tích đủ 5 khí cho lần đầu khi địch còn nhiều máu.',
  'Ưu tiên đánh mạnh. Dùng bí chiêu sớm và tung tuyệt kỹ ngay khi đủ khí. Không chờ phá thế.',
  'Ưu tiên phá thế, thủ trước đòn mạnh và dùng bùa hộ mệnh khi nguy cấp. Tích khí cho Ngũ khí triều tông.'
 ];
 const pace=1500,skipAt=30;
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 let timerId,held=false,pendingStrike=null;
 function valid(r){
  const a=r.auto,b=r.battle,v=r.victory18;
  if(a?.secretAuto!==undefined&&typeof a.secretAuto!=='boolean')return false;
  if((r.envy!==undefined&&!sane(r.envy,101))||(r.envyWarned!==undefined&&typeof r.envyWarned!=='boolean'))return false;
  for(const fight of [b,v?.b]){
   if(fight&&(!Number.isSafeInteger(fight.max)||fight.max<1||!Number.isSafeInteger(fight.hp)||fight.hp<0||fight.hp>fight.max||!Number.isSafeInteger(fight.power)||fight.power<0))return false;
   if(fight?.orderedMove!==undefined&&!sane(fight.orderedMove,6))return false;
   if(fight?.firstLowHpTurn!==undefined&&(!sane(fight.firstLowHpTurn,fight.turn+1)||!fight.firstLowHpTurn))return false
  }
  if(!BattleChoices.validMemory(r)||!BattleChoices.valid(b,r)||!BattleChoices.valid(v?.b,r)||!BattleJournal.valid(b)||!BattleJournal.valid(v?.b))return false;
  if(!Clash.valid(b)||!Clash.valid(v?.b))return false;
  if(!Arts26.valid(b,r)||!Arts26.valid(v?.b,r)||!RareCombat.valid(r)||!StarSkills.valid(r))return false;
  if(v!=null&&(b||!v.b||(v.lost===true?!v.b.hp:v.b.hp!==0)||!sane(v.b.turn,100000)||!sane(v.b.qi,6)||typeof v.b.name!=='string'||!Array.isArray(v.b.rounds)||v.b.rounds.length>300||!v.b.rounds.every(x=>typeof x==='string'&&x.length<=800)||typeof v.reward!=='string'||typeof v.details!=='string'||typeof v.trait!=='string'))return false;
  return (!a||(a.left===undefined||typeof a.left==='boolean')&&speeds.includes(a.speed)&&(a.arts===undefined||sane(a.arts,Arts26.modes.length))&&limits.includes(a.pill)&&(a.remedy===undefined||Stock.remedies.includes(a.remedy))&&[0,1,2].includes(a.style))
    && (!b||(b.paused===undefined||typeof b.paused==='boolean')&&(!b.rounds||Array.isArray(b.rounds)&&b.rounds.length<=300&&b.rounds.every(x=>typeof x==='string'&&x.length<=800)));
 }
 function config(){
  if(!s.auto||!valid({auto:s.auto}))s.auto={speed:1,pill:50,style:0};
  s.auto.arts??=2;
  s.auto.rare??=true;
  return s.auto
 }
 function resonance(b){
  const id=Gear.aura();return id>=0&&Gear.compatible(id)&&Clash.state(b).hero%3===2?id:-1
 }
 const dodgeRate=step=>Math.min(.24,step/150);
 const critRate=luck=>Math.min(.35,luck/115);
 function insight(){
  const b=s.battle||s.victory18.b,v=Stats.values(),t=techniques[s.path];
  const note=(wMode()||seaMode())&&t
   ?'<b>'+esc(t[0])+' · '+(b.used?'Đã dùng':'Sẵn sàng')+'</b><p>'+esc(t[1])+'</p>'
   :'<b>'+esc(paths[s.path][2])+' · '+ult()+' khí</b><p>'+esc(paths[s.path][1])+'</p>';
  return '<section class="autoInsight"><div><span>'+Glossary.mark('dodge','Né đòn')+'<b>'+Math.round(100*dodgeRate(v[1]))+'%</b></span><span>'+Glossary.mark('crit','Bạo kích')+'<b>'+Math.round(100*critRate(v[4]))+'%</b></span><span>'+Glossary.mark('armor','Giáp cơ bản')+'<b>'+Clash.armor()+'</b></span></div>'+note+(s.level>=3?'<p>Lôi Kiếm · +'+s.level*10+' sát thương sau '+(4-Clash.state(b).hero%4)+' lần ra tay</p>':'')+(b.poison?'<p>Địch trúng độc · Còn '+b.poison+' lượt</p>':'')+'</section>'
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
  if(b.orderedMove!==undefined&&canOrder(b,b.orderedMove))return b.orderedMove;
  if(HeavenWard.waiting(b))return b.wardAnswer;
  if(b.sonArt?.next)return 0;
  const a=config(),i=s.path;
  if(a.pill&&s.hp*100<s.max*a.pill&&!pillLock(b))return 3;
  const counter=DuelTactics.recommend(b,a.style);
  if(counter>=0)return counter;
  const canSpecial=(wMode()||seaMode())&&!b.used;
  const danger=resonance(b)===3?0:intent(),critical=danger>=s.hp;
  const heavy=danger>=b.power*(a.style===2?1.2:1.65);
  const reactive=[2,3,6,9].includes(i);
  if(canSpecial&&(a.style===1||reactive&&(heavy||critical)||i===4&&b.qi<2||i===8))return 4;
  if(b.qi>=ult()){
   if(a.style!==1&&DaoPassives.active(44)&&!b.meridian?.full&&b.qi<5&&b.hp>s.atk*2)return 1;
   return 2
  }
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
 function tacticButtons(id,items,current,label){
   return '<div class="autoSet" role="group" aria-label="'+label+'">'+items.map((text,i)=>option(id+':'+i,text,i===current)).join('')+'</div>'
 }
 function tacticsPanel(b,arts){
   const a=config();
   if(arts)return '<b>Tự dùng Thần thông</b>'+tacticButtons('quickArts',Arts26.modes,a.arts,'Tự dùng Thần thông')+
     '<p>'+['Chọn tay từng chiêu ở dưới.','Ưu tiên chiêu mạnh ngay khi sẵn sàng.','Đỡ đòn nguy hiểm, dồn sức khi địch yếu.'][a.arts]+'</p>';
   const description=['Phá thế, tích khí rồi dùng tuyệt kỹ.','Tung đòn mạnh ngay khi có thể.','Thủ trước đòn mạnh và phá thế.'][a.style];
   const turn=Clash.ours(b)?'Đòn kế · '+esc(name(choose(b))):'Chờ địch ra tay';
   return '<div class="tacticHead"><b>Tự chọn đòn</b><span>'+turn+'</span></div>'+
     tacticButtons('quickStyle',styles,a.style,'Chiến thuật')+'<p>'+description+'</p>'+
     btn('resumeAuto',b.paused?'Tiếp tục tự đánh':'Để nhân vật tự đánh','next','resumeAuto')
 }
 function tacticsAction(id,i){
   const b=s.battle,arts=id==='quickArts';
   if(!b||!alive()||!dlg.open||modal!==(arts?'arts26':'manualTurn'))return;
   if(id==='resumeAuto'){
     b.paused=false;dlg.close();save();render();return
   }
   if(!sane(i,3))return;
   const panel=dlg.querySelector('.autoTactics');
   if(!panel)return;
   config()[arts?'arts':'style']=i;
   save();render();
   panel.innerHTML=tacticsPanel(b,arts);
   panel.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 function artBar(b){
  const main=ArtDeck.realm(),n=Arts26.waiting(b),turns=Arts26.remaining(b);
  if(!main.length)return '';
  const label=n?'Đòn kế · '+Arts26.detail(n,s.path).name:'Thần thông'+(config().arts?' tự động':'')+' · '+Arts26.left(b)+'/'+main.length;
  return '<div class="artBar26">'+(turns?'<span>Linh giới · '+turns+' lượt địch</span>':'')+
   btn('arts26',label,'','artOpen26'+(n?' armed26':''))+'</div>'
 }
 function artMenu(b){
  const next=Arts26.waiting(b);
  modal='arts26';
  const options=ArtDeck.realm().map(n=>{
   const delay=Arts26.delay(b,n),on=next===n,a=Arts26.detail(n,s.path);
   const status=delay?'Chờ '+delay+' lượt':on?'Hủy chọn':'Sẵn sàng';
   return '<button data-do="art26:'+n+'" aria-pressed="'+on+'" '+(delay?'disabled':'')+'>'+TechniqueArt.art(n,s.path)+'<span><b>'+a.name+'</b><small>'+status+'</small></span><span>'+a.text+' · '+RareCatalog.timing(a)+'</span></button>'
  }).join('');
  dlg.innerHTML='<div class="spread modalHead"><h2>Thần thông · Cảnh giới</h2>'+ib('close','close','Đóng')+'</div>'+
   '<section class="autoTactics">'+tacticsPanel(b,true)+'</section>'+
   '<p class="artHint26">Chọn tay để ưu tiên một chiêu ở đòn kế. Uống đan giữ chiêu chờ.'+RareCombat.support()+'</p>'+
   '<div class="artMenu26">'+options+'</div>';
  dlg.showModal();dlg.scrollTop=0
 }
 function omens(b,full=false,count=0){
   const rival=b.tag==='skyRival',flow=b.flow22;
   if(full){
     const loss=DaoAfflictions.loss(b);
     return DuelTactics.banner(b)+(rival?RivalArts.banner(b):'')+
       (loss?'<p>Đầu lượt địch, các dấu sẽ rút '+loss+' máu.</p>':'')
   }
   const star=b.daoRival&&RivalStars.banner(b,true),ready=star&&!RivalStars.wait(b);
   const soon=rival&&flow.foe%4===2,urgent=ready||soon||flow.foe%4===1&&b.tactic&&!b.tactic.broken;
   const stance=DuelTactics.banner(b,true),art=rival&&RivalArts.name(b)+' · '+(gearSealed(b)?'Bị khóa':(6-flow.foe%4)%4+' lượt');
   const labels=[soon?DuelTactics.advice(b):stance,soon?stance:art].filter(Boolean);
   if(star&&(ready||flow.foe%4===0))labels[1]=star;
   if(HeavenWard.waiting(b))labels[0]='Phá Mượn Mệnh · '+HeavenWard.response(b);
   const chips=labels.map(t=>btn('battleOmen',esc(t),'','stanceBrief')).join('');
   return '<div class="effectStrip'+(urgent?' urgent':'')+'">'+chips+
     btn('battleEffects','Hiệu ứng · '+count+' ›','','showEffects',false,'Thông tin hiệu ứng · '+count)+'</div>'
 }
 function canOrder(b,i){
   if(i===4)return (seaMode()||wMode())&&!b.used;
   if(i===5)return wMode()&&s.w.plus>0;
   return sane(i,4)&&!(i===2&&b.qi<ult()||i===3&&pillLock(b))
 }
 function orderButton(b){
   const queued=b.orderedMove!==undefined;
   const title=queued?'Đã chọn · '+name(b.orderedMove):'Chọn đòn';
   return btn('manualTurn',queued?['Xuất chiêu','Thủ thế','Tuyệt kỹ','Uống đan','Bí chiêu','Bùa hộ mệnh'][b.orderedMove]:'Chọn đòn','atk','manualTurn'+(queued?' queued':''),false,title+' · '+b.qi+'/5 khí')
 }
 function manualTurn(i){
   const b=s.battle;
   if(!b||!alive())return;
   const now=Clash.ours(b);
   if(dlg.open){
     if(modal!=='manualTurn'||!canOrder(b,i))return;
     dlg.close();
     if(now)Desk.go('hit',i);
     else{b.orderedMove=i;save();render()}
     return
   }
   if(!Number.isNaN(i))return;
   finishSequence();
   const dose=battleDose(),lock=pillLock(b),counter=now?DuelTactics.recommend(b,0):-1;
   const seal=SealLaw.state(b,0);
   const move=(n,title,detail)=>{
     const effect=n===1&&seal.reflect?'Tĩnh Phản cấm phản sát thương':
       n===0&&seal.heal?(seal.heal===100?'Không thể hút máu':'Hút máu giảm 50%'):CombatEffects.moveText(n);
     const extra=n>=3?'':' · '+effect+(now?ManualForms.hint(b,n):'');
     return btn('manualTurn:'+n,'<b>'+title+(n===b.orderedMove?' · Đã chọn':'')+'</b><small>'+detail+extra+'</small>','',counter===n?'counterMove':'',!canOrder(b,n))
   };
   const timing=now?'Ra tay ngay.':'Đặt đòn sau lượt địch. Nếu bị khóa hoặc mất khí, ngươi sẽ dùng chiến thuật đã đặt.';
   const after=b.paused?'Trận vẫn tạm dừng.':'Sau đó tiếp tục tự động.';
   modal='manualTurn';
   dlg.innerHTML='<div class="spread modalHead"><h2>Chọn đòn · '+b.qi+'/5 khí</h2>'+ib('close','close','Đóng')+'</div>'+
     '<section class="autoTactics">'+tacticsPanel(b,false)+'</section>'+
     '<p class="artHint26"><b>Chọn tay</b> · '+timing+' '+after+'</p>'+
     (DuelTactics.advice(b)?'<p class="artHint26">'+esc(DuelTactics.advice(b))+'</p>':'')+
     '<div class="turnMoves">'+
     move(0,'Xuất chiêu',b.sonArt?.next?esc(b.sonArt.next):'Tích 1 khí')+
     move(1,'Thủ thế','Giảm 80% sát thương đòn tới · Tích 2 khí')+
     move(2,'Tuyệt kỹ · '+paths[s.path][2],(b.qi<ult()?'Cần ':'Tốn ')+ult()+' khí')+
     move(3,'Uống '+dose.name,lock||'Hồi tối đa '+dose.amount+' máu · Còn '+dose.count+' viên')+
     (seaMode()||wMode()?move(4,esc(name(4)),b.used?'Đã dùng trong trận này':'Một lần mỗi trận · '+esc(techniques[s.path][1])):'')+
     (wMode()?move(5,'Bùa hộ mệnh',s.w.plus?'Đánh, giảm 50% sức đòn tới · Tích 1 khí · Còn '+s.w.plus+' bùa':'Hết bùa'):'')+
     '</div>'+BattleChoices.options(b)+btn('handSide',BattleChoices.handLabel(),'','handSide')+(b.orderedMove===undefined?'':btn('clearOrder','Hủy đòn đã chọn','','clearOrder'));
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
 function jump(n){BattleJournal.jump(n,s.victory18?.b,roundLine)}
 app.addEventListener('change',event=>{
   const menu=event.target;
   if(!menu.matches('.battleMarks')||!menu.value)return;
   const n=Number(menu.value);menu.selectedIndex=0;jump(n)
 });
 function go(id,i){
  if(mode==='play'&&s&&(BattleChoices.go(id)||SonMon.fight(id,i)||RareCombat.go(id,i)||StarSkills.go(id,i)))return true;
  if(['battleEffects','heroEffects','enemyEffects','wardMark'].includes(id)){
   if(!s.battle||dlg.open)return true;
   finishSequence();
   modal=id;
   dlg.innerHTML=BattleIcons.panel(s.battle);
   dlg.showModal();dlg.scrollTop=0;return true
  }
  if(id==='lawReview'){
   if(s.battle&&!dlg.open)LawDuel.show(s.battle);
   return true
  }
  if(id==='battleDetail28'||id==='battleOmen'){
   const b=s.battle;
   if(!b||dlg.open)return true;
   modal=id;
   dlg.innerHTML='<div class="spread modalHead"><h2>Thế trận</h2>'+ib('close','close','Đóng')+'</div>'+
    '<div class="readout28">'+Clash.banner(b)+omens(b,true)+insight()+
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
  if(id==='quickStyle'||id==='quickArts'||id==='resumeAuto'){
   if(mode==='play'&&s)tacticsAction(id,i);
   return true
  }
  if(id==='manualTurn'){manualTurn(i);return true}
  if(id==='clearOrder'){
   if(s.battle&&dlg.open&&modal==='manualTurn'){
    delete s.battle.orderedMove;dlg.close();save();render()
   }
   return true
  }
  if(id==='skipFight'){skipFight();return true}
  if(id==='stepFight'){
   if(s.battle?.paused&&alive()&&!dlg.open&&!finishSequence())Desk.go('hit',Clash.ours(s.battle)?choose(s.battle):0);
   return true
  }
  if(id==='pauseFight'&&s.battle?.paused&&finishSequence())return true;
  if(!['speed','pauseFight','pillLimit','remedy','battleStyle','autoArts','autoRare','autoSecret'].includes(id)||!s||mode!=='play')return false;
  const a=config();
  if(id==='speed'&&speeds.includes(i))a.speed=i;
  if(id==='pauseFight'&&s.battle)s.battle.paused=!s.battle.paused;
  if(id==='pillLimit'&&limits.includes(i))a.pill=i;
  if(id==='remedy'&&Stock.remedies.includes(i)&&dlg.open&&modal==='battleSettings')a.remedy=i;
  if(id==='autoSecret'&&sane(i,2)&&dlg.open&&modal==='battleSettings')a.secretAuto=!!i;
  if(id==='autoArts'&&sane(i,Arts26.modes.length)&&dlg.open&&modal==='battleSettings')a.arts=i;
  if(id==='autoRare'&&sane(i,2)&&dlg.open&&modal==='battleSettings'&&RareArts.equipped())a.rare=!!i;
  if(id==='battleStyle'&&[0,1,2].includes(i))a.style=i;
  save();render();
  if(dlg.open&&modal==='battleSettings'){
   Life.settings();
   dlg.querySelector('[data-do="'+id+':'+i+'"]')?.focus({preventScroll:true})
  }
  return true;
 }
 // strike() settles a turn once. Playback only changes the current view.
 let sequence=null;
 function finishSequence(){
   if(!sequence)return false;
   const {stage,rows,restore,timeout}=sequence;
   sequence=null;clearTimeout(timeout);
   if(!stage.isConnected)return false;
   BattleInk.clear(stage);
   for(const row of rows)row.classList.remove('pending38','enter38');
   stage.querySelectorAll('.a28-acts').forEach(el=>el.classList.remove('a28-acts'));
   stage.classList.remove('a28-hit','a28-miss');
   delete stage.dataset.actor;delete stage.dataset.kind;delete stage.dataset.defense;
   stage.querySelectorAll('[data-seal],.scCounter,.a28-critical,.a28-lineage,.a28-bookFx,.cast39,.fxStrike,.fxSeals').forEach(el=>el.remove());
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
       meter.querySelector('.spread>span').textContent=combatNumber(n)+' / '+combatNumber(max);
       sizeBar(meter.querySelector('.bar'),n,max)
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
       if(actor==='mountain'&&!reduced)SkyArt.bounce(stage,ms);
       const branch=actor==='pet'&&move.actor==='player'?PetCare.read(s.pack.worn[5]).branch:'';
       Arena28.play(actor==='mountain'?'player':actor,ms,kind==='attack',null,kind,{branch})
     }
     BattleInk.health(meters,move.bars);
     BattleInk.show(stage,row,ms,i?null:move);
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
   if(reduced&&rows.length>1){restore();if(!ending)BattleInk.show(stage,rows[0],ms,move);return 0}
   show(0);
   return reduced?0:ms*rows.length
 }
 function tick(){
  Soundscape.sync();
  clearTimeout(timerId);
  // Closing a previous dialog can dispatch after the next turn has already rendered.
  if(pendingStrike||!sequence?.stage.isConnected||document.hidden)finishSequence();
  if(SecretFilm.showing())return;
  const move=pendingStrike;
  pendingStrike=null;
  let duration=sequence?sequence.until-performance.now():0;
  if(move&&mode==='play'&&(s.battle===move.b||s.victory18?.b===move.b)){
   const stage=document.querySelector('.arena28');
   if(stage&&SecretFilm.play(move,stage))return;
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
   <div class="autoField"><b>Tự chọn đòn</b><span>Chiến thuật</span></div>
   ${tacticButtons('battleStyle',styles,a.style,'Chiến thuật')}
   <p>${tactics[a.style]}</p>
   <div class="autoField"><b>Tự dùng Bí Pháp</b><span>Ưu tiên lệnh tay</span></div>
   ${tacticButtons('autoSecret',['Tắt','Bật'],Number(a.secretAuto!==false),'Tự dùng Bí Pháp')}
   <p>${a.secretAuto===false?'Chọn tay trong trận.':'Tự chọn trong các Bí Pháp mang theo đã sẵn sàng.'} Uống đan giữ chiêu chờ.</p>
   <div class="autoField"><b>Tốc độ mặc định</b>${speedBar(a)}</div>
   <div class="autoField"><b>${icon('pill')} Đan dùng trong trận</b><span>${dose.count?'Còn '+dose.count+' viên':'Đã hết đan'}</span></div>
  <div class="autoSet doseChoices">${Stock.remedies.map(id=>{
    const item=Stock.medicine(id);
    return option('remedy:'+id,(id?item.name:'Linh đan')+'<small>'+(id?item.percent+'% máu tối đa':'+'+item.amount+' máu')+' · ×'+item.count+'</small>',id===(a.remedy??0))
  }).join('')}</div>
  <div class="autoField"><b>Tự uống khi máu dưới</b></div>
   <div class="autoSet autoLimits">${limits.map(n=>option('pillLimit:'+n,n?n+'%':'Tắt',n===a.pill)).join('')}</div>
   <p>${a.pill&&!dose.count?'Đã hết '+dose.name+'. Chọn loại khác để tự uống trong trận.':a.pill?'Khi sinh lực dưới <b>'+a.pill+'%</b>, nhân vật dùng một lượt để uống '+dose.name+' và hồi tối đa '+dose.amount+' máu. Hết loại này sẽ ngừng uống.':'Nhân vật sẽ giữ toàn bộ đan trong túi suốt trận đấu.'} Sau khi uống, phải chờ ${pillCooldown} lượt của nhân vật mới được uống tiếp.</p>
   <div class="autoField"><b>Tự dùng thần thông</b><span>${s.level?'Chiêu cảnh giới':'Mở từ bậc 2'}</span></div>
   ${tacticButtons('autoArts',Arts26.modes,a.arts,'Tự dùng Thần thông')}
   <p>${a.arts===2?'Ưu tiên phòng thủ khi địch sắp đánh mạnh hoặc ngươi còn nửa máu. Ưu tiên Truy mệnh khi địch còn tối đa nửa máu.':a.arts===1?'Tung ngay ở các đòn đầu. Ưu tiên Cửu thiên, '+Arts26.detail(3,s.path).name+', Truy mệnh, Linh giới, Hộ thân rồi Tụ khí.':'Tự chọn thần thông cho đòn kế tiếp trong trận.'} Chiêu chọn tay luôn được ưu tiên. Uống đan không tốn lượt thần thông.</p>
   ${RareCombat.settings(a,option)}
   ${StarSkills.settings(a,option)}
   ${SecretArts.options(option)}
   <div class="autoTip">Thay đổi được lưu ngay cho kiếp này.${s.battle?' Trận đấu dừng khi mở bảng này.':''}</div>
  </section>`
 }
 const transactionalDuel=b=>!!b?.houseFight||b?.tag==='skyRival'&&b.prize===SkyAuction.duelPrize;
 // Commit the strike, the year and any change of rank or ownership together.
 function commitDuel(b,play){
   const ok=tradeOnce(()=>{play();return true},b.houseFight?'Chưa thể lưu lượt đấu. Đã tạm dừng để thử lại.':'Chưa thể lưu trận đấu. Đã tạm dừng, kiện hàng vẫn chờ ở cửa kho.');
   if(!ok){
     pendingStrike=null;
     s.battle.paused=true
   }else if(s.battle!==b)Soundscape.settle(b);
   render()
 }
 function commitTurn(i){
   if(!transactionalDuel(s.battle))return false;
   commitDuel(s.battle,()=>resolve(i));
   return true
 }
 function skipFight(){
   const b=s?.battle;
   if(mode!=='play'||!alive()||!b||!(b.turn>=skipAt)||dlg.open||el('termCard').open||SecretFilm.showing())return;
   if(b.turn>=99999){notify('Đã đến giới hạn lượt của trận.');return}
   clearTimeout(timerId);finishSequence();
   if(transactionalDuel(b))return commitDuel(b,()=>fastForward(b));
   fastForward(b);
   save();render();
   if(s.battle===b)notify(b.turn>=99999?'Đã đến giới hạn lượt của trận.':'Trận chưa phân thắng bại. Chọn đòn khác hoặc bỏ qua tiếp.')
 }
 function fastForward(b){
   // A healing stalemate must return control without manufacturing a result.
   const limit=Math.min(b.turn+1000,99999);
   while(s.battle===b&&alive()&&b.turn<limit){
     const turn=b.turn;
     resolve(Clash.ours(b)?choose(b):0,false);
     if(turn===b.turn)break
   }
   if(s.battle===b)b.paused=true;
 }
 function resolve(i,playback=true){
   const b=s.battle;if(!b)return;
   // The gate must be marked before a winning strike advances the year, even without playback.
   if(b.boss&&b.tag!=='realmKeeper'&&!s.campaign&&s.age===39)s.chron.crossed=true;
   const trait=Gear.forecast(b),first=s.log[0],points=meta.points;
   const ours=Clash.ours(b),turn=b.turn;
   pendingStrike=null;
   const bars=playback?Array.from(document.querySelectorAll('.duelSide .meter .bar>div'),bar=>bar.style.width):null;
   const seals=[],visual={},before=playback?WardEffects.snapshot(b):null;
   if(ours&&i!==3&&canOrder(b,i)){
     const a=config();
     if(a.secretAuto!==false)SecretArts.autoPick(b,i,a.style);
   }
   strike(i,seals,visual);
   if(b.turn===turn)return;
   if(ours||b.orderedMove!==undefined&&!canOrder(b,b.orderedMove))delete b.orderedMove;
   if(s.battle!==b&&!transactionalDuel(b))Soundscape.settle(b);
   if(playback){WardEffects.close(b,before,visual,ours);queuePlayback(b,i,ours,seals,visual,bars)}
   if(!s.battle)result(b,trait,first,points)
 }
 function queuePlayback(b,i,ours,seals,visual,bars){
   const parts=turnParts(b.note),hit=parts.some(part=>damageText.test(part)),pet=parts.some(part=>petText.test(part));
   Soundscape.effect(ours&&i===3&&!hit?'pill':!hit&&!pet?'miss':b.note.includes('Bạo kích')?'crit':ours?'player':'enemy');
   const defense=ours?'':parts.includes('Ngươi né đòn')?'dodge':
      parts.some(t=>/^(Khiên chặn |Ngươi đỡ trọn đòn|Bị vô hiệu hóa)/.test(t))?'guard':'';
   const critical=ours&&parts.find(t=>t.startsWith('Bạo kích ')&&damageText.test(t));
   const damage=Number(parts.map(t=>damageText.exec(t)).find(Boolean)?.[2]||0);
   const title=(visual.star!==undefined?StarSkills.name(visual.star):parts[1]||'')+(visual.weak?' · −50%':'');
   // Keep special school, book and secret choreography on its existing track.
   const technique=!damage||defense||visual.lineage||seals.length||visual.secret!==undefined?'':visual.star!==undefined?'stars':
     !ours?'arc':i===2?'sky':i===0?'arc':'seal';
   if(technique)visual.technique=technique;
   pendingStrike={b,seals,visual,damage,title,technique,bars,lineage:visual.lineage,actor:ours?'player':'enemy',hit,pill:ours&&i===3&&!hit,defense,
      critical:critical?damageText.exec(critical)[2]:null}
 }
 // Capture the settled fight without putting a live enemy back into the turn loop.
 function result(b,trait,first,points){
   const lost=b.hp>0;
   if(lost)PetSchool.loss();
   if(pendingStrike)pendingStrike.defeated=lost;
   const entries=s.log.slice(0,s.log.indexOf(first)<0?10:s.log.indexOf(first)).reverse();
   const changes=entries.slice(1).flatMap(e=>[e.title,...e.body.split(/ • | · /)]);
   const earned=changes.filter(x=>/([+-]\d+|^Pháp bảo|^Nhận |^Thu phục |^Đủ sức|chiến lợi phẩm|^Vượt tầng|^Địa mạch)/i.test(x));
   if(meta.points>points)earned.push('Mảnh ký ức +'+(meta.points-points));
   const details=changes.filter(x=>!earned.includes(x)&&x&&!x.startsWith('Thắng ')).join(' · ');
   s.victory18={b,trait,lost,reward:earned.join('  ·  ')||(lost?'Bại trận':'Đã hoàn tất thử thách'),details};
   s.outcome16=null;s.excursion=null
 }
 const damageNumber=new Intl.NumberFormat('vi-VN');
 const damageText=/^(Gây|Bạo kích) (\d+) sát thương$/;
 // Saved rounds use the same separator between effects and before a companion's skill.
 const turnParts=note=>note.split(/ · (?!(?:Liệt Nha|Hộ Tâm|Tinh huyết \d+|Linh khế)(?: · | gây \d+ máu))/);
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
   if(/^(Xuất huyết|Thiêu đốt|Hỏa diễm|Băng giá|Sương độc|Độc \+)/.test(part))return '<strong class="poison28">'+esc(part)+'</strong>';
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
      main+=' gây <strong class="damage28'+(crit?' critical28':'')+'">'+damageNumber.format(Number(damage[2]))+(crit?Arena28.burst:'')+' sát thương</strong>'
    }
    else if(/^Núi Quay Đầu trả lại \d+ sát thương$/.test(part)){
      const amount=Number(part.match(/\d+/)[0]);
      extras+=row('mine22','Núi Quay Đầu phản lại <strong class="damage28">'+amount+' sát thương</strong>.','mountain','attack',amount)
    }
    else if(assist){
      const [,name,hit,heal]=assist;
      extras+=row('mine22 pet28','Linh thú '+esc(name)+' ra đòn, gây <strong class="damage28">'+hit+' máu</strong>.','pet','attack',hit);
      const skill=name.includes('Linh khế')?(name.includes('Hộ Tâm')?'Hộ Tâm và Linh khế':'Linh khế'):'Hộ Tâm';
      if(heal)extras+=row('mine22 pet28',skill+' <strong class="heal28">hồi '+heal+' máu</strong> cho '+esc(s.name)+'.','pet','heal',heal)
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
      if(heal)text=esc(part.slice(0,heal.index))+' <strong class="'+(foe?'foeHeal28':'heal28')+'">'+(amount?'hồi '+amount+' máu':'không hồi thêm máu')+'</strong>';
      extras+=row(foe?'foe22':'mine22',text+'.',unit,skill,amount)
    }
    else if(/^Hồi \d+$/.test(part))main+=', '+effectText(part);
    else details.push(effectText(part))
  }
  return row(side,[main,...details].join('. ')+'.'+BattleJournal.breakdown(b,n),mine?'player':'enemy')+extras
 }
 // Only a finite pool adds effective HP. Percentage wards remain separate badges.
 function widths(hp,max,pool){
   const total=Math.max(max,hp+pool,1);
   return [100*hp/total+'%',100*pool/total+'%']
 }
 function sizeBar(bar,hp,max){
   const [life,ward]=widths(hp,max,Number(bar.dataset.ward));
   bar.firstElementChild.style.width=life;
   if(bar.children[1])bar.children[1].style.width=ward
 }
 function vitality(hp,max,pool,enemy=false,percent=0){
   const [life,ward]=widths(hp,max,pool);
   const shield=pool?'+'+combatNumber(pool):percent?percent+'%':'';
   const tip=pool?'Giáp còn '+pool+' điểm':'Kính Hồi Quang chặn '+percent+'% đòn tới';
    return '<div class="meter"><div class="spread"><b>'+Glossary.mark('hp','Sinh lực')+'</b><span>'+combatNumber(hp)+' / '+combatNumber(max)+'</span>'+
    (shield?'<em class="wardValue" title="'+tip+'" aria-label="'+tip+'">'+shield+'</em>':'')+
    '</div><div class="bar'+(enemy?' hp':'')+'" data-ward="'+pool+'"><div style="width:'+life+'"></div>'+
    (pool?'<i style="width:'+ward+'"></i>':'')+'</div>'+(enemy&&s.battle?WardEffects.meter(s.battle):'')+'</div>'
 }
 function arena(){
  const a=config(),v=s.victory18,b=s.battle||v.b,paused=!!b.paused,ring=Gear.aura();
  // Keep the arena at combat size and start reading the saved reward only after the last action.
  const finishing=v&&pendingStrike?.b===b&&!document.hidden&&!reducedMotion.matches;
  const legacy=!!v&&!b.flow22,flow=Clash.state(b),heroTurn=Clash.ours(b);
  const statuses=v?[]:CombatEffects.rows(b);
  if(legacy)b.turn++;
  const aura=ring<0?'':!Gear.compatible(ring)?'Hào quang '+races[ring]+' · Chỉ tăng chỉ số':skills[ring]+' · '+(heroTurn&&flow.hero%3===2?'Dùng ngay lượt này':'Tự dùng khi ra tay lần '+(Clash.state(b).hero+3-Clash.state(b).hero%3));
  const timing=(b.turn?pace:Math.max(pace,1700))/a.speed,turn=b.turn;
  const trait=(v?v.trait:Gear.forecast(b)).replace(/^Địch · /,'');
  const rounds=BattleJournal.rows(b,roundLine);
  return `<div class="duelBox${a.left?' duelLeft':''}${paused?' duelPause':''}${finishing?' finishing28':''}" style="--duelPace:${timing}ms">
    <div class="field28">${Arena28.draw(b)}${v?'':btn('battleDetail28','<span>Thế trận</span>','book','detail28',false,'Thế trận')}
     ${v?'':orderButton(b)}
    </div>
    <section class="score28">
    <div class="duelTools">
     <h2>${Tribulation.is(b)?'Độ kiếp':'Giao đấu'} <small>· Lượt ${turn||1}</small></h2>
     ${v?'<b class="won18">'+(v.lost?'Bại trận':'Chiến thắng')+'</b>':'<button data-do="pauseFight" class="autoPause" aria-keyshortcuts="Space" title="Tạm dừng / tiếp tục (Space)">'+(paused?'Tiếp tục':'Tạm dừng')+'</button>'+(paused?btn('stepFight','Từng lượt','','autoPause'):'')+(turn>=skipAt?btn('skipFight','Bỏ qua trận','','skipFight',false,'Bỏ qua trận · Tự đánh đến kết quả theo cài đặt hiện tại'):'')+speedBar(a)+btn('battleSettings','Tự đánh · '+styles[a.style],'pill','autoOpen',false,'Cài đặt tự đánh · '+styles[a.style])+
     '<div class="pace18"><b>'+(turn?'Kế tiếp · ':'Mở trận · ')+(heroTurn?'Ngươi':'Địch')+'</b><div class="duelProgress"><i></i></div></div>'}
    </div>
    ${v?'':SecretArts.button(b)}
    ${!v&&s.sonMon?.books.length?btn('smArts',b.sonArt?.next?'Đã chọn · '+esc(b.sonArt.next):'Truyền thừa · '+Spirit26.energy()+' linh tức','book','smBattle'):''}
    ${Tribulation.is(b)&&!v?'<div class="allyBattle"><b>'+ (b.cut?'Máu và công −'+b.cut+'%':'Toàn lực · 100%')+'</b><span>'+(b.tag==='bookTrial'?'Thắng để tăng cấp công pháp':'Thắng để bảo vệ kho')+' · Thua còn 1 sinh lực</span></div>':''}
    ${Clash.banner(b)}${v?'':omens(b,false,statuses.length)}${HeartAlly.banner(b)}
    <div class="duelBoard">
     <div class="duelSide ${!v&&heroTurn?'turn22':''}">
      <strong>${esc(s.name)}${!v&&flow.pillWait?'<span class="pillWait" title="Lượt của địch không tính vào thời gian hồi">Đan · '+flow.pillWait+' lượt</span>':''}</strong>
      <div class="stats22">${Stage27.title()} · ${v?'Thân pháp '+flow.mine:btn('traceStat:1','Thân pháp '+flow.mine,'','outfitTrace',false,'Nguồn Thân pháp · '+flow.mine)}</div>
      <div class="trait18">${paths[s.path][0]} · ${styles[a.style]} · ${battleDose().count} ${battleDose().name}${a.pill?' (dùng dưới '+a.pill+'% máu)':''}${aura?' · '+esc(aura):''}</div>
      ${BattleIcons.rail(statuses,false)}
      ${vitality(v?.lost?0:s.hp,s.max,v?0:DaoWard.reserve(b)+(b.sonArt?.shield||0))}
      <div class="qiTrack" aria-label="${b.qi} trên 5 khí">${Array.from({length:5},(_,j)=>'<i class="'+(j<b.qi?'lit':'')+'"></i>').join('')}<span>${b.qi}/5 khí</span></div>
     </div>
     <div class="duelDivider">${icon('atk')}</div>
     <div class="duelSide other ${!v&&!heroTurn?'turn22':''}">
      <strong>${WardEffects.lamp(b)}${b.tag==='skyRival'?'Thiên Hộ · ':''}${esc(b.name)}</strong>
      <div class="stats22">${Clash.title(flow)} (${flow.level+1}/7) · Thân pháp ${flow.step}</div>
      <div class="trait18">${flow.counter?'Kính Hồi Quang '+(flow.counter.ready?'· Chắn sẵn':'· Bậc '+flow.counter.tier)+' · ':''}${esc(trait)}</div>
      ${BattleIcons.rail(statuses,true)}
      ${vitality(b.hp,b.max,0,true,!v&&flow.counter?.ready&&!gearSealed(b)?20+flow.counter.tier*10:0)}
      <div class="duelThreat">${v?v.lost?'Đối thủ thắng':'Đã bị đánh bại':Clash.warningText(b)}</div>
     </div>
    </div>
    <div class="duelHead26"><h3 class="diaryHead18">${icon('book')} Diễn biến</h3>${v?'':StarSkills.button(b)+PaperCharms.button(b)+RareCombat.button(b)}${!v&&s.level?artBar(b):''}</div>
    <div class="duelNotes" tabindex="0" role="log" aria-label="Diễn biến giao đấu">
     ${v?'':LawDuel.button(b)}
     ${rounds||'<p>'+esc(b.note)+'</p>'}
     ${BattleJournal.controls(b)}
     ${v&&!finishing?moments(b)+`<details class="reward18"><summary>${icon(v.lost?'book':'crown')} ${v.lost?'Xem kết quả trận đấu':'Xem phần thưởng'}</summary>${Receipt.html({t:v.lost?'Bại trận':'Chiến thắng',body:[v.reward,v.details].filter(Boolean).join(' · ')},true)}</details>`:''}
    </div>
    ${v&&!finishing?btn('confirmFight','Xác nhận','next','primary confirmFight18'):''}
    </section>
   </div>`
 }
 return {roundLine,dodgeRate,critRate,resolve,commitTurn,go,tick,arena,settings,modifiers,record,valid,choose,insight}
})();

'use strict';
// A save stores only progress within the current phase, never a second cumulative XP counter.
const Stage27=(()=>{
 const phases=['Sơ kỳ','Trung kỳ','Hậu kỳ'];
 const total=l=>need[l]??16000;
 const goal=(l,p)=>total(l)*[3,3,4][p]/10;
 const required=()=>goal(s.level,s.phase27);
 const last=()=>s.level===6&&s.phase27===2;
 const major=()=>s.phase27===2&&s.level<6;
 const thunder=()=>major()&&s.level>=2;
 function realm(l,p){
   const land=l>=2?InnerWorld.name(l)+' '+Haven.grade(l,p)+' · ':'';
   return Birth.realm(s.path,l)+' · '+land+phases[p]
 }
 const name=(l,p)=>realm(l,p)+' ('+(l+1)+'/7)';
 const title=()=>ImmortalRoad.name()?ImmortalRoad.name()+' · '+InnerWorld.name()+' '+Haven.grade():name(s.level,s.phase27);
 const next=()=>last()?'':major()?name(s.level+1,0):name(s.level,s.phase27+1);
 // The fixed grant is separate from the percentage growth so migrated and new
 // characters with the same history get exactly the same bonus.
 const grants=[
   {max:60,atk:5,armor:2}, {max:150,atk:10,armor:4}, {max:350,atk:20,armor:7},
   {max:800,atk:36,armor:11}, {max:1700,atk:60,armor:16}, {max:3400,atk:105,armor:24}
 ];
 const cumulative=[{max:12,atk:2,armor:0}];
 const previousHP=[0,40,135,335,785,1735,3635],previousAtk=[0,3,9,21,42,78,138];
 for(const g of grants){
   const last=cumulative[cumulative.length-1];
   cumulative.push({max:last.max+g.max,atk:last.atk+g.atk,armor:last.armor+g.armor})
 }
 const armor=()=>cumulative[s.level].armor;
 function init(){
   if((!s.realmFoundation||!s.realm18)&&s.ending===null&&!s.battle){
     const bonus=cumulative[s.level];
     const hp=bonus.max-(s.realmFoundation?previousHP[s.level]:0);
     const atk=bonus.atk-(s.realmFoundation?previousAtk[s.level]:0);
     // Keep the remaining health fraction, including a downed combatant at 0.
     if(s.max>0)s.hp+=Math.round(s.hp/s.max*hp);
     s.max+=hp;s.atk+=atk;s.realmFoundation=true;s.realm18=true
   }
   if(s.phase27!==undefined)return;
   // Pre-2.7 XP was an aggregate. Existing terminal lives keep their completed status.
   const l=s.level,n=goal(l,0);
   s.phase27=l===6?2:Math.min(2,Math.floor(Math.max(0,s.xp)/n));
   s.xp=l===6?goal(6,2):Math.min(required(),Math.max(0,s.xp-n*s.phase27));
   s.fail27=0;s.refined27=false;s.debt27=0;s.insight27=0;s.perfect27=0;
   if(l>0)s.legacy27=l
 }
 const perPhase=3,perRealm=6;
 // Indexed by character realm and phase, even after the haven stops at grade 13.
 const difficulty=[
   {base:[84,80,76],cap:[100,100,100],divisor:1,retry:8,force:15},
   {base:[82,78,70],cap:[100,100,100],divisor:1,retry:8,force:15},
   {base:[63,58,53],cap:[90,86,82],divisor:1.5,retry:6,force:13},
   {base:[48,43,38],cap:[78,74,70],divisor:2,retry:5,force:11},
   {base:[33,28,23],cap:[66,62,58],divisor:3,retry:4,force:9},
   {base:[18,13,10],cap:[50,44,38],divisor:4,retry:3,force:7},
   {base:[7,4],cap:[30,25],divisor:5,retry:2,force:5}
 ];
 const spent=a=>a.reduce((n,v)=>n+v,0);
 function earned({level,phase27=0}){
   return level*perRealm+(level*2+phase27)*perPhase
 }
 const pointsLeft=()=>earned(s)-spent(s.points27||[]);
 const pointReward=big=>'+'+(big?perRealm:perPhase)+' điểm tự do tại Nhân vật → Cộng điểm.';
 const pointButton=()=>btn('points27','Cộng điểm · '+pointsLeft(),'','pointButton27'+(pointsLeft()?' hasPoints':''));
 function valid(r){
   if(!sane(r.level,7)||!sane(r.phase27??0,3))return false;
   if(r.realmFoundation!==undefined&&r.realmFoundation!==true)return false;
   if(r.realm18!==undefined&&r.realm18!==true)return false;
   const a=r.points27,budget=earned(r);
   if(a!==undefined&&(!Array.isArray(a)||a.length!==6||!Array.from(a).every(v=>sane(v,budget+1))||spent(a)>budget))return false;
   if(!Thunder.valid(r)||!ImmortalRoad.valid(r))return false;
   if(r.phase27===undefined)return true;
   return sane(r.root27??0,21)&&sane(r.phase27,3)&&sane(r.xp,goal(r.level,r.phase27)+1)&&sane(r.fail27,21)&&
    typeof r.refined27==='boolean'&&sane(r.debt27,4)&&sane(r.insight27,10)&&sane(r.perfect27,21)&&
    (r.legacy27===undefined||sane(r.legacy27,r.level+1))
 }
 let allocation=null;
 // A short press uses the native click. A hold edits only the current draft.
 function bindPoints(panel,change){
   let timer,active=null,skip=null;
   function stop(){
     clearTimeout(timer);
     active=null
   }
   function repeat(){
     const {button,start}=active;
     if(!dlg.open||!button.isConnected||button.disabled||document.hidden||document.querySelector('#firstCoach'))return stop();
     skip=button;
     if(!change(button)||button.disabled)return stop();
     const elapsed=performance.now()-start;
     timer=setTimeout(repeat,elapsed<1100?180:elapsed<2100?90:45)
   }
   const adjuster='button[data-point-add],button[data-point-sub]';
   panel.onpointerdown=e=>{
     const button=e.target.closest(adjuster);
     if(!button||!e.isPrimary||e.button!==0||button.disabled||document.querySelector('#firstCoach'))return;
     stop();skip=null;
     button.setPointerCapture(e.pointerId);
     active={button,id:e.pointerId,start:performance.now()};
     timer=setTimeout(repeat,400)
   };
   panel.onpointermove=e=>{
     if(active?.id!==e.pointerId)return;
     const r=active.button.getBoundingClientRect();
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){
       skip=active.button;stop()
     }
   };
   panel.onpointerup=panel.onpointercancel=panel.onlostpointercapture=e=>{
     if(active?.id===e.pointerId)stop()
   };
   panel.oncontextmenu=e=>{if(e.target.closest(adjuster))e.preventDefault()};
   panel.onclick=e=>{
     const button=e.target.closest(adjuster);
     if(!button)return;
     if(!e.detail||button!==skip)change(button);
     skip=null
   };
   const scope=new AbortController();
   const cancel=()=>{if(active)skip=active.button;stop()};
   window.addEventListener('blur',cancel,{signal:scope.signal});
   document.addEventListener('visibilitychange',cancel,{signal:scope.signal});
   dlg.addEventListener('close',()=>{stop();scope.abort()},{once:true})
 }
 function showPoints(){
   if(dlg.open||!alive()||s.battle)return;
   const pending=Stats.names.map(()=>0),values=Stats.values();
   allocation={owner:s,pending};
   modal='points27';
   dlg.innerHTML=`<section class="points27">
     <div class="spread"><h2>Cộng điểm</h2>${ib('close','close','Đóng')}</div>
     <p>Đột phá thành công nhận ${perPhase} điểm tự do khi lên tiểu cảnh giới hoặc ${perRealm} điểm khi lên đại cảnh giới.</p>
     <div class="pointBalance27" aria-live="polite">Còn lại <b>${pointsLeft()}</b></div>
     ${Stats.names.map((n,i)=>`<div class="pointRow27">
       <span>${Glossary.stat(i)}</span><strong>${values[i]}</strong>
       <button type="button" data-point-sub="${i}" aria-label="Giảm ${n}" disabled>−</button>
       <output>+0</output>
       <button type="button" data-point-add="${i}" aria-label="Tăng ${n}">+</button>
     </div>`).join('')}
     <p>Giữ nút + hoặc − để tăng tốc. Chỉ khi xác nhận, điểm mới cố định trong kiếp này.</p>
     <footer>${btn('close','Để sau')}${btn('confirmPoints27','Xác nhận','','primary',true)}</footer>
   </section>`;
   const rows=dlg.querySelectorAll('.pointRow27'),balance=dlg.querySelector('.pointBalance27 b'),confirm=dlg.querySelector('[data-do="confirmPoints27"]');
   function update(){
     const used=spent(pending),left=pointsLeft()-used;
     balance.textContent=left;
     confirm.disabled=!used;
     rows.forEach((row,i)=>{
       row.querySelector('strong').textContent=values[i]+pending[i];
       row.querySelector('[data-term]').dataset.preview=values[i]+pending[i];
       row.querySelector('output').textContent='+'+pending[i];
       row.querySelector('[data-point-sub]').disabled=!pending[i];
       row.querySelector('[data-point-add]').disabled=left<=0
     })
   }
   bindPoints(dlg.querySelector('.points27'),button=>{
     if(!dlg.open||modal!=='points27'||allocation?.pending!==pending||allocation.owner!==s||button.disabled)return false;
     const {pointAdd,pointSub}=button.dataset,i=Number(pointAdd??pointSub);
     if(pointAdd!==undefined?spent(pending)>=pointsLeft():!pending[i])return false;
     pending[i]+=pointAdd!==undefined?1:-1;
     update();
     return true
   });
   update();dlg.showModal();dlg.scrollTop=0
 }
 function confirmPoints(){
   if(!dlg.open||modal!=='points27'||allocation?.owner!==s||!alive()||s.battle)return;
   const {pending}=allocation,used=spent(pending);
   if(!used||used>pointsLeft())return;
   s.points27=pending.map((v,i)=>v+(s.points27?.[i]||0));
   allocation=null;dlg.close();modal='';
   log('Cộng điểm tự do',pending.flatMap((v,i)=>v?[Stats.names[i]+' +'+v]:[]).join(' · ')+' · Còn '+pointsLeft()+' điểm.');
   Desk.refresh()
 }
 const block=()=>major()&&Dao.blocked();
 const cost=()=>has(16)?0:major()?8+4*s.level:2+s.level+s.phase27;
 function lock(){
   if(!alive()||s.battle||s.outcome16||s.victory18||Road.compulsory()||s.wander?.scene24)return 'Hãy hoàn tất việc đang làm';
   if(s.gate?.press>s.age)return 'Đang nén cảnh giới';
   if(last())return 'Đã đạt kỳ cuối';
   if(s.xp<required())return 'Còn thiếu '+(required()-s.xp)+' tu vi';
   if(block())return s.dao.main<0?'Cần học một công pháp':'Cần nâng phẩm công pháp đang tu';
   if(Haven.lock())return Haven.lock();
   if(s.hp<=cost())return 'Cần hơn '+cost()+' sinh lực';
   return ''
 }
 function growth(land=Haven.rising()){
   if(!major())return {max:land?Haven.extraHP():4+2*s.level,atk:1+Math.floor(s.level/3),mind:0};
   const l=s.level,prior=cumulative[l],gain=grants[l];
   const hp=Math.round(Math.max(0,s.max-prior.max)*[30,40,60,80,100,150][l]/100);
   const attack=Math.round(Math.max(0,s.atk-prior.atk)*[20,30,45,60,80,100][l]/100);
   return {max:hp+gain.max+(land?Haven.extraHP():0),atk:attack+gain.atk+(BirthCatalog.trait(34)?5:3)*has(34),mind:1}
 }
 const fullHeal='Hồi đầy sinh lực theo mức tối đa mới';
 const lifeGain=(land=Haven.rising())=>Life.extension(last()?0:land?Haven.life():major()?Stats.growth():2+s.phase27);
 const lifeNote=years=>years?'Thọ nguyên +'+years+' năm':'Thọ nguyên đã đạt giới hạn';
 function ascend(perfect,land,forced){
   init();
   const big=major(),g=growth(land),life=lifeGain(land);
   const paid=cost(),before=Stats.values();
   if(land){Haven.consume(Haven.cost());HavenClock.reset(s.haven)}
   if(big){
     s.level++;s.phase27=0;
     if(wMode())s.w.marks++;else if(seaMode())island().marks++;
     s.stormMiss=0;
   }else s.phase27++;
   Life.extend(life);
   s.xp=0;s.fail27=0;s.refined27=false;
   if(perfect){s.perfect27++;g.max+=big?8:4;g.atk++}
   if(forced)s.debt27=3;
   const hp=big?s.max+g.max-s.hp:-paid+(perfect?4:0);
   let delta=apply({...g,hp});
   if(big){Spirit26.rise();if(has(37))s.insight27=9}
   else s.spirit26.q=Spirit26.cap();
   
   // The mind gain is already reflected in the six derived attributes.
   delta=delta.split(' · ').filter(x=>!x.startsWith('Ngộ tính ')).join(' · ');
   if(big)delta+=' · Giáp cơ bản +'+grants[s.level-1].armor+ManualRoot.condense();
   Stats.values().forEach((v,i)=>{if(v!==before[i])delta+=' · '+Stats.names[i]+' +'+(v-before[i])});
   const note=pointReward(big)+' '+(big?fullHeal+'. '+Spirit26.unlock(s.level):s.phase27===1?'Kinh mạch vững hơn. Bế quan nhận thêm 2 tu vi mỗi năm.':'Đã mở rộng khí hải. Trữ thêm 1 linh tức và tăng 15% phần công lực của thần thông.');
   Haven.init();
   const extra=!big||s.level<2?'':s.level===2?' Phúc địa động thiên đã mở. Từ đây, vượt hai tiểu kiếp rồi một đại kiếp. Chuẩn bị tu vi, vật tư và linh tủy cho mỗi lần thăng cấp.':
    ' Phúc địa tiến hóa thành '+InnerWorld.unlock(s.level)+'.';
   log((land?(perfect?'Thăng Phúc địa hoàn mỹ':'Thăng Phúc địa'):perfect?'Đột phá hoàn mỹ':'Đột phá')+' · '+title(),delta+' · '+lifeNote(life)+' · '+note+extra+(big&&s.level===4?' Mở Bến Vô Nhật tại Phường thị. Chèo chuyến đầu để kiếm 1 Thiên ngọc.':'')+(forced?' · Căn cơ bất ổn trong 3 năm.':'')+(big&&has(37)?' · Đốn ngộ sẽ trả 9 tu vi ở lần nhận tu vi tiếp theo.':''))
 }
 function trial(force=false){
   const v=Stats.values(),big=major(),storm=thunder(),fail=storm?(s.stormMiss||0):s.fail27;
   const rule=difficulty[s.level],base=rule.base[s.phase27]??0,ceiling=rule.cap[s.phase27]??0;
   const foundation=Math.floor(Math.min(24,Math.floor((v[2]+v[5])/3))/rule.divisor);
   const support=storm?Spirit26.storm():0;
   const retry=rule.retry,forceBonus=rule.force;
   const raw=base+foundation+fail*retry+support*2+(s.refined27?10:0)-(s.debt27?10:0)+(force?forceBonus:0);
   const chance=Math.min(ceiling,Math.max(s.level<2?5:1,raw));
   const perfect=Math.min(Math.ceil(chance/5),5+Math.floor(v[4]/6));
   const lossPct=big?60:50;
   const loss=ImmortalRoad.protectedLoss(Math.ceil(s.xp*lossPct/100));
   const pct=big?Math.min(70,50+4*s.level+(force?10:0)):force?12:6;
   const danger=big&&s.level>=3;
   const wound=Math.min(s.hp-Number(!danger||!!support),Math.ceil(s.max*pct/100));
   const rescue=has(5)&&!s.revived?'Phượng sinh':s.carry===0&&!s.spent?'Đèn không tắt':Spirit26.canRevive()?'Nguyên thần quy khiếu (6 linh tức)':'';
   return {big,storm,chance,ceiling,loss,lossPct,wound,pct,danger,rescue,fail,support,foundation,base,perfect,retry,forceBonus}
 }
 function recoveryYears(loss){
   let years=0;
   for(let remaining=loss;remaining>0;years++)remaining-=retreatGain(true,years,remaining);
   return years
 }
 let forced=false;
 function show(force=false){
   if(s.thunder27)return Thunder.resume();
   if(!alive()||s.battle||s.outcome16||s.victory18||s.wander?.scene24||Road.compulsory()||last())return;
   const a=trial(force),why=lock(),g=growth(),full=s.xp===required();
   forced=force;modal='break27';
   const assist=Haven.lock()?btn('tab-haven','Vào Phúc địa','mountain','primary'):block()?btn(s.dao.main<0&&!Dao.owned().length?'tab-guild':'dao',s.dao.main<0&&!Dao.owned().length?'Xem tông môn':'Mở công pháp','book','primary'):btn('close','Trở lại','back');
   dlg.innerHTML='<section class="trial27"><header><div><small>'+(Haven.rising()?'THĂNG PHÚC ĐỊA · '+Haven.title(Haven.grade()+1).toUpperCase():a.storm?'ĐỘ LÔI KIẾP':a.big?'ĐẠI ĐỘT PHÁ':'ĐỘT PHÁ TIỂU KỲ')+'</small><h2>'+next()+'</h2></div>'+ib('close','close','Đóng')+'</header>'+
     (a.big&&!why?GatePaths.preview():'')+Thunder.preview(a)+
     '<p>'+title()+' → '+next()+'</p><p>Tu vi <strong>'+s.xp+' / '+required()+'</strong> · Sinh lực '+s.hp+' / '+s.max+'</p>'+
     (Haven.rising()?'<p>'+Haven.forecast()+'<br>Kho hiện có · '+(Haven.describe(Haven.init().store)||'Trống')+'<br>Chỉ tiêu hao khi thành công · '+Haven.describe(Haven.cost())+(a.big?'<br>Tiến hóa thành '+InnerWorld.unlock(s.level+1):'')+'</p>':'')+
     '<details><summary>Gieo nhanh · '+a.chance+'% thành công · '+a.perfect+'% hoàn mỹ</summary><p>Cơ bản '+a.base+'% · '+Glossary.stat(2)+' và '+Glossary.stat(5)+' +'+a.foundation+' điểm %'+(a.fail?' · Thử lại +'+a.retry*a.fail:'')+(a.support?' · Ấn hộ kiếp +12':'')+(s.refined27?' · Trọng tu +10':'')+(s.debt27?' · Bất ổn −10':'')+'.</p></details>'+
     '<div class="risk27"><p><b>Thành công</b>　'+(a.big?fullHeal:'−'+cost()+' sinh lực')+' · +'+g.max+' máu tối đa · +'+g.atk+' công lực'+(a.big?' · +'+grants[s.level].armor+' giáp cơ bản':'')+' · '+lifeNote(lifeGain())+'. Tu vi kỳ mới bắt đầu từ 0.</p>'+
     '<p>'+pointReward(a.big)+' '+(a.big?'Sáu chỉ số cùng tăng 1, Ngộ tính thêm 1. ':s.phase27===0?'Bế quan thêm 2 tu vi mỗi năm. ':'Trữ thêm 1 linh tức. Thần thông tăng 15% phần công lực. ')+'Hoàn mỹ cộng thêm '+(a.big?'8 máu tối đa':'4 máu tối đa, hồi 4 sinh lực')+' và thêm 1 công lực.</p>'+
     '<p><b>Thất bại</b>　Mất '+a.loss+' tu vi ('+a.lossPct+'% kỳ này'+(s.lamp?.ward?', bấc hộ đạo giảm nửa':'')+') và '+a.wound+' sinh lực ('+a.pct+'% máu tối đa'+(!a.danger||a.support?', giữ ít nhất 1 máu':'')+'). Giữ nguyên kỳ. Mỗi lần trượt thêm '+a.retry+' điểm % (tối đa 20 lần). Tính cả trợ lực, tối đa '+a.ceiling+'% thành công.</p>'+
     (a.loss?'<p>Cần khoảng <strong>'+recoveryYears(a.loss)+' năm bế quan</strong> để lấy lại số tu vi đã mất, nếu tiếp tục luyện như hiện tại.</p>':'')+'</div>'+
     (a.danger&&!a.support?'<p class="lock27'+(a.wound>=s.hp?' fatal27':'')+'">'+(a.wound>=s.hp?'<strong>Nguy cơ tử vong.</strong> '+(a.rescue?'Nếu trượt, ngươi sẽ phải dùng '+a.rescue+' để sống sót.':'Nếu trượt, kiếp này sẽ kết thúc. Hãy dưỡng thương hoặc kết Ấn hộ kiếp.'):'Nếu trượt, ngươi còn '+(s.hp-a.wound)+' sinh lực.')+'</p>':'')+
     (a.storm&&a.support?'<p>Ấn hộ kiếp giữ lại ít nhất 1 máu và sẽ tan sau lần thử này.</p>':'')+
     (full&&!why?'<label class="press27">'+btn('force27',force?'✓ Cưỡng ép':'Cưỡng ép','','',false)+'<span>+'+a.forceBonus+' điểm % trước giới hạn · Tăng thương tổn khi trượt, tối đa 70% máu. Căn cơ bất ổn 3 năm dù thành hay bại.</span></label>':'')+
     (why?'<p class="lock27">'+why+'</p>':'')+
     '<footer>'+(why?assist:'')+btn('fight27','Đấu thiên kiếp','atk','primary',!!why)+btn('roll27','Gieo nhanh · '+a.chance+'%','','',!!why)+'</footer></section>';
   if(!dlg.open)dlg.showModal();dlg.scrollTop=0
 }
 function roll(){
   if(!dlg.open||modal!=='break27'||lock())return;
   const a=trial(forced),die=Ritual.test(a.chance);
   resolveTrial(forced,die.win,die.face>100-a.perfect,die.text,die.mark-die.face<3,GatePaths.armed())
 }
 function passGate(summary){
   if(dlg.open&&modal==='break27'&&major()&&!lock())resolveTrial(false,true,false,summary)
 }
 function resolveTrial(forced,win,perfect,summary,near=false,consent=false,lightning=false){
   if(GatePaths.cross(win,near,consent,lightning)){
     win=true;perfect=false;summary+=' · Nhận một vết nứt Kim Đan.'
   }
   if(lightning&&win&&s.gate?.flask)summary+=' · Bình tàn lôi ở Đường tu.'
   const a=trial(forced),target=next();
   ImmortalRoad.release();if(a.storm)Spirit26.useStorm();
   const retryNote=a.fail>=20?' · Đã nhận đủ hỗ trợ sau 20 lần thử.':' · Cơ hội lần sau tăng thêm '+a.retry+' điểm phần trăm, tối đa '+a.ceiling+'% thành công.';
   if(win)ascend(perfect,Haven.rising(),forced);
   else{
     if(a.storm)s.stormMiss=Math.min(20,(s.stormMiss||0)+1);else s.fail27=Math.min(20,s.fail27+1);
     if(forced)s.debt27=3;
     const delta=apply({hp:-a.wound,xp:-a.loss});
     log((forced?'Tẩu hỏa nhập ma':a.storm?'Lôi kiếp thất bại':'Chưa qua bình cảnh')+' · '+target,delta+retryNote+(forced?' Căn cơ bất ổn trong 3 năm.':''))
   }
   // The last lightning action commits the outcome and the spent stock together.
   // Leave the current move visible if that write fails.
   const reveal=()=>{
     dlg.close();modal='';
     if(!lightning)save();
     render();chime(win?1:0)
   };
   const row=s.log[0];
   row.body+=' · '+summary;
   const break32=win?perfect?'perfect':'pass':'miss';
   if(!win&&!s.hp){
     if(!check()){
       s.fatalTrial32=row.body.replace(retryNote,'');
       return lightning?reveal:reveal()
     }
     row.body+=' · '+s.log[0].title+' cứu mạng. Còn '+s.hp+' sinh lực.'
   }
   s.outcome16={t:row.title,body:row.body,break32,destination:Desk.is('haven')?'haven':'train',...(win&&a.big?{rise26:s.level}:{})};
   return lightning?reveal:reveal()
 }
 function effect(result){
   const lost=result==='miss';
   return '<div class="surge32 '+(lost?'fall32':'rise32')+'"><div aria-hidden="true">'+formation()+'<i></i></div><b>'+
    (lost?'Đột phá thất bại':result==='perfect'?'Đột phá hoàn mỹ':'Đột phá thành công')+'</b></div>'
 }
 function handle(id,i,key){
   if(mode==='play'&&s?.thunder27){Thunder.step(id,resolveTrial);return true}
   if(id.startsWith('lamp')&&LampPanel.go(id,i,key))return true;
   if(mode==='play'&&id==='fight27'&&dlg.open&&modal==='break27'&&!lock()){Thunder.start(trial(forced),forced);return true}
   if(mode==='play'&&id==='points27'){showPoints();return true}
   if(mode==='play'&&id==='confirmPoints27'){confirmPoints();return true}
   if(modal==='break27'&&dlg.open&&['dao','tab-wander','tab-haven'].includes(id)){dlg.close();modal='';return false}
   if(!['level','roll27','force27','refine27'].includes(id)||mode!=='play')return false;
   if(id==='level')show();
   if(id==='roll27')roll();
   if(id==='force27'&&dlg.open&&modal==='break27'&&!lock())show(!forced);
   if(id==='refine27'&&alive()&&!Road.compulsory()&&!s.refined27&&!last()&&s.xp===required()&&!dlg.open)
    askGame('Tán công trọng tu?','Mất toàn bộ '+s.xp+' tu vi của kỳ này, giữ nguyên cảnh giới. Căn cơ +1 trong kiếp này và cơ hội đột phá kỳ này tăng 10 điểm phần trăm.','Tán công',()=>{
     s.xp=0;s.refined27=true;s.debt27=0;s.root27=(s.root27||0)+1;
     log('Tán công trọng tu','Căn cơ +1 · Giữ nguyên '+title());Desk.refresh()
   });
   return true
 }
 function formation(){
   const ticks=Array.from({length:24},(_,i)=>'<path transform="rotate('+i*15+' 150 150)" d="'+(i%3?'M150 14V25':'M150 9L157 22L150 36L143 22Z')+'"/>').join('');
   return '<svg viewBox="0 0 300 300" class="ring27" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="150" cy="150" r="147"/><circle cx="150" cy="150" r="138" stroke-dasharray="3 6"/><circle cx="150" cy="150" r="120"/><circle cx="150" cy="150" r="102"/><path d="M150 31L220 246 37 113H263L80 246Z"/>'+ticks+'</g></svg>'
 }
 function panel(p){
   const ready=s.xp>=required(),terminal=last(),heal=care(),cap=Spirit26.cap();
   const row=(id,g,t,sub,off=false)=>btn(id,icon(g)+'<span><b>'+t+'</b><small>'+esc(sub)+'</small></span>','','act27',off);
   const badge=s.debt27?'Căn cơ bất ổn · '+s.debt27+' năm':s.refined27?'Đã trọng tu · +10 điểm %':s.phase27===2?'Khí hải mở rộng · +1 linh tức':s.phase27===1?'Bế quan +2 tu vi mỗi năm':'Căn cơ ổn định';
   const nextText=terminal?(ImmortalRoad.next()?'Tiên lộ · '+ImmortalRoad.next():'Tiên lộ viên mãn'):'Kế tiếp · '+next();
   const chips=ImmortalRoad.rank()?['Tán Tiên','Địa Tiên','Thiên Tiên'].map((t,i)=>'<div class="'+(i+1===ImmortalRoad.rank()?'now':i<ImmortalRoad.rank()?'past':'')+'"><b>'+t+'</b><small>'+(i+1===ImmortalRoad.rank()?s.xp+' / '+required():i<ImmortalRoad.rank()?'✓ Đã qua':'Chưa đến')+'</small></div>').join(''):phases.map((n,i)=>'<div class="'+(i===s.phase27?'now':i<s.phase27?'past':'')+'"><b>'+Glossary.mark('phase'+i,n)+'</b><small>'+(i<s.phase27?'✓ Đã qua':i===s.phase27?s.xp+' / '+goal(s.level,i):goal(s.level,i)+' tu vi')+'</small></div>').join('');
   const motes=Array.from({length:20},(_,i)=>'<i style="left:'+(6+i*43%90)+'%;animation-delay:-'+(i*.39).toFixed(2)+'s;animation-duration:'+(4+i%5)+'s"></i>').join('');
   const extra=wMode()?p.options.slice(2).map((o,j)=>row('choose:'+(j+2),'book',esc(o.t),o.lock||o.sub||'1 năm',!!o.lock)).join(''):seaMode()?row('tab-deep','mountain','Tháp Chìm','Tầng '+s.sea.abyss+'/6'):'';
   return '<div class="hall27"><div class="sanctum27">'+
    '<section class="sun27" aria-label="Nhân vật đang ngồi thiền"><div class="mist27">'+motes+'</div><div class="altar27">'+formation()+Avatar24.draw(s.pack.worn,s.race||0,Gear.items,true)+'</div>'+
    '<div class="breath27"><i></i><i></i><i></i></div>'+
    (ready&&!terminal?btn('level',Haven.rising()?'Thăng cấp':'Đột Phá','','ascend27'):'')+
    '<div class="caption27"><b>'+esc(s.name)+'</b><small>'+esc(paths[s.path][0])+' · '+s.age+' / '+Stats.life()+' tuổi</small></div></section>'+
    '<div class="practice27"><div class="realm27"><div><small>'+(ImmortalRoad.rank()?'TIÊN LỘ　'+ImmortalRoad.rank()+' / 3':'ĐẠI CẢNH GIỚI　'+(s.level+1)+' / 7')+'</small><h2>'+Glossary.mark('realm',ImmortalRoad.rank()?title():realm(s.level,s.phase27))+'</h2></div><div class="lampTools">'+btn('spirit26','Đạo đồ','shard','grimoire27')+LampPanel.button()+GatePaths.act('book','Đường tu')+'</div></div>'+
    '<div class="steps27">'+chips+'</div><div class="dest27"><span>'+nextText+'</span><span>'+Glossary.mark('breath','Linh tức')+' <b>'+Spirit26.energy()+' / '+cap+'</b></span></div>'+
    '<div class="status27">'+(ready&&!terminal?lock()||(Haven.rising()?'Đã đủ điều kiện · Chọn Thăng cấp.':'Đã đầy tu vi · Chọn Đột Phá để đấu thiên kiếp.'):terminal&&ImmortalRoad.next()?ImmortalRoad.why(ImmortalRoad.current())||'Mở Tiên lộ để qua cầu sao.':badge)+'</div>'+
    (!s.level&&s.dao.main<0?'<div class="goal34"><span><b>Vượt đại cảnh đầu tiên</b><small>Qua ba kỳ và học một công pháp. '+(Dao.owned().length?'Bạn đã có bí kíp. Mở Công pháp và chọn bộ chính.':'Đổi bí kíp tại tông môn hoặc vượt thử thách Đại cơ duyên.')+'</small></span>'+btn(Dao.owned().length?'dao':'tab-guild',Dao.owned().length?'Học ngay':'Tông môn','next')+'</div>':'')+
    '<div class="retreat27"><h3>'+Glossary.mark('rest','Bế quan')+'</h3><small>'+(ready?'Đã đầy tu vi':'Năm tới +'+retreatGain()+' tu vi')+'</small><div>'+[1,3,5,10].map(n=>btn(n===1?(wMode()?'choose:0':seaMode()?'choose:2':'act:0'):'retreat:'+n,n+' năm','','',ready)).join('')+'</div></div>'+
    '<div class="actions27">'+row('treatmentOpen','pill','Dưỡng thương',heal.label,!!heal.lock)+row('exercise','atk','Diễn võ','Mộc nhân bậc '+((s.chron.drills||0)+1)+' · 4 tháng')+row('tab-study','leaf','Rèn căn cốt','Chọn một trong sáu chỉ số để rèn luyện')+row('dao','book','Công pháp',s.dao.main<0?'Chưa chọn bộ chính':Dao.names[s.dao.main])+
    (ready&&!terminal?row('refine27','back','Tán công trọng tu',s.refined27?'Đã trọng tu kỳ này':'Đổi tu vi kỳ này lấy +1 Căn cơ',s.refined27):'')+extra+'</div>'+Deeds.panel('train')+'</div></div></div>'
 }
 // Only new opponents are scaled, after their intrinsic realm is known.
 function strengthen(b,l){
   const health=[110,115,122,132,142,152,165],power=[110,114,118,122,125,128,132];
   b.max=b.hp=Math.round(b.max*health[l]/100);
   b.power=Math.round(b.power*power[l]/100);
   return b
 }
 function scale(b,l){
   if(b.turn||b.hp!==b.max||b.tag==='promise30'||l<2)return;
   const start=Math.min(l,s.legacy27||0);
   const hp=[1,1,1.15,1.6,2.4,3.7,6.4],atk=[1,1,1.2,1.8,2.8,4.6,8];
   b.max=b.hp=Math.round(b.max*hp[l]/hp[start]);
   b.power=Math.round(b.power*atk[l]/atk[start])
 }
 return {passGate,init,valid,armor,need:required,goal,title,next,last,major,thunder,block,cost,lock,panel,handle,show,trial,scale,strengthen,pointButton,pointsLeft,effect,formation}
})();

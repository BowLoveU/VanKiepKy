'use strict';
const SkyContest=(()=>{
 const title=id=>SkyLand.names[id];
 const place=i=>esc(Road.all()[i]);
 const names=['Liên Hoa Quy Nguyên','Tàn Dương','Kim Phiến Đoạt Khí','Kim Chung','Tinh Tú','Hàn Sương','Trúc Sinh','Tiêu Dao','Mai Ảnh','Huyền Trận',...SkyRoster.rows.map(r=>r.skill)];
 const skills=['Hồi 6% máu tối đa','Hút lại nửa sát thương nếu đánh trúng','Lấy đi 1 khí khi đánh trúng','Dựng Kính Hồi Quang','Khóa đan 1 lượt nếu đánh trúng khi đan sẵn sàng'];
 function preview(roster=SkyRace.roster()){
   const nearby=roster.filter(r=>r.site===Road.here()).length;
   return 'Dẫn đầu · '+roster[0].name+' · '+nearby+' ở đây'
 }
 const find=n=>SkyRace.roster().find(x=>x.npc===n);
 const here=r=>r.site===Road.here();
 let selected=-1,filter=7,owner,opening=0,boardTop=0;
 function boat(site){
   return SkyLand.placed(5)&&s.haven.ferrySeason!==Math.floor((s.age-s.haven.born)/12)&&site!==Road.here()?btn('skyBoat:'+site,'Đò trăng · Tức thời','boat'):''
 }
 function site(i){
   const x=SkyRace.wild().find(x=>x.site===i),near=i===Road.here();
   const relic=!x?'':near?btn('skyStory:'+x.id,'Vào truyện · '+title(x.id),'mountain','local25 hot25',Road.compulsory()):
     '<p class="skyTrack">'+title(x.id)+' · Còn '+SkyRace.left()+' năm</p>'+boat(i);
   return relic+SkyRace.roster().filter(r=>r.site===i).map(r=>btn('skyVisit:'+r.npc,(near?'Gặp ':'Xem ')+r.name+' · '+realms[r.level],'crown','local25 skyVisitor',Road.compulsory())).join('')
 }
 function stats(r){
   const l=r.level,rank=Math.min(12,r.merit);
   const hp=Math.floor([220,410,750,1280,2100,3300,5100][l]*(1+rank*.045+r.claims.length*.12));
   const power=Math.floor([19,32,50,74,108,151,210][l]*(1+r.claims.length*.1))+2*rank;
   const step=18+7*l+rank+2*(r.npc%3)+Number(!!r.wind);
   if(Inferno.active())return {...Inferno.opponent(true),step};
   const growth=1+(r.growth||0)/100;
   const max=Math.round(hp*(2.5+l*.1)*growth);
   const stats=Stage27.strengthen({max,power:Math.round(power*(2+l*.08)*growth),step},l);
   // Compare to a same-realm roaming encounter at maximum envy, not the player's gear.
   const base=roamingStats(),foe=Clash.preview(base.max,base.power,'fixed',{level:l,score:100});
   stats.hp=stats.max=Math.max(stats.max,Math.ceil(foe.max*(1.25+rank*.045+r.claims.length*.12)*growth));
   stats.power=Math.max(stats.power,Math.ceil(foe.power*(1.15+r.claims.length*.1)*growth)+2*rank);
   return stats
 }
 function display(html,keep=false){
   const y=keep?dlg.scrollTop:0;
   owner=s;modal='skyRace';
   dlg.innerHTML=html;
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=y
 }
 function board(restore=false){
   selected=-1;
   const list=SkyRace.roster(),mine=s.level;
   const tabs=[mine,7,...realms.map((_,i)=>i).filter(i=>i!==mine)].map(l=>
    '<button data-do="skyFilter:'+l+'" aria-pressed="'+(filter===l)+'">'+(l===7?'Tất cả':(l===mine?'<i>Cùng bậc ·</i> ':'')+realms[l])+' <span>'+(l===7?list.length:list.filter(r=>r.level===l).length)+'</span></button>').join('');
   const rivals=list.filter(r=>filter===7||r.level===filter).map((r,j)=>{
     const {hp,power}=stats(r);
     return '<article><button data-do="skyVisit:'+r.npc+'"><span class="rivalNo">'+(j+1)+'</span>'+SkyPortraits.mini(r.npc)+
       '<span class="rivalWho"><b>'+r.name+'</b><small>'+realms[r.level]+' · '+r.merit+' điểm</small><small>'+combatNumber(hp)+' máu · '+combatNumber(power)+' công</small></span>'+
       '<span class="rivalWhere">'+(here(r)?'Gặp tại đây':place(r.site))+'<small>'+(r.seeking?'Đang thu cảnh':r.defeated?'Đã mất danh hiệu':r.claims.length?r.claims.length+' Thiên cảnh':'Xem hồ sơ')+'</small></span></button></article>'
   }).join('');
   const news=(s.haven?.race?.news||[]).map(t=>'<p>'+esc(t)+'</p>').join('');
   display('<section class="skyRanks"><header><h2>Bảng Thiên kiêu</h2>'+ib('close','close','Đóng')+'</header>'+
     '<p>'+list.length+' Thiên kiêu · Gặp tại chỗ để kết bạn, giao dịch hoặc khiêu chiến.</p><nav class="skyLevels">'+tabs+'</nav>'+
     '<details><summary>Tin tranh đoạt, giao dịch và thứ hạng</summary>'+news+'<p>Giữ mỗi cảnh được 3 điểm. Giành cơ duyên hoặc thu cảnh thêm 1 điểm. Khi bằng điểm, bậc cao xếp trước. Hành tung thường đổi mỗi 3 năm.</p></details>'+
     (s.skyTitles?.length?'<p class="skyHeld">Ngươi đã đoạt '+s.skyTitles.length+' danh hiệu trong kiếp này.</p>':'')+(rivals||'<p>Chưa có ai ở bậc này. Chọn Tất cả để tìm đối thủ.</p>')+'</section>')
   if(restore)dlg.scrollTop=boardTop
 }
 const titleJade=r=>Ferry.active()&&r.level>=4&&Ferry.balance()<999999;
 function challenge(r){
   const lock=s.age+1>=Stats.life();
   const fights=r.claims.map(x=>btn('skyDuel:'+x.id,'Đoạt '+title(x.id),'atk','',lock)).join('')+
    (r.defeated?'':btn('skyTitle:'+r.npc,'Đoạt danh hiệu'+(titleJade(r)?' · +1 Thiên ngọc':''),'crown','',lock));
   const trials=SkyTrials.panel(r,stats(r),lock);
   const limit=r.defeated||titleJade(r)?'':'<small>'+(Ferry.balance()>=999999?'Túi ngọc đã đầy.':'Cả hai cần đạt bậc 5 để nhận 1 Thiên ngọc khi đoạt danh hiệu.')+' Mỗi danh hiệu chỉ đoạt được một lần.</small>';
   return '<section class="skyChallenge"><h3>Khiêu chiến · 1 năm</h3><small>'+(lock?'Không đủ thọ nguyên.':'Thua vẫn sống, mất máu và đan đã uống.')+'</small>'+DuelTactics.select(opening)+'<div>'+fights+'</div>'+limit+trials+'</section>'
 }
 function profile(r,note=''){
   selected=r.npc;
   const n=r.npc,{hp,power,step}=stats(r);
   const goal=r.seeking?'Sắp thu cảnh · Còn '+SkyRace.left()+' năm':r.target?'Đang tranh '+esc(r.target):'Đang tìm '+SkyRace.wants[n].toLowerCase();
   const info='<div class="skyVitals"><b>'+combatNumber(hp)+' máu</b><b>'+combatNumber(power)+' công</b><b>'+step+' thân pháp</b></div>'+
    SkyPractice.study(n)+BattleChoices.hint(n)+'<p><b>'+names[n]+'</b> · '+skills[n%5]+' vào lượt địch thứ '+(n<5?'2, 5, 8…':'3, 6, 9…')+'</p>'+
    SealLaw.preview(r.npc,r.level)+RivalArts.description(r,here(r))+'<p>Thế trận · Lượt 2, 6, 10… chọn đúng đòn để phá thế. Còn từ 40% máu trở xuống, đối thủ tăng 20% công.</p>'+'<small>'+goal+' tại '+place(r.site)+' · '+r.merit+' điểm</small>';
   const remote='<div class="skyTravel">'+btn('skySeek:'+n,'Đến '+place(r.site),'map','primary')+
     '<small>Gặp mặt để tương tác · '+r.claims.length+' Thiên cảnh. Kỳ di chuyển tới sau '+SkyRace.travelLeft()+' năm.</small></div>';
   display('<section class="skyProfile p'+n+'"'+SkyPortraits.palette(n)+'><header>'+btn('skyRace','Bảng Thiên kiêu','back')+ib('close','close','Đóng')+'</header>'+
    SkyPortraits.hero(n,r.name,realms[r.level]+' · '+(r.defeated?'Đã mất danh hiệu':Chronicle.rivalTitle(n)))+
    '<div class="skyProfileBody">'+info+(note?'<p class="skyReply" role="status">'+esc(note)+'</p>':'')+
    (here(r)?challenge(r)+SkyBonds.panel(n):remote)+'</div></section>',!!note)
 }
 function duel(r,id,trial){
   const rematch=id===-2;
   const eligible=target=>rematch?SkyTrials.available(target,trial):id===-1?!target.defeated:target.claims.some(x=>x.id===id);
   if(s.age+1>=Stats.life()||!eligible(r))return;
   const stance=opening;
   const prize=rematch?'ấn '+SkyTrials.name(trial):id<0?Chronicle.rivalTitle(r.npc):title(id);
   const rules=rematch?SkyTrials.prompt(trial,stats(r)):'';
   askGame('Đoạt '+prize+' từ '+r.name+'?',rules+DuelTactics.openingText(stance)+' Tốn 1 năm. Thua vẫn sống nhưng mất máu và đan đã dùng. '+HeavenWard.warning,'Giao đấu · 1 năm',()=>{
     if(!active()||!ready()||selected!==r.npc||s.age+1>=Stats.life())return;
     const current=find(selected);
     if(!here(current)||!eligible(current))return;
     engage(current,id,stance,trial)
   },12)
 }
 function engage(r,id,stance=0,trial){
   dlg.close();
   prepareDuel(r,id,stance,trial);
   Desk.refresh()
 }
 // The auction must persist payment and the pending duel before leaving its dialog.
 function prepareDuel(r,id,stance=0,trial){
   const rematch=id===-2;
   s.excursion=null;
   if(s.haven)SkyRace.init();
   fight(r.name,false);
   const b=s.battle,enemy=stats(r),mine=Stats.values()[1];
   const {step,hp,power}=rematch?SkyTrials.stats(enemy):enemy;
   if(rematch)b.trial={id:trial};
   Object.assign(b,{hp,max:hp,power,tag:'skyRival',daoRival:{},prize:id,rival:r.npc,pattern:r.npc%5,rivalSky:r.claims.map(x=>x.id)});
   delete b.newFoe28;
   b.law18=RealmLaws.npc(r.name,r.level);
   if(r.level>=5)b.seals24=SealLaw.rival(r.npc,r.level);
   b.style19=LawStyles.current();
   DuelTactics.create(b,SkyRoster.stance(r.npc));
   DuelTactics.enter(b,stance);
   b.flow22={hero:0,foe:0,shield:1,mine,step,first:SkyLand.placed(7)||mine>=step&&!b.rivalSky.includes(7),level:r.level,counter:{tier:r.merit>=3||r.level>=3?3:2,ready:b.rivalSky.includes(3)}};
   if(r.level>=4)b.wardQi=1;
   Spirit26.enterBattle(b)
 }
 function counter(b,taken,lines){
   RivalArts.release(b,taken,lines);
   const n=b.rival,f=b.flow22;
   if(f.foe%3!==(n<5?1:2))return;
   const style=n%5;
   let note='';
   if(style<=1){
     const heal=CombatEffects.recovery(b,style?Math.floor(taken/2):Math.ceil(b.max*.06));
     if(heal){b.hp+=heal;note='hồi '+heal+' máu'}
   }else if(style===2&&taken&&b.qi){b.qi--;note='mất 1 khí'}
   else if(style===3&&f.counter){CombatEffects.raiseMirror(f.counter);note='dựng Kính Hồi Quang'}
   else if(style===4&&taken&&!f.pillWait){f.pillWait=1;note='khóa đan 1 lượt'}
   if(note)lines.push(names[n]+' · '+note)
 }
 function finish(b,won){
   if(s.battle!==b)return;
   BattleChoices.learn(b,won);
   s.battle=null;s.hp=Math.max(1,s.hp);
   if(won){
     const injury=Math.min(s.hp-1,Math.floor(s.max*.05));
     const pupil=SkyPractice.init().pupils[b.rival];
     const lost=Math.min(pupil.xp,40);
     s.hp-=injury;pupil.xp-=lost;
     log('Thiên Hộ · Lưỡng thương','Ngươi mất '+injury+' máu. '+b.name+' mất '+lost+' tu vi trước khi tu luyện tiếp.')
   }
   if(b.trial){SkyTrials.finish(b,won);return}
   if(b.prize===SkyAuction.duelPrize){SkyAuction.settle(b,won);return}
   const honour=b.prize===-1,prize=honour?Chronicle.rivalTitle(b.rival):title(b.prize);
   const took=won&&(honour?!s.skyTitles?.includes(b.rival):SkyRace.award(b.prize));
   const jade=took&&honour&&titleJade(b.flow22);
   if(took){
     s.won++;
     if(jade)Ferry.topUp(Ferry.balance()+1);
     if(honour){(s.skyTitles??=[]).push(b.rival);Chronicle.winRival(b.rival)}
   }
   Life.year(took?'Đoạt '+prize:'Bại dưới tay '+b.name,took?b.name+' giao ấn. '+prize+(honour?' · Chọn trong Nhân vật → Danh hiệu.'+(jade?' • Thiên ngọc +1':''):' đã về kho Phúc địa.'):'Ngươi thu binh, chưa lấy được '+prize+'.',{})
 }
 function travel(i,instant){
   if(dlg.open)dlg.close();
   if(instant){
     s.haven.ferrySeason=Math.floor((s.age-s.haven.born)/12);
     Road.reset();
     if(Free.active())Free.move(i);else{s.land=i;s.hike=0}
     s.roadTarget=null;s.excursion=null;Road.mark();
     log('Bến Trăng Non','Đò trăng đưa ngươi đến '+Road.at()+'.'+HiddenRealms.discover());
     save()
   }
   Desk.go('tab-map');render();Road.details(i)
 }
 const active=()=>owner===s&&dlg.open&&modal==='skyRace';
 const ready=()=>mode==='play'&&alive()&&!s.battle&&!Road.compulsory()&&!s.outcome16&&!s.victory18&&!s.wander?.scene24&&!s.thunder27;
 function go(id,i){
   if(!ready())return true;
   if(id==='skyRace'&&(!dlg.open||active())){
     if(!active())filter=s.level;
     board(active()&&selected>=0)
   }else if(id==='skyFilter'&&active()&&sane(i,8)){filter=i;board()}
   else if(id==='skyVisit'&&sane(i,SkyRace.names.length)&&(active()||!dlg.open||modal==='province')){
     if(!active())filter=s.level;
     boardTop=active()&&selected<0?dlg.scrollTop:0;
     opening=0;profile(find(i))
   }else if(id==='skyBoat'&&(!dlg.open||modal==='province')&&SkyRace.wild().some(x=>x.site===i)&&boat(i))travel(i,true);
   else if(active()&&selected>=0){
     const r=find(selected);
     if(id==='skySeek'&&i===selected&&!here(r))travel(r.site,false);
     if(!here(r))return true;
     if(id==='skyTrial'&&sane(i,3))duel(r,-2,i);
     if(id==='skyOpening'&&sane(i,SkyTrials.mastered()?4:3)){
       const box=dlg.querySelector('.openingChoice');
       if(!box)return true;
       opening=i;
       box.outerHTML=DuelTactics.select(i);
       dlg.querySelector('[data-do="skyOpening:'+i+'"]').focus({preventScroll:true})
     }
     if(id==='skyDuel'&&sane(i,15))duel(r,i);
     if(id==='skyTitle'&&i===r.npc)duel(r,-1);
     if(id.startsWith('skyBond')){
       const note=SkyBonds.go(id,i,selected);
       save();render();profile(r,note)
     }
   }
   return true
 }
 return {engage,prepareDuel,preview,site,go,finish,counter,stats}
})();

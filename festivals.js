'use strict';
const Festivals=(()=>{
 const names=['Đệ Nhất Nhân Tây vực','Đệ Nhất Nhân Đông vực','Đệ Nhất Nhân Đại Cảnh giới'];
 const periods=[20,50,100];
 const stances=['Trảm','Thủ','Phá'];
 const verses=['Kiếm dựng trên vai','Song chưởng khép trước ngực','Hạ thấp trọng tâm'];
 const count=FestivalCast.cast.length;
 const money=n=>n.toLocaleString('vi-VN');
 const state=()=>s.festival17?.year===s.age?s.festival17:null;
 const bracket=k=>state()?.cups[k];
 const record=()=>state()||(s.festival17={year:s.age,cups:[null,null,null],locals:[]});
 const open=k=>s.age%periods[k]===0;
 const prize=(k,level)=>{
   const unit=(level+1)*[1,2,30][k];
   return {coin:400*unit,pill:unit}
 };
 const reward=(k,level)=>{
   const p=prize(k,level);
   return money(p.coin)+' linh thạch · '+p.pill+' linh đan'
 };
 function valid(r){
   if(!r)return true;
   if(!FestivalCast.valid(r))return false;
   const x=r.festival17;
   if(x===undefined)return true;
   if(!x||r.campaign!==3||!sane(x.year,r.age+1)||x.year<16||!Array.isArray(x.cups)||x.cups.length!==3||
      !Array.isArray(x.locals)||x.locals.length>count||new Set(x.locals).size!==x.locals.length||!x.locals.every(v=>sane(v,count)))return false;
   return x.cups.every((c,k)=>c===null||c&&x.year%periods[k]===0&&sane(c.level,7)&&Array.isArray(c.foes)&&
    LawMandate.valid(c)&&LawStyles.valid(c.style19)&&(c.dao18===undefined||c.dao18===1)&&(c.laws18===undefined||c.laws18===1)&&(c.roundStart===undefined||sane(c.roundStart,c.turn+1))&&c.foes.length===7&&c.foes.every(row=>Array.isArray(row)&&row.length===2&&sane(row[0],count+SkyRace.names.length)&&sane(row[1],7)&&
    (k!==2||row[1]===c.level))&&new Set(c.foes.map(row=>row[0])).size===7&&sane(c.round,4)&&sane(c.turn,120)&&
    sane(c.hero,201)&&sane(c.enemy,201)&&sane(c.edge,4)&&sane(c.force,12)&&typeof c.last==='string'&&c.last.length<450&&
    (c.round===3?c.enemy===0&&c.hero>0:c.enemy>0))
 }
 function annual(){
   if(!Free.active())return;
   if(s.festival17&&s.festival17.year!==s.age)delete s.festival17;
   const available=names.filter((_,k)=>open(k));
   if(available.length)log('Trống khai đài',available.join(' · ')+'. Mở Địa đồ → Giải Tam vực để ghi danh trong năm nay.')
 }
 // Mix the public season, entrant ID and journey seed. Opening the list never
 // consumes a random draw, and registered opponents remain fixed on reload.
 function seed(id,k){
   let n=(s.fairSeed||37)^Math.imul(0x7a54c27d,s.age*3+k)^Math.imul(0x2c1b3c6d,id+1);
   n=Math.imul(n^(n>>>16),0x297a2d39);
   return (n^(n>>>15))>>>0
 }
 function field(k){
   const stars=SkyRace.roster().map(p=>({id:count+p.npc,name:p.name,level:p.level,role:'Thiên kiêu',strength:Math.min(15,p.merit)}));
   return FestivalCast.cast.concat(stars).map(p=>({...p,score:seed(p.id,k)%100+3*p.level+(p.strength||0)}))
    .sort((a,b)=>b.score-a.score||a.id-b.id)
 }
 const person=id=>id<count?FestivalCast.cast[id]:{name:SkyRace.names[id-count],role:'Thiên kiêu'};
 const pool=(all,k,l)=>k===2?all.filter(p=>p.level===l):all;
 function enter(k){
   const top=pool(field(k),k,s.level).slice(0,7);
   const foes=[6,1,5,0,4,2,3].map(j=>[top[j].id,top[j].level]);
   const force=Math.min(11,Math.floor((s.atk+Stats.values()[1])/16));
   const cup={level:s.level,foes,round:0,turn:0,edge:0,force,dao18:1,laws18:1,mandate22:true,style19:LawStyles.current(),last:'Hạ đối thủ bằng ba thế khắc chế. Thắng ba trận để đoạt giải.'};
   startRound(cup,k);record().cups[k]=cup;
   log('Ghi danh · '+names[k],realms[cup.level]+' · Còn ba trận để đoạt giải.');
   return true
 }
 const maxHero=c=>94+c.force*4+c.level*4;
 const maxEnemy=(c,[id,l])=>82+l*6+8*c.round+(id>=count?8:0);
 function duels(c,k){
   function victor(a,b){
     const points=row=>row[1]*3+seed(row[0]+10000,k)%45;
     return points(a)>=points(b)?a:b
   }
   const [a,b,d,e,f,g,h]=c.foes;
   return [a,victor(b,d),victor(victor(e,f),victor(g,h))]
 }
 function startRound(c,k){
   delete c.heroLife22;delete c.foeLife22;
   c.hero=maxHero(c);c.edge=0;
   if(c.laws18&&c.round)c.roundStart=c.turn;
   c.enemy=maxEnemy(c,duels(c,k)[c.round])
 }
 const nextStyle=(c,k,id)=>seed(id+c.turn*1000,k)%3;
 function technique(c,foe){
   const [id,level]=foe;
   if(!c.dao18||id<count||c.turn%4!==1)return null;
   const skill=DaoMaster.pick(id-count,level,c.turn);
   return {name:DaoMaster.moves[skill][0],...DaoMaster.plan(skill,c.enemy,maxEnemy(c,foe),c.hero,maxHero(c),8+2*level,c.turn)}
 }
 function techniqueTerms({bonus,cost,heal,guard}){
   return [
     cost&&'dùng '+cost+' thể lực',heal&&'hồi '+heal+' thể lực',
     guard&&'giảm '+guard+'% đòn tới',bonus&&'đánh thêm '+bonus+' điểm'
   ].filter(Boolean).join(' · ')||'Giữ thế hiện tại'
 }
 const festivalLaws=(c,foe)=>LawMandate.resolve(LawMandate.mine(),LawMandate.opponent(enemyLaw(c,foe),foe[1]));
 const enemyLaw=(c,[id,level])=>c.dao18&&c.laws18?RealmLaws.npc(person(id).name,level):undefined;
 function exchange(k,c,move){
   const foe=duels(c,k)[c.round], [id,l]=foe, style=nextStyle(c,k,id);
   if(move===3&&c.edge<3)return false;
   const counter=(style+1)%3===move;
   const art=technique(c,foe),cast=art&&!counter&&move!==3?art:null;
   if(cast)c.enemy=Math.min(maxEnemy(c,foe),Math.max(1,c.enemy-cast.cost)+cast.heal);
   const hit=move===3?70:counter?31:move===style?16:7;
   const loss=move===3?0:counter?3:move===style?12:23;
   const sides=c.mandate22?festivalLaws(c,foe):null;
   const law=enemyLaw(c,foe),[mine,theirs]=sides?LawMandate.wards(sides,law,c.style19):law===undefined?[[],[]]:RealmLaws.pair(law,c.style19);
   const turn=c.turn-(c.roundStart||0)+1;
   const me={hp:c.hero,max:maxHero(c),turn,laws:mine};
   const other={hp:c.enemy,max:maxEnemy(c,foe),turn,laws:theirs};
   const attack=Math.floor((hit+c.force+c.level)*(100-(cast?.guard||0))/100);
   const lawNotes=[];
   const strike=sides?LawMandate.amount(sides[0],me,other):0;
   const dealt=Math.min(c.enemy,RealmLaws.damage(attack,me,other,lawNotes)+strike);
   if(strike)lawNotes.push('Pháp tắc +'+strike);
   if(sides&&dealt===c.enemy)c.enemy+=LawMandate.rescueHp(c,sides[1],1,other.max,lawNotes);
   c.enemy-=dealt;c.turn++;
   c.edge=move===3?0:Math.min(3,c.edge+Number(counter));
   const bonus=c.enemy?cast?.bonus||0:0;
   other.hp=c.enemy;
   const riposte=sides&&c.enemy?LawMandate.amount(sides[1],other,me):0;
   const taken=c.enemy?Math.min(c.hero,RealmLaws.damage(loss+(move===3?0:l)+bonus,other,me,lawNotes)+riposte):0;
   if(riposte)lawNotes.push('Pháp tắc địch +'+riposte);
   if(sides&&taken===c.hero)c.hero+=LawMandate.rescueHp(c,sides[0],0,me.max,lawNotes);
   c.hero-=taken;
   c.last=(move===3?'Liên kiếm':stances[move])+' gặp '+stances[style]+' · Đánh trúng '+dealt+' điểm, mất '+taken+' điểm.';
   if(art)c.last+=cast?' '+art.name+' · '+techniqueTerms({...cast,bonus})+'.':' Đã hóa giải '+art.name+'.';
   if(lawNotes.length)c.last=(c.last+' '+lawNotes.join(' · ')+'.').slice(0,390);
   if(!c.hero){
     c.last+=' Dừng bước trước '+person(id).name+'.';
     log(names[k],c.last)
   }else if(!c.enemy){
     c.round++;c.last+=' Thắng '+person(id).name+'.';
     if(c.round===3){
       const pay=prize(k,c.level);
       s.coin+=pay.coin;s.pill+=pay.pill;
       log('Đoạt giải · '+names[k],realms[c.level]+' · +'+reward(k,c.level))
     }else startRound(c,k)
   }
   return true
 }
 let owner,area,target,current,year;
 function panel(k){
   if(!Free.active()||!sane(k,10))return '';
   const due=names.filter((_,i)=>open(i)&&!finished(bracket(i))).length;
   const next=Math.min(...periods.map(n=>n-s.age%n));
   return '<section class="festLinks">'+btn('festList:'+k,'<b>Gặp cư dân · '+FestivalCast.seen(k)+'/28</b><small>'+FestivalCast.stock(k)+'</small>','pair')+
    btn('festOpen:'+k,'<b>Giải Tam vực</b><small>'+(due?due+' giải đang mở':'Kỳ tới · '+(s.age+next)+' tuổi')+'</small>','crown',due?'festLive':'')+'</section>'
 }
 const finished=c=>c&&(!c.hero||c.round===3);
 const roundName=['Tứ kết','Bán kết','Chung kết'];
 function show(title,body,focus,theme=''){
   modal='festivals';
   dlg.innerHTML='<section class="festWindow '+theme+'"><header class="spread modalHead"><h2 tabindex="-1">'+title+'</h2>'+ib('close','close','Đóng')+'</header>'+body+'</section>';
   if(!dlg.open)dlg.showModal();
   const dest=focus&&dlg.querySelector('[data-do="'+focus+'"]:not([disabled])');
   (dest||dlg.querySelector('h2')).focus({preventScroll:true});
   dlg.scrollTop=0
 }
 function lobby(){
   target=current=-1;
   const all=field(0);
   show('Giải Tam vực','<p>Tuổi '+s.age+' · Ghi danh qua truyền trận từ mọi miền, không tốn năm. Mỗi giải một lượt trong năm khai hội.</p>'+
    '<div class="festCards">'+names.map((name,k)=>{
     const c=bracket(k);
     const now=open(k);
     const text=!now?'Xem thể lệ':!c?'Xem đối thủ':finished(c)?'Xem kết quả':'Tiếp tục · '+roundName[c.round];
     return '<article class="festCup fest'+k+'"><small>'+(now?'Đang mở':'Mở lúc '+(s.age+periods[k]-s.age%periods[k])+' tuổi')+' · Mỗi '+periods[k]+' năm</small><h3>'+name+'</h3>'+
      '<p>'+(k===2?'Cùng đại cảnh · '+realms[c?.level??s.level]:'Không giới hạn cảnh giới')+'</p><b>'+reward(k,c?.level??s.level)+'</b>'+
      btn('festCup:'+k,text,'crown',now?'primary':'')+'</article>'
    }).join('')+'</div><p>'+count+' cư dân và '+(all.length-count)+' Thiên kiêu cùng tranh tài. Hạng thưởng tính theo cảnh giới khi đăng ký.</p>')
 }
 function rules(k){
   const all=field(k),level=s.level,list=pool(all,k,level);
   const qualified=list.slice(0,7);
   const champion=k===2?'<details><summary>Bảy hạng thưởng</summary><ul>'+realms.slice(0,7).map((name,i)=>
    '<li>'+name+' · '+pool(all,k,i).length+' người · '+reward(k,i)+'</li>').join('')+'</ul></details>':'';
   const text='Ngươi giữ một suất thách đấu. Bảy người dẫn đầu vòng loại cùng ngươi tranh tứ kết, bán kết rồi chung kết. Mỗi trận dùng thể lực riêng, hồi đầy giữa các trận. Thua không mất sinh lực.';
   show(names[k],'<p>'+text+'</p><p><b>'+realms[level]+' · '+reward(k,level)+'</b></p><div class="festNav">'+
     btn('festJoin:'+k,open(k)?'Ghi danh và lên đài':'Chưa đến kỳ','crown','primary',!open(k))+btn('festBack','Ba giải','back')+'</div>'+
     '<h3>'+(open(k)?'Bảy người vượt vòng loại':'Xếp hạng dự kiến')+'</h3><ol class="festRanking">'+qualified.map(p=>'<li>'+p.name+' · '+realms[p.level]+' · '+p.role+'</li>').join('')+'</ol>'+
     champion+'<details><summary>Danh sách vòng loại · '+list.length+'</summary><ol>'+list.map(p=>'<li>'+p.name+' · '+p.role+' · '+realms[p.level]+' · '+p.score+' điểm</li>').join('')+'</ol></details>')
 }
 function meter(name,hp,max,avatar){
   return '<section><span aria-hidden="true">'+avatar+'</span><b>'+esc(name)+'</b><meter aria-label="Thể lực của '+esc(name)+'" min="0" max="'+max+'" value="'+hp+'"></meter><small>'+hp+' / '+max+'</small></section>'
 }
 function fightView(k,c,focus){
   const rivals=duels(c,k);
   const trail='<ol class="festRanking">'+rivals.map(([id,l],i)=>'<li>'+roundName[i]+' · '+person(id).name+' · '+realms[l]+(i<c.round?' · Thắng':i===c.round&&!c.hero?' · Thua':'')+'</li>').join('')+'</ol>';
   if(finished(c)){
     return show(names[k],'<section class="festCup fest'+k+'"><h3>'+(c.round===3?'Đệ Nhất Nhân · '+esc(s.name):'Dừng tại '+roundName[c.round])+'</h3><p>'+esc(c.last)+'</p>'+
       (c.round===3?'<b>Đã nhận '+reward(k,c.level)+'</b>':'')+'</section>'+trail+btn('festBack','Trở về các giải','back'))
   }
   const foe=rivals[c.round],id=foe[0],p=person(id),style=nextStyle(c,k,id);
   const avatar=Avatar24.draw(s.pack?.worn||Array(9).fill(-1),s.race||0,Gear.items).replaceAll('silk24','festHero');
   const command=n=>'festMove:'+(k*1000+c.turn*4+n);
   const block='<div class="festRing">'+meter(s.name,c.hero,maxHero(c),avatar)+
     '<strong>'+roundName[c.round]+'</strong>'+meter(p.name,c.enemy,maxEnemy(c,foe),FestivalCast.portrait(id))+'</div>';
   const actions='<div class="festMoves">'+stances.map((name,i)=>btn(command(i),'<b>'+name+'</b><small>Khắc '+stances[(i+2)%3]+'</small>')).join('')+
     btn(command(3),'<b>Liên kiếm</b><small>'+c.edge+'/3 lần khắc</small>','','primary',c.edge!==3)+'</div>';
   const art=technique(c,foe);
   const forecast=art?'<br><strong>Tinh chiêu · '+esc(art.name)+'</strong><br>'+esc(techniqueTerms(art))+' · Dùng '+stances[(style+1)%3]+' để hóa giải.':'';
   show(names[k],block+'<p class="festIntent">'+p.role+' · '+realms[foe[1]]+'<br>'+verses[style]+' · Sắp dùng <b>'+stances[style]+'</b>'+forecast+'</p>'+
    actions+(c.mandate22&&festivalLaws(c,foe).some(l=>l.length)?'<details><summary>Pháp tắc hai bên · '+festivalLaws(c,foe)[1].map(x=>x.name).join(', ')+'</summary>'+LawDuel.list(festivalLaws(c,foe),c)+'</details>':RealmLaws.banner(enemyLaw(c,foe),c.style19))+'<p role="status">'+esc(c.last)+'</p><details><summary>Đường tới chung kết</summary>'+trail+'<p>Ba lần khắc chế trong một trận cho phép dùng Liên kiếm, chặn đòn và phản công. Thế lực tăng theo cảnh giới, công lực và thân pháp lúc ghi danh.</p></details>'+
    btn('festBack','Xem giải khác','back'),Number.isInteger(focus)?command(focus%3):null,'festArena fest'+k)
 }
 function cup(k,focus){
   current=k;target=-1;
   const c=bracket(k);
   if(c)return fightView(k,c,focus);
   rules(k)
 }
 function list(k){
   target=current=-1;area=k;
   show('Cư dân · '+Domains.name(k),FestivalCast.roster(k))
 }
 function meet(id){
   target=id;
   show('Gặp gỡ · '+Domains.name(area),FestivalCast.meet(id));
   const line=dlg.querySelector('.festLine');
   Reading.reveal([line],{start:performance.now(),done:false},line)
 }
 function go(id,i){
   if(!id.startsWith('fest'))return false;
   if(!Free.active()||mode!=='play'||!alive()||Road.compulsory()||s.outcome16||s.victory18||s.thunder27)return true;
   if(!dlg.open&&sane(i,10)&&(id==='festOpen'||id==='festList')&&Desk.is('map')){
     owner=s;year=s.age;area=i;
     if(id==='festList')list(i);else lobby();
     return true
   }
   if(!dlg.open||modal!=='festivals'||owner!==s||year!==s.age)return true;
   // Commands carry the current turn. A second click from the previous frame
   // cannot spend a move twice, even after a redraw or a failed local write.
   const command=id+(Number.isSafeInteger(i)?':'+i:'');
   if(!Array.from(dlg.querySelectorAll('button[data-do]:enabled')).some(button=>button.dataset.do===command))return true;
   if(id==='festBack')lobby();
   if(id==='festList'&&i===area)list(area);
   if(id==='festMeet'&&FestivalCast.cast[i]?.region===area)meet(i);
   if(id==='festTrade'&&i===target&&FestivalCast.cast[i]?.region===area&&Domains.here()===area){
     if(tradeOnce(()=>FestivalCast.trade(i,record()))){render();meet(i)}
   }
   if(id==='festCup'&&sane(i,3))cup(i);
   if(id==='festJoin'&&i===current&&sane(i,3)&&open(i)&&!bracket(i)){
     if(tradeOnce(()=>enter(i))){render();cup(i)}
   }
   if(id==='festMove'&&sane(i,3000)&&Math.floor(i/1000)===current){
     const c=bracket(current);
     if(!c||finished(c)||Math.floor(i%1000/4)!==c.turn)return true;
     if(tradeOnce(()=>exchange(current,c,i%4))){
       if(finished(c))render();
       cup(current,i%4)
     }
   }
   return true
 }
 return {panel,go,annual,valid,people:FestivalCast.people}
})();

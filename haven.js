'use strict';
// Rank follows the existing realm. One source of truth also handles mid-phase saves.
const Haven=(()=>{
 const crops=[['Gạo linh',1,[4,4,0]],['Tử sâm',2,[5,1,4]],['Thanh trúc',3,[20,2,0]]];
 const beasts=[['Linh dương',2,[4,0,0,3]],['Bạch hạc',3,[5,0,3,4]],['Tằm ngọc',1,[4,0,0,1]]];
 const labels=['Vật tư','Gạo linh','Dược liệu','Linh tủy'];
 const icons=['bag','leaf','pill','shard'];
 const active=()=>s?.level>=2;
 const maxGrade=13;
 const grade=(level=s?.level,phase=s?.phase27)=>level>=2?Math.min(maxGrade,1+3*(level-2)+phase):0;
 const rising=()=>active()&&grade()<maxGrade;
 const period=n=>n===maxGrade?'Viên mãn':['Sơ kỳ','Trung kỳ','Hậu kỳ'][(n-1)%3];
 const scale=()=>Math.min(3,Math.ceil(grade()/4));
 const title=n=>'Cấp '+n+' · '+period(n);
 const life=()=>s.phase27===2?Stats.growth():10+5*(s.level-2);
 const extraHP=()=>3*(4+2*s.level);
 function init(){
   if(!active())return;
   const h=s.haven??={born:s.age,store:[0,4,0,0],crop:0,animal:0,ticks:[0,0],ward:0,hurt:0,history:[],unread:false};
   HavenClock.init(h);InnerWorld.init(h);return h
 }
 function valid(r){
   const h=r.haven;if(h===undefined)return true;
   return !!h&&r.level>=2&&HavenClock.valid(r)&&validProjects(h,r.level)&&InnerWorld.valid(r,h.world)&&HavenSteward.valid(r)&&SkyLand.valid(r)&&SeasonHome.valid(r)&&EstatePaths.valid(r)&&SkyAuction.valid(r)&&sane(h.born,r.age+1)&&h.born>=16&&sane(h.crop,3)&&sane(h.animal,3)&&
    Array.isArray(h.store)&&h.store.length===4&&h.store.every(v=>sane(v,1000000))&&
    Array.isArray(h.ticks)&&h.ticks.length===2&&sane(h.ticks[0],crops[h.crop][1])&&sane(h.ticks[1],beasts[h.animal][1])&&
    sane(h.ward,4)&&sane(h.hurt,11)&&typeof h.unread==='boolean'&&Array.isArray(h.history)&&h.history.length<=6&&h.history.every(t=>typeof t==='string'&&t.length<360)
 }
 const cost=(n=grade())=>[12+n*6,0,0,2+n*2];
 const describe=items=>items.map((n,i)=>n?labels[i]+' '+n:'').filter(Boolean).join(' · ');
 const enough=items=>items.every((n,i)=>init().store[i]>=n);
 const consume=items=>items.forEach((n,i)=>{init().store[i]-=n});
 function forecast(){
   const h=init(),name=HavenClock.event();
   return (h.clock.passed?'Đã vượt '+name+' · Lần kế tiếp':name)+' sau '+HavenClock.fmt(HavenClock.left())+' năm trong giới (còn '+HavenClock.remaining()+' năm bên ngoài)'
 }
 function lock(){
   if(!rising())return '';
   if(!init().clock.passed)return 'Cần vượt '+forecast();
   return enough(cost())?'':'Cần '+describe(cost())+' trong kho Phúc địa'
 }
 function imminent(age=s.age){
   if(!active())return false;
   init();return HavenClock.remaining()===age-s.age+1
 }
 function notice(){
   if(!active())return '';
   const h=init();
   if(HavenClock.remaining()<=2)return 'Sắp tới '+HavenClock.event().toLowerCase();
   if(h.unread)return 'Có tin độ kiếp';
   if(h.steward?.jar===5)return 'Chum đan đã chín';
   return rising()&&h.clock.passed&&s.xp>=Stage27.need()?'Kiểm tra điều kiện thăng Phúc địa':''
 }
 const defenseCap=()=>98-4*(s.level-2);
 function odds(sky,years=1){
   const h=init(),rank=s.level-2;
   const defense=Math.min(16,Math.floor(Stats.values()[2]/3))+h.ward*17+(h.ward&&built(h,7)?4:0)+(h.animal===1?6:0)+(InnerWorld.star(2,years)?12:0)+10*InnerWorld.law(35,years);
   const base=Math.min(defenseCap(),Math.max(5,(sky?25:42)-rank*6+defense+h.clock.miss*7));
   return h.steward?.storm?Math.max(1,base-12):base
 }
 const risk=(sky,years=1)=>{
   const guard=InnerWorld.law(2,years),rank=s.level-2;
   return {loss:((sky?44:24)+6*rank)/(guard?2:1),hurt:(sky?6:3)+rank-Number(guard),wound:((sky?38:18)+6*rank)/(guard?2:1)}
 };
 function calamity(h,sky){
   if(!sky){
     const {loss,hurt}=risk(false);
     h.incoming={loss,hurt,cut:Tribulation.reduction(odds(false))};
     s.log[0].body+=' • Tiểu kiếp kéo đến. Hãy giao đấu để bảo vệ Phúc địa.';
     return
   }
   return settle(h,sky,Ritual.test(odds(sky)))
 }
 function resolveTrial(won){
   const h=init();
   if(!h.incoming)return;
   log(won?'Qua tiểu kiếp':'Vỡ hộ trận','Quyết đấu với lôi linh.');
   settle(h,false,{win:won,text:won?'Thắng trận.':'Thua trận, còn 1 sinh lực.'});
   HavenClock.settle(h,won);
   delete h.incoming
 }
 function settle(h,sky,die){
   const won=die.win;
   h.ward=0;
   let line=s.age+' tuổi · '+HavenClock.event()+' · '+die.text+' ';
   if(won){
     const n=(sky?10:3)*scale()*(h.steward?.storm?2:1);h.store[3]+=n;
     line+='Giữ vững '+InnerWorld.name().toLowerCase()+'. Linh tủy +'+n+'.'+InnerWorld.reward(h,sky)
   }else{
     const r=sky?risk(true):h.incoming,loss=HavenSteward.protect(h,r.loss);
     consume(loss);h.hurt=r.hurt;
     const wound=sky?Math.min(s.hp-1,Math.ceil(s.max*r.wound/100)):0;
     s.hp-=wound;
     line+='Vỡ trận. Mất '+(describe(loss)||'0 vật tư')+(sky?' · Sinh lực −'+wound:'')+'. Giảm một nửa sản lượng trong '+h.hurt+' năm trong giới.'
   }
   line+=HavenSteward.settle(h,won);
   h.unread=true;h.history.unshift(line);h.history.length=Math.min(6,h.history.length);
   s.log[0].body+=' • '+line;return won
 }
 const output=(row,half)=>row[2].map((n,i)=>Math.floor(n*scale()/(half?2:1))+Number(!half&&row===crops[1]&&i===2&&built(s.haven,4)));
 function produce(h,years){
   ImmortalRoad.harvest(h);
   if(!h.seasons?.dark)SkyLand.harvest(h);
   function tick(row,j){
     if(++h.ticks[j]<row[1])return;
     h.ticks[j]=0;
     const diet=j?HavenSteward.feed(h,feed(h)):null;
     const items=diet==='graze'?[0,0,0,1]:output(row,h.hurt||diet==='hungry');
     // Foraging always gives at least one unit of marrow, even with a ruined field.
     if(j)items[3]=Math.max(1,items[3]);
     else HavenSteward.reap(h,items);
     if(!diet||diet==='fed'){
       if(items.some(Boolean))RealmLaws.harvest(items,j);
       SkyLand.reap(h,j,items)
     }
     items.forEach((n,i)=>{h.store[i]=Math.min(999999,h.store[i]+n)})
   }
   tick(crops[h.crop],0);
   if(InnerWorld.law(0))tick(crops[h.crop],0);
   tick(beasts[h.animal],1);
   InnerWorld.tendVillage(h,years);
   HavenSteward.afterSeason(h);EstatePaths.tick(h);SeasonHome.crop(h);
   if(h.hurt)h.hurt=Math.max(0,h.hurt-1-Number(InnerWorld.law(29)))
 }
 function annual(){
   if(!active())return;
   const h=init();
   if(s.age<=h.born)return;
   SkyRace.annual(h);
   HavenClock.advance(h,produce,calamity);
   PetSchool.endWinter(h);
   SeasonHome.annual(h);
   InnerWorld.annual(h);
   if(imminent())s.log[0].body+=' • Phúc địa sắp gặp '+HavenClock.event().toLowerCase()+'. Còn một năm để dựng trận.';
   InnerWorld.endYear(h.world)
 }
 function cycle(h,j){
   const list=j?beasts:crops,id=j?h.animal:h.crop,row=list[id];
   const practice=j?(h.steward?.graze?'Thả rừng · Chỉ thu 1 linh tủy mỗi lứa.':'Mỗi lứa cần '+feed(h)+' gạo linh. Thiếu gạo và lương khô, đàn thú tự kiếm ăn. Sản lượng giảm một nửa, vẫn có ít nhất 1 linh tủy.'):
     (h.steward?.rotate?'Đang luân canh · Vụ sau gieo '+crops[(id+1)%3][0]+'.':'Tự gieo lại sau mỗi vụ.')+' Gạo linh là gạo chứa linh khí, dùng nuôi thú và dân làng.';
   return `<article><b>${row[0]} · Thu sau ${Math.ceil((row[1]-h.ticks[j])/(!j&&InnerWorld.law(0)?2:1))} năm trong giới</b>
    <small>Đổi giống sẽ bắt đầu lại vụ này. ${practice}</small>
    <div class="hvOptions">${list.map((r,i)=>`<button data-do="${j?'hvPet':'hvCrop'}:${i}" aria-pressed="${i===id}"><b>${r[0]} · ${r[1]} năm</b><small>${j&&h.steward?.graze?'Linh tủy 1':describe(RealmLaws.harvest(output(r,false),j))}${j&&i===1?' · Phòng thủ +6':''}</small></button>`).join('')}</div>
    </article>`
 }
 const recipes=[
   ['Dựng một tầng hộ trận',[8,0,0,1],'Thêm 17 điểm phòng thủ, giảm sức lôi linh hoặc tăng cơ hội qua đại kiếp',h=>h.ward<3,h=>{h.ward++}],
   ['Tu sửa sau kiếp',[6,0,0,0],'Khôi phục ngay sản lượng',h=>h.hurt>0,h=>{h.hurt=0}],
   ['Luyện linh đan',[0,0,3,0],'+1 linh đan',()=>true,h=>{s.pill++;HavenClock.brew(h)}],
   ['Bán lương thực',[0,8,0,0],'+12 linh thạch',()=>true,()=>{s.coin+=12}],
   ['Bán vật tư',[12,0,0,0],'+18 linh thạch',()=>true,()=>{s.coin+=18}]
 ];
 // Vẽ riêng hai bầu trời. Không dùng bộ gieo ngẫu nhiên của lượt chơi.
 const skies=[];
 function firmament(stage){
   if(!stage)return '';
   if(skies[stage])return skies[stage];
   const deep=stage===2;
   const paints=deep?['#fcda96','#ee9578','#b787f6']:['#fff0ab','#80e2ff','#7699ff'];
   const dots=[];
   for(let i=0;i<420;i++){
     const t=i/420,arm=i%3;
     const a=arm*Math.PI*2/3+Math.pow(t,.68)*5.6;
     const r=10+162*t+Math.sin(i*19)*11;
     const x=r*Math.cos(a)+Math.sin(8*i)*9,y=r*Math.sin(a)+Math.cos(i*2)*11;
     dots.push('M'+x.toFixed(1)+' '+y.toFixed(1)+'h.1')
   }
   const spiral=paints.map((color,i)=>`<path d="${dots.slice(i*140,(i+1)*140).join('')}" stroke="${color}" stroke-width="${3-i*.45}" stroke-linecap="round"/>`).join('');
   const satellites=deep?`<g fill="none" stroke="#ffdb9f" stroke-width=".65">
      <circle r="72" stroke-opacity=".45"/><circle r="85" stroke-dasharray="1 5"/>
      <ellipse rx="135" ry="40" transform="rotate(26)" opacity=".7"/>
      <ellipse rx="155" ry="38" transform="rotate(-21)" opacity=".75"/>
      <g fill="#fff1c2"><circle cx="-135" r="4" transform="rotate(26)"/><circle cx="155" r="5" transform="rotate(-21)"/><circle cy="72" r="3"/></g>
     </g><circle r="37" fill="#100f26" stroke="#ffe7af" stroke-width="2"/>
     <path d="M-34 15Q-12 2 34-13" stroke="#ffd68d" stroke-width="2" fill="none"/>`:'';
   skies[stage]=`<svg class="hvCosmos" viewBox="-200 -110 400 220" aria-hidden="true">
    <defs>
     <radialGradient id="hvSun"><stop stop-color="#fff"/><stop offset=".13" stop-color="${paints[0]}"/><stop offset=".38" stop-color="${paints[1]}" stop-opacity=".6"/><stop offset="1" stop-color="${paints[2]}" stop-opacity="0"/></radialGradient>
     <g id="hvArm">${spiral}</g>
    </defs>
    <circle r="105" fill="url(#hvSun)" opacity=".35"/>
    <g transform="rotate(-17) scale(1 .47)"><ellipse rx="190" ry="150" fill="url(#hvSun)" opacity=".72"/>
     <g class="hvSpiral"><use href="#hvArm"/><use href="#hvArm" transform="rotate(7)" opacity=".45"/></g>
    </g>
    <circle r="${deep?82:41}" fill="url(#hvSun)"/>${satellites}
   </svg>`;
   return skies[stage]
 }
 // Chỉ lưu các công trình đã xây. Thứ tự cũng là ID nhóm, 0–3 giữ nguyên.
 const groups=[
   ['Dân cư','person',4,'Từ đường',[24,16,0,5],'Khi ít nhất hai thôn làm việc, nhận thêm 1 nguyện lực mỗi năm.'],
   ['Thương lộ','map',5,'Trạm dịch',[36,12,0,8],'Mở thuật Rút đất cho tuyến đường ba năm.'],
   ['Pháp tắc','book',6,'Đạo đài',[42,0,12,10],'Mở thuật Tục pháp cho pháp tắc đầu tiên.'],
   ['Tinh tú','shard',7,'Đài quan tinh',[54,0,16,16],'Mở thuật Dẫn tinh để giữ trận Tam tài.'],
   ['Linh điền','leaf',3,'Suối ngọc',[16,8,0,3],'Mỗi vụ Tử sâm thêm 1 dược liệu khi linh điền không bị tổn hại.'],
   ['Linh thú','pair',3,'Bãi chăn',[18,8,0,4],'Mỗi lứa chỉ cần 1 gạo linh thay vì 2.'],
   ['Công phòng','hall',3,'Lò hồi nguyên',[14,0,4,2],'Tu sửa sau kiếp chỉ tốn 3 vật tư thay vì 6.'],
   ['Hộ trận','mountain',3,'Trận nhãn',[24,0,3,5],'Có hộ trận thì phòng thủ tăng 4 điểm, tối đa theo cảnh giới.']
 ];
 const arts=[
   ['Chung sức',[4,6,0,0],'Hai thôn trở lên dùng 6 nguyện lực dựng 1 tầng hộ trận, tối đa 3.',(w,h)=>w.homes.length>=2&&w.faith>=6&&h.ward<3,(w,h)=>{w.faith-=6;h.ward++}],
   ['Rút đất',[0,0,4,2],'Rút ngắn chuyến buôn từ 3 năm còn 2 năm bên ngoài.',w=>w.trip?.left===3,w=>w.trip.left--],
   ['Tục pháp',[0,0,3,3],'Kéo dài pháp tắc đầu thêm 1 năm bên ngoài, tối đa 5 năm.',w=>w.law?.left<5,w=>w.law.left++],
   ['Dẫn tinh',[0,0,4,4],'Kéo dài trận Tam tài thêm 1 năm bên ngoài, tối đa 10 năm.',w=>w.aligned>0&&w.aligned<10,w=>w.aligned++],
   ['Dẫn tuyền',[5,2,0,1],'Giúp cây lớn thêm 1 năm trong giới. Không dùng được nếu cây sẽ chín ngay sau đó.',(_,h)=>h.ticks[0]+1<crops[h.crop][1],(_,h)=>h.ticks[0]++]
 ];
 const unlocked=(i,l=s.level)=>sane(i,groups.length)&&l+1>=groups[i][2];
 const built=(h,i)=>h.projects?.includes(i)??false;
 function validProjects(h,l){
   const ids=h.projects;
   return ids===undefined||Array.isArray(ids)&&ids.length<=groups.length&&new Set(ids).size===ids.length&&ids.every(i=>unlocked(i,l))
 }
 function project(h,i,cast){
   if(!unlocked(i)||built(h,i)!==cast)return;
   if(cast)return arts[i];
   const [,,,name,fee,benefit]=groups[i];
   return ['Xây '+name,fee,benefit,()=>true,()=>{(h.projects??=[]).push(i)}]
 }
 function available(){
   const h=init(),pages=InnerWorld.available(h.world);
   for(let i=0;i<groups.length;i++){
     const done=built(h,i),plan=project(h,i,done);
     pages[i]??=[];
     if(plan&&plan[3](h.world,h)&&enough(plan[1]))pages[i].push((done?'hvArt:':'hvBuild:')+i)
   }
   for(const i of recipes.keys()){
     if(recipes[i][3](h)&&enough(recipeCost(h,i)))pages[6].push('hvMake:'+i)
   }
   if(pages[6].includes('hvMake:0'))pages[7].push('hvMake:0');
   if(h.steward?.jar===5)pages[6].push('hvDecant');
   return pages.entries()
 }
 function improve(h,i,cast){
   const plan=project(h,i,cast);
   if(!plan)return false;
   const [name,fee,benefit,allowed,use]=plan;
   if(!allowed(h.world,h)||!enough(fee))return false;
   consume(fee);use(h.world,h);
   log(name,describe(fee)+' · '+benefit);notify(name+' · '+benefit);return true
 }
 function improvements(h,i){
   const done=built(h,i),plan=project(h,i,done);
   const art=arts[i];
   const preview=art?'<small>'+art[0]+' · '+art[2]+' Mỗi lần dùng '+describe(art[1])+'.</small>':'';
   const info=done?'<small>✓ '+groups[i][3]+' · '+groups[i][5]+'</small>':preview;
   if(!plan)return '<div class="hvProject">'+info+'</div>';
   const [name,fee,benefit,allowed]=plan;
   return `<div class="hvProject">${info}<div><b>${benefit}</b><small>${describe(fee)}</small></div>
    ${btn((done?'hvArt:':'hvBuild:')+i,name,'shard','',!allowed(h.world,h)||!enough(fee))}</div>`
 }
 const feed=h=>built(h,5)?1:2;
 const recipeCost=(h,i)=>i===1&&built(h,6)?[3,0,0,0]:recipes[i][1];
 let owner,page=-1;
 function workshop(h){
   return HavenClock.manual()+'<p>Dùng vật tư trong kho · Không tăng tuổi</p><div class="hvOptions">'+recipes.map(([title,,desc,allowed],i)=>{
     const fee=recipeCost(h,i);
     return btn('hvMake:'+i,'<b>'+title+'</b><small>'+describe(fee)+' · '+desc+'</small>','','',!allowed(h)||!enough(fee))
   }).join('')+'</div>'
 }
 function sections(h,danger){
   if(owner!==h){owner=h;page=-1}
   const hints=InnerWorld.summary(h.world);
   const v=h.steward;
   hints[4]=crops[h.crop][0]+(v?.rotate?' · Luân canh':'');hints[5]=v?.graze?'Đang thả rừng':beasts[h.animal][0];
   hints[6]=h.hurt?'Cần tu sửa':v?.jar===5?'Chum đã chín':v?.jar?'Ủ đan · '+(v.jar-1)+'/4 năm':'Luyện đan · Bán hàng';
   hints[7]=h.ward+'/3 tầng'+(v?.storm?' · Hứng lôi':'');
   if(v?.sky)hints[3]='Lễ tam cốc · Còn '+v.sky+' năm';
   if(v?.fair)hints[0]='Chợ phiên · Còn '+v.fair+' năm';
   const priority={
     3:v?.sky>0&&v.sky<=3,
     6:h.hurt>0||v?.jar===5,
     7:HavenClock.remaining()<=2&&h.ward<3
   };
   const menu=[4,5,6,7,0,1,2,3].filter(i=>unlocked(i)).map(i=>{
     const [label,symbol]=groups[i];
     return `<button data-do="hvPage:${i}"${priority[i]?' class="hvUrgent pendingChoice"':''} aria-pressed="${page===i}">${icon(symbol)}<b>${label}</b><small>${hints[i]}</small></button>`
   }).join('');
   const nav='<nav class="hvTabs" aria-label="Quản lý Phúc địa">'+menu+'</nav>';
   if(!unlocked(page))return nav;
   const body=page<4?InnerWorld.panel(h,page):page<6?cycle(h,page-4):page===6?workshop(h):danger;
   return nav+`<section class="hvWorld"><header>${btn('hvBack','‹ Tổng quan')}<h3>${groups[page][0]}</h3></header>
     ${page===2?LawInsight.entry():''}${body}${EstatePaths.render(page)}${HavenSteward.panel(h,page)}${improvements(h,page)}</section>`
 }
 function carePlan(){
   const limit=Math.min(20,HavenClock.remaining()-1,Stats.life()-s.age-1);
   const due=Cloister.deadline(),contract=Dao.systemWindow();
   for(let years=0;years<=limit;years++){
     const age=s.age+years,event=years?Life.eventAt(age):'';
     const guild=due&&age>=due.age,system=contract&&age>=contract.age;
     if(!event&&!guild&&!system)continue;
     const notes=[];
     if(event)notes.push(event+' lúc '+age+' tuổi.');
     if(guild)notes.push(years?'Dừng ở '+age+' tuổi để '+due.label+'.':'Đến hạn '+due.label+'. Qua năm sẽ trễ hạn.');
     if(system)notes.push('Hệ thống · “'+contract.name+'” cần '+contract.left+' lượt, hạn '+contract.due+' tuổi.');
     return {years,note:notes.join(' '),urgent:!years&&guild,system:!years&&system}
   }
   return {years:limit,note:''}
 }
 function careYear(){
   const owner=s,start=s.age,contract=Dao.systemWindow();
   function proceed(){
     if(s!==owner||s.age!==start||!Desk.is('haven')||!alive()||s.battle||dlg.open||s.outcome16||s.victory18||Road.compulsory())return;
     Life.year('Chăm sóc '+InnerWorld.name().toLowerCase(),'Ngươi nắn lại dòng nước để luống cuối cũng được tưới, rồi dùng cọc còn dư vá hàng rào. Trời tối, đàn linh thú tự lần theo bờ nước mới mà về.'+LawInsight.offer('haven'),{xp:36,hp:10});
     Desk.refresh(true)
   }
   if(!contract||start<contract.age)return proceed();

   const guild=Cloister.deadline();
   askGame('Vẫn chăm sóc 1 năm?',contract.warning+(guild&&start>=guild.age?' Cũng sẽ trễ hạn '+guild.label+'.':''),'Vẫn chăm sóc',proceed,12)
 }
 function tend(){
   const owner=s,start=s.age,{years:n,note}=carePlan();
   if(n<2)return;
   askGame('Chăm sóc tới '+(start+n)+' tuổi?','Dành tối đa '+n+' năm bên ngoài. '+(note?note+' ':'')+'Các cuộc hẹn và nhiệm vụ vẫn tính theo tuổi. Gặp biến cố hoặc chỉ còn một năm trước kiếp nạn thì dừng sớm.','Bắt đầu',()=>{
     if(owner!==s||s.age!==start||!alive()||s.outcome16||s.battle||Road.compulsory())return;
     for(let j=0;j<n&&alive()&&carePlan().years>0;j++){
       const age=s.age;
       Life.year('Chăm sóc '+InnerWorld.name().toLowerCase(),'Ngươi tuần tra bờ ruộng, thay nước cho đàn thú rồi kiểm tra từng mắt trận.'+LawInsight.offer('haven'),{xp:36,hp:10});
       if(s.age===age||Road.compulsory()||Life.crossing()||Dao.justResolved()||s.outcome16||s.battle)break
     }
     Desk.refresh(s.age>start)
   },n*12)
 }
 function panel(){
   const d=grade();
   if(!d)return `<div class="haven30"><div class="hvVista"><span class="hvPaint" aria-hidden="true"></span><small>${icon('lock')} Chưa khai mở</small><h2>Phúc địa động thiên</h2><p>Đạt đại cảnh giới 3/7 để khai mở linh điền, nuôi linh thú và dựng hộ trận. Hiện tại ${s.level+1}/7.</p>${btn('tab-train','Đến Tu hành','leaf','primary')}</div></div>`;
   const h=init(),near=HavenClock.remaining(),sky=HavenClock.major(),ready=s.xp>=Stage27.need();
   if(SkyLand.showing(h))return SkyLand.panel(h);
   const plan=carePlan();
   const wardButton=btn('hvMake:0','Dựng hộ trận · 8 vật tư và 1 linh tủy','','primary',h.ward>=3||!enough(recipes[0][1]));
   const r=risk(sky,near);
   const expires=InnerWorld.law(2)&&!InnerWorld.law(2,near)?'Hộ giới':InnerWorld.law(35)&&!InnerWorld.law(35,near)?'Địa mạch':InnerWorld.star(2)&&!InnerWorld.star(2,near)?'Trận Tam tài':'';
   const future=s.level<6?'Bậc '+(s.level+2)+'/7 mở '+InnerWorld.unlock(s.level+1):InnerWorld.outlook(h.world);
   const steps='<div class="hvSteps">'+Array.from({length:maxGrade},(_,i)=>'<span class="'+(i<d?'lit':'')+'">'+(i+1)+'</span>').join('')+'</div>';
   const chance=odds(sky,near),outlook=sky?chance+'% vượt kiếp':'Quyết đấu · Giảm '+Tribulation.reduction(chance)+'% máu và công của lôi linh';
   return `<div class="haven30 form${s.level+1}${h.world?.cosmos?' cosmos'+h.world.cosmos:''}"><div class="hvVista hasIsland">${s.level===6?firmament(h.world?.cosmos):''}
     ${Island.panel(h,crops[h.crop],beasts[h.animal],(h.projects||[]).map(i=>groups[i][3]))}
     <div class="islandControls">
     <div class="hvIdentity"><h2>${InnerWorld.name()}</h2><b>${title(d)} · Sản lượng ×${scale()}</b></div>
     ${HavenClock.panel(h,steps+(rising()?'<p>'+future+'</p>':''))}
     ${rising()?'<p class="hvNeed">'+(!h.clock.passed?'Cần vượt kiếp · ':'')+describe(cost())+' · Tu vi '+s.xp+'/'+Stage27.need()+' · '+Stage27.trial().chance+'% thăng cấp · Thọ nguyên +'+Life.extension(life())+' năm</p>':'<small>'+future+'</small>'}
     ${plan.note?'<small class="hvDeadline">'+plan.note+'</small>':''}
     <div class="hvTasks">${plan.system?btn('system','Mở Hệ thống','shard','primary'):''}${plan.urgent?btn('tab-guild','Vào Tông môn','hall',plan.system?'':'primary'):''}${btn('hvYear','Chăm sóc 1 năm','compass',plan.urgent||plan.system?'':'primary')}${plan.years>=2?btn('hvTend','Chăm sóc '+plan.years+' năm'):''}
     ${rising()?btn('level','Thăng Phúc địa','mountain',ready&&!lock()?'primary':''):''}${btn('tab-train','Tu hành','leaf')}</div></div>
    </div>
    <div class="hvStore">${h.store.map((n,i)=>'<div>'+icon(icons[i])+'<b>'+n+'</b><small>'+labels[i]+'</small></div>').join('')}</div>
    ${h.unread?'<div class="threadNote">'+Ritual.report(h.history[0])+btn('hvRead','Đã đọc')+'</div>':''}
    <div class="hvDanger"><b>${forecast()}</b><div class="hvTime" aria-hidden="true"><i style="width:${100*(1-HavenClock.left()/HavenClock.span())}%"></i></div><b>${outlook}</b> · Hộ trận ${h.ward}/3${h.steward?.storm?' · Đang hứng lôi':''}
    ${expires?'<small>'+expires+' sẽ hết hạn trước ngày độ kiếp.</small>':''}
    ${near<=2?'<div>'+wardButton+'</div>':''}
    ${h.hurt?'<small>Giảm nửa sản lượng · Còn '+h.hurt+' năm trong giới</small>':''}</div>
    <div class="skyWays">${SkyLand.summary(h)}${ImmortalRoad.havenPanel()}</div>
    ${SeasonHome.panel(h,Math.ceil((crops[h.crop][1]-h.ticks[0])/(InnerWorld.law(0)?2:1)))}
    ${sections(h,`<div><b>${outlook}${sky?' · '+Ritual.hint(chance)+' · Tối đa '+(defenseCap()-(h.steward?.storm?12:0))+'%':''}</b>
    <p>Vỡ trận mất ${r.loss}% kho${sky?' và '+r.wound+'% sinh lực tối đa':', còn 1 sinh lực'}. Sản lượng giảm một nửa trong ${r.hurt} năm trong giới.</p>
    ${near>2?wardButton:''}
    <details><summary>Lịch kiếp và tổn thất</summary><p>Mỗi kiếp dùng hết các tầng hộ trận. Tổn thất tính riêng từng loại sau khi trừ phần có ấn kho, làm tròn lên. Ngươi còn ít nhất 1 sinh lực. Mỗi lần vỡ trận thêm 7 điểm phòng thủ cho kiếp sau, tối đa 6 lần liên tiếp.</p><p>Từ bậc 3 đến 6, mỗi bậc có hai tiểu kiếp cách nhau 50 năm trong giới. Sau 100 năm nữa là đại kiếp. Vượt kiếp mới được thử thăng cấp. Khi chưa lên cấp, kiếp nạn vẫn lặp lại theo kỳ cũ.</p><p>Ở bậc 7, Phúc địa giữ cấp 13 và gặp đại kiếp mỗi 100 năm trong giới. Vào Tu hành để đột phá hai tiểu kỳ còn lại.</p></details>
    ${h.history.length?'<details><summary>Nhật ký độ kiếp</summary>'+h.history.map(t=>'<div>'+Ritual.report(t)+'</div>').join('')+'</details>':''}</div>`)}</div>`
 }
 function go(id,i,tab){
   if(!id.startsWith('hv'))return false;
   if(tab!=='haven'||!active()||!alive()||s.battle||dlg.open||s.outcome16||s.victory18||Road.compulsory())return true;
   const h=init();
   if(SkyLand.go(id,i,h)||SkyLand.showing(h))return true;
   if(id==='hvPage'||id==='hvBack'){
     if(id==='hvPage'&&!unlocked(i))return true;
     const previous=page;
     page=id==='hvBack'?-1:i;
     render();
     const target=app.querySelector(page<0?'[data-do="hvPage:'+previous+'"]':'[data-do="hvBack"]');
     target?.focus({preventScroll:true});
     const destination=app.querySelector(page<0?'.hvTabs':'.hvWorld');
     destination?.scrollIntoView({block:page<0?'nearest':'start'});
     if(page>=0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
       destination?.animate([{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});
     return true
   }
   if(id==='hvLawGroup'){
     const shelf=app.querySelector('.lawShelf');
     const markup=page===2&&shelf&&InnerWorld.chooseGroup(h.world,i);
     if(markup){
       shelf.outerHTML=markup;
       Opportunities.refresh();
       app.querySelector('[data-do="hvLawGroup:'+i+'"]').focus({preventScroll:true})
     }
     return true
   }
   if(id==='hvTend'){tend();return true}
   if(id==='hvYear'){careYear();return true}
   if(id==='hvBuild'||id==='hvArt'){
     if(!improve(h,i,id==='hvArt'))return true
   }else if(id==='hvRead')h.unread=false;
   else if((id==='hvCrop'||id==='hvPet')&&sane(i,3)){
     const j=+(id==='hvPet'),key=j?'animal':'crop';
     if(h[key]===i)return true;
     h[key]=i;h.ticks[j]=0
   }else if(id==='hvMake'&&sane(i,recipes.length)){
     const [title,,desc,allowed,use]=recipes[i],fee=recipeCost(h,i);
     if(!allowed(h)||!enough(fee))return true;
     consume(fee);use(h);log(title,describe(fee)+' · '+desc);notify(title+' · '+desc)
   }else if(!SeasonHome.act(h,id,i)&&!(unlocked(page)&&EstatePaths.act(id,i,page,h))&&!InnerWorld.go(id,i,h.world,page)&&!(unlocked(page)&&HavenSteward.go(h,id,i,page)))return true;
   const focused=document.activeElement?.closest('.hvWorld button,.seasonHome button');
   const focus=focused?.dataset.do;
   const group=focused?.closest('.homeGrid>section');
   const section=group?Array.from(group.parentElement.children).indexOf(group):-1;
   const opened=Array.from(app.querySelectorAll('details[data-home][open]'),el=>el.dataset.home);
   const at=['.deskBody','.paper'].map(sel=>app.querySelector(sel)?.scrollTop||0);
   save();render();
   if(id==='hvEvolve'){
     const vista=app.querySelector('.hvVista');
     vista?.scrollIntoView({block:'start'});
     if(document.documentElement.dataset.fx!=='low'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
       vista?.querySelector('.hvCosmos')?.animate([{opacity:0,scale:'.75'},{opacity:1,scale:'1'}],{duration:750,easing:'ease-out'});
     return true
   }
   for(const key of opened){const item=app.querySelector('details[data-home="'+key+'"]');if(item)item.open=true}
   ['.deskBody','.paper'].forEach((sel,j)=>{const el=app.querySelector(sel);if(el)el.scrollTop=at[j]});
   if(focus&&(id==='hvLaw'||id==='hvShift')){
     app.querySelector('.lawList [data-law="'+i+'"]')?.focus({preventScroll:true});
     return true
   }
   if(focus)(app.querySelector('button[data-do="'+CSS.escape(focus)+'"]:enabled')||app.querySelectorAll('.homeGrid>section')[section]?.querySelector('button:enabled')||app.querySelector('.seasonHome summary'))?.focus({preventScroll:true});
   return true
 }
 return {resolveTrial,art:i=>arts[i],available,built,active,init,valid,annual,imminent,notice,grade,rising,title,period,life,extraHP,cost,describe,consume,forecast,lock,panel,go}
})();

'use strict';
// Rank follows the existing realm. One source of truth also handles mid-phase saves.
const Haven=(()=>{
 const crops=[['Linh mễ',1,[4,4,0]],['Tử sâm',2,[5,1,4]],['Thanh trúc',3,[20,2,0]]];
 const beasts=[['Linh dương',2,[4,0,0,3]],['Bạch hạc',3,[5,0,3,4]],['Tằm ngọc',1,[4,0,0,1]]];
 const labels=['Vật tư','Linh mễ','Dược liệu','Linh tủy'];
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
   return !!h&&r.level>=2&&HavenClock.valid(r)&&validProjects(h,r.level)&&InnerWorld.valid(r,h.world)&&sane(h.born,r.age+1)&&h.born>=16&&sane(h.crop,3)&&sane(h.animal,3)&&
    Array.isArray(h.store)&&h.store.length===4&&h.store.every(v=>sane(v,1000000))&&
    Array.isArray(h.ticks)&&h.ticks.length===2&&sane(h.ticks[0],crops[h.crop][1])&&sane(h.ticks[1],beasts[h.animal][1])&&
    sane(h.ward,4)&&sane(h.hurt,11)&&typeof h.unread==='boolean'&&Array.isArray(h.history)&&h.history.length<=6&&h.history.every(t=>typeof t==='string'&&t.length<360)
 }
 const cost=()=>[12+grade()*6,0,0,2+grade()*2];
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
   return rising()&&h.clock.passed&&s.xp>=Stage27.need()?'Kiểm tra điều kiện thăng Phúc địa':''
 }
 const defenseCap=()=>98-4*(s.level-2);
 function odds(sky,years=1){
   const h=init(),rank=s.level-2;
   const defense=Math.min(16,Math.floor(Stats.values()[2]/3))+h.ward*17+(h.ward&&built(h,7)?4:0)+(h.animal===1?6:0)+(InnerWorld.star(2,years)?12:0);
   return Math.min(defenseCap(),Math.max(5,(sky?25:42)-rank*6+defense+h.clock.miss*7))
 }
 const risk=(sky,years=1)=>{
   const guard=InnerWorld.law(2,years),rank=s.level-2;
   return {loss:((sky?44:24)+6*rank)/(guard?2:1),hurt:(sky?6:3)+rank-Number(guard),wound:((sky?38:18)+6*rank)/(guard?2:1)}
 };
 function calamity(h,sky){
   const die=Ritual.test(odds(sky)),won=die.win;
   h.ward=0;
   let line=s.age+' tuổi · '+HavenClock.event()+' · '+die.text+' ';
   if(won){
     const n=(sky?10:3)*scale();h.store[3]+=n;
     line+='Giữ vững '+InnerWorld.name().toLowerCase()+'. Linh tủy +'+n+'.'+InnerWorld.reward(h,sky)
   }else{
     const r=risk(sky),loss=h.store.map(n=>Math.ceil(n*r.loss/100));
     consume(loss);h.hurt=r.hurt;
     const wound=Math.min(s.hp-1,Math.ceil(s.max*r.wound/100));
     s.hp-=wound;
     line+='Vỡ trận. Mất '+(describe(loss)||'0 vật tư')+' · Sinh lực −'+wound+'. Giảm một nửa sản lượng trong '+h.hurt+' năm trong giới.'
   }
   h.unread=true;h.history.unshift(line);h.history.length=Math.min(6,h.history.length);
   s.log[0].body+=' • '+line;return won
 }
 const output=(row,half)=>row[2].map((n,i)=>Math.floor(n*scale()/(half?2:1))+Number(!half&&row===crops[1]&&i===2&&built(s.haven,4)));
 function produce(h,years){
   function tick(row,j){
     if(++h.ticks[j]<row[1])return;
     h.ticks[j]=0;
     const hungry=j===1&&h.store[1]<feed(h);
     if(j&&!hungry)h.store[1]-=feed(h);
     const items=output(row,h.hurt||hungry);
     // Foraging always gives at least one unit of marrow, even with a ruined field.
     if(j)items[3]=Math.max(1,items[3]);
     items.forEach((n,i)=>{h.store[i]+=n})
   }
   tick(crops[h.crop],0);
   if(InnerWorld.law(0))tick(crops[h.crop],0);
   tick(beasts[h.animal],1);
   InnerWorld.tendVillage(h,years);
   if(h.hurt)h.hurt--
 }
 function annual(){
   if(!active())return;
   const h=init();
   if(s.age<=h.born)return;
   HavenClock.advance(h,produce,calamity);
   InnerWorld.annual(h);
   if(imminent())s.log[0].body+=' • Phúc địa sắp gặp '+HavenClock.event().toLowerCase()+'. Còn một năm để dựng trận.';
   InnerWorld.endYear(h.world)
 }
 function cycle(h,j){
   const list=j?beasts:crops,id=j?h.animal:h.crop,row=list[id];
   return `<article><b>${row[0]}</b>
    <p>Thu sau ${Math.ceil((row[1]-h.ticks[j])/(!j&&InnerWorld.law(0)?2:1))} năm trong giới · Đổi giống sẽ bắt đầu lại vụ này.</p>
    <div class="hvOptions">${list.map((r,i)=>`<button data-do="${j?'hvPet':'hvCrop'}:${i}" aria-pressed="${i===id}"><b>${r[0]} · ${r[1]} năm</b><small>${describe(output(r,false))}${j&&i===1?' · Hộ kiếp +6 điểm %':''}</small></button>`).join('')}</div>
    <small>${j?'Mỗi lứa dùng '+feed(h)+' linh mễ. Thiếu thức ăn, linh thú tự kiếm ăn và giảm nửa sản lượng, vẫn có ít nhất 1 linh tủy.':'Tự thu hoạch và gieo lại mỗi vụ, kể cả khi bế quan nhiều năm.'}</small></article>`
 }
 const recipes=[
   ['Dựng một tầng hộ trận',[8,0,0,1],'Thêm 17 điểm % bảo vệ',h=>h.ward<3,h=>{h.ward++}],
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
   ['Linh thú','pair',3,'Bãi chăn',[18,8,0,4],'Mỗi lứa chỉ cần 1 linh mễ thay vì 2.'],
   ['Công phòng','hall',3,'Lò hồi nguyên',[14,0,4,2],'Tu sửa sau kiếp chỉ tốn 3 vật tư thay vì 6.'],
   ['Hộ trận','mountain',3,'Trận nhãn',[24,0,3,5],'Có hộ trận thì thêm 4 điểm % vượt kiếp, chịu giới hạn theo cảnh giới.']
 ];
 const arts=[
   ['Chung sức',[4,6,0,0],'Hai thôn trở lên dùng 6 nguyện lực dựng 1 tầng hộ trận, tối đa 3.',(w,h)=>w.homes.length>=2&&w.faith>=6&&h.ward<3,(w,h)=>{w.faith-=6;h.ward++}],
   ['Rút đất',[0,0,4,2],'Đưa đoàn từ 3 năm về còn 2 năm.',w=>w.trip?.left===3,w=>w.trip.left--],
   ['Tục pháp',[0,0,3,3],'Kéo dài pháp tắc đầu thêm 1 năm, tối đa 5 năm.',w=>w.law?.left<5,w=>w.law.left++],
   ['Dẫn tinh',[0,0,4,4],'Kéo dài Tam tài thêm 1 năm, tối đa 10 năm.',w=>w.aligned>0&&w.aligned<10,w=>w.aligned++],
   ['Dẫn tuyền',[5,2,0,1],'Thúc vụ thêm 1 năm, dừng trước lúc thu hoạch.',(_,h)=>h.ticks[0]+1<crops[h.crop][1],(_,h)=>h.ticks[0]++]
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
   return HavenClock.manual()+'<p>Dùng vật tư trong kho · Không tốn năm</p><div class="hvOptions">'+recipes.map(([title,,desc,allowed],i)=>{
     const fee=recipeCost(h,i);
     return btn('hvMake:'+i,'<b>'+title+'</b><small>'+describe(fee)+' · '+desc+'</small>','','',!allowed(h)||!enough(fee))
   }).join('')+'</div>'
 }
 function sections(h,danger){
   if(owner!==h){owner=h;page=-1}
   const hints=InnerWorld.summary(h.world);
   hints[4]=crops[h.crop][0];hints[5]=beasts[h.animal][0];
   hints[6]=h.hurt?'Cần tu sửa':'Chế đan · Trao đổi';hints[7]=h.ward+'/3 tầng';
   const menu=[4,5,6,7,0,1,2,3].filter(i=>unlocked(i)).map(i=>{
     const [label,symbol]=groups[i];
     return `<button data-do="hvPage:${i}" aria-pressed="${page===i}">${icon(symbol)}<b>${label}</b><small>${hints[i]}</small></button>`
   }).join('');
   const nav='<nav class="hvTabs" aria-label="Quản lý Phúc địa">'+menu+'</nav>';
   if(!unlocked(page))return nav;
   const body=page<4?InnerWorld.panel(h,page):page<6?cycle(h,page-4):page===6?workshop(h):danger;
   return nav+`<section class="hvWorld"><header>${btn('hvBack','‹ Tổng quan')}<h3>${groups[page][0]}</h3></header>
     ${body}${improvements(h,page)}</section>`
 }
 const careYears=()=>Math.min(20,HavenClock.remaining()-1,Stats.life()-s.age-1);
 function tend(){
   const owner=s,start=s.age,n=careYears();
   if(n<2)return;
   askGame('Chăm sóc tới '+(start+n)+' tuổi?','Dành tối đa '+n+' năm bên ngoài. Lịch hẹn và nhiệm vụ vẫn trôi qua. Tự dừng khi có biến cố bắt buộc hoặc còn một năm trước kiếp.','Bắt đầu',()=>{
     if(owner!==s||s.age!==start||!alive()||s.outcome16||s.battle||Road.compulsory())return;
     for(let j=0;j<n&&alive()&&!imminent()&&s.age<Stats.life()-1;j++){
       const age=s.age;
       Life.year('Chăm sóc '+InnerWorld.name().toLowerCase(),'Ngươi tuần tra bờ ruộng, thay nước cho đàn thú rồi kiểm tra từng mắt trận.',{xp:36,hp:10});
       if(s.age===age||Road.compulsory()||Life.crossing()||Dao.justResolved()||s.outcome16||s.battle)break
     }
     Desk.refresh(s.age>start)
   })
 }
 function panel(){
   const d=grade();
   if(!d)return `<div class="haven30"><div class="hvVista"><span class="hvPaint" aria-hidden="true"></span><small>${icon('lock')} Chưa khai mở</small><h2>Phúc địa động thiên</h2><p>Đạt đại cảnh giới 3/7 để khai mở linh điền, nuôi linh thú và dựng hộ trận. Hiện tại ${s.level+1}/7.</p>${btn('tab-train','Đến Tu hành','leaf','primary')}</div></div>`;
   const h=init(),near=HavenClock.remaining(),sky=HavenClock.major(),ready=s.xp>=Stage27.need();
   const wardButton=btn('hvMake:0','Dựng hộ trận · 8 vật tư và 1 linh tủy','','primary',h.ward>=3||!enough(recipes[0][1]));
   const r=risk(sky,near);
   const expires=InnerWorld.law(2)&&!InnerWorld.law(2,near)?'Hộ giới':InnerWorld.star(2)&&!InnerWorld.star(2,near)?'Trận Tam tài':'';
   const future=s.level<6?'Bậc '+(s.level+2)+'/7 mở '+InnerWorld.unlock(s.level+1):InnerWorld.outlook(h.world);
   return `<div class="haven30 form${s.level+1}${h.world?.cosmos?' cosmos'+h.world.cosmos:''}"><div class="hvVista">${s.level===6?firmament(h.world?.cosmos):'<span class="hvPaint" aria-hidden="true"></span>'}<small>Khai mở ${s.age-h.born} năm bên ngoài · Cảnh giới ${s.level+1}/7</small>
     <h2>${InnerWorld.name()}</h2><b>${title(d)} · Sản lượng ×${scale()}</b>
     <div class="hvSteps">${Array.from({length:maxGrade},(_,i)=>'<span class="'+(i<d?'lit':'')+'">'+(i+1)+'</span>').join('')}</div>
     <small>${future}</small>
     ${HavenClock.panel(h)}
     ${rising()?'<p>Lên cấp '+(d+1)+' · '+Stage27.trial().chance+'% thành công · Cần '+describe(cost())+' · Tu vi '+s.xp+'/'+Stage27.need()+' · Thọ nguyên +'+Life.extension(life())+' năm</p>':''}
     ${rising()?btn('level','Thăng Phúc địa','mountain','primary'):''}${btn('tab-train','Tu hành','leaf')}
     ${btn('hvYear','Chăm sóc · 1 năm','compass')}${careYears()>=2?btn('hvTend','Chăm sóc · '+careYears()+' năm','leaf'):''}${!ready&&rising()?'<small>Bế quan hoặc chăm sóc để tích tu vi.</small>':''}
    </div>
    <div class="hvStore">${h.store.map((n,i)=>'<div>'+icon(icons[i])+'<b>'+n+'</b><small>'+labels[i]+'</small></div>').join('')}</div>
    ${h.unread?'<div class="threadNote">'+Ritual.report(h.history[0])+btn('hvRead','Đã đọc')+'</div>':''}
    <div class="hvDanger"><b>${forecast()}</b><div class="hvTime" aria-hidden="true"><i style="width:${100*(1-HavenClock.left()/HavenClock.span())}%"></i></div><b>${odds(sky,near)}% vượt kiếp</b> · ${Ritual.hint(odds(sky,near))} · Hộ trận ${h.ward}/3 · Trần ${defenseCap()}%
    ${expires?'<small>'+expires+' sẽ hết hạn trước ngày độ kiếp.</small>':''}
    ${near<=2?'<div>'+wardButton+'</div>':''}
    ${h.hurt?'<small>Giảm nửa sản lượng · Còn '+h.hurt+' năm trong giới</small>':''}</div>
    ${sections(h,`<div><p>Từ bậc 3 đến 6, mỗi bậc cần hai tiểu kiếp, mỗi kỳ 50 năm trong giới, rồi một đại kiếp sau 100 năm. Qua kiếp mới được thử thăng cấp. Trượt thăng cấp vẫn được thử lại. Nếu chưa lên cấp, kiếp vẫn lặp theo kỳ hiện tại. Ở bậc 7, Phúc địa giữ cấp 13 và gặp đại kiếp mỗi 100 năm. Vào Tu hành để đột phá hai tiểu kỳ còn lại. Mỗi kiếp tiêu hết hộ trận. Trượt kiếp cộng 7 điểm % cho lần phòng thủ sau, tối đa 6 lần. Thất bại mất ${r.loss}% kho (làm tròn lên), mất ${r.wound}% máu tối đa (còn ít nhất 1 máu) và giảm nửa sản lượng trong ${r.hurt} năm trong giới. ${h.hurt?'Còn '+h.hurt+' năm bị giảm sản lượng.':''}</p>
    ${near>2?wardButton:''}
    ${h.history.length?'<details><summary>Nhật ký độ kiếp</summary>'+h.history.map(t=>'<div>'+Ritual.report(t)+'</div>').join('')+'</details>':''}</div>`)}</div>`
 }
 function go(id,i,tab){
   if(!id.startsWith('hv'))return false;
   if(tab!=='haven'||!active()||!alive()||s.battle||dlg.open||s.outcome16||s.victory18||Road.compulsory())return true;
   const h=init();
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
   if(id==='hvTend'){tend();return true}
   if(id==='hvYear'){
     Life.year('Chăm sóc '+InnerWorld.name().toLowerCase(),'Ngươi nắn lại dòng nước để luống cuối cũng được tưới, rồi dùng cọc còn dư vá hàng rào. Trời tối, đàn linh thú tự lần theo bờ nước mới mà về.',{xp:36,hp:10});
     Desk.refresh(true);return true
   }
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
   }else if(!InnerWorld.go(id,i,h.world))return true;
   const at=['.deskBody','.paper'].map(sel=>app.querySelector(sel)?.scrollTop||0);
   save();render();
   if(id==='hvEvolve'){
     const vista=app.querySelector('.hvVista');
     vista?.scrollIntoView({block:'start'});
     if(document.documentElement.dataset.fx!=='low'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
       vista?.querySelector('.hvCosmos')?.animate([{opacity:0,scale:'.75'},{opacity:1,scale:'1'}],{duration:750,easing:'ease-out'});
     return true
   }
   ['.deskBody','.paper'].forEach((sel,j)=>{const el=app.querySelector(sel);if(el)el.scrollTop=at[j]});
   return true
 }
 return {art:i=>arts[i],available,built,active,init,valid,annual,imminent,notice,grade,rising,title,period,life,extraHP,cost,describe,consume,forecast,lock,panel,go}
})();

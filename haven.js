'use strict';
// Rank follows the existing realm. One source of truth also handles mid-phase saves.
const Haven=(()=>{
 const crops=[['Linh mễ',1,[4,4,0]],['Tử sâm',2,[5,1,4]],['Thanh trúc',3,[20,2,0]]];
 const beasts=[['Linh dương',2,[4,0,0,3]],['Bạch hạc',3,[5,0,3,4]],['Tằm ngọc',1,[4,0,0,1]]];
 const labels=['Vật tư','Linh mễ','Dược liệu','Linh tủy'];
 const icons=['bag','leaf','pill','shard'];
 const active=()=>s?.level>=2;
 const grade=()=>!active()?0:Math.min(9,1+2*(s.level-2)+Number(s.phase27===2));
 const period=n=>['Sơ kỳ','Trung kỳ','Hậu kỳ'][Math.floor((n-1)/3)];
 const scale=()=>Math.ceil(grade()/3);
 const title=n=>'Cấp '+n+' · '+period(n);
 const life=()=>s.phase27===2?Stats.growth():100+20*grade();
 const extraHP=()=>3*(4+2*s.level);
 function init(){
   if(!active())return;
   const h=s.haven??={born:s.age,store:[0,4,0,0],crop:0,animal:0,ticks:[0,0],ward:0,hurt:0,history:[],unread:false};
   InnerWorld.init(h);return h
 }
 function valid(r){
   const h=r.haven;if(h===undefined)return true;
   return !!h&&r.level>=2&&InnerWorld.valid(r,h.world)&&sane(h.born,r.age+1)&&h.born>=16&&sane(h.crop,3)&&sane(h.animal,3)&&
    Array.isArray(h.store)&&h.store.length===4&&h.store.every(v=>sane(v,1000000))&&
    Array.isArray(h.ticks)&&h.ticks.length===2&&sane(h.ticks[0],crops[h.crop][1])&&sane(h.ticks[1],beasts[h.animal][1])&&
    sane(h.ward,4)&&sane(h.hurt,4)&&typeof h.unread==='boolean'&&Array.isArray(h.history)&&h.history.length<=6&&h.history.every(t=>typeof t==='string'&&t.length<360)
 }
 const cost=()=>[12+grade()*6,0,0,2+grade()*2];
 const describe=items=>items.map((n,i)=>n?labels[i]+' '+n:'').filter(Boolean).join(' · ');
 const enough=items=>items.every((n,i)=>init().store[i]>=n);
 const consume=items=>items.forEach((n,i)=>{init().store[i]-=n});
 const lock=()=>active()&&grade()<9&&!enough(cost())?'Cần '+describe(cost())+' trong kho Phúc địa':'';
 const next=()=>{const h=init(),years=s.age-h.born;return [10-years%10,50-years%50]};
 const imminent=()=>active()&&next()[0]===1;
 function notice(){
   if(!active())return '';
   const h=init();
   if(next()[0]<=2)return 'Sắp tới '+(next()[1]<=2?'thiên kiếp':'tai kiếp');
   if(h.unread)return 'Có tin độ kiếp';
   return grade()<9&&s.xp>=Stage27.need()?'Kiểm tra điều kiện thăng Phúc địa':''
 }
 const odds=(sky,years=1)=>Math.min(98,(sky?27:55)+Math.min(16,Math.floor(Stats.values()[2]/3))+init().ward*17+(init().animal===1?6:0)+(InnerWorld.star(2,years)?12:0));
 const risk=(sky,years=1)=>{
   const guard=InnerWorld.law(2,years);
   return {loss:(sky?40:20)/(guard?2:1),hurt:(sky?3:2)-Number(guard),wound:(sky?22:10)/(guard?2:1)}
 };
 function calamity(h,sky){
   const die=Ritual.test(odds(sky)),won=die.win;
   h.ward=0;
   let line=s.age+' tuổi · '+(sky?'Thiên kiếp':'Tai kiếp')+' · '+die.text+' ';
   if(won){
     const n=(sky?10:3)*scale();h.store[3]+=n;
     line+='Giữ vững '+InnerWorld.name().toLowerCase()+'. Linh tủy +'+n+'.'+InnerWorld.reward(h,sky)
   }else{
     const r=risk(sky),loss=h.store.map(n=>Math.ceil(n*r.loss/100));
     consume(loss);h.hurt=r.hurt;
     const wound=Math.min(s.hp-1,Math.ceil(s.max*r.wound/100));
     s.hp-=wound;
     line+='Vỡ trận. Mất '+(describe(loss)||'0 vật tư')+' · Sinh lực −'+wound+'. Giảm một nửa sản lượng trong '+h.hurt+' năm.'
   }
   h.unread=true;h.history.unshift(line);h.history.length=Math.min(6,h.history.length);
   s.log[0].body+=' • '+line
 }
 const output=(row,half)=>row[2].map(n=>Math.floor(n*scale()/(half?2:1)));
 function annual(){
   if(!active())return;
   const h=init(),years=s.age-h.born;
   if(years<=0)return;
   function tick(row,j){
     if(++h.ticks[j]<row[1])return;
     h.ticks[j]=0;
     const hungry=j===1&&h.store[1]<2;
     if(j&&!hungry)h.store[1]-=2;
     const items=output(row,h.hurt||hungry);
     // Foraging always gives at least one unit of marrow, even with a ruined field.
     if(j)items[3]=Math.max(1,items[3]);
     items.forEach((n,i)=>{h.store[i]+=n})
   }
   tick(crops[h.crop],0);
   if(InnerWorld.law(0))tick(crops[h.crop],0);
   tick(beasts[h.animal],1);
   InnerWorld.annual(h);
   if(h.hurt)h.hurt--;
   if(years%10===0)calamity(h,years%50===0);
   else if(years%10===9)s.log[0].body+=' • Phúc địa sắp gặp '+(years%50===49?'thiên kiếp':'tai kiếp')+'. Còn một năm để dựng trận.'
   InnerWorld.endYear(h.world)
 }
 function cycle(h,j){
   const list=j?beasts:crops,id=j?h.animal:h.crop,row=list[id];
   return `<article><h3>${icon(j?'pair':'leaf')} ${j?'Linh thú':'Linh điền'} · ${row[0]}</h3>
    <p>Thu sau ${Math.ceil((row[1]-h.ticks[j])/(!j&&InnerWorld.law(0)?2:1))} năm · Đổi giống sẽ bắt đầu lại vụ này.</p>
    ${list.map((r,i)=>`<button data-do="${j?'hvPet':'hvCrop'}:${i}" aria-pressed="${i===id}"><b>${r[0]} · ${r[1]} năm</b><small>${describe(output(r,false))}${j&&i===1?' · Hộ kiếp +6 điểm %':''}</small></button>`).join('')}
    <small>${j?'Mỗi lứa dùng 2 linh mễ. Thiếu thức ăn, linh thú tự kiếm ăn và giảm nửa sản lượng, vẫn có ít nhất 1 linh tủy.':'Tự thu hoạch và gieo lại mỗi vụ, kể cả khi bế quan nhiều năm.'}</small></article>`
 }
 const recipes=[
   ['Dựng một tầng hộ trận',[8,0,0,1],'Thêm 17 điểm % bảo vệ',h=>h.ward<3,h=>{h.ward++}],
   ['Tu sửa sau kiếp',[6,0,0,0],'Khôi phục ngay sản lượng',h=>h.hurt>0,h=>{h.hurt=0}],
   ['Luyện linh đan',[0,0,3,0],'+1 linh đan',()=>true,()=>{s.pill++}],
   ['Bán lương thực',[0,8,0,0],'+12 linh thạch',()=>true,()=>{s.coin+=12}],
   ['Bán vật tư',[12,0,0,0],'+18 linh thạch',()=>true,()=>{s.coin+=18}]
 ];
 function panel(){
   const d=grade();
   if(!d)return `<div class="haven30"><div class="hvVista"><small>${icon('lock')} Chưa khai mở</small><h2>Phúc địa động thiên</h2><p>Đạt đại cảnh giới 3/7 để khai mở linh điền, nuôi linh thú và dựng hộ trận. Hiện tại ${s.level+1}/7.</p>${btn('tab-train','Đến Tu hành','leaf','primary')}</div></div>`;
   const h=init(),[near,storm]=next(),sky=near===storm,ready=s.xp>=Stage27.need();
   const name=sky?'Thiên kiếp':'Tai kiếp',r=risk(sky,near);
   const expires=InnerWorld.law(2)&&!InnerWorld.law(2,near)?'Hộ giới':InnerWorld.star(2)&&!InnerWorld.star(2,near)?'Trận Tam tài':'';
   const future=s.level<6?'Bậc '+(s.level+2)+'/7 mở '+InnerWorld.unlock(s.level+1):'Tinh vân viên mãn';
   return `<div class="haven30 form${s.level+1}"><div class="hvVista"><small>Khai mở ${s.age-h.born} năm · Cảnh giới ${s.level+1}/7</small>
     <h2>${InnerWorld.name()}</h2><b>${title(d)} · Sản lượng ×${scale()}</b>
     <div class="hvSteps">${Array.from({length:9},(_,i)=>'<span class="'+(i<d?'lit':'')+'">'+(i+1)+'</span>').join('')}</div>
     <small>${future}</small>
     ${d<9?'<p>Lên cấp '+(d+1)+' cần '+describe(cost())+' · Tu vi '+s.xp+'/'+Stage27.need()+' · Thọ nguyên +'+Life.extension(life())+' năm</p>':''}
     ${d<9?btn('level','Thăng Phúc địa','mountain','primary'):''}${btn('tab-train','Tu hành','leaf')}
     ${btn('hvYear','Chăm sóc · 1 năm','compass')}${!ready&&d<9?'<small>Bế quan hoặc chăm sóc để tích tu vi.</small>':''}
    </div>
    <div class="hvStore">${h.store.map((n,i)=>'<div>'+icon(icons[i])+'<b>'+n+'</b><small>'+labels[i]+'</small></div>').join('')}</div>
    ${h.unread?'<div class="threadNote">'+Ritual.report(h.history[0])+btn('hvRead','Đã đọc')+'</div>':''}
    <div class="hvDanger"><b>${name} sau ${near} năm · ${odds(sky,near)}% vượt kiếp</b> · ${Ritual.hint(odds(sky,near))} · Hộ trận ${h.ward}/3
    ${expires?'<small>'+expires+' sẽ hết hạn trước ngày độ kiếp.</small>':''}
    ${near<=2?'<div>'+btn('hvMake:0','Dựng hộ trận · 8 vật tư và 1 linh tủy','','primary',h.ward>=3||!enough(recipes[0][1]))+'</div>':''}
    <p>Tai kiếp mỗi 10 năm kể từ khi khai mở. Cứ 50 năm, thiên kiếp thay tai kiếp. ${sky?'':'Còn '+storm+' năm đến thiên kiếp.'} Mỗi lần độ kiếp tiêu hết hộ trận. Thất bại mất ${r.loss}% kho (làm tròn lên), chịu thương tổn và giảm nửa sản lượng trong ${r.hurt} năm. ${h.hurt?'Còn '+h.hurt+' năm bị giảm sản lượng.':''}</p>
    ${h.history.length?'<details><summary>Nhật ký độ kiếp</summary>'+h.history.map(t=>'<div>'+Ritual.report(t)+'</div>').join('')+'</details>':''}</div>
    ${InnerWorld.panel(h)}
    <div class="hvGrid">${cycle(h,0)}${cycle(h,1)}<article><h3>${icon('hall')} Công phòng</h3><p>Dùng vật tư trong kho · Không tốn năm</p>
     ${recipes.map(([title,fee,desc,allowed],i)=>btn('hvMake:'+i,'<b>'+title+'</b><small>'+describe(fee)+' · '+desc+'</small>','','',!allowed(h)||!enough(fee))).join('')}</article></div></div>`
 }
 function go(id,i,tab){
   if(!id.startsWith('hv'))return false;
   if(tab!=='haven'||!active()||!alive()||s.battle||dlg.open||s.outcome16||s.victory18||Road.compulsory())return true;
   const h=init();
   if(id==='hvYear'){
     Life.year('Chăm sóc '+InnerWorld.name().toLowerCase(),'Ngươi nắn lại dòng nước để luống cuối cũng được tưới, rồi dùng cọc còn dư vá hàng rào. Trời tối, đàn linh thú tự lần theo bờ nước mới mà về.',{xp:36,hp:10});
     Desk.refresh(true);return true
   }
   if(id==='hvRead')h.unread=false;
   else if((id==='hvCrop'||id==='hvPet')&&sane(i,3)){
     const j=+(id==='hvPet'),key=j?'animal':'crop';
     if(h[key]===i)return true;
     h[key]=i;h.ticks[j]=0
   }else if(id==='hvMake'&&recipes[i]){
     const [title,fee,desc,allowed,use]=recipes[i];
     if(!allowed(h)||!enough(fee))return true;
     consume(fee);use(h);log(title,describe(fee)+' · '+desc);notify(title+' · '+desc)
   }else if(!InnerWorld.go(id,i,h.world))return true;
   const at=['.deskBody','.paper'].map(sel=>app.querySelector(sel)?.scrollTop||0);
   save();render();
   ['.deskBody','.paper'].forEach((sel,j)=>{const el=app.querySelector(sel);if(el)el.scrollTop=at[j]});
   return true
 }
 return {active,init,valid,annual,imminent,notice,grade,title,period,life,extraHP,cost,describe,consume,lock,panel,go}
})();

'use strict';
const Desk=(()=>{
 const titles={pets:'Nuôi thú',realms:'Bí cảnh',haven:'Phúc địa',heart:'Tình duyên',bag:'Túi đồ',get manual(){return RareArts.label()},wander:'Du ngoạn giang hồ',study:'Rèn căn cốt',oath:'Thư dưới gốc mai',hero:'Nhân vật',roam:'Du ngoạn',train:'Tu hành',guild:'Tông môn',folk:'Nhân duyên',work:'Mưu sinh',market:'Phường thị',journal:'Nhật ký',event:'Biến cố',map:'Địa đồ',node:'Địa mạch',tales:'Kỳ ngộ',deep:'Tháp Chìm',plot:'Hải ấn',last:'Kết kiếp',duel:'Giao đấu',end:'Kết cục'};
 const symbols={pets:'leaf',realms:'moon',haven:'mountain',heart:'pair',bag:'bag',manual:'book',hero:'person',roam:'compass',train:'leaf',guild:'hall',folk:'pair',work:'coin',market:'store',journal:'book',map:'map',tales:'book',node:'mountain',plot:'crown',deep:'mountain',last:'crown',event:'crown',end:'book',duel:'atk'};
 const routes={guild:'guild',folk:'folk',train:'train',work:'craft',roam:'main',node:'node',tales:'tales',last:'close'};
 const goodsTabs={buy:'Mua hàng',sell:'Bán đồ',forge:'Chế tác',house:'Công trình',relic:'Pháp khí'};
 let owner=null,tab='roam',sub='buy',result=null,ask=null,screenKey='',previous='roam';
 const tag=()=>Free.active()?'Tu tiên tự do':wMode()?'Tứ Châu':seaMode()?'Biển Vong Triều':'Làng Dâu';
 const branches=['wander','oath','tales','node','event','plot','deep','last'];
 function pin(){
   if(!alive()||s.battle||s.victory18||s.outcome16)return;
   if(branches.includes(tab)&&!Road.compulsory())s.excursion={tab,age:s.age,site:Road.here()};
 }
 function resume(){
   const x=s.excursion;
   if(!x||x.site!==Road.here()||!branches.includes(x.tab))return 'roam';
   if(x.tab==='event'&&(s.age!==x.age||!Life.upcoming()))return 'roam';
   if(['node','tales'].includes(x.tab)&&!wMode()||['plot','deep'].includes(x.tab)&&!seaMode())return 'roam';
   return x.tab
 }
 function auto(){
  if(s.victory18)return 'duel';
  if(!alive())return 'end';
  if(s.battle)return 'duel';
  if(Road.compulsory()||s.chron?.read&&Life.upcoming())return 'event';
  if(wMode())return Object.keys(routes).find(k=>routes[k]===s.w.area)||'roam';
  if(seaMode())return ({life:'work',port:'roam',plot:'plot',deep:'deep',last:'last'})[s.sea.route]||'roam';
  return 'roam';
 }
 function sync(){
  if(owner!==s){owner=s;tab=auto();sub='buy';result=null;previous='roam';ask=null;
   if(alive()&&!s.battle&&!s.victory18&&(Free.active()&&s.screen==='heart'||['realms','haven','pets','hero','bag','manual','journal','market','map','wander','oath','study'].includes(s.screen)||(!wMode()&&!Road.compulsory()&&['work','train','guild'].includes(s.screen))))tab=s.screen;
   if(!Road.compulsory()&&!s.outcome16&&!s.victory18){
     if(s.wander?.scene24)tab=s.wander.scene24==='letter'?'oath':'wander';
     else if(tab==='wander'){Wander.begin(true)}
     else if(tab==='oath'&&!s.chron.oath){s.excursion=null;tab='roam'}
   }
   if(!s.excursion)pin();
   if(tab==='manual')Dao.focus();
   if(tab==='market'&&Object.keys(goodsTabs).slice(0,wMode()?5:seaMode()?4:3).includes(s.marketPage))sub=s.marketPage;}
  if(!alive()||s.battle||s.victory18)tab=auto();
  Bazaar.init();Stock.init();
 }
 const navs=()=>['hero','bag','roam','realms','haven','pets','manual','guild',...(wMode()?['folk']:Free.active()?['heart']:[]),'work','market','journal'];
 function active(){
  if(tab==='study'||tab==='train'||tab==='map')return 'roam';return ['wander','oath','event','tales','node','deep','plot','last','duel','end'].includes(tab)?'roam':tab
 }
 function swap(to,returning=false){
  if(to==='heart'&&!Free.active())return;
  if(!alive()||s.battle){if(to==='journal')pop('log');if(to==='hero')pop('profile');return}
  if(Road.compulsory()&&!['journal','market','hero','bag','map'].includes(to))to='event';
  if(to==='event'&&!Road.compulsory()){if(!Life.upcoming())to='roam';else Road.reset()}s.chron.read=to==='event'&&!Road.compulsory();if(tab!==to)result=null;
  if(to==='wander')to=Wander.begin();
  if(to==='oath'&&!s.chron.oath&&s.wander?.scene24!=='letter')to='roam';
  if(to==='roam')s.excursion=null;
  if(to==='map'&&tab!=='map'){previous=tab;Road.setLayer(0)}
  if(to==='manual'&&!(returning&&tab===to)){Dao.focus();RareLibrary.select(false)}
  if(to==='market'&&tab!==to){sub='buy';searchShop('');Stock.reset()}
  if(wMode()&&routes[to]){
   if(to==='guild'&&tab!=='guild')s.w.guild.view='hall';
   if(to==='folk'&&tab!=='folk')s.w.folk.view=-1;
   if(to==='tales'&&tab!=='tales'&&resume()!=='tales')s.w.tales.view=-1;
   s.w.area=routes[to];
  }
  if(seaMode()&&['roam','work','plot','deep','last','train'].includes(to))s.sea.route=({work:'life',plot:'plot',deep:'deep',last:'last'})[to]||'port';
  tab=to;pin();
 }
 function openReminder(to,forced){
  sync();
  if(forced){tab=to;return}
  swap(to);
 }
 function hud(){
 const n=Stage27.need();
 const vital=(label,value,max,kind)=>{
  const complete=!(max>0);
  const amount=max>=100000?combatNumber(value)+'/<wbr>'+combatNumber(max):value+'/'+max;
  return `<div class="hud27-vital ${kind}${max>=100000?' largeVital':''}"><span>${Glossary.mark(kind==='health'?'hp':'xp',label)}</span><progress aria-label="${label}" max="${complete?1:max}" value="${complete?1:value}"></progress><b>${complete?'Viên mãn':amount}</b></div>`;
 };
 const brief=Stats.values().map((value,i)=>'<span class="hudStat"><span>'+['Thân','Pháp','Căn','Ngộ','Vận','Thức'][i]+'</span><b>'+(s.battle?value:'<button class="outfitTrace" data-do="traceStat:'+i+'" aria-label="Nguồn '+Stats.names[i]+' · '+value+'">'+value+'</button>')+'</b>'+Glossary.help('stat'+i,Stats.names[i])+'</span>').join('');
 return `<header class="hud hud27"><div class="crest row">${seal}<span><b>Vạn Kiếp Ký</b><small>${Road.at()} · Kiếp ${meta.lives+Number(alive())}</small></span></div>
 <button data-do="tab-hero" class="who" title="${esc(s.name)}"><b>${esc(s.name)}</b></button>
 <label class="hudStatsToggle"><input type="checkbox" aria-controls="hudAttributes">Chỉ số</label>
 <div class="hud27-stage"><span>${Glossary.mark('realm',esc(Stage27.title()))}</span><div class="ageCalendar22"><small>${Glossary.mark('age',s.age+' / '+Stats.life()+' tuổi')}</small>${SeasonDial.header()}</div></div>
 <div class="hud27-vitals">${vital('Sinh lực',s.hp,s.max,'health')}${vital('Tu vi',s.xp,n,'cultivation')}</div>
 <div class="spirit23" id="hudAttributes" aria-label="Căn cốt">${brief}</div><div class="purse">${icon('coin')} ${s.coin}<small>${Glossary.mark('coin','Linh thạch')}</small></div>
 <div class="tools">${ib('files','save','Bản lưu')+ib('help','help','Cách chơi')+(s.carry>=0?ib('echo','leaf','Tín vật'):'')+tools()}</div></header>`
 }
 function dock(){
  const alerts=Notices.collect();
  return '<nav class="dock" aria-label="Điều hướng chính">'+navs().map(k=>{
    const on=active()===k,blocked=!s.outcome16&&!s.victory18&&((!alive()||!!s.battle)&&!['hero','journal','roam'].includes(k)||alive()&&!s.battle&&Road.compulsory()&&!['hero','bag','market','journal','roam'].includes(k));
    const label=k==='roam'&&Road.compulsory()?titles[auto()]:titles[k];
    const why=blocked?'':(alerts[k]||[]).join(' · ');
    const note=k==='haven'?('title="Phúc địa động thiên · '+(Haven.active()?why||Haven.title(Haven.grade()):'Mở ở cảnh giới 3/7')+'" aria-label="Phúc địa động thiên"'):why?'title="'+esc(why)+'" aria-label="'+esc(label+' · '+why)+'"':'';
    return `<button data-do="tab-${k}" ${on?'aria-current="page"':''} ${blocked?'disabled title="Hoàn tất biến cố trước khi tiếp tục"':note}>${icon(k==='haven'&&!Haven.active()?'lock':symbols[k])}<span>${label}</span>${why?'<i class="dot212" aria-hidden="true"></i>':''}</button>`
  }).join('')+'</nav>';
 }
 function scenePic(p){
  let pack=wMode()?'atlas':seaMode()?'tidePic':'',index=p?.land??s.land;
  if(tab==='manual'||tab==='bag'){pack='rooms';index=tab==='manual'?3:2}
  else if(['guild','train','market','journal'].includes(tab)){pack='rooms';index=['guild','train','market','journal'].indexOf(tab)}
  else if(tab==='hero'){pack='heroArt';index=0}else if(tab==='oath'){pack='rooms';index=3}else if(tab==='study'){pack='rooms';index=1}
  else if(tab==='folk'){pack='rooms';index=3}
  else if(tab==='work'){pack='tidePic';index=0}
  else if(tab==='map'){index=s.land}
  else if(tab==='duel'){pack=seaMode()?'tidePic':'';index=3}
  if(Free.active()&&['roam','map'].includes(tab))return 'vista '+Free.sites[s.free.site][8];
  return 'vista '+pack+' l'+index;
 }
 function guildStatus(){
  if(SonMon.active())return SonMon.status();
  if(!wMode())return Orders.status();
  const g=s.w.guild;return g.rank?Guild.summary().split(' • ')[0]+' · '+g.merit+' công trạng':'Tán tu · Chưa gia nhập môn phái'
 }
 function intro(p){
  const v=tab==='manual'?['Thủ các nhân','Không phải cứ đọc đến trang cuối là đã hiểu được quyển sách. Lúc đủ kinh nghiệm, hãy tự tay phá cảnh. Đến Thiên phẩm, từng lần tiến giai đều phải đón sét trời.']:tab==='bag'?['Người giữ kho','Một ngăn đựng được cả chồng dược phẩm cùng loại. Trang bị mỗi món chiếm một ô, kể cả khi đang đeo. Muốn thêm chỗ thì ghé quầy nhẫn trữ vật.']:tab==='map'||tab==='guild'&&!wMode()?null:Voices.line(tab,sub);
  let caption=tab==='map'?Road.at():tab==='roam'?Road.at():tab==='hero'?s.name:titles[tab];
  let below=tab==='guild'?guildStatus():tab==='market'?'Đợt hàng mới khi '+Bazaar.town().next+' tuổi':tab==='hero'?Birth.originName(s)+' · '+paths[s.path][0]:tab==='map'?(Free.active()?Free.sites[s.free.site][2]+' · Địa chí '+Free.count()+'/16':tag()+' · '+s.age+' tuổi'):tab==='roam'?Free.active()?'Địa chí '+Free.count()+'/16 · '+Free.sites[s.free.site][2]:wMode()?weathers[s.w.weather][0]+' · Phồn thịnh '+s.w.region[s.land]+'/100':seaMode()?'Hải ấn '+seals()+'/4 · '+seasons[season()][0]:'Mảnh chuông '+s.shard+'/3':tab==='folk'?Folk.summary():tab==='train'?Stage27.title()+' · '+paths[s.path][0]:Road.at()+' · '+s.age+' tuổi';
  const still=tab==='guild'&&wMode()&&s.w.guild.view==='charter';
  let badge=still?'Đang tìm hiểu · '+p.title.split(' • ')[0]:tag()+'　/　'+(tab==='roam'?'Du ngoạn':Road.at());
  if(tab==='map')badge=tag()+' · Vị trí hiện tại';
  if(tab==='event'){
    badge='Kiếp thứ '+(meta.lives+1);
    caption=Road.at();below=tag()
  }
  return `<aside class="artColumn"><div class="${scenePic(p)}"><div class="vLabel"><small>${esc(badge)}</small><h1>${esc(caption)}</h1><div>${esc(below)}</div></div></div>
   ${v?`<div class="speaker">${tab==='folk'&&s.w.folk.view>=0?profileFace(s.w.folk.view,true):''}<div><b>${esc(v[0])}</b><p>“${Reading.inline(v[1])}”</p></div></div>`:''}
   ${tab==='duel'&&Auto.insight?Auto.insight():tab==='event'?eventContext():tab==='duel'||tab==='end'?'<div class="speaker"><div><b>'+esc(Road.at())+' · '+s.age+' tuổi</b><p>'+esc(Stage27.title())+' · '+esc(paths[s.path][0])+' · '+s.pill+' linh đan</p></div></div>':''}
   ${tab==='hero'?Gear.slots():tab==='map'?Road.directory():tab==='guild'&&!wMode()?Orders.side():Life.voice(tab)}
   ${tab==='tales'||tab==='node'||tab==='plot'||tab==='deep'||tab==='last'?'<div class="speaker"><div><b>'+esc(tag())+'</b><p>'+esc(wMode()?Tales.summary():seaMode()?'Hải ấn '+seals()+'/4 · '+(s.age>52?'Sau đại triều':(52-s.age)+' năm trước đại triều'):'Mảnh chuông '+s.shard+'/3')+'</p></div></div>':''}
   <div class="artTools">${tab==='map'?btn('tab-roam','Du ngoạn','compass'):btn('tab-map','Địa đồ','map','',!!s.battle||!!s.victory18||!alive())}${wMode()?btn('destiny','Đích đến','crown'):seaMode()?btn('goals','Đích đến','crown'):btn('help','Cách chơi','help')}${btn('tab-journal','Nhật ký','book')}</div></aside>`
 }
 function eventContext(){
   const detail=s.campaign?paths[s.path][0]+' · '+s.pill+' linh đan':'Miên '+s.mien+' · Kha '+s.kha+' · Mảnh chuông '+s.shard+'/3';
   return '<div class="speaker"><div><b>'+esc(Birth.originName(s))+'</b><p>'+esc(detail)+'</p></div></div>'
 }
 const title=(t,v='')=>`<div class="sectionHead"><h2>${esc(t)}</h2>${v?'<small>'+esc(v)+'</small>':''}</div>`;
 function outcome(){return Receipt.html(s.outcome16)}
 let order=null;
 function product(x,i,attr){
   const skill=Gear.ability(x.gear);
   const kind=x.gear!=null?Gear.groups[Gear.items[x.gear][1]]:'';
   const group=x.cat===7?'Trứng linh thú · '+Gear.eggYears(x.gear)+' năm':x.cat===9&&kind?'Bản vẽ · '+kind:Stock.categoryName(x.cat);
   const badge='<small class="shopKind">'+esc(group)+'</small>';
   const body=`${badge}${Mining.itemArt(x.name,x.gear,x.art)}<b>${esc(x.name)}</b><small>${esc(x.desc)}</small>${skill?'<small class="productSkill">'+esc(skill.join(' · '))+'</small>':''}
    <span><strong>${Ferry.costText(x.price,x.jade)}</strong><small>${esc(x.lock||x.tag)}</small></span>`;
   return '<article class="marketProduct kind'+x.cat+'" '+attr+'>'+btn('counter:'+i,body,'','productInfo')+(x.limit>1?btn('bulk:'+i,'Mua sỉ','','productBulk'):'')+'</article>'
 }
 function purchase(i,bulk){
   const x=Bazaar.goods('buy')[i];if(!x||bulk&&x.limit<2)return;
   modal='purchase';order={stock:x.stock,i};
   const quantity=bulk?'<label>Số lượng <select id="orderCount">'+Array.from({length:x.limit-1},(_,j)=>'<option>'+(j+2)+'</option>').join('')+'</select></label>':'';
   const details=x.gear!=null?Gear.preview(x.gear):'<div class="gearName">'+(x.art||Stock.supply(x.name)||icon(x.icon))+'<b>'+esc(x.desc)+'</b></div>';
   const plan=x.cat===7?'<p>Trứng được giữ tại ổ ấp. Vào Nuôi thú để ấp '+Gear.eggYears(x.gear)+' năm tuổi rồi nhận vào túi và trang bị.</p>':x.cat===9?'<p>Học một lần, dùng suốt kiếp.'+(x.gear!=null?' Tại xưởng cần thêm '+Gear.plan(Gear.planKey(x.gear)).cost+'.':'')+'</p>':'';
   dlg.innerHTML=`<div class="spread modalHead"><h2>${esc(x.name)}</h2>${ib('close','close','Đóng')}</div>
    <section class="inventory15 purchase"><div class="productDetails">${plan}${details}</div>
    <div class="orderLine"><span>Đơn giá ${Ferry.costText(x.price,x.jade)} · ${x.tag}</span>${quantity}</div>
    ${Ferry.wallet(!!x.jade)}<div class="orderBill" role="status"></div><footer>${btn('close','Quay lại')}${x.limit>1?btn((bulk?'counter:':'bulk:')+i,bulk?'Mua lẻ':'Mua sỉ'):''}${btn('confirmBuy','Đồng ý mua','','primary')}</footer></section>`;
   const select=dlg.querySelector('#orderCount');
   function update(){
     const n=select?Number(select.value):1,bill=Bazaar.quote(x,n),confirm=dlg.querySelector('[data-do="confirmBuy"]');
     confirm.disabled=true;order.n=0;
     if(!bill)return;
     order.n=n;order.total=bill.total;order.jade=bill.jade;
     const {retail,total,rate,e}=bill;
     const remaining=(s.coin-total)+' linh thạch'+(bill.jade?' và '+(Ferry.balance()-bill.jade)+' Thiên ngọc':'');
     const reason=x.lock||(bill.jade>Ferry.balance()?'Thiếu '+(bill.jade-Ferry.balance())+' Thiên ngọc':s.coin<total?'Thiếu '+(total-s.coin)+' linh thạch':'');
     const short=e.hp>s.max+(e.max||0)-s.hp||e.xp&&xpGain(e.xp)>Stage27.need()-s.xp;
     const {coin,...gain}=e;
     const note=Object.keys(gain).length?gains(gain)+(short?' · Phần hồi máu hoặc tu vi vượt mức tối đa sẽ mất.':''):x.cat===7?'Nhận trứng · Chưa ấp':x.cat===9?'Học bản vẽ':x.cat===8?'Thay túi hiện tại':'Vào túi · '+esc(x.name)+' ×'+n;
     dlg.querySelector('.orderBill').innerHTML=`<span>${note}</span>${rate?'<span>Giảm '+rate+'% · Tiết kiệm '+(retail-total)+' linh thạch tại '+esc(Road.at())+'</span>':''}
       <strong>Tổng ${Ferry.costText(total,bill.jade)} · ${reason?esc(reason):'Còn '+remaining+' sau khi mua'}</strong>`;
     confirm.disabled=!!reason
   }
   if(select)select.onchange=update;
   update();if(!dlg.open)dlg.showModal();dlg.scrollTop=0
 }
 // The query belongs to this view only. Product IDs always refer to the original stock.
 let shopQuery='',shopOwner=null,availableOnly=false;
 const folded=value=>value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/đ/g,'d').trim().replace(/\s+/g,' ');
 function searchShop(value){shopOwner=s;shopQuery=value;availableOnly=false}
 function searchKey(x){
   const it=Gear.items[x.gear];
   const kind=it?Gear.groups[it[1]]:'';
   const category=Stock.categoryName(x.cat);
   return folded([x.name,category,kind,it?Gear.tier[it[2]]:'',it&&[3,6,7].includes(it[1])?'Bảo vật':''].filter(Boolean).join(' '))
 }
 function matchesShop(key,q){
   // Keep compound names together: "linh đan" must not match Áo Đằng La of Linh phẩm.
   if(!q.includes(' '))return key.includes(q);
   const words=key.split(' ');
   return q.split(' ').every(word=>words.includes(word))
 }
 function searchField(total,matches){
   return `<div class="shopSearch" role="search">
     <div class="shopField">
       <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>
       <input id="shopQuery" type="search" maxlength="80" inputmode="search" autocomplete="off" spellcheck="false" aria-label="Tìm theo tên vật phẩm" aria-controls="shopGoods" placeholder="Tìm tên, loại hoặc phẩm…" value="${esc(shopQuery)}">
       <button type="button" id="shopClear" aria-label="Xóa tìm kiếm" ${shopQuery?'':'hidden'}>×</button>
     </div>
     <label class="shopReady"><input type="checkbox" id="shopReady" aria-controls="shopGoods" ${availableOnly?'checked':''}> ${sub==='buy'?'Mua được':sub==='sell'?'Bán được':'Đủ điều kiện'}</label>
     <span role="status" aria-live="polite" aria-atomic="true">${shopCount(total,matches)}</span>
     ${Stock.filter()&&['buy','sell'].includes(sub)?'<button type="button" class="allGoods" data-do="shopFilter:0" '+(matches?'hidden':'')+'>Tìm trong tất cả</button>':''}
   </div>`
 }
 function shopCount(total,n){
   return !n?(total?'Không tìm thấy. Thử tên khác hoặc bỏ bộ lọc.':'Chưa có vật phẩm.'):(n===total?n:n+'/'+total)+' vật phẩm'
 }
 function updateSearch(input){
   const box=input.closest('.shopSearch'),rows=app.querySelectorAll('#shopGoods > [data-shop-name]');
   shopQuery=input.value;
   availableOnly=box.querySelector('#shopReady').checked;
   const q=folded(shopQuery);let matches=0;
   for(const row of rows){
     row.hidden=(availableOnly&&row.hasAttribute('data-locked'))||!matchesShop(row.dataset.shopName,q);
     if(!row.hidden)matches++
   }
   box.querySelector('#shopClear').hidden=!shopQuery;
   const all=box.querySelector('.allGoods');if(all)all.hidden=matches>0;
   box.querySelector('[role=status]').textContent=shopCount(rows.length,matches)
 }
 document.addEventListener('input',e=>{
   if(e.target.id==='shopQuery')updateSearch(e.target)
   if(e.target.id==='shopReady')updateSearch(el('shopQuery'))
 });
 document.addEventListener('click',e=>{
   if(e.target.id!=='shopClear')return;
   const field=el('shopQuery');field.value='';updateSearch(field);field.focus({preventScroll:true})
 });
 function stalls(tabs){
   const shapes={buy:'store',sell:'coin',forge:'atk',house:'hall',relic:'shard'};
   return '<div class="tradeTabs" role="group" aria-label="Giao dịch">'+tabs.map(k=>
     '<button data-do="mart-'+k+'" class="mt-'+k+(sub===k?' active':'')+'" aria-pressed="'+(sub===k)+'">'+icon(shapes[k])+goodsTabs[k]+'</button>'
   ).join('')+'</div>'
 }
 function market(){
  const t=Bazaar.town(),options=Bazaar.goods(sub),buy=sub==='buy',sell=sub==='sell';
  const tabs=Object.keys(goodsTabs).slice(0,wMode()?5:seaMode()?4:3);
  if(shopOwner!==s)searchShop('');
  const filters=Stock.shop(options,sub);
  const q=folded(shopQuery);
  let total=0,matches=0;
  const rows=options.map((x,i)=>{
   if((buy||sell)&&!Stock.accept(x))return '';
   total++;
   const name=searchKey(x),visible=(!availableOnly||!x.lock)&&matchesShop(name,q);
   if(visible)matches++;
   const attr='data-shop-name="'+esc(name)+'"'+(x.lock?' data-locked':'')+(visible?'':' hidden');
   return buy?product(x,i,attr):`<div class="itemLine" ${attr}><div class="medal">${x.art||Stock.supply(x.name)||icon(x.icon)}</div><div><b>${esc(x.name)}</b>${x.tag?' <em>'+esc(x.tag)+'</em>':''}<small>${Glossary.equipment(x.desc)}</small>${x.lock?'<span class="blocked">'+icon('lock')+' '+esc(x.lock)+'</span>':''}</div>${btn('counter:'+i,sell?'Bán · +'+x.price:sub==='house'?'Xây':'Chế tác',sell?'coin':'',sell?'selling':'buying',!!x.lock)}</div>`
  }).join('');
  return title('Phường thị',Road.at())+stalls(tabs)+`
   <div class="marketGates">${Ferry.entry()}</div>
   <div class="marketFunds">${Ferry.wallet(buy&&Ferry.active(),'money',true)}
    <div class="marketStock">${['pill',...(s.campaign?['herb','ore']:[])].map(k=>'<span><b>'+s[k]+'</b> '+Glossary.resource(labels[k])+'</span>').join('')}</div></div>
   <div role="status" class="cycle ${result?'dealDone':''}">${icon(buy?'store':'bag')} ${result?esc(result.t+' · '+result.body)+'　': ''}${buy?'Còn '+(t.next-s.age)+' năm đến đợt hàng mới':sell?'Đã bán '+s.fair.sales+'/2 lô năm nay · Nhận linh thạch ngay':sub==='relic'?'Rèn xong sẽ tự trang bị · Đổi lại trong Mô tả':'Tự tay luyện đan, rèn vũ khí, chăm trứng hoặc vẽ phù. Chọn một nghề để xem chi phí.'}</div>
   ${sub==='forge'?'<div class="shopWorkshop">'+btn('artisan','Luyện đan','pill')+btn('forge:0','Rèn vũ khí và trang bị','store')+btn('forge:4','Ổ ấp linh thú · '+s.pack.eggs.length,'leaf')+btn('drawSeal','Vẽ phù','book')+btn('openSealBooks','Phù phổ','book')+btn('openWorkshop','Phường thợ','store')+'</div>':buy&&(Stock.filter()===7||s.pack.eggs.length)?btn('forge:4','Ổ ấp linh thú · '+s.pack.eggs.length,'leaf','openNest'):''}
   ${!options.length&&['forge','relic'].includes(sub)?Gear.emptyPlans():''}
   ${options.length?searchField(total,matches):''}${filters}<div id="shopGoods" class="merchandise ${buy?'productGrid':''}">${rows}</div>`;
 }
 function feed(){
  return title('Nhật ký',s.log.length+' ghi chép')+`<div class="row wrap journalTools">${btn('fateHall','Kỳ duyên','book','primary')}${wMode()?btn('ledger','Sổ đời','book'):''}${btn('archive','Luân hồi các','crown')+btn('files','Bản lưu','save')}</div>`+logs();
 }
 function row(id,t,sub,shape='map',note='',disabled=false,cls=''){
  if(/^\d+ tháng/.test(note)){sub+=(sub?' · ':'')+note;note=''}
   return btn(id,`<span class="tileIcon">${icon(shape)}</span><span><b>${esc(t)}</b><small>${esc(sub)}</small></span>${note?'<em>'+esc(note)+'</em>':''}`,'','routeAction '+cls,disabled)
 }
 function daybook(){
  const here=Road.here(),places=Road.all();
  const entries=Atlas.news().filter(x=>!x.done).sort((x,y)=>Road.length(here,x.i)-Road.length(here,y.i));
  const news=Life.ribbon('roam');
  const n=entries.length+(news?Number(Life.upcoming())+Number(Haven.imminent())+Number(s.roadTarget!=null):0);
  const cards=entries.map(x=>btn('newsTrip:'+x.i,icon(x.glyph)+'<span><b>'+esc(x.title)+'</b><small>'+esc(places[x.i])+'</small></span><em>'+(x.i===here?'Ở đây':Road.length(here,x.i)+' chặng')+'</em>'+icon('next'),'', 'newsItem25'+(x.i===here?' close25':''))).join('');
  const menu=`<details class="news25"><summary>${icon('bell25')}Tin Tức${n?'<b>'+n+'</b>':''}</summary>
   <div class="digest25"><div class="issue25"><strong>Tin giang hồ</strong><small>Đổi tin sau ${Atlas.left()} năm</small></div>
   ${news}${cards||'<p>Đã giải quyết hết chuyện trong vùng.</p>'}</div></details>`;
  const tag=Free.active()?'Địa chí '+Free.count()+'/16':wMode()?s.age+' / '+s.w.limit+' tuổi':seaMode()?(s.age>52?'Sau đại triều':'Đại triều sau '+(52-s.age)+' năm'):'Làng Dâu';
  const copy=Free.active()?Free.region(here)[0]:wMode()?provinces[s.land][1]:'';
  const tip=Free.active()?Free.tip():wMode()?(s.w.cargo?'':s.age<23?'Thử mở Tông môn ở thanh dưới để nghe từng phái giới thiệu trước khi bái sư.':weathers[s.w.weather][1]):'';
  return `<section class="day25">
    <div class="dayHead25"><div><div class="folioMeta23">${esc(Road.at())} · ${wMode()?esc(tag):s.age+' tuổi · '+esc(tag)}</div>
    <h2>Hôm nay ngươi đi đâu?</h2></div>${menu}</div>
    ${copy?'<div class="copy">'+Reading.html(copy)+'</div>':''}
    ${StoryCompass.render()}
    <div class="waypoints river24 choices25">${row('skyRace','Bảng Thiên kiêu',SkyContest.preview(),'crown','Xem',false,'skyTravel25')}${VillageVisits.entry(row)}${Life.branches(row)}${explore()}</div>
    ${Atlas.localPanel()}
    ${tip?'<p class="tip">'+esc(tip)+'</p>':''}</section>`
 }
 function explore(){
   if(Free.active())return Free.explore(row);
   if(wMode()){
    return row('tab-map','Địa đồ','Tới một trong ba vùng khác','map','0–6 năm')+
     row('tab-tales','Kỳ ngộ',Tales.summary(),'book','Theo truyện')+
     row('tab-node','Địa mạch',s.w.sites[s.land]?'Đã liền mạch · Giúp dân phục hồi':'Vá mạch, cứu tế hoặc gặp thủ hộ','mountain',s.w.sites.reduce((a,b)=>a+b,0)+'/4')+
     row('ledger','Sổ đời','Tìm người quen và xem chuyện cũ','pair','Xem')
   }
   if(seaMode()){
    let z=island(),a=s.land;
    return row('tab-map','Địa đồ','Chọn đảo và xem ngày cập bến','map','0–6 năm')+
     row('choose:0',z.steps[a]===3?'Tu sửa bến cảng':isles[a][4],z.steps[a]===3?'Cần 4 quặng · Tốn 1 năm':islandPlots[a][z.steps[a]][0],'crown',z.steps[a]+'/3',!!current().options[0].lock)+
     row('tab-deep','Tháp Chìm','Thách đấu hoặc đổi chiến lợi phẩm','mountain',z.abyss+'/6')+
     (seals()===4?row('tab-last','Chọn kết cục biển','Xem những kết cục có thể chọn','next','4 ấn'):row('goals','Bốn hải ấn','Theo dõi đồng minh và hướng kết thúc','book',seals()+'/4'))
   }
   return row('tab-map','Địa đồ','Đến vùng khác để tìm cơ duyên','map','0–6 năm')+
    row('act:1','Tìm kỳ ngộ',lands[s.land][1],'book','Khám phá')+
    row('act:4','Tìm Miên','Kết giao · +1 công đức','pair','2 tháng')+row('act:5','Gặp Kha','Kết giao · +1 công đức','pair','2 tháng')
 }
 function routine(){
   const train=tab==='train';
   if(seaMode()&&!train)return null;
   let data=seaMode()?[['choose:2','Bế quan','+'+retreatGain()+' tu vi','leaf'],['seaRest','Dưỡng thương',care().label,'pill'],['tab-deep','Tháp Chìm','Tầng '+s.sea.abyss+'/6','mountain']]:train?[['act:0','Bế quan','+'+retreatGain()+' tu vi','leaf'],['act:3','Dưỡng thương',care().label,'pill']]:[['act:2','Hộ tống thương đoàn','+'+income(wage())+' linh thạch · +1 công lực','coin'],['tab-market','Ghé chợ','Mua bán vật phẩm hoặc rèn trang bị','store']];
   if(Free.active()&&!train)data.splice(1,0,['act:7','Thu hái',gains(Free.gather()),'leaf']);
   const trip=!train&&Seasons.job();
   if(trip)data.splice(1,0,trip);
   return title(train?'Chọn cách tu luyện':titles[tab],Stage27.title())+(trip?Seasons.panel():'')+`<div class="waypoints">${data.map(([id,n,d,k,lock])=>row(id,n,d,k,id.startsWith('tab-')?'Mở':Calendar22.label(({'act:2':Calendar22.cost.escort,'act:7':Calendar22.cost.gather,'act:9':Calendar22.cost.route})[id]||12),lock||n==='Dưỡng thương'&&!!care().lock)).join('')}</div>`;
 }
 // Only village story choices have direct effects here. Roll previews belong to Wander.
 function storyPreview(o){
   if(tab!=='event'||s.campaign||s.event!==null||o.sub||o.lock)return '';
   if(o.battle)return '<small class="costStory">Giao đấu</small>';
   if(o.end!==undefined)return '<small class="costStory">Khép lại kiếp này</small>';
   if(o.set?.sect)return '<small>Cần vượt thử thách của phái</small>';
   const effects={...o.e};
   if(effects.shard&&s.shard>=3){delete effects.shard;effects.xp=(effects.xp||0)+35}
   const lines=[];
   for(const [key,value] of Object.entries(effects)){
     if(!labels[key]||!value)continue;
     const label=key==='hp'&&value>0?'Hồi tối đa '+value+' sinh lực':gains({[key]:value});
     lines.push('<span class="'+(value<0?'costStory':'gainStory')+'">'+esc(label)+'</span>')
   }
   return lines.length?'<small class="storyEffects">'+lines.join(' · ')+'</small>':''
 }
 function options(p){
  const member=tab==='guild'&&s.w.guild.rank,admission=tab==='guild'&&s.w.guild.view==='hall'&&!member;
  const friends=tab==='folk'&&s.w.folk.view===-1;
  const badge=tab==='guild'?(member?Road.at():guildStatus()):tab==='event'?s.age+' tuổi'+(s.event!==null?' · 3 tháng':''):Road.at();
  return (['event','plot','tales','last','node','deep'].includes(tab)?'<div class="folioMeta23">'+esc(tag())+' · '+esc(Road.at())+'</div>':'')+title(p.title,badge)+`<div class="copy storyCopy">${Reading.html(p.body)}</div>
  ${['event','plot','tales','node','last'].includes(tab)?'<h3 class="prompt23">Ngươi sẽ làm gì?</h3>':''}<div class="decisionList ${friends?'contacts':admission?'schools':''}">${p.options.map((o,i)=>{
   if(wMode()&&o.t==='Về hành trình')return '';
   const isBack=/^(Về |Quay lại|Trở lại|Trở về)/.test(o.t)&&(!o.sub||o.sub.includes('Không mất')||o.sub.includes('không mất'));
   const graphic=admission&&i<4?'<span class="schoolArt atlas l'+i+'"></span>':friends&&i<8?profileFace(i):'<span class="number">'+(isBack?'↩':i<9?i+1:'›')+'</span>';
   const join=tab==='guild'&&s.w.guild.view==='charter'&&i===0;
   const label=join?'Dự thi':admission&&i<4?'Xem phái':isBack?'':o.lock?'':'›';
   const school=admission&&i<4;
   return btn('choose:'+i,graphic+'<span><b>'+esc(o.t)+'</b>'+Wander.prompt(i)+storyPreview(o)+(o.sub?'<small>'+esc(o.sub)+'</small>':'')+(school?SchoolFinder.note(i):'')+(o.lock?'<small class="blocked">'+icon('lock')+' '+esc(o.lock)+'</small>':'')+'</span>'+(label?'<em>'+label+'</em>':''),'','decision '+(school&&!SchoolFinder.shown(i)?'schoolMiss ':'')+(isBack?'return ':'')+(join?'oath':'')+(o.opportunity?' pendingChoice':''),!!o.lock)
  }).join('')}</div>`
 }
 function main(p){
  if(tab==='guild'){
   const guild=wMode()?s.w.guild:s.order20,member=guild?.rank;
   const reference=member||SonMon.active()?SchoolFinder.directory():'';
   const content=SonMon.panel(()=>{
    if(!wMode())return Cloister.panel(()=>Orders.panel());
    const hall=s.w.guild.view==='hall';
    const filters=!member&&hall?Admission.ways()+SchoolFinder.controls():'';
    return filters+Cloister.panel(()=>options(member&&hall?{...p,title:'Đại điện',body:p.body.split('\n')[0]}:p))
   });
   return member&&guild.hall29?.page===5&&(!wMode()||guild.view==='hall')?content+reference:reference+content
  }
  if(tab==='haven')return Haven.panel();
  if(tab==='pets')return PetGarden.panel();
  if(tab==='realms')return HiddenRealms.panel();
  if(tab==='heart')return SonMon.shortcut(true)+Fate.panel();
  switch(tab){
   case 'hero':return Gear.panel();case 'oath':return Life.oath();case 'study':return Life.school();case 'wander':return Wander.panel();
   case 'journal':return feed();
   case 'work':return (wMode()?options(p):routine()||options(p))+SkyAuction.entry()+WorkBoard.entry()+Deeds.panel('work')+Ferry.entry()+VanBao.entry();
   case 'market':return market();
   case 'map':return Road.chart();case 'manual':return SonMon.shortcut()+RareLibrary.panel();case 'bag':return Stock.panel();
   case 'roam':return daybook()+(s.age>=35?btn('restLife','Quy ẩn · Chọn đoạn kết','book','plain'):'' );
   case 'end':return (typeof s.fatalTrial32==='string'?Stage27.effect('miss')+Ritual.report(s.fatalTrial32)+'<p>Ngươi không qua khỏi lôi kiếp.</p>':'')+title(ends[s.ending][0],'Kết cục '+(s.ending+1)+'/'+ends.length)+`<p class="copy finale">${Reading.html(ends[s.ending][1])}</p>${Life.epilogue()}${btn('fateHall','Viết hồi ký','book')}${s.gate?.outro?'<p>'+esc(s.gate.outro)+'</p>':''}${Fate.ending()}${Cloister.ending()}${Chronicle.earned(s.ending)}<p class="dedication">${s.age} tuổi · ${Stage27.title()} · +${s.reward} mảnh ký ức</p><div class="row wrap">${btn('archive','Luân hồi các','book')+btn('new','Kiếp mới','leaf','primary')+LifeReview.button()}</div>`;
   case 'duel':return Auto.arena();
   case 'train':return title('Tu hành',Road.at())+QuietYears.panel()+Stage27.panel(p);
   default:return options(p)+(tab==='event'&&s.event!==null?'<br>'+btn('passEncounter','Đi tiếp · 1 tháng','back'):tab==='event'&&!Road.compulsory()?'<br>'+btn('leaveBranch','Để sau · Trở về du ngoạn','back'):'');
  }
 }
 function page(p){
   if(s.outcome16&&alive()&&!s.battle&&!s.victory18)return outcome();
   const exit=['train','tales','plot','node','deep','last'].includes(tab)
     ?btn('leaveBranch','Về Du ngoạn','back','exit18'):'';
   if(s.wander?.scene24&&['wander','oath'].includes(tab))return main(p);
   if((tab==='manual'||tab==='map')&&Haven.imminent())return Life.ribbon(tab)+main(p);
   return (['realms','map','manual','bag','market','duel'].includes(tab)?'':Dao.banner(tab)+(['roam','wander'].includes(tab)?'':Life.ribbon(tab)))+exit+main(p)
 }
 function html(){
  sync();
  const p=alive()&&!s.battle?current():null;
  const k=tab+':'+(p?.title||'')+':'+s.land;
  let anew=screenKey!==k;screenKey=k;
  const receipt=!!s.outcome16&&alive()&&!s.battle&&!s.victory18;
  const storyMode=receipt||['roam','wander','event','oath','tales','plot','node','deep','last','folk','end'].includes(tab);
  const wide=receipt||['roam','wander','oath','bag','manual','train','study','guild','heart','haven','pets','realms','work','market','duel'].includes(tab);
  const side=wide?'':tab==='map'?Road.directory():intro(p);
  return `<div class="desk d-${tab} ${wide?'wide21':''} ${receipt?'report21':''}">${hud()}<div class="deskBody ${anew?'enterPage':''}">${side}<section class="paper sheet ${storyMode?'folio23':''}">${page(p)}</section></div>${dock()}</div>`
 }
function confirmPage(t,msg,yes,op,details,months){
  ask=yes?op:null;modal='confirm';dlg.innerHTML=`<div class="modalHead spread"><h2>${esc(t)}</h2>${ib('close','close','Đóng')}</div>${details||'<p class="askText">'+Reading.inline(msg)+'</p>'}${QuietYears.preview(months)}<div class="row confirmRow">${btn('close','Quay lại','back')+(yes?btn('accept',yes,'next','primary'):'')}</div>`;
  dlg.showModal()
 }
 function after(id,i,trial){
  const option=id==='choose'?current()?.options[i]:null;
  if(id==='seaRest'||id==='act'&&i===3||option?.cmd===treat)return Treatment.open();
  const started=Calendar22.stamp();
  let origAge=s.age,old=tab,top=s.log[0],was=s.w?.guild?.rank;
  const retreat=id==='act'&&i===0||option?.t==='Bế quan';
  if(retreat&&Life.retreatBlocked())return;
  if(id==='act')action(i);
  const showDie=id==='choose'&&!s.campaign&&s.event!==null&&i<2?Wander.resolve(i):null;
  if(id==='choose'){if(!showDie)select(i,trial);if(tab!==old&&tab==='market')return}
  if(id==='hit'&&Auto.commitTurn(i))return;
  if(id==='hit'){Auto.resolve(i);if(s.victory18){tab='duel';save();render();return}}
  if(id==='level'){levelUp();return}
  if(id==='heal')heal();
  if(id==='treatment'&&!treat(i))return;
  const newTab=auto(),elapsed=Calendar22.stamp()-started;
  const timeLabel=elapsed%12?Calendar22.label(elapsed):origAge+' → '+s.age+' tuổi';
  if(!alive()||s.battle||Road.compulsory())tab=newTab;
  else if(elapsed){
   if(old==='guild'&&wMode()){s.w.guild.view='hall';swap('guild')}
   else if(['train','work','folk','tales','node'].includes(old))swap(old);
   else tab=newTab;
  }else if(['level','heal'].includes(id)){tab=old}
  else if(['choose','hit','act'].includes(id)){tab=newTab;if(tab==='roam')s.excursion=null}
  if(top!==s.log[0]&&alive()){
    const x=s.log[0];
    let n=x.title;
    if(wMode()&&was!==s.w.guild.rank)n=s.w.guild.rank?(was?'Thăng chức · ':'Bái sư thành công · ')+Guild.summary().split(' • ')[0]:'Rời phái · Đã trở thành tán tu';
    result={t:(elapsed?timeLabel+' · ':'')+n,body:x.body};
    s.lastNotice=null;
    if(elapsed&&!s.battle&&['act','choose','treatment','hit'].includes(id)){
     const logs=s.log.slice(0,Math.min(5,s.log.indexOf(top)<0?1:s.log.indexOf(top))).reverse();
     s.outcome16=logs.length<2?result:{t:timeLabel+' · '+logs[0].title,body:logs.map((l,j)=>(j?l.title+' · ':'')+l.body).join(' • ')}
     if(retreat){
       s.outcome16.t='Xuất quan · '+(s.age-origAge)+' năm';
       s.outcome16.retreat32=true
     }
     if(branches.includes(old)||old==='roam'){
       s.outcome16.story=true;
       if(old==='tales'||old==='plot')s.outcome16.destination=old;
       s.excursion=null
     }
    }
    else if(!s.battle&&id!=='hit')notify(n);
  }else if(!s.battle){result=null;s.lastNotice=null}
  if((old==='event'||old==='duel')&&roadResume()&&!Road.compulsory()&&alive()){tab='map';previous='roam'}
  save();
  render();if(showDie)showDie();
 }
 function finishTreatment(cost){
   if(mode==='play'&&alive()&&Receipt.begin('treatmentConfirm'))after('treatment',cost)
 }
 function roadResume(){return s.roadTarget!=null&&s.roadTarget!==Road.here()}
 function goDesk(id,i){
  if(mode!=='play'||!s)return false;
  sync();
  if(Domains.go(id,i))return true;
  if(id==='rootChoice'){ManualRoot.choose(i);return true}
  if(id==='quietWait'){QuietYears.act(confirmPage);return true}
  if(id.startsWith('border')){WarCouncil.go(id,i,confirmPage);return true}
  if(id.startsWith('village'))return VillageVisits.go(id,i);
  if(id.startsWith('skyBid'))return SkyAuction.go(id,i);
  if(id.startsWith('skyStory'))return SkyStory.go(id,i);
  if(id.startsWith('sky'))return SkyContest.go(id,i);
  if(Vow.go(id,i)||RareArts.go(id,i,confirmPage)||LawInsight.go(id,i))return true;
  if(SonMon.onAction(id,i,tab,confirmPage)||Haven.go(id,i,tab)||PetGarden.go(id,i,tab)||Fate.go(id,i,tab,confirmPage)||Cloister.go(id,i,tab,confirmPage)||Chronicle.go(id,i,tab)||VanBao.go(id,i,tab)||Ferry.go(id,i,tab))return true;
  if((tab==='map'||tab==='roam'||tab==='realms')&&HiddenRealms.go(id,i))return true;
  if((tab==='map'||tab==='roam'&&['atlasPreview','atlasTake','atlasDark'].includes(id)&&i===Road.here())&&Atlas.go(id,i))return true;
  if(WorkBoard.go(id,i))return true;
  if(id==='deed'){Deeds.choose(tab,i,confirmPage);return true}
  if(Orders.go(id,i,confirmPage))return true;
  if(['localGuild','localRoam','localRecord','localNode'].includes(id)&&tab==='map'&&dlg.open&&modal==='province'){
   dlg.close();if(Road.compulsory())return true;
   if(id==='localRecord'&&Free.active()&&!Free.stamped(Road.here())){swap('roam');return goDesk('act',6)}
   return goDesk(id==='localGuild'?'tab-guild':id==='localNode'&&wMode()?'tab-node':'tab-roam')
  }
  if(id==='newsTrip'&&tab==='roam'&&Atlas.news().some(x=>!x.done&&x.i===i)){
    if(i!==Road.here()){swap('map');Road.setLayer(2);render()}Atlas.go('atlasPreview',i);return true
  }
  if(id==='confirmFight'){
    if(s.victory18){const x=s.victory18.b.origin21;s.victory18=null;result=null;tab=auto();if(alive())swap(roadResume()?'map':Receipt.target(x));save();render();if(tab===x?.from21)Receipt.restore(x)}
    return true
  }
  if(s.victory18&&id.startsWith('tab-')){
    if(id==='tab-journal')pop('log');else if(id==='tab-hero')pop('profile');
    return true
  }
  if(id==='finishOutcome'||id==='breakAfterRetreat'){
    const x=s.outcome16;if(!x||x.roll212)return true;
    const breakthrough=id==='breakAfterRetreat';
    if(breakthrough&&!Receipt.retreatReady(x))return true;
    let dest=Receipt.target(x);
    if(roadResume()&&x.from21==='roam'&&tab==='map')dest='map';
    s.outcome16=null;result=null;s.lastNotice=null;
    SeasonDial.resume(x);
    if(x.guard32&&alive()){Wander.confront(x.guard32);return true}
    swap(dest,true);save();render();if(tab===dest)Receipt.restore(x);
    if(breakthrough)Stage27.show();
    else if(x.rise26===s.level&&alive()&&!Road.compulsory())Spirit26.open(s.level,true);
    return true
  }
  if(id==='accept'){if(!dlg.open||!dlg.querySelector('[data-do=accept]'))return true;let run=ask;ask=null;dlg.close();if(run)run();return true}
  if(id==='dismiss'){result=null;s.lastNotice=null;save();render();return true}
  if(id==='leaveBranch'){
    s.excursion=null;s.pendingStory=null;swap('roam');save();render();return true
  }
  if(id.startsWith('tab-')||id==='map'||id==='shop'||id==='returnMap'){
    let dest=id==='returnMap'?previous:id==='map'?'map':id==='shop'?'market':id.slice(4);
    if(!alive()||s.battle){if(dest==='hero')pop('profile');if(dest==='journal')pop('log');return true}
    const returning=id==='tab-roam';
    if(s.outcome16){Receipt.refuse();return true}
    s.outcome16=null;s.lastNotice=null;
    if(returning&&!Road.compulsory()){
      dest=resume();
      if(s.pendingStory){s.outcome16=s.pendingStory;s.pendingStory=null}
    }
    swap(dest);save();render();return true;
  }
  if(id==='cancelRoute'){if(Free.active())s.free.half=null;s.hike=0;s.roadTarget=null;s.lastNotice=null;swap('roam');save();render();return true}
  if(id==='exercise'&&!s.battle&&alive()){
    confirmPage('Thử sức với mộc nhân?',Gear.forecast({tag:'exercise'})+' Tỷ thí mất 4 tháng. Dù thua, ngươi vẫn sống. Linh đan đã dùng sẽ trừ vào hành trang. Có thể tạm dừng để đổi chiến thuật.','Vào sân · 4 tháng',Life.exercise,null,Calendar22.cost.drill);return true
  }
  if(id==='restLife'&&alive()&&!s.battle&&s.age>=35){
    const n=Life.outcome();
    confirmPage('Quy ẩn · '+ends[n][0],ends[n][1]+' Kết thúc kiếp này để nhận mảnh ký ức?', 'Khép lại kiếp này',()=>{finish(n);save();render()});return true
  }
  if(id==='retire'){
    if(!wMode()||!dlg.open||modal!=='destiny'||s.age<40||s.w.marks||!alive()||s.battle||Road.compulsory())return true;
    dlg.close();swap('last');save();render();return true
  }
  if(id.startsWith('mart-')){if(sub!==id.slice(5))searchShop('');Stock.reset();sub=id.slice(5);s.lastNotice=null;result=null;save();render();return true}
  if(['counter','bulk','confirmBuy'].includes(id)){
    if(tab!=='market'||dlg.open&&modal!=='purchase')return true;
    if(sub==='buy'&&id!=='confirmBuy'){purchase(i,id==='bulk');return true}
    if(id==='confirmBuy'){
      if(sub!=='buy'||!dlg.open||modal!=='purchase'||!order?.n)return true;
      i=order.i;dlg.close()
    }else if(id!=='counter')return true;
    const sc=document.querySelector('.paper').scrollTop;
    if(['forge','relic'].includes(sub)){
      Bazaar.workshop(sub,i,receipt=>{result=receipt;s.lastNotice=receipt},()=>{
        dlg.close();
        document.querySelector('.paper').scrollTop=sc
      });
      return true
    }
    result=tradeOnce(()=>{
      const receipt=id==='confirmBuy'?Bazaar.transact(sub,i,order.n,order):Bazaar.transact(sub,i);
      if(receipt)s.lastNotice=receipt;
      return receipt
    });
    order=null;render();
    document.querySelector('.paper').scrollTop=sc;
    if(result&&sc>90)notify(result.t+' · '+result.body);
    return true;
  }
  if(['travel','land'].includes(id)){if(dlg.open)dlg.close();id='trip'}
  if(['wbuy','make','buy'].includes(id)){if(dlg.open)dlg.close();return goDesk('tab-market')}
  if(id==='trip'&&sane(i,Road.all().length)){Road.details(i);return true}
  if(id==='journey'){
    if(dlg.open&&modal==='province'){
      const to=Math.floor(i/10),method=i%10,from=Road.at();
      const methodName=Road.methodName(method);
      const route=Road.walk(to,method);
      if(route){
        if(from!==Road.at())route.body+=GatePaths.travel();
        s.excursion=null;dlg.close();tab=auto();save();render();
        showTransit(method,methodName,from,Road.all()[to],Road.here()===to,route.body);
      }
    }
    return true
  }
  if(id==='routeMark'){Seasons.askMark(confirmPage);return true}
  if(id==='routeAsk'){Seasons.question();return true}
  if(id==='act'&&[9,10,11].includes(i)){
    if(tab==='work'&&!dlg.open)Seasons.ask(confirmPage,()=>after(id,i),i===9?undefined:i-10);
    return true
  }
  if(id==='act'&&Free.active()&&(i===8||i===7&&tab!=='work'))return true;
  if(['choose','hit','act','level','heal','seaRest'].includes(id)){
   if(id==='choose'&&tab==='guild'&&wMode()&&SonMon.active())return true;
   if(id==='choose'&&tab==='guild'&&wMode()&&i===0&&['charter','leave'].includes(s.w.guild.view)){
    const joining=s.w.guild.view==='charter';
    const t=joining?Guild.page().title.split(' • ')[0]:guildStatus().split(' · ')[0];
    if(joining&&Admission.lock(s.w.guild.target))return true;
    const target=s.w.guild.target;
    confirmPage(joining?t:'Rời tông môn?',joining?'':'Ngươi sẽ mất chức vị và công trạng đang có. Rời môn phái mất 1 năm. Sư đồ, công trình, giải đấu và ủy thác tại đây cũng sẽ mất.',joining?'Dự thi · 1 năm':'Xác nhận rời phái',()=>joining?Admission.test(target,t,result=>{if(s.w.guild.view==='charter'&&s.w.guild.target===target)after(id,i,result)}):after(id,i),joining?Admission.card(s.w.guild.target):null,12);
    return true;
   }
   const choice=id==='choose'&&!s.campaign?current()?.options[i]:null;
   if([1,2].includes(choice?.set?.sect)){
     if(!choice.lock)Admission.test(choice.set.sect-1,choice.t,result=>after(id,i,result));
     return true
   }
   after(id,i);return true;
  }
  return false;
 }
 let lastTap=null,lastKey=0;
 function guard(e){
  const click=e.target.closest?.('button[data-do]');
  if(click?.dataset.do==='settings'||click&&dlg.open&&modal==='settings'&&dlg.contains(click)&&click.dataset.do!=='home')return;

  if(click&&Receipt.blocked(click.dataset.do.split(':')[0])){e.stopImmediatePropagation();e.preventDefault();Receipt.refuse();return}
  // A battle panel may open under the previous tap. Its actions already require an open dialog.
  if(click&&/^(village(?:Open|Visit:\d+|Talk:\d+|Book)|manualTurn(:[0-5])?|clearOrder|battleDetail28|battleOmen|battleEffects|heroEffects|enemyEffects)$/.test(click.dataset.do))return;

  // Navigation and opening the career prompt cannot spend a year. Settlement is guarded separately.
  if(click?.matches('.riverEntry [data-do="river"],.riverList [data-do^="riverView:"],.riverPage .careerChoice'))return;
  const b=e.target.closest?.('button[data-do]');if(!b||b.disabled||['confirmOutcome','revealRoll','finishOutcome','confirmFight'].includes(b.dataset.do)||mode!=='play'||!e.detail||/^(speed:|pauseFight|stepFight|remedy:|pillLimit:)/.test(b.dataset.do))return;
  // A choice can appear under the button that opened the sheet. It only sets a preference.
  if(dlg.open&&dlg.contains(b)&&/^(quickStyle:|quickArts:|adaptiveStar$|autoSecret:|autoArts:|battleStyle:)/.test(b.dataset.do))return;
  // The guide only marks navigation and preview controls, sometimes less than 60px apart.
  // Reading consumes reveal taps first. Turning a page never settles a reward.
  if(b.closest('.lifeReview')&&['reviewNext','reviewBack','reviewEnd'].includes(b.dataset.do))return;
  if(b.classList.contains('firstTarget')||b.dataset.do==='close')return;
  const now=performance.now(),xy=[e.clientX,e.clientY];
  // Let rapid puzzle inputs through. Each paid round and confirmation has its own state guard.
  if(/^(lawStar:|lawUndo$|lawFilter:)/.test(b.dataset.do))return;
  if(/^(rareFlip:|secretFlip:|secretMode:|lampPage:|lampAct:(bell[23]|yin|yang|reset|rise)$|smithLeft:|smithRight:|smithCore:|smithUndo:|blueprint(Pick:|Undo$|Start$|Submit$)|mixStep:|craftFire:|inkPoint:|craftUndo$|craftReset$|craftType:|craftItem:|openCharms$|artisan$|drawSeal$)/.test(b.dataset.do))return;
  const dup=lastTap?.owner===s&&now-lastTap.t<475&&Math.hypot(lastTap.x-xy[0],lastTap.y-xy[1])<60;
  if(/^(sky|hvSky|oFilter:|peerView:|fxQuality:|fxReplay|openEgg:|hallPage:|hvPage:|hvStarPick:|hvLawPick:|hvLawGroup:|hvBack|spirit26|view26|daoStar:|daoZoom:|starView:|autoStar:|starTiming:|art26:|rareCast$|queueRare(?::|$)|rarePage:|rareTab:|rareSlot:|rarePick:|rareRemove$|autoRare:|rareShelf:|gearShow:)/.test(b.dataset.do))return;
  // Different star ids require a separate selection. Keep duplicate protection for the same purchase.
  const action=b.dataset.do;
  const star=b.classList.contains('daoLearn');
  const otherStar=star&&lastTap?.star&&lastTap.action!==action;
  if(!otherStar&&(dup||e.detail>1)){e.stopImmediatePropagation();e.preventDefault();return}
  lastTap={owner:s,t:now,x:xy[0],y:xy[1],action,star};
 }
 function keydown(e){
  if(mode!=='play'||dlg.open||e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;
  if(e.code==='Space'||e.key===' '){
   if(e.shiftKey||!s?.battle||!app.querySelector('.duelBox [data-do="pauseFight"]')||document.querySelector('dialog[open]'))return;
   // Keep native Space activation on other controls and suppress scrolling while held.
   if(e.target.isContentEditable||e.target.closest?.('textarea,select,summary,a[href],button:not([data-do="pauseFight"]),[role="button"],[role="textbox"]'))return;
   e.preventDefault();
   if(!e.repeat)go('pauseFight');
   return
  }
  if(e.repeat||!/^[1-9]$/.test(e.key))return;
  const now=performance.now();if(now-lastKey<420)return;lastKey=now;
  const b=document.querySelectorAll('.paper .decision,.paper .choice')[Number(e.key)-1];if(b&&!b.disabled)b.click();
 }
 function remember(){
   if(!s||owner!==s)return;
   Receipt.remember();pin();s.screen=tab;s.marketPage=sub;
   if(tab==='map'&&!dlg.open)ValleySeasons.prepareMap(s.chapters)
   if(tab==='haven'&&!dlg.open)SeasonHome.preparePost(s.haven)
 }
 function refresh(receipt=false,guard=0){
   if(!alive()||s.battle||Road.compulsory()||tab==='duel')tab=auto();
   const entry=s.log[0];result=alive()&&!s.battle&&entry?{t:entry.title,body:entry.body}:null;s.lastNotice=null;
   if(receipt&&result){
      const a=Receipt.recent(s.log);
      const events=s.log.slice(0,Math.min(4,a<0?1:a+1)).reverse();
      s.outcome16=events.length>1?{t:events[0].title,body:events.map((e,j)=>(j?e.title+' · ':'')+e.body).join(' • ')}:result
     if(entry.title.startsWith('Xuất quan · ')){
       s.outcome16.t=result.t;
       s.outcome16.retreat32=true
     }
     s.outcome16.story=true;
     if(guard)s.outcome16.guard32=guard
   }else if(result)notify(result.t);
   save();render()
 }
 return {searchShop,folded,matchesShop,currentTab:()=>tab,is:k=>tab===k,html,remember,refresh,finishTreatment,openReminder,go:goDesk,key:keydown,guard}
})();
document.addEventListener('click',Desk.guard,true);
document.addEventListener('click',e=>{
 const menu=app.querySelector('.news25[open]');
 if(menu&&!menu.contains(e.target))menu.open=false
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||dlg.open)return;
 const menu=app.querySelector('.news25[open]');
 if(menu){menu.open=false;menu.querySelector('summary').focus()}
});
document.addEventListener('keydown',Desk.key,true);

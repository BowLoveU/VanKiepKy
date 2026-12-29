'use strict';
// A life has its own journal. The door stays where the final sign was seen.
const HiddenRealms=(()=>{
 const realms=[
  {sign:'Đèn trôi ngược',name:'Bến Đò Quên',art:'tidePic l0',glyph:'boat',
   hints:['Một ngọn đèn trôi ngược dòng. Trong quầng sáng, chiếc đò không người ghé bến.'],
   trials:[
    ['Người lái đò dặn “Nước ở đây chỉ biết đường về.” Bên trái, đèn dạt theo con nước. Bên phải, lửa bấc cứ ngược dòng mà đi.','Theo đèn ngược dòng','Xuôi theo nước'],
    ['Trên cọc ghi “Đò chỉ chở bóng”. Hai mái chèo khua cùng lúc. Chỉ chiếc bằng tre in bóng trên sông.','Cầm chèo tre','Cầm chèo đồng'],
    ['Một đứa trẻ chờ ở bến cũ, tay ôm đèn tắt. “Có lửa thì mẹ cháu mới thấy lối về.” Gió đang lùa qua mui.','Che gió, mồi bấc','Treo đèn lên cột']
   ],ending:'Người lái đò gật đầu, đẩy sào rời bến. Qua màn sương, ngươi còn thấy đứa trẻ đứng bên mẹ vẫy tay.'},
  {sign:'Tiếng chạm chén',name:'Vườn Trà Mưa',art:'atlas l1',glyph:'leaf',
   hints:['Chẳng có quán trà nào ở đây. Vậy mà tiếng chén sứ chạm nhau vừa vang lên sau màn mưa.','Giọt mưa rơi vào lòng bàn tay, nóng như trà mới rót. Một hàng trúc rẽ đôi, để lộ chiếc bàn con.'],
   trials:[
    ['Ấm đất có khắc một dòng “Chỉ uống nước chưa chạm đất.” Trong sân có giếng, bên hiên có lá sen đọng mưa.','Hứng mưa trên lá','Múc nước giếng'],
    ['Dưới nắp ấm ghi “Giữ lấy hương”. Gió lùa qua phên, mang theo làn khói thơm về phía rừng.','Khép phên trúc','Mở rộng cửa'],
    ['Chủ vườn viết “Chén đầu mời người trồng”. Bên gốc trà già có tấm bia ghi tên người khai vườn.','Rót trà bên bia','Uống chén đầu']
   ],ending:'Từ kẽ đá sau bia, búp trà non đội đất nhô lên. Mùi hương ấm theo ngươi về tận chân đồi.'},
  {sign:'Dấu chân không người',name:'Thềm Mây Trắng',art:'atlas l2',glyph:'mountain',
   hints:['Giữa trời quang, một dấu giày in trên mây.','Dấu giày hôm nọ lại hiện. Lần này còn có tiếng gậy trúc gõ trên đá.','Gậy trúc vừa chạm đất, cả sườn mây hóa thành bậc thềm.'],
   trials:[
    ['Lão tiều phu gõ thử hai phiến đá. “Cẩn thận, đá rỗng sẽ vỡ.” Phiến đen dội lại cả hồi dài, phiến bạc nghe chắc nịch.','Bước lên đá bạc','Bước lên đá đen'],
    ['Một sợi dây dẫn qua màn mù. Lão dặn bám nút thắt của mình. Gậy trúc của lão buộc dây xanh, trên cầu có hai màu dây.','Lần theo dây xanh','Lần theo dây đỏ'],
    ['Trên đỉnh, lão bảo muốn xuống thì bỏ vật nặng nhất. Cái gùi tre trên lưng ngươi đang đựng cả một tảng đá.','Đặt gùi xuống','Bỏ gậy trúc']
   ],ending:'Hạc trắng khẽ nghiêng cánh tiễn ngươi. Đến chân núi, ngươi mới thấy trên đôi giày cỏ có thêu hai vầng mây.'},
  {sign:'Nét mực giữa trời',name:'Lầu Sao Rơi',art:'atlas l3',glyph:'moon',
   hints:['Một giọt mực rơi từ trời xuống. Trong lòng giọt mực có ngôi sao nhỏ.','Giọt mực thứ hai vạch lên không trung một góc mái cong.','Nét bút đêm nay vẽ thêm cửa sổ. Sau song có người cầm nghiên.','Giọt mực cuối vẽ xong cầu thang. Người bên cửa sổ cúi mình mời khách.'],
   trials:[
    ['Nghiên mực ghi “Dùng ánh sáng mượn”. Nắng rọi thẳng vào nghiên, còn gương đồng hắt một vệt nắng lên giấy.','Hứng tia phản chiếu','Hứng nắng trực tiếp'],
    ['Trên giấy có câu “Chấm nơi sao vắng”. Một nửa kín những chấm vàng, nửa kia chỉ còn nền trời đen.','Chấm lên nền trống','Tô lại sao vàng'],
    ['Người giữ lầu đưa ngươi một tờ giấy ướt. “Đừng để sao nhòe.” Mưa đã tạt đến sát bậu cửa.','Hong giấy trong phòng','Trải giấy ngoài hiên']
   ],ending:'Mực vừa khô, sao trên giấy trở về trời. Trên án thư chỉ còn lại túi gấm ghi tên ngươi.'}
 ];
 const known=()=>s.hiddenRealms?.notes||[];
 const door=note=>note.sites.length===realms[note.id].hints.length;
 const ready=note=>door(note)&&!note.done;
 const at=note=>note.mirror??note.sites.at(-1);
 function valid(r){
   const v=r.hiddenRealms;
   const keeper=r.battle?.tag==='realmKeeper'?r.battle:null;
   const receipt=r.victory18?.b?.tag==='realmKeeper'?r.victory18.b:null;
   if(v===undefined)return !keeper&&!receipt;
   if(!v||!sane(v.turn,1e7)||!Array.isArray(v.notes)||v.notes.length>realms.length)return false;
   let count=0,fighting=false,settled=false;
   const ids=new Set();
   for(const n of v.notes){
     if(!n||!sane(n.id,realms.length)||ids.has(n.id)||!Array.isArray(n.sites)||!n.sites.length||n.sites.length>realms[n.id].hints.length||!n.sites.every(i=>sane(i,r.campaign===3?16:4)))return false;
     if(typeof n.path!=='string'||!/^([ox]{0,3})$/.test(n.path)||typeof n.done!=='boolean')return false;
     if((n.path||n.trail!==undefined)&&!door(n)||n.done&&!n.path||!n.done&&extinguished(n.path)||n.path.startsWith('xx')&&n.path.length>2)return false;
     if(!RealmTrails.valid(n)||extinguished(n.path)&&n.trail!==undefined&&n.trail.length!==n.path.length)return false;
     if(!RealmExpedition.validNote(n,r.campaign===3?16:4,door(n))||!RealmDepths.valid(n))return false;
     if(n.fighting!==undefined){
       if(n.fighting!==true||n.done||!keeper||!matches(n,keeper)||at(n)!==(r.campaign===3?r.free?.site:r.land)||keeper.hp<=0||keeper.hp>keeper.max||r.ending!==null)return false;
       fighting=true
     }
     if(receipt&&matches(n,receipt,true))settled=true;
     count+=n.sites.length;ids.add(n.id)
   }
   return count<=v.turn&&fighting===!!keeper&&settled===!!receipt&&RealmExpedition.valid(v,door)
 }
 function discover(){
   if(!alive())return '';
   const v=s.hiddenRealms??={turn:0,notes:[]};
   const candidates=realms.map((_,i)=>i).filter(i=>!v.notes.some(n=>n.id===i&&door(n)));
   if(!candidates.length)return '';
   const draw=Wander.die(43000000+v.turn++,2*candidates.length);
   if(draw>=candidates.length)return '';
   const id=v.focus??candidates[draw],realm=realms[id];
   delete v.focus;
   const n=v.notes.find(n=>n.id===id)||{id,sites:[],path:'',done:false};
   v.notes=v.notes.filter(x=>x!==n);v.notes.unshift(n);
   n.sites.push(Road.here());
   const msg=(door(n)?'Mở lối vào '+realm.name:'Dấu lạ · '+realm.sign)+' tại '+Road.at();
   log(msg,realm.hints[n.sites.length-1]);
   return ' · '+msg
 }
 function launcher(){
   const count=known().filter(ready).length;
   return btn('realmBook','Bí cảnh'+(count?' · '+count:''),'moon','realmBook'+(count?' lit':''))
 }
 function local(){
   const n=known().find(x=>ready(x)&&at(x)===Road.here())||known().find(x=>!x.done&&at(x)===Road.here());
   if(!n)return '';
   const realm=realms[n.id];
   return btn(door(n)?'realmEnter:'+n.id:'realmBook','<span><b>'+(door(n)?'Bí cảnh · '+realm.name:realm.sign)+'</b><small>'+realm.hints[n.sites.length-1]+'</small></span><strong>'+(door(n)?'Vào xem':'Xem dấu vết')+icon('next')+'</strong>',realm.glyph,'localAction37 realmHere')
 }
 const marker=i=>known().some(n=>ready(n)&&at(n)===i);
 function show(title,body,art=''){
   modal='realm';
   dlg.innerHTML='<section class="realmScreen" aria-labelledby="realmTitle"><header class="'+art+'"><div><small>'+icon('moon')+' Bí cảnh</small><h2 id="realmTitle">'+title+'</h2></div>'+ib('close','close','Đóng')+'</header>'+body+'</section>';
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=0;Reading.story(dlg);
   dlg.querySelector('header button').focus({preventScroll:true})
 }
 function record(n,desk=false){
   const realm=realms[n.id],site=at(n),near=site===Road.here();
   const label=door(n)?realm.name+' · Bậc '+(n.id+1):realm.sign;
   const status=n.done?'Đã rời bí cảnh':door(n)?(n.id?'Trấn thủ':'Tài nguyên')+' · '+Road.all()[site]:'Đã gặp '+n.sites.length+' lần';
   const action=near?btn('realmEnter:'+n.id,n.path?'Đi tiếp':'Vào xem','next','primary'):btn('realmTrip:'+n.id,'Xem đường','map');
   const story=n.sites.map((i,j)=>'<p><b>'+Road.all()[i]+'</b> · '+realm.hints[j]+'</p>').join('');
   const tool=desk?RealmExpedition.journalTools(n,door(n),near):'';
   const follow=desk&&!door(n)?'<small>'+(s.hiddenRealms.focus===n.id?'Đang lần theo · ':'')+'Dấu lạ tiếp theo sẽ thuộc về nơi đã chọn.</small>':'';
   const depth=RealmDepths.rows(n);
   const route=depth.length?' · '+RealmDepths.count(n)+'/'+depth.length+' ải':'';
   const progress=desk&&ready(n)?'<small>'+n.path.length+'/3 chuyện'+route+' · '+(n.path.includes('x')?'1 đèn':'2 đèn')+'</small>':'';
   const note=desk&&n.done?'<small>Luyện trong mộng · Không mất tuổi, không có quà.</small>':'';
   const mirror=ready(n)&&tool?'<p>Dời cửa một lần về '+Road.at()+'. Dấu cũ vẫn ghi trong sổ.</p>'+tool:'';
   return '<article><div><strong>'+label+'</strong><small>'+status+'</small>'+progress+follow+note+'</div>'+(ready(n)?action:tool)+'<details><summary>'+(mirror?'Dấu đã thấy · Dời cửa':'Dấu đã thấy')+'</summary>'+story+mirror+'</details></article>'
 }
 function panel(){
   const priority=n=>n.done?4:!door(n)?3:at(n)!==Road.here()?2:n.path?0:1;
   const list=known().slice().sort((a,b)=>priority(a)-priority(b));
   const local=list.filter(n=>priority(n)<2).length;
   const hint=local?local+' cửa ở đây · Nhận quà mất 1 năm':list.some(ready)?'Xem đường tới cửa hoặc dời cửa về đây.':'Đi đường hoặc du ngoạn giang hồ để tìm dấu lạ.';
   const sealed=list.filter(n=>n.done).length;
   return '<section class="gateDesk"><header><div><small>'+icon('pin')+Road.at()+' · Đã khép '+sealed+'/4 cửa</small><h2>Bí cảnh</h2>'+(sealed<4?'<p>'+hint+'</p>':'')+'</div>'+btn('tab-map','Địa đồ','map')+'</header>'+
     RealmExpedition.sealLock(s.hiddenRealms)+'<div class="gateEntries">'+list.map(n=>record(n,true)).join('')+'</div>'+
     (!list.length?'<div class="gateEmpty"><strong>Chưa thấy dấu lạ</strong><p>Đôi lúc đèn trên mặt nước trôi ngược dòng. Khi gặp chuyện lạ, trở lại đây để xem manh mối.</p>'+btn('tab-roam','Đi du ngoạn','compass','primary')+'</div>':'')+'</section>'
 }
 function journal(){
   const entries=known().slice().sort((a,b)=>Number(ready(b))-Number(ready(a))||Number(a.done)-Number(b.done));
   show('Sổ dấu lạ','<div class="realmPages"><p>Đi đường hoặc du ngoạn giang hồ, đôi khi ngươi sẽ gặp dấu lạ. Có nơi chỉ mở cửa sau vài lần gặp.</p>'+entries.map(n=>record(n)).join('')+
     (!entries.length?'<p>Chưa gặp dấu lạ nào.</p>':'')+'</div>')
 }
 const hits=path=>path.replaceAll('x','').length;
 const extinguished=path=>path.length-hits(path)>=2;
 const blocked=()=>Road.compulsory()||s.age>=Stats.life()||!!s.wander?.scene24;
 const reversed=(id,step)=>Wander.die(55000000+3*id+step,2);
 function prize(n,award=false){
   const t=RealmTrails.at(n.id);
   const book=t.books.find(i=>!Dao.owned().includes(i));
   const egg=t.eggs?.find(i=>!Gear.hasPet(i));
   const items=[];
   let extra=0;
   if(book===undefined)extra+=50;
   else items.push(award?Dao.findBook(book):'Công pháp '+Dao.names[book]);
   if(t.eggs){
     if(egg===undefined)extra+=50;
     else items.push(award?Gear.giveEgg(egg):Gear.eggName(egg))
   }
   return {extra,items:items.join(' · ')}
 }
 function reward(n,end='',extra=0){
   const rank=(end==='lost'||extinguished(n.path))?0:hits(n.path);
   const scale=(n.id+2)*(s.level+1),bonus=end==='won'?n.id:0;
   const e={coin:8+rank*(10+3*scale)+25*bonus+extra+(end==='coin'?30:0)};
   if(end!=='lost'&&!extinguished(n.path))e.coin+=RealmDepths.paid(n);
   if(rank)e.xp=2*Math.min(rank*(6+scale)+15*bonus,Math.max(0,Stage27.need()-s.xp));
   if(rank===3)e.pill=1+Math.floor(s.level/3);
   if(end==='pill')e.pill=(e.pill||0)+2;
   return RealmExpedition.reward(n,end,e,!rank&&(end==='lost'||extinguished(n.path)))
 }
 function summit(n,lock){
   const t=RealmTrails.at(n.id);
   if(!n.id){
     const actions=['coin','pill'].map((type,i)=>btn('realmEnd:'+i,(i?'Lấy đan':'Lấy thạch')+' · '+gains(reward(n,type)),type,'',lock)).join('');
     return {story:t.last,actions,info:''}
   }
   const foe=Clash.preview(RealmExpedition.health(n),RealmDepths.guardian(n).power,'realmKeeper'),{extra,items}=prize(n);
   const info='<b>'+t.keeper+' · '+Clash.title(foe)+'</b><br>'+foe.hp+' sinh lực · '+foe.power+' công<br>Thắng · '+[gains(reward(n,'won',extra)),items].filter(Boolean).join(' · ')+
     '<br>Thua · Sống sót, chỉ còn '+gains(reward(n,'lost'))+'. Đan đã dùng sẽ mất.';
   return {story:t.last,actions:btn('realmEnd:'+(10*n.id),'Đấu với '+t.keeper+' · 1 năm','atk','',lock),info}
 }
 function scene(n,lock,practice=false){
   const node=RealmTrails.current(n),step=n.path.length;
   if(node===6)return summit(n,lock);
   if(!practice&&RealmDepths.pending(n))return RealmDepths.scene(n,lock);
   const open=RealmTrails.exits(n);
   if(open.length){
     const feedback=n.path.endsWith('x')?'Một ngọn đèn vừa tắt. Sai thêm lần nữa, ngươi buộc phải ra ngoài.':'Ngọn đèn soi rõ đường phía trước.';
     return {story:feedback+' Chọn ô sáng nối với chỗ ngươi đứng.',actions:'',info:''}
   }
   const [story,...choices]=RealmTrails.trial(n,realms[n.id]);
   if(reversed(n.id,step))choices.reverse();
   const actions=choices.map((text,i)=>btn('realmPath:'+(100*n.id+10*step+i),text,'next','',lock)).join('');
   if(practice)return {story,actions};
   const preview=answer=>gains(reward({...n,path:n.path+answer}));
   const info='Đúng · '+preview('o')+'<br>Sai · '+(n.path.includes('x')?'Buộc rời đi, chỉ còn ':'Mất một đèn, còn ')+preview('x');
   return {story,actions,info,answer:choices[reversed(n.id,step)]}
 }
 function explore(n){
   const realm=realms[n.id],node=RealmTrails.current(n),t=RealmTrails.at(n.id),lock=blocked();
   const {story,actions,info,answer}=scene(n,lock);
   const payout=n.path&&!(node===6&&!n.id)?btn('realmLeave:'+(10*n.id+n.path.length),'Rời đi · '+gains(reward(n))+' · 1 năm','back','realmExit',lock):'';
   const warn=lock?'Hoàn tất việc đang dở và dành đủ một năm để vào.':'Đóng để tạm dừng. Nhận quà mất 1 năm và khép cửa bí cảnh.';
   const crossing=RealmDepths.pending(n),room=RealmDepths.room(n);
   const title='Bậc '+(n.id+1)+' · '+(room?.name||(crossing?'Ải '+(1+RealmDepths.count(n))+'/'+RealmDepths.rows(n).length:t.names[node]))+' · Còn '+(n.path.includes('x')?1:2)+' đèn';
   const details='<div class="realmTerms" data-reading-frame="realm-'+n.id+'-'+node+'">'+(info?'<p>'+info+'</p>':'')+RealmExpedition.equipment(n,lock,answer)+payout+'<small>'+warn+'</small></div>';
   const view='<div class="realmPages realmJourney'+(crossing?' atCrossing':'')+'"><div class="realmLights">'+title+'</div><p class="storyCopy">'+story+'</p>'+
     RealmTrails.map(n,realm,lock)+(actions?'<div class="realmChoices">'+actions+'</div>':'')+details+'</div>';
   show(realm.name,view,realm.art)
 }
 // The practice route exists only while its dialog is open. It never enters a save or settlement.
 const dreams=new WeakMap();
 function rehearse(n){
   const realm=realms[n.id],end=RealmTrails.current(n)===6||extinguished(n.path);
   const {story,actions}=end?{story:(extinguished(n.path)?'Hai đèn đã tắt. ':'Đã tới đỉnh. ')+'Ngươi tỉnh giấc, nhớ đúng '+hits(n.path)+' trong ba chuyện.',actions:btn('close','Trở về sổ','back')}:scene(n,false,true);
   const title='Luyện trong mộng · Không mất tuổi, không nhận quà';
   show(realm.name,'<div class="realmPages realmJourney gateDream"><div class="realmLights">'+title+'</div><p class="storyCopy">'+story+'</p>'+
     RealmTrails.map(n,realm,end)+(actions?'<div class="realmChoices">'+actions+'</div>':'')+'</div>',realm.art)
 }
 function settle(n,end=''){
   n.done=true;delete n.room;
   const realm=realms[n.id];
   const {extra,items}=end==='won'?prize(n,true):{extra:0,items:''};
   let ending=end?realm.ending:'Ngươi mang những gì nhặt được ra ngoài. Cánh cửa khép lại sau lưng.';
   if(end==='lost')ending='Ngươi tỉnh lại ngoài cửa, chỉ còn vài viên linh thạch.';
   if(extinguished(n.path))ending='Đèn cuối vụt tắt. Khi tỉnh lại ngoài cửa, ngươi chỉ còn vài viên linh thạch.';
   if(items)ending+=' · '+items;
   if(end==='won'&&n.id===3)ending+=RareArts.discover('legacy');
   s.excursion=null;
   Life.year('Bí cảnh · '+realm.name,ending,reward(n,end,extra))
 }
 function matches(n,b,receipt=false){
   if(b.crossing!==undefined)return RealmDepths.matches(n,b,receipt);
   if(receipt&&!n.done)return false;
   const t=RealmTrails.at(n.id);
   return !!t.keeper&&n.trail?.endsWith('6')&&n.path.length===3&&
     !extinguished(n.path)&&b.tag==='realmKeeper'&&b.realmId===n.id&&b.name===t.keeper&&b.boss===true&&b.pattern===n.id
 }
 function finishBattle(b,won){
   const n=known().find(x=>x.id===b.realmId);
   if(s.battle!==b||!n?.fighting||n.done||!matches(n,b)||at(n)!==Road.here()||(won?b.hp!==0:s.hp!==0))return;
   delete n.fighting;
   s.battle=null;s.hp=Math.max(1,s.hp);
   if(won)s.won++;
   if(won&&b.crossing!==undefined){
     const extra=income(RealmDepths.room(n).coin);
     RealmDepths.finish(n,true);
     log('Qua ải · '+b.name,'Thêm '+extra+' linh thạch khi rời an toàn. Mở lại Bí cảnh để đi tiếp.');
     return
   }
   settle(n,won?'won':'lost')
 }
 function challenge(n){
   const t=RealmTrails.at(n.id),room=RealmDepths.room(n);
   n.fighting=true;
   s.excursion=null;
   fight(room?.name||t.keeper,!room);
   const hp=room?.hp||RealmExpedition.health(n);
   Object.assign(s.battle,{tag:'realmKeeper',realmId:n.id,pattern:n.id,hp,max:hp,power:room?.power||RealmDepths.guardian(n).power});
   if(room)Object.assign(s.battle,{crossing:RealmDepths.count(n),lane:n.room.lane});
   Desk.refresh()
 }
 function act(n,id,i,practice=false){
   const step=n.path.length,node=RealmTrails.current(n),open=RealmTrails.exits(n);
   if(!practice&&RealmDepths.pending(n)&&id!=='realmLeave'){
     if(id==='realmDuel'&&RealmDepths.room(n)?.hp){dlg.close();return challenge(n)}
     RealmDepths.choose(n,id,i)
   }else if(id==='realmMove'){
     if(!open.includes(i%10))return;
     n.trail=RealmTrails.route(n)+(i%10)
   }else if(id==='realmPath'){
     if(open.length||node===6||Math.floor(i/10)%10!==step||i%10>1)return;
     if(!practice&&n.id&&!step)n.pass=[];
     n.trail=RealmTrails.route(n);
     n.path+=i%10===reversed(n.id,step)?'o':'x'
   }else if(practice)return;
   else if(id==='realmEnd'){
     if(node!==6||step!==3||i%10>Number(!n.id))return;
     dlg.close();
     if(n.id)return challenge(n);
     settle(n,i?'pill':'coin');Desk.refresh(true);return
   }else if(!step||step!==i%10)return;
   if(practice){rehearse(n);return}
   if(id==='realmLeave'||extinguished(n.path)){
     dlg.close();settle(n);Desk.refresh(true);return
   }
   const tile=id==='realmTile'&&n.room,scroll=dlg.scrollTop;
   save();if(Desk.is('realms'))render();explore(n);
   if(tile){
     dlg.scrollTop=scroll;
     dlg.querySelector('.passPuzzle button:enabled')?.focus({preventScroll:true})
   }
 }
 function go(id,i){
   const tool=/^gateTool[a-z]+[35]?$/.test(id);
   const crossing=['realmFork','realmDuel','realmTile'].includes(id);
   if(!tool&&!crossing&&!['realmBook','realmEnter','realmTrip','realmPath','realmLeave','realmMove','realmEnd','realmDream','gateFocus','gateRelease','gateMirror','gateSeal'].includes(id))return false;
   if(s.outcome16||s.victory18||!alive()||s.battle||dlg.open&&!['realm','province'].includes(modal))return true;
   if(RealmExpedition.deskAction(id,i,s.hiddenRealms,door,blocked()))return true;
   if(id==='realmBook'){journal();return true}
   if(!sane(i,400))return true;
   if(id==='realmDream'){
     if(!Desk.is('realms')||dlg.open||!known().some(n=>n.id===i&&n.done))return true;
     const copy={id:i,path:'',trail:'0'};dreams.set(s,copy);rehearse(copy);return true
   }
   const k=id==='realmPath'||crossing?Math.floor(i/100):tool||['realmEnter','realmTrip'].includes(id)?i:Math.floor(i/10);
   const button=dlg.open&&modal==='realm'&&dlg.querySelector('[data-do="'+id+':'+i+'"]:enabled');
   if(dlg.open&&dlg.querySelector('.gateDream')){
     const copy=dreams.get(s);
     if(button&&copy?.id===k)act(copy,id,i,true);
     return true
   }
   const n=known().find(x=>x.id===k&&ready(x));
   if(!n)return true;
   if(id==='realmTrip'){
     if(dlg.open?modal!=='realm':!Desk.is('realms'))return true;
     if(dlg.open)dlg.close();
     if(!Desk.is('map'))Desk.go('tab-map');
     Road.details(at(n));return true
   }
   if(at(n)!==Road.here())return true;
   if(id==='realmEnter'){explore(n);return true}
   if(!button||blocked())return true;
   if(tool){
     if(RealmExpedition.use(n,id)){save();render();explore(n)}
     return true
   }
   act(n,id,i);return true
 }
 return {valid,discover,launcher,marker,local,go,finishBattle,panel}
})();

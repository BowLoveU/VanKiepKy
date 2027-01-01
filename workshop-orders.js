'use strict';
// The guild lends the raw pieces. A commission can be settled only once in this life.
const WorkshopOrders=(()=>{
 const silver=n=>income(n)+' linh thạch';
 const stops=['Giao cho người sưu tầm','Giao cho người chép sử','Nộp mẫu cho phường đúc'];
 const pay=[40,30,12];
 const names=['Gỗ mục','Khoen gãy','Lưỡi mẻ','Trâm cong','Sứt tai','Mẻ đục'];
 const faults=['Nứt dọc','Rạn chân chim'];
 const questions=['Đi mấy ngày?','Kỵ điều gì?','Qua nơi nào?'];
 const answers=['Ba ngày vượt sông.','Giấy gói phải khô, hòm phải nhẹ.','Đường núi bị chặn, phải dùng bè.'];
 const clients=['Thợ đúc','Người giữ miếu'];
 const pitches=['Nguồn gốc','Chất liệu','Chiến tích'];
 const prices=[[14,42,8],[26,10,36]];
 function payOnce(w,key,n,text){
   w[key]=text+' · '+apply({coin:n});return w[key]
 }
 const done=(title,receipt)=>'<h3>'+title+'</h3><p>'+esc(receipt)+'</p>';
 function stranger(w){
   const title='Người khách áo tơi';
   if(w.delivery)return done(title,w.delivery);
   const asked=w.answers||[];
   return '<h3>'+title+'</h3><p>“Ta phải chở thuốc qua bão. Chỉ đủ giờ trả lời hai câu.”</p>'+
    questions.map((q,i)=>asked.includes(i)?'<p>'+q+' '+answers[i]+'</p>':asked.length<2?btn('guildAsk:'+i,q):'').join('')+
    (asked.length===2?btn('guildSend:0','Rèn hòm kín · 2 quặng · '+silver(50),'', '',(s.ore||0)<2)+
      btn('guildSend:1','Chế phù chống ẩm · 1 sen · '+silver(32),'','',(s.herb||0)<1)+
      btn('guildSend:2','Đan túi mây · Không tốn vật liệu'):'')
 }
 function relic(w,fx){
   const title='Gỡ rỉ trên ấn đồng',stage=w.rust||0;
   if(w.relic)return done(title,w.relic);
   const found=Gear.plans().find(k=>Gear.craftable(Gear.planItem(k))&&!s.pack.plans.includes(k)&&Gear.plan(k).grade>=1);
   const reward=found===undefined?'Đã biết đủ bản vẽ':Gear.plan(found).name;
   return '<h3>'+title+'</h3><div class="etching '+(fx==='guildPeel'?'fleck':'')+'" aria-hidden="true"><span>'+
    ['◈','◈ 山','◈ 山 水'][stage]+'</span><i></i></div><small>'+['Còn lớp rỉ dày.','Đã thấy niên hiệu. Bóc nữa sẽ xóa niên hiệu.','Mẫu đúc lộ ra.'][stage]+'</small>'+
    btn('guildRelic:'+stage,stops[stage]+' · '+silver(pay[stage])+(stage===2?' · '+reward:''))+
    (stage<2?btn('guildPeel:'+stage,'Bóc lớp tiếp · Giá còn '+silver(pay[stage+1])+(stage?' · '+reward:'')):'')
 }
 function tolerances(w){
   const title='Đơn rèn của vệ thành';
   if(w.sword)return done(title,w.sword);
   const edge=w.edge??4,handle=8-edge;
   return '<h3>'+title+'</h3><p>Lưỡi và chuôi cần 4 điểm mỗi phần. Được phép thiếu 1 điểm ở một phần.</p>'+
     '<b>Lưỡi '+edge+' · Chuôi '+handle+'</b><div class="craftTools">'+
     btn('guildEdge:-1','Nắn chuôi','','',edge<=2)+btn('guildEdge:1','Mài lưỡi','','',edge>=6)+'</div>'+
     btn('guildSword',Math.abs(edge-4)>1?'Vượt dung sai · Chỉnh lại':'Giao kiếm · '+(edge>4?'Cắt giáp':edge<4?'Giảm hao sức':'Cân bằng')+' · '+silver(edge===4?20:28),'','',Math.abs(edge-4)>1)
 }
 function scraps(w){
   const mask=w.used||0,study=w.study||[0,0];
   return '<h3>Đổi phế liệu lấy bí quyết</h3><small>Tháo ba món cùng vết nứt để mở cách sửa. Đã tháo sẽ không bán được.</small>'+
    faults.map((f,i)=>'<b>'+f+' · '+study[i]+'/3</b>'+names.map((n,k)=>i!==k%2||mask&(1<<k)?'':
      '<div class="scrapRow"><span>'+n+'</span>'+btn('guildStrip:'+k,'Tháo')+btn('guildSell:'+k,'Bán · '+silver(4))+'</div>').join('')+
      (study[i]===3?(w.fixed?.includes(i)?'<p>Đã sửa mẫu · '+(i?'Ủ nguội':'Ép đai')+'</p>':btn('guildFix:'+i,(i?'Ủ nguội':'Ép đai')+' · Sửa mẫu · '+silver(28))):'')).join('')
 }
 const firings=['Rèn lưỡi cuốc cùng thợ Lý','Rèn đai thùng cùng thợ Vân','Đúc ấn bằng khuôn rồng'];
 const fuel=[1,2,2];
 const coal=mask=>fuel.reduce((left,cost,i)=>left-((mask>>i&1)*cost),3);
 function shift(w){
   if(w.shift)return done('Ba thợ chung lò',w.shift);
   if(w.kiln){
     const {mold,mask}=w.kiln;
     const orders=mold?[2]:[0,1];
     return '<h3>Ba thợ chung lò</h3><p>'+(mold?'Mượn khuôn rồng':'Nhận ca đêm')+' · Còn '+coal(mask)+' giỏ than. Giao đủ đơn nhận '+silver(mold?32:28)+'.</p>'+
       orders.map(i=>mask&(1<<i)?'<p>✓ '+firings[i]+'</p>':btn('guildFire:'+i,firings[i]+' · '+fuel[i]+' than')).join('')
   }
   return '<h3>Ba thợ chung lò</h3><p>Ta, thợ Lý và thợ Vân chỉ còn ba giỏ than. Mỗi đơn tốn hai giỏ. Chọn một ca.</p>'+
     btn('guildShift:0','Nhận ca đêm · Tốn 1 than ban đêm và 2 ban ngày, làm 2 đơn thường · '+silver(28))+
     btn('guildShift:1','Nhường ca · Mượn khuôn rồng, làm 1 đơn đặc biệt · '+silver(32))
 }
 function barter(w){
   if(w.barter)return done('Hội đổi vật',w.barter);
   const i=w.buyer||0,j=w.pitch||0;
   return '<h3>Thanh kiếm cùn của miếu cổ</h3><div class="craftTools">'+clients.map((n,k)=>btn('guildBuyer:'+k,n,'','',i===k)).join('')+
     '</div><div class="pouchTabs">'+pitches.map((n,k)=>btn('guildPitch:'+k,n,'','',j===k)).join('')+'</div><p>'+
     ['Kiếm trấn cửa miếu từ đời trước.','Thân kiếm bằng thép cổ, còn rèn lại được.','Kiếm từng cản giặc trên đèo.'][j]+'</p>'+
     btn('guildBarter','Đổi với '+clients[i]+' · '+silver(prices[i][j]))
 }
 const canShip=i=>s.coin>=12&&materialsFit(s,s.ore+(i?0:6),s.herb+(i?6:0));
 function cargo(w){
   const title='Ba người góp thuyền';
   if(w.cargo)return done(title,w.cargo);
   return '<h3>'+title+'</h3><p>Mỗi người góp 12 linh thạch cho 6 kiện. Người nhận đầu giữ quặng tốt, người sau nhận sen. Nước ngấm có thể làm hỏng 0–3, 0–2 và 0–1 kiện theo thứ tự.</p>'+
    [0,1,2].map(i=>btn('guildShip:'+i,'Nhận phần '+(i+1)+' · '+(i?'sen':'quặng')+' · −12 linh thạch','','',!canShip(i))).join('')
 }
 function ship(w,i){
   if(!canShip(i))return;
   const goods=[0,1,2].map(k=>6-rand(4-k)),left=goods.reduce((n,k)=>n+k,0);
   const names=['Lão Đinh','Trì Vân'];names.splice(i,0,'Ngươi');
   s.coin-=12;s[i?'herb':'ore']+=goods[i];
   return w.cargo=names.map((name,k)=>name+' '+goods[k]+(k?' sen':' quặng')).join(' · ')+' · Còn '+left+'/18 kiện · Hỏng '+(18-left)
 }
 function mine(w){
   const title='Tin mỏ mới';
   if(!s.campaign)return '<small>Đơn nguyên liệu mở ở hành trình có quặng và sen.</small>';
   const quote=Bazaar.goods('buy').find(x=>x.e.ore).price;
   const line='<p>Giá 3 quặng tại '+esc(Road.at())+' · '+quote+' linh thạch.</p>';
   if(w.mine)return done(title,w.mine)+line;
   return '<h3>'+title+'</h3>'+line+
     btn('guildMine:0','Bán riêng · '+silver(24)+' · Chợ này giảm 10%')+
     btn('guildMine:1','Công bố · Mọi chợ giảm 20%')+
     btn('guildMine:2','Giữ kín · +5 quặng','','',!materialsFit(s,s.ore+5))
 }
 function discount(v,id){
   if(id!==2||s.workshop?.news==null)return v;
   const site=s.workshop.news;
   return Math.max(1,Math.round(v*(site===-1?.8:site===Road.here()?.9:1)))
 }
 function action(w,id,i){
   if(id==='guildAsk'&&sane(i,3)&&!w.delivery){
     const asked=w.answers??=[];
     if(asked.length<2&&!asked.includes(i)){asked.push(i);return answers[i]}
   }
   if(id==='guildSend'&&sane(i,3)&&w.answers?.length===2&&!w.delivery){
     if(i===0&&s.ore>=2){s.ore-=2;return payOnce(w,'delivery',50,'Hòm kín chống bão, bè qua sông chậm hơn')}
     if(i===1&&s.herb>=1){s.herb--;return payOnce(w,'delivery',32,'Phù nhẹ và khô, thuốc tới đúng giờ')}
     if(i===2)return w.delivery='Nước lọt qua nan. Khách không trả công.'
   }
   if(id==='guildPeel'&&i===(w.rust||0)&&!w.relic&&i<2){w.rust=i+1;return 'Đã bóc lớp '+(i+1)}
   if(id==='guildRelic'&&i===(w.rust||0)&&!w.relic){
     const key=Gear.plans().find(k=>Gear.craftable(Gear.planItem(k))&&!s.pack.plans.includes(k)&&Gear.plan(k).grade>=1);
     return payOnce(w,'relic',pay[i],stops[i]+(i===2&&key!==undefined?' · '+Gear.learn(key):''))
   }
   if(id==='guildEdge'&&!w.sword&&[-1,1].includes(i)){
     w.edge=Math.min(6,Math.max(2,(w.edge??4)+i));return 'Đã điều chỉnh độ cân'
   }
   if(id==='guildSword'&&!w.sword){
     const n=w.edge??4;
     if(Math.abs(n-4)<=1)return payOnce(w,'sword',n===4?20:28,n>4?'Phá giáp':n<4?'Giảm hao sức':'Cân bằng')
   }
   if(['guildSell','guildStrip'].includes(id)&&sane(i,6)&&!((w.used||0)&(1<<i))){
     w.used=(w.used||0)|(1<<i);
     if(id==='guildSell')return names[i]+' · '+apply({coin:4});
     (w.study??=[0,0])[i%2]++;return 'Đã tháo '+names[i]
   }
   if(id==='guildFix'&&sane(i,2)&&w.study?.[i]===3&&!w.fixed?.includes(i)){
     (w.fixed??=[]).push(i);return 'Sửa '+faults[i]+' · '+apply({coin:28})
   }
   if(id==='guildShift'&&!w.shift&&!w.kiln&&sane(i,2)){
     w.kiln={mold:!!i,mask:0};return i?'Đã mượn khuôn rồng.':'Đã nhận ca đêm.'
   }
   if(id==='guildFire'&&w.kiln&&!w.shift&&sane(i,3)){
     const {mold,mask}=w.kiln;
     if(mold!==(i===2)||mask&(1<<i)||coal(mask)<fuel[i])return;
     const now=w.kiln.mask=mask|(1<<i);
     if(now!==(mold?4:3))return firings[i]+' · Còn '+coal(now)+' than.';
     delete w.kiln;
     return payOnce(w,'shift',mold?32:28,mold?'Khuôn rồng · 1 đơn, dư '+coal(now)+' than':'Ca đêm · 2 đơn, tiết kiệm 1 than')
   }
   if(id==='guildBuyer'&&sane(i,2)&&!w.barter){w.buyer=i;return clients[i]}
   if(id==='guildPitch'&&sane(i,3)&&!w.barter){w.pitch=i;return pitches[i]}
   if(id==='guildBarter'&&!w.barter)return payOnce(w,'barter',prices[w.buyer||0][w.pitch||0],clients[w.buyer||0]+' · '+pitches[w.pitch||0]);
   if(!s.campaign)return;
   if(id==='guildShip'&&sane(i,3)&&!w.cargo)return ship(w,i);
   if(id==='guildMine'&&sane(i,3)&&!w.mine){
     if(i===2){if(materialsFit(s,s.ore+5))return w.mine='Khai thác kín · '+apply({ore:5});return}
     w.news=i?-1:Road.here();
     return w.mine=i?'Mọi chợ giảm 20% giá quặng.':'Chợ '+Road.at()+' giảm 10% giá quặng · '+apply({coin:24})
   }
 }
 function panel(w,tab,fx){
   if(tab===0)return stranger(w)+relic(w,fx)+tolerances(w)+scraps(w);
   return mine(w)+(s.campaign?cargo(w):'')+shift(w)+barter(w)
 }
 return {panel,action,discount}
})();

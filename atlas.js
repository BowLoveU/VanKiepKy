'use strict';
// Routes are projected from the travel graph. Hovering and inspecting leave the save untouched.
const Atlas=(()=>{
 const titles=['Đường đi','Thế lực','Chuyện','Biến thiên'];
 const colors=['#72c9c0','#ba9cde','#a4c478','#ddaa68'];
 const events=[
  ['Hội thuyền đêm','Dẫn đò trong sương','Đêm hội, ai cũng treo đèn đỏ trên thuyền. Riêng bà lão ở bến dưới xin ngươi thắp một ngọn đèn trắng. Bà bảo con trai đi lính xa nhà đã mười năm, chỉ nhớ được màu đèn tang cha. Thuyền qua doi cát, trong sương có tiếng gọi đò. Người khách cuối cùng trả công bằng một viên đá còn ấm rồi bước vội lên bờ. Bà lão đánh rơi cả gậy. Hai người đứng ôm nhau cho tới khi ngọn đèn trên tay ngươi cháy hết bấc.',{coin:28,hp:8},'boat'],
  ['Hoa ngàn năm','Canh hoa nở','Ngươi nhận trông một nụ hoa mà ba đời người giữ vườn chưa từng thấy nở. Lão chủ vườn đã mù, cứ một canh giờ lại chống gậy ra hỏi hoa màu gì. Đến canh tư, cánh hoa hé mở, trong suốt như lớp băng đầu mùa. Ngươi còn đang nghĩ cách tả thì ông đã mỉm cười. “Thơm đúng như lời cha ta kể.” Khi trời sáng, ông hứng giọt sương cuối cùng trên đài hoa, nhỏ lên vết thương cho ngươi.',{hp:36,pill:1},'leaf'],
  ['Tiếng chuông cổ','Nghe kinh đêm','Tiếng chuông dẫn ngươi lên nền chùa cũ. Trên xà còn một đoạn dây thừng, phía dưới là bóng một vị tăng già đang quét lá. Mỗi lần chổi tre chạm đất, ngươi lại nghe một tiếng ngân. Ngươi nhặt chiếc chổi thứ hai, lặng lẽ quét từ thềm xuống cổng. Đến lúc ngẩng đầu, sân đã sạch, bóng người cũng tan. Trên đường xuống núi, ngươi thử vận khí theo nhịp chổi đêm qua. Dòng khí vẫn hay nghẽn giữa ngực bỗng trôi qua thật nhẹ.',{xp:30,good:1},'crown'],
  ['Trạm phát cháo','Giúp dân chạy lũ','Ngày đầu mở bếp, một đứa bé xếp hàng ba lượt. Có người định đuổi nó đi. Ngươi theo chân nó qua chân đê, thấy hai ông bà già nằm trên tấm cửa gỗ, thay nhau ăn chung một chiếc thìa. Hôm sau, ngươi đóng chiếc xe nhỏ, đẩy nồi cháo đến tận những lều xa. Đến mùa gặt, người làng dựng bếp gạch trên gò đất cao. Bên bếp có ba chiếc bát men xanh, mỗi chiếc úp sẵn một chiếc thìa.',{good:2,coin:18,herb:2},'hall'],
  ['Chợ dưới trăng','Định giá cổ vật','Chủ quán đẩy sang một chiếc chén sứt miệng, bảo ngươi cứ nói thật, nếu là đồ giả thì đêm nay lão còn kịp trả hàng. Ngươi rót trà vào chén rồi nghiêng dưới trăng. Những đường rạn dưới đáy ghép thành nét vẽ một con ngõ có cây hòe. Lão vội lấy từ trong hòm ra một chiếc đĩa. Đặt cạnh nhau, con ngõ nối liền với cánh cổng nhà lão thuở nhỏ. Lão gói cả hai vào khăn rồi vui vẻ trả tiền công.',{coin:34},'moon'],
  ['Sao băng','Tìm đá từ trời','Vệt lửa rơi xuống sau đồi. Khi ngươi tìm tới, một cô bé chăn dê đã ngồi bên miệng hố, tay ôm chiếc rổ tre. Nó hỏi liệu đêm nay trời có thủng một lỗ hay chăng. Ngươi nhặt lấy mảnh đá còn ấm, cùng nó đợi đến khi mây tan rồi lần lượt đếm từng ngôi sao trên cán Đẩu. Đếm đủ bảy ngôi, nó yên lòng ra về. Còn ngươi ngồi lại đến sáng, lần đầu thấy rõ đường đi của linh khí trong lòng bàn tay.',{xp:24,coin:12},'shard']
 ];
 const cycle=()=>Math.floor((s.age-16)/6);
 const left=()=>6-(s.age-16)%6;
 function valid(r){
   const m=r.atlas21;
   return (r.asc21===undefined||r.asc21===true)&&(m==null||sane(m.cycle,Math.floor((r.age-16)/6)+1)&&Array.isArray(m.taken)&&m.taken.length<=3&&m.taken.every(i=>sane(i,r.campaign===3?16:4))&&new Set(m.taken).size===m.taken.length)
 }
 function news(){
  const c=cycle(),n=Road.all().length,base=((s.fairSeed||0)>>>0)%n;
  return [0,1,2].map(k=>{
    const i=(base+c*3+k*(n===4?1:5))%n;
    const [title,action,story,e,glyph]=events[(base+c+k*2)%events.length];
    return {i,title,action,story,e,glyph,done:s.atlas21?.cycle===c&&s.atlas21.taken.includes(i)}
  })
 }
 const tasks={
   boat:'Thắp đèn dẫn thuyền qua doi cát, đưa khách về bến an toàn trong sương.',
   leaf:'Canh nụ hoa quý qua đêm và hứng giọt sương đầu tiên khi hoa nở.',
   crown:'Lần theo tiếng chuông đến nền chùa cũ, giúp vị tăng quét sân và lắng nghe nhịp thở.',
   hall:'Nấu cháo ở chân đê rồi đẩy xe đến những lều có người già và trẻ nhỏ.',
   moon:'Soi chiếc chén sứ dưới trăng, tìm dấu vết để phân biệt đồ thật và đồ giả.',
   shard:'Tìm viên đá vừa rơi xuống sau đồi và quan sát đường đi của các vì sao.'
 };
 const fame=x=>x.e.good?Math.min(100-s.reputation,2*x.e.good):0;
 const prize=x=>gains(x.e)+(fame(x)?' · Thanh danh +'+fame(x):'');
 const dark={
   hall:['Bán gạo cứu tế','Ngươi giấu một bao gạo dưới chiếu rồi bán cho lái buôn. Đêm ấy, bếp cháo tắt lửa khi hàng người vẫn còn dài. Dân làng nhận ra dấu kho trên bao gạo.',{coin:28}],
   moon:['Đánh tráo chén cổ','Ngươi tráo chiếc chén thật lấy hàng nhái. Người học việc bị đuổi vì trông quầy sơ suất. Vết mực trên đáy chén giả khiến cả chợ biết tên ngươi.',{coin:38}]
 };
 const loss=()=>Math.min(4,s.reputation+100);
 function route(x){
   const routes=[0,1,2,3].map(k=>({...Road.quote(x.i,k),k})).filter(q=>!q.lock);
   const timely=routes.filter(q=>q.years<left()&&s.age+q.years<Stats.life());
   const best=timely.sort((a,b)=>a.cost-b.cost||(a.energy||0)-(b.energy||0)||a.years-b.years)[0];
   if(!best)return routes.length?'Không kịp tham gia trước hạn tin hoặc khi hết thọ nguyên.':'Chưa có đường khả dụng. Xem điều kiện từng cách đi.';
   const net=income(x.e.coin||0)-best.cost;
   return 'Rẻ nhất kịp hạn · '+Road.methodName(best.k)+(best.lift?' (đi nhờ chặng đầu)':'')+' · '+best.years+' năm · Phí '+best.cost+' linh thạch'+
     (best.energy?' và '+best.energy+' linh tức':'')+'. Linh thạch ròng '+(net>0?'+':'')+net+' (chỉ trừ phí đi).'
 }
 function preview(i){
   const x=news().find(a=>a.i===i);if(!x)return;
   const local=i===Road.here(),back=modal==='province'&&dlg.open;
   const deadline=x.done?'Đã hoàn thành':'Còn '+left()+' năm · Bắt đầu trước tuổi '+(s.age+left());
   const travel=local?'':Road.length(Road.here(),i)+' chặng · '+route(x);
   modal='atlasPreview';
   dlg.innerHTML=`<section class="event33" aria-labelledby="eventName33">
    <header><small>${icon(x.glyph)} ${esc(Road.all()[i])} · ${deadline}</small>${ib(back?'trip:'+i:'close','close','Đóng')}</header>
    <h2 id="eventName33">${x.title}</h2>
    <b>${x.action} · 1 năm</b><p>${tasks[x.glyph]}</p>
    ${x.done?'':'<div><small>Phần thưởng</small><strong>'+esc(prize(x))+'</strong></div>'}
    ${travel&&!x.done?'<p>'+travel+'</p>':''}
    ${local&&!x.done&&dark[x.glyph]?'<div class="dark34"><small>Ma đạo · '+esc(gains(dark[x.glyph][2]))+' · Thanh danh −'+loss()+'</small>'+btn('atlasDark:'+i,dark[x.glyph][0]+' · 1 năm','moon','',Road.compulsory())+'</div>':''}
    <footer>${btn('trip:'+i,local?'Xem địa điểm':'Xem đường đi',local?'pin':'map')}
    ${local&&!x.done?btn('atlasTake:'+i,'Tham gia · 1 năm','next','primary',Road.compulsory()):''}</footer>
   </section>`;
   if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
   dlg.querySelector('header button').focus({preventScroll:true})
 }
 function go(id,i){
   if(id==='atlasPreview'){preview(i);return true}
   if(id==='atlasList'){
     const body=app.querySelector('.d-map .deskBody');
     if(!body||dlg.open)return true;
     const list=body.classList.toggle('showRoutes');
     const button=body.querySelector('.atlasToggle');
     button.textContent=list?'Địa đồ':'Danh sách';button.setAttribute('aria-expanded',list);
     return true
   }
   if(id==='viewMap'&&sane(i,titles.length)&&!dlg.open){
     const list=app.querySelector('.d-map .showRoutes');
     Road.setLayer(i);render();
     if(list||i===3&&!wideMap.matches)go('atlasList');
     return true
   }
   if(id!=='atlasTake'&&id!=='atlasDark')return false;
   if(!dlg.open||modal!=='atlasPreview'||Road.compulsory()||i!==Road.here())return true;
   const x=news().find(a=>a.i===i&&!a.done);if(!x)return true;
   const alt=id==='atlasDark'&&dark[x.glyph];
   if(id==='atlasDark'&&!alt)return true;
   dlg.close();if(s.atlas21?.cycle!==cycle())s.atlas21={cycle:cycle(),taken:[]};
   s.atlas21.taken.push(i);s.excursion=null;
   const market={boat:'festival',leaf:'flower',shard:'meteor'};
   if(alt){
     const delta=changeReputation(-loss());
     Life.year(alt[0],alt[1]+' · Thanh danh '+delta,alt[2]);Desk.refresh(true);return true
   }
   const delta=changeReputation(fame(x));
   VanBao.adventure(market[x.glyph],true,x.action,x.story+(delta?' · Thanh danh +'+delta:''),x.e);Desk.refresh(true);return true
 }
 const order=()=>Free.active()?Free.layout:[0,1,2,3];
 // Fixed landmarks keep routes recognisable across visits. Only the coastline is procedural.
 const wideMap=matchMedia('(min-width:981px)');
 const coords=()=>!Free.active()?[[15,49],[45,23],[55,77],[84,43]]:wideMap.matches?[
   [39,10],[59,19],[78,11],[90,34],
   [19,21],[41,37],[63,44],[81,58],
   [10,46],[28,55],[49,61],[65,79],
   [14,80],[30,79],[47,87],[86,87]
 ]:[
   [11,17],[34,10],[57,16],[80,11],
   [19,39],[42,36],[68,42],[89,33],
   [11,61],[32,55],[55,63],[81,59],
   [17,87],[40,83],[65,90],[89,82]
 ];
 wideMap.addEventListener('change',()=>{
   const scene=document.querySelector('.atlas23 .scene21:not(.few21)');
   if(!scene||!Free.active())return;
   const pos=coords();
   scene.querySelector('.land21').outerHTML=terrain(+scene.dataset.layer);
   scene.querySelectorAll('.area21').forEach((button,k)=>{
     button.style.left=pos[k][0]+'%';button.style.top=pos[k][1]+'%'
   })
 });
 const tone=i=>Free.active()?Free.sites[i][1]:i;
 const dist=i=>Road.length(Road.here(),i);
 function path(i){
   let j=Road.here(),p=[j];
   while(j!==i&&p.length<=16){j=Free.active()?Free.next(i,j):j+Math.sign(i-j);p.push(j)}
   return p.map(k=>coords()[order().indexOf(k)].join(',')).join(' ')
 }
 function shore(pos,k){
   const [x,y]=pos[k],size=pos.length===4?18.8:9.7;
   let seed=1937+101*k+73*(s.campaign||0);
   function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
   const phase=noise()*6.28,skew=.74+noise()*.52;
   return Array.from({length:96},(_,n)=>{
     const a=n*Math.PI/48,dx=Math.cos(a)*skew,dy=Math.sin(a)/skew;
     let radius=size*(.96+.15*Math.sin(3*a+phase)+.09*Math.cos(5*a-phase)+.05*Math.sin(9*a+phase)+.055*(noise()-.5));
     // Stop each ray short of its neighbours' bisectors so clickable regions never overlap.
     for(const [u,v] of pos){
       const dot=(u-x)*dx+(v-y)*dy;
       if(dot>0)radius=Math.min(radius,(.425+.015*noise())*((u-x)**2+(v-y)**2)/dot)
     }
     for(const [start,d] of [[x,dx],[y,dy]])if(d)radius=Math.min(radius,((d>0?99:1)-start)/d*(.97+.03*noise()));
     return [(x+radius*dx).toFixed(2),(y+radius*dy).toFixed(2)]
   }).join(' ')
 }
 function terrain(layer){
   const arr=order(),pos=coords();
   let out='',trails='';
   arr.forEach((i,k)=>{
     const here=Road.here()===i,f=Orders.owner(i);
     const tint=here?'#eab15e':colors[layer===1?f.id%4:tone(i)];
     const pts=shore(pos,k),[x,y]=pos[k];
     out+='<g style="color:'+tint+'"><polygon data-site="'+i+'" points="'+pts+'" fill="currentColor" fill-opacity="'+(here?.34:layer===1?.25:.14)+'" stroke="currentColor"/>';
     for(const r of [.91,.72])out+='<polygon class="contour" transform="translate('+x+' '+y+') scale('+r+') translate('+(-x)+' '+(-y)+')" points="'+pts+'"/>';
     out+='</g>';
     for(let j=0;j<k;j++)if(Road.length(i,arr[j])===1)trails+='M'+pos[j]+'L'+pos[k]
   });
   return '<svg class="land21" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="'+trails+'"/>'+out+'<polyline points="'+(s.roadTarget!=null?path(s.roadTarget):'')+'"/></svg>'
 }
 function view(layer){
   const a=Road.all(),stories=news(),pos=coords(),trade=VanBao.bulletin();
   return `<div class="atlas21 atlas23"><div class="heading21"><h2>Thiên hạ đồ</h2><span>${['Làng Dâu','Biển Vong Triều','Tứ Châu','Tu tiên tự do'][s.campaign||0]}　·　${s.places20.length}/${a.length} đã đến</span></div>
   <div class="pan21"><div data-layer="${layer}" class="scene21 ${Free.active()?'':'few21'}">${terrain(layer)}${order().map((i,k)=>{
     const here=i===Road.here(),f=Orders.owner(i),x=stories.find(t=>t.i===i&&!t.done),mail=Orders.target()===i;
     const sub=layer===1?f.name:layer===2&&x?x.title:here?'Đang ở đây':mail?'Giao thư':(layer===2&&Free.active()?Free.stamped(i)?'Đã ghi':'Địa chí':dist(i)+' chặng');
     return `<button data-do="trip:${i}" data-site="${i}" class="area21 ${here?'here21':''} ${mail?'mail20':''} ${s.places20.includes(i)?'been21':''}" style="left:${pos[k][0]}%;top:${pos[k][1]}%;--tint:${colors[tone(i)]}"><i>${icon(here?'pin':layer===1?'hall':['boat','mountain','leaf','atk'][tone(i)])}</i><b>${a[i]}</b><small>${sub}</small> ${trade.site===i?'<span class="tradeDot" title="'+esc(VanBao.newsText())+'">'+icon('store')+'</span>':''}${mail||x?'<em title="'+(mail?'Thư cần giao':x.title)+'">'+icon(mail?'letter':x.glyph)+'</em><span class="signal23"></span>':''}</button>`
   }).join('')}</div></div>
   <div class="legend21"><b>${icon('pin')} ${Road.at()}</b><span><i class="new23"></i> Cơ duyên</span><span class="tradeKey">${icon('store')} Tin thương lộ</span></div></div>`
 }
 function board(layer){
   const here=Road.here(),a=Road.all(),ev=news();
   const row=(i,title,note,badge,glyph,cmd='trip')=>`<button data-do="${cmd}:${i}" data-site="${i}" class="dest21 ${i===here?'local21':''}">${icon(glyph)}<span><b>${title}</b><small>${note}</small></span><strong>${badge}</strong></button>`;
   const sorted=a.map((_,i)=>i).sort((i,j)=>dist(i)-dist(j));
   let rows='';
   if(layer===3)rows=s.log.slice(0,20).map(x=>'<details><summary>'+x.age+' tuổi · '+esc(x.title)+'</summary>'+Reading.html(x.body||'')+'</details>').join('');
   else if(layer===2)rows=ev.map(x=>row(x.i,x.title,a[x.i]+' · '+(x.done?'Đã xong':prize(x)),x.done?'✓':left()+' năm',x.glyph,'atlasPreview')).join('')+'<h4>Việc trong vùng</h4>'+sorted.map(i=>row(i,a[i],Free.active()?(Free.stamped(i)?'Đã ghi địa chí':Free.sites[i][4]):Road.region(i)[1],dist(i)?dist(i)+' chặng':'Ở đây','book')).join('');
   else rows=sorted.map(i=>{
     const q=Road.quote(i,0),mail=Orders.target()===i;
     if(layer===1)return row(i,a[i],Orders.near(i).join(' · '),Orders.near(i).length+' phái','hall');
     return row(i,a[i],mail?'Giao thư tại đây':i===here?Orders.owner(i).name:q.years+' năm · '+q.cost+' linh thạch',i===here?'Ở đây':dist(i)+' chặng',mail?'letter':i===here?'pin':s.places20.includes(i)?'compass':'map')
   }).join('');
   const local=ev.find(x=>x.i===here&&!x.done);
   const marker=local?'<i class="new23" aria-hidden="true"></i>':'';
   const hint=local?' aria-label="'+esc('Chuyện · '+local.title+' tại '+a[here])+'"':'';
   return `<aside class="routes21 routes23"><div class="where21"><small>VỊ TRÍ HIỆN TẠI</small><h2>${icon('pin')}${Road.at()}</h2><span>${Orders.owner(here).name} · ${s.age} tuổi</span></div><div class="tabs21"><button class="atlasToggle" data-do="atlasList" aria-expanded="false">Danh sách</button>${titles.map((t,i)=>'<button data-do="viewMap:'+i+'" aria-pressed="'+(i===layer)+'"'+(i===2?hint:'')+'>'+t+(i===2?marker:'')+'</button>').join('')}</div>
    <p>${['Lộ phí dự kiến bằng phi chu','Tông môn theo địa bàn','Cơ duyên · Đổi sau '+left()+' năm','Nhật ký gần đây'][layer]}</p><div class="routeScroll21">${layer===2?row(VanBao.bulletin().site,'Tin thương lộ',VanBao.newsText(),VanBao.bulletin().left+' năm','store'):''}${rows}</div>
    <div class="foot21">${btn('tab-guild','Tông môn','hall')}${btn('tab-roam','Du ngoạn','compass')}</div></aside>`
 }
 function show(i){
   const line=document.querySelector('.land21 polyline');
   if(line)line.setAttribute('points',i==null?'':path(i))
 }
 document.addEventListener("click",e=>{if(e.target.matches?.(".land21 polygon[data-site]"))window.go('trip:'+e.target.dataset.site)});
 for(const type of ['pointerover','focusin'])document.addEventListener(type,e=>{
   if(!e.target.closest?.(".d-map"))return;
   const el=e.target.closest?.('[data-site]');show(el?+el.dataset.site:s.roadTarget)
 });
 return {view,board,go,valid,news,left,prize,route,localEvent:()=>news().find(x=>x.i===Road.here()&&!x.done)}
})();

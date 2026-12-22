'use strict';
// Routes are projected from the travel graph. Hovering and inspecting leave the save untouched.
const Atlas=(()=>{
 const titles=['Đường đi','Thế lực','Chuyện','Biến thiên'];
 const colors=['#72c9c0','#ba9cde','#a4c478','#ddaa68'];
 const events=[
  ['Hội thuyền đêm','Dẫn đò trong sương','Đèn hội đỏ rực mặt sông. Bà cụ bến dưới níu tay ngươi xin treo đèn trắng. “Hôm nó đi lính vừa mãn tang cha. Nó chỉ nhớ đèn nhà màu ấy thôi.” Mười năm rồi bà vẫn đem theo một ngọn. Qua doi cát, ai gọi đò trong sương. Vị khách cuối dúi vào tay ngươi viên đá ấm, vừa lên bờ đã cúi nhặt chiếc gậy bà đánh rơi. Bà ôm chặt lấy đầu con. Bấc cháy lụi mà anh vẫn quỳ như thế.',{coin:28,hp:8},'boat'],
  ['Hoa ngàn năm','Canh hoa nở','Cứ sang canh, ông chủ vườn mù lại chống gậy ra hỏi màu hoa. Ba đời nhà ông thay nhau thức, đến lượt ngươi canh thì nụ tách lúc canh tư. Ngươi hứng giọt sương đầu vào lá, loay hoay tìm lời tả cánh hoa trong đến nhìn xuyên được cả trăng. Ông bỗng hít một hơi. “Cha ta bảo thơm như cơm vừa mở vung. Đúng thật.” Sáng ra, ông vét giọt sương cuối trên đài hoa nhỏ vào vết thương cho ngươi.',{hp:36,pill:1},'leaf'],
  ['Tiếng chuông cổ','Nghe kinh đêm','Lên đến nền chùa, ngươi chỉ thấy đoạn thừng treo lủng lẳng trên xà. Chuông ở đâu mà ngân? Vị tăng già đẩy sang một chiếc chổi. Qua ba lượt quét, ngươi mới nghe rõ tiếng đồng thoát ra mỗi khi đầu chổi tre rời đất. Hai người quét xuống tận cổng. Lá hết, bóng tăng cũng nhạt theo sương. Sáng xuống núi, ngươi thở theo nhịp chổi, luồng khí bấy lâu vướng giữa ngực bỗng tuôn một mạch.',{xp:30,good:1},'crown'],
  ['Trạm phát cháo','Nấu cháo cứu dân chạy lũ','“Thằng bé áo nâu lại đến kìa. Bát thứ ba rồi!” Ngươi theo nó vòng chân đê. Trên cánh cửa kê làm giường, hai ông bà già đang chuyền nhau một chiếc thìa. Sáng sau, ngươi đóng xe đẩy nồi cháo đi từng lều, thằng bé chạy trước gõ thìa báo cơm. Mùa gặt, dân làng xây bếp gạch trên gò cao. Nó dắt ngươi đi xem ba cái bát men xanh, tự tay lật lên khoe mỗi bát có riêng một thìa.',{good:2,coin:18,herb:2},'hall'],
  ['Chợ dưới trăng','Định giá cổ vật','“Cứ chê thẳng tay. Trăng chưa lặn ta còn trả hàng được.” Lão chủ quán đẩy chiếc chén mẻ qua bàn. Ngươi rót trà, nghiêng đáy chén hứng trăng. Men rạn hiện ra một ngõ hẹp có cây hòe. Lão lục hòm lấy đĩa ghép vào. Đường ngõ chạy liền sang cổng nhà lão thuở nhỏ. “Chỗ này ta trèo ngã gãy răng đây!” Lão cười hở cả khe răng, trả công rồi gói đôi món sứ vào cùng một khăn.',{coin:34},'moon'],
  ['Sao băng','Tìm đá từ trời','Lửa vừa tắt sau đồi, ngươi đã thấy bên hố một cô bé chăn dê úp rổ lên đầu. “Trời thủng rồi, còn rơi nữa đấy.” Ngươi nhặt mảnh đá nóng, ngồi đợi mây trôi cùng em. Qua mắt rổ, hai người lần từ lòng gáo đến tận cán sao Bắc Đẩu. Đủ bảy ngôi, em mới chịu về. Ngươi xoè tay cho đá nguội. Đến rạng đông, từng đường linh khí trong lòng bàn tay hiện rõ như những sợi chỉ bạc nối sao.',{xp:24,coin:12},'shard']
 ];
 const cycle=()=>Math.floor((s.age-16)/6);
 const left=()=>6-(s.age-16)%6;
 function valid(r){
   const m=r.atlas21;
   return (r.asc21===undefined||r.asc21===true)&&(m==null||sane(m.cycle,Math.floor((r.age-16)/6)+1)&&Array.isArray(m.taken)&&m.taken.length<=4&&m.taken.every(i=>sane(i,r.campaign===3?16:4))&&new Set(m.taken).size===m.taken.length)
 }
 // Keep the original three locations. A fourth site opens for a special encounter.
 const special=[
   ['Kiếm phổ dưới mưa','Học kiếm từ mái hiên','Mưa xối qua mái võ quán bỏ hoang. Một ông lão mù ngồi giữa sân, trên áo chẳng hề có lấy một đốm nước. “Đọc đến đâu rồi?” Ngươi nhìn quyển kiếm phổ đã mục dưới chân ông. “Chữ mất cả rồi, tiền bối ạ.”\n\nÔng đưa ngươi thanh tre. Mỗi lần tre khẽ rung, nước từ đầu mái lại rẽ thành hai dòng. Ngươi đứng bên ông suốt mùa mưa. Đến giọt cuối cùng, đầu tre đã đi trước cả tiếng nước rơi.\n\nÔng lão nhặt quyển sách lên, giũ khô. “Thấy chưa, có thiếu nét nào đâu.”',{xp:64,coin:28},'atk'],
   ['Động Gương','Đi qua lòng núi','Trong lòng núi có một dãy gương đồng. Mỗi lần ngươi bước tới, người trong gương lại lùi một bước, nhường chỗ cho một bóng người bé hơn. Đến tấm cuối cùng chỉ còn đứa trẻ tóc để chỏm, hai tay nắm chặt một viên đá.\n\n“Ta ra ngoài rồi có còn nhớ đường về không?” Nó hỏi. Ngươi ngồi xuống, dùng mảnh than vẽ con đường từ cửa động đến cái giếng sau nhà. Đứa trẻ dò ngón tay hết một lượt rồi chịu mở tay.\n\nViên đá rơi xuống mặt gương, mở ra một lối đầy nắng. Trong túi ngươi còn cả bụi than lẫn một nắm tinh thạch.',{coin:72,pill:2},'mountain']
 ];
 const categories=['Lễ hội','Linh dược','Truyền thừa','Dân sinh','Thương hội','Thiên tượng','Truyền thừa','Bí cảnh'];
 function reward(base,id){
   const e={...base},l=s.level;
   if(!s.campaign)delete e.herb;
   if(l){
     const rare=id>=5;
     e.coin=Math.round((e.coin||12)*(1+l*.35)+l*l*(rare?14:9)) + [0,0,0,0,200,500,1200][l];
     if(e.xp)e.xp+=l*l*14;
     if(e.hp)e.hp+=l*12;
     if(e.herb)e.herb+=l;
     if(e.pill)e.pill+=Math.floor(l/2);
     if(l===6)e.pill=(e.pill||0)+(rare?3:1)
   }
   if(e.xp){
     const useful=Math.min(xpGain(e.xp),Math.max(0,Stage27.need()-s.xp));
     e.coin=(e.coin||0)+xpGain(e.xp)-useful;
     e.xp=useful*2
   }
   if(e.hp)e.hp=Math.min(e.hp,s.max-s.hp);
   return e
 }
 function news(c=cycle()){
  const n=Road.all().length,base=((s.fairSeed||0)>>>0)%n;
  // A seeded roll keeps the forecast stable across views and reloads.
  let roll=Math.imul((s.fairSeed||0)^Math.imul(c+1,0x9e3779b1),0x7feb352d)>>>0;
  roll=(roll^(roll>>>16))>>>0;
  const first=(base+c)%6;
  return [0,1,2,3].map(k=>{
    const i=(base+c*3+k*(n===4?1:5))%n;
    let id=k===3?6+(c+base)%2:(first+k*2)%6;
    // The first season preserves the opening events of older lives. Later meteor showers are irregular.
    if(c&&k<3){
      if(id===5)id=2;
      if(roll%100<38&&k===Math.floor(roll/100)%3)id=5
    }
    const [title,action,story,baseReward,glyph]=id<6?events[id]:special[id-6];
    return {i,id,title,action,story,e:reward(baseReward,id),glyph,category:categories[id],done:s.atlas21?.cycle===c&&s.atlas21.taken.includes(i)}
  })
 }
 function localPanel(){
   const here=Road.here(),now=news().find(x=>x.i===here);
   let next,wait=left();
   for(let d=1;d<=4&&!next;d++){
     next=news(cycle()+d).find(x=>x.i===here);
     if(!next)wait+=6
   }
   if(!now&&!next)return '';
   const live=now&&!now.done;
   return `<section class="local37" data-reading-frame="${here}-${cycle()}-${now?.done?'done':'open'}"><header><b>${icon('pin')} ${esc(Road.at())}</b><small>Sự kiện ở đây</small></header>
     ${live?btn('atlasPreview:'+here,icon(now.glyph)+'<span><small>Đang diễn ra · '+now.category+' · Còn '+left()+' năm</small><b>'+now.title+'</b><small>'+esc(prize(now))+'</small></span><strong>Tham gia '+icon('next')+'</strong>','','localAction37',Road.compulsory()):now?'<p>Đã hoàn thành · '+now.title+'</p>':'<p>Hiện chưa có sự kiện.</p>'}
     ${next?'<footer>'+icon(next.glyph)+'<span>Sắp diễn ra · '+next.category+' · <b>'+next.title+'</b></span><strong>Sau '+wait+' năm</strong></footer>':''}
   </section>`
 }
 const tasks={
   atk:'Một kiếm phổ đã mất hết chữ. Người giữ sách muốn ngươi thử đọc nó vào ngày mưa.',
   mountain:'Sau lớp gương trong núi có tiếng trẻ con hỏi đường về. Lần theo tiếng gọi để tìm lối ra.',
   boat:'Giữa hội đèn đỏ, một bà cụ xin thắp đèn trắng dẫn chuyến đò qua doi cát mù sương.',
   leaf:'Ba đời giữ vườn chờ một đêm hoa mở cánh. Hãy đón giọt sương đầu cho ông lão.',
   crown:'Chuông vẳng từ nền chùa đổ. Lên quét sân cùng vị tăng già, thử nghe hơi thở mình giữa hai hồi chuông.',
   hall:'Nước vây chân đê. Cùng nhóm bếp, đẩy cháo nóng đến lều người già và trẻ nhỏ.',
   moon:'Trước khi trăng lặn, chủ quán cần biết chiếc chén mẻ vừa mua có phải đồ thật.',
   shard:'Sau đồi còn sáng vệt lửa. Tìm mảnh đá trời rồi nhìn xem các vì sao đi đến đâu.'
 };
 const fame=x=>x.e.good?Math.min(100-s.reputation,2*x.e.good):0;
 const prize=x=>gains(x.e)+(fame(x)?' · Thanh danh +'+fame(x):'');
 const dark={
   hall:['Bán gạo cứu tế','Ngươi cuộn chiếu giấu bao gạo, đợi vắng mới giao cho lái buôn. Trời chưa tối bếp đã nguội. Đứa bé áo nâu còn cầm thìa xếp hàng thì có người nhận ra dấu kho trên bao gạo ngoài chợ.',{coin:28}],
   moon:['Đánh tráo chén cổ','Ngươi để chiếc chén giả vào chỗ cũ, giấu chén thật trong tay áo. Lão chủ đuổi người học việc ngay đêm ấy. Sáng ra, cậu mang chén đi hỏi khắp chợ. Dưới đáy còn nét mực ghi tên người đặt làm, chính là tên ngươi.',{coin:38}]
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
 const darkReward=x=>reward(dark[x.glyph][2],x.id);
 function preview(i){
   const x=news().find(a=>a.i===i);if(!x)return;
   const local=i===Road.here(),back=modal==='province'&&dlg.open;
   const deadline=x.done?'Đã hoàn thành':'Còn '+left()+' năm · Bắt đầu trước tuổi '+(s.age+left());
   const travel=local?'':Road.length(Road.here(),i)+' chặng · '+route(x);
   modal='atlasPreview';
   dlg.innerHTML=`<section class="event33" aria-labelledby="eventName33">
    <header><small>${icon(x.glyph)} ${esc(Road.all()[i])} · ${x.category} · ${deadline}</small>${ib(back?'trip:'+i:'close','close','Đóng')}</header>
    <h2 id="eventName33">${x.title}</h2>
    <b>${x.action} · 1 năm</b><p>${tasks[x.glyph]}</p>
    ${x.done?'':'<div><small>Phần thưởng</small><strong>'+esc(prize(x))+'</strong></div>'}
    ${!x.done&&Ferry.active()?'<p>'+Ferry.survey()+'</p>':''}
    ${travel&&!x.done?'<p>'+travel+'</p>':''}
    ${local&&!x.done&&dark[x.glyph]?'<div class="dark34"><small>Ma đạo · '+esc(gains(darkReward(x)))+' · Thanh danh −'+loss()+'</small>'+btn('atlasDark:'+i,dark[x.glyph][0]+' · 1 năm','moon','',Road.compulsory())+'</div>':''}
    <footer>${Desk.is('roam')?btn('close','Quay lại','back'):btn('trip:'+i,local?'Xem địa điểm':'Xem đường đi',local?'pin':'map')}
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
   const jade=Ferry.surveyReward();
   const market={boat:'festival',leaf:'flower',shard:'meteor'};
   if(alt){
     const delta=changeReputation(-loss());
     Life.year(alt[0],alt[1]+' · Thanh danh '+delta+jade,darkReward(x));Desk.refresh(true);return true
   }
   const delta=changeReputation(fame(x));
   VanBao.adventure(market[x.glyph],true,x.action,x.story+(delta?' · Thanh danh +'+delta:'')+jade,x.e);Desk.refresh(true);return true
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
   else if(layer===2)rows='<h4>Đang diễn ra</h4>'+ev.filter(x=>!x.done).map(x=>row(x.i,x.title,x.category+' · '+a[x.i]+' · '+prize(x),left()+' năm',x.glyph,'atlasPreview')).join('')+
     (ev.every(x=>x.done)?'<p>Đã hoàn thành mọi sự kiện kỳ này.</p>':'')+
     '<details class="forecast37"><summary>Sắp diễn ra · Sau '+left()+' năm</summary>'+news(cycle()+1).map(x=>row(x.i,x.title,x.category+' · '+a[x.i],'Xem nơi',x.glyph)).join('')+'</details>'+
     (ev.some(x=>x.done)?'<h4>Đã hoàn thành</h4>'+ev.filter(x=>x.done).map(x=>row(x.i,x.title,a[x.i],'✓',x.glyph,'atlasPreview')).join(''):'')+'<h4>Việc trong vùng</h4>'+sorted.map(i=>row(i,a[i],Free.active()?(Free.stamped(i)?'Đã ghi địa chí':Free.sites[i][4]):Road.region(i)[1],dist(i)?dist(i)+' chặng':'Ở đây','book')).join('');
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
 return {view,board,localPanel,go,valid,news,left,prize,route,localEvent:()=>news().find(x=>x.i===Road.here()&&!x.done)}
})();

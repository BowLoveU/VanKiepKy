'use strict';
// Routes are projected from the travel graph. Hovering and inspecting leave the save untouched.
const Atlas=(()=>{
 const titles=['Đường đi','Thế lực','Chuyện','Biến thiên'];
 const colors=['#72c9c0','#ba9cde','#a4c478','#ddaa68'];
 const events=[
  ['Hội thuyền đêm','Dẫn đò trong sương','Đêm hội, ai cũng treo đèn đỏ trên thuyền. Riêng bà lão ở bến dưới xin ngươi thắp một ngọn đèn trắng. Bà bảo con trai đi lính xa nhà đã mười năm, chỉ nhớ được màu đèn tang cha. Thuyền qua doi cát, trong sương có tiếng gọi đò. Người khách cuối cùng trả công bằng một viên đá còn ấm rồi bước vội lên bờ. Bà lão đánh rơi cả gậy. Hai người đứng ôm nhau cho tới khi ngọn đèn trên tay ngươi cháy hết bấc.',{coin:28,hp:8},'boat'],
  ['Hoa ngàn năm','Canh hoa nở','Ngươi nhận trông một nụ hoa mà ba đời người giữ vườn chưa từng thấy nở. Lão chủ vườn đã mù, cứ một canh giờ lại chống gậy ra hỏi hoa màu gì. Đến canh tư, cánh hoa hé mở, trong suốt như lớp băng đầu mùa. Ngươi còn đang nghĩ cách tả thì ông đã mỉm cười. “Thơm đúng như lời cha ta kể.” Khi trời sáng, ông hứng giọt sương cuối cùng trên đài hoa, nhỏ lên vết thương cho ngươi.',{hp:36,pill:1},'leaf'],
  ['Tiếng chuông cổ','Nghe kinh đêm','Tiếng chuông dẫn ngươi lên nền chùa cũ. Trên xà còn một đoạn dây thừng, phía dưới là bóng một vị tăng già đang quét lá. Mỗi lần chổi tre chạm đất, ngươi lại nghe một tiếng ngân. Ngươi nhặt chiếc chổi thứ hai, lặng lẽ quét từ thềm xuống cổng. Đến lúc ngẩng đầu, sân đã sạch, bóng người cũng tan. Trên đường xuống núi, ngươi thử vận khí theo nhịp chổi đêm qua. Dòng khí vẫn hay nghẽn giữa ngực bỗng trôi qua thật nhẹ.',{xp:30,good:1},'crown'],
  ['Trạm phát cháo','Giúp dân chạy lũ','Ngày đầu mở bếp, một đứa bé xếp hàng ba lượt. Có người định đuổi nó đi. Ngươi theo chân nó qua chân đê, thấy hai ông bà già nằm trên tấm cửa gỗ, thay nhau ăn chung một chiếc thìa. Hôm sau, ngươi đóng chiếc xe nhỏ, đẩy nồi cháo đến tận những lều xa. Đến mùa gặt, người làng dựng bếp gạch trên gò đất cao. Bên bếp có ba chiếc bát men xanh, mỗi chiếc úp sẵn một chiếc thìa.',{good:2,coin:18},'hall'],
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
 function go(id,i){
   if(id!=='atlasTake')return false;
   if(!dlg.open||modal!=='province'||Road.compulsory()||i!==Road.here())return true;
   const x=news().find(a=>a.i===i&&!a.done);if(!x)return true;
   dlg.close();if(s.atlas21?.cycle!==cycle())s.atlas21={cycle:cycle(),taken:[]};
   s.atlas21.taken.push(i);s.excursion=null;Life.year(x.action,x.story,x.e);Desk.refresh(true);return true
 }
 const order=()=>Free.active()?Free.layout:[0,1,2,3];
 const coords=()=>Free.active()?[[13,13],[38,17],[62,11],[86,15],[14,37],[38,42],[62,34],[86,39],[13,61],[38,66],[63,58],[87,64],[13,87],[37,86],[62,83],[87,88]]:[[16,62],[37,27],[63,66],[83,34]];
 const tone=i=>Free.active()?Free.sites[i][1]:i;
 const dist=i=>Road.length(Road.here(),i);
 function path(i){
   let j=Road.here(),p=[j];
   while(j!==i&&p.length<=16){j=Free.active()?Free.next(i,j):j+Math.sign(i-j);p.push(j)}
   return p.map(k=>coords()[order().indexOf(k)].join(',')).join(' ')
 }
 function terrain(layer){
   const arr=order(),pos=coords(),big=Free.active(),w=big?4:2;
   const cells=big?[
    [[0,0],[26,0],[47,0],[71,0],[100,0]],
    [[0,24],[24,29],[46,28],[69,22],[100,29]],
    [[0,55],[23,52],[48,55],[74,46],[100,57]],
    [[0,77],[25,76],[46,74],[72,75],[100,81]],
    [[0,100],[27,100],[48,100],[73,100],[100,100]]
   ]:[[[0,0],[51,0],[100,0]],[[0,24],[48,52],[100,76]],[[0,100],[45,100],[100,100]]];
   function edge(a,b){
     const [x,y]=a,[u,v]=b;
     if(x===u||y===v)return [a,b];
     const t=x>u||x===u&&y>v;if(t)return edge(b,a).reverse();
     return [a,...[.22,.37,.56,.78].map((f,k)=>[x+(u-x)*f+(v-y)*[.085,-.04,.04,-.08][k],y+(v-y)*f+(u-x)*[-.08,.04,-.06,.05][k]]),b]
   }
   let out='',trails='';
   arr.forEach((i,k)=>{
     let r=Math.floor(k/w),c=k%w;
     if(!big&&k%2===0)r=1;else if(!big)r=0;
     const a=cells[r][big?c:k>>1],b=cells[r][(big?c:k>>1)+1],d=cells[r+1][big?c:k>>1],e=cells[r+1][(big?c:k>>1)+1];
     const [cx,cy]=pos[k],rx=big?10:17,ry=big?8:18;
     const pts=Array.from({length:12},(_,n)=>{const t=n*Math.PI/6,j=n%3===0?.88:1;return [Math.max(1,Math.min(99,cx+Math.cos(t)*rx*j)),Math.max(1,Math.min(99,cy+Math.sin(t)*ry*j))]}).join(' ');
     const f=Orders.owner(i),here=Road.here()===i;
     const tint=here?'#bb792d':colors[layer===1?f.id%4:tone(i)];
     out+='<polygon data-site="'+i+'" points="'+pts+'" fill="'+tint+'" fill-opacity="'+(here?.24:layer===1?.14:.055)+'" stroke="'+(here?'#e8b55c':layer===1?colors[f.id%4]:'#937343')+'"/>';
     for(let j=0;j<k;j++)if(Road.length(i,arr[j])===1)trails+='M'+pos[j]+'L'+pos[k]
   });
   return '<svg class="land21" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+out+'<path d="'+trails+'"/><polyline points="'+(s.roadTarget!=null?path(s.roadTarget):'')+'"/></svg>'
 }
 function view(layer){
   const a=Road.all(),stories=news(),pos=coords();
   return `<div class="atlas21 atlas23"><div class="heading21"><h2>Thiên hạ đồ</h2><span>${['Làng Dâu','Biển Vong Triều','Tứ Châu','Tu tiên tự do'][s.campaign||0]}　·　${s.places20.length}/${a.length} đã đến</span></div>
   <div class="pan21"><div class="scene21 ${Free.active()?'':'few21'}">${terrain(layer)}${order().map((i,k)=>{
     const here=i===Road.here(),f=Orders.owner(i),x=stories.find(t=>t.i===i&&!t.done),mail=Orders.target()===i;
     const sub=layer===1?f.name:layer===2&&x?x.title:here?'Đang ở đây':mail?'Giao thư':(layer===2&&Free.active()?Free.stamped(i)?'Đã ghi':'Địa chí':dist(i)+' chặng');
     return `<button data-do="trip:${i}" data-site="${i}" class="area21 ${here?'here21':''} ${mail?'mail20':''} ${s.places20.includes(i)?'been21':''}" style="left:${pos[k][0]}%;top:${pos[k][1]}%;--tint:${colors[tone(i)]}"><i>${icon(here?'pin':layer===1?'hall':['boat','mountain','leaf','atk'][tone(i)])}</i><b>${a[i]}</b><small>${sub}</small>${mail||x?'<em title="'+(mail?'Thư cần giao':x.title)+'">'+icon(mail?'letter':x.glyph)+'</em><span class="signal23"></span>':''}</button>`
   }).join('')}</div></div>
   <div class="legend21"><b>${icon('pin')} ${Road.at()}</b><span><i class="new23"></i> Cơ duyên</span><span>Chọn địa danh · xem hành trình</span></div></div>`
 }
 function board(layer){
   const here=Road.here(),a=Road.all(),ev=news();
   const row=(i,title,note,badge,glyph)=>`<button data-do="trip:${i}" data-site="${i}" class="dest21 ${i===here?'local21':''}">${icon(glyph)}<span><b>${title}</b><small>${note}</small></span><strong>${badge}</strong></button>`;
   const sorted=a.map((_,i)=>i).sort((i,j)=>dist(i)-dist(j));
   let rows='';
   if(layer===3)rows=s.log.slice(0,20).map(x=>'<details><summary>'+x.age+' tuổi · '+esc(x.title)+'</summary>'+Reading.html(x.body||'')+'</details>').join('');
   else if(layer===2)rows=ev.map(x=>row(x.i,x.title,a[x.i]+' · '+(x.done?'Đã xong':gains(x.e)),x.done?'✓':left()+' năm',x.glyph)).join('')+'<h4>Việc trong vùng</h4>'+sorted.map(i=>row(i,a[i],Free.active()?(Free.stamped(i)?'Đã ghi địa chí':Free.sites[i][4]):Road.region(i)[1],dist(i)?dist(i)+' chặng':'Ở đây','book')).join('');
   else rows=sorted.map(i=>{
     const q=Road.quote(i,0),mail=Orders.target()===i;
     if(layer===1)return row(i,a[i],Orders.near(i).join(' · '),Orders.near(i).length+' phái','hall');
     return row(i,a[i],mail?'Giao thư tại đây':i===here?Orders.owner(i).name:q.years+' năm · '+q.cost+' linh thạch',i===here?'Ở đây':dist(i)+' chặng',mail?'letter':i===here?'pin':s.places20.includes(i)?'compass':'map')
   }).join('');
   const local=ev.find(x=>x.i===here&&!x.done);
   const marker=local?'<i class="new23" aria-hidden="true"></i>':'';
   const hint=local?' aria-label="'+esc('Chuyện · '+local.title+' tại '+a[here])+'"':'';
   return `<aside class="routes21 routes23"><div class="where21"><small>VỊ TRÍ HIỆN TẠI</small><h2>${icon('pin')}${Road.at()}</h2><span>${Orders.owner(here).name} · ${s.age} tuổi</span></div><div class="tabs21">${titles.map((t,i)=>'<button data-do="viewMap:'+i+'" aria-pressed="'+(i===layer)+'"'+(i===2?hint:'')+'>'+t+(i===2?marker:'')+'</button>').join('')}</div>
    <p>${['Lộ phí dự kiến bằng phi chu','Tông môn theo địa bàn','Cơ duyên · Đổi sau '+left()+' năm','Nhật ký gần đây'][layer]}</p><div class="routeScroll21">${rows}</div>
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
 return {view,board,go,valid,news,left,localEvent:()=>news().find(x=>x.i===Road.here()&&!x.done)}
})();

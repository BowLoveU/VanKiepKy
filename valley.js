'use strict';
// Each membership owns its routes. Only the selected garrison receives a delivery.
const Valley=(()=>{
 const sigils=['leaf','mountain','boat'];
 const paths=['Đồng minh','Hộ địa','Trực quản'];
 const benefits=unit=>['Lòng người +3','Thêm 3 '+unit(),'Kho +5 · Lòng người −2'];
 const resources=unit=>['1 linh đan · Hồi 8% sinh lực tối đa','Kho tông môn +9','6 '+unit()+' · Lòng người +3'];
 const trouble=[
  ['Giàn sấy đổ trong đêm','“Thuốc đã phơi được sáu nắng. Gặp trận mưa này, ta phải bỏ cả mẻ.” Tầm Nhài đang lấy thân che từng nong rễ thuốc.', 'Dựng lại giàn sấy','Gùi thuốc vào hang'],
  ['Lửa tắt dưới hầm','Vạc Sầm gõ ba tiếng lên đường ống. Từ bên kia vách chỉ vọng lại hai tiếng yếu ớt. “Cửa chống đã nghiêng. Họ còn ở trong ấy.”','Thay xà chống','Gánh đá thông hầm'],
  ['Đò mắc cạn','Nước rút để lộ một doi đá mới. Mến Lạt đã cắt cả buồm làm dây kéo, chiếc đò vẫn nghiêng từng tấc về phía vực nước sâu.','Đóng bè cứu đò','Lội xuống đẩy đò']
 ];
 const fresh=()=>({focus:0,roads:[[],[],[]],active:-1,due:0,deliveries:0,blocked:false});
 function valid(v){
  if(v===undefined)return true;
  return !!v&&sane(v.focus,3)&&Array.isArray(v.roads)&&v.roads.length===3&&v.roads.every(a=>Array.isArray(a)&&a.length<=3&&a.every(n=>sane(n,3)))&&
    sane(v.active+1,4)&&Number.isInteger(v.active)&&sane(v.due,2100)&&sane(v.deliveries,2000)&&typeof v.blocked==='boolean'&&
    (v.active<0?!v.due&&!v.deliveries&&!v.blocked:v.roads[v.active].length===3&&v.due>0&&(!v.blocked||v.deliveries>0&&v.deliveries%2===0))
 }
 const route=a=>a[0]===a[1]?a[0]:a[2];
 const count=v=>v.roads.filter(a=>a.length===3).length;
 const change=(x,n)=>x.spirit=Math.max(0,Math.min(100,x.spirit+n));
 const add=(x,n)=>x.stock=Math.min(99999,x.stock+n);
 function annual(x,credit,unit){
  const v=x.valley;
  if(!v||v.active<0||v.blocked||s.age<v.due)return;
  const i=v.active,k=route(v.roads[i]),title=ValleyTales[i].name;
  const before=[x.stock,x.spirit],merit=(i===2?6:0)+(k===1?3:0);
  if(merit)credit(merit);
  if(i===1)add(x,9);
  if(i===2)change(x,3);
  if(k===0)change(x,3);
  if(k===2){add(x,5);change(x,-2)}
  const result=[i===0?apply({pill:1,hp:Math.ceil(s.max*.08)}):'',merit?'+'+merit+' '+unit():''];
  const diff=x.spirit-before[1];
  if(x.stock!==before[0])result.push('Kho +'+(x.stock-before[0]));
  if(diff)result.push('Lòng người '+(diff>0?'+':'')+diff);
  v.due=s.age+3;v.deliveries++;v.blocked=v.deliveries%2===0;
  s.log[0].body+=' • '+title+' · '+result.filter(Boolean).join(' · ')+(v.blocked?' • '+trouble[i][0]+'. Tới Tông môn → Sơn hà để tiếp viện.':'')
 }
 function summary(v){
  if(v.active<0)return 'Chưa đặt trạm';
  return ValleyTales[v.active].name+' · '+(v.blocked?'Cần tiếp viện':'Chuyến tới lúc '+v.due+' tuổi')
 }
 function invite(){
  return '<aside class="invite41"><div><strong>Chọn môn phái</strong><span>'+(wMode()?'Xem từng thế lực rồi chọn nơi dự thi.':'Lọc theo chỉ số muốn tăng.')+'</span></div>'+ValleyMap(-1,[0,0,0],-1)+'</aside>'
 }
 function board(x,school){
  const v=x.valley||fresh(),i=x.page===6?v.focus:-1;
  const open=canListen(v),target=v.blocked?v.active:open?0:v.active;
  const next=v.blocked?'Tiếp viện':open?'Tới giếng':'Về trạm';
  const hint=v.blocked?ValleyTales[v.active].name+' cần người giúp':open?'Giữa trưa, giếng Dược Cốc vọng tiếng sóng.':v.active>=0?summary(v):
    i>=0?ValleyTales[i].title:count(v)?'Chọn vùng đã giúp để đặt trạm.':'Chọn một nơi trên bản đồ để bắt đầu.';
  return `<div class="valley41">
   <header><div><small>Sơn hà · ${count(v)}/3 địa bàn</small><h3>${esc(school())}</h3></div>
    <div class="stores41"><span>${icon('bag')} Kho <b>${x.stock}</b></span><span>${icon('pair')} Lòng người <b>${x.spirit}</b></span></div></header>
   <div class="districts41">${ValleyMap(i,v.roads.map(a=>a.length),v.active)}
    ${ValleyTales.map(({name},j)=>{
      const step=v.roads[j].length,active=v.active===j;
      const hint=active?(v.blocked?'Cần tiếp viện':'Đang trấn giữ'):step===3?paths[route(v.roads[j])]:step?'Hồi '+(step+1)+'/3':'Khám phá';
      return '<button data-do="valleySite:'+j+'" aria-pressed="'+(j===i)+'"><span>'+name+'</span><small>'+hint+'</small></button>'
    }).join('')}
   </div>
   <div class="status41"><span>${hint}</span>${target>=0&&i!==target?btn('valleySite:'+target,next,'next',v.blocked?'hallPrimary':''):''}</div>
  </div>`
 }
 function cost(x,i,k,rescue){
  const match=x.mentor===i&&x.lessons>0,help=x.apprentice===i&&!x.trip&&x.skill>=40;
  const stock=(rescue?10:8)-(match?3:0);
  const hp=Math.ceil(s.max*(help ? .05 : .10));
  const enough=k===0?x.stock>=stock:k===1?s.hp>hp:x.spirit>=8;
  const label=k===0?'Kho −'+stock+' · Lòng người +6'+(match?' · Sư phụ hỗ trợ':''):
    k===1?'Sinh lực −'+hp+' · Lòng người +2'+(help?' · Đệ tử hỗ trợ':''):'Kho +12 · Lòng người −8';
  const reason=['Thiếu vật tư','Cần hơn '+hp+' sinh lực','Cần 8 lòng người'][k];
  return {stock,hp,enough,label:label+(enough?'':' · '+reason)}
 }
 function chronicle(t,a){
  if(!a.length)return '';
  return '<details class="journal41"><summary>Chuyện đã qua · '+a.length+'/3</summary>'+a.map((k,n)=>{
   const c=t.chapters[n];return '<h4>'+esc(c.title+' · '+c.choices[k][0])+'</h4><p>'+esc(c.choices[k][1])+'</p>'
  }).join('')+'</details>'
 }
 // The first rescue restores the current. The blessing belongs to a life, even after leaving a school.
 function canListen(v){
   return !s.spring41&&v.active>=0&&!v.blocked&&v.deliveries>=2&&count(v)===3
 }
 function listen(x,v,ask){
   const owner=s;
   if(v.focus!==0||!canListen(v))return;
   ask('Tiếng nước ngược dòng','Mùi thuốc, tiếng búa và nhịp chèo cùng dội lên từ đáy giếng. Ngươi cúi xuống. Mặt nước in bóng ba vầng trăng.','Chạm mặt nước',()=>{
     if(s!==owner||!alive()||!Desk.is('guild')||x.valley!==v||x.page!==6||v.focus!==0||!canListen(v)||s.battle||s.outcome16||s.victory18||Road.compulsory())return;
     const bonus=Math.ceil(s.max/4);
     s.spring41=bonus;
     const gain=apply({max:bonus,hp:s.max+bonus});
     const title='Mạch Hợp Lưu',body='Ba bóng trăng nhập làm một. Lần đầu tiên, ngươi nghe được cả dòng sông chảy qua mạch máu của mình. • '+gain;
     log(title,body);
     s.outcome16={t:title,body,story:true};
     save();render()
   })
 }
 function reunion(v){
  if(count(v)!==3)return '';
  const voices=[
   ['Nhài góp một ấm trà. Mỗi nhà đem một chiếc bát, đến nỗi phải mượn cả ghế của lò rèn để bày.','Nhài sờ vết chai trên vai ngươi rồi xếp áo tơi vào chiếc sọt trống. “Đêm nay đến phiên ta gánh.”','Nhài đặt thẻ lấy nước lên bàn. Mặt sau chi chít tên những nhà nàng đã cho chịu.'],
   ['Sầm đặt búa vào tay đứa bé nhất trong đám thợ. Nó gõ lên thành máng ba cái, người trong cốc cùng gõ ba cái đáp lời.','Sầm kéo chiếc ghế thấp lại gần bếp lửa. “Ngồi đi. Ta nghe vách thay ngươi một đêm.”','Sầm đem tới một thỏi sắt đã cân đủ phần của môn phái. Ông xin lại một mẩu nhỏ để đúc thêm chuông cho những xóm xa.'],
   ['Ngoài bến, Mến giật dây chuông. Từ đầu đê đến cuối bãi lần lượt sáng đèn, nhà nào cũng có người thức canh con nước.','Mến cài then cống rồi nhét chìa khóa vào tay ngươi. Lần này nàng giữ lại một chiếc. “Ta gác đến canh ba. Ngươi cứ ngủ.”','Dưới bến, người đợi qua sông đứng ngoài rào. Mến ngước nhìn ngươi, tay vẫn giữ then cửa. “Họ cũng góp công đào con nước này. Hôm nay cho họ vào được chứ?”']
  ];
  return '<details class="journal41"><summary>Đêm hợp lưu · Ba miền chung một dòng nước</summary><p>Đêm đầu tiên nước từ cửa mỏ xuôi trọn một mạch ra sông, ba người hẹn gặp ở bến cũ.</p>'+voices.map((lines,i)=>'<p>'+lines[route(v.roads[i])]+'</p>').join('')+'</details>'
 }
 function chapter(x,unit){
  const v=x.valley,i=v.focus,t=ValleyTales[i],a=v.roads[i],n=a.length,crisis=v.active===i&&v.blocked;
  const choices=(pairs,rescue)=>'<div class="decisions41">'+pairs.map(([label],k)=>{
   const price=cost(x,i,k,rescue);
   const locked=!price.enough||s.age+1>=Stats.life();
   return btn('valleyAct:'+(i*12+n*3+k),'<b>'+esc(label)+'</b><small>'+(rescue?'':paths[k]+' · ')+esc(price.label)+' · 1 năm</small>',sigils[k],'route41',locked)
  }).join('')+'</div>';
  let title,copy,actions;
  if(crisis){
   const [event,story,repair,help]=trouble[i];
   title=event;copy=story;
   actions=choices([[repair],[help]],true)
  }else if(n<3){
   const c=t.chapters[n];
   title='Hồi '+(n+1)+' · '+c.title;
   copy=(n?c.follow[a[n-1]]+' ':'')+(n===0&&i>0&&v.roads[i-1].length<3?['','Từ dưới dốc, một người gánh nước mang lên cái chốt gỉ, bảo giếng trong cốc bỗng tanh mùi sắt. ','Một thợ mỏ vừa gửi xuống bến mảnh sắt cũ nhặt được gần cửa lò bị lấp. '][i]:'')+c.body;
   actions=choices(c.choices,false)
  }else{
   title=paths[route(a)]+' · '+t.name;copy=t.endings[route(a)];
   actions=v.active===i?'<b class="pledge41">Trạm đang hoạt động · Đã nhận '+v.deliveries+' chuyến trên các tuyến</b>':
     v.blocked?'<p>Tiếp viện cho '+ValleyTales[v.active].name+' trước khi chuyển trạm.</p>':btn('valleyPost:'+i,v.active===-1?'Đặt trạm':'Chuyển trạm đến đây','hall','primary')
  }
  if(i===0&&canListen(v))actions=btn('valleyListen','Ghé tai bên giếng','leaf','well41')+actions;
  const text=n<3?'Chọn cách giúp · +4 '+unit()+'.':
   crisis?'Trạm ngừng gửi hàng cho tới khi được tiếp viện.':'Mỗi ba năm · '+resources(unit)[i]+' · '+benefits(unit)[route(a)]+'.';
  return `<article class="tale41">
    <div class="byline41">${icon(sigils[i])} <strong>${t.person}</strong> · ${t.role}</div>
    <h3>${title}</h3><div class="copy storyCopy">${Reading.html(copy)}</div>
    <div data-reading-frame><p class="guide41">${text}</p>${s.age+1>=Stats.life()&&(n<3||crisis)?'<p>Không còn đủ thọ nguyên cho việc kéo dài một năm.</p>':''}</div>
    ${n===3&&!crisis?'<div data-reading-frame>'+actions+'</div>':actions}
    <div data-reading-frame>
    ${i===0&&s.spring41?'<p class="guide41">Mạch Hợp Lưu · Đã tăng '+s.spring41+' sinh lực tối đa.</p>':''}
    ${crisis?'':reunion(v)}
    <details class="journal41"><summary>Quyền lợi và cách trấn giữ</summary>
    <p>Nếu chọn cùng một hướng hai lần, kết cục sẽ theo hướng đó. Nếu cả ba lần khác nhau, lần cuối quyết định.</p>
    <p>Hoàn tất ba hồi để mở trạm. ${t.name} mang về ${resources(unit)[i].toLowerCase()} sau mỗi ba năm. Chỉ mở được một trạm cùng lúc. Cứ hai chuyến lại cần tiếp viện. Đổi trạm phải chờ lại ba năm, số chuyến đã đi vẫn giữ nguyên.</p>
    <p>Giúp dân · Đồng minh · Lòng người +3. Đích thân gánh việc · Hộ địa · Thêm 3 ${unit()}. Ưu tiên tông môn · Trực quản · Kho +5 và lòng người −2. Các hiệu ứng áp dụng khi nhận hàng.</p>
    <p>Học ít nhất một bài với ${['Dược sư','Trận sư','Kiếm sư'][i]} để bớt 3 vật tư. Nếu có đệ tử cùng nghề ở nhà và học lực từ 40, ngươi chỉ mất 5% sinh lực tối đa thay vì 10%.</p></details>
    ${chronicle(t,a)}</div>
   </article>`
 }
 function go(x,id,key,ask,credit,unit){
  const v=x.valley??=fresh();
  if(id==='valleySite'&&sane(key,3)&&(x.page===0||x.page===6)){
   x.page=6;v.focus=key;save();render();
   document.querySelector('.tale41')?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return
  }
  if(x.page!==6)return;
  if(id==='valleyListen'){listen(x,v,ask);return}
  const i=v.focus,a=v.roads[i],n=a.length,t=ValleyTales[i];
  if(id==='valleyPost'&&key===i&&n===3&&!v.blocked&&v.active!==i){
   ask('Đặt trạm tại '+t.name+'?',(v.active>=0?'Trạm cũ ngừng hoạt động. ':'')+'Chuyến đầu về khi ngươi '+(s.age+3)+' tuổi. Mỗi hai chuyến cần một lần tiếp viện.', 'Đặt trạm',()=>{
    v.active=i;v.due=s.age+3;
    log('Đặt trạm · '+t.name,summary(v));save();render()
   });return
  }
  const crisis=v.active===i&&v.blocked,k=key-i*12-n*3;
  if(id!=='valleyAct'||!sane(k,crisis?2:3)||n===3&&!crisis||s.age+1>=Stats.life())return;
  const price=cost(x,i,k,crisis);
  if(!price.enough)return;
  const before=x.spirit;
  const oldStock=x.stock;
  if(k===0)x.stock-=price.stock;
  if(k===2)add(x,12);
  change(x,[6,2,-8][k]);
  let title,story;
  if(crisis){
   title=trouble[i][2+k];
   story=['Nhài gỡ từng nong thuốc xuống, vò một lá trong tay rồi bật cười. “Còn thơm. Mai ta vẫn kịp chuyến chợ sớm.”','Vạc Sầm đưa người cuối cùng ra ngoài. Lúc điểm danh, mỗi người đáp một tiếng. Chỉ đến tên mình, lão mới ngồi bệt xuống, cười khàn.','Chiếc đò trượt khỏi doi đá. Qua bờ bên kia, Mến Lạt trèo lên bãi, cắm một hàng sào tre đánh dấu dòng nước cạn.'][i];
   v.blocked=false;v.due=s.age+4
  }else{
   [title,story]=t.chapters[n].choices[k];a.push(k);credit(4);
   story+=' · +4 '+unit();
   if(n===2)story+=' · '+paths[route(a)]+' · Đã mở trạm tại '+t.name+'. Về Sơn hà để đặt trạm.'
  }
  if(x.stock!==oldStock)story+=' · Kho '+(k===0?'−'+price.stock:'+'+(x.stock-oldStock));
  const diff=x.spirit-before;
  if(diff)story+=' · Lòng người '+(diff>0?'+':'')+diff;
  Life.year(t.name+' · '+title,story,k===1?{hp:-price.hp}:{});
  Desk.refresh(true)
 }
 function legacy(v){
  if(!v)return '';
  return v.roads.map((a,i)=>a.length===3?'<p><b>'+ValleyTales[i].name+' · '+paths[route(a)]+'</b> '+esc(ValleyTales[i].endings[route(a)])+'</p>':'').join('')
 }
 return {valid,annual,board,go,chapter,legacy,invite}
})();

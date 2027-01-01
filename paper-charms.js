'use strict';
const PaperCharms=(()=>{
 // Paths use row-major point IDs. Different routes may satisfy the same seal.
 const patterns=[
  {name:'Phù Hộ Thân',effect:'Giảm một nửa sát thương trực tiếp từ đòn kế tiếp của đối thủ',cost:24,
   from:0,to:8,via:[2,4],avoid:6,size:5,verse:'Tây bắc gieo ấn, đông bắc mượn gió, giữa trời giữ tâm, né cửa tây nam để năm nhịp khép ở đông nam.'},
  {name:'Phù Tụ Khí',effect:'Nhận ngay 2 khí, tối đa 5',cost:28,
   from:6,to:2,via:[0,4],avoid:5,size:6,verse:'Tây nam gọi khí, tây bắc đón mây, giữa trời giữ lửa, tránh cửa chính đông rồi sáu nhịp quy về đông bắc.'},
  {name:'Phù Hồi Xuân',effect:'Hồi ngay 20% máu tối đa',cost:32,
   from:1,to:7,via:[3,5],avoid:2,size:7,verse:'Chính bắc gieo mầm, nhờ chính tây và chính đông tưới rễ, lánh sương đông bắc để bảy nhịp xanh về chính nam.'},
  {name:'Phù Trừ Ách',effect:'Xóa thời gian chờ uống đan',cost:36,price:80,level:1,
   from:4,to:0,via:[1,3],avoid:8,size:5,verse:'Giữa trời mở mạch, theo chuông chính bắc và tiếng khánh chính tây, lánh ách đông nam, năm tiếng tan nơi tây bắc.'},
  {name:'Phù Phá Kính',effect:'Hạ Kính Hồi Quang đang dựng của địch',cost:40,price:110,level:2,
   from:2,to:6,via:[1,7],avoid:0,size:6,verse:'Đông bắc dựng gương, mượn trăng chính bắc và bóng chính nam, kiêng đá tây bắc, sáu tiếng vỡ về tây nam.'},
  {name:'Phù Định Thân',effect:'Chặn trọn sát thương trực tiếp của đòn địch kế tiếp',cost:44,price:145,level:3,
   from:3,to:5,via:[0,8],avoid:6,size:7,verse:'Chính tây buông ấn, mượn đá tây bắc và núi đông nam, đừng vướng bùn tây nam, bảy nhịp khóa nơi chính đông.'},
  {name:'Phù Trảm Ảnh',effect:'Gây ngay sát thương bằng ba lần bậc cộng nửa công lực cơ bản làm tròn xuống, giữ địch ít nhất 1 máu',cost:48,price:185,level:4,
   from:8,to:0,via:[7,2],avoid:6,size:6,verse:'Đông nam giấu kiếm, mài ở chính nam, soi lưỡi đông bắc, tránh cát tây nam, sáu nhịp chém tới tây bắc.'},
  {name:'Phù Nhiếp Khí',effect:'Đổi 2 khí lấy 40% máu tối đa',cost:52,price:230,level:5,
   from:5,to:3,via:[2,6],avoid:1,size:6,verse:'Chính đông thu khí, hứng sương đông bắc và nước tây nam, đừng ngược gió chính bắc, sáu nhịp nuôi mạch chính tây.'},
  {name:'Phù Đoạt Bảo',effect:'Khóa trang bị địch trong 2 lượt địch',cost:56,price:280,level:6,
   from:0,to:2,via:[6,8],avoid:4,size:7,verse:'Tây bắc thả lưới, neo ở tây nam và đông nam, chừa khoảng trời giữa, bảy nhịp thu về đông bắc.'}
 ];
 // Older unfinished drawings stay editable, even if the new stroke order
 // requires undoing a point. The order only gates collecting the charm.
 const strokes=[[],[],[],[1,3],[1,7],[0,8],[7,4,2],[2,4,6],[3,6,8,5]];
 const ordered=(i,path)=>strokes[i].every((k,j)=>path.includes(k)&&(!j||path.indexOf(k)>path.indexOf(strokes[i][j-1])));
 const learned=(r,i)=>i<3||r.charmBooks?.includes(i);
 const count=(r,i)=>r.charms?.[i]||0;
 const total=()=>patterns.reduce((n,_,k)=>n+count(s,k),0);
 const freeze=b=>b.castCharm===5&&b.flow22?.foe<b.charmUntil;
 const sealed=b=>b.castCharm===8&&b.flow22?.foe<b.charmUntil;
 function validCast(b){
  if(!b)return true;
  return (b.castCharm===undefined||sane(b.castCharm,patterns.length))&&
   (b.charmGuard===undefined||b.castCharm===0&&typeof b.charmGuard==='boolean')&&
   (b.charmUntil===undefined?![5,8].includes(b.castCharm):[5,8].includes(b.castCharm)&&!!b.flow22&&
     sane(b.charmUntil,b.flow22.foe+(b.castCharm===5?2:3))&&b.charmUntil>0)
 }
 function valid(r){
  const list=r.charms,books=r.charmBooks;
  if(books!==undefined&&(!Array.isArray(books)||books.length>patterns.length-3||
   new Set(books).size!==books.length||!books.every(i=>sane(i,patterns.length)&&i>=3&&r.level>=patterns[i].level)))return false;
  if(list!==undefined&&(!Array.isArray(list)||![3,patterns.length].includes(list.length)||
   !list.every((n,i)=>sane(n,4)&&(!n||learned(r,i)))))return false;
  return [r.battle,r.victory18?.b].every(b=>validCast(b)&&(!b||b.castCharm===undefined||learned(r,b.castCharm)))
 }
 function can(i,path,n){
  const p=patterns[i];
  if(!sane(n,9)||path.length>=p.size||path.includes(n)||n===p.avoid)return false;
  if(!path.length)return n===p.from;
  const a=path.at(-1);
  if(Math.abs(n%3-a%3)>1||Math.abs(Math.floor(n/3)-Math.floor(a/3))>1)return false;
  if(n===p.to)return path.length===p.size-1&&p.via.every(k=>path.includes(k));
  return path.length<p.size-1
 }
 function legal(i,path){
  return sane(i,patterns.length)&&Array.isArray(path)&&path.length<=patterns[i].size&&path.every((n,j)=>can(i,path.slice(0,j),n))
 }
 const solved=(i,path)=>legal(i,path)&&path.length===patterns[i].size&&ordered(i,path);
 function finish(i,path){
  const p=patterns[i];
  if(!solved(i,path)||!learned(s,i)||s.coin<p.cost||count(s,i)>=3)return;
  s.coin-=p.cost;
  s.charms??=[0,0,0];
  if(i>=3&&s.charms.length===3)s.charms=patterns.map((_,k)=>count(s,k));
  s.charms[i]++;
  return 'Đã dùng '+p.cost+' linh thạch để vẽ 1 '+p.name+'. Khi giao đấu, chọn Dùng phù trước khi trận kết thúc.'
 }
 function point(n){
  return (n%3*2+1)+','+(Math.floor(n/3)*2+1)
 }
 function panel(i,path){
  const p=patterns[i],full=path.length===p.size,done=full&&ordered(i,path);
  const lock=count(s,i)>=3?'Đã có đủ 3 lá loại này.':s.coin<p.cost?'Thiếu '+(p.cost-s.coin)+' linh thạch.':'';
  const next=Array.from({length:9},(_,k)=>can(i,path,k));
  const hint=done?'Nét đã liền. Có thể cất phù.':full?'Sai thứ tự nét. Lùi một bước để sửa.':!path.length?'Đặt bút vào điểm sáng.':next.some(Boolean)?'Chọn một điểm sáng liền kề.':'Đường này bị chặn. Hãy lùi một bước.';
  const explaining=dlg.open&&dlg.querySelector('.sealGloss')?.open;
  return `<div class="craftLead"><strong>${p.effect}.</strong> Đang có ${count(s,i)}/3 lá.</div>
   <blockquote class="sealVerse">${p.verse}</blockquote>
   ${p.level?'<strong>Phù bậc '+(p.level+1)+' · Qua lần lượt '+strokes[i].map(k=>k+1).join(' → ')+'</strong>':''}
   <details class="sealGloss" ${explaining?'open':''}><summary>Giải nghĩa</summary>
    <p>Từ <b>${p.from+1}</b>, ${p.level?'đi qua các điểm bắt buộc theo thứ tự đã ghi. Có thể đi qua điểm khác xen giữa.':'nối qua <b>'+(p.via[0]+1)+'</b> và <b>'+(p.via[1]+1)+'</b> theo thứ tự tùy ý.'} Kết ở <b>${p.to+1}</b> sau đúng ${p.size} điểm. Có thể đi chéo. Tránh dấu × và điểm đã đi.</p>
   </details>
   <div class="sealGrid" role="group" aria-label="Giấy vẽ phù">
    <svg viewBox="0 0 6 6" aria-hidden="true"><path d="M1 1H5V5H1ZM3 1V5M1 3H5" fill="none" stroke="#784d2e" stroke-width=".025" stroke-dasharray=".1 .08"/>
    <polyline points="${path.map(point).join(' ')}" fill="none" stroke="#981c0b" stroke-linecap="round" stroke-linejoin="round" stroke-width=".14"/></svg>
    ${next.map((on,k)=>{
     const label=k===p.avoid?'Cấm':k===p.from?'Bắt đầu':k===p.to?'Kết thúc':(p.level?strokes[i]:p.via).includes(k)?'Cần qua':'';
     return btn('inkPoint:'+k,k===p.avoid?'×':k+1,'',path.includes(k)?'traced':label?'special':'',!on,'Điểm '+(k+1)+' '+label)
    }).join('')}
   </div>
   <p role="status"><b>${path.length}/${p.size}</b> · ${hint}</p>
   <p>Giấy và mực tốn ${p.cost} linh thạch. ${lock}</p>
   ${btn('collectSeal','Cất '+p.name,'book','primary',!done||!!lock)}`
 }
 function button(b){
  if(b.castCharm!==undefined)return '<span class="sealUsed">'+(b.charmGuard?'Đang hộ thân':'Đã dùng phù')+'</span>';
  return total()?btn('openCharms','Dùng phù · '+total(),'','artOpen26'):''
 }
 function locked(i,b){
  if(!count(s,i))return 'Đã hết';
  if((i===2||i===7)&&SealLaw.state(b,0).heal===100)return 'Cấm hồi máu · Giữ lại phù';
  if(i===1&&b.qi>=5)return 'Đã đủ khí';
  if(i===2&&s.hp>=s.max)return 'Đã đầy máu';
  if(i===3&&!Clash.state(b).pillWait)return 'Đan đã sẵn sàng';
  if(i===4&&!Clash.state(b).counter?.ready)return 'Địch chưa dựng Kính Hồi Quang';
  if(i===6&&b.hp<=1)return 'Địch chỉ còn 1 máu';
  if(i===7&&(b.qi<2||s.hp>=s.max))return b.qi<2?'Cần 2 khí':'Đã đầy máu';
  return ''
 }
 function timely(b,turns){
  b.charmUntil=Clash.state(b).foe+turns;
 }
 function spendEffect(i,b){
  if(i===0){b.charmGuard=true;return 'Đòn tới của đối thủ chỉ gây một nửa sát thương trực tiếp.'}
  if(i===1){const old=b.qi;b.qi=Math.min(5,old+2);return 'Nhận '+(b.qi-old)+' khí.'}
  if(i===2||i===7){
   const hp=s.hp;
   if(i===7)b.qi-=2;
   apply({hp:Math.ceil(s.max*(i===7?.4:.2))});
   return (i===7?'Đổi 2 khí để hồi ':'Hồi ')+(s.hp-hp)+' máu.'
  }
  if(i===3){Clash.state(b).pillWait=0;return 'Đan đã sẵn sàng.'}
  if(i===4){CombatEffects.lowerMirror(Clash.state(b).counter,true);return 'Kính Hồi Quang đã hạ.'}
  if(i===5){timely(b,1);return 'Chặn trọn sát thương trực tiếp đòn địch kế.'}
  if(i===6){
   const notes=[];
   const hit=HeavenWard.receive(b,Math.min(b.hp-1,3*(s.level+1)+Math.floor(s.atk/2)),notes);
   return ['Trảm ảnh gây '+hit+' sát thương.',...notes].join(' ')
  }
  timely(b,2);
  return 'Trang bị địch bị khóa 2 lượt.'
 }
 let customer;
 const buyLock=(p,i)=>learned(s,i)?'Đã học':s.level<p.level?'Cần bậc '+(p.level+1)+'/7':
  s.coin<p.price?'Thiếu '+(p.price-s.coin)+' linh thạch':'';
 function shop(open=false){
  modal='sealBooks';
  dlg.innerHTML='<div class="spread modalHead"><h2>Phù phổ</h2>'+ib('close','close','Đóng')+'</div>'+
   '<section class="sealShop"><p>Có '+s.coin+' linh thạch. Mua phù phổ một lần mỗi kiếp để mở mẫu vẽ.</p>'+
   patterns.slice(3).map((p,k)=>{
    const i=k+3,lock=buyLock(p,i);
    return '<article><h3>'+p.name+'</h3><p>'+p.effect+'.</p><small>Bậc '+(p.level+1)+'/7 · Phổ '+p.price+
     ' linh thạch · Vẽ '+p.cost+' linh thạch/lá</small>'+btn('buySealBook:'+i,lock||'Mua · '+p.price+' linh thạch','','primary',!!lock)+'</article>'
   }).join('')+'</section>';
  if(open){dlg.showModal();dlg.scrollTop=0}
 }
 function shopGo(id,i){
  if(id==='openSealBooks'){
   if(!dlg.open){customer=s;shop(true)}
  }else if(customer===s&&dlg.open&&modal==='sealBooks'&&sane(i,patterns.length)&&i>=3){
   const p=patterns[i];
   if(buyLock(p,i))return;
   s.coin-=p.price;
   (s.charmBooks??=[]).push(i);
   save();
   const scroll=dlg.scrollTop;
   render();shop();
   dlg.scrollTop=scroll;
   const status=dlg.querySelector('[data-do="buySealBook:'+i+'"]')?.closest('article');
   if(status){status.tabIndex=-1;status.focus({preventScroll:true})}
   notify('Đã học '+p.name+'.')
  }
 }
 let target;
 function go(id,i){
  if(id==='openSealBooks'||id==='buySealBook'){
   if(alive()&&!s.battle&&!s.thunder27&&Desk.is('market'))shopGo(id,i);
   return true
  }
  if(id!=='openCharms'&&id!=='castCharm')return false;
  const b=s.battle;
  if(!b||!alive()||b.castCharm!==undefined||!total())return true;
  if(id==='openCharms'){
   if(dlg.open)return true;
   target=b;modal='charms';
   dlg.innerHTML='<div class="spread modalHead"><h2>Dùng phù</h2>'+ib('close','close','Đóng')+'</div>'+
    '<section class="battleSeals"><p>Trận đấu đang dừng. Bạn được dùng một lá mỗi trận, không mất lượt.</p>'+
    patterns.map((p,k)=>!count(s,k)?'':btn('castCharm:'+k,'<b>'+p.name+' · '+count(s,k)+' lá</b><span>'+p.effect+'. '+locked(k,b)+'</span>','','',!!locked(k,b))).join('')+'</section>';
   dlg.showModal();dlg.scrollTop=0;return true
  }
  if(target!==b||!dlg.open||modal!=='charms'||!sane(i,patterns.length)||locked(i,b))return true;
  s.charms[i]--;b.castCharm=i;
  const text=spendEffect(i,b);
  log(patterns[i].name,text);target=null;dlg.close();save();render();notify(patterns[i].name+' · '+text);return true
 }
 return {patterns,learned,valid,legal,solved,finish,panel,button,go,freeze,sealed}
})();

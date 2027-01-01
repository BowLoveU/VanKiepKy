'use strict';
// The vessel is local to a single life. No grant is made on render or reload.
const Spirit26=(()=>{
 const caps=[3,5,7,9,12,15,18],regen=[1,1,2,2,3,3,4],study=[0,40,58,74,90,110,145];
 const names=['Khai mạch','Chu thiên','Đạo cơ','Đan hỏa','Nguyên thần','Lĩnh vực','Thiên môn'];
 const feats=[
  'Dùng hơi thở dẫn khí vào kinh mạch. Đổi linh tức lấy tu vi hoặc giữ lại để chữa thương.',
  'Linh khí tự vận chuyển quanh trời đất nhỏ trong người. Mỗi lần bế quan đều thu thêm tu vi. Có thể vận khí trị thương sâu và dùng thần thông trong trận.',
  'Chọn một đạo cơ để định hình lối tu. Có thể dựng lại đạo cơ bằng linh tức. Từ đây ngươi tự bay được trên địa đồ.',
  'Đan hỏa kết thành ấn che chở lần độ kiếp kế tiếp. Lôi Kiếm tự đánh sau mỗi bốn lượt ra tay. Ngự kiếm được hai chặng.',
  'Nguyên thần có thể cứu mạng một lần mỗi kiếp nếu còn đủ linh tức. Cũng có thể sai phân thân đi tìm linh thạch, nhưng hãy chừa đường lui.',
  'Mỗi lần chỉ mở được một lĩnh vực. Đổi lĩnh vực tốn 5 linh tức.',
  'Đi qua ba vùng đất khác nhau, lưu một thiên ấn tại mỗi nơi. Hợp ba ấn để tự chọn đạo quả theo ngươi đến cuối kiếp.'
 ];
 const foundations=[['Kiếm cốt','Tăng 18% sát thương gây ra'],['Ngọc cốt','Giảm 22% sát thương phải nhận'],['Linh đài','Bế quan thêm 12 tu vi, hồi thêm 1 linh tức mỗi năm']];
 const fields=[['Xích diệm','Tăng 35% sát thương gây ra, nhận thêm 15%'],['Hàn vực','Giảm 35% sát thương phải nhận, giảm 10% sức đánh'],['Trường xuân','Hồi thêm 12% sinh lực tối đa mỗi năm']];
 const fruits=[['Phá thiên','Tăng 50% sát thương gây ra'],['Bất diệt','Giảm 40% sát thương phải nhận'],['Tiêu dao','Hồi đầy linh tức mỗi năm và thêm tối đa 120 năm thọ nguyên']];
 const cap=()=>caps[s.level]+Number(s.phase27===2),energy=()=>s.spirit26.q;
 function init(){
  s.spirit26??={q:cap(),used:-1,base:-1,field:-1,bless:false,reborn:false,marks:[],fruit:-1};
 }
 function valid(r){
  const z=r.spirit26,l=r.level;
  if(z===undefined)return true;
  const choice=(x,min)=>x===-1||l>=min&&sane(x,3);
  return !!z&&sane(z.q,caps[l]+1+Number(r.phase27===2))&&(z.used===-1||sane(z.used,r.age+1))&&choice(z.base,2)&&choice(z.field,5)&&
    typeof z.bless==='boolean'&&(!z.bless||l>=3&&l<6)&&typeof z.reborn==='boolean'&&(!z.reborn||l>=4)&&
    Array.isArray(z.marks)&&z.marks.length<=(l===6?3:0)&&new Set(z.marks).size===z.marks.length&&z.marks.every(i=>sane(i,r.campaign===3?16:4))&&
    choice(z.fruit,6)&&(z.fruit===-1||z.marks.length===3)&&DaoTree.valid(r)&&validFocus(z,l)
 }
 function spend(n){
  if(!Number.isInteger(n)||n<0||n>energy())return false;
  s.spirit26.q-=n;return true
 }
 // Paid preparations belong to the current life. A preview must never consume one.
 const pulse=[0,0,0,17,22,29,36];
 function validFocus(z,l){
   return (z.quiet===undefined||l>=3&&[1,2,3].includes(z.quiet))&&
    (z.focus===undefined||l>=3&&(z.focus===1||z.focus===2&&l>=6))
 }
 function focusGain(offset=0){
   const phase=(s.spirit26?.quiet||0)+offset;
   return s.spirit26?.quiet&&phase<=3?pulse[s.level]*phase:0
 }
 function focusActions(add,used){
   const z=s.spirit26,unit=pulse[s.level];
   if(DaoPassives.active(34)){
     const label=z.quiet?'Kỳ '+z.quiet+'/3 · Bế quan năm tới thêm '+focusGain()+' tu vi.':
       'Bế quan 3 năm liền, lần lượt thêm '+[unit,2*unit,3*unit].join(' / ')+' tu vi.';
     const lock=z.quiet?'Đang nhập định':Stage27.need()<=s.xp?'Đã đủ tu vi':used;
     add(14,0,'Tam tức',label+' Làm việc khác qua năm sẽ ngắt.',4,lock,()=>{
       z.used=s.age;z.quiet=1;return 'Bế quan ngay trong năm nay để nhận nhịp đầu của Tam tức.'
     })
   }
   if(DaoPassives.active(40)){
     const level=DaoPassives.active(44)?2:1;
     const note='Trận đầu trong năm thêm 2 khí'+(level===2?' và khiên bằng 8% máu tối đa':'')+'. Hết năm sẽ tan.';
     add(15,0,'Dẫn khí',note,3,z.focus?'Đã dẫn khí':used,()=>{
       z.used=s.age;z.focus=level;return note
     })
   }
 }
 function advanceFocus(resting){
   const z=s.spirit26;
   if(z.focus){delete z.focus;s.log[0].body+=' • Dẫn khí đã tan'}
   if(!z.quiet)return;
   if(resting&&z.quiet<3){
     z.quiet++;s.log[0].body+=' • Tam tức · Nhịp tới +'+focusGain()+' tu vi khi bế quan'
   }else{
     delete z.quiet;s.log[0].body+=resting?' • Tam tức viên mãn':' • Tam tức bị ngắt'
   }
 }
 function enterBattle(b){
   // Rival and ordinary openings must freeze the same ward before the first HP change.
   DaoWard.start(b);
   const z=s.spirit26;
   if(!z?.focus||s.battle!==b||b.turn)return;
   const lines=['Dẫn khí'];
   DaoPassives.charge(b,2,lines,'Nhập trận');
   if(z.focus===2)DaoWard.shield(b,s.max*.08,lines);
   delete z.focus;
   b.note=lines.join(' · ')+'. '+b.note
 }
 const gain=(offset=0)=>study[s.level]+DaoTree.study()+focusGain(offset)+(s.phase27>=1?2:0)+(s.spirit26?.base===2?12:0);
 const recover=()=>s.spirit26.fruit===2?cap():regen[s.level]+DaoTree.qi()+Number(s.spirit26.base===2);
 function year(resting){
  advanceFocus(resting);
  const z=s.spirit26;z.q=Math.min(cap(),z.q+recover()+(resting?1:0)+(ImmortalRoad.office(3)?2:0));
  const heal=DaoTree.heal()+(z.field===2?Math.ceil(s.max*DaoTree.spring()/100):0);
  if(heal&&s.hp>0&&s.hp<s.max){
    const d=apply({hp:heal});if(d)s.log[0].body+=' • '+(z.field===2?'Trường xuân':'Tinh đồ')+' · '+d
  }
 }
 function rise(){init();s.spirit26.q=cap();s.spirit26.used=-1;s.spirit26.bless=false}
 const storm=()=>s.spirit26.bless?6:0;
 function useStorm(){s.spirit26.bless=false}
 const canRevive=()=>s.level>=4&&!s.spirit26.reborn&&energy()>=6;
 function revive(){
  const z=s.spirit26;
  if(s.level<4||z.reborn||!spend(6))return false;
  z.reborn=true;s.hp=Math.ceil(s.max*DaoTree.revival()/100);
  log('Nguyên thần quy khiếu','Từ rất xa, ngươi nghe một tiếng tim đập, rồi thêm một tiếng nữa. Khi nhận ra đó là tim mình, ngươi đã mở mắt giữa lớp tro nguội. · Linh tức −6 · Sinh lực +'+s.hp);
  return true
 }
 function power(){
  const z=s.spirit26;
  return DaoTree.power(cap())*ImmortalRoad.candlePower()*(ImmortalRoad.office(1)?1.08:1)*(InnerWorld.star(0)?1.12:1)*(z.base===0?1.18:1)*(z.field===0?1.35:z.field===1?.9:1)*(z.fruit===0?1.5:1)
 }
 function guard(){
  const z=s.spirit26;
  return DaoTree.guard(cap())*(ImmortalRoad.office(2)?.92:1)*(InnerWorld.star(1)?.88:1)*(z.base===1?.78:1)*(z.field===0?1.15:z.field===1?.65:1)*(z.fruit===1?.6:1)
 }
 const unlock=l=>'Mở '+names[l]+' · '+Lore26(s.path,l)+(l===4?' Từ nay, tìm Công pháp trong mục Thần thông.':'');
 const label=l=>Birth.realm(s.path,l);
 function actions(){
   const z=s.spirit26,l=s.level,full=s.hp>=s.max,done=z.used===s.age;
   const a=[];
   function add(id,from,title,desc,cost,reason,run){
     if(l>=from)a.push({id,from,title,desc,cost,lock:reason||(energy()<cost?'Thiếu '+(cost-energy())+' linh tức':''),run})
   }
   const one=done?'Đã vận công năm nay':'';
   const xp=Math.min([12,28,40,55,72,95,120][l]+DaoTree.breath(),Stage27.need()-s.xp);
   add(0,0,'Thổ nạp','Nhận '+Math.min(xp+(s.insight27||0),Stage27.need()-s.xp)+' tu vi trong kỳ này',2,xp<=0?'Đã đủ tu vi':one,()=>{z.used=s.age;return apply({xp:2*xp})});
   const hp=Math.min(s.max-s.hp,Math.ceil(s.max*(l?.35:.12)));
   add(1,0,l?'Chân khí hồi nguyên':'Điều tức','Hồi '+(l?35:12)+'% sinh lực tối đa',l?3:2,full?'Sinh lực đã đầy':one,()=>{z.used=s.age;return apply({hp})});
   focusActions(add,one);
   a.push(...DaoTree.choices().filter(n=>l>=n.from));
   if(l<6)add(5,3,'Kết ấn hộ kiếp','Tăng 12 điểm phần trăm cơ hội vượt lôi kiếp lần tới. Nếu thất bại, ngươi giữ được ít nhất 1 sinh lực.',5,z.bless?'Đã kết ấn':'',()=>{z.bless=true;return 'Ấn hộ kiếp đã kết. Cơ hội vượt lôi kiếp lần tới tăng 12 điểm phần trăm. Nếu thất bại, ngươi vẫn còn ít nhất 1 sinh lực.'});
   const treasure=realmPay(100);
   add(6,4,'Phân thân tầm bảo','Thu '+income(treasure).toLocaleString('vi-VN')+' linh thạch',5,one,()=>{z.used=s.age;return apply({coin:treasure})});
   if(l===6){
    const here=Road.here();
    if(z.marks.length<3)add(10,6,'Khắc thiên ấn','Lưu dấu tại '+Road.at(),5,z.marks.includes(here)?'Hãy đến vùng khác':'',()=>{z.marks.push(here);return 'Thiên ấn thứ '+z.marks.length+' · '+Road.at()});
    if(z.marks.length===3&&z.fruit<0)fruits.forEach(([n,t],i)=>add(11+i,6,n,t+' · Chỉ chọn một lần',0,'',()=>{
      z.fruit=i;if(i!==2)return t;
      const years=Life.extension(120);Life.extend(years);return 'Hồi đầy linh tức mỗi năm · Thọ nguyên +'+years+' năm'
    }))
   }
   return a
 }
 // A free first choice or an unclaimed seal deserves attention. Paid re-specs stay quiet.
 function available(){
   const z=s.spirit26;
   return actions().filter(a=>!a.lock&&(a.id>=10&&a.id<=13||a.id===5||
     (a.id>=2&&a.id<=4&&z.base<0)||(a.id>=7&&a.id<=9&&z.field<0)))
 }
 // The seven petals become a full seal at the last breakthrough.
 function seal(l){
   return '<svg aria-hidden="true" class="seal26" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" stroke-width=".6"/><circle cx="50" cy="50" r="42" stroke-dasharray="1 4"/>'+Array.from({length:7},(_,i)=>'<path transform="rotate('+i*360/7+' 50 50)" opacity="'+(i<=l?1:.22)+'" d="M50 10Q29 36 50 46Q71 36 50 10ZM50 16V42"/>').join('')+'<circle cx="50" cy="50" r="9" fill="#122d2c"/><circle cx="50" cy="50" r="4" fill="currentColor"/></svg>'
 }
 function banner(){
   const l=s.level,z=s.spirit26;
   const hint=l>=6?(z.fruit>=0?'Đạo quả · '+fruits[z.fruit][0]:'Thiên ấn · '+z.marks.length+'/3'):l>=2&&z.base===-1?'Chọn đạo cơ':l>=5&&z.field===-1?'Chọn lĩnh vực':names[l];
   return '<button class="gate26" data-do="spirit26">'+seal(l)+'<span><small>ĐẠO ĐỒ　·　'+(l+1)+' / 7</small><b>'+label(l)+' · '+hint+'</b></span><span><b>'+energy()+' / '+cap()+' linh tức</b><small>'+DaoTree.balance()+' điểm Đạo đồ →</small></span></button>'
 }
 let page=0;
 function open(l=s.level,rising=false,note=''){
   const z=s.spirit26,real=s.level,here=l===real,unlocked=l<=real;
   const art=l?Arts26.detail(l,s.path):null;
   const r=Road.all();
   const tip=[
   'Dùng linh tức để vận công ngay, không tăng tuổi. Thổ nạp, trị thương, phân thân và các phép vận công Linh đài dùng chung một lượt mỗi năm.',
    'Mỗi thần thông hồi riêng theo lượt của ngươi.',
    'Chọn lần đầu miễn phí. Dựng lại đạo cơ tốn 4 linh tức.',
    'Ấn tan sau lần thử, dù thành hay bại.',
    'Cứu mạng tự động · '+(z.reborn?'Đã dùng':'Cần 6 linh tức, hồi '+DaoTree.revival()+'% sinh lực. Không cứu được khi hết thọ nguyên.'),
    'Chọn lần đầu miễn phí. Đổi lĩnh vực tốn 5 linh tức.',
    'Thiên ấn '+z.marks.length+' / 3 · '+(z.marks.map(i=>r[i]).join(' • ')||'Chưa khắc ấn')+(z.fruit>=0?' · '+fruits[z.fruit].join(' · '):'')
   ];
   const air=['','','Ngự khí · 1 chặng · 1 năm','Ngự kiếm · 2 chặng · 1 năm','Độn quang · 3 chặng · tức thời','Xé hư không · 5 chặng · tức thời','Súc địa thành thốn · 16 chặng · tức thời'];
   const stay=dlg.open&&modal==='spirit26'&&l===page,prev=stay?dlg.scrollTop:0;
   modal='spirit26';page=l;
   const panel=actions();
   const groups=Array.from({length:real+1},(_,i)=>real-i).map(n=>{
      if(n===2||n===5)return '';
      const list=panel.filter(a=>a.from===n);
      if(!list.length&&n!==6)return '';
      return '<section class="craft26"><h3>'+names[n]+'</h3><p>'+tip[n]+'</p><div>'+list.map(a=>btn('cast26:'+a.id,'<b>'+a.title+'</b><span>'+esc(a.desc)+'</span><em>'+(a.lock|| (a.cost?a.cost+' linh tức':'Chọn'))+'</em>','','',!!a.lock)).join('')+'</div></section>'
   }).join('');
   const active=[z.base>=0&&foundations[z.base][0],z.field>=0&&fields[z.field][0],z.bless&&'Ấn hộ kiếp +12%',z.fruit>=0&&fruits[z.fruit][0]].filter(Boolean);
   dlg.innerHTML='<article class="mount26"><header>'+seal(l)+'<div><small>'+(rising?'ĐỘT PHÁ THÀNH CÔNG':here?'CẢNH GIỚI HIỆN TẠI':unlocked?'ĐÃ VƯỢT QUA':'CHƯA ĐẠT')+'　·　'+(l+1)+' / 7</small><h2>'+label(l)+'</h2><p>'+Lore26(s.path,l)+'</p></div>'+ib('close','close','Đóng đạo đồ')+'</header>'+
    '<nav aria-label="Bảy bậc tu hành">'+Array.from({length:7},(_,n)=>'<button data-do="view26:'+n+'" class="'+(n===l?'viewing ':'')+(n>real?'future':'')+'" aria-pressed="'+(l===n)+'"><small>'+(n===real?'Đang tu':n<real?'Đã qua':need[n-1].toLocaleString('vi-VN')+' TV')+'</small>'+label(n)+'</button>').join('')+'</nav>'+
    '<div class="detail26"><h3>'+names[l]+'</h3><details'+(here&&!rising?'':' open')+'><summary>Đặc tính cảnh giới</summary><p>'+feats[l]+'</p>'+
    (here?'<p><b>Linh tức</b> là năng lượng dự trữ để vận công. Thổ nạp tốn 2 linh tức, nhận tu vi ngay trong năm. Bế quan tốn thời gian, tăng tu vi và hồi linh tức. Khi giao đấu, ngươi tích khí riêng cho trận đó.</p>':'')+
    '<div class="facts26"><span>Trữ tối đa '+(here?cap():caps[l])+' linh tức · Hồi '+regen[l]+' mỗi năm</span>'+((here?gain():study[l])?'<span>Bế quan +'+(here?gain():study[l])+' tu vi/năm</span>':'')+(l>=2?'<span>'+air[l]+'</span>':'')+'</div>'+
    (art?'<p class="war26">'+TechniqueArt.art(l,s.path)+'<b>'+art.name+'</b> · '+art.text+' · '+RareCatalog.timing(art)+'</p>':'')+'</details></div>'+
    (here?'<div class="res26"><div><b>Linh tức　'+energy()+' / '+cap()+'</b><small>Hồi '+recover()+'/năm · Bế quan thêm 1</small></div><div class="bar26" aria-hidden="true"><i style="width:'+100*energy()/cap()+'%"></i></div><small>'+s.hp+'/'+s.max+' sinh lực　·　'+(Stage27.title()+' · '+s.xp+'/'+Stage27.need()+' tu vi')+(active.length?'<br>'+active.join(' · '):'')+'</small></div>'+
     (note?'<div role="status" class="note26">'+esc(note)+'</div>':'')+DaoTree.panel(!stay)+'<div class="powers26">'+groups+'</div>':
     '<div class="preview26">'+(unlocked?'Năng lực bậc này được kế thừa hoặc tiến hóa theo đạo đồ.':'Cần '+need[l-1].toLocaleString('vi-VN')+' tu vi qua ba kỳ của '+label(l-1)+(l>=3?' và vượt lôi kiếp':'')+'.')+btn('view26:'+real,'Về '+label(real),'back')+'</div>')+
     '<footer>'+btn('close','Trở lại','back')+(here&&real>=2?btn('sky26','Mở địa đồ','map'):'')+(here&&real>=1?btn('drill26','Diễn võ','atk','primary'):'')+'</footer></article>';
   if(!dlg.open)dlg.showModal();if(here)DaoTree.center();dlg.scrollTop=prev;queueMicrotask(FirstSteps.suggest)
 }
 function go(id,i){
   if(!['spirit26','view26','cast26','sky26','drill26','daoStar','daoZoom','daoLearn','daoReset'].includes(id))return false;
   if(mode!=='play'||!alive()||s.battle||Road.compulsory()||s.wander?.scene24||s.outcome16||s.victory18)return true;
   if(id==='spirit26'){open();return true}
   if(!dlg.open||modal!=='spirit26')return true;
   if(id==='view26'){if(sane(i,7))open(i);return true}
   if(page!==s.level)return true;
   if(id.startsWith('dao')){
     DaoTree.go(id,i,msg=>{log('Đạo đồ',msg);save();render();open(s.level,false,msg);notify(msg)});return true
   }
   if(id==='sky26'){dlg.close();Desk.go('tab-map');return true}
   if(id==='drill26'){dlg.close();Desk.go('exercise');return true}
   const a=actions().find(x=>x.id===i);if(!a||a.lock)return true;
   const cast=()=>{
     if(!spend(a.cost))return;
     const msg=a.run();log(a.title,msg+(a.cost?' · Linh tức −'+a.cost:''));
     save();render();open(s.level,false,a.title+' · '+msg);notify(a.title+' · '+msg)
   };
   if(a.id>=11&&a.id<=13)askGame('Kết đạo quả '+a.title+'?','Chỉ được chọn một lần trong kiếp này.','Kết đạo quả',cast);
   else cast();
   return true
 }
 return {seal,enterBattle,lesson:l=>({name:names[l],text:feats[l]}),available,init,valid,cap,energy,spend,gain,year,rise,storm,useStorm,canRevive,revive,power,guard,unlock,banner,open,go}
})();

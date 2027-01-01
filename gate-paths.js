'use strict';
const GatePaths=(()=>{
 const relics=['Kiếm · +4 công','Kính · chặn 4 sát thương','Ngọc · hồi 3 máu khi thủ'];
 const routes=['Tĩnh thất','Cờ sơn môn','Lôi đài'];
 const moves=['Tấn công','Thủ thế','Tuyệt kỹ','Đan dược','Bí thuật','Tiếp sức'];
 const tasks=['Dạy trẻ đọc chữ','Sửa mái miếu','Gác đò'];
 const endings=['Lớp trẻ đã đọc được thư nhà.','Khói nhang không tắt trong mưa.','Những chiếc đò cuối cùng đã về bến.'];
 const book=()=>s.gate??={};
 function valid(r){
   const x=r?.gate;
   if(x===undefined)return true;
   const array=(a,n,limit)=>Array.isArray(a)&&a.length<=n&&a.every(v=>sane(v,limit));
   return !!x&&typeof x==='object'&&!Array.isArray(x)&&
     (x.guest==null||sane(x.guest,SkyRace.names.length))&&
     (x.order===undefined||array(x.order,3,3)&&new Set(x.order).size===x.order.length)&&
     (x.charged===undefined||array(x.charged,3,2003)&&x.charged.length===3)&&
     (x.tasks===undefined||array(x.tasks,3,3)&&new Set(x.tasks).size===x.tasks.length)&&
     (x.years===undefined||array(x.years,5,2000))&&
     (x.crack===undefined||sane(x.crack,11))&&
     (x.recent===undefined||Array.isArray(x.recent)&&x.recent.length<=10&&x.recent.every(a=>array(a,6,1e7)))
 }
 const act=(key,label,off=false)=>'<button data-gate="'+key+'" '+(off?'disabled':'')+'>'+esc(label)+'</button>';
 const note=v=>'<p>'+esc(v)+'</p>';
 const can=years=>s.age+years<Stats.life();
 const owned=()=>s.dao?.owned||[];
 function annual(){
   if(!s.gate&&!s.dao?.owned.length)return;
   const g=book();
   if(s.dao?.main>=0){
     const n=Dao.elementId(s.dao.main);
     g.years??=[0,0,0,0,0];g.years[n]++
   }
   if(g.press&&s.age>=g.press)g.edge=true;
   
 }
 function account(b,i){
   if(!b.gateMoves){
     const list=book().recent??=[];
     b.gateMoves=[0,0,0,0,0,0];list.push(b.gateMoves);
     if(list.length>10)list.shift()
   }
   b.gateMoves[i]++;
   const list=book().recent;
   if(list)list[list.length-1]=b.gateMoves
 }
 const ready=n=>s.gate?.charged?.[n]<=s.age;
 function strike(b,i,hit,f,m){
   account(b,i);
   const g=s.gate;
   if(i===2&&g.crack){
     g.crack=Math.min(10,g.crack+1);
     const lost=Math.min(s.hp-1,Math.ceil(s.max*g.crack/100));
     s.hp-=lost;m.notes.push('Vết nứt '+g.crack+' · −'+lost+' máu')
   }
   if(ready(2)&&i===1)apply({hp:3});
   if(!hit)return hit;
   if(ready(0))hit+=4;
   if(g.edge&&f.level>s.level&&i===0&&!b.crossEdge){
     b.crossEdge=true;hit+=s.atk;m.notes.push('Phá giai · +'+s.atk)
   }
   return hit
 }
 function guard(amount){return ready(1)?Math.max(0,amount-4):amount}
 function pattern(){
   const totals=moves.map((_,i)=>(s.gate?.recent||[]).reduce((n,a)=>n+a[i],0));
   return moves.map((_,i)=>i).sort((i,j)=>totals[j]-totals[i]).slice(0,3)
 }
 function root(){
   const years=s.gate?.years||[];
   if(!Math.max(0,...years))return null;
   const to=years.indexOf(Math.max(...years));
   const changed=owned().filter(i=>[to,s.root].includes(Dao.elementId(i))&&to!==s.root);
   return {to,changed}
 }
 function rootPreview(x,g){
   if(!x)return note('Tu công pháp chính ít nhất một năm.');
   if(g.switched)return note('Đã đổi linh căn sang hệ '+roots[s.root][0]+'.');
   if(s.root===x.to)return note('Hệ tu lâu nhất trùng với linh căn hiện tại.');
   const gear=Gear.rootChanges(x.to);
   const books=x.changed.map(i=>Dao.names[i]+(Dao.elementId(i)===x.to?' ↑':' ↓'));
   return note(roots[s.root][0]+' → '+roots[x.to][0]+' · Hệ tu lâu nhất ('+g.years[x.to]+' năm).')+
     note(gear.length+' trang bị đổi hiệu lực'+(gear.length?' trước Song bội · '+gear.join(', '):''))+
     note(books.length+' công pháp đổi uy lực'+(books.length?' · '+books.join(', '):''))+
     note('Giữ nguyên trang bị và khế ước. Chỉ được đổi một lần.')
 }
 const canRoot=()=>s.level===2&&!s.gate?.switched&&root()&&root().to!==s.root;
 function next(g){
   const x=root();
   const old=s.chapters?.[323]?.choice;
   const story=old?'Ở bến cũ, tâm ma nhắc lại “'+old+'”':'Tâm ma chưa có ký ức để thử. Hãy chọn ngã rẽ trong Chuyện ba đời.';
   const tools=g.order||[];
   const foe=pattern();
   return (g.notice?note(g.notice):'')+
    (g.crack?note('Kim Đan nứt tầng '+g.crack+'. Mỗi Tuyệt kỹ tăng một tầng, mất số % máu tối đa bằng tầng mới, tối đa 10%, giữ 1 máu.')+act('heal','Hàn bằng 2 linh đan',s.pill<2):'')+
    (g.debt?act('pay','Trả nợ sư môn · 100 linh thạch',s.coin<100):'')+
    (g.flask?note(g.flask.carried?'Bình đã tới cửa đá.':'Mang bình đi một chặng có 1/4 nguy cơ vỡ.')+act('temper','Tôi kiếm · +2 công')+act('door','Mở cửa đá · +18 máu tối đa',!g.flask.carried):'')+
    '<h3>Nén cảnh giới</h3>'+note(g.edge?'Phá giai đã sẵn sàng tới lúc đột phá.':'Dành một năm trọn tu vi. Đòn thường đầu trận gặp địch vượt bậc cộng một lần công lực.')+
    act('press','Nén · 1 năm',s.xp<Stage27.need()||!can(1)||g.edge||Stage27.last())+
    '<details><summary>Ba bảo vật dẫn lôi</summary>'+note('Lần đấu thiên kiếp tới, ba nhịp đầu được giảm lần lượt 6, 9, 12 đạo tâm tổn thất. Trân bảo nghỉ 1, 2, 3 năm theo thứ tự đã chọn, sau đó trợ chiến.')+
    relics.map((t,i)=>act('relic'+i,t+(tools.includes(i)?' · thứ '+(tools.indexOf(i)+1):'')+(g.charged?.[i]>s.age?' · nghỉ tới '+g.charged[i]+' tuổi':''),tools.includes(i)||g.charged?.[i]>s.age)).join('')+act('clear','Xếp lại')+'</details>'+
    '<details><summary>Khách độ kiếp</summary>'+note('Trong trận lôi kế, khách nhận nửa sức lôi, được thêm tối đa 80 tu vi. Chọn lại để hủy.')+
    SkyRace.roster().slice(0,5).map(r=>{
      const {xp,goal,gain}=SkyPractice.sharing(r.npc);
      return act('invite'+r.npc,(g.guest===r.npc?'✓ ':'')+r.name+' · bậc '+(r.level+1)+' · Tu vi '+xp+' → '+(xp+gain)+' / '+goal)
    }).join('')+'</details>'+
    '<details><summary>Đổi gốc linh căn</summary>'+rootPreview(x,g)+act('root','Đổi một lần ở bậc 3',!canRoot())+'</details>'+
    '<details><summary>Hỏi tâm ở bến cũ</summary>'+note(g.oath||story)+(!g.oath&&old?act('keep','Giữ lời · lặp việc cũ 1 năm',!can(1))+act('visit','Đổi ý · gặp người đợi ở bến 1 năm',!can(1)):'')+'</details>'+
    '<details><summary>Đấu ảnh thân</summary>'+(!g.recent?.length?note('Cần giao đấu ít nhất một lần.'):g.mirror?note(g.mirror):note('Ba đòn thường dùng trong mười trận gần đây. Khắc chế hai trong ba nhịp để nhận 1 đan. Thủ đỡ công, công phá tụ, tụ xuyên thủ. Đòn kế · '+moves[foe[(g.round||0)%3]]+' · thế '+['Công','Thủ','Tụ'][foe[(g.round||0)%3]%3])+['Công','Thủ','Tụ'].map((t,i)=>act('shadow'+i,t)).join(''))+'</details>'+
    (Stage27.last()?'<h3>Bờ tiên</h3>'+note(g.stay?'Còn '+(g.stay-s.age)+' năm.':'Phi thăng sẽ kết kiếp. Ở lại được làm ba việc trong mười năm.')+act('ascend','Xác nhận phi thăng ngay')+(g.stay?tasks.map((t,i)=>act('task'+i,t+' · 1 năm',g.tasks.includes(i))).join(''):act('stay','Ở lại mười năm',!can(10))):'')
 }
 function open(){
   if(!alive()||s.battle||s.thunder27||s.outcome16||s.victory18||Road.compulsory())return;
   const previous=modal==='gateBook',top=previous?dlg.scrollTop:0;
   const focus=document.activeElement?.dataset.gate;
   const expanded=previous?[...dlg.querySelectorAll('details[open] summary')].map(n=>n.textContent):[];
   modal='gateBook';
   dlg.innerHTML='<section class="gateBook"><header class="spread"><h2>Đường tu · '+s.age+' tuổi</h2>'+ib('close','close','Đóng')+'</header>'+next(s.gate||{})+'</section>';
   if(!dlg.open)dlg.showModal();
   for(const section of dlg.querySelectorAll('details'))section.open=expanded.includes(section.querySelector('summary').textContent);
   const target=[...dlg.querySelectorAll('button')].find(b=>!b.disabled&&b.dataset.gate===focus);
   dlg.scrollTop=top;
   if(previous)(target||dlg.querySelector('details[open] summary')||dlg.querySelector('button'))?.focus()
 }
 function conclude(g){
   g.outro=(g.tasks||[]).map(i=>endings[i]).join(' ')||'Ngươi qua cầu, đò dưới trần còn đợi.';
   delete g.stay;finish(2)
 }
 function handle(k){
   if(k==='book')return open();
   if(!alive()||!dlg.open||s.battle||s.thunder27||Road.compulsory())return;
   const g=book(),n=Number(k.match(/\d+$/)?.[0]);
   if(modal==='break27')return select(k,g);
   if(modal!=='gateBook')return;
   const age=s.age;
   g.notice='';
   if(k==='press'&&can(1)&&!g.edge&&s.xp>=Stage27.need()&&!Stage27.last()){
     g.press=s.age+1;Life.year('Nén cảnh giới','Luyện Phá giai.')
   }else if(k==='heal'&&g.crack&&s.pill>=2){s.pill-=2;g.crack=0;g.notice='Đã hàn Kim Đan.'}
   else if(k==='pay'&&g.debt&&s.coin>=100){g.debt=false;s.coin-=100;g.notice='Đã tất toán.'}
   else if(k==='clear')g.order=[];
   else if(k.startsWith('relic')&&!g.order?.includes(n))(g.order??=[]).push(n);
   else if(k.startsWith('invite'))g.guest=g.guest===n?null:n;
   else if(k==='root'&&canRoot()){s.root=root().to;g.switched=true;g.notice='Linh căn mới · '+roots[s.root][0]}
   else if(k==='temper'&&g.flask){delete g.flask;g.notice=apply({atk:2})}
   else if(k==='door'&&g.flask?.carried){delete g.flask;g.notice=apply({max:18,hp:18})}
   else if(['keep','visit'].includes(k)&&!g.oath&&can(1)){
     const work=s.chapters[323].work;
     g.oath=k==='keep'?'Giữ lời với '+(work?'chủ quán.':'người thầy.'):'Đã đến tạ lỗi với '+(work?'người thầy.':'chủ quán.');
     Life.year('Hỏi tâm',g.oath,k!=='keep'?{good:2}:work?{coin:20}:{xp:24})
   }else if(k.startsWith('shadow')&&!g.mirror){
     const m=pattern()[g.round||0]%3;
     g.score=(g.score||0)+Number(n===(m+1)%3);
     g.round=(g.round||0)+1;g.notice='Đã khắc chế '+g.score+'/'+g.round+' nhịp.';
     if(g.round===3){
       if(g.score>=2){s.pill++;g.mirror='Đã thắng ảnh thân · +1 đan.'}
       else g.notice+=' Ảnh thân chiếm ưu thế. Hãy thử lại.';
       g.round=g.score=0
     }
   }else if(k==='stay'&&Stage27.last()&&!g.stay&&can(10)){g.stay=s.age+10;g.tasks=[]}
   else if(k.startsWith('task')&&g.stay&&!g.tasks.includes(n)){g.tasks.push(n);Life.year(tasks[n],endings[n])}
   else if(k==='ascend'&&Stage27.last())conclude(g);
   if(age!==s.age||!alive()){dlg.close();Desk.refresh();return}
   save();open()
 }
 const sponsored=()=>!!(s.sect===1||s.sect===2||SonMon.active()||s.order20?.rank||s.w?.guild?.rank);
 function preview(){
   const g=s.gate||{};
   return '<details class="gateBook"><summary>Ba đường qua cửa</summary><p>Chọn để xem trước. Chỉ xác nhận mới tiêu năm hoặc ghi nợ.</p>'+
    routes.map((r,i)=>act('route'+i,r)).join('')+'<div class="gatePreview" aria-live="polite"></div>'+
    '<label><input type="checkbox" name="crackGate"> Nhận vết nứt để qua cửa nếu gieo thiếu tối đa 3 điểm hoặc mây còn tối đa 12 máu. Tuyệt kỹ sẽ mất máu.</label>'+
    (g.crack?note('Phải hàn vết nứt cũ trước khi nhận vết mới.'):'')+'</details>'
 }
 const armed=()=>!!dlg.querySelector('[name=crackGate]:checked')&&!s.gate?.crack;
 function silhouette(n){
   const scenes=[
     'M19 49Q50 49 85 9Q117 49 151 49L131 54H39ZM43 54V80H127V54M70 80V57H100V80M53 62H62V70H53ZM108 62H117V70H108Z',
     'M40 82V6M41 13Q67 5 97 17T150 9L133 32L150 52Q121 64 96 49T41 47ZM55 33L69 18L82 33L69 43Z',
     'M17 76H153L162 86H8ZM27 76V45M143 76V45M17 45H37M133 45H153M88 4L56 36H78L63 63L115 26H94L109 4Z'
   ];
   return '<span class="gateSilhouette" aria-hidden="true"><svg class="gateShadow" viewBox="0 0 170 90"><circle cx="85" cy="42" r="39" fill="#d59d52" opacity=".26"/><path d="'+scenes[n]+'" fill="#b4844933" stroke="currentColor" stroke-linejoin="round" stroke-width="2"/></svg>'+
     Avatar24.draw(s.pack.worn,s.race||0,Gear.items,true).replaceAll('silk24','gateSilk')+'</span>'
 }
 function revealRoute(n){
   if(document.documentElement.dataset.fx==='low'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const host=dlg.open?dlg:app;
   host.insertAdjacentHTML('beforeend',silhouette(n));
   const art=host.lastElementChild;
   art.classList.add('gateReveal');
   const fx=art.animate([{opacity:0,transform:'scale(.55)'},{opacity:1,offset:.38},{opacity:0,transform:'scale(1.18)'}],{duration:660,easing:'ease-out'});
   fx.onfinish=fx.oncancel=()=>art.remove()
 }
 function select(k,g){
   if(!Stage27.major()||Stage27.lock())return;
   const n=Number(k.slice(-1));
   if(k.startsWith('route')){
     const box=dlg.querySelector('.gatePreview');
     const why=['Tĩnh tu 3 năm để qua cửa. Cần hơn 3 năm thọ nguyên.','Qua cửa ngay. Cần sư môn bảo lãnh, nợ 100 linh thạch và phải trả trước lần nhờ sau.','Đấu ngay. Có thể mất tu vi và sinh lực.'][n];
     box.innerHTML=silhouette(n)+note(why)+act('confirm'+n,'Chốt · '+routes[n],n===0?!can(3):n===1&&(!sponsored()||g.debt));
     return
   }
   if(!k.startsWith('confirm'))return;
   if(n===2){go('fight27');return}
   if(n===1){
     if(!sponsored()||g.debt)return;
     g.debt=true
   }else{
     if(!can(3))return;
     for(let i=0;i<3;i++){
       if(!can(1)||Life.crossing()||Life.revivalDue()||s.workshop?.pawn?.due<=s.age){dlg.close();Desk.refresh();notify('Đã dừng để xử lý việc đến hạn.');return}
       Life.year('Tĩnh thất','Giữ vững căn cơ · '+(i+1)+'/3.');
       if(!alive()||Road.compulsory()){dlg.close();Desk.refresh();return}
     }
     if(Stage27.lock()){dlg.close();Desk.refresh();return}
   }
   Stage27.passGate(routes[n]+(n?' · Nợ 100 linh thạch.':' · Đã qua 3 năm.'))
 }
 function prepare(){
   const g=book(),relics=g.order?.length===3,guest=g.guest;
   if(relics){
     g.charged=[];g.order.forEach((n,i)=>g.charged[n]=s.age+i+1);g.order=[]
   }
   if(guest!=null){SkyPractice.share(guest);g.guest=null}
   return {relics:!!relics,shared:guest!=null,crack:armed()}
 }
 function cross(win,near,consent,storm){
   const g=book();
   const rescue=!win&&near&&consent&&!g.crack&&Stage27.major();
   if(rescue)g.crack=1;
   if(win||rescue){delete g.press;delete g.edge}
   if(win&&storm&&!g.flask)g.flask={carried:false};
   return rescue
 }
 function travel(){
   const g=s.gate;
   if(!g?.flask||g.flask.carried)return '';
   if(rand(4)===0){delete g.flask;return ' Bình tàn lôi đã vỡ.'}
   g.flask.carried=true;return ' Đã đến cửa đá. Dùng tàn lôi trong Đường tu.'
 }
 dlg.addEventListener('click',e=>{
   const b=e.target.closest('[data-gate]');
   if(!b||b.disabled||!dlg.contains(b))return;
   const k=b.dataset.gate;
   if(k==='book'||k.startsWith('route'))return handle(k);
   const level=s.level,trial=modal==='break27';
   if(!tradeOnce(()=>{handle(k);return true},'Chưa lưu được Đường tu. Đã giữ nguyên trạng thái trước khi chọn.')){
     dlg.close();render();
     if(trial)Stage27.show();else open();
     return
   }
   if(trial&&(s.level>level||s.thunder27))revealRoute(Number(k.slice(-1)))
 });
 document.addEventListener('click',e=>{
   if(!dlg.open&&e.target.closest('[data-gate="book"]'))open()
 });
 return {valid,endYear(){if(alive()&&s.gate?.stay&&s.age>=s.gate.stay)conclude(s.gate)},act,annual,preview,strike,guard,armed,prepare,cross,travel}
})();

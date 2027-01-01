'use strict';
const FateHall=(()=>{
 const names={
 "259": "Cắt bóng trăng",
 "260": "Qua sông với yêu vật",
 "261": "Khâu bản đồ rách",
 "262": "Tìm viên ngọc rỗng",
 "263": "Bếp lửa ba tầng",
 "264": "Đường mực trên quạt",
 "265": "Bầy cá nghe mõ",
 "266": "Vườn đá tĩnh tâm",
 "267": "Sáo gọi sương",
 "268": "Chợ đổi không tiền",
 "269": "Mười hai bậc thầy ẩn cư",
 "270": "Hai mươi bốn dị thú theo cặp",
 "271": "Tám bộ pháp khí khuyết",
 "272": "Mười sáu y án địa phương",
 "273": "Sáu chủ nhân Bí cảnh",
 "274": "Ba mươi tin chợ",
 "275": "Chín cuốn sách viết dở",
 "276": "Hai mươi lăm cuộc gặp trái nghề",
 "277": "Bốn mùa của năm thắng cảnh",
 "278": "Mười đoạn kết cho người ở lại",
 "279": "Đàn hạc đổi đường bay",
 "280": "Tro núi lửa",
 "281": "Con sông đổi dòng",
 "282": "Rừng thiếu thú săn",
 "283": "Thành phố dưới cát",
 "284": "Đường hành hương",
 "285": "Vết thương trên núi",
 "286": "Chuyến đò cuối mùa",
 "287": "Mưa gọi nấm đêm",
 "288": "Làng không còn trên bản đồ",
 "289": "Hai người cùng xin nhập môn",
 "290": "Hội đồng có quyền bác bỏ",
 "291": "Đệ tử giỏi hơn thầy",
 "292": "Hòa ước có điều khoản",
 "293": "Bảng truy nã hai mặt",
 "294": "Một ngày làm phàm nhân",
 "295": "Kẻ thù giữ lời",
 "296": "Môn phái không chưởng môn",
 "297": "Cùng phá một lời nguyền",
 "298": "Chiếc ghế trống trong tiệc",
 "299": "Kênh linh tuyền",
 "300": "Vùng bóng râm",
 "301": "Hai chiếc đồng hồ lệch nhịp",
 "302": "Đảo trôi ghé bến",
 "303": "Mùi nhà của linh thú",
 "304": "Dạy thú bằng bạn đồng hành",
 "305": "Tổ trên vách núi",
 "306": "Người giữ mùa đông",
 "307": "Phúc địa đón người lánh nạn",
 "308": "Đêm tắt linh đăng",
 "309": "Khách đặt hàng giấu nghề",
 "310": "Vết búa thành chữ ký",
 "311": "Gỡ từng lớp cổ vật",
 "312": "Cầm đồ chuộc lại",
 "313": "Lô hàng chia phần",
 "314": "Bản vẽ có dung sai",
 "315": "Đổi phế liệu lấy bí quyết",
 "316": "Giá của sự im lặng",
 "317": "Phường thợ chung lò",
 "318": "Định giá bằng công dụng",
 "319": "Hồi ký năm trang",
 "320": "Một vật qua ba đời",
 "321": "Ván cờ của người tiền nhiệm",
 "322": "Cái tên bị xóa",
 "323": "Đường đời song song",
 "324": "Hẹn gặp khi tóc bạc",
 "325": "Chợ bán ký ức",
 "326": "Người chép sử bất đồng",
 "327": "Đời trước làm quan, đời sau làm dân",
 "328": "Thử thách truyền tay"
};
 const chapters=['Thử trí','Khách đường xa','Sơn hà đổi mùa','Nhân duyên','Chuyện ba đời'];
 const starts=[259,269,279,289,319];
 function hero(){
   const paths=Free.active()?Free.jobs():wMode()?wJobs():professions;
   const order=wMode()?s.w.guild:s.order20;
   const sect=SonMon.active()?s.sonMon.name:order?.rank?Orders.schoolNames()[order.id]:'Sơn môn khách';
   return {name:s.name,age:s.age,job:s.campaign?paths[s.job]?.[0]:'Tán tu',level:s.level,sect,won:s.won,season:s.age%4,coin:s.coin}
 }
 const indexOf=id=>starts.findIndex(start=>id>=start&&id<start+10);
 const moduleFor=id=>[PuzzleHouse,WanderingLore,ValleySeasons,SectPacts,NextLife][indexOf(id)];
 const state=id=>s.chapters?.[id]||{};
 const busy=()=>s.battle||s.thunder27||s.outcome16||s.victory18||s.wander?.scene24||alive()&&Road.compulsory();
 let current=0,group=0,owner,returnFocus,offset=0,cache=new Map();
 function home(){
   const groups=chapters.map((t,i)=>'<button data-group="'+i+'" aria-pressed="'+(i===group)+'">'+t+'</button>').join('');
   const items=Array.from({length:10},(_,i)=>{
     const id=starts[group]+i;
     const solved=state(id).won||s.chapters?.['done'+id];
     return '<button data-chapter="'+id+'"><small>'+(solved?'✓ ':'')+String(i+1).padStart(2,'0')+'</small> '+esc(names[id])+'</button>'
   });
   return '<nav aria-label="Chương kỳ duyên">'+groups+'</nav><div class="fate-grid">'+items.join('')+'</div>'+
     '<footer><button data-duel-school="open">Vào võ đài</button><button data-atelier>Mở xưởng</button><button data-gate="book">Đường tu</button></footer>'
 }
 const clues=[
  ['Mặt nước chỉ giữ được phần trăng lọt qua bóng lá.','Từ bàn mới, xoay chắn thứ nhất rồi chắn thứ hai, mỗi chắn một lần.'],
  ['Chuông cần ở bên bầy đông khi thuyền đi xa.','Chở một con đi, về không. Chở con thứ hai cùng chuông, về không, đón con cuối.'],
  ['Theo đường nước trước khi nhìn màu núi.','Đếm vị trí từ trái qua phải, từ trên xuống dưới. Chọn lần lượt mảnh ở vị trí 4, 2, 5, 1, 3. Mảnh thứ ba ghép vào có bờ lũ rộng.'],
  ['Cân bằng cũng là một lời đáp.','Chia ba nhóm 3 viên. Cân hai nhóm, giữ nhóm nhẹ hoặc nhóm chưa cân nếu bằng. Lặp lại với ba viên.'],
  ['Than cháy lâu, đá giữ bớt sức nóng.','Đếm các cách xếp theo thứ tự hiển thị. Với trà nóng chọn 1, 2, 3, 1. Với canh lạnh chọn 3, 2, 1, 3.'],
  ['Nhìn nét mực đối diện nếp gấp.','Lần lượt chọn và in theo các nếp 1, 2, 5, 4.'],
  ['Cá bạc luôn bơi ngược dòng.','Từ bàn mới gõ phải 3 lần. Hai đàn cá vàng dừng trước đá, cá bạc bơi ngược vào ao.'],
  ['Hãy cúi nhìn từ từng cửa.','Đếm ô theo từng hàng từ trái sang phải. Đặt lần lượt vào ô 2, 1, 3, 5, 8, 9, 7. Mỗi hòn phải cao hơn các hòn trước nó mới thấy được.'],
  ['Khúc quanh cũng giữ gió.','Chọn ống 3 ở cửa đầu, ống 2 ở cửa giữa và ống 1 ở cửa cuối. Cả ba luồng gió đi hết 3 nhịp.'],
  ['Hỏi thăm người bán thuốc trước.','Đưa tre cho thợ đan, giỏ cho nhà đò, muối cho bà bếp rồi mang cháo tới y quán.']
 ];
 function scene(id){
   const x=state(id),copy=structuredClone(x);
   if(id===319)copy.open=memoPage;
   const body=moduleFor(id).view(id,copy,hero());
   const hint=clues[id-259];
   const intro=typeof x.result==='string'&&x.result?'<p class="fateRead" aria-live="polite">'+Reading.html(x.result)+'</p>':'';
   return intro+'<div class="fateBody">'+body+'</div>'+
     (hint?'<details><summary>Nghe gợi ý</summary>'+hint[0]+'</details><details><summary>Tiết lộ cách giải</summary>'+hint[1]+'</details>':'')
 }
 function threadArt(bound){
   const knot=bound==='knot';
   const path=knot?'M35 26 Q59 42 83 24 C100 7 111 35 92 35 C71 35 82 5 97 14 C115 25 83 45 72 36':'M35 26 Q64 48 111 29 T188 26 Q201 31 214 15';
   return '<div class="lifeThread '+(knot?'knot':'pass')+'" role="status"><svg viewBox="0 0 240 50" aria-hidden="true">'+
     '<path fill="#fffae7" stroke="#b79257" d="M8 6Q62 0 120 10Q178 0 232 6V43Q172 38 120 47Q68 38 8 43ZM120 10V47"/>'+
     '<path fill="#486855" d="M24 19H48Q45 31 36 31T24 19M31 31H41V34H31Z"/>'+
     '<path class="threadStroke" pathLength="1" fill="none" stroke="#a93c24" stroke-width="2.2" stroke-linecap="round" d="'+path+'"/></svg>'+esc(NextLife.shelf().thread)+'</div>'
 }
 function end(){
   const x=s.chapters;
   const bound=x?.bound;
   return (s.gate?.outro?'<p>'+esc(s.gate.outro)+'</p>':'')+
     (bound?threadArt(bound):
       '<section class="threadChoice" data-reading-frame><p>Khép trang đời này. Bỏ truyền thừa sẽ khép luôn chuyện chiếc bát.</p><button data-thread="1">Nối chỉ sang đời sau</button><button data-thread="0">Khép trang cũ</button></section>')
 }
 function paint(focus,scroll=0){
   modal='fateHall';
   const title=current?names[current]:'Kỳ duyên';
   dlg.innerHTML='<section class="fateHall"><header class="spread"><div><small>'+s.age+' tuổi · '+s.coin+' linh thạch</small><h2 tabindex="-1">'+esc(title)+'</h2></div>'+ib('close','close','Đóng')+'</header>'+
    (alive()&&current?'<button data-shelf>‹ '+chapters[group]+'</button>':'')+
    (current?scene(current):home())+(!alive()?end():'')+'</section>';
   if(!dlg.open)dlg.showModal();
   const heading=dlg.querySelector('.fateBody h3');
   if(heading?.textContent.trim()===title)heading.remove();
   const story=dlg.querySelector('.fateRead')||(current>=269&&current<299?dlg.querySelector('.fateBody p:not(:has(button,input,select))'):null);
   if(story){
     const key=current+story.textContent;
     if(!cache.has(key))cache.set(key,{start:performance.now(),done:false});
     const verses=[...story.querySelectorAll('.verse212')];
     for(const row of dlg.querySelectorAll('.fateBody p:has(button),.fateBody .sp-card,.fateBody .memoPages')){
       if(!row.contains(story)&&!row.closest('details'))row.dataset.readingFrame='choices'
     }
     const progress=cache.get(key);
     if(current===275&&focus?.[1]==='stroke:skip'&&state(current).bookGranted)progress.done=true;
     if(!progress.done&&current===275&&['write:self','stroke:next'].includes(focus?.[1])){
       dlg.querySelector('.inkPage:has(.inkChapter)')?.classList.add('freshInk')
     }
     if(current===324&&state(current).won&&focus)dlg.querySelector('.dusk')?.classList.add('atSunset');
     Reading.reveal(verses.length?verses:[story],progress,story)
   }
   const dest=focus&&[...dlg.querySelectorAll('button')].find(b=>!b.disabled&&b.getAttribute(focus[0])===focus[1]&&b.getClientRects().length);
   (dest||dlg.querySelector('h2')).focus({preventScroll:true});
   dlg.scrollTop=scroll
 }
 // Opening a page is navigation only. Keep it out of the journey save.
 let memoPage=null;
 function turnPage(page,rect,button,closing=false){
   if(!page||!button||!rect.width||!rect.height||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const folded={opacity:.16,transform:'translate('+(button.left-rect.left)+'px,'+(button.top-rect.top)+'px) scale('+(button.width/rect.width)+','+(button.height/rect.height)+') rotateY(-54deg)'};
   const open={opacity:1,transform:'none'};
   if(closing){
     page.classList.add('memoReturn');
     page.inert=true;
     Object.assign(page.style,{top:rect.top+'px',left:rect.left+'px',width:rect.width+'px',height:rect.height+'px'});
     dlg.append(page)
   }
   const motion=page.animate(closing?[open,folded]:[folded,open],{duration:closing?250:390,easing:'ease-out'});
   if(closing)motion.onfinish=motion.oncancel=()=>page.remove()
 }
 function closePage(fromHistory=false){
   if(memoPage===null)return;
   memoPage=null;
   if(!fromHistory&&history.state?.vkkMemo)history.back();
   if(owner!==s||modal!=='fateHall'||current!==319||!dlg.open)return;
   const page=dlg.querySelector('.inkDoor');
   const rect=page?.getBoundingClientRect();
   paint(['data-tale',returnFocus],offset);
   const target=dlg.querySelector('[data-tale="'+returnFocus+'"]');
   turnPage(page,rect,target?.getBoundingClientRect(),true)
 }
 window.addEventListener('popstate',()=>closePage(true));
 dlg.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&modal==='fateHall'&&memoPage!==null){
     event.preventDefault();closePage()
   }
 });
 dlg.addEventListener('cancel',event=>{
   if(memoPage!==null&&modal==='fateHall'){event.preventDefault();closePage()}
 });
 dlg.addEventListener('close',()=>{if(!dlg.open)closePage()});
 function open(id=0){
   if(mode!=='play'||!s||busy())return;
   closePage();owner=s;cache.clear();group=alive()?Math.max(0,indexOf(id)):4;
   current=alive()?id:319;paint()
 }
 const failure='Chưa thể lưu Kỳ duyên. Đã giữ lại trạng thái trước lựa chọn. Hãy kiểm tra dung lượng rồi thử lại.';
 function applyChoice(id,key){
   const x=structuredClone(state(id));
   if(id<269){
     const solved=x.won;
     moduleFor(id).act(id,x,key);
     if(solved||x.won)(s.chapters??={})['done'+id]=true
   }
   else {
     const bill=moduleFor(id).act(id,x,key,hero());
     if(bill===false)return false;
     if(bill&&typeof bill==='object'){
       const {coin=0,herb=0,ore=0,years=0}=bill;
       const changes={coin,herb,ore};
       if(!sane(years,101)||s.age+years>=Stats.life()||Object.entries(changes).some(([k,v])=>!Number.isSafeInteger(v)||(s[k]||0)+v<0)){
         notify('Chưa đủ vật tư, linh thạch hoặc thọ nguyên.');return false
       }
       if((ore||herb)&&!materialsFit(s,(s.ore||0)+ore,(s.herb||0)+herb)){
         notify('Kho không đủ chỗ nhận. Hãy dùng bớt quặng hoặc sen rồi thử lại.');return false
       }
       if(years&&s.workshop?.pawn?.due<s.age+years){
         notify('Hãy chuộc đồ, gia hạn hoặc để tiệm bán trước khi qua hạn.');return false
       }
       if(years>1){
         const plan=QuietYears.plan(years);
         if(plan.years<years||s.gate?.stay<s.age+years){
           notify(plan.stop||'Hãy xử lý việc ở bờ tiên trước khi chờ.');return false
         }
       }
       for(const [k,v] of Object.entries(changes))if(v)s[k]=(s[k]||0)+v;
       for(let j=0;j<years&&alive();j++)Life.year(names[id],'Thời gian ở lại vùng này.')
     }
   }
   (s.chapters??={})[id]=x;
   if(x.result&&id>=269&&id<=298&&!x.won)s.chapters.last=id;
   if(x.won&&typeof x.result==='string'&&id<319&&!s.chapters['done'+id]){
     s.chapters['done'+id]=true;log(names[id],x.result)
   }
   return true
 }
 function settle(id,key){
   const before=alive(),prior=s.age;
   if(!tradeOnce(()=>applyChoice(id,key),failure))return;
   if(before!==alive()||s.age!==prior||busy()){
     dlg.close();render();
     if(!alive()||busy())return
   }
   return true
 }
 dlg.addEventListener('click',e=>{
   if(modal!=='fateHall'||!dlg.open||owner!==s||busy())return;
   const b=e.target.closest('button');
   if(!b||b.disabled||b.dataset.do)return;
   const data=b.dataset;
   if(data.group!=null){group=+data.group;paint(['data-group',data.group]);return}
   if(data.chapter){current=+data.chapter;paint();return}
   if(data.shelf!=null){closePage();const id=current;current=0;paint(['data-chapter',String(id)]);return}
   if(data.atelier!=null){dlg.close();Workshop.open();return}
   if(data.thread!=null&&!alive()&&!s.chapters?.bound){
     if(!tradeOnce(()=>{NextLife.thread(data.thread==='1');return true},failure))return;
     b.closest('.threadChoice').outerHTML=threadArt(s.chapters.bound);
     const seal=dlg.querySelector('.lifeThread');
     seal.classList.add('justBound');seal.tabIndex=-1;seal.focus({preventScroll:true});seal.scrollIntoView({block:'nearest'});return
   }
   const key=data.puzzle??data.tale;
   if(key===undefined||!current||(!alive()&&current!==319))return;
   if(key.startsWith('peek:')){
     const box=dlg.querySelector('.sp-pronoun-box');
     if(!box)return;
     const show=b.getAttribute('aria-expanded')!=='true';
     for(const ref of dlg.querySelectorAll('.sp-pronoun'))ref.setAttribute('aria-expanded',String(show&&ref===b));
     box.hidden=!show;
     box.textContent=show?SectPacts.witness(current,state(current),key.slice(5),hero()):'';
     return
   }
   const top=dlg.scrollTop;
   if(current===319&&key==='back'){closePage();return}
   if(current===319&&/^page[0-4]$/.test(key)){
     returnFocus=key;offset=top;memoPage=Number(key.slice(4));
     history.pushState({vkkMemo:true},'');
     const button=b.getBoundingClientRect();
     paint(['data-tale','back']);
     const page=dlg.querySelector('.inkDoor');
     turnPage(page,page?.getBoundingClientRect(),button);
     return
   }
   if(!settle(current,key))return;
   
   paint([data.puzzle!=null?'data-puzzle':'data-tale',key],top)
 });
 return {open,title:id=>names[id]}
})();

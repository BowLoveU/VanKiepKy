'use strict';
// Keep the original story and journal text in saves. Only split it when displaying it.
const Reading=(()=>{
 function lines(text){
   const out=[];
   for(const line of String(text??'').split(/\r?\n/)){
     let part='',quote=false;
     const words=line.trim().split(/\s+/);
     for(let n=0;n<words.length;n++){
       const word=words[n],next=words[n+1]||'';
       if(!word)continue;
       if(part&&/^[“«]/.test(word)&&!quote&&!/[:,]$/.test(part)){out.push(part);part=''}
       part+=(part?' ':'')+word;
       for(const char of word){
         if('“«'.includes(char))quote=true;
         if('”»'.includes(char))quote=false
       }
       if(!quote&&/[.!?…][”»"’)\]]*$/.test(word)&&/^[\p{Lu}“«"—]/u.test(next)){
         out.push(part);part=''
       }
     }
     if(part)out.push(part)
   }
   return out
 }
 // Only complete instructions from the game. Keep ordinary dialogue and past events plain.
 const instructions=[
   /^Còn hai năm nữa cổng trời mở\.$/,
   /^Chỉ hạ được người canh, ngươi mới chạm tới nó\.$/,
   /^Trong \d+ năm, tới [^.!?]+ và chọn Mưu sinh → Giao hàng\.$/,
   /^(?:Đơn hàng tới|Khách đang chờ ở) [^.!?]+\.$/,
   /^Còn \d+ năm(?: tới hạn, riêng đi đường đã mất \d+ năm)?\.$/,
   /^Ngươi vào kho giao hàng trước đi(?=, cơm nước để ta lo\.$)/,
   /^(?:Mở Địa đồ để di chuyển|Chọn Giao hàng tại [^.!?]+|Mở địa đồ để đi tiếp tới [^.!?]+)\.$/,
   /^Giao tại mục Tông môn chậm nhất năm \d+ tuổi\.$/,
   /^Đến [^.!?]+ rồi mở Tông môn để giao thư\.$/,
   /^Hai người hẹn gặp lại lúc ngươi \d+ tuổi\.$/,
   /^Hai năm nữa cổng trời sẽ mở\.$/,
   /^Muốn sửa giao ước, ngươi phải bước qua người canh cổng đang chờ trước mặt\.$/,
   /^Mở Công pháp sở hữu để học\.$/,
   /^Rút lui để nhận vật tư\.$/,
   /^Ông bán giấy chờ ngươi viết dòng cuối khép lại kiếp này\.$/,
   /^Lựa chọn dưới đây sẽ khép lại kiếp này\.$/,
   /^(?:Thắng trận, kể cả Diễn võ|Du ngoạn giang hồ|Rèn sáu chỉ số, chọn bất kỳ|Chuyên tu công pháp) ×\d+$/,
   /^Hạn \d+ tuổi\.$/,
   /^Phong thư ghi đúng năm ngươi tròn 52 tuổi\.$/,
   /^Ngươi còn ba mươi sáu năm để tìm chúng\.$/,
   /^Chọn một (?:trong hai tâm pháp|tâm pháp đi theo ngươi đến hết kiếp)\.$/,
   /^Triều đen sẽ nhấn chìm quần đảo năm ngươi \d+ tuổi\.$/,
   /^Ngươi đã giữ \d+\/4 hải ấn\.$/,
   /^Ngươi có thể tìm bốn hải ấn trước lúc ấy(?= hoặc đợi xem bến cảng đổi thay\.$)/
 ];
 const accents=/(?<![\p{L}\p{N}])(?:(Hứa Lẫm|Hứa Cầm|Bà Miên|Tào Giản|Tào Mễ|A Chước|Lục Tằm|Hà Nếp|Sầm Cửu|Đào Chỉ|Bùi Sổ|Bùi Nhi|Kỷ Dư|Tạ Móc|Lực|Tịnh Hòe|Hạnh|Phan Sỏi|Phùng Nhạn)|(én cụt đuôi|kho hàng ven sông|vệt chữ hằn ngược|đèn dẫn hồn|doi tuyết|chín ngọn đèn tang trắng|lôi trì|thư không đủ lệ phí|đôi thoi vàng|trống ngọ|khúc Quy Nhạn|vết men nứt|tờ giấy gói đũa|vuông lụa còn dở|dải viền|hai chiếc hài|vỏ sò đỏ|viên gạch nền rỗng|xoay vạch ngang theo dòng|vạch ngang|Gian tây|chiếc bóng cầm quạt|ba tờ khế|mảnh giấy cha viết hộ|giỏ đá lát đường|viên đá cuối giỏ|dải khói hương|chuyến tàu chìm|mẩu đường cháy|Mộng Xuân|chỉ đỏ|chiếc lá))(?![\p{L}\p{N}])/gu;
 function passage(text){
   return esc(text).replace(accents,(word,name)=>name?'<strong class="actor42">'+word+'</strong>':'<em class="clue42">'+word+'</em>')
 }
 function encounter(body){
   return body.split(/\n\n/).map(part=>{
     const sentences=lines(part).map(sentence=>'<span class="sentence">'+passage(sentence)+'</span>');
     return '<span class="verse212">'+sentences.join(' ')+'</span>'
   }).join(' ')
 }
 function inline(text){
   // Journal entries can have rewards after a sentence, separated by a bullet.
   return String(text??'').split(/(\s*[•·]\s*|(?<=[.!?])\s+)/).map(part=>{
     for(const rule of instructions){
       const match=rule.exec(part);
       if(match)return '<strong class="instruction28">'+esc(match[0])+'</strong>'+esc(part.slice(match[0].length))
     }
     return esc(part)
   }).join('')
 }
 function html(text){
   return lines(text).map(x=>'<span class="verse212">'+inline(x)+'</span>').join(' ')
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const paceKey='vankiepky.readingPace';
 const speeds={normal:'Thường',fast:'Nhanh',instant:'Hiện ngay'};
 let pace='normal';
 try{
   const saved=localStorage.getItem(paceKey);
   if(Object.hasOwn(speeds,saved))pace=saved
 }catch{}
 const instantText=()=>pace==='instant'||reduced.matches;
 function settings(){
   return '<div class="readingOptions" role="group" aria-labelledby="readingTitle"><b id="readingTitle">Lời kể</b>'+
     Object.entries(speeds).map(([id,label])=>'<button type="button" data-do="readingPace:'+id+'" aria-pressed="'+(pace===id)+'">'+label+'</button>').join('')+
     '<small>Khi bật giảm chuyển động, lời kể hiện ngay.</small></div>'
 }
 function choose(action){
   if(!action.startsWith('readingPace:'))return false;
   const id=action.split(':')[1];
   if(!Object.hasOwn(speeds,id))return false;
   pace=id;
   for(const button of dlg.querySelectorAll('.readingOptions button'))button.setAttribute('aria-pressed',button.dataset.do===action);
   if(instantText())finishMotion();
   try{localStorage.setItem(paceKey,id)}catch{notify('Nhịp kể chỉ áp dụng trong phiên này.')}
   return true
 }
 const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('vi',{granularity:'grapheme'}):null;
 const stories=new WeakMap(),entries=new WeakMap(),results=new WeakMap();
 function state(cache,key){
   if(!cache.has(key))cache.set(key,{start:performance.now(),done:false});
   return cache.get(key)
 }
 /* VKK reading 36 */
 const pendingReads=new Set();
 const motion36=new Set();
 const feedback=document.createElement('style');
 feedback.textContent=[
   '[data-vkk36-wait],[data-vkk36-wait] *{visibility:hidden!important;transition:none!important}',
   '[data-reading-frame] button{transition-property:background-color,border-color,box-shadow,transform}',
   '.readingPending{opacity:0!important;pointer-events:none}',
   '@media(prefers-reduced-motion:no-preference){.totals21 details[open]>div{animation:receiptLine .25s ease-out both}}',
   '@keyframes receiptLine{from{opacity:0;clip-path:inset(0 100% 0 0)}to{opacity:1;clip-path:inset(0)}}',
   '[data-vkk36-choice]{transition:scale .12s ease,box-shadow .18s ease,background-color .18s ease,border-color .18s ease}',
   '[data-vkk36-choice]:focus-visible{outline:2px solid #773510;outline-offset:2px}',
   '@media (hover:hover) and (pointer:fine){button[data-vkk36-choice]:enabled:hover{transform:none!important;box-shadow:inset 3px 0 #e1ae5b,inset 0 0 0 1px #e1ae5b55}}',
   '[data-vkk36-choice]:enabled:active{scale:.988}',
   '@media (prefers-reduced-motion:reduce){[data-vkk36-choice]{transition:none!important;translate:none!important;scale:none!important}}'
 ].join('\n');
 document.head.append(feedback);
 function choicesFor(anchor){
   if(anchor.closest('[data-reading-log]'))return [];
   const box=anchor.closest('.routeRumor,.receipt21,.wandering,.day25,.paper,.narrative25,.deskBody,dialog')||anchor.parentElement;
   if(!box)return [];
   return [...box.querySelectorAll('button,[data-reading-frame]')].filter(el=>
     !!(anchor.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)
     && !el.parentElement.closest('[data-reading-frame]')
     && !anchor.contains(el) && !el.closest('details,.notes21,.totals21,.dock,.hud,.dayHead25')
     && el.getClientRects().length
   );
 }
 function motion(el,frames,delay=0,duration=220){
   if(instantText()||!el.animate)return;
   const a=el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.74,.26,1)',fill:'backwards'});
   motion36.add(a);
   a.onfinish=a.oncancel=()=>motion36.delete(a)
 }
 function enterFrame(el,delay=0,opacity=1){
   motion(el,[{opacity:0,translate:'0 9px',visibility:'hidden'},
     {opacity,translate:'0 0',visibility:'visible'}],delay,290)
 }
 function animateChoices(anchor,instant=false){
   choicesFor(anchor).forEach((el,i)=>{
     if(el.hasAttribute('data-reading-frame')){
       if(!instant)enterFrame(el,i*75);
       return
     }
     el.setAttribute('data-vkk36-choice','');
     if(instant||instantText())return;
     const delay=i*75;
     enterFrame(el,delay,getComputedStyle(el).opacity);
     for(const label of el.querySelectorAll(':scope > span:not(.number,.tileIcon),:scope > b,:scope > small,:scope > em')){
       motion(label,[{opacity:0,translate:'-4px 0'},{opacity:getComputedStyle(label).opacity,translate:'0 0'}],delay+35,205)
     }
   })
 }
 function completeText(event){
   if(!pendingReads.size||event.defaultPrevented)return;
   if(event.type==='keydown'){
     if(event.repeat||event.altKey||event.ctrlKey||event.metaKey||!['Enter',' '].includes(event.key))return;
   }else if(event.button!==0)return;
   const target=event.target;
   if(target instanceof Element && target.closest('input,textarea,select,[contenteditable=true]'))return;
   if(window.getSelection()?.toString().trim())return;
   const modal=document.querySelector('#firstWelcome[open]')||document.querySelector('dialog[open]');
   const active=[...pendingReads].filter(r=>r.anchor.isConnected && r.anchor.getClientRects().length &&
     (!modal||modal.contains(r.anchor)));
   if(!active.length)return;
   event.preventDefault();
   event.stopImmediatePropagation();
   for(const r of active)r.finish(true);
 }
 window.addEventListener('click',completeText,true);
 window.addEventListener('keydown',completeText,true);
 reduced.addEventListener?.('change',()=>{if(reduced.matches)finishMotion()});
 function finishMotion(){
   for(const a of motion36)a.cancel();
   for(const r of [...pendingReads])r.finish(true);
 }
 function reveal(paragraphs,progress,anchor){
   if(!paragraphs.length)return;
   // Redrawing replaces the buttons even when the story is already complete.
   if(progress.done||instantText()){progress.done=true;animateChoices(anchor,true);return}
   let length=0;
   const runs=[],frames=new Map();
   for(const paragraph of paragraphs){
     if(length)length+=5;
     // Reserve space. The first letter of a frame sets its entrance time.
     const group=paragraph.closest('.totals21,.notes21');
     const frame=paragraph.closest('.totals21 details,.notes21,.sectionHead,.dayHead25,.folioMeta23,.prompt23,.foe24,.perk25,.tip')||paragraph;
     for(const el of [group,frame]){
       if(el&&!frames.has(el))frames.set(el,length)
     }
     // An introductory notice enters as one readable frame before the story.
     if(paragraph.hasAttribute('data-reading-intro')){length+=32;continue}
     const walker=document.createTreeWalker(paragraph,NodeFilter.SHOW_TEXT);
     while(walker.nextNode()){
       const node=walker.currentNode,original=node.data;
       if(!original.trim()||node.parentElement.closest('svg,button,[aria-hidden="true"]'))continue;
       const chars=segmenter?Array.from(segmenter.segment(original),x=>x.segment):Array.from(original);
       runs.push({node,original,chars,offset:length});length+=chars.length
     }
   }
   const step=Math.min(15,3400/Math.max(1,length))/(pace==='fast'?2:1);
   if(!length||performance.now()-progress.start>=step*length){progress.done=true;animateChoices(anchor,true);return}
   for(const run of runs){
     const shade=run.shade=document.createElement('span');
     shade.className='readingPending';shade.textContent=run.original;
     run.node.data='';run.node.after(shade);run.shown=0
   }
   for(const el of frames.keys())el.setAttribute('data-vkk36-wait','');
   function showFrames(count,animate){
     for(const [el,offset] of frames){
       if(count<=offset)break;
       frames.delete(el);
       el.removeAttribute('data-vkk36-wait');
       if(animate&&!el.matches('.totals21,.verse212,.sentence')){
         motion(el,[{opacity:0,translate:'0 6px'},{opacity:getComputedStyle(el).opacity,translate:'0 0'}])
       }
     }
   }
   const waiting=choicesFor(anchor);
   for(const el of waiting)el.setAttribute('data-vkk36-wait','');
   function release(){showFrames(Infinity,false);for(const el of waiting)el.removeAttribute('data-vkk36-wait')}
   let finished=false;
   const entry={anchor,finish};
   pendingReads.add(entry);
   function finish(instant=false){
     if(finished)return;
     finished=true;
     pendingReads.delete(entry);
     release();
     progress.done=true;
     for(const run of runs){run.node.data=run.original;run.shade.remove()}
     if(anchor.isConnected)animateChoices(anchor,instant);
   }
   function frame(now){
     if(finished)return;
     if(!anchor.isConnected){pendingReads.delete(entry);release();return;}
     const count=1+Math.floor((now-progress.start)/step);
     if(progress.done||count>=length||reduced.matches){finish();return}
     showFrames(count,true);
     for(const run of runs){
       const shown=Math.min(run.chars.length,Math.max(0,count-run.offset));
       if(shown===run.shown)continue;
       run.node.data=run.chars.slice(0,shown).join('');
       run.shade.textContent=run.original.slice(run.node.data.length);
       run.shown=shown
     }
     requestAnimationFrame(frame)
   }
   frame(performance.now())
 }
 function verses(node){
   const paragraphs=[...node.querySelectorAll(':scope > .verse212:not(:has(.sentence)),:scope > .verse212 > .sentence')];
   return paragraphs.length?paragraphs:[node]
 }
 // Both links stay in the paper scroller. Neither invokes a game action.
 function chapterLinks(node){
   const paper=node.closest('.paper.folio23');
   if(!paper)return;
   const scroller=getComputedStyle(paper).overflowY==='visible'?paper.closest('.deskBody'):paper;
   if(!scroller)return;
   const box=node.parentElement;
   const head=box.querySelector(':scope > .folioMeta23');
   const prompt=box.querySelector(':scope > .prompt23');
   const list=box.querySelector(':scope > .decisionList');
   if(!head||!prompt||!list||head.querySelector('.readJump'))return;
   const count=list.querySelectorAll('button.decision').length;
   if(!count||list.getBoundingClientRect().top<scroller.getBoundingClientRect().top+scroller.clientHeight*.65)return;
   function link(from,to,text){
     const button=document.createElement('button');
     button.type='button';button.className='readJump';button.textContent=text;
     button.addEventListener('click',()=>{
       to.tabIndex=-1;to.focus({preventScroll:true});
       to.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
     });
     from.append(button)
   }
   link(head,prompt,'Xem '+count+' lựa chọn ↓');
   link(prompt,head,'Đọc lại ↑')
 }
 function rewind(node){
   const lines=verses(node);
   if(lines.length<2||node.querySelector('.verseBack'))return;
   const prev=document.createElement('button');
   prev.className='verseBack';prev.type='button';prev.textContent='↶ Câu trước';
   let current=lines.length-1;
   const jump=index=>{
     current=Math.max(0,Math.min(lines.length-1,index));
     lines.forEach((line,i)=>line.classList.toggle('reviewedVerse',i===current));
     const focus=lines[current];focus.tabIndex=-1;focus.focus({preventScroll:true});
     focus.scrollIntoView({block:'nearest',behavior:'instant'});
   };
   prev.addEventListener('click',()=>jump(current-1));
   node.addEventListener('keydown',e=>{
     if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
     e.preventDefault();jump(current+(e.key==='ArrowLeft'?-1:1))
   });
   lines.forEach((line,i)=>{
     if(line===line.parentElement.firstElementChild||line.parentElement===node)line.classList.add('verseSign');
     line.addEventListener('click',()=>{current=i})
   });
   node.append(prev)
 }
 function story(root){
   const node=root.querySelector('.storyCopy,.finale,.day25>.copy,.wandering>.copy,.d-oath .copy,.fateStory33,.narrative25>p');
   const panel=root.querySelector('.day25 > [data-reading-frame]');
   if(!node&&!panel)return;
   if(!stories.has(s))stories.set(s,new Map());
   const cache=stories.get(s),key=Desk.currentTab()+'\n'+(node?.textContent||'');
   if(cache.size>=64&&!cache.has(key))cache.delete(cache.keys().next().value);
   // A new local event can arrive after this location's introduction was read.
   if(panel){
     const frameKey='event:'+panel.dataset.readingFrame;
     if(!cache.has(frameKey)&&(!node||cache.get(key)?.done))enterFrame(panel);
     cache.set(frameKey,{done:true})
   }
   if(!node)return;
   chapterLinks(node);
   rewind(node);
   const sequence=[];
   for(const el of node.parentElement.children){
     if(el===node)sequence.push(...verses(node));
     else if(el.matches('[data-reading-intro],.d-oath .dedication,.folioMeta23,.sectionHead,.foe24,.prompt23,.perk25,.tip,.guide09,.storyNext09'))sequence.push(el);
     else if(el.matches('.dayHead25'))sequence.push(el.firstElementChild);
     else if(el.matches('h2,h3')&&el.nextElementSibling===node)sequence.push(el)
   }
   reveal(sequence,state(cache,key),node)
 }
 function journal(root){
   const node=root.querySelector('[data-reading-log]');
   if(node&&s.log[0])reveal(verses(node),state(entries,s.log[0]),node)
 }
 function result(panel,entry){
   const paragraphs=[...panel.querySelectorAll(':scope > small,:scope > h2,:scope > p,.totals21 summary,.notes21 > b,.notes21 > span')];
   if(paragraphs.length){
     const last=paragraphs[paragraphs.length-1];
     reveal(paragraphs,state(results,entry),last.closest('.notes21,.totals21')||last)
   }
 }
 function finishIn(root){
   for(const entry of [...pendingReads])if(root.contains(entry.anchor))entry.finish(true)
 }
 return {settings,choose,finishIn,lines,html,inline,encounter,passage,story,journal,result,reveal,deferResult:entry=>results.delete(entry)}
})();

// No read flags or timers. A marker goes away as soon as the action is unavailable.
const Notices=(()=>{
 const realmReady=()=>!Stage27.lock();
 function collect(){
   const notes={};
   const add=(key,text)=>{(notes[key]??=[]).push(text)};
   if(!alive()||s.battle||s.victory18||s.outcome16)return notes;
   if(Road.compulsory()){
     add('roam',s.event!==null?'Kỳ ngộ đang chờ quyết định':'Chọn tâm pháp sau đột phá');
     return notes
   }
   const actions=Opportunities.list();
   if(actions.has('spirit26'))add('roam',actions.get('spirit26'));
   if(Haven.active()&&(Haven.rising()&&actions.has('level')||[...actions.keys()].some(id=>id.startsWith('hvPage:'))))add('haven','Có thể nâng cấp hoặc vận hành Phúc địa');
   if(ImmortalRoad.ready())add('hero','Tiên lộ · Có thể lên '+ImmortalRoad.next());
   if(Stage27.pointsLeft())add('hero','Còn '+Stage27.pointsLeft()+' điểm tự do');
   if(actions.has('tab-hero'))add('hero',actions.get('tab-hero'));
   if(Kin37.unread())add('roam','Có thư của huynh trưởng');
   if(Life.pending())add('roam','Đã đến hẹn với Lạc Ninh · Thư dưới gốc mai');
   if(Life.upcoming())add('roam','Có chuyện năm nay');
   if(s.wander?.open)add('roam','Đại cơ duyên · Du ngoạn giang hồ');
   if(s.origin===48&&s.dao.sys.busy&&s.dao.sys.due-s.age<=1)add('roam','Ủy thác Hệ thống sắp đến hạn');
   const local=Atlas.localEvent();
   if(local)add('roam',local.title+' · '+Road.at());
   if(s.roadTarget!=null&&s.roadTarget!==Road.here())add('roam','Tiếp tục đến '+Road.all()[s.roadTarget]);
   if(Orders.target()===Road.here())add('guild','Đã đến nơi giao thư');
   if(Haven.notice())add('haven',Haven.notice());
   const meeting=Fate.notice()||Fate.otherNotice();
   if(meeting)add('heart',meeting);
   if(Cloister.notice())add('guild',Cloister.notice());
   if(Orders.promotion())add('guild','Đã có thể thi lên chức');
   if(wMode()&&s.w.cargo?.to===s.land&&s.w.cargo.left>0)add('work','Đã đến nơi giao hàng');
   if(actions.has('tab-manual'))add('manual',actions.get('tab-manual'));
   if(actions.has('tab-bag'))add('bag',actions.get('tab-bag'));
   if(!s.wander?.scene24&&!Stage27.last()&&s.xp>=Stage27.need()){
     if(realmReady())add('roam','Tu hành · Có thể đột phá cảnh giới');
     else if(Stage27.block()&&Dao.owned().length)add('manual',s.dao.main<0?'Chọn công pháp tu chính':'Cần nâng phẩm công pháp');
     else if(Haven.lock())add('haven',Haven.lock());
     else if(!Stage27.block())add('hero','Đủ tu vi · Cần hồi sinh lực');
     else add('hero','Đủ tu vi · Cần tìm bí kíp')
   }
   return notes
 }
 return {collect,realmReady}
})();

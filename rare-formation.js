'use strict';
const RareFormation=(()=>{
 let group,index;
 const groups=['main','backup'];
 const title=key=>key<=6?Arts26.detail(key,s.path):RareArts.arts[key-7];
 function mark(key){
   if(key<=6)return TechniqueArt.art(key,s.path);
   const shape=TechniqueArt.effect(title(key).effect);
   return TechniqueArt.tile(shape[0],TechniqueArt.paint(shape))
 }
 function firstFree(){
   const keys=FormationStudy.deck()[group],free=keys.indexOf(null);
   return free>=0?free:keys.length<(group==='main'?6:2)?keys.length:0
 }
 function slots(deck,id,n){
   const list=deck[id],active=group===id,label=id==='main'?'Chính':'Phụ';
   const items=Array.from({length:n},(_,i)=>{
     const key=list[i],name=key?title(key).name:label+' '+(i+1);
     const hint=label+' '+(i+1)+' · '+(key?name:'Trống')+(id==='backup'&&key?' · '+RareCatalog.support(key).text:'');
     return '<button'+(FormationStudy.different(id,i)?' class="studyDiff"':'')+' data-do="rareSlot:'+(i+(id==='main'?0:6))+'" data-slot="'+i+'" aria-pressed="'+(active&&index===i)+'" aria-label="'+hint+'" title="'+hint+'">'+
      '<span class="formationSeal">'+(key?mark(key):'+')+'</span><span>'+name+'</span>'+
      (key?'<small>'+(id==='main'?RareCatalog.timing(title(key)):'Trợ lực '+(i+1))+'</small>':'')+'</button>'
   });
   return '<div class="rareSlots '+id+'" role="group" aria-label="'+label+'" data-active="'+active+'">'+items.join('')+'</div>'
 }
 function slotLabel(deck,key){
   if(group!=='backup')return '';
   const main=deck.main.indexOf(key),backup=deck.backup.indexOf(key);
   if(backup>=0)return '<span class="formationLocation">Đang ở ô Phụ '+(backup+1)+'</span>';
   if(main<0)return '';
   return '<span class="formationLocation">Đang xuất trận ở ô Chính '+(main+1)+'</span>'+
     '<span class="formationWarning">Chuyển sang Phụ <span>'+(index+1)+'</span> sẽ để trống ô Chính '+(main+1)+'.</span>'
 }
 function choice(key,deck,reading){
   const a=title(key),position=deck[group].indexOf(key),inGroup=position!==-1;
   const other=deck[group==='main'?'backup':'main'].includes(key);
   const action=inGroup?(position===index?'Gỡ':'Đổi chỗ'):other?'Chuyển':deck[group][index]?'Thay':'Chọn';
   const why=FormationStudy.reason(key,group==='backup');
   const outside=FormationStudy.filtered()&&!why;
   if(outside&&!reading)return '';
   const note=group==='backup'?RareCatalog.support(key).text:key<=6?a.text:RareArts.describe(key-7,RareArts.rank(key-7));
   const tag=group==='main'?RareCatalog.timing(a):key<=6?'Cảnh giới':'Tầng '+RareArts.rank(key-7);
   return '<button class="formationCard" data-do="rarePick:'+key+'" data-art="'+key+'" aria-pressed="'+inGroup+'">'+
     '<span class="formationSeal">'+mark(key)+'</span><span class="formationInfo"><strong>'+a.name+'</strong><small>'+tag+(outside?' · Ngoài bộ lọc':'')+'</small></span>'+
     '<span class="formationPick">'+action+'</span>'+slotLabel(deck,key)+
     '<span class="formationText">'+(why?(note.includes(why)?note.replace(why,'<u>'+why+'</u>'):note+' <u>'+why+'</u>'):note)+'</span></button>'
 }
 function draw(focus,reset=false){
   const deck=FormationStudy.deck(),key=deck[group][index],main=group==='main';
   const tab=(name,id,i)=>'<button data-do="rareTab:'+i+'" id="formationTab'+i+'" role="tab" aria-controls="formationPanel" tabindex="'+(group===id?0:-1)+'" aria-selected="'+(group===id)+'">'+name+' '+ArtDeck.count(deck[id])+'/'+(i?2:6)+'</button>';
   const reading=key&&focus?.startsWith('rareSlot:');
   const learned=RareLibrary.learned().filter(n=>n<=6||RareArts.combat(n-7));
   const cards=reading?[key,...learned.filter(n=>n!==key)]:learned;
   const current=key?title(key).name+(main?'':' · '+RareCatalog.support(key).text):'Trống';
   const old=dlg.querySelector('.rareOptions'),top=reset||reading?0:old?.scrollTop||0;
   dlg.innerHTML='<section class="rareSetup"><header class="spread modalHead"><h2 id="rareSetupTitle">Trận đồ Thần thông</h2>'+ib('close','close','Đóng thiết lập')+'</header>'+
     '<div class="formationTabs" role="tablist" aria-label="Chỉnh đội hình">'+tab('Chính','main',0)+tab('Phụ','backup',1)+'</div>'+
     FormationStudy.tools()+FormationStudy.compare(d=>'<div class="formationBoard">'+slots(d,'backup',2)+slots(d,'main',6)+'</div>')+
     '<div class="formationTarget"><span role="status"><b>'+(main?'Chính':'Phụ')+' '+(index+1)+'</b> · '+current+'</span>'+
     (key?btn('rareRemove','Gỡ','','',false,'Gỡ '+title(key).name):'')+'</div>'+
     (main?'':FormationStudy.conflict(deck.backup))+'<p class="formationHelp">'+(main?'Kéo biểu tượng vào ô chính hoặc chọn ô rồi chạm thẻ.':'Kéo vào ô phụ hoặc chạm thẻ. Cùng loại chỉ lấy mức cao nhất đủ điều kiện.')+'</p>'+
     '<div id="formationPanel" role="tabpanel" aria-labelledby="formationTab'+(main?0:1)+'" class="rareOptions">'+(cards.map(n=>choice(n,deck,reading&&n===key)).join('')||'<p>Không có chiêu phù hợp. Hãy đổi bộ lọc.</p>')+'</div></section>';
   const options=dlg.querySelector('.rareOptions');
   options.scrollTop=top;
   options.onpointerdown=beginDrag;
   dlg.querySelector('.studyFilter').onchange=e=>{
     FormationStudy.setFilter(+e.target.value);draw(null,true);dlg.querySelector('.studyFilter').focus()
   };
   dlg.querySelector('.formationTabs').onkeydown=switchTab;
   if(!dlg.open)dlg.showModal();
   for(const slot of dlg.querySelectorAll('.studySide[data-chosen=false] [data-do]')){
     slot.disabled=true;slot.removeAttribute('data-do')
   }
   const next=focus&&dlg.querySelector('[data-do="'+focus+'"]');
   (next||dlg.querySelector('[aria-selected=true]')).focus({preventScroll:true});
   if(reading)options.firstElementChild?.scrollIntoView({block:'nearest'});
   if(next?.matches('.formationCard'))next.scrollIntoView({block:'nearest'})
 }
 function switchTab(e){
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
   e.preventDefault();
   go('rareTab:'+(e.key==='Home'?0:e.key==='End'?1:group==='main'?1:0))
 }
 function open(){
   FormationStudy.reset();group='main';index=firstFree();modal='rareSetup';
   dlg.setAttribute('aria-labelledby','rareSetupTitle');
   dlg.addEventListener('close',()=>{
     if(dlg.open)return;
     dlg.removeAttribute('aria-labelledby');
     app.querySelector('[data-do="rareSetup"]')?.focus({preventScroll:true})
   },{once:true});
   draw(null,true)
 }
 function command(id,i){
   let focus=id+':'+i;
   if(id==='studyOpen'){FormationStudy.start();focus='studySide:1'}
   else if(id==='studySide'){FormationStudy.select(i)}
   else if(id==='studyApply'||id==='studyClose'){
     if(id==='studyApply'&&!FormationStudy.apply())return;
     if(id==='studyClose')FormationStudy.reset();
     focus='studyOpen'
   }
   else if(id==='rareTab'&&sane(i,2)){
     group=groups[i];index=firstFree()
   }else if(id==='rareSlot'&&sane(i,8)){
     group=i<6?'main':'backup';index=i%6
   }else if(id==='rarePick'||id==='rareRemove'){
     const keys=FormationStudy.deck()[group];
     if(id==='rareRemove'){
       i=keys[index];focus='rareSlot:'+(index+(group==='main'?0:6))
     }
     const removed=keys[index]===i;
     FormationStudy.place(i,group,index);
     if(!removed&&ArtDeck.count(FormationStudy.deck()[group])<(group==='main'?6:2))index=firstFree()
   }else return;
   draw(focus,id==='rareTab')
 }
 function beginDrag(e){
   const card=e.target.closest('[data-art]');
   if(!card||!e.isPrimary||e.button!==0||e.pointerType==='touch'&&!e.target.closest('.formationSeal'))return;
   const area=e.currentTarget,destination=card.querySelector('.formationWarning span');
   let ghost,target;
   card.setPointerCapture(e.pointerId);
   card.onpointermove=event=>{
     if(!ghost){
       if(Math.hypot(event.clientX-e.clientX,event.clientY-e.clientY)<6)return;
       ghost=card.querySelector('.formationSeal').cloneNode(true);
       ghost.classList.add('formationGhost');ghost.setAttribute('aria-hidden','true');
       dlg.append(ghost);card.classList.add('moving')
     }
     ghost.style.transform='translate('+event.clientX+'px,'+event.clientY+'px)';
     target?.classList.remove('drop');
     target=document.elementFromPoint(event.clientX,event.clientY)?.closest('.rareSlots[data-active=true] button');
     if(target?.disabled)target=null;
     target?.classList.add('drop');
     if(destination)destination.textContent=String(Number(target?.dataset.slot??index)+1)
   };
   function finish(event){
     card.onpointerup=card.onpointercancel=card.onlostpointercapture=card.onpointermove=null;
     if(!ghost)return;
     ghost.remove();card.classList.remove('moving');target?.classList.remove('drop');
     if(destination)destination.textContent=String(index+1);
     if(event.type!=='pointerup')return;
     // Pointer capture sends a click to the card even after an invalid drop.
     const suppress=event=>event.stopPropagation();
     area.addEventListener('click',suppress,{once:true,capture:true});
     setTimeout(()=>area.removeEventListener('click',suppress,true),0);
     if(!target||!area.isConnected||!dlg.open||modal!=='rareSetup'||!RareArts.available()||!RareLibrary.active())return;
     index=Number(target.dataset.slot);
     const key=Number(card.dataset.art);
     if(FormationStudy.deck()[group][index]!==key)command('rarePick',key)
   }
   card.onpointerup=card.onpointercancel=card.onlostpointercapture=finish
 }
 return {open,command}
})();

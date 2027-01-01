'use strict';
const SecretDeck=(()=>{
 const limit=6;
 // A title can be learned with several pairs. Carry it once at the highest earned tier.
 function records(dao){
   const map=new Map();
   function register(id,v){
     if(v.done&&(!map.has(id)||(map.get(id).tier||0)<(v.tier||0)))map.set(id,v)
   }
   for(const [pair,v] of Object.entries(dao.secrets||{})){
     if(!v.done)continue;
     const [a,b]=pair.split(':').map(Number);
     register(5*Dao.elementId(a)+Dao.elementId(b),v);
     if(v.chain!==undefined&&!v.forms?.[v.chain+25])register(v.chain+25,v);
     for(const [id,form] of Object.entries(v.forms||{}))register(Number(id),form)
   }
   return map
 }
 function carried(){
   if(s.dao.secretLoad)return s.dao.secretLoad;
   return SecretArts.known()?[SecretArts.equipped()]:[]
 }
 const tier=key=>records(s.dao).get(key)?.tier||0;
 function valid(r){
   const load=r.dao?.secretLoad,b=r.battle;
   if(load!==undefined){
     if(!Array.isArray(load)||load.length>limit||new Set(load).size!==load.length)return false;
     const learned=records(r.dao);
     if(!load.every(k=>learned.has(k)))return false
   }
   if(!b)return true;
   if(b.secretHold!==undefined&&typeof b.secretHold!=='boolean')return false;
   if(b.secretChoice!==undefined&&(!b.secretNext||!records(r.dao).has(b.secretChoice)||load&&!load.includes(b.secretChoice)))return false;
   if(b.secretTimers!==undefined){
     if(!load||!b.secretTimers||Array.isArray(b.secretTimers)||typeof b.secretTimers!=='object')return false;
     if(!Object.entries(b.secretTimers).every(([key,n])=>String(+key)===key&&load.includes(+key)&&sane(n,b.turn+9)))return false
   }
   return true
 }
 function bag(){
   const list=carried(),all=records(s.dao);
   const slots=Array.from({length:limit},(_,i)=>{
     const k=list[i];
     return k===undefined?'<li class="vacant">'+(i+1)+' · Ô trống</li>':
       '<li><button data-do="secretBag:'+k+'"><span>'+(i+1)+' · Cấp '+(1+(all.get(k)?.tier||0))+'</span>'+SecretArts.title(k)+'</button></li>'
   }).join('');
   return '<section class="secretLoad"><header><div><h2>Bí Pháp</h2><small>Đã lĩnh ngộ · '+all.size+'</small></div>'+
     btn('secretBag','Trang bị ra trận · '+list.length+'/'+limit,'atk','primary',!all.size)+'</header>'+
     '<ol aria-label="Sáu ô Bí Pháp ra trận">'+slots+'</ol>'+
     (!all.size?'<p>Lĩnh ngộ chiêu đầu tiên để trang bị.</p>':'')+'</section>'
 }
 let draft=null,selected=-1;
 const roles={breakMirror:'Phá kính',ward:'Tạo khiên',guard:'Giảm đòn',heal:'Hồi máu',qi:'Tụ khí',poison:'Gieo độc',burn:'Gây cháy'};
 const effects=art=>Object.keys(roles).filter(k=>art[k]||art.extra?.[k]);
 const filters=Object.entries(roles).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('');
 const editing=()=>draft||carried();
 function tactics(list){
   const start=list.map(key=>SecretArts.form(key).wait||0);
   const line=Array.from({length:6},(_,turn)=>{
     const i=start.findIndex(v=>v<=turn);
     if(i>=0)start[i]=turn+(SecretArts.form(list[i]).delay||4);
     const name=i<0?'Chờ':SecretArts.title(list[i]);
     return '<span title="'+name+'"><small>Lượt '+(turn+1)+'</small><b>'+(i<0?'—':'Ô '+(i+1))+'</b></span>'
   }).join('');
   return '<div class="secretPlan"><div class="planActions">'+(draft?
     btn('secretCommit','Dùng bộ B','','primary')+btn('secretCancel','Trở về A'):
     btn('secretDraft','Thử bộ B'))+'<span>'+(draft?'Đang thử B · Đóng để hủy':'Bộ ra trận · Tự lưu')+'</span></div>'+
     (draft?'<small>Bộ A · '+(carried().map(SecretArts.title).join(' · ')||'Trống')+'</small>':'')+
     '<div class="planTurns">'+line+'</div><small>Dự kiến nếu dùng ô sẵn sàng đầu tiên mỗi lượt. Tự đấu còn xét tình thế.</small></div>'
 }
 function place(list,focus){
   if(draft)draft=list;
   else{
     if(!tradeOnce(()=>{s.dao.secretLoad=list;return true},'Chưa lưu được bộ Bí Pháp.'))return;
     render()
   }
   selected=-1;manage(focus,true)
 }
 function preview(){
   const card=dlg.querySelector('.secretPreview'),key=editing()[selected];
   card.hidden=key===undefined;
   if(card.hidden){card.replaceChildren();return}
   const art=SecretArts.form(key),level=tier(key);
   card.innerHTML='<b>Ô '+(selected+1)+' · '+SecretArts.title(key)+'</b>'+
     '<small>Cấp '+(1+level)+' · Mở lượt '+((art.wait||0)+1)+' · Hồi '+(art.delay||4)+' lượt</small>'+
     '<span>'+SecretArts.describe(key,level)+'</span>'
 }
 const targetLabel=i=>'Ô '+(i+1)+(i===selected?' · Đang chọn':' · Xem và chọn');
 const selectionHint=()=>selected<0?'Chọn ô để xem tác dụng, đổi chỗ hoặc thay chiêu.':'Đã chọn ô '+(selected+1)+' · Chạm lại để bỏ chọn.';
 const moveLabel=i=>selected<0||i===selected?'Cất đi':'Đổi chỗ';
 function manage(focus,updated=false){
   if(!updated){draft=null;selected=carried().indexOf(focus)}
   const list=editing(),all=records(s.dao),full=list.length>=limit;
   const tile=key=>{
     const slot=list.indexOf(key),on=slot>=0,state=on?moveLabel(slot):full?'Chọn ô để đổi':'Mang theo';
     const tier=all.get(key)?.tier||0,chain=SecretArts.form(key),tags=effects(chain);
     const role=tags.map(k=>roles[k]).join(' · ')||'Công phá';
     const name=SecretArts.title(key),info='<b>'+name+'</b><small>Cấp '+(1+tier)+' · Mở lượt '+((chain.wait||0)+1);
     const entry='<div class="secretEntry" data-effects="'+tags.join(' ')+'" draggable="true" data-key="'+key+'">';
     if(on)return entry+'<button class="planSlot" data-do="secretTarget:'+slot+'" aria-pressed="'+(slot===selected)+'">'+
       '<span>'+targetLabel(slot)+'</span>'+info+'</small><small class="secretTags">'+role+'</small></button>'+
       '<button class="planMove" data-do="secretSlot:'+key+'" aria-label="'+state+' · '+name+'">'+state+'</button></div>';
     return entry+'<button data-do="secretSlot:'+key+'" '+(full&&selected<0?'disabled':'')+'>'+info+' · <span>'+state+'</span></small><small class="secretTags">'+role+'</small></button>'+
       '<details><summary>Tác dụng · Hồi '+(chain?.delay||4)+' lượt</summary><p>'+(chain?.wait?'Chờ '+chain.wait+' lượt đầu. ':'')+SecretArts.describe(key,tier)+'</p></details></div>'
   };
   const rest=[...all.keys()].filter(key=>!list.includes(key));
   const top=updated?dlg.scrollTop:0;
   const query=updated?dlg.querySelector('[name="secretQuery"]')?.value:'';
   const effect=updated?dlg.querySelector('[name=secretEffect]')?.value:'';
   const change=list.length&&rest.length?'<label>Thay chiêu<select name="secretReplace"><option value="">'+(full?'Chọn ô cần đổi':'Dùng ô trống')+'</option>'+
     list.map((k,i)=>'<option value="'+i+'">'+(i+1)+' · '+SecretArts.title(k)+'</option>').join('')+'</select></label>':'';
   modal='secretBag';
   dlg.innerHTML='<section class="secretSheet secretEquip"><header><h2>Xếp Bí Pháp · '+list.length+'/6</h2>'+ib('close','close','Đóng')+'</header>'+
     tactics(list)+'<p role="status">'+selectionHint()+'</p>'+
     '<div class="secretCards planRanks">'+(list.map(tile).join('')||'<p>'+(all.size?'Chưa chọn chiêu.':'Hãy lĩnh ngộ chiêu gốc trước khi xuất trận.')+'</p>')+'</div>'+
     '<div class="secretCards reserve"><article class="secretPreview" aria-live="polite" hidden></article>'+
     (rest.length?'<h3>Chưa trang bị · '+rest.length+'</h3><div class="secretFind"><label>Tìm Bí Pháp<input type="search" name="secretQuery" autocomplete="off" placeholder="Ví dụ, Kiếm Hoa…"></label>'+change+'<label>Tác dụng<select name="secretEffect"><option value="">Tất cả</option>'+filters+'</select></label></div>'+rest.map(tile).join(''):'')+
       '</div><p role="status" hidden>Không tìm thấy chiêu phù hợp.</p></section>';
   preview();
   if(rest.length)bindReserve(full,query,effect);
   const board=dlg.querySelector('.secretEquip');
   let drag;
   board.ondragstart=e=>{drag=Number(e.target.closest('[data-key]')?.dataset.key)};
   board.ondragover=e=>{if(e.target.closest('.planRanks .secretEntry'))e.preventDefault()};
   board.ondrop=e=>{
     const dest=e.target.closest('.planRanks .secretEntry');
     if(!dest||!all.has(drag)||drag===+dest.dataset.key)return;
     e.preventDefault();selected=list.indexOf(+dest.dataset.key);go('secretSlot',drag)
   };
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=top;
   if(focus!==undefined){
     if(selected>=0){focusTarget(selected);return}
     const choice=dlg.querySelector('[data-do="secretSlot:'+focus+'"]');
     if(choice?.disabled||choice?.closest('[hidden]'))dlg.querySelector('[name="secretReplace"]')?.focus();
     else choice?.focus()
   }
 }
 function focusTarget(slot){
   dlg.querySelector('[data-do="secretTarget:'+slot+'"]').focus({preventScroll:true});
   if(selected>=0)dlg.querySelector('.secretPreview').scrollIntoView({block:'nearest'})
 }
 function bindReserve(full,query,effect){
   const fields=dlg.querySelector('.secretFind'),search=fields.querySelector('input');
   const rows=dlg.querySelectorAll('.reserve .secretEntry'),select=fields.querySelector('[name=secretReplace]');
   const role=fields.querySelector('[name=secretEffect]');role.value=effect||'';
   function update(){
     const text=BookFilter.fold(search.value),swap=select?.value;
     let shown=0;
     for(const row of rows){
       row.hidden=!BookFilter.fold(row.querySelector('b').textContent).includes(text)||!!role.value&&!row.dataset.effects.split(' ').includes(role.value);
       if(row.hidden)continue;
       shown++;
       row.querySelector('button').disabled=full&&!swap;
       row.querySelector('small span').textContent=swap?'Thay ô '+(+swap+1):full?'Chọn ô để đổi':'Mang theo'
     }
     dlg.querySelector('.reserve + [role="status"]').hidden=!!shown
   }
   if(select){
     select.value=selected<0?'':String(selected);
     select.onchange=()=>{selected=select.value===''?-1:Number(select.value);
       dlg.querySelectorAll('.planSlot').forEach((button,i)=>{
         button.setAttribute('aria-pressed',String(i===selected));
         button.querySelector('span').textContent=targetLabel(i);
         const move=button.nextElementSibling;
         move.textContent=moveLabel(i);
         move.setAttribute('aria-label',move.textContent+' · '+button.querySelector('b').textContent)
       });
       preview();
       dlg.querySelector('.secretEquip p').textContent=selectionHint()}
   }
   search.value=query||'';fields.addEventListener('input',update);update()
 }
 function go(action,key){
   if(!['secretBag','secretSlot','secretTarget','secretDraft','secretCommit','secretCancel'].includes(action))return false;
   if(!alive()||s.battle||s.victory18||s.outcome16||!Desk.is('manual')||Road.compulsory())return true;
   if(action==='secretBag'){if(!dlg.open)manage(sane(key,300)?key:undefined);return true}
   if(!dlg.open||modal!=='secretBag')return true;
   const list=editing();
   if(action==='secretTarget'&&sane(key,list.length)){
     selected=selected===key?-1:key;manage(undefined,true);focusTarget(key)
   }else if(action==='secretDraft'||action==='secretCancel'){
     draft=action==='secretDraft'?carried().slice():null;selected=-1;manage(undefined,true);
     dlg.querySelector('.planActions button').focus()
   }else if(action==='secretCommit'&&draft){
     if(tradeOnce(()=>{s.dao.secretLoad=list;return true},'Chưa lưu được bộ B. Hãy thử lại.')){
       draft=null;selected=-1;render();manage(undefined,true);dlg.querySelector('.planActions button').focus()
     }
   }else if(action==='secretSlot'&&records(s.dao).has(key)){
     const from=list.indexOf(key);
     if(selected>=0&&selected!==from){
       const next=list.slice();
       if(from>=0)next[from]=list[selected];
       next[selected]=key;place(next,key)
     }else if(from>=0)place(list.filter(k=>k!==key),key);
     else if(list.length<limit)place([...list,key],key)
   }
   return true
 }
 return {carried,records,tier,go,bag,valid}
})();

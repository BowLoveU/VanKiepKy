'use strict';
const Artisan=(()=>{
 const types=[Furnace.recipes,PaperCharms.patterns];
 const labels=['Luyện đan','Vẽ phù'];
 const check=(t,i,path)=>t===0?Furnace.mix(i,path):PaperCharms.legal(i,path);
 const available=(r,t,i)=>!t||PaperCharms.learned(r,i);
 function material(t,i,r=s){
   const recipe=types[t][i];
   return t?[recipe.name,recipe.cost,recipe.via,recipe.size].join('/'):
     [recipe.name,r.campaign?recipe.herbs:0,recipe.start,recipe.heat].join('/')
 }
 function validPatterns(r,b){
   if(b.patterns===undefined)return true;
   return b.patterns&&typeof b.patterns==='object'&&!Array.isArray(b.patterns)&&Object.entries(b.patterns).every(([key,p])=>{
     const [t,i]=key.split(':').map(Number);
     return key===t+':'+i&&sane(t,2)&&sane(i,types[t].length)&&available(r,t,i)&&p&&typeof p.material==='string'&&
       p.material.length<160&&sane(p.wins,4)&&p.wins>0&&!!check(t,i,p.steps)
   })
 }
 function pattern(t,i){
   const p=s.bench.patterns?.[t+':'+i];
   if(!p||p.material!==material(t,i))return null;
   return (t?PaperCharms.solved(i,p.steps):Furnace.solved(i,p.steps))?p:null
 }
 function remember(t,i,steps){
   const key=t+':'+i,prev=pattern(t,i);
   (s.bench.patterns??={})[key]={material:material(t,i),wins:Math.min(3,(prev?.wins||0)+1),steps:steps.slice()}
 }
 function practice(t,i,steps){
   const n=pattern(t,i)?.wins||0;
   return n===3?btn('craftReuse','Dùng lại cách làm · Vẫn cần chốt','','',!!steps.length):
     '<small>Tự làm thành công '+n+'/3 lần để nhớ cách làm với cùng nguyên liệu.</small>'
 }
 function valid(run){
  const b=run.bench;
  return PaperCharms.valid(run)&&(b===undefined||!!b&&validPatterns(run,b)&&sane(b.type,2)&&(b.fire===undefined||sane(b.fire,2))&&Array.isArray(b.jobs)&&b.jobs.length===2&&
   b.jobs.every((job,t)=>job&&sane(job.item,types[t].length)&&available(run,t,job.item)&&Array.isArray(job.steps)&&!!check(t,job.item,job.steps)))
 }
 let owner;
 function show(message='',focus=''){
  const {type:t,jobs}=s.bench,{item,steps}=jobs[t];
  const title=labels[t],keep=modal==='artisan'&&dlg.open;
  const result=message.startsWith('Nổ lò')?'brewLoss':message.startsWith('Bạo đan')?'brewBurst':'';
  const y=keep?dlg.scrollTop:0;
  modal='artisan';owner=s;
  dlg.innerHTML=`<div class="spread modalHead"><h2 id="craftHeading">${title}</h2>${ib('close','close','Đóng')}</div>
   <section class="artisan">
   <div class="craftTools">${labels.map((label,k)=>`<button data-do="craftType:${k}" aria-pressed="${t===k}">${icon(k?'book':'pill')}${label}</button>`).join('')}</div>
   <div class="craftRecipes">${types[t].map((r,k)=>available(s,t,k)?`<button data-do="craftItem:${k}" aria-pressed="${item===k}">${r.name}</button>`:'').join('')}</div>
   <div class="craftWallet">Có ${s.coin} linh thạch${s.campaign?' · '+s.herb+' sen':''} · Không mất năm</div>
   ${message?'<p class="craftDone '+result+'" role="status">'+(!t&&result!=='brewLoss'?Furnace.tray(item):'')+message+'</p>':''}
   ${practice(t,item,steps)}
   ${t?PaperCharms.panel(item,steps):Furnace.panel(item,steps,s.bench.fire)}
   <div class="craftTools">${btn('craftUndo','Lùi một bước','back','',!steps.length)+btn('craftReset','Làm lại','','',!steps.length)}</div>
   <small>Đóng cửa sổ để làm tiếp sau. Đổi ${t?'mẫu phù':'công thức'} sẽ xóa các bước đang thử. Chỉ trừ nguyên liệu khi ${t?'cất phù':'kết đan'}.</small></section>`;
  if(dlg.getAttribute('aria-labelledby')!=='craftHeading'){
   dlg.setAttribute('aria-labelledby','craftHeading');
   dlg.addEventListener('close',()=>{if(!dlg.open)dlg.removeAttribute('aria-labelledby')},{once:true})
  }
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=y;
  if(focus){
   const same=dlg.querySelector('[data-do="'+focus+'"]:enabled');
   const next=dlg.querySelector('.craftDone,.kilnLeaves button:enabled,.sealGrid button:enabled,[data-do="collectBrew"]:enabled,[data-do="collectSeal"]:enabled,[data-do="craftUndo"]:enabled');
   const node=same||next||dlg.querySelector('h2');
   if(node.tagName!=='BUTTON')node.tabIndex=-1;
   node.focus({preventScroll:true});
   if(!same)node.scrollIntoView({block:'nearest'})
  }
 }
 function go(id,i){
  if(id==='artisan'||id==='drawSeal'){
   if(!alive()||s.battle||s.thunder27)return true;
   s.bench??={type:0,jobs:types.map(()=>({item:0,steps:[]}))};
   s.bench.type=Number(id==='drawSeal');show();return true
  }
  if(!dlg.open||modal!=='artisan'||s!==owner||!alive()||s.battle)return false;
  const b=s.bench,t=b.type,job=b.jobs[t],{item,steps}=job;
  let message='';
  if(id==='craftType'&&sane(i,2))b.type=i;
  else if(id==='craftFire'&&!t&&sane(i,2))b.fire=i;
  else if(id==='craftItem'&&sane(i,types[t].length)&&available(s,t,i)){
   if(i!==item)b.jobs[t]={item:i,steps:[]}
  }else if(id==='craftReuse'){
   const p=pattern(t,item);
   if(!steps.length&&p?.wins===3)steps.push(...p.steps)
  }else if(id==='craftUndo')steps.pop();
  else if(id==='craftReset')steps.length=0;
  else if(id===(t?'inkPoint':'mixStep')){
   if(!check(t,item,[...steps,i]))return true;
   steps.push(i)
  }else if(id===(t?'collectSeal':'collectBrew')){
   message=tradeOnce(()=>{
     const text=t?PaperCharms.finish(item,steps):Furnace.finish(item,steps,b.fire);
     if(!text)return false;
     if(!text.startsWith('Nổ lò'))remember(t,item,steps);
     log(types[t][item].name,text);
     steps.length=0;
     if(!t)delete b.fire;
     return text
   });
   if(!message)return true;
  }else return false;
  if(message)render();else save();
  show(message,id+(Number.isInteger(i)?':'+i:''));
  return true
 }
 return {valid,go}
})();

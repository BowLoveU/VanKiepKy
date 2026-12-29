'use strict';
const SkyStory=(()=>{
 let run=null;
 const scene=id=>Number.isInteger(id)&&id>=0&&id<SkyTales.length;
 const busy=()=>mode!=='play'||!alive()||s.battle||s.victory18||s.outcome16||s.pendingStory||s.wander?.scene24||s.thunder27||Road.compulsory();
 const owned=id=>s.haven?.sky?.owned?.includes(id)||false;
 function atScene(id){
  const wild=SkyRace.wild();
  return !busy()&&!owned(id)&&Array.isArray(wild)&&wild.some(x=>x?.id===id&&x.site===Road.here())
 }
 function fromHere(){
  if(dlg.open)return modal==='province'||modal==='skyRace';
  return Desk.is('roam')||Desk.is('wander')||Desk.is('haven')
 }
 function valid(id){return scene(id)&&fromHere()&&atScene(id)}
 const correctAt=(id,step)=>(id+step)%2;
 function closeDialog(){if(dlg.open)dlg.close()}
 function restore(){
  const outer=run?.outer;
  run=null;
  if(!outer)return;
  if(outer.open){
   modal=outer.modal;dlg.innerHTML=outer.html;dlg.scrollTop=outer.scroll;
   if(!dlg.open)dlg.showModal();
   Reading.story(dlg)
  }else{
   modal=outer.modal||'';
   closeDialog();
   render()
  }
 }
 function body(){
  const tale=SkyTales[run.id],name=SkyLand.names[run.id];
  const copy=run.stage==='reward'?'<p>'+esc(tale.ending)+'</p>':
   '<p>'+esc(tale.opening)+'</p><p>'+esc(tale.steps[run.step][0])+'</p>'+
   (run.hint?'<p class="skyStoryHint" role="status">'+esc(run.hint)+'</p>':'');
  const controls=run.stage==='reward'?btn('skyStoryAward','Thu về kho','mountain','primary skyStoryAward'):
   '<div class="skyStoryChoices">'+[0,1].map(i=>{
    const correct=correctAt(run.id,run.step)===i;
    return btn('skyStoryAnswer:'+i,esc(tale.steps[run.step][correct?1:2]),'','skyStoryChoice',false)
   }).join('')+'</div>';
  return '<section class="skyStory routeRumor" aria-labelledby="skyStoryTitle">'+
   '<header class="skyStoryHead"><div><small>Thiên cảnh · Thử thách truyện</small><h2 id="skyStoryTitle">'+esc(name)+'</h2></div>'+ib('skyStoryClose','close','Đóng')+'</header>'+
   '<small class="skyStoryProgress">'+(run.stage==='reward'?'Hai dấu đã nối':('Dấu '+(run.step+1)+' / 2'))+'</small>'+
   '<div class="storyCopy skyStoryCopy" aria-live="polite">'+copy+'</div>'+controls+
   '<small class="skyStoryFoot" data-reading-frame>Không tốn tuổi hay vật phẩm. Đóng lại thì lần sau bắt đầu từ đầu.</small>'+
   '</section>'
 }
 function read(root){
  if(!run||!root)return;
  const box=root.querySelector('.skyStoryCopy');
  if(!box)return;
  if(!run.read)run.read={start:performance.now(),done:false};
  Reading.reveal([...box.querySelectorAll(':scope > p')],run.read,box)
 }
 function paint(resetRead=true){
  if(!run)return;
  dlg.innerHTML=body();
  if(resetRead)run.read=null;
  read(dlg);
 }
 function open(id){
  if(!valid(id))return true;
  const outer={open:dlg.open,modal,html:dlg.open?dlg.innerHTML:'',scroll:dlg.scrollTop};
  run={id,site:Road.here(),step:0,hint:'',stage:'answer',outer,read:null};
  modal='skyStory';dlg.innerHTML=body();
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=0;read(dlg);
  dlg.querySelector('.skyStoryClose')?.focus({preventScroll:true});
  return true
 }
 function current(){return !!run&&modal==='skyStory'&&dlg.open&&run.site===Road.here()&&atScene(run.id)}
 function answer(i){
  if(!current()||run.stage!=='answer'||![0,1].includes(i))return true;
  const step=SkyTales[run.id].steps[run.step];
  if(i!==correctAt(run.id,run.step)){run.hint=step[3];paint();dlg.querySelectorAll('.skyStoryChoice')[i]?.focus({preventScroll:true});return true}
  run.hint='';run.step++;
  if(run.step===2)run.stage='reward';
  paint();
  dlg.querySelector(run.stage==='reward'?'.skyStoryAward':'.skyStoryChoice')?.focus({preventScroll:true});
  return true
 }
 function claim(){
  if(!current()||run.stage!=='reward')return true;
  const id=run.id,name=SkyLand.names[id],tale=SkyTales[id];
  if(!SkyRace.award(id)){
   restore();save();render();notify('Cảnh không còn sẵn để thu.');return true
  }
  run=null;modal='';
  closeDialog();
  log('Thiên cảnh · '+name,tale.ending+' Đã thu về kho.');
  save();render();notify('Đã thu '+name+' về kho Thiên cảnh.');
  return true
 }
 function go(id,i){
  if(typeof id!=='string')return false;
  if(id==='skyStory')return open(i);
  if(id==='skyStoryClose'){if(run)restore();return true}
  if(id==='skyStoryAnswer')return answer(i);
  if(id==='skyStoryAward')return claim();
  return false
 }
 dlg.addEventListener('close',()=>{
  // The browser may dispatch a previous dialog's close after the story has reopened.
  if(dlg.open||!run)return;
  const outer=run.outer;run=null;
  if(outer?.open){modal=outer.modal;dlg.innerHTML=outer.html;dlg.scrollTop=outer.scroll;dlg.showModal();Reading.story(dlg)}
  else{modal=outer?.modal||'';render()}
 });
 return {go,read,panel:()=>run?body():''}
})();

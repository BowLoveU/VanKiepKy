'use strict';
// One shared profile and wallet. Only the selected journey occupies meta.run.
const Journeys=(()=>{
 const count=5,free=2,cost=5;
 const campaigns=['Làng Dâu','Biển Vong Triều','Tứ Châu','Tu tiên tự do'];
 const empty=()=>({active:0,opened:[],others:Array(count).fill(null)});
 const index=()=>meta.journeys?.active??0;
 const allowed=(j,i)=>sane(i,count)&&(i<free||j.opened.includes(i));
 const at=i=>i===index()?meta.run:meta.journeys?.others[i]??null;
 const ongoing=r=>r&&(r.ending===null||r.victory18);
 const canPlay=()=>ongoing(meta.run)||meta.journeys?.others.some(ongoing);
 let owner,target=0;
 // A different journey may end and prepend a new entry to the shared book.
 function previous(r=s,book=meta.book){
   return r?.priorLife!==undefined?r.priorLife:book[r?.ending===null?0:1]
 }
 function snapshot(r,book){
   return !r||r.priorLife!==undefined?r:{...r,priorLife:previous(r,book)??null}
 }
 function valid(profile,checkRun){
   const prior=profile.run?.priorLife;
   if(prior!=null){
     const history={book:[prior]};
     if(typeof prior!=='object'||Array.isArray(prior)||!ImmortalRoad.validMemory(prior)||
        !RiverJobs.valid(history)||!Lanterns.valid(history)||!sane(prior.n,ends.length)||
        !sane(prior.age,2000)||typeof prior.name!=='string')return false
   }
   const j=profile.journeys;
   if(j===undefined)return true;
   if(!j||!Array.isArray(j.opened)||j.opened.length>count-free||new Set(j.opened).size!==j.opened.length||
      !j.opened.every(i=>sane(i,count)&&i>=free)||!allowed(j,j.active)||
      !Array.isArray(j.others)||j.others.length!==count||j.others[j.active]!==null)return false;
   return j.others.every((run,i)=>run===null||allowed(j,i)&&checkRun({...profile,journeys:undefined,run}))
 }
 function row(j,i){
   const r=at(i),locked=!allowed(j,i),current=r&&i===j.active;
   const state=locked?'Chưa mở':r?ongoing(r)?current?'Đang chơi':'Đang dở':'Đã kết kiếp':'Ô trống';
   const subtitle=r?campaigns[r.campaign||0]+' · '+r.age+' tuổi · '+realms[r.level]:
     locked?'Mở vĩnh viễn · '+cost+' điểm':i<free?'Miễn phí':'Đã mở vĩnh viễn';
   const action=locked?btn('journeyOpen:'+i,meta.points<cost?'Thiếu '+(cost-meta.points)+' điểm':'Mở ô · '+cost,'store','',meta.points<cost):
     (ongoing(r)?btn('journeyPlay:'+i,'Tiếp tục','next','primary'):'')+
     btn('journeyNew:'+i,r?'Tạo lại':'Tạo mới','leaf',r?'':'jadeStart');
   return '<li class="'+(current?'currentJourney':locked?'lockedJourney':'')+'"><span class="journeyNo">'+(i+1)+'</span>'+
     '<div><small>Ô '+(i+1)+' · '+state+'</small><b>'+esc(r?r.name:locked?'Ô trả phí':'Hành trình mới')+'</b><span>'+esc(subtitle)+'</span></div>'+
     '<div class="journeyActions">'+action+'</div></li>'
 }
 function paint(){
   const j=meta.journeys||empty();
   dlg.innerHTML='<section class="journeyPicker"><header><div><h2>Chọn hành trình</h2><b>◇ '+meta.points+' điểm luân hồi</b></div>'+ib('close','close','Đóng')+'</header>'+
     '<p>Hai ô đầu miễn phí. Mỗi ô tự lưu riêng, dùng chung điểm, ký ức và ngoại trang.</p>'+
     '<ol>'+j.others.map((_,i)=>row(j,i)).join('')+'</ol><small>Kết kiếp để nhận điểm. Không dùng tiền thật.</small></section>';
   if(!dlg.open)dlg.showModal()
 }
 function move(i){
   const j=meta.journeys||empty(),others=j.others.slice();
   others[j.active]=snapshot(meta.run,meta.book);
   others[i]=null;
   return {...meta,run:at(i),journeys:{...j,others,active:i}}
 }
 function error(){
   askGame('Không thể lưu hành trình',ProfileLock.warning()||'Dữ liệu và điểm cũ vẫn còn. Hãy kiểm tra dung lượng trình duyệt rồi thử lại.')
 }
 function unlock(i){
   if(meta.points<cost)return;
   askGame('Mở ô '+(i+1)+'?', 'Dùng '+cost+' điểm luân hồi để mở vĩnh viễn ô này trong hồ sơ. Sau khi mở còn '+(meta.points-cost)+' điểm.','Mở ô',()=>{
     const j=meta.journeys||empty();
     if(owner!==meta||!dlg.open||modal!=='journeys'||allowed(j,i)||meta.points<cost)return;
     const next={...meta,points:meta.points-cost,journeys:{...j,opened:[...j.opened,i]}};
     if(!persistProfile(next)){error();return}
     Object.assign(meta,next);paint();dlg.querySelector('[data-do="journeyNew:'+i+'"]').focus()
   })
 }
 function play(i){
   if(!ongoing(at(i)))return;
   const next=move(i);
   if(!persistProfile(next)){error();return}
   dlg.close();meta=next;s=meta.run;mode='play';FirstSteps.attach();render()
 }
 function go(a){
   if(a==='new'||a==='continue'){
     if(!dlg.open&&(mode==='home'||mode==='play'&&!alive())){
       owner=meta;modal='journeys';paint()
     }
     return true
   }
   if(!/^journey(?:Play|Open|New):/.test(a))return false;
   if(!dlg.open||owner!==meta||modal!=='journeys')return true;
   const [id,key]=a.split(':'),i=Number(key);
   if(!sane(i,count))return true;
   if(!allowed(meta.journeys||empty(),i)){if(id==='journeyOpen')unlock(i);return true}
   if(id==='journeyPlay')play(i);
   if(id==='journeyNew'){target=i;dlg.close();Birth.go('new');begin();render()}
   return true
 }
 function create(){
   const i=owner===meta?target:index(),old=at(i);
   if(!allowed(meta.journeys||empty(),i))return;
   function enter(){
     const previous=meta,first=!meta.run&&!meta.lives&&!meta.book.length&&!meta.journeys?.others.some(Boolean);
     meta=structuredClone(move(i));
     try{
       start(draft);mode='play';FirstSteps.attach();
       if(!first)meta.guideSeen=true;
       if(!save())throw Error('storage')
     }catch{
       meta=previous;s=meta.run;mode='setup';error();return
     }
     chime(1);Dawn.enter()
   }
   if(old)askGame('Tạo lại ô '+(i+1)+'?', 'Thay hành trình của '+old.name+' ('+old.age+' tuổi) trong ô này. Các ô khác và ký ức vẫn được giữ.','Nhập thế',enter);
   else enter()
 }
 return {valid,go,create,canPlay,index,previous,snapshot}
})();

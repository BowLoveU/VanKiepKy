'use strict';
const Thunder=(()=>{
 const moves=['strike27','guard27','charge27'];
 const patterns=['021','201','102','120','210','012'];
 const limit=12;
 const vitality=a=>73+Math.floor(a.chance/2);
 const strength=(l,big)=>98+11*l+(big?22:0);
 const preview=a=>'<p><b>Đấu thiên kiếp</b> · Đạo tâm '+vitality(a)+' · Kiếp vân '+strength(s.level,a.big)+'<br>Xem đòn sắp tới rồi chọn cách ứng phó. Phá tan kiếp vân trong 12 lượt trước khi cạn đạo tâm. Đã vào trận thì không thể rút lui.</p>';
 // Replay a bounded list of choices so a reload cannot reroll an intent or reset health.
 function duel(l,big,run){
   const max=strength(l,big),cap=run.cap;
   let hp=cap,cloud=max,charged=false,note='Ngươi ra tay trước. Phá tan kiếp vân sẽ chặn đòn cuối.',intent;
   for(let i=0;i<limit&&i<=run.history.length;i++){
     const pattern=patterns[run.waves[Math.floor(i/3)]];
     intent=Number(pattern[i%3]);
     if(i===run.history.length)break;
     const move=run.history[i];
     if(!hp||!cloud||charged&&move==='2')return null;
     const hit=move==='0'?(charged?54:18):move==='1'&&intent===2?12:0;
     cloud=Math.max(0,cloud-hit);
     const harm=move==='1'||!cloud?0:[0,14+l,42+l][intent];
     hp=Math.max(0,hp-harm);
     charged=move==='2'||charged&&move==='1';
     note=['Kiếp vân −'+hit,intent===2?'Đỡ đòn, kiếp vân −12':'Đỡ đòn','Đã tụ lực'][move]+' · '+(harm?'Đạo tâm −'+harm:'Không mất đạo tâm')+'.'
   }
   const turn=run.history.length;
   return {hp,cap,cloud,max,turn,note,charged,intent,done:!hp||!cloud||turn===limit}
 }
 function valid(r){
   const run=r.thunder27;
   if(run===undefined)return true;
   if(!run||r.phase27===undefined||r.level===6&&r.phase27===2||r.battle||r.outcome16||r.victory18||
     !r.hp||r.wander?.scene24||r.xp!==Stage27.goal(r.level,r.phase27)||
     typeof run.force!=='boolean'||!sane(run.cap,124)||run.cap<73||
     typeof run.waves!=='string'||!/^[0-5]{4}$/.test(run.waves)||
     typeof run.history!=='string'||!/^[012]{0,11}$/.test(run.history))return false;
   const grade=Haven.grade(r.level,r.phase27);
   if(grade&&grade<Haven.grade(6,0)){
     if(!r.haven?.clock?.passed||!Haven.cost(grade).every((n,i)=>r.haven.store?.[i]>=n))return false
   }
   return duel(r.level,r.phase27===2,run)?.done===false
 }
 function start(a,force){
   s.thunder27={force,cap:vitality(a),waves:Array.from({length:4},()=>rand(patterns.length)).join(''),history:''};
   save();resume()
 }
 function step(id,finish){
   const run=s.thunder27,index=moves.indexOf(id);
   if(index<0||modal!=='thunder27'||!dlg.open)return;
   const next={...run,history:run.history+index};
   const d=duel(s.level,Stage27.major(),next);
   if(!d)return;
   if(!d.done){s.thunder27=next;save();resume();return}
   delete s.thunder27;
   const reason=!d.cloud?'Đánh tan kiếp vân':!d.hp?'Đạo tâm tan vỡ':'Hết lượt';
   finish(run.force,!d.cloud,d.hp>=Math.ceil(d.cap*.8),reason+' sau '+d.turn+' lượt · Đạo tâm '+d.hp+'/'+d.cap+'.')
 }
 function meter(name,hp,max){
   return '<div><b>'+name+'</b> '+hp+'/'+max+'<div class="boltTrack"><i style="width:'+100*hp/max+'%"></i></div></div>'
 }
 function resume(){
   const d=duel(s.level,Stage27.major(),s.thunder27);
   const intent=['Mây tụ · Không ra đòn','Lôi quang · Đánh '+(14+s.level),'Trọng lôi · Đánh '+(42+s.level)][d.intent];
   const focus=document.activeElement?.dataset.do;
   modal='thunder27';
   dlg.innerHTML='<section class="trial27 boltArena"><header><h2>'+(Stage27.major()?'Đại thiên kiếp':'Tiểu thiên kiếp')+'</h2><b>Lượt '+(d.turn+1)+' / '+limit+'</b></header>'+
     '<div class="boltVitals">'+meter('Đạo tâm',d.hp,d.cap)+meter('Kiếp vân',d.cloud,d.max)+'</div>'+
     '<div class="boltSky bolt'+d.intent+(d.charged?' gathered':'')+'" data-move="'+s.thunder27.history.slice(-1)+'" aria-hidden="true">'+Stage27.formation()+
     Avatar24.draw(s.pack.worn,s.race||0,Gear.items,true).replaceAll('silk24','skySilk')+
     '<svg viewBox="0 0 260 120"><path d="M138 0L110 36L132 33L104 68L122 64L112 86L164 44L139 48L173 12L149 16L158 0Z"/><path d="M120 32L84 52L91 55L53 86L83 57L75 54Z M157 19L188 39L178 40L221 75L186 43L197 40Z"/></svg></div>'+
     '<div aria-live="polite"><h3>'+intent+'</h3><p>'+d.note+'</p></div>'+
     '<div class="boltMoves">'+btn(moves[0],'<b>Tấn công</b><small>Đánh '+(d.charged?54:18)+'</small>','','primary')+
     btn(moves[1],'<b>Đỡ</b><small>'+(d.intent===2?'Phản 12':'Chặn hết')+'</small>')+
     btn(moves[2],'<b>Tụ lực</b><small>'+(d.charged?'Đã tụ lực':'Đòn kế gây 54')+'</small>','','',d.charged)+'</div>'+
     '<p>Đỡ đòn giúp ngươi giữ lực đã tụ và không mất đạo tâm. Nếu đỡ Trọng lôi, kiếp vân mất thêm 12 điểm. Thắng với ít nhất '+Math.ceil(d.cap*.8)+' đạo tâm sẽ đột phá hoàn mỹ.</p></section>';
   if(!dlg.open)dlg.showModal();
   const active=moves.includes(focus)?dlg.querySelector('[data-do="'+focus+'"]'):null;
   (active&&!active.disabled?active:dlg.querySelector('button')).focus({preventScroll:true});
   dlg.scrollTop=0
 }
 dlg.addEventListener('cancel',e=>{if(modal==='thunder27')e.preventDefault()});
 return {valid,preview,start,step,resume}
})();

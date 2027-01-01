'use strict';
const Thunder=(()=>{
 const moves=['strike27','guard27','charge27'];
 const counters=['guideBolt27','breakBolt27'];
 const patterns=['021','201','102','120','210','012'];
 const limit=12;
 const vitality=a=>73+Math.floor(a.chance/2);
 const strength=(l,big)=>98+11*l+(big?22:0);
 const preview=a=>'<p><b>Đấu thiên kiếp</b> · Đạo tâm '+vitality(a)+' · Kiếp vân '+strength(s.level,a.big)+'<br>Phá mây trong 12 lượt rồi hóa giải một đòn dư lôi cho mỗi vết rạn. Cạn đạo tâm sẽ thua. Đã vào trận thì không thể rút lui.</p>';
 // Old saves finish at cloud break. New duels replay the actual blows in reverse
 // so the most recent visible fracture is always the next one to close.
 function aftershock(d,blows,echoes){
   if(echoes===undefined)return d;
   if(d.cloud)return echoes?null:d;
   d.total=blows.length;
   for(const answer of echoes){
     if(!d.hp||!blows.length)return null;
     const bolt=blows.pop(),blocked=Number(answer)===bolt.intent-1;
     d.hp=Math.max(0,d.hp-(blocked?0:bolt.cost));
     d.mark=blocked?'seal':'';
     d.note=blocked?'Đã hóa giải dư lôi.':'Dư lôi xuyên qua · Đạo tâm −'+bolt.cost+'.'
   }
   d.scars=blows.length;
   d.done=!d.hp||!d.scars;
   if(!d.done){
     const bolt=blows.at(-1);
     d.intent=bolt.intent;d.cost=bolt.cost;d.charged=false;
     if(!echoes)d.note='Mây đã tan. Vết rạn mới nhất phát lôi trước.'
   }
   return d
 }
 // Replay a bounded list of choices so a reload cannot reroll an intent or reset health.
 function duel(l,big,run){
   const max=strength(l,big),cap=run.cap;
   const blows=[];
   let mark='',hp=cap,cloud=max,charged=false,note='Ngươi ra tay trước. Phá tan kiếp vân sẽ chặn đòn cuối.',intent;
   for(let i=0;i<limit&&i<=run.history.length;i++){
     const pattern=patterns[run.waves[Math.floor(i/3)]];
     intent=Number(pattern[i%3]);
     if(i===run.history.length)break;
     const move=run.history[i];
     if(!hp||!cloud||charged&&move==='2')return null;
     const hit=move==='0'?(charged?54:18):move==='1'&&intent===2?12:0;
     cloud=Math.max(0,cloud-hit);
     const impact=move==='1'||!cloud?0:[0,14+l,42+l][intent];
     const harm=Math.max(0,Math.ceil(impact/(run.shared?2:1))-(run.relics&&i<3?6+3*i:0));
     mark=harm?'split':intent&&cloud?'seal':'';
     if(harm)blows.push({intent,cost:Math.ceil(harm/2)});
     hp=Math.max(0,hp-harm);
     charged=move==='2'||charged&&move==='1';
     note=['Kiếp vân −'+hit,intent===2?'Đỡ đòn, kiếp vân −12':'Đỡ đòn','Đã tụ lực'][move]+' · '+(harm?'Đạo tâm −'+harm:'Không mất đạo tâm')+'.'
   }
   const turn=run.history.length;
   return aftershock({scars:blows.length,mark,hp,cap,cloud,max,turn,note,charged,intent,done:!hp||!cloud||turn===limit},blows,run.echoes)
 }
 function valid(r){
   const run=r.thunder27;
   if(run===undefined)return true;
   if(!run||r.phase27===undefined||r.level===6&&r.phase27===2||r.battle||r.outcome16||r.victory18||
     !r.hp||r.wander?.scene24||r.xp!==Stage27.goal(r.level,r.phase27)||
     ['relics','shared','crack'].some(k=>run[k]!==undefined&&typeof run[k]!=='boolean')||typeof run.force!=='boolean'||!sane(run.cap,124)||run.cap<73||
     typeof run.waves!=='string'||!/^[0-5]{4}$/.test(run.waves)||
     typeof run.history!=='string'||!/^[012]{0,12}$/.test(run.history)||
     run.echoes!==undefined&&(typeof run.echoes!=='string'||!/^[01]{0,7}$/.test(run.echoes)))return false;
   const grade=Haven.grade(r.level,r.phase27);
   if(grade&&grade<Haven.grade(6,0)){
     if(!r.haven?.clock?.passed||!Haven.cost(grade).every((n,i)=>r.haven.store?.[i]>=n))return false
   }
   return duel(r.level,r.phase27===2,run)?.done===false
 }
 function start(a,force){
   const enter=()=>{
     s.thunder27={...GatePaths.prepare(),force,cap:vitality(a),waves:Array.from({length:4},()=>rand(patterns.length)).join(''),history:'',echoes:''};
     return true
   };
   if(trading?enter():tradeOnce(enter,'Chưa lưu được trận. Hãy thử lại.'))resume()
 }
 function step(id,finish){
   const run=s.thunder27,echo=!!duel(s.level,Stage27.major(),run).cost;
   const index=(echo?counters:moves).indexOf(id);
   if(index<0||modal!=='thunder27'||!dlg.open)return;
   const next=echo?{...run,echoes:run.echoes+index}:{...run,history:run.history+index};
   const d=duel(s.level,Stage27.major(),next);
   if(!d)return;
   const reveal=tradeOnce(()=>{
     if(!d.done){s.thunder27=next;return ()=>resume(true)}
     delete s.thunder27;
     const reason=!d.hp?'Đạo tâm tan vỡ':!d.cloud?'Đánh tan kiếp vân':'Hết lượt';
     const tally=d.total?' · Dư lôi '+next.echoes.length+'/'+d.total:'';
     return finish(run.force,!d.cloud&&!!d.hp,d.hp>=Math.ceil(d.cap*.8),reason+' sau '+d.turn+' lượt'+tally+' · Đạo tâm '+d.hp+'/'+d.cap+'. Vết rạn còn lại · '+d.scars+'.',d.cloud>0&&d.cloud<=12,run.crack,true)
   },'Chưa lưu được lượt này. Hãy thử lại.');
   reveal?.()
 }
 function meter(name,hp,max){
   return '<div><b>'+name+'</b> '+hp+'/'+max+'<div class="boltTrack"><i style="width:'+100*hp/max+'%"></i></div></div>'
 }
 // The two gateposts each carry four scars, enough for all eight blows in twelve turns.
 // A deflected blow closes at the next free spot and never erases prior damage.
 function gate(d,animate){
   const post='<path fill="#233d49" stroke="#c9a771" d="M-10 104V29H10V104Z"/>'+
    '<path fill="#142738" d="M-8 102V31H-3V102ZM6 102V31H9V102Z"/>'+
    '<path fill="#594938" stroke="#e8c689" d="M-14 29L-18 23Q-7 25 0 13Q7 25 18 23L14 29ZM-10 102H10L14 108H-14Z"/>'+
    '<path fill="none" stroke="#dfbd82" d="M-12 33H12M-12 99H12M-14 109H14M-5 19L0 9L5 19L0 24Z"/>';
   let marks='';
   const close=animate&&d.mark==='seal';
   for(let k=0;k<d.scars+Number(close);k++){
     const seal=k===d.scars;
     const split=animate&&d.mark==='split'&&k===d.scars-1;
     const x=k%2?227:33,y=42+16*Math.floor(k/2);
     marks+='<g transform="translate('+x+' '+y+') scale('+(k%2?-1:1)+' 1)">'+
      '<g class="'+(seal?'boltSeal':'boltScar'+(split?' boltSplit':'')+(d.cost&&k===d.scars-1?' boltNext':''))+'">'+
      '<path d="M10 -5L3 0L1 -3L-3 3L-10 5M-3 3L-2 6L-5 8" stroke="#0c1420" stroke-width="3.6"/>'+
      '<path d="M10 -5L3 0L1 -3L-3 3L-10 5M-3 3L-2 6L-5 8" stroke="currentColor" stroke-width="1.5"/></g></g>'
   }
   return '<svg class="boltGate" viewBox="0 0 260 120" aria-hidden="true"><g transform="translate(33 0)">'+post+'</g><g transform="translate(227 0)">'+post+'</g>'+marks+'</svg>'
 }
 function actions(d){
   if(d.cost){
     const name=d.intent===1?'Lôi quang':'Trọng lôi';
     return '<div aria-live="polite"><h3>'+name+' · Sai mất '+d.cost+' đạo tâm</h3><p>'+d.note+'</p></div>'+
       '<div class="boltMoves boltCounters">'+btn(counters[0],'<b>Dẫn lôi</b><small>Đỡ Lôi quang</small>')+
       btn(counters[1],'<b>Phá lôi</b><small>Đỡ Trọng lôi</small>')+'</div>'+
       '<p>Chọn đúng cách đỡ cho từng vết. Mỗi vết phát lôi một lần. '+(d.hp<=d.cost?'Sai nhịp này sẽ thất bại.':'Hết đạo tâm sẽ thất bại.')+'</p>'
   }
   const intent=['Mây tụ · Không ra đòn','Lôi quang · Đánh '+(14+s.level),'Trọng lôi · Đánh '+(42+s.level)][d.intent];
   return '<div aria-live="polite"><h3>'+intent+'</h3><p>'+d.note+'</p></div>'+
     '<div class="boltMoves">'+btn(moves[0],'<b>Tấn công</b><small>Đánh '+(d.charged?54:18)+'</small>','','primary')+
     btn(moves[1],'<b>Đỡ</b><small>'+(d.intent===2?'Phản 12':'Chặn hết')+'</small>')+
     btn(moves[2],'<b>Tụ lực</b><small>'+(d.charged?'Đã tụ lực':'Đòn kế gây 54')+'</small>','','',d.charged)+'</div>'+
     '<p>Đỡ đòn giúp ngươi giữ lực đã tụ và không mất đạo tâm. Nếu đỡ Trọng lôi, kiếp vân mất thêm 12 điểm. Thắng với ít nhất '+Math.ceil(d.cap*.8)+' đạo tâm sẽ đột phá hoàn mỹ.</p>'
 }
 function resume(animate=false){
   const run=s.thunder27,d=duel(s.level,Stage27.major(),run);
   const stage=d.cost?'Dư lôi':Stage27.major()?'Đại thiên kiếp':'Tiểu thiên kiếp';
   const progress=d.cost?'Nhịp '+(run.echoes.length+1)+' / '+d.total:'Lượt '+(d.turn+1)+' / '+limit;
   const aid=d.cost?'':(run.shared?' · Khách chia nửa sức lôi':'')+(run.relics&&d.turn<3?' · Bảo vật đỡ '+(6+d.turn*3):'');
   const focus=document.activeElement?.dataset.do;
   modal='thunder27';
   dlg.innerHTML='<section class="trial27 boltArena"><header><h2>'+stage+'</h2><b>'+progress+'</b></header>'+
     '<div class="boltCount" aria-live="polite">Vết rạn thiên môn · '+d.scars+aid+'</div>'+
     '<div class="boltVitals">'+meter('Đạo tâm',d.hp,d.cap)+meter('Kiếp vân',d.cloud,d.max)+'</div>'+
     '<div class="boltSky bolt'+d.intent+(d.charged?' gathered':'')+'" data-move="'+(animate&&!d.cost?run.history.slice(-1):'')+'" aria-hidden="true">'+gate(d,animate)+Stage27.formation()+
     Avatar24.draw(s.pack.worn,s.race||0,Gear.items,true).replaceAll('silk24','skySilk')+
     '<svg viewBox="0 0 260 120"><path d="M138 0L110 36L132 33L104 68L122 64L112 86L164 44L139 48L173 12L149 16L158 0Z"/><path d="M120 32L84 52L91 55L53 86L83 57L75 54Z M157 19L188 39L178 40L221 75L186 43L197 40Z"/></svg></div>'+
     actions(d)+'</section>';
   if(!dlg.open)dlg.showModal();
   const active=(d.cost?counters:moves).includes(focus)?dlg.querySelector('[data-do="'+focus+'"]'):null;
   (active&&!active.disabled?active:dlg.querySelector('button')).focus({preventScroll:true});
   dlg.scrollTop=0
 }
 dlg.addEventListener('cancel',e=>{if(modal==='thunder27')e.preventDefault()});
 return {valid,preview,start,step,resume}
})();

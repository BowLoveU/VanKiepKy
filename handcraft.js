'use strict';
// Only a finished item touches the save. Closing the bench discards this trial.
const Handcraft=(()=>{
 const strikes=['smithLeft','smithCore','smithRight'];
 const regions=['Đầu','Giữa','Đuôi'];
 const replies=['nestFirst','nestSecond','nestThird'];
 const signals=[
   {title:'Điều hòa hơi ấm',actions:['Ủ khăn ấm','Quạt mát','Hong khô'],clues:[
     'Sương giá đọng trên vỏ. Con non run bần bật.',
     'Hơi nóng phả vào tay. Con non lăn xa ngọn đèn.',
     'Nước thấm qua rơm. Vỏ trứng sũng ướt.'],success:'Vỏ trứng ấm vừa tay.'},
   {title:'Đặt lại ổ',actions:['Kê bên trái','Kê bên phải','Lót đáy ổ'],clues:[
     'Trứng cứ lăn sang trái, sắp chạm thành giỏ.',
     'Trứng cứ lăn sang phải, sắp chạm thành giỏ.',
     'Mỗi lần con non trở mình, đáy trứng lại va vào nan tre.'],success:'Trứng nằm yên giữa ổ.'},
   {title:'Gõ lại đúng nhịp',actions:['Hai nhịp ngắn','Dài rồi ngắn','Ngắn rồi dài'],clues:[
     'Cộc, cộc. Hai tiếng dứt khoát vang lên rồi im bặt.',
     'Một tiếng ngân dài, sau đó là một tiếng cộc rất khẽ.',
     'Một tiếng cộc khe khẽ, rồi âm vang kéo dài dưới đầu ngón tay.'],success:'Con non đáp lời rồi nằm yên.'}
 ];
 // Each species has a preferred nest and a call the player can learn.
 const calls={28:'020',29:'112',30:'201',31:'010',32:'102',33:'221',51:'120',52:'002',
   188:'101',189:'012',190:'210',191:'022',192:'110',193:'202'};
 function shape(hits){
   return regions.map((_,k)=>hits.reduce((n,j)=>n+2-Math.abs(k-j),0))
 }
 function patterns(id,grade){
   const base=[0,1,2];
   for(let k=0;k<grade;k++)base.push((id+k)%3);
   return regions.map((_,k)=>shape([...base,k]).join(' · '))
 }
 function bench(task){
   const {id,hits,grade,labels,recipe,art,name}=task;
   const heat=shape(hits),limit=4+grade,full=hits.length===limit;
   const goals=patterns(id,grade),match=full?goals.indexOf(heat.join(' · ')):-1;
   const cost=recipe(match),saving=recipe(1).saving;
   const effects=[labels[0]+' +1','Bớt '+saving+' linh thạch',labels[1]+' +1'];
   const models=goals.map((g,k)=>'<li class="'+(match===k?'reached':'')+'"><b>'+g+'</b><span>'+effects[k]+'</span></li>').join('');
   const parts=heat.map((n,k)=>btn(strikes[k]+':'+id,'<b>'+n+'</b>Nện '+regions[k].toLowerCase(),'','ingot glow'+Math.min(n,5),full)).join('');
   const feedback=!full?'Mỗi nhát tăng 2 tại chỗ và 1 ở mỗi phần liền kề.':match<0?
     'Phôi lệch mẫu. Lùi một nhát để chỉnh lại.':'Đúng mẫu · '+effects[match]+(match===1?'':' khi trang bị');
   return {
     match,canFinish:match>=0&&!cost.lock,
     html:'<header>'+art+'<div><h3>'+name+'</h3>Đã nện '+hits.length+'/'+limit+' nhát</div></header>'+
       '<div class="handRow">'+parts+'</div><div class="smithHeat15" aria-hidden="true">'+
       heat.map((n,k)=>'<span class="'+(hits.length?'hot15':'')+'" style="--lines:'+Math.max(2,11-n)+'px;--lag:'+Math.abs(k-(hits.at(-1)??0))*100+'ms"></span>').join('')+'</div>'+
       '<p role="status">'+feedback+'</p>'+
       '<h4>Độ rèn cần đạt từ trái sang phải</h4><ul>'+models+'</ul>'+
       '<p>Chi phí khi tôi phôi · '+cost.text+(cost.lock?' · '+cost.reason:'')+'</p>'+
       '<footer>'+btn('forge:0','Về xưởng','back')+btn('smithUndo:'+id,'Lùi 1 nhát','','',!hits.length)+
       btn('smithFinish:'+id,'Tôi phôi','','primary',match<0||cost.lock)+'</footer>'
   }
 }
 const rounds=t=>2+t.grade;
 const answer=t=>(Number(calls[t.id][t.step%3])+Math.floor(t.step/3)+t.step%3*Math.floor(t.step/3))%3;
 function nest(task){
   const {id,art,name,step,bond,missed,note}=task;
   const signal=step<rounds(task)&&signals[step%3],full=Stock.full();
   const choices=signal?signal.actions.map((a,k)=>btn(replies[k]+':'+id,a,'','',missed.includes(k))).join(''):
     btn('nestHerb:'+id,'Dùng 1 sen','','primary',full||!s.herb)+btn('nestCoin:'+id,'Dùng 20 linh thạch','','primary',full||s.coin<20);
   const clue=signal?signal.clues[answer(task)]:'Chọn vật liệu ủ ổ. Trứng sẽ nở đúng hạn và giữ điểm thân thiết vừa nhận.';
   const cost=full?'Túi đã đầy. Cần một ô trống để nhận linh thú.':'Còn '+(s.herb||0)+' sen · '+s.coin+' linh thạch';
   return '<header>'+art(!signal)+'<div><h3>'+name+'</h3>Đã đáp '+step+'/'+rounds(task)+' · Thân thiết +'+bond+'</div></header>'+
     '<p role="status">'+(note||'Đáp đúng ngay lần đầu được +4 thân thiết mỗi lượt.')+'</p>'+
     '<h4>'+(signal?signal.title:'Ủ ổ')+'</h4><p class="handClue">'+clue+'</p>'+
     '<div class="handRow">'+choices+'</div><p>'+(signal?'Ủ ổ dùng 1 sen hoặc 20 linh thạch. ': '')+cost+'</p>'+
     '<footer>'+btn('openEgg:'+id,'Về ổ ấp','back')+'</footer>'
 }
 function respond(task,k){
   if(task.step>=rounds(task)||task.missed.includes(k))return;
   if(k!==answer(task)){
     task.missed.push(k);
     task.note='Con non vẫn bất an. Thử lại lượt này, không cộng điểm.';
     return
   }
   const gain=task.missed.length?0:4;
   task.note=signals[task.step%3].success+(gain?' +4 thân thiết.':'');
   task.bond+=gain;task.step++;task.missed=[]
 }
 function paint(task,focus=''){
   const hammer=!!task.hits;
   modal='handcraft';
   task.draw(hammer?'Rèn vũ khí':'Tự tay ấp trứng','<section class="inventory15 handcraft '+(hammer?'smithy':'brood')+'">'+
     (hammer?bench(task).html:nest(task))+'</section>');
   const box=dlg.querySelector('.handcraft');
   const next=box.querySelector('[data-do="'+focus+':'+task.id+'"]:enabled')||box.querySelector('.primary:enabled')||box.querySelector('button:enabled');
   next?.focus({preventScroll:true})
 }
 let trial;
 function begin(options){
   trial={...options,owner:s.pack,...(options.recipe?{hits:[]}:{step:0,bond:0,missed:[]})};
   paint(trial)
 }
 function forgeTurn(t,action){
   const k=strikes.indexOf(action);
   if(k>=0&&t.hits.length<4+t.grade)t.hits.push(k);
   else if(action==='smithUndo')t.hits.pop();
   else if(action==='smithFinish'){
     const result=bench(t);
     if(result.canFinish){t.finish(result.match);return}
   }
   paint(t,action)
 }
 function nestTurn(t,action){
   const k=replies.indexOf(action);
   if(k>=0)respond(t,k);
   else if(t.step===rounds(t)&&['nestCoin','nestHerb'].includes(action)){
     if(t.finish(action,t.bond))return
   }
   paint(t)
 }
 function go(action,id){
   if(!action.startsWith('smith')&&!action.startsWith('nest'))return false;
   if(!trial||!dlg.open||modal!=='handcraft'||trial.owner!==s.pack||trial.id!==id||!alive()||s.battle)return true;
   if(trial.hits)forgeTurn(trial,action);
   else nestTurn(trial,action);
   if(modal!=='handcraft')trial=null;
   return true
 }
 return {go,begin}
})();

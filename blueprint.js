'use strict';
// The blueprint remains learned. Only sealing a completed attempt can settle its cost.
const Blueprint=(()=>{
 const marks=[['Tròn','●'],['Vuông','■'],['Tam giác','▲'],['Thoi','◆'],['Sao','★'],['Trăng','☾'],['Hoa','✿']];
 const resources=['coin','ore','herb'];
 let trial=null;
 const cost=q=>[...resources.map(key=>q[key]||0),...(q.parts||[]).flatMap(x=>[x.id,x.n])];
 const costText=q=>resources.filter(k=>q[k]>0).map(k=>q[k]+' '+labels[k].toLowerCase()).concat((q.parts||[]).map(x=>x.n+' '+x.label)).join(' · ');
 const fee=q=>q.ore||q.herb?{ore:Math.ceil((q.ore||0)/3),herb:Math.ceil((q.herb||0)/3)}:{coin:Math.ceil(q.coin/3)};
 function risk(grade){
   if(!Free.active())return null;
   const luck=Math.max(0,Stats.values()[4]);
   return {chance:Math.max(5,12+4*grade-Math.floor(luck/2)),cap:Math.max(50,100-Math.floor(luck/2))}
 }
 function lost(t,percent){
   if(!t.risk)return fee(t.bill);
   const amount=n=>Math.ceil((n||0)*percent/100);
   const {ore,herb,parts}=t.bill;
   if(!ore&&!herb&&!parts.length)return {coin:amount(t.bill.coin)};
   return {ore:amount(ore),herb:amount(herb),parts:parts.map(x=>({...x,n:amount(x.n)}))}
 }
 function warning(t){
   if(!t.risk)return costText(fee(t.bill));
   const low=costText(lost(t,50)),high=costText(lost(t,t.risk.cap));
   return low===high?low:low+' đến '+high
 }
 const available=()=>mode==='play'&&alive()&&!Road.compulsory()&&!s.battle&&!s.outcome16&&!s.victory18;
 const row=(ids,count)=>'<ol class="blueprintMarks">'+Array.from({length:count},(_,i)=>{
   const mark=marks[ids[i]];
   return '<li>'+(mark?'<b aria-hidden="true">'+mark[1]+'</b><span>'+mark[0]+'</span>':'<span>Ô '+(i+1)+'</span>')+'</li>'
 }).join('')+'</ol>';
 function show(t,next=''){
   const preview=t.picks===null,result=t.result,count=t.pattern.length;
   const scroll=dlg.open&&modal==='blueprint'?dlg.scrollTop:0;
   const choices=marks.slice(0,count+1).map(([label,symbol],i)=>btn('blueprintPick:'+i,
     '<b aria-hidden="true">'+symbol+'</b><span>'+label+'</span>','','blueprintPick',t.picks?.includes(i))).join('');
   const body=result?'<section class="blueprintResult" role="status"><h3>'+esc(result.t)+'</h3><p>'+esc(result.body)+'</p></section>':
     '<dl class="blueprintCosts"><div><dt>Thành công</dt><dd>'+esc(costText(t.bill))+'</dd></div><div><dt>Thất bại</dt><dd>'+
     esc(warning(t))+'</dd></div></dl>'+
     (t.risk?'<p>Đúng dấu vẫn có '+t.risk.chance+'% hỏng. Sai dấu chắc chắn hỏng. Hao 50–'+t.risk.cap+'% nguyên liệu theo Khí vận, làm tròn lên từng loại.</p>':'')+
     '<h3>'+(preview?'Mẫu trên bản vẽ':'Dấu đã dập · '+t.picks.length+'/'+count)+'</h3>'+
     '<p>'+Gear.tier[t.grade]+' · '+(preview?'Nhớ '+count+' dấu từ trái sang phải, từng hàng một. Bắt đầu sẽ che mẫu.':'Dập lại '+count+' dấu theo thứ tự. Có thể lùi dấu trước khi chốt.')+'</p>'+
     row(preview?t.pattern:t.picks,count)+(preview?'':'<div class="blueprintChoices">'+choices+'</div>');
   modal='blueprint';
   dlg.innerHTML='<div class="spread modalHead"><h2 id="blueprintHeading">Chế tác bản vẽ</h2>'+ib('close','close','Đóng')+'</div>'+
     '<section class="handcraft blueprint"><header>'+t.art+'<div><h3>'+esc(t.name)+'</h3>'+
     '<small>Giữ bản vẽ sau mỗi lượt · Không tốn năm</small></div></header>'+
     (t.quenched&&preview?'<span class="quench15" aria-label="Đã tôi cứng phôi"></span>':'')+body+
     '<footer class="blueprintActions">'+btn('blueprintBack','Quay lại','back')+(result?'':
       preview?btn('blueprintStart','Bắt đầu','','primary'):
         btn('blueprintUndo','Lùi một dấu','','',!t.picks.length)+
         btn('blueprintSubmit','Chốt chế tác','','primary',t.picks.length!==count))+'</footer></section>';
   if(dlg.getAttribute('aria-labelledby')!=='blueprintHeading'){
     dlg.setAttribute('aria-labelledby','blueprintHeading');
     dlg.addEventListener('close',()=>{
       if(!dlg.open&&dlg.getAttribute('aria-labelledby')==='blueprintHeading')dlg.removeAttribute('aria-labelledby')
     },{once:true})
   }
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=scroll;
   const focus=next&&dlg.querySelector('[data-do="'+next+'"]:enabled');
   (focus||dlg.querySelector(result?'[data-do=blueprintBack]':preview?'[data-do=blueprintStart]':
     t.picks.length===count?'[data-do=blueprintSubmit]':'.blueprintPick:enabled'))?.focus()
 }
 function open(options){
   if(!available())return false;
   const bill=options.quote();
   if(!bill||bill.lock)return false;
   const count=2+options.grade;
   const pool=Array.from({length:count+1},(_,i)=>i);
   const pattern=Array.from({length:count},()=>pool.splice(rand(pool.length),1)[0]);
   trial={...options,owner:s,pattern,picks:null,risk:risk(options.grade),bill:{coin:bill.coin||0,ore:bill.ore||0,herb:bill.herb||0,parts:bill.parts||[]}};
   show(trial);return true
 }
 function submit(t){
   const fresh=t.quote();
   if(!fresh||fresh.lock||cost(t.bill).length!==cost(fresh).length||!cost(t.bill).every((n,i)=>n===cost(fresh)[i])){
     t.result={t:'Chưa chế tác',body:fresh?.reason||'Điều kiện đã đổi. Mở lại bản vẽ để xem công thức.'};
     return
   }
   // A failed write must retry the same outcome and resource loss.
   if(t.risk&&!t.roll)t.roll={bad:rand(100)<t.risk.chance,percent:50+rand(t.risk.cap-49)};
   const success=t.picks.every((id,i)=>id===t.pattern[i])&&!t.roll?.bad;
   t.result=tradeOnce(()=>{
     let receipt;
     if(success)receipt=t.finish();
     else{
       const loss=lost(t,t.roll?.percent);
       if(!Mining.spend(loss.parts||[]))return false;
       apply(Object.fromEntries(resources.filter(key=>loss[key]).map(key=>[key,-loss[key]])));
       receipt={t:'Chế tác hỏng · '+t.name,body:'Hao '+costText(loss)+'. Bản vẽ vẫn giữ.'};
       log(receipt.t,receipt.body)
     }
     if(receipt&&t.record)s.lastNotice=receipt;
     return receipt
   });
   if(t.result===null)return false;
   if(!t.result){t.result={t:'Chưa chế tác',body:'Điều kiện đã đổi. Mở lại bản vẽ để thử lại.'};return}
   t.record?.(t.result);
   render()
 }
 function go(action,i){
   if(!action.startsWith('blueprint'))return false;
   const t=trial;
   if(!t||t.owner!==s||!dlg.open||modal!=='blueprint'||!available())return true;
   if(action==='blueprintBack'){
     trial=null;
     t.back(t.result);
     return true
   }
   if(t.result)return true;
   if(action==='blueprintStart'&&t.picks===null)t.picks=[];
   else if(t.picks===null)return true;
   else if(action==='blueprintPick'&&sane(i,t.pattern.length+1)&&t.picks.length<t.pattern.length&&!t.picks.includes(i))t.picks.push(i);
   else if(action==='blueprintUndo')t.picks.pop();
   else if(action==='blueprintSubmit'&&t.picks.length===t.pattern.length){if(submit(t)===false)return true}
   else return true;
   show(t,action==='blueprintUndo'?action:'');
   return true
 }
 return {open,go}
})();

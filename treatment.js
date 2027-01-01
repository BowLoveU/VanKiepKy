'use strict';
const Treatment=(()=>{
 const fmt=n=>n.toLocaleString('vi-VN');
 let patient,shown;
 const active=()=>dlg.open&&modal==='treatment';
 const field=()=>el('treatmentBudget');

 function quote(){
   const level=Number(dlg.querySelector('input[name="treatmentLevel"]:checked').value);
   const budget=level?2*Math.ceil(s.max*level/100):field().valueAsNumber;
   return care(budget)
 }

 function update(next=quote()){
   shown=next;
   const custom=dlg.querySelector('input[name="treatmentLevel"]:checked').value==='0';
   field().parentElement.hidden=!custom;
   el('treatmentVital').textContent=fmt(s.hp)+' / '+fmt(s.max);
   el('treatmentFunds').textContent=fmt(s.coin)+' linh thạch';
   el('treatmentQuote').textContent=next.lock||
     'Hồi '+fmt(next.amount)+' sinh lực · Trả '+fmt(next.cost)+' linh thạch';
   el('treatmentConfirm').disabled=!!next.lock
 }

 function open(){
   if(mode!=='play'||document.querySelector('dialog[open]')||care().lock)return false;
   patient=s;
   modal='treatment';
   dlg.setAttribute('aria-labelledby','treatmentTitle');
   dlg.innerHTML=`<section class="treatment">
     <header class="modalHead"><h2 id="treatmentTitle">Dưỡng thương</h2></header>
     <div class="treatmentStats">
       <span>Sinh lực <b id="treatmentVital"></b></span>
       <span>Hiện có <b id="treatmentFunds"></b></span>
     </div>
     <fieldset class="treatmentChoices">
       <legend>Bạn muốn sử dụng bao nhiêu linh thạch để chữa thương?</legend>
       ${[10,50,100,0].map(level=>`<label>
         <input type="radio" name="treatmentLevel" value="${level}" ${level===10?'checked autofocus':''}>
         <span>${level?'Hồi phục '+level+'% máu':'Chọn tự do'}</span>
       </label>`).join('')}
     </fieldset>
     <label class="treatmentBudget" hidden>
       Ngân sách linh thạch
       <input id="treatmentBudget" type="number" inputmode="numeric" min="2" step="1"
         autocomplete="off" aria-describedby="treatmentQuote">
     </label>
     <div class="treatmentPreview">
       <p id="treatmentQuote" role="status"></p>
       <small>Mỗi điểm sinh lực tốn 2 linh thạch · 1 tháng · Nhận ${1+has(21)} linh đan</small>
     </div>
     <div class="treatmentActions">
       <button type="button" data-do="treatmentCancel">Hủy</button>
       <button type="button" id="treatmentConfirm" data-do="treatmentConfirm" class="primary">Xác nhận dưỡng thương</button>
     </div>
   </section>`;
   update();
   dlg.showModal();
   dlg.scrollTop=0;
   return true
 }

 function go(id,i){
   if(id==='treatmentOpen'){open();return true}
   if(id!=='treatmentCancel'&&id!=='treatmentConfirm')return false;
   if(!active())return true;
   if(id==='treatmentCancel'||s!==patient||mode!=='play'){dlg.close();return true}
   const next=quote();
   if(next.lock||next.cost!==shown.cost){update(next);return true}
   dlg.close();
   Desk.finishTreatment(next.cost);
   return true
 }

 dlg.addEventListener('change',e=>{
   if(active()&&s===patient&&e.target.name==='treatmentLevel')update()
 });
 dlg.addEventListener('input',e=>{
   if(active()&&s===patient&&e.target===field())update()
 });
 dlg.addEventListener('close',()=>{
   if(active())return;
   if(dlg.getAttribute('aria-labelledby')==='treatmentTitle')dlg.removeAttribute('aria-labelledby');
   if(modal==='treatment')modal='';
   patient=shown=null
 });

 return {open,go}
})();

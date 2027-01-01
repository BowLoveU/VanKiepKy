'use strict';
const BattleJournal=(()=>{
 const pageSize=16;
 const number=n=>n.toLocaleString('vi-VN');
 const causes=['','Trần','Tàn Đăng','Mượn Mệnh','Lớp cứu','Đã gục'];
 function hit(b,raw,notes,record){
   const hp=b.hp,allowed=HeavenWard.cap(b,raw),wasBroken=b.lampBroken;
   const shown=HeavenWard.receive(b,raw,notes),loss=hp-b.hp;
   const source=!wasBroken&&b.lampBroken?2:HeavenWard.waiting(b)?3:loss<Math.min(hp,allowed)?4:loss<allowed?5:0;
   record.push([loss,raw-allowed,allowed-loss,source]);
   return shown
 }
 function store(b,record){
   const turn=b.turn+1;
   (b.sequences??={})[turn]=record;
   for(const n in b.sequences)if(+n<=turn-300)delete b.sequences[n]
 }
 function valid(b){
   if(!b||b.sequences===undefined)return true;
   return b.sequences&&typeof b.sequences==='object'&&!Array.isArray(b.sequences)&&Object.entries(b.sequences).every(([n,rows])=>
     String(+n)===n&&+n>0&&+n<=b.turn&&+n>b.turn-300&&Array.isArray(rows)&&rows.length<=11&&rows.every(r=>Array.isArray(r)&&r.length===4&&r.every(i=>Number.isSafeInteger(i)&&i>=0)&&r[3]<causes.length))
 }
 function breakdown(b,n){
   const hits=b.sequences?.[n];
   if(!hits?.length)return '';
   const sum=hits.reduce((acc,row)=>acc+row[0],0);
   return '<details class="hitSteps"><summary>'+hits.length+' nhát · Mất '+number(sum)+' máu</summary><ol>'+
    hits.map(([lost,cap,saved,cause])=>'<li>'+[number(lost)+' máu',cap?'Trần chặn '+number(cap):'',saved?causes[cause]+' · '+number(saved):''].filter(Boolean).join(' · ')+'</li>').join('')+'</ol></details>'
 }
 function rows(b,line,center=b.turn){
   const list=b.rounds||[],start=Math.max(0,Math.min(list.length-pageSize,b.turn-center-Math.floor(pageSize/2)));
   return list.slice(start,start+pageSize).map((r,i)=>line(r,b.turn-start-i,b)).reverse().join('')
 }
 function controls(b){
   const n=b.rounds?.length;
   if(!n||n<=pageSize)return '';
   const min=b.turn-n+1;
   return '<form class="journalFind"><label>Tìm lượt <input aria-label="Số lượt hoặc lời ghi" type="search" name="turn" autocomplete="off" placeholder="'+min+'–'+b.turn+' hoặc từ…"></label>'+
    '<button>Tìm tiếp</button><button type="button" data-journal="copy">Chép cả trận</button><output aria-live="polite"></output></form>'
 }
 function jump(n,b,line){
   const list=app.querySelector('.duelNotes');
   if(!list||!b||!sane(n,100000)||n>b.turn||n<=b.turn-b.rounds.length)return;
   if(!list.querySelector('[data-turn="'+n+'"]')){
     list.querySelectorAll(':scope > [data-turn]').forEach(e=>e.remove());
     list.insertAdjacentHTML('afterbegin',rows(b,line,n))
   }
   const target=list.querySelector('[data-turn="'+n+'"]');
   list.querySelectorAll('.markedTurn').forEach(el=>el.classList.remove('markedTurn'));
   list.querySelectorAll('[data-turn="'+n+'"]').forEach(el=>el.classList.add('markedTurn'));
   const prior=list.querySelector('[data-turn="'+(n-1)+'"]');
   const offset=prior?Math.min(target.getBoundingClientRect().top-prior.getBoundingClientRect().top,Math.max(0,list.clientHeight-target.offsetHeight)):0;
   list.scrollTop+=target.getBoundingClientRect().top-list.getBoundingClientRect().top-offset-2;
   target.tabIndex=-1;target.focus({preventScroll:true})
 }
 function transcript(b){
   return b.rounds.map((note,i)=>{
     const n=b.turn-i;
     const detail=b.sequences?.[n]?.map(([hp,cap,rescue,kind])=>hp+' máu'+(cap?', trần chặn '+cap:'')+(rescue?', '+causes[kind]+' '+rescue:'')).join(' / ');
     return 'Lượt '+n+' · '+note+(detail?' — '+detail:'')
   }).reverse().join('\n')
 }
 app.addEventListener('submit',e=>{
   if(!e.target.matches('.journalFind'))return;
   e.preventDefault();
   const b=s.battle||s.victory18?.b,form=e.target;
   if(!b)return;
   const q=form.elements.turn.value.trim().toLocaleLowerCase('vi');
   let n=Number(q);
   if(q&&!/^\d+$/.test(q)){
     const start=form.dataset.query===q&&form.dataset.at?b.turn-Number(form.dataset.at)+1:0;
     n=0;
     for(let i=0;i<b.rounds.length;i++){
       const index=(start+i)%b.rounds.length;
       if(b.rounds[index].toLocaleLowerCase('vi').includes(q)){n=b.turn-index;break}
     }
   }
   form.dataset.query=q;
   const found=q&&n>b.turn-b.rounds.length&&n<=b.turn;
   form.querySelector('output').textContent=found?'Lượt '+n:'Không tìm thấy';
   if(found){form.dataset.at=n;jump(n,b,Auto.roundLine)}
   else delete form.dataset.at
 });
 app.addEventListener('click',async e=>{
   const form=e.target.closest('[data-journal="copy"]')?.form;
   if(!form)return;
   const text=transcript(s.battle||s.victory18.b);
   try{
     await navigator.clipboard.writeText(text);
     form.querySelector('output').textContent='Đã chép chiến báo.'
   }catch{
     const field=form.querySelector('textarea')||document.createElement('textarea');
     field.readOnly=true;field.setAttribute('aria-label','Chép chiến báo');
     field.value=text;form.append(field);field.select()
   }
 });
 return {valid,hit,store,breakdown,rows,controls,jump,transcript}
})();

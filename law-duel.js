'use strict';
const LawDuel=(()=>{
 const starts=new WeakMap();
 function opening(b){
   if(!b.mandate22)return '';
   const rows=LawMandate.pair(b),now=performance.now();
   if(!starts.has(b)){
     if(b.turn)return '';
     starts.set(b,now)
   }
   const elapsed=now-starts.get(b);
   if(elapsed>=4800)return '';
   return rows.map((side,i)=>{
     const active=side.filter(e=>!e.reason&&[1,2].includes(e.group));
     const beat=Math.min(700,4600/active.length);
     return active.map((e,j)=>'<span class="lawFlash side'+i+'" style="--delay:'+(beat*j-elapsed)+'ms;--beat:'+beat+'ms">'+e.name+' · '+e.rank+'</span>').join('')
   }).join('')
 }
 function limitText(row,other){
   if(row.id<41)return '';
   if(!other)return 'Ngoài trận giao đấu';
   if(row.id===49)return other.next?'Đợi vòng '+(other.round+other.next):'Cấm tuyệt đối ở vòng này';
   if(row.id===50)return 'Cấm tuyệt đối';
   if(row.id===45||row.id===46)return 'Bảo hộ · Không giải được cấm tuyệt đối';
   const key=[41,43,47].includes(row.id)?'heal':'shield';
   if(other[key+'Stopped'].includes(row.id))return 'Bị '+other[key+'Guard']+' hóa giải';
   const source=other[key+'Source'];
   if(source===row.id)return row.id>=47?'Đang cấm tuyệt đối':'Đang vận';
   return row.id>=47&&source!==49?'Chờ đủ điều kiện':'Đang có hiệu ứng mạnh hơn'
 }
 function ledger(seals){
   if(!seals.some(x=>x.items.length))return '';
   const detail=seals.map(({items},i)=>{
     const text=items.map(x=>'<li><b>'+x.name+'</b> · '+x.detail+'</li>').join('');
     return '<div><h4>'+(i?'Đối thủ':'Ngươi')+'</h4><ul>'+(text||'<li>Không bị hạn chế.</li>')+'</ul></div>'
   }).join('');
   return '<section class="sealLedger"><h3>Khắc chế · Vòng '+seals[0].state.round+'</h3>'+detail+'</section>'
 }
 function list(sides,b,seals){
   const section=sides.map((rows,i)=>{
     const style=LawMandate.wards(sides,b.law18,b.style19)[i].find(x=>x.style);
     const body=rows.slice().sort((a,b)=>Number([1,2].includes(b.group))-Number([1,2].includes(a.group))).map(e=>{
       const used=(e.id===37||e.id===38)&&b[i?'foeLife22':'heroLife22'];
       const state=e.reason||limitText(e,seals?.[1-i].state)||(used?'Đã cứu mạng':e.group===1||e.group===2?'Đang vận':'Ngoài trận');
       return '<article class="'+(e.reason?'mutedLaw':'')+'"><b>'+e.name+' · Bậc '+e.rank+'</b><small>'+state+'</small><p>'+e.text+'</p></article>'
     }).join('');
     return '<section><h3>'+(i?'Đối thủ':'Bản thân')+'</h3>'+(style?'<p><b>'+style.name+'</b> · '+style.text+'</p>':'')+(body||'<p>Chưa vận pháp tắc.</p>')+'</section>'
   }).join('');
   return '<div class="lawDuel">'+section+'</div>'
 }
 function button(b){
   if(!b.mandate22)return RealmLaws.banner(b.law18,b.style19);
   const all=LawMandate.pair(b);
   if(!all.some(rows=>rows.length))return '';
   const styles=LawMandate.wards(all,b.law18,b.style19).flatMap((rows,i)=>rows.filter(x=>x.style).map(x=>(i?'Địch':'Ngươi')+' · '+x.name));
   const seals=[0,1].map(i=>BattleStatuses.seals(b,i));
   const summary=seals.map(({items},i)=>items.length?'<small class="sealBrief">'+(i?'Địch':'Ngươi')+' · '+items.map(x=>x.name).join(' · ')+'</small>':'').join('');
   const label='Pháp tắc · '+all.map(a=>a.filter(x=>!x.reason&&[1,2].includes(x.group)).length).join(' đấu ')+' · '+(summary?'Vòng '+seals[0].state.round:'Xem hai bên');
   const content='<span>'+label+summary+'</span>';
   return '<div class="lawOmen">'+btn('lawReview',content,'book')+(styles.length?'<small>'+styles.join(' / ')+'</small>':'')+'</div>'
 }
 function show(b){
   modal='lawReview';
   const seals=[0,1].map(i=>BattleStatuses.seals(b,i));
   dlg.innerHTML='<header class="spread modalHead"><h2>Pháp tắc hai bên</h2>'+ib('close','close','Đóng')+'</header>'+ledger(seals)+
     '<p>Luật thường cùng hiệu ứng, bậc cao áp chế bậc thấp. Ngang bậc cùng vận. Cấm tuyệt đối vượt bảo hộ. Sát thương thật xuyên khiên và Thiên Hộ.</p>'+list(LawMandate.pair(b),b,seals);
   dlg.showModal();dlg.scrollTop=0
 }
 return {opening,list,button,show}
})();

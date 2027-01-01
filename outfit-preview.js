'use strict';
// Preview only. A slot change alters the item's own bonuses and any power that reads them.
const OutfitPreview=(()=>{
 const signed=n=>(n>0?'+':'')+n;
 function power(raw,worn){
   const pair=GearGrades.harmony(worn);
   const harmony=raw.map(n=>pair?Math.floor(n*112/100)-n:0);
   return {harmony,total:raw.map((n,i)=>n+harmony[i]+(i===2&&worn[5]===28?RealmGear.deer():0))}
 }
 // Reuse only the worn pieces' raw power. RealmGear.calc reads level, attack and
 // max HP alongside the six stats. Pair and deer bonuses remain live per preview.
 let base;
 function wornPower(worn,stats,calc){
   const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
   if(base&&base.root===s.root&&base.level===s.level&&base.atk===s.atk&&base.max===s.max&&
      same(worn,base.worn)&&same(stats,base.stats))return base;
   const raw=[0,0,0];
   const values=worn.map(id=>{
     if(id<0)return 0;
     const item=Gear.items[id],value=calc(item,stats);
     raw[item[5]]+=value;
     return value
   });
   base={root:s.root,level:s.level,atk:s.atk,max:s.max,worn:worn.slice(),stats,raw,values};
   return base
 }
 function compute(j,id,remove,calc,secondary){
   const {worn}=s.pack,next=worn.slice(),prev=next.indexOf(id);
   if(prev>=0)next[prev]=-1;
   next[j]=remove?-1:id;
   const from=Stats.values(),after=from.slice(),changed=[0,0,0];
   const {raw,values}=wornPower(worn,from,calc);
   for(const [k,old] of worn.entries()){
     if(old===next[k])continue;
     if(old>=0)changed[Gear.items[old][5]]-=values[k];
     const loss=Gear.mods([old]),gain=Gear.mods([next[k]]);
     for(let n=0;n<after.length;n++)after[n]+=gain[n]-loss[n]
   }
   const direct=changed.slice();
   for(const [k,key] of next.entries()){
     if(key<0)continue;
     const it=Gear.items[key],main=it[4],extra=it[1]===0?secondary(key):main;
     if(worn[k]!==key){
       const value=calc(it,after);
       direct[it[5]]+=value;changed[it[5]]+=value
     }else if(from[main]!==after[main]||from[extra]!==after[extra]){
       changed[it[5]]+=calc(it,after)-values[k]
     }
   }
   const before=power(raw,worn),future=power(raw.map((n,k)=>n+changed[k]),next);
   const harmony=before.harmony.map((n,k)=>future.harmony[k]-n);
   return {next,prev,after,direct,harmony,from:[...from,...before.total],to:[...after,...future.total]}
 }
 function summary({direct,harmony,from,to}){
   const rows=['công','thủ','hồi'].map((name,i)=>{
     const n=to[6+i]-from[6+i],rest=n-direct[i]-harmony[i];
     if(!n&&!direct[i]&&!harmony[i])return '';
     return '<span>'+name+' · Món '+signed(direct[i])+' · Song bội '+signed(harmony[i])+
       (rest?' · Khác '+signed(rest):'')+' → <b>'+signed(n)+'</b></span>'
   }).join('');
   return rows?'<div class="outfitSummary">'+rows+'</div>':''
 }
 function sources(k){
   const current=Stats.values()[k];
   const opening=k===1?s.battle?.flow22?.mine:undefined;
   const actual=opening??current;
   const rows=[['Căn bản và thiên phú',Stats.base(s)[k]],['Cảnh giới',s.level],['Tông môn',Orders.boost(k)],
     ['Tu học',s.chron?.study[k]||0],['Điểm đã phân',s.points27?.[k]||0],['Linh căn',k===2?s.root27||0:0]];
   const pieces=[];
   for(const id of s.pack.worn){
     if(id<0)continue;
     const item=Gear.items[id],n=Gear.mods([id])[k];
     if(!n)continue;
     const raw=RealmGear.attributeHundredths(GearGrades.weights(item)[k],item);
     const extra=s.pack.temper?.[id]===k?' + 1 tôi luyện':GemArts.fixed(id).includes(k)?' + 1 Tiên thạch':'';
     const detail=(raw/100).toLocaleString('vi-VN')+(raw%100?' → '+Math.round(raw/100):'')+extra;
     pieces.push({id,n,name:item[0],detail})
   }
   if(actual!==current)rows.push(['Chênh lệch lúc vào trận',actual-current]);
   const line=(name,n)=>'<p data-points="'+n+'">'+name+' <b>'+signed(n)+'</b></p>';
   return '<div class="outfitSources">'+rows.filter(r=>r[1]).map(([name,n])=>line(name,n)).join('')+
     pieces.map(({id,n,name,detail})=>'<div data-points="'+n+'">'+
       (s.battle?'<b>'+name+' · '+signed(n)+'</b>':btn('traceGear:'+id,name+' · '+signed(n),'bag'))+
       '<small>'+(Gear.items[id][2]>=3?'Sau khi tính cảnh giới':'Chỉ số cố định')+' · '+detail+'</small></div>').join('')+
     '<small>Công pháp và hiệu ứng tạm thời không cộng trực tiếp vào '+Stats.names[k]+'.</small>'+
     (opening===undefined?'':'<small>Thứ tự ra tay dùng điểm lúc mở trận. Thân pháp hiện tại để tính né đòn · '+current+'.</small>')+
     '<strong>Tổng '+Stats.names[k]+' · '+actual+'</strong></div>'
 }
 function go(action,k){
   if(action!=='traceStat'&&action!=='traceGear')return false;
   if(!alive()||s.battle&&(action!=='traceStat'||k!==1||dlg.open))return true;
   if(action==='traceGear'){
     const slot=s.pack.worn.indexOf(k);
     if(slot>=0&&k>=0&&dlg.open&&modal==='traceStat'){
       const stat=Number(dlg.querySelector('.outfitSources').dataset.stat),top=dlg.scrollTop;
       Gear.open(slot,k);
       const back=document.createElement('button');
       back.type='button';back.textContent='Quay lại · '+Stats.names[stat];
       back.onclick=()=>{
         go('traceStat',stat);
         dlg.scrollTop=top;
         dlg.querySelector('[data-do="traceGear:'+k+'"]')?.focus({preventScroll:true})
       };
       dlg.querySelector('.modalHead').after(back);back.focus()
     }
     return true
   }
   if(!sane(k,6))return true;
   modal='traceStat';
   dlg.setAttribute('aria-labelledby','traceHeading');
   dlg.innerHTML='<div class="spread modalHead"><h2 id="traceHeading">'+Stats.names[k]+'</h2>'+ib('close','close','Đóng')+'</div>'+sources(k);
   dlg.querySelector('.outfitSources').dataset.stat=k;
   dlg.addEventListener('close',()=>{if(dlg.getAttribute('aria-labelledby')==='traceHeading')dlg.removeAttribute('aria-labelledby')},{once:true});
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=0;dlg.querySelector('button')?.focus();
   return true
 }
 return {compute,summary,sources,go}
})();

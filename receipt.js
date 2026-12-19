'use strict';
// Snapshot the origin before dispatch. Save the return address with the result so a reload is safe.
const Receipt=(()=>{
 let before=null;
 function pending(){return mode==='play'&&s&&alive()&&!s.battle&&!!(s.outcome16||s.victory18)}
 function refuse(){
   notify('Hãy hoàn thành việc đang làm');
   el('notice').classList.add('unfinished21');el('notice').setAttribute('role','alert')
 }
 function blocked(id){
   if(mode==='play'&&s?.wander?.scene24&&alive()&&!s.battle&&!pending())
     return !['wildPick','wanderPick','pledge','sound','theme','full','help','close'].includes(id);
   return pending()&&!['finishOutcome','confirmOutcome','revealRoll','confirmFight','close','sound','theme','full'].includes(id)
 }
 const scroll=()=>['.deskBody','.paper','.routeScroll21'].map(sel=>app.querySelector(sel)?.scrollTop||0);
 function begin(id){
   if(blocked(id)){refuse();return false}
   if(mode==='play'&&s&&!pending()){
     if(id!=='accept'&&id!=='roll27'||before?.player!==s)before={player:s,tab:Desk.currentTab(),at:scroll(),first:s.log[0],age:s.age}
   }
   return true
 }
 const pages=['train','study','work','guild','folk','manual','map','heart','haven','wander','roam','hero','bag','market','tales','plot','node','deep','journal'];
 function remember(){
   if(s?.battle&&before?.player===s&&!s.battle.origin21){
     s.battle.origin21={from21:before.tab==='wander'?'roam':pages.includes(before.tab)?before.tab:'roam',at21:before.at}
   }
   const x=s?.outcome16;
   if(!x||x.from21||before?.player!==s)return;
   const tab=before.tab;
   x.from21=tab==='wander'?'roam':pages.includes(tab)?tab:'roam';x.at21=before.at;
   const count=before.first?s.log.indexOf(before.first):s.log.length;
   if(count>1&&s.age>before.age){
     const rows=s.log.slice(0,Math.min(count,24)).reverse();
     if(/^(Xuất quan|Chuyên tu) · \d+ năm/.test(rows.at(-1).title))rows.pop();
     x.lines21=rows.map(l=>[l.age,l.title,l.body]);
   }
 }
 function restore(x){
   if(Array.isArray(x?.at21))['.deskBody','.paper','.routeScroll21'].forEach((sel,i)=>{
     const target=app.querySelector(sel);if(target&&Number.isFinite(x.at21[i]))target.scrollTop=x.at21[i]
   })
 }
 function target(x){
   let t=x?.from21||x?.destination||s.screen;
   if(t==='wander'||!pages.includes(t)||['tales','node','folk'].includes(t)&&!wMode()||['deep','plot'].includes(t)&&!seaMode()||t==='plot'&&s.sea.steps[s.land]>=3)t='roam';
   return t
 }
 const signed=n=>(n>0?'+':'')+n;
 function html(x,compact=false){
   const groups=new Map(),prose=[],misc=[],items=[];
   const add=(label,n,detail)=>{
     if(!groups.has(label))groups.set(label,{n:0,rows:[]});
     const g=groups.get(label);g.n+=n;g.rows.push(detail+'　'+signed(n))
   };
   const lines=Array.isArray(x.lines21)&&x.lines21.length&&x.lines21.every(a=>Array.isArray(a)&&Number.isInteger(a[0])&&typeof a[1]==='string'&&typeof a[2]==='string')?x.lines21:[[null,x.t,x.body]];
   let repeated=false,dice='';
   for(const [age,title,txt] of lines){
     let source=age!=null?age+' tuổi · ':'';
     let effect='Hành động',first=true;
     const roll=Ritual.unpack(txt,x.break32?'Đột phá':lines.length>1?title:'');
     dice+=roll.cards;
     const paragraphs=roll.rest.split('\n\n');
     if(paragraphs.length>1) {
       const extra=paragraphs.pop(),sep=extra.search(/[•·]/);
       if(!repeated)prose.push((sep<0?extra:extra.slice(0,sep)).trim());
       if(/^(Bế quan|Chuyên tu)/.test(title))repeated=true;
       if(sep>=0)paragraphs.push(extra.slice(sep+1))
     }
     for(let p of paragraphs.join(' · ').split(/\s*[•·]\s*/)){
       p=p.trim();
       if(!p||/^(?:(?:Mở|Vào|Đến) .*?(?:để trang bị|để học)|(?:Hoàn hảo|Thành công|Thất bại|Đạt|Trượt)\s*\((?:\d+\s*\/\s*\d+|gieo \d+, mốc \d+)\))/i.test(p))continue;
       if(/^Qua năm\s*:/i.test(p)){p=p.replace(/^Qua năm\s*:\s*/i,'');effect='Qua năm'}
       if(p==='Đốn ngộ'){effect=p;continue}
       let m=p.match(/^(.+?)\s*([+−-]\d+)\s*kinh nghiệm[.]?$/i);
       if(m){add('Kinh nghiệm',Number(m[2].replace('−','-')),source+m[1].replace(/\s*\(Công pháp\)/,'')+' · '+effect);continue}
       m=p.match(/^(Tu vi|Kinh nghiệm|Sinh lực|Linh thạch|Linh đan|Công đức|Công lực|Ngộ tính|Sen|Quặng|Máu tối đa|Nhục thân|Khí vận|Thân pháp|Thần thức|Căn cơ)\s*([+−-]\d+)[.]?$/i);
       if(m){add(m[1],Number(m[2].replace('−','-')),source+effect);continue}
       if(/^Hiệu suất tu vi/.test(p)&&lines.length>1)continue;
       if(/^Nhận |^Hệ (Kim|Mộc|Thủy|Hỏa|Thổ)\b/.test(p)){items.push(p);continue}
       if(first&&p.length>30&&!/^(Hiệu suất|Công trạng|Đủ sức)/.test(p)){
         if(/^(Bế quan|Chuyên tu)/.test(title)&&repeated)continue;
         if(/^(Bế quan|Chuyên tu)/.test(title))repeated=true;
         prose.push(p);first=false
       }else misc.push(p)
     }
   }
   const story=prose.flatMap(Reading.lines).map(p=>'<p class="telling17">'+Reading.inline(p,true)+'</p>').join('');
   const block=(k,list)=>list.length?'<div class="notes21"><b>'+k+'</b><span>'+[...new Set(list)].map(p=>Reading.inline(p)).join(' · ')+'</span></div>':'';
   const order=['Tu vi','Kinh nghiệm','Sinh lực','Linh thạch'];
   const rows=Array.from(groups).sort(([a],[b])=>(order.indexOf(a)+5)%5-(order.indexOf(b)+5)%5).map(([name,g])=>'<details><summary>'+esc(name)+' <strong class="'+(g.n<0?'minus21':'')+'">'+signed(g.n)+'</strong></summary>'+g.rows.map(row=>'<div>'+esc(row)+'</div>').join('')+'</details>').join('');
   if(compact)return '<div class="receipt21 combat21">'+dice+story+(rows?'<div class="totals21">'+rows+'</div>':'')+block('Vật phẩm',items)+block('Ghi chú',misc)+'</div>';
   return `<section class="receipt21" ><small>${icon('book')} ${esc(Road.at())}　·　${s.age} tuổi</small><h2>${esc(x.t)}</h2>${x.break32?Stage27.effect(x.break32):''}${dice}${story}
     ${rows?'<div class="totals21">'+rows+'</div>':''}${block('Vật phẩm',items)}${block('Ghi chú',misc)}
     ${btn('finishOutcome',x.guard32?'Đối mặt hộ vệ':'Xác nhận','next','primary')}</section>`
 }
 // One timeline across paragraphs and reward groups. Animations never change the saved outcome.
 function reveal(){
   const panel=app.querySelector('.receipt21');
   if(!panel||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const words=panel.querySelectorAll('.telling17 i');
   const groups=panel.querySelectorAll('.totals21 details,.notes21');
   const confirm=panel.querySelector('[data-do=finishOutcome]')||app.querySelector('.confirmFight18');
   const gap=Math.min(30,800/Math.max(1,words.length-1));
   words.forEach((word,i)=>word.style.setProperty('--at',Math.round(gap*i)+'ms'));
   const start=words.length?Math.round(gap*(words.length-1))+165:40;
   const step=Math.min(105,Math.round(560/Math.max(1,groups.length)));
   panel.style.setProperty('--line-start',start+'ms');
   groups.forEach((item,i)=>item.style.setProperty('--at',(start+i*step)+'ms'));
   if(confirm)confirm.style.setProperty('--at',(start+groups.length*step)+'ms');
   const container=panel.closest('.duelBox')||panel;
   container.classList.add('revealing211');
   // Clicking the narrative or blank space skips the reveal without confirming the turn.
   container.addEventListener('click',e=>{
     if(!e.target.closest('button,summary,details,a'))container.classList.remove('revealing211')
   });
 }
 return {begin,blocked,refuse,remember,restore,target,html,reveal}
})();

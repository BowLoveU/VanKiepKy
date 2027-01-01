'use strict';
// Snapshot the origin before dispatch. Save the return address with the result so a reload is safe.
const Receipt=(()=>{
 let before=null;
 function pending(){return mode==='play'&&s&&!s.battle&&!!(alive()&&s.outcome16||s.victory18)}
 function refuse(){
   notify('Hãy hoàn thành việc đang làm');
   el('notice').classList.add('unfinished21');el('notice').setAttribute('role','alert')
 }
 function blocked(id){
   if(mode==='play'&&s?.wander?.scene24&&alive()&&!s.battle&&!pending())
     return !['wildPick','wanderPick','pledge','sound','theme','full','help','close'].includes(id);
   return pending()&&!['finishOutcome','breakAfterRetreat','confirmOutcome','revealRoll','confirmFight','close','sound','theme','full'].includes(id)
 }
 const recent=entries=>{
   if(before?.player!==s||!before.first)return entries.findIndex(e=>e.age<s.age);
   return entries.indexOf(before.first)-1
 };
 const scroll=()=>['.deskBody','.paper','.routeScroll21'].map(sel=>app.querySelector(sel)?.scrollTop||0);
 // Return to the top when membership changes and a different hall replaces the old page.
 const membership=()=>SonMon.active()?s.sonMon.name:(s.w?.guild?.member??s.order20?.id);
 function begin(id){
   if(blocked(id)){refuse();return false}
   if(mode==='play'&&s&&!pending()){
     if(id!=='accept'&&id!=='roll27'||before?.player!==s){
       const journey=!!s.wander?.scene24||id==='choose'&&s.event!=null;
       before={player:s,tab:Desk.currentTab(),at:scroll(),first:s.log[0],time:Calendar22.stamp(),guild:membership(),journey}
     }
   }
   return true
 }
 const pages=['realms','train','study','work','guild','folk','manual','map','heart','haven','wander','roam','hero','bag','market','tales','plot','node','deep','journal'];
 function remember(){
   if(s?.battle&&before?.player===s&&!s.battle.origin21){
     s.battle.origin21={from21:before.tab==='wander'?'roam':pages.includes(before.tab)?before.tab:'roam',at21:before.at}
   }
   const x=s?.outcome16;
   if(!x||x.from21||before?.player!==s)return;
   if(before.journey)SeasonDial.defer(x);
   const tab=before.tab;
   x.from21=tab==='wander'?'roam':pages.includes(tab)?tab:'roam';x.at21=tab==='guild'&&membership()!==before.guild?[0,0,0]:before.at;
   const count=before.first?s.log.indexOf(before.first):s.log.length;
   if(count>1&&Calendar22.stamp()>before.time){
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
 // Effects share a separator with narrative fragments in both current and older logs.
 const systemNote=/^(?:Hiệu suất|Đủ sức đột phá|Không đủ|Chưa đủ|Đã đầy|Đã dùng|Còn thiếu|Hồi chiêu|Chính đạo|Ma đạo|Trung lập|Đã mở khóa|Giới hạn|Thời gian hồi|Lần sau \+|Hết lượt|Chờ \d|Hạn \d|Thanh danh hiện tại)/i;
 const sentence=/[.!?…][”»"’)]*$/u;
 const signed=n=>(n>0?'+':'')+n;
 const retreatReady=x=>x?.retreat32===true&&alive()&&!s.battle&&s.level<6&&Life.retreatFull()&&!Road.compulsory();
 function html(x,compact=false){
   const groups=new Map(),prose=[],closing=[],misc=[],items=[];
   const add=(label,n,detail)=>{
     if(!groups.has(label))groups.set(label,{n:0,rows:[]});
     const g=groups.get(label);g.n+=n;g.rows.push(detail+'　'+signed(n))
   };
   const lines=Array.isArray(x.lines21)&&x.lines21.length&&x.lines21.every(a=>Array.isArray(a)&&Number.isInteger(a[0])&&typeof a[1]==='string'&&typeof a[2]==='string')?x.lines21:[[null,x.t,x.body]];
   let repeated=false,dice='';
   for(const [age,title,txt] of lines){
     let source=age!=null?age+' tuổi · ':'';
     let effect='Hành động',after=false;
     const roll=Ritual.unpack(txt,x.break32?'Đột phá':lines.length>1?title:'');
     dice+=roll.cards;
     // An escort entry reports a delta followed by the current total. Never add the total.
     const body=roll.rest.replace(/Thanh danh ([+−-]?\d+)\s*·\s*(?=Chính đạo|Ma đạo|Trung lập)/g,'Thanh danh hiện tại $1 · ')
       .replace(/([.!?])\s+(?=Thanh danh [+−-]\d)/g,'$1 · ');
     const paragraphs=body.split('\n\n');
     if(paragraphs.length>1&&/^(Bế quan|Chuyên tu)/.test(title)) {
       const extra=paragraphs.pop(),sep=extra.search(/[•·]/);
       if(!repeated)prose.push((sep<0?extra:extra.slice(0,sep)).trim());
       repeated=true;
       if(sep>=0)paragraphs.push(extra.slice(sep+1))
     }
     for(let p of paragraphs.join(' · ').split(/\s*[•·]\s*/)){
       p=p.trim();
       if(!p||/^(?:(?:Mở|Vào|Đến) .*?(?:để trang bị|để học)|(?:Hoàn hảo|Thành công|Thất bại|Đạt|Trượt)\s*\((?:\d+\s*\/\s*\d+|gieo \d+, mốc \d+)\))/i.test(p))continue;
       if(/^(Lĩnh ngộ |Gặp lại .+, nhận 1 giọt Đạo mặc)/.test(p)){items.push(p);continue}
       if(/^Qua năm\s*:/i.test(p)){p=p.replace(/^Qua năm\s*:\s*/i,'');effect='Qua năm'}
       if(p==='Đốn ngộ'){effect=p;continue}
       let m=p.match(/^(.+?)\s*([+−-]\d+)\s*kinh nghiệm[.]?$/i);
       if(m){after=true;add('Kinh nghiệm',Number(m[2].replace('−','-')),source+m[1].replace(/\s*\(Công pháp\)/,'')+' · '+effect);continue}
       m=p.match(/^(Tu vi|Kinh nghiệm|Sinh lực|Linh thạch|Thiên ngọc|Linh tủy|Linh đan|Công đức|Công lực|Ngộ tính|Sen|Quặng|Máu tối đa|Nhục thân|Khí vận|Thân pháp|Thần thức|Căn cơ|Thanh danh|Cống hiến|Công trạng)\s*([+−-]\d+)[.]?$/i);
       if(m){after=true;add(m[1],Number(m[2].replace('−','-')),source+effect);continue}
       if(/^Hiệu suất tu vi/.test(p)&&lines.length>1)continue;
       if(/^(?:Nhận |Hệ (?:Kim|Mộc|Thủy|Hỏa|Thổ)(?:\s|$))/.test(p)&&!/[.!?…]\s/.test(p)){after=true;items.push(p);continue}
       if(systemNote.test(p)||(!sentence.test(p)&&p.length<=30)){
         misc.push(p);
         continue
       }
       if(!after&&/^(Bế quan|Chuyên tu)/.test(title)){
         if(repeated)continue;
         repeated=true
       }
       (after?closing:prose).push(p)
     }
   }
   const decision=!compact&&Wander.decision(x.t);
   const tell=(list,kind)=>list.flatMap(Reading.lines).map(p=>'<p class="'+kind+'">'+(decision?Reading.passage(p):Reading.inline(p))+'</p>').join('');
   const story=tell(prose,'telling17');
   const block=(k,list)=>list.length?'<div class="notes21"><b>'+k+'</b>'+[...new Set(list)].map(p=>'<span>'+Reading.inline(p)+'</span>').join('')+'</div>':'';
   const order=['Tu vi','Kinh nghiệm','Sinh lực','Linh thạch'];
   const rows=Array.from(groups).sort(([a],[b])=>(order.indexOf(a)+5)%5-(order.indexOf(b)+5)%5).map(([name,g])=>'<details><summary>'+esc(name)+' <strong class="'+(g.n<0?'minus21':'')+'">'+signed(g.n)+'</strong></summary>'+g.rows.map(row=>'<div>'+esc(row)+'</div>').join('')+'</details>').join('');
   const summary=(rows?'<div class="totals21">'+rows+'</div>':'')+block('Vật phẩm',items)+tell(closing,'telling17 aftermath')+block('Ghi chú',misc);
   if(compact)return '<div class="receipt21 combat21">'+dice+story+summary+'</div>';
   const canBreak=retreatReady(x);
   const choice=decision?'<p class="choice42">Ngươi đã chọn <b>'+esc(decision.option)+'</b></p>':'';
   const heading=decision?decision.title:x.t;
   return `<section class="receipt21" ><small>${icon('book')} ${esc(Road.at())}　·　${s.age} tuổi · Tháng ${Calendar22.current()+1}${QuietYears.windowView(x)}</small><h2>${esc(heading)}</h2>${choice}${x.break32?Stage27.effect(x.break32):''}${dice}${story}
     ${summary}
     ${canBreak?'<p>Tu vi đã đầy. Bế quan dừng tại đây, hãy đến Đột phá.</p>'+btn('breakAfterRetreat','Đột phá','mountain','primary'):''}
     ${btn('finishOutcome',x.guard32?'Đối mặt hộ vệ':canBreak?'Để sau':'Xác nhận','next',canBreak?'':'primary')}</section>`
 }
 function reveal(){
   const panel=app.querySelector('.receipt21');
   if(!panel)return;
   const reward=panel.closest('details.reward18');
   if(reward){
     const entry=s.victory18;
     reward.ontoggle=()=>{
       if(!reward.open){Reading.finishIn(panel);return}
       Reading.result(panel,entry);reward.scrollIntoView({block:'nearest'})
     }
   }else Reading.result(panel,s.outcome16)
 }
 return {recent,begin,blocked,refuse,remember,restore,target,html,reveal,retreatReady}
})();

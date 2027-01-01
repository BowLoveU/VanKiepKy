'use strict';
const LawInsight=(()=>{
 const sources={
   encounter:['Thành công khi gặp cơ duyên trên đường',12],
   practice:['Bế quan có tăng tu vi',10],
   haven:['Chăm sóc Phúc địa',15],
   manual:['Chuyên tu công pháp',18]
 };
 const open=()=>s?.level>=5;
 const rank=id=>open()?s.lawInsight22?.ranks[id]||0:0;
 const learned=()=>open()?Object.entries(s.lawInsight22?.ranks||{}).map(([key,n])=>({id:Number(key),rank:n})):[];
 const known=id=>Number.isInteger(id)&&LawMandate.catalog().some(a=>a.id===id);
 const chance=source=>Math.min(75,sources[source][1]+Math.floor(Stats.values()[3]/2));
 function offer(source){
   if(!open()||!Object.hasOwn(sources,source)||rand(100)>=chance(source))return '';
   const x=s.lawInsight22??={ranks:{},marks:0};
   x.marks++;
   return ' · Tinh ấn +1 · Mở Thần thông → Pháp tắc để cảm ngộ.'
 }
 function valid(r){
   const x=r.lawInsight22;
   if(x===undefined)return true;
   if(!x||r.level<5||!Number.isSafeInteger(x.marks)||x.marks<0||!x.ranks||typeof x.ranks!=='object'||Array.isArray(x.ranks))return false;
   if(!Object.entries(x.ranks).every(([k,v])=>String(Number(k))===k&&known(Number(k))&&Number.isSafeInteger(v)&&v>0))return false;
   const t=x.trial;
   return t===undefined||!!t&&known(t.id)&&LawConstellation.valid(t,x.ranks[t.id]||0)
 }
 let owner,group=1;
 function entry(){
   if(!open())return '';
   return '<div class="lawEntry"><span><b>Cảm ngộ · '+learned().length+' pháp tắc</b> · '+(s.lawInsight22?.marks||0)+' tinh ấn</span>'+
     btn('lawVisit',s.lawInsight22?.trial?'Giải tiếp tinh đồ':'Mở tinh đồ','shard')+'</div>'
 }
 function roster(){
   const groups=RealmLaws.groups,all=LawMandate.catalog(),marks=s.lawInsight22?.marks||0;
   const filters=[...groups,'Đã ngộ'].map((name,i)=>'<button data-do="lawFilter:'+i+'" aria-pressed="'+(group===i)+'">'+name+'</button>').join('');
   const list=all.filter(a=>group===groups.length?rank(a.id):a.group===group);
   const rows=list.map(a=>{
     const n=rank(a.id),complete=a.id>=47&&n>0,action=n?'Nâng bậc '+(n+1):'Cảm ngộ';
     return '<article><header><b>'+a.name+'</b><small>'+(n?'Bậc '+n:'Chưa ngộ')+'</small></header><p>'+a.text+'</p>'+
       (complete?'<small>Đã ngộ · Hiệu lực tuyệt đối</small>':btn('lawBegin:'+a.id,action+' · 1 ấn','','',!marks,action+' '+a.name+' · 1 tinh ấn'))+'</article>'
   }).join('');
   return '<nav aria-label="Lọc pháp tắc">'+filters+'</nav><div class="lawRoster">'+(rows||'<p>Chưa ngộ pháp tắc nào. Chọn một nhóm để xem tác dụng và mở tinh đồ.</p>')+'</div>'
 }
 function panel(message=''){
   if(!open())return '';
   if(owner!==s){owner=s;group=1}
   const x=s.lawInsight22,t=x?.trial,name=t&&LawMandate.catalog().find(a=>a.id===t.id).name;
   const title=t?name+' · Bậc '+(rank(t.id)+1):'Cảm ngộ Pháp tắc';
   const rates=Object.keys(sources).map(k=>'<li>'+sources[k][0]+' · '+chance(k)+'%</li>').join('');
   const tips='<details><summary>Tìm tinh ấn · Ngộ tính '+Stats.values()[3]+'</summary><p>Mỗi lần thành công nhận 1 ấn. Ngộ tính càng cao càng dễ gặp.</p><ul>'+rates+'</ul></details>';
   const intro=t?'':'<p>Chọn một pháp tắc. Vượt 3 chặng tinh đồ để lĩnh ngộ hoặc nâng bậc. Sai 2 lần trong cả thử thách sẽ mất ấn. Đổi tab vẫn giữ đường sao.</p>'+
     '<small>Pháp tắc đã ngộ theo ngươi suốt kiếp, tự phát huy theo công dụng.</small>'+tips+roster();
   return '<section class="lawInsight" aria-label="Cảm ngộ Pháp tắc"><header><h2 tabindex="-1">'+title+'</h2><b>✦ '+(x?.marks||0)+' tinh ấn</b></header>'+
     '<p role="status">'+message+'</p>'+(t?LawConstellation.panel(t):intro)+'</section>'
 }
 function check(x,t){
   const law=LawMandate.catalog().find(a=>a.id===t.id);
   if(LawConstellation.complete(t)){
     if(t.round<2){
       x.trial=LawConstellation.draw(t.id,rank(t.id),t.round+1,t.errors);
       return 'Đúng đường sao. Đọc lại hướng Bắc trước khi đi tiếp.'
     }
     x.ranks[t.id]=rank(t.id)+1;
     InnerWorld.releaseLearned(t.id);
     group=law.group;
     delete x.trial;
     const note='Đã ngộ '+law.name+' bậc '+rank(t.id)+'.';
     log(note,law.text);return note
   }
   if(++t.errors===1){
     t.line.pop();
     return 'Sai đường sao. Đã lùi nét cuối. Hãy kiểm tra chữ đầu và hướng Bắc trước khi thử lại.'
   }
   delete x.trial;
   const note='Tinh đồ tan ở chặng '+(t.round+1)+'. Dùng 1 tinh ấn để thử lại.';
   log('Lỡ duyên · '+law.name,note);return note
 }
 function redraw(box,selector,message=''){
   const more=box.querySelector('details')?.open;
   box.outerHTML=panel(message);
   app.querySelector('.lawCount').textContent=learned().length;
   const next=app.querySelector('.lawInsight'),details=next.querySelector('details');
   if(more&&details)details.open=true;
   const target=next.querySelector(selector)||next.querySelector('h2');
   target.focus({preventScroll:true});
   target.scrollIntoView({block:selector==='h2'?'start':'nearest'});
   const t=s.lawInsight22?.trial;
   if(t&&t.line.length===t.path.length)next.querySelector('.lawActions').scrollIntoView({block:'nearest'})
 }
 function handle(id,i){
   if(!['lawVisit','lawFilter','lawBegin','lawStar','lawUndo','lawCheck'].includes(id))return false;
   if(!open()||!alive()||s.battle||dlg.open||s.outcome16||s.victory18||Road.compulsory())return true;
   if(id==='lawVisit'&&Desk.is('haven')&&app.querySelector('.lawEntry')){
     go('tab-manual');go('rareShelf:2');
     return true
   }
   const box=app.querySelector('.lawInsight');
   if(!box||!Desk.is('manual'))return true;
   const x=s.lawInsight22,t=x?.trial;
   let message='',focus='h2';
   if(id==='lawFilter'&&!t&&sane(i,RealmLaws.groups.length+1)){
     group=i;redraw(box,'[data-do="lawFilter:'+i+'"]');return true
   }
   if(id==='lawBegin'&&!t&&x?.marks>0&&known(i)&&!(i>=47&&rank(i))){
     x.marks--;x.trial=LawConstellation.draw(i,rank(i));
   }else if(id==='lawStar'&&t&&sane(i,16)&&t.line.length<t.path.length&&!t.line.includes(i)){
     t.line.push(i);focus='[data-do="lawStar:'+i+'"]'
   }else if(id==='lawUndo'&&t?.line.length){
     const last=t.line.pop();
     focus=t.line.length?'[data-do="lawUndo"]':'[data-do="lawStar:'+last+'"]'
   }else if(id==='lawCheck'&&t&&t.line.length===t.path.length){
     message=check(x,t)
   }else return true;
   save();redraw(box,focus,message);return true
 }
 return {rank,learned,valid,offer,entry,panel,go:handle}
})();

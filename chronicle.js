'use strict';
// Story arts have a separate slot. The six common manual IDs and their progress never change.
const Chronicle=(()=>{
 const tales=[
   ['Làng Dâu','Pháp Mạch Chuông Sớm','mảnh chuông',3,'Người Nghe Chuông Dâu','Dư Âm Chuông Cũ','bell25',
    'Áp tai vào vành đồng nứt, ngươi nghe ba nhịp chày giã dâu nối nhau thành hồi chuông sớm. Thuở trước, đó là tiếng người dưới làng vẫn nghe trước khi lên núi chép kinh.'],
   ['Biển Vong Triều','Hải Ấn Quy Tức','hải ấn',4,'Khách Qua Vong Triều','Hải Ấn Tĩnh Triều','boat',
    'Mỗi hải ấn giữ một nhịp nước của hòn đảo nơi ngươi tìm thấy nó. Đặt cả bốn lên mạn thuyền, ngươi nghe được quãng biển lặng giữa hai lần triều đổi.'],
   ['Tứ Châu','Địa Mạch Tứ Phương','địa mạch đã vá',4,'Kẻ Khai Mạch Tứ Châu','Địa Đồ Linh Mạch','mountain',
    'Ngươi đặt bốn tờ địa đồ lên cùng một bàn. Nét mạch ở Vân Kinh chạy qua mép giấy rách, nối đến rừng trúc, chân lò và bãi đèn trong đầm.'],
   ['Tu tiên tự do','','miền đã ghi địa chí',16,'Lữ Khách Mười Sáu Miền']
 ];
 const honours=[
   ...tales.map(([place,,unit,goal,title])=>({title,how:place+' · '+goal+' '+unit})),
   {title:'Con nghiện cờ bạc',how:'Tách đủ 100 viên liên tiếp trong một lần mở quầy Đổ thạch.'},
   {title:'Vua xui xẻo',how:'Mở một lô ×50 hoặc ×100 chỉ toàn đá thường.'}
 ];
 function progress(r){
   if(!r)return 0;
   if(r.campaign===3)return r.free?.marks?.length||0;
   if(r.campaign===2)return Array.isArray(r.w?.sites)?r.w.sites.filter(Boolean).length:0;
   if(r.campaign===1)return Array.isArray(r.sea?.steps)?r.sea.steps.filter(n=>n===3).length:0;
   return Math.min(3,Math.max(0,r.shard||0))
 }
 const chapter=r=>r?.campaign??0;
 const rank=r=>r&&chapter(r)<3?progress(r):0;
 function valid(m){
   if(!SnowPass.valid(m.run?.snowPass)||!m.book.every(row=>SnowPass.valid(row.snowPass)))return false;
   const r=m.run,ids=m.titles===undefined?[]:m.titles;
   if(!Array.isArray(ids)||ids.length>honours.length||new Set(ids).size!==ids.length||!ids.every(i=>sane(i,honours.length)))return false;
   if(m.title!==undefined&&m.title!==-1&&!ids.includes(m.title))return false;
   return r?.storyRank===undefined||sane(r.storyRank,5)&&r.storyRank<=rank(r)
 }
 function claim(){
   if(!s)return;
   const i=chapter(s),t=tales[i];
   if(t&&progress(s)>=t[3])unlock(i)
 }
 function unlock(i){
   if(meta.titles?.includes(i))return '';
   const {title,how}=honours[i];
   (meta.titles??=[]).push(i);
   if(meta.title===undefined)meta.title=i;
   // Preserve the latest event at log[0] for the action receipt.
   const entry={age:s.age,title:'Danh hiệu · '+title,body:how+' · Chọn danh hiệu trong Nhân vật.'};
   s.log.splice(1,0,entry);
   if(s.log.length>180)s.log.pop();
   return title
 }
 function stoneTitles(streak,batch,found){
   const earned=[];
   if(streak>=100)earned.push(unlock(4));
   if((batch===50||batch===100)&&!found)earned.push(unlock(5));
   return earned.filter(Boolean)
 }
 // Old saves have no campaign on each book entry. Only campaign-specific ending IDs count.
 function reward(n){
   if(n>=1&&n<=7||n===31)return 0;
   if(n>=9&&n<=15||n===30)return 1;
   return n>=16&&n<=25?2:-1
 }
 function collection(){
   const unlocked=new Set([...(meta.unlocked||[]),...meta.book.map(x=>x.n)].map(reward));
   return '<h3>Kỷ vật thiên truyện</h3><p>Hoàn thành một kết cục riêng của từng thiên truyện. Kỷ vật theo hồ sơ qua các kiếp và không chiếm ô trang bị.</p><div class="shopGrid">'+
    tales.slice(0,3).map(([name,,,,,relic,glyph,story],i)=>`<div class="bTile"><span><b>${icon(unlocked.has(i)?glyph:'lock')} ${relic}</b></span><small>${name} · ${unlocked.has(i)?story:'Chưa hoàn thành'}</small></div>`).join('')+'</div>'
 }
 function earned(n){
   const i=reward(n);
   return i<0?'':`<div class="chapterSeal">${icon(tales[i][6])}<div><b>Đã lưu kỷ vật · ${tales[i][5]}</b><p>${tales[i][7]}</p></div></div>`
 }
 function identity(){
   const i=chapter(s),t=tales[i],ids=meta.titles||[];
   const equipped=honours[meta.title]?.title;
   return `<details class="honours"><summary>${icon('crown')}
    <span><b>Danh hiệu</b>${equipped?`<small>${equipped}</small>`:''}</span>
    <span class="honourCount">${ids.length}/${honours.length} đã mở</span></summary>
    <p class="honourProgress">${t[0]} · ${progress(s)}/${t[3]} ${t[2]}</p>
    <div class="honourList">${honours.map(({title,how},j)=>{
      const unlocked=ids.includes(j),active=meta.title===j;
      return `<button class="honourRow" data-do="wearTitle:${j}" aria-pressed="${active}" ${unlocked?'':'disabled'}>
        <b class="honourName">${title}</b>
        <span class="honourState">${unlocked?(active?'Đang dùng':'Chọn'):icon('lock')+' Chưa mở'}</span>
        ${unlocked?'':`<small>${how}</small>`}
      </button>`
    }).join('')}</div>
    ${equipped?btn('wearTitle:-1','Ẩn danh hiệu','','honourHide'):''}</details>`
 }
 function manual(){
   if(chapter(s)===3)return '';
   const [name,art,unit,cap,,,,story]=tales[chapter(s)],n=s.storyRank||0,available=rank(s);
   const effect=k=>['Đòn đầu mỗi trận gây thêm '+k*9+' sát thương.',
     'Sau mỗi ba lượt địch, hồi '+k*4+' sinh lực nếu còn sống.',
     'Tại vùng đã vá mạch, '+['gây thêm '+k*3+' sát thương mỗi đòn.','hồi '+k*2+' sinh lực mỗi lượt địch.','gây thêm '+k*9+' sát thương khi dùng tuyệt kỹ.','giảm '+k*3+'% sát thương nhận vào.'][s.land]][chapter(s)];
   return `<article class="storyArt"><div><small>${name} · Tâm pháp bổ trợ · ${available}/${cap} ${unit}</small>
    <h3>${art} · Tầng ${n}/${cap}</h3><p>${n?effect(n):'Tầng đầu · '+effect(1)}</p>
    ${n<available&&n?'<p>Tầng tiếp · '+effect(n+1)+'</p>':''}
    <details><summary>Nguồn gốc và cách học</summary><p>${story} Mỗi dấu mốc mở một tầng. Tâm pháp chỉ dùng trong kiếp này, có thể đi cùng công pháp chính.</p>${chapter(s)===2?'<p>Vân Kinh tăng lực đánh, Trúc Hải hồi máu, Lò Thiên Sơn tăng sức tuyệt kỹ, Đầm Mộng giảm sát thương nhận.</p>':''}</details></div>
    ${btn('storyLearn',n===cap?'Viên mãn':n<available?'Lĩnh hội tầng '+(n+1):'Chưa đủ điều kiện','book','primary',n>=available)}</article>`
 }
 function go(id,i,tab){
   if(!['storyLearn','wearTitle'].includes(id))return false;
   if(!alive()||s.battle||dlg.open||s.outcome16)return true;
   if(id==='storyLearn'){
     const n=s.storyRank||0;
     if(tab!=='manual'||n>=rank(s))return true;
     s.storyRank=n+1;log('Lĩnh hội · '+tales[chapter(s)][1],'Tầng '+s.storyRank+' · '+tales[chapter(s)][0])
   }else{
     if(tab!=='hero'||!(i===-1||meta.titles?.includes(i)))return true;
     meta.title=i
   }
   save();render();return true
 }
 const local=land=>wMode()&&s.land===land&&s.w.sites[land]?(s.storyRank||0):0;
 function attack(turn,move,notes){
   const n=s.storyRank||0;
   if(!n||move===3)return 0;
   const extra=chapter(s)===0&&!turn?9*n:3*local(0)+(move===2?9*local(2):0);
   if(extra)notes.push(tales[chapter(s)][1]+' +'+extra);
   return extra
 }
 const heal=turn=>seaMode()&&(turn+1)%3===0?4*(s.storyRank||0):2*local(1);
 return {claim,stoneTitles,valid,manual,identity,earned,collection,go,attack,heal,guard:()=>1-.03*local(3)}
})();

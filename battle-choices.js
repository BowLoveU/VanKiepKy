'use strict';
// Card identities, not their current positions, own all recovery clocks.
const BattleChoices=(()=>{
 const sources=['Xuất chiêu','Thủ thế','Tuyệt kỹ','Đan','Bí chiêu','Bùa','Bí Pháp','Pháp khí','Linh thú','Dấu thương','Phản đòn'];
 const name=n=>n<=6?Arts26.detail(n,s.path).name:RareArts.arts[n-7].name;
 const delay=(b,n)=>n<=6?Arts26.delay(b,n):RareCombat.delay(b,n-7);
 const timing=n=>n<=6?Arts26.timings[n][0]:RareArts.arts[n-7].wait;
 const preparing=b=>Arts26.waiting(b)||b.rareCast==='queued';
 function valid(b,r){
   if(!b)return true;
   const x=b.exchange;
   if(x&&(!Array.isArray(x)||x.length!==2||!sane(x[0],6)||!sane(x[1],2)||!r.rareArts?.main?.[x[0]]||!r.rareArts.backup?.[x[1]]))return false;
   if(x!==undefined&&(!x||!b.flow22?.hero))return false;
   const arts=r.rareArts;
   if(arts?.main&&(!Array.isArray(arts.main)||!Array.isArray(arts.backup)))return false;
   const deck=arts?.main?[...arts.main,...arts.backup]:ArtDeck.slots(r).main;
   if(b.offsets!==undefined&&(!b.offsets||Array.isArray(b.offsets)||typeof b.offsets!=='object'||
     !Object.entries(b.offsets).every(([key,at])=>String(+key)===key&&deck.includes(+key)&&sane(at,100010))))return false;
   return (b.offsetTurn===undefined||sane(b.offsetTurn,b.flow22?.hero+1))&&
    (b.schoolHits===undefined||Array.isArray(b.schoolHits)&&b.schoolHits.length===sources.length&&b.schoolHits.every(n=>Number.isSafeInteger(n)&&n>=0))
 }
 function trade(b){
   const hero=b.flow22.hero;
   if(!Clash.ours(b)||preparing(b)||b.offsetTurn===hero||HeavenWard.waiting(b))return [];
   return ArtDeck.slots().main.filter(n=>n&&timing(n)<=hero)
 }
 function steal(b,chosen,a,c){
   const allowed=trade(b);
   if(new Set([chosen,a,c]).size!==3||![chosen,a,c].every(n=>allowed.includes(n))||!delay(b,chosen))return false;
   const hero=b.flow22.hero;
   b.offsetTurn=hero;
   const offsets=b.offsets??={};
   for(const n of [chosen,a,c])offsets[n]=hero+delay(b,n)+(n===chosen?-1:1);
   return true
 }
 function exchange(b,i,j){
   const deck=ArtDeck.slots();
   if(!Clash.ours(b)||b.exchange||preparing(b)||HeavenWard.waiting(b)||!deck.main[i]||!deck.backup[j])return false;
   const from=deck.main[i],to=deck.backup[j];
   if(b.rareCast==='spent'&&!b.rareReady){
     const old=ArtDeck.rare()[0];
     b.rareReady={[old]:b.flow22.hero+RareArts.arts[old].cooldown}
   }
   b.exchange=[i,j];
   if(b.flow22.pillWait)b.flow22.pillWait--;
   delete b.orderedMove;
   Clash.record(b,true,['Chuyển thế',name(from)+' đổi với '+name(to)]);
   return true
 }
 function release(b){
   if(!b.wardWeak||!b.flow22.pillWait)return false;
   b.flow22.pillWait=0;delete b.wardWeak;
   return true
 }
 function options(b){
   const deck=ArtDeck.slots(),keys=trade(b),usable=keys.filter(n=>delay(b,n)>0);
   const list=(title,id,items)=>'<label>'+title+'<select name="'+id+'">'+items.map(([value,label])=>'<option value="'+value+'">'+label+'</option>').join('')+'</select></label>';
   const select=(title,id,keys)=>list(title,id,keys.map(n=>[n,name(n)+' · '+delay(b,n)+' lượt']));
   const positions=cards=>cards.map((n,i)=>[i,n?name(n)+' · '+delay(b,n)+' lượt':'']).filter(([,text])=>text);
   const canSwap=Clash.ours(b)&&!preparing(b)&&!b.exchange&&!HeavenWard.waiting(b)&&deck.backup.some(Boolean)&&deck.main.some(Boolean);
   const weak=b.wardWeak?'<p>Kiệt lực · Địch gây ít hơn 50% sát thương. '+(b.flow22.pillWait?
    'Nếu gỡ Khóa đan, địch đánh đủ sức.'+btn('releaseWeak','Đổi Kiệt lực lấy gỡ Khóa đan'):'Ngươi không có Khóa đan để gỡ.')+'</p>':'';
   const swap=canSwap?'<details><summary>Chuyển thế · mất một lượt</summary><p>Một lần trong trận. Mỗi chiêu giữ nguyên thời gian hồi.</p>'+
     list('Chính','from',positions(deck.main))+list('Phụ','to',positions(deck.backup))+btn('swapArts','Đổi hai chiêu')+'</details>':'';
   const tempo=keys.length>=3&&usable.length?'<details><summary>Trộm một nhịp hồi</summary><p>Mỗi lượt chỉ đổi một lần. Chọn ba chiêu khác nhau đã mở.</p>'+
     select('Hồi sớm 1 lượt','chosen',usable)+select('Chờ thêm 1 lượt','a',keys.filter(n=>n!==usable[0]).concat(usable[0]))+
     select('Cùng chờ thêm','c',keys.filter(n=>n!==usable[0]).reverse().concat(usable[0]))+btn('stealTurn','Đổi nhịp hồi')+'</details>':'';
   return weak||swap||tempo?'<section class="turnStrategy">'+weak+swap+tempo+'</section>':''
 }
 function go(id){
   if(!['releaseWeak','swapArts','stealTurn','handSide'].includes(id))return false;
   const b=s.battle;
   if(!b||mode!=='play'||!alive()||!dlg.open||modal!=='manualTurn')return true;
   if(id==='handSide'){
     s.auto.left=!s.auto.left;
     const button=dlg.querySelector('[data-do="handSide"]');
     button.textContent=handLabel();
     app.querySelector('.duelBox').classList.toggle('duelLeft',s.auto.left);
     save();return true
   }
   const read=id=>Number(dlg.querySelector('.turnStrategy select[name="'+id+'"]')?.value);
   const done=tradeOnce(()=>{
     if(id==='releaseWeak')return release(b);
     if(id==='swapArts')return exchange(b,read('from'),read('to'));
     const changed=steal(b,read('chosen'),read('a'),read('c'));
     if(!changed)notify('Chọn ba chiêu khác nhau đã mở.');
     return changed
   },'Chưa lưu được lựa chọn. Thế trận vẫn như cũ, hãy thử lại.');
   if(done){dlg.close();render()}
   return true
 }
 const handLabel=()=>s.auto?.left?'Đổi sang tay phải':'Đổi sang tay trái';
 const memory=n=>s.duelMemory?.[n];
 function validMemory(r){
   const map=r.duelMemory;
   return map===undefined||!!map&&typeof map==='object'&&!Array.isArray(map)&&Object.entries(map).every(([key,n])=>
     String(+key)===key&&sane(+key,SkyRace.names.length)&&sane(n,sources.length))
 }
 function hint(n){
   const key=memory(n);
   return sources[key]?'<p>Đã dò tin · Địch nhớ trận trước, giảm 25% sát thương từ '+sources[key]+'.</p>':''
 }
 function learn(b,won){
   const memory=s.duelMemory??={};
   delete memory[b.rival];
   if(!won||!b.schoolHits)return;
   const best=Math.max(...b.schoolHits);
   if(best)memory[b.rival]=b.schoolHits.indexOf(best)
 }
 function deal(b,amount,notes,index,visual){
   const multi=visual?.secret!==undefined;
   if(!HeavenWard.rank(b))return multi?SecretArts.volley(b,amount,visual,notes):HeavenWard.receive(b,amount,notes);
   const key=multi?6:index,prior=b.hp;
   if(memory(b.rival)===key&&amount){
     amount=Math.floor(amount*.75);
     notes.push('Bắt bài '+sources[key]+' −25%')
   }
   const shown=multi?SecretArts.volley(b,amount,visual,notes):HeavenWard.receive(b,amount,notes,key===9);
   (b.schoolHits??=sources.map(()=>0))[key]+=prior-b.hp;
   return shown
 }
 return {options,go,handLabel,deal,hint,learn,validMemory,valid,release,exchange,steal}
})();

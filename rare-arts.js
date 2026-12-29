'use strict';
// Realm slots use 1–6. Rare slots use the stable catalogue index plus 7.
const ArtDeck=(()=>{
 const rareKey=i=>i+7;
 const known=(n,r)=>Number.isInteger(n)&&n>0&&(n<=6?n<=r.level:RareArts.combat(n-7)&&RareArts.rank(n-7,r)>0);
 function slots(r=s){
   const x=r.rareArts;
   if(x?.main)return x;
   const main=Array.from({length:r.level},(_,i)=>i+1);
   const i=RareArts.arts.findIndex(a=>a.id===x?.equipped);
   if(i>=0){
     // Keep the legacy equipped art and any pending realm strike, even at level seven.
     if(main.length===6)main.splice(r.battle?.art26?.next===6?4:5,1);
     main.push(rareKey(i))
   }
   return {main,backup:[]}
 }
 const realm=(r=s)=>slots(r).main.filter(n=>n<=6);
 const rare=(r=s)=>slots(r).main.filter(n=>n>6).map(n=>n-7);
 const bonus=n=>n<=6?8:6+2*RareArts.rank(n-7);
 const boost=()=>slots().backup.reduce((v,n)=>v+bonus(n),0);
 function valid(r){
   const x=r.rareArts;
   if(x.main===undefined&&x.backup===undefined)return x.equipped===null||RareArts.arts.some((a,i)=>a.id===x.equipped&&known(rareKey(i),r));
   if(!Array.isArray(x.main)||!Array.isArray(x.backup)||x.main.length>6||x.backup.length>2)return false;
   const all=[...x.main,...x.backup];
   return new Set(all).size===all.length&&all.every(n=>known(n,r))&&x.equipped===(RareArts.arts[rare(r)[0]]?.id??null)
 }
 function toggle(n,target){
   if(!known(n,s))return;
   const {main,backup}=slots(),group=target==='main'?main:backup;
   const on=group.includes(n);
   if(!on&&group.length>=(target==='main'?6:2)){notify('Đã đủ ô. Gỡ một chiêu trước.');return}
   const x=RareArts.state();
   x.main=main.filter(i=>i!==n);x.backup=backup.filter(i=>i!==n);
   if(!on)x[target].push(n);
   x.equipped=RareArts.arts[rare()[0]]?.id??null;
   save();render()
 }
 return {slots,realm,rare,rareKey,valid,toggle,bonus,boost}
})();

const RareArts=(()=>{
 const arts=RareCatalog.arts;
 const state=()=>s.rareArts??={ranks:[0,0,0,0],equipped:null,ink:0};
 const sources={legacy:[51000000,50],wander:[52000000,10],retreat:[53000000,4],sect:[54000000,20]};
 const unlocked=(r=s)=>r?.level>=4;
 const label=()=>unlocked()?'Thần thông':'Công pháp';
 const combat=i=>sane(i,arts.length)&&i!==2&&i!==3;
 function valid(r){
   const x=r.rareArts;
   if(x===undefined)return true;
   if(!x||!unlocked(r)||!Array.isArray(x.ranks)||![4,arts.length].includes(x.ranks.length)||
     !Array.from(x.ranks).every(v=>sane(v,4))||!sane(x.ink,2001))return false;
   return ArtDeck.valid(r)&&RareTrial.valid(x)
 }
 const rank=(i,r=s)=>unlocked(r)?r.rareArts?.ranks?.[i]||0:0;
 const cultivation=n=>18*n;
 const restBonus=()=>cultivation(rank(2));
 const airCost=energy=>Math.max(1,energy-rank(3));
 function describe(i,n){
   if(combat(i))return RareCatalog.describe(i,n);
   return i===2?'Bế quan thêm '+cultivation(n)+' tu vi mỗi năm.':'Ngự không bớt '+n+' linh tức mỗi chuyến, tối thiểu 1.'
 }
 function equipped(r=s){
   const i=arts.findIndex(a=>a.id===r?.rareArts?.equipped);
   if(!combat(i))return null;
   const n=rank(i,r);
   if(!sane(n,4)||!n)return null;
   return {...arts[i],rank:n,text:describe(i,n)}
 }
 function discover(source){
   if(!unlocked())return '';
   // Each eligible action takes a year. Reopening the same choice preserves its roll.
   const [base,chance]=sources[source],key=base+s.age;
   if(Wander.die(key,1000)>=chance)return '';
   const i=Wander.die(key+10000,4),a=arts[i];
   const x=state();
   if(x.ranks[i]){
     x.ink++;
     return ' · Gặp lại '+a.name+', nhận 1 giọt Đạo mặc để nâng thần thông.'
   }
   x.ranks[i]=1;
   return ' · Lĩnh ngộ '+a.name+'! '+(combat(i)?'Mở Thần thông để chọn chiêu trước trận.':describe(i,1))
 }
 const price=n=>n===1?1200:3200;
 function raise(i,confirm){
   const n=rank(i),x=s.rareArts;
   if(!n||n>=3||x.ink<n||s.coin<price(n))return;
   const next=arts[i].name+' · Tầng '+(n+1);
   confirm('Nâng '+next+'?',describe(i,n+1)+' Dùng '+n+' giọt Đạo mặc và '+price(n)+' linh thạch.','Nâng tầng',()=>{
     if(s.rareArts!==x||rank(i)!==n||x.ink<n||s.coin<price(n)||!available())return;
     s.coin-=price(n);x.ink-=n;x.ranks[i]++;
     log(next,describe(i,n+1)+' −'+n+' Đạo mặc · −'+price(n)+' linh thạch.');
     save();render();notify(next)
   })
 }
 const available=()=>unlocked()&&alive()&&!s.battle&&Desk.is('manual')&&!Road.compulsory()&&!s.outcome16&&!s.victory18;
 function go(id,i,confirm){
   if(!['rareShelf','rareEquip','rareRaise','rareBackup','rareRealm','rarePage','rareLearn','rareFlip'].includes(id))return false;
   if(!available())return true;
   if(id==='rareFlip'){
     if(RareLibrary.active())RareTrial.press(i);
     return true
   }
   if(dlg.open)return true;
   if(id==='rareShelf'){
     RareLibrary.select(i===1);render();return true
   }
   if(!RareLibrary.active())return true;
   if(id==='rarePage')RareLibrary.page(i);
   if(id==='rareLearn')RareTrial.start(i,confirm);
   if(id==='rareRaise'&&rank(i))raise(i,confirm);
   if(id==='rareBackup')ArtDeck.toggle(i,'backup');
   if(id==='rareRealm'&&i<=6)ArtDeck.toggle(i,'main');
   if(id==='rareEquip'&&combat(i))ArtDeck.toggle(ArtDeck.rareKey(i),'main');
   return true
 }
 return {unlocked,label,arts,combat,rank,valid,equipped,discover,restBonus,airCost,describe,price,go,state,available}
})();

'use strict';
// Realm slots use 1–6. Rare slots use the stable catalogue index plus 7.
const ArtDeck=(()=>{
 const rareKey=i=>i+7;
 const known=(n,r)=>Number.isInteger(n)&&n>0&&(n<=6?n<=r.level:RareArts.combat(n-7)&&RareArts.rank(n-7,r)>0);
 function slots(r=s){
   const x=r.rareArts;
   if(x?.main){
     const swapped=(r.battle||r.victory18?.b)?.exchange;
     if(!Array.isArray(swapped)||!Array.isArray(x.main)||!Array.isArray(x.backup))return x;
     const [i,j]=swapped,main=x.main.slice(),backup=x.backup.slice();
     if(sane(i,6)&&sane(j,2))[main[i],backup[j]]=[backup[j],main[i]];
     return {main,backup}
   }
   const main=Array.from({length:r.level},(_,i)=>i+1);
   const i=RareArts.arts.findIndex(a=>a.id===x?.equipped);
   if(i>=0){
     // Keep the legacy equipped art and any pending realm strike, even at level seven.
     if(main.length===6)main.splice(r.battle?.art26?.next===6?4:5,1);
     main.push(rareKey(i))
   }
   return {main,backup:[]}
 }
 const realm=(r=s)=>slots(r).main.filter(n=>n&&n<=6);
 const rare=(r=s)=>slots(r).main.filter(n=>n>6).map(n=>n-7);
 const count=keys=>keys.filter(Boolean).length;
 const reserves=()=>slots().backup.filter(Boolean).map(RareCatalog.support);
 function assist(b,move,atk,hp,m,hit,factor,qi,realmArt){
   if(!realmArt.note&&!m.rareUsed)return [hit,factor];
   const ctx={hp,max:s.max,foeHP:b.hp,foeMax:b.max,qi,turn:(b.flow22?.hero||0)+1,move,critical:m.critical,poison:m.poisonAtStrike??b.poison};
   const rates={power:0,guard:0,heal:0};
   const winners={};
   slots().backup.forEach((key,i)=>{
     if(!key)return;
     const {kind,rate,condition}=RareCatalog.support(key);
     if(rate>rates[kind]&&(!condition||condition[1](ctx))){
       rates[kind]=rate;winners[kind]=i+1
     }
   });
   const damage=Math.floor(atk*rates.power/100),before=s.hp;
   if(rates.heal)apply({hp:Math.ceil((s.max-before)*rates.heal/100)});
   const heal=s.hp-before;
   const effects=[damage?'+'+damage+' sát thương gốc':'',heal>0?'hồi '+heal+' máu':'',rates.guard?'giảm '+rates.guard+'% đòn kế':''].filter(Boolean);
   if(effects.length){
     m.support=[damage&&[winners.power,'+'+damage+' công'],heal&&[winners.heal,'+'+heal+' máu'],
       rates.guard&&[winners.guard,'−'+rates.guard+'% đòn']].filter(Boolean);
     m.notes.push('Trợ lực · '+effects.join(', '))
   }
   return [hit+damage,factor*(100-rates.guard)/100]
 }
 function valid(r){
   const x=r.rareArts;
   if(x.main===undefined&&x.backup===undefined)return x.equipped===null||RareArts.arts.some((a,i)=>a.id===x.equipped&&known(rareKey(i),r));
   if(!Array.isArray(x.main)||!Array.isArray(x.backup)||x.main.length>6||x.backup.length>2)return false;
   const all=[...x.main,...x.backup].filter(key=>key!==null);
   return new Set(all).size===all.length&&all.every(n=>known(n,r))&&x.equipped===(RareArts.arts[x.main.find(n=>n>6)-7]?.id??null)
 }
 // Preserve empty positions between arts. Legacy saves have dense arrays.
 function place(key,group,index){
   if(!known(key,s)||!['main','backup'].includes(group)||!sane(index,group==='main'?6:2))return;
   const deck=slots(),x=RareArts.state();
   x.main=deck.main.slice();x.backup=deck.backup.slice();
   move(x,key,group,index);
   x.equipped=RareArts.arts[rare()[0]]?.id??null;
   save();render()
 }
 function move(x,key,group,index){
   const target=x[group],from=target.indexOf(key),other=x[group==='main'?'backup':'main'];
   while(target.length<=index)target.push(null);
   if(from>=0)target[from]=target[index];
   if(other.includes(key))other[other.indexOf(key)]=null;
   target[index]=from===index?null:key;
   for(const keys of [x.main,x.backup])while(keys.at(-1)===null)keys.pop()
 }
 return {slots,realm,rare,rareKey,valid,count,place,move,reserves,assist}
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
   if(combat(i))return RareCatalog.describe(i,n)+RareResonance.describe(i);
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
   if(!['studyOpen','studyApply','studyClose','studySide','rareSetup','rareShelf','rarePick','rareRaise','rareTab','rareSlot','rareRemove','rarePage','rareLearn','rareFlip'].includes(id))return false;
   if(!available())return true;
   if(id==='rareFlip'){
     if(RareLibrary.active())RareTrial.press(i);
     return true
   }
   if(dlg.open){
     if(modal!=='rareSetup'||!RareLibrary.active())return true;
     RareFormation.command(id,i);return true
   }
   if(id==='rareShelf'){
     RareLibrary.select(i===1,false,i===2&&s.level>=5);render();return true
   }
   if(!RareLibrary.active())return true;
   if(id==='rareSetup')RareFormation.open();
   if(id==='rarePage')RareLibrary.page(i);
   if(id==='rareLearn')RareTrial.start(i,confirm);
   if(id==='rareRaise'&&rank(i))raise(i,confirm);
   return true
 }
 return {unlocked,label,arts,combat,rank,valid,equipped,discover,restBonus,airCost,describe,price,go,state,available}
})();

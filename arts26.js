'use strict';
const Arts26=(()=>{
 // Hero counts resolved player turns. A recovery of two skips the next two.
 const timings=[null,[0,2],[0,3],[1,3],[1,4],[0,3],[2,5]];
 const waiting=b=>b.art26?.next||0;
 function delay(b,n){
   const a=b.art26,turn=b.flow22?.hero||0;
   if(a&&!a.ready){
     if(a.next===n)return 0;
     if(a.spent.includes(n))return timings[n][1]
   }
   return Math.max(0,(a?.ready?.[n]??timings[n][0])-turn)
 }
 const left=b=>ArtDeck.realm().filter(n=>!delay(b,n)).length;
 function valid(b,r){
   if(!b||b.art26===undefined)return true;
   const a=b.art26,f=b.flow22;
   if(!a||typeof a!=='object'||Array.isArray(a)||!f||!r.level)return false;
   const {spent,next,until,ready}=a;
   const unlocked=n=>Number.isInteger(n)&&n>0&&n<=r.level;
   if(!Array.isArray(spent)||spent.length>f.hero||new Set(spent).size!==spent.length||!spent.every(unlocked))return false;
   if(next!==0&&(!unlocked(next)||!ArtDeck.realm(r).includes(next)))return false;
   if(ready===undefined){
     const limit=Math.ceil(r.level/2);
     if(spent.length>limit||next&&(spent.includes(next)||spent.length===limit))return false
   }else if(!ready||typeof ready!=='object'||Array.isArray(ready)||Object.keys(ready).length!==spent.length||
     !spent.every(n=>sane(ready[n],f.hero+timings[n][1]+1)&&ready[n]>0)||next&&delay(b,next))return false;
   return Number.isInteger(until)&&(spent.includes(4)?until>=2&&until<=f.foe+2:until===0)
 }
 function state(b){
   const f=Clash.state(b),a=b.art26??={spent:[],next:0,until:0};
   // Legacy saves had room for all six realm skills and a seventh, rare
   // skill. Preserve a pending sixth skill in the active six after it fires.
   if(a.next===6&&!s.rareArts?.main&&s.rareArts?.equipped)Object.assign(s.rareArts,ArtDeck.slots());
   a.ready??=Object.fromEntries(a.spent.map(n=>[n,f.hero+timings[n][1]]));
   return a
 }
 function select(b,n){
   if(!ArtDeck.realm().includes(n)||delay(b,n))return false;
   const a=state(b);
   a.next=a.next===n?0:n;
   return true
 }
 // Predictions can run several times per frame. Only resolved enemy actions advance foe.
 const remaining=b=>Math.max(0,(b.art26?.until||0)-(b.flow22?.foe||0));
 const ward=b=>remaining(b)?(100-Math.round(45*(1+ArtDeck.boost()/100)))/100:1;
 const signature=[
   ['Kiếm xuyên vân',150,0],
   ['Đan hỏa hộ tâm',65,55],
   ['Kim cang chấn',40,80],
   ['Phù phong mạch',20,100],
   ['Dư âm',85,40],
   ['Ảnh sát',115,20],
   ['Bát môn trấn',50,70],
   ['Song thú',100,30],
   ['Lôi đình',135,10],
   ['Mộng điệp',30,90]
 ];
 function art(n,path){
   const [name,power,block]=signature[path]||signature[0];
   return [
    null,
    ['Tụ khí',60,0],
    ['Hộ thân',0,65],
    [name,power,block],
    ['Linh giới',0,0,'Giảm 45% sức đánh của địch trong hai lượt địch kế tiếp.'],
    ['Truy mệnh',90,0,'Thêm 90% công lực, tăng lên 200% nếu địch còn nửa máu trở xuống.'],
    ['Cửu thiên',240,100]
   ][n]
 }
 function detail(n,path){
   const [name,power,block,text]=art(n,path);
   const [wait,cooldown]=timings[n];
   return {name,wait,cooldown,text:text||[power?'Thêm '+power+'% công lực':'',block===100?'Chặn đòn kế':block?'Giảm '+block+'% sức đánh của đòn kế':''].filter(Boolean).join(' · ')}
 }
 const modes=['Tắt','Dùng sớm','Tùy cơ'];
 function automatic(b,mode){
   if(!mode||!left(b)||waiting(b))return 0;
   const ready=n=>ArtDeck.realm().includes(n)&&!delay(b,n);
   if(mode===1)return [6,3,5,4,2,1].find(ready)||0;
   const danger=intent();
   if(!remaining(b)&&(danger>=s.hp||danger>=b.power*1.5||s.hp*2<=s.max)){
     const guard=[6,4,2].find(ready);
     if(guard)return guard
   }
   if(ready(5)&&b.hp*2<=b.max)return 5;
   return [6,3,1].find(ready)||0
 }
 function modify(b,i,atk){
   // A legacy battle only recorded that a skill was spent. Start its
   // recovery on resuming, even if there is no other skill to select.
   if(b.art26&&!b.art26.ready&&!waiting(b))state(b);
   if(i!==3){
     const pick=automatic(b,s.auto?.arts);
     if(pick)select(b,pick)
   }
   const n=waiting(b);
   if(!n||i===3||!ArtDeck.realm().includes(n)||delay(b,n))
     return {hit:0,shield:1,note:''};
   const a=state(b),[name,power,base]=art(n,s.path),boost=1+ArtDeck.boost()/100;
   const block=Math.min(100,Math.round(base*boost));
   a.next=0;if(!a.spent.includes(n))a.spent.push(n);
   a.ready[n]=b.flow22.hero+1+timings[n][1];
   if(n===4)a.until=b.flow22.foe+2;
   const hit=Math.floor(atk*boost*(s.phase27===2?1.15:1)*(n===5&&b.hp*2<=b.max?200:power)/100);
   const effect=n===4?'giảm '+Math.round(45*boost)+'% sức đánh trong 2 lượt địch':block===100?'chặn đòn kế':block?'giảm '+block+'% sức đánh đòn kế':'';
   return {hit,shield:(100-block)/100,note:[name,hit?'+'+hit+' sát thương gốc':'',effect].filter(Boolean).join(' · ')}
 }
 return {modes,valid,modify,ward,detail,select,delay,left,waiting,remaining,art,timings}
})();

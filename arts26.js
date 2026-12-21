'use strict';
const Arts26=(()=>{
 // A single charge pool per battle. A given art may only be cast once.
 const limit=l=>[0,1,1,2,2,3,3][l]||0;
 const unlocked=(n,l)=>Number.isInteger(n)&&n>0&&n<=l;
 const left=(b,l)=>limit(l)-(b.art26?.spent.length||0);
 const waiting=b=>b.art26?.next||0;
 function valid(b,l=6){
   if(!b||b.art26===undefined)return true;
   const a=b.art26,f=b.flow22;
   if(!a||typeof a!=='object'||Array.isArray(a)||!f||!limit(l))return false;
   const {spent,next,until}=a;
   if(!Array.isArray(spent)||spent.length>limit(l)||spent.length>f.hero||
      new Set(spent).size!==spent.length||!spent.every(n=>unlocked(n,l)))return false;
   if(next!==0&&(!unlocked(next,l)||spent.length===limit(l)||spent.includes(next)))return false;
   return Number.isInteger(until)&&(spent.includes(4)?until>=2&&until<=f.foe+2:until===0)
 }
 function select(b,n){
   if(!unlocked(n,s.level)||!left(b,s.level)||b.art26?.spent.includes(n))return false;
   Clash.state(b);
   const a=b.art26??={spent:[],next:0,until:0};
   a.next=a.next===n?0:n;
   return true
 }
 // Predictions can run several times per frame. Only resolved enemy actions advance foe.
 const remaining=b=>Math.max(0,(b.art26?.until||0)-(b.flow22?.foe||0));
 const ward=b=>remaining(b)?.55:1;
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
   return {name,text:text||[power?'Thêm '+power+'% công lực':'',block===100?'Chặn đòn kế':block?'Giảm '+block+'% sức đánh của đòn kế':''].filter(Boolean).join(' · ')}
 }
 function summary(l){
   if(l===3)return 'Mở thần thông riêng của đường tu · 2 lần dùng chung mỗi trận';
   if(!unlocked(l,6))return '';
   const a=detail(l,0);
   return a.name+' · '+a.text+(l===5?' · 3 lần dùng chung mỗi trận':'')
 }
 const modes=['Tắt','Dùng sớm','Tùy cơ'];
 function automatic(b,mode){
   if(!mode||!left(b,s.level)||waiting(b))return 0;
   const ready=n=>unlocked(n,s.level)&&!b.art26?.spent.includes(n);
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
   if(i!==3){
     const pick=automatic(b,s.auto?.arts);
     if(pick)select(b,pick)
   }
   const n=waiting(b);
   if(!n||i===3||!unlocked(n,s.level)||left(b,s.level)<=0||b.art26.spent.includes(n))
     return {hit:0,shield:1,note:''};
   const a=b.art26,[name,power,block]=art(n,s.path);
   a.next=0;a.spent.push(n);
   if(n===4)a.until=b.flow22.foe+2;
   const hit=Math.floor(atk*(s.phase27===2?1.15:1)*(n===5&&b.hp*2<=b.max?200:power)/100);
   const effect=n===4?'giảm 45% sức đánh trong 2 lượt địch':block===100?'chặn đòn kế':block?'giảm '+block+'% sức đánh đòn kế':'';
   return {hit,shield:(100-block)/100,note:[name,hit?'+'+hit+' sát thương gốc':'',effect].filter(Boolean).join(' · ')}
 }
 return {modes,valid,modify,ward,summary,detail,select,limit,left,waiting,remaining}
})();

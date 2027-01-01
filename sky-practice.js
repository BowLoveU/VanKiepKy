'use strict';
// The outside calendar follows the same rivals even before the first haven opens.
const SkyPractice=(()=>{
 const levels=[2,3,4,5,6,0,1,2,0,1,...SkyRoster.rows.map(r=>r.level)];
 const goals=[240,490,960,1680,2880,4800,8400];
 const pupil=level=>({level,xp:0,books:[],skills:[],spells:[],coin:2400,jade:level>=4?1:0});
 const student=n=>s.skyPractice?.pupils[n]||pupil(levels[n]);
 function init(){
   const a=s.skyPractice??={year:s.age,start:s.age,traded:-1,pupils:[]};
   while(a.pupils.length<levels.length)a.pupils.push(pupil(levels[a.pupils.length]));
   return a
 }
 const growth=p=>Math.floor(12*p.xp/goals[p.level]);
 const knows=(list,id)=>list.some(x=>x.id===id);
 const learn=(list,id)=>list.push({id,year:s.age});
 function valid(r){
   if(!SkyCombat.valid(r.battle)||!SkyCombat.valid(r.victory18?.b))return false;
   const a=r.skyPractice;
   if(a===undefined)return true;
   if(!a||!sane(a.year,r.age+1)||!sane(a.start,a.year+1)||a.start<16||
      !(a.traded===-1||sane(a.traded,r.age+1)&&a.traded>=a.start&&r.level>=4)||
      !Array.isArray(a.pupils)||!SkyRoster.validCount(a.pupils.length))return false;
   function records(list,count,min,eligible){
     return Array.isArray(list)&&list.length<=count&&Array.from(list).every((x,i)=>x&&sane(x.id,count)&&
       sane(x.year,a.year+1)&&x.year>=a.start+min&&(!i||x.year>=list[i-1].year)&&eligible(x))&&
       new Set(list.map(x=>x.id)).size===list.length
   }
   return Array.from(a.pupils).every((p,n)=>p&&sane(p.level,7)&&p.level>=levels[n]&&sane(p.xp,goals[p.level]+Number(p.level===6))&&
     records(p.books,Dao.names.length,3,x=>x.id<48||SchoolLibrary.emblem(x.id).grade<=p.level)&&
     records(p.skills,7,2,x=>x.id>0&&x.id<=p.level)&&
     records(p.spells,RareArts.arts.length,8,x=>RareArts.unlocked(p)&&p.books.length&&x.year>=p.books[0].year&&(x.id<4||x.year>=a.start+20))&&
     sane(p.coin,1000000)&&sane(p.jade,1000000)&&(!p.jade||RareArts.unlocked(p)))
 }
 // A visiting student reads each school's volumes in order. Later grades need a higher realm.
 function manual(p,n){
   const seed=(s.fairSeed>>>0)+n*17;
   if(!p.books.length)return learn(p.books,[1,2,5,0,3,4][(seed+3)%6]);
   const last=p.books.at(-1).id;
   if(last>=6&&last<SchoolLibrary.legacyCount){
     const grade=last<48?0:SchoolLibrary.emblem(last).grade;
     if(grade<3){
       if(grade<p.level)learn(p.books,last<48?SchoolLibrary.list(last)[1].id:last+1);
       return
     }
   }
   const first=SchoolLibrary.lineage(0,0).id,read=new Set(p.books.map(x=>x.id));
   for(let i=0;i<45;i++){
     const school=(seed+i)%45,id=school<42?school+6:first+4*(school-42);
     if(!read.has(id)){learn(p.books,id);return}
   }
   if(p.level>=3)for(let id=SchoolLibrary.branchStart;id<SchoolLibrary.legacyCount;id++)if(!read.has(id)){learn(p.books,id);return}
   for(let id=0;id<6;id++)if(!read.has(id)){learn(p.books,id);return}
   if(p.level>=3)for(let id=SchoolLibrary.legacyCount;id<Dao.names.length;id++)if(!read.has(id)){learn(p.books,id);return}
 }
 // Chase lit squares row by row, varying the opening row until the seven-move limit is met.
 function solve(board){
   for(let row=0;row<16;row++){
     let mask=board,count=0;
     for(let i=0;i<16&&count<7;i++){
       if(i<4?row&(1<<i):mask&(1<<(i-4))){mask=SecretStudy.flip(mask,i);count++}
     }
     if(!mask)return true
   }
   return false
 }
 function studySeal(p,n){
   const size=RareArts.arts.length-4;
   if(p.coin<RareTrial.fee||!size)return;
   const start=(s.fairSeed>>>0)+n*11;
   for(let i=0;i<size;i++){
     const id=4+(start+i)%size;
     if(knows(p.spells,id))continue;
     p.coin-=RareTrial.fee;
     const boards=RareTrial.pool();
     if(solve(boards[(start+s.age)%boards.length]))learn(p.spells,id);
     return
   }
 }
 const gain=p=>20+Number(p.books.length>0)+(knows(p.spells,2)?18:0);
 function train(p,n,years){
   p.xp+=gain(p)+n%5;
   if(p.level<6&&p.xp>=goals[p.level]){
     p.xp-=goals[p.level++];
     if(p.level===4)p.jade++;
   }
   p.xp=Math.min(p.xp,goals[p.level]);
   if(years>=2&&p.skills.length<p.level&&(!p.skills.length||s.age-p.skills.at(-1).year>=4))learn(p.skills,p.skills.length+1);
   if(years%6===3)manual(p,n);
   if(!RareArts.unlocked(p))return;
   // Each twelve-year escort contract pays the fee for one seal trial, separate from jade trading.
   if(years>=13&&years%12===1)p.coin=Math.min(999999,p.coin+RareTrial.fee);
   if(years>=8&&(years-8)%7===0){
     const id=[n%2,1-n%2,2,3].find(i=>!knows(p.spells,i));
     if(id!==undefined)learn(p.spells,id)
   }
   if(years>=20&&(years-20)%12===0)studySeal(p,n)
 }
 function annual(){
   if(!s.skyPractice){
     const a=init();
     a.start=a.year=s.age-1
   }
   const a=init();
   if(a.year>=s.age)return;
   a.year=s.age;
   a.pupils.forEach((p,n)=>train(p,n,a.year-a.start))
 }
 function progress(n){
   const p=student(n);
   return {level:p.level,growth:growth(p),wind:knows(p.spells,3)}
 }
 function loadout(n,level){
   const p=student(n),l=level??p.level;
   const skill=p.skills.findLast(x=>x.id<=l),book=p.books.findLast(x=>x.id<48||SchoolLibrary.emblem(x.id).grade<=l);
   const spell=l>=4&&p.spells.findLast(x=>RareArts.combat(x.id));
   return {n,skill:skill?.id??-1,book:book?.id??-1,spell:spell?.id??-1}
 }
 function study(n){
   const p=student(n),max=goals[p.level],active=loadout(n);
   function line(list,id,label,name,source){
     const x=list.find(t=>t.id===id);
     if(!x)return '';
     const others=list.filter(t=>t!==x).map(t=>name(t.id)).join(', ');
     return '<p><b>'+label+' · '+name(id)+'</b> · '+source+' khi ngươi '+x.year+' tuổi.</p>'+(others?'<details><summary>Đã học thêm '+(list.length-1)+' môn</summary><small>'+others+'</small></details>':'')
   }
   const source=active.spell<4?'Bế quan từ bậc 5':'Trả '+RareTrial.fee+' linh thạch và giải trận đèn';
   return '<details class="skyStudy"><summary>Tu vi '+p.xp+'/'+max+' · '+(p.level===6?'Đỉnh cảnh':'Đột phá lên '+realms[p.level+1])+'</summary>'+
    '<small>Mỗi năm ngoài giới +'+(gain(p)+n%5)+' tu vi · Máu và công +'+growth(p)+'%.</small>'+
    line(p.skills,active.skill,'Kỹ năng',i=>Arts26.detail(i,SkyRoster.path(n)).name,'Luyện từ bậc '+(active.skill+1))+
    line(p.books,active.book,'Công pháp',i=>Dao.names[i],active.book<6?'Đọc tàn thư':'Học ở tàng thư tông môn')+
    line(p.spells,active.spell,'Thần thông',i=>RareArts.arts[i].name,source)+
    (active.spell>=0?'<small>Từ lượt địch thứ 5 · '+RareArts.describe(active.spell,1)+'</small>':'')+
    (knows(p.spells,3)?'<small>Đạp Phong · +1 thân pháp.</small>':'')+
    '<small>Tư trang · '+p.coin+' linh thạch · '+p.jade+' Thiên ngọc</small></details>'
 }
 function sharing(n){
   const p=student(n),goal=goals[p.level];
   return {goal,xp:p.xp,gain:Math.min(80,goal-Number(p.level<6)-p.xp)}
 }
 function share(n){
   const p=init().pupils[n];
   if(p)p.xp+=sharing(n).gain
 }
 return {share,sharing,valid,init,annual,student,progress,study,loadout}
})();



'use strict';
// A season lasts twelve outside years. Previews never advance the other cultivators.
const SkyRace=(()=>{
 const names=['Tạ Vân Khê','Lâm Tẫn','Dư Hoài Ngọc','Viên Tịch','Tô Yên','Hàn Sóc','Mộc Thanh','Kỷ Trường Phong','Bạch Ly','Cố Huyền',...SkyRoster.rows.map(r=>r.name)];
 const wants=['Linh dược','Truyền thừa','Thương hội','Bí cảnh','Thiên tượng','Bí cảnh','Linh dược','Truyền thừa','Thương hội','Thiên tượng'];
 for(const r of SkyRoster.rows)wants.push(wants[r.path]);
 const seed=(r,n)=>{
   let v=Math.imul((r.fairSeed||1979)^Math.imul(n+1,2654435761),2246822519);
   v=Math.imul(v^(v>>>16),3266489917);
   return (v^(v>>>13))>>>0
 };
 const pool=r=>Array.from({length:15},(_,i)=>i).filter(i=>!r.haven.sky?.owned.includes(i));
 function initial(r){
   const ids=pool(r).sort((a,b)=>seed(r,a)-seed(r,b));
   const keep=Math.min(5,Math.floor(ids.length/2));
   return {taken:[],lords:ids.slice(0,keep).map((id,npc)=>({id,npc})),wins:names.map(()=>0),news:[]}
 }
 const state=(r=s)=>r.haven?r.haven.race||initial(r):{lords:[],wins:[]};
 function init(){
   const a=s.haven.race??=initial(s);
   while(a.wins.length<names.length)a.wins.push(0);
   return a
 }
 const holdings=()=>s?.haven?state().lords:[];
 const age=()=>s.age-(s.haven?.born??s.age);
 const season=()=>Math.floor(age()/12);
 const left=()=>12-age()%12;
 function wild(k=season()){
   if(!s?.haven)return [];
   const a=state(),n=Road.all().length;
   const ids=pool(s).concat(a.taken).filter(id=>!a.lords.some(l=>l.id===id));
   const rank=id=>seed(s,100+k*16+id);
   const start=seed(s,8000+k)%n;
   return ids.sort((a,b)=>rank(a)-rank(b)).slice(0,3).map((id,i)=>({id,site:(start+5*i)%n})).filter(x=>!a.taken.includes(x.id))
 }
 function valid(r){
   const a=r.haven?.race;
   
   if(r.skyTitles!==undefined&&(!Array.isArray(r.skyTitles)||new Set(r.skyTitles).size!==r.skyTitles.length||!r.skyTitles.every(id=>sane(id,names.length))))return false;
   if(!SkyTrials.valid(r)||!SkyPractice.valid(r))return false;
   if(r.haven?.ferrySeason!==undefined&&!sane(r.haven.ferrySeason,Math.floor((r.age-r.haven.born)/12)+1))return false;
   if(a!==undefined&&(!a||!Array.isArray(a.taken)||a.taken.length>3||new Set(a.taken).size!==a.taken.length||!a.taken.every(id=>r.haven.sky?.owned.includes(id))||!Array.isArray(a.lords)||a.lords.length>15||!a.lords.every(x=>x&&sane(x.id,15)&&sane(x.npc,names.length)&&!r.haven.sky?.owned.includes(x.id))||
      new Set(a.lords.map(x=>x.id)).size!==a.lords.length||!Array.isArray(a.wins)||!SkyRoster.validCount(a.wins.length)||!a.wins.every(x=>sane(x,10000))||
      !Array.isArray(a.news)||a.news.length>5||!a.news.every(t=>typeof t==='string'&&t.length<180)))return false;
   for(const b of [r.battle,r.victory18?.b]){
     if(b?.tag!=='skyRival')continue;
     if(!RivalArts.valid(b)||!sane(b.rival,names.length)||b.name!==names[b.rival]||!b.flow22)return false;
     if(b.prize===-2)continue;
     if(b.prize===SkyAuction.duelPrize){
       if(!SkyAuction.validDuel(r,b))return false;
       continue
     }
     if(b.prize===-1){
       if(!!r.skyTitles?.includes(b.rival)!==(!b.hp&&b!==r.battle))return false;
       continue
     }
     if(!a||!sane(b.prize,15))return false;
     if(b===r.battle?!b.hp||!a.lords.some(x=>x.id===b.prize&&x.npc===b.rival):!b.hp&&!r.haven.sky?.owned.includes(b.prize))return false;
   }
   return true
 }
 function award(id){
   if(!s.haven||!sane(id,15)||s.haven.sky?.owned.includes(id))return false;
   const a=init();
   if(wild().some(x=>x.id===id))a.taken.push(id);
   a.lords=a.lords.filter(x=>x.id!==id);
   const shelf=s.haven.sky??=SkyLand.empty();
   shelf.owned.push(id);
   return true
 }
 function report(a,text){
   a.news.unshift(s.age+' tuổi · '+text);
   a.news.length=Math.min(5,a.news.length)
 }
 // Prefer an unclaimed opportunity matching the rival's school. The player can arrive first.
 function pursuit(settling=false){
   if(!s?.haven||!settling&&Atlas.left()<=2)return;
   const active=left()<=3?hunt(season()):null;
   const pick=seed(s,9000+Math.floor((s.age-16)/6))%names.length;
   const npc=active?.npc===pick?(pick+1)%names.length:pick;
   const events=Atlas.news().filter(x=>!x.done);
   const target=events.find(x=>x.category===wants[npc])||events.at(-1);
   if(target)return {npc,target}
 }
 // A hunter commits to one trail for the final three years. The actual owner changes only on settlement.
 function hunt(k){
   const options=wild(k);
   if(!options.length||pool(s).length===1&&(k+1)%2===0)return;
   const a=state();
   const score=i=>seed(s,10000+(k+1)*names.length+i)%10-2*a.lords.filter(x=>x.npc===i).length;
   const npc=names.map((_,i)=>i).sort((i,j)=>score(j)-score(i))[0];
   const target=options.find(x=>x.id%5===npc%5)||options[0];
   return {npc,target}
 }
 // Exchange existing balances. Prioritize sellers with the largest reserve.
 function exchange(a){
   const pupils=SkyPractice.init().pupils;
   const traders=pupils.map((p,n)=>n).filter(n=>pupils[n].level>=4).sort((i,j)=>pupils[j].level-pupils[i].level);
   const seller=traders.filter(n=>pupils[n].jade&&pupils[n].coin+Ferry.rate<1000000).sort((i,j)=>pupils[j].jade-pupils[i].jade)[0];
   const buyer=traders.filter(n=>n!==seller&&pupils[n].coin>=Ferry.rate&&pupils[n].jade<999999).sort((i,j)=>pupils[i].jade-pupils[j].jade)[0];
   if(seller===undefined||buyer===undefined)return;
   pupils[seller].jade--;pupils[buyer].jade++;
   pupils[seller].coin+=Ferry.rate;pupils[buyer].coin-=Ferry.rate;
   report(a,names[buyer]+' mua 1 Thiên ngọc của '+names[seller]+' với giá '+Ferry.rate.toLocaleString('vi-VN')+' linh thạch.')
 }
 function dispute(a){
   const open=a.lords.filter(x=>x.id!==s.haven.auction?.lot&&x.id!==s.battle?.prize);
   if(!open.length)return;
   const k=season(),claim=open[seed(s,12000+k)%open.length],owner=claim.npc;
   const strength=n=>{
     const {level,growth}=SkyPractice.progress(n);
     return level*15+growth+Math.min(12,a.wins[n])+seed(s,13000+k*names.length+n)%24
   };
   const challenger=names.map((_,i)=>i).filter(i=>i!==owner&&a.lords.filter(x=>x.npc===i).length<3)
     .sort((i,j)=>strength(j)-strength(i))[0];
   if(strength(challenger)>strength(owner)){
     claim.npc=challenger;a.wins[challenger]++;
     report(a,names[challenger]+' đoạt '+SkyLand.names[claim.id]+' từ '+names[owner]+'.')
   }else report(a,names[owner]+' giữ được '+SkyLand.names[claim.id]+' trước '+names[challenger]+'.')
 }
 function annual(h){
   const a=init();
   if(age()%12===6)exchange(a);
   if(Atlas.left()===2){
     const race=pursuit(true);
     if(race){
       const {npc,target}=race,cycle=Math.floor((s.age-16)/6);
       if(s.atlas21?.cycle!==cycle)s.atlas21={cycle,taken:[]};
       s.atlas21.taken.push(target.i);a.wins[npc]++;
       report(a,names[npc]+' giành '+target.title+' ở '+Road.all()[target.i]+'.')
     }
   }
   if(age()%12!==0)return;
   const hunter=hunt(season()-1);a.taken=[];
   // Release the oldest claim so every landscape can eventually be found through its story.
   if(a.lords.length>=Math.min(10,pool(s).length-1)&&a.lords.length){
     const old=a.lords.shift();
     report(a,SkyLand.names[old.id]+' rời tay '+names[old.npc]+', trở về sơn hà.')
   }
   dispute(a);
   if(!hunter)return;
   const {npc,target}=hunter;
   a.lords.push({id:target.id,npc});a.wins[npc]++;
   report(a,names[npc]+' thu '+SkyLand.names[target.id]+' ở '+Road.all()[target.site]+'.')
 }
 function roster(){
   const a=state(),race=pursuit(),sites=Road.all().length;
   const cycle=Math.floor((s.age-16)/3),hunter=left()<=3?hunt(season()):null;
   return names.map((name,npc)=>{
     const claims=a.lords.filter(x=>x.npc===npc),wins=a.wins[npc]||0;
     const merit=3*claims.length+wins;
     const seeking=hunter?.npc===npc;
     const site=seeking?hunter.target.site:race?.npc===npc?race.target.i:seed(s,npc<10?11000+cycle*10+npc:50000+cycle*names.length+npc)%sites;
     const target=seeking?'một Thiên cảnh':race?.npc===npc?race.target.title:null;
     return {name,npc,...SkyPractice.progress(npc),claims,merit,site,target,seeking,wins,defeated:!!s.skyTitles?.includes(npc)}
   }).sort((a,b)=>b.merit-a.merit||b.level-a.level||a.npc-b.npc)
 }
 return {names,wants,init,valid,wild,holdings,award,annual,roster,left,pursuit,travelLeft:()=>3-(s.age-16)%3}
})();

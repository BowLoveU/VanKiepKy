'use strict';
// The map uses permanent Road IDs. The two local posts follow the last Road ID.
const WarCouncil=(()=>{
 const orders={
   War:['Xuất quân chiếm đóng',30,'atk'],Raid:['Xâm lược',45,'atk'],
   Peace:['Đi sứ',12,'letter'],Guard:['Bảo vệ',12,'hall'],Army:['Đưa quân bảo vệ',24,'hall'],
   Claim:['Chiếm đóng',60,'mountain']
 };
 const sites=()=>Road.all().length;
 function rank(){
   if(SonMon.active())return s.sonMon.path==='founder'?4:s.sonMon.rank;
   if(Frontier.side()<0)return 0;
   return wMode()?s.w.guild.rank:Houses.seat(s.order20)
 }
 const house=()=>Houses.mine()?.id??Frontier.side();
 function valid(f,age,count,n){
   const v=f.vote;
   if(v!==undefined&&(!v||!sane(v.year,age+1)||!sane(v.site,count+2)||!sane(v.faction,n+1)||
     !sane(v.house,91)||!Object.hasOwn(orders,v.order)||!Number.isInteger(v.target)||v.target< -1||v.target>90))return false;
   const g=f.guards;
   return g===undefined||!!g&&typeof g==='object'&&!Array.isArray(g)&&Object.entries(g).every(([k,a])=>
     String(+k)===k&&sane(+k,count)&&a&&[1,2].includes(a.force)&&sane(a.until,age+7))
 }
 const guard=i=>{
   const g=s.frontier?.guards?.[i];return g?.until>=s.age?g:null
 };
 const chance=(i,help)=>Math.max(0,(help==='Raid'?85:help?70:45)-[0,20,40][guard(i)?.force||0]);
 function site(i){
   if(i<sites()){
     const o=Frontier.owner(i),mine=Frontier.mine(i),bond=Frontier.affinity(Frontier.side(),o.id);
     const g=guard(i),defence=g?' · '+(g.force===2?'Trọng binh':'Tuần phòng')+' đến '+g.until+' tuổi':'';
     return {i,target:o.id,ours:o.ours,title:Road.all()[i],owner:o.name,glyph:mine?'mountain':'hall',
       kind:mine?'Mỏ linh thạch':'Cửa ải',yield:(mine?5:1)+' linh thạch/năm',bond,defence,
       choices:o.ours?['Guard','Army']:['War','Raid','Peace']}
   }
   const h=Houses.mine(),k=i-sites();
   if(!h||!sane(k,2))return;
   const x=Domains.lease(h.region,k);
   return {i,target:x.t?.owner??-1,ours:x.own,post:x,title:k?'Đầm sen · Tinh La Điện':'Mỏ quặng · Sơn Hà',
     owner:esc(x.owner||'Chưa có chủ'),glyph:k?'leaf':'mountain',kind:k?'Đầm sen':'Mỏ quặng',
     yield:x.qty+(k?' sen':' quặng')+'/năm',choices:x.own?['Guard','Army']:['Claim']}
 }
 function option(z,key){
   let [label,fee,glyph]=orders[key],reason='',effect='';
   if(key==='Claim'){
     fee=z.post.cost;
     if(z.target!==-1)label='Xâm lược';
     reason=z.post.reason;effect='Giữ điểm khai thác cho bản môn'
   }else if(key==='Peace'){
     effect='+25 hảo cảm';if(z.bond>=100)reason='Hảo cảm đã tối đa'
   }else if(key==='War'||key==='Raid'){
     effect=chance(z.i,key)+'% thắng · −30 hảo cảm'
   }else{
     const heavy=key==='Army',i=landOf(z);
     const turn=guard(i);
     if(!Frontier.owner(i).ours)reason='Cần chiếm '+Road.all()[i]+' để giữ tuyến này';
     else if(turn&&turn.force>=(heavy?2:1))reason='Đã có quân đến '+turn.until+' tuổi';
     effect=Road.all()[i]+' · Nguy cơ mất đất '+(heavy?'5% khi bị đánh · 6 năm':'25% khi bị đánh · 3 năm')
   }
   if(!reason&&s.frontier?.last===s.age)reason='Đã ra lệnh năm nay';
   if(!reason&&s.coin<fee)reason='Thiếu '+(fee-s.coin)+' linh thạch';
   return {label,fee,glyph,reason,effect}
 }
 // A garrison at a local deposit watches the approach through its home territory.
 const landOf=z=>z.post?Domains.site(z.post.h.region):z.i;
 function opinion(z){
   const v=s.frontier?.vote;
   return v?.year===s.age&&v.faction===Frontier.side()&&v.house===house()&&v.site===z.i&&v.target===z.target&&z.choices.includes(v.order)?v.order:null
 }
 function tally(z){
   const list=Free.active()&&!SonMon.active()?Lineage.roster().filter(p=>p.rank===3&&!p.guest&&p.k!==80):[];
   const votes=list.map(p=>z.choices[(p.seed+z.i+s.age)%z.choices.length]);
   const mine=opinion(z);
   if(mine)votes.push(mine);
   return z.choices.map(k=>orders[k][0]+' '+votes.filter(v=>v===k).length).join(' · ')
 }
 function issue(z,key,q){
   const f=Frontier.state(),me=Frontier.side();
   f.last=s.age;
   if(key==='Claim')return Domains.occupy(z.post);
   s.coin-=q.fee;
   if(key==='War'||key==='Raid')Frontier.clash(f,z.i,me,key);
   else{
     if(key==='Peace'){
       f.ties[Frontier.pair(me,z.target)]=Math.min(100,z.bond+25);
       f.report='Sứ giả trở về từ '+Frontier.name(z.target)+' · Hảo cảm '+Frontier.affinity(me,z.target)+'.'
     }else{
       const heavy=key==='Army',i=landOf(z);
       (f.guards??={})[i]={force:heavy?2:1,until:s.age+(heavy?6:3)};
       f.report=q.label+' · '+Road.all()[i]+' đến '+f.guards[i].until+' tuổi.'
     }
     log(q.label,f.report)
   }
   return f.report
 }
 function available(){
   return Desk.is('guild')&&alive()&&!s.battle&&!s.outcome16&&!s.victory18&&!dlg.open&&!Road.compulsory()&&
     !!app.querySelector('.warTable')&&Frontier.side()>=0
 }
 function go(id,i,ask){
   if(!available()||!sane(i,sites()+2))return;
   const z=site(i);if(!z)return;
   if(id==='borderSite')return WarTable.select(i);
   const vote=id.startsWith('borderVote'),key=id.slice(vote?10:6);
   if(rank()!==(vote?3:4)||!z.choices.includes(key))return;
   const q=option(z,key);
   const stamp={year:s.age,site:i,target:z.target,house:house(),faction:Frontier.side(),order:key};
   if(vote){
     if(opinion(z)===key||s.frontier?.last===s.age)return;
     const result=tradeOnce(()=>{
       Frontier.state().vote=stamp;
       log('Nghị sự · '+z.title,'Đã trình Tông chủ ý kiến '+q.label+'.');
       return 'Đã trình Tông chủ · '+q.label
     });
     if(result){render();notify(result)}
     return
   }
   if(q.reason)return;
   const run=s;
   ask(q.label+' · '+z.title+'?',q.effect+' · Tốn '+q.fee+' linh thạch và một lệnh năm nay.','Ra lệnh',()=>{
     if(!available()||run!==s||rank()!==4||stamp.house!==house()||stamp.faction!==Frontier.side()||stamp.year!==s.age)return;
     const now=site(i);
     if(!now||now.target!==stamp.target||!now.choices.includes(key))return;
     const next=option(now,key);
     if(next.reason||next.effect!==q.effect||next.fee!==q.fee)return;
     const message=tradeOnce(()=>issue(now,key,next));
     if(message){render();notify(message)}
   })
 }
 return {go,site,sites,rank,valid,option,tally,opinion,chance,guard}
})();

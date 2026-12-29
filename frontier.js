'use strict';
const Frontier=(()=>{
 const count=()=>Orders.schoolNames().length;
 const side=()=>SonMon.active()?count():wMode()?s.w.guild.member:s.order20?.id??-1;
 const name=i=>i===count()?s.sonMon?.name||'Sơn môn':Orders.schoolNames()[i];
 const pair=(a,b)=>[Math.min(a,b),Math.max(a,b)].join('-');
 const affinity=(a,b)=>a<0?0:a===b?100:s.frontier?.ties[pair(a,b)]??((a+b)%3===1?-25:0);
 const mine=i=>i%2===0;
 function valid(r){
   const f=r.frontier;
   if(f===undefined)return true;
   if(r.campaign!==undefined&&!sane(r.campaign,4))return false;
   const sites=[4,4,4,16][r.campaign||0],n=Orders.schoolNames(r.campaign||0).length;
   return !!f&&Array.isArray(f.land)&&f.land.length===sites&&f.land.every(i=>sane(i,n+1))&&
     !!f.ties&&typeof f.ties==='object'&&!Array.isArray(f.ties)&&Object.entries(f.ties).every(([k,v])=>{
       const [a,b]=k.split('-').map(Number);
       return sane(a,n+1)&&sane(b,n+1)&&a<b&&pair(a,b)===k&&Number.isInteger(v)&&Math.abs(v)<=100
     })&&Number.isSafeInteger(f.last)&&typeof f.report==='string'&&f.report.length<400
 }
 function state(){
   return s.frontier??={land:Road.all().map((_,i)=>Orders.owner(i).id),ties:{},last:-1,report:''}
 }
 function owner(i){
   const id=s.frontier?.land[i]??Orders.owner(i).id;
   return {id,name:esc(name(id)),ours:id===side()}
 }
 function risk(i){
   const n=affinity(side(),owner(i).id);
   return n<=-20?Math.min(55,10+Math.floor(-n/2)):0
 }
 function warning(i){
   const chance=risk(i);
   return '<em>'+(mine(i)?'Mỏ linh thạch':'Đất trấn thủ')+(chance?' · Phục kích '+chance+'%':' · Đường yên')+'</em>'
 }
 function clash(f,i,a,help){
   const b=f.land[i],won=rand(100)<(help?70:45);
   if(won)f.land[i]=a;
   f.ties[pair(a,b)]=Math.max(-100,affinity(a,b)-30);
   f.report=name(a)+(won?' chiếm được ':' bị đẩy lui tại ')+Road.all()[i]+(mine(i)?' và mỏ':'')+' · Đối thủ '+name(b)+'.';
   log('Tranh địa bàn',f.report)
 }
 function annual(){
   const f=state(),me=side();
   if(s.age%3===0&&f.last!==s.age-1){
     const i=rand(f.land.length),b=f.land[i],n=count()+Number(SonMon.active());
     const foes=Array.from({length:n},(_,a)=>a).filter(a=>a!==b&&affinity(a,b)<30);
     if(foes.length)clash(f,i,pick(foes),false)
   }
   const gain=f.land.reduce((v,id,i)=>v+(id===me?(mine(i)?5:1):0),0);
   if(gain){s.coin+=gain;s.log[0].body+=' · Địa tô +'+gain+' linh thạch.'}
 }
 function arrival(from){
   const i=Road.here(),chance=risk(i);
   if(!chance||from===i||Road.compulsory()||s.outcome16||s.victory18||s.chron.read||rand(100)>=chance)return;
   fight('Tuần vệ · '+name(owner(i).id),false);
   Object.assign(s.battle,{tag:'road24',pattern:s.land,paused:true,note:'Phục kích trên đất đối địch · Chọn đòn hoặc bật tự động.'});
   log('Phục kích',Road.at()+' · '+s.battle.name)
 }
 function render(){
   const me=side(),f=s.frontier,ready=me>=0&&f?.last!==s.age;
   return '<details class="path09 territory09"><summary>Thế lực · '+(me<0?'Xem địa bàn':esc(name(me))+' · '+Road.all().filter((_,i)=>owner(i).ours).length+' vùng')+'</summary>'+
    '<p>Mỗi ba năm có thể nổ ra giao tranh. Đất thường cho 1, mỏ cho 5 linh thạch mỗi năm. Hảo cảm từ 30 ngăn tranh chấp tự phát giữa hai bên. Từ −20 trở xuống, tuần vệ có thể phục kích khi đến.</p>'+
    (f?.report?'<p>'+esc(f.report)+'</p>':'')+'<small>'+(me<0?'Bái sư để điều quân hoặc đi sứ.':ready?'Một lệnh mỗi năm · Tranh đất giảm 30 hảo cảm.':'Đã ra lệnh năm nay.')+'</small>'+
    Road.all().map((place,i)=>{
      const o=owner(i),n=affinity(me,o.id);
      return '<div class="border09"><b>'+place+' · '+o.name+'</b>'+warning(i)+
       (o.ours?'<small>Đồng môn</small>':me<0?'':'<small>Hảo cảm '+n+'</small><div class="row">'+
       btn('borderWar:'+i,'Xuất quân · 70% · 30 linh thạch','sword','',!ready||s.coin<30)+
       btn('borderPeace:'+i,'Đi sứ · +25 · 12 linh thạch','letter','',!ready||s.coin<12||n>=100)+'</div>')+'</div>'
    }).join('')+'</details>'
 }
 function go(id,i){
   const a=side(),war=id==='borderWar',fee=war?30:12;
   if(!Desk.is('guild')||dlg.open||Road.compulsory()||a<0||!sane(i,Road.all().length)||s.coin<fee||s.frontier?.last===s.age)return;
   const b=owner(i).id,n=affinity(a,b);
   if(a===b||!war&&n===100)return;
   const f=state();f.last=s.age;s.coin-=fee;
   if(war)clash(f,i,a,true);
   else{
     f.ties[pair(a,b)]=Math.min(100,n+25);
     f.report='Sứ giả trở về từ '+name(b)+' · Hảo cảm '+affinity(a,b)+'.';
     log('Đi sứ',f.report)
   }
   Desk.refresh();app.querySelector('.territory09').open=true;notify(f.report)
 }
 return {render,go,annual,owner,warning,arrival,risk,valid}
})();

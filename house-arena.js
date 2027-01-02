'use strict';
const HouseArena=(()=>{
 const fugitives=['Tề Dạ · Quỷ đao','Độc y Nhan Lục','Sở Dực · Trộm ấn','Song kiếm Liêu Kỳ','Mạc Sa · Huyết ảnh','Hà Cương · Hỏa phù'];
 const stage=()=>`<g class="houseDuelStage">
   <path fill="#201419" stroke="#96684a" d="M0 164H480V201H0Z"/>
   <path stroke="#c3965e" stroke-width="3" d="M0 165H480M0 187H480"/>
   ${[26,91,389,454].map((x,i)=>`<g transform="translate(${x} ${i===0||i===3?65:89})">
     <path d="M0 0V127" stroke="#9b5b40" stroke-width="6"/>
     <path d="M-17 8H19V63L0 53 -17 63Z" fill="${i<2?'#882f29':'#236057'}" stroke="#d4a66d"/>
     <path d="M0 18L9 33 0 46 -9 33Z" fill="none" stroke="#e5be79"/>
   </g>`).join('')}
 </g>`;
 const fighterStyle=b=>{
   const n=(b.houseFight?.id??b.pattern??0)+(Houses.mine()?.id??0);
   return {cloak:['#793e52','#346b6a','#79503b','#535886','#8a392e','#685c32'][n%6],
     cap:['M-26 107L-31 78 -8 92 35 100 21 123 2 130Z','M-27 106Q-25 75 -8 70Q26 73 39 102L21 122 1 122Z','M-30 98L4 68 37 99 26 106 -24 110Z'][n%3]};
 };
 function valid(r){
   const x=r.order20?.hall29,b=r.battle?.houseFight;
   if(x?.lastTrial!==undefined&&!sane(x.lastTrial,2100)||x?.lastHunt!==undefined&&!sane(x.lastHunt,2100))return false;
   if(!b)return b===undefined;
   return !!x&&r.campaign===3&&r.battle.contest29===true&&sane(b.id,80)&&sane(b.seat,5)&&sane(b.stage,3)&&typeof b.hunt==='boolean'
 }
 function contest(x,key){
   const g=s.order20,rank=Houses.seat(g),third=rank===3;
   if(key!==1&&key!==2||third&&key!==1||rank+key>3&&!third)return null;
   const rival=Lineage.roster().find(v=>v.rank===rank+key&&!v.guest&&v.k!==80);
   if(!rival)return null;
   const period=third?50:10,open=s.age%period===0&&x.lastTrial!==s.age;
   return {name:rival.name,id:rival.k,seat:rival.rank,stage:key,seed:rival.seed,open,rule:third?'Tranh ghế Tông chủ':key===1?'Đối chiến một cấp':'Đối chiến vượt cấp',period,hunt:false}
 }
 function bounty(x,key){
   const stage=key-10;
   if(!sane(stage,3)||stage===2&&x.mentor<0)return null;
   const id=(s.age+Houses.mine().id+stage)%fugitives.length;
   return {name:fugitives[id],id,seat:0,stage,seed:id*7+5,open:x.lastHunt!==s.age,rule:'Truy sát',hunt:true}
 }
 function stats(v){
   const n=v.hunt?v.stage+1:v.seat,level=s.level;
   const hp=125+50*n+level*(75+10*n)+v.seed%27,power=13+n*4+level*6+v.seed%4;
   return {hp,max:hp,power,tag:'exercise',contest29:true,pattern:v.seed%5,houseFight:{id:v.id,seat:v.seat,stage:v.stage,hunt:v.hunt}}
 }
 function terms(v){
   const foe=stats(v),preview=Clash.preview(foe.hp,foe.power,foe.tag);
   const reward=v.hunt?'+'+(20+12*v.stage)+' cống hiến · +'+income(realmPay(90+60*v.stage))+' linh thạch':'Thắng đổi chỗ với '+Houses.seats[v.seat];
   return preview.hp+' sinh lực · '+preview.power+' công lực · '+reward
 }
 function slip(v,cmd){
   return btn('houseFight:'+cmd,Lineage.portrait(v.seed)+'<b>'+esc(v.name)+'</b><small>'+terms(v)+'</small><strong>'+(v.open?v.rule+' · 1 năm':v.hunt?'Đã nhận việc':'Kỳ tới · '+(s.age+v.period-s.age%v.period)+' tuổi')+'</strong>','','houseTicket',!v.open)
 }
 function board(x){
   return '<h3>Truy sát</h3><p>Hạ mục tiêu để nhận thưởng. Nhận lệnh là vào trận ngay. '+(x.mentor<0?'Bái sư để nhận lệnh đỏ nguy hiểm hơn.':'Lệnh thứ ba chỉ dành cho đệ tử có thầy.')+'</p><div class="houseBoard">'+[10,11,12].map(i=>{
     const v=bounty(x,i);return v?slip(v,i):''
   }).join('')+'</div>'
 }
 function panel(x){
   const rank=Houses.seat(s.order20);
   return '<section class="houseArena"><div><h3>Đấu thăng tiến · '+Houses.title(s.order20)+'</h3><p>Đấu trên một hoặc hai bậc mỗi 10 năm. Chỉ Trưởng lão được tranh ghế Tông chủ mỗi 50 năm.</p></div><div class="houseBoard">'+
     (rank===4?'<p>Ngươi đang giữ ghế Tông chủ.</p>':[1,2].map(i=>{const v=contest(x,i);return v?slip(v,i):''}).join(''))+'</div></section>'
 }
 function go(x,id,key,ask){
   if(id!=='houseFight')return;
   const hunt=x.page===1,v=hunt?bounty(x,key):contest(x,key);
   if(!v?.open)return;
   const age=s.age;
   ask(v.rule+' · '+v.name+'?',terms(v)+'. Trận đấu mất 1 năm. Thua giữ nguyên vị trí, mất đan đã dùng và không nhận thưởng.','Vào trận',()=>{
     if(!Desk.is('guild')||s.order20?.hall29!==x||s.age!==age||x.page!==(hunt?1:4)||Road.compulsory())return;
     const current=hunt?bounty(x,key):contest(x,key);
     if(!current?.open||current.id!==v.id)return;
     if(tradeOnce(()=>{
       fight(v.name,false);Object.assign(s.battle,stats(v));
       if(hunt)x.lastHunt=age;else x.lastTrial=age;
       return true
     }))Desk.refresh()
   },null,12)
 }
 function settle(win){
   const g=s.order20,x=g.hall29,b=s.battle,v=b.houseFight,prior=Houses.seat(g);
   s.battle=null;s.hp=Math.max(1,s.hp);
   const credit=20+12*v.stage;
   if(win){
     s.won++;
     if(v.hunt){
       g.credit+=credit;g.total+=credit;g.jobs++;x.jobs++
     }else{
       (x.chairs??=[]).push([v.id,prior]);g.houseSeat=v.seat;g.rank=Math.max(1,v.seat)
     }
   }
   const body=win?v.hunt?'Hạ '+b.name+' · +'+credit+' cống hiến.':b.name+' xuống '+Houses.seats[prior]+'. Ngươi giữ ghế '+Houses.seats[v.seat]+'.':'Chưa thắng '+b.name+'. Môn vị giữ nguyên.';
   Life.year(win?v.hunt?'Hoàn thành lệnh truy sát':'Thăng '+Houses.seats[v.seat]:'Lui đài',body,win?v.hunt?{coin:realmPay(90+60*v.stage),xp:50}:{xp:60,hp:20}:{hp:30})
 }
 return {valid,board,panel,go,settle,stage,fighterStyle}
})();

'use strict';
// A clue, a pact and a route all belong to one life. Only the four-seal lock spans doors.
const RealmExpedition=(()=>{
 const complete=v=>v?.notes.length===4&&v.notes.every(n=>n.done);
 const turns=[3,6,12,9];
 const tools=['pledge','crane','oracle','retry','turn','cover','blood','refine'];
 function valid(v,door){
   if(v.focus!==undefined&&!v.notes.some(n=>n.id===v.focus&&!door(n)))return false;
   if(v.seals!==undefined&&(!complete(v)||![0,3,5,6,9,10,12,15].includes(v.seals)))return false;
   return true
 }
 function validNote(n,max,open){
   if(n.mirror!==undefined&&(!open||!sane(n.mirror,max)||n.mirror===n.sites.at(-1)))return false;
   const p=n.pact;
   if(p===undefined)return true;
   if(!open||!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).some(k=>!tools.includes(k)))return false;
   if(tools.some(k=>k!=='oracle'&&k!=='crane'&&p[k]!==undefined&&p[k]!==true))return false;
   if(p.oracle!==undefined&&!sane(p.oracle,6)||p.crane!==undefined&&![3,5].includes(p.crane))return false;
   if(p.crane&&p.pledge||p.cover&&!n.path.includes('o'))return false;
   if(p.turn&&RealmTrails.route(n).length<2||p.blood&&!n.id)return false;
   return !(p.blood||p.refine)||RealmTrails.current(n)===6
 }
 function journalTools(n,open,near){
   if(n.done)return btn('realmDream:'+n.id,'Luyện lại','moon');
   if(!open){
     const active=s.hiddenRealms.focus===n.id;
     return btn((active?'gateRelease:':'gateFocus:')+n.id,active?'Thôi lần dấu':'Lần theo','compass',active?'primary':'')
   }
   return !near&&n.mirror===undefined&&!n.path&&!n.trail?
     btn('gateMirror:'+n.id,'Dẫn cửa về đây · 24 thạch','portal25','',s.coin<24):''
 }
 function sealLock(v){
   if(!complete(v))return '';
   const mask=v.seals||0;
   if(mask===15)return '<section class="sealLock"><strong>Tứ ấn đã sáng</strong><p>Đã nhận 2 linh đan. Các cửa vẫn mở trong mộng để ngươi luyện lại.</p></section>';
   const names=['Đèn','Trà','Mây','Sao'];
   const buttons=names.map((name,i)=>btn('gateSeal:'+(mask*10+i),name+' · '+(mask&(1<<i)?'Sáng':'Tắt'),['boat','leaf','mountain','moon'][i],mask&(1<<i)?'primary':'',false,'Đảo '+name+' và '+names[(i+1)%4])).join('');
   return '<section class="sealLock"><strong>Khóa Tứ ấn</strong><p>Chạm một ấn để đảo sáng tối của nó và ấn kế tiếp. Sau Sao là Đèn. Thắp cả bốn để nhận 2 linh đan một lần.</p><div>'+buttons+'</div></section>'
 }
 function deskAction(id,i,v,door,lock){
   if(!['gateFocus','gateRelease','gateMirror','gateSeal'].includes(id))return false;
   if(!Desk.is('realms')||dlg.open||lock||!sane(i,160)||!v)return true;
   const n=v.notes.find(x=>x.id===i);
   if(id==='gateSeal'){
     const mask=v.seals||0;
     if(!complete(v)||mask===15||Math.floor(i/10)!==mask||i%10>3)return true;
     v.seals=mask^turns[i%10];
     if(v.seals===15){
       s.pill+=2;log('Khóa Tứ ấn','Bốn đốm sáng nhập vào lòng tay. · Linh đan +2')
     }
   }else if(!n||n.done)return true;
   else if(id==='gateMirror'){
     if(!door(n)||n.mirror!==undefined||n.path||n.trail||n.sites.at(-1)===Road.here()||s.coin<24)return true;
     n.mirror=Road.here();s.coin-=24;
     log('Dẫn cửa','Bóng cửa đã in xuống '+Road.at()+'. · Linh thạch −24')
   }else if(door(n))return true;
   else if(id==='gateRelease'){
     if(v.focus!==i)return true;
     delete v.focus
   }else v.focus=i;
   save();render();return true
 }
 // Keep the forecast and the actual charge on the same branch of the decision.
 function offers(n){
   const p=n.pact||{},step=n.path.length,node=RealmTrails.current(n);
   const move=RealmTrails.exits(n).length>0;
   const list=[];
   const add=(name,label,off,apply)=>list.push({name,label,off,commit:()=>{apply();n.pact=p}});
   if(!step&&!p.retry&&!p.pledge&&!p.crane){
     add('pledge','Cược 12 thạch · Đúng cả ba và vượt đỉnh nhận thêm 36 thạch',s.coin<12,()=>{s.coin-=12;p.pledge=true});
     for(const pos of [3,5]){
       add('crane'+pos,'Dẫn hạc tới '+RealmTrails.at(n.id).names[pos]+' · Đúng tại đó và rời an toàn thêm 1 đan',false,()=>p.crane=pos)
     }
   }
   if(!move&&node<6){
     if(p.oracle===undefined)add('oracle','Soi đáp án · 12 thạch',s.coin<12,()=>{s.coin-=12;p.oracle=node});
     if(step&&!p.turn)add('turn','Đổi nhánh · Một lần miễn phí',false,()=>{
       const route=RealmTrails.route(n),parent=Number(route.at(-2));
       n.trail=route.slice(0,-1)+RealmTrails.next(parent).find(x=>x!==node);
       p.turn=true
     })
   }
   if(move&&n.path.endsWith('x')&&!p.retry&&RealmDepths.canRetry(n)){
     add('retry','Đốt 1 linh đan · Trả lời lại'+(p.pledge?', vẫn mất cược':''),s.pill<1,()=>{
       // Reconstruct the old journal's stop before shortening its list of answers.
       n.trail=RealmTrails.route(n);
       s.pill--;p.retry=true;n.path=n.path.slice(0,-1)
     })
   }
   if(node<6&&n.path.includes('o')&&!p.cover){
     add('cover','Gửi 6 thạch · Tắt cả hai đèn hoặc thua trận nhận thêm 24 thạch',s.coin<6,()=>{s.coin-=6;p.cover=true})
   }
   if(node===6){
     if(n.id&&!p.blood)add('blood','Vẽ huyết phù · Mất 12 sinh lực, trấn thủ giảm 20% máu gốc',s.hp<=12,()=>{s.hp-=12;p.blood=true});
     add('refine',p.refine?'Thôi luyện thạch':'Luyện thạch · Đổi 12 thạch thưởng lấy 15 tu vi nếu còn chỗ',false,()=>{
       if(p.refine)delete p.refine;else p.refine=true
     })
   }
   return list
 }
 function equipment(n,lock,answer){
   const p=n.pact||{},node=RealmTrails.current(n);
   const effects=[];
   if(p.pledge)effects.push(p.retry||n.path.includes('x')?'Đã mất cược':'Giữ cược · Đúng cả ba và qua đỉnh mới được thưởng');
   if(p.crane){
     const reached=RealmTrails.route(n)[2]===String(p.crane)&&n.path[2]==='o';
     effects.push(n.path.length<3?'Đưa hạc tới '+RealmTrails.at(n.id).names[p.crane]+' · Đúng tại đó và rời an toàn để nhận 1 đan':
       reached?'Đã đưa hạc tới nơi · Rời an toàn để nhận 1 đan':'Hạc chưa tới nơi')
   }
   if(p.cover)effects.push('Đã gửi thạch');
   if(p.blood)effects.push('Đã vẽ huyết phù');
   if(p.refine)effects.push('Chỉ đổi khi còn chỗ cho 15 tu vi sau thưởng, Đốn ngộ và tu vi qua năm');
   if(p.oracle===node&&answer)effects.push('Gương soi · '+answer);
   const options=offers(n).map(x=>btn('gateTool'+x.name+':'+n.id,x.label,'','',lock||x.off)).join('');
   const pact=!n.path&&!p.retry&&!p.pledge&&!p.crane?'<p>Chỉ chọn một lời hẹn, cược thạch hoặc dẫn hạc. Rút sớm sẽ mất cược.</p>':'';
   return (effects.length?'<p class="gateEffects">'+effects.join('<br>')+'</p>':'')+
     (options?'<details class="realmTools"><summary>Hành trang · '+s.coin+' thạch · '+s.pill+' đan</summary>'+pact+'<div>'+options+'</div></details>':'')
 }
 function use(n,id){
   const tool=offers(n).find(x=>'gateTool'+x.name===id);
   if(!tool||tool.off)return false;
   tool.commit();return true
 }
 function reward(n,end,e,failed){
   const p=n.pact;
   if(!p)return e;
   if(failed){
     if(p.cover)e.coin+=30;
     return e
   }
   if(p.pledge&&end&&!p.retry&&n.path==='ooo')e.coin+=45;
   if(p.crane&&RealmTrails.route(n)[2]===String(p.crane)&&n.path[2]==='o')e.pill=(e.pill||0)+1;
   if(p.refine&&Life.roomAfterEvent(e.xp||0)>=15){
     e.coin-=15;e.xp=(e.xp||0)+30
   }
   return e
 }
 const health=n=>Math.round(RealmDepths.guardian(n).hp*(n.pact?.blood?0.8:1));
 return {valid,validNote,journalTools,sealLock,deskAction,equipment,use,reward,health}
})();


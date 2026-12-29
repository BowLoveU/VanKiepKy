'use strict';
// Keep the original story IDs and insert extra crossings between them. A journal
// already in progress in the previous version can finish on its original route.
const RealmDepths=(()=>{
 const lamps=name=>({name,kind:'Đèn',glyph:'moon',coin:10});
 const ford=name=>({name,kind:'Đá',glyph:'shard',coin:15});
 const foe=(name,hp,power,elite=false)=>({name,hp,power,elite,kind:elite?'Tinh anh':'Quái',glyph:elite?'crown':'atk',coin:elite?45:20});
 const paths=[
   [],
   [{after:1,lanes:[lamps('Lồng đèn')]},
    {after:3,lanes:[foe('Chim trà',62,9),foe('Mộc khôi',92,13,true)]}],
   [{after:1,lanes:[ford('Đá nổi'),foe('Sói mây',115,17)]},
    {after:1,lanes:[foe('Ưng bạc',130,18)]},
    {after:3,lanes:[lamps('Đèn gió'),foe('Hổ đá',172,24,true)]}],
   [{after:1,lanes:[lamps('Tinh đăng')]},
    {after:1,lanes:[foe('Mặc xà',195,24),foe('Tinh ảnh',263,32,true)]},
    {after:3,lanes:[ford('Cầu sao'),foe('Ảnh lang',215,27)]},
    {after:3,lanes:[foe('Hộ tinh',310,34,true)]}]
 ];
 const rows=n=>n.pass!==undefined||!n.path&&!n.trail&&!n.done?paths[n.id]:[];
 // An already opened legacy trail still uses its original keeper forecast.
 const guards=[null,{hp:135,power:17},{hp:258,power:29},{hp:462,power:42}];
 const guardian=n=>n.pass===undefined?RealmTrails.at(n.id):guards[n.id];
 const count=n=>n.pass?.length||0;
 const pending=n=>{
   const row=rows(n)[count(n)];
   return row?.after===n.path.length?row:null
 };
 const room=n=>pending(n)?.lanes[n.room?.lane];
 const paid=n=>n.pass?.reduce((sum,j,i)=>sum+(j<0?0:paths[n.id][i].lanes[j].coin),0)||0;
 const canRetry=n=>!n.room&&paths[n.id][count(n)-1]?.after!==n.path.length;
 const size=n=>n.id+3;
 const limit=n=>n.id+1;
 function valid(n){
   if(n.pass===undefined)return !Object.hasOwn(n,'room');
   const rows=paths[n.id];
   if(!n.id||!Array.isArray(n.pass)||n.pass.length>rows.length||!n.trail)return false;
   for(const [i,row] of rows.entries()){
     const j=n.pass[i];
     if(i<count(n)){
       if(row.after>n.path.length||!(sane(j,row.lanes.length)||j===-1&&!row.lanes[0].hp))return false
     }else if(row.after<n.trail.length||row.after<n.path.length)return false
   }
   if(n.room===undefined)return true;
   const place=room(n),moves=n.room?.moves;
   return !!place&&sane(n.room.lane,2)&&!n.done&&Array.isArray(moves)&&moves.length<=(place.hp?0:limit(n)-1)&&
     moves.every(i=>sane(i,size(n)))&&new Set(moves).size===moves.length
 }
 // Receipts identify the actual crossing. Never replay a victory to claim its coins.
 function matches(n,b,receipt){
   const i=b.crossing,j=b.lane;
   if(!sane(i,paths[n.id].length)||!sane(j,2)||!n.pass)return false;
   const place=paths[n.id][i].lanes[j];
   if(!place?.hp||b.name!==place.name||b.boss!==false||b.realmId!==n.id||b.tag!=='realmKeeper'||b.pattern!==n.id)return false;
   if(!receipt)return i===count(n)&&place===room(n)&&n.room.lane===j;
   return b.hp===0?!n.done&&i+1===count(n)&&n.pass[i]===j:n.done&&i===count(n)&&n.path.length===paths[n.id][i].after
 }
 function describe(item){
   if(!item.hp)return item.kind==='Đèn'?'Thắp đèn':'Ghép đá';
   const b=Clash.preview(item.hp,item.power,'realmKeeper');
   return item.kind+' · '+b.hp+' máu · '+b.power+' công'
 }
 // Generate a reachable target by applying different moves to a solved state.
 function puzzle(n){
   const len=size(n),hand=n.room.moves,lantern=room(n).kind==='Đèn',key=67000000+n.id*100+count(n)*10;
   const order=Array.from({length:len},(_,i)=>i);
   for(let i=len-1;i;i--){
     const j=Wander.die(key+i,i+1);[order[i],order[j]]=[order[j],order[i]]
   }
   const pattern=order.slice(0,limit(n)),costs=order.map(i=>[2,3,5,7,11,13][i]);
   if(lantern){
     const all=(1<<len)-1;
     const flip=(mask,i)=>mask^(1<<i)^(i+1<len?1<<(i+1):n.id===1?1:0);
     const mask=hand.reduce(flip,pattern.reduce(flip,all));
     return {won:mask===all,labels:order.map((_,i)=>(i+1)+' · '+((mask>>i)&1?'Sáng':'Tắt')),lit:mask,
       hint:'Thắp hết đèn trong '+limit(n)+' lượt. Mỗi chạm đảo đèn đó và đèn kế tiếp. '+(n.id===1?'Đèn cuối nối về đầu.':'Đèn cuối chỉ đảo chính nó.')}
   }
   const sum=ids=>ids.reduce((a,i)=>a+costs[i],0);
   const goal=sum(pattern);
   return {won:hand.length===limit(n)&&sum(hand)===goal,labels:costs.map(x=>'+'+x),
     hint:'Ghép đúng '+limit(n)+' phiến đá để sang bờ. Độ dài cầu '+sum(hand)+' / '+goal+'.'}
 }
 function scene(n,lock){
   const row=pending(n),place=room(n),key=n.id*100+count(n)*10;
   const gain=x=>income(x.coin)+' thạch';
   if(!place){
     const actions=row.lanes.map((x,j)=>btn('realmFork:'+(key+j),x.name+' · '+describe(x)+' · +'+gain(x),x.glyph,'',lock)).join('');
     return {story:['','Mùi trà dẫn ngươi qua cổng trúc.','Làn mây tách ra, để lộ một lối đi.','Một vệt mực rơi xuống, hóa thành bậc thang.'][n.id]+' Chọn lối vượt ải.',
       actions,info:'Thưởng cộng khi rời an toàn. Thua trận sẽ khép cửa, mất 1 năm.'}
   }
   if(place.hp)return {story:place.name+' đang chắn lối. Hạ đối thủ để qua cửa này.',
     actions:btn('realmDuel:'+key,'Giao đấu · '+describe(place),'atk','',lock),
     info:'Thắng · +'+gain(place)+' khi rời an toàn. Thua · Còn 1 máu trước khi hồi qua năm, khép cửa và mất 1 năm.'};
   const p=puzzle(n),hand=n.room.moves;
   const keys=p.labels.map((label,k)=>btn('realmTile:'+(key+k),label,'',p.lit>>k&1?'lit':'',lock||hand.includes(k))).join('');
   return {story:place.kind==='Đèn'?'Ánh đèn lay động từng đôi một trên vách.':'Từng phiến đá nổi lên khỏi biển mây.',
      actions:'<div class="passPuzzle" data-reading-frame="challenge-'+key+'"><strong>'+p.hint+'</strong><div>'+keys+'</div><small>Đã chọn '+hand.length+'/'+limit(n)+' · Mỗi ô một lần</small></div>',
      info:'Đúng · +'+gain(place)+' khi rời an toàn. Hết lượt mà sai · Mất 20% máu tối đa, còn ít nhất 1 máu. Vẫn được đi tiếp.'}
 }
 function finish(n,won){
   n.pass.push(won?n.room.lane:-1);
   delete n.room
 }
 function choose(n,id,i){
   const row=pending(n),k=i%10;
   if(!row||Math.floor(i/10)!==n.id*10+count(n))return;
   if(id==='realmFork'&&!n.room&&row.lanes[k])n.room={lane:k,moves:[]};
   else if(id==='realmTile'&&room(n)&&!room(n).hp&&k<size(n)&&!n.room.moves.includes(k)){
     n.room.moves.push(k);
     const {won}=puzzle(n);
     if(won||n.room.moves.length===limit(n)){
       const loss=won?0:Math.min(s.hp-1,Math.ceil(s.max/5));
       s.hp-=loss;
       const note=won?'Vượt ải · Thêm '+income(room(n).coin)+' linh thạch khi rời an toàn.':'Trượt chân · Mất '+loss+' máu, không nhận thưởng ải này.';
       log(room(n).name,note);notify(note);finish(n,won)
     }
   }
 }
 return {rows,count,pending,room,paid,canRetry,valid,matches,scene,finish,choose,guardian}
})();

'use strict';
const PuzzleHouse=(()=>{
 const rules=[
  'Xoay một chắn để tăng bóng ở đó một nấc và bóng bên phải hai nấc, qua nấc 2 trở lại 0. Ghép ba vầng sáng theo mẫu trong sáu lần.',
  'Đò chở tối đa một con và một chuông. Bờ vắng lái đò có từ hai con phải có chuông. Được quay về không.',
  'Ghép từ dấu núi bên trái sang bến bên phải. Nối đường núi nét mảnh và tim sông nét đậm. Một mảnh có bờ tràn mùa lũ.',
  'Một trong chín viên nhẹ hơn. Chạm từng viên để chuyển từ khay sang trái, sang phải rồi về khay. Chỉ cân hai lần, sau đó chọn viên rỗng.',
  'Bếp có ba tầng. Củi nóng ngay, than tăng nhiệt về sau, đá hút nhiệt. Mỗi lượt đổi chỗ để cả hai nồi nhận đúng nhiệt ghi trên thẻ.',
  'Gấp nan còn ướt sang nan đối diện nếp gấp để in cánh hạc. In từ ngoài vào. Nét chồng lên mực ướt sẽ nhòe.',
  'Gõ mõ dời cả đàn một ô. Cá bạc bơi ngược, đá chặn riêng từng lạch. Gom cá vàng và cá bạc vào ao ký hiệu ◎.',
  'Xếp bảy hòn từ thấp tới cao vào chín ô. Nhìn từ bốn cổng theo hàng hoặc cột, đá cao che đá thấp hơn ở sau. Chạm cổng để xem các hòn khuất.',
  'Nối một ống vào từng cửa. Mỗi khúc quanh ↱ tốn thêm một nhịp. Cho gió đến ba cửa cùng lượt.',
  'Đổi tre lấy thuốc trong bốn lần trao tay. Mỗi người chỉ nhận vật mình đang cần. Có thể trả lại món đã đổi.'
 ];
 const list=n=>Array.from({length:n},(_,i)=>i);
 const press=(k,label,off=false,active=false)=>'<button type="button" class="ph-btn'+(active?' is-active':'')+'" data-puzzle="'+k+'" '+(off?'disabled':'')+'>'+label+'</button>';
 const row=t=>'<div class="ph-row">'+t+'</div>';
 const p=t=>'<p>'+t+'</p>';
 const names=['Hổ','Cáo','Sói','Chuông'];
 const bank=(a,v)=>names.filter((_,i)=>a[i]===v).join(' · ')||'Trống';
 const blocked=(a,v)=>a.slice(0,3).filter(x=>x===v).length>=2&&a[3]!==v;
 const rocks=[2,1,3,0,4,0,7,5,6];
 function sight(a,d){
   const seen=[];
   for(let j=0;j<3;j++){
     let high=0;
     for(let n=0;n<3;n++){
       const k=d%2?2-n:n,i=d<2?3*j+k:j+3*k;
       if(a[i]>high){seen.push(a[i]);high=a[i]}
     }
   }
   return seen
 }

 function tile(i){
   const h=k=>[10,21,14,26,8,18,12][k];
   const water=k=>[48,39,57,44,51,34,52][k];
   const path='M0 '+water(i)+'L68 '+water(i+1);
   return '<svg aria-hidden="true" width="58" height="60" viewBox="0 0 68 68"><path d="M0 '+h(i)+'L34 3L68 '+h(i+1)+'" fill="none" stroke="currentColor" stroke-width="2"/><path d="'+path+'" stroke="#98afad" stroke-width="'+(i===3?17:8)+'"/><path d="'+path+'" stroke="#17393d" stroke-width="3"/></svg>'
 }
 const patterns=[[0,1,2,0],[2,1,0,2]];
 function heat(a,t){
   const [b,m,u]=a.map(i=>[8-t,3+t,1][i]);
   return [b*2+m,u*2+m]
 }
 const fuels=['Củi','Than','Đá'];
 const order=i=>[[0,1,2],[1,2,0],[2,0,1],[0,2,1],[1,0,2],[2,1,0]][i];
 const merchants=[['Thợ đan','Tre','Giỏ'],['Nhà đò','Giỏ','Muối'],['Bà bếp','Muối','Cháo'],['Y quán','Cháo','Thuốc'],['Thợ sáo','Tre','Sáo'],['Người chăn','Sáo','Sữa']];
 function initial(id,seed){
   return [
    {shade:[0,0,0]}, {a:[0,0,0,0],side:0,take:-1,bell:false},
    {tiles:[]}, {pans:Array(9).fill(0),secret:seed??Math.floor(Math.random()*9),log:[]},
    {recipe:0,t:0}, {ink:[],fold:0}, {fish:[0,1,6]}, {a:Array(9).fill(0),gate:0},
    {pipes:[1,1,1]}, {item:'Tre',used:[]}
   ][id-259]
 }
 function render(id,x){
   switch(id){
    case 259:return p('Ánh trăng cần có · ◐　○　●')+row(x.shade.map((n,i)=>press(i,['○','◐','●'][n]+' · Chắn '+(i+1))).join(''));
    case 260:return [0,1].map(j=>p((j?'Hữu':'Tả')+' ngạn '+(j===x.side?'⛵ ':'')+bank(x.a,j))).join('')+row(names.map((n,i)=>press(i,n,x.a[i]!==x.side,i===3?x.bell:x.take===i)).join(''))+press('go',x.side?'Chèo về':'Sang sông');
    case 261:return p('Nối đủ 5 mảnh · '+x.tiles.length+'/5')+'<div class="mapRepair">'+tile(0)+x.tiles.map(tile).join('')+'</div>'+row([4,2,5,1,3].map(i=>press(i,'<span class="tileKey">Mảnh '+i+'</span>'+tile(i),x.tiles.includes(i))).join(''));
    case 262:return p('Cân '+x.log.length+'/2 · '+x.log.join(' · '))+row(x.pans.map((n,i)=>press(i,(i+1)+' '+(x.guess?'?':['○','Trái','Phải'][n]))).join(''))+(x.guess?'':press('weigh','Cân hai đĩa',x.log.length>=2)+press('guess','Chọn viên nhẹ'));
    case 263:{
      if(x.t===4)return p(x.won?'Hai nồi đã chín.':'Lượt cuối lệch nhiệt. Hoàn tác để xếp lại bếp.');
      const [a,b]=heat(order(patterns[x.recipe][x.t]),x.t);
      return press('recipe','Đổi công thức · '+(x.recipe?'Canh lạnh':'Trà nóng'))+p('Lượt '+(x.t+1)+' · Nồi dưới '+a+'–'+(a+1)+'° · Nồi trên '+b+'–'+(b+1)+'°')+p('Từ dưới lên · nhiệt hai nồi')+row(list(6).map(i=>press(i,order(i).map(j=>fuels[j]).join(' / ')+' · '+heat(order(i),x.t).join('° / ')+'°')).join(''))
    }
    case 264:return p('Mẫu　╲   ╲   ♢   ╱   ╱')+p([0,1,2,3,4].map((_,i)=>i===2?'♢':x.ink.includes(i)?i<2?'╲':'╱':'·').join('　'))+row([0,1,3,4].map(i=>press('fold'+i,'Nếp '+(i+1),x.ink.includes(i),i===x.fold)).join(''))+p('In từ nan '+(5-x.fold)+' sang nan '+(1+x.fold))+press('print','Gấp theo nếp này',x.ink.includes(x.fold));
    case 265:return ['Vàng','Vàng','Bạc'].map((label,j)=>p(label+'　'+list(7).map(i=>x.fish[j]===i?'◆':i===[3,4,2][j]?'▣':i===[2,3,3][j]?'◎':'·').join('　'))).join('')+row(press(0,'← Gõ trái')+press(1,'Gõ phải →'));
    case 266:{
      const seen=sight(x.a,x.gate);
      return row(['Tây','Đông','Bắc','Nam'].map((t,i)=>press('gate'+i,t+' '+sight(x.a,i).length+'/'+sight(rocks,i).length,false,i===x.gate)).join(''))+
        '<div class="ph-grid-3">'+x.a.map((n,i)=>press(i,n?n+(seen.includes(n)?' · thấy':' · khuất'):'Ô '+(i+1),!!n||x.a.filter(Boolean).length===7)).join('')+'</div>'
    }
    case 267:return x.pipes.map((n,i)=>p('Cửa '+(i+1)+' · '+'↱'.repeat(i)+' '+(n+i)+' nhịp')+row([1,2,3].map(j=>press(10*i+j,'Ống '+j,false,n===j)).join(''))).join('')+press('wind','Thổi thử')+(x.wind?'<div class="windSteps">'+x.pipes.map((n,i)=>p(list(n+i).map(j=>'<i style="--step:'+j+'">➤</i>').join('')+' ◇')).join('')+'</div>':'');
    case 268:return p('Đang mang · '+x.item+' · '+x.used.length+'/4')+row(merchants.map(([t,a,b],i)=>press(i,t+' · '+(x.used.includes(i)?'đã đổi':a+' → '+b),a!==x.item||x.used.includes(i)||x.used.length>=4)).join(''))
   }
 }
 function step(id,x,k,i){
   switch(id){
    case 259:x.shade[i]=(x.shade[i]+1)%3;x.shade[(i+1)%3]=(x.shade[(i+1)%3]+2)%3;
      x.won=x.shade.join('')==='102';x.lost=x.history.length>=6&&!x.won;return;
    case 260:
      if(k!=='go'){
        if(i===3)x.bell=!x.bell;else x.take=x.take===i?-1:i;
        return
      }
      if(x.take>=0)x.a[x.take]=1-x.side;
      if(x.bell)x.a[3]=1-x.side;
      if(blocked(x.a,x.side)){x.lost=true;x.message='Bờ vắng thiếu chuông.';return}
      x.side=1-x.side;x.take=-1;x.bell=false;x.crossed=(x.crossed||0)+1;
      x.won=x.a.every(n=>n===1);return;
    case 261:x.tiles.push(i);if(x.tiles.length===5){x.won=x.tiles.join('')==='12345';x.lost=!x.won}return;
    case 262:
      if(k==='guess'){x.guess=true;return}
      if(k==='weigh'){
        const weight=n=>x.pans.reduce((sum,p,j)=>sum+(p===n?10-Number(j===x.secret):0),0);
        const d=weight(1)-weight(2);
        x.log.push(d===0?'Cân bằng':d<0?'Trái nhẹ':'Phải nhẹ');x.pans.fill(0);x.guess=x.log.length===2;return
      }
      if(x.guess){x.won=i===x.secret;x.lost=!x.won;return}
      x.pans[i]=(x.pans[i]+1)%3;return;
    case 263:
      if(k==='recipe'){x.recipe=1-x.recipe;x.t=0;return}
      const target=heat(order(patterns[x.recipe][x.t]),x.t);
      x.lost=heat(order(i),x.t).some((v,j)=>v<target[j]||v>target[j]+1);
      x.t++;x.won=!x.lost&&x.t===4;return;
    case 264:
      if(k.startsWith('fold')){x.fold=Number(k.at(-1));return}
      if(Math.abs(x.fold-2)===1&&!x.ink.includes(x.fold>2?4:0)){x.lost=true;x.message='Mực ở đầu cánh còn ướt.';return}
      x.ink.push(x.fold);x.won=x.ink.length===4;return;
    case 265:x.fish=x.fish.map((v,j)=>{
      const to=v+(i?1:-1)*(j===2?-1:1);
      return to<0||to>6||to===[3,4,2][j]?v:to
    });x.won=x.fish.join('')==='233';return;
    case 266:
      x.a[i]=x.a.filter(Boolean).length+1;
      x.won=x.a[i]===7&&list(4).every(d=>sight(x.a,d).length===sight(rocks,d).length);return;
    case 267:
      if(k==='wind'){x.wind=true;x.won=x.pipes.every((n,j)=>n+j===x.pipes[0]);return}
      x.wind=false;x.pipes[Math.floor(i/10)]=i%10;return;
    case 268:x.item=merchants[i][2];x.used.push(i);x.won=x.item==='Thuốc';return
   }
 }
 function view(id,state){
   const x=state.history?state:initial(id,0);
   const msg=x.won?'Đã giải xong'+(id===260?' · '+x.crossed+' chuyến':''):x.lost?(x.message||(id===262?'Chưa đúng viên ngọc. Hãy làm lại.':'Chưa khớp. Hãy lùi một bước.')):'';
   return '<section class="ph-wrap">'+p(rules[id-259])+(msg?'<strong role="status">'+msg+'</strong>':'')+
    '<div '+((x.won&&id!==266)||x.lost?'inert':'')+'>'+render(id,x)+'</div>'+
    row(press('undo','Hoàn tác',!x.history?.length||x.won||id===262)+press('reset','Làm lại'))+'</section>'
 }
 function act(id,x,key){
   if(!x.history||key==='reset'){
     for(const k of Object.keys(x))delete x[k];
     Object.assign(x,initial(id),{history:[]});if(key==='reset')return
   }
   if(id===266&&/^gate[0-3]$/.test(key)){x.gate=Number(key.at(-1));return}
   if(x.won)return;
   if(key==='undo'&&id!==262&&x.history.length){
     const history=x.history,prior=history.pop();
     for(const k of Object.keys(x))delete x[k];
     Object.assign(x,prior,{history});return
   }
   if(x.lost||key==='undo')return;
   const {history,...copy}=x;
   history.push(JSON.parse(JSON.stringify(copy)));if(history.length>48)history.shift();
   step(id,x,key,Number(key))
 }
 return {view,act}
})();

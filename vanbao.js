'use strict';
// Vạn Bảo settles in whole linh thạch. Its quotes already include currency conversion.
const VanBao=(()=>{
 const companies=[
   ['Thanh Vân','Dược điền',34,12],
   ['Hải Đăng','Thuyền buôn',58,21],
   ['Xích Sơn','Khai khoáng',90,32]
 ];
 const prices=[500,1800,6500,25000],fee=100;
 const palette=['#92d7ad','#8fceff','#dda7fa','#fbc160'];
 const limit=1000000,historyLimit=50;
 const grade=g=>Gear.tier[g],item=g=>Gear.items[Gear.jewels[g]];
 const fmt=n=>n.toLocaleString('vi-VN');
 const signed=n=>(n>0?'+':'')+fmt(n);
 const list=(a,n,test)=>Array.isArray(a)&&a.length===n&&a.every(test);
 // One two-year trade bulletin, shared by the map, local quotes and the stock exchange.
 function bulletin(year=s.age){
   const period=Math.floor(year/2),seed=s.fairSeed>>>0;
   const industry=(period+seed)%3;
   const [headline,impact,delta]=[
     ['Dược điền được mùa',5,-12],['Phong tỏa bến thuyền',-9,15],['Phát hiện mỏ mới',8,-10]
   ][industry];
   const region=chapterRegion(industry);
   const places=Free.active()?Free.layout.filter(i=>Free.sites[i][1]===region):[region];
   const site=places[(period+(seed>>>8))%places.length];
   return {industry,site,headline,impact,delta,left:2-year%2}
 }
 function chapterRegion(i){
   return [s.campaign===0?2:1,0,s.campaign===0?3:2][i]
 }
 function newsText(){
   const b=bulletin();
   return b.headline+' · '+Road.all()[b.site]+' · Còn '+b.left+' năm. Giá hàng tại đây '+signed(b.delta)+'%. '+companies[b.industry][0]+(b.impact>0?' hưởng lợi':' chịu thiệt')+', giá cổ phiếu vẫn có thể đổi chiều.'
 }
 function newsAt(i){
   return bulletin().site===i?'<div class="vbNews">'+icon('store')+' '+newsText()+'</div>':''
 }
 function local(n){
   const b=bulletin();
   return quote(n*(b.site===Road.here()?1+b.delta/100:1))
 }
 const samples=[
  ['Vân triều','từng cung sóng lồng nhau','M3 22Q12 9 21 22T39 22T57 22 M3 33Q12 20 21 33T39 33T57 33'],
  ['Vân trúc','đốt thẳng và nhánh lá xiên','M24 5V49M21 17H27M21 31H27M24 31L38 19M24 17L12 9'],
  ['Vân hỏa','những mũi nhọn như lửa bốc','M7 39L15 17L19 28L27 6L32 32L41 17L44 40'],
  ['Vân tinh','các đốm sáng nối thành chòm','M9 32L18 11L32 20L41 10M32 20L39 37L17 41L9 32']
 ];
 function sampleType(i){return Free.active()?Free.sites[i][1]:i}
 function catalogue(v){
   const ids=v.samples||[],i=sampleType(Road.here()),done=ids.includes(i);
   const remaining=Road.all().filter((_,j)=>!ids.includes(sampleType(j)));
   return `<div class="vbSurvey"><h3>${Road.at()} · Đã nhận diện ${ids.length}/4</h3>
    <p>Hội chủ trả 32 linh thạch cho mỗi loại vân mới. Mẫu học việc được cấp miễn phí, không dùng đá trong túi.</p>
    ${ids.length===4?`<article><h3>Bốn mảnh ngọc của người giữ đò</h3>
    <p>Hội chủ mở ngăn kéo. Bên trong là tấm thẻ qua đò gãy làm tư. Năm lũ lớn, người giữ đò đã đưa bốn đứa trẻ sang bờ, chia cho mỗi đứa một mảnh để sau này nhận ra nhau.</p>
    <p>Đứa út mài mảnh của mình thành Bội Sương Mai. Ba người kia làm Nhẫn Lưu Vân, Trâm Tinh Hà và Ấn Nhật Nguyệt. Ngày họ gặp lại, bốn đường vân ghép vừa khít. Đó cũng là ngày Thương Hội Vạn Bảo ra đời.</p>
    <p>Ngươi học được lối khắc triện của người giữ đò. Nét triện sẽ hiện trên cả bốn phụ kiện Tiên thạch khi xem trang bị.</p>
    ${seal(v)}${btn('vbEngrave',v.engraved?'Gỡ triện':'Khắc tên lên ngọc','shard','primary')}</article>`:
    `<div class="vbSpecimen"><svg viewBox="0 0 52 52" aria-hidden="true"><path fill="#183933" stroke="#bfa46b" d="M3 18 17 4 38 6 49 25 40 46 19 49 4 38Z"/><path stroke="#b8fbdb" fill="none" stroke-width="2" d="${samples[i][2]}"/></svg>
    <div>${done?'Đã ghi sổ · '+samples[i][0]:'Dưới ánh đèn, mặt đá lộ ra '+samples[i][1]+'. Đây là loại vân nào?'}</div></div>
    <div class="vbGrades">${samples.map((a,j)=>{const k=(j+1+Road.here())%4;return btn('vbSample:'+k,samples[k][0]+(ids.includes(k)?' ✓':''),'','',done||ids.includes(k))}).join('')}</div>
    <small>Còn mẫu chưa ghi tại ${remaining.join(', ')}.</small>`}
   </div>`
 }
 function seal(v=s.vanBao){
   return v?.engraved?'<span class="vbSeal">Triện · '+esc(s.name)+'</span>':''
 }
 function valid(r){
   const v=r.vanBao;
   if(v===undefined)return true;
   return !!v&&(v.samples===undefined||Array.isArray(v.samples)&&v.samples.length<=4&&new Set(v.samples).size===v.samples.length&&v.samples.every(n=>sane(n,4)))&&
     (v.engraved===undefined||typeof v.engraved==='boolean'&&v.samples?.length===4)&&Number.isInteger(v.year)&&v.year>=16&&v.year<=r.age&&
     Array.isArray(v.history)&&v.history.length>=8&&v.history.length<=Math.min(historyLimit,v.year-8)&&
     v.history.every(row=>list(row,4,(n,i)=>Number.isInteger(n)&&(i?sane(n-1,9999):sane(n-75,51))))&&
     list(v.holdings,3,p=>p&&sane(p.qty,limit+1)&&Number.isSafeInteger(p.cost)&&p.cost>=p.qty&&p.cost<=9999*p.qty)&&
     list(v.stones,4,n=>sane(n,limit+1))&&(v.pending===-1||sane(v.pending,4))&&
     (v.pending===-1||v.stones[v.pending]<limit)
 }
 // Keep the eight original opening quotes. Existing saves grow from their last known price.
 function init(){
   const v=s.vanBao??={year:8,history:[],holdings:companies.map(()=>({qty:0,cost:0})),stones:[0,0,0,0],pending:-1};
   while(v.year<s.age){
     const year=++v.year,prev=v.history.at(-1)||[100,...companies.map(c=>c[2])];
     let seed=((s.fairSeed||1979)^Math.imul(year,0x9e3779b1))>>>0;
     function shock(n){
       seed=(Math.imul(seed,1664525)+1013904223)>>>0;
       return Math.floor(seed/4294967296*(2*n+1))-n
     }
     const power=year===16?100:Math.max(75,Math.min(125,Math.round(100+(prev[0]-100)*.72+shock(9))));
     const row=[power],news=bulletin(year);
     companies.forEach(([,,base,vol],i)=>{
       const real=prev[i+1]*prev[0]/100;
       const next=(real*.9+base*.1)*(100+shock(vol)+(news.industry===i?news.impact:0))/power;
       row.push(Math.max(1,Math.min(9999,Math.round(next))))
     });
     v.history.push(row);
     if(v.history.length>historyLimit)v.history.shift()
   }
   return v
 }
 const current=()=>init().history.at(-1);
 const quote=n=>Math.max(1,Math.round(n*100/current()[0]));
 const power=()=>'Sức mua linh thạch '+current()[0]+'%';
 function odds(){
   const luck=Math.max(0,Stats.values()[4]),t=Math.min(luck,100)/100;
   return {luck,chance:(1+t)/100000,weights:[.72-.35*t,.215+.155*t,.06+.155*t,.005+.04*t]}
 }
 function draw(){
   const {chance,weights}=odds();
   if(Math.random()>=chance)return -1;
   let roll=Math.random();
   for(let g=0;g<3;g++){roll-=weights[g];if(roll<0)return g}
   return 3
 }
 function jewel(g){
   return `<svg class="vbJewel" viewBox="0 0 48 48" aria-hidden="true" style="color:${palette[g]}" fill="none" stroke="currentColor" stroke-width="1.5">
     <path d="M24 3 39 17 35 35 24 45 13 35 9 17Z" fill="currentColor" fill-opacity=".15"/>
     <path d="M24 3 17 19 24 45 31 19Z M9 17 17 19 31 19 39 17 M13 35 17 19 M35 35 31 19"/>
     <path d="M24 9 20 18 24 30 28 18Z" fill="currentColor"/><path d="M10 7v8M6 11h8" stroke="#fff6ce"/>
   </svg>`
 }
 function entry(){
   const v=init();
   return `<section class="vbEntry"><div><h3>Thương Hội Vạn Bảo</h3><small>${power()} · ${fmt(s.coin)} linh thạch</small><small>Hội chủ mở sàn cổ phiếu ngay cạnh quầy Đổ thạch.</small></div>
    ${btn('vbStone','Đổ thạch<small>'+(v.pending>=0?'Chờ định đoạt':fee+' linh thạch / lần')+'</small>','shard')}
    ${btn('vbStock:0','Sàn cổ phiếu<small>'+companies.length+' thương đoàn · Giá theo năm</small>','coin')}
    ${btn('vbSurvey','Sổ giám thạch<small>'+(v.samples?.length||0)+'/4 mẫu · Nhận việc</small>','book')}
   </section>`
 }
 function bag(){
   const v=init(),n=v.stones.reduce((a,b)=>a+b,0);
   return n||v.pending>=0?btn('vbStone','Tiên thạch · '+n+' viên đã giữ'+(v.pending>=0?' · 1 viên chờ chọn':'')+' · Bán hoặc chế tác','shard','vbStash'):''
 }
 function stonePanel(v){
   const {luck,chance,weights}=odds(),g=v.pending;
   const chanceText=(chance*100).toFixed(5).replace('.',',');
   const pending=g>=0?`<div class="vbPrize" style="--tone:${palette[g]}">${jewel(g)}
    <h3>Tiên thạch · ${grade(g)}</h3><p>Giữ lại để chế tác ${item(g)[0]} hoặc bán ngay cho thương gia.</p>
    <div class="vbActions">${btn('vbCash','Bán cho thương gia · +'+fmt(prices[g]),'coin')+btn('vbKeep','Giữ lại chế tác','shard','primary')}</div>
    <small>Viên đá được giữ hộ nếu ngươi rời quầy.</small></div>`:
    `<div class="vbCut"><div><h3>Khí vận ${luck}</h3><p>Tiên thạch <b>${chanceText}%</b> mỗi lần. Đá thường không có giá trị.</p></div>
     ${btn('vbCut','Đổ thạch · '+fee,'shard','primary',s.coin<fee||v.stones.includes(limit))}
    </div><small>${s.coin<fee?'Thiếu '+(fee-s.coin)+' linh thạch. ':''}Tỷ lệ gốc 0,001%. Khí vận tăng cả cơ hội gặp Tiên thạch lẫn tỷ lệ ra phẩm cao, tối đa ở 100 điểm.</small>`;
   return pending+`<h3 class="vbSub">Phẩm chất khi gặp Tiên thạch</h3><div class="vbGrades">${prices.map((price,i)=>{
     const n=v.stones[i],own=s.pack.bag.includes(Gear.jewels[i]);
     return `<article style="--tone:${palette[i]}"><div>${jewel(i)}<div><b>${grade(i)} · ${fmt(+(weights[i]*100).toFixed(3))}%</b>
       <small>Bán ${fmt(price)} linh thạch · Đã giữ ${n}</small></div></div>
       <strong>${item(i)[0]}</strong><small>${Gear.desc(item(i))}</small>
       ${n?'<div class="vbActions">'+btn('vbSellGem:'+i,'Bán 1 viên')+btn('vbMake:'+i,own?'Đã sở hữu':Stock.full()?'Túi đầy':'Chế tác',null,'primary',own||Stock.full())+'</div>':''}</article>`
   }).join('')}</div><small>Mỗi phụ kiện cần một viên cùng phẩm. Mở Túi đồ để trang bị hoặc xem đá đã giữ.</small>`
 }
 function chart(v,i){
   const values=v.history.map(row=>row[i+1]),lo=Math.min(...values),hi=Math.max(...values);
   const last=values.length-1,first=v.year-last;
   const x=k=>4+k*364/last,y=n=>hi===lo?70:126-(n-lo)*112/(hi-lo);
   const labels=Array.from({length:5},(_,j)=>Math.round(j*last/4));
   return `<div class="vbChart"><div class="vbAxis"><span>${hi}</span><span>${lo}</span></div>
     <svg viewBox="0 0 372 140" preserveAspectRatio="none" role="img" aria-label="Giá cổ phiếu từ ${first} đến ${v.year} tuổi">
     ${[14,42,70,98,126].map(h=>'<path d="M4 '+h+'H368" stroke="#90866752" stroke-dasharray="3 4"/>').join('')}
     ${values.map((n,k)=>{
       const color=!k||n===values[k-1]?'#d9bc7b':n>values[k-1]?'#60d9a6':'#ff8271';
       return (k?`<line x1="${x(k-1)}" y1="${y(values[k-1])}" x2="${x(k)}" y2="${y(n)}" stroke="${color}" stroke-width="2.5"/>`:'')+
         `<circle cx="${x(k)}" cy="${y(n)}" r="${last>24?2:3.2}" fill="${color}"><title>${first+k} tuổi · ${n} linh thạch</title></circle>`
     }).join('')}</svg>
     <div class="vbYears">${labels.map(k=>`<span style="left:${x(k)/3.72}%">${first+k}<b>${values[k]}</b></span>`).join('')}</div>
     </div><small>Tuổi / giá mỗi cổ phiếu · <span class="vbUp">Xanh tăng</span> · <span class="vbDown">Đỏ giảm</span></small>
     <details class="vbPower"><summary>Bảng giá từng năm · Lưu ${historyLimit} năm gần nhất</summary>
       <div class="vbAnnual">${values.map((n,k)=>`<span>${first+k} tuổi <b>${n}</b></span>`).reverse().join('')}</div>
     </details>`
 }
 function stockPanel(v,i){
   const row=current(),prev=v.history.at(-2),price=row[i+1],p=v.holdings[i],gain=p.qty*price-p.cost;
   const delta=price-prev[i+1],shift=row[0]-prev[0];
   return `<details class="vbPower"><summary>${power()} · ${signed(shift)} điểm</summary>
    <p>${row[0]===100?'Giá hàng ở mức chuẩn.':row[0]>100?'Linh thạch mạnh, giá hàng giảm.':'Linh thạch yếu, giá hàng tăng.'} So với năm trước, sức mua đổi ${signed(shift)} điểm. Lô hàng chuẩn 100 nay có giá ${quote(100)} linh thạch trước khi tính tin thương lộ.</p></details>
    <div class="vbNews">${newsText()}</div><div class="vbCompanies">${companies.map(([name,trade],j)=>`<button data-do="vbStock:${j}" aria-pressed="${i===j}">${name}<small>${trade}</small><b>${row[j+1]} <span class="${row[j+1]>=prev[j+1]?'vbUp':'vbDown'}">${signed(row[j+1]-prev[j+1])}</span></b><small>Đang giữ ${fmt(v.holdings[j].qty)}</small></button>`).join('')}</div>
    <div class="vbQuote"><h3>${companies[i][0]} · ${price} linh thạch</h3><b class="${delta>=0?'vbUp':'vbDown'}">${signed(+(delta*100/prev[i+1]).toFixed(1))}% năm nay</b></div>
    ${chart(v,i)}
    <div class="vbBook"><span>Đã đầu tư <b>${fmt(p.cost)}</b></span><span>Thị giá <b>${fmt(p.qty*price)}</b></span><span>Lãi / lỗ <b class="${gain>=0?'vbUp':'vbDown'}">${signed(gain)}</b></span></div>
    <div class="vbTrade"><label>Số lượng <input id="vbQty" type="number" inputmode="numeric" min="1" max="${limit}" step="1" value="1"></label>
     ${btn('vbBuy','Mua','','primary')+btn('vbSell','Bán')}</div>
    <small id="vbTotal"></small><small>Giá đổi khi qua năm. Mua và bán không tốn thời gian.</small>`
 }
 let selected=0;
 function totals(){
   const input=el('vbQty');
   if(!input||!dlg.open||modal!=='vanBao')return;
   const n=input.valueAsNumber,p=s.vanBao.holdings[selected],amount=n*current()[selected+1];
   const ok=Number.isInteger(n)&&n>=1&&n<=limit;
   dlg.querySelector('[data-do="vbBuy"]').disabled=!ok||amount>s.coin||p.qty+n>limit;
   dlg.querySelector('[data-do="vbSell"]').disabled=!ok||n>p.qty;
   el('vbTotal').textContent=ok?'Giá trị lệnh · '+fmt(amount)+' linh thạch'+(amount>s.coin?' · Không đủ tiền mua':''):'Nhập số nguyên từ 1 đến '+fmt(limit)+'.'
 }
 document.addEventListener('input',e=>{if(e.target.id==='vbQty')totals()});
 function open(i,message=''){
   selected=i;modal='vanBao';
   const v=init(),stock=i>=0;
   dlg.innerHTML=`<section class="vbPanel">
     <header><div><small>THƯƠNG HỘI VẠN BẢO · ${s.age} TUỔI</small><h2>${stock?'Sàn cổ phiếu':i===-2?'Sổ giám thạch':'Đổ thạch'}</h2></div>
     ${ib('close','close','Đóng')}</header>
     <div class="vbBalance">${icon('coin')} ${fmt(s.coin)} linh thạch</div>
     ${message?'<p class="vbResult" role="status">'+esc(message)+'</p>':''}
     ${stock?stockPanel(v,i):i===-2?catalogue(v):stonePanel(v)}
   </section>`;
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=0;if(stock)totals()
 }
 function go(id,i,tab){
   if(!id.startsWith('vb'))return false;
   if(!alive()||s.battle||s.outcome16||s.victory18||!['work','bag'].includes(tab))return true;
   if(id==='vbSurvey'&&tab==='work'&&!dlg.open){open(-2);return true}
   if(id==='vbStone'&&!dlg.open){open(-1);return true}
   if(id==='vbStock'&&tab==='work'&&sane(i,companies.length)&&(!dlg.open||modal==='vanBao')){open(i);return true}
   if(!dlg.open||modal!=='vanBao')return true;
   const v=init(),g=v.pending;
   let message;
   if(selected===-2){
     const sample=sampleType(Road.here()),ids=v.samples??=[];
     if(id==='vbEngrave'&&ids.length===4){
       v.engraved=!v.engraved;message=v.engraved?'Đã khắc triện lên ngọc.':'Đã gỡ triện.'
     }else if(id==='vbSample'&&sane(i,4)&&!ids.includes(sample)){
       if(i!==sample){open(-2,'Chưa đúng. '+samples[i][0]+' có '+samples[i][1]+'. Thử lại nhé.');return true}
       ids.push(i);s.coin+=32;message='Nhận diện '+samples[i][0]+' · +32 linh thạch.'
     }else return true
   }else if(selected>=0){
     if(!['vbBuy','vbSell'].includes(id))return true;
     const p=v.holdings[selected],n=el('vbQty').valueAsNumber,price=current()[selected+1],amount=n*price;
     if(!Number.isInteger(n)||n<1||n>limit)return true;
     if(id==='vbBuy'){
       if(amount>s.coin||n+p.qty>limit)return true;
       s.coin-=amount;p.qty+=n;p.cost+=amount
     }else{
       if(n>p.qty)return true;
       s.coin+=amount;p.cost=Math.round(p.cost*(p.qty-n)/p.qty);p.qty-=n
     }
     message=(id==='vbBuy'?'Mua ':'Bán ')+fmt(n)+' cổ phiếu '+companies[selected][0]+' · '+signed(id==='vbBuy'?-amount:amount)+' linh thạch.'
   }else if(id==='vbCut'){
     if(g!==-1||s.coin<fee||v.stones.includes(limit))return true;
     s.coin-=fee;v.pending=draw();
     message=(v.pending===-1?'Đá thường · Giá trị 0':'Tìm thấy Tiên thạch · '+grade(v.pending))+' · −'+fee+' linh thạch.'
   }else if((id==='vbKeep'||id==='vbCash')&&g>=0){
     v.pending=-1;
     if(id==='vbKeep'){v.stones[g]++;message='Đã giữ Tiên thạch · '+grade(g)}
     else{s.coin+=prices[g];message='Bán Tiên thạch · '+grade(g)+' · +'+fmt(prices[g])+' linh thạch.'}
   }else if(sane(i,4)&&v.stones[i]&&['vbMake','vbSellGem'].includes(id)){
     if(id==='vbMake'){
       const gear=Gear.jewels[i];
       if(Stock.full()||s.pack.bag.includes(gear))return true;
       s.pack.bag.push(gear);message='Đã chế tác '+item(i)[0]+' · '+grade(i)+'. Mở Túi đồ để trang bị.'
     }else{s.coin+=prices[i];message='Bán Tiên thạch · '+grade(i)+' · +'+fmt(prices[i])+' linh thạch.'}
     v.stones[i]--
   }else return true;
   log(selected>=0?'Sàn Vạn Bảo':selected===-2?'Sổ giám thạch':'Đổ thạch',message);
   save();render();open(selected,message);return true
 }
 return {init,valid,entry,go,power,quote,local,jewel,bag,seal,bulletin,newsAt,newsText}
})();

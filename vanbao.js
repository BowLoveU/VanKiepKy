'use strict';
// Vạn Bảo settles in whole linh thạch. Its quotes already include currency conversion.
const VanBao=(()=>{
 const companies=[
   ['Thanh Vân','Dược điền',34,12],
   ['Hải Đăng','Thuyền buôn',58,21],
   ['Xích Sơn','Khai khoáng',90,32]
 ];
 const prices=[150,360,1200,6000],fee=100;
 const palette=['#92d7ad','#8fceff','#dda7fa','#fbc160'];
 const limit=1000000,historyLimit=50;
 const grade=g=>Gear.tier[g],item=g=>Gear.items[Gear.jewels[g]];
 const ownsJewel=g=>s.pack.bag.includes(Gear.jewels[g])||s.pack.reserve?.includes(Gear.jewels[g]);
 const fmt=n=>n.toLocaleString('vi-VN');
 const signed=n=>(n>0?'+':'')+fmt(n);
 // Each entry has a permanent key, industry, success and setback. Quoted moves
 // also include the public bulletin, currency and independent annual volatility.
 const effects={
   theft:[1,[-11,'Chủ hàng mất tiền đặt cọc, Hải Đăng phải hoãn chuyến.'],[-4,'Vụ trộm khiến nhà đò tăng chi phí bảo vệ hàng.']],
   trace:[1,[9,'Tìm được người mất tích, nhà buôn nối lại đơn hàng đường sông.']],
   merchant:[1,[5,'Giữ được tiền hàng, thương nhân thuê thuyền giao lô hàng mới.']],
   silk:[1,[7,'Xưởng dệt chuộc lại khung cửi, đơn chở lụa tăng.']],
   rain:[0,[12,'Mưa cứu ruộng hạn. Các dược điền giảm được chi phí dẫn nước.'],[-8,'Nguồn nước thất thường làm tăng chi phí chăm sóc dược điền.']],
   bridge:[1,[-9,'Cầu thông trở lại, khách qua sông ít thuê đò hơn.'],[6,'Cầu vẫn khó đi, nhà buôn chuyển hàng xuống thuyền.']],
   ferry:[1,[8,'Chuyến đò mới đưa hàng từ hai bờ đến bến lớn.']],
   stone:[2,[8,'Lối lên am được khai thông, phường thợ đặt thêm đá lát bậc.'],[-4,'Đường lên núi khó đi, phí vận chuyển đá tăng.']],
   garden:[0,[6,'Vườn cây qua được mùa rét, giá cây giống hạ nhiệt.']],
   festival:[1,[10,'Đêm hội thu hút khách. Bến thuyền kín chỗ.']],
   flower:[0,[9,'Hoa quý nở, thương lái đặt trước dược liệu.']],
   meteor:[2,[12,'Mẫu thiên thạch khiến giới luyện khí tìm mua quặng hiếm.']]
 };

 const effect=e=>effects[e.key][e.miss?2:1];
 function adventure(key,won,title,story,gain,months=12){
   if(!Object.hasOwn(effects,key)||!effects[key][won?1:2])return Life.year(title,story,gain,months);
   const event={year:s.age+1,key,miss:!won},[pct,reason]=effect(event);
   const note=companies[effects[key][0]][0]+' · '+reason+' Sang năm, tin mới nhất mỗi ngành có tác động dự kiến '+signed(pct)+'% năm đầu, giảm một nửa năm sau.';
   const v=init();
   // Market prices settle once per year. Keep the latest bulletin for each company.
   const notices=v.notices22??=[];
   const index=notices.findIndex(e=>effects[e.key][0]===effects[key][0]);
   if(index<0)notices.push(event);else notices[index]=event;
   Life.year(title,story+' • Tin thương lộ · '+note,gain,months)

 }
 const impact=(e,year)=>effect(e)[0]*(year===e.year?1:.5);
 function reports(v){
   if(!v.events?.length)return '';
   return '<div class="vbNews vbReports"><b>Tin từ chuyến du ngoạn</b>'+v.events.map(e=>'<p>'+effect(e)[1]+' '+companies[effects[e.key][0]][0]+' · '+signed(impact(e,v.year))+'% '+(e.year===v.year?'năm đầu':'năm cuối')+'</p>').join('')+'<small>Đây là tác động riêng của sự kiện. Giá cuối năm còn chịu ảnh hưởng của sức mua và thị trường.</small></div>'
 }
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
  ['Vân triều','Ba hàng sóng ngang dâng hạ đều nhau.','M13 23q6-7 12 0t12 0t12 0 M13 32q6-7 12 0t12 0t12 0 M13 41q6-7 12 0t12 0t12 0'],
  ['Vân trúc','Một thân thẳng chia đốt, hai nhánh lá vươn xiên.','M30 12v39 M24 22h12 M24 35h12 M30 32L17 20l-3-7 7 4 4 10 M30 42l13-16 7-4-3 8-10 4'],
  ['Vân hỏa','Ba lưỡi nhọn dựng lên từ cùng một chân cong.','M18 45Q11 35 20 25l3 10 9-22 5 19 6-8Q54 47 34 50q-10 1-16-5Z M28 47q-3-5 4-11 0 5 5 7l-2 6'],
  ['Vân tinh','Năm đốm sáng nối thành một chòm gãy khúc.','M16 38l7-19 14 9 10-10 M37 28l7 18 M14 38a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M21 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M35 28a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M45 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M42 46a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
  ['Vân lốc','Một nét xoắn cuộn nhiều vòng vào cùng một tâm.','M47 15C56 27 49 45 34 49 16 54 9 37 17 25 23 15 39 16 43 26 48 37 34 45 27 39 19 32 30 23 36 29q4 5-3 7'],
  ['Vân diệp','Phiến lá kín có một gân giữa và các gân con.','M15 47Q12 18 48 15 48 47 15 47Z M15 47l33-32 M25 37l-2-10 M30 32l11 2 M35 27l-1-7'],
  ['Vân lôi','Một tia góc cạnh gập khúc, cạnh đó có hai vệt rẽ.','M35 12L20 33h12l-4 18 17-24H34Z M18 16l4 6 M44 39l6 3'],
  ['Vân nguyệt','Hai cung chung đầu mút tạo một vành lưỡi liềm.','M39 14a19 19 0 1 0 9 28Q28 45 32 24q2-8 7-10Z'],
  ['Vân vũ','Những vệt mưa xiên rơi dưới một dải mây.','M15 27h33q5-7-4-9-3-8-11-3-7-6-13 2-7-1-5 10Z M21 33l-4 7 M31 33l-4 7 M41 33l-4 7 M25 43l-3 5 M35 43l-3 5 M45 43l-3 5'],
  ['Vân tùng','Ba tầng cành xòe thành tán nhọn, có thân ngắn bên dưới.','M32 12l10 13h-6l11 10h-9l12 10H14l12-10h-9l11-10h-6Z M32 45v6'],
  ['Vân nhật','Một đĩa tròn có các tia ngắn tỏa ra xung quanh.','M23 32a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M32 13v5 M32 46v5 M13 32h5 M46 32h5 M19 19l4 4 M41 41l4 4 M19 45l4-4 M41 23l4-4'],
  ['Vân tuệ tinh','Một đầu tròn kéo theo ba dải đuôi dài.','M16 41a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M22 35Q25 22 47 15 M27 37Q37 24 50 22 M28 41q17-4 23-12'],
  ['Vân liên ba','Ba vòng khép kín đồng tâm loang ra như gợn nước.','M12 32a20 13 0 1 0 40 0a20 13 0 1 0-40 0 M19 32a13 8 0 1 0 26 0a13 8 0 1 0-26 0 M27 32a5 3 0 1 0 10 0a5 3 0 1 0-10 0'],
  ['Vân rễ','Một gốc chẻ xuống, mỗi nhánh lại tách thành rễ con.','M32 13v14L19 38v10 M19 38l-6 3 M32 27v24 M32 36l7 6v7 M32 27l13 9 6 1 M45 36v12'],
  ['Vân đăng','Một ngọn lửa nhỏ đứng trên bấc và đĩa dầu.','M18 39h28l-5 8H23Z M27 51h10 M32 39V29 M32 13q11 12 3 16-6 2-8-3-1-4 5-13Z'],
  ['Vân thiên hoàn','Một vòng nghiêng ôm viên tròn và khuất sau mép trên.','M21 32a11 11 0 1 0 22 0a11 11 0 1 0-22 0 M40 24q10-4 12-1 3 4-17 16T12 42q-2-3 9-10']
 ];
 // Distractors share a shape or motif with the specimen.
 const sampleDistractors=[
   [4,8,12],[5,9,13],[6,10,14],[7,11,15],
   [0,12,15],[0,1,13],[2,8,11],[10,11,15],
   [0,4,6],[1,5,14],[7,14,15],[3,6,7],
   [0,8,15],[1,5,6],[2,7,10],[4,10,12]
 ];
 const legacySampleCount=4,legacySamplePay=32,samplePay=8,surveyBudget=128;
 // Keep the old IDs separate so their original rewards and seal access carry forward.
 const recorded=v=>[...(v.samples||[]),...(v.surveySeen||[])];
 const canEngrave=(v,count)=>v.samples?.length===legacySampleCount||count===samples.length;
 function surveyQuestion(v,ids){
   // A character shares one deck across all regions, including after a reload.
   const deck=samples.map((_,i)=>i);
   let seed=s.fairSeed>>>0;
   for(let i=deck.length-1;i>0;i--){
     seed=(Math.imul(seed,1664525)+1013904223)>>>0;
     const j=Math.floor(seed/4294967296*(i+1));
     [deck[i],deck[j]]=[deck[j],deck[i]]
   }
   const practice=ids.length===deck.length;
   const start=deck.indexOf(v.surveySeen?.at(-1))+1;
   const sample=practice?deck[(start+(v.surveyPractice||0))%deck.length]:deck.find(i=>!ids.includes(i));
   const choices=deck.filter(i=>i===sample||sampleDistractors[sample].includes(i));
   return {sample,choices,practice}
 }
 function surveyPay(v){
   const spent=(v.samples?.length||0)*legacySamplePay+(v.surveySeen?.length||0)*samplePay;
   return Math.max(0,Math.min(samplePay,surveyBudget-spent))
 }
 function catalogue(v){
   const ids=recorded(v),{sample,choices,practice}=surveyQuestion(v,ids),pay=surveyPay(v);
   return `<div class="vbSurvey">
    <h3>${practice?'Luyện giám thạch':'Đã nhận diện'} · ${ids.length}/${samples.length} mẫu</h3>
    <small>${practice?'Luyện lại miễn phí, không nhận thưởng.':pay?`Hội chủ trả ${pay} linh thạch cho mẫu mới. Mẫu do hội cấp miễn phí.`:'Đã nhận đủ thưởng của hội. Các mẫu còn lại vẫn được ghi vào sổ.'}</small>
    <div class="vbSpecimen">
      <svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path fill="#183933" stroke="#bfa46b" d="M5 21 17 6 43 5 58 21 59 43 44 57 19 59 6 47Z"/>
        <path stroke="#b8fbdb" stroke-width="2.2" d="${samples[sample][2]}"/>
      </svg>
      <div><p>${samples[sample][1]}</p><b>Đây là loại vân nào?</b></div>
    </div>
    <div class="vbGrades vbSampleChoices">${choices.map(i=>btn('vbSample:'+i,samples[i][0])).join('')}</div>
    ${canEngrave(v,ids.length)?`<article>
    <details><summary>Bốn mảnh ngọc của người giữ đò</summary>
    <p>Hội chủ kéo ngăn bàn, chỉ cho ngươi xem tấm thẻ qua đò ghép từ bốn mảnh ngọc. “Năm lũ lớn, người giữ đò đưa bốn đứa trẻ sang sông. Lúc chúng sắp theo người thân tản đi bốn ngả, ông bẻ thẻ, chia mỗi đứa một mảnh. Ông bảo cứ ghép vân ngọc là nhận được nhau.”</p>
    <p>“Đứa út mài ngọc thành Bội Sương Mai. Ba đứa kia làm Nhẫn Lưu Vân, Trâm Tinh Hà và Ấn Nhật Nguyệt. Bao năm sau, bốn món đặt cạnh nhau, đường vân vẫn liền một nét.” Hội chủ chỉ hàng chữ nhỏ bên mép thẻ. Ngày bốn người nhận ra nhau cũng là ngày lập Thương Hội Vạn Bảo.</p>
    <p>Triện là dấu khắc tên ngươi trên bốn phụ kiện Tiên thạch. Triện chỉ để trang trí. Gỡ triện vẫn giữ nguyên đồ và chỉ số.</p>
    </details>
    <small>Triện là dấu tên trang trí trên bốn phụ kiện Tiên thạch.</small>
    ${seal(v)}${btn('vbEngrave',v.engraved?'Gỡ triện':'Khắc tên lên ngọc','shard','primary')}</article>`:''}
   </div>`
 }
 function seal(v=s.vanBao){
   return v?.engraved?'<span class="vbSeal">Triện · '+esc(s.name)+'</span>':''
 }
 function valid(r){
   const v=r.vanBao;
   if(v===undefined)return true;
   if(!v||!validSampleIds(v.samples,legacySampleCount)||!validSampleIds(v.surveySeen,samples.length))return false;
   const ids=recorded(v);
   return new Set(ids).size===ids.length&&
     (v.surveyPractice===undefined||ids.length===samples.length&&sane(v.surveyPractice,samples.length))&&
     (v.engraved===undefined||typeof v.engraved==='boolean'&&canEngrave(v,ids.length))&&Number.isInteger(v.year)&&v.year>=16&&v.year<=r.age&&
     validNews(v.events,v.year,2)&&validNews(v.notices22,v.year+1,1)&&
     Array.isArray(v.history)&&v.history.length>=8&&v.history.length<=Math.min(historyLimit,v.year-8)&&
     v.history.every(row=>list(row,4,(n,i)=>Number.isInteger(n)&&(i?sane(n-1,9999):sane(n-75,51))))&&
     list(v.holdings,3,p=>p&&sane(p.qty,limit+1)&&Number.isSafeInteger(p.cost)&&p.cost>=p.qty&&p.cost<=9999*p.qty)&&
     list(v.stones,4,n=>sane(n,limit+1))&&(v.pending===-1||sane(v.pending,4))&&
     (v.pending===-1||v.stones[v.pending]<limit)&&GemArts.valid(v,r)
 }
 function validNews(list,year,years){
   if(list===undefined)return true;
   const seen=new Set();
   return Array.isArray(list)&&list.length<=years*companies.length&&list.every((e,i)=>{
     if(!e||typeof e.key!=='string'||!Object.hasOwn(effects,e.key)||typeof e.miss!=='boolean'||!effect(e)||
       !Number.isInteger(e.year)||!sane(year-e.year,years)||i&&list[i-1].year>e.year)return false;
     const id=e.year+'-'+effects[e.key][0];
     if(seen.has(id))return false;
     seen.add(id);return true
   })
 }
 function validSampleIds(ids,count){
   return ids===undefined||Array.isArray(ids)&&ids.length<=count&&[...ids].every(n=>sane(n,count))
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
     if(v.events)v.events=v.events.filter(e=>year-e.year<2);
     if(v.notices22){(v.events??=[]).push(...v.notices22);delete v.notices22}
     companies.forEach(([,,base,vol],i)=>{
       const real=prev[i+1]*prev[0]/100;
       const move=(v.events||[]).reduce((sum,e)=>sum+(effects[e.key][0]===i?impact(e,year):0),0);
       const next=(real*.9+base*.1)*(100+shock(vol)+(news.industry===i?news.impact:0))/power*(1+move/100);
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
 const gemChance=.25;
 const clampLuck=luck=>Math.min(100,Math.max(0,luck));
 // Conditional cumulative cutoffs in basis points at Khí vận 0 and 100.
 const cutoffs=[[6800,6200],[9400,9100],[9950,9900]];
 function gradeCutoffs(luck){
   const t=clampLuck(luck)/100;
   return cutoffs.map(([atZero,atMax])=>(atZero+(atMax-atZero)*t)/10000)
 }
 function draw(luck,random=Math.random,first=random()){
   if(first>=gemChance)return -1;
   const roll=random(),g=gradeCutoffs(luck).findIndex(cutoff=>roll<cutoff);
   return g<0?3:g
 }
 function stoneOdds(){
   const luck=clampLuck(Stats.values()[4]),bounds=[0,...gradeCutoffs(luck),1];
   const pct=n=>(n*100).toLocaleString('vi-VN',{maximumFractionDigits:4})+'%';
   const row=(name,rate,price)=>`<tr><th scope="row">${name}</th><td style="text-align:right">${pct(rate)}</td><td style="text-align:right">${price}</td></tr>`;
   return `<details class="vbPower vbOdds"><summary style="min-height:44px;align-content:center">Tỉ lệ và giá bán</summary>
    <table aria-label="Tỉ lệ đổ thạch và giá bán bằng linh thạch" style="width:100%;text-align:left">
      <thead><tr><th scope="col">Kết quả</th><th scope="col" style="text-align:right">% tổng lượt</th><th scope="col" style="text-align:right">Giá bán</th></tr></thead>
      <tbody>${row('Đá thường',1-gemChance,'—')}${prices.map((price,g)=>row(grade(g),gemChance*(bounds[g+1]-bounds[g]),fmt(price))).join('')}</tbody>
    </table>
    <small>Giá mỗi viên tính bằng linh thạch. Tiên thạch chiếm ${pct(gemChance)} ở mọi mức Khí vận và mọi cỡ lô.</small>
    <small>Khí vận tại quầy ${fmt(luck)}/100. Khi tìm được Tiên thạch, Khí vận càng cao thì càng dễ gặp Huyền phẩm, Địa phẩm và Thiên phẩm.</small>
   </details>`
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
   return `<section class="vbEntry"><div><h3>Thương Hội Vạn Bảo</h3><small>${power()} · ${fmt(s.coin)} linh thạch</small></div>
    ${btn('vbStone','Đổ thạch<small>'+(v.pending>=0?'Chờ định đoạt':fee+' linh thạch / lần')+'</small>','shard')}
    ${btn('vbStock:0','Sàn cổ phiếu<small>'+companies.length+' thương đoàn · Giá theo năm</small>','coin')}
    ${btn('vbSurvey','Sổ giám thạch<small>'+recorded(v).length+'/'+samples.length+' mẫu</small>','book')}
   </section>`
 }
 function bag(){
   const v=init(),n=v.stones.reduce((a,b)=>a+b,0);
   return n||v.pending>=0?btn('vbStone','Tiên thạch · '+n+' viên đã giữ'+(v.pending>=0?' · 1 viên chờ chọn':'')+' · Bán hoặc chế tác','shard','vbStash'):''
 }
 const sizes=[1,10,50,100];
 let quantity=1,streak=0;
 function canCut(v,n){
   return sizes.includes(n)&&v.pending===-1&&s.coin>=fee*n&&v.stones.every(count=>count+n<=limit)
 }
 function orderPanel(v){
   const cost=quantity*fee,missing=cost-s.coin,full=v.stones.some(n=>n+quantity>limit);
   const note=full?'Kho gần đầy. Chọn lô nhỏ hơn hoặc bán bớt Tiên thạch.':missing>0?
    'Thiếu '+fmt(missing)+' linh thạch.':quantity===1?'Gặp Tiên thạch, ngươi có thể giữ hoặc bán ngay.':
    'Tiên thạch tự vào kho. Sau khi trả phí, ngươi còn '+fmt(s.coin-cost)+' linh thạch.';
   const offers=sizes.map(n=>btn('vbSize:'+n,'<b>×'+n+'</b><small>'+fmt(n*fee)+'</small>',null,n===quantity?'chosen':'')).join('');
   return `<section class="vbCut order42">
     <div class="head42"><h3>Tách đá</h3><span>${fmt(fee)} linh thạch / viên</span></div>
     <div class="sizes42" role="group" aria-label="Số viên và tổng phí">${offers}</div>
     <small class="note42" aria-live="polite">${note}</small>
     ${btn('vbCut','Đổ thạch ×'+quantity+' · '+fmt(cost),'shard','primary',!canCut(v,quantity))}
     <small>Mỗi viên có ${fmt(gemChance*100)}% cơ hội ra Tiên thạch.</small>
     <small>Đã tách ${fmt(streak)} viên liên tiếp · Đóng quầy sẽ kết thúc chuỗi.</small>
   </section>`
 }
 function cutStones(v){
   const n=quantity,counts=prices.map(()=>0),luck=Stats.values()[4];
   s.coin-=n*fee;
   for(let k=0;k<n;k++){
     const first=Math.random(),g=draw(luck,Math.random,first);
     if(g<0)continue;
     // Within a successful draw the first roll is uniform on [0, gemChance).
     const pool=GemArts.pools[g],x=pool[Math.floor(first/gemChance*pool.length)];
     counts[g]++;
     if(n===1)v.pendingName=x.id;else GemArts.change(v,x.id,1)
   }
   const best=counts.findLastIndex(Boolean),found=counts.reduce((a,b)=>a+b,0);
   if(n===1)v.pending=best;
   streak+=n;
   Soundscape.effect('stone');
   const awards=Chronicle.stoneTitles(streak,n,found);
   const summary=counts.flatMap((q,i)=>q?[grade(i)+' ×'+q]:[]).join(' · ');
   const message=n===1?(found?'Tiên thạch · '+grade(best)+' · '+GemArts.catalog[v.pendingName].name:'Đá thường'):
    'Mở ×'+n+' · Đá thường ×'+(n-found)+' · Tiên thạch ×'+found+(found?' · Đã cất vào kho · '+summary:'');
   return {best,cost:fee*n,message:message+(awards.length?' · Danh hiệu mới · '+awards.join(' · '):'')}
 }
 function surplus(v){
   const amounts=GemArts.inventory(v),counts=prices.map(()=>0);
   const byName=GemArts.catalog.map(x=>{
     const used=GemArts.equipped(Gear.jewels[x.grade])?.id===x.id;
     const n=Math.max(0,amounts[x.id]-Number(!used));
     counts[x.grade]+=n;return n
   });
   const quantity=counts.reduce((sum,n)=>sum+n,0);
   const total=counts.reduce((sum,n,g)=>sum+n*prices[g],0);
   return {counts,byName,quantity,total}
 }
 const saleLabel=offer=>fmt(offer.quantity)+' viên · +'+fmt(offer.total)+' linh thạch';
 const reserveNote='Chừa 1 viên mỗi tên chưa gắn trên phụ kiện.';
 function salePanel(offer){
   return `<section aria-labelledby="vbSaleTitle">
    <h3 id="vbSaleTitle">Bán nhanh đá dư</h3><p>${reserveNote}</p>
    <ul>${offer.counts.map((n,g)=>n?`<li>${grade(g)} · ${fmt(n)} viên × ${fmt(prices[g])} linh thạch</li>`:'').join('')}</ul>
    <p><strong>Tổng bán ${saleLabel(offer)}</strong></p>
    <div class="vbActions">${btn('vbCancelSale','Quay lại')}${btn('vbConfirmSale','Xác nhận bán','coin','primary')}</div>
   </section>`
 }
 function pendingStone(v){
   return GemArts.catalog[v.pendingName??GemArts.first(v.pending)]
 }
 function gemAction(g,x){
   const current=GemArts.equipped(Gear.jewels[g]),same=current?.id===x.id;
   const label=current?same?'Đã gắn':g?'Thay kỹ năng':'Thay chỉ số':Stock.full()?'Túi đầy':'Chế tác';
   const warning=current&&!same?'<small>Thay '+(g?current.skill:current.name)+' trên '+item(g)[0]+'. Dùng 1 viên, không hoàn đá cũ.</small>':'';
   return '<p class="gemSkill">'+esc(GemArts.describe(x))+'</p>'+warning+
     '<div class="vbActions">'+btn('vbSellGem:'+g,'Bán 1 viên')+btn((current?'vbReforge:':'vbMake:')+g,label,'','primary',same||!current&&Stock.full())+'</div>'
 }
 function picker(g,amounts){
   const pool=GemArts.pools[g].filter(x=>amounts[x.id]);
   const options=pool.map(x=>'<option value="'+x.id+'">'+esc(x.name)+' ×'+amounts[x.id]+'</option>').join('');
   return '<label class="gemSelect">Chọn Tiên thạch<select data-gem="'+g+'">'+options+'</select></label>'+
    '<section class="gemAction" aria-live="polite">'+gemAction(g,pool[0])+'</section>'
 }
 function selection(v,g){
   const id=Number(dlg.querySelector('select[data-gem="'+g+'"]')?.value);
   const x=GemArts.catalog[id];
   if(x?.grade===g&&GemArts.inventory(v)[id]>0)return x
 }
 function stonePanel(v){
   const g=v.pending;
   const pending=g>=0?`<div class="vbPrize" style="--tone:${palette[g]}">${jewel(g)}
    <h3>${esc(pendingStone(v).name)}</h3><p>${esc(GemArts.describe(pendingStone(v)))}</p><p>Giữ lại để chế tác ${item(g)[0]} hoặc bán ngay cho thương gia.</p>
    <div class="vbActions">${btn('vbCash','Bán cho thương gia · +'+fmt(prices[g]),'coin')+btn('vbKeep','Giữ lại chế tác','shard','primary')}</div>
    <small>Viên đá được giữ hộ nếu ngươi rời quầy.</small></div>`:
    orderPanel(v);
   const details=pending+stoneOdds();
   if(!v.stones.some(Boolean)||g>=0)return details;
   const offer=surplus(v),amounts=GemArts.inventory(v);
   return details+`<h3 class="vbSub">Tiên thạch đã giữ</h3>
    ${offer.quantity?`<div class="vbActions">${btn('vbPreviewSale','<span>Bán nhanh đá dư<small>'+saleLabel(offer)+'</small></span>','coin')}</div><small>${reserveNote}</small>`:''}
    <div class="vbGrades">${prices.map((price,i)=>{
     const n=v.stones[i];
     if(!n)return '';
     return `<article style="--tone:${palette[i]}"><div>${jewel(i)}<div><b>${grade(i)}</b>
       <small>Bán ${fmt(price)} linh thạch · Đã giữ ${n}</small></div></div>
       <strong>${item(i)[0]}</strong><small>${Gear.desc(item(i))}</small>
       ${picker(i,amounts)}</article>`
   }).join('')}</div><small>Đá Linh cộng chỉ số cố định. Từ Huyền, trang bị phụ kiện trong Túi đồ để kích hoạt kỹ năng. Uống đan và bị khóa trang bị không kích hoạt kỹ năng.</small>`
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
    ${chart(v,i)}${reports(v)}
    <div class="vbBook"><span>Đã đầu tư <b>${fmt(p.cost)}</b></span><span>Thị giá <b>${fmt(p.qty*price)}</b></span><span>Lãi / lỗ <b class="${gain>=0?'vbUp':'vbDown'}">${signed(gain)}</b></span></div>
    <div class="vbTrade"><label>Số lượng <input id="vbQty" type="number" inputmode="numeric" min="1" max="${limit}" step="1" value="1"></label>
     ${btn('vbBuy','Mua','','primary')+btn('vbSell','Bán')}</div>
    <small id="vbTotal"></small><small>Giá đổi khi qua năm. Mua và bán không tốn thời gian.</small>`
 }
 let selected=0,saleOffer=null;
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
 function stoneReveal(g){
   const tone=g<0?'#d1baa0':palette[g];
   return `<div class="vbReveal" aria-hidden="true" style="--glint:${tone}">
    <svg viewBox="0 0 160 80" fill="none" stroke-linejoin="round">
     <ellipse cx="80" cy="70" rx="58" ry="5" fill="#0007"/>
     <g class="vbCore" fill="currentColor"><path d="${g<0?'M65 60l8-12 14 1 8 11-14 4z':'M65 34l8-10h15l8 10-16 22z'}"/>
       ${g<0?'':'<path d="M65 34h31M73 24l7 32 8-32" stroke="#fff9"/>'}</g>
     <g class="vbHalf" stroke="#cab489"><path fill="#59544c" d="M83 9L56 16 40 43 51 65 79 69 86 51 75 38 85 27Z"/>
       <path fill="#94836a" d="M83 9L56 16 40 43 66 34Z"/><path fill="#36353a" d="M40 43L66 34 79 69 51 65Z"/></g>
     <g class="vbHalf right" stroke="#ab987b"><path fill="#70604b" d="M83 9L109 20 122 45 109 64 79 69 86 51 75 38 85 27Z"/>
       <path fill="#ad9773" d="M83 9L109 20 99 33 85 27Z"/><path fill="#413e3a" d="M99 33L122 45 109 64 79 69Z"/></g>
     <path class="vbSeam" d="M83 9L85 27 75 38 86 51 79 69" stroke="currentColor" stroke-width="3" pathLength="1"/>
    </svg></div>`
 }
 function open(i,message='',cut=null,offer=null){
   selected=i;saleOffer=offer;modal='vanBao';
   const v=init(),stock=i>=0;
   dlg.innerHTML=`<section class="vbPanel">
     <header><div><small>THƯƠNG HỘI VẠN BẢO · ${s.age} TUỔI</small><h2>${stock?'Sàn cổ phiếu':i===-2?'Sổ giám thạch':'Đổ thạch'}</h2></div>
     ${ib('close','close','Đóng')}</header>
     ${tradeWallet(stock?[]:[['stone',v.stones.reduce((total,n)=>total+n,0),'Tiên thạch đã giữ']],'vbBalance')}
     ${cut?stoneReveal(cut.best):''}
     ${message?'<p class="vbResult" role="status"'+(i===-2?' tabindex="-1"':'')+'>'+esc(message)+'</p>':''}
     ${stock?stockPanel(v,i):i===-2?catalogue(v):offer?salePanel(offer):stonePanel(v)}
   </section>`;
   for(const menu of dlg.querySelectorAll('select[data-gem]')){
     menu.onchange=()=>{
       const g=Number(menu.dataset.gem),x=selection(v,g);
       if(x)menu.closest('article').querySelector('.gemAction').innerHTML=gemAction(g,x)
     }
   }
   if(cut&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const controls=dlg.querySelector('.vbCut,.vbPrize');
     controls.inert=true;
     setTimeout(()=>{controls.inert=false},760)
   }
   if(!dlg.open)dlg.showModal();
   for(const button of dlg.querySelectorAll('.sizes42 button'))button.setAttribute('aria-pressed',String(button.classList.contains('chosen')));
   if(i===-2){
     const tale=dlg.querySelector('details');
     tale?.addEventListener('toggle',()=>{
       if(tale.open)Reading.reveal([...tale.querySelectorAll('p')],{start:performance.now(),done:false},tale)
     },{once:true})
   }
   dlg.scrollTop=0;if(stock)totals();
   if(i===-2&&message)dlg.querySelector('.vbResult').focus({preventScroll:true})
   if(offer)dlg.querySelector('[data-do="vbCancelSale"]').focus({preventScroll:true})
 }
 function go(id,i,tab){
   if(!id.startsWith('vb'))return false;
   if(!alive()||s.battle||s.outcome16||s.victory18||!['work','bag'].includes(tab))return true;
   if(id==='vbSurvey'&&tab==='work'&&!dlg.open){open(-2);return true}
   if(id==='vbStone'&&!dlg.open){quantity=1;streak=0;open(-1);return true}
   if(id==='vbStock'&&tab==='work'&&sane(i,companies.length)&&(!dlg.open||modal==='vanBao')){open(i);return true}
   if(!dlg.open||modal!=='vanBao')return true;
   if(dlg.querySelector('.vbCut[inert],.vbPrize[inert]'))return true;
   const v=init(),g=v.pending;
   let message,cut=null;
   if(selected===-2){
     const ids=recorded(v),{sample,choices,practice}=surveyQuestion(v,ids);
     if(id==='vbEngrave'&&canEngrave(v,ids.length)){
       v.engraved=!v.engraved;message=v.engraved?'Đã khắc triện lên ngọc.':'Đã gỡ triện.'
     }else if(id==='vbSample'&&choices.includes(i)){
       if(i!==sample){open(-2,'Chưa đúng. '+samples[i][0]+': '+samples[i][1]+' Thử lại nhé.');return true}
       if(practice){
         v.surveyPractice=((v.surveyPractice||0)+1)%samples.length;
         save();open(-2,'Nhận diện đúng '+samples[i][0]+'.');return true
       }
       const pay=surveyPay(v);
       (v.surveySeen??=[]).push(i);s.coin+=pay;
       message='Đã ghi '+samples[i][0]+(pay?' · +'+pay+' linh thạch.':'.')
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
   }else if(saleOffer){
     if(id==='vbCancelSale'){
       open(-1);dlg.querySelector('[data-do="vbPreviewSale"]')?.focus();return true
     }
     if(id!=='vbConfirmSale'||g>=0)return true;
     const offer=surplus(v);
     if(!offer.quantity||offer.byName.some((n,id)=>n!==saleOffer.byName[id])){
       open(-1,'Kho đã thay đổi. Hãy kiểm tra số đá dư trước khi bán.');return true
     }
     if(!Number.isSafeInteger(s.coin+offer.total)){
       open(-1,'Linh thạch nhận được sẽ vượt giới hạn của ví.');return true
     }
     offer.byName.forEach((n,id)=>{if(n)GemArts.change(v,id,-n)});
     s.coin+=offer.total;
     message='Đã bán '+saleLabel(offer)+'.'
   }else if(id==='vbPreviewSale'&&g===-1){
     const offer=surplus(v);
     if(offer.quantity)open(-1,'',null,offer);
     return true
   }else if(id==='vbSize'&&sizes.includes(i)&&g===-1){
     quantity=i;open(-1);return true
   }else if(id==='vbCut'){
     if(!canCut(v,quantity))return true;
     cut=cutStones(v);message=cut.message
   }else if((id==='vbKeep'||id==='vbCash')&&g>=0){
     const x=pendingStone(v);
     v.pending=-1;delete v.pendingName;
     if(id==='vbKeep'){GemArts.change(v,x.id,1);message='Đã giữ '+x.name+' · '+grade(g)}
     else{s.coin+=prices[g];message='Bán '+x.name+' · '+grade(g)+' · +'+fmt(prices[g])+' linh thạch.'}
   }else if(g<0&&sane(i,4)&&v.stones[i]&&['vbMake','vbReforge','vbSellGem'].includes(id)){
     const x=selection(v,i);
     if(!x)return true;
     if(id==='vbSellGem'){
       s.coin+=prices[i];message='Bán '+x.name+' · '+grade(i)+' · +'+fmt(prices[i])+' linh thạch.'
     }else{
       const gear=Gear.jewels[i],current=GemArts.equipped(gear);
       if(id==='vbMake'){
         if(Stock.full()||ownsJewel(i))return true;
         s.pack.bag.push(gear)
       }else if(!current||current.id===x.id)return true;
       GemArts.bind(v,x.id);
       message=(current?'Đã thay đá · ':'Đã chế tác ')+item(i)[0]+' · '+x.name+' · '+GemArts.describe(x)+' '+(s.pack.worn.includes(gear)?' Đang trang bị.':' Mở Túi đồ để trang bị.')
     }
     GemArts.change(v,x.id,-1)
   }else return true;
   log(selected>=0?'Sàn Vạn Bảo':selected===-2?'Sổ giám thạch':'Đổ thạch',message+(cut?' · −'+fmt(cut.cost)+' linh thạch.':''));
   save();render();open(selected,message,cut);return true
 }
 return {init,valid,entry,go,power,quote,local,jewel,bag,seal,bulletin,newsAt,newsText,adventure,draw}
})();

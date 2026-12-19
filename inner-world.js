'use strict';
// The form follows the major realm. Only choices and earned resources are persisted.
const InnerWorld=(()=>{
 const names=['Phúc địa','Tiểu thế giới','Đại thế giới','Động thiên','Tinh vân'];
 const features=['Linh điền và linh thú','Lập thôn, phân công dân cư và tích nguyện lực','Mở thương lộ và tiếp tế sơn môn','Vận chuyển pháp tắc trong năm năm','Thắp sao và kết trận Tam tài'];
 const name=(l=s.level)=>names[l-2];
 const unlock=l=>name(l)+' · '+features[l-2];
 const defaults=()=>({homes:[],faith:0,trip:null,law:null,dust:0,stars:[],primary:-1,aligned:0,report:''});
 function init(h){if(s.level>=3)return h.world??=defaults()}
 function valid(r,w){
   if(w===undefined)return true;
   const l=r.level,t=w?.trip,a=w?.law;
   return l>=3&&!!w&&Array.isArray(w.homes)&&w.homes.length<=3&&w.homes.every(i=>sane(i,4))&&sane(w.faith,31)&&
    (t===null||l>=4&&t&&sane(t.id,routes.length)&&sane(t.left,routes[t.id].years+1)&&t.left>0)&&
    (a===null||l>=5&&a&&sane(a.id,laws.length)&&sane(a.left,6)&&a.left>0)&&
    sane(w.dust,31)&&Array.isArray(w.stars)&&w.stars.length<=3&&w.stars.every(i=>sane(i,3))&&new Set(w.stars).size===w.stars.length&&
    (w.stars.length?w.stars.includes(w.primary):w.primary===-1)&&sane(w.aligned,11)&&(!w.aligned||w.stars.length===3)&&
    (l===6||!w.dust&&!w.stars.length)&&typeof w.report==='string'&&w.report.length<300
 }
 const law=(i,years=1)=>s?.level>=5&&s.haven?.world?.law?.id===i&&s.haven.world.law.left>=years;
 const star=(i,years=1)=>s?.level===6&&(s.haven?.world?.primary===i||s.haven?.world?.aligned>=years);
 const jobs=['Nghỉ','Đốn gỗ','Hái thuốc','Giữ trận'];
 const routes=[
   {title:'Chợ nổi Vân Giang',years:2,fee:[12,8,0,0],reward:'+48 linh thạch'},
   {title:'Mỏ ngọc Bắc Sơn',years:3,fee:[0,12,6,0],reward:'+10 linh tủy'},
   {title:'Tiếp tế sơn môn',years:3,fee:[20,0,4,0],reward:'+16 vào kho tông môn ngay khi gửi'}
 ];
 const laws=[
   ['Tuế nguyệt','Linh điền trải qua hai mùa mỗi năm. Linh thú và kiếp nạn vẫn theo năm thực.'],
   ['Ngộ đạo','Bế quan thêm 20 tu vi mỗi năm. Chuyên tu thêm 8 kinh nghiệm cho mỗi bộ công pháp.'],
   ['Hộ giới','Khi vỡ trận, giảm một nửa tỷ lệ mất kho và thương tổn, rút ngắn một năm tu sửa.']
 ];
 const stars=[
   ['Phá Quân','Tăng 12% sát thương ra đòn.'],
   ['Thiên Lương','Giảm 12% sát thương phải nhận trong giao đấu.'],
   ['Thiên Cơ','Thêm 12 điểm % vượt kiếp Phúc địa, tối đa 98%.']
 ];
 const homeCost=w=>[12+6*w.homes.length,8,0,2+w.homes.length];
 const lawCost=[0,0,0,4],starCost=[18,0,0,6];
 const needRice=w=>Math.max(0,w.homes.filter(Boolean).length-Number(!!Fate.ally()));
 const guild=()=>wMode()?s.w.guild:s.order20;
 function report(w,line){
   w.report=s.age+' tuổi · '+line;
   s.log[0].body+=' • '+line
 }
 function annual(h){
   const w=h.world;if(!w)return;
   const rice=needRice(w),years=s.age-h.born;
   if(h.store[1]>=rice){
     h.store[1]-=rice;
     const workers=w.homes.filter(Boolean);
     w.faith=Math.min(30,w.faith+workers.length);
     for(const job of workers){
       if(job===1&&(!h.hurt||years%2===0))h.store[0]++;
       if(job===2&&years%(h.hurt?4:2)===0)h.store[2]++;
       if(job===3&&years%10===9&&h.ward<3&&w.faith>=5){
         w.faith-=5;h.ward++;report(w,'Dân làng dựng thêm một tầng hộ trận · Nguyện lực −5.')
       }
     }
   }else report(w,'Kho thiếu linh mễ. Dân làng nghỉ việc năm nay.');
   if(w.trip&&!--w.trip.left){
     const i=w.trip.id;
     w.trip=null;
     if(i===0)s.coin+=48;
     if(i===1)h.store[3]+=10;
     const dust=s.level===6&&w.dust<30;
     if(dust)w.dust++;
     report(w,routes[i].title+' · Thương đoàn trở về. '+(i===2?'Đã giao vật tư lúc khởi hành.':routes[i].reward+'.')+(dust?' Tinh sa +1.':''))
   }
 }
 // Timers expire after settlement, including the last protected calamity.
 function endYear(w){
   if(!w)return;
   if(w.law&&!--w.law.left){report(w,'Pháp tắc '+laws[w.law.id][0]+' đã tan.');w.law=null}
   if(w.aligned&&!--w.aligned)report(w,'Trận Tam tài đã tan. Chủ tinh tiếp tục chiếu mệnh.')
 }
 function reward(h,sky){
   if(s.level!==6)return '';
   const n=Math.min(30-h.world.dust,sky?5:2);
   h.world.dust+=n;return n?' Tinh sa +'+n+'.':''
 }
 const feeText=fee=>Haven.describe(fee);
 const enough=fee=>fee.every((n,i)=>s.haven.store[i]>=n);
 const canSend=(w,i)=>!w.trip&&enough(routes[i].fee)&&s.age+routes[i].years<=Stats.life()&&(i!==2||guild()?.rank>0);
 const canLight=(w,i)=>w.stars.includes(i)?!w.aligned&&i!==w.primary:w.dust>=3&&enough(starCost);
 function perform(id,i,w){
   switch(id){
    case 'hvSettle':{
     const fee=homeCost(w);if(w.homes.length>=3||!enough(fee))return;
     Haven.consume(fee);w.homes.push(1);return 'Lập thôn · '+feeText(fee)
    }
    case 'hvWork':{
     const k=Math.floor(i/4),job=i%4;
     if(!sane(i,4*w.homes.length)||w.homes[k]===job)return;
     w.homes[k]=job;return 'Thôn '+(k+1)+' · '+jobs[job]
    }
    case 'hvSend':{
     if(s.level<4||!sane(i,routes.length)||!canSend(w,i))return;
     if(i===2&&!Cloister.supply())return;
     const r=routes[i];Haven.consume(r.fee);w.trip={id:i,left:r.years};
     return r.title+' · '+feeText(r.fee)+(i===2?' · Kho tông môn +16':'')
    }
    case 'hvLaw':
     if(s.level<5||!sane(i,3)||w.law||w.faith<8||!enough(lawCost))return;
     w.faith-=8;Haven.consume(lawCost);w.law={id:i,left:5};
     return laws[i][0]+' · Nguyện lực −8 · Linh tủy −4';
    case 'hvStar':
     if(s.level!==6||!sane(i,3)||!canLight(w,i))return;
     if(!w.stars.includes(i)){
       w.dust-=3;Haven.consume(starCost);w.stars.push(i);w.primary=i;
       return 'Thắp sao '+stars[i][0]+' · Tinh sa −3 · '+feeText(starCost)
     }
     w.primary=i;return 'Chủ tinh · '+stars[i][0];
    case 'hvAlign':
     if(s.level!==6||w.stars.length!==3||w.aligned||w.dust<4||w.faith<15)return;
     w.dust-=4;w.faith-=15;w.aligned=10;
     return 'Tam tài đồng chiếu · Tinh sa −4 · Nguyện lực −15'
   }
 }
 const tabs=['Dân cư','Thương lộ','Pháp tắc','Tinh tú'];
 let owner,level,page;
 function go(id,i,w){
   if(!w)return false;
   if(id==='hvPage'&&sane(i,s.level-2)){page=i;return true}
   const result=perform(id,i,w);if(!result)return false;
   log(name(),result);notify(result);return true
 }
 const choice=(id,title,desc,off,active=false)=>`<button data-do="${id}" aria-pressed="${active}" ${off?'disabled':''}><b>${title}</b><small>${desc}</small></button>`;
 const cards=html=>'<div class="hvOptions">'+html+'</div>';
 function village(w){
   const fee=homeCost(w),ally=Fate.ally();
   return `<p>Mỗi thôn làm việc dùng 1 linh mễ và sinh 1 nguyện lực mỗi năm. Thiếu gạo sau khi nuôi thú, cả làng nghỉ. ${ally?esc(ally.name)+' giúp tiết kiệm 1 linh mễ mỗi năm.':''}</p>
     ${w.homes.map((job,k)=>'<div class="hvJobs"><b>Thôn '+(k+1)+'</b>'+jobs.map((v,j)=>'<button data-do="hvWork:'+(4*k+j)+'" aria-pressed="'+(j===job)+'">'+v+'</button>').join('')+'</div>').join('')}
     <small>Đốn gỗ được 1 vật tư mỗi năm. Hái thuốc được 1 dược liệu vào năm chẵn. Mỗi thôn giữ trận dùng 5 nguyện lực để dựng 1 tầng trước kiếp một năm, tối đa 3 tầng.</small>
     ${w.homes.length<3?btn('hvSettle','Lập thôn · '+feeText(fee),'hall','',!enough(fee)):''}`
 }
 function trade(w){
   return '<p>'+(w.trip?routes[w.trip.id].title+' · Còn '+w.trip.left+' năm về tới nhà.':'Chọn một tuyến. Đoàn đi trong lúc ngươi tu hành, hàng đã gửi không bị mất khi gặp kiếp.')+(s.level===6?' Mỗi chuyến trở về mang thêm 1 tinh sa.':'')+'</p>'+
    cards(routes.map((r,i)=>choice('hvSend:'+i,r.title+' · '+r.years+' năm',feeText(r.fee)+' → '+r.reward+(i===2&&!guild()?.rank?' · Cần gia nhập tông môn':''),!canSend(w,i),w.trip?.id===i)).join(''))
 }
 function domain(w){
   return '<p>Chọn một pháp tắc trong 5 năm · 8 nguyện lực và 4 linh tủy. Chỉ có thể đổi khi hết hạn.</p>'+
    cards(laws.map(([n,d],i)=>choice('hvLaw:'+i,n,d,!!w.law||w.faith<8||!enough(lawCost),law(i))).join(''))
 }
 function sky(w){
   const points=[[35,63],[107,26],[180,59]];
   const chart=`<svg class="hvSky" viewBox="0 0 216 88" aria-hidden="true"><path d="M35 63L107 26 180 59 35 63Z" fill="none" stroke="#ceab6c" stroke-dasharray="2 3"/>${points.map(([x,y],i)=>`<g transform="translate(${x} ${y})" fill="${star(i)?'#ffdc86':w.stars.includes(i)?'#98daba':'#bac4d0'}"><circle r="15" opacity=".16"/><circle r="10" stroke="currentColor" fill="none"/><path d="M0-9L2-2 9 0 2 2 0 9-2 2-9 0-2-2Z"/><text y="${i===1?-16:-19}" font-size="10" text-anchor="middle">${stars[i][0]}</text></g>`).join('')}</svg>`;
   return chart+'<p>Vượt tai kiếp được 2 tinh sa, thiên kiếp được 5. Thương đoàn mang về 1 mỗi chuyến. Thắp mỗi sao tốn 3 tinh sa, 18 vật tư và 6 linh tủy. Chọn lại sao đã thắp để đổi chủ tinh miễn phí.</p>'+
    cards(stars.map(([n,d],i)=>choice('hvStar:'+i,n+' · '+(star(i)?'Đang chiếu':w.stars.includes(i)?'Chọn làm chủ tinh':'Thắp sao'),d,!canLight(w,i),star(i))).join(''))+
    btn('hvAlign','Trận Tam tài · '+w.stars.length+'/3 sao','shard','primary',w.stars.length<3||w.aligned>0||w.dust<4||w.faith<15)+
    '<small>Dùng 4 tinh sa và 15 nguyện lực để cả ba sao cùng chiếu trong 10 năm.</small>'
 }
 function panel(h){
   const w=h.world;if(!w)return '';
   if(owner!==s||level!==s.level){owner=s;level=s.level;page=level-3}
   const status=['Thôn '+w.homes.length+'/3 · '+needRice(w)+' linh mễ/năm','Nguyện lực '+w.faith+'/30'];
   if(w.trip)status.push(routes[w.trip.id].title+' · '+w.trip.left+' năm');
   if(w.law)status.push(laws[w.law.id][0]+' · '+w.law.left+' năm');
   if(level===6){
     status.push('Tinh sa '+w.dust+'/30',w.primary>=0?'Chủ tinh '+stars[w.primary][0]:'Chưa có chủ tinh');
     if(w.aligned)status.push('Tam tài · '+w.aligned+' năm')
   }
   return `<section class="hvWorld"><div class="hvTabs">${tabs.slice(0,level-2).map((v,i)=>'<button data-do="hvPage:'+i+'" aria-pressed="'+(page===i)+'">'+v+'</button>').join('')}</div>
    <b>${status.join(' · ')}</b>${[village,trade,domain,sky][page](w)}
    ${w.report?'<small class="hvReport">'+esc(w.report)+'</small>':''}</section>`
 }
 return {name,unlock,init,valid,law,star,annual,endYear,reward,go,panel}
})();

'use strict';
// Cấp vẫn theo cảnh giới. Sau Tinh vân, hình thái được lưu riêng theo từng kiếp.
const InnerWorld=(()=>{
 const names=['Phúc địa','Tiểu thế giới','Đại thế giới','Động thiên','Tinh vân'];
 const features=['Linh điền và linh thú','Lập thôn, phân công dân cư và tích nguyện lực','Mở thương lộ và tiếp tế sơn môn','Vận chuyển pháp tắc trong năm năm','Thắp sao và kết trận Tam tài'];
 const forms=['Tinh vân','Tinh hà','Vũ trụ'];
 const name=(l=s.level)=>l===6&&s?.level===6?forms[s.haven?.world?.cosmos??0]:names[l-2];
 const unlock=l=>names[l-2]+' · '+features[l-2];
 const defaults=()=>({homes:[],faith:0,trip:null,law:null,dust:0,stars:[],primary:-1,aligned:0,report:''});
 function init(h){
   if(s.level<3)return;
   const w=h.world??=defaults();
   w.cosmos??=0;w.voyages??=[];w.secondLaw??=null;
   return w
 }
 const validLaw=a=>a&&sane(a.id,laws.length)&&sane(a.left,6)&&a.left>0;
 function validForm(l,w){
   const stage=w.cosmos===undefined?0:w.cosmos;
   const seen=w.voyages===undefined?[]:w.voyages;
   if(!sane(stage,3)||!Array.isArray(seen)||seen.length>routes.length||
      !seen.every(i=>sane(i,routes.length))||new Set(seen).size!==seen.length)return false;
   if(stage===0&&seen.length||stage>0&&(l!==6||w.stars.length!==3))return false;
   if(stage===2&&(seen.length<2||w.homes.length!==3))return false;
   const second=w.secondLaw;
   return second===undefined||second===null||!!(stage===2&&w.law&&validLaw(second)&&second.id!==w.law.id)
 }
 function valid(r,w){
   if(w===undefined)return true;
   if(!LawStyles.valid(w?.style19))return false;
   const l=r.level,t=w?.trip,a=w?.law;
   return l>=3&&!!w&&Array.isArray(w.homes)&&w.homes.length<=3&&w.homes.every(i=>sane(i,4))&&sane(w.faith,31)&&
    (t===null||l>=4&&t&&sane(t.id,routes.length)&&sane(t.left,routes[t.id].years+1)&&t.left>0)&&
    (a===null||l>=5&&validLaw(a))&&
    sane(w.dust,31)&&Array.isArray(w.stars)&&w.stars.length<=3&&w.stars.every(i=>sane(i,3))&&new Set(w.stars).size===w.stars.length&&
    (w.stars.length?w.stars.includes(w.primary):w.primary===-1)&&sane(w.aligned,11)&&(!w.aligned||w.stars.length===3)&&
    (l===6||!w.dust&&!w.stars.length)&&validForm(l,w)&&typeof w.report==='string'&&w.report.length<300
 }
 const {running,active:law}=RealmLaws;
 const star=(i,years=1)=>s?.level===6&&(s.haven?.world?.primary===i||s.haven?.world?.aligned>=years);
 const jobs=['Nghỉ','Đốn gỗ','Hái thuốc','Giữ trận'];
 const routes=[
   {title:'Chợ nổi Vân Giang',years:2,fee:[12,8,0,0],reward:'+48 linh thạch'},
   {title:'Mỏ ngọc Bắc Sơn',years:3,fee:[0,12,6,0],reward:'+10 linh tủy'},
   {title:'Tiếp tế sơn môn',years:3,fee:[20,0,4,0],reward:'+16 vào kho tông môn ngay khi gửi'}
 ];
 const laws=RealmLaws.entries.map(e=>[e.name,e.text]);
 const stars=[
   ['Phá Quân','Tăng 12% sát thương ra đòn.'],
   ['Thiên Lương','Giảm 12% sát thương phải nhận trong giao đấu.'],
   ['Thiên Cơ','Phòng thủ Phúc địa tăng 12 điểm, tối đa theo cảnh giới.']
 ];
 const stages=[
   {dust:6,faith:0,fee:[36,0,0,12],benefit:'Thương đoàn mang về 2 tinh sa mỗi chuyến thay vì 1.',
    story:'Ba luồng sáng từ trận Tam tài nối liền nhau. Dưới chân trời, đoàn buôn đầu tiên đã nhận ra con đường mới giữa các vì sao.'},
   {dust:12,faith:24,fee:[72,0,0,24],benefit:'Có thể vận hành cùng lúc hai pháp tắc khác nhau. Mỗi pháp tắc kéo dài 5 năm.',
    story:'Từ ba thôn, tiếng chuông cùng vọng lên. Trên những nẻo đường thương đoàn đã đi qua, từng khoảng trời mở ra, mỗi nơi có ngày đêm của riêng mình.'}
 ];
 function requirements(w){
   const r=stages[w.cosmos];
   if(!r)return [];
   const base=w.cosmos===0?
     [['Sao đã thắp',w.stars.length,3],['Tam tài',Number(w.aligned>0),1]]:
     [['Thôn',w.homes.length,3],['Thương lộ',Math.min(2,w.voyages.length),2],['Nguyện lực',w.faith,r.faith]];
   return [...base,['Tinh sa',w.dust,r.dust],['Vật tư',s.haven.store[0],r.fee[0]],['Linh tủy',s.haven.store[3],r.fee[3]]]
 }
 function ready(w){
   return s.level===6&&w.cosmos<2&&requirements(w).every(([,n,need])=>n>=need)
 }
 const dustPerTrip=w=>w.cosmos>0?2:1;
 const homeCost=w=>[12+6*w.homes.length,8,0,2+w.homes.length];
 const lawCost=[0,0,0,4],starCost=[18,0,0,6];
 const needRice=w=>Math.max(0,w.homes.filter(Boolean).length-Number(!!Fate.ally())-Number(law(30)));
 const guild=()=>wMode()?s.w.guild:s.order20;
 function report(w,line){
   w.report=s.age+' tuổi · '+line;
   s.log[0].body+=' • '+line
 }
 function tendVillage(h,years){
   const w=h.world;if(!w)return;
   const rice=needRice(w),short=Math.max(0,rice-h.store[1]);
   if(!short||h.steward?.share){
     h.store[1]-=rice-short;
     const workers=w.homes.filter(Boolean);
     if(short){
       workers.length-=short;
       report(w,'Thiếu gạo linh. '+short+' thôn cuối trong số các thôn làm việc phải nghỉ.')
     }
     if(h.steward?.fair)s.coin+=workers.length*2;
     else w.faith=Math.min(30,w.faith+workers.length*(law(31)?2:1)+Number(workers.length>=2&&Haven.built(h,0)));
     for(const job of workers){
       if(job===1&&(!h.hurt||years%2===0))h.store[0]+=law(32)?3:1;
       if(job===2&&years%(h.hurt?4:2)===0)h.store[2]+=law(33)?3:1;
       if(job===3&&HavenClock.left()===1&&h.ward<3&&w.faith>=5){
         w.faith-=5;h.ward++;report(w,'Dân làng dựng thêm một tầng hộ trận · Nguyện lực −5.')
       }
     }
   }else report(w,'Kho thiếu gạo linh. Dân làng nghỉ việc năm nay.');
 }
 function annual(h){
   const w=h.world;if(!w)return;
   if(w.trip&&!--w.trip.left){
     const i=w.trip.id;
     w.trip=null;
     if(i===0)s.coin+=48;
     if(i===1)h.store[3]+=10;
     const extra=law(34);
     if(extra){s.coin+=36;h.store[3]+=3}
     const dust=s.level===6?Math.min(30-w.dust,dustPerTrip(w)):0;
     w.dust+=dust;
     if(w.cosmos>0&&!w.voyages.includes(i))w.voyages.push(i);
     report(w,routes[i].title+' · Thương đoàn trở về. '+(i===2?'Đã giao vật tư lúc khởi hành.':routes[i].reward+'.')+(extra?' Vân thương · +36 linh thạch và 3 linh tủy.':'')+(dust?' Tinh sa +'+dust+'.':'')+HavenSteward.delivery(h))
   }
 }
 function releaseLearned(id){
   const w=s.haven?.world;
   if(!w||!LawInsight.rank(id))return;
   if(w.secondLaw?.id===id)w.secondLaw=null;
   if(w.law?.id===id){w.law=w.secondLaw||null;w.secondLaw=null}
 }
 // Timers expire after settlement, including the last protected calamity.
 function endYear(w){
   if(!w)return;
   const expired=[];
   for(const key of ['law','secondLaw']){
     const a=w[key];
     if(a&&!--a.left){expired.push(laws[a.id][0]);w[key]=null}
   }
   if(!w.law&&w.secondLaw){w.law=w.secondLaw;w.secondLaw=null}
   if(!LawStyles.available(w))delete w.style19;
   if(expired.length)report(w,'Pháp tắc '+expired.join(' và ')+' đã tan.');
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
 function canCast(w,i){
   return s.level>=5&&sane(i,laws.length)&&!law(i)&&running(w).length<(w.cosmos===2?2:1)&&w.faith>=8&&enough(lawCost)
 }
 const canAlign=w=>s.level===6&&w.stars.length===3&&!w.aligned&&w.dust>=4&&w.faith>=15;
 function available(w){
   const pages=[[],[],[],[]];
   if(!w)return pages;
   if(w.homes.length<3&&enough(homeCost(w)))pages[0].push('hvSettle');
   if(s.level>=4)routes.forEach((_,i)=>{if(canSend(w,i))pages[1].push('hvSend:'+i)});
   laws.forEach((_,i)=>{if(canCast(w,i))pages[2].push('hvLaw:'+i)});
   if(s.level===6){
     stars.forEach((_,i)=>{if(!w.stars.includes(i)&&canLight(w,i))pages[3].push('hvStar:'+i)});
     if(canAlign(w))pages[3].push('hvAlign');
     if(ready(w))pages[3].push('hvEvolve:'+(w.cosmos+1))
   }
   return pages
 }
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
    case 'hvEvolve':{
     if(i!==w.cosmos+1||!ready(w))return;
     const step=stages[w.cosmos];
     Haven.consume(step.fee);w.dust-=step.dust;w.faith-=step.faith;w.cosmos=i;
     w.report=s.age+' tuổi · '+step.story;
     return step.story+' '+step.benefit+' Tiêu hao '+feeText(step.fee)+' · Tinh sa '+step.dust+(step.faith?' · Nguyện lực '+step.faith:'')
    }
    case 'hvStyle':return LawStyles.choose(w,i);
    case 'hvShift':
     if(!RealmLaws.canShift(w,i))return;
     w.faith-=2;w.law.left--;w.law.id=i;
     return 'Chuyển pháp · '+laws[i][0]+' · Nguyện lực −2 · Hiệu lực −1 năm';
    case 'hvLaw':
     if(!canCast(w,i))return;
     w.faith-=8;Haven.consume(lawCost);w[w.law?'secondLaw':'law']={id:i,left:5};
     return laws[i][0]+' · Nguyện lực −8 · Linh tủy −4';
    case 'hvStar':
     if(s.level!==6||!sane(i,3)||!canLight(w,i))return;
     if(!w.stars.includes(i)){
       w.dust-=3;Haven.consume(starCost);w.stars.push(i);w.primary=i;
       return 'Thắp sao '+stars[i][0]+' · Tinh sa −3 · '+feeText(starCost)
     }
     w.primary=i;return 'Chủ tinh · '+stars[i][0];
    case 'hvAlign':
     if(!canAlign(w))return;
     w.dust-=4;w.faith-=15;w.aligned=10;
     return 'Tam tài đồng chiếu · Tinh sa −4 · Nguyện lực −15'
   }
 }

 function go(id,i,w,page){
   if(!w||(id==='hvShift'||id==='hvStyle')&&page!==2)return false;
   const result=perform(id,i,w);if(!result)return false;
   log(name(),result);notify(id==='hvEvolve'?'Đã khai mở '+name():result);return true
 }
 const choice=(id,title,desc,off,active=false)=>`<button data-do="${id}" aria-pressed="${active}" ${off?'disabled':''}><b>${title}</b><small>${desc}</small></button>`;
 const cards=html=>'<div class="hvOptions">'+html+'</div>';
 function village(w){
   const fee=homeCost(w),ally=Fate.ally();
   const v=s.haven.steward;
   return `<p>Mỗi năm trong giới, một thôn làm việc dùng 1 gạo linh và góp ${v?.fair?'2 linh thạch':law(31)?'2 nguyện lực':'1 nguyện lực'}. ${v?.share?'Khi thiếu gạo, chia theo thứ tự thôn.':'Nếu nuôi thú xong mà không đủ gạo, các thôn đều nghỉ.'} ${law(30)?'Túc thực giảm 1 gạo linh. ':''}${ally?esc(ally.name)+' giúp tiết kiệm 1 gạo linh mỗi năm.':''}</p>
     ${w.homes.map((job,k)=>'<div class="hvJobs"><b>Thôn '+(k+1)+'</b>'+jobs.map((v,j)=>'<button data-do="hvWork:'+(4*k+j)+'" aria-pressed="'+(j===job)+'">'+v+'</button>').join('')+'</div>').join('')}
     <small>Bình thường, mỗi thôn đốn gỗ được 1 vật tư mỗi năm. Thôn hái thuốc được 1 dược liệu vào năm chẵn. Khi còn 1 năm trong giới trước kiếp nạn, mỗi thôn giữ trận dùng 5 nguyện lực để dựng thêm 1 tầng hộ trận, tối đa 3 tầng.</small>
     ${w.homes.length<3?btn('hvSettle','Lập thôn · '+feeText(fee),'hall','',!enough(fee)):''}`
 }
 function trade(w){
   return '<p>'+(w.trip?routes[w.trip.id].title+' · Còn '+w.trip.left+' năm bên ngoài là về tới nhà.':'Chọn đường đi buôn. Chuyến đi tính theo năm bên ngoài. Hàng đã gửi vẫn an toàn khi Phúc địa gặp kiếp.')+(s.level===6?' Mỗi chuyến trở về mang thêm '+dustPerTrip(w) +' tinh sa, kho chứa tối đa 30.':'')+(LawInsight.rank(34)?' Vân thương đã ngộ · Khi về nhận thêm 36 linh thạch và 3 linh tủy.':law(34)?' Vân thương đang vận · Khi về trong '+running(w).find(a=>a.id===34).left+' năm tới, nhận thêm 36 linh thạch và 3 linh tủy.':'')+'</p>'+
    cards(routes.map((r,i)=>choice('hvSend:'+i,r.title+' · '+r.years+' năm'+(w.cosmos===1&&w.voyages.includes(i)?' · Đã về':''),feeText(r.fee)+' → '+r.reward+(i===2&&!guild()?.rank?' · Cần gia nhập tông môn':''),!canSend(w,i),w.trip?.id===i)).join(''))
 }
 let readingWorld,group=0;
 function chooseGroup(w,i){
   if(!sane(i,RealmLaws.groups.length))return '';
   readingWorld=w;group=i;return domain(w)
 }
 function domain(w){
   if(readingWorld!==w){readingWorld=w;group=0}
   const active=running(w),limit=w.cosmos===2?2:1,open=active.length<limit;
   const menu=RealmLaws.groups.map((label,i)=>{
     const current=active.some(a=>RealmLaws.entries[a.id].group===i);
     return '<button data-do="hvLawGroup:'+i+'" aria-pressed="'+(group===i)+'">'+label+(current?' · Đang vận':'')+'</button>'
   }).join('');
   const entries=LawMandate.catalog().filter(e=>e.id<36&&e.group===group);
   const text=group===1||group===2?'<small>Đòn chính trong giao đấu và giải Tam vực. Đối thủ từ Động thiên cũng vận pháp, dùng thể lực thay máu khi thi đấu ở giải.</small>':'';
   const intro=laws.every((_,i)=>LawInsight.rank(i))?'Đã ngộ cả 36 pháp tắc trong giới. Không cần vận tạm.':open?'Vận tạm · '+active.length+'/'+limit+' ô · 8 nguyện lực và 4 linh tủy cho 5 năm bên ngoài.':'Đang vận đủ '+limit+' pháp tắc.';
   const shift=w.law?' Chuyển pháp thay '+laws[w.law.id][0]+', mất 2 nguyện lực và 1 năm hiệu lực. Cần còn ít nhất 2 năm.':'';
   const list=entries.map(({name,id,text})=>{
     const a=active.find(item=>item.id===id);
     const cast=LawInsight.rank(id)?'<small>Đã ngộ · Tự vận</small>':open&&!a?btn('hvLaw:'+id,'Vận pháp','','primary',!canCast(w,id),'Vận pháp · '+name):'';
     const swap=w.law&&!a&&!LawInsight.rank(id)?btn('hvShift:'+id,'Chuyển pháp','','',!RealmLaws.canShift(w,id),'Chuyển pháp · '+name):'';
     return '<article data-law="'+id+'" tabindex="-1"><b>'+name+(a?' · Còn '+a.left+' năm':'')+'</b><small>'+text+'</small><div>'+cast+swap+'</div></article>'
   }).join('');
   return '<div class="lawShelf"><p>'+intro+shift+'</p>'+LawStyles.panel(w)+'<nav aria-label="Nhóm pháp tắc">'+menu+'</nav>'+text+'<div class="lawList">'+list+'</div></div>'
 }
 function evolution(w){
   const step=stages[w.cosmos];
   if(!step)return '<div class="hvAscend"><h3>Vũ trụ đã khai mở</h3><p>Thương đoàn mang về 2 tinh sa mỗi chuyến. Đến mục Pháp tắc để vận hành hai pháp tắc khác nhau cùng lúc.</p></div>';
   const next=w.cosmos+1;
   const progress=requirements(w).map(([label,n,need])=>{
     const ok=n>=need;
     const count=label==='Tam tài'?(ok?'đang chiếu':'chưa kết trận'):n+'/'+need;
     return '<li class="'+(ok?'met':'missing')+'">'+(ok?'✓ ':'')+label+' <strong>'+count+'</strong></li>'
   }).join('');
   const guidance=w.cosmos===0?'Kết trận Tam tài khi đã thắp đủ ba sao. Trận vẫn tiếp diễn sau khi mở Tinh hà.':
     'Sau khi mở Tinh hà, hãy đón đoàn về từ hai tuyến khác nhau.'+(w.voyages.length?' Đã về từ '+w.voyages.map(i=>routes[i].title).join(', ')+'.':'');
   return `<div class="hvAscend">
    <div><h3>${name()} → ${forms[next]}</h3><p>${step.benefit}</p></div>
    ${btn('hvEvolve:'+next,'Mở '+forms[next],'shard','primary',!ready(w))}
    <ul>${progress}</ul>
    <small>${guidance}</small>
    <small>Tiêu hao khi mở · ${feeText(step.fee)} · Tinh sa ${step.dust}${step.faith?' · Nguyện lực '+step.faith:''}</small>
   </div>`
 }
 function outlook(w){
   if(w.cosmos===2)return 'Hai pháp tắc có thể cùng vận hành · Thương đoàn +2 tinh sa mỗi chuyến';
   return (ready(w)?'Có thể mở ':'Xem điều kiện mở ')+forms[w.cosmos+1]+' trong mục Tinh tú'
 }
 function sky(w){
   const points=[[35,63],[107,26],[180,59]];
   const chart=`<svg class="hvSky" viewBox="0 0 216 88" aria-hidden="true"><path d="M35 63L107 26 180 59 35 63Z" fill="none" stroke="#ceab6c" stroke-dasharray="2 3"/>${points.map(([x,y],i)=>`<g transform="translate(${x} ${y})" fill="${star(i)?'#ffdc86':w.stars.includes(i)?'#98daba':'#bac4d0'}"><circle r="15" opacity=".16"/><circle r="10" stroke="currentColor" fill="none"/><path d="M0-9L2-2 9 0 2 2 0 9-2 2-9 0-2-2Z"/><text y="${i===1?-16:-19}" font-size="10" text-anchor="middle">${stars[i][0]}</text></g>`).join('')}</svg>`;
   return evolution(w)+chart+'<p>Vượt đại kiếp được 5 tinh sa. Thương đoàn mang về '+dustPerTrip(w)+' tinh sa mỗi chuyến. Thắp mỗi sao tốn 3 tinh sa, 18 vật tư và 6 linh tủy. Chọn lại sao đã thắp để đổi chủ tinh miễn phí.</p>'+
    cards(stars.map(([n,d],i)=>choice('hvStar:'+i,n+' · '+(star(i)?'Đang chiếu':w.stars.includes(i)?'Chọn làm chủ tinh':'Thắp sao'),d,!canLight(w,i),star(i))).join(''))+
    btn('hvAlign','Trận Tam tài · '+w.stars.length+'/3 sao','shard','primary',!canAlign(w))+
    '<small>Dùng 4 tinh sa và 15 nguyện lực để cả ba sao cùng chiếu trong 10 năm bên ngoài.</small>'
 }
 function panel(h,page){
   const w=h.world;if(!w)return '';
   const level=s.level;
   const status=['Thôn '+w.homes.length+'/3 · '+needRice(w)+' gạo linh/năm','Nguyện lực '+w.faith+'/30'];
   if(w.trip)status.push(routes[w.trip.id].title+' · '+w.trip.left+' năm');
   for(const a of running(w))status.push(laws[a.id][0]+' · '+a.left+' năm');
   if(level===6){
     status.push('Tinh sa '+w.dust+'/30',w.primary>=0?'Chủ tinh '+stars[w.primary][0]:'Chưa có chủ tinh');
     if(w.aligned)status.push('Tam tài · '+w.aligned+' năm')
   }
   return `<b>${status.join(' · ')}</b>${[village,trade,domain,sky][page](w)}
    ${w.report?'<small class="hvReport">'+esc(w.report)+'</small>':''}`
 }
 function summary(w){
   if(!w)return [];
   return [w.homes.length+'/3 thôn · '+w.faith+' nguyện lực',
    w.trip?'Còn '+w.trip.left+' năm':'Chưa xuất hành',
    running(w).map(a=>laws[a.id][0]+' · '+a.left+' năm').join(' / ')||(LawInsight.learned().length?'Đã ngộ '+LawInsight.learned().length:'Chưa vận hành'),
    w.aligned?'Tam tài · '+w.aligned+' năm':w.stars.length+'/3 sao · '+w.dust+' tinh sa']
 }
 return {available,summary,name,unlock,init,valid,law,chooseGroup,lawNames:()=>RealmLaws.names.slice(),star,tendVillage,annual,endYear,releaseLearned,reward,go,panel,outlook}
})();

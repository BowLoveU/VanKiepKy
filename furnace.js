'use strict';
// A batch is the sequence of actions, so undo and restored saves follow the same rules.
const Furnace=(()=>{
 const recipes=[
  {id:0,name:'Linh đan',price:20,herbs:3,start:1,heat:[3,5,4],effect:'Hồi máu trong và ngoài trận'},
  {id:25,name:'Ngọc Tủy Đan',price:490,herbs:6,start:4,heat:[2,4,3],effect:'Hồi 30% máu trong trận'},
  {id:26,name:'Huyết Phách Đan',price:1250,herbs:9,start:2,heat:[4,3,6],effect:'Hồi 50% máu trong trận'},
  {id:5,name:'Tụ khí đan',price:64,herbs:4,start:2,heat:[2,4,3],effect:'Tăng tu vi ngay khi dùng'},
  {id:16,name:'Ngũ vị đan',price:42,herbs:3,start:5,heat:[2,5,4],effect:'Hồi máu và tăng tu vi'},
  {id:19,name:'Huyết liên đan',price:98,herbs:5,start:3,heat:[3,5,6],effect:'Tăng 16 máu tối đa và hồi 95 máu'},
  {id:27,name:'Hồi Tức Đan',price:110,herbs:5,start:6,heat:[3,5,6],effect:'Hồi đầy linh tức ngoài trận'},
  {id:28,name:'Tỉnh Tâm Đan',price:195,herbs:7,start:1,heat:[3,4,5],effect:'Cho phép vận công thêm một lần trong năm'},
  {id:29,name:'Hộ Kiếp Đan',price:310,herbs:8,start:5,heat:[4,6,5],effect:'Kết ấn hộ kiếp cho lần vượt lôi kiếp tới, dùng ở bậc 4–6'}
 ];
 const leaves=['Rễ khô','Cánh sen','Sương sớm'];
 const changes=[2,-1,-2,2,-1];
 // Each recipe has its own finishing temperatures. Preserve the fuel discount
 // already earned while adding herbs, including a half-finished older batch.
 const temper=[[],[3,6],[5,3,4],[2],[],[3],[3],[4,6],[6,5,3]];
 const start=i=>({heat:recipes[i].start,used:[],fuel:4,phase:0,turns:2+2*temper[i].length});
 const readyToBrew=(p,i)=>p.used.length===3&&p.phase===temper[i].length;
 function can(p,k,i){
  if(!sane(k,changes.length)||readyToBrew(p,i))return false;
  if(p.used.length===3)return k>=3&&p.turns>0&&sane(p.heat+changes[k],8);
  if(k<3)return !p.used.includes(k)&&p.heat===recipes[i].heat[k];
  return p.fuel>0&&sane(p.heat+changes[k],8)
 }
 function mix(i,steps){
  if(!sane(i,recipes.length)||!Array.isArray(steps)||steps.length>15)return null;
  const p=start(i);
  for(const k of steps){
   if(!can(p,k,i))return null;
   if(k<3)p.used.push(k);else if(p.used.length===3)p.turns--;else p.fuel--;
   p.heat+=changes[k];
   if(p.used.length===3&&p.heat===temper[i][p.phase])p.phase++
  }
  return p
 }
 const fires=[{name:'Văn hỏa',burst:8,loss:4,n:3},{name:'Võ hỏa',burst:14,loss:18,n:5}];
 const count=r=>r.id?s.storage.count[r.id]||0:s.pill;
 function quote(i,p){
  const r=recipes[i],sen=s.campaign?r.herbs:0;
  const price=r.price-(p.fuel>=2?Math.floor(r.price/10):0);
  const amount=count(r);
  const lock=amount>=99999?'Đã đầy kho đan':r.id&&!amount&&Stock.full()?'Túi đầy. Hãy dọn một ô.':
    s.coin<price?'Thiếu '+(price-s.coin)+' linh thạch':(s.herb||0)<sen?'Thiếu '+(sen-(s.herb||0))+' sen':'';
  return {price,sen,lock,cost:price+' linh thạch'+(sen?' và '+sen+' sen':'')}
 }
 function finish(i,steps,fire=0){
  const p=mix(i,steps);
  if(!p||!readyToBrew(p,i))return;
  const {price,sen,lock,cost}=quote(i,p);
  if(lock||!sane(fire,fires.length))return;
  const r=recipes[i],f=fires[fire];
  s.coin-=price;if(sen)s.herb-=sen;
  const roll=rand(100);
  if(roll<f.loss)return 'Nổ lò! Mẻ '+r.name+' hóa tro. Mất '+cost+'. Đan đã cất vẫn an toàn.';
  const burst=roll>=100-f.burst,amount=Math.min(burst?f.n:1,99999-count(r));
  if(r.id)s.storage.count[r.id]+=amount;else s.pill+=amount;
  const where=r.id===25||r.id===26?'Có thể chọn trong Cài đặt giao đấu.':'Dùng trong Túi đồ.';
  return (burst?'Bạo đan! ':'Thành đan. ')+'Nhận '+amount+' '+r.name+' · Đã dùng '+cost+'. '+where
 }
 function stove(p){
  return `<svg viewBox="0 0 136 112" class="kiln" aria-hidden="true">
   <path d="M55 30Q39 20 58 6M73 26Q90 18 76 3" fill="none" stroke="#99dfca" stroke-width="2" stroke-linecap="round"/>
   <g stroke="#f5c77b" stroke-width="2.5" fill="#273d39">
   <path d="M32 46C-5 19 16 77 36 65M104 46C141 19 120 77 100 65M35 77L31 94H40L49 82M101 77L105 94H96L87 82"/>
   <path d="M36 40Q10 87 68 86Q126 87 100 40Z"/>
   <ellipse cx="68" cy="39" rx="36" ry="8" fill="#573526"/><ellipse cx="68" cy="40" rx="27" ry="4" fill="${['#73cbc8','#c0cc70','#f6a941','#ef6431'][Math.floor(p.heat/2)]}"/>
   <path d="M50 65Q57 53 68 65Q79 53 86 65Q79 74 68 65Q57 74 50 65Z" fill="none"/>
   </g><g fill="#ff9952">${[0,1,2].map((n)=>`<path transform="translate(${50+n*18} 109) scale(1 ${.35+p.heat/11})" d="M0 0Q-13 -4 1 -21Q0 -13 6 -10Q11 1 0 0"/>`).join('')}</g></svg>`
 }
 function panel(i,steps,fire=0){
  const f=fires[fire];
  const r=recipes[i],p=mix(i,steps),done=readyToBrew(p,i),finishing=p.used.length===3;
  const {cost,lock}=quote(i,p);
  const ready=leaves.findIndex((_,k)=>can(p,k,i));
  const hint=done?'Đã đủ lửa. Chọn lửa để kết đan.':finishing?
    (p.turns?'Điều lửa tới mức '+temper[i][p.phase]+' để ổn định đan.':'Hết lượt. Lùi một bước để đổi cách điều lửa.'):
    ready>=0?'Có thể cho '+leaves[ready].toLowerCase()+' vào lò.':p.fuel?'Chỉnh lửa đến mức ghi trên vị thuốc.':'Hết lượt chỉnh lửa. Hãy lùi một bước hoặc làm lại.';
  const delta=k=>changes[k]>0?'+'+changes[k]:String(changes[k]);
  return `<div class="craftLead"><strong>${r.effect}</strong> · Đang có ${count(r)} viên</div>
   <div class="kilnRow">${stove(p)}<div><b>Lửa ở mức ${p.heat} / 7</b>
   <div class="kilnScale" aria-hidden="true">${Array.from({length:8},(_,k)=>`<span class="${p.heat===k?'lit':''}">${k}</span>`).join('')}</div>
   ${done?'Sẵn sàng kết đan':'Còn '+(finishing?p.turns:p.fuel)+' lần chỉnh lửa'}</div>
   ${temper[i].length?'<div class="kilnTargets">Sau ba vị thuốc · Lửa bậc '+(temper[i].length+1)+'<br>'+temper[i].map((h,k)=>k<p.phase?'✓ '+h:'Mức '+h).join(' → ')+'</div>':''}</div>
   <div class="craftTools">${btn('mixStep:3','Quạt lửa +2','','',!can(p,3,i))+btn('mixStep:4','Hạ lửa −1','','',!can(p,4,i))}</div>
   <p role="status">${hint}</p>
   <div class="kilnLeaves">${leaves.map((leaf,k)=>btn('mixStep:'+k,`<b>${leaf}</b><span>${p.used.includes(k)?'Đã cho vào':('Cần mức '+r.heat[k]+' · Lửa '+delta(k))}</span>`,'',can(p,k,i)?'ready':'',!can(p,k,i))).join('')}</div>
   <p>Mỗi vị làm lửa tăng hoặc giảm ngay khi cho vào. Dùng đủ ba vị theo thứ tự bạn chọn. Còn ít nhất hai lần chỉnh lửa khi cho vị cuối thì giảm 10% phí. Lượt ổn định đan tính riêng.</p>
   <div class="craftTools" aria-label="Lửa kết đan">${fires.map((x,k)=>'<button data-do="craftFire:'+k+'" aria-pressed="'+(k===fire)+'">'+x.name+' · ×'+x.n+'</button>').join('')}</div>
   <div class="brewOdds"><b>${100-f.burst-f.loss}% thành 1 viên · ${f.burst}% bạo đan ×${f.n}</b><br>${f.loss}% nổ lò, mất phí và sen của mẻ này.${99999-count(r)<f.n?' Còn chỗ cho '+(99999-count(r))+' viên.':''}</div>
   <p><b>Phí hiện tại · ${cost}</b>${lock?' · '+lock:''}</p>
   ${btn('collectBrew','Kết đan · '+r.name,'pill','primary',!done||!!lock)}`
 }
 function solved(i,steps){
  const batch=mix(i,steps);
  return !!batch&&readyToBrew(batch,i)
 }
 function tray(i){
  const color=['#98f8ce','#d9f6ff','#ff9888','#b6cef8','#ecc0ff','#faac95','#9ee9f1','#e3f49d','#ffd673'][i];
  return '<svg class="pillDrop15" data-product="'+recipes[i].id+'" viewBox="0 0 100 56" aria-hidden="true">'+
   '<path class="herbalMist" d="M37 18Q29 15 38 9T39 2M64 18Q72 15 64 9T64 2" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round"/>'+
   '<path d="M24 18Q50 2 76 18ZM45 10Q50 0 55 10" fill="#584326" stroke="#ffdb89" stroke-width="2"/>'+
   '<path d="M21 43H79L70 52H30Z" fill="#2b2622" stroke="#ffdb89" stroke-width="2"/>'+
   '<path d="M30 47H70" stroke="'+color+'" stroke-width="2" stroke-dasharray="'+(i+2)+' 2"/>'+
   '<g class="condensedPill"><path d="M50 28Q37 42 50 42Q63 42 50 28" fill="'+color+'"/><circle cx="48" cy="36" r="1.5" fill="white"/></g></svg>'
 }
 return {recipes,mix,panel,finish,solved,tray}
})();

'use strict';
const EstatePaths=(()=>{
 const STARS=['Phá Quân','Thiên Lương','Thiên Cơ'];
 const LAWS=RealmLaws.names;
 // Keep legacy 0–8 commands. A later law inherits its root's seal but consumes its own slot.
 const seal=(star,law)=>star*3+RealmLaws.entries[law].root;
 const key=(star,law)=>law<3?star*3+law:law*3+star;
 const BUFFS=['Phì nhiêu','Hưng thịnh','Công cụ'];
 const CROPS=[[4,4,0],[4,1,3],[10,2,0]];
 let owner,selS=-1,selL=-1;

 const scale=()=>Math.min(3,Math.ceil(Haven.grade()/4));
 const has=(h,f)=>f.every((n,i)=>h.store[i]>=n);
 const add=(h,v)=>v.forEach((n,i)=>{if(n)h.store[i]=Math.min(999999,h.store[i]+n)});
 const epOf=h=>h.ep??={cd:Array(11).fill(0),b:[0,0,0]};
 const hpFee=()=>Math.max(6,Math.round(s.max*.1));
 const ACTS=[
  {p:4,cd:3,name:'Huyết canh',fee:[0,2,0,0],ok:h=>!h.hurt&&s.hp>hpFee(),
   desc:()=>'Tốn 2 gạo linh & '+hpFee()+' sinh lực (đặt lại nhịp vụ) → Thu phụ theo giống đang trồng',
   run:h=>{const c=hpFee(),g=CROPS[h.crop].map(n=>n*scale());s.hp-=c;h.ticks[0]=0;add(h,g);return '−'+c+' sinh lực · +'+Haven.describe(g)}},
  {p:4,cd:4,name:'Ủ phân thú',fee:[2,0,0,1],ok:()=>true,
   desc:()=>'Tốn 2 vật tư & 1 linh tủy (từ Linh thú, đặt lại lứa thú) → Phì nhiêu +3 năm, thêm gạo và dược liệu mỗi năm',
   run:(h,_,ep)=>{h.ticks[1]=0;ep.b[0]=Math.min(5,ep.b[0]+3);return 'Phì nhiêu '+ep.b[0]+' năm trong giới'}},
  {p:5,cd:4,name:'Tắm dược',fee:[3,0,3,0],ok:()=>true,
   desc:()=>'Tốn 3 vật tư & 3 dược liệu → +'+(1+scale())+' linh tủy · Hưng thịnh +3 năm (1 gạo/năm → +1 vật tư, +1 linh tủy)',
   run:(h,_,ep)=>{const m=1+scale();add(h,[0,0,0,m]);ep.b[1]=Math.min(5,ep.b[1]+3);return 'Linh tủy +'+m+' · Hưng thịnh '+ep.b[1]+' năm'}},
  {p:5,cd:4,name:'Tuần sơn',fee:[0,4,0,1],ok:()=>true,
   desc:()=>'Tốn 4 gạo linh & 1 linh tủy (đặt lại lứa thú) → +1 hộ trận (hoặc +'+(6*scale())+' vật tư), −1 năm suy giảm'+(s.level>=3?', +2 nguyện lực':''),
   run:(h,w)=>{h.ticks[1]=0;const up=h.ward<3;if(up)h.ward++;else add(h,[6*scale(),0,0,0]);if(h.hurt)h.hurt--;if(w)w.faith=Math.min(30,w.faith+2);return (up?'Hộ trận +1':'Vật tư +'+(6*scale()))+(w?' · Nguyện lực +2':'')}},
  {p:6,cd:3,name:'Lò tinh luyện',fee:[4,3,2,0],ok:()=>s.hp>hpFee(),
   desc:()=>'Tốn 4 vật tư, 3 gạo, 2 dược liệu & '+hpFee()+' sinh lực → +'+(2+scale())+' linh tủy · +1 linh đan',
   run:h=>{const c=hpFee(),m=2+scale();s.hp-=c;s.pill++;add(h,[0,0,0,m]);return '−'+c+' sinh lực · Linh tủy +'+m+' · Linh đan +1'}},
  {p:6,cd:4,name:'Khắc linh văn',fee:[0,0,0,2],ok:()=>s.pill>=1,
   desc:()=>'Tốn 2 linh tủy & 1 linh đan → −2 năm suy giảm, +'+(6*scale())+' vật tư · Công cụ +3 năm, mỗi năm thêm 1 vật tư và 1 gạo',
   run:(h,_,ep)=>{s.pill--;h.hurt=Math.max(0,h.hurt-2);const v=6*scale();add(h,[v,0,0,0]);ep.b[2]=Math.min(5,ep.b[2]+3);return 'Vật tư +'+v+' · Công cụ '+ep.b[2]+' năm'}},
  {p:0,cd:4,name:'Cầu mùa',fee:[0,3,0,0],ok:(_,w)=>!!w&&w.faith>=6,
   desc:()=>'Tốn 6 nguyện lực & 3 gạo linh → Phì nhiêu +3 năm, −1 năm suy giảm, +3 dược liệu, +1 linh tủy',
   run:(h,w,ep)=>{w.faith-=6;ep.b[0]=Math.min(5,ep.b[0]+3);if(h.hurt)h.hurt--;add(h,[0,0,3,1]);return 'Dược liệu +3 · Linh tủy +1 · Phì nhiêu '+ep.b[0]+' năm'}},
  {p:0,cd:3,name:'Gọi thợ',fee:[0,3,0,0],ok:(_,w)=>!!w&&w.faith>=3&&w.homes.some(Boolean),
   desc:()=>'Cần ≥1 thôn làm việc · Tốn 3 nguyện lực, 3 gạo → +'+(6*scale())+' vật tư (+2 nếu đốn gỗ)'+(s.haven?.world?.trip?.left>1?', buôn −1 năm':''),
   run:(h,w)=>{w.faith-=3;const v=6*scale()+(w.homes.includes(1)?2:0);add(h,[v,0,0,0]);const f=w.trip?.left>1;if(f)w.trip.left--;return 'Vật tư +'+v+(f?' · Thương lộ −1 năm':'')}},
  {p:1,cd:3,name:'Hộ tống',fee:[0,0,2,0],ok:(h,w)=>!!w?.trip&&h.ward>=1,
   desc:()=>'Cần đang đi buôn · Tốn 1 hộ trận & 2 dược liệu → Buôn −1 năm (nếu >1), +18 linh thạch, '+(s.level===6?'+2 tinh sa':'+2 linh tủy'),
   run:(h,w)=>{h.ward--;const f=w.trip.left>1;if(f)w.trip.left--;s.coin+=18;const d=s.level===6?Math.min(30-w.dust,2):0;if(d)w.dust+=d;else add(h,[0,0,0,2]);return '+18 linh thạch · '+(d?'Tinh sa +'+d:'Linh tủy +2')+(f?' · −1 năm':'')}},
  {p:1,cd:4,name:'Thu mua',fee:[0,0,0,0],ok:(_,w)=>!!w&&s.coin>=24&&w.faith>=2,
   desc:()=>'Tốn 24 linh thạch & 2 nguyện lực → +6 vật tư, +5 gạo linh, +3 dược liệu',
   run:(h,w)=>{s.coin-=24;w.faith-=2;add(h,[6,5,3,0]);return '+6 vật tư · +5 gạo linh · +3 dược liệu'}}
 ];

 const FUSE=[
  ['Phá Tuế Ấn','Rút 1 năm buôn (nếu >1), +8 vật tư, +6 gạo linh, giảm 1 năm hồi chiêu mục Phúc địa',
   (h,w,ep)=>{if(w.trip?.left>1)w.trip.left--;add(h,[8,6,0,0]);for(let k=0;k<10;k++)if(ep.cd[k])ep.cd[k]--}],
  ['Sát Tâm Kiếm','+110 tu vi, +1 linh đan',()=>{s.xp+=110;s.pill++}],
  ['Phá Kiếp Lôi','Xóa sạch suy giảm sản lượng, +1 hộ trận (tối đa 3), +6 linh tủy',
   h=>{h.hurt=0;if(h.ward<3)h.ward++;add(h,[0,0,0,6])}],
  ['Trường Xuân Độ','Hồi nửa sinh lực đã mất (≥25), Phì nhiêu +2 năm, +6 dược liệu',
   (h,_,ep)=>{s.hp+=Math.min(s.max-s.hp,Math.max(25,Math.ceil((s.max-s.hp)/2)));ep.b[0]=Math.min(5,ep.b[0]+2);add(h,[0,0,6,0])}],
  ['Tĩnh Tâm Đan','+2 linh đan, +50 tu vi, hồi 20 sinh lực',
   ()=>{s.pill+=2;s.xp+=50;s.hp=Math.min(s.max,s.hp+20)}],
  ['Linh Tế Vệ','+2 hộ trận (tối đa 3), −2 năm suy giảm, hồi 30 sinh lực',
   h=>{h.ward=Math.min(3,h.ward+2);h.hurt=Math.max(0,h.hurt-2);s.hp=Math.min(s.max,s.hp+30)}],
  ['Đoạt Thiên Cơ','Kéo dài 1 năm pháp tắc (<5) & Tam tài (<10), +3 linh tủy, +15 linh thạch',
   (h,w)=>{for(const a of [w.law,w.secondLaw])if(a&&a.left<5){a.left++;break}if(w.aligned>0&&w.aligned<10)w.aligned++;s.coin+=15;add(h,[0,0,0,3])}],
  ['Tinh Diễn Đạo','+75 tu vi, +36 linh thạch, rút 1 năm buôn (nếu >1)',
   (_,w)=>{s.xp+=75;s.coin+=36;if(w.trip?.left>1)w.trip.left--}],
  ['Bát Quái Tụ','+1 hộ trận (tối đa 3), Công cụ +2 năm, +4 vật tư, +4 dược liệu, +3 linh tủy',
   (h,_,ep)=>{if(h.ward<3)h.ward++;ep.b[2]=Math.min(5,ep.b[2]+2);add(h,[4,0,4,3])}]
 ];

 function valid(r){
  const ep=r.haven?.ep;
  if(ep===undefined)return true;
  return !!ep&&Array.isArray(ep.cd)&&ep.cd.length===11&&ep.cd.every(v=>sane(v,11))&&
   Array.isArray(ep.b)&&ep.b.length===3&&ep.b.every(v=>sane(v,6))
 }

 // Mỗi năm tròn trong giới tính một lượt sản xuất và hồi chiêu.
 function tick(h){
  const ep=h?.ep;if(!ep)return;
  const k=scale(),w=h.world;
  if(ep.b[0]&&!h.hurt)add(h,[0,k,k,0]);
  if(ep.b[1]){
   if(h.store[1]>=1){h.store[1]--;add(h,[1,0,0,1])}
   else ep.b[1]=1
  }
  if(ep.b[2]){
   add(h,[1,1,0,0]);
   if(w?.homes?.some(Boolean))w.faith=Math.min(30,w.faith+1)
  }
  ep.b=ep.b.map(v=>v>0?v-1:0);
  ep.cd=ep.cd.map(v=>v>0?v-1:0)
 }

 function renderFusion(w,ep){
  if(s.level<5||!w)return '';
  if(owner!==s.haven){owner=s.haven;selS=-1;selL=-1}
  const si=sane(selS,3)?selS:w.primary>=0?w.primary:0;
  const learned=LawInsight.learned().map(a=>a.id).filter(i=>i<LAWS.length);
  const active=[...RealmLaws.running(w).map(a=>a.id),...learned];
  const available=[...new Set([...active,0,1,2])];
  const picks=available.slice(0,3);
  if(available.includes(selL)&&!picks.includes(selL))picks[2]=selL;
  if(active.every(i=>i<3))picks.sort((a,b)=>a-b);
  const li=picks.includes(selL)?selL:active[0]??0;
  const chosen=picks.indexOf(li);
  const cd=ep?.cd?.[10]||0,sOk=InnerWorld.star(si),lOk=InnerWorld.law(li);
  const can=s.level===6&&sOk&&lOk&&w.dust>=2&&w.faith>=4&&!cd;
  const [title,eff]=FUSE[seal(si,li)];
  const hint=cd?'Hồi sau '+cd+' năm trong giới':s.level<6?'Mở ở Tinh vân':!sOk?'Cần sao này đang chiếu':!lOk?'Cần pháp tắc đang vận':w.dust<2||w.faith<4?'Thiếu tinh sa hoặc nguyện lực':'Tiêu 2 tinh sa · 4 nguyện lực';
  const ys=[16,48,80];
  const lines=ys.map((y,i)=>`<path d="M4 ${y}Q22 ${y} 32 48" stroke="${i===si?(sOk?'#ffdc86':'#98daba'):'#6a7485'}" stroke-width="${i===si?2:1}" stroke-dasharray="${i===si?'':'2 2'}" opacity="${i===si?1:.35}"/><path d="M60 ${y}Q42 ${y} 32 48" stroke="${i===chosen?(lOk?'#7ee0b6':'#bac4d0'):'#6a7485'}" stroke-width="${i===chosen?2:1}" stroke-dasharray="${i===chosen?'':'2 2'}" opacity="${i===chosen?1:.35}"/>`).join('');
  const svg=`<svg class="threads09" preserveAspectRatio="none" viewBox="0 0 64 96" width="64" height="96" fill="none" aria-hidden="true">${lines}<circle cx="32" cy="48" r="11" fill="${can?'#28243d':'#1b1d28'}" stroke="${can?'#ffdc86':'#6a7485'}" stroke-width="1.5"/><path d="M32 39L35 45 41 48 35 51 32 57 29 51 23 48 29 45Z" fill="${can?'#ffdc86':'#8992a3'}"/></svg>`;
  const sBtns=STARS.map((n,i)=>`<button data-do="hvStarPick:${i}" aria-pressed="${i===si}" style="width:100%;padding:5px 7px;text-align:left;display:grid;gap:1px"><b>${n}</b><small>${InnerWorld.star(i)?'Đang chiếu':w.stars.includes(i)?'Đã thắp':s.level===6?'Chưa thắp':'Tinh vân'}</small></button>`).join('');
  const lBtns=picks.map(i=>`<button data-do="hvLawPick:${i}" aria-pressed="${i===li}" style="width:100%;padding:5px 7px;text-align:right;display:grid;gap:1px"><b>${LAWS[i]}</b><small>${InnerWorld.law(i)?'Đang vận':'Chưa vận'}</small></button>`).join('');
  const others=active.filter(i=>!picks.includes(i));
  const more=others.length?'<details><summary>Chọn pháp tắc khác · '+others.length+'</summary><div class="hvOptions">'+others.map(i=>btn('hvLawPick:'+i,LAWS[i])).join('')+'</div></details>':'';
  return `<div class="path09 fusion09"><b>Hợp ấn Tinh tú · Pháp tắc</b><small>2 tinh sa và 4 nguyện lực · Dùng lại sau 4 năm trong giới. Tu vi không vượt ngưỡng đột phá.</small><div class="weave09"><div style="display:grid;gap:4px">${sBtns}</div>${svg}<div style="display:grid;gap:4px">${lBtns}</div></div>${more}<div class="hvOptions"><button data-do="hvWeave:${key(si,li)}" ${can?'':'disabled'}><b>${title} · ${STARS[si]} × ${LAWS[li]}</b><small>${eff} · ${hint}</small></button></div></div>`
 }

 function render(p){
  if(!sane(p,7))return '';
  const h=Haven.init(),w=h.world,ep=h.ep;
  if(p===2||p===3)return renderFusion(w,ep);
  if(p<2&&s.level<p+3)return '';
  const active=(ep?.b||[]).map((n,i)=>n?BUFFS[i]+' '+n+' năm':'').filter(Boolean).join(' · ');
  const cards=ACTS.map((a,i)=>{
   if(a.p!==p)return '';
   const cd=ep?.cd?.[i]||0,off=cd>0||!has(h,a.fee)||!a.ok(h,w);
   return `<button data-do="hvLabor:${i}" ${off?'disabled':''}><b>${a.name}${cd?' · Chờ '+cd+' năm':''}</b><small>${a.desc()} · Nghỉ ${a.cd} năm trong giới</small></button>`
  }).join('');
  return `<div class="hvProject"><b>Việc trong giới${active?' · '+active:''}</b><div class="hvOptions">${cards}</div></div>`
 }

 function act(id,i,page,h){
   const w=h.world;
   if(page===2||page===3){
     if(id==='hvStarPick'&&sane(i,3)){selS=i;return true}
     if(id==='hvLawPick'&&sane(i,LAWS.length)){selL=i;return true}
     const si=i<9?Math.floor(i/3):i%3,li=i<9?i%3:Math.floor(i/3);
     if(id!=='hvWeave'||s.level!==6||!sane(i,3*LAWS.length)||!InnerWorld.star(si)||!InnerWorld.law(li)||w.dust<2||w.faith<4||h.ep?.cd[10])return false;
     const ep=epOf(h);
     w.dust-=2;w.faith-=4;ep.cd[10]=4;
     const [title,eff,fn]=FUSE[seal(si,li)];
     fn(h,w,ep);capXP();log(title,STARS[si]+' × '+LAWS[li]+' · '+eff);notify(title+' · '+eff);return true
   }
   const a=ACTS[i];
   if(id!=='hvLabor'||!a||a.p!==page||h.ep?.cd[i]||!has(h,a.fee)||!a.ok(h,w))return false;
   const ep=epOf(h);
   Haven.consume(a.fee);ep.cd[i]=a.cd;
   const res=a.run(h,w,ep);log(a.name,res);notify(a.name+' · '+res);return true
 }
 return {render,act,tick,valid}
})();

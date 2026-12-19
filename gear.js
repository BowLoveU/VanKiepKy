'use strict';
const Gear=(()=>{
 const stats=['Nhục thân','Thân pháp','Căn cơ','Ngộ tính','Khí vận','Thần thức'];
 const races=['Nhân','Quỷ','Yêu','Tiên'];
 const slotsList=['Vũ khí','Giáp','Phụ kiện 1','Phụ kiện 2','Cổ vật','Linh thú','Vòng hào quang','Pháp bảo','Pháp khí'];
 const category=[0,1,2,2,3,4,5,6,7];
 const tier=['Linh phẩm','Huyền phẩm','Địa phẩm','Thiên phẩm','Thần phẩm'];
 const arts=[
    ['Đồng tâm','Hồi 20% sinh lực tối đa và nhận 2 khí.'],
    ['Đoạt hồn','Gây thêm 100% công và hồi một nửa lượng sát thương cộng thêm.'],
    ['Cuồng vũ','Gây thêm 150% công.'],
    ['Thanh giới','Chặn đòn kế tiếp của địch và nhận 1 khí.'],
    ['Đảo thời','Gây thêm 100% công, chặn đòn kế tiếp của địch và hồi 15% sinh lực tối đa.']
 ];
 // Stable numeric IDs are part of the save format. Append to the catalogue only.
 const items=[
 // Name, type, rarity, six attribute bonuses, governing stat, effect (0 power, 1 guard, 2 recovery)
 ['Trúc Thanh',0,0,[0,1,0,0,0,0],1,0],
 ['Phiến Bạch Lộ',0,1,[0,0,0,2,0,1],3,0],
 ['Kiếm Phù Vân',0,1,[1,2,0,0,0,0],1,0],
 ['Cầm Gọi Sương',0,2,[0,0,0,1,1,3],5,0],
 ['Thiên Lôi Ấn',0,2,[3,0,2,0,0,0],0,0],
 ['Huyền Nguyệt',0,3,[0,4,0,0,2,1],1,0],
 ['Áo Vải',1,0,[1,0,0,0,0,0],0,1],
 ['Áo Tằm Băng',1,1,[1,0,2,0,0,0],2,1],
 ['Y Phù Dung',1,1,[0,1,0,0,2,0],4,1],
 ['Giáp Huyền Quy',1,2,[3,0,2,0,0,0],0,1],
 ['Vân Sa',1,2,[0,3,0,2,0,0],1,1],
 ['Long Lân',1,3,[3,0,3,0,0,1],2,1],
 ['Kết Bình An',2,0,[0,0,0,0,1,0],4,2],
 ['Nhẫn Lưu Ly',2,1,[0,0,0,2,0,1],3,0],
 ['Bội Ngọc Trúc',2,1,[0,0,2,0,1,0],2,1],
 ['Dây Tơ Hồng',2,1,[0,0,0,0,2,1],4,2],
 ['Chuông Ngân',2,1,[0,1,0,0,0,2],5,0],
 ['Thạch Tủy',2,2,[3,0,1,0,0,0],0,1],
 ['Sa Hoàng Giới',2,2,[0,0,0,0,3,1],4,0],
 ['Vòng Nguyệt',2,2,[0,0,1,1,0,2],5,2],
 ['Hổ Phách',2,3,[3,2,0,0,1,0],0,0],
 ['Hải Tâm Châu',2,3,[0,0,2,1,0,3],2,2],
 ['Kính Soi Tâm',3,1,[0,0,0,1,0,2],5,1],
 ['Lư Trầm',3,1,[0,0,1,2,0,0],3,2],
 ['Cờ Trấn Hải',3,2,[0,0,3,0,0,2],2,1],
 ['Đèn Mộng',3,2,[0,0,0,2,2,1],4,2],
 ['Tinh Bàn',3,3,[0,2,0,3,0,2],3,0],
 ['Hồ Lô Càn Khôn',3,3,[1,0,2,0,1,3],5,0],
 ['Bạch Lộc',4,1,[0,0,1,0,2,0],4,2],
 ['Hỏa Hồ',4,1,[0,2,0,0,0,1],1,0],
 ['Linh Hạc',4,2,[0,1,0,3,1,0],3,2],
 ['Nguyệt Lang',4,2,[2,2,0,0,0,1],0,0],
 ['Giao Long',4,3,[2,0,2,0,0,3],5,0],
 ['Thần Quy',4,3,[3,0,4,0,0,0],2,1],
 ['Nhân · Vạn Gia',5,4,[5,0,6,0,5,0],2,1],
 ['Quỷ · U Minh',5,4,[4,4,0,0,0,8],5,0],
 ['Yêu · Xích Vũ',5,4,[8,6,0,0,2,0],0,0],
 ['Tiên · Cửu Thiên',5,4,[0,0,5,6,0,5],3,2],
 ['Hỏa Kiếm',0,1,[2,2,0,0,0,1],1,0],
 ['Hàn Sương Thương',0,1,[2,0,2,0,0,1],2,0],
 ['Song Đao Truy Phong',0,2,[0,5,0,0,1,1],1,0],
 ['Tử Lôi Chùy',0,2,[4,0,1,0,0,2],0,0],
 ['Thực Nhật Đao',0,3,[3,3,0,0,0,4],5,0],
 ['Thái Dương Kiếm',0,3,[0,4,0,3,3,0],3,0],
 ['Xích Vũ Y',1,0,[0,1,1,0,0,0],1,1],
 ['Thiết Giáp',1,1,[3,0,1,0,0,0],0,1],
 ['Thanh Loan Y',1,2,[0,3,1,0,2,0],1,1],
 ['Cửu Tiêu Giáp',1,3,[3,0,5,0,0,2],2,1],
 ['Đồng Tiền Chiêu Tài',2,0,[0,0,0,0,2,0],4,2],
 ['Tinh Nguyệt Quan',2,2,[0,0,0,2,0,4],5,0],
 ['Trâm Mộng Điệp',2,3,[0,0,0,3,3,3],4,2],
 ['Phượng Hoàng',4,3,[1,2,0,4,0,3],3,2],
 ['Kim Hổ',4,2,[3,2,1,0,0,0],0,0],
 ['Trấn Thủy Tháp',6,2,[2,0,4,0,0,1],2,1,1],
 ['Kim Liên',6,3,[0,0,3,3,0,4],3,2,2],
 ['Xích Hỏa Phù',6,0,[0,0,0,1,0,2],5,0,0],
 ['Tịnh Thủy Bình',6,1,[0,1,2,0,1,0],2,1,1],
 ['Bích Trúc Tiêu',6,1,[0,1,0,2,1,0],3,2,2],
 ['Phong Hỏa Luân',7,1,[1,3,0,0,0,1],1,0,0],
 ['Hàn Băng Đỉnh',7,0,[1,0,2,0,0,0],0,1,1],
 ['Trượng Trường Sinh',7,2,[0,0,3,3,1,0],2,2,2],
 ['Liệt Nhật Châu',7,3,[3,0,0,2,0,5],5,0,0],
 ['Kim Long Trượng',7,3,[4,0,2,3,0,1],0,0,2],
 ['Người xuyên không',5,4,[2,2,2,5,4,5],5,0]

 ];
 // The original 64 IDs are fixed in the save format and icon sheets.
 const jewels=[
   ['Bội Sương Mai',2,0,[0,1,0,0,2,0],4,2],
   ['Nhẫn Lưu Vân',2,1,[0,2,0,0,3,1],4,2],
   ['Trâm Tinh Hà',2,2,[0,0,3,2,4,1],4,1],
   ['Ấn Nhật Nguyệt',2,3,[2,2,0,3,6,3],4,0]
 ].map(item=>items.push(item)-1);
 const validId=i=>Number.isInteger(i)&&i>=0&&i<items.length;
 function valid(r){
   const p=r.pack;
   if(p===undefined)return true;
   return !!p&&Array.isArray(p.bag)&&p.bag.length<=items.length&&p.bag.every(validId)&&new Set(p.bag).size===p.bag.length&&
    Array.isArray(p.worn)&&(p.worn.length===7||p.worn.length===9&&!(p.worn[7]>=0&&p.worn[8]>=0))&&p.worn.every((id,i)=>id===-1||p.bag.includes(id)&&items[id][1]===category[i]&&p.worn.indexOf(id)===i);
 }
 function init(){
   if(!s)return;
   s.pack??={bag:[0,6,12],worn:[0,6,12,-1,-1,-1,-1]};
   // Preserve the classic deer boon when importing a previous life.
   const p=s.pack;
   if(p.worn.length===7)p.worn.push(-1,-1);
   if(s.pet&&!p.bag.includes(28)&&!p.reserve?.includes(28)){if(s.storage&&Stock.full()){Stock.storeRare(28);return p}p.bag.push(28);if(p.worn[5]===-1)p.worn[5]=28}
   return p;
 }
 function loot(race=-1){
   const p=init();if(!p)return '';
   const halo=Number.isInteger(race)&&race>=0&&race<4;
   if(halo){
     const id=34+race;
     if(!p.bag.includes(id)&&!p.reserve.includes(id))return Stock.storeRare(id);
     const cash=income(80);s.coin+=cash;
     return 'Hào quang trùng cộng hưởng · +'+cash+' linh thạch'
   }
   const pool=items.map((_,i)=>i).filter(i=>items[i][1]!==5&&!jewels.includes(i)&&!p.bag.includes(i));
   const id=pool[Math.floor(Math.random()*pool.length)];
   if(id===undefined){
     const cash=income(24);s.coin+=cash;
     return 'Bảo vật trùng trong túi · +'+cash+' linh thạch';
   }
   if(Stock.full()){
     s.coin+=income(40);return 'Túi đã đầy · Đổi '+items[id][0]+' lấy 32 linh thạch'
   }
   p.bag.push(id);
   return 'Nhận '+items[id][0]+' · Mở Nhân vật → '+slotsList[category.indexOf(items[id][1])]+' để trang bị';
 }
 const ringId=id=>id===63?4:id-34;
 const compatible=id=>id===4?s.origin===48:id===s.race;
 function aura(){const p=init();return p&&p.worn[6]>=0?ringId(p.worn[6]):-1}
 function mods(worn=init()?.worn||[]){
   const total=[0,0,0,0,0,0];
   for(const i of worn)if(i>=0)items[i][3].forEach((x,k)=>total[k]+=x);
   return total;
 }
 const effects=['công','thủ','hồi máu/lượt địch'];
 // Weapons read both attributes after the projected gear change.
 const weapons={
  0:[2,'Trúc chấn',25,'Làm choáng, chặn đòn kế tiếp của địch','stun'],
  1:[5,'Sương độc',20,'Gây độc 7 máu trong 3 lượt của ngươi, tính cả lượt kích hoạt','poison'],
  2:[0,'Phân vân',30,'Gây thêm 12 sát thương','cut'],
  3:[3,'Thanh âm',35,'Hồi 14 sinh lực','heal'],
  4:[5,'Chấn lôi',30,'Làm choáng, chặn đòn kế tiếp của địch','stun'],
  5:[4,'Nguyệt thực',40,'Hút 25% sát thương thành sinh lực','drain'],
  38:[2,'Liệt diễm',35,'Gây thêm 16 sát thương hỏa','fire'],
  39:[1,'Đông kết',28,'Đóng băng, chặn đòn kế tiếp của địch','stun'],
  40:[3,'Truy ảnh',35,'Tăng 40% sát thương đòn đánh','wind'],
  41:[2,'Lôi đình',40,'Gây thêm 22 sát thương','bolt'],
  42:[1,'Thôn nguyệt',45,'Hút 25% sát thương thành sinh lực','drain'],
  43:[2,'Nhật quang',40,'Tăng 40% sát thương đòn đánh','wind']
 };
 function weaponRound(b,action,m,hit,factor){
   const skill=weapons[init().worn[0]];
   if(skill&&action!==3&&hit>0&&Math.random()*100<skill[2]){
     const type=skill[4];m.notes.push(skill[1]);
     if(type==='stun'){factor=0;m.blocker=skill[1]}
     if(type==='poison')b.poison=3;
     if(type==='cut')hit+=12;
     if(type==='fire')hit+=16;
     if(type==='bolt')hit+=22;
     if(type==='wind')hit=Math.floor(hit*1.4);
     if(type==='heal')apply({hp:14});
     if(type==='drain')m.drain=(m.drain||0)+.25
   }
   if(b.poison>0){b.poison--;hit+=7;m.notes.push('Độc +7')}
   return [hit,factor]
 }
 function calc(it,v){
   if(it[1]===0){
     const second=weapons[items.indexOf(it)][0];
     return [2,5,9,14][it[2]]+Math.floor((2*v[it[4]]+v[second])/6)
   }
   return Math.max(1,Math.floor((Math.min(65,v[it[4]])+[3,6,10,15,21][it[2]])/[5,8,13][it[5]]))
 }
 function ability(id){
   const w=weapons[id],it=items[id];if(!it)return null;
   if(w)return [w[1],w[2]+'% khi tấn công · '+w[3]];
   if(it[1]===5){const a=ringId(id);return [arts[a][0],compatible(a)?'Mỗi 3 lượt của ngươi · '+arts[a][1]:'Chỉ hưởng chỉ số · '+(a===4?'Cần Người xuyên không':'Cần tộc '+races[a])]}
   if(it[1]>=6)return [it[0],elements[it[6]]+' · Khắc '+elements[(it[6]+2)%3]+' · Lượt 1, 4, 7… '+['gây thêm '+[12,21,34,52][it[2]]+' sát thương','giảm 60% sát thương phải chịu','hồi '+[12,21,34,52][it[2]]+' máu'][it[6]]];
   if(id===28)return ['Lộc tức','Hồi thêm '+(s.bond?10:5)+' máu sau mỗi lượt địch'];
   return null
 }

 function bonus(worn=init().worn,v=Stats.values()){
   const sum=[0,0,0];
   for(const i of worn)if(i>=0){const it=items[i];sum[it[5]]+=calc(it,v)}
   if(worn[5]===28)sum[2]+=s.bond?10:5;
   return {attack:sum[0],defense:sum[1],heal:sum[2]}
 }
 const pathsSVG=[
  'M8 33l7-7m-5 2 6 6m-4-11 9 9m-5-5L30 7l7-3-2 8-16 17m-1-2L34 8M6 34l4 4-3 3-4-4z',
  'M16 6L5 11l-3 9 8 3 2-4v17l10 4 10-4V19l2 4 8-3-3-9-11-5-6 7z M16 6l13 17m-1-17L15 23m-3 2 10 3 10-3m-20 6 10 3 10-3M22 34v6',
  'M13 10L22 3l9 7-9 9zM13 10h18M19 5l3 5 3-5M13 11a15 15 0 1 0 18 0M16 15a11 11 0 1 0 12 0M33 28l2-1',
  'M22 2l3 6a12 12 0 1 1-6 0zM22 10l7 9-7 7-7-7zM18 10l8 16M17 32l10 0m-8-1-3 9m9-9 3 9m-6-9v11',
  'M22 14C11 5 3 5 3 5l6 16-3 7 16 12 16-12-3-7 6-16s-8 0-19 9zM7 10l9 8-7 3m28-11-9 8 7 3M14 25l4 2m12-2-4 2m-6 4h4l-2 3zM22 16v6',
  'M22 1l4 7 7-2-1 7 9 2-5 7 5 7-8 1 1 8-8-2-4 7-4-7-8 2 1-8-8-1 5-7-5-7 9-2-1-7 7 2zM22 10a12 12 0 1 0 .01 0M22 15l2 5 5 2-5 2-2 5-2-5-5-2 5-2z'
 ];
 const gem=(t,id)=>jewels.includes(id)?VanBao.jewel(items[id][2]):validId(id)?`<span class="itemArt atlas${Math.floor(id/16)}" style="background-position:${id%4*100/3}% ${Math.floor(id%16/4)*100/3}%" aria-hidden="true"></span>`:`<svg class="gearGem" viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${pathsSVG[t]||[pathsSVG[3],pathsSVG[0]][t-6]}"/></svg>`;
 const desc=it=>(it===items[28]?'Hồi thêm '+(s.bond?10:5)+' máu/lượt địch · ':'')+it[3].map((v,k)=>v?stats[k]+' +'+v:'').filter(Boolean).join(' · ');
 const haloLine=id=>id<0?'Tìm cơ duyên khi du ngoạn':(compatible(id)?'Đã khai mở · ':'Chỉ hưởng chỉ số · ')+arts[id][0]+(compatible(id)?'':id===4?' cần Người xuyên không':' cần tộc '+races[id]);
 function slots(){
   const p=init(),race=s.race??0;
   const square=j=>{
     const it=items[p.worn[j]],name=slotsList[j];
     const tip=name+' · '+(it?it[0]+' · '+tier[it[2]]+' · '+desc(it)+' · +'+calc(it,Stats.values())+' '+effects[it[5]]:'Ô trống')+(j===6?' · '+haloLine(aura()):'');
     return `<div class="socket s${j}">${btn('gearSlot:'+j,gem(category[j],p.worn[j])+'<i>'+(it?'✓':'+')+'</i>','','gearCell quality'+(it?it[2]:'Empty'),false,tip)}<span>${j===6?Glossary.mark('halo',name):j>=7?Glossary.mark('bond',name):name}</span></div>`
   };
   return `<section class="gearDeck">
     <div class="gearCaption"><h3>Trang bị</h3><span>${p.bag.length}/${items.length}</span>${btn('forge:0','Xưởng chế tác','store')}</div>
     <div class="paperDoll">${Avatar24.draw(p.worn,race,items)}
       ${[0,1,2,3,4,5,7,8].map(square).join('')}</div>
     <div class="haloRow"><small>${aura()<0?'Tìm hào quang khi du ngoạn':haloLine(aura())}</small>${square(6)}<small>${Glossary.mark('bond','Bản mệnh')}<br><b>${items[bound()]?.[0]||'Chưa kết khế'}</b></small></div>
   </section>`
 }
 const roles=['Tăng công khi giao đấu','Giành lượt đầu và né đòn','Tích lũy tu vi qua năm','Tăng tu vi khi bế quan','Tìm cơ duyên khi du ngoạn','Tăng thọ khi đột phá'];
 function biography(){
   const keys=['atk','good','coin','pill',...(s.campaign?['herb','ore']:['shard','mien','kha'])];
   const stash=keys.map(k=>[labels[k],s[k]]);
   if(wMode())stash.push(['Danh vọng',s.w.renown],['Bùa hộ mệnh',s.w.plus+'/3'],['Pháp khí Tứ Châu',s.w.gear<0?'Chưa có':relics[s.w.gear][0]]);
   if(seaMode())stash.push(['Hải ấn',seals()+'/4']);
   if(!wMode()&&s.order20?.rank)stash.push(['Tông môn',Orders.ownerName()],['Công trạng',s.order20.total],['Cống hiến',s.order20.credit]);
   const home=Free.active()?'Địa chí · '+Free.count()+'/16':wMode()?Guild.summary().split(' • ')[0]+' · '+s.w.guild.merit+' công trạng':seaMode()?isles[s.land][1]+' · Tình nghĩa '+s.sea.friends[s.land]:s.order20?.rank?Orders.ownerName():sects[s.sect];
   const books=[s.dao.main,s.dao.second].filter(i=>i>=0);
   return `<section class="bio17">
    <div class="bioHead17"><div><small>${Road.at()}　·　${s.age} / ${Stats.life()} tuổi</small>
    <h3>${origins[s.origin][0]} · ${Glossary.mark('realm',Stage27.title())}</h3>
    <div>${s.gender?esc(s.gender)+' · ':''}Tộc ${races[s.race??0]} · ${paths[s.path][0]} · ${roots[s.root][0]} linh căn</div></div>
    <div class="bioBooks17">${books.map(i=>Stock.bookArt(i)).join('')}<div><small>Công pháp</small><b>${books.map(i=>Dao.names[i]).join(' · ')||'Chưa học'}</b></div></div></div>
    ${attributeChart(Stats.values(),mods())}<div class="gearSection"><h3>Hành trang</h3><small>${esc(home)}</small></div>
    <div class="gearStash">${stash.map(([k,v])=>`<div><span>${Glossary.resource(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
    <div class="gearSection"><h3>Thiên phú</h3></div>
    <div class="talentsList">${s.talents.map(i=>'<div><b>'+talents[i][0]+'</b><small>'+talentText(i,talents[i][2],s)+'</small></div>').join('')}</div>
    <p class="dedication">${origins[s.origin][1]} · ${origins[s.origin][2]}</p>
    <h3>Giao đấu tại ${Road.at()}</h3><p class="enemyLine">${forecast({})}</p>
   </section>`
 }
 // Both silhouettes share an axis scale, rounded up to the next multiple of five.
 function attributeChart(v,m,details=true){
   const limit=Math.max(15,Math.ceil(Math.max(...v)/5)*5);
   const xy=(i,r)=>[150+Math.sin(Math.PI*i/3)*r,110-Math.cos(Math.PI*i/3)*r].map(x=>x.toFixed(2));
   const poly=values=>values.map((n,i)=>xy(i,78*n/limit).join(',')).join(' ');
   return `<div class="compass19 ${details?"full24":"brief24"}">${details?`<div class="radar19">
    <svg viewBox="0 0 300 220" role="group" aria-label="Chỉ số trước và sau khi mặc trang bị. Mỗi trục tối đa ${limit} điểm trên biểu đồ.">
    <g stroke="#c8b898" fill="none">${[1,2,3,4].map(n=>'<polygon points="'+poly(stats.map(()=>n*limit/4))+'"/>').join('')}
    ${stats.map((_,i)=>'<path d="M150,110L'+xy(i,78).join(',')+'"/>').join('')}</g>
    <polygon points="${poly(v)}" fill="#21846b40" stroke="#14664f" stroke-width="2.3" stroke-linejoin="round"/>
    <polygon points="${poly(v.map((x,i)=>x-m[i]))}" fill="#edb85b29" stroke="#af692e" stroke-width="1.7" stroke-dasharray="4 3"/>
    ${v.map((x,i)=>{const [a,b]=xy(i,78*x/limit),[c,d]=xy(i,96);return `<circle cx="${a}" cy="${b}" r="4" stroke="#fff8df" stroke-width="1.5" fill="#12634e"/><text ${Glossary.attrs('stat'+i)} x="${c}" y="${d}" dy=".34em" text-anchor="${i%3===0?'middle':i>3?'end':'start'}">${stats[i]}</text>`}).join('')}
    </svg>
    <div><span>Cơ bản</span><span>Đã trang bị</span></div></div>`:""}
    <div class="values19">${stats.map((name,i)=>`<div ${Glossary.attrs('stat'+i)}><div><b>${name}</b><strong>${v[i]}</strong></div><small>${roles[i]}</small><span>${v[i]-m[i]-Orders.boost(i)} cơ bản${Orders.boost(i)?' +'+Orders.boost(i)+' môn phái':''}${m[i]?' <em>+'+m[i]+' trang bị</em>':''}</span></div>`).join('')}</div></div>`
 }
 function panel(){
   const v=Stats.values(),m=mods(),b=bonus(),n=Stage27.last()&&s.xp===Stage27.need()?0:Stage27.need(),cost=breakCost();
   const lock=!alive()||!!s.battle,block=Stage27.block(),main=s.dao.main,hasBook=Dao.owned().length>0;
   const next=block?(main<0?(hasBook?'Chọn một bí kíp để bắt đầu tu luyện.':'Tìm bí kíp khi du ngoạn để học công pháp.'):'Công pháp đã chạm giới hạn cảnh giới.'):
    !n?'Đã đạt cảnh giới cao nhất.':s.xp<n?'Cần thêm '+(n-s.xp)+' tu vi để đột phá.':s.hp<=cost?'Hồi sinh lực trước khi đột phá.':'Đã đủ tu vi để đột phá.';
   const action=block?btn(main<0&&!hasBook?'tab-wander':'dao',main<0?(hasBook?'Học công pháp':'Du ngoạn giang hồ'):'Nâng phẩm','book','primary',lock):
    n&&s.xp<n?btn('tab-train','Tu hành','mountain','primary',lock):n&&!Stage27.last()?btn('level',(Haven.active()?'Thăng Phúc địa':Stage27.thunder()?'Độ kiếp':'Đột phá')+' · −'+cost+' máu','mountain','primary',lock||s.hp<=cost||!!s.w?.marks||!!s.sea?.marks):'';
   return `<div class="sectionHead"><h2>Nhân vật</h2><small>${icon('pin')} ${Road.at()} · ${Glossary.mark('age',s.age+' / '+Stats.life()+' tuổi')}</small></div>
    <div class="identity"><div><b>${Glossary.mark('realm',Stage27.title())} · ${paths[s.path][0]}</b><small>${s.gender?esc(s.gender)+' · ':''}${races[s.race??0]} tộc · ${roots[s.root][0]} linh căn${s.campaign?' · '+professions[s.job][0]:''} · ${main<0?'Chưa học công pháp':Dao.names[main]}</small></div>${btn('profile','Mô tả','person','bioBtn17')}</div>
    ${Chronicle.identity()}
    <div class="mobileMeters19">${meter('Sinh lực',s.hp,s.max,'hp')}${n?meter('Tu vi',s.xp,n):'<b>Viên mãn</b>'}</div>
    <div class="goal19"><span>${icon('next')}${next}</span>${action}</div>
    ${attributeChart(v,m,false)}
    <div class="row wrap gearControls">${Stage27.pointButton()}${btn('heal','Uống đan · +'+healing()+' máu','pill','',lock||!s.pill||s.hp>=s.max)}${btn('battleSettings','Tự động chiến đấu','atk')}${wMode()?btn('ledger','Gia phả & sổ đời','book'):''}${s.carry>=0?btn('echo','Tín vật','leaf'):''}${btn('files','Bản lưu','save')}</div>
    <div class="gearPassive">${icon('shard')}Trang bị · +${b.attack} công · +${b.defense} thủ · +${b.heal} máu/lượt địch</div>
`;
 }
 function recipe(i){
   const [name,t,r]=items[i];
   if(t===5||jewels.includes(i))return null;
   let coin=[15,42,92,168][r],ore=0,herb=0;
   if(s.campaign){
     if(t<2||t>=6)ore=[0,2,5,9][r];
     if(t===2||t===3)ore=herb=[0,1,3,5][r];
     if(t===4)herb=[0,3,7,11][r];
   }else coin+=r*16;
   if(has(71))coin=Math.ceil(coin*.8);coin=service(coin);
   const lock=Stock.full()||s.coin<coin||(s.ore||0)<ore||(s.herb||0)<herb;
   const text=[coin+' linh thạch',ore?ore+' quặng':'',herb?herb+' sen':''].filter(Boolean).join(' · ');
   return {coin,ore,herb,lock,text};
 }
 const elements=['Hỏa','Thủy','Mộc'];
 const enemyItems=[55,59,57];
 const bound=()=>Math.max(...init().worn.slice(7));
 const fee=id=>id<0?0:Math.ceil([25,75,180,400][items[id][2]]*(has(68)?.5:1));
 function duel(b){
   const id=bound(),it=items[id],enemy=(s.land+s.level+(b.tag==='exercise'?(s.chron.drills||0):0))%3;
   const element=it?.[6]??-1,power=it?[12,21,34,52][it[2]]:0;
   const edge=element<0||element===enemy?0:(element+2)%3===enemy?1:-1;
   return {id,element,power,enemy,edge,title:it?.[0],foe:items[enemyItems[enemy]][0]}
 }
 function forecast(b){
   const v=duel(b);
   return 'Địch · '+v.foe+' ('+elements[v.enemy]+') · '+(v.edge===1?'Khắc chế thành công · +20% sát thương, khóa kỹ năng địch':v.edge===-1?'Bị khắc chế · Mất kỹ năng bản mệnh. ':'')+(v.edge===1?'':['Địch đánh mạnh hơn 25%','Địch giảm 20% sát thương nhận','Địch hồi '+(6+(b.flow22?.level??(b.name?Clash.foeStats(b).level:0))*3)+' máu'][v.enemy]+' ở lần '+(v.enemy===1?'đỡ':'ra tay')+' 1, 4, 7… · Dùng hệ '+elements[(v.enemy+1)%3]+' để khắc chế.')
 }
 function charge(id){
   const cost=fee(id),xp=Math.min(Stage27.need()||0,cost),coin=service(cost-xp);
   return {xp,coin,label:[xp&&xp+' tu vi',coin&&coin+' linh thạch'].filter(Boolean).join(' và ')||'0 tu vi'}
 }
 function effect(id){
   const it=items[id],e=it[6],n=[12,21,34,52][it[2]];
   return `<div class="skillNote"><b>${elements[e]} · Khắc ${elements[(e+2)%3]}</b> · Lượt 1, 4, 7… ${['gây thêm '+n+' sát thương','giảm 60% sát thương phải chịu','hồi '+n+' máu'][e]}.<br>Phí gỡ riêng ${it[0]} · ${charge(id).label}. Hai ô chỉ dùng chung một khế ước.</div>`
 }
 let pendingBond=null;
 function bind(id,accept){
   const old=bound(),{xp:cost,coin,label}=charge(old),short=s.xp<cost||s.coin<coin,release=id===old,p=init();
   if(!p.bag.includes(id)||id!==chosen||items[id]?.[1]!==category[currentSlot]||currentSlot<7)return;
   if(!accept){
     pendingBond={old,id};modal='bond';
     draw('Ràng buộc bản mệnh',`<div class="daoBox"><h3>${release?'Gỡ khế ước với ': 'Kết khế với '}${items[id][0]}</h3>
     <p>${old<0?'Lần kết khế này miễn phí.':(release?'Món này':items[old][0])+' sẽ trở về túi. Mất '+label+' để gỡ khế ước cũ.'}</p>
     ${effect(id)}<b class="${s.xp<cost?'loss':''}">Tu vi · ${s.xp} ${s.xp<cost?'· Còn thiếu '+(cost-s.xp):'→ '+(s.xp-cost)}</b>
     ${coin?`<p>Phần vượt trần tu vi đổi sang linh thạch theo tỷ lệ 5/3, làm tròn lên.</p><b class="${s.coin<coin?'loss':''}">Linh thạch · ${s.coin} ${s.coin<coin?'· Còn thiếu '+(coin-s.coin):'→ '+(s.coin-coin)}</b>`:''}
     <div class="spread">${btn('gearSlot:'+currentSlot,'Hủy','back')}${btn('bondOK:'+id,release?'Xác nhận gỡ':'Xác nhận kết khế',short?'lock':'shard','primary',short)}</div></div>`);return
   }
   if(modal!=='bond'||pendingBond?.old!==old||pendingBond.id!==id||short)return;
   pendingBond=null;s.xp-=cost;s.coin-=coin;p.worn[7]=p.worn[8]=-1;
   if(!release)p.worn[currentSlot]=id;
   const msg=(release?'Gỡ khế · ':'Kết khế · ')+items[id][0];
   log(msg,'Phí gỡ · '+label);dlg.close();save();render();notify(msg+' · Phí gỡ '+label)
 }

 let currentSlot=-1,chosen=-1;
 function draw(title,body){
   const y=dlg.open?dlg.querySelector('.lootGrid')?.scrollTop||0:0;
   const same=dlg.querySelector('.modalHead h2')?.textContent===title;
   dlg.innerHTML=`<div class="spread modalHead"><h2>${title}</h2>${ib('close','close','Đóng')}</div>`+body;
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=0;
   const list=dlg.querySelector('.lootGrid');
   if(list&&same)list.scrollTop=y;
   const tile=list?.querySelector('[aria-pressed=true]');
   if(tile&&tile.offsetParent){
     const a=tile.getBoundingClientRect(),box=list.getBoundingClientRect();
     if(a.top<box.top)list.scrollTop+=a.top-box.top-4;
     if(a.bottom>box.bottom)list.scrollTop+=a.bottom-box.bottom+4
   }
 }
 function tile(id,status){
   const [name,t,r]=items[id];
   return `<button class="lootTile quality${r}" data-do="inspect:${id}" aria-pressed="${id===chosen}"><span class="gearIcon">${gem(t,id)}</span><b>${name}</b><small>${status}</small></button>`
 }
 function projection(j,id,remove=false){
   const p=init(),next=p.worn.slice(),prev=next.indexOf(id);
   if(prev>=0)next[prev]=-1;
   if(j>=7)next[7]=next[8]=-1;
   next[j]=remove?-1:id;
   const v=Stats.values(),m=mods(next),old=mods(),after=v.map((x,k)=>x+m[k]-old[k]);
   const now=bonus(),future=bonus(next,after);
   return {next,prev,after,from:[...v,now.attack,now.defense,now.heal],to:[...after,future.attack,future.defense,future.heal]}
 }
 function compare(j,id,make=false){
   const it=items[id],p=init(),on=p.worn[j]===id;
   const {next,prev,after,from,to}=projection(j,id,on);
   const projected=on?Stats.values():after,atk=calc(it,projected);
   const old=p.worn.find(n=>n>=0&&!next.includes(n)),lost=ability(old),gain=ability(id);
   const names=[...stats,'Công từ đồ','Thủ từ đồ','Hồi/lượt'];
   const powerDelta=atk-(items[old]?calc(items[old],Stats.values()):0);
   const arrow=!on&&it[1]===0&&old!==undefined&&powerDelta?` <em class="${powerDelta>0?'up':'down'}">(${powerDelta>0?'+':''}${powerDelta})</em>`:'';
   const statRows=names.map((n,k)=>{
     const a=from[k],b=to[k],delta=b-a;
     return delta?`<div class="statDiff ${delta>0?'up':'down'}"><span>${k<6?Glossary.stat(k):n}</span><b>${a} → ${b}</b><strong>${delta>0?'+':''}${delta}</strong></div>`:''
   }).join('');
   const skill=gain?`<div class="ability ${on||prev>=0?'':'up'}"><b>${on?'Đang dùng':prev>=0?'Giữ lại':'＋'} · ${gain[0]}</b><small>${gain[1]}</small></div>`:'';
   const loss=lost&&!on?`<div class="ability down"><b>− Mất · <s>${lost[0]}</s></b><small>${lost[1]}</small></div>`:'';
   const dir=on?'Nếu tháo xuống':prev>=0?'Chuyển từ '+slotsList[prev]:make?'Nếu chế tác và trang bị':'Nếu trang bị';
   return `<article class="details15">
     <div class="gearName"><span class="gearIcon quality${it[2]}">${gem(it[1],id)}</span><div><small>${Glossary.gear(it[2])} · ${slotsList[j]}</small><h3>${it[0]}</h3>${jewels.includes(id)?VanBao.seal():''}</div></div>
     <div class="itemPower"><b>+${atk} ${effects[it[5]]}${arrow}</b><span>Theo ${Glossary.stat(it[4])}${weapons[id]?' và '+Glossary.stat(weapons[id][0]):''}</span></div>
     <p>${Glossary.equipment(desc(it))}</p>
     <div class="compareTitle">${dir}${!on&&old!==undefined?' · Thay '+items[old][0]:''}</div>
     <div class="changeList">${statRows||'<small>Chỉ số giữ nguyên</small>'}</div>
     ${skill}${loss}
     ${j>=7?`<small class="contractLine">Chỉ được kết khế một món. Phí gỡ ${it[0]} · ${charge(id).label}.</small>`:''}
   </article>`
 }
 function catalogue(title,ids,j,message,money,make=false){
   const p=init(),id=chosen,on=p.worn[j]===id,other=p.worn.indexOf(id);
   const tabs=!make?'':`<div class="bTabs forgeTabs">${groups.map((g,k)=>!g?'':`<button class="bPick" data-do="forge:${k}" aria-pressed="${k===category[j]}">${g}</button>`).join('')}</div>`;
   const list=ids.map(n=>tile(n,make?(recipe(n).lock?icon('lock')+' Thiếu vật tư':tier[items[n][2]]):n===p.worn[j]?'✓ Đang dùng':p.worn.includes(n)?slotsList[p.worn.indexOf(n)]:tier[items[n][2]])).join('');
   let action='',note='';
   if(ids.length&&make){
     const r=recipe(id);
     const missing=[[r.coin-s.coin,'linh thạch'],[r.ore-(s.ore||0),'quặng'],[r.herb-(s.herb||0),'sen']].filter(([n])=>n>0).map(x=>x.join(' ')).join(', ');
     note=`<div class="recipeCost">${Stock.full()?'Túi đã đầy · ':''}Cần ${r.text}${missing?'<b>Thiếu '+missing+'</b>':''}</div>`;
     action=btn('gearMake:'+id,category[j]===4?'Thuần dưỡng':'Chế tác',r.lock?'lock':'','primary',r.lock)
   }else if(ids.length){
     action=j>=7?btn('bind:'+id,on?'Gỡ khế ước':'Ràng buộc bản mệnh','shard','primary'):on?btn('gearOff:'+j,'Tháo xuống','','primary'):btn('gearOn:'+id,other>=0?'Chuyển ô':'Trang bị','','primary')
   }
   draw(title,`<section class="inventory15">${tabs}<div class="gearFunds" role="status"><span>${message}</span><span>${money}</span></div>
     ${ids.length?`<div class="columns15"><div class="lootGrid" aria-label="Danh sách vật phẩm">${list}</div><section class="right15">${compare(j,id,make)}</section></div>`:'<p>Đã thu thập đủ nhóm này.</p>'}
     <footer>${make?btn('gearSlot:'+j,'Túi đồ','bag'):btn('close','Quay lại','back')}${note}${action}</footer></section>`)
 }
 const hereHint=()=>s.origin===48?Dao.haloGoal+' Hoặc du ngoạn để tìm vòng của bốn tộc.':'Tìm hào quang của bốn tộc khi du ngoạn.';
 function open(j,id){
   const p=init(),type=category[j],equipped=p.worn[j],owned=p.bag.filter(n=>items[n][1]===type);
   currentSlot=j;modal='gear';
   chosen=owned.includes(id)?id:equipped>=0?equipped:owned[0]??-1;
   const title='Túi đồ · '+slotsList[j];
   if(!owned.length){
     draw(title,`<div class="emptyBag">${gem(type)}<h3>Chưa có ${type===2?'phụ kiện':slotsList[j].toLowerCase()}</h3><p>${type===5?hereHint():'Du ngoạn hoặc đến Xưởng chế tác để '+(type===4?'thuần dưỡng linh thú.':'làm món đầu tiên.')}</p>${type===5?'':btn('forge:'+type,'Đến xưởng','store')}</div>`);return
   }
   catalogue(title,owned,j,owned.length+' món phù hợp','Đang dùng · '+(items[equipped]?.[0]||'Ô trống'))
 }
 const groups=['Vũ khí','Giáp','Phụ kiện','Cổ vật','Linh thú',null,'Pháp bảo','Pháp khí'];
 function forge(t,id,message=''){
   modal='forge';currentSlot=category.indexOf(t);
   const p=init(),ids=items.flatMap((it,n)=>it[1]===t&&!jewels.includes(n)&&!p.bag.includes(n)&&!p.reserve.includes(n)?[n]:[]);
   chosen=ids.includes(id)?id:ids[0]??-1;
   const money=s.coin+' linh thạch'+(s.campaign?' · '+s.ore+' quặng · '+s.herb+' sen':'');
   catalogue('Xưởng chế tác & thuần dưỡng',ids,currentSlot,message||'Vật tư',money,true)
 }

 function go(id,i){
   if(!['bind','bondOK','gearSlot','gearOff','gearOn','gearMake','inspect','forge'].includes(id))return false;
   if(mode!=='play'||!alive()||s.battle)return true;
   if(id==='gearSlot'){if(Number.isInteger(i)&&i>=0&&i<category.length)open(i);return true}
   if(id==='forge'){if(Number.isInteger(i)&&groups[i])forge(i);return true}
   if(id==='bind'||id==='bondOK'){
     if(dlg.open&&modal===(id==='bind'?'gear':'bond'))bind(i,id==='bondOK');
     return true
   }
   if(!dlg.open||!['gear','forge'].includes(modal)||currentSlot<0)return true;
   const p=init(),j=currentSlot;
   if(id==='inspect'){
     if(validId(i)&&items[i][1]===category[j])modal==='forge'?forge(category[j],i):open(j,i);
     return true
   }
   if(j>=7&&id!=='gearMake')return true;
   if((id==='gearMake')!==(modal==='forge'))return true;
   if(id==='gearOff'){
     if(j!==i||p.worn[j]<0||p.worn[j]!==chosen)return true;
     const title=items[p.worn[j]][0];p.worn[j]=-1;
     log('Tháo '+title,slotsList[j]+' đã trống.');dlg.close();save();render();notify('Đã tháo '+title);return true
   }
   if(!validId(i)||i!==chosen||items[i][1]!==category[j])return true;
   const name=items[i][0];
   if(id==='gearMake'){
     const r=recipe(i);if(!r||r.lock||p.bag.includes(i)||p.reserve.includes(i))return true;
     s.coin-=r.coin;if(r.ore)s.ore-=r.ore;if(r.herb)s.herb-=r.herb;p.bag.push(i);
     log('Nhận '+name,'Đã dùng '+r.text+'.');save();render();forge(category[j],-1,'Đã nhận '+name);return true;
   }
   if(!p.bag.includes(i)||p.worn[j]===i)return true;
   const prior=p.worn.indexOf(i);if(prior>=0)p.worn[prior]=-1;
   p.worn[j]=i;
   const report=desc(items[i])+(j===6?' · '+haloLine(aura()):'');
   log('Trang bị '+name,report);dlg.close();save();render();notify(name+' · '+report);return true;
 }
 // Store the notification with the item. The presentation never grants or equips it.
 function showHalo(){
   const id=s?.pack?.pendingHalos?.[0];
   if(mode!=='play'||id==null||s.battle||s.victory18||s.outcome16?.roll212||document.querySelector('dialog[open],.fortune'))return;
   const owner=s,ring=ringId(id),item=items[id],held=s.pack.reserve.includes(id);
   const [skill,effect]=arts[ring],fits=compatible(ring);
   const box=document.createElement('dialog');
   box.id='haloAward';
   box.setAttribute('aria-labelledby','haloTitle');
   box.style.setProperty('--light',['#78ebc3','#d6a1ff','#ff966f','#89d9ff','#ffda78'][ring]);
   box.innerHTML=`<div class="haloSeal" aria-hidden="true">${gem(5,id)}</div>
    <div class="haloCaption">Đã nhận hào quang · ${Glossary.gear(item[2])}</div>
    <h2 id="haloTitle">${item[0]}</h2>
    <p class="haloStats">${Glossary.equipment(desc(item))}</p>
    <section><b>${skill}</b><p>${fits?'Khi trang bị, cứ mỗi 3 lượt ra tay của ngươi sẽ kích hoạt.':'Chỉ tộc '+races[ring]+' kích hoạt được kỹ năng này. Ngươi vẫn nhận chỉ số khi trang bị.'}</p><p>${effect}</p></section>
    <p class="haloPlace">${held?'Túi đầy. Vòng đang được giữ hộ. Hãy dọn chỗ rồi nhận trong Túi đồ.':'Đã cất vào Túi đồ. Để đeo vòng, mở Nhân vật → Vòng hào quang.'}</p>
    <button type="button" autofocus>Xác nhận</button>`;
   function dismiss(){
     if(!box.open)return;
     box.close();box.remove();
     if(owner!==s)return;
     s.pack.pendingHalos.shift();
     if(!s.pack.pendingHalos.length)delete s.pack.pendingHalos;
     save();showHalo()
   }
   box.oncancel=e=>{e.preventDefault();dismiss()};
   box.querySelector('button').onclick=dismiss;
   document.body.append(box);box.showModal();chime(1)
 }
 document.addEventListener('close',showHalo,true);
 const petName=()=>items[init().worn[5]]?.[0]||'Chưa có linh thú đồng hành';return {biography,items,jewels,gem,tier,desc,open,category,slotsList,weaponRound,compatible,duel,forecast,petName,panel,slots,go,init,mods,bonus,aura,loot,valid,showHalo};
})();

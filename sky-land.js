'use strict';
// The board belongs to a single life. Ownership and placement are separate.
const SkyLand=(()=>{
 const names=['Núi Quay Đầu','Đầm Sương Sớm','Rừng Hươu Trắng','Đảo Dệt Mây','Gò Vọng Cổ','Bến Trăng Non','Rừng Trúc Tía','Tháp Đón Sao','Đỉnh Chín Tầng','Hồ Mắt Ngọc','Đồi Chi Lan','Lầu Mây Ngủ','Núi Lửa Xanh','Suối Chảy Ngược','Cây Gọi Mùa'];
 const tales=[
  'Năm giặc tràn qua ải, người gác đèo quay đầu giật dây chuông. Núi cũng quay theo. Đến nay, mũi tên bắn vào vách vẫn tìm về đúng tay cung cũ.',
  'Trời vừa rạng, người giữ đầm gõ một tiếng mõ. Sương đậu lên từng lá mạ, chẳng giọt nào rơi xuống bùn.',
  'Dấu chân hươu trắng dẫn bầy thú non đi qua mùa đói. Đêm xuống, mầm cỏ mọc vừa khít từng dấu chân.',
  'Những cánh buồm rách trôi dạt lên trời. Một người thợ dệt ở lại vá chúng bằng mây.',
  'Vùi một hòn đá dưới đất, mùa sau ghé tai nghe được tiếng người cày ruộng năm xưa.',
  'Mỗi đầu tháng, một con đò không người lái về bến chở đầy ánh trăng.',
  'Gió qua rừng nghe như sáo trúc. Thuở ban đầu, cả rừng mọc lên từ cây sáo một mục đồng đánh mất.',
  'Người coi tháp mỗi đêm ghi thêm một vì sao. Dưới chân tháp, lũ trẻ nối các chấm sáng thành đường về nhà.',
  'Chín đời thợ đá để lại chín bậc thềm. Bậc cuối cùng vừa vặn cho một người ngồi ngắm bình minh.',
  'Khi hồ mở mắt, thuyền đánh cá soi rõ những dòng nước ngầm dưới đáy.',
  'Người hái lan để lại nhành cuối cùng. Mùa xuân năm sau, hương thơm phủ kín ba ngọn đồi.',
  'Trong lầu có một chiếc gối cũ. Mây từ bốn biển về tựa đầu trước mùa giông.',
  'Lửa âm ỉ qua ngàn mùa tuyết. Mỗi nhát búa trên đỉnh núi đánh thức một đốm lân tinh.',
  'Lá rụng theo suối trở về cành. Chỉ có tuổi người đứng bên bờ vẫn trôi xuôi.',
  'Bốn mùa ngủ trên bốn cành cây. Chim hót ở cành nào, trong vườn thức dậy mùa ấy.'
 ];
 const goods=['Đá hồi âm','Ngọc sương','Hạt linh chi','Tơ sao'];
 const order=[0,1,5,6,10,11,2,7,12,3,8,13,4,9,14];
 const empty=()=>({cells:Array(15).fill(-1),owned:[],opened:[],stock:[0,0,0,0]});
 const ids=a=>Array.isArray(a)&&a.length<=15&&new Set(a).size===a.length&&a.every(i=>sane(i,15));
 const unlockAt=i=>Math.max(1,order.indexOf(i)-1);
 const open=(a,i,grade=Haven.grade())=>grade>=unlockAt(i)||a.opened.includes(i);
 function valid(r){
   const a=r.haven?.sky;
   if(a===undefined)return true;
   if(!a||!ids(a.owned)||!ids(a.opened)||!Array.isArray(a.stock)||a.stock.length!==4||!a.stock.every(v=>sane(v,10000)))return false;
   if(a.canal!==undefined&&(!ids(a.canal)||a.canal.some((i,k)=>k&&!adjacent(i,a.canal[k-1]))))return false;
   if(a.trimmed!==undefined&&typeof a.trimmed!=='boolean')return false;
   const grade=Haven.grade(r.level,r.phase27??0);
   return Array.isArray(a.cells)&&a.cells.length===15&&ids(a.cells.filter(i=>i!==-1))&&a.cells.every((id,i)=>id===-1||a.owned.includes(id)&&open(a,i,grade))
 }
 const placed=id=>s?.haven?.sky?.cells.includes(id)??false;

 // A spring and a grove enrich one another. Each location can earn at most one bonus.
 const adjacent=(i,j)=>Math.abs(i%5-j%5)+Math.abs(Math.floor(i/5)-Math.floor(j/5))===1;
 function resonate(a,i){
   const id=a.cells[i];
   return id>=0&&a.cells.some((other,j)=>other>=0&&other%4===((id%4)^3)&&adjacent(i,j))
 }
 function yieldAt(a,i){
   const id=a.cells[i],family=id%4;
   if(id<0)return 0;
   const shade=a.trimmed===false&&a.cells.some((other,j)=>[6,14].includes(other)&&adjacent(i,j));
   const light=shade?(family===2?1:family===1?-1:0):0;
   const path=a.canal||[],step=path.indexOf(i);
   const mineral=step>0&&step===path.length-1&&path.slice(0,step).some(j=>a.cells[j]>=0&&a.cells[j]%4!==family);
   return 1+Number(resonate(a,i))+light+(step===0?2:Number(mineral))
 }
 function production(a){
   const result=[0,0,0,0];
   a.cells.forEach((id,i)=>{if(id>=0)result[id%4]+=yieldAt(a,i)});
   return result
 }
 function harvest(h){
   const a=h.sky;if(!a)return;
   production(a).forEach((n,i)=>{a.stock[i]=Math.min(9999,a.stock[i]+n)})
 }
 function reap(h,j,items){
   if(!h.sky||h.hurt)return;
   if(!j&&placed(1))items[1]++;
   if(j&&placed(2))items[3]++;
 }
 const extras=['','Mỗi vụ linh điền thêm 1 gạo linh khi đất lành.','Thêm 1 linh tủy mỗi kỳ nếu đàn thú đủ ăn, không thả rừng và đất lành.'];
 const recipes=[
   ['Nghiền đá',0,6,'2 vật tư',h=>h.store[0]<=999997,h=>{h.store[0]+=2}],
   ['Kết ngọc',1,8,'1 linh tủy',h=>h.store[3]<999999,h=>{h.store[3]++}],
   ['Ươm linh chi',2,6,'2 dược liệu',h=>h.store[2]<=999997,h=>{h.store[2]+=2}],
   ['Xe bấc',3,8,'2 dầu nến',h=>(h.candleOil||0)<=106,()=>ImmortalRoad.oilBonus(2)]
 ];
 
 const early=i=>4+unlockAt(i)*2;

 const here=(a,i)=>a.cells[i]>=0?names[a.cells[i]]:open(a,i)?'Ô trống':'Ô khóa';
 const button=(action,label,cls='',disabled=false)=>btn('hvSky'+action,label,'',cls,disabled);
 let owner=null,selected=0,view=0,moving=false,draft=null;
 // Only layout is provisional. Another tab can award the first scene or change stock.
 function boardOf(h){
   const live=h.sky||empty();
   return owner===h&&draft?{...live,...draft}:live
 }
 function deltas(a,b){
   const notes=[];
   a.cells.forEach((id,i)=>{
     if(id!==b.cells[i]&&id>=0)notes.push('Ô '+(i+1)+' −'+yieldAt(a,i)+' '+goods[id%4]);
     const gain=yieldAt(b,i)-(id===b.cells[i]?yieldAt(a,i):0);
     if(gain&&b.cells[i]>=0)notes.push('Ô '+(i+1)+' '+(gain>0?'+':'')+gain+' '+goods[b.cells[i]%4])
   });
   return '<p class="skyDeltas">'+(notes.join(' · ')||'Sản lượng không đổi.')+'</p>'
 }
 function layout(h,a){
   const path=a.canal||[],last=path.at(-1);
   const canal=path.length?'Kênh qua ô '+path.map(i=>i+1).join(' → '):'Chưa dẫn nước';
   return '<details class="skyLayout"><summary>Kênh linh tuyền và bóng râm</summary><p>'+canal+'. Đầu nguồn +2. Cuối kênh +1 nếu có sản vật khác loại ở thượng nguồn. Chọn từng ô kề cạnh rồi nối kênh.</p><div class="skyChoices">'+
    button('Water',(path.length?'Nối đến':'Bắt đầu ở')+' ô '+(selected+1),'',!open(a,selected)||path.includes(selected)||path.length&&!adjacent(last,selected))+
    button('Reverse','Đảo đầu nguồn','',path.length<2)+button('Drain','Lấp kênh','',!path.length)+'</div>'+
    '<p>Rừng Trúc Tía và Cây Gọi Mùa phủ bóng ô kề cạnh. Hạt linh chi +1, Ngọc sương từ vườn quả −1. Có thể dời luống hoặc tỉa cây.</p>'+
    button('Trim',a.trimmed===false?'Tỉa tán · đón nắng':'Nuôi tán · lấy bóng')+'</details>'+
    (draft?'<section class="skyDraft"><b>Bàn thử · Chưa thay đổi kho</b>'+deltas(h.sky||empty(),a)+'<div class="skyChoices">'+button('Commit','Xác nhận bố trí','primary')+button('Cancel','Hủy thử')+'</div></section>':button('Draft','Thử bố trí'))
 }
 function roots(board,before,a){
   if(!before||document.documentElement.dataset.fx==='low'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const cells=board.querySelectorAll('.skyCell');
   a.cells.forEach((id,i)=>{
     if(!resonate(a,i)||before.cells[i]===id&&resonate(before,i))return;
     const j=a.cells.findIndex((other,k)=>other>=0&&other%4===((id%4)^3)&&adjacent(k,i));
     const direction=j===i+1?0:j===i-1?180:j>i?90:270;
     const root=document.createElement('span');root.className='skyRoot';
     root.style.setProperty('--turn',direction+'deg');root.setAttribute('aria-hidden','true');
     cells[i].append(root);
     const clear=()=>root.remove();
     root.addEventListener('animationend',clear,{once:true});
     root.addEventListener('animationcancel',clear,{once:true})
   })
 }
 const showing=h=>h===owner;
 function summary(h){
   const n=h.sky?.cells.filter(id=>id>=0).length||0;
   return '<button class="skyIntro" data-do="hvSkyOpen">'+SkyArt.seal(0)+'<span><b>Thiên cảnh</b><small>'+(n?n+'/15 cảnh an vị':'Tìm dấu vết trên Địa đồ')+'</small></span>'+icon('next')+'</button>'
 }
 function gallery(h){
   const scene=h?.sky?.cells.filter(id=>id>=0);
   if(!scene?.length)return '';
   return '<section class="skyGallery"><header><b>Thiên cảnh · '+scene.length+'</b>'+btn('tab-haven','Về Phúc địa','mountain')+'</header><div>'+scene.map(id=>'<figure title="'+SkyPowers.skills[id][1]+'">'+SkyArt.seal(id)+'<figcaption>'+names[id]+'<small>'+SkyPowers.skills[id][0]+'</small></figcaption></figure>').join('')+'</div></section>'
 }
 function picker(h,a){
   const cell=a.cells[selected],lock=!open(a,selected),id=cell>=0?cell:view;
   if(SeasonHome.reserve(h,selected))return '<h3>'+SeasonHome.reserve(h,selected)+'</h3><p>Ô đang dành cho mùa vụ. Xem thời hạn trong Lịch hai giới.</p>';
   if(lock){
     if(draft)return '<p>Không thể mở khóa ô trong bàn thử.</p>';
     const need=early(selected);
     return '<h3>Ô '+(selected+1)+' · Chưa mở</h3><p>Tự mở khi Phúc địa đạt cấp '+unlockAt(selected)+'. Hoặc mở sớm bằng một trong bốn sản vật dưới đây.</p><div class="skyChoices">'+goods.map((label,k)=>button('Key:'+k,need+' '+label+' · Có '+a.stock[k],'',a.stock[k]<need)).join('')+'</div>'
   }
   if(moving)return '<h3>Dời '+names[cell]+'</h3><p>Chọn một ô đã mở để chuyển chỗ hoặc hoán đổi. Không mất tài nguyên.</p>'+button('Move','Hủy dời cảnh');
   if(cell<0&&(!a.owned.includes(id)||a.cells.includes(id)))return '<section class="skyUnknown"><h3>'+(a.owned.length?'Đã an vị mọi cảnh trong kho':'Chưa có Thiên cảnh')+'</h3><p>Đôi khi trên đường du ngoạn, mây tách ra để lộ một lối đi. Hãy tìm dấu lạ trên địa đồ.</p>'+btn('tab-map','Mở địa đồ','map','primary')+'</section>';
   const proposed={...a,cells:a.cells.slice()};proposed.cells[selected]=id;
   const details='<div class="skyTitle">'+SkyArt.seal(id)+'<div><h3>'+names[id]+'</h3><b>+'+yieldAt(proposed,selected)+' '+goods[id%4].toLowerCase()+'/năm trong giới</b></div></div><p class="skyGift"><b>'+SkyPowers.skills[id][0]+'</b> · '+SkyPowers.skills[id][1]+'</p><details class="skyLore"><summary>Điển tích và sản vật</summary><p>'+tales[id]+'</p><p>'+(extras[id]||'')+' Đặt cạnh cảnh sinh '+goods[(id%4)^3].toLowerCase()+' để cả hai tăng sản lượng.</p></details>';
   if(cell>=0)return details+'<div class="skyChoices">'+button('Move','Dời cảnh')+button('Store','Thu về kho')+'</div>';
   const available=names.map((name,k)=>!a.owned.includes(k)||a.cells.includes(k)?'':'<button data-do="hvSkyPick:'+k+'" aria-pressed="'+(view===k)+'">'+name+'</button>').join('');
   return '<div class="skyChoices skyShelf" aria-label="Chọn thiên cảnh">'+available+'</div><section class="skyPreview">'+details+deltas(a,proposed)+button('Take:'+id,(draft?'Thử ở ô ':'Đặt vào ô ')+(selected+1),'primary')+'</section>'
 }
 const caption=a=>'Ô '+(selected+1)+' · '+here(a,selected)+' · Chọn ô để xem hoặc dời cảnh.';
 function showSelection(h,a){
   const grid=app.querySelector('.skyGrid');
   if(!grid)return;
   for(const cell of grid.children)cell.setAttribute('aria-pressed',cell.dataset.do==='hvSkyCell:'+selected);
   grid.nextElementSibling.textContent=caption(a);
   app.querySelector('.skyArticle').innerHTML=picker(h,a);
   const control=app.querySelector('.skyTools');
   if(control){const was=control.querySelector('details').open;control.innerHTML=layout(h,a);control.querySelector('details').open=was}
 }
 function panel(h){
   const a=boardOf(h),rates=production(a);
   const grid=a.cells.map((id,i)=>{
     const lock=!open(a,i),reserved=SeasonHome.reserve(h,i),water=a.canal?.indexOf(i)??-1;
     return '<button data-do="hvSkyCell:'+i+'" class="skyCell'+(lock?' locked':'')+'" aria-pressed="'+(selected===i)+'" aria-label="Ô '+(i+1)+' · '+(reserved||here(a,i))+(water>=0?' · Kênh '+(water+1):'')+'">'+(lock?icon('lock'):reserved?'<small>'+reserved+'</small>':id<0?'+':SkyArt.seal(id)+(yieldAt(a,i)!==1?'<i>×'+yieldAt(a,i)+'</i>':''))+(water>=0?'<em>'+(water+1)+'</em>':'')+'</button>'
   }).join('');
   return '<section class="skyLand"><header>'+button('Back','‹ Phúc địa')+'<h2>Thiên cảnh</h2><small>Cấp '+Haven.grade()+'</small></header>'+
     '<div class="skyWork"><div><div class="skyMap">'+SkyArt.island(a.cells)+'</div><div class="skyGrid">'+grid+'</div><small>'+caption(a)+'</small></div>'+
     '<article class="skyArticle" aria-live="polite">'+picker(h,a)+'</article></div><div class="skyTools">'+layout(h,a)+'</div>'+
     '<div class="skyLedger">'+goods.map((label,k)=>'<div><small>'+label+'</small><b>'+a.stock[k]+'</b> <em>+'+rates[k]+'</em></div>').join('')+'</div>'+
     '<details><summary>Luyện sản vật · Thu theo năm trong giới</summary><p>Ghép Đá hồi âm với Tơ sao, Ngọc sương với Hạt linh chi theo hàng ngang hay dọc. Mỗi ô cộng hưởng thêm 1 sản vật, sau đó tính kênh và bóng râm riêng. Kho chứa 9.999 mỗi loại. Thu về kho sẽ tạm ngừng hiệu ứng của cảnh.</p><div class="skyChoices">'+recipes.map(([label,k,n,reward,room],j)=>button('Craft:'+j,label+' · '+n+' '+goods[k].toLowerCase()+' → '+reward,'',!!draft||a.stock[k]<n||!room(h))).join('')+'</div></details></section>'
 }
 function go(id,i,h){
   if(!id.startsWith('hvSky'))return false;
   if(id==='hvSkyOpen')draft=null;
   let a=boardOf(h),change;
   const before={...h.sky,cells:(h.sky||empty()).cells.slice()};
   const choose=()=>{view=a.owned.find(k=>!a.cells.includes(k))??names.findIndex((_,k)=>!a.cells.includes(k));moving=false};
   if(id==='hvSkyOpen'){
     owner=h;selected=a.cells.findIndex((v,k)=>v<0&&open(a,k));if(selected<0)selected=0;choose()
   }else if(!showing(h))return true;
   else if(id==='hvSkyBack'){owner=null;draft=null}
   else if(id==='hvSkyDraft'&&!draft){
     draft={cells:a.cells.slice(),canal:(a.canal||[]).slice(),trimmed:a.trimmed};
     a=boardOf(h);choose()
   }else if(id==='hvSkyCancel'&&draft){draft=null;a=boardOf(h);choose()}
   else if(id==='hvSkyCommit'&&draft){
     const preview={...s,haven:{...h,sky:a}};
     if(!valid(preview)||!SeasonHome.valid(preview))return true;
     change=()=>{h.sky=a}
   }else if(id==='hvSkyTrim'||id==='hvSkyWater'||id==='hvSkyDrain'||id==='hvSkyReverse'){
     const path=a.canal||[];
     if(id==='hvSkyWater'&&(!open(a,selected)||path.includes(selected)||path.length&&!adjacent(path.at(-1),selected)))return true;
     change=()=>{
       if(id==='hvSkyTrim')a.trimmed=a.trimmed===false;
       else if(id==='hvSkyWater')a.canal=[...path,selected];
       else if(id==='hvSkyDrain')a.canal=[];
       else a.canal=path.slice().reverse();
       if(draft){draft.canal=a.canal;draft.trimmed=a.trimmed}
       else h.sky=a
     }
   }
   else if(id==='hvSkyCell'&&sane(i,15)){
     if(!moving){
       selected=i;choose();showSelection(h,a);
       return true
     }
     if(!open(a,i)||SeasonHome.reserve(h,i))return true;
     change=()=>{[a.cells[i],a.cells[selected]]=[a.cells[selected],a.cells[i]]}
   }else if(id==='hvSkyKey'&&!draft&&sane(i,4)&&!open(a,selected)&&a.stock[i]>=early(selected)){
     change=()=>{a.stock[i]-=early(selected);a.opened.push(selected)}
   }else if(id==='hvSkyCraft'&&!draft&&sane(i,recipes.length)){
     const [,k,n,,room,apply]=recipes[i];
     if(!room(h)||a.stock[k]<n)return true;
     change=()=>{a.stock[k]-=n;apply(h)}
   }else if(open(a,selected)&&a.cells[selected]>=0){
     if(id==='hvSkyMove'){
       moving=!moving;
       showSelection(h,a);
       app.querySelector('[data-do="hvSkyMove"]')?.focus({preventScroll:true});
       return true
     }
     else if(id==='hvSkyStore')change=()=>{a.cells[selected]=-1}
     else return true
   }else if(!SeasonHome.reserve(h,selected)&&open(a,selected)&&sane(i,names.length)&&!a.cells.includes(i)){
     if(id==='hvSkyPick'&&a.owned.includes(i)){
       view=i;
       const shelf=app.querySelector('.skyShelf');
       if(!shelf)return true;
       for(const item of shelf.children)item.setAttribute('aria-pressed',item.dataset.do==='hvSkyPick:'+i);
       const next=document.createElement('template');
       next.innerHTML=picker(h,a);
       shelf.nextElementSibling.replaceWith(next.content.querySelector('.skyPreview'));
       return true
     }
     else if(id==='hvSkyTake'&&i===view){
       if(!a.owned.includes(i))return true;
       change=()=>{a.cells[selected]=i;if(!draft)h.sky=a}
     }else return true
   }else return true;
   if(change){
     if(draft&&id!=='hvSkyCommit')change();
     else if(!tradeOnce(()=>{change();return true},'Chưa thể lưu Thiên cảnh. Đã giữ nguyên bàn thật và kho. Hãy thử lại.')){
       owner=s.haven;
       return true
     }
     if(id==='hvSkyCommit')draft=null;
     if(id==='hvSkyCell')selected=i;
     if(['hvSkyCell','hvSkyKey','hvSkyStore','hvSkyCommit'].includes(id))choose()
   }
   const root=app.querySelector('.skyLand');
   if(!root||id==='hvSkyOpen'||id==='hvSkyBack'){
     if(!change)save();
     render();
     app.querySelector('.skyLand,.skyIntro')?.scrollIntoView({block:'start'});
     return true
   }
   const next=document.createElement('template');
   next.innerHTML=panel(h);
   const board=next.content.firstElementChild;
   board.querySelector(':scope>details').open=root.querySelector(':scope>details').open;
   board.querySelector('.skyLayout').open=root.querySelector('.skyLayout').open;
   const scroll=Array.from(app.querySelectorAll('.deskBody,.paper'),el=>[el,el.scrollTop]);
   root.replaceWith(board);
   for(const [el,top] of scroll)el.scrollTop=top;
   if(!draft&&id!=='hvSkyCancel')roots(board,before,a);
   const target=id==='hvSkyCraft'?'hvSkyCraft:'+i:['hvSkyReverse','hvSkyDrain','hvSkyTrim'].includes(id)?id:'hvSkyCell:'+selected;
   board.querySelector('[data-do="'+target+'"]')?.focus({preventScroll:true});
   return true
 }
 return {goods,extras,names,empty,go,valid,open,unlockAt,yieldAt,production,showing,panel,summary,gallery,harvest,reap,placed}
})();

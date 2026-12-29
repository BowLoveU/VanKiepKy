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
   const grade=Haven.grade(r.level,r.phase27??0);
   return Array.isArray(a.cells)&&a.cells.length===15&&ids(a.cells.filter(i=>i!==-1))&&a.cells.every((id,i)=>id===-1||a.owned.includes(id)&&open(a,i,grade))
 }
 const placed=id=>s?.haven?.sky?.cells.includes(id)??false;

 // A spring and a grove enrich one another. Each location can earn at most one bonus.
 function yieldAt(a,i){
   const id=a.cells[i],family=id%4;
   if(id<0)return 0;
   return 1+Number(a.cells.some((other,j)=>other>=0&&other%4===(family^3)&&Math.abs(i%5-j%5)+Math.abs(Math.floor(i/5)-Math.floor(j/5))===1))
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
 let owner=null,selected=0,view=0,moving=false;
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
   if(lock){
     const need=early(selected);
     return '<h3>Ô '+(selected+1)+' · Chưa mở</h3><p>Tự mở khi Phúc địa đạt cấp '+unlockAt(selected)+'. Hoặc mở sớm bằng một trong bốn sản vật dưới đây.</p><div class="skyChoices">'+goods.map((label,k)=>button('Key:'+k,need+' '+label+' · Có '+a.stock[k],'',a.stock[k]<need)).join('')+'</div>'
   }
   if(moving)return '<h3>Dời '+names[cell]+'</h3><p>Chọn một ô đã mở để chuyển chỗ hoặc hoán đổi. Không mất tài nguyên.</p>'+button('Move','Hủy dời cảnh');
   if(!a.owned.includes(id)||a.cells.includes(id))return '<section class="skyUnknown"><h3>'+(a.owned.length?'Đã an vị mọi cảnh trong kho':'Chưa có Thiên cảnh')+'</h3><p>Đôi khi trên đường du ngoạn, mây tách ra để lộ một lối đi. Hãy tìm dấu lạ trên địa đồ.</p>'+btn('tab-map','Mở địa đồ','map','primary')+'</section>';
   const details='<div class="skyTitle">'+SkyArt.seal(id)+'<div><h3>'+names[id]+'</h3><b>+'+(cell<0?1:yieldAt(a,selected))+' '+goods[id%4].toLowerCase()+'/năm trong giới</b></div></div><p class="skyGift"><b>'+SkyPowers.skills[id][0]+'</b> · '+SkyPowers.skills[id][1]+'</p><details class="skyLore"><summary>Điển tích và sản vật</summary><p>'+tales[id]+'</p><p>'+(extras[id]||'')+' Đặt cạnh cảnh sinh '+goods[(id%4)^3].toLowerCase()+' để cả hai tăng sản lượng.</p></details>';
   if(cell>=0)return details+'<div class="skyChoices">'+button('Move','Dời cảnh')+button('Store','Thu về kho')+'</div>';
   const available=names.map((name,k)=>!a.owned.includes(k)||a.cells.includes(k)?'':'<button data-do="hvSkyPick:'+k+'" aria-pressed="'+(view===k)+'">'+name+'</button>').join('');
   return '<div class="skyChoices skyShelf" aria-label="Chọn thiên cảnh">'+available+'</div><section class="skyPreview" aria-live="polite">'+details+button('Take:'+id,'Đặt vào ô '+(selected+1),'primary')+'</section>'
 }
 function panel(h){
   const a=h.sky||empty(),rates=production(a);
   const grid=a.cells.map((id,i)=>{
     const lock=!open(a,i);
     return '<button data-do="hvSkyCell:'+i+'" class="skyCell'+(lock?' locked':'')+'" aria-pressed="'+(selected===i)+'" aria-label="Ô '+(i+1)+' · '+here(a,i)+'">'+(lock?icon('lock'):id<0?'+':SkyArt.seal(id)+(yieldAt(a,i)>1?'<i>×2</i>':''))+'</button>'
   }).join('');
   return '<section class="skyLand"><header>'+button('Back','‹ Phúc địa')+'<h2>Thiên cảnh</h2><small>Cấp '+Haven.grade()+'</small></header>'+
     '<div class="skyWork"><div><div class="skyMap">'+SkyArt.island(a.cells)+'</div><div class="skyGrid">'+grid+'</div><small>Ô '+(selected+1)+' · '+here(a,selected)+' · Chọn ô để xem hoặc dời cảnh.</small></div>'+
     '<article class="skyArticle">'+picker(h,a)+'</article></div>'+
     '<div class="skyLedger">'+goods.map((label,k)=>'<div><small>'+label+'</small><b>'+a.stock[k]+'</b> <em>+'+rates[k]+'</em></div>').join('')+'</div>'+
     '<details><summary>Luyện sản vật · Thu theo năm trong giới</summary><p>Ghép Đá hồi âm với Tơ sao, Ngọc sương với Hạt linh chi theo hàng ngang hay dọc. Hai bên cùng tăng gấp đôi sản lượng, mỗi ô tối đa ×2. Kho chứa 9.999 mỗi loại. Thu về kho sẽ tạm ngừng hiệu ứng của cảnh.</p><div class="skyChoices">'+recipes.map(([label,k,n,reward,room],j)=>button('Craft:'+j,label+' · '+n+' '+goods[k].toLowerCase()+' → '+reward,'',a.stock[k]<n||!room(h))).join('')+'</div></details></section>'
 }
 function go(id,i,h){
   if(!id.startsWith('hvSky'))return false;
   const a=h.sky||empty();
   const choose=()=>{view=a.owned.find(k=>!a.cells.includes(k))??names.findIndex((_,k)=>!a.cells.includes(k));moving=false};
   if(id==='hvSkyOpen'){
     owner=h;selected=a.cells.findIndex((v,k)=>v<0&&open(a,k));if(selected<0)selected=0;choose()
   }else if(!showing(h))return true;
   else if(id==='hvSkyBack')owner=null;
   else if(id==='hvSkyCell'&&sane(i,15)){
     if(moving){
       if(!open(a,i))return true;
       [a.cells[i],a.cells[selected]]=[a.cells[selected],a.cells[i]];
     }
     selected=i;choose()
   }else if(id==='hvSkyKey'&&sane(i,4)&&!open(a,selected)&&a.stock[i]>=early(selected)){
     a.stock[i]-=early(selected);a.opened.push(selected);choose()
   }else if(id==='hvSkyCraft'&&sane(i,recipes.length)){
     const [,k,n,,room,apply]=recipes[i];
     if(!room(h)||a.stock[k]<n)return true;
     a.stock[k]-=n;apply(h)
   }else if(open(a,selected)&&a.cells[selected]>=0){
     if(id==='hvSkyMove')moving=!moving;
     else if(id==='hvSkyStore'){a.cells[selected]=-1;choose()}
     else return true
   }else if(open(a,selected)&&sane(i,names.length)&&!a.cells.includes(i)){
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
       a.cells[selected]=i;h.sky=a
     }else return true
   }else return true;
   const old=app.querySelector('.skyLand>details')?.open;
   save();render();
   const root=app.querySelector('.skyLand');
   if(root&&old)root.querySelector(':scope>details').open=true;
   if(id==='hvSkyOpen'||id==='hvSkyBack')(root||app.querySelector('.skyIntro'))?.scrollIntoView({block:'start'});
   if(id==='hvSkyCell'&&matchMedia('(max-width:650px)').matches)root?.querySelector('.skyArticle')?.scrollIntoView({block:'nearest'});
   return true
 }
 return {names,empty,go,valid,showing,panel,summary,gallery,harvest,reap,placed}
})();

'use strict';
// Each of six constellations has an inner star, a keystone, two six-star paths and a crown.
const DaoTree=(()=>{
 const paths=[
   ['#ffae68','Vấn kiếm','Sát thương +2%', 'Kiếm cốt','Sát thương +18%', 'Chiết trúc','Sát thương +1%', 'Khai phong','Khi đầy máu, sát thương +2%', 'Kiếm ý','Khi dùng Kiếm cốt, sát thương +6%'],
   ['#74d7ee','Huyền giáp','Chịu ít hơn 2% sát thương', 'Ngọc cốt','Chịu ít hơn 22% sát thương', 'Kim thân','Chịu ít hơn 1% sát thương', 'Hộ tâm','Khi còn dưới nửa máu, chịu ít hơn 2% sát thương', 'Lưu ly','Khi dùng Ngọc cốt, chịu ít hơn 6% sát thương'],
   ['#b4a4ff','Tĩnh tọa','Bế quan thêm 4 tu vi mỗi năm', 'Linh đài','Bế quan thêm 12 tu vi, hồi thêm 1 linh tức mỗi năm', 'Nhập định','Bế quan thêm 2 tu vi mỗi năm', 'Nạp khí','Thổ nạp thêm 2 tu vi', 'Tịnh tâm','Khi dùng Linh đài, hồi thêm 1 linh tức mỗi năm'],
   ['#ff867d','Liệt hỏa','Khi còn dưới nửa máu, sát thương +4%', 'Xích diệm','Sát thương +35%, chịu thêm 15% sát thương', 'Đốt huyết','Khi còn dưới nửa máu, sát thương +2%', 'Dẫn lôi','Khi còn ít nhất nửa bình linh tức, sát thương +1%', 'Hồng liên','Khi mở Xích diệm, sát thương +8%'],
   ['#7caaff','Tuyết ngưng','Khi còn ít nhất nửa máu, chịu ít hơn 3% sát thương', 'Hàn vực','Chịu ít hơn 35% sát thương, giảm 10% sức đánh', 'Băng kính','Khi còn ít nhất nửa máu, chịu ít hơn 1% sát thương', 'Sương giáp','Khi còn ít nhất nửa bình linh tức, chịu ít hơn 1% sát thương', 'Vĩnh đông','Khi mở Hàn vực, chịu ít hơn 8% sát thương'],
   ['#6de9ad','Khởi mạch','Hồi thêm 1 sinh lực mỗi năm', 'Trường xuân','Hồi thêm 12% sinh lực tối đa mỗi năm', 'Xuân thủy','Hồi thêm 2 sinh lực mỗi năm', 'Hoàn hồn','Nguyên thần cứu mạng hồi thêm 2% sinh lực tối đa', 'Vạn mộc','Khi mở Trường xuân, hồi thêm 5% sinh lực tối đa mỗi năm']
 ];
 const glyphs=['M5 18 18 5l2-1-1 4L7 20M6 13l5 5M4 21l4-4','M12 2 4 6v6q1 6 8 10 7-4 8-10V6ZM12 5v13','M2 15Q1 8 12 17 23 8 22 15 12 26 2 15ZM12 15Q5 10 12 2q7 8 0 13Z','M12 2Q22 9 20 16q-2 6-8 6T4 15l4-9q0 8 4 4Z','M12 1v22M2 6l20 12M2 18 22 6M8 4l4 3 4-3M8 20l4-3 4 3','M3 20Q3 5 21 3q0 17-15 16M3 22l14-14M11 14V8'];
 const family=i=>i<90?Math.floor(i/15):i%6;
 const key=b=>15*b+1;
 const slot=b=>b<3?'base':'field';
 const action=b=>b<3?2+b:4+b;
 function points(r){
   const earned=1+4*r.level+(r.phase27||0)+2*(r.lamp?.rank||0);
   return earned+Math.floor(earned/5)
 }
 // Old saves imply two known keystones. Never write on preview or award a point twice.
 function learned(z){
   if(z.stars!==undefined)return z.stars;
   const list=[];
   if(z.base>=0)list.push(key(z.base));
   if(z.field>=0)list.push(key(z.field+3));
   return list
 }
 const has=i=>s.spirit26?.stars?.includes(i)?1:0;
 const dots=i=>s.spirit26?.stars?.filter(n=>n>=i&&n<i+6).length||0;
 const study=()=>4*has(30)+2*dots(32);
 const breath=()=>2*dots(38);
 const qi=()=>s.spirit26.base===2?has(44):0;
 const revival=()=>45+2*dots(83);
 const spring=()=>12+5*has(89);
 const heal=()=>has(75)+2*dots(77);
 function power(full){
   const z=s.spirit26;
   return 1+(2*has(0)+dots(2)+(s.hp>=s.max?2*dots(8):0)+(z.base===0?6*has(14):0)+
     (s.hp*2<s.max?4*has(45)+2*dots(47):0)+(z.q*2>=full?dots(53):0)+(z.field===0?8*has(59):0))/100
 }
 function guard(full){
   const z=s.spirit26;
   return 1-(2*has(15)+dots(17)+(z.base===1?6*has(29):0)+(s.hp*2<s.max?2*dots(23):3*has(60)+dots(62))+
     (z.q*2>=full?dots(68):0)+(z.field===1?8*has(74):0))/100
 }
 function spent(z){
   return learned(z).reduce((sum,i)=>sum+nodes[i].cost,0)-Number(z.base>=0)-Number(z.field>=0)
 }
 const balance=()=>points(s)-spent(s.spirit26);
 function star(i){
   if(i>=90)return DaoRings.star(i);
   const b=family(i),k=i%15,start=b*15;
   const pair=k<2?k:k<8?2:k<14?3:4;
   const first=pair===2?2:8;
   const prereq=k<2?[]:k===14?[start+4,start+10]:k===first?[start,start+1]:[i-1];
   const level=k===0?0:k===14?6:b<3?(k===1?2:3):5;
   const passive=DaoPassives.info(i);
   const name=passive?.name||paths[b][pair*2+1]+(pair===2||pair===3?' 1':'');
   return {i,b,k,name,passive,level,prereq,text:paths[b][pair*2+2],cost:k===14?2:1}
 }
 const nodes=Array.from({length:108},(_,i)=>star(i));
 function valid(r){
   const z=r.spirit26,a=z.stars;
   if(a===undefined)return true;
   if(!Array.isArray(a)||a.length>nodes.length||new Set(a).size!==a.length)return false;
   if(!a.every(i=>sane(i,nodes.length)&&r.level>=nodes[i].level&&nodes[i].prereq.every(p=>a.includes(p))))return false;
   return ['base','field'].every((name,i)=>z[name]===-1?!a.some(n=>nodes[n].k===1&&Math.floor(nodes[n].b/3)===i):a.includes(key(z[name]+3*i)))&&spent(z)<=points(r)
 }
 function option(n){
   const z=s.spirit26,list=learned(z),known=list.includes(n.i),main=n.k===1;
   const current=main&&z[slot(n.b)]===n.b%3;
   const cost=known||main&&z[slot(n.b)]<0?0:n.cost;
   const energy=main&&!current&&z[slot(n.b)]>=0?(n.b<3?4:5):0;
   const need=n.prereq.filter(i=>!list.includes(i)).map(i=>nodes[i].name);
   const lock=known&&(!main||current)?(current?'Đang dùng':'Đã học'):s.level<n.level?'Cần bậc '+(n.level+1)+'/7':need.length?'Cần '+need.join(' và '):
     balance()<cost?'Thiếu '+(cost-balance())+' điểm':energy>z.q?'Thiếu '+(energy-z.q)+' linh tức':'';
   return {known,current,energy,cost,lock}
 }
 function learn(n){
   const z=s.spirit26;
   if(!learned(z).includes(n.i))z.stars=[...learned(z),n.i];
   if(n.k===1)z[slot(n.b)]=n.b%3
 }
 function choices(){
   return paths.map((_,b)=>{
     const n=nodes[key(b)],o=option(n);
     return {id:action(b),from:n.level,title:n.name,desc:n.text,cost:o.energy,lock:o.lock,run:()=>{learn(n);return n.text}}
   })
 }
 const angle=(degrees)=>Math.PI*degrees/180;
 const point=(r,a,center=[500,500])=>[Math.round(center[0]+r*Math.cos(angle(a))),Math.round(center[1]+r*Math.sin(angle(a)))];
 function position({b,k}){
   const a=b*60-90;
   if(k>=15)return point([158,242,450][k-15],a+30);
   if(k===0||k===1||k===14)return point(k===0?116:k===1?218:445,a);
   const left=k<8,offset=k-(left?2:8),c=point(358,a+(left?-15:15));
   return offset?point(71,a+180+(left?-1:1)*72*(offset-1),c):c
 }
 const coords=nodes.map(position);
 const line=(a,b)=>'<path d="M'+a+'L'+b+'"/>';
 const ring=([x,y],r,c='')=>'<circle class="'+c+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
 function sky(){
   const origin=[500,500];
   let lines=[63,74,116,170,218,266,278,358,445,467,484].map((r,i)=>ring(origin,r,i%2?'arcs':'')).join('');
   for(const r of [158,242,450])lines+=ring(origin,r,'orbit');
   for(let i=0;i<120;i++)lines+=line(point(i%5?474:461,i*3),point(483,i*3));
   for(let i=0;i<60;i++)lines+=ring(point(170,i*6),i%5?2:4,'dust')+ring(point(273,i*6+3),2.4,'dust');
   for(const {i,b,k,prereq} of nodes){
     const pos=coords[i],a=b*60-90;
     if(k>=15)lines+=line(coords[prereq[0]],pos);
     if(k===0)lines+=line(origin,pos)+line(pos,coords[i+1]);
     if(k===2||k===8)lines+=ring(pos,71)+ring(pos,81,'arcs')+line(coords[key(b)],pos);
     if(k===14)lines+=line(coords[i-12],pos)+line(coords[i-6],pos);
     if(k>2&&k<14&&k!==8)lines+=line(coords[prereq[0]],pos);
     if(k===1)lines+='<path class="arcPetal" d="M500 500Q'+point(260,a-53)+' '+point(447,a)+'Q'+point(260,a+53)+' 500 500Z"/>';
   }
   return '<svg class="daoLines" viewBox="0 0 1000 1000" aria-hidden="true">'+lines+'</svg>'
 }
 const tracery=sky();
 function litPaths(){
   const seen=learned(s.spirit26);
   const links=seen.map(i=>{
     const node=nodes[i],from=node.k===0?[[500,500]]:node.k===1?[coords[i-1]]:node.prereq.map(p=>coords[p]);
     return '<g stroke="'+paths[node.b][0]+'">'+from.map(p=>line(p,coords[i])).join('')+'</g>'
   }).join('');
   return '<svg class="daoLines" viewBox="0 0 1000 1000" aria-hidden="true"><g stroke-width="3">'+links+'</g></svg>'
 }
 let selected=0,scale=1;
 const symbol=b=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyphs[b]+'"/></svg>';
 const masterName=(b,k)=>[6,12,14].includes(k)?StarSkills.name(StarSkills.masterId+b+(k===14?6:0)):'';
 function pointButton(n){
   const o=option(n),[x,y]=coords[n.i];
   const form=n.k>=15?'orbitStar':n.k===1?'core':n.k===14?'crown':n.k===0||n.k===2||n.k===8?'major':'minor';
   const state=o.known?(o.current?'live':'lit'):o.lock?'faint':'open';
   const move=masterName(n.b,n.k),label=n.name+' · '+(move?move+' · ':'')+(o.lock||'Có thể học');
   return '<button type="button" class="daoStar '+form+' '+state+(move?' daoMasterStar':'')+'" data-do="daoStar:'+n.i+'" aria-pressed="'+(selected===n.i)+'" aria-label="'+esc(label)+'" title="'+esc(label)+'" style="--ink:'+paths[n.b][0]+';left:'+x/10+'%;top:'+y/10+'%">'+(form==='minor'?'':symbol(n.b))+'</button>'
 }
 function route(){
   const b=family(selected),start=b*15,path=paths[b];
   function link(i,title){
     const n=nodes[i],o=option(n);
     const move=masterName(b,n.k),label=n.name+' · '+(move?move+' · ':'')+(o.lock||'Có thể học');
     return '<button type="button"'+(move?' class="daoMasterLink"':'')+' data-do="daoStar:'+i+'" aria-label="'+esc(title+' · '+label)+'" title="'+esc(label)+'" aria-pressed="'+(i===selected)+'">'+title+(o.known?' ✓':'')+'</button>'
   }
   function row(first,name){
     const stars=Array.from({length:6},(_,j)=>link(start+first+j,j+1));
     return '<small>Chòm '+name+'</small><div>'+stars.join('')+'</div>'
   }
   return '<div class="daoPaths"><b>Nhánh '+path[3]+'</b><small>✓ Đã học</small></div>'+
     '<div class="daoOrbits">'+DaoRings.titles.map((name,r)=>link(DaoRings.index(b,r),name)).join('')+'</div>'+
     row(2,path[5])+row(8,path[7])+link(start+14,'Đỉnh · '+nodes[start+14].name)+
     '<small>Sao thứ 3 mở '+StarSkills.name(b+13)+', sao thứ 5 mở '+masterName(b,6)+'. Học sao thứ 3 ở cả hai chòm để mở đường lên đỉnh.</small>'
 }
 function masterIndex(){
   const acquired=learned(s.spirit26);
   function links(crown){
     return paths.map((_,b)=>{
       const start=b*15,upper=acquired.includes(start+6),lower=acquired.includes(start+12);
       const k=crown?14:upper?6:lower||acquired.includes(start+11)&&!acquired.includes(start+5)?12:6;
       const owned=crown?acquired.includes(start+14):upper||lower;
       return btn('daoStar:'+(start+k),esc(masterName(b,k))+(owned?' ✓':''),'','daoSeek');
     }).join('')
   }
   return '<details class="daoMasterIndex"'+(masterName(family(selected),nodes[selected].k)?' open':'')+'><summary>Tinh chiêu từ sao thứ 5 và đỉnh mạch</summary>'+
     '<div class="daoPaths"><b>Sao thứ 5</b><small>Một trong hai chòm</small></div><div class="daoKeys">'+links(false)+'</div>'+
     '<div class="daoPaths"><b>Đỉnh mạch</b><small>Bậc 7/7</small></div><div class="daoKeys">'+links(true)+'</div></details>'
 }
 function passiveNote(n,known){
   if(!n.passive)return '';
   const name=paths[n.b][3];
   const state=DaoPassives.active(n.i)?'Đang dùng '+name:known?'Cần đổi sang '+name:'Sau khi học, dùng '+name;
   return '<div class="daoSkill daoPassive"><b>'+state+'</b><p>'+n.passive.text+'</p></div>'
 }
 // Traverse prerequisites only. A known but inactive keystone still has a switching fee.
 function plan(target){
   if(target.k<2)return '';
   const todo=new Map();
   function visit(i){
     if(todo.has(i))return;
     const star=nodes[i],o=option(star);
     if(o.known&&(star.k!==1||o.current))return;
     star.prereq.forEach(visit);
     todo.set(i,{star,o})
   }
   visit(target.i);
   if(target.passive)visit(key(target.b));
   if(!todo.size||todo.size===1&&todo.has(target.i))return '';
   const steps=[...todo.values()];
   const pointsLeft=steps.reduce((p,{o})=>p+o.cost,0);
   const fee=steps.reduce((p,{o})=>p+o.energy,0);
   const cost=pointsLeft+' điểm'+(fee?' · '+fee+' linh tức':'');
   const missing=Math.max(0,pointsLeft-balance());
   const first=steps[0].star;
   const list=steps.map(({star,o})=>'<li>'+(o.known?'Đổi sang ':'')+star.name+
     ' <small>· '+(o.cost?o.cost+' điểm':o.energy?'Đã học':'Miễn phí')+(o.energy?' · '+o.energy+' linh tức':'')+'</small></li>').join('');
   return '<details class="daoPlan"><summary>Đường mở · '+cost+'</summary>'+
     '<small>Bậc '+(target.level+1)+'/7'+(missing?' · Thiếu '+missing+' điểm':'')+
     (fee>s.spirit26.q?' · Thiếu '+(fee-s.spirit26.q)+' linh tức':'')+'</small><ol>'+list+'</ol>'+
     btn('daoStar:'+first.i,'Xem '+first.name,'next','daoNext')+'</details>'
 }
 function detail(){
   const n=nodes[selected],o=option(n);
   const cost=[o.cost&&o.cost+' điểm',o.energy&&o.energy+' linh tức'].filter(Boolean).join(' + ')||'Miễn phí';
   const type=n.k>=15?'Vòng '+DaoRings.titles[n.k-15]:n.k===1?(n.b<3?'Đạo cơ':'Lĩnh vực'):n.k===14?'Đỉnh mạch':n.k===0?'Sơ tinh':'Tụ tinh';
   const label=o.lock||((o.known?'Đổi sang':n.k===1?'Chọn':'Học')+' · '+cost);
   const command=n.k===1?'cast26:'+action(n.b):'daoLearn:'+selected;
   const next=nodes.find(m=>m.prereq.includes(selected)&&!option(m).known);
   return '<div class="daoCaption"><small>'+type+' · Bậc '+(n.level+1)+'/7</small><h4 tabindex="-1">'+n.name+'</h4></div><p>'+n.text+'.</p>'+passiveNote(n,o.known)+
     btn(command,label,'','daoLearn',!!o.lock)+(o.lock&&!o.known?'<small>Phí mở · '+cost+'</small>':'')+
     plan(n)+StarSkills.tree(n.b,n.k)+(n.k>=15?DaoRings.guide(n.b,paths):'')+(n.k===1?DaoFusion.combinations(n.b):'')+
     (next&&o.known?btn('daoStar:'+next.i,'Tiếp · '+next.name,'next','daoNext'):'')
 }
 const zoomLabel=()=>scale*100+'%';
 const zoomHint=()=>zoomLabel()+' · Xem toàn bộ';
 function panel(fresh){
   if(fresh){
     selected=s.level>=2&&s.spirit26.base<0?1:s.level>=5&&s.spirit26.field<0?46:s.spirit26.base>=0?key(s.spirit26.base):0;
     scale=1
   }
   const group=paths.map((a,b)=>btn('daoStar:'+key(b),a[3],'','daoSeek')).join('');
   const skills=paths.map((_,b)=>btn('daoStar:'+15*b,StarSkills.name(b),'','daoSeek')).join('');
   return '<section class="daoChart" aria-label="Cây kỹ năng Đạo đồ">'+
      '<div class="daoTop"><h3>Tinh đồ</h3><strong>'+balance()+' / '+points(s)+' điểm</strong><div>'+btn('daoZoom:0','−','','',scale===1,'Thu nhỏ')+btn('daoZoom:1',zoomLabel(),'','daoScale',false,zoomHint())+btn('daoZoom:2','+','','',scale===4,'Phóng to')+'</div></div>'+
      '<div class="daoSplit"><div class="daoScroll"><div class="daoWheel" style="width:'+zoomLabel()+'">'+tracery+litPaths()+nodes.map(pointButton).join('')+
      '<button class="daoHeart" data-do="daoZoom:1" title="Xem toàn bộ" aria-label="Xem toàn bộ">'+Spirit26.seal(s.level)+'</button></div></div>'+
      '<div class="daoControls"><div class="daoRead" aria-live="polite">'+detail()+'</div><div class="daoRoute">'+route()+'</div>'+masterIndex()+DaoFusion.path()+'<div class="daoPaths"><b>Tinh chiêu</b><small>Chọn sơ tinh · 1 điểm</small></div><div class="daoKeys">'+skills+'</div><div class="daoPaths"><b>Đạo cơ và lĩnh vực</b></div><div class="daoKeys">'+group+'</div>'+
      '<details><summary>Điểm, đường sao và nội tại</summary><p>Khởi đầu 1 điểm. Mỗi kỳ thêm 1 điểm Đạo đồ, qua đại cảnh giới được thêm 1 điểm nữa. Mỗi bậc tiên thêm 2 điểm. Cứ 5 điểm gốc được thêm 1 điểm. Điểm thuộc kiếp này.</p><p>Chọn sao để xem. Sao viền sáng có thể học, sao tô màu đã học. Chọn một đạo cơ và một lĩnh vực đầu tiên miễn phí. Đổi tốn 4 hoặc 5 linh tức, học thêm mỗi loại tốn 1 điểm.</p><p>Mỗi nhánh có hai chòm. Ba vòng Dẫn tinh, Chuyển tinh và Hộ mệnh tăng sức cho Tinh chiêu tùy khí hoặc máu trước đòn. Mỗi sao vòng tốn 1 điểm, vẫn dùng được khi đổi nhánh.</p><p>Học sơ tinh gần tâm và đạo cơ hoặc lĩnh vực cùng màu để mở tâm chòm, rồi đi từng sao theo vòng. Sao thứ nhất, thứ ba, thứ năm và đỉnh mạch mở thêm chiêu. Chỉ số sao nhỏ cộng dồn cả khi đổi nhánh. Nội tại và chỉ số đỉnh mạch chỉ có hiệu lực khi dùng đúng đạo cơ hoặc lĩnh vực.</p><p>Mỗi bên tính hiệp theo lượt riêng của mình. Đòn chính phải trúng mới gieo hiệu ứng. Mỗi tầng sát thương có thời hạn riêng. Sát thương tính theo máu bị giới hạn theo sức công của người đánh.</p><p>Khiên Đạo đồ tối đa bằng 25% sinh lực tối đa. Mỗi nội tại cứu mạng dùng một lần mỗi trận. Mỗi đòn chí tử chỉ kích hoạt một nội tại đủ điều kiện, ưu tiên đạo cơ rồi đến lĩnh vực.</p></details>'+
      (spent(s.spirit26)?btn('daoReset','Hoàn điểm · 3 linh tức','','daoReset',s.spirit26.q<3):'')+'</div></div></section>'
 }
 function center(){
   const el=dlg.querySelector('.daoScroll'),[x,y]=coords[selected];
   if(!el)return;
   el.scrollLeft=el.scrollWidth*x/1000-el.clientWidth/2;
   el.scrollTop=el.scrollHeight*y/1000-el.clientHeight/2
 }
 function inspect(id,i){
   if(id==='daoZoom'&&sane(i,3)){
     scale=i===1?1:Math.max(1,Math.min(4,scale+(i===2?1:-1)));
     const reset=dlg.querySelector('.daoScale');
     reset.textContent=zoomLabel();
     reset.title=zoomHint();
     reset.setAttribute('aria-label',reset.title);
     dlg.querySelector('[data-do="daoZoom:0"]').disabled=scale===1;
     dlg.querySelector('[data-do="daoZoom:2"]').disabled=scale===4;
     dlg.querySelector('.daoWheel').style.width=zoomLabel();center()
   }
   if(id==='daoStar'&&sane(i,nodes.length)){
     selected=i;
     const wheel=dlg.querySelector('.daoWheel');
     wheel.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
     wheel.querySelector('[data-do="daoStar:'+i+'"]').setAttribute('aria-pressed','true');
     const card=dlg.querySelector('.daoRead');
     const nav=dlg.querySelector('.daoRoute');
     const within=nav.contains(document.activeElement);
     const fromMasterIndex=dlg.querySelector('.daoMasterIndex').contains(document.activeElement);
     card.innerHTML=detail();
     nav.innerHTML=route();
     if(within)nav.querySelector('[aria-pressed=true]').focus({preventScroll:true});
     if(fromMasterIndex)card.querySelector('h4').focus({preventScroll:true});
     if(scale!==1)center();
     const rect=card.getBoundingClientRect();
     if(rect.top<dlg.getBoundingClientRect().top||rect.bottom>dlg.querySelector('footer').getBoundingClientRect().top)card.scrollIntoView({block:'start'})
   }
 }
 function go(id,i,refresh){
   if(id==='daoStar'||id==='daoZoom'){inspect(id,i);return}
   if(id==='daoLearn'&&i===selected&&sane(i,nodes.length)){
     const n=nodes[i],o=option(n);
     if(n.k===1||o.known||o.lock)return;
     learn(n);refresh('Học '+n.name+' · −'+o.cost+' điểm Đạo đồ');
     if(n.k>=15||masterName(n.b,n.k))dlg.querySelector('.daoCaption h4')?.focus({preventScroll:true});
     return
   }
   if(id==='daoReset'&&spent(s.spirit26)&&s.spirit26.q>=3){
     const owner=s,refund=spent(s.spirit26);
     askGame('Hoàn '+refund+' điểm Đạo đồ?','Giữ đạo cơ và lĩnh vực đang dùng. Quên các sao còn lại, bao gồm cả đạo cơ và lĩnh vực dự phòng. Không tăng tuổi.','Hoàn điểm · 3 linh tức',()=>{
       if(owner!==s||!dlg.open||modal!=='spirit26'||spent(s.spirit26)!==refund||!Spirit26.spend(3))return;
       delete s.spirit26.stars;
       if(s.auto){delete s.auto.star;delete s.auto.starTiming}
       refresh('Hoàn '+refund+' điểm Đạo đồ · −3 linh tức')
     })
   }
 }
 return {valid,choices,balance,panel,go,center,power,guard,study,qi,breath,heal,spring,revival,has}
})();

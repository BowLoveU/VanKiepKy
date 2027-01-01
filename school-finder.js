'use strict';
// A filter belongs to the character being viewed, never to the saved roster.
const SchoolFinder=(()=>{
 let owner,element=-1,stat=-1,region=-1;
 function matches(i){
   return SchoolLibrary.list(Admission.book(i)).filter(b=>element<0||Dao.elementId(b.id)===element)
 }
 function shown(i){
   return (region<0||Houses.schoolRegion(i)===region)&&subjects(i)
 }
 function subjects(i){
   return (stat<0||Admission.stat(i)===stat)&&(element<0||matches(i).length>0)
 }
 function names(books){
   return books.map(({id,grade})=>esc(Dao.names[id])+' · '+Dao.grades[grade]).join('<br>')
 }
 function note(i,all=false){
   return '<span class="schoolMatch" data-school="'+i+'">'+(all||element>=0?names(matches(i)):'')+'</span>'
 }
 function count(n){
   const kind=element<0?'':' dạy hệ '+roots[element][0];
   return n?n+' môn phái'+kind+(stat<0?'':' · '+Stats.names[stat]):'0 môn phái phù hợp. Bấm Xóa lọc để xem tất cả.'
 }
 function lineages(){
   if(element<0||stat>=0||region>=0)return '';
   const rows=SonMon.titles.flatMap((name,i)=>{
     const books=SchoolLibrary.lineageList(i).filter(b=>Dao.elementId(b.id)===element);
     return books.length?['<p><b>'+esc(name)+'</b><br>'+names(books)+'</p>']:[]
   });
   return rows.length?'<details class="schoolBranches"><summary>Truyền thừa Sơn môn · '+rows.length+' phái có hệ '+roots[element][0]+'</summary>'+rows.join('')+'</details>':''
 }
 function group(id,labels,value){
   return ['Tất cả',...labels].map((label,j)=>'<button data-do="'+id+':'+(j-1)+'" aria-pressed="'+(value===j-1)+'">'+label+'</button>').join('')
 }
 function lands(){
   const options=Array.from({length:10},(_,i)=>'<option value="'+i+'"'+(i===region?' selected':'')+'>'+(i?Domains.region(i)+' · ':'')+Domains.name(i)+'</option>');
   return '<div class="schoolLands"><label>Lãnh thổ<select name="schoolRegion" aria-label="Lãnh thổ"><option value="-1">Tất cả</option>'+options.join('')+'</select></label>'+
    btn('oSchoolMap','Xem địa đồ','map')+'</div>'
 }
 function nearby(){
   if(region<0)return '';
   const branches=Houses.list(region).filter(h=>h.id>=20&&h.id!==90&&subjects(h.school));
   return branches.length?'<div class="schoolNearby"><b>Cùng lãnh thổ</b>'+branches.map(h=>
     btn('houseVisit:'+h.id,esc(h.name)+' · '+Houses.tiers[h.tier]+(h.hidden?' · Ẩn tu':''))).join('')+'</div>':'<div class="schoolNearby"></div>'
 }
 function controls(){
   if(owner!==s){owner=s;stat=element=region=-1}
   const total=Orders.schoolNames().filter((_,i)=>shown(i)).length;
   return '<section class="schoolFinder" aria-label="Lọc môn phái">'+
     (Free.active()?lands():'')+'<div class="schoolFilterHead"><b>Hệ công pháp</b><button data-do="oClear">Xóa lọc</button></div>'+
     '<div class="schoolElements" role="group" aria-label="Hệ công pháp">'+group('oElement',roots.map(r=>r[0]),element)+'</div>'+
     '<b>Chỉ số chính</b><div class="filterSchools" role="group" aria-label="Chỉ số chính của môn phái">'+group('oFilter',Stats.names,stat)+'</div>'+
     '<p class="orderHint" role="status">'+count(total)+'</p><div class="schoolLineages">'+lineages()+nearby()+'</div></section>'
 }
 function directory(){
   const filters=controls();
   return '<details class="schoolIndex"><summary>Tra công pháp theo tông môn</summary>'+filters+
    '<div class="schoolList">'+Orders.schoolNames().map((name,i)=>'<article '+(shown(i)?'':'hidden')+'><b>'+esc(name)+'</b>'+note(i,true)+'</article>').join('')+'</div></details>'
 }
 function go(id,i){
   if(!['oFilter','oElement','oClear','oRegion','oSchoolMap'].includes(id))return false;
   const host=app.querySelector('.schoolFinder');
   if(!host||owner!==s||!Desk.is('guild')||dlg.open)return true;
   if(id==='oFilter'&&sane(i+1,Stats.names.length+1))stat=i;
   if(id==='oElement'&&sane(i+1,roots.length+1))element=i;
   if(id==='oRegion'&&Free.active()&&sane(i+1,11))region=i;
   if(id==='oSchoolMap'){
     if(Free.active()&&alive()&&!s.battle&&!Road.compulsory()){
       Domains.reset();window.go('tab-map');
       if(region>=0)window.go('domZoom:'+region)
     }
     return true
   }
   if(id==='oClear'){
     element=stat=region=-1;
     const select=host.querySelector('select');if(select)select.value='-1'
   }
   const paper=host.closest('.paper'),grid=paper.querySelector('.schools21,.decisionList.schools,.schoolList');
   if(!grid)return true;
   // Keep the focused filter and existing action indices when most schools disappear.
   grid.style.minHeight=Math.max(0,Math.ceil(paper.getBoundingClientRect().bottom-grid.getBoundingClientRect().top))+'px';
   for(const b of host.querySelectorAll('button[aria-pressed]')){
     b.setAttribute('aria-pressed',b.dataset.do==='oElement:'+element||b.dataset.do==='oFilter:'+stat)
   }
   let total=0;
   for(const target of grid.querySelectorAll('[data-school]')){
     const index=Number(target.dataset.school),visible=shown(index),card=target.closest('button,article');
     card.hidden=!visible;
     card.classList.remove('schoolMiss');
     if(visible)total++;
     target.innerHTML=visible&&(element>=0||grid.classList.contains('schoolList'))?names(matches(index)):''
   }
   host.querySelector('.orderHint').textContent=count(total);
   host.querySelector('.schoolLineages').innerHTML=lineages()+nearby();
   return true
 }
 if(typeof document!=='undefined')document.addEventListener('change',e=>{
   if(e.target.matches('.schoolFinder select[name=schoolRegion]'))go('oRegion',Number(e.target.value))
 });
 return {controls,shown,note,directory,go}
})();

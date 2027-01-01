'use strict';
const BookFilter=(()=>{
 // Filters belong to this journey's UI, never to another character or its save.
 const remembered=new WeakMap();
 const fold=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d').trim();
 const options=values=>values.map((value,i)=>'<option value="'+i+'">'+value+'</option>').join('');
 function controls(){
   return '<div class="bookFilters" role="search" aria-label="Lọc công pháp">'+
     '<label class="bookQuery">Tìm công pháp hoặc Bí Pháp<input type="search" name="bookQuery" autocomplete="off" placeholder="Nhập tên, có thể bỏ dấu"></label>'+
     '<label>Hệ<select name="bookElement"><option value="">Tất cả</option>'+options(SecretArts.elements)+'</select></label>'+
     '<label>Phẩm<select name="bookGrade"><option value="">Tất cả</option>'+options(Dao.grades)+'</select></label>'+
     '<label>Vai trò<select name="bookRole"><option value="">Tất cả</option>'+options(['Tu chính','Tu phụ','Trợ tu','Chưa dùng'])+'</select></label>'+
     '<label class="bookMatch">Ghép Bí Pháp<select name="bookMatch"><option value="">Tất cả</option>'+options(['Ghép với bộ chính','Cặp đã lĩnh ngộ','Cặp chưa học','Trợ tu mở thêm chiêu'])+'</select></label>'+
     '<div class="bookCount"><output aria-live="polite"></output><button type="button">Đặt về mặc định</button></div></div>'
 }
 // A free support slot can take this book. If full, preview replacing each support,
 // without mutating the character or applying a study penalty.
 function supports(active){
   const cache=new Map();
   if(active.length<2||!SecretArts.known())return ()=>[];
   const recipes=SecretArts.chains.filter(a=>a.size>2&&(!a.support||a.pair===SecretArts.id())&&!SecretArts.available(a));
   return i=>{
     if(active.includes(i))return [];
     const key=Dao.elementId(i)+':'+s.dao.books[i].r;
     if(!cache.has(key)){
       const choices=active.length<6?[[...active,i]]:active.slice(2).map((_,j)=>active.with(j+2,i));
       const matches=[];
       for(const a of recipes){
         const ix=choices.findIndex(ids=>SecretArts.available(a,ids));
         if(ix>=0)matches.push((active.length<6?'Thêm trợ tu':'Thay trợ '+(ix+1))+' → '+a.name)
       }
       cache.set(key,matches)
     }
     return cache.get(key)
   }
 }
 const values=box=>Array.from(box.querySelectorAll('.bookFilters input,.bookFilters select'),field=>field.value);
 function attach(box,previous,dual){
   const owner=s,d=owner.dao,ids=Dao.active(),extra=supports(ids),filters=box.querySelector('.bookFilters');
   const [query,element,grade,role,match]=filters.querySelectorAll('input,select');
   const output=filters.querySelector('output'),clear=filters.querySelector('button');
   const rows=Array.from(box.querySelectorAll('.bookTile17'),(tile,j)=>{
     const i=d.owned[j],el=Dao.elementId(i),b=d.books[i],canUse=s.level<=Dao.caps[b.g];
     const slot=d.main===i?0:d.second===i?1:ids.includes(i)?2:3;
     const pair=dual&&d.main>=0&&i!==d.main&&canUse;
     const learned=!!d.secrets?.[d.main+':'+i]?.done;
     const title=pair?SecretArts.title(5*Dao.elementId(d.main)+el):'';
     const combos=canUse?extra(i):[];
     return {tile,el,grade:b.g,slot,title,learned,combos,name:fold(Dao.names[i]),base:fold(title),more:combos.map(fold)}
   });
   const fields=[query,element,grade,role,match];
   const initial=previous??remembered.get(owner);
   if(initial)fields.forEach((f,i)=>f.value=initial[i]);
   function update(){
     const text=fold(query.value),type=match.value;
     let count=0;
     for(const row of rows){
       const {tile,el,grade:g,slot,title,learned,combos}=row;
       const support=row.more.findIndex(t=>t.includes(text));
       const show=(element.value===''||+element.value===el)&&(grade.value===''||+grade.value===g)&&
         (role.value===''||+role.value===slot)&&(type===''||type==='3'&&combos.length||type!=='3'&&title&&(type==='0'||(type==='1')===learned))&&
         (!text||row.name.includes(text)||type!=='3'&&row.base.includes(text)||(type===''||type==='3')&&support>=0);
       tile.hidden=!show;
       if(!show)continue;
       count++;
       const info=tile.querySelector('.bookPair');
       const aid=type==='3'||type===''&&text&&!row.name.includes(text)&&support>=0;
       const note=aid?combos[Math.max(support,0)]+(combos.length>1?' · +'+(combos.length-1)+' chiêu':''):(type||text)&&title?'Tu phụ → '+title+(learned?' · Đã học':''):'';
       if(info.textContent!==note)info.textContent=note
     }
     const why=type&&d.main<0?'Chọn bộ chính trước.':type&&!dual?'Cần mở Song mạch.':type==='3'&&!SecretArts.known()?'Học Bí Pháp gốc của cặp hiện tại trước.':'Không tìm thấy bộ phù hợp.';
     output.textContent=count?count+' / '+rows.length+' bộ':why;
     clear.disabled=fields.every(f=>!f.value);
     if(clear.disabled)remembered.delete(owner);
     else remembered.set(owner,fields.map(f=>f.value));
     dlg.scrollTop=0
   }
   filters.addEventListener('input',update);
   clear.addEventListener('click',()=>{fields.forEach(f=>f.value='');update();query.focus()});
   update();
 }
 return {controls,attach,values,fold}
})();

'use strict';
// IDs follow the original six branches, each with a stable block of fifteen stars.
const DaoRings=(()=>{
 const titles=['Dẫn tinh','Chuyển tinh','Hộ mệnh'];
 const triggers=['Bắt đầu đòn với tối đa 2 khí','Bắt đầu đòn với ít nhất 3 khí','Bắt đầu đòn với tối đa nửa máu'];
 const rings=[
   [['Kiếm ngân',{power:25}],['Ngọc bích',{shield:4}],['Tâm tuyền',{heal:4}],['Tia lửa',{power:20,qi:1}],['Băng lăng',{qi:1}],['Lá non',{shield:3,heal:2}]],
   [['Phi tinh',{power:45}],['Ngọc khuyết',{shield:6}],['Linh vân',{power:30,heal:3}],['Hỏa lưu',{power:35,shield:3}],['Tuyết y',{shield:4,qi:1}],['Thanh lộ',{heal:6}]],
   [['Kiếm hộ tâm',{power:50,shield:5}],['Lũy đá',{shield:10}],['Thần quang',{qi:2,heal:5}],['Huyết diễm',{power:60,heal:4}],['Hàn nguyệt',{shield:7,qi:1}],['Tái sinh',{heal:10}]]
 ];
 const depth=[
   ['Độc kiếm',{power:85}],['Thiết tâm',{shield:12}],['Thông huyền',{power:40,qi:2}],
   ['Hồng nhật',{power:65,heal:5}],['Tuyết thành',{shield:8,qi:2}],['Mộc linh',{heal:8,shield:4}]
 ];
 const weave=[
   ['Hỏa kiếm',{power:55}],['Băng kiếm',{power:30,shield:3}],['Liễu kiếm',{power:25,heal:3}],
   ['Dung giáp',{power:20,shield:4}],['Hàn giáp',{shield:7}],['Đằng giáp',{shield:4,heal:3}],
   ['Tinh hỏa',{power:30,qi:1}],['Sương đài',{shield:4,qi:1}],['Linh tuyền',{heal:4,qi:1}]
 ];
 const index=(branch,ring)=>90+6*ring+branch;
 const tier=id=>id<6?0:id<19?1:2;
 const branch=id=>id<6?id:(id-7)%6;
 function effect({power,shield,qi,heal}){
   return [power&&'thêm '+power+'% công gốc',shield&&'dựng khiên bằng '+shield+'% máu tối đa',
     qi&&'nạp '+qi+' khí',heal&&'hồi '+heal+'% máu tối đa'].filter(Boolean).join(', ')
 }
 function star(i){
   const b=i%6,r=Math.floor((i-90)/6),start=b*15;
   const [name,bonus]=rings[r][b];
   const prereq=r===0?[start]:r===1?[i-6,start+2,start+8]:[i-6,start+14];
   const ids=r===0?[b]:r===1?[7+b,13+b]:[19+b,25+b];
   const text=triggers[r]+' khi dùng '+ids.map(StarSkills.name).join(' hoặc ')+', '+effect(bonus);
   return {i,b,k:15+r,name,text,prereq,level:r===0?0:r===1?b<3?3:5:6,cost:1}
 }
 function describe(id){
   if(id===6)return '';
   const b=branch(id),r=tier(id);
   if(!DaoTree.has(index(b,r)))return '';
   const [name,bonus]=rings[r][b];
   return '<small class="starOn">'+name+' · '+triggers[r]+', '+effect(bonus)+'.</small>'
 }
 function reward([name,bonus],b,m){
   const extra=Math.floor(s.atk*(bonus.power||0)/100);
   m.notes.push(name+(extra?' +'+extra+' sát thương gốc':''));
   if(bonus.shield)DaoWard.shield(b,s.max*bonus.shield/100,m.notes);
   if(bonus.qi)DaoPassives.charge(b,bonus.qi,m.notes,name);
   if(bonus.heal)DaoWard.recover(b,s.max*bonus.heal/100,m.notes,name);
   return extra
 }
 function link(id,previous){
   if(previous===undefined||previous===6||id===6||id===previous)return;
   const a=branch(previous),b=branch(id);
   if(a===b)return DaoTree.has(index(a,2))?depth[a]:null;
   const z=s.spirit26;
   const base=Math.min(a,b),field=Math.max(a,b);
   if(base!==z.base||field!==z.field+3||z.field<0)return;
   if(DaoTree.has(index(base,1))&&DaoTree.has(index(field,1)))return weave[base*3+z.field]
 }
 function preview(id,previous){
   const pair=link(id,previous);
   return pair?'<small class="starOn">'+pair[0]+' · Nối sau '+StarSkills.name(previous)+', '+effect(pair[1])+'.</small>':''
 }
 function guide(b,paths){
   const list=Array.from({length:3},(_,i)=>{
     const other=b<3?i+3:i;
     const [title,bonus]=weave[b<3?b*3+i:i*3+b-3];
     return '<li><b>'+paths[other][3]+' · '+title+'</b><p>'+effect(bonus)+'.</p></li>'
   });
   const [title,bonus]=depth[b];
   return '<details class="daoCombos"><summary>Nối hai Tinh chiêu · 4 cách</summary>'+
     '<p>Dùng hai Tinh chiêu khác nhau liên tiếp trong trận. Hợp chiêu ngắt chuỗi.</p>'+
     '<b>Cùng nhánh · '+title+'</b><p>Học Hộ mệnh của '+paths[b][3]+'. Nối hai chiêu cùng nhánh để '+effect(bonus)+'.</p>'+
     '<b>Khác nhánh</b><p>Học Chuyển tinh ở cả hai nhánh đang dùng. Nối chiêu theo thứ tự nào cũng được.</p><ul>'+list.join('')+'</ul></details>'
 }
 function cast(id,previous,b,m,result,hp,qi){
   const family=branch(id),r=tier(id);
   const trigger=r===0?qi<=2:r===1?qi>=3:hp*2<=s.max;
   if(trigger&&DaoTree.has(index(family,r)))result[0]+=reward(rings[r][family],b,m);
   const pair=link(id,previous);
   if(pair)result[0]+=reward(pair,b,m);
   return result
 }
 return {titles,index,star,describe,cast,preview,guide,link}
})();

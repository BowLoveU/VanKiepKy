'use strict';
const PetSchool=(()=>{
 const scents=['cỏ lau','vỏ thông','muối biển'],foods=['Khẩu phần','Gạo linh','Sen','Món ưa thích'];
 const foodKeys=['gardenFeed','gardenRice','gardenHerb','gardenTreat'];
 const habits=['Tìm đường','Canh gác'];
 const pets=()=>s.pack.bag.filter(Gear.isPet);
 const title=id=>Gear.items[id][0];
 const read=PetCare.read;
 const record=id=>(s.pack.care??={})[id]??=read(id);
 const duo=()=>s.pack.lesson;
 const busy=id=>duo()?.teacher===id||duo()?.child===id||s.pack.winter?.pet===id&&!s.pack.winter.awake;
 function valid(r){
  const p=r.pack,d=p.lesson,w=p.winter;
  const pet=i=>Gear.isPet(i)&&p.bag.includes(i)&&p.worn?.[5]!==i;
  if(d!==undefined&&(!d||!pet(d.child)||!pet(d.teacher)||d.child===d.teacher||!sane(d.skill,2)))return false;
  if(w!==undefined&&(!w||!Gear.isPet(w.pet)||!sane(w.at,r.age+1)||typeof w.awake!=='boolean'||typeof w.sealed!=='boolean'||!w.awake&&(!pet(w.pet)||[d?.teacher,d?.child].includes(w.pet))))return false;
  return Object.values(p.care||{}).every(c=>c&&
   (c.home===undefined||sane(c.home,3))&&(c.ill===undefined||sane(c.ill,r.age+1))&&
   (c.known===undefined||sane(c.known,r.age+1))&&(c.scent===undefined||sane(c.scent,3))&&
   (c.meal===undefined||sane(c.meal,4))&&(c.reserve===undefined||sane(c.reserve,1000000))&&
   (c.skills===undefined||Array.isArray(c.skills)&&c.skills.length===2&&c.skills.every(n=>sane(n,4))))
 }
 function loss(){
  const id=s.pack?.worn[5];
  if(!Gear.isPet(id))return;
  const c=record(id);c.home??=Road.here()%3;
  if(c.scent!==c.home)c.ill=s.age
 }
 const resting=c=>c.ill!==undefined&&s.age-c.ill<2;
 function annual(){
  const p=s.pack;if(!p)return;
  const d=duo();
  if(d){
   const c=record(d.child),marks=c.skills??=[0,0];
   if(++marks[d.skill]>=3){
    delete p.lesson;
    s.log[0].body+=' • '+title(d.child)+' học xong '+habits[d.skill]+'.'
   }
  }
 }
 // The deadline follows the owner's age. Stamp the letter after the island catches up.
 function endWinter(h){
  const w=s.pack?.winter;
  if(!w||s.age<w.at+2)return;
  const count=Math.min(w.awake&&!w.sealed?1:5,999999-h.store[2]);
  h.store[2]+=count;
  SeasonHome.letter(h,(w.awake?'Cứu đàn thú. ':'Giữ trọn hạt giống. ')+'Gieo lại '+count+' dược liệu.');
  delete s.pack.winter
 }
 function guard(id,atk){
  const c=read(id);return c.skills?.[1]===3?Math.floor(atk*.04):0
 }
 function available(id,k){
  return [read(id).stock||0,Haven.active()?s.haven?.store[1]||0:0,s.herb||0,s.coin][k]
 }
 function feed(){
  let count=0;
  for(const id of pets()){
   const c=read(id),k=c.meal;
   if(k===undefined||c.fed===s.age||resting(c)||PetCare.full(c)||available(id,k)-(k===3?20:1)<c.reserve)continue;
   if(PetCare.tend(id,foodKeys[k]))count++
  }
  return 'Theo khẩu phần · Đã cho '+count+' linh thú ăn.'
 }
 function lesson(id,skill){
  const mentor=Number(el('petMentor')?.value),c=read(id);
  if(!pets().includes(mentor)||id===mentor||read(mentor).bond<50||c.skills?.[skill]===3||
    [id,mentor].some(n=>resting(read(n))||s.pack.winter?.pet===n&&!s.pack.winter.awake))return;
  if([id,mentor].includes(s.pack.worn[5]))s.pack.worn[5]=-1;
  s.pack.lesson={child:id,teacher:mentor,skill};
  return title(mentor)+' dạy '+title(id)+' · '+habits[skill]+'.'
 }
 function act(action,id){
  const p=s.pack,c=read(id),w=p.winter;
  switch(action){
   case 'gardenSaveMeal':{
    const k=Number(el('petMeal')?.value),n=el('petReserve')?.valueAsNumber;
    if(!sane(k,4)||!sane(n,1000000))return 'Dự trữ từ 0 đến 999.999 đơn vị.';
    Object.assign(record(id),{meal:k,reserve:n});return 'Đã lưu khẩu phần cho '+title(id)+'.'
   }
   case 'gardenForgetMeal':delete c.meal;delete c.reserve;return 'Đã bỏ khẩu phần.';
   case 'gardenBatch':return feed();
   case 'gardenLearnPath':return lesson(id,0);
   case 'gardenLearnGuard':return lesson(id,1);
   case 'gardenPause':if(duo()){delete p.lesson;return 'Đã dừng học. Giữ số năm thực tập.'}return;
   case 'gardenSleep':
    if(w||busy(id)||resting(c)||!Haven.active()||!s.haven||s.haven.store[1]<2)return;
    if(p.worn[5]===id)p.worn[5]=-1;
    s.haven.store[1]-=2;p.winter={pet:id,at:s.age,awake:false,sealed:false};return 'Gửi hạt đến năm '+(s.age+2)+' tuổi.';
   case 'gardenWake':
    if(!w||w.awake||w.pet!==id)return;
    w.awake=true;s.haven.store[3]=Math.min(999999,s.haven.store[3]+2);return 'Đã cứu đàn thú trên đảo · +2 linh tủy.';
   case 'gardenSealSeeds':
    if(!w?.awake||w.sealed||s.haven.store[0]<4)return;
    s.haven.store[0]-=4;w.sealed=true;return 'Đã đóng hòm giữ hạt giống.';
   case 'gardenScent':{
    const scent=Number(el('petScent')?.value);if(!sane(scent,3))return;
    const a=record(id);a.home??=Road.here()%3;a.scent=scent;
    if(a.home!==scent)return title(id)+' còn lạ mùi. Thử vật khác.';
    delete a.ill;return title(id)+' nhận ra mùi quen, an tâm trở lại.'
   }
  }
 }
 function school(id,ids,c){
  const d=duo(),teachers=ids.filter(n=>n!==id&&read(n).bond>=50&&!resting(read(n))&&(s.pack.winter?.pet!==n||s.pack.winter.awake));
  const picker=teachers.length?'<label>Thú dạy <select id="petMentor">'+teachers.map(n=>'<option value="'+n+'"'+(d?.teacher===n?' selected':'')+'>'+title(n)+'</option>').join('')+'</select></label>':'Cần một thú khác có 50 thân thiết.';
  const b=(key,label,off)=>btn('garden'+key+':'+id,label,'','',off);
  const studying=d?'<p>'+title(d.teacher)+' dạy '+title(d.child)+' · '+habits[d.skill]+'</p>'+b('Pause','Dừng học'):'';
  return '<b>Học cùng bạn</b>'+studying+'<p>Cần 3 năm tuổi mỗi kỹ năng. Cả hai tạm rời đội. Đổi thầy chỉ giữ năm đã học. Tìm đường thêm 4 thân thiết mỗi chuyến, Canh gác cộng 4% công khi đánh tiếp.</p>'+picker+
   '<div>'+habits.map((name,k)=>b(k?'LearnGuard':'LearnPath',name+' · '+(c.skills?.[k]||0)+'/3',!teachers.length||c.skills?.[k]===3||resting(c)||s.pack.winter?.pet===id&&!s.pack.winter.awake)).join('')+'</div>'
 }
 function winter(id,c){
  if(!Haven.active()||!s.haven)return '';
  const w=s.pack.winter,b=(key,label,off)=>btn('garden'+key+':'+id,label,'','',off);
  let note='Dùng 2 gạo linh. Thú rời đội 2 năm tuổi để giữ 5 dược liệu. Đánh thức sớm cứu đàn được 2 linh tủy nhưng chỉ còn 1 dược liệu nếu chưa đóng hòm.';
  if(w)note=title(w.pet)+' giữ hạt đến '+(w.at+2)+' tuổi · '+(w.awake?(w.sealed?'Đã đóng hòm.':'Đã cứu đàn, cần đóng hòm.'):'Đang ngủ đông.');
  return '<b>Người giữ mùa đông</b><p>'+note+'</p>'+(!w?b('Sleep','Gửi hạt · 2 gạo',busy(id)||resting(c)||s.haven.store[1]<2):!w.awake?b('Wake','Đánh thức · cứu đàn',w.pet!==id):!w.sealed?b('SealSeeds','Đóng hòm · 4 vật tư',s.haven.store[0]<4):'')
 }
 function panel(id,ids){
  const c=read(id),b=(key,label)=>btn('garden'+key+':'+id,label),home=c.home??Road.here()%3;
  const meals=foods.map((name,k)=>'<option value="'+k+'"'+(c.meal===k?' selected':'')+'>'+name+' · có '+available(id,k)+'</option>').join('');
  const aromas=scents.map((name,k)=>'<option value="'+k+'"'+(c.scent===k?' selected':'')+'>'+name+'</option>').join('');
  return '<details class="seasonHome"><summary>Chăm đàn và học cùng bạn</summary><div class="homeGrid petLessons"><section><b>Khẩu phần · '+title(id)+'</b><p>Đã lưu '+ids.filter(n=>read(n).meal!==undefined).length+' khẩu phần. Bỏ qua thú đã no, đang dưỡng bệnh hoặc không đủ dự trữ.</p>'+
    '<label>Thức ăn của '+title(id)+' <select id="petMeal">'+meals+'</select></label><label>Giữ lại ít nhất (món ưa thích tính bằng linh thạch) <input id="petReserve" type="number" min="0" max="999999" value="'+(c.reserve||0)+'"></label><div>'+b('SaveMeal','Lưu khẩu phần')+(c.meal!==undefined?b('ForgetMeal','Bỏ khẩu phần'):'')+b('Batch','Cho cả đàn ăn')+'</div>'+
    '</section><section><b>Mùi nhà · '+(resting(c)?'Dưỡng bệnh':'Khỏe mạnh')+'</b><p>'+['Tuổi nhỏ nô đùa bên bãi bồi.','Lớn lên dưới rặng cây lá kim.','Quen sóng vỗ ngoài khơi.'][home]+' Mùi quen giúp hồi phục ngay sau trận thua, nếu không cần nghỉ 2 năm.</p><label>Đặt trong chuồng <select id="petScent">'+aromas+'</select></label>'+b('Scent','Đặt vật quen')+
    '</section><section>'+school(id,ids,c)+'</section>'+(Haven.active()?'<section>'+winter(id,c)+'</section>':'')+'</div></details>'
 }
 function greet(id){
  const c=record(id),wait=s.age-(c.known??s.age);
  c.known=s.age;c.home??=Road.here()%3;
  if(wait<3)return;
  const part=[30,51,188,190].includes(id)?'wing':[32,33,191].includes(id)?'head':id===193?'fin':'ear';
  const trust=c.bond>=50||c.scent===c.home;
  const gesture={wing:'khép cánh.',ear:'hạ tai.',head:'cúi đầu.',fin:'vẫy vây.'};
  return {id,part,trust,label:title(id)+(trust?' nhận ra chủ, ':' còn dè chừng, ')+gesture[part]}
 }
 // Joints refer to the existing emblem's own viewBox. Never modify the worn avatar.
 const joints={
  28:[[3,3,-22,-17,48]],30:[[1,1,13,9,31],[3,5,12,6,-34]],
  32:[[2,4,-6,-7,-14],[6,8,-6,-7,-14]],33:[[5,7,-22,17,-12]],
  51:[[1,2,3,6,0,.54]],188:[[0,1,1,4,0,.55]],190:[[2,2,-4,5,25]],
  191:[[2,2,-22,-3,-12]],193:[[2,2,1,8,-38]]
 };
 // Ears sharing a path with the head are cut along the attachment, then pivoted independently.
 const ears={
  29:[4,6,-31,-16,-9,-16],31:[2,2,-27,-32,-16,-30],
  52:[3,3,-30,-22,-3,-22],189:[1,2,-18,-11,-6,-11],192:[2,2,-28,-12,-10,-13]
 };
 function articulate(svg,event,duration){
  const base=svg?.querySelector('g');if(!base)return;
  const paths=Array.from(base.children);
  const make=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag);
  function pivot(node,x,y,angle,width=1){
   node.dataset.gesture=event.part;
   const box=node.getBBox();
   node.style.transformBox='fill-box';node.style.transformOrigin=(x-box.x)+'px '+(y-box.y)+'px';
   const pose='rotate('+angle+'deg) scale('+width+','+(event.part==='wing'?.7:1)+')';
   node.animate([{transform:'none'},{offset:.27,transform:'rotate('+(-angle*.14)+'deg)'},{offset:.55,transform:pose},{offset:.78,transform:pose},{transform:'none'}],{duration,easing:'ease-in-out'})
  }
  function group(a,b){
   const node=make('g');base.insertBefore(node,paths[a]);node.append(...paths.slice(a,b+1));return node
  }
  for(const [a,b,...motion] of joints[event.id]||[])pivot(group(a,b),...motion);
  const ear=ears[event.id];if(!ear)return;
  const [a,b,lx,ly,rx,ry]=ear,mid=(lx+rx)/2;
  const head=group(a,b),defs=make('defs');svg.prepend(defs);
  const region=(left,right,y)=>'M'+left+' -50H'+right+'V'+y+'H'+left+'Z';
  const left=region(-50,mid,ly),right=region(mid,50,ry);
  function clip(node,id,d){
   const layer=make('clipPath'),path=make('path');layer.id='gardenEar'+id;
   path.setAttribute('d',d);path.setAttribute('clip-rule','evenodd');layer.append(path);defs.append(layer);
   node.setAttribute('clip-path','url(#'+layer.id+')')
  }
  for(const [side,x,y,tilt] of [[left,lx,ly,-19],[right,rx,ry,26]]){
   const piece=head.cloneNode(true);head.before(piece);clip(piece,tilt,side);pivot(piece,x,y,tilt)
  }
  clip(head,0,'M-55 -55H55V55H-55Z'+left+right)
 }
 function reunion(event){
  if(!event)return;
  const pet=app.querySelector('.petLane0 span');if(!pet)return;
  const note=app.querySelector('.petMeadow p');note.setAttribute('role','status');note.textContent=event.label;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.fx==='low')return;
  const duration=event.trust?890:1450;
  articulate(pet.querySelector('svg'),event,duration);
  pet.animate([{transform:'translateX(-18px)'},{transform:'translateX(-16px) translateY(-2px)'},{transform:'translateX(-7px) translateY(3px)'},{transform:'none'}],{duration,easing:'ease-in-out'})
 }
 return {act,panel,resting,busy,valid,loss,annual,endWinter,greet,reunion,guard}
})();

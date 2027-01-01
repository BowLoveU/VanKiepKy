'use strict';
// One companion per species in the bag. The character's age, never the inner clock, renews each activity.
const PetCare=(()=>{
 const treats={
   28:'Quả thanh mai',29:'Cá nướng lá sen',30:'Hạt sen tuyết',31:'Thịt nai khô',32:'Cá ngân hà',33:'Rong ngọc',
   51:'Hạt ngô đồng',52:'Sườn nướng mật',188:'Cá chớp bạc',189:'Cánh đào non',190:'Quả trúc xanh',
   191:'Măng đá',192:'Táo lửa',193:'Tảo ánh sao'
 };
 const branches={fang:'Liệt Nha',guard:'Hộ Tâm'};
 const needs=[3,5,7];
 const next=c=>needs[c.blood||0]||0;
 const full=c=>c.bond>=100&&(c.nutrition||0)>=next(c);
 const read=id=>s?.pack?.care?.[id]??{bond:0,fed:-1,trained:-1,trip:-1,branch:'',awake:false};
 function valid(r){
   if(!PetSchool.valid(r))return false;
   const care=r.pack.care;
   if(care===undefined)return true;
   if(!care||typeof care!=='object'||Array.isArray(care)||!Array.isArray(r.pack.bag))return false;
   return Object.entries(care).every(([key,c])=>{
     const id=Number(key);
     return String(id)===key&&Gear.isPet(id)&&r.pack.bag.includes(id)&&!!c&&sane(c.bond,101)&&
       ['fed','trained','trip'].every(k=>c[k]===-1||sane(c[k],r.age+1))&&
       (c.branch===''||c.bond===100&&['fang','guard'].includes(c.branch))&&
       (c.auto===undefined||typeof c.auto==='boolean')&&(c.stock===undefined||sane(c.stock,31))&&
       (c.played===undefined||sane(c.played,r.age+1))&&
       (c.blood===undefined||sane(c.blood,4))&&(c.nutrition===undefined||sane(c.nutrition,next(c)+1))&&
       typeof c.awake==='boolean'&&(!c.awake||!!c.branch&&r.level>=4)
   })
 }
 function gain(id,field,n,activity,quiet=false){
   const c=read(id),amount=Math.min(n,100-c.bond);
   c[field]=s.age;c.bond+=amount;
   (s.pack.care??={})[id]=c;
   const points=field==='fed'?Math.min(n/10,next(c)-(c.nutrition||0)):0;
   if(points)c.nutrition=(c.nutrition||0)+points;
   const note=activity+' · Thân thiết +'+amount+' ('+c.bond+'/100)'+(points?' · Dinh dưỡng +'+points:'')+(c.bond===100&&!c.branch?' · Có thể chọn kỹ năng':'');
   if(!quiet)log(Gear.items[id][0],note);
   return note
 }
 function travel(){
   const id=s.pack?.worn[5];
   if(!Gear.isPet(id))return;
   const c=read(id);
   if(c.bond<100&&c.trip!==s.age)gain(id,'trip',c.skills?.[0]===3?16:12,'Cùng du ngoạn')
 }
 const rate=(branch,awake)=>branch==='fang'?(awake?25:15):(awake?5:3);
 function effect(branch,awake){
   const n=rate(branch,awake);
   return branch==='fang'?'Cộng '+n+'% công vào sát thương gốc khi đánh tiếp.':'Hồi '+n+'% sinh lực tối đa cho chủ nhân khi đánh tiếp.'
 }
 function summary(id){
   const c=read(id);
   return c.branch?branches[c.branch]+(c.awake?' thức tỉnh':'')+' · '+effect(c.branch,c.awake):'Thân thiết '+c.bond+'/100'
 }
 function strike(id,atk){
   const {branch,awake,blood=0}=read(id);
   const bonus=Math.floor(atk*blood*5/100)+PetSchool.guard(id,atk),name=[branches[branch],blood?'Tinh huyết '+blood:''].filter(Boolean).join(' · ');
   if(!branch)return {damage:bonus,heal:0,name};
   const fang=branch==='fang',amount=Math.floor((fang?atk:s.max)*rate(branch,awake)/100);
   return {damage:bonus+(fang?amount:0),heal:fang?0:amount,name}
 }
 function options(id){
   const c=read(id),rice=Haven.active()?s.haven?.store[1]||0:0;
   const fed=c.fed===s.age,trained=c.trained===s.age,on=s.pack.worn[5]===id;
   return [
     ['careRice','Gạo linh','1 gạo linh · Có '+rice,10,fed||rice<1,()=>s.haven.store[1]--],
     ['careHerb','Sen','1 sen · Có '+(s.herb||0),10,fed||!s.herb,()=>s.herb--],
     ['careTreat',treats[id],'20 linh thạch · Ưa thích',20,fed||s.coin<20,()=>s.coin-=20],
     ['careTrain','Luyện phối hợp',!on?'Cần trang bị':trained?'Đã luyện năm nay':'Miễn phí',8,!on||trained,()=>{}]
   ]
 }
 function annual(){
   PetSchool.annual();
   for(const key of Object.keys(s.pack?.care||{})){
     const id=Number(key),c=read(id);
     if(c.auto&&c.stock&&c.fed!==s.age&&!full(c)&&!PetSchool.resting(c)){
       c.stock--;gain(id,'fed',10,'Tự ăn',true)
     }
   }
 }
 function tend(id,action){
   const c=read(id);
   let text;
   if(action==='gardenAuto'){
     c.auto=!c.auto;text=c.auto?'Sẽ tự ăn từ năm sau.':'Đã tắt tự cho ăn.'
   }else if(action==='gardenStock'&&s.coin>=45&&(c.stock||0)<=25&&!full(c)){
     s.coin-=45;c.stock=(c.stock||0)+5;text='Mua 5 khẩu phần · −45 linh thạch'
   }else if(action==='gardenRise'&&next(c)&&(c.nutrition||0)>=next(c)&&s.coin>=60*((c.blood||0)+1)){
     c.blood=(c.blood||0)+1;c.nutrition=0;s.coin-=60*c.blood;
     text='Tinh huyết bậc '+c.blood+' · −'+60*c.blood+' linh thạch'
   }else if(action==='gardenPlay'&&c.bond<100&&c.played!==s.age){
     return gain(id,'played',4,'Đùa với chuông gió')
   }else if(action==='gardenFeed'&&c.stock&&c.fed!==s.age&&!full(c)){
     c.stock--;return gain(id,'fed',10,'Dùng khẩu phần')
   }else if(!full(c)){
     const row=options(id).slice(0,3).find(a=>'garden'+a[0].slice(4)===action);
     if(!row||row[4])return;
     row[5]();return gain(id,'fed',row[3],row[1])
   }
   if(!text)return;
   (s.pack.care??={})[id]=c;
   log(Gear.items[id][0],text);
   return text
 }
 function available(c){
   if(!c||c.bond!==100||c.awake)return [];
   if(c.branch)return Ferry.active()&&Ferry.balance()>=2?['awake']:[];
   return s.coin>=100?Object.keys(branches):[]
 }
 function choose(id,kind){
   const c=read(id),upgrade=kind==='awake';
   if(!available(c).includes(kind))return;
   if(upgrade){s.ferry.jade-=2;c.awake=true}
   else{s.coin-=100;c.branch=kind}
   const note=summary(id)+' · Đã dùng '+(upgrade?'2 Thiên ngọc':'100 linh thạch');
   log(Gear.items[id][0],note);
   return note
 }
 function actions(id,c){
   const row=([key,title,cost,n,off])=>btn(key+':'+id,'<span><b>'+title+'</b><small>'+cost+'</small></span><strong>+'+Math.min(n,100-c.bond)+'</strong>','','careAction',off);
   const list=options(id),went=c.trip===s.age;
   return '<h3>Cho ăn <small>'+(c.fed===s.age?'Đã ăn năm nay':'Chọn một món mỗi năm')+'</small></h3>'+
     '<div class="careFood">'+list.slice(0,3).map(row).join('')+'</div>'+
     '<h3>Đồng hành <small>Mỗi việc một lần mỗi năm</small></h3>'+row(list[3])+
     '<div class="careTrip"><b>Du ngoạn</b> · '+(went?'Đã đi cùng năm nay':s.pack.worn[5]===id?'Cùng đi hết cuộc gặp để nhận +'+Math.min(c.skills?.[0]===3?16:12,100-c.bond)+'.':'Trang bị để đi cùng và nhận +'+Math.min(c.skills?.[0]===3?16:12,100-c.bond)+'.')+'</div>'
 }
 function skills(id,c,kind){
   if(kind){
     const upgrade=kind==='awake',branch=upgrade?c.branch:kind;
     return '<h3>'+(upgrade?'Thức tỉnh ':'Chọn ')+branches[branch]+'?</h3><p>'+effect(branch,upgrade)+'</p><p>'+
       (upgrade?'Tốn 2 Thiên ngọc.':'Tốn 100 linh thạch. Không thể đổi nhánh trong kiếp này.')+'</p><div class="careChoices">'+
       btn('petCare:'+id,'Hủy')+btn('careConfirm:'+id,'Xác nhận','','primary')+'</div>'
   }
   if(!c.branch){
     const skill=(key,branch)=>btn(key+':'+id,'<span><b>'+branches[branch]+'</b><small>'+effect(branch,false)+'</small></span>','','careAction',!available(c).includes(branch));
     return '<h3>Chọn một kỹ năng</h3><p>Linh thú giữ chiêu gốc. Chọn thêm một hiệu ứng cho đòn đánh tiếp. Mỗi kiếp chỉ chọn một lần.</p>'+
       skill('careFang','fang')+skill('careGuard','guard')+'<p>Phí 100 linh thạch'+(s.coin<100?' · Còn thiếu '+(100-s.coin):'')+'</p>'
   }
   const title=branches[c.branch]+(c.awake?' · Đã thức tỉnh':'');
   return '<h3>'+title+'</h3><p>'+effect(c.branch,c.awake)+'</p>'+(c.awake?'':'<h3>Thức tỉnh <small>Từ bậc 5/7</small></h3><p>'+effect(c.branch,true)+'</p>'+
     btn('careAwake:'+id,'Thức tỉnh · 2 Thiên ngọc','shard','primary',!available(c).includes('awake')))
 }
 function show(id,draw,note='',kind=''){
   const c=read(id),name=Gear.items[id][0],on=s.pack.worn[5]===id;
   const heading='<header><span class="careArt">'+Gear.gem(4,id)+'</span><div><small>'+(on?'Đang đồng hành':'Trong túi')+' · '+s.age+' tuổi</small><h3>'+name+'</h3>'+
     '<div class="careScore">Thân thiết <b>'+c.bond+'/100</b></div><progress aria-label="Thân thiết" value="'+c.bond+'" max="100"></progress></div></header>';
   const wallet=s.coin.toLocaleString('vi-VN')+' linh thạch'+(Ferry.active()?' · '+Ferry.balance()+' Thiên ngọc':'');
   const hint=c.bond<100?'Đạt 100 điểm để chọn Liệt Nha hoặc Hộ Tâm.':'Đã đạt mức thân thiết tối đa.';
   modal='petCare';
   draw('Chăm sóc','<section class="inventory15 petCare" data-confirm="'+kind+'">'+heading+'<p role="status">'+(note||hint)+'</p>'+
     (c.bond<100?actions(id,c):skills(id,c,kind))+'<footer>'+btn('careBack:'+id,'Linh thú','back')+'<small>'+wallet+'</small></footer></section>')
 }
 const prompts={careFang:'fang',careGuard:'guard',careAwake:'awake'};
 function go(action,id,selected,draw){
   if(action!=='petCare'&&!action.startsWith('care'))return false;
   if(!dlg.open||!alive()||s.battle||selected!==id||!Gear.isPet(id)||!s.pack.bag.includes(id))return true;
   const box=dlg.querySelector('.petCare');
   if(action==='petCare'&&(modal==='gear'||modal==='petCare'))show(id,draw);
   else if(modal==='petCare'&&box){
     const c=read(id),kind=box.dataset.confirm;
     if(action==='careBack')Gear.open(5,id);
     else if(kind){
       if(action==='careConfirm'){
         const note=choose(id,kind);
         if(note){save();render();show(id,draw,note)}
       }
     }else if(c.bond===100){
       const next=prompts[action];
       if(available(c).includes(next))show(id,draw,'',next)
     }else{
       const row=options(id).find(a=>a[0]===action);
       if(!row||row[4])return true;
       row[5]();
       const note=gain(id,action==='careTrain'?'trained':'fed',row[3],row[1]);
       save();render();show(id,draw,note)
     }
   }
   return true
 }
 function ready(id){
   const choices=available(s.pack?.care?.[id]);
   return Object.keys(prompts).filter(action=>choices.includes(prompts[action]))
 }
 return {read,valid,travel,summary,strike,go,ready,annual,tend,next,options,full}
})();

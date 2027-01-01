'use strict';
// The roster is regenerated from the persistent house number. Only promotions and new ties need saving.
const Lineage=(()=>{
 const clans='Lâm Tống Ninh Quách Thẩm Ngô Lý Vương Triệu Tề Diệp Chung Cố Tạ Tần Đường Nhiếp Mộ Phó Hàn Dư Hồ Chu Phùng Phan Ôn Mạnh Sở Trịnh Trần'.split(' ');
 const middle='Tử Vân Trúc Thanh Như Hoài Ngọc Thiên Cảnh Yến Tịnh Thiếu Bạch Vô Minh'.split(' ');
 const given='Hành Sương Hòa Lăng Ảnh Nghi Giang Cầm Nam Đình Lam Uyển Viễn Châu Lạc Khê Chỉ Vũ'.split(' ');
 const paths=['Dược sư','Trận sư','Kiếm sư'],focus=new WeakMap();
 function name(id,k){
   const n=((id*80+k)*211+963)%(30*15*18);
   return clans[n%30]+' '+middle[Math.floor(n/30)%15]+' '+given[Math.floor(n/450)]
 }
 function valid(x){
   if(!x)return true;
   const seats=x.chairs;
   if(seats!==undefined&&(!Array.isArray(seats)||seats.length>4||!seats.every(a=>Array.isArray(a)&&a.length===2&&sane(a[0],80)&&sane(a[1],4))))return false;
   return (x.teacher===undefined||sane(x.teacher,80)&&x.mentor>=0&&typeof x.innerHeir==='boolean')
 }
 function roster(h=Houses.mine(),x=s.order20.hall29){
   const count=h.people-1,elders=2+h.tier+(h.id%2),start=elders+2;
   const members=Array.from({length:count},(_,k)=>{
     const mix=h.id*17+k*31;
     const rank=k===0?4:k<start?3:k<start+Math.ceil((count-start)*.34)?2:k<start+Math.ceil((count-start)*.73)?1:0;
     const seat=x?.chairs?.find(a=>a[0]===k)?.[1]??(rank===4&&Houses.seat(s.order20)===4?3:rank);
     const guest=k===elders+1,skill=mix%3;
     return {k,name:name(h.id,k),rank:seat,guest,title:guest?'Khách khanh':Houses.seats[seat],skill,power:12+6*h.tier+seat*9+mix%13,seed:mix}
   });
   const teachers=members.filter(v=>v.rank>=3&&!v.guest),mySeat=Houses.seat(s.order20);
   for(const t of teachers){
     const students=members.filter(v=>v.rank===2&&v.k!==x?.teacher&&teachers[(v.k+h.id)%teachers.length]===t);
     t.heir=students.length>1&&!(x?.teacher===t.k&&x.innerHeir)?students.pop():null;
     if(t.heir)t.heir.title=Houses.offices[t.rank];
     t.class=students;
     t.slots=Math.max(1+t.rank+(t.seed%2),students.length);
     if(x?.teacher===t.k){
       const me={name:s.name,k:80};
       if(x.innerHeir)t.heir=me;
       else t.class.push(me)
     }
   }
   const formerTeacher=members.find(v=>v.k===x?.teacher&&v.rank<3);
   if(formerTeacher){
     const me={name:s.name,k:80};
     formerTeacher.class=x.innerHeir?[]:[me];formerTeacher.heir=x.innerHeir?me:null;
     formerTeacher.slots=formerTeacher.class.length;
   }
   const pupil=x.apprentice>=0?{name:['Thạch An','Linh San','Diệp Tranh'][x.apprentice]}:null;
   members.push({k:80,name:s.name,rank:mySeat,title:Houses.title(s.order20),skill:x.mentor>=0?x.mentor:0,power:s.atk,seed:h.id,
     class:pupil&&!x.passed?[pupil]:[],heir:x.passed?pupil:null,slots:mySeat>=3||pupil?1:0});
   return members
 }
 function portrait(n){
   const color=['#70609a','#a53f34','#337f73','#95622e','#33597c','#734355'][n%6];
   const hat=['M25 32L10 18 25 4 40 18Z','M12 20L16 4 34 4 38 20Z','M1 20Q24 0 49 20L25 22Z','M12 23Q8 1 25 3Q42 1 38 23Z'][n%4];
   const braid=n%3===0?'<path d="M11 19Q6 34 13 42L19 33H31L38 43 39 19Z" fill="#20212b"/>':'';
   return '<svg class="lineageFace" aria-hidden="true" viewBox="0 0 50 55"><circle cx="25" cy="28" r="24" fill="'+color+'" opacity=".32"/>'+braid+
    '<path fill="'+color+'" stroke="#e4bc72" d="M3 53Q5 36 25 35Q45 36 47 53Z"/><path stroke="#f6ddb0" stroke-width="3" d="M16 37L31 53M34 37L20 53"/><ellipse fill="#e9b989" cx="25" cy="24" rx="12" ry="14"/><path fill="#22212b" d="'+hat+'"/><path stroke="#2b1c1e" stroke-width="1.7" d="M17 25h5m6 0h5m-10 7h4"/><circle fill="#ffe2a1" cx="25" cy="15" r="3"/></svg>'
 }
 function tree(x){
   const rows=roster(),chief=rows.find(v=>v.rank===4);
   const pick=rows.find(v=>v.k===focus.get(x))||rows.find(v=>v.k===x.teacher)||chief;
   const node=v=>'<button type="button" class="lineageNode" aria-haspopup="dialog" data-do="housePerson:'+v.k+'" aria-pressed="'+(v.k===pick.k)+'">'+portrait(v.seed)+'<span><b>'+esc(v.name)+'</b><small>'+v.title+(v.k===80?' · Ta':'')+'</small></span></button>';
   const assigned=new Set();
   function pupilsOf(teacher){
     const ties=[...(teacher.heir?[teacher.heir]:[]),...(teacher.class||[])];
     if(!ties.length||ties.every(p=>p.k===80&&Houses.seat(s.order20)>=3))return '';
     return '<ul class="lineagePupils">'+ties.map(person=>{
       const pupil=rows.find(v=>v.k===person.k&&v.rank<3);
       if(pupil)assigned.add(pupil.k);
       if(person.k===80&&!pupil)return '';
       const heir=person===teacher.heir;
       const title=heir&&teacher.rank>=3?Houses.offices[teacher.rank]:'Quan môn';
       const child=pupil?node(pupil):'<span>'+esc(person.name)+' · '+(heir?title:'Đệ tử')+'</span>';
       return '<li'+(heir?' class="lineageHeir"':'')+'>'+child+'</li>'
     }).join('')+'</ul>'
   }
   const direct=pupilsOf({...chief,class:[]});
   const other=pupilsOf({...chief,heir:null});
   const disciples=other?'<li class="lineageBranch"><div class="lineageSchool">Đệ tử Tông chủ</div>'+other+'</li>':'';
   const branches=rows.filter(v=>v.rank===3||v.k===x.teacher&&v.rank<3).map(teacher=>{
     assigned.add(teacher.k);
     return '<li class="lineageBranch">'+node(teacher)+pupilsOf(teacher)+'</li>'
   }).join('');
   const unassigned=[2,1,0].map(i=>{
     const people=rows.filter(v=>v.rank===i&&!assigned.has(v.k));
     return people.length?'<details><summary>'+Houses.seats[i]+' chưa thuộc nhánh · '+people.length+' người</summary><div class="treeRank">'+people.map(node).join('')+'</div></details>':''
   }).join('');
   return '<section class="houseTree"><h3>Phả hệ · '+esc(Houses.mine().name)+'</h3>'+
     profile(pick,x)+
     '<div class="lineageCrown">'+node(chief)+direct+'</div><ul class="lineageBranches">'+branches+disciples+'</ul>'+unassigned+
     '<details><summary>Quan môn và quyền dự bị</summary><p>Trưởng lão dự bị được đổi sớm bản vẽ bậc Trưởng lão. Tông chủ dự bị còn được đổi công pháp Địa phẩm. Dự bị phải thắng đấu thăng tiến để nhận ghế Trưởng lão và quyền bỏ phiếu.</p>'+
     '<p>Đệ tử học công pháp bản môn. Việc trực thêm 10 linh thạch và 2 cống hiến. Xong ủy thác thường thêm 3 vật tư vào kho. Quan môn hưởng gấp đôi phần thêm và có bổng riêng ở Đổi thưởng.</p></details></section>'
 }
 function profile(pick,x){
   const pupils=pick.class||[],left=(pick.slots||0)-pupils.length,can=Houses.seat(s.order20)===2&&x.mentor<0&&pick.k!==80;
   const noMore=pick.k===80&&(pick.heir||pick.rank<3)||pick.k===x.teacher&&pick.rank<3;
   const places=noMore?'':left?'Còn '+left+' chỗ':'Đã đủ';
   const canTeach=pick.rank>=3&&!pick.guest;
   const showTies=canTeach||pick.k===80&&pick.slots||pick.k===x.teacher;
   const slots=showTies?'<div class="lineageSlots"><b>Đệ tử · '+pupils.length+'/'+pick.slots+'</b>'+
     (pupils.length?'<ul>'+pupils.map(p=>'<li>'+esc(p.name)+'</li>').join('')+'</ul>':'')+(places?'<small>'+places+'</small>':'')+
     '<b>Quan môn</b><small>'+(pick.heir?esc(pick.heir.name):pick.k===80?'Truyền y bát ở học lực 80':canTeach?'Còn một chỗ':'Chưa truyền y bát')+'</small></div>':
     '<p>'+(pick.guest?'Khách khanh chỉ giảng đạo, không thu đệ tử.':'Chỉ Trưởng lão và Tông chủ thu đệ tử.')+'</p>';
   const teaching=canTeach&&pick.k!==80?(can?'<div class="row wrap">'+btn('houseStudy:'+pick.k,'Xin bái sư','book','primary',!left)+
     btn('houseHeir:'+pick.k,'Xin làm '+Houses.offices[pick.rank]+' · 60 cống hiến','crown','',s.order20.credit<60)+'</div>':
     '<small>'+(x.mentor>=0?'Đã có sư phụ. Mỗi người chỉ bái sư một lần.':'Chỉ đệ tử Nội môn mới được xin học.')+'</small>'):'';
   return '<article class="personCard" role="dialog" popover="auto" tabindex="-1" aria-labelledby="lineageSelection"><button class="personClose" type="button" data-do="houseDismiss" aria-label="Đóng hồ sơ">×</button><div class="personProfile">'+portrait(pick.seed)+'<div><h3 id="lineageSelection">'+esc(pick.name)+'</h3><small>'+pick.title+' · '+paths[pick.skill]+' · Công lực '+pick.power+'</small></div></div>'+
     '<div class="personDescendants">'+slots+teaching+'</div></article>'
 }
 function go(x,id,key,ask){
   if(id==='houseDismiss'){app.querySelector('.personCard')?.hidePopover();return}
   const p=roster().find(v=>v.k===key);if(!p)return;
   if(id==='housePerson'){
     focus.set(x,key);
     const treeRoot=app.querySelector('.houseTree'),button=treeRoot.querySelector('[data-do="housePerson:'+key+'"]');
     const template=document.createElement('template');
     template.innerHTML=profile(p,x);
     const card=template.content.querySelector('.personCard');
     treeRoot.querySelector('.personCard').replaceWith(card);
     for(const node of treeRoot.querySelectorAll('.lineageNode'))node.setAttribute('aria-pressed',node===button);
     button?.focus({preventScroll:true});
     card.showPopover();
     card.focus({preventScroll:true});return
   }
   const heir=id==='houseHeir',g=s.order20;
   if(!heir&&id!=='houseStudy')return;
   if(p.k===80||p.rank<3||p.guest||Houses.seat(g)!==2||x.mentor>=0||(heir?g.credit<60:p.class.length>=p.slots))return;
   app.querySelector('.personCard')?.hidePopover();
   const succession='Nộp 60 cống hiến để nhận ấn quan môn và trở thành '+Houses.offices[p.rank]+'. '+(p.heir?esc(p.heir.name)+' trở về Nội môn.':'');
   ask('Bái '+p.name+' làm sư phụ?',paths[p.skill]+' · Học '+Dao.names[Orders.schoolBook()]+' · '+(heir?succession:'Không mất cống hiến.')+' Mỗi lần ở phái chỉ được chọn một thầy.','Dâng trà',()=>{
     if(s.order20!==g||x!==g.hall29||x.mentor>=0||Houses.seat(g)!==2||!Desk.is('guild')||x.page!==2||heir&&g.credit<60)return;
     const current=roster().find(v=>v.k===key);
     if(current?.rank!==p.rank||current.guest||current.heir?.k!==p.heir?.k||!heir&&current.class.length>=current.slots)return;
     tradeOnce(()=>{
       if(heir)g.credit-=60;
       x.mentor=p.skill;x.teacher=key;x.innerHeir=heir;
       const book=Orders.schoolBook();
       if(!Dao.owned().includes(book))Dao.findBook(book);
       log('Bái sư · '+p.name,heir?'Nhận ấn quan môn · '+Houses.title(g)+'.':'Được nhận làm đệ tử.');return true
     });render()
   })
 }
 return {tree,valid,go,roster,portrait}
})();

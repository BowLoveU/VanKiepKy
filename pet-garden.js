'use strict';
const PetGarden=(()=>{
 let owner,selected;
 const title=id=>Gear.items[id][0];
 function current(pack,ids){
   if(owner!==pack||!ids.includes(selected)){
     owner=pack;
     selected=ids.includes(pack.worn[5])?pack.worn[5]:ids[0]
   }
   return selected
 }
 function meadow(ids,id){
   const visible=[id,...ids.filter(n=>n!==id)].slice(0,4);
   const figures=visible.map((n,j)=>`<button data-do="gardenPick:${n}" class="gardenPet petLane${j}" aria-label="Gọi ${title(n)}" aria-pressed="${n===id}">
     <span>${Avatar24.emblem(n)||Gear.gem(4,n)}</span></button>`).join('');
   const roster=ids.map(n=>`<button data-do="gardenPick:${n}" aria-pressed="${n===id}">${title(n)}${s.pack.worn[5]===n?' · Đồng hành':''}</button>`).join('');
   return `<div class="petMeadow">${figures}<p>${title(id)} · ${PetCare.read(id).fed===s.age?'Đã ăn':'Chưa ăn năm nay'}</p></div>
     <div class="gardenRoster" aria-label="Chọn linh thú">${roster}</div>`
 }
 function menu(id,c){
   const fed=c.fed===s.age,stock=c.stock||0,blood=c.blood||0,need=PetCare.next(c);
   const full=PetCare.full(c),points=c.nutrition||0;
   const act=(key,label,off,cls='')=>btn('garden'+key+':'+id,label,'',cls,off);
   const foods=PetCare.options(id).slice(0,3).map(([key,name,cost,n,off])=>act(key.slice(4),'<b>'+name+'</b><small>'+cost+' · +'+n/10+' dinh dưỡng</small>',off||full)).join('');
   const promote=need?act('Rise','Thăng bậc · '+60*(blood+1)+' linh thạch',points<need||s.coin<60*(blood+1),'primary'):'';
   const bond=c.bond<100?act('Play',c.played===s.age?'Đã chơi năm nay':'Chơi chuông gió · +4',c.played===s.age):'';
   return `<div class="petMenus"><div class="gardenHeadline"><h3>${title(id)}</h3><b>${Gear.tier[Gear.items[id][2]]}</b></div>
     <div class="gardenLine"><b>Thân thiết · ${c.bond}/100</b><progress aria-label="Thân thiết" max="100" value="${c.bond}"></progress></div>
     <div class="gardenActions">${bond}${act('Care',c.bond<100?'Luyện phối hợp':'Kỹ năng',false)}${act('Gear',PetSchool.busy(id)?'Tạm rời đội':s.pack.worn[5]===id?'Xem trang bị':'Trang bị',PetSchool.busy(id))}</div>
     <div class="gardenLine"><b>Tinh huyết · ${blood}/3</b><span>${need?'Dinh dưỡng '+points+'/'+need:'Đã viên mãn'}</span></div>
     <div class="gardenActions"><span>Mỗi bậc thêm 5% công khi đánh tiếp.</span>${promote}</div>
     <div class="gardenHeadline"><h3>Cho ăn</h3><b>${full?(need?'Chờ thăng bậc':'Đã nuôi đủ'):fed?'Đã ăn năm nay':'Một bữa mỗi năm tuổi'}</b></div>
     <div class="gardenFood">${foods}${act('Feed','<b>Khẩu phần · Còn '+stock+'</b><small>+1 dinh dưỡng</small>',fed||!stock||full)}</div>
     <small>Món ưa thích tăng 20 thân thiết, món khác tăng 10. Đủ dinh dưỡng thì thăng bậc để tích tiếp.</small>
     <div class="gardenActions">${act('Stock','Mua 5 phần · 45 linh thạch',s.coin<45||stock>25||full)}${act('Auto',c.auto?'Tắt tự cho ăn':'Bật tự cho ăn',full&&!c.auto,c.auto?'primary':'')}</div>
     <small>${c.auto?(stock?'Mỗi năm tuổi dùng một phần. Tạm dừng khi đủ cả dinh dưỡng và thân thiết.':'Đã bật nhưng hết thức ăn. Mua thêm để tiếp tục.'):'Tự ăn chỉ dùng phần mua sẵn, tối đa 30 phần mỗi con.'} Không tự tiêu tiền.</small>
    </div>`
 }
 function panel(){
   const p=Gear.init(),ids=p.bag.filter(Gear.isPet),id=current(p,ids);
   const eggs=p.eggs.map(e=>btn('openEgg:'+e.id,'<b>'+title(e.id)+'</b><small>'+Gear.eggState(e)+'</small>','',Gear.eggReady(e)?'primary':'')).join('');
   const yard=ids.length?meadow(ids,id):`<div class="petMeadow empty"><p>Chưa có linh thú trong túi</p></div>`;
   return `<section class="petGarden"><header><h2>Nuôi thú</h2>${btn('shopEggs','Mua trứng','store')}${btn('forge:4','Ổ ấp · '+p.eggs.length,'leaf')}</header>
     <div class="gardenBody"><div>${yard}
      ${eggs?'<div class="gardenIncubator"><h3>Trứng trong ổ</h3><div class="gardenEggs">'+eggs+'</div></div>':''}
      ${ids.length?'':'<p>Chọn trứng để ấp. Trứng nở sau 10–50 năm tuổi tùy phẩm và sức mạnh. Nhận thú vào túi để cùng tu luyện.</p>'}
     </div>${ids.length?menu(id,PetCare.read(id)):''}</div>${ids.length?PetSchool.panel(id,ids):''}</section>`
 }
 function go(action,id,tab){
   if(!action.startsWith('garden'))return false;
   if(tab!=='pets'||!alive()||dlg.open||s.battle||s.outcome16||s.victory18||Road.compulsory()||!Gear.isPet(id)||!s.pack.bag.includes(id))return true;
   const opened=app.querySelector('.petGarden .seasonHome')?.open;
   let greeting;
   if(action==='gardenPick'){
     selected=id;greeting=PetSchool.greet(id);save()
   }
   else if(selected!==id)return true;
   else if(action==='gardenGear'||action==='gardenCare'){
     Gear.open(5,id);
     if(action==='gardenCare')Gear.go('petCare',id);
     return true
   }else{
     const note=PetSchool.act(action,id)??PetCare.tend(id,action);
     if(!note)return true;
     save();notify(note)
   }
   const top=app.querySelector('.deskBody')?.scrollTop;
   const inner=app.querySelector('.paper')?.scrollTop;
   render();
   const school=app.querySelector('.petGarden .seasonHome');if(school&&opened)school.open=true;
   PetSchool.reunion(greeting);
   const body=app.querySelector('.deskBody'),paper=app.querySelector('.paper');
   if(body)body.scrollTop=top;
   if(paper)paper.scrollTop=inner;
   app.querySelector('.petGarden :not(.petMeadow)>[data-do="'+action+':'+id+'"]:enabled')?.focus({preventScroll:true});
   return true
 }
 return {go,panel}
})();

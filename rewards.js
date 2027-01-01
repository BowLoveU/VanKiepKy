'use strict';
// Filters belong to a membership's view. They never become part of the saved character.
const GuildRewards=(()=>{
 const groups=['Tất cả','Đan dược','Phúc địa','Bản vẽ','Trứng linh thú','Công pháp'];
 const filters=new WeakMap();
 function view(x){
   if(!filters.has(x))filters.set(x,{type:0,ready:false,query:''});
   return filters.get(x)
 }
 function specialties(g){
   return wMode()?[[1,7],[2,4],[0,1],[3,6]][g.member]:[[0,1],[1,2],[2,4],[3,6],[1,7],[0,6]][Orders.specialty()]
 }
 // Keys are the original hallDo codes, independent of display order and filtering.
 function catalog(g){
   const list=[],book=wMode()?Admission.book(g.member):Orders.schoolBook();
   function add(key,type,name,cost,coin,receive,lock='',detail='',rank=0){
     if(Free.active()){
       const tier=Houses.rewardOffice(rank||([4,5,3].includes(key)?1:key===7?2:key===8?4:0),type);
       const percent=Houses.price();
       if(Houses.office(g)<tier)lock='Cần đạt '+Houses.offices[tier];
       cost=Math.ceil(cost*percent/100);coin=Math.ceil(coin*percent/100);
       list.push({key,type,name,cost,coin,receive,lock,detail,tier});return
     }
     list.push({key,type,name,cost,coin,receive,lock,detail})
   }
   add(0,1,'Linh đan ×1',Orders.pillFee,0,()=>apply({pill:1}));
   for(const [key,label,index,n,cost,coin] of [[1,'Vật tư',0,12,12,0],[2,'Linh tủy',3,3,18,0],[3,'Dược liệu',2,6,10,15]]){
     add(key,2,label+' ×'+n,cost,coin,()=>{
       s.haven.store[index]+=n;
       return 'Kho Phúc địa · '+label+' +'+n
     },Haven.active()?'':'Mở Phúc địa ở bậc 3/7')
   }
   add(4,1,'Linh đan ×3',25,40,()=>apply({pill:3}));
   for(const [key,id,cost,coin] of [[5,2,12,12],[6,4,0,65],[7,5,32,20],[8,Stock.longevityId,240,0]]){
     const item=Stock.reward(id);
     add(key,1,item.name,cost,coin,item.add,item.lock,item.detail)
   }
   const types=specialties(g),eggs=Gear.petIds.filter(id=>Gear.commonPet(id)&&!Gear.hasPet(id));
   for(const id of [...Gear.plans(),...eggs]){
     if(s.pack.plans.includes(id))continue;
     const {name,type,grade,detail}=Gear.plan(id);
     if(types.includes(type)||Free.active()&&g.hall29?.mentor>=0&&type===2)add(100+id,Gear.isPet(Gear.planItem(id))?4:3,name,[6,12,22,36][Math.min(grade,3)],0,()=>Gear.learn(id),'',detail,Math.min(4,grade+Number(Gear.isPet(Gear.planItem(id)))))
   }
   for(const {id,cost,grade,rank} of SchoolLibrary.list(book).sort((a,b)=>a.grade-b.grade)){
     const lock=Dao.owned().includes(id)?'Đã có trong tàng thư':!Free.active()&&g.rank<rank?'Cần đạt '+Orders.ranks[rank]:'';
     add(id>=48?1000+id:10+id,5,Dao.names[id]+' · '+Dao.grades[grade]+' phẩm · Bản môn',cost,0,()=>Dao.findBook(id,grade),lock,Dao.preview(id,grade),rank)
   }
   if(Free.active()&&g.hall29?.innerHeir)add(9,1,'Bổng quan môn · Linh đan ×5',20,0,()=>apply({pill:5}),'','Dành cho đệ tử quan môn',2);
   return list
 }
 const amount=(points,coin,unit)=>[points&&points+' '+unit,coin&&coin+' linh thạch'].filter(Boolean).join(' và ');
 function reason(item,points,unit){
   const missing=amount(Math.max(0,item.cost-points),Math.max(0,item.coin-s.coin),unit);
   return item.lock||(missing?'Thiếu '+missing:'')
 }
 // Search only fields the player can read in this state.
 const searchKey=(item,blocked)=>Desk.folded([item.name,groups[item.type],blocked&&item.type!==5?'':item.detail].join(' '));
 function matches(f,type,search,blocked){
   return (!f.type||type===f.type)&&(!f.ready||!blocked)&&Desk.matchesShop(search,Desk.folded(f.query))
 }
 function wallet(g){
   const totals=wMode()?[['merit',g.merit,'công trạng']]:[['credit',g.credit,'cống hiến'],['merit',g.total,'công trạng']];
   return tradeWallet(totals,'guildFunds')
 }
 function controls(f,count,list){
   const options=groups.map((name,i)=>i&&i!==f.type&&!list.some(item=>item.type===i)?'':
     '<option value="'+i+'"'+(i===f.type?' selected':'')+'>'+name+'</option>').join('');
   return `<div class="rewardTools" role="search" aria-label="Lọc vật phẩm đổi thưởng">
     <input type="search" id="rewardQuery" maxlength="80" autocomplete="off" spellcheck="false" aria-label="Tìm vật phẩm đổi thưởng" aria-controls="rewardList" placeholder="Tìm vật phẩm…" value="${esc(f.query)}">
     <select id="rewardType" aria-label="Loại vật phẩm" aria-controls="rewardList">${options}</select>
     <label><input type="checkbox" id="rewardReady" aria-controls="rewardList" ${f.ready?'checked':''}>Đổi được</label>
     <span role="status">${count} món</span>
     <button type="button" id="rewardClear">Xóa lọc</button></div>`
 }
 function resultGroup(id,title,{rows,count}){
   return `<section class="rewardGroup" aria-labelledby="${id}"${count?'':' hidden'}>
     <h4 id="${id}">${title} <span class="rewardCount">${count}</span></h4>
     <div class="threadChoices">${rows.join('')}</div>
   </section>`
 }
 function panel(g,points,unit,register){
   const x=g.hall29,f=view(x),list=catalog(g);
   const info=wMode()?'<p>Uy tín nội môn '+g.standing[g.member]+' · '+g.served+' việc đã xong</p>':Orders.progress();
   const title=wMode()?Guild.page().title:Orders.ownerName()+' · '+(Free.active()?Houses.title(g):Orders.ranks[g.rank]);
   const spec=specialties(g).map(k=>Gear.groups[k].toLowerCase()).join(' và ');
   const available={rows:[],count:0},unavailable={rows:[],count:0},byRank=Houses.offices.map(()=>({rows:[],count:0}));
   for(const item of list){
     const lock=reason(item,points,unit),search=searchKey(item,lock),visible=matches(f,item.type,search,lock);
     const group=Free.active()?byRank[item.tier]:lock?unavailable:available;
     if(visible)group.count++;
     if(visible&&!lock)register(item);
     const detail=item.type===5?[item.detail,lock].filter(Boolean).join(' · '):lock||item.detail,price=amount(item.cost,item.coin,unit);
     group.rows.push('<div data-kind="'+item.type+'" data-search="'+esc(search)+'"'+(visible?'':' hidden')+'>'+
       btn('hallDo:'+item.key,(Free.active()?Mining.itemArt(item.name,item.type===3||item.type===4?Gear.planItem(item.key-100):null,item.type===5?icon('book'):''):'')+'<b>'+esc(item.name)+'</b>'+(detail?'<small'+(lock?' class="rewardLock"':'')+'>'+esc(detail)+'</small>':'')+
         '<span class="rewardPrice"><span>'+price+'</span>'+(lock?'':' <span class="rewardAction">Đổi</span>')+'</span>','','threadChoice',!!lock)+'</div>')
   }
   const count=Free.active()?byRank.reduce((n,g)=>n+g.count,0):available.count+unavailable.count;
   const sections=Free.active()?byRank.map((group,i)=>resultGroup('rewardTier'+i,Houses.offices[i],group).replace('<section ','<section data-seat="'+i+'" ')).join(''):resultGroup('rewardAvailable','Đổi được',available)+resultGroup('rewardUnavailable','Chưa đổi được',unavailable);
   return `<div class="rewardHead"><h3>Đổi thưởng</h3><details><summary>${esc(title)}</summary>${info}
      <div class="orderLine"><b>Kho phái ${x.stock} · Lòng người ${x.spirit}/100</b><span>${x.jobs} ủy thác · ${x.cups} lần đoạt khôi</span></div>
      <p>Phái chuyên về ${spec}. Thăng chức để mở dần bí kíp. Chức cao nhất mở năm bộ Thiên phẩm. Rời phái vẫn giữ bản vẽ và công pháp đã học.</p>
      <small class="rewardHint">Đổi không tốn năm. ${wMode()?'Dành công trạng để thăng chức.':'Tiêu cống hiến vẫn giữ nguyên công trạng.'}</small>
    </details></div>
    ${wallet(g)}${Free.active()?'<p>'+Houses.title(g)+' · Giá kỳ cống nạp '+Houses.price()+'% · Mở dần theo chức vị.</p>':''}${controls(f,count,list)}
    <p id="rewardEmpty"${count?' hidden':''}>Không có món phù hợp. Thử bỏ bộ lọc.</p>
    <div id="rewardList">
      ${sections}
      
    </div>`
 }
 function filter(root){
   const g=wMode()?s.w.guild:s.order20,x=g?.hall29;
   if(!x||x.page!==5||!Desk.is('guild'))return;
   const f=view(x);
   f.query=root.querySelector('#rewardQuery').value;
   f.type=Number(root.querySelector('#rewardType').value);
   f.ready=root.querySelector('#rewardReady').checked;
   let count=0;
   for(const group of app.querySelectorAll('#rewardList .rewardGroup')){
     let shown=0;
     for(const row of group.querySelectorAll('[data-kind]')){
       row.hidden=!matches(f,Number(row.dataset.kind),row.dataset.search,row.firstElementChild.disabled);
       if(!row.hidden)shown++
     }
     group.hidden=!shown;
     group.querySelector('.rewardCount').textContent=shown;
     count+=shown
   }
   app.querySelector('#rewardEmpty').hidden=!!count;
   root.querySelector('[role=status]').textContent=count+' món'
 }
 app.addEventListener('input',e=>{
   const root=e.target.closest('.rewardTools');if(root)filter(root)
 });
 app.addEventListener('click',e=>{
   if(e.target.id!=='rewardClear')return;
   const root=e.target.closest('.rewardTools'),query=root.querySelector('#rewardQuery');
   query.value='';root.querySelector('#rewardType').value='0';root.querySelector('#rewardReady').checked=false;
   filter(root);query.focus({preventScroll:true})
 });
 function request({key,name,cost,coin},ask,{member,points,unit,credit,quick}){
   const g=member(),x=g.hall29,owner=s;
   function current(){
     if(s!==owner||member()!==g||!g.rank||g.hall29!==x||x.page!==5||!Desk.is('guild')||!alive()||
       s.battle||s.victory18||s.outcome16||Road.compulsory()||wMode()&&g.view!=='hall')return;
     const item=catalog(g).find(v=>v.key===key);
     if(item&&!reason(item,points(),unit())&&matches(view(x),item.type,searchKey(item,false),false))return item
   }
   const price=amount(cost,coin,unit());
   const left=[cost?(points()-cost)+' '+unit():'',coin?(s.coin-coin)+' linh thạch':''].filter(Boolean).join(' và ');
   ask('Đổi '+name+'?','Dùng '+price+'. Sau khi đổi còn '+left+'. Đổi không tốn năm.','Xác nhận đổi',()=>{
     const live=current();
     if(!live||live.name!==name||live.cost!==cost||live.coin!==coin)return;
     const scrollers=['.deskBody','.paper'];
     const offsets=scrollers.map(selector=>app.querySelector(selector).scrollTop);
     if(Free.active()){
       tradeOnce(()=>{
         if(cost)credit(-cost);s.coin-=coin;
         const body=live.receive()+' · Đã dùng '+price+'.';
         log('Đổi thưởng · '+name,body);x.report=body;return true
       });
       render()
     }else{
     if(cost)credit(-cost);s.coin-=coin;
     quick('Đổi thưởng · '+name,live.receive()+' · Đã dùng '+price+'.');
     }
     scrollers.forEach((selector,i)=>{const target=app.querySelector(selector);if(target)target.scrollTop=offsets[i]})
   })
 }
 return {panel,wallet,request}
})();

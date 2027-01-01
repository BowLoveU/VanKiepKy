'use strict';
const WorkshopSupply=(()=>{
 const resources=['ore','herb'];
 const title=id=>Gear.items[id][0];
 const known=()=>s.pack.plans.map(Gear.planItem).filter(id=>Gear.craftable(id)&&!s.pack.bag.includes(id)&&!s.pack.reserve?.includes(id)&&s.workshop?.pawn?.id!==id);
 function quote(ids){
   const requests=ids.map(id=>Gear.recipe(id));
   const goods=Bazaar.goods('buy');
   const rows=resources.map(key=>{
     const wanted=requests.reduce((n,r)=>n+r[key],0),have=s[key]||0;
     const missing=Math.max(0,wanted-have),offer=goods.find(row=>row.e[key]>0);
     const packs=missing?Math.ceil(missing/offer.e[key]):0;
     const bill=packs?Bazaar.quote(offer,packs):null;
     return {key,wanted,have,missing,packs,bill,offer}
   });
   const total=rows.reduce((n,r)=>n+(r.bill?.total||0),0);
   const reason=rows.some(r=>r.packs&&!r.bill)?'Chợ thiếu hàng. Bỏ bớt đơn hoặc chờ phiên khác.':
     !total?'Không thiếu quặng và sen.':s.coin<total?'Thiếu '+(total-s.coin)+' linh thạch.':'';
   return {rows,total,reason}
 }
 function order(ids){
   const wait=known();
   if(!ids.length||ids.length>3||new Set(ids).size!==ids.length||ids.some(id=>!wait.includes(id)))return;
   const {rows,total,reason}=quote(ids);
   if(reason)return;
   // Both packs must still be available before either stock row is touched.
   for(const r of rows)if(r.bill){r.offer.run(r.packs);s[r.key]+=r.bill.e[r.key]}
   s.coin-=total;
   const receipt='Mua '+rows.filter(r=>r.bill).map(r=>r.bill.e[r.key]+' '+labels[r.key].toLowerCase()).join(', ')+' · −'+total+' linh thạch.';
   log('Gom nguyên liệu',receipt);return receipt
 }
 function tree(id,ids=[]){
   const recipe=Gear.recipe(id);
   if(!recipe)return '';
   return '<details class="supplyTree"><summary>Nguyên liệu · '+title(id)+'</summary>'+
    '<small>Phí chế tác '+recipe.coin+' linh thạch</small>'+
    recipe.parts.map(x=>'<small>'+x.label+' ×'+x.n+' · '+(x.kind==='kỳ trân'?'Đào khoáng hoặc đấu giá':'Đào khoáng hoặc mua riêng tại Quầy khoáng')+'</small>').join('')+resources.filter(k=>recipe[k]).map(k=>{
      const other=ids.filter(i=>i!==id).reduce((n,i)=>n+Gear.recipe(i)[k],0),have=s[k]||0;
      const available=Math.max(0,have-other);
      return '<details><summary>'+labels[k]+' · Cần '+recipe[k]+' · Kho '+have+'</summary>'+
       '<span>Đơn khác cần '+other+' · Còn dùng được '+available+'</span>'+
       '<details><summary>Nguồn cung · '+(k==='ore'?'Quặng thô':'Giỏ sen')+'</summary>'+
       '<p>Phường thị → Mua hàng · Mỗi lô 3. Mua chung sẽ trừ kho một lần và giữ phần dư.</p>'+
       (ids.length?'':btn('supplyStart:'+id,'Gom nguyên liệu','bag'))+'</details></details>'
    }).join('')+'</details>'
 }
 let selected=[],back=-1,byUnit=false;
 function open(id=-1){
   selected=known().includes(id)?[id]:[];back=selected[0]??-1;
   Workshop.open(2)
 }
 function swapOptions(ids){
   return ids.map(id=>'<option value="'+id+'">'+esc(title(id))+'</option>').join('')
 }
 function exchange(available,cost){
   const candidates=available.filter(i=>!selected.includes(i));
   if(!selected.length||!candidates.length)return '';
   return '<details class="swapPlan" data-current="'+cost+'"><summary class="swapSummary">Đổi món trong đơn</summary>'+
     '<div><label>Món đang chọn<select name="swapFrom">'+swapOptions(selected)+'</select></label>'+
     '<label>Thay bằng<select name="swapTo">'+swapOptions(candidates)+'</select></label></div>'+
     '<output aria-live="polite"></output><div>'+btn('supplyCancel','Giữ đơn cũ')+btn('supplyReplace','Đổi bản vẽ','','primary')+'</div></details>'
 }
 function replacement(){
   const target=dlg.querySelector('.swapPlan');
   if(!target)return;
   const from=Number(target.querySelector('[name=swapFrom]').value);
   const to=Number(target.querySelector('[name=swapTo]').value);
   if(selected.includes(from)&&!selected.includes(to)&&known().includes(to))return selected.map(id=>id===from?to:id)
 }
 function preview(){
   const next=replacement();
   if(!next)return;
   const {rows,reason,total}=quote(next);
   const amount=rows.filter(r=>r.packs).map(r=>r.packs+' lô '+labels[r.key].toLowerCase());
   const panel=dlg.querySelector('.swapPlan');
   const price=(panel.dataset.current?panel.dataset.current+' → ':'')+total+' linh thạch';
   const cost=rows.some(r=>r.packs&&!r.bill)?reason:
     [...amount,price,reason].filter(Boolean).join(' · ');
   panel.querySelector('output').textContent='Dự tính · '+cost
 }
 dlg.addEventListener('toggle',e=>{
   if(e.target.matches('.swapPlan[open]')&&Workshop.live(2))preview()
 },true);
 dlg.addEventListener('change',e=>{
   if(e.target.closest('.swapPlan')&&Workshop.live(2))preview()
 });
 function panel(){
   const available=known();selected=selected.filter(i=>available.includes(i));
   const {rows,total,reason}=quote(selected);
   return '<h3>Gom nguyên liệu · '+selected.length+'/3 bản vẽ</h3>'+
    '<small>Chọn lại món để bỏ đơn. Phí chế tác trả riêng khi làm từng món.</small>'+
    (available.length?'<div class="supplyPlans">'+available.map(id=>'<button data-do="supplyPick:'+id+'" aria-pressed="'+selected.includes(id)+'" '+
      (selected.length===3&&!selected.includes(id)?'disabled':'')+'>'+title(id)+'</button>').join('')+'</div>':Gear.emptyPlans())+
    exchange(available,rows.some(r=>r.packs&&!r.bill)?'':total)+selected.map(i=>tree(i,selected)).join('')+
    rows.filter(r=>r.wanted).map(r=>'<p>'+labels[r.key]+' · Cần '+r.wanted+' · Kho '+r.have+' · Thiếu '+r.missing+
      (r.packs?' → '+r.packs+' lô · '+(r.bill?r.bill.total+' linh thạch':'Chưa đủ lô'):'')+'</p>').join('')+
    btn('supplyBuy',reason||'Mua chung · −'+total+' linh thạch','coin','primary',!!reason)+
    (back>=0?btn('supplyBack','Về bản vẽ · '+title(back),'back'):'')+compare()
 }
 function compare(){
   const offers=Bazaar.goods('buy').filter(x=>x.limit&&x.stock.n&&!x.jade&&(x.limit>1||Gear.items[x.gear]));
   const rows=offers.flatMap(x=>(x.limit===1?[1]:[1,Math.min(4,x.limit)]).map(n=>{
     const {total}=Bazaar.quote(x,n);
     const qty=n*(x.e.herb||x.e.ore||x.e.pill||1);
     const gear=Gear.items[x.gear];
     const grade=gear?Stock.categoryName(x.cat)+' · '+Gear.tier[gear[2]]:
       x.cat===2?'Đan dược thường':x.e.ore||x.e.herb?'Nguyên liệu':'Tiêu hao';
     return {grade,name:x.name,qty,total,unit:total/qty}
   })).sort((a,b)=>a.grade.localeCompare(b.grade,'vi')||(byUnit?a.unit-b.unit:a.total-b.total));
   let last='';
   return '<h3>So lô tại '+esc(Road.at())+'</h3>'+btn('supplyUnit',byUnit?'Xem giá cả lô':'Xem giá mỗi món')+
     '<small>Chỉ lô trả bằng linh thạch · Xếp tăng theo '+(byUnit?'từng món':'cả lô')+' trong từng nhóm cùng phẩm.</small>'+
     rows.map(row=>{
       const heading=row.grade!==last?'<b>'+row.grade+'</b>':'';last=row.grade;
       const n=byUnit?row.unit:row.total;
       return heading+'<div class="lotCompare"><span>'+row.name+' ×'+row.qty+'</span><b>'+n.toLocaleString('vi-VN',{maximumFractionDigits:2})+'</b></div>'
     }).join('')
 }
 function go(action,id){
   if(!action.startsWith('supply'))return false;
   if(!alive()||s.battle||Road.compulsory())return true;
   if(action==='supplyStart'&&modal==='forge'&&dlg.open&&known().includes(id)){open(id);return true}
   if(!Workshop.live(2))return true;
   let message='';
   if(action==='supplyUnit')byUnit=!byUnit;
   else if(action==='supplyBack'&&back>=0){
     Gear.forge(Gear.items[back][1],back);return true
   }else if(action==='supplyPick'&&known().includes(id)){
     if(selected.includes(id))selected=selected.filter(i=>i!==id);
     else if(selected.length<3)selected.push(id)
   }else if(action==='supplyCancel'){
     Workshop.show();dlg.querySelector('.swapSummary')?.focus();return true
   }else if(action==='supplyReplace'&&dlg.querySelector('.swapPlan[open]')){
     const next=replacement();
     if(!next)return true;
     selected=next;
     Workshop.show();
     dlg.querySelector('.swapSummary')?.focus();
     return true
   }else if(action==='supplyBuy'&&!dlg.querySelector('.swapPlan[open]')){
     message=tradeOnce(()=>order(selected)||false);if(!message)return true;
     render()
   }else return true;
   Workshop.show(message,action+(Number.isInteger(id)?':'+id:''));return true
 }
 function reset(){selected=[];back=-1;byUnit=false}
 return {panel,tree,quote,order,go,reset}
})();

'use strict';
const VanityShop=(()=>{
 const prices=[[0,3,5,8,6,5,4,7,6,8],[0,4,6,9,7,6,5,7,6,9],[0,5,4,5,6,6,8]];
 const categories=['Nền chiến đấu','Trang phục','Linh quang'];
 const equipped=k=>meta?.vanity?.wear[k]??0;
 const owns=(v,k,i)=>i===0||!!v?.owned.includes(k*10+i);
 function valid(m){
   const v=m.vanity;
   if(v===undefined)return true;
   return !!v&&Array.isArray(v.owned)&&v.owned.length<=24&&new Set(v.owned).size===v.owned.length&&
    v.owned.every(id=>sane(id,27)&&id%10>0&&prices[Math.floor(id/10)][id%10]>0)&&Array.isArray(v.wear)&&[2,3].includes(v.wear.length)&&
    v.wear.every((i,k)=>sane(i,prices[k].length)&&owns(v,k,i))
 }
 let group=0,choice=0,confirming=false,owner;
 function paint(status=''){
   const scroll=dlg.querySelector('.vanityList')?.scrollTop||0;
   const names=VanityArt.names[group],title=names[choice],fee=prices[group][choice];
   const own=owns(meta.vanity,group,choice),active=equipped(group)===choice,short=fee-meta.points;
   const tabs=categories.map((t,k)=>'<button data-do="vanityTab:'+k+'" aria-pressed="'+(group===k)+'">'+t+'</button>').join('');
   const items=names.map((name,i)=>{
     const mark=i===equipped(group)?'Đang dùng':owns(meta.vanity,group,i)?'Đã có':'◇ '+prices[group][i];
     return '<button data-do="vanityPick:'+i+'" aria-pressed="'+(choice===i)+'">'+VanityArt.thumb(group,i)+'<span><b>'+name+'</b><small>'+mark+'</small></span></button>'
   }).join('');
   const label=active?'Đang dùng':own?'Dùng ngay':short>0?'Thiếu '+short+' điểm':'Mở khóa · ◇ '+fee;
   const buttons=confirming?
    '<p>Mở <b>'+title+'</b> với '+fee+' điểm và dùng ngay? Còn '+(meta.points-fee)+' điểm.</p><div class="vanityTabs">'+btn('vanityCancel','Để sau')+btn('vanityBuy','Xác nhận · '+fee,'','primary')+'</div>':
    btn('vanityUse',label,'','primary',active||!own&&short>0);
   dlg.innerHTML='<section class="vanityStore" aria-labelledby="vanityTitle"><header><div><small>THỬ NGHIỆM · KHÔNG DÙNG TIỀN THẬT</small><h2 id="vanityTitle">Cửa hàng trả phí</h2></div>'+ib('close','close','Đóng')+'</header>'+
    '<div class="vanityWallet"><b>◇ '+meta.points+' điểm luân hồi</b><span>Dùng chung mảnh ký ức với Luân hồi các. Kết kiếp để nhận thêm.</span></div>'+
    '<div class="vanityBody"><div><div class="vanityPreview">'+VanityArt.preview(...categories.map((_,k)=>group===k?choice:equipped(k)))+'</div>'+
    '<div class="vanityCaption" aria-live="polite">'+(status||'Xem thử · '+title)+'</div></div>'+
    '<div class="vanityBuy"><div class="vanityTabs vanityGroups">'+tabs+'</div><div class="vanityList">'+items+'</div>'+
    '<footer>'+buttons+'</footer></div></div><small>24 ngoại trang · Dùng chung mọi hành trình, giữ nguyên chỉ số.</small></section>';
   if(!dlg.open)dlg.showModal();
   const list=dlg.querySelector('.vanityList'),pick=list.querySelector('[aria-pressed="true"]');
   list.scrollTop=scroll;
   const delta=pick.getBoundingClientRect().top-list.getBoundingClientRect().top;
   if(delta<0||delta+pick.offsetHeight>list.clientHeight)list.scrollTop+=delta-(list.clientHeight-pick.offsetHeight)/2;
   dlg.querySelector(confirming?'[data-do="vanityCancel"]':'[data-do="vanityPick:'+choice+'"]').focus({preventScroll:true})
 }
 function commit(buy){
   const v=meta.vanity,fee=buy?prices[group][choice]:0;
   if(meta.points<fee||owns(v,group,choice)===buy||equipped(group)===choice)return;
   const next={owned:[...(v?.owned||[])],wear:categories.map((_,k)=>equipped(k))};
   if(buy)next.owned.push(group*10+choice);
   next.wear[group]=choice;
   confirming=false;
   const patch={points:meta.points-fee,vanity:next};
   if(!persistProfile({...meta,...patch})){paint('Không thể lưu. Điểm và vật phẩm được giữ nguyên.');return}
   Object.assign(meta,patch);
   paint('Đã dùng · '+VanityArt.names[group][choice])
 }
 function go(action){
   if(!action.startsWith('vanity'))return false;
   if(mode!=='home')return true;
   const [id,value]=action.split(':'),i=Number(value);
   if(id==='vanityShop'&&!dlg.open){
     owner=meta;group=0;choice=equipped(0);confirming=false;modal='vanity';paint();return true
   }
   if(!dlg.open||modal!=='vanity'||owner!==meta)return true;
   if(id==='vanityTab'&&sane(i,categories.length)){group=i;choice=equipped(i)}
   else if(id==='vanityPick'&&sane(i,prices[group].length))choice=i;
   else if(id==='vanityUse'&&!confirming){
     if(owns(meta.vanity,group,choice)){commit(false);return true}
     if(meta.points>=prices[group][choice]){confirming=true;paint()}
     return true
   }else if(id==='vanityBuy'&&confirming){commit(true);return true}
   else if(id!=='vanityCancel')return true;
   confirming=false;paint();return true
 }
 return {valid,equipped,go}
})();

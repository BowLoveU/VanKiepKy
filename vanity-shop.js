'use strict';
const VanityShop=(()=>{
 const prices=[[0,3,5,8,6,5,4,7,6,8],[0,4,6,9,7,6,5,7,6,9],[0,5,4,5,6,6,8],[0,5,5,6,6,9,8,7,7]];
 const categories=['Nền','Áo chung','Linh quang','Áo nữ'];
 const genders=['Nam','Nữ'];
 const total=prices.reduce((n,row)=>n+row.length-1,0);
 const equipped=k=>meta?.vanity?.wear[k]??0;
 const owns=(v,k,i)=>i===0||!!v?.owned.includes(k*10+i);
 function valid(m){
   const v=m.vanity;
   if(v===undefined)return true;
   return !!v&&Array.isArray(v.owned)&&v.owned.length<=total&&new Set(v.owned).size===v.owned.length&&
    v.owned.every(id=>sane(id,10*categories.length)&&id%10>0&&prices[Math.floor(id/10)][id%10]>0)&&Array.isArray(v.wear)&&[2,3,4].includes(v.wear.length)&&
    v.wear.every((i,k)=>sane(i,prices[k].length)&&owns(v,k,i))
 }
 let group=0,choice=0,confirming=false,owner,model;
 const tryingShared=()=>group===1&&model==='Nữ';
 const wearing=i=>equipped(group)===i&&!(tryingShared()&&equipped(3));
 function fitting(){
   const look=categories.map((_,k)=>group===k?choice:equipped(k));
   if(tryingShared())look[3]=0;
   const gender=group===3?'Nữ':model;
   const controls=group===3?'<span class="womenOnly">Áo nữ</span>':
    '<div class="vanityTabs modelTabs" role="group" aria-label="Chọn người mẫu">'+genders.map((g,i)=>
      '<button data-do="vanityModel:'+i+'" aria-pressed="'+(gender===g)+'">'+g+'</button>').join('')+'</div>';
   return VanityArt.preview(...look,gender)+controls
 }
 function paint(status=''){
   const scroll=dlg.querySelector('.vanityList')?.scrollTop||0;
   const names=VanityArt.names[group],title=names[choice],fee=prices[group][choice];
   const own=owns(meta.vanity,group,choice),active=wearing(choice),short=fee-meta.points;
   const tabs=[0,1,3,2].map(k=>'<button data-do="vanityTab:'+k+'" aria-pressed="'+(group===k)+'">'+categories[k]+'</button>').join('');
   const items=names.map((name,i)=>{
     const mark=wearing(i)?'Đang dùng':owns(meta.vanity,group,i)?'Đã có':'◇ '+prices[group][i];
     return '<button data-do="vanityPick:'+i+'" aria-pressed="'+(choice===i)+'">'+VanityArt.thumb(group,i)+'<span><b>'+name+'</b><small>'+mark+'</small></span></button>'
   }).join('');
   const label=active?'Đang dùng':own?'Dùng ngay':short>0?'Thiếu '+short+' điểm':'Mở khóa · ◇ '+fee;
   const buttons=confirming?
    '<p>Mở <b>'+title+'</b> với '+fee+' điểm và dùng ngay? Còn '+(meta.points-fee)+' điểm.</p><div class="vanityTabs">'+btn('vanityCancel','Để sau')+btn('vanityBuy','Xác nhận · '+fee,'','primary')+'</div>':
    btn('vanityUse',label,'','primary',active||!own&&short>0);
   dlg.innerHTML='<section class="vanityStore" aria-labelledby="vanityTitle"><header><div><small>THỬ NGHIỆM · KHÔNG DÙNG TIỀN THẬT</small><h2 id="vanityTitle">Cửa hàng trả phí</h2></div>'+ib('close','close','Đóng')+'</header>'+
    '<div class="vanityWallet"><b>◇ '+meta.points+' điểm luân hồi</b><span>Dùng chung mảnh ký ức với Luân hồi các. Kết kiếp để nhận thêm.</span></div>'+
    '<div class="vanityBody"><div><div class="vanityPreview">'+fitting()+'</div>'+
    '<div class="vanityCaption" aria-live="polite">'+(status||'Xem thử · '+title)+'</div></div>'+
    '<div class="vanityBuy"><div class="vanityTabs vanityGroups">'+tabs+'</div><div class="vanityList">'+items+'</div>'+
    '<footer>'+buttons+'</footer></div></div><small>'+(group===3?'Chỉ áp dụng cho nữ. Chọn “Dùng áo chung” để đổi lại.':
      tryingShared()?'Áo chung dành cho cả hai. Chọn áo này sẽ thay áo nữ đang mặc.':
      total+' ngoại trang · Dùng chung mọi hành trình, giữ nguyên chỉ số.')+'</small></section>';
   if(!dlg.open)dlg.showModal();
   const list=dlg.querySelector('.vanityList'),pick=list.querySelector('[aria-pressed="true"]');
   list.scrollTop=scroll;
   const delta=pick.getBoundingClientRect().top-list.getBoundingClientRect().top;
   if(delta<0||delta+pick.offsetHeight>list.clientHeight)list.scrollTop+=delta-(list.clientHeight-pick.offsetHeight)/2;
   dlg.querySelector(confirming?'[data-do="vanityCancel"]':'[data-do="vanityPick:'+choice+'"]').focus({preventScroll:true})
 }
 function commit(buy){
   const v=meta.vanity,fee=buy?prices[group][choice]:0;
   if(meta.points<fee||owns(v,group,choice)===buy||wearing(choice))return;
   const next={owned:[...(v?.owned||[])],wear:categories.map((_,k)=>equipped(k))};
   if(buy)next.owned.push(group*10+choice);
   next.wear[group]=choice;
   if(tryingShared())next.wear[3]=0;
   confirming=false;
   const patch={points:meta.points-fee,vanity:next};
   if(!persistProfile({...meta,...patch})){paint('Không thể lưu. Điểm và vật phẩm được giữ nguyên.');return}
   Object.assign(meta,patch);
   paint(group===3&&!choice?'Đã đổi về áo chung':'Đã dùng · '+VanityArt.names[group][choice])
 }
 function go(action){
   if(!action.startsWith('vanity'))return false;
   if(mode!=='home')return true;
   const [id,value]=action.split(':'),i=Number(value);
   if(id==='vanityShop'&&!dlg.open){
     owner=meta;model=s?.gender||'Nam';group=0;choice=equipped(0);confirming=false;modal='vanity';paint();return true
   }
   if(!dlg.open||modal!=='vanity'||owner!==meta)return true;
   if(id==='vanityTab'&&sane(i,categories.length)){group=i;choice=equipped(i)}
   else if(id==='vanityModel'&&group!==3&&sane(i,genders.length)){
     model=genders[i];confirming=false;paint();
     dlg.querySelector('[data-do="vanityModel:'+i+'"]').focus({preventScroll:true});return true
   }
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

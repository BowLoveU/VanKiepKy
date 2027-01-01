'use strict';
// The public build alone can opt in. No tag is loaded until the player agrees.
const Rewarded=(()=>{
 const unit='';
 let session=null;
 const date=()=>new Date().toISOString().slice(0,10);
 const key=()=>Accounts.scope()+'.rewardDay';
 function enabled(){
   return !!unit&&location.protocol==='https:'&&mode==='home'&&alive()&&storage&&!s.battle&&!s.victory18&&!s.outcome16&&!s.thunder27
 }
 function used(){
   try{return localStorage.getItem(key())===date()}catch{return true}
 }
 function button(){
   if(!enabled())return '';
   const done=used();
   return btn('watchReward',done?'Đã nhận linh đan hôm nay':'Xem quảng cáo · +1 linh đan','pill','',done||!!session)
 }
 function request(owner,run){
   if(!enabled()||session||used()||Accounts.session()!==owner||run!==s)return;
   const view={owner,run},listeners=[];
   session=view;
   let slot,service,tag,showing=false,granted=false,message='',timer;
   const current=()=>session===view&&owner===Accounts.session()&&run===s&&mode==='home';
   const loading=document.createElement('dialog');
   loading.innerHTML='<p>Đang tìm quảng cáo…</p><button>Hủy</button>';
   document.body.append(loading);loading.showModal();
   function finish(text){
     if(session!==view)return;
     const same=current();
     session=null;
     clearTimeout(timer);loading.remove();
     for(const [event,fn] of listeners)service.removeEventListener(event,fn);
     if(slot)window.googletag.destroySlots([slot]);
     if(tag&&!window.googletag?.apiReady)tag.remove();
     if(same){render();notify(message||text)}
   }
   const unavailable=()=>finish('Chưa có quảng cáo phù hợp. Hãy thử lại sau.');
   loading.querySelector('button').onclick=()=>finish('Đã hủy xem quảng cáo.');
   loading.oncancel=()=>finish('Đã hủy xem quảng cáo.');
   timer=setTimeout(unavailable,15000);
   const api=window.googletag=window.googletag||{cmd:[]};
   function on(event,handle){
     const fn=e=>{if(session===view&&e.slot===slot)handle(e)};
     service.addEventListener(event,fn);listeners.push([event,fn])
   }
   function grant(){
     if(!showing||granted||!current())return;
     granted=true;
     try{
       if(!ProfileLock.writable()){message=ProfileLock.warning();return}
       if(localStorage.getItem(key())===date()){message='Hồ sơ đã nhận quà hôm nay.';return}
       const rewardKey=key(),day=date();
       localStorage.setItem(rewardKey,day);
       run.pill++;
       if(!persistProfile(meta)){
         run.pill--;localStorage.removeItem(rewardKey);
         throw Error('storage')
       }
       message='Đã nhận 1 linh đan vào túi.'
     }catch{message='Không ghi được quà. Kiểm tra quyền lưu và dung lượng trình duyệt.'}
   }
   api.cmd.push(()=>{
     if(!current())return;
     try{
       slot=api.defineOutOfPageSlot(unit,api.enums.OutOfPageFormat.REWARDED);
       if(!slot){unavailable();return}
       service=api.pubads();
       slot.addService(service);
       on('slotRenderEnded',e=>{if(e.isEmpty)unavailable()});
       on('rewardedSlotGranted',grant);
       on('rewardedSlotClosed',()=>finish('Đã đóng trước khi nhận quà.'));
       on('rewardedSlotReady',e=>{
         if(showing)return;
         if(!current()||used()){unavailable();return}
         clearTimeout(timer);loading.close();showing=true;
         try{if(e.makeRewardedVisible()===false)unavailable()}catch{unavailable()}
       });
       api.enableServices();api.display(slot)
     }catch{unavailable()}
   });
   if(!api.apiReady&&session===view){
     tag=document.createElement('script');tag.async=true;tag.crossOrigin='anonymous';
     tag.src='https://securepubads.g.doubleclick.net/tag/js/gpt.js';
     tag.onerror=unavailable;document.head.append(tag)
   }
 }
 function go(a){
   if(session)return true;
   if(a!=='watchReward')return false;
   if(enabled()&&!used()){
     const owner=Accounts.session(),run=s;
     askGame('Xem quảng cáo nhận 1 linh đan?','Nếu đồng ý, trò chơi sẽ kết nối với Google Ad Manager để hiển thị một quảng cáo. Xem đến khi đủ điều kiện để nhận 1 linh đan cho nhân vật này. Tối đa một lần mỗi ngày theo giờ UTC. Có thể bỏ qua và chơi tiếp.','Đồng ý xem',()=>request(owner,run))
   }
   return true
 }
 return {button,go}
})();

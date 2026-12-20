'use strict';
// Each browser stores its own game. This public page never asks for a password.
const Accounts=(()=>{
 let user=null;
 function scope(){
  if(!user)throw Error('Chưa chọn hồ sơ');
  return 'vankiepky.pages.v1.'+user.id+'.life'
 }
 const read=(suffix='')=>localStorage.getItem(scope()+suffix);
 function screen(){
  mode='auth';document.body.className='home auth';
  app.innerHTML=`<div class="gate"><section class="gateCard">
   <div class="row">${seal}<div><small class="eyebrow">Vạn lối nhân sinh</small><h1>Vạn Kiếp Ký</h1></div></div>
   <form id="profileForm">
    <label>Hồ sơ trên máy này<input id="profileName" maxlength="32" autocomplete="off" placeholder="Tên hồ sơ đã có hoặc tên mới"></label>
    <div role="alert" id="authError"></div>
    <button type="submit" class="primary">Mở hồ sơ ${icon('next')}</button>
   </form>
   <button class="plain" data-do="guest">Chơi khách ${icon('next')}</button>
     ${releaseButton()}
   <small>Tiến trình lưu riêng trong trình duyệt này. Người dùng chung máy có thể mở hồ sơ theo tên. Để chuyển từ bản ngoại tuyến, chọn Bản lưu → Nhập bản lưu sau khi vào game.</small>
  </section></div>`;
  el('profileForm').onsubmit=e=>{
   e.preventDefault();const name=el('profileName').value.trim().normalize('NFC');
   if(!/^[\p{L}\p{M}\p{N}_. -]{1,32}$/u.test(name)){el('authError').textContent='Nhập tên hồ sơ hoặc chọn Chơi khách.';return}
   enter({id:'local.'+encodeURIComponent(name.toLocaleLowerCase('vi')),name})
  }
 }
 function enter(person){
  user=person;storage=true;let raw;
  try{raw=read()}catch{storage=false}
  try{
   const copy=raw==null?fresh():JSON.parse(raw);
   if(!valid(copy))throw Error();
   meta=copy;s=meta.run;mode='home';render()
  }catch{
   user=null;s=null;meta=fresh();screen();el('authError').textContent='Không đọc được bản lưu. Dữ liệu gốc vẫn được giữ.';return
  }
  if(!storage)notify('Không tự lưu được. Hãy xuất JSON trước khi thoát.')
 }
 function handle(a){
  if(mode==='auth'){
   if(a==='guest')enter({id:'guest',name:'Khách',guest:true});
   return true
  }
  if(a!=='logout')return false;
  if(!storage)askGame('Thoát hồ sơ?','Tiến trình chưa lưu sẽ bị mất. Hãy xuất bản lưu nếu muốn chơi tiếp sau này.','Thoát hồ sơ',leave);
  else leave();
  return true
 }
 function leave(){
  if(dlg.open)dlg.close();dlg.innerHTML='';modal='';el('notice').textContent='';
  user=null;s=null;draft=null;meta=fresh();screen();Auto.tick();return true
 }
 screen();
 return {handle,read,scope,label:()=>esc(user.name),session:()=>user}
})();

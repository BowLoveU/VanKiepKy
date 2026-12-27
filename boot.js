'use strict';
// Existing named profiles remain accessible until their owner sets a local password.
const Accounts=(()=>{
 let user=null,busy=false;
 const lockKey=id=>'vankiepky.pages.v1.'+id+'.password';
 function credentials(){
   if(!user||user.guest)return null;
   const key=lockKey(user.id);
   return {key,exists:localStorage.getItem(key)!==null}
 }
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
   <small>Tiến trình lưu riêng trong trình duyệt này. Hồ sơ chưa đặt mật khẩu mở được bằng tên. Vào Bản lưu để đặt mật khẩu hoặc khôi phục tệp .vkk.</small>
  </section></div>`;
  const form=el('profileForm');
  el('profileName').oninput=()=>{form.querySelector('label[data-lock]')?.remove();el('authError').textContent=''};
  form.onsubmit=async e=>{
   e.preventDefault();const name=el('profileName').value.trim().normalize('NFC');
   if(!/^[\p{L}\p{M}\p{N}_. -]{1,32}$/u.test(name)){el('authError').textContent='Nhập tên hồ sơ hoặc chọn Chơi khách.';return}
   if(busy)return;
   const id='local.'+encodeURIComponent(name.toLocaleLowerCase('vi'));
   try{
     const raw=localStorage.getItem(lockKey(id));
     if(raw!==null){
       const pass=el('profilePass');
       if(!pass){
         el('authError').insertAdjacentHTML('beforebegin','<label data-lock>Mật khẩu hồ sơ<input id="profilePass" type="password" autocomplete="current-password" required maxlength="128"></label>');
         el('profilePass').focus();return
       }
       busy=true;
       const lock=JSON.parse(raw);
       const proof=await ProfileVault.verifier(pass.value,lock.salt);
       if(!pass.isConnected||mode!=='auth')return;
       if(lock.proof!==proof||raw!==localStorage.getItem(lockKey(id))){el('authError').textContent='Sai mật khẩu hồ sơ.';return}
     }
     enter({id,name})
   }catch{el('authError').textContent='Không mở được hồ sơ. Kiểm tra quyền lưu trên trình duyệt.'}
   finally{busy=false}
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
 return {credentials,handle,read,scope,label:()=>esc(user.name),session:()=>user}
})();

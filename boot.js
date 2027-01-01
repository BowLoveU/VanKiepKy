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
 function scope(person=user){
  if(!person)throw Error('Chưa chọn hồ sơ');
  return 'vankiepky.pages.v1.'+person.id+'.life'
 }
 const read=(suffix='')=>localStorage.getItem(scope()+suffix);
 function screen(){
  mode='auth';document.body.className='home auth';
  app.innerHTML=`<div class="gate">
   <header class="gateIdentity">
     <h1>Vạn Kiếp Ký</h1>
     <div class="gateMotto">${seal}<span>Vạn lối nhân sinh</span></div>
    </header>
   <section class="gateCard" aria-labelledby="gateProfile">
    <h2 id="gateProfile">Hồ sơ trên máy này</h2>
    <form id="profileForm">
     <label>Tên hồ sơ<span class="gateEntry">${icon('person')}<input id="profileName" maxlength="32" autocomplete="off" placeholder="Tên đã có hoặc tên mới"></span></label>
     <div role="alert" id="authError"></div>
     <button type="submit" class="primary">Mở hồ sơ ${icon('next')}</button>
    </form>
    <button class="plain" data-do="guest">${icon('walk25')} Chơi khách</button>
    <small>Tiến trình chỉ lưu trên trình duyệt này.<br>Hồ sơ chưa đặt mật khẩu có thể mở bằng tên.</small>
    <details><summary>Cách bảo vệ và khôi phục hồ sơ</summary><p>Mở hồ sơ rồi vào <b>Bản lưu</b> để đặt mật khẩu, tạo bản sao hoặc khôi phục tệp .vkk.</p></details>
    <footer>${releaseButton()}</footer>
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
     await enter({id,name})
   }catch{el('authError').textContent='Không mở được hồ sơ. Kiểm tra quyền lưu trên trình duyệt.'}
   finally{busy=false}
  }
 }
 async function enter(person){
  busy=true;
  const lock=await ProfileLock.acquire(person,scope(person));
  busy=false;
  if(lock===false){el('authError').textContent=ProfileLock.conflict;return}
  user=person;storage=!!lock;let raw;
  try{raw=read();ProfileLock.remember(raw)}catch{storage=false;ProfileLock.release()}
  try{
   const copy=raw==null?fresh():JSON.parse(raw);
   if(!valid(copy))throw Error();
   meta=copy;s=meta.run;mode='home';render()
  }catch{
   ProfileLock.release();user=null;s=null;meta=fresh();screen();el('authError').textContent='Không đọc được bản lưu. Dữ liệu gốc vẫn được giữ.';return
  }
  if(!storage)notify(ProfileLock.warning()||'Không tự lưu được. Hãy xuất JSON trước khi thoát.')
 }
 function handle(a){
  if(mode==='auth'){
   if(!busy&&a==='guest')enter({id:'guest',name:'Khách',guest:true});
   return true
  }
  if(a!=='logout')return false;
  if(!storage)askGame('Thoát hồ sơ?','Tiến trình chưa lưu sẽ bị mất. Hãy xuất bản lưu nếu muốn chơi tiếp sau này.','Thoát hồ sơ',leave);
  else leave();
  return true
 }
 function leave(){
  ProfileLock.release();
  if(dlg.open)dlg.close();dlg.innerHTML='';modal='';el('notice').textContent='';
  user=null;s=null;draft=null;meta=fresh();screen();Auto.tick();return true
 }
 screen();
 return {credentials,handle,read,scope,label:()=>esc(user.name),session:()=>user}
})();

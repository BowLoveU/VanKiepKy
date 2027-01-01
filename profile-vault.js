'use strict';
// One writer owns the whole profile, including its manual bookmarks.
// Keep the lock callback pending until logout or pagehide. A cached page
// cannot resume writing without reopening the profile from disk.
const ProfileLock=(()=>{
 const conflict='Hồ sơ đang mở ở thẻ khác. Hãy thoát hồ sơ hoặc đóng thẻ đó rồi mở lại ở đây.';
 const unavailable='Trình duyệt không khóa được hồ sơ. Chỉ có thể xem và xuất bản lưu.';
 const stale='Hồ sơ đã thay đổi hoặc phiên đã kết thúc. Hãy tải lại trang trước khi chơi tiếp.';
 let held=null,warning='',generation=0;
 function release(){
   generation++;
   held?.release();held=null;warning=''
 }
 function acquire(person,scope){
   const ticket=++generation;
   warning=unavailable;
   return new Promise(resolve=>{
     // A just-closed tab may still hold its lock briefly. Queue behind it,
     // but never steal a live writer's lock or enter read-only on timeout.
     const controller=new AbortController();
     const timer=setTimeout(()=>controller.abort(),2500);
     navigator.locks.request(scope,{mode:'exclusive',signal:controller.signal},lock=>{
       clearTimeout(timer);
       if(!lock||ticket!==generation){resolve(false);return}
       return new Promise(release=>{
         held={person,scope,release};warning='';resolve(true)
       })
     }).catch(error=>{clearTimeout(timer);resolve(error.name==='AbortError'?false:null)})
   }).catch(()=>null)
 }
 function remember(raw){if(held)held.raw=raw}
 function writable(){
   if(held&&held.person===Accounts.session()&&held.scope===Accounts.scope()&&held.raw===Accounts.read())return true;
   storage=false;
   warning||=stale;
   notify(warning);
   return false
 }
 window.addEventListener('pagehide',()=>{
   if(held)storage=false;
   release()
 });
 window.addEventListener('pageshow',event=>{
   if(event.persisted&&Accounts.session()&&!Accounts.session().beta26&&!held){
     warning=stale;storage=false;notify(warning)
   }
 });
 return {acquire,release,remember,writable,conflict,warning:()=>warning}
})();
// Never copy account credentials to portable archives. The archive has its own passphrase.
const ProfileVault=(()=>{
 const codec=new TextEncoder(),suffixes=['','.slot.1','.slot.2','.slot.3'];
 const random=n=>crypto.getRandomValues(new Uint8Array(n));
 const hex=bytes=>Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
 async function derive(pass,salt){
   const source=await crypto.subtle.importKey('raw',codec.encode(pass),'PBKDF2',false,['deriveBits']);
   return crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},source,256)
 }
 async function verifier(pass,salt){return hex(await derive(pass,codec.encode(salt)))}
 async function cryptKey(pass,salt){
   return crypto.subtle.importKey('raw',await derive(pass,salt),'AES-GCM',false,['encrypt','decrypt'])
 }
 const magic=codec.encode('VKK1');
 function records(){
   const slots=suffixes.map((suffix,i)=>{
     if(!i)return meta;
     const raw=Accounts.read(suffix);
     return raw===null?null:JSON.parse(raw)
   });
   check(slots);
   return {name:Accounts.session().name,time:Date.now(),slots}
 }
 function check(slots){
   if(!Array.isArray(slots)||slots.length!==4||!slots[0]||!slots.every(x=>x===null||valid(x)))throw Error('slots')
 }
 async function pack(pass){
   const bytes=codec.encode(JSON.stringify(records()));
   if(bytes.length>8000000)throw Error('size');
   const salt=random(16),iv=random(12),key=await cryptKey(pass,salt);
   const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes);
   return new Blob([magic,salt,iv,data],{type:'application/octet-stream'})
 }
 async function unpack(pass,file){
   if(!file||file.size<49||file.size>8000048)throw Error('size');
   const data=new Uint8Array(await file.arrayBuffer());
   if(!magic.every((n,i)=>data[i]===n))throw Error('format');
   const key=await cryptKey(pass,data.slice(4,20));
   const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(20,32)},key,data.slice(32));
   const copy=JSON.parse(new TextDecoder().decode(raw));
   check(copy.slots);
   if(typeof copy.name!=='string'||copy.name.length>64||!Number.isSafeInteger(copy.time))throw Error('name');
   return copy
 }
 function install(copy,marks){
   if(!ProfileLock.writable()||marks.some((raw,i)=>raw!==Accounts.read(suffixes[i+1])))throw Error('changed');
   const keys=suffixes.map(suffix=>Accounts.scope()+suffix);
   const before=keys.map(key=>localStorage.getItem(key)),previous={meta,s,mode,storage};
   const next=copy.slots.map(x=>x===null&&!Accounts.session().guest?null:JSON.stringify(x));
   const put=(key,value)=>value===null?localStorage.removeItem(key):localStorage.setItem(key,value);
   const written=[];
   try{
     for(const i of [1,2,3,0]){
       if(before[i]===next[i])continue;
       put(keys[i],next[i]);written.push(i)
     }
     meta=copy.slots[0];s=meta.run;storage=true;mode='home';
     render();dlg.close();notify('Đã khôi phục hồ sơ và ba mốc thủ công.');
     ProfileLock.remember(next[0])
   }catch(error){
     for(const i of written.reverse())put(keys[i],before[i]);
     ({meta,s,mode,storage}=previous);render();throw error
   }
 }
 const available=()=>!!Accounts.session()&&!Accounts.session().beta26&&!!Accounts.scope;
 function panel(){
   if(!available())return '';
   let change;
   try{change=Accounts.credentials?.()}catch{return ''}
   return '<section class="vaultBox"><h3>Hồ sơ · '+Accounts.label()+'</h3><p>Bản sao có mật khẩu riêng gồm 5 ô hành trình, ký ức và cả ba mốc thủ công. Có thể chuyển sang hồ sơ mới trên máy khác.</p><div class="row wrap">'+
     btn('vaultSave','Sao lưu hồ sơ','save')+btn('vaultLoad','Khôi phục','back')+(change?btn('vaultPass',change.exists?'Đổi mật khẩu':'Đặt mật khẩu','lock'):'')+'</div></section>'
 }
 function open(action){
   const owner=Accounts.session(),load=action==='vaultLoad',change=action==='vaultPass',login=Accounts.credentials?.();
   if(change&&!login)return;
   const current=()=>owner===Accounts.session()&&dlg.open&&modal===action&&form.isConnected;
   const title=load?'Khôi phục hồ sơ':change?(login.exists?'Đổi':'Đặt')+' mật khẩu':'Sao lưu hồ sơ';
   const field=(id,label,autofill='new-password')=>'<label>'+label+'<input type="password" id="'+id+'" autocomplete="'+autofill+'" required maxlength="128"></label>';
   modal=action;
   dlg.addEventListener('close',()=>{if(!dlg.open&&form.isConnected)form.reset()},{once:true});
   dlg.innerHTML='<div class="spread modalHead"><h2>'+title+'</h2>'+ib('close','close','Đóng')+'</div>'+
     '<form class="vaultForm">'+(load?'<label>Chọn bản sao .vkk<input type="file" id="vaultFile" accept=".vkk" required></label>':
       change&&login.exists?field('vaultOld','Mật khẩu hiện tại','current-password'):'')+
     field('vaultKey',change?'Mật khẩu đăng nhập mới':'Mật khẩu bản sao',load?'off':'new-password')+
     (load?'':field('vaultRepeat','Nhập lại mật khẩu'))+
     '<small>'+(load?'Kiểm tra nội dung trước khi ghi vào hồ sơ '+Accounts.label()+'.':change?'Từ 8 ký tự. Chỉ dùng trên trình duyệt này. Không dùng chung với tài khoản khác.':'Từ 8 ký tự. Hãy giữ mật khẩu riêng. Nếu quên, bạn không thể mở tệp này.')+'</small>'+
     '<div role="alert"></div><div class="row wrap">'+btn('files','Quay lại','back')+'<button type="submit" class="primary">'+(load?'Xem bản sao':change?'Lưu mật khẩu':'Tải bản sao')+'</button></div></form>';
   const form=dlg.querySelector('form'),status=form.querySelector('[role=alert]');
   form.querySelector('[data-do=files]').type='button';dlg.scrollTop=0;
   form.onsubmit=async event=>{
     event.preventDefault();
     const send=form.querySelector('[type=submit]'),pass=el('vaultKey').value;
     if(send.disabled)return;
     if(!window.crypto?.subtle){status.textContent='Hãy dùng kết nối HTTPS hoặc mở bản ngoại tuyến bằng Chrome.';return}
     if(!load&&(pass.length<8||pass!==el('vaultRepeat').value)){status.textContent='Cần ít nhất 8 ký tự và hai lần nhập giống nhau.';return}
     send.disabled=true;status.textContent='Đang kiểm tra…';
     try{
       if(change){
         const raw=localStorage.getItem(login.key),entry=raw&&JSON.parse(raw);
         if(entry&&await verifier(el('vaultOld')?.value||'',entry.salt)!==entry.proof){status.textContent='Mật khẩu hiện tại chưa đúng.';return}
         const salt=hex(random(16)),proof=await verifier(pass,salt);
         if(!current())return;
         if(!ProfileLock.writable()){status.textContent=ProfileLock.warning();return}
         if(raw!==localStorage.getItem(login.key)||!!entry!==login.exists)throw Error('changed');
         localStorage.setItem(login.key,JSON.stringify({name:owner.name,salt,proof}));
         pop('files');notify('Đã lưu mật khẩu.');return
       }
       if(!load){
         const file=await pack(pass);
         if(!current())return;
         const a=document.createElement('a');
         a.href=URL.createObjectURL(file);a.download='VanKiepKy-'+new Date().toISOString().slice(0,10)+'.vkk';
         a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
         pop('files');return
       }
       const copy=await unpack(pass,el('vaultFile').files[0]);
       if(!current())return;
       const run=copy.slots[0].run;
       const marks=suffixes.slice(1).map(suffix=>Accounts.read(suffix));
       status.textContent='';
       askGame('Khôi phục vào '+owner.name+'?',copy.name+' · '+new Date(copy.time).toLocaleDateString('vi-VN')+' · '+(run?run.name+' · '+run.age+' tuổi':'Chưa có nhân vật')+' · '+copy.slots.slice(1).filter(Boolean).length+'/3 mốc. Thay cả 5 ô hành trình và 3 mốc thủ công, kể cả ô trống. Tên đăng nhập và mật khẩu của hồ sơ đích được giữ nguyên.','Khôi phục',()=>{
         if(!current())return;
         try{install(copy,marks)}catch(error){
           status.textContent=ProfileLock.warning()||(error.message==='changed'?'Mốc lưu đã đổi. Hãy kiểm tra và chọn lại bản sao.':'Không thể ghi bản sao. Hãy kiểm tra dung lượng lưu trữ.')
         }
       })
     }catch{
       if(current())status.textContent=load?'Mật khẩu sai hoặc tệp không hợp lệ. Chưa thay đổi dữ liệu.':'Không thể lưu. Kiểm tra các mốc lưu và quyền lưu trữ.'
     }finally{send.disabled=false}
   }
 }
 function go(id){
   if(!['vaultSave','vaultLoad','vaultPass'].includes(id))return false;
   if(available()&&dlg.open&&modal==='files'){try{open(id)}catch{notify('Không đọc được hồ sơ.')}}
   return true
 }
 return {verifier,panel,go}
})();

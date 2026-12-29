'use strict';
const Support=(()=>{
 const number='103601020906';
 function button(){
   return '<button type="button" class="supportLink" data-do="support" aria-haspopup="dialog"><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21Q1 13 1 8A5.8 5.8 0 0 1 12 5A5.8 5.8 0 0 1 23 8Q23 13 12 21Z" fill="#ad3e38" stroke="currentColor" stroke-width="1.5"/></svg>Ủng hộ</button>'
 }
 async function copy(){
   const status=dlg.querySelector('.supportStatus');
   try{
     await navigator.clipboard.writeText(number);
     status.textContent='Đã sao chép số tài khoản.'
   }catch{
     if(!status.isConnected||!dlg.open)return;
     const range=document.createRange();
     range.selectNodeContents(dlg.querySelector('.supportNumber'));
     const selection=getSelection();
     selection.removeAllRanges();selection.addRange(range);
     status.textContent='Hãy sao chép dãy số đã chọn.'
   }
 }
 function open(){
   if(mode!=='home'||dlg.open)return;
   modal='support';
   dlg.innerHTML=`<section class="supportPanel" aria-label="Ủng hộ Vạn Kiếp Ký">
     <header class="spread"><div><small>VẠN KIẾP KÝ</small><h2>Ủng hộ tùy tâm</h2></div>${ib('close','close','Đóng')}</header>
     <p>Cảm ơn bạn đã đồng hành cùng Vạn Kiếp Ký. Bạn có thể tự chọn số tiền khi quét mã trong ứng dụng ngân hàng.</p>
     <div class="supportBody">
       <div class="supportCode" role="img" aria-label="Mã VietQR của tác giả tại VietinBank"></div>
       <div class="supportInfo"><dl><dt>Ngân hàng</dt><dd>VietinBank</dd>
        <dt>Chủ tài khoản</dt><dd>TRAN THANH BINH</dd>
        <dt>Số tài khoản</dt><dd class="supportNumber">${number}</dd></dl>
        <div class="supportTools"><button type="button">Sao chép số</button><a download="VanKiepKy-VietQR.png">Tải ảnh QR</a></div>
        <span role="status" class="supportStatus"></span>
       </div>
     </div>
     <footer>Hãy kiểm tra tên người nhận trước khi chuyển. Ủng hộ hoàn toàn tự nguyện và không đổi lấy điểm hay vật phẩm.</footer>
   </section>`;
   dlg.showModal();dlg.scrollTop=0;
   const code=dlg.querySelector('.supportCode'),link=dlg.querySelector('a');
   const asset=getComputedStyle(code).backgroundImage.match(/^url\(["']?(.+?)["']?\)$/);
   if(!asset)link.remove();
   else{
     link.href=asset[1];
     // A file: URL cannot use the same-origin download attribute in Chrome.
     if(link.protocol==='file:'){
       link.removeAttribute('download');link.target='_blank';link.rel='noopener';
       link.textContent='Mở ảnh QR'
     }
   }
   dlg.querySelector('.supportTools button').onclick=copy
 }
 return {button,open}
})();

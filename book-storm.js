'use strict';
const BookStorm=(()=>{
 const beats=5,limit=2000,perfect=100,early=-25;
 const max=beats*perfect,threshold=max*.8;
 const bonus=falls=>30*Math.min(3,falls||0);
 function timing(b){
   const meet=1450-170*b.r,hold=250-45*b.r+bonus(b.falls);
   return {meet,hold,end:meet+hold}
 }
 function score(ms,t){
   if(ms>=limit)return 0;
   if(ms<t.meet)return early;
   if(ms<t.end)return perfect;
   return Math.max(1,99-Math.floor(50*(ms-t.end)/t.hold))
 }
 function ask(id,label,b,loss){
   const t=timing(b),duel=b.g===3;
   return `<section class="thunderAsk bookStorm"><div><small>${duel?'THIÊN PHẨM　/　LÔI KIẾP':'CÔNG PHÁP　/　ĐỘT PHÁ'}</small><h2>${label}</h2>
     <p>Chạm vào tâm ấn khi vòng sáng co vừa khít viền vàng.</p></div>
     <article><h3>${duel?'Trên '+threshold+'/'+max+' điểm giảm 40% máu và công của lôi ảnh':'Đạt 300/'+max+' điểm để tăng một cấp'}</h3>
     <p>${beats} nhịp, mỗi nhịp 2 giây. Đúng lúc +${perfect}, sớm −${-early}, trễ +1 đến +99, bỏ lỡ 0 điểm.</p>
     <p>Hai vòng gặp nhau sau ${(t.meet/1000).toFixed(2).replace('.',',')} giây, trùng khít trong ${t.hold} ms${b.falls?' (đã cộng '+bonus(b.falls)+' ms từ lần thử trước)':''}.</p>
     <p>${duel?'Phải thắng trận để đột phá. Từ 400 điểm trở xuống, lôi ảnh giữ toàn lực. ':''}<b>${duel?'Thua trận':'Dưới 300 điểm'}, thoát hoặc tải lại lúc bắt nhịp</b> mất ${loss} kinh nghiệm công pháp.</p>
     <div class="spread">${btn('close','Để sau','back')}${btn('bookStorm:'+id,duel?'Đón thiên lôi':'Bắt nhịp','mountain','primary')}</div></article></section>`
 }
 function arena(label){
   return `<section class="thunderAsk bookStorm"><div><small>LÔI KIẾP　/　${label}</small>
     <div class="stormTally"><b></b><span></span></div>
     <div class="stormField"><button type="button" class="stormSeal" aria-label="Chạm khi hai vòng trùng khít"><i></i><span></span></button></div>
     <div role="status"></div>
     <p>Khi hai vòng trùng khít, chạm tâm ấn hoặc nhấn Enter hay phím cách.</p>
     </div></section>`
 }
 function play(t,finish){
   const seal=dlg.querySelector('.stormSeal'),ring=seal.querySelector('i'),cue=seal.querySelector('span');
   const beat=dlg.querySelector('.stormTally b'),points=dlg.querySelector('.stormTally span'),status=dlg.querySelector('[role=status]');
   const scores=[],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
   let start=performance.now(),total=0,waiting=false;
   const active=()=>dlg.open&&seal.isConnected;
   function settle(ms,now){
     const n=score(ms,t);
     scores.push(n);total+=n;
     waiting=true;start=now+420;
     const verdict=n<0?'Quá sớm':n===perfect?'Hoàn mỹ':n?'Trễ nhịp':'Bỏ lỡ';
     status.textContent=verdict+' · '+(n>0?'+':'')+n+' điểm';
     points.textContent=total+' / '+max+' điểm';
     seal.dataset.state='rest';
     cue.textContent=n>0?'+'+n:n;
     if(scores.length===beats)finish({scores,total,won:total>threshold})
   }
   function draw(){
     if(!active())return;
     const now=performance.now(),ms=now-start;
     if(ms>=0)waiting=false;
     if(!waiting){
       if(ms>=limit)settle(ms,start+limit);
       else{
         const before=ms<t.meet,late=ms>=t.end;
         const size=before?2.1-1.1*ms/t.meet:late?1-.7*(ms-t.end)/(limit-t.end):1;
         if(!reduce)ring.style.transform='scale('+size+')';
         const state=before?'wait':late?'late':'ready';
         if(seal.dataset.state!==state){
           seal.dataset.state=state;
           cue.textContent=before?'Chờ':late?'Trễ':'Bấm';
           status.textContent=before?'Đợi hai vòng trùng khít':late?'Vẫn còn điểm':'Bấm ngay!';
           beat.textContent='Nhịp '+(scores.length+1)+' / '+beats;
         }
       }
     }
     if(scores.length<beats)requestAnimationFrame(draw)
   }
   function hit(){
     if(!active()||waiting)return;
     const now=performance.now();
     settle(now-start,Math.min(now,start+limit))
   }
   seal.onpointerdown=e=>{if(e.isPrimary&&e.button===0)hit()};
   seal.onkeydown=e=>{
     if(e.key!=='Enter'&&e.key!==' ')return;
     e.preventDefault();if(!e.repeat)hit()
   };
   seal.onclick=e=>{if(e.detail===0)hit()};
   points.textContent='0 / '+max+' điểm';
   seal.focus({preventScroll:true});
   draw()
 }
 return {ask,arena,timing,bonus,play,beats,threshold,max}
})();

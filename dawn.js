'use strict';
// Only a newly created life plays the three memories. No campaign time elapses here.
const Dawn=(()=>{
 const firstSteps=[
  'Ngươi rút một nhành trúc, thử lại đường kiếm đã vạch lên mặt đất suốt mấy năm. Lần này, vết kiếm chạy xa hơn đầu cành một tấc.',
  'Ngươi khum hai tay quanh ngọn lửa. Hơi nóng theo ý ngươi mà dịu dần, vừa đủ để giọt sương trên lá thuốc sôi lên mà không cháy lá.',
  'Ngươi đứng tấn đến khi nghe rõ từng nhịp tim. Theo một hơi thở dài, luồng khí ấm đầu tiên xuyên qua lớp gân cốt tưởng chừng cứng như đá.',
  'Ngươi chấm ngón tay vào nước, viết nốt nét bùa cuối cùng. Mặt đất đã khô mà nét chữ vẫn còn lơ lửng giữa không trung.',
  'Ngươi khẽ ngân một tiếng. Thanh âm đã dứt từ lâu, vậy mà trong lồng ngực vẫn còn một dây đàn rung mãi.',
  'Ngươi thử bước theo cái bóng của mình. Đến bước thứ bảy, ngươi đã sang bên kia đường mà cái bóng vẫn còn ở lại.',
  'Ngươi đổi chỗ hai viên sỏi trong trận đồ đã xếp đi xếp lại trăm lần. Một vòng gió nhỏ bỗng cuốn những cánh hoa vào giữa trận.',
  'Ngươi hạ tay, thôi huýt sáo. Con chim nhỏ nghiêng đầu. Trong khoảnh khắc, ngươi biết được cánh rừng nó vừa bay qua còn đẫm mưa đêm.',
  'Ngươi giơ tay đón giọt mưa đầu mùa. Một tiếng sấm rất khẽ nổi lên giữa hai ngón tay, rồi lan dọc cánh tay đến tận tâm mạch.',
  'Đêm qua ngươi mơ thấy một cánh cửa. Sáng nay, chỉ cần nhắm mắt, ngươi đã biết cách mở nó từ bên này.'
 ];
 const departures=[
  'Dưới Bến Lau, người lái đò chống sào chờ ngươi bước xuống. “Qua bờ bên kia chứ?”',
  'Gió sớm thổi căng những cánh buồm ở Bến Lụa. Trên mũi thuyền, có người gọi tên ngươi lần thứ hai.',
  'Tiếng trống mở cổng Vân Kinh dội qua phố dài. Dòng người ùa về bốn ngả, để trống trước mặt ngươi cả một con đường.',
  'Ở Bến Sa Vân, người bán bản đồ hỏi ngươi muốn đi đâu. Ngươi mua một tờ giấy trắng. “Ta sẽ tự vẽ lấy.”'
 ];
 let page=0,progress;
 function enter(){mode='dawn';page=0;progress=null;render()}
 function go(action){
   if(action==='dawnSkip'||action==='dawnNext'&&page===2){
     mode='play';progress=null;render();return
   }
   if(action!=='dawnNext'&&!(page&&action==='dawnBack'))return;
   page+=action==='dawnNext'?1:-1;progress=null;render()
 }
 function paint(){
   const [a,b,c]=s.talents,token=origins[s.origin][1],age=[7,10,s.age][page];
   const heading=[token,talents[a][0],paths[s.path][0]][page];
   const text=[childhoodOrigins[s.origin],childhoodTalents[a],firstSteps[s.path]][page];
   const first=page===0;
   const headingTop=[Birth.originName(s),'Thiên phú thức tỉnh',roots[s.root][0]+' linh căn · '+Road.at()][page];
   const ending=page===2?'<p>'+esc(departures[s.campaign])+'</p>':'';
   const tokenRow=page===1?'<div class="dawnGifts" data-reading-frame><small>Ba thiên phú theo ngươi suốt kiếp này</small><div>'+[a,b,c].map(i=>'<span>'+esc(talents[i][0])+'</span>').join('')+'</div></div>':'';
   app.innerHTML=`<section class="dawnScene memory${page}" aria-labelledby="memoryTitle">
    <div class="dawnVista" aria-hidden="true"></div>
    <header>${seal}<div><small>Vạn Kiếp Ký</small><b>${esc(s.name)}</b></div><button data-do="dawnSkip">Bỏ qua ${icon('next')}</button></header>
    <article>
     <div class="dawnTrack" aria-label="Ký ức ${page+1} trên 3">${[7,10,s.age].map((n,i)=>'<span '+(i===page?'aria-current="step"':'')+'>'+n+' tuổi</span>').join('')}</div>
     <div class="dawnMeta">${esc(headingTop)}</div>
     <h1 id="memoryTitle" tabindex="-1"><span>Năm ${age} tuổi</span>${esc(heading)}</h1>
     <div class="dawnStory"><p>${esc(text)}</p>${ending}</div>
     ${tokenRow}
     <footer>${first?'':'<button data-do="dawnBack" aria-label="Ký ức trước">'+icon('back')+'</button>'}
       <button data-do="dawnNext">${page===2?'Bắt đầu tu hành':'Ký ức tiếp theo'} ${icon('next')}</button>
     </footer>
    </article>
   </section>`;
   const box=app.querySelector('.dawnStory');
   if(!progress)window.scrollTo(0,0);
   app.querySelector('h1').focus({preventScroll:true});
   progress??={start:performance.now(),done:false};
   Reading.reveal([...box.children],progress,box)
 }
 // Reading consumes the first key while a memory is still appearing.
 document.addEventListener('keydown',e=>{
   if(mode!=='dawn'||e.defaultPrevented||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.key==='Escape'){e.preventDefault();go('dawnSkip')}
   else if(['Enter',' '].includes(e.key)&&!e.target.closest('button')){e.preventDefault();go('dawnNext')}
 });
 return {enter,paint,go}
})();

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
 function belongings(){
   const items=(s.pack?.bag||[]).map(id=>Gear.items[id]?.[0]).filter(Boolean);
   if(s.pill>0)items.push(s.pill+' linh đan');
   const books=(s.dao?.owned||[]).map(id=>Dao.names[id]).filter(Boolean);
   return [['Hành trang',items],['Bí kíp',books]].filter(([,list])=>list.length)
     .map(([label,list])=>`<p class="inkKit"><b>${label}</b> ${list.map(esc).join(' · ')}</p>`).join('')
 }
 function paintOpening(chosen,progress){
   const gifts=s.talents.map(id=>`<strong>${esc(talents[id][0])}</strong>`);
   app.innerHTML=`<section class="inkDawn" aria-labelledby="inkTitle">
    <article>
     <header>${seal}<small>Vạn Kiếp Ký</small><button class="plain" data-do="dawnSkip">Bỏ qua ${icon('next')}</button></header>
     <h1 id="inkTitle" tabindex="-1">Cánh hạc đầu xuân</h1>
     <div class="inkLines">
      <p>Năm ngươi vừa tròn <b>${s.age} tuổi</b>, một con hạc giấy bay vào hiên tránh mưa. Nó rỉa mãi một giọt nước dưới cánh. Ngươi lấy tay áo thấm hộ, giọt nước loang ra thành tên mình, <strong>${esc(s.name)}</strong>.</p>
      <p>Ngươi lần theo nếp gấp. Dưới hai chữ <b>xuất thân</b> là dòng mực nâu ghi <strong>${esc(Birth.originName(s))}</strong>. Dọc sống cánh, ba nét son lần lượt hé lộ ba <b>thiên phú</b> của ngươi.</p>
      <p class="inkGifts">${gifts.join(' · ')}</p>
      ${belongings()}
      <p>Hạc nhảy xuống thềm, ngoái cổ chờ. Ngoài ngõ, mưa vừa tạnh.</p>
     </div>
     ${chosen?`<div class="inkAnswer" tabindex="-1"><b>Ngươi đã chọn · Bước lên đường</b>
       <p>Ngươi đặt chân vào vũng nước trước thềm. Bóng hạc dưới chân bỗng dang cánh rộng bằng cả mái nhà. Trên lưng nó, một đứa trẻ <strong>bảy tuổi</strong> đang vẫy tay. Ngươi nhận ra nụ cười khuyết một chiếc răng cửa của mình.</p>
     </div>`:''}
     <footer><button class="primary" data-do="${chosen?'inkContinue':'inkWalk'}">${chosen?'Đi tiếp':'Bước lên đường'} ${icon('next')}</button></footer>
    </article>
   </section>`;
   const box=app.querySelector(chosen?'.inkAnswer':'.inkLines');
   const target=chosen?box:app.querySelector('#inkTitle');
   target.focus({preventScroll:true});
   Reading.reveal([...box.querySelectorAll('p')],progress,box);
   if(chosen)app.querySelector('.inkDawn footer').scrollIntoView({block:'nearest'})
 }
 let page=0,progress;
 // The opening and its answer precede the three numbered memories.
 const prologue=-2,answer=-1;
 function enter(){mode='dawn';page=prologue;progress=null;window.scrollTo(0,0);render()}
 function go(action){
   if(action==='dawnSkip'||action==='dawnNext'&&page===2){
     mode='play';progress=null;render();FirstSteps.offer();return
   }
   if(page<0){
     if(action!=='dawnNext'&&action!==(page===prologue?'inkWalk':'inkContinue'))return;
     page++;progress=null;render();return
   }
   if(action!=='dawnNext'&&!(page&&action==='dawnBack'))return;
   page+=action==='dawnNext'?1:-1;progress=null;render()
 }
 function paint(){
   if(page<0){
     progress??={start:performance.now(),done:false};
     return paintOpening(page===answer,progress)
   }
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

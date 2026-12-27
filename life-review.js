'use strict';
// Reading progress is local to this run. Only finish() settles rewards.
const LifeReview=(()=>{
 const pages=['Nhập thế','Dấu chân','Luân hồi'];
 const sessions=new WeakMap();
 const available=()=>s&&!alive()&&!s.victory18;
 const button=()=>btn('lifeReview','Xem lại cuộc đời tu tiên','book','reviewLink');
 const crane=`<svg aria-hidden="true" class="reviewCrane" viewBox="0 0 188 126">
   <path fill="#dfaf6c" d="m73 77 60-73-22 66Z"/>
   <path fill="#ffefca" d="M88 80 15 7l34 65Z"/>
   <path fill="#edc68a" d="M88 80 15 7l68 45 18 25Z"/>
   <path fill="#f3cd8d" d="m44 67 63-3 47-37-37 58Z"/>
   <path fill="#fff3d7" d="M154 27 138 62l-21 23Z"/>
   <path fill="#ce9257" d="m154 27 29 18-36-4Z"/>
   <path fill="#f8dca3" d="m89 77-84 7 52-17Z"/>
   <path fill="#fff2d3" d="m117 85-76 37 43-62Z"/>
   <path fill="#dcb176" d="m117 85-76 37 57-48Z"/>
 </svg>`;
 function memories(){
   // Journals are newest first and capped at 180 entries. A missing year is never inferred.
   const rows=s.log.filter(x=>x.age>=16&&x.age<=s.age&&x.title&&x.title!=='Nhập thế'&&x.title!==ends[s.ending][0]).reverse();
   const mark=RouteMark.memory();
   const chosen=mark?[mark]:[];
   const unseen=row=>!chosen.some(x=>x.age===row.age||x.title===row.title);
   for(const match of [/^(Đột phá|Thăng Phúc địa|Ngộ đạo)/i,/thư|hẹn|duyên|đạo lữ|bái sư|trứng nở|Lạc Ninh/i,/^(Thắng|Danh hiệu|Đèn không tắt|Phượng sinh)/i]){
     const row=rows.find(x=>match.test(x.title)&&unseen(x));
     if(row&&chosen.length<3)chosen.push(row)
   }
   for(const row of rows.reverse()){
     if(chosen.length===3)break;
     if(unseen(row))chosen.push(row)
   }
   return chosen.sort((a,b)=>a.age-b.age).map(({age,title,body})=>{
     const line=Reading.lines(body.split(/[•·]/,1)[0])[0]||'';
     const excerpt=line.length<=125&&/[.!?…]”?$/.test(line)?esc(line):'';
     return `<p class="reviewMark"><b>${age} tuổi · ${esc(title)}</b>${excerpt}</p>`
   }).join('')
 }
 function scene(page){
   const token=esc(origins[s.origin][1]),firstAge=s.campaign===2?18:16;
   if(page===0)return [esc(s.name),`
     <p>Con hạc giấy năm xưa lại đậu dưới hiên. Ngươi mở cánh nó ra. Bên trong, nét mực của năm ${firstAge===18?'mười tám':'mười sáu'} tuổi vẫn còn nguyên.</p>
     <p>“Ta là <b>${esc(Birth.originName(s))}</b>. Hôm nay ta lên đường, mang theo kỷ vật <b>${token}</b>.”</p>
     <p>${s.age===firstAge?'Mực trên cánh hạc còn chưa kịp khô.':'Lật sang mặt kia, ngươi thấy nét chữ ấy đã đổi bao lần.'}</p>`];
   if(page===1)return ['Những dòng còn lại',`
     ${memories()||'<p>Trang giấy vẫn còn nhiều chỗ trắng. Nét bút đầu tiên đậm đến nỗi hằn cả sang trang sau.</p>'}
     <p class="reviewPath">${esc(paths[s.path][0])} · ${esc(Stage27.title())} · Thắng ${s.won} trận</p>`];
   return [esc(ends[s.ending][0]),`
     <p>${s.age} tuổi${s.fatalTrial32?', ngươi không qua khỏi lôi kiếp':s.ending===0?', ngọn đèn của ngươi vụt tắt':s.age>=Stats.life()?', thọ nguyên đã tận':''}. Ngươi khép sổ.</p>
     <p>Đứa trẻ bảy tuổi trên lưng hạc chìa tay. “Lần này, người có về nhà không?”</p>
     <p>Ngươi đặt tay vào bàn tay bé xíu ấy. “Ừ. Ta về.”</p>
     ${Vow.review()}${SnowPass.review()}
     <p class="reviewPath">Kiếp thứ ${meta.lives} · Đã nhận ${s.reward} mảnh ký ức</p>`]
 }
 function paint(){
   if(!available())return false;
   // Only death opens the review automatically. Retirement and story endings keep their own epilogues.
   if(!sessions.has(s)){
     if(s.ending!==0&&s.age<Stats.life())return false;
     sessions.set(s,{page:0,read:[]})
   }
   const session=sessions.get(s);
   if(!session)return false;
   const {page,read}=session,last=page===pages.length-1;
   const [title,story]=scene(page);
   document.body.className='dawn';
   app.innerHTML=`<section class="dawnScene lifeReview chapter${page}" aria-labelledby="reviewTitle">
     <div class="dawnVista" aria-hidden="true">${page===1?'':crane}</div>
     <header>${seal}<div><small>Kiếp thứ ${meta.lives}</small><b>Xem lại cuộc đời tu tiên</b></div>
       ${last?btn('lifeReview','Xem lại','book'):btn('reviewEnd','Bỏ qua','next')}</header>
     <article>
       <div class="dawnTrack">${pages.map((name,i)=>'<span '+(i===page?'aria-current="step"':'')+'>'+name+'</span>').join('')}</div>
       <h1 id="reviewTitle" tabindex="-1">${title}</h1>
       <div class="dawnStory">${story}</div>
       <footer>${page?btn('reviewBack','','back','',false,'Ký ức trước'):''}
         <button data-do="reviewNext">${last?'Đọc lời kết':'Ký ức tiếp theo'} ${icon('next')}</button>
       </footer>
     </article>
   </section>`;
   const box=app.querySelector('.dawnStory');
   app.querySelector('h1').focus({preventScroll:true});
   read[page]??={start:performance.now(),done:false};
   Reading.reveal([...box.children],read[page],box);
   return true
 }
 function go(action){
   if(!available()||dlg.open)return false;
   if(action==='lifeReview'&&['home','play'].includes(mode)){
     sessions.set(s,{page:0,read:[]});
     mode='play'
   }else{
     const session=sessions.get(s);
     if(!session||mode!=='play')return false;
     if(action==='reviewEnd'||action==='reviewNext'&&session.page===pages.length-1)sessions.set(s,null);
     else if(action==='reviewNext')session.page++;
     else if(action==='reviewBack'&&session.page)session.page--;
     else return false
   }
   window.scrollTo(0,0);
   render();
   return true
 }
 document.addEventListener('keydown',e=>{
   if(!app.querySelector('.lifeReview')||e.defaultPrevented||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||document.querySelector('dialog[open]'))return;
   if(e.key==='Escape'){e.preventDefault();go('reviewEnd')}
   else if(['Enter',' '].includes(e.key)&&!e.target.closest('button')){e.preventDefault();go('reviewNext')}
 });
 return {paint,button,go}
})();

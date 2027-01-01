'use strict';
// A single discipline complements any number of active laws. Its saved ID is independent of the law list.
const LawStyles=(()=>{
 const choices=[
   ['Nguyên pháp','Chỉ giữ công dụng vốn có của từng pháp tắc.'],
   ['Phá cương','Lượt 3, 6, 9… đòn chính mạnh thêm 24% và xuyên Lam thuẫn.'],
   ['Lam thuẫn','Giảm 18% sát thương đòn chính ở lượt 2 và 3 của đối thủ, lặp mỗi 4 lượt.'],
   ['Dương khí','Lượt 3 và 4, đòn chính mạnh thêm 12% và gỡ Tán kình. Lặp mỗi 4 lượt.'],
   ['Tán kình','Làm đòn chính của đối thủ yếu đi 15% ở lượt 2 và 3, lặp mỗi 4 lượt.'],
   ['Tĩnh tu','Mỗi năm bế quan thêm 8 tu vi. Mỗi bộ đang học thêm 6 kinh nghiệm khi chuyên tu một năm và 3 mỗi lần cảm ngộ khi du ngoạn.']
 ];
 const valid=id=>id===undefined||sane(id,choices.length);
 const available=(w,years=1)=>s?.level>=5&&!!w&&(w.law?.left>=years||w.secondLaw?.left>=years||LawInsight.learned().length>0);
 function current(years=1){
   const w=s?.haven?.world;
   return available(w,years)?w.style19||0:0
 }
 const quiet=(years=1)=>current(years)===5;
 function choose(w,id){
   if(!available(w)||!sane(id,choices.length)||id===current())return;
   w.style19=id;
   return 'Lối vận · '+choices[id][0]
 }
 function panel(w){
   if(!available(w))return '<small>Cảm ngộ hoặc vận tạm một pháp tắc để chọn lối giao đấu hay tu luyện.</small>';
   const picked=current();
   const options=choices.map(([name,text],i)=>'<button data-do="hvStyle:'+i+'" aria-pressed="'+(picked===i)+'"><b>'+name+'</b><small>'+text+'</small></button>').join('');
   return '<details class="lawStyles" data-home="lawStyles"><summary>Chọn lối vận · '+choices[picked][0]+'</summary>'+
     '<p>Đổi miễn phí ngoài trận. Dùng chung một lối cho mọi pháp tắc. Khi đã ngộ một pháp tắc, lối vận theo ngươi suốt kiếp. Nếu chỉ vận tạm, lối vận hết khi ô cuối cùng tan. Giải Tam vực giữ lựa chọn lúc ghi danh.</p>'+
     '<div class="lawList">'+options+'</div></details>'
 }
 // With no snapshot the duel or tournament predates disciplines, including the opponent's.
 function pair(mine,theirs,enemy,style){
   if(style===undefined)return;
   const add=(list,id)=>{
     const [name,text]=choices[id];
     list.push({style:id,name,text})
   };
   if(style>0&&style<5)add(mine,style);
   if(enemy>=0)add(theirs,1+enemy%4)
 }
 function modifiers(a,b,notes){
   const attack=a.laws.find(e=>e.style)?.style;
   const defense=b.laws.find(e=>e.style)?.style;
   const beat=(a.turn-1)%4+1;
   const burst=attack===1&&a.turn%3===0;
   const boost=attack===3&&beat>=3;
   const guard=defense===2&&[2,3].includes(beat);
   const bind=defense===4&&[2,3].includes(beat);
   if(burst)notes?.push('Phá cương +24%'+(guard?' · Xuyên Lam thuẫn':''));
   if(boost)notes?.push('Dương khí +12%'+(bind?' · Gỡ Tán kình':''));
   if(guard&&!burst)notes?.push('Lam thuẫn −18%');
   if(bind&&!boost)notes?.push('Tán kình −15%');
   return {bonus:(burst?24:boost?12:0)-(bind&&!boost?15:0),ward:guard&&!burst?-18:0}
 }
 return {valid,available,current,quiet,choose,panel,pair,modifiers}
})();

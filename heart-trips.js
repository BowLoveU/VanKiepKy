'use strict';
const HeartTrips=(()=>{
 const routes=[
   {place:'Bến Nguyệt Sa',trust:40,fee:0,skill:'Song Yến',power:16,when:'hai lượt đầu',trigger:(b,turn)=>turn<=2,
    scene:'Mưa xuân xóa mất lối ra bến. Một đôi én rẽ màn nước rồi cùng sà xuống bên thuyền.',
    choices:[['Cùng che áo chạy qua mưa','Hai cái đầu chen dưới một vạt áo. Chưa tới bến, đôi chân đã bước cùng nhịp.'],
      ['Đua cùng đôi én','Mỗi khi một người hụt chân, người kia lập tức đỡ lấy. Tới nơi, cả hai cùng nhận mình thua.']]},
   {place:'Cầu Tam Điệp',trust:55,fee:24,skill:'Tam Điệp Triều',power:30,when:'lượt 3, 6, 9…',trigger:(b,turn)=>turn%3===0,
    scene:'Dưới ba nhịp cầu, tiếng sóng dội vào đá. Hai nhịp ngắn, một nhịp dài, rồi mặt sông lặng như gương.',
    choices:[['Thả đèn qua ba nhịp cầu','Hai ngọn đèn gặp nhau ở nhịp cuối. Bên vai ngươi, một điều ước được thì thầm ba lần.'],
      ['Tập kiếm theo nhịp sóng','Hai đường kiếm chạm mặt nước cùng lúc. Đến con sóng thứ ba, tiếng kiếm vang xa tận bờ bên kia.']]},
   {place:'Đỉnh Tàn Hà',trust:70,fee:42,skill:'Lạc Nhật',power:22,when:'địch còn tối đa nửa máu',trigger:b=>b.hp*2<=b.max,
    scene:'Mặt trời vừa khuất một nửa sau sườn tây. Hai chiếc bóng trên vách núi đã nhập làm một.',
    choices:[['Ngồi lại đợi sao lên','Một bàn tay lặng lẽ tìm tay ngươi. Ngôi sao đầu tiên mọc đúng chỗ hai ngón út đang chạm nhau.'],
      ['Luyện kiếm giữa nắng tàn','Ánh chiều trượt dọc thân kiếm. Một đường dẫn lối, một đường theo sau, vừa kịp khép lại khi nắng tắt.']]}
 ];
 function valid(a){
   if(a.trips20===undefined)return a.form20===undefined;
   return a.step===4&&Array.isArray(a.trips20)&&a.trips20.length===routes.length&&a.trips20.every(x=>sane(x,3))&&
     sane(a.form20,routes.length+1)&&(!a.form20||!!a.trips20[a.form20-1])
 }
 const selected=a=>routes[a.form20-1];
 const caption=r=>r.skill+' +'+r.power+'% · '+r.when;
 const summary=a=>selected(a)?' · '+caption(selected(a)):'';
 function bonus(a,b,notes){
   const r=selected(a);
   if(!r||!r.trigger(b,(b.flow22?.hero||0)+1))return 0;
   notes.push(r.skill+' +'+r.power+'%');
   return r.power
 }
 const cost=r=>'3 tháng · '+(r.fee?r.fee+' linh thạch':'Không tốn linh thạch');
 function block(a,i){
   if(a.step!==4||a.fallen!==undefined||a.trips20?.[i])return 'Chưa thể đi';
   const r=routes[i];
   if(a.trust<r.trust)return 'Cần '+r.trust+' tin cậy';
   if(Calendar22.ageAfter(Calendar22.cost.outing)>=Stats.life())return 'Không đủ thọ nguyên';
   return s.coin<r.fee?'Thiếu '+(r.fee-s.coin)+' linh thạch':''
 }
 function reward(a,k){
   const trust=Math.min(k?3:8,100-a.trust);
   return '+'+trust+' tin cậy'+(k&&(a.rank||1)<7&&(a.study||0)<2?' · +1 cảm ngộ':'')
 }
 function panel(a){
   const done=a.trips20?.filter(Boolean).length||0;
   const pick=(id,label)=>'<button data-do="fateForm:'+id+'" aria-pressed="'+(id===a.form20)+'">'+label+'</button>';
   const list=routes.map((r,i)=>{
     const choice=a.trips20?.[i];
     if(choice)return '<div class="tripLearned"><small>'+r.place+' · '+r.choices[choice-1][0]+'</small>'+pick(i+1,(a.form20===i+1?'Đã chọn · ':'Chọn ')+caption(r))+'</div>';
     const reason=block(a,i);
     return '<details class="tripRoute"><summary><b>'+r.place+'</b> · '+cost(r)+'<small>'+caption(r)+' · '+(reason||'Đủ '+r.trust+' tin cậy')+'</small></summary><p>'+r.scene+'</p>'+
      r.choices.map(([label],k)=>btn('fateTrip:'+(2*i+k),label+'<small>'+reward(a,k)+'</small>','','tripChoice',!!reason)).join('')+'</details>'
   }).join('');
   return '<section class="heartTrips"><h3>Du ngoạn cùng nhau · '+done+'/'+routes.length+'</h3>'+
    '<small>Mỗi nơi đi một lần cùng đạo lữ. Sau chuyến đi, thế vừa học được chọn sẵn. Mời đạo lữ Hợp kích để dùng thế này trong trận.</small>'+
    list+(done?pick(0,(a.form20===0?'Đã chọn · ':'Chọn ')+'Hợp kích cơ bản'):'')+'</section>'
 }
 function action(a,n,id,code,ask){
   if(id==='fateForm'){
     if(!sane(code,routes.length+1)||!a.trips20||code&&!a.trips20[code-1]||a.form20===code)return true;
     a.form20=code;save();render();
     app.querySelector('[data-do="fateForm:'+code+'"]')?.focus();
     return true
   }
   if(id!=='fateTrip')return false;
   const i=Math.floor(code/2),k=code%2;
   if(!sane(code,routes.length*2)||block(a,i))return true;
   const r=routes[i],[label,story]=r.choices[k],age=s.age;
   ask('Cùng '+n+' đến '+r.place+'?',label+' · '+cost(r)+'. '+reward(a,k)+'. Mở và chọn '+caption(r)+'.','Lên đường',()=>{
     if(s.fate?.active!==a||!alive()||s.age!==age||!Desk.is('heart')||s.battle||s.outcome16||s.victory18||Road.compulsory()||block(a,i))return;
     const gain=reward(a,k);
     s.coin-=r.fee;
     (a.trips20??=routes.map(()=>0))[i]=k+1;
     a.form20=i+1;
     a.trust=Math.min(100,a.trust+(k?3:8));
     if(k&&(a.rank||1)<7)a.study=Math.min(2,(a.study||0)+1);
     a.note=story+' '+gain+' · Đã học '+r.skill+'.';
     HeartChat.write(a,r.scene,label,a.note);
     year('Du ngoạn cùng '+n+' · '+r.place,a.note+(r.fee?' · −'+r.fee+' linh thạch.':''),{},0,Calendar22.cost.outing);
     Desk.refresh(true)
   });
   return true
 }
 return {valid,summary,bonus,panel,action}
})();

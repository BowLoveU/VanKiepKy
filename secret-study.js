'use strict';
const SecretStudy=(()=>{
 const arts=SecretArts;
 const fee=()=>Math.min(7,Spirit26.cap());
 const reason=()=>s.age+1>=Stats.life()?'Không đủ thọ nguyên':Spirit26.energy()<fee()?'Thiếu '+(fee()-Spirit26.energy())+' linh tức':'';
 const cost=()=> '1 năm · '+fee()+' linh tức';
 function recipes(){
   return '<details><summary>Tra 25 Bí Pháp theo hệ chính và phụ</summary>'+arts.elements.map((e,j)=>
     '<details><summary>Tu chính hệ '+e+'</summary>'+arts.elements.map((side,k)=>
      '<p>Phụ '+side+' · <b>'+arts.names[j*5+k]+'</b><br>'+arts.describe(j*5+k)+'</p>').join('')+'</details>').join('')+'</details>'
 }
 function panel(){
   if(s.dao.second<0)return '<section class="secretStudy"><b>Bí Pháp</b><p>Chọn thêm một bộ tu phụ để nghiên cứu. Nếu chưa mở Song mạch, xem Kinh nghiệm và tu phụ.</p>'+recipes()+'</section>';
   const v=arts.current(),id=arts.id(),done=v?.done,solve=v?.board;
   const label=done?'Đã lĩnh ngộ':solve?'Giải trận đồ':(v?.years===3?'Lập lại trận':'Nghiên cứu')+' · '+cost();
   return '<section class="secretStudy"><small>BÍ PHÁP　/　'+Dao.names[s.dao.main]+' + '+Dao.names[s.dao.second]+'</small>'+
    '<h3>'+arts.names[id]+'</h3><p>'+arts.describe(id)+'</p>'+
    (done?'<b>Đã lĩnh ngộ · Dùng trong giao đấu</b>':
      '<div class="row wrap">'+btn('secretWork',label,'book','primary',!solve&&!!reason())+'<span>'+(v?.years||0)+'/3 năm'+(!solve&&reason()?' · '+reason():'')+'</span></div>')+
    '<small>Giữ kỹ năng cả hai bộ. Cần đúng cặp và thứ tự. Mỗi 4 lượt ra tay có thể ghép thêm một đòn Bí Pháp.</small>'+recipes()+'</section>'
 }
 // Each press flips the centre and orthogonal neighbours. Scramble from the target
 // with six distinct presses, so reversing the same moves is always a solution.
 function flip(mask,i){
   for(const j of [i,i-4,i+4,i-1,i+1])if(j>=0&&j<16&&Math.abs(i%4-j%4)<=1)mask^=1<<j;
   return mask
 }
 function create(v){
   const pool=Array.from({length:16},(_,i)=>i);
   let mask=0;
   for(let n=0;n<6;n++)mask=flip(mask,pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
   v.board=mask||flip(0,5);v.moves=7
 }
 function draw(v,focus){
   modal='secretGrid';
   dlg.innerHTML='<section class="secretPuzzle"><div class="spread"><h2>'+arts.names[arts.id()]+'</h2>'+ib('close','close','Để sau')+'</div>'+
     '<p>Tắt hết đèn. Chạm một ô sẽ đảo sáng và tối của ô đó cùng các ô kề trên, dưới, trái, phải.</p>'+
     '<div class="secretGrid">'+Array.from({length:16},(_,i)=>{
       const on=!!(v.board&(1<<i));
       return '<button data-do="secretFlip:'+i+'" aria-pressed="'+on+'" aria-label="Ô '+(i+1)+(on?' sáng':' tối')+'">'+(on?'◆':'◇')+'</button>'
     }).join('')+'</div><b role="status">Còn '+v.moves+' lượt</b><p>Hết lượt cần lập lại trận, tốn '+cost()+'. Đóng để giữ thế trận.</p></section>';
   if(!dlg.open)dlg.showModal();
   if(focus!==undefined)dlg.querySelectorAll('.secretGrid button')[focus].focus({preventScroll:true})
 }
 function press(v,i){
   if(!dlg.open||modal!=='secretGrid'||!v?.board||!sane(i,16))return;
   v.board=flip(v.board,i);v.moves--;
   if(v.board&&v.moves){save();draw(v,i);return}
   const title=arts.names[arts.id()];
   if(!v.board)v.done=true;
   delete v.board;delete v.moves;dlg.close();
   log(v.done?'Lĩnh ngộ · '+title:'Trận đồ tan vỡ',v.done?'Khi giao đấu, chọn '+title+' để ghép vào đòn kế tiếp.':'Giữ lại ba năm nghiên cứu. Lập trận mới để thử lại.');
   Desk.refresh(true)
 }
 function go(id,i){
   if(!['secretWork','secretFlip'].includes(id))return false;
   if(!s||!alive()||s.battle||s.outcome16||s.victory18||!Desk.is('manual')||s.dao.second<0||arts.known())return true;
   const v=arts.current();
   if(id==='secretFlip'){press(v,i);return true}
   if(dlg.open||Road.compulsory())return true;
   if(v?.board){draw(v);return true}
   if(reason())return true;
   const owner=s,key=arts.pair(),age=s.age;
   askGame('Nghiên cứu '+arts.names[arts.id()]+'?',cost()+' cho lần này. Sau ba năm, giải trận đồ để lĩnh ngộ. '+(Haven.imminent()?'Kiếp nạn Phúc địa sẽ đến trong năm nay. ':'')+(Dao.systemWindow()?.warning||''),'Nghiên cứu',()=>{
     if(s!==owner||s.age!==age||!alive()||s.battle||s.outcome16||s.victory18||arts.pair()!==key||reason()||!Spirit26.spend(fee()))return;
     const rec=(s.dao.secrets??={})[key]??={years:0};
     rec.years=Math.min(3,rec.years+1);
     if(rec.years===3)create(rec);
     Life.year('Nghiên cứu · '+arts.names[arts.id()],rec.board?'Mười sáu đèn lần lượt bừng lên. Trở lại Công pháp để giải trận đồ.':'Hai luồng khí dần hòa nhịp. Đã nghiên cứu '+rec.years+'/3 năm.');
     Desk.refresh(true)
   });
   return true
 }
 return {panel,go,flip}
})();

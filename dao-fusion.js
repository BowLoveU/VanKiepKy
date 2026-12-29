'use strict';
// A fusion occupies the same cooldown as an ordinary star. The active pair cannot change mid-battle.
const DaoFusion=(()=>{
 const arts=[
   ['Kiếm hỏa đồng nguyên','Rút hết Xuất huyết và Thiêu đốt. Mỗi tầng thêm 35% công gốc. Nếu chưa có tầng, gieo mỗi loại 2 tầng thay cho sát thương thêm.'],
   ['Kiếm tuyết vô thanh','Khóa trang bị địch 2 lượt. Nếu địch đã trúng Băng giá, phá băng để cộng 100% công gốc. Nếu chưa, gieo Băng giá 3 lượt.'],
   ['Thanh đằng quấn kiếm','Hồi 10% máu tối đa và thêm 2% mỗi tầng Liên hoàn. Hồi dư thành khiên. Giữ các tầng Liên hoàn.'],
   ['Hồng lô hộ thể','Dựng khiên bằng 15% máu tối đa và gieo 2 tầng Hỏa diễm. Khiên tràn chuyển thành sát thương gốc.'],
   ['Tuyết thành phản chiếu','Chặn đòn tới. Mỗi 2 điểm khiên đang giữ thêm 1 sát thương gốc, tối đa bằng công gốc. Giữ khiên.'],
   ['Vạn mộc thành lũy','Chuyển 40% lượng máu thiếu thành khiên và hồi 15% máu tối đa. Nếu đang đầy máu, dựng khiên 15% thay thế.'],
   ['Đan hỏa luyện thần','Đốt sạch khí còn lại sau đòn. Mỗi khí thêm 40% công gốc. Đốt ít nhất 3 khí sẽ gieo 3 tầng Thiêu đốt.'],
   ['Nguyệt chiếu hàn đàm','Nạp đầy 5 khí, gieo Băng giá 3 lượt. Khi bắt đầu với ít nhất 3 khí, khóa trang bị địch 2 lượt.'],
   ['Xuân hồi linh đài','Hồi 30% máu thiếu, nạp đầy 5 khí và xóa chờ đan. Mỗi khí lúc đầu thêm khiên bằng 2% máu tối đa.']
 ];
 const bases=['Kiếm cốt','Ngọc cốt','Linh đài'],fields=['Xích diệm','Hàn vực','Trường xuân'];
 const id=z=>z&&z.base>=0&&z.field>=0?z.base*3+z.field:-1;
 const learned=(z,family)=>[3,9].some(n=>z.stars?.includes(family*15+n));
 const ready=z=>id(z)>=0&&learned(z,z.base)&&learned(z,z.field+3);
 const name=()=>arts[id(s.spirit26)]?.[0]||'Hợp chiêu';
 const describe=()=>'<p>'+arts[id(s.spirit26)][1]+'</p>';
 function combinations(family){
   const row=family<3;
   const items=(row?fields:bases).map((partner,i)=>{
     const [title,effect]=arts[row?family*3+i:i*3+family-3];
     return '<li><b>'+partner+' · '+title+'</b><p>'+effect+'</p></li>'
   });
   return '<details class="daoCombos"><summary>Xem 3 cách phối chiêu</summary>'+
     '<p>Học đến sao thứ 2 của một chòm ở mỗi nhánh. Chọn cả hai nhánh để dùng chiêu ghép thay cho Tinh chiêu.</p><ul>'+items.join('')+'</ul></details>'
 }
 function path(){
   const z=s.spirit26;
   if(id(z)<0)return '<details><summary>Hợp chiêu · 9 cách ghép</summary><p>Chọn một đạo cơ và một lĩnh vực. Học tới sao thứ 2 ở một chòm của mỗi nhánh để ghép hai nguồn sức mạnh.</p></details>';
   const need=[!learned(z,z.base)&&bases[z.base],!learned(z,z.field+3)&&fields[z.field]].filter(Boolean);
   return '<details><summary>Hợp chiêu · '+name()+' · '+(need.length?'Chưa mở':'Đã mở')+'</summary>'+
    '<p>'+bases[z.base]+' × '+fields[z.field]+'</p>'+describe()+
    '<p>'+(need.length?'Học tới sao thứ 2 ở một chòm của '+need.join(' và ')+'.':'Trong trận, chọn Hợp chiêu ở mục Tinh chiêu. Dùng chung thời gian hồi 3 lượt.')+'</p></details>'
 }
 function cast(b,m,hit,factor,qi){
   const lines=m.notes,a=DaoPassives.state(b),z=s.spirit26;
   const mark=(key,n)=>(m.seeds??=[]).push([key,n]);
   const lock=()=>{b.starCast.lockUntil=b.flow22.foe+2;lines.push('Khóa trang bị địch 2 lượt')};
   const frost=()=>mark('frost',1);
   const shield=value=>DaoWard.shield(b,value,lines);
   const heal=value=>DaoWard.recover(b,value,lines,name());
   let extra=0;
   lines.push('Hợp chiêu '+name());
   switch(id(z)){
     case 0:{
       const n=(a.bleed?.length||0)+(a.burn?.length||0);
       if(n){delete a.bleed;delete a.burn;extra=s.atk*.35*n}
       else{mark('bleed',2);mark('burn',2)}
       break
     }
     case 1:
       lock();
       if(a.frost){delete a.frost;extra=s.atk}else frost();
       break;
     case 2:{
       const amount=Math.floor(s.max*(10+2*(a.combo||0))/100),missing=s.max-s.hp;
       heal(amount);
       if(amount>missing)shield(amount-missing);
       break
     }
     case 3:{
       const before=DaoWard.reserve(b),amount=Math.floor(s.max*.15);
       shield(amount);extra=amount+before-DaoWard.reserve(b);mark('flame',2);
       break
     }
     case 4:
       factor=CombatEffects.block(m,name());extra=Math.min(s.atk,DaoWard.reserve(b)/2);
       break;
     case 5:
       if(s.hp===s.max)shield(s.max*.15);
       else{shield((s.max-s.hp)*.4);heal(s.max*.15)}
       break;
     case 6:
       extra=s.atk*.4*b.qi;
       if(b.qi>=3)mark('burn',3);
       lines.push('Đốt '+b.qi+' khí');b.qi=0;
       break;
     case 7:
       DaoPassives.charge(b,5,lines,name());frost();if(qi>=3)lock();
       break;
     case 8:
       heal((s.max-s.hp)*.3);DaoPassives.charge(b,5,lines,name());
       b.flow22.pillWait=0;shield(s.max*qi*.02);
       break
   }
   if(Math.floor(extra))lines.push('Hợp chiêu +'+Math.floor(extra)+' sát thương gốc');
   return [hit+Math.floor(extra),factor]
 }
 return {ready,name,describe,path,cast,combinations}
})();

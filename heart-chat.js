'use strict';
// Short exchanges belong to the person, including when another thread is in focus.
const HeartChat=(()=>{
 const visits=[
  ['Trên nương còn một gùi thuốc. Con sói nằm đè lên quai, cứ hễ ta đến gần lại nhe nanh.','Ta sẽ lần theo vết chân sói con.','Sói mẹ theo tiếng con đi mất. Trong gùi còn một nhúm lông ấm. Ta ép nó vào trang sách có tên ngươi.','Lang yêu giữ nương','Ngươi vừa quay lưng, ta đã đếm đủ cả trăm lá thuốc. Thế mà lúc băng tay cho ngươi, ta lại quên mất cách thắt nút.'],
  ['Có kẻ chặn đường đòi thu phí qua cầu. Người vẽ cây cầu cho hắn năm ấy lại chính là ta.','Vẽ cho dân làng một đường vòng nhé?','Ta vẽ xong rồi. Đường xa hơn một dặm, qua cả ngõ nhà ta. Mai ngươi thử đi nhé.','Đao khách giữ cầu','Người qua cầu đầu tiên là bà cụ bán tương. Bà trả công hai ta một đôi đũa, mỗi người một chiếc.'],
  ['Bầy dơi quấy cả xóm học đàn. Ta bịt một tai rồi, mà tiếng còn rát quá.','Hãy thử hạ dây đàn xuống một cung.','Chúng bay cả vào hang. Ta vừa so dây lại, con bé nhà bên đã chạy sang xin học cái cung mới của hai ta.','Dơi quỷ dưới mái','Lâu lắm rồi sân nhà mới tĩnh thế. Ta kéo ghế ra ngồi cạnh ngươi, chẳng muốn gảy đàn nữa.'],
  ['Con diều mang thư bị ưng đen quắp lên núi. Trên ấy có lời người ta nhờ gửi về nhà.','Ta thả diều giấy đỏ dụ nó xuống.','Nó tha diều đỏ đi xây tổ. Mai ta làm thêm một con nhé, ngươi giữ dây cho ta.','Hắc ưng đoạt thư','Thư đã tới nơi. Còn cánh diều rách, ta vá bằng mảnh tay áo ngươi bỏ lại.'],
  ['Kẻ trộm đồng nấp ở lò phía nam. Nếu chúng quay lại, ta chẳng giữ nổi cái chuông này.','Ta gọi cả xóm đến nghe thử chuông.','Đêm ấy đông quá, bọn trộm bỏ đi. Có người hỏi sao ta cứ nhìn xuống hàng ghế ngươi ngồi.','Trộm đồng bịt mặt','Ta gõ thử một tiếng. Chưa hết ngân, ngươi đã gõ lại lên vỏ kiếm. Đến giờ ta vẫn nhớ nhịp ấy.'],
  ['Dưới ải có hổ trắng. Tuyết phủ kín đường, đội gánh lương vẫn chưa về.','Đốt lửa dọc sườn tây dẫn họ đi vòng.','Từ trên cao nhìn xuống, đốm lửa cuối cùng chao mãi. Hóa ra ngươi đang vẫy ta.','Bạch hổ cửa ải','Cả đội đã về. Ta giấu một củ khoai nướng trong tay áo cho ngươi, chạy xuống đến nơi thì nóng bỏng cả khuỷu tay.'],
  ['Thủy quái quấn dây neo. Trên đò còn một đôi vợ chồng già chờ về ăn giỗ.','Cắt dây, ta cùng chèo vào bãi cạn.','Đôi cụ mời ở lại ăn cơm. Ta lỡ kể chuyện ngươi, suýt để nồi cơm bén cả đáy.','Thủy quái dưới đò','Dây neo đã gỡ. Cụ bà dúi cho ta hai miếng trầu, bảo người kia ngượng thì cứ để dành.'],
  ['Có một bóng mực cứ ăn dần tên ngươi trong sổ mộng. Đến sáng chắc chỉ còn họ.','Ta sẽ viết vào lòng tay ngươi.','Ta vừa tỉnh đã nắm chặt tay. Mực in cả lên má, vậy mà soi gương lại đọc được tên ngươi.','Mộng yêu nuốt chữ','Mực tan rồi. Trên giấy còn nét bút của ngươi, bên cạnh là tên ta viết lúc nào chẳng biết.']
 ];
 visits.push(...HeartRoster.people.map(p=>p.visit));
 const limit=12;
 function valid(a,age){
   return (a.visit===undefined||[1,2].includes(a.visit))&&
    (a.letters===undefined||Array.isArray(a.letters)&&a.letters.length<=limit&&a.letters.every(m=>
      Array.isArray(m)&&m.length===4&&sane(m[0],age+1)&&m.slice(1).every(t=>typeof t==='string'&&t.length<=1000)))
 }
 function write(a,question,reply,result){
   (a.letters??=[]).push([s.age,question,reply,result]);
   if(a.letters.length>limit)a.letters.shift()
 }
 function history(a,n){
   if(!a.letters?.length)return '';
   return '<details class="heartLetters"><summary>Đọc lại thư · '+a.letters.length+'</summary>'+
    a.letters.map(([age,q,me,response])=>'<div><small>'+age+' tuổi · '+esc(n)+'</small><p>'+esc(q)+'</p><p class="sent">'+esc(me)+'</p><p>'+esc(response)+'</p></div>').join('')+'</details>'
 }
 function invitation(a){
   if(a.visit)return '';
   const [q,reply,,enemy]=visits[a.id];
   return '<section class="heartVisit" data-reading-frame><h3>Thư nhờ giúp đỡ</h3><p>'+q+'</p>'+
    btn('fateVisit:1',reply+'<small>Gợi ý cách giải quyết · +'+Math.min(8,100-a.trust)+' tin cậy</small>','','visitReply')+
    btn('fateVisit:2','Đánh '+enemy+'<small>Thắng +'+Math.min(16,100-a.trust)+' tin cậy · Có thể tử trận</small>','','visitReply')+
    '<small>Chọn một cách giúp. Cả hai cách đều không tốn năm.</small></section>'
 }
 function resolve(a,k,n){
   const [q,reply,answer,enemy,won]=visits[a.id];
   const gain=Math.min(k===1?8:16,100-a.trust);
   a.visit=k;a.trust+=gain;
   a.note=(k===1?answer:won)+' Tin cậy +'+gain+'.';
   write(a,q,k===1?reply:'Đánh '+enemy,a.note);
   log('Thư của '+n,a.note)
 }
 function visit(a,k,n,ask){
   if(a.visit||![1,2].includes(k))return;
   if(k===1){resolve(a,k,n);save();render();return}
   const enemy=visits[a.id][3];
   ask('Đánh '+enemy+'?',n+' đang chờ. Nếu thắng, ngươi được thêm tối đa 16 tin cậy. Trận này không tốn năm. Nếu cạn sinh lực, ngươi có thể mất mạng.','Vào trận',()=>{
     if(s.fate?.active!==a||a.visit||a.fallen!==undefined||s.battle||!alive()||!Desk.is('heart'))return;
     fight(enemy,false);
     const hp=65+10*a.id;
     Object.assign(s.battle,{tag:'heartQuest',heartId:a.id,hp,max:hp,power:10+a.id});
     Desk.refresh()
   })
 }
 function victory(b,n){
   const a=s.fate?.active;
   if(a&&a.id===b.heartId&&!a.visit)resolve(a,2,n)
 }
 return {valid,write,history,invitation,visit,victory}
})();

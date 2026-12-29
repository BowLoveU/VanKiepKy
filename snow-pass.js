'use strict';
// Keep only the first outcome in a life. Reopening a chapter never changes the deck.
const SnowPass=(()=>{
 const valid=x=>x===undefined||x==='lit'||x==='lost';
 const previous=()=>Journeys.previous()?.snowPass;
 const hints={
   lit:'Trên đèo có người để dành cho ngươi một ngọn đèn.',
   lost:'Dưới nền trạm cũ, một tiếng chuông vẫn đợi lời đáp.'
 };
 function stories(tryIt,steady){
   return {
     lit:['Người cho mượn lửa',
       'Chân đèo có một quán nhỏ. Dưới mái hiên, mười hai ngọn đèn cùng cháy. Mỗi khách lên núi lấy một ngọn đèn. Sang bên kia đèo, họ lại treo đèn lên.\n\nBà lão giữ quán ngồi hong một đôi tất bên lò. Thấy ngươi, bà cười, dúi vào tay ngươi chiếc đèn thứ mười ba. “Ta là Tào Mễ. Ông nội ta dặn, nếu gặp người biết nghe tiếng chuông hụt nhịp thì trả lại tiền dầu.”\n\nMột đoàn người đưa thuốc đang đợi dưới chân đèo. Bấc đèn trong tay ngươi vừa chuyển đỏ.',
       tryIt('Dẫn đoàn men theo dải tuyết',1,16,
         'Ngươi ghì sợi dây cuối đoàn cho tới khi người gánh thuốc đặt được cả hai chân lên bậc cửa. Tào Mễ đếm đủ người rồi mới thổi đèn. Lần này bà không phải đếm lại.',{xp:42,good:2},
         'Tuyết sụt dưới gót. Người đi sau níu được đai áo ngươi, nhưng cả đoàn phải trú lại. Tào Mễ ngồi bên thềm, kiên nhẫn vá đôi tất rách của ngươi.',{hp:-5}),
       steady('Thay bấc đèn đỏ ở từng cột trạm',
         'Trong mỗi ống bấc đều cuộn một mảnh giấy ghi tên người đã qua đèo. Dòng cuối cùng là tên một đứa trẻ viết sai chữ Mễ. Bà lão vụng về gấp nó lại, lén nhét vào tay ngươi một viên đan giữ ấm.',{pill:1,good:1}),
       steady('Dạy bọn trẻ nghe hồi chuông',
         'Hai tiếng nhanh, một tiếng chậm. Đến lượt đứa bé nhất, tiếng cuối bỗng hụt đi. Từ bên kia đèo vọng về một tiếng thay nó. Cả bọn reo lên.',{xp:26,good:1})],
     lost:['Hồi chuông còn thiếu',
       'Ngươi đẩy cửa trạm bỏ hoang. Trên vách là những vạch than đếm từng mùa tuyết, tất cả đều dừng ở ngang tầm tay một đứa trẻ.\n\nCó tiếng chuông dưới sàn. Hai tiếng nhanh, rồi im bặt. Bên dưới tấm ván là hòm thuốc của Tào Mễ. Ở đáy hòm, một mũi tên khắc bằng đầu kim chỉ về phía bếp lạnh.\n\nGió luồn qua khe gạch mang theo mùi cháo gừng.',
       tryIt('Lần theo hơi ấm dưới bếp',5,14,
         'Sau viên gạch là lối hầm xuyên qua doi tuyết. Trên vòm hầm có nét chữ non nớt “Ông ơi, con đi lối này.” Đầu kia, một xóm nhỏ đang đỏ lửa nấu cháo cho khách lỡ đường.',{xp:38,good:2},
         'Thanh xà mục gãy đôi. Ngươi kịp đánh chuông, hai tiếng nhanh, một tiếng chậm. Một bàn tay từ ngoài kéo ngươi lên. “Lâu lắm rồi mới có người nhớ cách gọi.”',{hp:-5}),
       steady('Dựng lại mái trạm bên đường',
         'Đêm đầu tiên, một người gánh củi tới xin trú tuyết. Sáng ra mái đã lợp xong. Trên bậc cửa còn một bát cháo gừng, bên dưới lót tờ giấy ký tên Tào Mễ.',{xp:22,good:1}),
       steady('Gõ nốt tiếng chuông thứ ba',
         'Từ sườn núi bên kia, mấy chục chiếc chuông cùng đáp. Người trong xóm bảo bà lang Mễ đã dặn con cháu làm thế. “Bà bảo năm xưa có người quay lại tìm bà mãi.” Họ trao ngươi viên đan cuối cùng trong hòm thuốc.',{pill:1,good:1})]
   }
 }
 function bind(cards,tryIt,steady){
   const original=cards.find(card=>card[0]==='Bóng đèn trên tuyết');
   const followups=stories(tryIt,steady);
   const next=()=>Object.hasOwn(followups,previous())?followups[previous()]:null;
   // Only the local shuffled copy is changed. Move the displaced card to the old slot.
   function arrange(deck,cycle){
     if(cycle!==0||!next())return;
     const position=deck.indexOf(original);
     if(position<0)return;
     deck[position]=deck[0];
     deck[0]=next()
   }
   function remember(card,won){
     if(card===original&&s.snowPass===undefined)s.snowPass=won?'lit':'lost'
   }
   function hint(v){
     return v.ordinary===0&&next()?'Duyên tiền kiếp · '+next()[0]:''
   }
   return {arrange,remember,hint,chapters:Object.values(followups)}
 }
 function review(){
   return Object.hasOwn(hints,s.snowPass)?'<p class="reviewMark"><b>Duyên tiền kiếp</b>'+hints[s.snowPass]+'</p>':''
 }
 return {bind,valid,review}
})();

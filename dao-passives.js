'use strict';
// Stable star ids also identify combat effects. The two constellation centres still modify Tinh chiêu.
const DaoPassives=(()=>{
 const stars={
   3:['Huyết ngân','Đòn chính trúng có 20% gây Xuất huyết trong 3 lượt địch. Mỗi tầng rút 3% máu hiện tại mỗi lượt, tối đa 3 tầng.'],
   4:['Liên hoàn','Mỗi đòn chính, pháp khí, pháp bảo hoặc linh thú đánh trúng tăng 2% sát thương từ lượt sau, tối đa 20%.'],
   5:['Ẩm huyết','Mỗi lần đòn chính trúng tăng 1% hút máu cho đòn chính, tối đa 8%.'],
   6:['Xé mạch','Tuyệt kỹ trúng kẻ đang Xuất huyết rút hết tầng, gây thêm 20% sát thương chuẩn mỗi tầng.'],
   7:['Tuyệt sinh','Kết liễu Thiên kiêu sẽ chặn phép thoát chết của Thiên cảnh. Đòn chính thêm 15% sát thương khi địch còn dưới 25% máu.'],
   9:['Phá kính','Lượt lẻ xuyên Kính Hồi Quang và Giáp Hộ Mạch của địch.'],
   10:['Trường chiến','Sau mỗi 3 lượt của ngươi, sát thương tăng 4%, tối đa 20%.'],
   11:['Song phách','Đánh đổi nhịp kiếm. Lượt lẻ giảm 15% sát thương, lượt chẵn tăng 40%.'],
   12:['Hồi phong','Đòn chính ở lượt chẵn có 50% cơ hội hồi 25% sát thương thực gây, tối đa 8% máu tối đa.'],
   13:['Nhất kiếm','Đòn chính đầu tiên trúng gây thêm sát thương chuẩn bằng 55% sức đòn trước giáp và chênh lệch cảnh giới.'],
   14:['Vạn kiếm quy tông','Mỗi đòn chính trúng thứ ba đánh bồi 35% sát thương chuẩn. Đòn bồi không tự tích tầng.'],

   18:['Thiết y','Vào trận có khiên bằng 10% máu tối đa. Khiên Đạo đồ chứa tối đa 25% máu tối đa.'],
   19:['Chấn sơn','Trả lại 15% máu thực mất do đòn địch nếu còn sống. Sát thương phản không kích phản đòn.'],
   20:['Trúc lũy','Thủ thế dựng thêm khiên bằng 4% máu tối đa.'],
   21:['Bất động','Khi còn trên nửa máu, một đòn sau khiên lấy tối đa 30% máu hiện tại.'],
   22:['Kim chung','Vô hiệu đòn đầu tiên còn sát thương trước khiên Đạo đồ.'],
   24:['Thanh tâm','Lượt lẻ của địch hóa giải mất khí và khóa đan do Thiên kiêu.'],
   25:['Nghịch kình','Sau khi mất máu bởi đòn địch, đòn chính kế tiếp thêm 15% sát thương.'],
   26:['Thủ thành','Lượt chẵn giảm 20% sát thương gây ra, đổi lấy khiên bằng 6% máu tối đa sau khi xuất chiêu.'],
   27:['Tàng phong','Khi còn khiên Đạo đồ, giảm 10% sức đòn địch trước khi trừ khiên.'],
   28:['Cố thủ','Lần đầu bị đánh xuống dưới nửa máu mà vẫn sống, nhận khiên bằng 12% máu tối đa.'],
   29:['Bất khuất','Một lần mỗi trận vô hiệu đòn chí tử và nhận 2 khí.'],

   33:['Tụ tức','Đòn đầu nạp thêm 1 khí. Mỗi khí đã tiêu cho tuyệt kỹ tăng 4% sát thương từ lượt sau, tối đa 40%.'],
   34:['Dư âm','Sau một tuyệt kỹ, đòn thường kế tiếp mạnh thêm 50%. Mở Tam tức để bế quan 3 năm liên tiếp.'],
   35:['Lưu chuyển','Mỗi tuyệt kỹ thứ hai trả lại 1 khí.'],
   36:['Tán hoa','Mỗi khí vượt phí tuyệt kỹ lúc xuất chiêu tăng 8% sát thương tuyệt kỹ.'],
   37:['Triều nguyên','Mỗi 3 tuyệt kỹ trúng, gây thêm sát thương chuẩn bằng 45% đòn vừa đánh.'],
   39:['Hộ tức','Thủ thế khi chưa có khí hoặc dùng tuyệt kỹ tạo khiên bằng 7% máu tối đa.'],
   40:['Tâm đăng','Mỗi khí đang giữ giảm 2% sức đòn địch. Mở Dẫn khí để chuẩn bị trước trận.'],
   41:['Tĩnh thủ','Thủ thế nạp thêm 1 khí, tối đa 5.'],
   42:['Dưỡng thần','Dùng tuyệt kỹ khi đầy khí hồi 7% máu tối đa.'],
   43:['Hư thực','Lần đầu chịu đòn chí tử khi có ít nhất 3 khí, tiêu 3 khí để giữ 1 máu.'],
   44:['Ngũ khí triều tông','Tuyệt kỹ đầu tiên dùng đủ 5 khí ban đầu hoàn lại toàn bộ phí khí và chặn đòn địch kế. Dẫn khí tạo thêm khiên bằng 8% máu tối đa.'],

   48:['Tàn hỏa','Đòn chính trúng có 50% gây Thiêu đốt trong 3 lượt địch. Mỗi tầng rút 2% máu tối đa mỗi lượt. Tối đa 3 tầng, có Dung nham tăng lên 5.'],
   49:['Mồi lửa','Đòn trúng có 25% gây Hỏa diễm trong 3 lượt địch. Mỗi tầng giảm 5% sức đòn địch và rút 1% máu hiện tại mỗi lượt, tối đa 3 tầng.'],
   50:['Dầu sôi','Tăng 10% sát thương khi địch chịu hiệu ứng xấu. Nếu địch đã trúng cả Thiêu đốt và Hỏa diễm, mỗi đòn chính trúng trừ Tuyệt kỹ tích 1 Hỏa lực, tối đa 3. Tuyệt kỹ trúng tiêu hết, thêm 4% sát thương chuẩn mỗi tầng.'],
   51:['Phần giáp','Mỗi tầng Hỏa diễm trên địch tăng thêm 5% sát thương đòn đánh.'],
   52:['Bạo viêm','Tuyệt kỹ trúng đốt hết các tầng Thiêu đốt, gây thêm 16% sát thương chuẩn mỗi tầng.'],
   54:['Hỏa tâm','Dưới nửa máu, tăng 14% sát thương.'],
   55:['Dung nham','Tích tối đa 5 tầng Thiêu đốt. Thủ thế trúng thêm 1 tầng. Nếu địch đã trúng Hỏa diễm, các tầng Thiêu đốt vẫn gây sát thương và không giảm thời hạn vào lượt địch kế.'],
   56:['Liều thân','Sát thương gây ra tăng 15%, sức đòn địch cũng tăng 10%.'],
   57:['Tị hỏa','Miễn phần công do Thiên cảnh của Thiên kiêu nhóm lửa cho đòn sau.'],
   58:['Tro ấm','Khi địch chịu Thiêu đốt, hồi 2% máu tối đa lúc đầu lượt địch.'],
   59:['Phượng hoàng','Khi trúng đòn chí tử, xóa hết Thiêu đốt và Hỏa diễm trên địch để hồi sinh với 35% máu. Mỗi trận một lần.'],

   63:['Hàn tức','Đánh trúng có 35% gây Băng giá trong 3 lượt địch. Mỗi lượt có 15% khiến địch bỏ lượt, sau đó miễn bỏ lượt do băng trong 2 lượt.'],
   64:['Sương đọng','Mỗi loại hiệu ứng xấu trên địch tăng 5% sát thương, tối đa 20%.'],
   65:['Ngưng kết','Lượt chẵn cộng 25 điểm phần trăm vào cơ hội gây Băng giá và Xuất huyết của Đạo đồ.'],
   66:['Tuyết phủ','Thủ thế trúng địch chắc chắn gieo Băng giá.'],
   67:['Toái băng','Tuyệt kỹ trúng địch đang Băng giá phá băng, gây thêm 35% sát thương chuẩn.'],
   69:['Sương muối','Lượt chẵn của địch giảm 6% sức đòn.'],
   70:['Băng tâm','Thủ thế trúng tạo khiên bằng 4% máu tối đa.'],
   71:['Hàn triều','Đòn thường trúng địch đang Băng giá nạp thêm 1 khí.'],
   72:['Băng phách','Khi Băng giá làm địch bỏ lượt, nhận 1 khí và khiên bằng 5% máu tối đa.'],
   73:['Tuyết tan','Lúc Băng giá tự hết hạn, hồi 6% máu tối đa.'],
   74:['Băng quan','Khi trúng đòn chí tử, xóa Băng giá trên địch để hồi sinh với 20% máu. Nếu còn ít nhất 2 khí, tiêu 2 khí để hồi sinh với 40% máu. Mỗi trận một lần.'],

   78:['Sinh cơ','Đòn chính trúng hồi 2% máu tối đa.'],
   79:['Hồi xuân','Lần đầu bị đánh xuống dưới nửa máu mà vẫn sống, hồi 15% máu tối đa.'],
   80:['Dược lực','Tăng 25% lượng hồi từ các nội tại Trường xuân, trừ cứu mạng.'],
   81:['Mộc giáp','Hồi dư từ nội tại Trường xuân chuyển một nửa thành khiên, chứa tối đa 25% máu tối đa.'],
   82:['Trường sinh','Cuối mỗi lượt địch còn sống, hồi 2% máu tối đa.'],
   84:['Cành mềm','Khi còn trên nửa máu, giảm 8% sức đòn địch.'],
   85:['Thay lá','Thủ thế hồi 8% lượng máu đang thiếu.'],
   86:['Huyết tế','Trên nửa máu, tuyệt kỹ tiêu 8% máu hiện tại để tăng 30% sát thương.'],
   87:['Bám rễ','Khi còn trên 40% máu, mỗi đòn sau khiên lấy tối đa 35% máu hiện tại.'],
   88:['Nở muộn','Khi dưới một phần ba máu, đòn chính trúng hồi thêm 4% máu tối đa.'],
   89:['Khô mộc phùng xuân','Mỗi trận một lần, đổi đòn chí tử thành hồi máu bằng nửa sát thương sau khiên. Phần dư thành khiên.']
 };
 function info(i){
   const row=stars[i];
   return row?{name:row[0],text:row[1]}:null
 }
 function active(i){
   const z=s.spirit26,family=Math.floor(i/15);
   return !!DaoTree.has(i)&&z[family<3?'base':'field']===family%3
 }
 const state=b=>b.meridian??={};
 const rescues=[29,43,59,74,89];
 const flags=['opened','wounded','low','parry','full','echo'];
 const limits={shield:Number.MAX_SAFE_INTEGER,combo:10,hits:3,drain:8,spent:10,ults:1,frost:3,resist:3};
 const marks={bleed:3,burn:5,flame:3};
 const limit=key=>key==='burn'&&!active(55)?3:marks[key];
 function valid(b){
   const a=b?.meridian;
   if(a===undefined)return true;
   if(!a||typeof a!=='object'||Array.isArray(a))return false;
   return Object.entries(a).every(([k,v])=>{
     if(Object.hasOwn(marks,k))return Array.isArray(v)&&v.length<=marks[k]&&v.every(n=>n>0&&sane(n,4));
     if(k==='heat')return v>0&&sane(v,4);
     if(k==='holdBurn')return v===true&&a.burn?.length>0&&a.flame?.length>0;
     if(k==='saved')return v===true||Array.isArray(v)&&v.length>0&&v.length<=2&&new Set(v).size===v.length&&v.every(id=>rescues.includes(id));
     if(flags.includes(k))return v===true;
     return Object.hasOwn(limits,k)&&sane(v,limits[k]+1)
   })
 }
 function charge(b,n,lines,label){
   const gain=Math.min(n,5-b.qi);
   if(gain){b.qi+=gain;lines.push(label+' +'+gain+' khí')}
 }
 return {info,active,state,valid,charge,rescues,limit}
})();

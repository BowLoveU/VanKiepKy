'use strict';
const StoryCompass=(()=>{
 function guide(){
   if(seaMode()){
     const n=seals(),stage=island().steps[s.land];
     return ['Biển Vong Triều · '+n+'/4 hải ấn',
      s.age===52?'Đọc biến cố để quyết định số phận các đảo trong đại triều.':n===4?'Mở Chọn kết cục biển khi đã sẵn sàng.':stage===3?'Đảo này đã giữ ấn. Mở Địa đồ để sang đảo khác.':'Theo việc ở '+Road.at()+' · hồi '+(stage+1)+'/3.',
      (s.age<=52?'Gom bốn hải ấn trước đại triều năm 52 tuổi. ':'Đã qua đại triều. ')+
      'Mỗi đảo có ba hồi. Mưu sinh để dành nguyên liệu, kết bạn để nhờ hòa giải hoặc giao đấu giành ấn. Tháp Chìm là thử thách tùy chọn.']
   }
   if(wMode()){
     const w=s.w,n=w.sites.filter(Boolean).length,weak=w.region.indexOf(Math.min(...w.region));
     const ready=s.age>=40&&wGoals().some(([ok],i)=>i!==8&&ok);
     const cargo=w.cargo;
     const step=cargo?(s.land===cargo.to?'Mở Mưu sinh → Giao hàng ngay tại đây.':'Đến '+wTitles[cargo.to]+' rồi mở Mưu sinh → Giao hàng.')+' Còn '+cargo.left+' năm.':
       ready?'Đã mở thêm kết cục. Chọn Đích đến để xem.':
       !w.sites[s.land]?'Mở Địa mạch ở '+Road.at()+' để xem cách vá mạch.':'Ghé '+wTitles[weak]+' để giúp dân hoặc mở Kỳ ngộ.';
     return ['Tứ Châu · '+n+'/4 địa mạch',
      step,
      'Vá mạch là một hướng đi. Cũng có thể giao hàng, giúp dân, theo môn phái hoặc lập gia đình. Mở Đích đến để xem điều kiện của từng kết cục. Từ 40 tuổi, có thể quy ẩn trước khi hết thọ nguyên.']
   }
   return ['Làng Dâu · '+s.shard+'/3 mảnh chuông',
     s.age<39?'Lần theo dấu làng cũ. Chọn giúp Miên, Kha hoặc tự tìm mảnh chuông.':s.age===39?'Đọc biến cố tại Khe Vỡ. Chọn cứu dân hoặc đối đầu người canh cổng.':s.age===40&&s.chron.crossed?'Đọc giao ước và chọn lời đáp cuối cùng cho dân làng.':'Xem lại chuyện cũ trong Nhật ký hoặc tiếp tục tu hành.',
     'Đánh bại người canh cổng ở tuổi 39 để đọc giao ước năm 40 tuổi. Mảnh chuông, công đức, tình bạn và tu vi mở những lựa chọn khác nhau. Giữa các mốc, bái sư học công pháp và vào Tu hành để đột phá.']
 }
 function render(){
   if(Free.active())return '';
   const [route,step,goal]=guide(),next=Life.nextStory();
   return '<details class="guide09"><summary><b>'+route+'</b><span>'+step+'</span></summary><p>'+goal+'</p><small>Hành động tốn năm có thể làm lỡ biến cố. Xem thời gian trước khi chọn.</small></details>'+
     (wMode()?btn('destiny','Đích đến','crown','storyNow09'):'')+
     (Life.upcoming()?btn('tab-event','Đọc biến cố · '+s.age+' tuổi','book','storyNow09'):next?'<small class="storyNext09">Biến cố tiếp theo · '+next+' tuổi</small>':'')
 }
 return {render}
})();

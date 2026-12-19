'use strict';
// Only mark read-only labels. Action buttons and narrative text keep their own behaviour.
const Glossary=(()=>{
 const card=document.getElementById('termCard');
 const attrs=key=>'data-term="'+key+'" role="button" tabindex="0" aria-haspopup="dialog"';
 const mark=(key,text)=>'<u '+attrs(key)+'>'+text+'</u>';
 const stat=i=>mark('stat'+i,Stats.names[i]);
 const grade=i=>mark('grade'+i,Dao.grades[i]+' phẩm');
 const rank=i=>mark('rank'+i,Dao.ranks[i]);
 const gear=i=>mark('gear'+i,Gear.tier[i]);
 const resources=['coin','atk','good','pill','herb','ore','shard'];
 const resource=name=>{
   const key=resources.find(k=>labels[k]===name);
   return key?mark(key,esc(name)):esc(name)
 };
 // Keep the original descriptions plain for saves, tooltips and the event log.
 function equipment(text){
   let html=esc(text);
   Gear.tier.forEach((n,i)=>{html=html.replace(n,()=>gear(i))});
   Stats.names.forEach((n,i)=>{html=html.replaceAll(n,()=>stat(i))});
   return html
 }
 const percent=x=>(100*x).toLocaleString('vi-VN',{maximumFractionDigits:1})+'%';
 function attribute(i,planned){
   const preview=mode==='setup'||planned!=null;
   const v=planned!=null?Number(planned):(preview?Stats.base(draft):Stats.values())[i];
   const [symbol,description,effect]=[
     ['atk','Nhục thân tăng sức tấn công khi giao đấu. Cứ 4 điểm Nhục thân, ngươi được thêm 1 công.','Công từ Nhục thân +'+Math.floor(v/4)],
     ['walk25','Thân pháp quyết định thứ tự ra đòn và giúp né tránh. Khi hai bên bằng điểm, ngươi đánh trước.','Tỷ lệ né đòn '+percent(Auto.dodgeRate(v))+' · Tối đa 24%'],
     ['mountain','Căn cơ giúp tích lũy tu vi mỗi năm, tăng giáp và cùng Thần thức nâng cơ hội đột phá.','Tu vi cơ bản mỗi năm +'+Math.floor(v/3)+' · Giáp +'+Math.floor(v/8)],
     ['mind','Ngộ tính giúp bế quan hiệu quả hơn, học công pháp nhanh hơn và tăng sát thương tuyệt kỹ.','Kinh nghiệm khi chuyên tu +'+Math.floor(v*.45)+' mỗi bộ mỗi năm từ Ngộ tính'],
     ['shard','Khí vận giúp ngươi dễ gặp hào quang khi du ngoạn, ra đòn bạo kích và đột phá hoàn mỹ.','Tỷ lệ bạo kích '+percent(Auto.critRate(v))+' · Tối đa 35%'],
     ['moon','Thần thức hỗ trợ đột phá. Cứ 5 điểm giúp kéo dài tuổi thọ thêm 1 năm khi vượt đại cảnh giới, tối đa 6 năm.','Thọ nguyên cộng thêm khi vượt đại cảnh giới +'+Math.min(6,Math.floor(v/5))+' năm']
   ][i];
   if(mode==='setup'&&step===-2)return [symbol,'Căn cốt',Stats.names[i],description,'Chỉ số khởi đầu còn tùy vào xuất thân, thiên phú và linh căn.'];
   return [symbol,(preview?'Dự kiến':'Căn cốt')+' · '+v+' điểm',Stats.names[i],description,effect]
 }
 function entry(key,planned){
   const i=Number(key.slice(-1));
   if(key.startsWith('stat'))return attribute(i,planned);
   if(key.startsWith('phase'))return ['mountain','Tiểu kỳ · '+(i+1)+'/3',['Sơ kỳ','Trung kỳ','Hậu kỳ'][i],
     ['Kỳ đầu của mỗi cảnh giới. Đột phá lên Trung kỳ giúp ngươi sống thêm 2 năm.','Khi bế quan, ngươi nhận thêm 2 tu vi mỗi năm. Đột phá lên Hậu kỳ giúp ngươi sống thêm 3 năm.','Ngươi trữ thêm 1 linh tức. Đây là kỳ cuối trước khi tiến sang đại cảnh giới kế tiếp.'][i],
     'Cần '+Stage27.goal(s.level,i)+' tu vi để lấp đầy thanh tu vi của kỳ này.'];
   if(key.startsWith('grade')){
     const cap=Dao.caps[i];
     return ['book','Phẩm công pháp · '+(i+1)+'/4',Dao.grades[i]+' phẩm',
       'Với công pháp này, ngươi có thể tu đến '+Birth.realm(s.path,cap)+' ('+(cap+1)+'/7). '+(i<3?'Muốn vượt mốc này, hãy nâng lên '+Dao.grades[i+1]+' phẩm hoặc đổi sang bộ có phẩm cao hơn.':'Đây là phẩm cao nhất. Khi tăng cấp tinh thông, ngươi phải vượt lôi kiếp.'),
       'Linh → Huyền → Địa → Thiên. Nâng phẩm giữ nguyên cấp tinh thông.']
   }
   if(key.startsWith('rank'))return ['book','Tinh thông · '+(i+1)+'/5',Dao.ranks[i],
     'Cấp tinh thông quyết định độ mạnh của hiệu ứng công pháp. '+(i<4?'Tích đủ kinh nghiệm rồi chọn Đột phá để đạt '+Dao.ranks[i+1]+'.':'Đây là cấp tinh thông cao nhất.'),
     'Giới hạn cảnh giới phụ thuộc vào phẩm của bộ công pháp.'];
   if(key.startsWith('gear'))return ['shard','Phẩm trang bị · '+(i+1)+'/5',Gear.tier[i],
     'Phẩm càng cao, phần sức mạnh cơ bản của món đồ càng lớn. Hiệu quả khi mặc còn phụ thuộc vào chỉ số mà món đồ sử dụng.',
     'Linh → Huyền → Địa → Thiên → Thần'];
   const terms={
     breath:['leaf','Tu luyện','Linh tức','Nguồn lực dùng để thi triển các năng lực đã mở trong Đạo đồ. Khi đột phá thành công, linh tức được hồi đầy.','Lên Hậu kỳ giúp trữ thêm 1 linh tức.'],
     rest:['moon','Tu luyện','Bế quan','Dành thời gian để tích lũy tu vi. Bế quan liên tiếp khiến hiệu quả giảm dần.','Chọn số năm muốn tu luyện. Ngươi sẽ dừng khi đủ tu vi đột phá hoặc gặp biến cố.'],
     bond:['shard','Trang bị','Bản mệnh','Ngươi có thể kết khế với một pháp bảo hoặc pháp khí. Khi khắc chế đúng đối thủ, ngươi gây thêm 20% sát thương và khóa kỹ năng địch.','Kết khế lần đầu miễn phí. Hãy xem phí gỡ trước khi đổi món.'],
     halo:['crown','Trang bị','Vòng hào quang','Vòng tăng chỉ số khi trang bị. Khi tương thích với nhân vật, kỹ năng của vòng sẽ kích hoạt sau mỗi 3 lượt ra tay.','Bốn vòng đầu phụ thuộc chủng tộc. Vòng Đảo thời dành cho Người xuyên không.'],
     atk:['atk','Giao đấu','Công lực','Công lực là nền tảng sát thương của các chiêu thức. Khi giao đấu, Nhục thân và trang bị còn cộng thêm công.','Đột phá giúp tăng công lực.'],
     good:['good','Hành trình','Công đức','Công đức ghi nhận những việc thiện và ác trong kiếp này. Một số lựa chọn và kết cục cần đủ công đức.','Hãy để ý phần thay đổi công đức sau mỗi quyết định.'],
     pill:['pill','Vật phẩm','Linh đan','Dùng linh đan để hồi sinh lực. Trong trận, uống đan tốn một lượt.','Có thể dùng đan từ Nhân vật hoặc Túi đồ.'],
     herb:['leaf','Nguyên liệu',labels.herb,'Dùng để luyện đan và chế tác một số trang bị.','Xem chi phí nguyên liệu trước khi chế tác.'],
     ore:['shard','Nguyên liệu',labels.ore,'Dùng để rèn vũ khí, giáp và nhiều món trang bị khác.','Mỗi món cần lượng quặng khác nhau.'],
     shard:['bell25','Làng Dâu','Mảnh chuông','Những mảnh chuông gắn với câu chuyện của làng và mở thêm lựa chọn cho đoạn kết.','Mảnh chuông chỉ thuộc về kiếp này.'],
     hp:['good','Sinh tồn','Sinh lực','Số đầu là lượng máu còn lại. Số sau là máu tối đa. Khi sinh lực cạn, nhân vật có thể mất mạng.','Uống linh đan hoặc dưỡng thương để hồi phục.'],
     xp:['mountain','Tu luyện','Tu vi','Tu vi được tích lũy trong kỳ hiện tại. Khi thanh đầy, chuẩn bị sinh lực và từ bậc 3/7 cần thêm vật tư, linh tủy để thăng Phúc địa.','Nếu công pháp chạm giới hạn, cần nâng phẩm trước khi vượt đại cảnh giới.'],
     exp:['book','Công pháp','Kinh nghiệm','Chuyên tu, du ngoạn và thắng trận giúp tích lũy kinh nghiệm công pháp. Đầy thanh thì có thể đột phá cấp tinh thông.','Khi song tu, mỗi bộ cần gấp ba kinh nghiệm.'],
     coin:['coin','Tài nguyên','Linh thạch','Tiền dùng để mua vật phẩm, đi đường, rèn luyện và nâng phẩm công pháp.','Có thể kiếm thêm qua Mưu sinh hoặc bán đồ ở Phường thị.'],
     age:['moon','Sinh tồn','Thọ nguyên','Số đầu là tuổi hiện tại. Số sau là giới hạn tuổi thọ. Những việc tiêu tốn năm sẽ làm nhân vật già đi.','Hai cảnh giới đầu tăng 2–3 năm mỗi tiểu kỳ. Từ bậc 3/7, mỗi cấp Phúc địa tăng thêm từ 120 năm, tối đa 1.999 tuổi.'],
     realm:['mountain','Tu luyện','Cảnh giới','Phúc địa mở ở bậc 3/7. Khi đột phá lên bậc 4, 5, 6 và 7, Phúc địa lần lượt hóa thành Tiểu thế giới, Đại thế giới, Động thiên và Tinh vân.','Phúc địa cấp 1–3 là Sơ kỳ, 4–6 là Trung kỳ, 7–9 là Hậu kỳ. Mỗi lần vượt đại cảnh giới nhận 3 điểm tự do ở Nhân vật.'],
     main:['book','Công pháp','Tu chính','Công pháp chính cho ngươi kỹ năng riêng và hiệu ứng ngũ hành khi giao đấu.','Nhấn vào nút hệ của công pháp để xem ưu và nhược điểm.'],
     side:['book','Công pháp','Tu phụ','Công pháp phụ cho ngươi dùng thêm kỹ năng riêng. Hiệu ứng ngũ hành vẫn theo bộ chính.','Khi song tu, cả hai bộ đều phải đủ phẩm để vượt đại cảnh giới.'],
     crit:['atk','Giao đấu','Bạo kích','Đòn bạo kích nhân 1,5 lần sát thương của chiêu trước khi cộng các hiệu ứng tiếp theo.','Tăng Khí vận để tăng cơ hội bạo kích.'],
     dodge:['walk25','Giao đấu','Né đòn','Né thành công giúp tránh sát thương từ đòn tấn công của đối phương.','Tăng Thân pháp để tăng cơ hội né đòn.'],
     armor:['shard','Giao đấu','Giáp cơ bản','Giáp giúp giảm sát thương phải chịu từ đòn đánh của địch.','Căn cơ, trang bị và một số thiên phú giúp tăng giáp.']
   };
   return terms[key]
 }
 function show(target){
   const item=entry(target.dataset.term,target.dataset.preview);
   if(!item||card.open)return;
   const [symbol,group,title,body,effect]=item;
   card.innerHTML='<header><i>'+icon(symbol)+'</i><div><small>'+esc(group)+'</small><h2 id="termName">'+esc(title)+'</h2></div><button type="button" autofocus aria-label="Đóng giải thích">'+icon('close')+'</button></header>'+
     '<p id="termDescription">'+esc(body)+'</p><p id="termEffect">'+esc(effect)+'</p>';
   card.showModal()
 }
 document.addEventListener('click',e=>{
   const target=e.target.closest?.('[data-term]');
   if(target&&e.button===0)show(target)
 });
 document.addEventListener('keydown',e=>{
   if(e.target.matches?.('[data-term]')&&['Enter',' '].includes(e.key)){
     e.preventDefault();
     if(!e.repeat)show(e.target)
   }
 });
 card.addEventListener('click',e=>{
   const r=card.getBoundingClientRect();
   if(e.target.closest('button')||e.target===card&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))card.close()
 });
 card.addEventListener('close',()=>{if(mode==='play'&&s?.battle)Auto.tick()});
 return {attrs,mark,stat,grade,rank,gear,equipment,resource}
})();

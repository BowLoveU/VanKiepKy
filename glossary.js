'use strict';
// Only mark read-only labels. Action buttons and narrative text keep their own behaviour.
const Glossary=(()=>{
 const card=document.getElementById('termCard');
 const help=(keys,label,planned)=>{
   const list=(Array.isArray(keys)?keys:[keys]).filter(Boolean),key=list.join('|');
   return '<button type="button" class="termHelp" data-term="'+key+'"'+(list.length>1?' data-term-title="'+esc(label)+'"':'')+(planned==null?'':' data-preview="'+esc(planned)+'"')+' aria-label="Giải thích: '+esc(label)+'">?</button>'
 };
 const mark=(key,text,planned)=>'<span class="termLabel">'+text+help(key,String(text).replace(/<[^>]*>/g,''),planned)+'</span>';
 const group=(keys,text)=>'<span class="termLabel">'+text+help(keys,String(text).replace(/<[^>]*>/g,''))+'</span>';
 const svgMark=(key,x,y,text,anchor='start')=>{
   const width=String(text).length*6.1,offset=anchor==='end'?8:anchor==='middle'?width/2+8:width+8,cx=x+offset,cy=y-3;
   return '<g class="termSvg" data-term="'+key+'" role="button" tabindex="0" aria-haspopup="dialog" aria-label="Giải thích: '+esc(text)+'"><text class="termSvgLabel" x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" dominant-baseline="middle">'+esc(text)+'</text><circle class="termSvgCircle" cx="'+cx+'" cy="'+cy+'" r="5.5"/><text class="termSvgQuestion" x="'+cx+'" y="'+(cy+2.7)+'" text-anchor="middle">?</text></g>'
 };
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
     ['mountain','Căn cơ giúp bạn tăng giáp và nhận thêm tu vi mỗi năm. Căn cơ và Thần thức càng cao, bạn càng dễ đột phá.','Tu vi cơ bản mỗi năm +'+Math.floor(v/3)+' · Giáp +'+Math.floor(v/8)],
     ['mind','Ngộ tính giúp bế quan hiệu quả hơn, học công pháp nhanh hơn và tăng sát thương tuyệt kỹ.','Kinh nghiệm khi chuyên tu +'+Math.floor(v*.45)+' mỗi bộ mỗi năm từ Ngộ tính'],
     ['shard','Khí vận giúp ngươi dễ gặp hào quang khi du ngoạn, ra đòn bạo kích và đột phá hoàn mỹ.','Tỷ lệ bạo kích '+percent(Auto.critRate(v))+' · Tối đa 35%'],
     ['moon','Thần thức hỗ trợ đột phá. Từ bậc 2 trở đi, cứ 5 điểm giúp kéo dài tuổi thọ thêm 1 năm khi vượt đại cảnh giới, tối đa 6 năm.','Thọ nguyên cộng thêm khi vượt đại cảnh giới từ bậc 2 +'+Math.min(6,Math.floor(v/5))+' năm']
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
     'Càng luyện thuần thục, công pháp càng mạnh. '+(i<4?'Tích đủ kinh nghiệm rồi chọn Đột phá để đạt '+Dao.ranks[i+1]+'.':'Đây là cấp tinh thông cao nhất.'),
     'Giới hạn cảnh giới phụ thuộc vào phẩm của bộ công pháp.'];
   if(key.startsWith('gear'))return ['shard','Phẩm trang bị · '+(i+1)+'/5',Gear.tier[i],
     'Mỗi món đồ Linh chỉ cộng chỉ số. Huyền và Địa có kỹ năng, chỉ số cố định. Thiên và Thần lớn mạnh theo đại cảnh giới.',
     'Linh → Huyền → Địa → Thiên → Thần'];
   const terms={
     breath:['leaf','Tu luyện','Linh tức','Bạn dùng linh tức để thi triển những năng lực đã mở trong Đạo đồ. Khi đột phá thành công, linh tức được hồi đầy.','Lên Hậu kỳ giúp trữ thêm 1 linh tức.'],
     rest:['moon','Tu luyện','Bế quan','Bạn dành một hay nhiều năm để tu luyện và nhận tu vi. Bế quan liên tiếp khiến hiệu quả giảm dần.','Chọn số năm muốn tu luyện. Ngươi sẽ dừng khi đủ tu vi đột phá hoặc gặp biến cố.'],
     bond:['shard','Trang bị','Bản mệnh','Kết khế là gắn một món đồ với nhân vật. Bạn có thể gắn một pháp bảo và một pháp khí cùng lúc. Pháp bảo chỉ khắc chế pháp bảo, pháp khí chỉ khắc chế pháp khí. Thắng một hoặc cả hai cặp đều tăng 20% sát thương. Chỉ món bị khắc mới mất kỹ năng.','Gỡ khế tính phí riêng theo món trong ô đó và phẩm của món ấy. Kết khế vào ô trống luôn miễn phí. Thiên phú Giải khế giảm một nửa phí gỡ, làm tròn lên.'],
     halo:['crown','Trang bị','Vòng hào quang','Vòng tăng chỉ số khi trang bị. Khi tương thích với nhân vật, kỹ năng của vòng sẽ kích hoạt sau mỗi 3 lượt ra tay.','Bốn vòng đầu phụ thuộc chủng tộc. Vòng Đảo thời dành cho Người xuyên không.'],
     atk:['atk','Giao đấu','Công lực','Công lực càng cao, đòn đánh càng mạnh. Nhục thân và trang bị cũng giúp tăng sức đánh.','Đột phá giúp tăng công lực.'],
     good:['good','Hành trình','Công đức','Công đức ghi nhận những việc thiện và ác trong kiếp này. Một số lựa chọn và kết cục cần đủ công đức.','Hãy để ý phần thay đổi công đức sau mỗi quyết định.'],
   pill:['pill','Vật phẩm','Linh đan','Trong trận, uống đan hồi sinh lực và tốn một lượt. Phải chờ thêm '+pillCooldown+' lượt của ngươi mới uống được viên tiếp theo.','Ngoài trận, có thể dùng đan từ Nhân vật hoặc Túi đồ mà không cần chờ.'],
     herb:['leaf','Nguyên liệu',labels.herb,'Dùng để luyện đan và chế tác một số trang bị.','Xem chi phí nguyên liệu trước khi chế tác.'],
     ore:['shard','Nguyên liệu',labels.ore,'Dùng để rèn vũ khí, giáp và nhiều món trang bị khác.','Mỗi món cần lượng quặng khác nhau.'],
     shard:['bell25','Làng Dâu','Mảnh chuông','Những mảnh chuông gắn với câu chuyện của làng và mở thêm lựa chọn cho đoạn kết.','Mảnh chuông chỉ thuộc về kiếp này.'],
     hp:['good','Sinh tồn','Sinh lực','Số đầu là lượng máu còn lại. Số sau là máu tối đa. Khi sinh lực cạn, nhân vật có thể mất mạng.','Uống linh đan hoặc dưỡng thương để hồi phục.'],
     xp:['mountain','Tu luyện','Tu vi','Thanh này cho biết bạn đã luyện được bao nhiêu tu vi trong kỳ này. Khi đầy, hãy kiểm tra máu và điều kiện đột phá. Ở bậc 3–6, bạn còn cần vượt kiếp, gom vật tư và linh tủy để nâng Phúc địa.','Nếu công pháp chạm giới hạn, cần nâng phẩm trước khi vượt đại cảnh giới.'],
     exp:['book','Công pháp','Kinh nghiệm','Chuyên tu, du ngoạn và thắng trận giúp tích lũy kinh nghiệm công pháp. Đầy thanh thì có thể đột phá cấp tinh thông.','Khi song tu, mỗi bộ cần gấp ba kinh nghiệm. Ở kiếp mới, Song thức nhân đôi kinh nghiệm nhận được khi luyện từ hai đến sáu bộ.'],
     coin:['coin','Tài nguyên','Linh thạch','Tiền dùng để mua vật phẩm, đi đường, rèn luyện và nâng phẩm công pháp.','Có thể kiếm thêm qua Mưu sinh hoặc bán đồ ở Phường thị.'],
     age:['moon','Sinh tồn','Thọ nguyên','Số đầu là tuổi hiện tại. Số sau là giới hạn tuổi thọ. Ô viền sáng chỉ tháng hiện tại. Cứ ba tháng đổi mùa, qua tháng 12 tăng một tuổi. Chỉ khi sang năm mới nhận bổng lộc và tính lịch Phúc địa.','Từ bậc 1 lên 2 được thêm 100 năm. Những lần vượt đại cảnh giới sau tăng 200, 260, 320, 380 và 440 năm, chưa tính Thần thức. Giới hạn là 1.999 tuổi.'],
     realm:['mountain','Tu luyện','Cảnh giới','Phúc địa mở ở bậc 3/7. Khi đột phá lên bậc 4, 5, 6 và 7, Phúc địa lần lượt hóa thành Tiểu thế giới, Đại thế giới, Động thiên và Tinh vân. Ở bậc 7/7, vào Phúc địa → Tinh tú để mở Tinh hà rồi Vũ trụ. Đến Hậu kỳ, kết đạo quả và mở Tiên lộ trong Tu hành để lên Tán Tiên, Địa Tiên, Thiên Tiên.','Mỗi bậc từ 3 đến 6 cần vượt hai tiểu kiếp và một đại kiếp trong Phúc địa. Đột phá thành công nhận 3 điểm tự do khi lên tiểu cảnh giới hoặc 6 điểm khi lên đại cảnh giới. Vào Nhân vật → Cộng điểm để phân bổ.'],
     main:['book','Công pháp','Tu chính','Công pháp chính cho ngươi kỹ năng riêng và hiệu ứng ngũ hành khi giao đấu.','Nhấn vào nút hệ của công pháp để xem ưu và nhược điểm.'],
     side:['book','Công pháp','Tu phụ','Công pháp phụ cho ngươi dùng thêm kỹ năng riêng. Hiệu ứng ngũ hành vẫn theo bộ chính.','Mọi bộ đang học đều phải đủ phẩm để vượt đại cảnh giới. Dừng tu phụ sẽ cất cả các bộ trợ tu.'],
     crit:['atk','Giao đấu','Bạo kích','Đòn bạo kích nhân 1,5 lần sát thương của chiêu trước khi cộng các hiệu ứng tiếp theo.','Tăng Khí vận để tăng cơ hội bạo kích.'],
     dodge:['walk25','Giao đấu','Né đòn','Né thành công giúp tránh sát thương từ đòn tấn công của đối phương.','Tăng Thân pháp để tăng cơ hội né đòn.'],
     armor:['shard','Giao đấu','Giáp cơ bản','Giáp trừ sức đòn của địch trước khi tính chênh lệch cảnh giới. Giáp được giữ sau mỗi đòn.','Sáu lần đại đột phá lần lượt thêm 2, 4, 7, 11, 16 và 24 giáp. Căn cơ, trang bị và một số thiên phú cũng tăng giáp.']
   };
   return terms[key]
 }
 function show(target){
   const keys=target.dataset.term.split('|'),items=keys.map(key=>entry(key,keys.length===1?target.dataset.preview:null));
   if(items.some(item=>!item)||card.open)return;
   const [symbol,section,title,body,effect]=items[0],heading=target.dataset.termTitle||title;
   card.innerHTML='<header><i>'+icon(symbol)+'</i><div><small>'+esc(items.length>1?'Thuật ngữ · '+items.length+' mục':section)+'</small><h2 id="termName">'+esc(heading)+'</h2></div><button type="button" autofocus aria-label="Đóng giải thích">'+icon('close')+'</button></header>'+
     '<div id="termDescription">'+items.map((item,i)=>'<section class="termDefinition">'+(items.length>1?'<h3>'+esc(item[2])+'</h3>':'')+'<p>'+esc(item[3])+'</p></section>').join('')+'</div><p id="termEffect">'+(items.length>1?items.map(item=>esc(item[4])).join('<br>'):esc(effect))+'</p>';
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
 return {help,mark,group,svgMark,stat,grade,rank,gear,equipment,resource}
})();

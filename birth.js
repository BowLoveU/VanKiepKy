'use strict';
const Birth=(()=>{
 origins.push(
 ['Người đốt đèn','Đèn bấc kép','Ngọn đèn ở trạm nghỉ bỗng cháy xanh. Bên đường xuất hiện một đoàn người lặng lẽ cầm những chiếc đèn đã tắt.','Chia lửa cho từng khách','Đèn cuối cùng vừa sáng thì con đường về làng hiện ra. Đứa bé đi cuối dẫn theo con chó già của ngươi.','good'],
 ['Thợ in tranh','Ván khắc chim sẻ','Mỗi lần lăn mực, một con sẻ trên ván khắc lại biến mất. Ngoài hiên, cả đàn chim đang nhìn vào trong nhà.','In bức cuối bằng nước mưa','Con sẻ cuối cùng sà xuống tha mảnh giấy đi. Trên ván chỉ còn hình một tổ chim trống.','mind'],
 ['Cô nhi phố cảng','Đồng tiền khuyết','Lão chủ hiệu đưa ngươi nửa đồng tiền. Hơn mười năm ông đã giữ nó cho người đàn bà mặc áo xanh.','Ghép hai nửa lại','Mặt đồng hiện lên một con thuyền. Người trên thuyền giơ cao nửa đồng tiền giống hệt.','coin'],
 ['Người giữ vườn lê','Bình phấn hoa','Cả vườn kết quả giữa mùa đông. Trong mỗi quả lê có tiếng trẻ con gọi tên một người đã mất.','Mang lê đến từ đường','Mỗi nhà nhận một quả. Đến sáng, trên bàn thờ hiện thêm nét chữ mới vào gia phả.','hp'],
 ['Thợ vá thuyền','Dằm gỗ đen','Một chiếc thuyền đóng từ gỗ trăm năm ghé bến. Nước chảy từ lòng thuyền ngược lên trời, kéo theo cả bóng ngươi.','Lấy dằm ghim lại bóng','Thân thuyền nứt ra, để lộ khoang thứ hai chất đầy đồ thất lạc của dân chài.','atk'],
 ['Chủ hiệu cầm đồ','Cân ngọc','Một thiếu niên xin cầm ký ức để chuộc lại căn nhà. Đĩa cân bên kia trĩu xuống khi ngươi nhớ đến tuổi thơ mình.','Đem khế ước trả người','Sáng hôm sau, trên đĩa cân có chiếc chìa khóa căn nhà ngươi đã quên địa chỉ.','coin'],
 ['Đệ tử y cốc','Hộp thuốc rỗng','Sư phụ gửi về một hộp không có thuốc. Nơi lót vải hiện ra nét chữ của từng bệnh nhân khi xưa.','Đem hộp trở về cốc','Những người từng được cứu nay ngồi kín sân. Họ đã đi từ rất xa chỉ để đưa thầy về núi.','pill'],
 ['Nghệ nhân thêu chỉ','Cuộn chỉ bạc','Một sợi chỉ mọc ra từ tấm áo chưa may xong của mẹ. Đầu kia luồn qua khe cửa, dẫn đến một dãy nhà không có lối vào.','Thêu một cánh cửa','Cánh cửa khẽ mở. Mẹ ngồi bên đèn, ngẩng lên hỏi vì sao con về muộn thế.','mind'],
 ['Người gác tinh đài','Ống ngắm sao','Sáng nay bầu trời thiếu một ngôi sao. Trong ống ngắm, một đứa trẻ đang cõng đốm lửa lên đỉnh núi.','Đi cùng đứa trẻ','Ngôi sao trở lại chỗ cũ. Trên đường xuống, ngươi nhặt được mảnh trời đêm vướng ở đầu cỏ.','xp'],
 ['Sứ giả địa phủ','Bút son gãy','Cuốn sổ sinh tử tự mở ở trang trắng. Một người già kiên nhẫn chờ ngươi viết nốt chữ cuối tên mình.','Xin ông tự đặt tên','Ông cầm bút viết tên thuở nhỏ. Hai cánh cửa mở ra, bên trong có tiếng mẹ gọi về ăn cơm.','good'],
 ['Kẻ thức dưới băng','Mảnh băng ấm','Cứ qua một mùa rét, trong khối băng lại xuất hiện thêm một dấu tay. Hôm nay bàn tay bên trong đã lớn bằng tay ngươi.','Chạm tay vào băng','Mặt hồ rạn nứt. Hình bóng dưới nước cất tiếng cười rồi chạy về phía tuổi thơ ngươi bỏ lại.','hp'],
 ['Hậu duệ long cung','Vảy bạc','Nước trong mọi chum vại cùng dâng lên lúc nửa đêm. Dưới đáy chum nhà ngươi có một bậc thềm ngọc.','Men theo bậc thềm','Ngươi thắp đèn trong cung điện trống. Biển lặng đi một khắc để cả làng nhìn thấy mái ngói năm xưa.','atk'],
 ['Người thu bóng','Gương lưng đồng','Bóng ngươi không chịu bước qua cổng thành. Nó chỉ xuống bóng một đứa bé đang co ro dưới chân ngựa.','Tìm chủ chiếc bóng','Một đứa trẻ khiếm thị dang tay. Khi bóng trở về, nó kể vanh vách hôm nay trời có màu gì.','mind'],
 ['Khách đến từ mai sau','Đồng hồ cát ngược','Cát bắt đầu rơi lên. Trong thoáng chốc, ngươi thấy một thành phố mọc giữa đồng rồi lại bị nước cuốn đi.','Gửi lời cảnh báo vào trong cát','Ở mặt kính bên kia, ai đó đã trồng hàng liễu đầu tiên dọc con đê.','xp'],
 ['Truyền nhân hồ tộc','Chuông đuôi cáo','Tiếng chuông cất lên giữa tiệc cưới. Tất cả khách khứa cùng tháo mặt nạ, chỉ cô dâu còn đội khăn đỏ.','Kể lại giao ước của hai họ','Cô dâu tự vén khăn. Đám trẻ reo lên khi thấy một đôi tai hồ ly sau mái tóc nàng.','pill'],
 ['Người chèo thuyền trăng','Móc neo bằng ngọc','Mỗi đêm trăng khuyết, một mảnh trăng rơi xuống đáy thuyền. Đêm nay thuyền nặng đến mức không thể rời bến.','Ghép trăng rồi thả xuống sông','Bóng trăng theo con nước lên tận nguồn. Dân hai bờ có thêm một đêm rằm để tìm nhau.','xp']
 );
 origins.push(['Người xuyên không','Màn hình nứt','Ngươi tỉnh lại trong một thân xác xa lạ. Trên cổ tay hiện dòng chữ “Kết nối thành công”. Chiếc đồng hồ vẫn đếm ngay cả khi ngươi nín thở.','Chạm vào vết nứt','Đằng sau con số là căn phòng cũ. Ngươi kịp nghe mẹ gọi về ăn cơm trước khi màn hình khép lại.','xp']);
 const stat=['Nhục thân','Thân pháp','Căn cơ','Ngộ tính','Khí vận','Thần thức'];
 const races=['Nhân','Quỷ','Yêu','Tiên'];
 const racePairs=[[3,4],[5,1],[0,1],[2,5]],rootPairs=[[1,0],[0,4],[3,5],[5,1],[2,0]];
 const pathPairs=[[1,0],[3,2],[0,2],[5,3],[4,5],[1,4],[5,2],[4,0],[1,5],[3,4]];
 const extra=['Huyết mạch','Du vân','Ngọc căn','Minh tâm','Lục hợp','Chiếu hồn','Bất động sơn','Điệp ảnh','Đài sen','Tâm đăng','Thiên quyến','Đại mộng'];
 const effect=(a,b,x,y)=>stat[a]+' +'+x+(y?' · '+stat[b]+' +'+y:'');
 extra.forEach((n,i)=>talents.push([n,i<6?'Tiên chất':'Thần dị',effect(i%6,(i+3)%6,i<6?3:5,i<6?0:2)]));
 [
  ['Đọc trước thiên cơ','Hạn ủy thác dài thêm 2 năm'],
  ['Nhân đôi dữ liệu','Thưởng tu vi Hệ thống ×2'],
  ['Tường lửa','Giảm 50% máu mất khi trễ hạn'],
  ['Ký ức chiến trường','Thắng trận thêm 18 điểm công pháp'],
  ['Tự phục hồi','Mỗi năm hồi thêm 12 sinh lực'],
  ['Đa nhiệm','Luyện hai công pháp cùng lúc'],
  ['Song thức','Luyện hai công pháp cùng lúc'],
  ['Thư si','Thêm 5 điểm công pháp mỗi năm'],
  ['Giải khế','Giảm một nửa phí gỡ bản mệnh'],
  ['Mặc khách','Nâng phẩm công pháp rẻ hơn 25%'],
  ['Hộ tâm','Đầu trận nhận 1 khí'],
  ['Linh tượng','Giảm 20% linh thạch chế tác']
 ].forEach(([n,e],i)=>talents.push([n,i<6?'Xuyên không':'Đạo học',e]));
 ['Trận tu','Thú tu','Lôi tu','Mộng tu'].forEach((n,i)=>paths.push([n,effect(...pathPairs[6+i],3,2),['Bát môn','Vạn thú hành','Lôi kiếp','Nam kha'][i]]));
 techniques.push(['Lưỡng Nghi','Gây 100% công, giảm 70% sát thương trong lượt, +1 khí.'],['Linh Tê','Gây 140% công, hồi 20% máu tối đa.'],['Chớp Giật','Gây 230% công.'],['Nhập Mộng','Gây 80% công, né đòn và +1 khí.']);
 trials.push(
   ['Trận đồ dưới gốc đa','Mỗi khi ngươi dời một viên đá, một mái nhà lại tắt đèn. Trên trận đồ còn một ô trống vừa đủ cho một người đứng vào. Ngươi có thể thay người giữ trận cho tới khi nước rút.','Đứng vào mắt trận','Suốt đêm ngươi nghe tiếng trẻ đếm từng viên đá. Tới viên cuối cùng, cả làng lại sáng đèn.'],
   ['Cuộc di cư ngược dòng','Bầy thú chen nhau trên cây cầu hẹp. Ở đầu bên kia, một con non không dám bước tiếp. Tiếng tù và của người đuổi thú đã gần lắm.','Dẫn con non trở về với đàn','Con non tựa đầu vào tay ngươi. Sau khi cả đàn đi hết, trên mặt cầu vẫn còn một vệt sáng.'],
   ['Mười nhịp sấm','Ông thầy mù chỉ tay lên mái nhà. “Cứ mười nhịp sấm lại có một nhịp im. Người bên kia đợi chúng ta đánh tiếng đấy.” Một sợi tơ bạc rủ từ tầng mây xuống.','Đáp lại vào nhịp im','Ngọn đèn ở bờ bên kia bật sáng. Tiếng sấm cuộn vào cổ tay ngươi thành hình một chiếc chuông.'],
   ['Khách trọ trong mơ','Người khách bên cửa sổ đã mơ tới năm thứ bốn mươi. Ông nói chỉ cần đặt chân xuống đất, ngôi làng sẽ biến mất. Nhưng con gái ông vẫn đợi ngoài sân.','Giữ hộ giấc mơ một đêm','Khi hai cha con gặp nhau, làng trong mơ tự mọc rễ xuống đất. Ngươi tỉnh dậy dưới gốc đa.']
 );
 const tiers=[
 'Kiếm đồng|Dẫn kiếm|Kiếm khí|Kiếm ý|Kiếm tâm|Vạn kiếm|Kiếm tiên',
 'Dược đồ|Dẫn hỏa|Tụ hương|Ngưng đan|Đan linh|Cửu chuyển|Đan tiên',
 'Võ đồ|Luyện bì|Tôi cốt|Hoán huyết|Kim thân|Bất hoại|Võ thánh',
 'Phù sinh|Điểm mặc|Dẫn văn|Kết ấn|Phù linh|Thiên thư|Phù thánh',
 'Nhạc đồ|Thính phong|Cộng hưởng|Linh khúc|Đạo âm|Thiên nhạc|Cầm tiên',
 'Ảnh đồ|Ẩn tức|Phân ảnh|Dạ du|Vô hình|Đoạn không|Ảnh quân',
 'Trận đồ|Định vị|Kết trận|Bát quái|Càn khôn|Tinh bàn|Trận tôn',
 'Mục đồng|Thông ngữ|Kết khế|Đồng tâm|Hóa linh|Vạn thú|Thú hoàng',
 'Lôi tử|Dẫn điện|Tụ vân|Lôi tâm|Tử điện|Thiên phạt|Lôi đế',
 'Mộng khách|Nhập miên|Du mộng|Kết cảnh|Hoán chân|Vô ngã|Mộng tiên'
 ].map(t=>t.split('|'));
 const realm=(p,l)=>tiers[p]?.[l]||realms[l];
 const originGroups=['Nhân gian','Kỳ nhân','Dị thế','Hải ngoại','Phố cổ','Huyền giới','Xuyên không'];
 const pool={origin:origins,tal:talents,path:paths};
 const kind={origin:'Xuất thân',tal:'Thiên phú',path:'Đường tu'};
 const prices={
  origin:[0,0,0,0,0,0,0,0,0,2,0,0,2,0,3,2,3,0,2,2,0,3,4,4,0,0,2,2,3,3,4,4,0,0,0,0,2,2,3,3,4,4,4,4,5,6,5,6,8],
  tal:[0,0,0,0,2,5,0,0,0,2,3,0,0,0,2,3,5,0,0,0,4,0,0,3,0,0,0,0,2,4,0,3,4,2,4,5,2,3,0,0,3,0,0,0,0,3,3,0,0,0,0,2,2,2,5,5,5,5,5,5,3,5,4,3,4,6,5,3,3,3,2,3],
  path:[0,0,0,0,2,4,3,0,4,4]
 };
 const exclusive=i=>i>=60&&i<66;
 const unlocked=(k,i)=>prices[k][i]===0||Array.isArray(meta.keys)&&meta.keys.includes(k+i);
 const available=k=>prices[k].map((v,i)=>i).filter(i=>unlocked(k,i));
 const originGifts={atk:1,hp:0,coin:4,good:4,xp:2,mind:3,pill:5};
 const originMod=i=>{const a=originGifts[origins[i][5]];return [a,(a+1+i%5)%6,2+Math.floor(prices.origin[i]/2),1+Number(prices.origin[i]>=5)]};
 function mods(d,omitOrigin=false){
  const a=[0,0,0,0,0,0],add=(i,j,x,y)=>{a[i]+=x;a[j]+=y};
  if(!omitOrigin)add(...originMod(d.origin??0));
  add(...racePairs[d.race??0],2,1);if(d.root>=0)add(...rootPairs[d.root],1,1);
  const p=d.path??0;add(...pathPairs[p],p<6?2:3,p<6?1:2);
  for(const i of d.talents||[])if(i>=60)continue;else if(i>=48)add(i%6,(i+3)%6,i<54?3:5,i<54?0:2);
   else a[[0,0,0,2,3,4,1,1,0,2,5,1,3,2,3,2,0,4,4,4,3,3,1,0,4,5,5,2,4,5,5,0,1,2,1,5,0,3,0,4,4,1,1,3,2,0,5,1][i]]++;
  return a;
 }

 let choosingStory=false,owner,group='origin',index=0,pending=-1;
 const books=[
  ['Làng Dâu','Giao ước cũ','Một tiếng chuông xóa cả ngôi làng khỏi ký ức. Miên giữ sợi chỉ đỏ, Kha giữ nửa tấm bản đồ. Ngươi còn nhớ gì?', 'l0'],
  ['Biển Vong Triều','Bốn đảo xa','Biển lên từng tấc dưới chân nhà. Ngoài khơi, những người giữ hải ấn đang chờ một con thuyền qua được triều đen.', 'tidePic l3'],
  ['Tứ Châu','Đời du sĩ','Mỗi đêm, tấm địa đồ trong tay ngươi lại đập như một trái tim. Sau cánh cổng Vân Kinh là bốn châu và vô số ngả đường.', 'atlas l0'],
  ['Tu tiên tự do','Thuận theo bản tâm','Từ Bến Sa Vân, ngươi tự chọn đường đi qua mười sáu miền đất. Tìm công pháp, ghi địa chí hay ẩn cư đều tùy ngươi.', 'freeCover17']
 ];
 function chapters(){
  const heading=choosingStory?'Chọn thiên truyện':'Chọn lối chơi';
  const tile=(action,[name,label,txt,style],next='Tạo nhân vật')=>
    `<button class="campaign" data-do="${action}"><div class="cover ${style}"><div class="place"><small>${label}</small><h2>${name}</h2></div></div><div class="blurb"><p>${txt}</p><strong>${next} ${icon('next')}</strong></div></button>`;
  const choices=choosingStory?[2,1,0].map(i=>tile('campaign:'+i,books[i])).join(''):
    tile('stories',['Cốt truyện','Ba thiên truyện','Theo dấu nhân duyên và mở những kết cục riêng. Khi kết kiếp, ngươi nhận mảnh ký ức. Một số kết cục còn mở tín vật cho kiếp sau.','atlas l0'],'Chọn thiên truyện')+
    tile('campaign:3',books[3]);
  return `<div class="shell">${header(choosingStory?'Cốt truyện':'Luân hồi')}<section class="sheet chooser volume birthVolumes ${choosingStory?'storyBooks':'playModes'}"><div class="spread"><div><div class="eyebrow">Kiếp thứ ${meta.lives+1}</div><h2>${heading}</h2></div>${btn('back','Quay lại','back')}</div><div class="campaigns">${choices}</div></section></div>`
 }
 const desc=(k,i,d)=>{
   if(k==='origin'&&i===48)return 'Hệ thống · Ủy thác mạo hiểm · Tu vi +18 · '+effect(...originMod(i));
   if(k==='origin'){const a=origins[i][5];if(a==='mind'){const [j,k,x,y]=originMod(i);return effect(j,k,x+3,y)}return labels[a]+(a==='hp'?' tối đa':'')+' +'+(a==='coin'?income(baseGift[a]):baseGift[a])+' · '+effect(...originMod(i))}
   if(k==='tal')return (exclusive(i)?'Chỉ Người xuyên không · ':'')+talentText(i,talents[i][2],d);
   return paths[i][1]
 }
 const pickButton=(id,text,on)=>`<button data-do="${id}" class="bPick" aria-pressed="${on}">${text}</button>`;
 // Compare two previews with identical race, path and gifts. Keep derived bonuses
 // (including the attack threshold) in Stats.base, the same source as the preview.
 let filters=[];
 const freshFilter=()=>({attr:-1,open:false,group:-1});
 function contribution(k,i,d){
  const base={...d,origin:k==='origin'?i:d.origin,
    talents:k==='tal'?d.talents.filter(t=>t!==i):d.talents};
  const before=Stats.base(base,k==='origin');
  const after=Stats.base(k==='tal'?{...base,talents:[...base.talents,i]}:base);
  return after.map((x,j)=>x-before[j])
 }
 function matching(k,d){
  const f=filters[step],size=k==='origin'?8:6;
  return prices[k].map((_,i)=>i).filter(i=>
   (f.group<0||Math.floor(i/size)===f.group)&&(!f.open||unlocked(k,i))&&
   (f.attr<0||contribution(k,i,d)[f.attr]>0))
 }
 function filterRow(labels,items){
  const f=filters[step];
  return `<div class="filter19">
   <div role="group" aria-label="Lọc theo chỉ số"><strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18l-7 8v6l-4 2v-8Z"/></svg>Lọc</strong>
    ${stat.map((name,i)=>pickButton('attr:'+i,name,f.attr===i)).join('')}</div>
   <div class="filterMeta"><select id="group19" aria-label="Nhóm ${step?'thiên phú':'xuất thân'}">${['Tất cả nhóm',...labels].map((n,j)=>'<option value="'+(j-1)+'" '+(j-1===f.group?'selected':'')+'>'+n+'</option>').join('')}</select>
    ${pickButton('availableOnly',(f.open?'✓ ':'')+'Đã mở',f.open)}
    <small aria-live="polite">${items.length} kết quả</small>
    ${f.attr>=0||f.open||f.group>=0?btn('clearFilter','Xóa lọc','close','plain'):''}</div>
  </div>`
 }
 function tileText(k,i,d,bonus,j){
   let parts=desc(k,i,d).split(' · ');
   if(k==='tal'&&i<48){
     if(i===12)parts=[];
     if(i===43)parts=['Khởi đầu +10 tu vi'];
     bonus.forEach((x,l)=>{if(x>0)parts.push(stat[l]+' +'+x)})
   }
   if(k==='origin'){
    bonus.forEach((x,l)=>{if(x>0&&!parts.some(t=>t.startsWith(stat[l]+' +')))parts.push(stat[l]+' +'+x)})
   }
   if(j>=0)parts=parts.filter(t=>!t.startsWith(stat[j]+' +'));
   const descText=parts.join(' · ')+(k==='origin'?Dao.heirloom(i):'');
   return descText?'<small>'+descText.replace(/^ · /,'')+'</small>':''
 }
 function shelf(k,items,d){
  if(!items.length)return `<div class="noMatch19"><b>Không có lựa chọn phù hợp</b><span>Hãy thử nhóm khác hoặc bỏ bớt điều kiện lọc.</span>${btn('clearFilter','Xóa lọc','close')}</div>`;
  return `<div class="bShelf b-${k}${k==='origin'&&items.length===1&&items[0]===48?' outsider19':''}">${items.map(i=>{
    const locked=!unlocked(k,i),wrong=k==='tal'&&exclusive(i)&&d.origin!==48&&!locked,on=k==='tal'?d.talents.includes(i):d[k]===i;
    const bonus=k==='path'?[]:contribution(k,i,d),j=filters[step]?.attr??-1;
    const badge=j>=0?'<strong class="gain19">'+stat[j]+' +'+bonus[j]+'</strong>':'';
    return `<button data-do="${k}:${i}" class="bTile ${wrong?'wrongOrigin':''} ${locked?'bLocked':''}" aria-pressed="${on}"><span><b>${pool[k][i][0]}</b>${badge}${locked?lock(prices[k][i]):wrong?icon('lock'):on?'<em>✓</em>':''}</span>${tileText(k,i,d,bonus,j)}</button>`
   }).join('')}</div>`
 }
 function birthRadar(vals){
  const point=(i,r)=>[150+Math.sin(i*Math.PI/3)*r,91-Math.cos(i*Math.PI/3)*r];
  const points=r=>stat.map((_,i)=>point(i,r).join(',')).join(' ');
  const max=Math.max(8,...vals);
  return `<svg class="birthRadar23" viewBox="0 0 300 185" role="group" aria-label="Lục thuộc tính: ${stat.map((n,i)=>n+' '+vals[i]).join(', ')}">
   ${[23,46,69].map(r=>`<polygon class="radarGrid23" points="${points(r)}"/>`).join('')}
   ${stat.map((_,i)=>{const [x,y]=point(i,69);return `<path class="radarGrid23" d="M150 91L${x} ${y}"/>`}).join('')}
   <polygon class="radarFill23" points="${vals.map((v,i)=>point(i,14+55*v/max).join(',')).join(' ')}"/>
   ${stat.map((n,i)=>{const [x,y]=point(i,85);return `<text ${Glossary.attrs('stat'+i)} x="${x}" y="${y}" text-anchor="${i===0||i===3?'middle':i<3?'start':'end'}" dominant-baseline="middle">${n}</text>`}).join('')}
  </svg>`
 }
 function aside(d){
  const vals=typeof Stats==='undefined'?mods(d):Stats.base(d);
  const o=origins[d.origin],p=paths[d.path];
  let extra=step===0?`<button class="originBio20" data-do="originBio">${icon('book')}<b>${o[1]}</b><span>Chi tiết ›</span></button>`:step===1?`<b>Thiên phú · ${d.talents.length}/3</b><div class="bTags">${d.talents.map(i=>btn('tal:'+i,talents[i][0]+' ×')).join('')||'Chọn ba thiên phú từ các nhóm bất kỳ.'}</div><small>Bấm lại vào thiên phú đã chọn để bỏ.</small>`:`<b>${p[0]} · ${p[2]}</b><p>${tiers[d.path].join(' → ')}</p><small>${d.talents.map(i=>talents[i][0]).join(' · ')}</small>`;
  return `<aside class="bPreview"><small>${books[d.campaign][0]}　/　${races[d.race]} tộc</small><h3 id="bName">${esc(d.name||'Vô danh')}</h3><div>${o[0]} · ${p[0]} · ${d.root>=0?roots[d.root][0]+' linh căn':'Chưa trắc linh căn'}</div>${birthRadar(vals)}<div class="bStats">${stat.map((n,j)=>'<span '+Glossary.attrs('stat'+j)+' class="'+(filters[step]?.attr===j?'selectedStat19':'')+'">'+n+' <b>'+vals[j]+'</b></span>').join('')}</div>${extra}</aside>`
 }
 const genders=['Nam','Nữ'];
 function identity(d){
  return `<div class="shell birthShell">${header(books[d.campaign][0])}
   <section class="sheet birthSheet identitySheet">
    <div><div class="eyebrow">Bước 1 / ${d.campaign?5:4}</div><h2>Đặt tên nhân vật</h2></div>
    <div class="identityFields">
     <label for="hero">Đạo danh</label>
     <div class="identityName"><input class="input" maxlength="20" id="hero" value="${esc(d.name)}" placeholder="Nhập đạo danh">${ib('rename','dice','Gieo tên khác')}</div>
     <div id="genderLabel">Giới tính</div>
     <div class="identityOptions" role="group" aria-labelledby="genderLabel">${genders.map((g,i)=>pickButton('gender:'+i,g,g===d.gender)).join('')}</div>
     <div id="raceLabel">Chủng tộc</div>
     <div class="identityOptions" role="group" aria-labelledby="raceLabel">${races.map((r,i)=>{
       const [a,b]=racePairs[i];
       return '<div class="raceChoice">'+pickButton('race:'+i,'<b>'+r+' tộc</b>',i===d.race)+'<small><span>'+Glossary.stat(a)+' +2</span> · <span>'+Glossary.stat(b)+' +1</span></small></div>'
     }).join('')}</div>
     ${meta.lives?btn('echo',d.carry>=0?'Tín vật · '+memoriesOfLife[d.carry][0]:'Tín vật','leaf'):''}
    </div>
    <div class="bHead bBottom">${btn('back','Quay lại','back')}${btn('forward','Tiếp theo','next','primary')}</div>
   </section></div>`
 }
 function setupPage(){
  if(owner!==draft){owner=draft;filters=[freshFilter(),freshFilter()];choosingStory=false;Ritual.reset(draft);draft.race??=0;draft.gender??=genders[0]}
  if(step===-2)return identity(draft);
  if(step===-1)return chapters();
  if(step===3)return professionPick();
  const d=draft,k=Object.keys(kind)[step];
  const heading=['Chọn xuất thân','Chọn ba thiên phú','Trắc linh căn và chọn đường tu'][step];
  const labels=step===0?originGroups:step===1?talents.filter((_,i)=>i%6===0).map(t=>t[1]):[];

  const top=step===2?`<div class="chosenPath"><b>${paths[d.path][0]} · ${paths[d.path][2]}</b><small>${tiers[d.path].join(' → ')}</small></div>`:'';
  const items=labels.length?matching(k,d):prices[k].map((v,i)=>i);
  return `<div class="shell birthShell">${header(books[d.campaign][0])}<section class="sheet birthSheet"><div class="bHead"><div><div class="eyebrow">Bước ${step+2} / ${d.campaign?5:4} · ${available(k).length}/${prices[k].length} đã mở</div><h2>${heading}</h2></div><div class="row wrap">${btn('birthShop','Luân hồi các · '+meta.points+' ◇','book')}${btn('random',step===2?'Ngẫu nhiên đường tu':'Gieo ngẫu nhiên','dice')}</div></div>
   <div class="bBody"><div class="bChoices">${top}${labels.length?filterRow(labels,items):""}${shelf(k,items,d)}${k==='origin'&&filters[0].group===6&&items.length?`<div class="originPerks"><div><b>${icon('shard')} Ủy thác tùy chọn</b><small>Nhận hoặc bỏ qua. Chọn Nghịch mệnh để nhân đôi thưởng, đổi lại trễ hạn có thể mất mạng.</small></div><div><b>${icon('book')} Sáu thiên phú riêng</b><small>Mở bằng mảnh ký ức trong nhóm Xuyên không. Đa nhiệm cho phép luyện hai công pháp.</small></div><div><b>${icon('crown')} Hào quang Đảo thời</b><small>${Dao.haloGoal} Mỗi ba lượt tăng sát thương, hồi máu và chặn đòn.</small></div></div>`:''}</div>${step===2?Ritual.orb(d):aside(d)}</div>
   <div class="bHead bBottom">${btn('back','Quay lại','back')}<small>◇ Giá mở vĩnh viễn bằng mảnh ký ức</small>${btn('forward',step===2&&!d.campaign?'Nhập thế':'Tiếp theo','next','primary',(step===1&&d.talents.length!==3||step===2&&!Ritual.ready()))}</div></section></div>`
 }
 const sections=['Nâng cấp','Mở khóa','Tín vật','Kết cục','Lịch sử'];
 let page=0,direct=false;
 const priced=k=>prices[k].flatMap((cost,i)=>cost?[i]:[]);
 function lock(cost){return `<em aria-label="Khóa, ${cost} mảnh ký ức">${icon('lock')} ${cost} ◇</em>`}
 function library(){
   const ids=priced(group),pages=Math.ceil(ids.length/6),d=mode==='setup'?draft:s||{campaign:2};
   if(pending>=0){
     const i=pending,cost=prices[group][i],left=meta.points-cost;
     const family=group==='origin'?originGroups[Math.floor(i/8)]:group==='tal'?talents[i][1]:'Đạo pháp';
     return `<section class="buyCard"><div class="eyebrow">${kind[group]}　/　${family}</div>
       <h2>${icon('lock')} ${pool[group][i][0]}</h2><p>${desc(group,i,d)}${group==='origin'?Dao.heirloom(i):''}</p>
       <div class="priceLine"><span>Giá mở <b>${cost} mảnh</b></span><span>${left<0?'Còn thiếu':'Sau khi mở còn'} <b>${Math.abs(left)} mảnh</b></span></div>
       <small>${left<0?'Hoàn thành một kiếp để nhận thêm mảnh ký ức.':'Mở vĩnh viễn cho các kiếp sau. Trở về bước tạo nhân vật để chọn.'}</small>
       <div class="row wrap">${btn(direct?'close':'keyBack',direct?'Hủy':'Danh mục','back')}${btn('buyKey:'+group+i,'Xác nhận mở · '+cost+' ◇','','primary',left<0)}</div></section>`
   }
   return `<section id="birthShop"><div class="bTabs">${Object.keys(kind).map((k,i)=>pickButton('keyGroup:'+i,kind[k]+' · '+available(k).length+'/'+prices[k].length,k===group)).join('')}</div>
   <div class="shopGrid">${ids.slice(index*6,index*6+6).map(i=>{
     const owned=unlocked(group,i),v=prices[group][i];
     return `<button class="bTile ${owned?'bOwned':'bLocked'}" data-do="unlockBirth:${i}" ${owned?'disabled':''}><span><b>${pool[group][i][0]}</b>${owned?'<em>✓ Đã mở</em>':lock(v)}</span><small>${desc(group,i,d)}${group==='origin'?Dao.heirloom(i):''}</small>${owned?'':'<strong>'+(meta.points<v?'Thiếu '+(v-meta.points)+' mảnh':'Xem và mở ›')+'</strong>'}</button>`
   }).join('')}</div>
   ${pages>1?'<div class="spread">'+btn('keyPage:'+(index-1),'Trước','back','',!index)+'<small>Trang '+(index+1)+' / '+pages+'</small>'+btn('keyPage:'+(index+1),'Sau','next','',index>=pages-1)+'</div>':''}</section>`
 }
 function archive(){
   const found=ends.map((_,i)=>meta.unlocked?.includes(i)||meta.book.some(x=>x.n===i));
   let body='';
   if(page===0)body='<p>Năm bậc lần lượt tốn 4, 6, 8, 10 và 12 mảnh ký ức. Hiệu ứng áp dụng khi nhập thế.</p>'+gifts.map(([t,v],i)=>{
     const rank=meta.gift[i],max=rank>=5,fee=4+rank*2,short=meta.points<fee;
     return `<div class="rankRow"><div><b>${t}</b> · Bậc ${rank}/5<small>${v}</small><div class="ranks">${[1,2,3,4,5].map(k=>'<i class="'+(k<=rank?'filled':'')+'"></i>').join('')}</div></div>${btn('gift:'+i,max?'✓ Tối đa':short?'Thiếu '+(fee-meta.points)+' mảnh':'Nâng bậc · '+fee+' ◇',short&&!max?'lock':'',max||short?'':'primary',max||short)}</div>`
   }).join('');
   if(page===1)body=library();
   if(page===2)body='<p>'+(mode==='setup'?'Chọn một tín vật mang theo. Bấm lại để bỏ chọn.':'Có thể mang một tín vật khi tạo nhân vật mới.')+'</p><div class="shopGrid">'+memoriesOfLife.map(([n,ids,v],i)=>{
     const can=echoesOpen(i),on=mode==='setup'&&draft.carry===i;
     return `<button class="bTile" data-do="archiveCarry:${i}" aria-pressed="${on}" ${can&&mode==='setup'?'':'disabled'}><span><b>${n}</b>${can?on?'✓ Đã chọn':'Đã mở':icon('lock')}</span><small>${can?v:'Cần kết cục '+(ids?ids.map(x=>x+1).join(' hoặc '):'bất kỳ')}</small></button>`
   }).join('')+'</div>';
   if(page===3){
     const hints=['Khi sinh lực cạn','Đi theo đường sông','Đạt cảnh giới thứ 6','Một cái tên đổi lấy nhiều người','Lời hứa với Miên','Cuốn sổ của Kha','Quyền lực và cấm thuật','Ký ức từ kiếp trước','Thất thủ trước triều','Đưa người đi sơ tán','Thương hội','Bốn người bạn','Kiến thiết thành nổi','Thắng thần triều','Độc chiếm hải ấn','Biển gọi tên làng',...worldEnd.map(x=>x[2]),...Life.lines.map(x=>x[2])];
     body=Chronicle.collection()+`<h3>Các đoạn kết</h3><p>Đã khám phá ${found.filter(Boolean).length} / ${ends.length} đoạn kết</p><div class="shopGrid">${ends.map(([name,desc],i)=>`<div class="bTile"><span><b>${String(i+1).padStart(2,'0')} · ${found[i]?name:'Chưa khám phá'}</b>${found[i]?'✓':icon('lock')}</span><small>${found[i]?desc:hints[i]}</small></div>`).join('')}</div>`
   }
   if(page===4)body=meta.book.map(x=>`<div class="rankRow"><b>${esc(x.name)} · ${x.age} tuổi</b><span>${ends[x.n][0]}</span></div>`).join('')||'<p>Chưa có kiếp nào khép lại. Khi kết kiếp, tên và đoạn kết của nhân vật sẽ được ghi ở đây.</p>';
   return `<div class="archiveBox"><header><div class="spread"><h2>Luân hồi các</h2>${btn('close',mode==='setup'?'Về tạo nhân vật':'Quay lại','back')}</div>
   <div class="archiveInfo"><b>◇ ${meta.points} mảnh ký ức</b><span>${meta.lives} kiếp đã qua</span></div>
   <nav aria-label="Luân hồi các">${sections.map((n,i)=>pickButton('archiveTab:'+i,icon(['mountain','lock','leaf','crown','book'][i])+n,page===i)).join('')}</nav></header>
   <article><h3>${sections[page]}</h3>${body}</article></div>`
 }
 function refreshDraft(){
   if(mode!=='setup')return;
   const shelf='.bChoices .bShelf',y=document.querySelector(shelf)?.scrollTop||0,xy=[scrollX,scrollY];
   const focus=document.activeElement?.dataset.do;
   render();
   const after=document.querySelector(shelf);
   if(after)after.scrollTop=y;
   if(focus)Array.from(document.querySelectorAll('.birthSheet button')).find(b=>b.dataset.do===focus)?.focus({preventScroll:true});
   window.scrollTo(...xy)
 }
 function handle(id,i,v){
   if(id==='originBio'&&mode==='setup'&&step===0){
     const o=origins[draft.origin],note=draft.origin===48?Dao.haloGoal+' Vòng này nhận chủ theo xuất thân, dùng được với cả bốn tộc.':'Cùng tộc mới dùng được kỹ năng hào quang. Khác tộc vẫn nhận hiệu ứng thường trực.';
     modal='originBio';
     dlg.innerHTML=`<div class="modalHead spread"><h2>${o[1]}</h2>${ib('close','close','Đóng')}</div><h3>${o[0]}</h3><p class="askText">${o[2]}</p><p class="perk16">${desc('origin',draft.origin,draft)}${Dao.heirloom(draft.origin)}</p><p>${note}</p>`;
     dlg.showModal();return true
   }
   if(id==='archive'||id==='birthShop'){
     page=id==='archive'?0:1;group=mode==='setup'?Object.keys(kind)[step]||'origin':'origin';
     direct=false;pending=-1;index=0;pop('archive');return true
   }
   if(id==='archiveTab'||id==='keyBack'||id==='keyGroup'||id==='keyPage'){
     if(id==='archiveTab')page=i;
     if(id==='keyGroup'){group=Object.keys(kind)[i];index=0}
     if(id==='keyPage')index=i;
     pending=-1;direct=false;pop('archive');return true
   }
   if(id==='archiveCarry'){
     if(mode==='setup'&&echoesOpen(i)){draft.carry=draft.carry===i?-1:i;refreshDraft();pop('archive')}return true
   }
   if(id==='unlockBirth'){
     if(prices[group][i]&&!unlocked(group,i)){pending=i;direct=false;pop('archive')}return true
   }
   if(id==='buyKey'){
     if(!dlg.open||modal!=='archive'||page!==1||pending<0||v!==group+pending)return true;
     const cost=prices[group][pending],name=pool[group][pending][0];
     if(!cost||meta.points<cost||unlocked(group,pending))return true;
     meta.points-=cost;(meta.keys??=[]).push(v);pending=-1;save();
     if(direct)dlg.close();refreshDraft();if(!direct)pop('archive');
     notify('Đã mở '+name+' · Còn '+meta.points+' mảnh');return true
   }
   if(id==='gift'&&dlg.open&&modal==='archive'&&page===0){
     const fee=4+meta.gift[i]*2;if(meta.points>=fee&&meta.gift[i]<5){
       meta.gift[i]++;meta.points-=fee;save();refreshDraft();pop('archive')
     }
     return true
   }
   if(mode!=='setup')return false;
   if(filters[step]&&['attr','availableOnly','clearFilter','tab'].includes(id)){
     const f=filters[step];
     if(id==='attr'&&stat[i]){f.attr=f.attr===i?-1:i;f.group=-1}
     if(id==='availableOnly')f.open=!f.open;
     if(id==='clearFilter')filters[step]=freshFilter();
     if(id==='tab')f.group=i;
     render();
     const selector=id==='tab'?'#group19':id==='attr'?'[data-do="attr:'+i+'"]':id==='availableOnly'?'[data-do="availableOnly"]':'[data-do="attr:0"]';
     document.querySelector(selector)?.focus({preventScroll:true});return true
   }
   if(Object.hasOwn(pool,id)&&!unlocked(id,i)){
     group=id;index=Math.floor(priced(group).indexOf(i)/6);page=1;pending=i;direct=true;pop('archive');return true
   }
   if(id==='tal'&&exclusive(i)&&draft.origin!==48){notify('Hãy chọn xuất thân Người xuyên không trước.');return true}
   if(id==='origin'&&i!==48)draft.talents=draft.talents.filter(n=>!exclusive(n));
   if(id==='origin'){draft.origin=i;refreshDraft();return true}
   if(id==='tal'){
     const arr=draft.talents;
     if(arr.includes(i))arr.splice(arr.indexOf(i),1);
     else if(arr.length<3)arr.push(i);
     else{notify('Đã chọn đủ 3. Bấm dấu × để bỏ một thiên phú.');return true}
     refreshDraft();return true
   }

  if(step===-1&&(id==='stories'||id==='back'&&choosingStory)){
    choosingStory=id==='stories';render();window.scrollTo(0,0);return true
  }
  if(id==='campaign'){
    choosingStory=i!==3;draft.campaign=i;step=-2;tab=Math.floor(draft.origin/8);
    render();window.scrollTo(0,0);return true
  }
  if(id==='back'&&(step===0||step===-2)||id==='forward'&&step===-2){
    if(id==='forward'){
      draft.name=draft.name.trim()||pick(names);
      step=0;tab=Math.floor(draft.origin/8)
    }else step=step===0?-2:-1;
    render();window.scrollTo(0,0);return true
  }
  if(id==='gender'){draft.gender=genders[i];refreshDraft();return true}
  if(id==='race'){draft.race=i;refreshDraft();return true}
  if(id==='random'&&step>=0&&step<3){
   const picks=step<2?matching(step?'tal':'origin',draft).filter(n=>unlocked(step?'tal':'origin',n)&&(!step||draft.origin===48||!exclusive(n))):[];
   if(step<2&&picks.length<(step?3:1)){notify('Không đủ lựa chọn đã mở. Hãy bỏ bớt điều kiện lọc.');return true}
   if(step===0){draft.origin=pick(picks);if(draft.origin!==48)draft.talents=draft.talents.filter(n=>!exclusive(n));tab=Math.floor(draft.origin/8)}
   if(step===1){const open=picks;draft.talents=Array.from({length:3},()=>open.splice(rand(open.length),1)[0]);tab=-1}
   if(step===2){draft.path=pick(available('path'))}
   render();return true
  }
  if(id==='forward'&&step===1&&draft.talents.length!==3)return true;
  return false
 }
 if(typeof document!=='undefined')document.addEventListener('change',e=>{if(e.target.id==='group19')go('tab:'+e.target.value)});
 if(typeof document!=='undefined')document.addEventListener('input',e=>{if(e.target.id==='hero'){const box=document.getElementById('bName');if(box)box.textContent=e.target.value||'Vô danh'}});
 return {rootText:i=>effect(...rootPairs[i],1,1),setup:setupPage,go:handle,archive,library,mods,realm,unlocked,available}
})();

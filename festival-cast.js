'use strict';
// The register uses permanent local IDs. A journey only saves the names met and
// this year's transactions, never a generated copy of the population.
const FestivalCast=(()=>{
 const surnames='Doãn Đàm Ứng Trình Viên Kiều Sầm Phàn Bành Ngu Lạc Dương Lục Cao Tịch An Quý Nghiêm Thẩm Trác Tần Đỗ Hứa Bùi Giang Hàn Lương Tiêu'.split(' ');
 const given='Hạc Phong Khê Đình Liên Vũ Thạch Ca Thư Nghi Huyền Dạ Lâm Hòa Châu Dao Hi Hoa Ninh Lăng Yến Giản Thanh Quỳnh Cầm Bích Ngạn Thu'.split(' ');
 const craft=[
  ['Trầm','hoa tiêu','gác hải đăng','thợ đóng thuyền','ngọc trai lam','Hai luồng nước ở ngã ba chảy trái chiều. Thấy đèn tím thì thả neo đợi đội hoa tiêu.'],
  ['Mộ','dẫn đường','giữ ải','thợ thuộc da','tuyết liên','Chân đèo có một đoạn tuyết không bao giờ tan. Người qua đường vùi vào đó một bình trà nóng cho khách tới sau.'],
  ['Tố','người trồng trúc','giữ rừng','thợ làm sáo','măng ngọc','Lúc rừng trúc nở hoa, đêm nào chúng ta cũng thức nhặt hạt. Lần sau chắc phải chờ thêm sáu mươi năm.'],
  ['Đan','người đãi đá','giữ đập','thợ khắc bia','ngọc thạch suối','Suối thường cạn đúng tiết trồng lúa. Mỗi nhà gỡ một viên đá khỏi bờ ruộng để nước chảy xa thêm một đoạn.'],
  ['Cảnh','người tìm sắt','giữ lò','thợ rèn đao','hắc thiết','Cát vùi cả xóm cũ, chỉ còn ngọn tháp làm mốc. Gõ dao xuống cát, nghe tiếng chuông thì biết đi đúng đường.'],
  ['Tử','người tìm ngọc','giữ tháp','thợ mài gương','ngọc hư quang','Trên tháp có chiếc gương mài dở. Để nó trông về núi thì thấy bóng am cũ dưới đáy hồ.'],
  ['Hoài','người trồng đào','giữ bến','thợ ủ rượu','đào linh','Mùa qua ta đem chum rượu đào chôn cạnh bến. Mới đầu xuân, quanh chum đã mọc lên cả một vườn con.'],
  ['Vân','người xem sao','canh đài','thợ đúc la bàn','tinh sa','Người giữ đài xưa vẽ sao thành bản đồ. Ta ghép được ba tờ, đường cuối cùng dẫn thẳng xuống giếng.'],
  ['Chiêu','người lấy đồng','giữ lửa','thợ đúc chuông','xích đồng','Nhà nhà góp đồng đúc chuông báo lũ. Trong tiếng chuông, ta còn nghe được tiếng trâm của mẹ chạm vào gương.'],
  ['Tĩnh','người lặn biển','giữ thủy môn','thợ đan lưới','long diên thảo','Dưới cửa vực có một cánh đồng cỏ bạc. Gặp nước ròng, cá con theo từng ngọn cỏ bơi về cửa biển.']
 ];
 const trades=['Dược sư','Ngự kiếm sư','Người đưa thư','Đan sư','Thầy thuốc','Người gác chợ','Chủ quán trà','Người viết thuê','Thợ may','Người hái thuốc','Thầy dạy võ','Họa sư','Thợ làm dù','Người giữ kho','Nhạc công','Thợ làm đèn','Thuyền buôn','Người thu mua','Thợ sơn','Người kết trận','Thầy đồ','Đạo sĩ','Thợ vẽ bùa','Thợ đẽo tượng','Người kể chuyện'];
 const tales=[
  'Ta chỉ người mới tới một cách tìm đường cũ.', 'Giữa phiên gác ta nghe người già kể thế này.', 'Trên mỗi món ta làm đều có khắc một dấu tích quê nhà.',
  'Thuốc vừa sao còn ấm. Đợi gói giấy nguội rồi hẵng cất vào ngực áo.',
  'Ta từng cưỡi kiếm vượt mây để thi với đàn nhạn. Đàn nhạn nghỉ chân ba lần vẫn tới trước.',
  'Để ta buộc thư vào mặt trong áo tơi. Lần trước mưa nhòe hết một chữ, hại người ta chờ sai bến.',
  'Lò hôm nay tắt sớm. Viên đan tốt nhất ta để riêng cho người đã kéo bễ suốt đêm.',
  'Dưới chân giường bệnh ta đặt đôi hài mới. Người nằm lâu hay quên mình từng thích đi xa.',
  'Chợ tối nay có phiên đố đèn. Nghe ba tiếng mõ thì đưa trẻ con tới sân sau nhé.',
  'Bát trà đầu để rửa bụi. Sang bát thứ hai, khách lạ mới chịu kể chuyện thật.',
  'Mực vẫn ướt trên tờ giấy này. Ông ấy đọc thư hồi âm sáu lượt rồi mới chịu về.',
  'Đường kim ở cổ áo trông vậy mà khó nhất. Lệch nửa phân là cổ cứa da suốt cả đường dài.',
  'Ta hái một lá rồi buộc sợi chỉ đỏ vào cành. Người tới sau biết đường chừa cây ấy cho mùa sau.',
  'Trò cũ còn giữ cái bao cát ta vá cho nó. Lên đài cứ loay hoay buộc lại nút dây, cứ như thuở đầu.',
  'Ta vẽ núi bằng nước trà. Tờ tranh phai màu mỗi ngày, đến mùa sương sẽ trắng như mới.',
  'Chiếc dù vừa đủ che cho hai người. Năm nào cũng có khách quay lại nhờ ta nới thêm một nan.',
  'Chiếc chìa nhỏ nhất mở gian kho lớn nhất. Bên trong toàn là hạt giống, nhẹ đến nỗi chẳng ai canh.',
  'Tiếng dây trầm đã đứt. Mấy hôm nay ta tập nghe tiếng nước nhỏ từ mái hiên để lên dây khác.',
  'Đêm hội, đèn nhà ta không bán. Ai kể được một chuyện vui sẽ được đem về một chiếc.',
  'Phải chờ cánh buồm khuất hẳn mới biết có quên gì trên bờ. Ta có hẳn chiếc hòm đựng những thứ ấy.',
  'Món đồ cũ nào cũng có giá nếu biết ai đang đi tìm nó. Chỉ riêng chiếc nhẫn sứt này ta chưa nỡ bán.',
  'Cứ để gió làm khô từng lớp sơn. Người vội nhìn vào thấy màu đỏ, kẻ chịu chờ mới nhìn được vân gỗ.',
  'Hòn đá ở mắt trận trông như đá lót đường. Ngươi bước tránh nó là ta biết ngươi đã nhìn ra.',
  'Ta chấm bài bằng cách đọc to từng câu. Cửa lớp luôn để mở, biết đâu có người qua đường muốn học.',
  'Hôm nay ta xuống núi mua muối. Sư huynh cứ bảo mình đã tuyệt thực mà cứ đòi ăn dưa chua.',
  'Phù giấy rẻ nhất ta lại bán chạy nhất. Ai xa nhà cũng muốn giữ một nét chữ bình an bên mình.',
  'Mỗi lần tạc tượng, ta để đôi mắt sau cùng. Đến lúc mở mắt, người trong đá mới thực sự nhìn ta.',
  'Ngươi nghe đến đâu rồi? Qua khỏi đoạn chiếc cầu gãy thì cả hội quán đều tranh nhau kể tiếp.'
 ];
 const cast=craft.flatMap(([middle,a,b,c],region)=>[a,b,c,...trades].map((job,j)=>{
   const id=28*region+j,role=job[0].toUpperCase()+job.slice(1);
   const style=j%4?craft[(region+j)%10][0]:middle;
   const name=surnames[(j*3+region*9)%28]+' '+style+' '+given[(j*5+region*4)%28];
   return {id,region,name,role,level:(j+3*region)%7}
 }));
 const people=k=>cast.slice(28*k,28*k+28);
 const stock=k=>craft[k][4];
 const year=()=>s.festival17?.year===s.age?s.festival17:null;
 const met=id=>!!s.acquaintances17?.includes(id);
 const seen=k=>people(k).filter(p=>met(p.id)).length;
 function valid(r){
   const ids=r.acquaintances17;
   return ids===undefined||Array.isArray(ids)&&ids.length<=cast.length&&new Set(ids).size===ids.length&&ids.every(i=>sane(i,cast.length))
 }
 function portrait(id){
   if(id>=cast.length)return SkyPortraits.mini(id-cast.length);
   const w=[id%6,[6,7,8,9,10,11,44,45,46,47,74,75,76,77,78,79][Math.floor(id/3)%16],-1,-1,-1,-1,-1,-1,-1];
   return Avatar24.draw(w,Math.floor(id/7)%4,Gear.items,false,false,0,0,id%2?'Nữ':'Nam',0).replaceAll('silk24','festRobe'+id)
 }
 function roster(k){
   const recent=year()?.locals||[];
   return '<p>'+seen(k)+'/28 người quen · '+(k===Domains.here()?'Đến gặp để trao đổi.':'Tới '+Domains.name(k)+' để trao đổi.')+'</p><div class="festPeople">'+people(k).map(p=>
    btn('festMeet:'+p.id,'<strong>'+p.name+'</strong><small>'+p.role+' · '+realms[p.level]+'</small><span>'+(recent.includes(p.id)?'Đã đổi':met(p.id)?'Đã quen':'Gặp mặt')+'</span>')
   ).join('')+'</div>'
 }
 function deal(id){
   const {region:k}=cast[id],one=(id%7)+1;
   // Each region has a local specialty. Trades settle into existing materials.
   const supply=id%28===6?'pill':id%28===12?'herb':k===0?'pill':[1,2,3,6,9].includes(k)?'herb':'ore';
   const qty=1+Number(k>4&&one%2===0),cost=12+one*2+5*k;
   const exchange=id%4===3,need=supply==='ore'?'herb':'ore';
   const spend=exchange?need:'coin',amount=exchange?qty+1:cost;
   const names={ore:'quặng',herb:'sen',coin:'linh thạch',pill:'linh đan'};
   const reason=k!==Domains.here()?'Cần đến '+Domains.name(k):year()?.locals.includes(id)?'Đã đổi năm nay':s[spend]<amount?'Thiếu '+names[spend]:
     !materialsFit(s,s.ore+(supply==='ore'?qty:0),s.herb+(supply==='herb'?qty:0))?'Kho đã đầy':'';
   return {spend,amount,supply,qty,reason,text:amount+' '+names[spend]+' lấy '+qty+' '+names[supply]}
 }
 function meet(id){
   const {name,role,region:k,level}=cast[id],quote=deal(id),other=cast[28*k+(id+1)%28];
   return '<div class="festPortrait"><span aria-hidden="true">'+portrait(id)+'</span><div><small>'+role+' · '+realms[level]+'</small><h3>'+name+'</h3><p>'+Domains.name(k)+' · '+(met(id)?'Người quen':'Mới gặp')+'</p></div></div>'+
    '<p class="festLine">“'+(met(id)?'Lại gặp rồi! '+other.name+' cũng đang đợi khách tới thăm.':tales[id%28]+(id%28<3?' '+craft[k][5]:''))+'”</p>'+
    '<div data-reading-frame><h3>Hàng địa phương · '+stock(k)+'</h3><p>Đổi '+quote.text+' · Mỗi người một lần mỗi năm.</p>'+
    '<div class="festNav">'+btn('festTrade:'+id,quote.reason||'Đổi hàng','coin','primary',!!quote.reason)+
    btn('festMeet:'+other.id,'Gặp '+other.name,'person')+btn('festList:'+k,'Cư dân','back')+'</div></div>'
 }
 function trade(id,record){
   const dealNow=deal(id);
   if(dealNow.reason)return false;
   const {amount,spend,qty,supply}=dealNow;
   s[spend]-=amount;s[supply]+=qty;
   if(!met(id))(s.acquaintances17??=[]).push(id);
   record.locals.push(id);
   log('Đổi hàng với '+cast[id].name,stock(cast[id].region)+' · Đổi '+dealNow.text+'.');
   return true
 }
 return {cast,people,stock,portrait,valid,roster,meet,trade,seen}
})();

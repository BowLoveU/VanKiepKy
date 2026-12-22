'use strict';
// The expansion lives on the current membership. Original promotion rules and faction IDs stay intact.
const Cloister=(()=>{
 const tabs=['Đại điện','Ủy thác','Sư đồ','Nội vụ','Luận kiếm','Thông tin'];
 const halls=['Dược viên','Tàng thư lâu','Diễn võ đường'];
 const benefits=['Hồi 3 sinh lực mỗi năm mỗi cấp','Thêm 4 điểm phần trăm khi nhận việc mỗi cấp','Giảm 5% công lực đối thủ luận kiếm mỗi cấp'];
 const duties=[
   ['Dược sư','Úc Thanh','Dùng thuốc cứu người',2,'leaf','Đặt bình đan xuống. Hỏi họ đau từ lúc nào, rồi hãy mở hòm thuốc.'],
   ['Trận sư','Tần Thư','Phá trận, dò đường',3,'book','Đếm dấu chân đi vào. Chỗ cỏ còn nguyên thường đáng xem hơn chỗ ai cũng đã giẫm.'],
   ['Kiếm sư','Lục Nhai','Hộ tống, trừ yêu',0,'atk','Tra kiếm đi. Ta muốn nghe người cuối đoàn nói đã đến nơi.']
 ];
 const students=[
   ['Thạch An','Hồi phụ việc ở y quán, Thạch An giữ lại hạt trong từng gói thuốc. Nay An mang đến sơn môn một túi hạt, bên ngoài ghi tên từng vị.'],
   ['Linh San','Linh San vẽ đường tắt trên mặt sau những trận đồ đã chép xong. Góc nào chưa tự đi qua, San để trắng.'],
   ['Diệp Tranh','Diệp Tranh từng dùng kiếm gỗ dò bậc đá để đưa dân chạy lũ qua ngầm. Vết nước trên vỏ kiếm vẫn còn.']
 ];
 // Two resolutions per commission, each associated with a discipline.
 const jobs=[
  ['Sương độc dưới thung','Bên suối còn mấy giỏ thuốc úp vội. Trong sương có tiếng người ho, rồi có tiếng khác đáp lại từ phía giếng.',0,
    ['Lần theo dòng nước',0,'Ngươi tìm ra giếng nhiễm độc, buộc vải lên gàu để người đến sau khỏi múc rồi dẫn đoàn hái thuốc về trạm.'],
    ['Dựng trận đổi chiều gió',1,'Gió đổi hướng. Từng bờ dược điền hiện ra, cùng những người hái thuốc đang dìu nhau men theo luống.']],
  ['Trận đồ không cửa','Bảy đệ tử mắc kẹt trong tháp. Trên bản vẽ tìm được dưới chân tháp, lối ra đã bị cạo đến thủng giấy.',1,
    ['Giải từng nét bút ngược',1,'Ngươi nhìn bản vẽ qua mặt nước. Nét bị cạo hiện lên thành cánh cửa thứ tám, đúng chỗ bảy người đang gõ từ bên kia.'],
    ['Chém đứt khóa trận',2,'Khóa trận bật ngược vào lưỡi kiếm. Ngươi ghì tay giữ khe cửa cho đến khi người thứ bảy bước qua.']],
  ['Chuyến xe qua khe sói','Đàn yêu lang bám cỗ xe đã hai ngày. Mỗi lần bánh sa ổ đá, trong hòm hàng lại có tiếng con non kêu.',2,
    ['Đứng chắn trước đàn sói',2,'Ngươi giữ đầu đàn ở mép đường cho đến khi người đánh xe bật được nắp hòm. Nghe tiếng con non, nó lùi một bước.'],
    ['Chữa thương cho sói con',0,'Ngươi gỡ mảnh dằm khỏi chân sói non rồi đặt nó xuống. Sói mẹ đợi đoàn đánh xe theo kịp mới khuất vào lối tránh gió.']],
  ['Kho sách ngập nước','Lũ cuốn cửa kho xuống tận chân núi. Sách còn trên giá đã ngấm nước, mép giấy dính vào nhau như một tấm ván.',0,
    ['Tách giấy bằng nước lá',0,'Ngươi tách được từng trang bằng nước lá. Trong bút ký đầu tiên có một bản kê những cuốn dân làng từng góp vào kho.'],
    ['Dẫn nước ra sau núi',1,'Nước rút qua rãnh sau núi, để lộ bậc xuống hầm. Tên người góp sách vẫn đọc được trên mấy tấm bia dưới đó.']],
  ['Bóng người trên vách','Bóng những người đang ngủ trong phòng lần lượt hiện lên vách núi. Có một cái bóng vẫn bước đi sau khi các bóng khác đã đứng yên.',1,
    ['Xoay gương đồng trấn yểm',1,'Ngươi xoay gương hứng bóng cuối. Trên mặt đồng chỉ còn một giọt sương, trong đó thoáng thấy đuôi chồn.'],
    ['Chặn yêu vật lúc rạng đông',2,'Chồn bạc nhả viên ngọc ra trước mũi kiếm rồi lẩn về rừng. Trên vách núi, bóng đầu tiên tan cùng ánh đèn trong phòng.']],
  ['Thuyền buôn mất tích','Thuyền chở thuốc mắc cạn ở doi cát. Người cầm lái bị thương vẫn dùng mái chèo gõ mạn để gọi người trên bờ.',2,
    ['Mở đường qua bãi đá',2,'Ngươi mở được một khe qua đá rồi đứng dưới nước giữ dây, chờ chiếc thuyền lọt qua trước khi triều dâng kín doi.'],
    ['Cứu người lái thuyền',0,'Vừa tỉnh lại, người cầm lái vẽ dòng xoáy lên tấm ván ướt. Ngươi theo ngón tay ông chỉ mà đưa cả thuyền về bến.']]
 ];
 const petitions=[
   ['Mất mùa dưới núi','Người coi kho mang lên hai tờ kê, một của đệ tử, một của các xóm. Lương trong kho chỉ đủ cho một bên qua rét.','Mở kho cứu dân','Đệ tử gạch phần mình trên sổ rồi xuống núi cùng những gánh gạo đầu tiên.',{good:2},'Nhận việc vận lương','Đệ tử thay nhau gánh thuê trên đường núi. Có người đi qua cửa nhà mình mà vẫn phải kịp chuyến lên kho.',{coin:22}],
   ['Bí kíp ngoài chợ','Một bản chép tâm pháp được bày cạnh con dấu của tiệm thuốc. Người chép đang bán sách để trả tiền chữa bệnh.','Cho phép truyền dạy','Người chép đem bàn giấy xuống chân núi, để một chỗ trống cho bất cứ ai muốn học chữ.',{xp:46},'Thu hồi bản chép','Trưởng lão dán niêm lên từng bản. Hôm sau, những người sống bằng nghề chép thuê đến chợ với tay nải trống.',{pill:1}],
   ['Chuông báo lũ','Chuông báo lũ vang ngay lúc khách luận kiếm lên núi. Dân làng chạy đến xin mượn linh thuyền.','Hoãn hội cứu người','Võ đài bỏ trống hôm ấy. Năm sau, người được cứu đem gỗ lên, tự chọn những tấm chắc nhất để dựng lại sàn đấu.',{good:3},'Giữ thuyền, cử người','Đội cứu hộ đi vòng theo sống núi. Khi họ về, chiếu đã cuốn khỏi võ đài, còn bùn trên ống quần vẫn ướt.',{xp:26,coin:18}]
 ];
 const member=()=>wMode()?s.w.guild:s.order20;
 const school=()=>wMode()?Guild.summary().split(' • ')[0]:Orders.ownerName();
 const unit=()=>wMode()?'công trạng':'cống hiến';
 const points=()=>wMode()?member().merit:member().credit;
 const defaultState=()=>({page:0,mentor:-1,lessons:0,stock:12,spirit:55,build:[0,0,0],jobs:0,task:null,apprentice:-1,skill:0,trip:null,passed:false,
    council:0,due:s.age+4,round:0,cups:0,rest:0,policy:0,changed:0,report:''});
 function init(){
   const g=member();
   if(!g?.rank)return null;
   return g.hall29??=defaultState()
 }
 function valid(r){
   const g=r.campaign===2?r.w?.guild:r.order20,x=g?.hall29;
   if(r.battle?.contest29!==undefined&&(!x||r.battle.tag!=='exercise'||r.battle.contest29!==true))return false;
   if(x===undefined)return true;
   const person=i=>i===-1||sane(i,3);
   return !!x&&g.rank>0&&sane(x.page,tabs.length+2)&&Peers.valid(x.peers)&&(x.page!==7||!!x.peers)&&Valley.valid(x.valley)&&(x.page!==6||!!x.valley)&&person(x.mentor)&&sane(x.lessons,4)&&sane(x.stock,100000)&&sane(x.spirit,101)&&
     Array.isArray(x.build)&&x.build.length===3&&x.build.every(i=>sane(i,4))&&sane(x.jobs,2000)&&
     (x.task===null||x.task&&sane(x.task.job,jobs.length)&&sane(x.task.prep,4)&&(x.task.prep!==3||r.fate?.active?.step===4)&&sane(x.task.due,2100))&&
     person(x.apprentice)&&sane(x.skill,101)&&typeof x.passed==='boolean'&&(!x.passed||x.skill>=80)&&
     (x.trip===null||x.trip&&x.apprentice>=0&&sane(x.trip.job,3)&&sane(x.trip.due,2100))&&
     sane(x.council,2000)&&sane(x.due,2100)&&sane(x.round,3)&&sane(x.cups,1000)&&sane(x.rest,2100)&&sane(x.policy,3)&&sane(x.changed,2100)&&
     typeof x.report==='string'&&x.report.length<=450
 }
 function credit(n,job=false){
   const g=member();
   if(wMode()){Guild.credit(n);if(job)g.served++}
   else{g.credit+=n;if(n>0)g.total+=n;if(job)g.jobs++}
 }
 function adjust(x,n){x.spirit=Math.max(0,Math.min(100,x.spirit+n))}
 function report(x,text){
   x.report=text;
   s.log[0].body+=' • '+text
 }
 function annual(){
   const x=init();if(!x)return;
   Valley.annual(x,credit,unit);
   if(x.build[0]){const d=apply({hp:3*x.build[0]});if(d)s.log[0].body+=' • Dược viên · '+d}
   if(x.policy===1)x.stock+=3;
   if(x.policy===2)adjust(x,2);
   if(x.task&&s.age>x.task.due){
     x.task=null;adjust(x,-6);report(x,'Ủy thác hết hạn · Lòng người −6.')
   }
   if(x.trip&&s.age>=x.trip.due){
     const j=x.trip.job,die=Ritual.test(tripChance(x,j)),win=die.win;
     const roll=die.text+' ';
     x.trip=null;x.skill=Math.min(100,x.skill+(win?10:4));
     if(win){
       const loot=[{pill:1},{xp:44},{coin:realmPay(40)}][j],d=apply(loot);
       credit(7);x.stock+=8;adjust(x,4);
       report(x,roll+students[x.apprentice][0]+' trở về thành công · +7 '+unit()+' · Kho +8 · Lòng người +4'+(d?' · '+d:''))
     }else{
       adjust(x,-4);report(x,roll+students[x.apprentice][0]+' trở về tay trắng, đã học được cách rút lui · Học lực +4 · Lòng người −4.')
     }
   }
   if(x.due===s.age)s.log[0].body+=' • Tông môn gửi thư mời nghị sự.'
 }
 function notice(){
   const x=member()?.hall29;
   if(!x)return '';
   if(x.valley?.blocked)return 'Sơn hà · Trạm cần tiếp viện';
   if(x.task)return 'Ủy thác · Hạn '+x.task.due+' tuổi';
   if(x.due<=s.age)return 'Nội vụ · Chờ nghị sự';
   if(Peers.ready(x))return Peers.firstInvite(x)?'Đồng môn · Có thể mời đồng hành':'Đồng môn · Có người chờ ở đình';
   return x.report
 }
 function boost(x){
   const ally=Fate.ally();
   if(!ally)return 0;
   return jobs[x.task.job][2]===ally.discipline?23:12
 }
 function odds(x,j,k){
   const a=jobs[j][k+3][1],stat=Stats.values()[duties[a][3]];
   return Math.min(97, (k?32:52)+Math.min(20,Math.floor(stat/2))+(x.mentor===a?6+x.lessons*3:0)+
     Math.floor(x.spirit/10)+x.build[1]*4+Peers.bonus(x,0)+(x.task?.prep===1?14:x.task?.prep===2?20:x.task?.prep===3?boost(x):0)+(x.passed&&!x.trip?6:0))
 }
 const tripChance=(x,j)=>Math.min(96,36+Peers.bonus(x,1)+Math.floor(x.skill*.4)+Math.floor(x.spirit/6)+(x.apprentice===j?16:0));
 const board=x=>[0,1,2].map(j=>j+3*((Math.floor(s.age/2)+j+x.jobs)%2));
 const reward=k=>({coin:realmPay(k?48:28),xp:k?44:32});
 const fee=(x,j)=>18+16*x.build[j];
 function rival(x){
   const n=x.round,stage=s.level;
   const hp=Math.round((90+stage*70+n*(35+stage*9))*(1+x.cups*.08));
   const power=Math.round((10+stage*5+4*n)*(1+x.cups*.05)*(1-.05*x.build[2])*(1-Peers.bonus(x,2)/100));
   return {name:['Hạ Khê','Mạc Tử Lăng','Kiếm thủ Ôn Dương'][n],max:hp,hp,power,pattern:[1,3,4][n],tag:'exercise',contest29:true}
 }
 function settle(win){
   const x=init(),foe=s.battle.name;
   s.battle=null;s.hp=Math.max(1,s.hp);
   const champion=win&&x.round===2;
   if(win){
     s.won++;credit(champion?30:10,true);x.stock+=champion?22:6;adjust(x,5);
     if(champion){x.round=0;x.cups++;x.rest=s.age+4}else x.round++
   }
   Life.year(win?champion?'Đoạt khôi thủ':'Thắng '+foe:'Bại dưới tay '+foe,
    champion?'Tiếng xướng tên ngươi vừa dứt, các đệ tử ở cuối sân mới cùng kéo cờ phái lên. +30 '+unit()+' · Kho +22.':win?'Đối thủ thu kiếm, cúi chào rồi đợi ngươi đáp lễ mới bước xuống đài. +10 '+unit()+' · Kho +6.':'Đối thủ đưa tay đỡ ngươi, chờ ngươi đứng vững mới quay về chỗ cũ. Có thể đấu lại vòng này sau khi hồi phục.',
    win?champion?{xp:84,coin:realmPay(80),pill:2,hp:30}:{xp:42,hp:20}:{hp:35,xp:12})
 }
 // Build the same set of currently available actions for rendering and for dispatch.
 function section(x,actions){
   const g=member();
   function action(key,title,desc,fn,blocked=false){
     if(!blocked)actions.set(key,fn);
     return btn('hallDo:'+key,'<b>'+title+'</b><small>'+desc+'</small>','','threadChoice',blocked)
   }
   function quick(title,body){
     log(title,body);x.report=body;save();render();notify(title)
   }
   function year(title,body,e={}){
     Life.year(title,body,e);Desk.refresh(true)
   }
   const cards=html=>'<div class="threadChoices">'+html+'</div>';
   const heading=(name,copy)=>'<h3>'+name+'</h3><p>'+copy+'</p>';
   const row=(n,letter)=>'<span class="hallBadge">'+icon(letter)+' '+n+'</span>';
   if(x.page===5){
     const info=wMode()?'<div class="orderHead"><div><h3>'+Guild.page().title+'</h3><span>Uy tín nội môn '+g.standing[g.member]+' · '+g.served+' việc đã xong</span></div><div><b>'+points()+'</b> công trạng</div></div>':Orders.progress();
     const local=wMode()?Admission.book(g.member):Orders.schoolBook();
     const goods=[
       ['Linh đan ×1',Orders.pillFee,0,()=>apply({pill:1})],
       ['Vật tư ×12',12,0,()=>{s.haven.store[0]+=12;return 'Kho Phúc địa · Vật tư +12'},!Haven.active()&&'Mở Phúc địa ở bậc 3/7'],
       ['Linh tủy ×3',18,0,()=>{s.haven.store[3]+=3;return 'Kho Phúc địa · Linh tủy +3'},!Haven.active()&&'Mở Phúc địa ở bậc 3/7'],
       ['Dược liệu ×6',10,15,()=>{s.haven.store[2]+=6;return 'Kho Phúc địa · Dược liệu +6'},!Haven.active()&&'Mở Phúc địa ở bậc 3/7'],
       ['Linh đan ×3',25,40,()=>apply({pill:3})]
     ];
     for(const [id,cost,coin] of [[2,12,12],[4,0,65],[5,32,20]]){
       const item=Stock.reward(id);
       goods.push([item.name,cost,coin,item.add,item.lock,false,item.detail])
     }
     const longevity=Stock.reward(Stock.longevityId);
     goods.push([longevity.name,240,0,longevity.add,longevity.lock,false,longevity.detail,
       ()=>alive()&&!s.battle&&!s.victory18&&!s.outcome16&&!Road.compulsory()&&(!wMode()||g.view==='hall')&&!Stock.reward(Stock.longevityId).lock]);
     const offer=(key,[label,cost,coin,receive,locked,owned,detail,canReceive])=>{
       const price=[cost&&cost+' '+unit(),coin&&coin+' linh thạch'].filter(Boolean).join(' và ');
       const text=owned?'Đã có trong tàng thư':locked||price+(detail?' · '+detail:'');
       return action(key,label,text,ask=>ask('Đổi '+label+'?','Dùng '+price+'. Sau khi đổi còn '+(points()-cost)+' '+unit()+'.','Xác nhận đổi',()=>{
         const planKey=key-100,item=Gear.planItem(planKey);
         if(member()!==g||g.hall29!==x||!Desk.is('guild')||x.page!==5||points()<cost||s.coin<coin||canReceive&&!canReceive()||
           (key>=100?(Gear.isPet(item)?Gear.hasPet(item):s.pack.plans.includes(planKey)):key>=10&&Dao.owned().includes(key-10)))return;
         if(cost)credit(-cost);s.coin-=coin;
         quick('Đổi thưởng · '+label,receive()+' · Đã dùng '+price+'.')
       }),!!locked||!!owned||points()<cost||s.coin<coin)
     };
     const books=[offer(local+10,[Dao.names[local]+' · Bản môn',Orders.bookFee,0,()=>Dao.findBook(local),false,Dao.owned().includes(local),Dao.preview(local)])];
     const specialties=wMode()?[[1,7],[2,4],[0,1],[3,6]][g.member]:[[0,1],[1,2],[2,4],[3,6],[1,7],[0,6]][Orders.specialty()];
     const plans=[...Gear.plans(),...Gear.petIds.filter(id=>Gear.commonPet(id)&&!Gear.hasPet(id))].filter(id=>specialties.includes(Gear.plan(id).type)&&!s.pack.plans.includes(id)).map(id=>{
       const {name,grade,detail}=Gear.plan(id);
       return offer(100+id,[name,[6,12,22,36][Math.min(grade,3)],0,()=>Gear.learn(id),false,false,detail])
     });
     return info+'<div class="orderLine"><b>Kho phái '+x.stock+' · Lòng người '+x.spirit+'/100</b><span>'+x.jobs+' ủy thác · '+x.cups+' lần đoạt khôi</span></div>'+
      heading('Đổi thưởng','Đang có '+points()+' '+unit()+' và '+s.coin+' linh thạch. Đổi không tốn năm. '+(wMode()?'Hãy để dành công trạng để thăng chức.':'Tiêu cống hiến vẫn giữ nguyên công trạng.'))+
      cards(goods.map((v,i)=>offer(i,v)).join(''))+heading(specialties.includes(4)?'Bản vẽ và trứng linh thú':'Bản vẽ bản môn',school()+' chuyên về '+specialties.map(k=>Gear.groups[k].toLowerCase()).join(' và ')+'. Bản vẽ đã học vẫn dùng được khi rời phái.')+
      (plans.length?cards(plans.join('')):'<p>Đã nhận đủ vật phẩm của phái.</p>')+heading('Tàng thư các','Mỗi phái chỉ truyền một bí kíp cho đệ tử. Công pháp đã đổi vẫn thuộc về ngươi khi rời phái.')+cards(books.join(''))
   }
   if(x.page===1){
     if(!x.task)return heading('Bảng treo thưởng','Nhận một việc, chuẩn bị rồi chọn cách giải quyết. Nhận việc và chuẩn bị không mất năm. Hoàn thành được tính vào nhiệm vụ thăng chức.')+
       cards(board(x).map(j=>action(j,row(jobs[j][0],duties[jobs[j][2]][4]),jobs[j][1]+' Hạn 3 năm.',()=>{
         x.task={job:j,prep:0,due:s.age+3};quick('Đã nhận ủy thác',jobs[j][0]+' · Hạn '+x.task.due+' tuổi.')
       })).join(''));
     const t=x.task,j=t.job,job=jobs[j],ally=Fate.ally();
     const invite=ally?action(12,'Mời '+ally.name+' · +'+boost(x)+' điểm %','Đạo lữ · Thành công tăng 5 tin cậy, thất bại giảm 8',()=>{
       t.prep=3;quick('Đồng hành',ally.name+' sẽ cùng ngươi thực hiện ủy thác.')
     }):'';
     return heading(job[0]+' · Hạn '+t.due+' tuổi',job[1])+
      (t.prep?'<p class="threadNote">'+(t.prep===1?'Đã mua vật tư · +14':t.prep===2?'Đã mời đồng môn · +20':'Đạo lữ đi cùng · +'+boost(x))+' điểm phần trăm</p>':
      cards(action(10,'Mua vật tư','−15 linh thạch · +14 điểm %',()=>{s.coin-=15;t.prep=1;save();render()},s.coin<15)+
       action(11,'Mời đồng môn','−8 vật tư trong kho · +20 điểm %',()=>{x.stock-=8;t.prep=2;save();render()},x.stock<8)+invite))+
      heading('Chọn phương án · 1 năm','Thất bại vẫn nhận 2 '+unit()+', lòng người giảm 4. Nếu để quá hạn, lòng người giảm 6.')+
      cards([0,1].map(k=>{
       const [title,type,body]=job[k+3],chance=odds(x,j,k),n=k?22:14,m=k?18:12;
       const risk=Ritual.risk(k?100:50);
       return action(k,title+' · '+chance+'%',Ritual.hint(chance)+' · '+duties[type][0]+' · +'+n+' '+unit()+' · Kho +'+m+' · '+gains(reward(k))+risk.warning,()=>{
         const die=Ritual.test(chance),win=die.win;
         const together=t.prep===3&&ally?Fate.assist(win):'';
         x.task=null;x.report='';credit(win?n:2,win);adjust(x,win?6:-4);
         if(win){x.stock+=m;x.jobs++;if(wMode())s.w.region[s.land]+=3}
         year(title,die.text+' '+(win?body+' +'+n+' '+unit()+' · Kho +'+m+' · Lòng người +6.':'Đội rút về trước khi trời tối. +2 '+unit()+' · Lòng người −4.')+together,win?reward(k):{xp:12,hp:-risk.damage})
       })
      }).join(''))
   }
   if(x.page===2){
     const mentor=x.mentor<0?heading('Chọn sư phụ','Mỗi lần học giúp tăng 3 điểm phần trăm khi giải quyết ủy thác đúng sở trường. Chỉ theo một thầy trong thời gian ở phái.')+
      cards(duties.map(([type,name,way,,glyph,quote],i)=>action(i,row(name+' · '+type,glyph),way+' · “'+quote+'”',ask=>{
        ask('Bái '+name+' làm thầy?',way+'. Tăng 6 điểm phần trăm khi xử lý việc đúng sở trường. Muốn đổi thầy phải rời phái.','Bái sư',()=>{x.mentor=i;quick('Lễ bái sư',quote)})
      })).join('')):
      heading(duties[x.mentor][1]+' · '+duties[x.mentor][0]+' · '+x.lessons+'/3 bài',duties[x.mentor][5])+
      cards(action(3,x.lessons===3?'Đã xuất sư':'Học bài thứ '+(x.lessons+1),'1 năm · +6 '+unit()+' · +18 tu vi · +3 điểm % đúng nghề',()=>{
        x.lessons++;credit(6);year('Sư phụ truyền nghề',duties[x.mentor][5]+' Học xong bài thứ '+x.lessons+'.',{xp:36})
      },x.lessons===3));
     if(x.apprentice<0)return mentor+heading('Thu nhận đệ tử',g.rank<2?'Cần đạt Nội môn.':'Chọn một đệ tử để truyền nghề. Đi đúng sở trường tăng 16 điểm phần trăm khi phái đi làm việc.')+
      cards(students.map(([name,desc],i)=>action(i+4,name+' · '+duties[i][0],desc,ask=>{
        ask('Nhận '+name+' làm đệ tử?',desc+' Chỉ có thể nhận một người trong thời gian ở phái.','Nhận đệ tử',()=>{x.apprentice=i;x.skill=10;quick('Thu nhận '+name,'Đệ tử dâng trà và nhận thẻ bài.')})
      },g.rank<2)).join(''));
     const [name,desc]=students[x.apprentice];
     const training=x.apprentice===x.mentor?24:18;
     return mentor+heading(name+' · Học lực '+x.skill+'/100',desc)+(x.trip?'<p class="threadNote">Đang đi '+['hái thuốc','tìm sách','hộ tống'][x.trip.job]+' · Trở về năm '+x.trip.due+' tuổi.</p>':
      cards(action(7,'Trực tiếp truyền nghề','1 năm · Học lực +'+training+' · +5 '+unit(),()=>{
        x.skill=Math.min(100,x.skill+training);credit(5);year('Dạy '+name,'Học lực đạt '+x.skill+'/100.',{xp:26})
      },x.skill===100)+action(8,x.passed?'Đã truyền y bát':'Truyền y bát','Cần 80 học lực · 1 năm · +24 '+unit()+' · Thêm 6 điểm % khi đệ tử ở nhà',()=>{
        x.passed=true;credit(24);adjust(x,12);year('Truyền y bát',name+' nhận y bát rồi quay xuống hỏi đám đệ tử mới muốn học gì trước. Ngươi nhường ghế giảng cho trò. Lòng người +12.',{good:3})
      },x.passed||x.skill<80))+
      heading('Phái đi làm việc','Đệ tử tự trở về sau hai năm. Thành công nhận thêm 7 '+unit()+', 8 vật tư và 10 học lực. Thất bại tăng 4 học lực, lòng người giảm 4.')+
      cards(['Hái thuốc','Tìm sách','Hộ tống'].map((title,j)=>action(9+j,title+' · '+tripChance(x,j)+'% hiện tại',['+1 linh đan','+22 tu vi','+'+income(realmPay(40))+' linh thạch'][j]+' · Xét kết quả khi về',()=>{
        x.trip={job:j,due:s.age+2};quick('Giao việc cho '+name,title+' · Hẹn về năm '+x.trip.due+' tuổi.')
      })).join('')))
   }
   if(x.page===3){
     const p=petitions[x.council%petitions.length];
     const issue=x.due>s.age?'<p>Kỳ nghị sự tiếp theo khi ngươi '+x.due+' tuổi.</p>':heading(p[0],p[1])+cards([0,1].map(i=>action(10+i,p[2+3*i],'1 năm · '+(i?'Kho +16 · Lòng người −9':'Kho −10 · Lòng người +14')+' · '+gains(p[4+3*i]),()=>{
       x.council++;x.due=s.age+5;x.stock+=i?16:-10;adjust(x,i?-9:14);credit(8);
       if(wMode())s.w.region[s.land]+=i?1:6;
       year(p[2+3*i],p[3+3*i]+' +8 '+unit()+'.',p[4+3*i])
     },!i&&x.stock<10)).join(''));
     return issue+heading('Kiến thiết sơn môn','Vật tư đến từ ủy thác, đệ tử, nghị sự và luận kiếm. Lòng người càng cao, việc chung càng dễ thành.')+
      cards(halls.map((v,i)=>action(i,v+' · Cấp '+x.build[i]+'/3',benefits[i]+(x.build[i]===3?' · Đã hoàn thành':' · Kho −'+fee(x,i)+' · 1 năm'),()=>{
        x.stock-=fee(x,i);x.build[i]++;credit(9);year('Tu bổ '+v,'Hoàn thành cấp '+x.build[i]+' · +9 '+unit()+'.',{xp:20})
      },x.build[i]===3||x.stock<fee(x,i))).join('')+action(3,'Góp vật tư','−25 linh thạch · Kho +10',()=>{
        s.coin-=25;x.stock+=10;quick('Nhập kho','Kho +10 · −25 linh thạch.')
      },s.coin<25))+
      heading('Điều hành',g.rank<3?'Từ bậc ba có thể chọn chính sách cho phái.':x.changed===s.age?'Năm sau có thể đổi chính sách.':'Chính sách áp dụng mỗi năm.')+
      cards(['Tích trữ · Kho +3','An dân · Lòng người +2'].map((v,i)=>action(i+4,(x.policy===i+1?'✓ ':'')+v,'Mỗi năm',()=>{
        x.policy=i+1;x.changed=s.age;quick('Đổi chính sách',v)
      },g.rank<3||x.policy===i+1||x.changed===s.age)).join(''))
   }
   const b=rival(x),foe=Clash.preview(b.hp,b.power,b.tag);
   return heading('Đại hội luận kiếm · '+x.cups+' lần đoạt khôi','Đấu ba vòng, mỗi trận một năm. Thua có thể thử lại vòng hiện tại. Linh đan đã dùng vẫn bị trừ. Đấu đến khi phân thắng bại, không tử trận.')+
     '<div class="fateStages">'+['Sơ tuyển','Bán kết','Chung kết'].map((v,i)=>'<span class="'+(x.round>=i?'lit':'')+'">'+v+'</span>').join('')+'</div>'+
     cards(action(0,x.rest>s.age?'Kỳ sau · '+x.rest+' tuổi':'Giao đấu với '+b.name,foe.hp+' sinh lực · '+foe.power+' công lực · '+(x.round===2?'Thắng nhận 30 '+unit()+', 22 vật tư, 2 linh đan và '+income(realmPay(80))+' linh thạch':'Thắng nhận 10 '+unit()+' và 6 vật tư'),ask=>{
       ask('Lên đài gặp '+b.name+'?','Trận đấu kéo dài một năm. Thua vẫn còn sống và giữ vòng hiện tại.','Lên đài',()=>{
         fight(b.name,false);Object.assign(s.battle,b);Desk.refresh()
       })
     },s.age<x.rest))
 }
 const duty=()=>wMode()?Guild.duty():Orders.duty();
 function workPlan(count){
   const g=member(),x=g.hall29,q=s.dao.sys,book=wMode()?Admission.book(g.member):Orders.schoolBook();
   const target=points()<Orders.bookFee&&!Dao.owned().includes(book);
   let years=0,stop='';
   for(;years<=count;years++){
     const age=s.age+years;
     if(age>=Stats.life()-1)stop='sắp hết thọ nguyên';
     else if(Life.upcoming(age)&&(years||!s.chron.read))stop='có biến cố cốt truyện';
     else if(s.chron.oath===1&&age===s.chron.due)stop='đến hẹn với Lạc Ninh';
     else if(Haven.imminent(age))stop='sắp gặp kiếp nạn';
     else if(q.busy&&age>=q.due)stop='đến hạn nhiệm vụ Hệ thống';
     else if(age>=g.parcel?.due||age>=x.task?.due)stop='đến hạn giao việc';
     else if(target&&points()+years*duty().rate>=Orders.bookFee)stop='đủ điểm đổi '+Dao.names[book];
     if(stop||years===count)break
   }
   return {years,stop}
 }
 function workBatch(count,ask){
   const owner=s,g=member(),age=s.age,before=points(),coin=s.coin,xp=s.xp,job=duty();
   const {years,stop}=workPlan(count);
   const detail=years+' năm · '+age+' → '+(age+years)+' tuổi · '+unit()+' '+before+' → '+(before+years*job.rate)+'. '+
     (years?'Mỗi năm nhận '+gains(job.reward)+'. ':'')+(stop?'Dừng vì '+stop+'. ':'')+'Gặp biến cố sẽ dừng sớm.';
   ask(job.title+' · Tối đa '+count+' năm',detail,years?'Nhận việc · '+years+' năm':null,()=>{
     if(s!==owner||member()!==g||s.age!==age||!Desk.is('guild')||g.hall29.page)return;
     for(let i=0;i<years;i++){
       if(Road.compulsory()||s.victory18||!workPlan(1).years)break;
       job.run();
       if(!alive()||s.age!==age+i+1||Life.crossing()||Dao.justResolved())break
     }
     if(s.age===age)return;
     if(alive()){
       const delta=n=>(n>=0?'+':'')+n;
       log(job.title+' · '+(s.age-age)+' năm',delta(points()-before)+' '+unit()+' · Linh thạch '+delta(s.coin-coin)+' · Tu vi '+delta(s.xp-xp)+
         (s.age-age<years?'. Có biến cố, đã dừng sớm.':stop?'. Dừng vì '+stop+'.':''))
     }
     Desk.refresh(true)
   })
 }
 function panel(original){
   const x=init();
   if(!x||wMode()&&member().view!=='hall')return original();
   const nav=`<div class="threadTabs">${tabs.map((t,i)=>'<button data-do="hallPage:'+i+'" aria-pressed="'+(x.page===i)+'">'+t+(i===1&&x.task||i===3&&x.due<=s.age?' •':'')+'</button>').join('')}</div>`;
   const map=x.page===0||x.page===6?Valley.board(x,school):'';
   const peers=x.page===7?Peers.panel(x):x.page===0?Peers.entry(x):'';
   const support=x.page>=1&&x.page<=4&&x.peers?.ally>=0?'<div class="peerSupport">'+Peers.summary(x)+'</div>':'';
   const exchange=x.page===0?'<div class="batch34"><span>'+esc(duty().title)+' · +'+duty().rate+' '+unit()+'/năm</span>'+[1,3,5].map(n=>btn('hallWork:'+n,n+' năm')).join('')+'</div><div class="hallExchange">'+btn('hallPage:5','Đổi thưởng tại Thông tin','store')+'</div>':'';
   const note=x.report?'<div class="threadNote">'+Ritual.report(x.report,'Đệ tử xuất hành')+btn('hallRead','Đã đọc')+'</div>':'';
   return '<section class="hall29">'+nav+note+map+peers+support+(x.page===7?'':x.page===6?Valley.chapter(x,unit):x.page?'<article>'+section(x,new Map())+'</article>':exchange)+'</section>'+(x.page?'':original())
 }
 function go(id,key,tab,ask){
   if(!['hallPage','hallDo','hallRead','hallWork','peerOpen','peerView','peerInvite','peerAct','valleySite','valleyAct','valleyPost'].includes(id))return false;
   if(tab!=='guild'||!alive()||s.battle||s.victory18||s.outcome16||dlg.open||Road.compulsory()||wMode()&&member().view!=='hall')return true;
   const x=init();if(!x)return true;
   if(id.startsWith('peer')){
     Peers.go(x,id,key,ask,()=>member()?.hall29===x&&alive()&&Desk.is('guild')&&!s.battle&&!s.outcome16&&!s.victory18&&!Road.compulsory());
     return true
   }
   if(id.startsWith('valley')){Valley.go(x,id,key,ask,credit,unit);return true}
   if(id==='hallWork'&&!x.page&&[1,3,5].includes(key))workBatch(key,ask);
   if(id==='hallRead'){x.report='';save();render()}
   if(id==='hallPage'&&sane(key,tabs.length)){x.page=key;save();render()}
   if(id==='hallDo'&&x.page&&x.page<tabs.length){
     const actions=new Map();section(x,actions);
     actions.get(key)?.(ask)
   }
   return true
 }
 function ending(){
   const x=member()?.hall29;
   const legacy=Valley.legacy(x?.valley)+(x?.peers?Peers.journal(x):'');
   if(!x||!x.passed&&!x.cups&&!x.jobs&&!legacy)return '';
   return '<div class="chapterSeal">'+icon('hall')+'<div><b>'+school()+'</b><p>'+x.jobs+' ủy thác trọn vẹn · '+x.cups+' lần đoạt khôi.'+(x.passed?' '+students[x.apprentice][0]+' ngồi vào chỗ ngươi từng nhường, gọi người mới vào học. Sau mỗi buổi, trò lại kê thêm một ghế cho người đến muộn.':'')+'</p>'+legacy+'</div></div>'
 }
 function supply(){
   const x=init();
   if(!x||x.stock+16>=100000)return false;
   x.stock+=16;return true
 }
 return {panel,go,notice,annual,valid,settle,ending,supply}
})();

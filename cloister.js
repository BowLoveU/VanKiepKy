'use strict';
// The expansion lives on the current membership. Original promotion rules and faction IDs stay intact.
const Cloister=(()=>{
 const tabs=['Đại điện','Ủy thác','Sư đồ','Nội vụ','Luận kiếm','Đổi thưởng'];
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
 // Each approach has its own discipline, outcome and reputation, independent of difficulty.
 const jobs=[
  ['Sương độc dưới thung','Bên suối còn mấy giỏ thuốc úp vội. Trong sương có tiếng người ho, rồi có tiếng khác đáp lại từ phía giếng.',0,
    ['Cảnh báo dân làng về giếng độc',0,'Ngươi buộc vải đỏ lên gàu nước. Dân làng lần theo những dải vải ngươi để lại mà đưa cả đoàn hái thuốc về trạm.',2],
    ['Đẩy sương độc về xóm dưới',1,'Trận gió mở lối cho đoàn hái thuốc. Dưới chân đồi, từng nhà vội đóng cửa, tiếng ho vọng lên qua màn sương.',-2]],
  ['Trận đồ không cửa','Bảy đệ tử mắc kẹt trong tháp. Trên bản vẽ tìm được dưới chân tháp, lối ra đã bị cạo đến thủng giấy.',1,
    ['Truyền cách phá trận cho cả phái',1,'Ngươi dạy đệ tử soi bản vẽ trên mặt nước. Bảy người bước ra từ cánh cửa thứ tám. Trên vách tháp, lũ trẻ khắc lại đường về.',2],
    ['Ép thân nhân trả vàng mới phá khóa',2,'Đợi túi vàng đặt dưới chân, ngươi mới vung kiếm chém đứt khóa trận. Bảy người chạy ra, một bà mẹ vẫn quỳ đếm nợ.',-2]],
  ['Chuyến xe qua khe sói','Đàn yêu lang bám cỗ xe đã hai ngày. Mỗi lần bánh sa ổ đá, trong hòm hàng lại có tiếng con non kêu.',2,
    ['Giữ sói con làm con tin',2,'Ngươi kề kiếm bên cổ sói con cho đến khi xe qua khe. Đàn sói lùi dần, chỉ còn sói mẹ chạy theo tận cổng thành.',-2],
    ['Chữa thương rồi thả sói con',0,'Ngươi gỡ mảnh dằm khỏi chân sói non rồi đặt nó xuống. Sói mẹ đợi đoàn đánh xe theo kịp mới khuất vào lối tránh gió.',2]],
  ['Kho sách ngập nước','Lũ cuốn cửa kho xuống tận chân núi. Sách còn trên giá đã ngấm nước, mép giấy dính vào nhau như một tấm ván.',0,
    ['Tẩy tên người góp sách để nhận công',0,'Nước lá tách rời từng trang, cũng rửa sạch tên người hiến sách. Cụ đồ nhìn nét chữ của mình dưới tên ngươi, lặng lẽ gấp sách lại.',-2],
    ['Dẫn nước cứu cả kho sách của làng',1,'Ngươi mở thêm một nhánh trận dẫn nước sang sườn núi. Sách của sơn môn và cả tủ sách nhỏ trong lớp học dưới làng đều được hong khô.',2]],
  ['Bóng người trên vách','Bóng những người đang ngủ trong phòng lần lượt hiện lên vách núi. Có một cái bóng vẫn bước đi sau khi các bóng khác đã đứng yên.',1,
    ['Dùng người đang ngủ làm mồi',1,'Ngươi đặt gương trấn yểm ngay bên gối một đứa trẻ. Bóng chồn mắc trong gương. Đứa trẻ choàng dậy, gọi mẹ đến khản giọng.',-2],
    ['Đứng ra làm mồi thay dân làng',2,'Ngươi nằm xuống trước hiên, tay nắm chuôi kiếm. Chồn bạc vồ hụt, nhả viên ngọc rồi lẩn về rừng. Những cái bóng tan dần.',2]],
  ['Thuyền buôn mất tích','Thuyền chở thuốc mắc cạn ở doi cát. Người cầm lái bị thương vẫn dùng mái chèo gõ mạn để gọi người trên bờ.',2,
    ['Lội ra cứu người trước khi vớt hàng',2,'Ngươi chém đứt dây chằng hàng, cõng người cầm lái lên bờ. Khi thuyền về bến, ông đã ngồi đợi bên đống lửa.',2],
    ['Đòi nửa thuyền thuốc mới cứu người',0,'Người cầm lái điểm chỉ bằng ngón tay đẫm máu. Ngươi băng bó cho ông rồi đưa thuyền về. Nửa số thuốc được chuyển thẳng lên núi.',-2]]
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
   if(!Houses.valid(r)||!HallCouncil.valid(x,r))return false;
   if(r.spring41!==undefined&&(!Number.isSafeInteger(r.spring41)||r.spring41<1||r.spring41>=r.max))return false;
   if(r.battle?.contest29!==undefined&&(!x||r.battle.tag!=='exercise'||r.battle.contest29!==true))return false;
   if(x===undefined)return true;
   const person=i=>i===-1||sane(i,3);
   return !!x&&g.rank>0&&sane(x.page,tabs.length+2)&&Peers.valid(x.peers)&&(x.page!==7||!!x.peers)&&Valley.valid(x.valley)&&(x.page!==6||!!x.valley)&&person(x.mentor)&&sane(x.lessons,4)&&sane(x.stock,100000)&&sane(x.spirit,101)&&
     Array.isArray(x.build)&&x.build.length===3&&x.build.every(i=>sane(i,4))&&sane(x.jobs,2000)&&
     (x.task===null||x.task&&sane(x.task.job,jobs.length)&&sane(x.task.prep,4)&&(x.task.prep!==3||r.fate?.active?.step===4&&r.fate.active.fallen===undefined)&&sane(x.task.due,2100))&&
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
   Houses.annual();
   const x=init();if(!x)return;
   Valley.annual(x,credit,unit);
   if(x.build[0]){const d=apply({hp:3*HallCouncil.level(x,0)});if(d)s.log[0].body+=' • Dược viên · '+d}
   HallCouncil.annual(x,report);
   if(x.policy===1)HallCouncil.stock(x,3);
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
       credit(7);HallCouncil.stock(x,8);adjust(x,4);
       report(x,roll+students[x.apprentice][0]+' trở về thành công · +7 '+unit()+' · Kho +8 · Lòng người +4'+(d?' · '+d:'')+HallCouncil.learn(x,j))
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
     Math.floor(x.spirit/10)+HallCouncil.level(x,1)*4+Peers.bonus(x,0)+(x.task?.prep===1?14:x.task?.prep===2?20:x.task?.prep===3?boost(x):0)+(x.passed&&!x.trip?6:0))
 }
 const tripChance=(x,j)=>Math.min(96,36+Peers.bonus(x,1)+Math.floor(x.skill*.4)+Math.floor(x.spirit/6)+(x.apprentice===j?16:HallCouncil.tripBonus(x,j)));
 const board=x=>[0,1,2].map(j=>j+3*((Math.floor(s.age/2)+j+x.jobs+HallCouncil.scouted(x))%2));
 const reward=k=>({coin:realmPay(k?48:28),xp:k?44:32});
 const fee=(x,j)=>18+16*x.build[j];
 function rival(x,challenge=false){
   const n=x.round,stage=s.level;
   const hp=Math.round((90+stage*70+n*(35+stage*9))*(1+x.cups*.08));
   const power=Math.round((10+stage*5+4*n)*(1+x.cups*.05)*(1-.05*HallCouncil.level(x,2))*(1-Peers.bonus(x,2)/100));
   const foe={name:['Hạ Khê','Mạc Tử Lăng','Kiếm thủ Ôn Dương'][n],max:hp,hp,power,pattern:[1,3,4][n],tag:'exercise',contest29:true};
   if(challenge){foe.hallDuel=true;foe.max=foe.hp=Math.round(hp*1.25);foe.power=Math.round(power*1.2)}
   foe.max=foe.hp=Math.round(foe.hp*2.5);
   foe.power*=2;
   return foe
 }
 function settle(win){
   if(s.battle.houseFight)return HouseArena.settle(win);
   const x=init(),foe=s.battle.name,challenge=s.battle.hallDuel;
   s.battle=null;s.hp=Math.max(1,s.hp);
   const champion=win&&x.round===2;
   if(win){
     s.won++;credit(champion?30:10,true);HallCouncil.stock(x,champion?22:6);adjust(x,5);
     if(champion){x.round=0;x.cups++;x.rest=s.age+4}else x.round++
   }
   const extra=HallCouncil.duel(x,win,champion,challenge,credit,unit);
   Life.year(win?champion?'Đoạt khôi thủ':'Thắng '+foe:'Bại dưới tay '+foe,
    (champion?'Tiếng xướng tên ngươi vừa dứt, các đệ tử ở cuối sân mới cùng kéo cờ phái lên. +30 '+unit()+' · Kho +22.':win?'Đối thủ thu kiếm, cúi chào rồi đợi ngươi đáp lễ mới bước xuống đài. +10 '+unit()+' · Kho +6.':'Đối thủ đưa tay đỡ ngươi, chờ ngươi đứng vững mới quay về chỗ cũ. Có thể đấu lại vòng này sau khi hồi phục.')+extra,
    win?champion?{xp:84,coin:realmPay(80),pill:2,hp:30}:{xp:42,hp:20}:{hp:35,xp:12})
 }
 // Build the same set of currently available actions for rendering and for dispatch.
 function section(x,actions){
   const g=member();
   function action(key,title,desc,fn,blocked=false,style='threadChoice'){
     if(!blocked)actions.set(key,fn);
     return btn('hallDo:'+key,'<b>'+title+'</b><small>'+desc+'</small>','',style,blocked)
   }
   function quick(title,body){
     log(title,body);x.report=body;save();render();notify(title)
   }
   function year(title,body,e={},months=12){
     Life.year(title,body,e,months);Desk.refresh(true)
   }
   const cards=html=>'<div class="threadChoices">'+html+'</div>';
   const heading=(name,copy)=>'<h3>'+name+'</h3><p>'+copy+'</p>';
   const row=(n,letter)=>'<span class="hallBadge">'+icon(letter)+' '+n+'</span>';
   if(x.page===5){
     return GuildRewards.panel(g,points(),unit(),item=>actions.set(item.key,ask=>
       GuildRewards.request(item,ask,{member,points,unit,credit,quick})))
   }
   const tools=HallCouncil.tools(x,actions,quick,halls);
   if(x.page===1){
     if(!x.task){
       const terms='Hạn 3 năm · Nhận việc miễn phí, xử lý mất 1 năm. Thành công được tính một việc thăng chức.';
       return (Free.active()?'<p>'+terms+'</p>':heading('Bảng treo thưởng',terms))+
       cards(board(x).map(j=>action(100+j,(Free.active()?Lineage.portrait(j+Houses.mine().id):'')+row(jobs[j][0],duties[jobs[j][2]][4]),jobs[j].slice(3).map(a=>duties[a[1]][0]).join(' hoặc ')+' · +14 hoặc 22 '+unit(),()=>{
         x.task={job:j,prep:0,due:s.age+3};quick('Đã nhận ủy thác',jobs[j][0]+' · Hạn '+x.task.due+' tuổi.')
       },false,Free.active()?'houseTicket':'threadChoice')).join(''))+tools
     }
     const t=x.task,j=t.job,job=jobs[j],ally=Fate.ally();
     const invite=ally?action(12,'Mời '+ally.name+' · +'+boost(x)+' điểm %','Đạo lữ · Thành công tăng 5 tin cậy, thất bại giảm 8',()=>{
       t.prep=3;quick('Đồng hành',ally.name+' sẽ cùng ngươi thực hiện ủy thác.')
     }):'';
     return heading(job[0]+' · Hạn '+t.due+' tuổi',job[1])+
      (t.prep?'<p class="threadNote">'+(t.prep===1?'Đã mua vật tư · +14':t.prep===2?'Đã mời đồng môn · +20':'Đạo lữ đi cùng · +'+boost(x))+' điểm phần trăm</p>':
      '<div class="hallPrep">'+cards(action(10,'Mua vật tư','−15 linh thạch · +14 điểm %',()=>{s.coin-=15;t.prep=1;save();render()},s.coin<15)+
       action(11,'Mời đồng môn','Kho −8 · +20 điểm %',()=>{x.stock-=8;t.prep=2;save();render()},x.stock<8)+invite)+'</div>')+
      heading('Chọn phương án · 1 năm','Thanh danh đổi cả khi trượt. Trượt nhận 2 '+unit()+', lòng người −4. Quá hạn, lòng người −6.'+(t.ward?'':' Có thể lập trận hộ mệnh bên dưới.'))+
      cards([0,1].map(k=>{
       const [title,type,body,delta]=job[k+3],chance=odds(x,j,k),n=k?22:14;
       const supplies=(k?18:12)+(Free.active()&&x.mentor>=0?(x.innerHeir?6:3):0);
       const risk=t.ward?{damage:0,warning:' · Trượt không mất máu'}:Ritual.risk(k?100:50),fame=reputationText(delta);
       return action(k,title+' · '+chance+'%'+fame,Ritual.hint(chance)+' · '+duties[type][0]+' · +'+n+' '+unit()+' · Kho +'+supplies+' · '+gains(reward(k))+risk.warning,()=>{
         const die=Ritual.test(chance),win=die.win;
         const together=t.prep===3&&ally?Fate.assist(win):'';
         x.task=null;x.report='';changeReputation(delta);credit(win?n:2,win);adjust(x,win?6:-4);
         const before=x.stock;
         if(win){HallCouncil.stock(x,supplies);x.jobs++;if(wMode())s.w.region[s.land]+=3}
         year(title,die.text+' '+(win?body+' +'+n+' '+unit()+' · Kho +'+(x.stock-before)+' · Lòng người +6':'Đội rút về trước khi trời tối. +2 '+unit()+' · Lòng người −4')+fame+'.'+together+(win?HallCouncil.stamp(x,type)+RareArts.discover('sect'):''),win?reward(k):{xp:12,hp:-risk.damage})
       })
      }).join(''))+tools
   }
   if(x.page===2){
     const teacher=Free.active()?Lineage.roster().find(p=>p.k===x.teacher):null;
     const mentor=x.mentor<0?Free.active()?'':heading('Chọn sư phụ','Mỗi lần học tăng 3 điểm phần trăm cơ hội thành công với ủy thác đúng sở trường. Ở phái này, ngươi chỉ theo một thầy.')+
      cards(duties.map(([type,name,way,,glyph,quote],i)=>action(i,row(name+' · '+type,glyph),way+' · “'+quote+'”',ask=>{
        ask('Bái '+name+' làm thầy?',way+'. Tăng 6 điểm phần trăm khi xử lý việc đúng sở trường. Muốn đổi thầy phải rời phái.','Bái sư',()=>{x.mentor=i;quick('Lễ bái sư',quote)})
      })).join('')):
      heading((teacher?.name||duties[x.mentor][1])+' · '+duties[x.mentor][0]+' · '+x.lessons+'/3 bài',duties[x.mentor][5])+
      cards(action(3,x.lessons===3?'Đã xuất sư':'Học bài thứ '+(x.lessons+1),'6 tháng · +6 '+unit()+' · +18 tu vi · +3 điểm % đúng nghề',()=>{
        x.lessons++;credit(6);year('Sư phụ truyền nghề',duties[x.mentor][5]+' Học xong bài thứ '+x.lessons+'.',{xp:36},6)
      },x.lessons===3));
     if(Free.active()&&Houses.seat(g)<3&&x.apprentice<0)return mentor;
     if(g.rank<2&&x.apprentice<0)return mentor+heading('Thu nhận đệ tử','Đạt Nội môn để nhận một đệ tử. Mở Đại điện để xem điều kiện thăng chức.')+btn('hallPage:0','Xem Đại điện','next');
     if(x.apprentice<0)return mentor+heading('Thu nhận đệ tử','Chọn một đệ tử để truyền nghề. Đi đúng sở trường tăng 16 điểm phần trăm khi phái đi làm việc.')+
      cards(students.map(([name,desc],i)=>action(i+4,name+' · '+duties[i][0],desc,ask=>{
        ask('Nhận '+name+' làm đệ tử?',desc+' Chỉ có thể nhận một người trong thời gian ở phái.','Nhận đệ tử',()=>{x.apprentice=i;x.skill=10;quick('Thu nhận '+name,'Đệ tử dâng trà và nhận thẻ bài.')})
      })).join(''));
     const [name,desc]=students[x.apprentice];
     const training=x.apprentice===x.mentor?24:18,travel=HallCouncil.travel(x);
     return mentor+heading(name+' · Học lực '+x.skill+'/100',desc)+(x.trip?'<p class="threadNote">Đang đi '+['hái thuốc','tìm sách','hộ tống'][x.trip.job]+' · Trở về năm '+x.trip.due+' tuổi.</p>':
      cards(action(7,'Trực tiếp truyền nghề','6 tháng · Học lực +'+training+' · +5 '+unit(),()=>{
        x.skill=Math.min(100,x.skill+training);credit(5);year('Dạy '+name,'Học lực đạt '+x.skill+'/100.',{xp:26},6)
      },x.skill===100)+action(8,x.passed?'Đã truyền y bát':'Truyền y bát','Cần 80 học lực · 1 năm · +24 '+unit()+' · Thêm 6 điểm % khi đệ tử ở nhà',()=>{
        x.passed=true;credit(24);adjust(x,12);year('Truyền y bát',name+' nhận y bát rồi quay xuống hỏi đám đệ tử mới muốn học gì trước. Ngươi nhường ghế giảng cho trò. Lòng người +12.',{good:3})
      },x.passed||x.skill<80))+
      heading('Phái đi làm việc · '+travel+' năm','Thành công nhận thêm 7 '+unit()+', 8 vật tư và 10 học lực. Thất bại tăng 4 học lực, lòng người giảm 4.')+
      cards(['Hái thuốc','Tìm sách','Hộ tống'].map((title,j)=>action(9+j,title+' · '+tripChance(x,j)+'% hiện tại',['+1 linh đan','+22 tu vi','+'+income(realmPay(40))+' linh thạch'][j]+' · Xét kết quả khi về',()=>{
        x.trip={job:j,due:s.age+travel};quick('Giao việc cho '+name,title+' · Hẹn về năm '+x.trip.due+' tuổi.')
      })).join('')))+tools
   }
   if(x.page===3){
     const p=petitions[x.council%petitions.length];
     const issue=x.due>s.age?'<p>Kỳ nghị sự tiếp theo khi ngươi '+x.due+' tuổi.</p>':heading(p[0],p[1])+cards([0,1].map(i=>action(10+i,p[2+3*i],'1 năm · '+(i?'Kho +16 · Lòng người −9':'Kho −10 · Lòng người +14')+' · '+gains(p[4+3*i]),()=>{
       x.council++;x.due=s.age+5;HallCouncil.stock(x,i?16:-10);adjust(x,i?-9:14);credit(8);
       if(wMode())s.w.region[s.land]+=i?1:6;
       year(p[2+3*i],p[3+3*i]+' +8 '+unit()+'.',p[4+3*i])
     },!i&&x.stock<10)).join(''));
     return issue+heading('Kiến thiết sơn môn','Nhận vật tư từ ủy thác, đệ tử, nghị sự và luận kiếm.')+
      cards(halls.map((v,i)=>action(i,v+' · Cấp '+x.build[i]+'/3',benefits[i]+(x.build[i]===3?' · Đã hoàn thành':' · Kho −'+fee(x,i)+' · 1 năm'),()=>{
        x.stock-=fee(x,i);x.build[i]++;credit(9);year('Tu bổ '+v,'Hoàn thành cấp '+x.build[i]+' · +9 '+unit()+'.',{xp:20})
      },x.build[i]===3||x.stock<fee(x,i))).join('')+action(3,'Góp vật tư','−25 linh thạch · Kho +10',()=>{
        s.coin-=25;x.stock+=10;quick('Nhập kho','Kho +10 · −25 linh thạch.')
      },s.coin<25||x.stock>99989))+
      tools+heading('Điều hành',g.rank<3?'Từ bậc ba có thể chọn chính sách cho phái.':x.changed===s.age?'Năm sau có thể đổi chính sách.':'Chính sách áp dụng mỗi năm.')+
      (g.rank<3?'':cards(['Tích trữ · Kho +3','An dân · Lòng người +2'].map((v,i)=>action(i+4,(x.policy===i+1?'✓ ':'')+v,'Mỗi năm',()=>{
        x.policy=i+1;x.changed=s.age;quick('Đổi chính sách',v)
      },x.policy===i+1||x.changed===s.age)).join('')))
   }
   function match(challenge){
     const b=rival(x,challenge),foe=Clash.preview(b.hp,b.power,b.tag);
     const title=challenge?'Gửi chiến thư':'Giao đấu với '+b.name;
     const reward=challenge?'Khó hơn · Thắng nhận thêm 10 '+unit()+' và 8 vật tư':x.round===2?'Thắng nhận 30 '+unit()+', 22 vật tư, 2 linh đan và '+income(realmPay(80))+' linh thạch':'Thắng nhận 10 '+unit()+' và 6 vật tư';
     const stats=foe.hp+' sinh lực · '+foe.power+' công lực · '+reward;
     return action(challenge?1:0,x.rest>s.age?'Kỳ sau · '+x.rest+' tuổi':title,stats,ask=>{
       const age=s.age,round=x.round;
       ask((challenge?'Gửi chiến thư cho ':'Lên đài gặp ')+b.name+'?',stats+'. Trận đấu kéo dài một năm. Thua vẫn còn sống, giữ vòng hiện tại và mất chuỗi trống.','Lên đài',()=>{
         if(member()?.hall29!==x||x.page!==4||s.age!==age||x.round!==round||!Desk.is('guild')||s.battle||!alive()||Road.compulsory())return;
         fight(b.name,false);Object.assign(s.battle,b);Desk.refresh()
       })
     },s.age<x.rest)
   }
   return heading('Đại hội luận kiếm · '+x.cups+' lần đoạt khôi','Đấu ba vòng, mỗi trận một năm. Thua có thể đấu lại vòng đó. Ngươi không tử trận nhưng vẫn mất số linh đan đã dùng.')+
     '<div class="fateStages">'+['Sơ tuyển','Bán kết','Chung kết'].map((v,i)=>'<span class="'+(x.round>=i?'lit':'')+'">'+v+'</span>').join('')+'</div>'+
     cards(match(false)+(s.age>=x.rest?match(true):''))+tools
 }
 const duty=()=>wMode()?Guild.duty():Orders.duty();
 // The due birthday itself is playable. Reports and automatic harvests do not expire.
 function deadline(){
   const g=member(),mail=g?.parcel?.due,task=g?.hall29?.task?.due;
   if(mail===undefined&&task===undefined)return null;
   const age=Math.min(mail??Infinity,task??Infinity);
   const label=mail===task?'giao thư và giải quyết ủy thác':age===mail?'giao thư':'giải quyết ủy thác';
   return {age,label}
 }
 function workPlan(count,allowRisk=false){
   const g=member(),due=deadline(),contract=Dao.systemWindow(),book=wMode()?Admission.book(g.member):Orders.schoolBook();
   const target=points()<Orders.bookFee&&!Dao.owned().includes(book);
   let years=0,stop='';
   for(;years<=count;years++){
     const age=s.age+years;
     if(age>=Stats.life()-1)stop='sắp hết thọ nguyên';
     else if(Life.upcoming(age)&&(years||!s.chron.read))stop='có biến cố cốt truyện';
     else if(s.chron.oath===1&&age===s.chron.due)stop='đến hẹn với Lạc Ninh';
     else if(Haven.imminent(age))stop='sắp gặp kiếp nạn';
     else if(contract&&!allowRisk&&age>=contract.age)stop='cần dành '+contract.left+' lượt cho Hệ thống trước hạn '+contract.due+' tuổi'+(due&&age>=due.age?', đồng thời đến hạn '+due.label:'');
     else if(due&&age>=due.age)stop='đến hạn '+due.label;
     else if(target&&points()+years*duty().rate>=Orders.bookFee)stop='đủ điểm đổi '+Dao.names[book];
     if(stop||years===count)break
   }
   return {years,stop}
 }
 function workBatch(count,ask){
   const owner=s,g=member(),age=s.age,before=points(),coin=s.coin,xp=s.xp,job=duty();
   const contract=Dao.systemWindow();
   const risk=count===1&&contract&&age>=contract.age?contract.warning:'';
   const {years,stop}=workPlan(count,!!risk);
   const detail=years+' năm · '+age+' → '+(age+years)+' tuổi · '+unit()+' '+before+' → '+(before+years*job.rate)+'. '+
     (years?'Mỗi năm nhận '+gains(job.reward)+'. ':'')+(stop?'Dừng vì '+stop+'. ':'')+(risk&&years?risk:'Gặp biến cố sẽ dừng sớm.');
   ask(job.title+' · Tối đa '+count+' năm',detail,years?'Nhận việc · '+years+' năm':null,()=>{
     if(s!==owner||member()!==g||s.age!==age||!Desk.is('guild')||g.hall29.page)return;
     for(let i=0;i<years;i++){
       if(Road.compulsory()||s.victory18||!workPlan(1,!!risk).years)break;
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
   if(!x||wMode()&&member().view!=='hall')return (Free.active()?Houses.directory(Domains.here()):'')+original();
   const nav=`<div class="threadTabs">${(Free.active()?['Đại điện','Ủy thác','Thành viên','Nội vụ','Giải đấu','Đổi thưởng']:tabs).map((t,i)=>'<button data-do="hallPage:'+i+'" aria-pressed="'+(x.page===i)+'">'+t+'</button>').join('')}</div>`;
   const map=x.page===0||x.page===6?Valley.board(x,school):'';
   const peers=x.page===7?Peers.panel(x):x.page===0?Peers.entry(x):'';
   const support=x.page>=1&&x.page<=4&&x.peers?.ally>=0?'<div class="peerSupport">'+Peers.summary(x)+'</div>':'';
   const note=x.report?'<details class="hallNews"><summary>Tin tông môn</summary><div class="threadNote">'+Ritual.report(x.report,'Đệ tử xuất hành')+btn('hallRead','Đã đọc')+'</div></details>':'';
   const head='<section class="hall29">'+nav+(x.page>=1&&x.page<=4?HallCouncil.ledger(x,points(),unit()):'')+note+(x.page===1?'<p class="hallPath">'+Admission.status()+'</p>':'');
   if(!x.page){
     const job=duty(),available=points(),urgent=x.valley?.blocked;
     const work='<div class="batch34"><span><b>'+esc(job.title)+'</b> · +'+job.rate+' '+unit()+'/năm</span>'+[1,3,5].map(n=>btn('hallWork:'+n,n+' năm','',n===1&&!urgent?'hallPrimary':'')).join('')+'</div>';
     const purse='<div class="hallBalance"><b>'+available+' '+unit()+'</b>'+(wMode()?'':'<span>'+member().total+' công trạng</span>')+'</div>';
     return head+'<div class="hallHome">'+(Free.active()?Houses.hall():WarTable.panel()+map)+'<div class="hallActions">'+purse+HallCouncil.urgent(x,jobs)+work+peers+'</div></div>'+(Free.active()?'<details><summary>Sơn hà · Địa bàn môn phái</summary>'+map+'</details>':'')+'</section>'+original()
   }
   const extra=!Free.active()?'':x.page===2?Lineage.tree(x):x.page===3?Houses.notice():x.page===4?HouseArena.panel(x):'';
   const body=x.page===7?peers:x.page===6?map+Valley.chapter(x,unit):'<article'+(x.page===5?' class="rewardShop"':'')+'>'+extra+(Free.active()&&x.page===1?'<div class="houseBoard"><h3>Ủy thác thường</h3>'+section(x,new Map())+'</div>'+HouseArena.board(x):section(x,new Map()))+'</article>';
   return head+support+body+'</section>'
 }
 function go(id,key,tab,ask){
   if(Houses.go(id,key,tab,ask))return true;
   if(!['hallPage','hallDo','hallRead','hallWork','peerOpen','peerView','peerInvite','peerAct','valleySite','valleyAct','valleyPost','valleyListen'].includes(id))return false;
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
 return {panel,go,notice,annual,valid,settle,ending,supply,deadline}
})();

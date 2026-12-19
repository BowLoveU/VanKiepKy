'use strict';
const Stats=(()=>{
 const names=['Nhục thân','Thân pháp','Căn cơ','Ngộ tính','Khí vận','Thần thức'];
 
 const base=(d,omitOrigin=false)=>{
  const o=omitOrigin?null:origins[d.origin??0][5],t=i=>Number(d.talents?.includes(i)??false);
  const mind=d.mind??(4+2*t(43)+5*t(12)+3*(d.root===2)+2*meta.gift[1]+3*(o==='mind'));
  const atk=d.atk??(12+3*t(36)+6*t(6)+3*(d.root===0)+3*meta.gift[2]+4*(o==='atk')+5*Number(d.job===3&&!!d.campaign));
  return Birth.mods(d,omitOrigin).map((n,i)=>n+6+[1+Math.floor(Math.max(0,atk-12)/6),0,1,Math.max(0,mind-4),0,0][i])
 };
 const life=()=>s.chron?.limit||78;
 const values=()=>{
   const mods=Gear.mods();
   return base(s).map((x,i)=>x+mods[i]+Orders.boost(i)+(i===2?s.root27||0:0)+s.level+(s.chron?.study[i]||0)+(s.points27?.[i]||0))
 };
 const practice=()=>Math.floor(values()[3]*1.4)+7*s.level;
 const growth=()=>s.level>=6?0:[18,65,110,180,270,380][s.level]+Math.min(6,Math.floor(values()[5]/5));
 return {names,life,values,base,practice,growth}
})();
const Life=(()=>{
 const limit=2000; // Exclusive upper bound shared by the save's age fields.
 const lines=[
 ['Dưới hiên trăm tuổi','Một buổi sáng ngươi quên lên dây chiếc đồng hồ nước. Đến khi học trò đến, bếp vẫn ấm. Trên án chỉ còn một hàng chữ nhắn chúng cứ để khu vườn lớn theo ý nó.','Sống trọn thọ nguyên hoặc nghỉ lại từ năm 35 tuổi'],
 ['Lời hẹn đã tròn','Cả hai cùng tháo chiếc khánh trước cửa võ đường. Ai cũng từng muốn thắng, vậy mà điều còn lại sau ba mươi năm là một ngôi trường nơi đệ tử được tự chọn đường đi.','Thắng trận tái ngộ và chọn quy ẩn'],
 ['Người học trò tóc bạc','Năm ấy ngươi thua. Những năm sau, hai người ngồi cạnh nhau mỗi sáng để tìm sơ hở trong từng chiêu. Đến cuối đời vẫn còn một thế cả hai chưa giải được.','Thua trận tái ngộ và chọn quy ẩn'],
 ['Bến không người đợi','Lỡ một cuộc hẹn, ngươi lại kịp bao nhiêu chuyến đò. Khi về tới bến cũ, ngươi mở quán trà để người đến muộn cũng có một nơi trú chân.','Để lỡ lời hẹn ba mươi năm rồi quy ẩn'],
 ['Sau mùa nước lớn','Đèn của những người đã rời đảo mọc lên dọc sườn núi. Ngươi chép lại những tên đường đã chìm. Trẻ con nơi đây lớn lên thuộc cả hai bản đồ.','Sống qua đại triều rồi quy ẩn ở Biển Vong Triều'],
 ['Chuông tan trong gió','Ngôi làng phai khỏi bản đồ. Mỗi khi ai nấu nồi dâu đầu mùa, người già vẫn kể về một tiếng chuông. Ngươi đã giữ tên làng theo cách của chính mình.','Để cổng đồng khép lại rồi quy ẩn ở Làng Dâu']
 ];
 lines.push(['Địa chí mười sáu miền','Quyển địa chí hoàn thành. Nhiều năm sau, ở cả mười sáu miền, những người lên đường đều mang theo một trang sách ngươi viết. Bên lề, họ chừa lại một khoảng trống để tự ghi lấy cuộc đời mình.','Ghi đủ mười sáu miền trong Tu tiên tự do rồi quy ẩn hoặc sống trọn thọ nguyên']);
 const offset=ends.length;ends.push(...lines);
 const oaths=['Chưa mở thư','Đã nhận lời','Thắng cuộc','Bại trận','Lỡ hẹn','Hòa giải'];
 const calendar=[[16,18,21,24,25,27,28,31,34,37,39,40],[16,20,25,30,36,43,49,52],[18,25,34,48,62],[]];
 const miss=[
 ['Nước mang nửa tấm bản đồ về hạ lưu. Trong làng không ai biết tên khách qua đò.','Lễ nhập môn đã qua. Ngươi giữ thân phận tán tu.','Chợ tan. Dấu vết mảnh chuông chìm dưới những tấm ván sàn.','Ngọn đèn ở đầu ngõ cháy cạn. Một người khác giữ hộ lá thư.','Kỷ vật ở lại đáy rương. Mỗi lần dọn nhà nó lại theo ngươi tới một nơi xa hơn.','Hai bờ đều đóng cổng. Không ai biết bên kia đã nói gì.','Bản giao ước bị cuộn vào sổ cũ.','Con đò cuối cùng rời bến. Miên đã tự chọn đường đi.','Dưới mưa, những dòng chữ trên vách đã phai.','Kha gấp sổ. Cậu để trống dòng cuối cho người đời sau.','Cánh cổng đồng khép lại. Từ nay dân làng sống rải khắp đôi bờ.','Mực trên giao ước đã khô. Tiếng chuông chỉ còn trong lời kể.'],
 ['Phong thư ướt bị trả lại biển.','Người trông kho dời thóc giống đi trong đêm.','Kỷ vật lặng lẽ trôi qua eo biển.','Cảng lớn đóng cửa với những thuyền không giấy.','Đảo thứ năm tan khi mặt trời mọc.','Khách rời cảng trước khi đèn được thắp.','Tàu đưa thư khuất sau đá ngầm.','Đại triều tràn bờ. Người sống sót dời lên sườn núi. Những bến mới mở dưới tên cũ.'],
 ['Người bán giấy rời đi. Ngươi tự vẽ con đường đầu tiên của mình.','Kỷ vật đã hóa bụi, mùi hương thì còn nguyên.','Giấy rách ở góc tây nam. Đầm Mộng mất 8 phồn thịnh.','Kho lương đóng cửa. Vùng nghèo nhất mất 10 phồn thịnh.','Người bán giấy đi qua cổng. Không ai đánh thức ngươi dậy để đổi lấy mười hai năm.']
 ];
 function init(){
  if(!s)return;
  s.practiceChain??=0;s.race??=0;Stage27.init();capXP();
  if(!s.asc21){
    if(s.chron&&s.ending===null){s.chron.limit+=[0,6,51,121,239,414,666][s.level];if(wMode())s.w.limit=s.chron.limit}
    s.asc21=true
  }
  if(!s.chron){
   const cap=(s.w?.limit||78)+[0,12,67,157,307,532,852][s.level];
   s.chron={limit:cap,study:[0,0,0,0,0,0],oath:0,due:0,read:false,echo:'',crossed:!s.campaign&&s.age===40};
   if(wMode())s.w.limit=cap;
  }
  Gear.init();Dao.init();Stock.init();Orders.init();Road.mark();Spirit26.init();Haven.init()
 }
 function valid(r){
  if(r.practiceChain!==undefined&&!sane(r.practiceChain,5))return false;
  const c=r.chron;
  return (r.race===undefined||sane(r.race,4))&&(!c||sane(c.limit,limit)&&c.limit>=r.age&&c.limit>=78&&(!r.w||r.w.limit===c.limit)&&Array.isArray(c.study)&&c.study.length===6&&c.study.every(x=>sane(x,21))&&(c.drills===undefined||sane(c.drills,2000))&&sane(c.oath,6)&&sane(c.due,2100)&&typeof c.read==='boolean'&&typeof c.echo==='string'&&typeof c.crossed==='boolean');
 }
 const extension=n=>Math.min(n,Math.max(0,limit-1-Stats.life()));
 function extend(n){s.chron.limit+=n;if(wMode())s.w.limit=s.chron.limit}
 function upcoming(age=s.age){
  return calendar[s.campaign||0].includes(age)&&!(age===40&&!s.campaign&&!s.chron.crossed)
 }
 function pending(){return s.chron.oath===1&&s.age>=s.chron.due&&s.age<=s.chron.due+2}
 function crossing(){return Haven.imminent()||upcoming()||pending()&&s.age===s.chron.due}
 function advance(healingYear=false){
  const c=s.chron,then=s.age-1,mode=s.campaign||0;
  let details=[];
  if(!c.read&&upcoming(then)){
    let msg=miss[mode][calendar[mode].indexOf(then)];
    if(mode===2&&then===34)s.w.region[3]-=8;
    if(mode===2&&then===48)s.w.region[s.w.region.indexOf(Math.min(...s.w.region))]-=10;
    if(mode===1&&then===52){
      msg=seals()===4?'Bốn hải ấn giữ được bến cũ. Dân đảo lập hội thuyền và đặt tên ngươi cho hải đăng.':msg;
      apply(seals()===4?{good:4,coin:100}:{coin:-Math.min(s.coin,30)});
    }
    if(mode===0&&then===39||mode===0&&then===40||mode===1&&then===52)c.echo=msg;
    details.push(msg)
  }
  c.read=false;
  if(c.oath===1&&s.age>c.due+2){
    c.oath=4;details.push('Lạc Ninh rời đài sau ba mùa mưa. Trong lá thư cuối, người ấy chúc ngươi đi hết con đường mình đã chọn.');
  }
  if(details.length)s.log[0].body+=' • '+details.join(' ');
  Orders.annual();Cloister.annual();SonMon.annual();Fate.annual();Haven.annual();Dao.year(healingYear);if(s.age>=c.limit)finish(outcome());
 }
 function outcome(){
   if(Free.active()&&Free.count()===Free.sites.length)return offset+6;
   const c=s.chron;return offset+(({2:1,3:2,4:3})[c.oath]||(c.echo?(seaMode()?4:5):0))
 }
 function yearOf(t,d,e){(wMode()?wYear:seaMode()?voyageYear:year)(t,d,e)}
 function rematchEnd(win){
  const c=s.chron;c.oath=win?2:3;s.battle=null;s.hp=Math.max(1,s.hp);
  if(win)s.won++;
  yearOf(win?'Trên đài còn hai người':'Một chiêu sau ba mươi năm',win?'Lạc Ninh cúi đầu, rồi nở nụ cười. “Bây giờ ngươi đã có thể từ chối ta.” Ngươi đỡ người ấy đứng lên. Hai bên cùng xé bản hôn ước cũ.':'Lạc Ninh hạ tay khi ngươi khuỵu gối. “Học lại từ đầu cùng ta nhé?” Người ấy kéo thêm một chiếc ghế bên án thư. Trận tỷ thí dừng lại, ngươi vẫn sống.',win?{atk:8,good:3,xp:180,hp:65}:{mind:6,xp:110,hp:65})
 }
 function ribbon(tab){
   if(!alive()||Road.compulsory()||['event','duel','end'].includes(tab))return '';
   const open=upcoming(),due=pending()&&tab!=='roam'&&tab!=='oath';
   const warning=tab!=='haven'&&Haven.imminent();
   if(!open&&!due&&!warning&&s.roadTarget==null)return '';
   const link=(id,t)=>btn(id,t,'next','threadLink'+(id==='tab-oath'||id==='tab-event'?' event212':''));
   return '<div class="lifeNews">'+(warning?link('tab-haven',Haven.notice()+' · Dựng hộ trận'):'')+(open?link('tab-event',s.age+' tuổi · '+(s.age===52?'Đại triều':s.age===25?'Kỷ vật quê nhà':'Chuyện năm nay')):'')+(due?link('tab-oath','Lạc Ninh đang đợi'):'')+(s.roadTarget!=null&&tab!=='map'?link('tab-map','Đi tiếp tới '+Road.all()[s.roadTarget]):'')+(open?'<small>Tùy chọn · Qua năm, câu chuyện tự rẽ nhánh</small>':'')+'</div>'
 }
 function branches(row){
   const c=s.chron,wait=c.due-s.age,ready=pending(),canBreak=Notices.realmReady();
   const meet=c.oath===1;
   const meeting=Fate.notice()||Fate.otherNotice();
   return (meeting?row('tab-heart','Tình duyên · '+meeting,'Những người ngươi đã gặp','pair','Hồi đáp',false,'event212'):'')+
     row('tab-wander','Du ngoạn giang hồ',Wander.hint(),'compass','1 năm',false,'prominent')+
     row('tab-train','Tu hành',canBreak?'Đã đủ tu vi để đột phá':'Bế quan, dưỡng thương, rèn căn cốt','leaf',canBreak?'Đột phá':'Vào tu luyện',false,canBreak?'event212':'')+
     (c.oath?row('tab-oath','Hẹn ước', 'Lạc Ninh · Thư dưới gốc mai'+(meet?' · '+c.due+'–'+(c.due+2)+' tuổi':''),'book',meet?(ready?'Đã tới hẹn':('Còn '+wait+' năm')):oaths[c.oath],false,'promise24'+(ready?' event212':'')):'')
 }
 function oath(){
  const foe=Clash.preview(680,48,'promise30'); const c=s.chron,n=c.oath,btns=(a,b,cls='')=>btn('pledge:'+a,b,'leaf',cls);
  let story=[
   'Dưới gốc mai, Lạc Ninh đưa cho ngươi một tờ hôn thư gấp tư. “Chuyện này do hai nhà định từ lúc chúng ta còn chưa biết nói. Ta muốn tự chọn cuộc đời mình.”\n\nMột nửa chiếc khánh ngọc được đặt lên thư. “Nếu vẫn còn điều chưa phục, ba mươi năm sau, chúng ta gặp lại trên đài. Ngươi mang nửa còn lại tới, được chứ?”',
   'Từ ấy, cứ đến mùa mai, ngươi lại nghe tiếng nửa chiếc khánh chạm vào thành rương. Không ai biết người kia đã luyện đến đâu. Hai bên chỉ hẹn so tài, tuyệt đối không hại đến tính mạng.',
   'Hai nửa ngọc đã ghép thành chiếc khánh trước cổng học đường. Lạc Ninh nhận dạy buổi sáng, ngươi phụ trách những tiết học sau mưa. Lũ trẻ không biết ai thắng cuộc năm nào.',
   'Gáy sách đã sờn nơi ngươi và Lạc Ninh thường đánh dấu cùng một trang. Ngươi từng nghĩ thua trận là hết. Hóa ra chỉ từ sau hôm đó, hai người mới có thể trò chuyện thật lòng.',
   'Ngươi về muộn. Người quét sân trao lại nửa khánh và một nhánh mai khô. Trong lá thư, Lạc Ninh kể đã theo đoàn thuyền vượt biển. Lời hẹn này không còn buộc chân hai người.',
   'Lạc Ninh thở phào. Giữa buổi chợ xuân, hai người mang tiền sính lễ mua sách cho trẻ trong thôn. Năm sau lại gặp, cả hai cùng bật cười khi nhớ vẻ mặt căng thẳng của mình hôm ấy.'
  ][n];
  return `<div class="sectionHead"><h2>Thư dưới gốc mai</h2><small>${oaths[n]}</small></div><div class="copy">${Reading.html(story)}</div>
   ${n===0?'<p class="dedication">Nếu nhận lời, <strong class="instruction28">có thể tái đấu từ '+(s.age+30)+' đến hết năm '+(s.age+32)+' tuổi.</strong> Không đến cũng có đoạn kết riêng.</p>':n===1?'<p class="dedication"><strong class="instruction28">Đài mở từ '+c.due+' đến hết năm '+(c.due+2)+' tuổi</strong> · '+(pending()?'Lạc Ninh có '+foe.hp+' sinh lực, công lực '+foe.power+'.':'Còn '+(c.due-s.age)+' năm.')+'</p>':'<p class="dedication">Câu chuyện đã khép lại. Ngươi có thể tiếp tục tu hành.</p>'}
   <div class="row wrap">${!n?btns(0,'Nhận lời · 1 năm','primary')+btns(1,'Gác lại hôn ước · 1 năm'):pending()?btns(2,'Tái đấu · 1 năm','primary'):''}${n?btn('leaveBranch','Về Du ngoạn','back'):''}</div>`
 }
 
 function exercise(){
  const stage=s.chron.drills||0,hp=165+90*s.level+32*stage,power=12+5*s.level+stage*2;
  fight('Mộc nhân · Bậc '+(stage+1),false);
  Object.assign(s.battle,{tag:'exercise',pattern:stage%5,max:hp,hp,power});
  Desk.refresh()
 }
 function exercised(win){
  if(s.battle?.contest29)return Cloister.settle(win);
  const n=(s.chron.drills||0)+1;
  if(win){s.chron.drills=n;s.won++}
  s.battle=null;s.hp=Math.max(1,s.hp);
  yearOf('Diễn võ · Bậc '+n,win?'Mộc nhân thu tay, thả xuống một tấm thẻ gỗ. Trên thẻ là dấu mực của người đã vượt qua bậc này trước ngươi.':'Chuông vang trước khi đòn cuối chạm tới. Người giữ sân đặt một bát nước ấm vào tay ngươi. “Hãy thử đổi trang bị hoặc chiến thuật rồi quay lại.”',win?{xp:46,coin:22,hp:25}:{hp:42,xp:14})
 }
 function epilogue(){
  const c=s.chron,words=[null,'Lạc Ninh chờ bên gốc mai. Người mang tin tới chỉ đem theo nửa chiếc khánh.','Khánh ngọc đã liền. Lạc Ninh thay ngươi mở cửa lớp mỗi mùa xuân.','Sau trận tỷ thí, Lạc Ninh còn cùng ngươi chép lại những thế võ cũ.','Nơi đặt đài năm xưa, một gốc mai mọc xuyên qua kẽ đá.','Hai nhà đã thôi nhắc đến hôn ước. Sách ngươi tặng ngày ấy vẫn được truyền tay.'];
  const items=[words[c.oath],c.echo].filter(Boolean).map(Reading.html);
  return items.length?'<div class="lifeEnd">'+items.join('<br>')+'</div>':''
 }
 function settings(){
   modal='battleSettings';dlg.innerHTML='<div class="spread modalHead"><h2>Chiến đấu tự động</h2>'+ib('close','close','Đóng')+'</div>'+Auto.settings();if(!dlg.open)dlg.showModal()
 }
 function school(){
   const skills=['Gánh nước lên núi','Bước trên bè trúc','Ôn dưỡng kinh mạch','Giải nghĩa cổ văn','Đọc điềm sao','Giữ tâm trong mộng'];
   return '<div class="sectionHead"><h2>Rèn căn cốt</h2><small>Mỗi lần một năm</small></div><p class="copy">Mỗi môn có thể tự rèn thêm 20 điểm trong một kiếp. Trang bị và đột phá vẫn tiếp tục cộng chỉ số.</p><div class="decisionList">'+Stats.values().map((v,i)=>{
    const cost=service(s.chron.study[i]*11+5);
    const lock=s.chron.study[i]>=20?'Tối đa':cost>s.coin?'Thiếu tiền':'';
    return '<div class="statLesson"><span class="number">'+v+'</span><div><b>'+Glossary.stat(i)+' +1</b><small>'+skills[i]+' · '+cost+' linh thạch</small></div>'+btn('practice:'+i,lock||'Rèn','','decision',!!lock,'Rèn '+Stats.names[i])+'</div>'
   }).join('')+'</div><br>'+btn('tab-train','Về tu hành','back')
 }
 // Preview known deadlines and current rates without running a year or consuming RNG.
 const retreatFull=()=>s.xp>=Stage27.need();
 function retreatBlocked(){
   if(!retreatFull())return false;
   notify(s.level===6?'Đã đạt kỳ cuối.':'Đã đầy tu vi. Hãy đột phá trước khi bế quan.');
   return true
 }
 function confirmTraining(count,run,manual=null){
   if(count<5){run();return}
   const owner=s,start=s.age,c=s.chron,limit=Stage27.need()-s.xp,notes=[],rates=[];
   let gain=0,years=0,stop='';
   const hall=(s.w?.guild||s.order20)?.hall29,q=s.dao.sys;
   for(let k=0;k<count;k++){
     const rate=trainingRate(k);
     const raw=18+(s.w?(wBonus().xp||0)+7*art(4)+3*s.w.estate[2]:s.sea?5+art(4)*7:0);
     const xp=manual?xpGain(Math.round(raw*rate/100))+xpGain(annualPractice())+(k?0:s.insight27||0):retreatGain(true,k);
     if(manual)rates.push(rate+'%');
     gain=Math.min(limit,gain+xp);
     const age=start+(++years);
     if(age>=Stats.life()-1)stop='sắp hết thọ nguyên';
     else if(upcoming(age))stop='có biến cố cốt truyện';
     else if(c.oath===1&&age===c.due)stop='đến hẹn với Lạc Ninh';
     else if(Haven.active()&&(age-s.haven.born)%10===9)stop='còn một năm trước kiếp nạn';
     else if(q.busy&&age>=q.due)stop='đến hạn nhiệm vụ Hệ thống';
     else if(manual&&years>=manual.ready)stop='công pháp đủ kinh nghiệm';
     else if(limit>0&&gain===limit)stop='đầy tu vi';
     if(stop)break
   }
   const end=start+years;
   if(!c.read&&upcoming())notes.push('Bỏ lỡ biến cố năm '+start+' tuổi. '+miss[s.campaign||0][calendar[s.campaign||0].indexOf(start)]);
   if(c.oath===1&&end>c.due+2)notes.push('Lỡ hẹn tái đấu với Lạc Ninh.');
   if(s.order20?.parcel&&end>s.order20.parcel.due)notes.push('Thư tông môn quá hạn, mất tối đa 4 cống hiến.');
   if(hall?.task&&end>hall.task.due)notes.push('Ủy thác tông môn quá hạn, lòng người giảm 6.');
   if(s.w?.cargo&&years>=s.w.cargo.left)notes.push('Trễ chuyến hàng, mất tiền đặt cọc.');
   if(q.busy)notes.push('Nhiệm vụ Hệ thống đến hạn năm '+q.due+' tuổi, có thể bị phạt nếu chưa xong.');
   if(Haven.imminent())notes.push('Qua năm sẽ gặp kiếp nạn Phúc địa. Có thể dựng trận trước.');
   if(Fate.notice()||Fate.otherNotice())notes.push('Lời mời tình duyên vẫn chờ ngươi hồi đáp.');
   if(end>=Stats.life())notes.push('Hết thọ nguyên trong năm tới. Kiếp này sẽ kết thúc.');
   const description='Dự kiến +'+gain+' tu vi sau '+years+' năm ('+start+' → '+end+' tuổi).'+
    (stop?' Dừng khi '+stop+'.':'')+
    (manual?'\n\nHiệu suất tu vi chuyên tu từng năm: '+rates.join(' → ')+'. Bế quan và chuyên tu nối tiếp làm giảm phần tu vi từ chuyên tu 15 điểm phần trăm mỗi năm, tối thiểu 40%. Tu vi qua năm và kinh nghiệm công pháp giữ mức riêng. Làm việc khác một năm để về 100%.'+
     '\nMỗi bộ đang luyện nhận khoảng '+manual.perYear+' kinh nghiệm mỗi năm, đến khi đủ đột phá.':'')+
    '\n\n'+(notes.join('\n')||'Chưa có việc nào đã biết sẽ quá hạn.')+
    '\n\nƯớc tính theo chỉ số hiện tại. Biến cố hoặc nhiệm vụ có thể khiến ngươi xuất quan sớm.';
   askGame((manual?'Chuyên tu':'Bế quan')+' '+count+' năm?',description,'Bắt đầu',()=>{
     if(s===owner&&s.age===start&&alive()&&!s.battle&&!s.outcome16&&!Road.compulsory())run()
   })
 }
 function go(id,i){
   if(mode!=='play'||!s)return false;
   if(id==='battleSettings'){settings();return true}
   if(!alive()||s.battle||(Road.compulsory()&&id!=='passEncounter'))return false;
   const c=s.chron;
   
   if(id==='passEncounter'&&s.event!==null&&!s.campaign){s.event=null;yearOf('Rời bước','Ngươi đi tiếp, để lại một đoạn nhân duyên cho người đến sau.',{xp:8});Desk.go('tab-roam');return true}
   if(id==='pledge'){
    s.excursion=null;
    if(!c.oath&&s.wander?.scene24==='letter'&&(i===0||i===1)){
     Wander.spend();
     c.oath=i?5:1;c.due=i?0:s.age+30;
     yearOf(i?'Khánh ngọc trả người':'Lời hẹn sau ba mươi năm',i?'Ngươi bẻ đôi que tre xiên kẹo, đưa cho Lạc Ninh một nửa. Hai người tự tay gỡ từng nút chỉ đỏ trên hôn thư. Chiều ấy, lũ trẻ tan học đều mang về một quyển sách mới.':'Ngươi cất nửa chiếc khánh vào túi áo. Lạc Ninh gõ lên nửa còn lại một tiếng thật trong. “Để đến ngày ấy ta còn nhận ra nhau.” Hai người hẹn gặp lại lúc ngươi '+c.due+' tuổi.',i?{good:2,mind:2}:{xp:38,atk:2});
    }else if(pending()&&i===2){
     fight('Lạc Ninh',false);Object.assign(s.battle,{tag:'promise30',pattern:2,max:680,hp:680,power:48,qi:2*has(9)+has(70)});
    }else return true;
    Desk.refresh(!s.battle);return true;
   }
   if(id==='practice'&&sane(i,6)){
     const cost=service(c.study[i]*11+5);if(s.coin<cost||c.study[i]>=20)return true;
     c.study[i]++;yearOf('Rèn '+Stats.names[i],Stats.names[i]+' +1.',{coin:-cost,xp:14});Desk.refresh(true);return true
   }
   if(id==='retreat'&&[3,5,10].includes(i)){
    if(retreatBlocked())return true;
    confirmTraining(i,()=>{
     if(retreatBlocked())return;
     const old=s.age,points=s.xp;
     for(let j=0;j<i&&alive();j++){
       const start=s.age;
       if(wMode()){s.w.area='train';wWork('train').options[0].cmd()}
       else if(seaMode())voyageYear('Bế quan','Gió biển tắt dần.',{xp:study(),pill:Number(s.path===1)});
       else action(0);
       if(s.age===start||retreatFull()||Road.compulsory()||Dao.justResolved()||crossing()||s.age>=Stats.life()-1)break;
     }
     if(alive()&&s.age>old){
       const delta=s.xp-points;
       log('Xuất quan · '+(s.age-old)+' năm','Tu vi '+(delta>=0?'+':'')+delta+'. '+(retreatFull()?'Đã đầy tu vi.':crossing()?'Có tin mới, ngươi có thể xem hoặc tiếp tục tu luyện.':'Động phủ lại đón ánh sáng.'));
     }
     Desk.refresh(s.age>old)
    });return true
   }
   return false
 }
 
 function voice(tab){
   let v=tab==='oath'?['Lạc Ninh','Ngươi có nhớ tiếng khánh ngày đó không? Chúng ta khi ấy sợ mình chẳng thể tự quyết chuyện gì. Giờ thì ngay cả việc có về đây hay không cũng do ngươi chọn.']:tab==='study'?['Người giữ sân','Hôm qua ta thấy con chạy khắp bờ suối để đuổi theo bóng mình. Thử bước chậm lại xem. Khi mặt nước lặng, con sẽ nhìn thấy chỗ đặt chân.']:tab==='wander'?['Kẻ dẫn đường','Từng có người bỏ cả gia tài chỉ để tìm một vòng hào quang. Ta lại thấy nó hiện ra trên vai một khách lỡ đường. Chọn cách đi của mình, rồi xem trời đất đáp lời.']:null;
   return v?'<div class="speaker"><div><b>'+v[0]+'</b><p>“'+v[1]+'”</p></div></div>':''
 }
 return {exercise,exercised,epilogue,voice,init,valid,year:yearOf,advance,rematchEnd,settings,go,extend,extension,lines,upcoming,crossing,pending,branches,ribbon,school,oath,outcome,confirmTraining,retreatFull,retreatBlocked};
})();

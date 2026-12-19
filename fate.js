'use strict';
// Only Tu tiên tự do. Each life has a private sequence independent of combat, UI renders and reloads.
const Fate=(()=>{
 const travellers=[
  ['Liễu Yên','người hái thuốc',0,22,'Ta nhớ đường núi nhờ mùi cỏ. Về đến cửa nhà thì ngửi được mùi trà.'],
  ['Trần Sóc','khách vẽ đường',1,24,'Ta chừa một góc trắng trên mỗi bức địa đồ. Lỡ có ngày tìm được nơi muốn dừng chân thì sao?'],
  ['Tống Cầm','nhạc sư',2,26,'Có những khúc đàn chỉ nên gảy cho một người. Ngươi ngồi bên này, sẽ nghe thấy tiếng dây trầm.'],
  ['Hạ Phong','thợ làm diều',3,21,'Hồi bé ta cứ tưởng ai thả diều cao nhất sẽ gặp tiên. Giờ ta chỉ mong có người giữ giùm cuộn chỉ.'],
  ['Dương Kính','thợ đúc chuông',4,28,'Ta nghe được vết nứt trong một tiếng chuông. Với người sống, ta lại hay đoán sai.'],
  ['Lạc Vũ','khách giữ ải',5,25,'Ta đã giữ đèo suốt bảy mùa tuyết. Có một người ta vẫn chưa đưa được về.'],
  ['Sầm Giang','người đưa đò',6,27,'Đò không nhận bạc. Kể ta nghe một chuyện có thật về nơi ngươi vừa đi qua là đủ.'],
  ['Vân Chi','người chép mộng',7,23,'Ta từng thấy ngươi trong mơ. Nhưng trong giấc mơ đó, người quay lưng bỏ đi là ta.']
 ];
 // Each answer returns later, when the two decide what to make of their shared memory.
 const tales=[
  ['Hộp thuốc của mẹ','“Mẹ để lại một phương thuốc chưa thử xong. Ta sợ mình nhớ sai một vị.”',
   ['Đi tìm người từng bốc thuốc','Một ông lão nhận ra nét chữ. Trong hộp có cả tờ dặn dò mẹ viết cho con.','Mở quán thuốc bên đường','Hai người treo lá thư ấy bên quầy để nhắc mình hỏi kỹ trước khi bốc thuốc.'],
   ['Cùng ghi lại điều còn nghi ngại','Hai người vẽ một vòng son quanh chỗ trống, để dành cho người sau.','In sách gửi các y quán','Thư từ bốn phương gửi về. Vòng son đầu tiên nay đã kín chữ.']],
  ['Đường về bị xóa','“Trên bản đồ mới, con đường về quê ta thành một nét mực đen. Ai còn nhớ lối cũ?”',
   ['Lần theo cột mốc gãy','Hai người đào lên một tấm bia khắc tên những người từng mở đường.','Dựng đình bên lối cũ','Gặp mưa, khách lạ có thể ngồi dưới mái đình đọc hết tên người xưa.'],
   ['Hỏi chuyện khách qua đò','Mỗi người nhớ một khúc ngoặt. Ghép những câu chuyện lại thành một con đường.','Vẽ lối đi bằng lời hát','Những đứa trẻ chăn trâu vừa đi vừa hát. Không đứa nào lạc đường.']],
  ['Khúc nhạc khuyết','“Thầy ta mất trước khi viết câu kết. Nếu là ngươi, ngươi muốn nghe gì?”',
   ['Để tiếng mưa nối khúc','Hai người ngồi bên hiên đến khi giọt mưa cuối rơi. Trang giấy vẫn trắng.','Mở hội đàn đêm mưa','Từ đó mỗi buổi diễn đều có một câu kết khác nhau.'],
   ['Đáp lại bằng một câu sáo','Tiếng sáo chênh nửa nhịp. Người bên cạnh cười rồi cố tình chậm theo.','Chép thành bản song tấu','Bản nhạc đề hai cái tên, ở giữa có vẽ một nốt nhạc xiêu vẹo.']],
  ['Cánh diều mắc cạn','“Năm ấy có người buộc điều ước lên đuôi diều. Ta nhặt được nó sau trận lũ.”',
   ['Mang trả cho người viết','Người viết đã bạc đầu. Ước nguyện khi ấy là được nhìn thấy biển.','Đưa ông lão ra khơi','Ông cột một mẩu vỏ sò vào đuôi diều rồi trao lại cho hai người.'],
   ['Vá diều trước lễ xuân','Hai người chắp tre nứa thành đôi cánh mới. Lá thư vẫn còn nguyên nếp gấp.','Lập hội thả diều','Mỗi mùa xuân, hai người lại đưa những điều ước lên trời.']],
  ['Tiếng chuông giữa đèo','“Họ muốn nấu chiếc chuông nứt thành kiếm. Đó là tiếng chuông cuối cùng của quê ta.”',
   ['Rèn lại chỗ nứt','Ngươi giữ lò suốt ba đêm. Đến hôm thứ tư, tiếng ngân mới có thêm một âm trầm.','Treo chuông ở cửa ải','Từ nay người xa xứ nghe chuông sẽ biết mình đang ở đâu.'],
   ['Lấy khuôn giữ hoa văn','Dấu tay của người thợ cũ còn hằn trong đất sét.','Đúc đôi chuông nhỏ','Một chiếc treo bên án thư, một chiếc theo người đi xa.']],
  ['Vết chân trong tuyết','“Dấu chân này giống của sư huynh. Nhưng huynh ấy đã mất bảy năm trước.”',
   ['Đi theo đến cuối đèo','Trong căn lều chỉ có một đứa trẻ đi đôi giày quá khổ của cha.','Đưa đứa trẻ về làng','Người giữ đèo cất đôi giày đi. Đứa trẻ được chạy trên cỏ bằng chân trần.'],
   ['Châm đèn làm hiệu','Có người đáp lại từ phía rừng. Một đoàn người lạc đường ôm bức di thư.','Đọc thư dưới chân đèo','Trong thư chỉ có lời dặn phải về trước khi tắt nắng. Hai người cùng làm theo.']],
  ['Chuyến đò không khách','“Đêm nào cũng có tiếng gọi phía bên kia. Ta chèo sang thì chỉ gặp bóng mình.”',
   ['Cùng chèo qua bến','Tiếng gọi phát ra từ một ống trúc mắc trong hốc đá, bên trong cuộn kín thư.','Tìm người nhận thư','Đêm ấy bên kia sông có một ngọn đèn thức đến tận sáng.'],
   ['Ở lại nghe hết câu','Ngọn gió đưa nốt câu hát còn thiếu. Đó là bài ru của người mẹ đã khuất.','Hát đáp bên bờ','Nước trôi êm đến độ hai người nghe được cả tiếng cá trở mình.']],
  ['Hai trang giấy trắng','“Nếu biết ngày mình mất nhau, ngươi có muốn đọc trước không?”',
   ['Xin để ngày ấy trống','Người chép mộng gấp tờ giấy làm đôi. Một nửa nằm trong tay ngươi.','Viết điều ước hôm nay','Ghép hai nửa lại mới thấy cả hai đều viết cùng một chữ. Về.'],
   ['Đọc đến dòng cuối cùng','Trang cuối kể chuyện một người ngồi đợi bên hiên, vẫn còn hai chiếc chén.','Mang trà đến trước hiên','Người ấy bật cười. Giấc mơ kia chẳng hề nói ai sẽ tới trễ.']]
 ];
 const turns=[
  ['Một lá thư mời','“Có người mời ta đi xa dạy nghề. Ta muốn đi, nhưng cũng nhớ nhà.”','Cùng lên đường','Hai người chia nhau hành lý. Lớp học đầu tiên mở ở một sân phơi thóc.',{xp:52},'Ở nhà giữ lửa','Ngày trở về, bên cửa sổ có thêm một giá sách đầy thư.',{hp:35,coin:18}],
  ['Hai mái nhà','“Trận lụt vừa cuốn mất nhà của hàng xóm. Gian phòng trống của chúng ta…”','Nhường gian phòng','Trẻ con vẽ lên tường một bờ sông không bao giờ ngập.',{good:3},'Cùng dựng lại nhà','Gỗ còn thơm khi đôi vợ chồng già dọn về. Họ để lại một hũ mật ong.',{pill:1,hp:12}],
  ['Ngày không tu luyện','“Hôm nay mình cất kiếm đi được không? Ta muốn biết sau ngần ấy năm ngươi còn thích gì.”','Học nghề của người ấy','Đến chiều vẫn chưa làm xong món đầu tiên. Người ấy cười, xin giữ lấy.',{xp:40,good:1},'Tìm lại nơi gặp gỡ','Gốc cây đầu ngõ đã rất to. Vết chữ khắc ngày trước vẫn còn.',{hp:45}]
 ];
 const paths=['Cùng đọc sách','Chăm vườn','Mở quán'];
 const perks=[{xp:8},{hp:6},{coin:5}];
 const gifts=[
  ['Trang sách chép tay','Người ấy chép lại những đoạn ngươi từng gấp góc, rồi lặng lẽ đặt tập sách bên đèn.',{xp:18}],
  ['Đan từ vườn nhà','Mẻ dược thảo đầu mùa vừa đủ luyện một viên đan. Người ấy đặt lọ thuốc cạnh túi hành trang của ngươi.',{pill:1}],
  ['Túi lời của quán','Người ấy khâu một chiếc túi nhỏ, để riêng phần lời của buổi chợ đầu năm.',{coin:15}]
 ];
 const homeTrust=40,giftTrust=70,giftInterval=5;
 const openings=[
  ['Chén trà đắng','Cuối chợ, một người đang lựa từng chiếc lá khỏi giỏ thuốc ướt mưa. Ngươi cúi xuống nhặt giúp.','Hong lá dưới mái hiên','Chỉ ra vị thuốc bị lẫn','“Không phải lá độc. Đó là vị thuốc cuối cùng ta còn giữ của mẹ.” Người hái thuốc đậy giỏ lại.'],
  ['Lối rẽ trên giấy','Một lữ khách đang xoay ngược tấm bản đồ trước ngã ba. Trên giấy có đường mòn chưa ai từng thấy.','Cùng dò lại từng ngả','Vạch một lối tắt qua rừng','“Ngươi cũng chỉ nhìn thấy đường ngắn nhất.” Lữ khách cuộn giấy, rẽ sang con đường dài.'],
  ['Dây đàn đứt','Hội tan, người nhạc sư vẫn ngồi dưới gốc cây, giữ một sợi dây đàn vừa đứt.','Ngồi nghe nốt khúc dở dang','Đòi hòa đàn ngay tại chỗ','“Đây là khúc tiễn thầy ta.” Nhạc sư ôm đàn cúi chào, chẳng gảy thêm tiếng nào.'],
  ['Diều lạc','Một cánh diều vướng vào bao kiếm. Chủ nhân của nó chạy tới, trên má vẫn còn vệt hồ dán.','Gỡ từng nút chỉ','Dùng kiếm cắt dây gỡ diều','Một phong thư buộc ở đuôi diều rơi vào dòng nước xiết. Người kia đuổi theo, không ngoảnh lại.'],
  ['Tiếng đồng lạ','Mọi người đều bịt tai khi chiếc chuông thử ngân lên. Chỉ có người thợ rèn ghé sát để nghe.','Hỏi về âm vang thứ hai','Gõ vào chỗ rạn bằng cán kiếm','Vết rạn lan đến tận vành. Người thợ kéo tấm vải phủ lên chuông.'],
  ['Đốm lửa trên đèo','Từ bên đống lửa, một bóng người vẫy ngươi dừng trước quãng đường có tuyết lở.','Góp củi rồi cùng canh gác','Thử vượt qua trước khi tuyết đổ','“Ta đã mất đủ người trên đèo này rồi.” Người gác đèo thu lại ngọn đuốc.'],
  ['Chuyến đò chiều','Con thuyền cuối ngày đã nhổ neo, chợt quay mũi trở lại khi thấy ngươi.','Kể chuyện dọc đường','Bịa chuyện về kho báu','“Ta chỉ cần một câu thật lòng.” Người lái đò đưa ngươi sang bờ rồi lặng lẽ tháo dây.'],
  ['Mực chưa khô','Một tờ giấy bay vào tay ngươi. Trên giấy là giấc mơ đêm qua, đến cả chữ viết cũng giống hệt tay ngươi.','Trả lại tờ giấy','Đọc thành tiếng giữa đám đông','“Đó còn là giấc mơ của một người khác.” Người chép mộng xé đôi trang giấy.']
 ];
 const tokens=['túi trà','la bàn','dây đàn','diều giấy','chuông đồng','khăn len','mái chèo','bút mực'];
 const stages=['Gặp gỡ','Tâm sự','Lời hẹn','Định ước','Đạo lữ'];
 const state=()=>s.fate??={seed:(s.fairSeed??1979)>>>0,next:18,active:null,past:[]};
 function valid(r){
   const f=r.fate;if(f===undefined)return true;
   if(!f||r.campaign!==3||!sane(f.seed,4294967296)||(f.contactSeed!==undefined&&!sane(f.contactSeed,4294967296))||!sane(f.next,2100)||
      !Array.isArray(f.past)||f.past.length>8||new Set(f.past.map(p=>p?.id)).size!==f.past.length||!f.past.every(p=>p&&(p.gender===undefined||p.gender===match(r))&&sane(p.id,8)&&sane(p.age,r.age+1)&&sane(p.step,5)))return false;
   const validContact=a=>!!a&&(a.gender===undefined||a.gender===match(r))&&sane(a.id,8)&&sane(a.site,16)&&sane(a.year,r.age+1)&&
    sane(a.step,5)&&sane(a.trust,101)&&typeof a.ready==='boolean'&&sane(a.branch,3)&&(a.step<2||a.branch>0)&&
    sane(a.since,r.age+1)&&(a.step===4?a.since>=a.year:a.since===0)&&sane(a.path,3)&&sane(a.shared,2000)&&sane(a.last,r.age+1)&&sane(a.prep,2)&&
    typeof a.note==='string'&&a.note.length<700&&sane(a.frays,3);
   const contacts=f.contacts===undefined?[]:f.contacts;
   if(!Array.isArray(contacts)||contacts.length>8||!contacts.every(c=>c&&validContact(c.person)&&c.person.step<4&&sane(c.next,2100))||
      f.active!==null&&!validContact(f.active))return false;
   const ids=[...f.past.map(p=>p.id),...contacts.map(c=>c.person.id),...(f.active?[f.active.id]:[])];
   return new Set(ids).size===ids.length
 }
 function roll(n=100,key='seed'){
   const f=state();
   f[key]=(Math.imul(f[key]??((s.fairSeed??1979)^1597334677),1664525)+1013904223)>>>0;
   return Math.floor(f[key]/4294967296*n)
 }
 const names={
   'Nữ':['Liễu Yên','Trần Minh Châu','Tống Cầm','Hạ Vân Nhi','Dương Linh San','Lạc Tuyết','Sầm Nguyệt','Vân Chi'],
   'Nam':['Liễu Trường An','Trần Sóc','Tống Dật','Hạ Phong','Dương Kính','Lạc Vũ','Sầm Giang','Vân Mặc']
 };
 const match=(r=s)=>r.gender==='Nữ'?'Nam':'Nữ';
 // Keep names used in the journal for relationships that predate the new portraits.
 const name=a=>a.gender===match()?names[match()][a.id]:travellers[a.id][0];
 function portrait(a){
   const index=a.id+(match()==='Nam'?8:0);
   return `<span class="fatePortrait" role="img" aria-label="${name(a)} · ${match()}" style="background-position:${index%4*100/3}% ${Math.floor(index/4)*100/3}%"></span>`
 }
 const luck=()=>Math.min(20,Math.max(0,Math.floor(Stats.values()[4]/2)));
 const chance=a=>Math.min(90,(a?a.step===4?28:50:18)+luck());
 function meet(f,key){
   const known=new Set([...f.past.map(p=>p.id),...(f.contacts||[]).map(c=>c.person.id),f.active?.id]);
   const pool=travellers.map((_,i)=>i).filter(i=>!known.has(i));
   if(!pool.length||roll(100,key)>=chance(null))return null;
   const id=pool[roll(pool.length,key)];
   return {id,gender:match(),year:s.age,site:Road.here(),step:0,branch:0,trust:10,since:0,path:0,shared:0,prep:0,last:0,frays:0,note:'',ready:true}
 }
 function annual(){
   if(!Free.active()||s.age<18||s.age>=Stats.life())return;
   const f=state(),a=f.active;
   if(a?.step===4&&a.trust>=homeTrust){
     const delta=apply(perks[a.path]);
     if(delta)s.log[0].body+=' • '+name(a)+' · '+delta;
     const years=s.age-a.since;
     if(a.trust>=giftTrust&&years>0&&years%giftInterval===0){
       const [title,story,reward]=gifts[a.path],change=apply(reward);
       s.log[0].body+=' • '+name(a)+' · '+years+' năm đồng hành · '+title+'. '+story+(change?' '+change+'.':'')
     }
   }
   if(a?.step!==4)for(const contact of f.contacts||[]){
     if(!contact.person.ready&&s.age>=contact.next&&roll(100,'contactSeed')<chance(contact.person))contact.person.ready=true
   }
   if(!a){
     if(s.age>=f.next&&(f.active=meet(f)))s.log[0].body+=' • Tình duyên · '+notice()+'. Mở Tình duyên để hồi đáp.';
     return
   }
   if(!a.ready&&s.age>=f.next&&roll()<chance(a)){
     a.ready=true;
     s.log[0].body+=' • Tình duyên · '+notice()+'. Mở Tình duyên để hồi đáp.'
   }
   if(a.step===4)return;

   const person=meet(f,'contactSeed');
   if(person){
     (f.contacts??=[]).push({person,next:s.age});
     s.log[0].body+=' • Tình duyên · Tình cờ gặp '+name(person)+'. Mở Tình duyên để trò chuyện.'
   }
 }
 function notice(){
   const a=s.fate?.active;
   return a?.ready?(a.step===0?'Tình cờ gặp ':a.step===4?'Thư nhà từ ':'Gặp lại ')+name(a):''
 }
 function otherNotice(){
   const f=s.fate;
   if(f?.active?.step===4)return '';
   const ready=f?.contacts?.filter(c=>c.person.ready).length||0;
   return ready?ready+' người đang chờ hồi đáp':''
 }
 function finish(a,why){
   const f=state();f.past.unshift({id:a.id,gender:a.gender,age:s.age,step:a.step});
   f.active=null;f.next=s.age+2;
   if(s.order20?.hall29?.task?.prep===3)s.order20.hall29.task.prep=0;
   return why+' '+name(a)+' rời đi. Duyên này đã khép lại trong kiếp này.'
 }
 // A hard failure closes the story. A setback only costs trust and another wait.
 function scene(a){
   const id=a.id,t=tales[id],n=name(a),branch=t[a.branch+1];
   const question=turns[a.shared%turns.length];
   const first=openings[id];
   if(a.step===0)return [first[0]+' · '+Free.sites[a.site][0],first[1]+' “'+travellers[id][4]+'”',[
     [first[2],78,15,'Hai người mải trò chuyện đến khi trời tối. Trước lúc chia tay, '+n+' trao ngươi một kỷ vật · '+tokens[id]+'.'],
     [first[3],50,30,'“Thật bất ngờ.” Người ấy tặng ngươi một kỷ vật · '+tokens[id]+' và kể cả chuyện chưa từng kể ai.',true]]];
   if(a.step===1)return [t[0],t[1],t.slice(2).map(([title,line],i)=>[title,i===id%2?76:55,i===id%2?16:30,line,i!==id%2])];
   if(a.step===2)return ['Lời hẹn năm xưa',branch[1]+' Nay '+n+' viết thư rủ ngươi cùng hoàn tất việc còn dang dở.',[
     [branch[2],71,22,branch[3],false,{xp:32,good:1}],
     ['Tự quyết thay người ấy',39,32,'Ngươi đã đoán đúng tâm nguyện. “Lần sau hãy để ta cùng chọn nhé.”',true,{coin:50}]]];
   if(a.step===3)return ['Hai sợi tơ hồng','“Có lúc ta muốn đi hết mười sáu miền, có lúc chỉ muốn một mái nhà. Ngươi có muốn cùng ta đi tiếp?”',[
     ['Trao lại '+tokens[id]+' · Kết đạo lữ',65,18,'Hai người buộc tơ hồng vào kỷ vật ngày mưa, cùng thề giữ lời.',true],
     ['Xin thêm thời gian thấu hiểu',80,10,'“Được. Hãy để ta kể nốt chuyện mình.”',false]]];
   return [question[0],question[1],[[question[2],68,12,question[3],false,question[4]],[question[5],64,12,question[6],false,question[7]]]]
 }
 function odds(a,k){
   const option=scene(a)[2][k];
   return Math.min(97,option[1]+Math.floor(a.trust/6)+Math.floor(luck()/2)+(a.prep?9:0))
 }
 function replyRewards(e){
   const effect={...e};
   if(effect.xp>0)effect.xp+=2*(s.insight27||0);
   if(effect.good>0&&has(46))effect.xp=(effect.xp||0)+8;
   if(effect.good>0&&has(27))effect.hp=(effect.hp||0)+16;
   return Object.entries(effect).map(([key,amount])=>{
     if(key==='xp')amount=Math.min(xpGain(amount),Stage27.need()-s.xp);
     if(key==='hp')amount=Math.min(amount,s.max-s.hp);
     if(key==='coin')amount=income(amount);
     return labels[key]+' +'+amount
   }).join(' · ')
 }
 function decide(a,k){
   const [title,,gain,text,hard,e]=scene(a)[2][k],die=Ritual.test(odds(a,k),roll()),win=die.win;
   const trust=a.trust;
   let body=die.text+' ';
   a.ready=false;a.prep=0;state().next=s.age+(a.step===4?3:1);
   if(win){
     a.trust=Math.min(100,a.trust+gain);a.frays=0;
     if(a.step===1)a.branch=k+1;
     if(a.step===4)a.shared++;
     else if(a.step!==3||k===0){
       a.step++;
       if(a.step===4){a.since=s.age;state().next=s.age+3}
     }
     body+=text+' Tin cậy +'+(a.trust-trust)+' ('+trust+' → '+a.trust+').';
     if(e){const change=apply(e);if(change)body+=' • '+change}
   }else if(hard||a.frays===2){
     const losses=[openings[a.id][4],'“Ta chỉ mong ngươi chịu lắng nghe.” Bức thư cuối được gửi trả còn nguyên dấu sáp.','“Việc của hai người, sao ngươi có thể tự quyết một mình?”','Người ấy lặng lẽ tháo sợi tơ hồng. “Ta không thể cùng ngươi đi xa hơn nữa.”'];
     body+=finish(a,hard?losses[a.step]:'Ba lần thất hẹn đã làm nguội lòng người.')
   }else{
     a.frays++;a.trust=Math.max(0,a.trust-12);
     body+='“Hôm nay ta chưa muốn nói thêm.” Tin cậy giảm '+(trust-a.trust)+' ('+trust+' → '+a.trust+'). Hãy đợi một lần gặp khác.'
   }
   a.note=body;
   log(title,body);save();render();
   if(!state().active)notify('Duyên đã đoạn · Xem kết quả trong Tình duyên')
 }
 function go(id,i,tab,ask){
   if(!id.startsWith('fate'))return false;
   if(!Free.active()||tab!=='heart'||!alive()||s.battle||s.outcome16||s.victory18||dlg.open||Road.compulsory())return true;
   const f=state(),a=f.active;
   if(id==='fateMeet'){
     if(a?.step===4)return true;
     const index=f.contacts?.findIndex(c=>c.person.id===i)??-1;
     if(index<0)return true;
     const [{person,next}]=f.contacts.splice(index,1);
     if(a)f.contacts.push({person:a,next:f.next});
     f.active=person;f.next=next;save();render();
     return true
   }
   if(!a)return true;
   if(id==='fateReply'&&a.ready&&sane(i,2)){
     if(a.step===3&&s.sonMon?.partner){notify('Hãy giải ước ở Sơn môn trước khi kết duyên.');return true}
     const [label,,,,hard]=scene(a)[2][i];
     if(hard||a.frays===2)ask(label+'?',odds(a,i)+'% thành công. '+Ritual.hint(odds(a,i))+'. Nếu thất bại, ngươi sẽ không thể gặp lại '+name(a)+' trong kiếp này.','Gieo duyên',()=>{if(state().active===a&&a.ready)decide(a,i)});
     else decide(a,i)
   }else if(id==='fatePart'){
     ask('Dừng bước ở đây?','Duyên với '+name(a)+' sẽ khép lại vĩnh viễn trong kiếp này.','Từ biệt',()=>{
       if(state().active!==a)return;
       const body=finish(a,'Hai người chắp tay từ biệt.');log('Đường ai nấy đi',body);save();render()
     })
   }else if(id==='fateGift'&&a.ready&&a.step>0&&!a.prep&&s.coin>=24){
     s.coin-=24;a.prep=1;log('Gói một món quà','Gửi '+name(a)+' một món quà · −24 linh thạch.');save();render()
   }else if(id==='fatePath'&&a.step===4&&sane(i,3)&&a.last!==s.age&&i!==a.path){
     a.path=i;a.last=s.age;log(paths[i],'Ngươi cùng '+name(a)+' đổi nếp sống.');save();render()
   }
   return true
 }
 function letter(body,parted=false){
   const {cards,rest}=Ritual.unpack(body,'Tình duyên');
   const verse=parted?'Ta từng ngỡ sợi chỉ đỏ buộc được cả đời phiêu bạt. Qua một bến đò, mỗi người đã ở một bờ xa.':
     rest.includes('Tin cậy giảm')?'Chén trà nguội dưới hiên. Có lời để đến mùa hoa sau, có lẽ sẽ dễ nói hơn.':
     rest.includes('buộc tơ hồng')?'Từ nay, giữa muôn dặm đường xa, có một ngọn đèn chờ ta trở lại.':
     'Đường về vẫn ngần ấy dặm, sao hôm nay chỉ bằng một câu chuyện kể?';
   return cards+'<div class="verse32">'+verse+'</div><div>'+esc(rest)+'</div>'
 }
 function panel(){
   const f=state(),a=f.active,wait=Math.max(0,f.next-s.age);
   const head='<div class="threadHead"><h2>'+icon('pair')+' Tình duyên</h2><span>'+Road.at()+' · '+s.age+' tuổi · Khí vận '+Stats.values()[4]+'</span></div>';
   const past=f.past.map(p=>'<div class="fatePast">'+portrait(p)+'<div><b>'+name(p)+'</b> · '+stages[p.step]+'<small>Đoạn duyên năm '+p.age+' tuổi · Không thể gặp lại</small></div></div>').join('');
   const history=past?'<details class="threadPast"><summary>Những người đã đi qua · '+f.past.length+'</summary>'+past+'</details>':'';
   const contacts=a?.step!==4&&f.contacts?.length?'<article><h3>Những người đã gặp</h3><div class="threadChoices">'+f.contacts.map(({person})=>
     btn('fateMeet:'+person.id,'<b>'+name(person)+'</b><small>'+stages[person.step]+' · '+(person.ready?'Đang chờ hồi đáp':'Chờ ngày gặp lại')+'</small>','pair','threadChoice')).join('')+'</div></article>':'';
   const next=wait?'Từ năm '+f.next+' tuổi, ':'Qua năm mới, ';
   const rule='<p class="threadHint">Bế quan, du ngoạn, làm nhiệm vụ hay đi đường đều có thể dẫn đến một cuộc gặp khi qua năm. Khí vận cao giúp tăng cơ hội. Trước khi kết đạo lữ, ngươi có thể chọn người muốn tìm hiểu và trở lại những cuộc hẹn còn dang dở.</p>';
   if(!a){
     const last=f.past[0],entry=last&&s.log.find(l=>l.age===last.age&&l.body.includes(name(last))&&l.body.includes('rời đi'));
     const allMet=f.past.length+(f.contacts?.length||0)===travellers.length;
     const forecast=f.past.length===travellers.length?'Cả tám mối duyên đã khép lại. Hẹn gặp ở kiếp sau.':
       allMet?'Ngươi có thể hồi đáp những người đã gặp.':next+'cơ hội gặp người hữu duyên là '+chance(null)+'% mỗi năm.';
     return head+'<article class="fateEmpty"><div>'+icon('pair')+'<h2>'+(last?'Duyên cũ đã khép':'Duyên chưa tới')+'</h2>'+
       (last?letter(entry?.body||name(last)+' đã rời đi. Người ấy sẽ không trở lại trong kiếp này.',true):'')+
       '<b>'+forecast+'</b>'+(f.past.length===travellers.length?'':rule)+
       btn('tab-train','Tiếp tục tu hành','leaf','primary')+btn('tab-roam','Du ngoạn','compass')+'</div></article>'+contacts+history
   }
   const n=name(a),t=travellers[a.id],partner=a.step===4;
   const [title,line,opts]=scene(a);
   const info=`<div class="fateHero">${portrait(a)}<div><small>${stages[a.step]} · ${match()} · ${t[1]}</small><h2>${n}</h2>
    <span>${t[3]+s.age-a.year} tuổi · Gặp tại ${Free.sites[a.site][0]} năm ${a.year} tuổi</span></div>
    <div class="threadMeter"><span>Tin cậy · ${a.trust}/100</span><progress max="100" value="${a.trust}"></progress></div></div>
    <div class="fateStages">${stages.map((v,i)=>'<span class="'+(i<=a.step?'lit':'')+'">'+v+'</span>').join('')}</div>`;
   const replies=a.step===3&&s.sonMon?.partner?'<p>Đã có hẹn ước ở Sơn môn. Hãy giải ước trước khi kết duyên.</p>'+btn('tab-guild','Tông môn','hall'):a.ready?`<h3>${title}</h3><p class="fateStory33">${line}</p><div class="threadChoices">${opts.map(([choice,,trust,,hard,e],i)=>{
     const risk=hard||a.frays===2;
     return btn('fateReply:'+i,'<b>'+choice+'</b><strong>'+odds(a,i)+'%</strong><small>'+Ritual.hint(odds(a,i))+'</small><small>Thành công · Tin cậy +'+Math.min(trust,100-a.trust)+(e?' · '+replyRewards(e):'')+'</small><small class="'+(risk?'risk':'')+'">'+(risk?'Thất bại sẽ đoạn duyên':'Thất bại · Tin cậy −'+Math.min(12,a.trust)+' và chờ gặp lại')+'</small>','','threadChoice')
   }).join('')}</div>`:
     '<h3>'+(partner?'Thư nhà':'Chờ ngày gặp lại')+'</h3><p>'+next+'cơ hội '+(partner?'nhận thư':'gặp lại '+n)+' là '+chance(a)+'% mỗi năm.</p>'+btn('tab-train','Tiếp tục tu hành','leaf')+btn('tab-roam','Du ngoạn','compass');
   const prep=a.step>0&&a.ready?'<div class="threadTools">'+btn('fateGift',a.prep?'Đã gửi quà · +9 điểm %':'Gửi quà · 24 linh thạch','shard','',!!a.prep||s.coin<24)+'<small>Một lần mỗi lượt chọn · Cộng 9 điểm phần trăm, tối đa 97%.</small></div>':'';
   const years=s.age-a.since,nextGift=giftInterval-(years%giftInterval);
   const home=`<article class="fateHome"><h3>${partner?years+' năm đồng hành · '+a.shared+' chuyện đã cùng vượt qua':'Nếp sống sau khi kết đạo lữ'}</h3>
     <p>Từ ${homeTrust} tin cậy, nhận lợi ích hằng năm theo nếp sống và có thể mời đạo lữ giúp việc tại Tông môn → Ủy thác. Từ ${giftTrust} tin cậy, người ấy chuẩn bị quà vào mỗi dịp tròn ${giftInterval} năm kết duyên.</p>
     ${partner?'<p>'+ (s.age+nextGift<Stats.life()?'Mốc kỷ niệm tiếp theo vào năm '+(s.age+nextGift)+' tuổi. ':'')+(a.last===s.age?'Qua năm mới được đổi nếp sống tiếp.':'Có thể đổi nếp sống mỗi năm một lần.')+'</p>':'<p>Sau khi kết đạo lữ, hai người bắt đầu với nếp Cùng đọc sách. Mỗi kiếp chỉ có thể đồng hành với một đạo lữ tại một thời điểm.</p>'}
     <div class="fateHomePaths">${paths.map((v,i)=>{
       const detail='<b>'+v+'</b><small>Mỗi năm · '+gains(perks[i])+'</small><small>'+gifts[i][0]+' · '+gains(gifts[i][2])+'</small>';
       return partner?'<button data-do="fatePath:'+i+'" aria-pressed="'+(a.path===i)+'" '+(a.last===s.age?'disabled':'')+'>'+detail+'</button>':'<div>'+detail+'</div>'
     }).join('')}</div></article>`;
   return head+info+'<div class="threadBody"><article>'+(a.note?'<div class="threadNote">'+letter(a.note)+'</div>':'')+replies+prep+
    '<small>Đã thất bại liên tiếp '+a.frays+'/3 lần. Lần thứ ba sẽ đoạn duyên.</small></article>'+home+'</div>'+
    '<div class="threadTools">'+btn('fatePart',partner?'Chia tay đạo lữ':'Từ biệt','back')+'<small>Khép lại tuyến truyện của '+n+'</small></div>'+contacts+history
 }
 function ally(){
   const a=s.fate?.active;
   if(a?.step!==4||a.trust<homeTrust)return null;
   return {name:name(a),discipline:[0,1,1,1,2,2,2,0][a.id]}
 }
 function assist(win){
   const a=s.fate.active,prev=a.trust;
   a.trust=Math.min(100,a.trust+(win?5:-8));
   return ' '+name(a)+' cùng làm nhiệm vụ · Tin cậy '+(win?'+':'')+(a.trust-prev)+'.'
 }
 function ending(){
   const a=s.fate?.active;
   if(!a||a.step!==4)return '';
   return '<div class="chapterSeal">'+icon('pair')+'<div><b>'+name(a)+' · '+(s.age-a.since)+' năm kết duyên</b><p>'+tales[a.id][a.branch+1][3]+' Chiếc '+tokens[a.id]+' ngày đầu gặp mặt vẫn còn được gìn giữ.</p></div></div>'
 }
 return {annual,valid,panel,go,ending,notice,otherNotice,ally,assist}
})();

'use strict';
const Lanterns=(()=>{
 const names=['Cá chép ngậm trăng','Chuông đất, chuông đồng','Ba hồi gọi đò','Bếp cháo đêm rằm','Thư gửi tuổi mai sau','Ai cầm đèn đỏ','Đua thuyền ngược gió','Múa bóng qua màn','Đèn ghép của hai bờ','Một lời qua sông'];
 const old=()=>Journeys.previous()?.blessing;
 const count=q=>names.slice(0,8).filter((_,i)=>q.lit&(1<<i)).length;
 function valid(m){
   if(m.book.some(b=>b.blessing!==undefined&&![1,2].includes(b.blessing)))return false;
   const q=m.run?.lantern;
   if(q===undefined)return true;
   if(!q||typeof q!=='object'||Array.isArray(q))return false;
   const limits={lit:1024,cast:2,moon:2,bell:3,soup:7,letter:4,due:2004,clues:4,stage:4,force:5,lead:8,lamp:3,blessing:3,received:2};
   return Object.entries(limits).every(([k,n])=>q[k]===undefined||sane(q[k],n))&&
    (q.notes===undefined||typeof q.notes==='string'&&/^[012]{0,3}$/.test(q.notes))&&(!q.letter||q.due>0)
 }
 const status=()=>count(s.lantern||{})+'/8 gian · '+(s.lantern?.blessing?'Đã gửi lời chúc':s.lantern?.lamp?'Chọn lời chúc':'Thắp 5 đèn để ghép');
 function work(q){
   const jobs=[];
   function stall(text,status='Chưa thắp'){
     const i=jobs.length,done=!!(q.lit&(1<<i)),choices=[];
     jobs.push({title:names[i],text:done?'Đèn đã thắp. Bóng đèn còn in trên sông đến cuối kiếp.':text,status:done?'Đã thắp':status,choices});
     return (label,story,effect={},next={},opts={})=>{
       if(!done)choices.push({label,story,effect,next:opts.step?next:{...next,lit:(q.lit||0)|(1<<i)},...opts})
     }
   }
   const step={step:true,instant:true};
   const fish=stall(q.cast?'Cá chép ngậm một mảnh trăng. Người bán cá đã bày sẵn cân.':'Giữa dòng nước, một vệt bạc đang lượn quanh bóng trăng.');
   if(!q.cast)fish('Buông câu bên mạn thuyền','',{},{cast:1},step);
   else{
     fish('Bán cá','Đồng tiền còn tanh mùi rong.',{coin:realmPay(48)});
     fish('Thả cá, nhặt mảnh trăng','Cá quẫy đuôi. Một nét bạc còn in trên mặt giấy.',{xp:24},{moon:1},{rep:2})
   }
   const bell=stall('Người coi đò cần một chiếc chuông mới. Chuông đất trầm như nước ròng, chuông đồng ngân cao như cánh hạc.');
   bell('Nặn chuông đất','Tiếng trầm vọng qua bãi lau.',{xp:24},{bell:1});
   bell('Đúc chuông đồng','Tiếng cao vượt cả hai bờ.',{coin:-15,xp:54},{bell:2});
   const tones=['Trầm','Vừa','Cao'],answer=q.bell===2?'201':'021',notes=q.notes||'';
   const ring=stall(!q.bell?'Hãy làm chuông ở gian bên trước.':'Gõ tiếng chuông ngươi làm trước, tiếng vừa sau cùng. Mỗi tiếng chỉ gõ một lần. Đã gõ '+(notes?Array.from(notes,n=>tones[n]).join(' · '):'0/3')+(notes.length===3&&notes!==answer?'. Nhịp chưa đúng, đò vẫn nằm im.':'.'),q.bell?'Đã gõ '+notes.length+'/3':'Cần một quả chuông');
   if(q.bell){
     if(notes===answer)ring('Gọi đò sang','Ông lái đò cười, kéo cả chiếc cầu ván về phía ngươi.',{coin:realmPay(40),xp:16});
     else if(notes.length<3)tones.forEach((t,i)=>ring('Gõ tiếng '+t.toLowerCase(),'',{},{notes:notes+i},step));
     if(notes)ring('Gõ lại từ đầu','',{},{notes:''},step)
   }
   const need=2+s.origin%3,share=q.soup??3,exact=need===share;
   const pot=stall('Bờ đông có '+need+' khách, bờ tây có '+(6-need)+'. Nồi cháo vừa đủ sáu bát. Đang chia '+share+' bát cho đông và '+(6-share)+' bát cho tây.');
   for(const dir of [1,-1])if(sane(share+dir,7))pot('Chuyển một bát sang '+(dir>0?'đông':'tây'),'',{},{soup:share+dir},step);
   pot('Múc cháo cho hai bờ',exact?'Không ai phải nhường bát của mình.':'Người đến trước bẻ đôi chiếc bánh chia cho người đến sau.',{xp:20},{},{rep:exact?3:1});
   const mail=stall(!q.letter?'Gửi một câu cho chính mình. Đợi càng lâu, người giữ thư càng có thời gian tìm thêm lời đáp.':s.age>=q.due?'Nét mực đã phai. Dòng chữ cuối vẫn còn rõ.':'Thư chưa đến. Ngươi có thể rời hội và quay lại năm '+q.due+' tuổi.',q.letter?'Mở từ '+q.due+' tuổi':'Chọn năm nhận');
   if(!q.letter)for(const n of [1,3])mail('Hẹn sau '+n+' năm','Người giữ thư đóng ấn lên bì thư.',{},{letter:n,due:s.age+n},{step:true,instant:true,lock:s.age+n>=Stats.life()?'Không đủ thọ nguyên':''});
   else if(s.age>=q.due)mail('Đọc thư','“Lúc viết lá thư này, ta đã ước được sống tới hôm nay.”',{pill:q.letter},{},{instant:true});
   const clues=q.clues||0,culprit=s.root%2;
   const mystery=stall('Hai người qua cầu, một chiếc đèn đỏ biến mất.'+(clues&1?' Sáp đỏ vương trên quai giỏ.':'')+(clues&2?' Người gác cầu thấy '+(culprit?'cô bán trà':'ông bán cá')+' xách giỏ, người kia tay không.':''),((clues&1)+(clues>>1))+'/2 dấu vết');
   if(!(clues&1))mystery('Xem dấu sáp','',{},{clues:clues|1},step);
   if(!(clues&2))mystery('Hỏi người gác cầu','',{},{clues:clues|2},step);
   if(clues===3)['Ông bán cá','Cô bán trà'].forEach((who,i)=>mystery('Hỏi '+who.toLowerCase(),i===culprit?'Đèn được nhặt dưới chân cầu. Người giữ hộ vui vẻ trao trả.':'Ngươi tìm nhầm người. Chủ giỏ phải chạy tới đính chính.',{coin:realmPay(i===culprit?42:12)},{},{rep:i===culprit?2:-1}));
   mystery('Để lời nhắn xin trả đèn','Trước khi trời sáng, chiếc đèn đã về cạnh cửa.',{xp:26});
   const leg=q.stage||0,power=q.force??2,score=q.lead||0,wind=leg===1;
   const race=stall('Khúc '+(leg+1)+'/3 · '+(wind?'Ngược gió':'Thuận gió')+'. Còn '+power+' sức, tiến '+score+' sải. Đủ 5 sải thì về nhất. Mỗi lần bứt tốc tốn 2 sức.',leg+'/3 khúc sông');
   for(const fast of [false,true]){
     const reach=score+(fast?(wind?3:2):(wind?0:1)),last=leg===2;
     race((fast?'Bứt tốc':'Dưỡng sức')+' · +'+(reach-score)+' sải',reach>=5?'Cả bến reo vang khi thuyền ngươi cán đích đầu tiên.':'Thuyền về bến giữa tiếng trống mừng.',last?{coin:realmPay(reach>=5?64:28)}:{},{stage:leg+1,force:fast?power-2:Math.min(4,power+1),lead:reach},{step:!last,instant:!last,lock:fast&&power<2?'Thiếu sức':''})
   }
   const stances=['Hạc','Xà','Hổ'],opponent=s.age%3;
   const dance=stall('Bóng múa thế '+stances[opponent]+'. Hạc bắt Xà, Xà quấn Hổ, Hổ vồ Hạc. Múa giống bóng để hòa nhịp, chọn thế thắng để giành cờ.');
   stances.forEach((t,i)=>{
     const same=i===opponent,win=(i+1)%3===opponent;
     dance('Múa thế '+t,same?'Hai bóng hóa thành một.':win?'Cờ lụa rơi vào tay ngươi.':'Ngươi hụt nhịp nhưng vẫn kịp cúi chào.',win?{coin:realmPay(45)}:{xp:same?44:18},{},{rep:same?1:0})
   });
   const total=count(q);
   const lantern=stall('Đã thắp '+total+' đèn ở tám gian. Cần năm ngọn để ghép thành đèn lớn. '+(q.moon?'Nét bạc trên giấy hiện thành đôi cá chép.':'Bóng lau đổ hai bên đèn.'),total+'/5 ngọn');
   if(total>=5){
     lantern('Treo trước y quán','Ánh sáng dẫn đường cho người đi tìm thuốc.',{pill:2},{lamp:1},{rep:2});
     lantern('Treo ở bến đò','Thuyền đêm nối nhau vào bến.',{coin:realmPay(68)},{lamp:2})
   }
   const wish=stall(q.lamp?'Viết một lời chúc cho người sẽ trở lại bờ sông ở kiếp liền sau.':'Hãy ghép đèn trước khi viết lời chúc.',q.lamp?'Gửi sang kiếp sau':'Cần ghép đèn');
   if(q.lamp)for(const [i,label] of ['Bình an · 2 linh đan','Đường xa · 32 linh thạch'].entries())wish(label,'Dòng nước đưa lời chúc ra khỏi tầm mắt.',{},{blessing:i+1},{instant:true});
   if(old()&&!q.received)jobs.push({title:'Đèn từ kiếp trước',status:'Đang chờ nhận',text:old()===1?'Bình an. Trong đèn có túi thuốc.':'Đường xa. Trong đèn còn tiền đò.',choices:[
     {label:'Nhận lời chúc',story:'Nét chữ cũ vẫn thân quen.',effect:old()===1?{pill:2}:{coin:40},next:{received:1},instant:true},
     {label:'Tặng người lỡ đường',story:'Người khách chắp tay từ biệt.',effect:{},next:{received:1},instant:true,rep:3}
   ]});
   return jobs
 }
 return {valid,work,status}
})();

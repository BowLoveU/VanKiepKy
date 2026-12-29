'use strict';
// Stored only on the current membership. Claims and deadlines use character years.
const HallCouncil=(()=>{
 const blank=()=>({scouted:0,seals:0,secondary:0,lessons:0,harvest:0,watch:-1,until:0,bridge:0,built:0,drums:0});
 const book=x=>x.register??=blank();
 const professions=['Dược','Trận','Kiếm'];
 const fields=['hái thuốc','tìm sách','hộ tống'];
 const marked=(mask,i)=>!!(mask&(1<<i));
 const mark=(mask,i)=>mask|(1<<i);
 function valid(x,r){
   const v=x?.register,t=x?.task,b=r.battle;
   if(b?.hallDuel!==undefined&&(!x||b.contest29!==true||b.hallDuel!==true))return false;
   if(t&&[t.extended,t.ward].some(n=>n!==undefined&&n!==true))return false;
   if(v===undefined)return !t?.extended&&!t?.ward;
   if(!v||Array.isArray(v)||!sane(v.scouted,r.age+1)||!sane(v.seals,8)||!sane(v.secondary,8)||
      !sane(v.lessons,x.lessons+1)||!sane(v.bridge,4)||!sane(v.built,r.age+1)||!!v.bridge!==!!v.built||
      !sane(v.drums,3)||v.drums>x.round||!sane(v.harvest,r.age+4)||v.harvest&&v.harvest<=r.age)return false;
   if(x.apprentice<0?v.secondary||v.lessons:marked(v.secondary,x.apprentice))return false;
   return v.watch===-1?v.until===0:sane(v.watch,3)&&!!x.build?.[v.watch]&&sane(v.until,r.age+4)&&v.until>r.age
 }
 const scouted=x=>Number(x.register?.scouted===s.age);
 const level=(x,i)=>x.build[i]+Number(x.register?.watch===i);
 const tripBonus=(x,i)=>marked(x.register?.secondary,i)?8:0;
 const travel=x=>x.register?.bridge===3?1:2;
 function stock(x,n){x.stock=Math.min(99999,x.stock+n)}
 function annual(x,report){
   const v=x.register;if(!v)return;
   if(v.watch!==-1&&s.age>=v.until){v.watch=-1;v.until=0}
   if(v.harvest&&s.age>=v.harvest){
     v.harvest=0;const old=x.stock;stock(x,12);
     report(x,'Thôn dưới núi gửi thóc về · Kho +'+(x.stock-old)+'.')
   }
 }
 function stamp(x,i){
   const v=book(x);
   if(marked(v.seals,i))return '';
   v.seals=mark(v.seals,i);
   return ' Nhận ấn '+professions[i]+(v.seals===7?' · Đủ ba ấn, đến Ủy thác chọn quà.':'.')
 }
 function learn(x,i){
   if(x.apprentice===i||tripBonus(x,i))return '';
   const v=book(x);v.secondary=mark(v.secondary,i);
   return ' · Học nghề phụ '+fields[i]+', lần sau +8 điểm %'
 }
 function duel(x,win,champion,challenge,credit,unit){
   const v=book(x);
   if(!win){
     const loss=v.drums;v.drums=0;
     return loss?' Đứt chuỗi thắng, mất '+loss+' hồi trống.':''
   }
   let text='';
   if(challenge){credit(10);stock(x,8);text=' Chiến thư · +10 '+unit()+' · Kho +8.'}
   v.drums++;
   if(!champion)return text+' Đã giữ '+v.drums+' hồi trống.';
   const bonus=[0,3,8,18][v.drums];v.drums=0;stock(x,bonus);
   return text+' Trống khải hoàn · Kho +'+bonus+'.'
 }
 function ledger(x,n,unit){
   return '<div class="councilLedger"><span>'+unit.charAt(0).toUpperCase()+unit.slice(1)+' <b>'+n+'</b></span><span>Kho <b>'+x.stock+'</b></span><span>Lòng người <b>'+x.spirit+'</b></span></div>'
 }
 function urgent(x,jobs){
   const list=[];
   if(x.task)list.push([1,'Tiếp tục · '+jobs[x.task.job][0],'Hạn '+x.task.due+' tuổi']);
   if(x.register?.seals===7)list.push([1,'Đổi ba ấn nghề','Chọn quà']);
   if(x.due<=s.age)list.push([3,'Dự nghị sự','Đã đến kỳ']);
   return list.map(([id,title,hint])=>btn('hallPage:'+id,'<b>'+title+'</b><small>'+hint+' ›</small>','','councilLink')).join('')
 }
 const row=(title,hint,body='')=>'<div class="councilRow"><div><strong>'+title+'</strong><small>'+hint+'</small></div>'+body+'</div>';
 function commissions(x,v,choice){
   const t=x.task;
   const seals=professions.map((p,i)=>'<span class="'+(marked(v.seals,i)?'earned':'')+'">'+(marked(v.seals,i)?'✓ ':'')+p+'</span>').join(' ');
   const prize=v.seals===7?choice(203,'Đổi lấy 16 vật tư',()=>{v.seals=0;stock(x,16);return 'Kho +16.'},x.stock>99983)+
     choice(204,'Đổi lấy 12 lòng người',()=>{v.seals=0;x.spirit+=12;return 'Lòng người +12.'},x.spirit>88):'';
   const collection=row('Ấn nghề · '+seals,v.seals===7?'Nộp cả ba ấn để chọn một phần thưởng. Cần đủ chỗ để nhận.':'Thành công bằng mỗi nghề một lần để đổi vật tư hoặc lòng người.',prize);
   if(!t)return row('Thư từ trạm xa',scouted(x)?'Đã đổi bảng việc năm nay.':'Thay cả ba việc đến hết năm, mỗi năm một lần.',
      scouted(x)?'':choice(200,'Đổi bảng · Kho −3',()=>{x.stock-=3;v.scouted=s.age;return 'Đã treo ba việc mới đến hết năm.'},x.stock<3))+collection;
   const extension=t.extended?'':choice(201,'Gia hạn · Kho −4',()=>{
     x.stock-=4;t.due++;t.extended=true;return 'Dời hạn đến năm '+t.due+' tuổi.'
   },x.stock<4);
   const ward=t.ward?'':choice(202,'Lập trận · Kho −12',()=>{
     x.stock-=12;t.ward=true;return 'Đã giăng trận hộ mệnh. Trượt việc này sẽ không mất máu.'
   },x.stock<12);
   return row('Hậu viện',(t.extended?'Đã gia hạn. ':'Gia hạn một lần thêm 1 năm. ')+(t.ward?'Trận đã sẵn sàng.':'Trận hộ mệnh ngăn mất máu nếu trượt việc này.'),extension+ward)
 }
 function student(x,v,choice){
   if(x.apprentice<0)return '';
   const learned=fields.filter((_,i)=>tripBonus(x,i)).join(', ');
   const status='Thắng một chuyến trái nghề để được +8 điểm % cho các chuyến cùng loại về sau.';
   const hint=row('Nghề phụ'+(learned?' · '+learned:''),status);
   if(x.trip)return row('Hạc gọi về','Hủy chuyến ngay. Không nhận học lực hoặc phần thưởng.',
     choice(205,'Gọi về · Lòng người −2',()=>{x.trip=null;x.spirit-=2;return 'Đệ tử đã về tới sân.'},x.spirit<2))+hint;
   const spare=x.lessons-v.lessons,amount=Math.min(8,100-x.skill);
   return row('Dự thính · Còn '+spare+' bài','Mỗi bài đã học từ sư phụ cho trò dự thính một lần, tăng tối đa 8 học lực.',
     choice(206,'Dạy lại · Kho −4',()=>{x.stock-=4;v.lessons++;x.skill+=amount;return 'Học lực +'+amount+'.'},x.stock<4||!spare||!amount))+hint
 }
 function village(x,v,choice,halls){
   const harvest=v.harvest?row('Kho thóc dưới núi','Nhận 12 vật tư lúc '+v.harvest+' tuổi. Rút sớm chỉ lấy lại 6.',
     choice(208,'Rút sớm · Kho +6',()=>{v.harvest=0;stock(x,6);return 'Đã thu hồi 6 vật tư.'},x.stock>99993)):
     row('Gửi thóc xuống làng',s.age+3>=Stats.life()?'Cần còn hơn 3 năm thọ nguyên.':'Thôn dân hoàn 12 vật tư sau 3 năm. Có thể rút sớm lấy 6.',
     choice(207,'Gửi thóc · Kho −8',()=>{x.stock-=8;v.harvest=s.age+3;return 'Thôn nhận giống, hẹn trả năm '+v.harvest+' tuổi.'},x.stock<8||s.age+3>=Stats.life()));
   const watch=v.watch>=0?row('Trực '+halls[v.watch],'Tăng hiệu lực 1 cấp đến khi tròn '+v.until+' tuổi.'):
     row('Cắt phiên trực','Chọn một nhà đã xây. Tốn 6 vật tư để tăng hiệu lực 1 cấp trong 3 năm.',
      halls.map((label,i)=>choice(209+i,label,()=>{x.stock-=6;v.watch=i;v.until=s.age+3;return label+' được tăng hiệu lực đến năm '+v.until+' tuổi.'},!x.build[i]||x.stock<6)).join(''));
   const bridge='Cầu Qua Khe · '+v.bridge+'/3';
   if(v.bridge===3)return harvest+row(bridge,'Đệ tử đi về chỉ mất 1 năm kể từ chuyến tới.')+watch;
   const phase=['Đặt móng','Bắc nhịp','Lót ván'][v.bridge];
   const build=useStock=>{
     if(useStock)x.stock-=7;else x.spirit-=6;
     v.built=s.age;v.bridge++;
     return phase+' · '+(v.bridge===3?'Cầu thông, chuyến sau chỉ mất 1 năm.':'Năm sau có thể xây tiếp.')
   };
   return harvest+row(bridge,(v.built===s.age?'Chờ năm sau. ':phase+' · ')+'Mỗi năm một lần. Xong cầu, đệ tử đi về trong 1 năm.',
     v.built===s.age?'':choice(212,'Góp gỗ · Kho −7',()=>build(true),x.stock<7)+choice(213,'Gọi dân · Lòng người −6',()=>build(false),x.spirit<6))+watch
 }
 function drums(x,v,choice){
   const n=v.drums,prize=[0,3,8][n];
   return row('Trống khải hoàn · '+n+'/3','Thắng liên tiếp nhận 3, 8 hoặc 18 vật tư. Có thể lĩnh sớm. Thua mất số trống đang giữ, thắng chung kết tự lĩnh.',
     n?choice(214,'Lĩnh sớm · Kho +'+prize,()=>{v.drums=0;stock(x,prize);return 'Khép hồi trống · Kho +'+prize+'.'},x.stock+prize>99999):'')
 }
 // Use the same dispatch map as the hall. Never create a register just by opening a tab.
 function tools(x,actions,quick,halls){
   const v=x.register||blank();
   function choice(id,label,run,off=false){
     if(!off)actions.set(id,()=>{
       x.register=v;const msg=run();quick(label,msg)
     });
     return btn('hallDo:'+id,label,'','councilDo',off)
   }
   if(x.page===1)return commissions(x,v,choice);
   if(x.page===2)return student(x,v,choice);
   if(x.page===3)return village(x,v,choice,halls);
   return drums(x,v,choice)
 }
 return {valid,scouted,level,travel,tripBonus,stock,annual,stamp,learn,duel,ledger,urgent,tools}
})();

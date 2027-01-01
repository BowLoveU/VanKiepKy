// Show the live balances for the current counter without initializing any purse.
function tradeWallet(extra=[],className='',help=false){
 const coin=help?Glossary.resource(labels.coin):'linh thạch';
 const lines=[...extra,['coin',s.coin,coin]];
 return '<div class="tradeWallet '+className+'" aria-label="Số dư">'+lines.map(([kind,n,label])=>
   '<span class="walletItem wallet-'+kind+'"><b>'+n.toLocaleString('vi-VN')+'</b> '+label+'</span>'
 ).join('')+'</div>'
}
const wBuildings=[['Thương quán','+4 linh thạch mỗi năm'],['Dược viên','+3 sinh lực mỗi năm'],['Tàng thư','+2 tu vi mỗi năm']];
function wPrices(){
 const w=s.w,a=s.land,scarce=Math.floor((100-w.region[a])/18);
 return [5+(a===1?0:4)+(w.weather===5?6:0)+scarce,6+(a===2?0:3)+scarce];
}
function wGoods(){
 const w=s.w,disc=Number(s.job===2),cost=n=>-service(Math.ceil(n*(has(20)?.7:1)));
 const arr=[
 ['Luyện linh đan',{herb:-7,pill:1+Number(s.job===1)+has(21)}],
 ['Gia cố pháp y',{ore:-5+disc,coin:cost(48+s.robe*26),max:20,hp:20},()=>s.robe++],
 ['Rèn binh khí',{ore:-6+disc,coin:cost(60+s.weapon*32),atk:5},()=>s.weapon++],
 ['Nghiên cứu cổ thư',{coin:cost(97),mind:3}],
 ['Mua đan thành phẩm',{coin:cost(28),pill:1}],
 ['Chế bùa hộ mệnh',{herb:-7,ore:-4},()=>w.plus++,'Bớt 50% sát thương ở một lượt, đồng thời tấn công. Tối đa 3 bùa.',w.plus>=3?'Đã có đủ bùa':'']
 ];
 wBuildings.forEach(([name,desc],i)=>{let n=w.estate[i];arr.push([name+' · '+n+'/3',{coin:cost(78+85*n),ore:-7-n*3+disc},()=>w.estate[i]++,desc+' mỗi bậc',n>=3?'Đã đạt bậc cao nhất':''])});
 const [h,o]=wPrices();
 for(const [k,n] of [['herb',h],['ore',o]]){
 arr.push(['Mua 3 '+labels[k].toLowerCase(),{coin:-service(3*(n+5)),[k]:3}],['Bán 3 '+labels[k].toLowerCase(),{coin:3*(n+2*Number(s.job===0)),[k]:-3},()=>w.sales=(w.sales||0)+1,'Chợ thu mua 2 lô mỗi năm',(w.sales||0)>=2?'Chờ phiên chợ năm sau':'']);
 }
 relics.forEach(([name,v],i)=>arr.push([name,{coin:cost(40+12*i),ore:-5-i+disc,herb:-3-(i%3)},()=>{w.inv.push(i);w.gear=i},v,w.inv.includes(i)?'Đã rèn':s.level<Math.floor(i/2)?'Cần '+Birth.realm(s.path,Math.floor(i/2)):'']));return arr;
}
function wTrade(i){
 if(!alive()||s.battle)return;
 let [t,e,run,,why]=wGoods()[i];if(why||allowed(e))return;
 if(run)run();log(t,apply(e));
}
function wWork(area){
 const a=s.land,w=s.w,n=w.region[a],h=w.weather,options=[],p={title:'',body:'',options};
 const c=(...args)=>options.push(wNeutral(...args));
 const go=(t,body,e,mod,lock='',months=12)=>c(t,gains(e)+' · '+Calendar22.label(months),()=>{mod?.();wYear(t,body,e,months)},lock||allowed(e));
 if(area==='train'){
  const x=29+Stats.practice()+s.mind+16*has(14)+18*(a===3)+16*(h===1)+14*(s.job===5),tower=w.tower;
  p.title='Đường tu';p.body='Đủ tu vi thì đột phá trước khi tu tiếp. Từ bậc 4 phải vượt lôi kiếp. Tháp Cửu Vấn có chín tầng, mỗi ba tầng tăng mạnh công lực.';
  c('Bế quan',gains({xp:2*retreatGain(),pill:Number(s.path===1)}),()=>wYear('Bế quan','Ngươi dần nghe rõ mạch đập dưới tầng đá.',{xp:x,pill:Number(s.path===1)}));
  c('Dưỡng thương',care().label,treat,care().lock);
  go('Luận đạo cùng môn sinh','Sư đệ chép bài giảng lên bức tường bên phố. Sáng ra, người đứng đọc đã kín lối. Có ai còn lấy than ghi thêm một câu hỏi ở cuối bài.',{xp:36+24*(s.path===4),mind:1,coin:-38},()=>Guild.credit(2));
  c('Tháp Cửu Vấn · '+Math.min(9,tower+1)+'/9','Đấu sinh tử · '+wOpponent(95+tower*66,13+tower*5).hp+' máu',()=>wDuel(['Thạch hầu','Dư ảnh','Sư tổ mù','Hỏa hồ','Kẻ gác kinh','Ngọc hổ','Vân xà','Mộng ma','Người mở trời'][tower],95+tower*66,13+tower*5,'climb'),tower===9?'Đã vượt tháp':'');
  c('Tuần sơn','Giao đấu · Nhận quặng và linh thạch',()=>wDuel(['Yêu đèn','Trúc tinh','Hỏa thử','Thủy quỷ'][a],75+s.level*43,10+s.level*3,'patrol'));
  go('Tìm trứng Bạch Lộc','Ngươi tìm thấy một quả trứng ấm dưới tán cây. Mở Túi đồ → Linh thú để ấp.',{herb:-6,coin:-40,xp:40},()=>Gear.giveEgg(28),Gear.hasPet(28)?'Đã có Bạch Lộc hoặc trứng trong ổ':'');
 }else if(area==='craft'){
  p.title='Mưu sinh';p.body='Phồn thịnh '+n+'/100. '+(w.cargo?'Đơn hàng tới '+wTitles[w.cargo.to]+'. Còn '+w.cargo.left+' năm. '+(a===w.cargo.to?'Chọn Giao hàng tại '+wTitles[a]+'.':'Mở Địa đồ để di chuyển.'):'Tiền lãi tùy vùng. Nhận đơn mất một năm, giao hàng mất thêm một năm.');
  const pay=34+Math.floor(n/5)+18*(s.job===0)+22*(a===0)+25*(h===3)+22*has(22);
  go('Hộ tống','Thuyền đến chợ khi trời vừa sáng.',{coin:realmPay(pay),xp:17,atk:1},()=>w.region[a]+=2,'',Calendar22.cost.escort);
  const more=Number(n>=65)+gatheringBonus();
  go('Thu hái và khai khoáng','Trước khi xuống núi, ngươi vẽ lại thế núi và đánh dấu từng mạch đá mới tìm được.',{herb:2+more+4*(a===1)+3*(h===2)+2*(s.job===1),ore:2+more+4*(a===2)+3*(h===4)+2*(s.job===2),xp:16},null,'',Calendar22.cost.gather);
  if(w.cargo){
    const {to,pay}=w.cargo;
    go('Giao hàng tại '+wTitles[to],'Chủ kho ra tận cổng đón hàng. Trả đủ tiền xong, ông còn nấn ná, hai tay cầm một phong thư. “Lượt về, phiền ngươi ghé nhà ta một chút.”',{coin:pay,good:1,xp:22},()=>w.area='deliver',a!==to?'Hãy tới '+wTitles[to]:'');
    options.at(-1).opportunity=w.cargo.left>0;
  }else for(let to=0;to<4;to++)if(a!==to){
    const pay=114+Math.floor(w.region[to]*.58)+29*(s.job===0)+13*has(22),good=to%2?'ore':'herb';
    c('Nhận đơn tới '+wTitles[to],'Cọc 59 · Góp 2 '+labels[good].toLowerCase()+' · Nhận '+income(pay)+' · Đi đường '+Math.abs(to-a)+' năm',()=>{
      w.cargo={to,pay,left:6};
      wYear('Nhận đơn tới '+wTitles[to],'Trong 5 năm, tới '+wTitles[to]+' và chọn Mưu sinh → Giao hàng.',{coin:-59,[good]:-2,xp:16})
    },allowed({coin:-59,[good]:-2}));
  }
  c('Xưởng chế tác và chợ','Không mất năm',()=>pop('shop'));
 }else if(area==='node'){
  p.title='Địa mạch · '+wTitles[a];
  p.body=w.sites[a]?'Mạch đất đã liền. Hãy đến vùng khác hoặc tiếp tục bảo vệ đời sống nơi đây.':'Dưới '+wTitles[a]+' có một đường nứt. Dân làng không dám xuống. Có thể chữa mạch, mượn sức người hoặc chiến đấu.';
  if(!w.sites[a]){
   const e={herb:-8,ore:-8,coin:-92};
   c('Vá mạch bằng ngũ hành',gains(e),()=>{log('Dựng trận',apply(e));wRestore()},allowed(e));
   c('Nhờ tri kỷ dẫn mạch','Tình nghĩa có thể thay tài vật',wRestore,Folk.best()>=2&&w.renown>=10?'':'Cần 2 tri kỷ và 10 danh vọng');
   c('Đánh bại thủ hộ','Đấu sinh tử · '+wOpponent(180+95*a,21+a*6).hp+' máu',()=>wDuel(['Huyền quy đá','Tướng trúc','Sư tử đồng','Long ảnh'][a],180+95*a,21+a*6,'node'));
  }
  go('Dựng trạm cứu tế','Phồn thịnh địa phương +16. Gia đình nhận thuốc xin góp thêm một ngày công.',{coin:-76,good:2,xp:19},()=>{w.region[a]+=16;w.renown+=4;Guild.credit(2)});
  go('Tu bổ đê điều','Phồn thịnh địa phương +9. Trên đê có một người cầm đèn chờ ngươi.',{ore:-4,hp:-6,xp:34,good:1},()=>{w.region[a]+=9;w.renown+=2});
  go('Rút linh khí về mình','Đất khô, giếng cạn. Phồn thịnh địa phương −17.',{xp:82,atk:3,good:-3},()=>w.region[a]-=17,n<20?'Mạch quá yếu':'');
 }return p;
}
function wValid(r){
 const w=r.w;if(!w||r.age<18||r.age>w.limit||!sane(w.limit,2000)||w.limit<78||!sane(r.diff,diffNames.length)||!sane(r.job,6)||!materialsFit(r)||!sane(w.seed,4294967296)||!sane(w.weather,6)||!sane(w.tower,10)||!sane(w.plus,4)||!sane(w.marks,r.level+1)||!sane(w.gear+1,7)||!sane(w.missions,2000)||!sane(w.renown,1e6))return false;
 const vector=(v,n,cap)=>Array.isArray(v)&&v.length===n&&v.every(x=>sane(x,cap));
 if(!['main','guild','folk','tales','node','train','craft','close'].includes(w.area)||!vector(w.region,4,101)||!vector(w.estate,3,4)||!vector(w.sites,4,2)||!vector(w.arts,r.level-w.marks,12)||!Array.isArray(w.inv)||w.inv.length>6||!w.inv.every(i=>sane(i,6))||!Array.isArray(w.flags)||!w.flags.every(k=>typeof k==='string'))return false;
 if(w.sales!==undefined&&!sane(w.sales,3))return false;
 if(w.cargo&&(!sane(w.cargo.to,4)||!sane(w.cargo.left,7)||!sane(w.cargo.pay,1000)))return false;
 if(r.battle&&(!sane(r.battle.pattern,5)||!(/^(exercise|promise30|skyRival|bookTrial|havenTrial|realmKeeper|road24|sky|node|climb|patrol|guild:trial[12])$/).test(r.battle.tag)))return false;
 return Folk.valid(w)&&Guild.valid(w)&&Tales.valid(w);
}

'use strict';
// Seven mortal realms remain the keys for paths, estates and encounters.
// On the immortal road the same reservoir is refilled between crossings.
const ImmortalRoad=(()=>{
 const names=['','Tán Tiên','Địa Tiên','Thiên Tiên'];
 const ranks=['','Kiếm tiên','Y tiên','Vân du'];
 const paths=['','Đòn đánh mạnh thêm 8%','Chịu ít hơn 8% sát thương','Hồi thêm 2 linh tức mỗi năm'];
 const verse=['Trên bãi cát, dấu chân ngươi dừng lại. Con đò không người lái vẫn rẽ nước đi tiếp.',
  'Những hạt đất vương trên gấu áo bỗng nở hoa. Đi đến đâu, ngươi nghe thấy mạch nước đến đó.',
  'Khi ngươi bước xuống bến, sao đêm còn đọng trên vai. Người chèo đò ngày trước nhận ra ngươi, khẽ gật đầu.'];
 const rank=()=>s?.lamp?.rank||0;
 const name=()=>names[rank()];
 const next=()=>names[rank()+1]||'';
 const charge=z=>2+z.rank;
 const goal=z=>1+z.rank*2;
 const full=()=>Stage27.last()&&s.xp===Stage27.need();
 const gift=()=>Journeys.previous()?.lampGift;
 const empty=()=>({oil:0,lit:0,jar:0,vow:-1,ward:false,dose:false,pulse:0,until:0,
   home:-1,away:false,returned:0,bell:'',struck:0,will:0,read:false,rank:0,bridge:'',office:0});
 const current=()=>s.lamp||empty();
 const oil=(z,n)=>{const v=Math.min(n,9-z.oil);z.oil+=v;return 'Dầu đèn +'+v};
 const pulse=(i,offset=0)=>s?.lamp?.pulse===i&&s.age+offset<s.lamp.until;
 const office=i=>s?.lamp?.office===i;
 const protectedLoss=n=>s?.lamp?.ward?Math.ceil(n/2):n;
 function release(){if(s.lamp)s.lamp.ward=false}
 function validMemory(row){
   return (row.lampGift===undefined||[1,2].includes(row.lampGift))&&
     (row.immortal===undefined||row.level===6&&[1,2,3].includes(row.immortal))
 }
 function legacy(row){
   if(rank())row.immortal=rank();
   if(s.lamp?.will)row.lampGift=s.lamp.will
 }
 function balance(b){
   let sum=0;
   for(let i=0;i<b.length;i++){
     sum+=(b[i]==='+'?1:-1)*(i+1);
     if(Math.abs(sum)>5)return null
   }
   return sum
 }
 const bellGoal=(age,level)=>6+(age+level)%4;
 function valid(r){
   if(!SkyCandles.valid(r))return false;
   const z=r.lamp;
   if(z===undefined)return true;
   const site=i=>sane(i,r.campaign===3?16:4);
   return !!z&&sane(z.oil,10)&&sane(z.lit,r.age+1)&&sane(z.jar,4)&&
    (z.vow===-1||sane(z.vow,3))&&typeof z.ward==='boolean'&&typeof z.dose==='boolean'&&
    sane(z.pulse,3)&&sane(z.until,r.age+4)&&(z.home===-1||site(z.home))&&typeof z.away==='boolean'&&
    (!z.away||site(z.home))&&sane(z.returned,r.age+1)&&sane(z.struck,r.age+1)&&
    typeof z.bell==='string'&&/^[23]{0,2}$/.test(z.bell)&&(!z.bell||z.struck===r.age)&&
    sane(z.will,3)&&typeof z.read==='boolean'&&sane(z.rank,4)&&sane(z.office,4)&&(!z.office||z.rank>0)&&
    typeof z.bridge==='string'&&/^[+-]{0,5}$/.test(z.bridge)&&balance(z.bridge)!==null&&
    (!z.bridge||z.rank<3)&&(!(z.rank||z.bridge)||r.level===6&&r.phase27===2&&r.spirit26?.fruit>=0)
 }
 function annual(resting){
   const z=s.lamp;if(!z)return;
   const note=t=>{if(t)s.log[0].body+=' • '+t};
   z.bell='';
   if(z.vow>=0){
     z.vow=resting?(z.vow===2?3:1):z.vow===1?2:0;
     if(z.vow===3){z.vow=-1;note('Tròn nguyện · '+oil(z,3))}
   }
   if(pulse(2,-1))note(apply({hp:Math.ceil(s.max*.05)}));
   if(z.dose&&s.hp>0&&s.hp*5<s.max*2&&s.pill>0)note('Đan phòng thân · '+apply({pill:-1,hp:healing()}))
 }
 function why(z){
   if(!Stage27.last())return 'Đạt Hậu kỳ bậc 7 để bước lên cầu.';
   if(s.spirit26.fruit<0)return 'Khắc thiên ấn ở ba miền rồi kết đạo quả trong Đạo đồ.';
   if(SkyCandles.remaining(z))return 'Còn '+SkyCandles.remaining(z)+' nến cần thắp trong Tiên lộ.';
   if(!full())return 'Cần thêm '+(Stage27.need()-s.xp)+' tu vi.';
   if(z.oil<charge(z))return 'Cần thêm '+(charge(z)-z.oil)+' dầu đèn.';
   return ''
 }
 const ready=()=>!!next()&&full()&&!why(current());
 function ascend(z){
   const life=Life.extension(30),cost=charge(z),story=verse[z.rank];
   z.candles=SkyCandles.total(z);
   z.oil-=cost;z.rank++;z.bridge='';
   const gain=apply({atk:5*z.rank,max:60*z.rank,hp:60*z.rank});
   if(z.rank<3)s.xp=0;
   Life.extend(life);
   return story+' '+gain+' · Thọ nguyên +'+life+' năm · Dầu đèn −'+cost+(z.rank<3?' · Bắt đầu tích tu vi từ 0.':' · Tiên lộ viên mãn.')
 }
 // Action descriptions and predicates are rebuilt on every click, including after confirmation.
 function actions(z,page){
   const list=[],q=Spirit26.energy(),room=Spirit26.cap()-q;
   const add=(id,title,detail,buttons)=>list.push({id,title,detail,buttons});
   const act=(key,label,lock,run,ask='')=>({key,label,lock,run,ask});
   const spend=(key,label,n,lock,fn,ask)=>act(key,label+' · '+n+' dầu',lock||z.oil<n,()=>{z.oil-=n;return fn()},ask);
   if(page===0){
     add('light','Chắt dầu',z.lit===s.age?'Đã chắt năm nay.':'Một lần mỗi năm. Đèn giữ tối đa 9 dầu.',[
       act('light','Đổi 2 linh tức lấy 1 dầu',z.lit===s.age||q<2||z.oil>=9,()=>{Spirit26.spend(2);z.lit=s.age;return oil(z,1)})]);
     add('jar','Bình trữ khí · '+z.jar+'/3','Cất linh tức dư. Rút lại đúng phần còn thiếu, kể cả sau khi qua năm.',[
       act('store','Cất 1 linh tức',!q||z.jar===3,()=>{Spirit26.spend(1);z.jar++;return 'Đã cất 1 linh tức.'}),
       act('take',z.jar&&room?'Rút '+Math.min(z.jar,room)+' linh tức':z.jar?'Khí hải đầy':'Bình trống',!room||!z.jar,()=>{const n=Math.min(z.jar,room);z.jar-=n;s.spirit26.q+=n;return 'Linh tức +'+n})]);
     const active=z.until>s.age;
     add('pulse','Vận mạch',active?['','Dẫn khí','Dưỡng mạch'][z.pulse]+' còn '+(z.until-s.age)+' năm.':'Chọn một cách vận mạch trong 3 năm tới. Dẫn khí thêm 12 tu vi mỗi năm bế quan. Dưỡng mạch hồi 5% sinh lực tối đa mỗi năm.',[
       ...['Dẫn khí','Dưỡng mạch'].map((n,i)=>spend('pulse'+i,n,2,active,()=>{z.pulse=i+1;z.until=s.age+3;return n+' đến năm '+z.until+' tuổi.'}))]);
     const target=bellGoal(s.age,s.level),sum=[...z.bell].reduce((n,x)=>n+Number(x),0);
     const done=z.struck===s.age&&!z.bell;
     const ring=n=>{
       if(!z.bell){Spirit26.spend(1);z.struck=s.age}
       if(z.bell.length<2){z.bell+=n;return 'Tiếng chuông thứ '+z.bell.length+' · '+(sum+n)+'/'+target}
       z.bell='';return sum+n===target?'Chuông ngân tròn · '+oil(z,2):'Lệch nhịp · Thử lại năm sau.'
     };
     add('bell','Chuông sớm · '+sum+' / '+target,done?'Năm sau chuông lại ngân.':z.oil>7&&!z.bell?'Cần chừa chỗ cho 2 dầu.':'Gõ đúng 3 tiếng trong năm, tổng bằng '+target+' để nhận 2 dầu. Tiếng đầu tốn 1 linh tức. Đã gõ '+z.bell.length+'/3.',[2,3].map(n=>act('bell'+n,'Gõ +'+n,done||!z.bell&&(!q||z.oil>7),()=>ring(n))))
   }
   if(page===1){
     add('vow','Ba năm hành nguyện',z.vow<0?'Bế quan một năm, làm việc khác một năm, rồi bế quan một năm để nhận 3 dầu. Sai nhịp thì tính lại.':'Đã qua '+z.vow+'/3 năm. Năm tới '+(z.vow===1?'làm việc khác.':'bế quan.'),[
       act('vow',z.vow<0?'Lập nguyện':'Buông nguyện',false,()=>{z.vow=z.vow<0?0:-1;return z.vow<0?'Đã buông nguyện.':'Lời nguyện bắt đầu từ năm nay.'})]);
     const wait=Math.max(0,z.returned+5-s.age),home=z.home===Road.here();
     add('trip','Đường về',z.home<0?(wait?'Chờ thêm '+wait+' năm.':'Cắm mốc, ghi dấu tại một miền khác rồi trở về nhận 3 dầu. Mỗi 5 năm một chuyến.'):
      'Mốc ở '+Road.all()[z.home]+(z.away?' · Hãy trở về.':' · Hãy ghi dấu tại miền khác.'),[
       act('trip',z.home<0?'Cắm mốc tại '+Road.at():z.away?'Thắp đèn quê':'Ghi dấu tại '+Road.at(),wait||z.home>=0&&(z.away?!home:home),()=>{
         if(z.home<0){z.home=Road.here();return 'Đã cắm mốc tại '+Road.at()}
         if(!z.away){z.away=true;return 'Đã ghé '+Road.at()}
         z.home=-1;z.away=false;z.returned=s.age;return oil(z,3)
       })]);
     const inherited=gift();
     if([1,2].includes(inherited)&&!z.read){
       const n=s.level>0?3:2;
       add('read','Di thư kiếp trước',s.level?'Đã qua đại cảnh đầu, món quà tăng thêm một phần.':'Nhận ngay 2 phần, hoặc chờ đến bậc 2 để nhận 3 phần.',[
         act('read','Nhận '+n+(inherited===1?' dầu':' linh đan'),inherited===1&&z.oil+n>9,()=>{z.read=true;return inherited===1?oil(z,n):apply({pill:n})})])
     }
     add('will','Truyền đăng',z.will?'Đã gửi '+(z.will===1?'dầu đèn.':'linh đan.'):'Gửi cho kiếp sau. Nếu người nhận chờ tới bậc 2 mới mở thư, quà tăng từ 2 lên 3.',[1,2].map(i=>spend('will'+i,i===1?'Gửi 2 dầu':'Gửi 2 đan',3,z.will,()=>{z.will=i;return 'Di thư đã niêm phong.'},'Mỗi kiếp chỉ được gửi một lần.')))
   }
   if(page===2){
     add('ward','Bấc hộ đạo',z.ward?'Đã thắp. Bấc cháy hết sau lần thử tới.':'Giảm một nửa tu vi mất khi đột phá thất bại, làm tròn lên. Tiêu bấc cả khi thành công.',[
       spend('ward','Thắp bấc',2,z.ward||Stage27.last(),()=>{z.ward=true;return 'Bấc đã cháy.'})]);
     const cost=Math.ceil(s.max/10);
     add('debt','Tẩy bất ổn',s.debt27?'Còn '+s.debt27+' năm bất ổn. Đổi 10% sinh lực tối đa để rút một năm.':'Căn cơ ổn định.',[
       act('debt','Rút 1 năm · −'+cost+' sinh lực',!s.debt27||s.hp<=cost,()=>{s.debt27--;return apply({hp:-cost})})]);
     add('dose','Đan phòng thân','Nếu còn dưới 40% sinh lực sau hồi phục thường niên, tự dùng 1 linh đan để hồi tối đa '+healing()+' máu. Còn '+s.pill+' đan.',[
       act('dose',z.dose?'Tắt tự dùng':'Bật tự dùng',false,()=>{z.dose=!z.dose;return z.dose?'Đã bật.':'Đã tắt.'})]);
     add('rest','Ngắt chuỗi chuyên tu','Hiệu suất hiện tại '+trainingRate()+'%. Trả về 100% mà không phải qua năm.',[
       spend('rest','Tĩnh tâm',1,!s.practiceChain,()=>{s.practiceChain=0;return 'Hiệu suất chuyên tu 100%.'})]);
     const paid=(s.points27||[]).flatMap((n,i)=>n?[spend('stat'+i,Stats.names[i]+' −1',1,false,()=>{s.points27[i]--;return 'Thu lại 1 điểm '+Stats.names[i]+'.'})]:[]);
     add('stat','Thu điểm',paid.length?'Chọn chỉ số để thu lại một điểm đã phân. Phân lại tại Nhân vật.':'Chưa phân điểm tự do.',paid)
   }
   if(page===3)crossing(z,add,act,spend);
   return list
 }
 function crossing(z,add,act,spend){
   SkyCandles.entry(z,add,act);
   if(z.rank<3){
     const step=z.bridge.length+1,value=balance(z.bridge),aim=goal(z),lock=why(z);
     const cost=charge(z)+' dầu đèn · '+Stage27.need()+' tu vi'+(z.rank===2?' (giữ lại khi viên mãn)':' (về 0 khi qua cầu)');
     const prize='Thọ nguyên +'+Life.extension(30)+' năm, sinh lực tối đa +'+60*(z.rank+1)+', công lực +'+5*(z.rank+1)+'.';
     const moves=[];
     if(step<=5)for(const sign of ['-','+']){
       const b=z.bridge+sign;
       moves.push(act(sign==='+'?'yang':'yin',(sign==='+'?'Dương +':'Âm −')+step,lock||balance(b)===null,()=>{z.bridge=b;return 'Cân bằng '+balance(b)+' / '+aim}))
     }
     if(step===6&&value===aim)moves.push(act('rise','Bước vào '+next(),lock,()=>ascend(z),cost+'. '+prize));
     if(step>1)moves.push(act('reset','Đi lại từ đầu',false,()=>{z.candles=SkyCandles.total(z);z.bridge='';return 'Về đầu cầu.'}));
     add('bridge','Cầu sao · '+next(),cost+'. '+prize+' '+(lock||'Qua 5 nhịp, giữ cân bằng từ −5 đến +5 và dừng ở +'+aim+'. Chỉ trả khi bước qua.'),moves);
     if(!lock||z.bridge)add('progress','Cân bằng '+value+' / +'+aim,step===6?(value!==aim?'Lệch đích. Hãy đi lại.':'Đã tới bến. Xác nhận để bước qua.'):'Nhịp '+step+' / 5',[])
   }else add('end','Thiên Tiên','Ngươi đã qua cả ba bến sao. Có thể đổi tiên chức và tiếp tục kiếp này.',[]);
   if(z.rank)add('office','Tiên chức'+(z.office?' · '+ranks[z.office]:''),'Chỉ giữ một chức. Lần đầu chọn miễn phí. '+paths.slice(1).map((t,i)=>ranks[i+1]+' · '+t.toLowerCase()).join('. ')+'.',
     [1,2,3].map(i=>spend('office'+i,ranks[i],z.office?3:0,z.office===i,()=>{z.office=i;return ranks[i]+' · '+paths[i]})))
 }
 return {rank,name,next,valid,validMemory,annual,legacy,pulse,office,protectedLoss,release,actions,current,ready,why,
   harvest:SkyCandles.harvest,oilBonus:SkyCandles.oilBonus,havenPanel:SkyCandles.havenPanel,candlePower:SkyCandles.power}
})();

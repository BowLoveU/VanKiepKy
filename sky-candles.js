'use strict';
// Only the estate clock makes oil. An old save on the bridge has already
// fulfilled that crossing's requirements, even if the player resets the path.
const SkyCandles=(()=>{
 const cap=108,phases=['Sơ kỳ','Trung kỳ','Hậu kỳ'];
 const cost=[6,9,12];
 const lines=[
  ['Đêm lũ, một bà lão thả chiếc đèn đầu tiên xuống bến. Đám trẻ bên kia sông thấy sáng, bèn chèo về.',
   'Người qua đò góp mỗi nhà một giọt dầu. Bấc đã ngắn mà lửa vẫn cao ngang vành nón.',
   'Con đò cuối cập bờ. Dưới đáy sông, chín vệt sáng bỗng dựng thành bậc thềm.'],
  ['Mùa hạn, dân thôn mang đèn dọc lòng suối cạn. Đến gốc đa, cả ba ngọn lửa cùng nghiêng về phía núi.',
   'Mũi cuốc đầu chạm đá. Mũi thứ hai bật ra mạch nước. Người giữ đèn cúi xuống rửa tay.',
   'Chín nhà đào chín nhánh mương. Từ trên cao trông xuống, cánh đồng mới cấy sáng như một bầu trời.'],
  ['Đứa trẻ chèo đò năm ấy nay đã bạc đầu. Ông treo ba ngọn nến lên ngọn sào, gọi tên người đi xa.',
   'Trong mỗi ngọn đèn có tiếng người đáp lại. Ngươi nhận ra giọng mình từ thuở chưa lên núi.',
   'Ánh lửa soi đến tận bến trời. Lần này ngươi tự cầm sào, đưa người giữ đèn già về nhà.']
 ];
 const total=z=>z?.candles??9*((z?.rank||0)+Number(!!z?.bridge));
 const power=()=>1+total(s?.lamp)/100;
 const remaining=z=>9*(z.rank+1)-total(z);
 const stageGate=i=>[1,5,9][Math.floor(i/3)]??13;
 const rate=h=>1+Math.floor((Haven.grade()-1)/4)+(h.world?.homes.length||0)+(h.world?.stars.length||0)+(h.world?.cosmos||0);
 function valid(r){
   const h=r.haven,z=r.lamp;
   if(h?.candleOil!==undefined&&!sane(h.candleOil,cap+1))return false;
   if(z?.candles===undefined)return true;
   const n=z.candles;
   return sane(n,28)&&n>=z.rank*9&&n<=9*(z.rank+1)&&(!z.bridge||!remaining(z))&&
     (!n||Haven.grade(r.level,r.phase27??0)>=stageGate(n-1))
 }
 function oilBonus(n){
   const h=s.haven;
   if(!h||!Number.isInteger(n)||n<=0)return 0;
   const gain=Math.min(n,cap-(h.candleOil||0));
   h.candleOil=(h.candleOil||0)+gain;
   return gain
 }
 function harvest(h,years=1){
   if(h!==s.haven)return 0;
   return oilBonus(rate(h)*years)
 }
 function havenPanel(){
   const h=s.haven;
   if(!h)return '';
   const z=ImmortalRoad.current(),count=total(z),oil=h.candleOil||0;
   const detail=count===27?'Viên mãn · +27% sát thương':!remaining(z)?'Đã đủ nến · Cầu sao':oil+'/'+cap+' dầu nến · +'+rate(h)+'/năm trong giới';
   return '<button class="skyGate" data-do="lampOpen">'+icon('moon')+'<span><b>Tiên lộ</b><small>'+count+'/27 nến · '+detail+'</small></span>'+icon('next')+'</button>'
 }
 function entry(z,add,act){
   const n=total(z),pending=remaining(z),h=s.haven;
   const destination=ImmortalRoad.next()||ImmortalRoad.name();
   const progress=z.rank===3?9:9-pending;
   const label=destination+' · '+progress+'/9 nến · +'+n+'% sát thương';
   if(!h||!Haven.active())return add('candles',label,'Đến đại cảnh giới 3/7 để khai mở Phúc địa. Dân trong giới sẽ góp dầu nến mỗi năm.',[]);
   if(n===27||!pending)return add('candles',label,lines[n/9-1][2],[]);
   const stage=Math.floor(progress/3),requirement=stageGate(n);
   const unit=cost[z.rank],oil=h.candleOil||0;
   const max=Math.min(3-n%3,Math.floor(oil/unit));
   const locked=Haven.grade()<requirement;
   const detail='Dầu nến '+oil+'/'+cap+' · +'+rate(h)+'/năm trong giới. '+
     (locked?'Mở '+phases[stage]+' ở Phúc địa cấp '+requirement+'.':!max?'Cần thêm '+(unit-oil)+' dầu nến.':'Thắp mỗi nến thêm 1% sát thương.');
   const light=count=>act('wick'+n+'x'+count,'Thắp '+count+' nến · '+count*unit+' dầu nến',locked||count>max,()=>{
     h.candleOil-=unit*count;
     z.candles=n+count;
     const text=z.candles%3?'Đã thắp '+z.candles+'/27 nến.':lines[z.rank][stage];
     return text+' · Sát thương +'+z.candles+'%'
   });
   add('candles',label,detail,max>1?[light(1),light(max)]:[light(1)])
 }
 return {valid,power,harvest,oilBonus,havenPanel,remaining,total,entry,phases}
})();

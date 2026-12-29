'use strict';
// Chỉ ghi vào bản lưu khi người chơi ra lệnh đầu tiên. Mùa vụ chạy trên mốc năm của HavenClock.
const HavenSteward=(()=>{
 const blank=()=>({rotate:false,mulch:0,rations:0,graze:false,jar:0,seal:0,storm:false,share:false,fair:0,cargo:false,sky:0,harvest:0});
 function valid(r){
   const h=r.haven,v=h.steward;
   if(v===undefined)return true;
   return !!v&&['rotate','graze','storm','share','cargo'].every(k=>typeof v[k]==='boolean')&&
     sane(v.mulch,3)&&sane(v.rations,4)&&sane(v.jar,6)&&sane(v.seal,5)&&sane(v.fair,4)&&
     (!v.share&&!v.fair||r.level>=3&&h.world?.homes?.length>0)&&
     (!v.cargo||r.level>=4&&!!h.world?.trip)&&
     sane(v.sky,11)&&sane(v.harvest,7)&&(!v.harvest||v.sky>0)&&
     (!v.sky||r.level===6&&h.world?.stars?.length>0)
 }
 function report(msg){
   s.log[0].body+=' • '+msg
 }
 function reap(h,items){
   const v=h.steward;
   if(!v)return;
   if(v.mulch===1){
     v.mulch=2;items.fill(0);
     report('Đã vùi vụ này để bồi đất.')
   }else{
     if(v.mulch===2){
       v.mulch=0;items.forEach((n,i)=>{items[i]+=Math.floor(n/2)});
       report('Đất màu mỡ, thu thêm nửa vụ.')
     }
     if(v.sky){
       v.harvest|=1<<h.crop;
       if(v.harvest===7){
         const n=Math.min(5,30-h.world.dust);
         h.world.dust+=n;v.sky=0;v.harvest=0;
         report('Ba hạt giống cùng sáng dưới trời sao. Tinh sa +'+n+'.')
       }
     }
   }
   if(v.rotate)h.crop=(h.crop+1)%3
 }
 function feed(h,need){
   if(h.steward?.graze)return 'graze';
   if(h.store[1]>=need){h.store[1]-=need;return 'fed'}
   if(h.steward?.rations){h.steward.rations--;return 'fed'}
   return 'hungry'
 }
 function afterSeason(h){
   const v=h.steward;
   if(!v)return;
   if(v.jar&&v.jar<5&&++v.jar===5)report('Chum đan trong Công phòng đã chín.');
   if(v.fair&&!--v.fair)report('Chợ phiên đã tan, dân làng lại góp nguyện lực.');
   if(v.sky&&!--v.sky){v.harvest=0;report('Hết hạn dâng ba giống cây. Ánh sao đã tắt.')}
 }
 function protect(h,rate){
   const slot=(h.steward?.seal||0)-1;
   return h.store.map((n,i)=>Math.ceil(Math.max(0,n-(i===slot?20:0))*rate/100))
 }
 function settle(h,won){
   const v=h.steward;
   if(!v)return '';
   const msg=(v.storm?' · Hứng lôi '+(won?'thành công':'thất bại'):'')+(v.seal?' · Ấn kho đã tan':'');
   v.storm=false;v.seal=0;return msg
 }
 function delivery(h){
   if(!h.steward?.cargo)return '';
   h.steward.cargo=false;h.store[2]+=6;
   return ' Kiện ghép về tới, dược liệu +6.'
 }
 // Mỗi lệnh cùng chia sẻ điều kiện hiển thị và thực thi. Kiểm tra lại trên kho hiện tại khi nhấn.
 const command=(id,label,allowed,act,fee=[])=>({id,label,act,fee,enabled:allowed&&fee.every((n,i)=>s.haven.store[i]>=n)});
 const toggle=(key,label,v)=>command('hv'+key[0].toUpperCase()+key.slice(1),(v[key]?'Tắt ':'Bật ')+label,true,()=>{v[key]=!v[key]});
 function fields(v){
   return [
     ['Luân canh','Sau mỗi vụ, gieo lần lượt Gạo linh → Tử sâm → Thanh trúc rồi lặp lại. Giữ nguyên vụ đang trồng.',toggle('rotate','luân canh',v)],
     ['Bồi đất',v.mulch===2?'Vụ tới thu thêm 50%, làm tròn xuống từng loại.':v.mulch?'Vụ tới sẽ vùi hết để bón cho vụ sau.':'Bỏ một vụ thu để vụ kế tiếp tăng 50% sản lượng.',
       command('hvMulch',v.mulch===2?'Đã bồi đất':v.mulch?'Hủy bồi đất':'Vùi vụ tới',v.mulch<2,()=>{v.mulch=1-v.mulch})]
   ]
 }
 function animals(v){
   return [
     ['Lương khô · '+v.rations+'/3 lứa','Chỉ dùng khi thiếu gạo. Một phần nuôi trọn một lứa, giữ nguyên sản lượng.',command('hvRation','Gói 3 phần',!v.rations,()=>{v.rations=3},[0,4,1])],
     ['Thả rừng','Đàn thú tự kiếm ăn, mỗi lứa chỉ thu 1 linh tủy. Giữ lại toàn bộ gạo và lương khô.',toggle('graze','thả rừng',v)]
   ]
 }
 function jar(v){
   const count=v.jar===5?2:1;
   return [['Chum ủ đan'+(v.jar?' · '+(v.jar-1)+'/4 năm':''),'Rút sau 2 năm trong giới được 1 linh đan, đợi đủ 4 năm được 2. Không tăng Đan điển.',
     v.jar?command('hvDecant','Rút '+count+' linh đan',v.jar>=3,()=>{v.jar=0;s.pill+=count}):
       command('hvJar','Ủ một chum',true,()=>{v.jar=1},[0,8,2])]]
 }
 function ward(v){
   const goods=['vật tư','gạo linh','dược liệu','linh tủy'];
   return [
     ['Ấn kho',v.seal?'Đã cất riêng tối đa 20 '+goods[v.seal-1]+' cho kiếp tới.':'Dùng 2 dược liệu để giữ tối đa 20 đơn vị một loại khi vỡ trận. Ấn tan sau một kiếp.',
       ...goods.map((name,i)=>command('hvSeal:'+i,'Giữ '+name,!v.seal,()=>{v.seal=i+1},[0,0,2]))],
     ['Hứng lôi','Giảm 12 điểm phòng thủ (tối thiểu còn 1), khiến lôi linh mạnh hơn hoặc giảm cơ hội qua đại kiếp. Nếu thắng, nhận gấp đôi linh tủy. Chỉ áp dụng cho kiếp tới.',toggle('storm','hứng lôi',v)]
   ]
 }
 function villages(v,w){
   if(!w.homes.length)return [];
   return [
     ['Chia lương','Khi thiếu gạo, ưu tiên thôn làm việc theo thứ tự từ thôn 1. Chỉ những thôn hết phần mới nghỉ.',toggle('share','chia lương',v)],
     ['Chợ phiên'+(v.fair?' · Còn '+v.fair+' năm':''),'Trong 3 năm trong giới, mỗi thôn làm việc mang về 2 linh thạch mỗi năm thay cho nguyện lực. Từ đường cũng tạm ngừng góp nguyện lực.',
       command('hvFair','Mở chợ · 4 nguyện lực',!v.fair&&w.faith>=4&&w.homes.some(Boolean),()=>{w.faith-=4;v.fair=3})]
   ]
 }
 function trade(v,w){
   return [['Ghép hàng','Gửi thêm một kiện theo đoàn đang đi. Lúc về nhận 6 dược liệu cùng phần thưởng của tuyến.',
     command('hvCargo',v.cargo?'Đã gửi kiện':w.trip?'Gửi thêm hàng':'Cần đoàn đang đi',!!w.trip&&!v.cargo,()=>{v.cargo=true},[6,6,0,1])]]
 }
 function laws(w){
   const a=w.law;
   if(!a)return [];
   return [['Chuyển pháp','Đổi pháp tắc đầu tiên, mất 2 nguyện lực và 1 năm hiệu lực bên ngoài. Cần còn ít nhất 2 năm.',
     ...InnerWorld.lawNames().map((name,i)=>command('hvShift:'+i,'Đổi sang '+name,a.left>1&&w.faith>=2&&!InnerWorld.law(i),()=>{
       w.faith-=2;a.left--;a.id=i
     }))]]
 }
 function stars(v,w){
   const left=['Gạo linh','Tử sâm','Thanh trúc'].filter((_,i)=>!(v.harvest&(1<<i)));
   return [['Lễ tam cốc',v.sky?'Còn '+v.sky+' năm trong giới. Cần thu '+left.join(', ')+'.':
     'Cần thắp ít nhất 1 sao. Thu đủ ba loại cây trong 10 năm trong giới để nhận 5 tinh sa, kho tối đa 30. Vụ bị vùi không tính. Quá hạn sẽ mất lễ vật.',
     command('hvOffer',v.sky?'Đang dâng lễ':'Dâng 3 tinh sa',!v.sky&&w.stars.length>0&&w.dust>=3,()=>{v.sky=10;w.dust-=3})]]
 }
 function options(h,v,page){
   const w=h.world;
   if(page===0)return villages(v,w);
   if(page===1)return trade(v,w);
   if(page===2)return laws(w);
   if(page===3)return stars(v,w);
   return [fields,animals,jar,ward][page-4](v)
 }
 function panel(h,page){
   const rows=options(h,h.steward||blank(),page);
   return rows.map(([heading,desc,...buttons])=>'<div class="hvSteward"><div><b>'+heading+'</b><small>'+desc+'</small></div><div>'+
     buttons.map(b=>btn(b.id,b.label+(b.fee.length&&buttons.length===1?'<small>'+Haven.describe(b.fee)+'</small>':''),'','',!b.enabled)).join('')+'</div></div>').join('')
 }
 function go(h,id,i,page){
   const v=h.steward||blank();
   for(const [heading,,...buttons] of options(h,v,page)){
     const key=Number.isNaN(i)?id:id+':'+i;
     const b=buttons.find(b=>b.id===key);
     if(!b?.enabled)continue;
     Haven.consume(b.fee);b.act();h.steward=v;
     const line=b.label+(b.fee.length?' · '+Haven.describe(b.fee):'');
     log(heading,line);notify(line);return true
   }
   return false
 }
 return {valid,reap,feed,afterSeason,protect,settle,delivery,panel,go}
})();

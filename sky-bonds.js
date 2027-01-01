'use strict';
const SkyBonds=(()=>{
 // Inventory IDs from Stock. Each friend carries a specialty and a natural treasure.
 const supplies=[4,7,1,5,18,9,15,16,17,19],treasures=[14,10,13,3,21];
 const known=n=>sane(n,SkyRace.names.length);
 const affinity=n=>s.skyBonds?.friends[n]?.points||0;
 const inYear=x=>x?.year===s.age;
 const ally=()=>inYear(s.skyBonds)?s.skyBonds.ally:-1;
 const spent=()=>inYear(s.skyBonds)&&s.skyBonds.used;
 const stranger=()=>({points:0,talk:-1,trade:-1});
 function valid(r){
   const x=r.skyBonds;
   if(x===undefined)return true;
   const year=n=>n===-1||sane(n,r.age+1);
   if(!x||!year(x.year)||typeof x.used!=='boolean'||!Array.isArray(x.friends)||!SkyRoster.validCount(x.friends.length))return false;
   if(!Array.from(x.friends).every(f=>f&&sane(f.points,4)&&year(f.talk)&&year(f.trade)&&
     (f.points>0)===(f.talk>=0)&&(f.trade===-1||f.points===3&&f.trade>=f.talk)))return false;
   if(x.ally===-1)return !x.used||x.year>=0&&x.friends.some(f=>f.points>=2);
   return known(x.ally)&&!x.used&&x.year>=0&&x.friends[x.ally]?.points>=2
 }
 function assist(b,notes){
   const n=ally();
   if(!known(n)||spent()||b.rival===n||b.name===SkyRace.names[n])return 0;
   s.skyBonds.used=true;
   s.skyBonds.ally=-1;
   notes.push(SkyRace.names[n]+' trợ chiến +'+s.atk);
   return s.atk
 }
 function offer(n,k){
   const id=k?treasures[n%treasures.length]:supplies[SkyRoster.path(n)];
   const item=Stock.reward(id),qty=s.storage.count[id],price=item.price;
   const buy=item.lock||(s.coin<price?'Thiếu '+(price-s.coin)+' linh thạch':'');
   const sell=!qty?'Chưa có':s.storage.kept?.includes(-1-id)?'Đã giữ lại':'';
   return {id,item,qty,price,resale:Math.floor(price*.65),buy,sell}
 }
 const buyPrice=Ferry.rate,sellPrice=Ferry.rate;
 function jadeQuote(n){
   const p=SkyPractice.student(n),wait=(s.skyPractice?.traded??-1);
   const lock=!Ferry.active()||p.level<4?'Cả hai cần đạt bậc 5.':
     wait>=0&&s.age-wait<6?'Còn '+(6+wait-s.age)+' năm mới đổi ngọc với tri kỷ được.':'';
   const buy=lock||(!p.jade?'Đối phương hết ngọc':p.coin+buyPrice>=1000000?'Túi tiền đối phương đầy':
     Ferry.balance()>=999999?'Túi ngọc đầy':s.coin<buyPrice?'Thiếu '+(buyPrice-s.coin)+' linh thạch':'');
   const sell=lock||(!Ferry.balance()?'Chưa có ngọc':p.jade>=999999?'Đối phương đầy ngọc':
     p.coin<sellPrice?'Đối phương thiếu linh thạch':!Number.isSafeInteger(s.coin+sellPrice)?'Túi tiền đầy':'');
   return {p,buy,sell}
 }
 function jadeTrade(n,selling,f){
   const {buy,sell}=jadeQuote(n),lock=selling?sell:buy;
   if(lock)return lock;
   const a=SkyPractice.init(),p=a.pupils[n],delta=selling?sellPrice:-buyPrice;
   if(selling)s.ferry.jade--;else Ferry.topUp(Ferry.balance()+1);
   p.jade+=selling?1:-1;
   s.coin+=delta;p.coin-=delta;
   f.trade=a.traded=s.age;
   return (selling?'Đã bán':'Đã mua')+' 1 Thiên ngọc · '+(selling?'+':'−')+Math.abs(delta)+' linh thạch. Còn '+Ferry.balance()+' ngọc.'
 }
 function trade(n,k,selling,f){
   if(f.points<3||!sane(k,3))return 'Cần 3 hảo cảm để giao dịch.';
   if(f.trade===s.age)return 'Năm nay hai người đã giao dịch.';
   if(k===2)return jadeTrade(n,selling,f);
   const {id,item,price,resale,buy,sell}=offer(n,k);
   const lock=selling?sell:buy;
   if(lock)return lock;
   if(selling)s.storage.count[id]--;
   else item.add();
   const delta=apply({coin:selling?resale:-price});
   f.trade=s.age;
   return (selling?'Đã bán ':'Đã mua ')+item.name+' · '+delta
 }
 function go(id,i,n){
   if(!known(n)||s.battle||!alive())return 'Chưa thể gặp mặt.';
   const x=s.skyBonds||{friends:[],year:-1,ally:-1,used:false},f=x.friends[n]||stranger(),name=SkyRace.names[n];
   if(id==='skyBondBuy'||id==='skyBondSell')return trade(n,i,id==='skyBondSell',f);
   if(i!==n)return 'Hãy chọn lại Thiên kiêu.';
   if(id==='skyBondTalk'){
     if(f.talk===s.age||f.points===3)return 'Hảo cảm không đổi.';
     while(x.friends.length<SkyRace.names.length)x.friends.push(stranger());
     x.friends[n]=f;
     s.skyBonds=x;
     f.talk=s.age;
     f.points++;
     return ['Đã kết bạn với '+name+'.',name+' đã nhận lời cùng ngươi xuất chiến khi được mời.',name+' sẵn lòng giao dịch cùng ngươi.'][f.points-1]
   }
   if(id==='skyBondCancel'&&ally()===n){
     x.ally=-1;
     return 'Đã hủy hẹn với '+name+'.'
   }
   if(id!=='skyBondInvite'||f.points<2||spent()||ally()!==-1)return 'Chưa thể hẹn trợ chiến.';
   x.year=s.age;
   x.ally=n;
   x.used=false;
   return name+' sẽ trợ chiến trong trận tới năm nay.'
 }
 function counter(n,k){
   const {item,qty,price,resale,buy,sell}=offer(n,k);
   return '<div class="skyBondLot"><span>'+(k?'Thiên tài địa bảo':'Vật phẩm')+' · Có '+qty+'</span><b>'+item.name+'</b><span>'+item.detail+'</span>'+
      btn('skyBondBuy:'+k,'Mua · '+price,'','',!!buy)+btn('skyBondSell:'+k,'Bán · '+income(resale),'','',!!sell)+
      (buy||sell?'<small>'+[buy,sell].filter(Boolean).join(' · ')+'</small>':'')+'</div>'
 }
 function jadeCounter(n){
   if(!Ferry.active())return '';
   const {p,buy,sell}=jadeQuote(n);
   return '<div class="skyBondLot"><b>Thiên ngọc · Có '+Ferry.balance()+'</b><small>Tri kỷ có '+p.jade+' ngọc và '+p.coin+' linh thạch. Mỗi 6 năm đổi 1 viên, tính chung mọi tri kỷ.</small>'+
    btn('skyBondBuy:2','Mua · '+buyPrice,'','',!!buy)+btn('skyBondSell:2','Bán · '+sellPrice,'','',!!sell)+
    (buy||sell?'<small>'+[...new Set([buy,sell])].filter(Boolean).join(' · ')+'</small>':'')+'</div>'
 }
 function panel(n){
   const f=s.skyBonds?.friends[n],p=affinity(n),talked=f?.talk===s.age,a=ally();
   const talk=p===3?'':btn('skyBondTalk:'+n,talked?'Năm sau trò chuyện':p?'Luận đạo · +1':'Kết bạn · +1','','primary',talked);
   const invite=p<2?'<small>2 điểm mở trợ chiến</small>':spent()?'<small>Đã trợ chiến năm nay</small>':a!==-1&&a!==n?'Đã hẹn '+SkyRace.names[a]:
     (a===n?btn('skyBondCancel:'+n,'Hủy hẹn trợ chiến'):btn('skyBondInvite:'+n,'Hẹn trợ chiến'))+
     '<small>Hợp kích +'+s.atk+' ở đòn đầu trận tới, trừ khi đấu với người đã hẹn. Một trận mỗi năm, hẹn hết hạn cuối năm.</small>';
   const shop=p<3?'<small>3 điểm mở giao dịch</small>':f.trade===s.age?'<small>Đã giao dịch · Hẹn năm sau</small>':
     '<b>Giao dịch · Có '+s.coin.toLocaleString('vi-VN')+' linh thạch</b><small>Mua hoặc bán 1 món mỗi năm với mỗi người. Giá tính bằng linh thạch.</small>'+jadeCounter(n)+'<div class="skyBondLots">'+counter(n,0)+counter(n,1)+'</div>';
   return '<section class="skyBonds"><b>Hảo cảm '+p+'/3 · '+['Chưa quen','Bằng hữu','Đồng hành','Tri kỷ'][p]+'</b>'+talk+invite+shop+'</section>'
 }
 return {valid,panel,go,assist,affinity}
})();

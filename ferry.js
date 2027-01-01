'use strict';
// A realm-gated purse for the current life. Reading the balance never creates a grant.
const Ferry=(()=>{
 const rate=10000;
 const fmt=n=>n.toLocaleString("vi-VN");
 const active=()=>s.level>=4;
 const balance=()=>s.ferry?.jade??0;
 const purse=()=>s.ferry??={jade:0,sailed:-1,traded:-1,choices:[]};
 function valid(r){
   const f=r.ferry;
   if(f===undefined)return true;
   const date=a=>a===-1||Number.isInteger(a)&&a>=16&&a<=r.age;
   return r.level>=4&&!!f&&sane(f.jade,1000000)&&date(f.sailed)&&date(f.traded)&&sane(f.nextStory??0,FerryTale.work.length)&&
     Array.isArray(f.choices)&&f.choices.length<=r.level-3&&f.choices.every(n=>n===0||n===1)&&
     (f.sailed!==-1||!f.choices.length&&f.traded===-1)
 }
 const outOfRoom=()=>balance()>=999999;
 const wait=(age,interval)=>age==null||age===-1?0:Math.max(0,age+interval-s.age);
 const nextTrip=()=>wait(s.ferry?.sailed,8-s.level);
 const nextTrade=()=>wait(s.ferry?.traded,6);
 const started=()=>s.ferry?.sailed>=0;
 const wallet=(jade=active(),className='',help=false)=>tradeWallet(jade?[['jade',balance(),'Thiên ngọc']]:[],className,help);
 const costText=(coin,jade)=>[coin?coin+' linh thạch':'',jade?jade+' Thiên ngọc':''].filter(Boolean).join(' và ')||'0 linh thạch';
 // In high realms part of a premium quote is payable in jade, before bulk discounts.
 function price(id,gear,base){
   const premium=id===Stock.longevityId||Stock.remedies.includes(id)&&id!==0||id===204||
     gear!=null&&Gear.items[gear][2]>=3;
   if(!active()||!premium)return {coin:base,jade:0};
   const jade=Math.max(1,Math.floor(base/rate));
   return {coin:base<rate?0:base-jade*rate,jade}
 }
 function survey(){
   if(!active())return '';
   const done=Atlas.news().filter(x=>x.done).length;
   return done>=2?'Sổ hai miền · Đã khép sổ kỳ này':'Sổ hai miền · '+done+'/2 vùng · Đủ hai sự kiện trong kỳ nhận 1 Thiên ngọc'
 }
 function topUp(n){
   if(active()&&sane(n,1000000))purse().jade=Math.max(balance(),n)
 }
 function surveyReward(){
   if(!active()||s.atlas21.taken.length!==2||outOfRoom())return '';
   purse().jade++;
   return ' · Sổ hai miền · Thiên ngọc +1'
 }
 function entry(){
   if(!active())return '';
   const tip=!started()?'Chèo chuyến đầu · 1 năm · +1 Thiên ngọc':
     nextTrip()?'Chuyến sau còn '+nextTrip()+' năm':'Đang tuyển người chèo đò';
   return btn('ferryOpen','<span><b>Bến Vô Nhật</b><small>'+tip+'</small></span><strong>'+balance()+' Thiên ngọc</strong>','shard','ferryGate')
 }
 function lock(action){
   if(outOfRoom())return 'Túi ngọc đã đầy';
   if(action==='trip'&&Road.compulsory())return 'Hãy giải quyết biến cố trước';
   if(action==='trip')return nextTrip()?'Còn '+nextTrip()+' năm':'';
   if(!started())return 'Hãy chèo chuyến đầu';
   if(nextTrade())return 'Còn '+nextTrade()+' năm';
   return s.coin<rate?'Thiếu '+fmt(rate-s.coin)+' linh thạch':''
 }
 function stand(){
   const trip=lock('trip'),trade=lock('trade');
   const first=!started()?'<div class="ferryText"><p>'+tint(FerryTale.intro)+'</p></div>':'';
   return first+'<div class="ferryActions">'+
     btn('ferryTrip','<b>Chèo đò · +1 Thiên ngọc</b><small>Đi 1 năm · '+(trip||'Mỗi '+(8-s.level)+' năm một chuyến')+'</small>','boat','',!!trip)+
     btn('ferryTrade','<b>Đổi '+fmt(rate)+' linh thạch lấy 1 Thiên ngọc</b><small>'+(trade||'Mỗi 6 năm một lần · Đổi ngay')+'</small>','coin','',!!trade)+
     '</div><p class="ferryNote">'+survey()+' · Kỳ mới sau '+Atlas.left()+' năm.</p>'+
     '<details><summary>Dùng Thiên ngọc ở đâu?</summary><p>Vào Chuyện bến để khám phá bí cảnh. Chọn Đổi hàng để lấy trứng linh thú và tiếp tế Phúc địa. Ở Phường thị, dùng ngọc mua ba loại đan quý, nhẫn trữ vật Thiên phẩm và các món từ Thiên phẩm trở lên như trang bị, trứng, bản vẽ.</p></details>'
 }
 const rewards=[[60,8],[100,12],[160,18]];
 function tint(text){
   return esc(text).replace(/(Bà Mận|bà Mận|Tín|Nhi)|(Đáy Ngày|ba tiếng|đổi canh|một nhịp cầu)/gu,(word,person)=>person?'<strong>'+word+'</strong>':'<em>'+word+'</em>')
 }
 function story(){
   const choices=s.ferry?.choices||[],i=choices.length;
   const c=FerryTale.chapters[i];
   const previous=choices.map((v,j)=>{
     const chapter=FerryTale.chapters[j],o=chapter.options[v];
     return '<details><summary>'+esc(chapter.title)+'</summary><p>'+esc(chapter.text)+'</p><b>'+esc(o.label)+'</b><p>'+esc(o.result)+'</p></details>'
   }).join('');
   if(!c)return '<div class="ferryText"><h3>Chuyến đò sau cùng</h3><p>'+esc(FerryTale.ending(choices))+'</p></div>'+previous;
   const stage=i+5;
   if(!started()||s.level+1<stage)return '<p>'+(!started()?'Chèo chuyến đầu để nghe chuyện người giữ bến.':'Đạt bậc '+stage+'/7 để đọc tiếp.')+'</p>'+previous;
   const price=i+1,poor=balance()<price;
   return '<div class="ferryText"><small>HỒI '+price+' / 3 · MỖI LỐI TỐN '+price+' THIÊN NGỌC</small><h3>'+esc(c.title)+'</h3><p>'+tint(c.text)+'</p></div>'+
     (poor?'<p class="ferryNote">Thiếu '+(price-balance())+' Thiên ngọc. Ngươi có thể quay lại sau.</p>':'')+
     '<div class="ferryActions">'+c.options.map((o,k)=>btn('ferryChoose:'+(2*i+k),'<b>'+esc(o.label)+'</b><small>−'+price+' Thiên ngọc · +'+rewards[i][k]+(k?' linh tủy':' sinh lực tối đa')+'</small>',k?'leaf':'mountain','',poor||k===1&&Haven.init().store[3]+rewards[i][1]>=1000000)).join('')+'</div>'+previous
 }
 function goods(){
   const h=Haven.init(),w=h.world;
   return [
     ['Gỗ trầm và tủy đá',1,'+12 vật tư · +5 linh tủy',h.store[0]+12>=1000000||h.store[3]+5>=1000000?'Kho đầy':'',()=>{h.store[0]+=12;h.store[3]+=5},4],
     ['Hương định thần',1,'Hồi đầy linh tức',Spirit26.energy()>=Spirit26.cap()?'Linh tức đã đầy':'',()=>{s.spirit26.q=Spirit26.cap()},5],
     ['Cát sông trời',2,'+2 tinh sa',w.dust>28?'Kho cần hai chỗ trống':'',()=>{w.dust+=2},6],
     ['Trận kỳ hộ giới',2,'Dựng ngay 1 tầng hộ trận · Tối đa 3 tầng',h.ward>=3?'Hộ trận đã đầy':'',()=>{h.ward++},4],
     ...Companions.offers()
   ]
 }
 function shop(){
   return '<p>Dùng Thiên ngọc đổi trứng. Vào Nuôi thú để ấp từ 10 đến 50 năm. Mỗi loài chỉ giữ một con.</p><div class="ferryActions">'+goods().map(([name,cost,desc,reason,,level,pet],i)=>{
     const why=s.level<level?'Mở ở bậc '+(level+1)+'/7':reason||(balance()<cost?'Thiếu '+(cost-balance())+' viên':'');
     return btn('ferryBuy:'+i,(pet?Gear.gem(4,pet):'')+'<b>'+name+' · '+cost+' Thiên ngọc</b><small>'+desc+(why?' · '+why:'')+'</small>',['bag','leaf','shard','mountain'][i],'',!!why)
   }).join('')+'</div>'
 }
 let page=0;
 function open(i,notice=''){
   page=i;modal='ferry';
   const tabs=['Đò ngang','Chuyện bến','Đổi hàng'].map((t,j)=>'<button data-do="ferryPage:'+j+'" aria-pressed="'+(page===j)+'">'+t+'</button>').join('');
   dlg.innerHTML=`<section class="ferry" aria-labelledby="ferryTitle">
     <header><div><small>PHƯỜNG THỊ · BẬC ${s.level+1}/7</small><h2 id="ferryTitle">Bến Vô Nhật</h2></div>${ib('close','close','Đóng')}</header>
     ${wallet(true,'ferryPurse')}
     <nav>${tabs}</nav>${notice?'<p class="ferryNote" role="status">'+esc(notice)+'</p>':''}
     ${[stand,story,shop][i]()}</section>`;
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=0;
   const root=dlg.querySelector('.ferry');
   root.querySelector('[aria-pressed=true]').focus({preventScroll:true});
   const text=root.querySelector('.ferryText');
   if(text)Reading.reveal([...text.children],{start:performance.now(),done:false},text)
 }
 function finish(title,body){
   dlg.close();log(title,body);
   s.outcome16={t:title,body};save();render()
 }
 function choose(id){
   const f=s.ferry,i=f?.choices.length,k=id%2;
   if(!started()||!sane(id,6)||Math.floor(id/2)!==i||s.level<i+4||balance()<i+1)return;
   const h=Haven.init(),n=rewards[i][k];
   if(k&&h.store[3]+n>=1000000)return;
   const chapter=FerryTale.chapters[i],o=chapter.options[k];
   f.jade-=i+1;f.choices.push(k);
   if(k)h.store[3]+=n;
   else{s.max+=n;s.hp+=n}
   const end=i===2?' '+FerryTale.ending(f.choices):'';
   finish(chapter.title+' · '+o.label,o.result+end+' • Thiên ngọc −'+(i+1)+' • '+(k?'Linh tủy':'Máu tối đa')+' +'+n+(k?'':' • Sinh lực +'+n))
 }
 function go(id,i,tab){
   if(!id.startsWith('ferry'))return false;
   if(!active()||!alive()||s.battle||s.outcome16||s.victory18||!['work','market'].includes(tab))return true;
   if(id==='ferryOpen'&&!dlg.open){open(0);return true}
   if(!dlg.open||modal!=='ferry')return true;
   if(id==='ferryPage'&&sane(i,3)){if(page!==i)open(i);return true}
   if(page===1&&id==='ferryChoose'){choose(i);return true}
   if(page===0&&id==='ferryTrip'&&!lock('trip')){
     const first=!started(),f=purse();
     f.sailed=s.age;f.jade++;
     dlg.close();
     const text=first?FerryTale.first:FerryTale.work[f.nextStory??0];
     if(!first)f.nextStory=((f.nextStory??0)+1)%FerryTale.work.length;
     Life.year(first?'Chuyến đò đầu tiên':'Chèo đò ở Bến Vô Nhật',text+' • Thiên ngọc +1'+(first?' • Trở lại Bến Vô Nhật → Chuyện bến để chọn lối đi.':''));
     Desk.refresh(true);return true
   }
   if(page===0&&id==='ferryTrade'&&!lock('trade')){
     const done=tradeOnce(()=>{
       s.coin-=rate;s.ferry.jade++;s.ferry.traded=s.age;
       const t='Đổi ngọc ở Bến Vô Nhật',body='Chủ đò cân đủ linh thạch, ghi tuổi ngươi vào sổ rồi đặt một viên ngọc lên đĩa cân. • Linh thạch −'+rate+' • Thiên ngọc +1';
       log(t,body);s.outcome16={t,body};return true
     });
     if(done){dlg.close();render()}
   }
   if(page===2&&id==='ferryBuy'){
     const stock=goods();
     if(!sane(i,stock.length))return true;
     const [name,cost,desc,why,use,level,pet]=stock[i];
     if(s.level>=level&&!why&&balance()>=cost){
       const received=use();
       if(pet&&!received)return true;
       purse().jade-=cost;
       const note=(pet?received:desc)+' · Thiên ngọc −'+cost;
       log(name,note);save();render();open(2,name+' · '+note)
     }
   }
   return true
 }
 return {rate,active,balance,topUp,valid,entry,price,costText,wallet,go,survey,surveyReward}
})();

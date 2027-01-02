'use strict';
const SecretStudy=(()=>{
 const arts=SecretArts;
 const fee=()=>Math.min(7,Spirit26.cap());
 const reason=()=>s.age+1>=Stats.life()?'Không đủ thọ nguyên':Spirit26.energy()<fee()?'Thiếu '+(fee()-Spirit26.energy())+' linh tức':'';
 const cost=()=> '1 năm · '+fee()+' linh tức';
 function recipes(){
   return '<details><summary>Tra 25 Bí Pháp theo hệ chính và phụ</summary>'+arts.elements.map((e,j)=>
     '<details><summary>Tu chính hệ '+e+'</summary>'+arts.elements.map((side,k)=>
      '<p>Phụ '+side+' · <b>'+arts.names[j*5+k]+'</b><br>'+arts.describe(j*5+k)+'</p>').join('')+'</details>').join('')+'</details>'
 }
 function challenge(v){
   const tier=v.tier||0,price=100*(tier+1),round=(v.waves||0)+1;
   const locked=[s.dao.main,s.dao.second].some(i=>s.dao.books[i].r<=tier);
   const reason=locked?'Cả hai Công pháp cần đạt '+Dao.ranks[tier+1]:s.coin<price?'Thiếu '+(price-s.coin)+' linh thạch':'';
   return {tier,price,round,reason}
 }
 function training(v,id){
   const tier=v.tier||0;
   const current='<b>Đã lĩnh ngộ · Cấp '+(tier+1)+'/5</b>';
   if(tier===4)return current+' · Viên thành';
   const c=challenge(v);
   return current+'<details><summary>Xem cấp '+(tier+2)+'</summary><p>'+arts.describe(id,tier+1)+'</p></details>'+
     '<small>Vượt '+arts.waves+' đợt để tăng cấp. Mỗi đợt '+BookStorm.beats+' nhịp, cần trên '+BookStorm.threshold+'/'+BookStorm.max+' điểm. Giữ từng đợt đã qua.</small>'+
     btn('secretRise'+(id<25?'':':'+id),'Đợt '+c.round+'/'+arts.waves+' · '+c.price+' linh thạch','mountain','primary',!!c.reason)+
     (c.reason?'<small>'+c.reason+'</small>':'')
 }
 function rise(v,key){
   if(!v?.done||v.tier===4||dlg.open||Road.compulsory())return;
   const {tier,price,round,reason}=challenge(v);
   if(reason)return;
   const name=arts.title(key),label=name+' · Đợt '+round+'/'+arts.waves;
   const timing=BookStorm.timing({r:tier});
   askGame(label+'?',price+' linh thạch mỗi lần thử. Chạm khi hai vòng trùng khít hoặc hiện “Bấm”. Cần trên '+BookStorm.threshold+'/'+BookStorm.max+' điểm. Trượt, đóng hoặc tải lại mất phí đợt này. Các đợt đã vượt vẫn được giữ.','Bắt nhịp',()=>{
     if(!alive()||s.battle||s.outcome16||s.victory18||!Desk.is('manual')||dlg.open||Road.compulsory()||lesson(key)!==v)return;
     const now=challenge(v);
     if(now.reason||tier!==now.tier||round!==now.round)return;
     s.coin-=price;
     log('Luyện Bí pháp · '+label,'Đã trả '+price+' linh thạch. Đợt này chưa hoàn tất.');
     const entry=s.log[0];
     save();render();
     modal='secretRise';dlg.innerHTML=BookStorm.arena(label);dlg.showModal();
     BookStorm.play(timing,result=>{
       if(lesson(key)!==v)return;
       dlg.close();
       const complete=result.won&&round===arts.waves;
       if(complete){v.tier=tier+1;delete v.waves}
       else if(result.won)v.waves=round;
       const verdict=complete?name+' lên cấp '+(tier+2):result.won?'Đã vượt đợt '+round:'Chưa vượt đợt '+round;
       entry.body=verdict+' · '+result.total+'/'+BookStorm.max+' điểm · −'+price+' linh thạch';
       Desk.refresh();notify(entry.body);
       document.querySelector('[data-do="secretRise"]')?.focus({preventScroll:true})
     })
   })
 }
 const sizeOptions=[2,3,4,5,6].map(n=>'<option value="'+n+'">'+n+' bộ</option>').join('');
 let room=0,size='',filter=0;
 function nav(){
   return '<div class="secretRooms" role="group" aria-label="Bí Pháp">'+['Chiêu gốc','Lĩnh ngộ tổ hợp','Xếp xuất trận'].map((name,i)=>
     '<button data-do="secretRoom:'+i+'" aria-pressed="'+(room===i)+'">'+name+'</button>').join('')+'</div>'
 }
 function missing(chain){
   const ids=Dao.active();
   if(!chain.support){
     const count=Math.min(5,chain.size)-new Set(ids.map(Dao.elementId)).size;
     return count>0?'Cần thêm '+count+' hệ khác':'Cần thêm '+(chain.size-ids.length)+' bộ'
   }
   const rank=chain.size-2,trained=id=>s.dao.books[id].r>=rank;
   if(!ids.slice(0,2).every(trained))return 'Nâng chính và phụ tới '+Dao.ranks[rank];
   const pool=ids.slice(2).filter(trained).map(Dao.elementId);
   const lack=chain.support.filter(e=>{
     const index=pool.indexOf(e);
     if(index<0)return true;
     pool.splice(index,1);return false
   });
   return 'Cần trợ tu '+lack.map(e=>arts.elements[e]).join(' + ')+' từ '+Dao.ranks[rank]
 }
 function pick(){
   const book=app.querySelector('.chainBook');
   if(!book)return;
   let count=0;
   for(const card of book.querySelectorAll('article')){
     card.hidden=!!size&&size!==card.dataset.size||!!filter&&filter!==Number(card.dataset.state);
     if(!card.hidden)count++
   }
   book.querySelector('[role=status]').textContent=count?count+' thế phù hợp':'Không có thế phù hợp. Hãy đổi bộ lọc.'
 }
 if(typeof document!=='undefined')document.addEventListener('change',event=>{
   if(!event.target.matches('.chainBook select'))return;
   if(event.target.name==='chainSize')size=event.target.value;else filter=Number(event.target.value);
   pick()
 });
 function formations(){
   const pair=s.dao.second<0?-1:arts.id();
   let count=0;
   const options=arts.chains.map((chain,i)=>{
     if(chain.support&&pair !==chain.pair)return '';
     const key=arts.names.length+i,ready=arts.known()&&arts.available(chain);
     const needs=chain.size+' bộ · '+(chain.support?
       (chain.support.length?'Trợ tu '+chain.support.map(e=>arts.elements[e]).join(' + '):'Đúng cặp chính phụ'):
       Math.min(chain.size,5)+' hệ');
     const mastery=chain.support?' · Mỗi bộ từ '+Dao.ranks[chain.size-2]:'';
     const record=lesson(key),done=record?.done;
     const study=record?.board?'Tiếp tục · '+record.moves+' lượt':'Lĩnh ngộ · '+cost();
     const lock=!arts.known()?'Cần lĩnh ngộ cặp chính và phụ':!ready?missing(chain):record?.board?'':reason();
     const action=done?btn('secretBag:'+key,SecretDeck.carried().includes(key)?'Đang mang · Đổi chiêu':'Chọn mang theo','book'):
       '<small>Trận đồ · Ít nhất '+(chain.size+1)+' bước trong 7 lượt</small>'+
       btn('secretLearn:'+key,study,'book','primary',!!lock)+(lock?'<small>'+lock+'</small>':'');
     const path=chain.role?chain.role+' · ':'';
     const old=record&&chain.legacySupport?'<small>Cũng nhận bộ trợ tu cũ · '+chain.legacySupport.map(e=>arts.elements[e]).join(' + ')+'</small>':'';
     const state=done?3:ready?1:2,hide=size&&size!==String(chain.size)||filter&&filter!==state;
     if(!hide)count++;
     const label=done?'Đã học':record?.board?'Đang giải':ready?'Đủ công pháp':'Chưa đủ';
     return '<article data-size="'+chain.size+'" data-state="'+state+'"'+(hide?' hidden':'')+'><div class="chainStamp"><span>'+label+'</span><span>'+chain.size+' bộ</span></div><small>'+path+needs+mastery+' · Chờ '+chain.wait+' lượt · Hồi '+chain.delay+' lượt</small><b>'+chain.name+'</b>'+
       old+'<p>'+arts.describe(key,record?.tier)+'</p>'+action+(done&&ready?training(record,key):'')+'</article>'
   }).join('');
   const paths=Dao.active().map((id,i)=>'<span><small>'+(i===0?'Chính':i===1?'Phụ':'Trợ tu')+'</small><b>'+arts.elements[Dao.elementId(id)]+'</b> · '+Dao.ranks[s.dao.books[id].r]+'</span>').join('');
   return '<section class="secretStudy chainBook"><h3>Lĩnh ngộ tổ hợp</h3><div class="chainPath">'+paths+'</div>'+
     '<div class="chainTools"><label>Số công pháp<select name="chainSize"><option value="">Tất cả</option>'+sizeOptions.replace('value="'+size+'"','value="'+size+'" selected')+'</select></label>'+
     '<label>Tiến độ<select name="chainState">'+['Tất cả','Đủ công pháp','Chưa đủ','Đã học'].map((t,i)=>'<option value="'+i+'"'+(filter===i?' selected':'')+'>'+t+'</option>').join('')+'</select></label>'+
     '<small role="status">'+(count?count+' thế phù hợp':'Không có thế phù hợp. Hãy đổi bộ lọc.')+'</small></div>'+
     '<div class="chainRecipes">'+options+'</div>'+
     '<details><summary>Điều kiện ghép</summary><p>Mỗi Bí Pháp cần giải một trận đồ riêng. Học chiêu gốc của cặp chính và phụ trước. Năm tổ hợp cổ tính số hệ khác nhau. Các thế riêng cần đúng hệ và mức tinh thông. Thứ tự trợ tu tùy ý. Đã học xong có thể mang theo dù thay sách. Chỉ đếm lượt của bạn.</p></details>'+
     weaveGuide()+'</section>'
 }
 let guide;
 function weaveGuide(){
   return guide??= '<details><summary>Tra 270 thế theo hệ</summary>'+arts.elements.map((main,i)=>
     '<details><summary>Chính · '+main+'</summary>'+arts.elements.map((side,j)=>
       '<details><summary>Phụ · '+side+'</summary>'+SecretWeaves.filter(a=>a.pair===i*5+j).map(a=>
         '<p><b>'+a.name+'</b> · '+(a.role?a.role+' · ':'')+a.size+' bộ'+(a.support.length?' · Trợ tu '+a.support.map(e=>arts.elements[e]).join(' + '):'')+'</p>').join('')+'</details>'
     ).join('')+'</details>').join('')+'</details>'
 }
 function panel(){
   const load=nav()+(room===0?SecretDeck.bag():'');
   if(room===1&&s.dao.second>=0)return nav()+formations();
   if(s.dao.second<0)return load+'<section class="secretStudy"><h3>Lĩnh ngộ Bí Pháp</h3><p>Học một bộ chính và một bộ phụ để nghiên cứu. Nếu chưa mở Song mạch, xem Kinh nghiệm và tu phụ ở ngăn Công pháp.</p>'+btn('secretShelf:0','Xem công pháp','book','primary')+recipes()+'</section>';
   const v=arts.current(),id=arts.id(),done=v?.done,solve=v?.board;
   const label=done?'Đã lĩnh ngộ':solve?'Giải trận đồ':(v?.years===3?'Lập lại trận':'Nghiên cứu')+' · '+cost();
   return load+'<section class="secretStudy"><small>CHIÊU GỐC　/　'+Dao.names[s.dao.main]+' + '+Dao.names[s.dao.second]+'</small>'+
    '<h3>'+arts.names[id]+'</h3><p>'+arts.describe(id,v?.tier)+'</p>'+
    (done?training(v,id):
      '<div class="row wrap">'+btn('secretWork',label,'book','primary',!solve&&!!reason())+'<span>'+(v?.years||0)+'/3 năm'+(!solve&&reason()?' · '+reason():'')+'</span></div>')+
    '<small>Bí pháp gốc cần đúng cặp và thứ tự. Dùng từ lượt đầu, hồi sau 4 lượt.</small>'+recipes()+'</section>'
 }
 const flip=SecretLessons.flip;
 let puzzling;
 function lesson(key){
   const v=arts.current();
   return key===arts.id()?v:SecretLessons.progress(v,key)
 }
 function learn(key){
   const chain=arts.chains[key-25],v=arts.current(),owner=s;
   if(!chain||!v?.done||dlg.open||Road.compulsory()||!arts.available(chain)||lesson(key)?.done)return;
   if(lesson(key)?.board){draw(lesson(key),key);return}
   if(reason())return;
   const age=s.age;
   askGame('Lĩnh ngộ '+arts.title(key)+'?',cost()+'. Tắt hết đèn trong 7 lượt. Cần ít nhất '+(chain.size+1)+' bước. Đóng bảng giữ thế trận. Hết lượt phải lập lại trận.'+(Haven.imminent()?' Kiếp nạn Phúc địa sẽ đến trong năm nay. ':'')+(Dao.systemWindow()?.warning||''),'Lập trận',()=>{
     if(owner!==s||!alive()||s.battle||s.age!==age||v!==arts.current()||!Desk.is('manual')||!arts.available(chain)||lesson(key)||reason()||!Spirit26.spend(fee()))return;
     const state=(v.forms??={})[key]={};
     SecretLessons.start(state,chain.size);
     Life.year('Lập trận · '+chain.name,'Vào '+RareArts.label()+' → Bí Pháp → Lĩnh ngộ tổ hợp để giải trận đồ của '+chain.name+'.');
     Desk.refresh(true)
   },12)
 }
 function draw(v,key,focus){
   puzzling={key,v};
   modal='secretGrid';
   dlg.innerHTML='<section class="secretPuzzle"><div class="spread"><h2>'+arts.title(key)+'</h2>'+ib('close','close','Để sau')+'</div>'+
     '<p>Tắt hết đèn. Chạm một ô sẽ đảo sáng và tối của ô đó cùng các ô kề trên, dưới, trái, phải.</p>'+
     '<div class="secretGrid">'+Array.from({length:16},(_,i)=>{
       const on=!!(v.board&(1<<i));
       return '<button data-do="secretFlip:'+i+'" aria-pressed="'+on+'" aria-label="Ô '+(i+1)+(on?' sáng':' tối')+'">'+(on?'◆':'◇')+'</button>'
     }).join('')+'</div><b role="status">Còn '+v.moves+' lượt</b><p>Hết lượt cần lập lại trận, tốn '+cost()+'. Đóng để giữ thế trận.</p></section>';
   if(!dlg.open)dlg.showModal();
   if(focus!==undefined)dlg.querySelectorAll('.secretGrid button')[focus].focus({preventScroll:true})
 }
 function press(i){
   if(!dlg.open||modal!=='secretGrid'||!puzzling||!sane(i,16))return;
   const {v,key}=puzzling;
   if(!v.board||v!==lesson(key))return;
   v.board=flip(v.board,i);v.moves--;
   if(v.board&&v.moves){save();draw(v,key,i);return}
   const title=arts.title(key);
   if(!v.board)v.done=true;
   else if(key>=25)delete arts.current().forms[key];
   delete v.board;delete v.moves;dlg.close();puzzling=null;
   log(v.done?'Lĩnh ngộ · '+title:'Trận đồ tan vỡ',v.done?'Đã học '+title+'. Vào '+RareArts.label()+' → Bí Pháp để trang bị ra trận.':'Lập lại trận của '+title+' để thử tiếp. Các chiêu đã học vẫn được giữ.');
   Desk.refresh(true)
 }
 function go(id,i){
   if(id==='secretRoom'){
     if(!alive()||dlg.open||s.battle||s.outcome16||s.victory18||!Desk.is('manual')||!sane(i,3)||Road.compulsory())return true;
     if(i===2)return SecretDeck.go('secretBag',NaN);
     room=i;render();
     app.querySelector('.secretRooms [aria-pressed=true]')?.focus();
     return true
   }
   if(id==='secretShelf'){
     if(!alive()||dlg.open||s.battle||s.outcome16||s.victory18||!Desk.is('manual')||!sane(i,2)||Road.compulsory())return true;
     room=0;size='';filter=0;RareLibrary.select(false,i===1);render();
     app.querySelector('.manualSwitch [aria-pressed="true"]')?.focus();
     return true
   }
   if(!['secretLearn','secretWork','secretFlip','secretRise','secretEquip'].includes(id))return false;
   if(!s||!alive()||s.battle||s.outcome16||s.victory18||!Desk.is('manual')||s.dao.second<0)return true;
   const v=arts.current();
   if(id==='secretEquip'){
     if(!dlg.open&&!Road.compulsory()){
       arts.equip(i);
       const menu=app.querySelector('.chainBook');
       menu?.querySelector('select')?.focus({preventScroll:true})
     }
     return true
   }
   if(id==='secretLearn'){learn(i);return true}
   if(id==='secretRise'){
     const key=Number.isNaN(i)?arts.id():i;
     if(key===arts.id()||arts.chains[key-25]&&arts.available(arts.chains[key-25])){
       if(key>=25)SecretLessons.preserve(v);
       rise(lesson(key),key)
     }
     return true
   }
   if(id==='secretFlip'){press(i);return true}
   if(arts.known())return true;
   if(dlg.open||Road.compulsory())return true;
   if(v?.board){draw(v,arts.id());return true}
   if(reason())return true;
   const owner=s,key=arts.pair(),age=s.age;
   askGame('Nghiên cứu '+arts.names[arts.id()]+'?',cost()+' cho lần này. Sau ba năm, giải trận đồ để lĩnh ngộ. '+(Haven.imminent()?'Kiếp nạn Phúc địa sẽ đến trong năm nay. ':'')+(Dao.systemWindow()?.warning||''),'Nghiên cứu',()=>{
     if(s!==owner||s.age!==age||!alive()||s.battle||s.outcome16||s.victory18||arts.pair()!==key||reason()||!Spirit26.spend(fee()))return;
     const rec=(s.dao.secrets??={})[key]??={years:0};
     rec.years=Math.min(3,rec.years+1);
     if(rec.years===3)SecretLessons.start(rec,2);
     Life.year('Nghiên cứu · '+arts.names[arts.id()],rec.board?'Mười sáu đèn lần lượt bừng lên. Trở lại '+RareArts.label()+' → Bí Pháp để giải trận đồ.':'Hai luồng khí dần hòa nhịp. Đã nghiên cứu '+rec.years+'/3 năm.');
     Desk.refresh(true)
   },12);
   return true
 }
 return {panel,go,flip}
})();

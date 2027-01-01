'use strict';
// Entries belong to one journey slot. Only plain text and chapter choices cross a life boundary.
const NextLife=(()=>{
 const slot=()=>Journeys.index();
 function valid(profile){
   const books=profile.sutra;
   const obj=value=>value!=null&&typeof value==='object'&&!Array.isArray(value);
   const text=value=>typeof value==='string';
   if(books!==undefined&&(!obj(books)||!Object.entries(books).every(([k,b])=>
     /^[0-4]$/.test(k)&&obj(b)&&(b.life==null||sane(b.life,1e7))&&
     (b.pages===undefined||Array.isArray(b.pages)&&b.pages.length===5&&b.pages.every(p=>p&&text(p.title)&&text(p.body)&&text(p.event)))&&
     (b.bowl===undefined||obj(b.bowl)&&sane(b.bowl.first,1e7)&&sane(b.bowl.symbol,3)&&Array.isArray(b.bowl.owners)&&b.bowl.owners.length<=3&&b.bowl.owners.every(o=>o&&text(o.who)&&text(o.mark)))&&
     (b.game===undefined||obj(b.game)&&sane(b.game.stones-4,3)))))return false;
   const chapters=profile.run?.chapters;
   if(chapters===undefined)return true;
   if(chapters?.[288]?.bought!==undefined&&!sane(chapters[288].bought,8))return false;
   if(!obj(chapters)||chapters.life!==undefined&&!sane(chapters.life,1e7)||
      chapters.bound!==undefined&&!['pass','knot'].includes(chapters.bound))return false;
   return Object.entries(chapters).every(([id,x])=>!/^\d+$/.test(id)||obj(x)&&
     (x.result===undefined||text(x.result))&&(!x.history||Array.isArray(x.history)&&x.history.length<=1000))
 }
 const shelf=()=>meta.sutra?.[slot()]||{};
 const life=()=>s.chapters?.life??(shelf().life||0);
 const keep=()=>((meta.sutra??={})[slot()]??={});
 const button=(key,label,off=false)=>'<button data-tale="'+key+'" '+(off?'disabled':'')+'>'+esc(label)+'</button>';
 const choose=(...labels)=>labels.map((t,i)=>button(i,t)).join('');
 const note=t=>'<p>'+esc(t)+'</p>';
 const age=()=>s.age;
 function enter(){
   const archive=keep();
   archive.life=(archive.life||0)+1;
   s.chapters={life:archive.life};
   if(archive.pages?.length){
     const p=archive.pages[2];
     log('Lời người giữ sách','“Ta ở bên kia bến hôm ấy. Trong trang ‘'+p.title+'’, ngươi viết về '+p.event+'. Ta chỉ nhớ người cầm đèn chờ tới sáng.”')
   }
   if(archive.stone)log('Chữ trên bia',archive.stone);
   if(archive.law)log('Lệ bến cũ',archive.law.text);
   if(archive.thread)log('Sợi chỉ nối hai kiếp',archive.thread);
 }
 function leave(){
   const x=s.chapters?.[324];
   if(x?.due&&!x.won){
     x.departed=true;
     keep().absence={...x,friend:x.friendEnd>=x.due};
   }
 }
 const moments=()=>[...s.log,...[
  {age:16,title:'Tên gọi',body:s.name},{age:16,title:'Linh căn',body:roots[s.root][0]},
  {age:16,title:'Quê nhà',body:Birth.originName(s)},{age:s.age,title:'Đường tu',body:Stage27.title()},
  {age:s.age,title:'Hành trang',body:s.coin+' linh thạch'}
 ]];
 function memoir(x){
   const pages=shelf().pages||[],rows=moments();
   const choices=rows.map((r,i)=>'<option value="'+i+'">'+r.age+' tuổi · '+esc(r.title)+'</option>').join('');
   const book=pages.map((p,i)=>button('page'+i,(i+1)+' · '+p.title)).join('');
   if(Number.isInteger(x.open)&&pages[x.open]){
     const p=pages[x.open];
     return '<article class="inkDoor"><h3>'+esc(p.title)+'</h3>'+note(p.event)+note(p.body)+button('back','Khép trang')+'</article>'
   }
   const form=Array.from({length:5},(_,i)=>'<fieldset><legend>Trang '+(i+1)+'</legend><label>Khoảnh khắc<select name="moment'+i+'">'+choices.replace('value="'+i+'"','selected value="'+i+'"')+'</select></label><label>Tên trang<input name="title'+i+'" maxlength="36" value="'+esc(rows[i].title.slice(0,36))+'"></label></fieldset>').join('');
   return book+(alive()?note('Kết kiếp rồi chọn năm khoảnh khắc. Người giữ sách sẽ kể lại trang thứ ba.'):
     x.won?note('Đã đóng sách. Đời sau có thể mở từng trang.'):'<form class="memoPages">'+form+'</form>'+button('write','Đóng sách năm trang'))
 }
 const marks=['Dáng hạc','Bông lúa','Trăng khuyết'];
 function bowlView(){
   const b=shelf().bowl;
   if(!b)return note(life()>1?'Bếp lò cũ vẫn còn. Hãy bắt đầu từ một nắm đất.':'Nặn một chiếc bát dưới hiên, khắc dấu của mình ở đáy.')+choose(...marks);
   const history=Workshop.history(b);
   if(b.end)return history+note(b.end);
   if(b.first===life())return history+note('Hãy tìm lại dấu này ở kiếp sau.');
   if(!b.found)return history+note('Ngoài chợ, người bán cháo lật một chiếc bát cũ. Đáy bát có dấu gì?')+choose(...marks);
   return history+(life()<b.first+2?note('Người bán cháo hẹn gặp ở kiếp thứ ba.'):choose('Trả về lò cũ','Đưa vào nhà trưng bày'))
 }
 function bowl(x,i){
   const a=keep();
   if(!a.bowl){
     a.bowl={first:life(),symbol:i};
     Workshop.stamp(a.bowl,s.name,marks[i]);
     x.result='Đã nung bát. Lửa lò giữ lại một nét '+marks[i].toLowerCase()+'.';return
   }
   const b=a.bowl;
   if(b.end||life()<=b.first)return;
   if(!b.found){
     if(i!==b.symbol){x.result='Nét này thuộc nhà khác. Hãy xem lại dấu đáy bát.';return}
     b.found=true;Workshop.stamp(b,'Bà Tư bán cháo',marks[i]);x.result='Bà Tư kể lại mùa đói, khi một bát cháo được san cho hai người.';return
   }
   if(life()<b.first+2)return;
   b.end=i?'Giữa trăm món ngọc, khách dừng lại trước chiếc bát sành.':'Bát đựng nước cho lứa thợ học nghề mới.';
   Workshop.stamp(b,i?'Nhà trưng bày':'Lò gốm',marks[b.symbol]);x.won=true;x.result=b.end
 }
 // The shared position encodes just three small integers. No hero stats, RNG or wallet.
 const code=x=>'VK'+[x.enemy,x.limit,x.goal].join('');
 function board(x){
   if(!x.limit)return '<label>Mã thử thách<input name="trialCode" maxlength="5" placeholder="VK631" autocomplete="off"></label>'+button('load','Nhập bàn')+
      '<label>Máu địch<select name="enemy"><option>6</option><option>8</option><option>9</option></select></label><label>Số lượt<select name="limit"><option>3</option><option>4</option><option>5</option></select></label>'+choose('Tạo bàn đánh bại','Tạo bàn bắt sống');
   return note('Mã '+code(x)+' · Nhân vật mẫu còn '+x.hp+' máu · Địch '+x.left+' máu · Còn '+x.turns+' lượt. '+(x.goal?'Bắt sống ở đúng 1 máu.':'Đánh cạn máu.'))+
    (x.over?'':choose('Chém −3','Gạt −1','Đỡ và phản −2'))+button('reset','Bàn khác')
 }
 function play(x,k,i){
   if(k==='reset'){for(const key of Object.keys(x))delete x[key];return}
   if(!x.limit){
     const raw=k==='load'?dlg.querySelector('[name=trialCode]').value.trim().toUpperCase():'VK'+dlg.querySelector('[name=enemy]').value+dlg.querySelector('[name=limit]').value+i;
     if(!/^VK[689][345][01]$/.test(raw)){x.result='Mã chưa đúng. Thử VK631.';return}
     const [enemy,limit,goal]=raw.slice(2).split('').map(Number);
     Object.assign(x,{enemy,limit,goal,turns:limit,hp:7,left:enemy,result:''});return
   }
   if(x.over)return;
   x.left-=[3,1,2][i];x.turns--;
   x.won=x.goal?x.left===1:x.left<=0;
   if(!x.won&&i!==2)x.hp-=2;
   x.over=x.won||x.left<=0||x.hp<=0||!x.turns;
   x.result=x.won?'Giải thành công.':x.over?'Thử lại bằng cùng mã.':'Đối thủ phản đòn.'
 }
 function chair(first,other){
   const seat=(person,x)=>'<g transform="translate('+x+' 0)"><path d="M-14 54h28m-25 0v17m22-17v17M-14 54V32" fill="none" stroke="currentColor" stroke-width="3"/>'+
    (person?'<g class="duskGuest"><path class="lastShadow" d="M10 71Q-7 68-18 68L-33 69Q-47 66-47 71T-34 73L-17 74Z" opacity=".4"/><circle cy="23" r="7"/><path d="M-11 53Q-9 12 8 36L15 53Z"/></g>':'<path d="M0 28v7M0 47v5" stroke="currentColor"/><rect class="duskLamp" x="-7" y="34" width="14" height="13" rx="4" fill="#ffe8a0" stroke="#783c21"/><path d="M-3 44Q-5 41 0 36Q6 44 1 45Z" fill="#b05221"/>')+'</g>';
   return '<svg viewBox="0 0 200 78" class="dusk" data-reading-frame fill="currentColor" aria-hidden="true"><circle cx="100" cy="38" r="23" fill="#ffebac"/>'+seat(first,51)+seat(other,149)+'</svg>'
 }
 const law=['Mỗi nhà góp hai đồng giữ cầu.','Mỗi nhà góp một ngày trực đò.'];
 const rules=['Nhà neo người mất tiền thuốc.','Người làm thuê lỡ một ngày chợ.'];
 function view(id,x){
   const a=shelf();
   if(id===319)return memoir(x);
   if(id===320)return bowlView();
   if(id===328)return board(x);
   if(x.won)return id===324?chair(x.first,x.second):'';
   switch(id){
    case 321:{
     const n=a.game?.stones||7;
     if(!a.game)return note('Bàn cờ nhặt sỏi. Để lại một thế cho người đời sau.')+choose('Để 4 quân','Để 5 quân','Để 6 quân');
     if(a.game.life===life())return note('Còn '+n+' quân chờ đời sau.');
     if(x.side==null)return note(n+' quân. Mỗi lượt nhặt 1 hoặc 2. Đối thủ luôn nhặt 1.')+choose('Theo bên cũ · lấy quân cuối','Đổi bên · tránh quân cuối');
     return note('Còn '+x.left+' quân · '+(x.side?'Tránh':'Lấy')+' quân cuối.')+button(0,'Nhặt 1')+button(1,'Nhặt 2',x.left<2)
    }
    case 322:
     if(!a.bridge)return note('Đêm lũ, còn một nhịp cầu sắp gãy.')+button(0,'Vá cầu rồi lặng lẽ rời đi');
     if(a.bridge.life===life())return note('Người ta khắc tên quan huyện lên bia.');
     return note(a.stone||'Dân làng kể quan huyện từng vá cầu.')+(a.stone?'':!x.proof?button(0,'Tìm vết đục dưới dầm'):choose('Đòi lại tên','Giữ lời kể đã an ủi làng'));
    case 323:return !x.choice?note('Chọn một việc thật cho năm tới.')+choose('Làm thuê · 1 năm, +16 linh thạch','Theo thầy · 1 năm, +12 tu vi'):note(x.choice)+button('dream','Sống thử ba năm theo lối kia');
    case 324:
     if(a.absence)return note(a.absence.friend?'Người còn lại đã tới tuổi hẹn.':'Cả hai đã mất trước ngày hẹn.')+(a.absence.friend?choose('Đến thay cả hai','Để ghế trống'):button(0,'Thắp hai đèn'));
     if(!x.due)return age()>=70?note('Người trẻ hơn đã qua tuổi hẹn.'):note('Hẹn người bạn hơn mình hai tuổi ở bến khi ngươi tròn 70.')+choose('Hẹn bác lái đò · thọ 76','Hẹn người ốm · thọ 65');
     return age()<x.due?note('Gặp lại năm 70 tuổi. Còn '+(70-age())+' năm.'):choose('Đến bến','Gửi đèn thay người');
    case 325:return a.forgot?note('Đường tới '+a.forgot.name+' đã nhạt trong trí nhớ.')+(life()>a.forgot.life&&Road.at()===a.forgot.name?button(0,'Nhận lại lối cũ'):''):note('Đổi ký ức về '+Road.at()+' để được nghe người đã khuất lần cuối.')+button(0,'Đổi ký ức');
    case 326:return s.won?note('Hai môn phái kể khác nhau về trận thắng thứ '+s.won+'.')+(x.claim==null?choose('Tin kiếm sư ra tay trước','Tin y sư đỡ đòn đầu'):button(0,'Hỏi người giữ cổng')):note('Hãy thắng một trận trước khi tìm sử quan.');
    case 327:return !a.law?note('Làm quan ở bến. Chọn lệ giữ cầu.')+choose(...law):note(a.law.text)+(a.law.life===life()?'':note(rules[a.law.id])+choose('Xin miễn cho nhà mình','Đổi lệ','Bãi bỏ'));
   }
 }
 function act(id,x,k){
   const a=keep(),i=Number(k);
   if(id===319){
     
     
     if(alive()||x.won||k!=='write')return;
     const form=new FormData(dlg.querySelector('.memoPages')),rows=moments();
     const ids=Array.from({length:5},(_,j)=>Number(form.get('moment'+j)));
     if(new Set(ids).size!==5){notify('Chọn năm khoảnh khắc khác nhau.');return false}
     a.pages=ids.map((n,j)=>({title:form.get('title'+j).trim()||rows[n].title,event:rows[n].title,body:rows[n].body}));
     x.won=true;x.result='Đã chép năm trang.';return
   }
   if(id===328)return play(x,k,i);
   if(x.won||!alive())return;
   if(id===320)return bowl(x,i);
   switch(id){
    case 321:
     if(!a.game){a.game={life:life(),stones:i+4};return}
     if(x.side==null){x.side=i;x.left=a.game.stones;return}
     x.left-=i+1;
     if(x.left>1){x.left--;return}
     x.won=true;x.result=(x.left===x.side?'Ngươi thắng. ':'Đối thủ thắng. ')+(x.left?'Người kia nhặt quân cuối.':'Ngươi đã nhặt quân cuối.');return;
    case 322:
     if(!a.bridge){a.bridge={life:life(),name:s.name};x.result='Bàn tay còn dính nhựa thông.';return}
     if(!x.proof){x.proof=true;x.result='Dưới dầm có tên '+a.bridge.name+' và một mảnh áo thợ.';return}
     a.stone=i?'Bia vẫn ghi tên quan huyện. Mỗi mùa lũ, dân làng lại góp gỗ.':'Bia ghi tên người vá cầu, '+a.bridge.name+'.';
     x.won=true;x.result=a.stone;return;
    case 323:
     if(!x.choice){
       if(s.workshop?.pawn?.due<s.age+1||s.age+1>=Stats.life()){
         notify('Kiểm tra hạn chuộc đồ và thọ nguyên trước khi qua năm.');return false
       }
       x.work=!i;x.choice=i?'Đã theo thầy trong một năm.':'Đã làm thuê một năm.';
       Life.year('Ngã rẽ',x.choice,i?{xp:24}:{coin:20});return
     }
     // A comparison is a projection, never an advance of the actual game clock or RNG.
     const unit=x.work?' tu vi':' linh thạch';
     const yearly=x.work?xpGain(24):income(20);
     const years=[1,2,3].map(n=>(age()+n)+' tuổi · '+yearly*n+unit);
     x.won=true;x.result=x.choice+' Trong mơ, ngươi '+(x.work?'theo thầy':'làm thuê')+
       ' ba năm. Tổng tích lũy giả định từng năm, chưa tính biến cố hay giới hạn tu vi. '+years.join(' → ')+'.';return;
    case 324:
     if(!a.absence&&!x.due){x.due=70;x.friendEnd=i?63:74;x.result='Đã gửi lời hẹn.';return}
     x.first=!a.absence&&!i;x.second=a.absence?!!a.absence.friend&&!i:x.friendEnd>=x.due;
     delete a.absence;x.won=true;
     x.result=x.first&&x.second?'Hai người tóc bạc cùng xuống đò.':x.first||x.second?'Một bóng người, một ngọn đèn trên ghế trống.':'Hai đèn chờ bên bến vắng.';return;
    case 325:
     if(a.forgot){delete a.forgot;x.result='Bước chân đã nhớ đường.';x.won=true;return}
     a.forgot={life:life(),name:Road.at()};x.result='“Con có còn sợ sấm không?” Tiếng mẹ trong mưa. “Lần này con đã biết đốt đèn rồi.”';return;
    case 326:
     if(x.claim==null){x.claim=i;x.result='Lời đồn chưa được xác minh.';return}
     x.won=true;x.result=(x.claim?'Lời y sư trái lời chứng. ':'Lời kiếm sư khớp lời chứng. ')+'Người giữ cổng thấy kiếm rời vỏ trước khi khiên giương lên.';return;
    case 327:
     if(!a.law){a.law={id:i,text:law[i],life:life()};x.result='Đã khắc lệ vào cột cầu.';return}
     if(i===1){a.law.id=1-a.law.id;a.law.text=law[a.law.id];a.law.life=life()}
     if(i===2)delete a.law;
     x.won=true;x.result=['Nhà ngươi được miễn, nhà bên phải góp thay.','Lệ mới · '+a.law?.text,'Dân làng tự nguyện giữ cầu.'][i];return
   }
 }
 function thread(pass){
   const a=keep();
   a.thread=pass?(a.bowl?'Bát cũ đã sang tay. Dưới đáy còn vết son.':'Sợi chỉ son đánh dấu nơi bắt đầu trang mới.'):'Một nút chỉ khép lại trang cũ.';
   s.chapters??={life:life()};s.chapters.bound=pass?'pass':'knot';
   if(!pass)delete a.bowl
 }
 return {valid,enter,leave,view,act,thread,shelf,life}
})();

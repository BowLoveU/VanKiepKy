'use strict';
// Rows use the primary element, columns use the supporting element.
const SecretArts=(()=>{
 const names=[
   'Thiên Nhận Phân Quang','Kiếm Hoa Khai Lộ','Hàn Giang Đoạn Ảnh','Vạn Kiếm Quy Tông','Trấn Sơn Kiếm Ấn',
   'Trúc Diệp Phi Đao','Vạn Mộc Hồi Xuân','Cam Lộ Liên Hoa','Hồng Liên Tái Sinh','Cổ Thụ Bàn Căn',
   'Kính Hồ Tàng Phong','Thanh Tuyền Tẩy Tủy','Trùng Dương Phúc Hải','Vũ Hóa Lôi Đình','Thủy Kính Sơn Thành',
   'Kim Ô Trảm Nguyệt','Phượng Vũ Đốt Rừng','Sương Hỏa Song Luân','Cửu Nhật Phần Thiên','Dung Nham Phá Thành',
   'Địa Mạch Tàng Kiếm','Thần Mộc Trấn Quan','Sơn Hà Đảo Chuyển','Liệt Địa Hồng Lô','Bất Động Tu Di'
 ];
 const elements=['Kim','Mộc','Thủy','Hỏa','Thổ'];
 // Fixed bonuses and their condition share one entry with the recipe shown to the player.
 const forms=[
   {power:420,when:'địch còn đầy máu',test:c=>c.fresh,extra:{power:390}},
   {power:370,heal:14,when:'bạo kích',test:c=>c.critical,extra:{power:240,qi:2}},
   {power:390,when:'mỗi khí có trước khi đánh',scale:c=>c.qi,extra:{power:90}},
   {power:660,when:'dùng cùng Tuyệt kỹ',test:c=>c.move===2,extra:{power:240}},
   {power:350,guard:65,when:'địch có Kính đang chắn',test:c=>c.mirror,extra:{power:350,breakMirror:true}},
   {power:360,poison:3,when:'địch đã trúng độc',test:c=>c.poison,extra:{power:340}},
   {power:260,heal:45,when:'đang đầy máu',test:c=>c.full,extra:{ward:25}},
   {power:290,heal:25,qi:2,when:'có tối đa 1 khí trước đòn',test:c=>c.qi<=1,extra:{guard:70}},
   {power:330,when:'còn tối đa ⅓ máu',test:c=>c.danger,extra:{heal:55,guard:100}},
   {power:290,ward:25,when:'dùng cùng Thủ thế',test:c=>c.move===1,extra:{heal:28,qi:1}},
   {power:320,guard:45,when:'mỗi lượt địch đã đánh, tối đa 5',scale:c=>Math.min(5,c.turns),extra:{power:95}},
   {power:270,heal:22,qi:3,when:'chưa đủ nửa máu',test:c=>c.hurt,extra:{ward:18}},
   {power:360,qi:2,when:'có đủ 5 khí trước đòn',test:c=>c.qi===5,extra:{power:460}},
   {power:400,qi:1,when:'địch đang Cháy hoặc trúng độc',test:c=>c.burn||c.poison,extra:{power:320,guard:50}},
   {power:310,guard:80,when:'có sẵn khiên Đạo đồ',test:c=>c.shield,extra:{power:280,qi:2}},
   {power:410,when:'địch còn tối đa nửa máu',test:c=>c.wounded,extra:{power:500}},
   {power:390,burn:2,when:'địch trên nửa máu',test:c=>!c.wounded,extra:{heal:18,qi:1}},
   {power:430,when:'dùng cùng Xuất chiêu',test:c=>c.move===0,extra:{power:145,guard:55}},
   {power:470,when:'mỗi khí có trước khi đánh',scale:c=>c.qi,extra:{power:110},spend:true},
   {power:350,burn:2,guard:45,when:'địch đã Cháy',test:c=>c.burn,extra:{guard:55,power:220}},
   {power:320,ward:15,when:'địch đánh trước trong trận',test:c=>!c.first,extra:{power:300}},
   {power:280,guard:65,heal:18,when:'còn tối đa ⅓ máu',test:c=>c.danger,extra:{ward:25,qi:2}},
   {power:330,qi:2,when:'máu theo tỉ lệ thấp hơn địch',test:c=>c.behind,extra:{power:210,guard:80}},
   {power:360,ward:20,when:'mỗi phần tư máu đã mất',scale:c=>c.lost,extra:{power:135}},
   {power:230,guard:100,ward:20,when:'dùng cùng Thủ thế',test:c=>c.move===1,extra:{qi:3}}
 ];
 // Legacy formations keep their original eligibility. Later seals also require mastery.
 const chains=[
   {name:'Song Yến Hồi Đăng',size:2,wait:0,delay:4,power:420,qi:1,when:'ra tay trước trong trận',test:c=>c.first,extra:{power:140}},
   {name:'Tam Tuyền Dẫn Ngọc',size:3,wait:1,delay:5,power:580,heal:16,qi:1,when:'chưa đủ nửa máu',test:c=>c.hurt,extra:{ward:15,guard:20}},
   {name:'Tứ Trụ Khóa Sơn',size:4,wait:2,delay:6,power:780,ward:18,guard:55,poison:3,when:'địch còn Kính',test:c=>c.mirror,extra:{breakMirror:true}},
   {name:'Ngũ Sắc Phần Vân',size:5,wait:3,delay:7,power:1020,heal:20,guard:65,qi:2,burn:3,when:'địch đang Cháy',test:c=>c.burn,extra:{power:250}},
   {name:'Lục Hợp Tinh Hà',size:6,wait:4,delay:8,power:1320,heal:25,guard:80,ward:20,qi:3,burn:3,when:'địch còn tối đa nửa máu',test:c=>c.wounded,extra:{power:360,guard:20}},
   ...SecretWeaves
 ];
 const first=names.length,form=k=>k<first?forms[k]:chains[k-first];
 const title=k=>names[k]??form(k).name;
 const amplify=power=>Math.round(power*(15+s.level)/10);
 const waves=10,surge=tier=>300+75*tier;
 // Scale each component once, before counting conditional stacks. The same
 // values feed the description and the actual cast, including capped effects.
 function trained(a,tier){
   if(!tier&&!s.level)return a;
   const move={...a};
   if(a.power)move.power=Math.round(a.power*(1+tier/4));
   if(a.heal)move.heal=a.heal+3*tier+s.level;
   if(a.ward)move.ward=Math.min(25,a.ward+2*tier);
   if(a.guard)move.guard=Math.min(100,a.guard+5*tier);
   if(a.qi)move.qi=Math.min(5,a.qi+Math.ceil(tier/2));
   if(a.extra)move.extra=trained(a.extra,tier);
   return move
 }
 function summary(a){
   return [a.power&&'thêm '+amplify(a.power)+'% công',a.heal&&'hồi '+a.heal+'% máu',a.qi&&'tụ '+a.qi+' khí',
     a.guard&&'giảm '+a.guard+'% đòn tới',a.ward&&'thêm khiên bằng '+a.ward+'% máu tối đa',
     a.poison&&'gây độc '+a.poison+' đòn',a.burn&&'gây Cháy '+a.burn+' đòn',a.breakMirror&&'phá Kính Hồi Quang',
     a.spend&&'tiêu hết khí còn lại'].filter(Boolean).join(', ')
 }
 function describe(id,tier=0){
   const a=trained(form(id),tier);
   return 'Đánh '+summary(a)+'. '+(a.scale?'Với ':'Nếu ')+a.when+', '+summary(a.extra)+'. Khi điều kiện này có hiệu lực và dùng cùng Tuyệt kỹ, cộng thêm '+surge(tier)+'% công.'
 }
 const index=(a,b)=>5*Dao.elementId(a)+Dao.elementId(b);
 const pair=()=>s.dao.main+':'+s.dao.second;
 const current=()=>s.dao.second<0?null:s.dao.secrets?.[pair()];
 const known=()=>current()?.done===true;
 const id=()=>index(s.dao.main,s.dao.second);
 function supportsMatch(elements,seals){
   const pool=elements.slice();
   return seals.every(e=>{
     const slot=pool.indexOf(e);
     if(slot<0)return false;
     pool.splice(slot,1);return true
   })
 }
 function available(chain,active=Dao.active()){
   if(chain.support){
     const [main,side]=active;
     if(active.length<chain.size||chain.pair!==index(main,side))return false;
     const trained=i=>s.dao.books[i].r>=chain.size-2;
     if(!trained(main)||!trained(side))return false;
     const extra=active.slice(2).filter(trained).map(Dao.elementId);
     if(supportsMatch(extra,chain.support))return true;
     if(!chain.legacySupport)return false;
     // Previously started or learned forms still accept their old set of seals.
     const record=s.dao.secrets?.[main+':'+side];
     return !!SecretLessons.progress(record,first+chains.indexOf(chain))&&supportsMatch(extra,chain.legacySupport)
   }
   return active.length>=chain.size&&new Set(active.map(Dao.elementId)).size>=Math.min(5,chain.size)
 }
 function equipped(){
   const choice=current()?.chain;
   return choice!==undefined&&available(chains[choice])?first+choice:id()
 }
 function equip(n){
   if(!known()||!sane(n,chains.length+1))return;
   if(n&&(!available(chains[n-1])||!SecretLessons.knows(current(),first+n-1)))return;
   SecretLessons.preserve(current());
   if(!n)delete current().chain;
   else current().chain=n-1;
   save();render()
 }
 const labels=['Hiện animation','Tắt animation','Hiện animation 1 lần mỗi trận','Hiện animation 1 lần mỗi đăng nhập'];
 const modeOf=()=>meta.secretMotion??2;
 function options(option){
   return '<div class="autoField"><b>Hoạt ảnh Bí Pháp</b></div><div class="autoSet secretModes">'+
     labels.map((t,i)=>option('secretMode:'+i,t,i===modeOf())).join('')+
     '</div><small>Đăng xuất để làm mới lượt xem theo phiên. Giảm chuyển động luôn bỏ qua hoạt ảnh.</small>'
 }
 function go(action,n){
   if(action==='secretMode'){
     if(dlg.open&&modal==='battleSettings'&&sane(n,4)){
       const top=dlg.scrollTop;meta.secretMotion=n;save();Life.settings();dlg.scrollTop=top
     }
     return true
   }
   if(SecretDeck.go(action,n))return true;
   if(!['secretPanel','secretCast','secretPick'].includes(action))return false;
   const b=s.battle;
   if(!b||!alive())return true;
   if(action==='secretPanel'){
     if(!dlg.open||modal==='secretPanel')panel(b,n===1);
     return true
   }
   if(action==='secretPick'&&(!dlg.open||modal!=='secretPanel'))return true;
   if(action==='secretCast'&&dlg.open)return true;
   const key=action==='secretPick'?n:SecretDeck.carried()[0];
   if(!SecretDeck.carried().includes(key)||cooldown(b,key))return true;
   if(b.secretNext&&queued(b)===key){
     b.secretNext=false;delete b.secretChoice;b.secretHold=true
   }else{
     b.secretNext=true;b.secretChoice=key;delete b.secretHold
   }
   if(dlg.open)dlg.close();
   save();render();return true
 }
 const queued=b=>b.secretChoice??SecretDeck.carried()[0];
 function cooldown(b,key){
   const ready=b.secretTimers?b.secretTimers[key]:b.secretReady;
   return Math.max(0,(ready??form(key).wait??0)-Clash.state(b).hero)
 }
 function panel(b,enemy){
   const mine=SecretDeck.carried(),foes=RivalSecrets.list(b),learned=SecretDeck.records(s.dao);
   const cards=(enemy?foes:mine).map(key=>{
     const on=!enemy&&b.secretNext&&queued(b)===key;
     const left=enemy?RivalSecrets.left(b,key):cooldown(b,key);
     const name=enemy?RivalSecrets.moves[key][0]:title(key);
     const status=left?'Chờ '+left+' lượt':enemy?(RivalSecrets.choose(b)===key?'Sắp dùng':'Đã sẵn sàng'):on?'Hủy chọn':'Chọn cho đòn tới';
     const tier=learned.get(key)?.tier||0;
     const info=enemy?RivalSecrets.describe(key):describe(key,tier);
     const delay=enemy?RivalSecrets.moves[key][2]:form(key).delay||4;
     const content='<b>'+name+'</b><small>'+(enemy?'':'Cấp '+(tier+1)+' · ')+status+'</small>'+
       '<span>'+info+'</span><small>Hồi sau '+delay+' lượt</small>';
     return enemy?'<article>'+content+'</article>':'<button data-do="secretPick:'+key+'" aria-pressed="'+!!on+'" '+(left?'disabled':'')+'>'+content+'</button>'
   }).join('');
   const tab=(side,text)=>'<button data-do="secretPanel:'+side+'" aria-pressed="'+(enemy===!!side)+'">'+text+'</button>';
   modal='secretPanel';
   dlg.innerHTML='<section class="secretSheet"><header><h2>Bí Pháp · Ra tay</h2>'+ib('close','close','Đóng')+'</header>'+
     '<div class="secretTabs">'+tab(0,'Ngươi · '+mine.length+'/6')+tab(1,'Đối thủ · '+foes.length+'/6')+'</div>'+
     '<p>'+(enemy?esc(b.name)+' tự chọn mỗi lượt thứ 3 của mình. Khóa chiêu để ngăn đòn.':'Chọn một chiêu cho đòn kế tiếp. Uống đan vẫn giữ chiêu. Mỗi chiêu hồi riêng.')+'</p>'+
     '<div class="secretCards secretEffects">'+(cards||(enemy?'Đối thủ không mang Bí Pháp.':'Trước trận, vào '+RareArts.label()+' → Bí Pháp → Trang bị ra trận để chọn chiêu.'))+'</div></section>';
   if(!dlg.open)dlg.showModal();
   else dlg.querySelector('.secretTabs [aria-pressed="true"]').focus();
   dlg.scrollTop=0
 }
 function button(b){
   const mine=SecretDeck.carried();
   if(!mine.length&&!RivalSecrets.list(b).length)return '';
   const label=b.secretNext?'Đã chọn · '+title(queued(b)):'Bí Pháp · '+mine.filter(k=>!cooldown(b,k)).length+'/'+mine.length+' sẵn sàng';
   return btn('secretPanel',mine.length?label:'Xem Bí Pháp đối thủ','atk','secretCast'+(b.secretNext?' primary':''))
 }
 function situation(b,i,qi,hp,critical){
   const f=Clash.state(b);
   return {move:i,qi,first:f.first,turns:f.foe,critical,mirror:f.counter?.ready,
     fresh:b.hp===b.max,wounded:b.hp*2<=b.max,poison:b.poison,burn:b.burn37,shield:DaoWard.reserve(b),
     full:hp===s.max,danger:hp*3<=s.max,hurt:hp*2<s.max,behind:hp*b.max<b.hp*s.max,lost:Math.floor(4*(s.max-hp)/s.max)};
 }
 // Score only known effects. A random critical hit is not assumed before the strike.
 function autoPick(b,i,style){
   if(b.secretNext||b.secretHold||i===3)return;
   const ready=SecretDeck.carried().filter(key=>!cooldown(b,key));
   if(!ready.length)return;
   const c=situation(b,i,b.qi,s.hp,false),learned=SecretDeck.records(s.dao);
   const seal=SealLaw.state(b,0);
   let best=-1;
   for(const key of ready){
     const tier=learned.get(key)?.tier||0,a=trained(form(key),tier);
     const count=a.scale?a.scale(c):Number(!!a.test(c));
     const value=k=>(a[k]||0)+count*(a.extra[k]||0);
     const attack=amplify(a.power)+count*amplify(a.extra.power||0)+(count&&i===2?surge(tier):0);
     const recovery=Math.min(value('heal')*(100-seal.heal)/100,100*(s.max-s.hp)/s.max);
     const ward=value('ward')*(100-seal.shield)/100;
     const defense=4*recovery+2*ward+Math.min(100,value('guard'));
     const score=attack+defense*(style===1?0:style===2?6:2);
     if(score>best){best=score;b.secretChoice=key}
   }
   b.secretNext=true
 }
 function applyMove(b,i,atk,m,hit,factor,visual,qi=b.qi,hp=s.hp){
   if(i===3||!hit)return [hit,factor];
   delete b.secretHold;
   if(!b.secretNext)return [hit,factor];
   const key=queued(b);
   if(!SecretDeck.carried().includes(key)||cooldown(b,key))return [hit,factor];
   const tier=SecretDeck.tier(key),a=trained(form(key),tier),f=Clash.state(b);
   const c=situation(b,i,qi,hp,m.critical);
   const count=a.scale?a.scale(c):Number(!!a.test(c));
   const value=k=>(a[k]||0)+count*(a.extra[k]||0);
   const peak=count>0&&i===2;
   const power=amplify(a.power)+count*amplify(a.extra.power||0)+(peak?surge(tier):0);
   b.secretNext=false;delete b.secretChoice;b.secretReady=f.hero+(a.delay||4);
   if(s.dao.secretLoad)(b.secretTimers??={})[key]=b.secretReady;
   m.notes.push('Bí Pháp '+title(key)+' +'+power+'% công'+(peak?' · Cộng hưởng Tuyệt kỹ':'')+(count?' · '+a.when:''));
   if(value('heal'))apply({hp:Math.ceil(s.max*value('heal')/100)});
   if(value('ward'))DaoWard.shield(b,s.max*value('ward')/100,m.notes);
   if(value('breakMirror'))CombatEffects.lowerMirror(f.counter,true);
   if(a.burn)b.burn37=a.burn;
   if(a.poison)b.poison=a.poison;
   b.qi=a.spend?0:Math.min(5,b.qi+value('qi'));
   const guard=Math.min(100,value('guard'));
   if(guard===100)CombatEffects.block(m,title(key));
   if(visual)visual.secret=key;
   return [hit+Math.floor(atk*power/100),factor*(100-guard)/100]
 }
 // Split the settled hit, including rounding, without triggering extra turns or procs.
 function volley(b,amount,visual,notes){
   const count=Math.min(amount,visual.secret===3?11:5);
   visual.hits=[];
   const record=[];
   for(let left=count;left>0;left--){
     const part=Math.ceil(amount/left);
     const broken=b.lampBroken;
     visual.hits.push(BattleJournal.hit(b,part,notes,record));amount-=part;
     if(HeavenWard.rank(b)&&(!b.hp||!broken&&b.lampBroken||HeavenWard.waiting(b))){
       for(let i=left-1;i>0;i--){
         const blocked=Math.ceil(amount/i);
         record.push([0,0,blocked,!b.hp?5:HeavenWard.waiting(b)?3:2]);
         amount-=blocked
       }
       if(left>1&&b.hp)notes.push('Thiên Hộ chặn '+(left-1)+' nhát còn lại');
       break
     }
   }
   if(record.length){
     visual.ledger=record;
     BattleJournal.store(b,record)
   }
   if(count>1)notes.push('Liên kích '+count+' đòn');
   return visual.hits.reduce((sum,n)=>sum+n,0)
 }
 function valid(r){
   const b=r.battle;
   if(b&&(b.secretNext!==undefined&&typeof b.secretNext!=='boolean'||b.secretShown!==undefined&&typeof b.secretShown!=='boolean'||b.secretReady!==undefined&&!sane(b.secretReady,b.turn+9)))return false;
   const records=r.dao?.secrets;
   if(!RivalSecrets.valid(b)||!RivalSecrets.valid(r.victory18?.b))return false;
   if(records===undefined)return r.dao?.secretLoad===undefined&&b?.secretChoice===undefined&&b?.secretTimers===undefined;
   return !!records&&typeof records==='object'&&!Array.isArray(records)&&Object.entries(records).every(([k,v])=>{
     const [a,c]=k.split(':').map(Number);
     return k===a+':'+c&&a!==c&&[a,c].every(i=>r.dao.owned?.includes(i))&&!!v&&sane(v.years,4)&&SecretLessons.valid(v,a,c)&&
       (v.done===undefined||v.done===true&&v.years===3)&&
       (v.board===undefined||!v.done&&v.years===3&&sane(v.board,65536)&&v.board>0&&sane(v.moves,8)&&v.moves>0)&&
       (v.chain===undefined||v.done&&sane(v.chain,chains.length))&&
       (v.tier===undefined||v.done&&sane(v.tier,5))&&
       (v.waves===undefined||v.done&&(v.tier??0)<4&&sane(v.waves,waves))
   })&&SecretDeck.valid(r)
 }
 return {names,title,form,chains,equipped,equip,available,elements,describe,pair,current,known,id,button,go,volley,applyMove,autoPick,options,modeOf,valid,waves}
})();

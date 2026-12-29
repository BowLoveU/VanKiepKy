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
 const amplify=power=>Math.round(power*1.5);
 const surge=300;
 function summary(a){
   return [a.power&&'thêm '+amplify(a.power)+'% công',a.heal&&'hồi '+a.heal+'% máu',a.qi&&'tụ '+a.qi+' khí',
     a.guard&&'giảm '+a.guard+'% đòn tới',a.ward&&'thêm khiên bằng '+a.ward+'% máu tối đa',
     a.poison&&'gây độc '+a.poison+' đòn',a.burn&&'gây Cháy '+a.burn+' đòn',a.breakMirror&&'phá Kính Hồi Quang',
     a.spend&&'tiêu hết khí còn lại'].filter(Boolean).join(', ')
 }
 function describe(id){
   const a=forms[id];
   return 'Đánh '+summary(a)+'. '+(a.scale?'Với ':'Nếu ')+a.when+', '+summary(a.extra)+'. Khi điều kiện này có hiệu lực và dùng cùng Tuyệt kỹ, cộng thêm '+surge+'% công.'
 }
 const index=(a,b)=>5*Dao.elementId(a)+Dao.elementId(b);
 const pair=()=>s.dao.main+':'+s.dao.second;
 const current=()=>s.dao.second<0?null:s.dao.secrets?.[pair()];
 const known=()=>current()?.done===true;
 const id=()=>index(s.dao.main,s.dao.second);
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
   if(action!=='secretCast')return false;
   const b=s.battle;
   if(b&&known()&&!dlg.open&&!cooldown(b)){
     b.secretNext=!b.secretNext;save();render()
   }
   return true
 }
 const cooldown=b=>Math.max(0,(b.secretReady||0)-Clash.state(b).hero);
 function button(b){
   if(!known())return '';
   const left=cooldown(b);
   return btn('secretCast',names[id()]+' · '+(left?'Hồi sau '+left+' lượt':b.secretNext?'Đã chọn · Hủy':'Dùng ở đòn tới'),'atk','secretCast'+(b.secretNext?' primary':''),!!left)
 }
 function applyMove(b,i,atk,m,hit,factor,visual,qi=b.qi,hp=s.hp){
   if(!b.secretNext||i===3||!hit||!known()||cooldown(b))return [hit,factor];
   const key=id(),a=forms[key],f=Clash.state(b);
   const c={move:i,qi,first:f.first,turns:f.foe,critical:m.critical,mirror:f.counter?.ready,
     fresh:b.hp===b.max,wounded:b.hp*2<=b.max,poison:b.poison,burn:b.burn37,shield:DaoWard.reserve(b),
     full:hp===s.max,danger:hp*3<=s.max,hurt:hp*2<s.max,behind:hp*b.max<b.hp*s.max,lost:Math.floor(4*(s.max-hp)/s.max)};
   const count=a.scale?a.scale(c):Number(!!a.test(c));
   const value=k=>(a[k]||0)+count*(a.extra[k]||0);
   const peak=count>0&&i===2;
   const power=amplify(a.power)+count*amplify(a.extra.power||0)+(peak?surge:0);
   b.secretNext=false;b.secretReady=f.hero+4;
   m.notes.push('Bí Pháp '+names[key]+' +'+power+'% công'+(peak?' · Cộng hưởng Tuyệt kỹ':'')+(count?' · '+a.when:''));
   if(value('heal'))apply({hp:Math.ceil(s.max*value('heal')/100)});
   if(value('ward'))DaoWard.shield(b,s.max*value('ward')/100,m.notes);
   if(value('breakMirror'))CombatEffects.lowerMirror(f.counter,true);
   if(a.burn)b.burn37=a.burn;
   if(a.poison)b.poison=a.poison;
   b.qi=a.spend?0:Math.min(5,b.qi+value('qi'));
   if(value('guard')===100)CombatEffects.block(m,names[key]);
   if(visual)visual.secret=key;
   return [hit+Math.floor(atk*power/100),factor*(100-value('guard'))/100]
 }
 // Split the settled hit, including rounding, without triggering extra turns or procs.
 function volley(b,amount,visual,notes){
   const count=Math.min(amount,visual.secret===3?11:5);
   visual.hits=[];
   for(let left=count;left>0;left--){
     const part=Math.ceil(amount/left);
     visual.hits.push(part);b.hp-=part;amount-=part
   }
   if(count>1)notes.push('Liên kích '+count+' đòn')
 }
 function valid(r){
   const b=r.battle;
   if(b&&(b.secretNext!==undefined&&typeof b.secretNext!=='boolean'||b.secretShown!==undefined&&typeof b.secretShown!=='boolean'||b.secretReady!==undefined&&!sane(b.secretReady,b.turn+5)))return false;
   const records=r.dao?.secrets;
   if(records===undefined)return true;
   return !!records&&typeof records==='object'&&!Array.isArray(records)&&Object.entries(records).every(([k,v])=>{
     const [a,c]=k.split(':').map(Number);
     return k===a+':'+c&&a!==c&&[a,c].every(i=>r.dao.owned?.includes(i))&&!!v&&sane(v.years,4)&&
       (v.done===undefined||v.done===true&&v.years===3)&&
       (v.board===undefined||v.years===3&&sane(v.board,65536)&&v.board>0&&sane(v.moves,8)&&v.moves>0)
   })
 }
 return {names,elements,describe,pair,current,known,id,button,go,volley,applyMove,options,modeOf,valid}
})();

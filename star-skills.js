'use strict';
const StarSkills=(()=>{
 const skills=[
   ['Lưu ảnh','Đòn đánh sau nhận thêm 50% sát thương thực của đòn chính hiện tại.',
    'Chiết trúc · Phá Kính Hồi Quang đang dựng khi xuất chiêu.',
    'Khai phong · Nhận 1 khí khi đòn sau trả Lưu ảnh.'],
   ['Tá lực','Chặn trọn đòn địch kế tiếp. Đòn đánh sau cộng sát thương dự báo của đòn ấy.',
    'Kim thân · Xóa thời gian chờ uống đan lúc ghép chiêu.',
    'Hộ tâm · Hồi 15% máu tối đa nếu còn tối đa nửa máu lúc ra đòn.'],
   ['Quy khí','Nạp đầy 5 khí sau khi ra đòn.',
    'Nhập định · Chặn trọn đòn tới nếu đòn ghép đã tự nạp đủ 5 khí.',
    'Nạp khí · Nhận lại 1 khí sau tuyệt kỹ tiếp theo.'],
   ['Đốt khí','Đổi tối đa 2 khí còn lại sau đòn. Mỗi khí thêm 12 sát thương gốc.',
    'Đốt huyết · Hồi 6 máu mỗi khí nếu còn tối đa nửa máu lúc ra đòn.',
    'Dẫn lôi · Thu lại 1 khí khi đã đốt đủ hai.'],
   ['Phong mạch','Chặn trọn đòn địch kế và khóa trang bị địch trong 2 lượt địch.',
    'Băng kính · Khóa thêm 1 lượt địch.',
    'Sương giáp · Chặn thêm đòn địch thứ hai nếu bắt đầu với ít nhất 3 khí.'],
   ['Mầm xuân','Hồi một phần ba máu còn thiếu sau mỗi lượt địch trong 2 lượt nếu vẫn sống.',
    'Xuân thủy · Hồi một phần ba máu còn thiếu ngay khi gieo mầm.',
    'Hoàn hồn · Hồi thêm 1 lượt địch.']
 ];
 const fusion=skills.length;
 const size=fusion+1+DaoChain.moves.length;
 const cooldown=b=>b.starCast?.used===undefined?0:Math.max(0,(b.starCast.at??1)+3-(b.flow22?.hero||0));
 const name=i=>i>fusion?DaoChain.moves[i-7][0]:i===fusion?DaoFusion.name():skills[i][0];
 const owns=(z,i)=>i>fusion?DaoChain.known(z,i-7):i===fusion?DaoFusion.ready(z):sane(i,skills.length)&&z?.stars?.includes(i*15);
 const knows=i=>owns(s.spirit26,i);
 const variants=i=>[DaoTree.has(i*15+2),DaoTree.has(i*15+8)];
 const known=()=>Array.from({length:size},(_,i)=>i).filter(knows);
 const modBonus=(num,percent)=>Math.floor(num*percent/100);
 const locked=b=>!!b.starCast?.lockUntil&&(b.flow22?.foe??0)<b.starCast.lockUntil;
 const frost=b=>b.starCast?.frostAt!==undefined&&b.starCast.frostAt===b.flow22?.foe;
 function valid(r){
   if(!StarTiming.valid(r.auto))return false;
   if(r.auto?.star!==undefined&&!sane(r.auto.star,size+1))return false;
   return [r.battle,r.victory18?.b].every(b=>{
     const a=b?.starCast;
     if(a===undefined)return true;
     return a&&typeof a==='object'&&!Array.isArray(a)&&
       (a.at===undefined||a.used!==undefined&&sane(a.at,b.flow22?.hero+1)&&a.at>0)&&
       (a.next===undefined||!cooldown(b)&&owns(r.spirit26,a.next))&&
       (a.used===undefined||owns(r.spirit26,a.used)&&b.flow22?.hero>0)&&
       (a.echo===undefined||a.used===0&&sane(a.echo,Number.MAX_SAFE_INTEGER))&&
       (a.borrow===undefined||a.used===1&&sane(a.borrow,Number.MAX_SAFE_INTEGER))&&
       (a.nextUlt===undefined||a.used!==undefined&&a.nextUlt===true&&owns(r.spirit26,2)&&r.spirit26.stars.includes(38))&&
       (a.lockUntil===undefined||(a.used===4||a.used===fusion)&&sane(a.lockUntil,100003))&&
       (a.frostAt===undefined||a.used===4&&sane(a.frostAt,100003))&&
       (a.bloom===undefined||a.used===5&&sane(a.bloom,4))
   })
 }
 function applyMove(b,i,m,hit,factor,hpBefore,qiBefore){
   if(i===3)return [hit,factor];
   if(b.starCast?.nextUlt&&i===2){
     delete b.starCast.nextUlt;
     refill(b,m,'Nạp khí')
   }
   const id=b.starCast?.next??((s.auto?.star??0)-1);
   if(cooldown(b)||!knows(id))return [hit,factor];
   if(b.starCast?.next===undefined&&!StarTiming.trigger(id,b,i,hpBefore,qiBefore))return [hit,factor];
   const pending=b.starCast,previous=pending?.used,f=Clash.state(b),a=b.starCast={used:id,at:f.hero+1};
   if(pending?.nextUlt)a.nextUlt=true;
   const [left,right]=variants(id),low=hpBefore*2<=s.max;
   m.star=id;
   if(id>fusion)return DaoChain.cast(id-7,previous,b,m,hit,factor);
   if(id===fusion)return DaoFusion.cast(b,m,hit,factor,qiBefore);
   m.notes.push('Tinh chiêu '+name(id));
   if(id===0&&left&&f.counter?.ready){
     CombatEffects.lowerMirror(f.counter,true);
     m.notes.push('Chiết trúc phá Kính Hồi Quang')
   }
   if(id===1){
     a.borrow=Clash.threat(b);
     if(a.borrow)m.notes.push('Tá lực giữ '+a.borrow+' sát thương cho đòn sau');
     if(left&&f.pillWait){f.pillWait=0;m.notes.push('Kim thân xóa chờ đan')}
     if(right&&low)apply({hp:modBonus(s.max,15)});
   }
   if(id===2){
     const fill=5-b.qi;
     b.qi=5;
     if(fill)m.notes.push('Quy khí nạp '+fill+' khí');
     if(left&&!fill){factor=CombatEffects.block(m,'Nhập định')}
     if(right)a.nextUlt=true;
   }
   if(id===3){
     const fuel=Math.min(2,b.qi),extra=fuel*12;
     b.qi-=fuel;
     hit+=extra;
     if(fuel)m.notes.push('Đốt '+fuel+' khí · +'+extra+' sát thương gốc');
     if(left&&low&&fuel)apply({hp:6*fuel});
     if(right&&fuel===2)refill(b,m,'Dẫn lôi');
   }
   if(id===4){
     a.lockUntil=f.foe+2+left;
     m.notes.push('Khóa trang bị địch '+(2+left)+' lượt');
     if(right&&qiBefore>=3)a.frostAt=f.foe+1;
   }
   if(id===5){
     a.bloom=2+right;
     if(left)apply({hp:Math.floor((s.max-s.hp)/3)});
   }
   if(id===1||id===4){
     factor=CombatEffects.block(m,name(id))
   }
   return [hit,factor]
 }
 function refill(b,m,label){
   if(b.qi<5){b.qi++;m.notes.push(label+' hồi 1 khí')}
 }
 function follow(b,i,m,hit,available){
   const a=b.starCast;
   if(i===3||!hit||!a)return hit;
   if(m.star===0){
     a.echo=Math.floor(Math.min(available,hit)/2);
     if(a.echo)m.notes.push('Lưu ảnh giữ '+a.echo+' sát thương cho đòn sau');
     return hit
   }
   if(m.star===1)return hit;
   const extra=a.echo||a.borrow||0;
   if(!extra)return hit;
   if(a.echo&&DaoTree.has(8))refill(b,m,'Khai phong');
   delete a.echo;
   delete a.borrow;
   const sent=Math.min(extra,Math.max(0,available-hit));
   if(sent)m.notes.push(name(a.used)+' cộng '+sent+' sát thương');
   return hit+extra
 }
 function enemyEnd(b,lines){
   const a=b.starCast;
   if(!a?.bloom||!s.hp)return;
   a.bloom--;
   const heal=Math.floor((s.max-s.hp)/3);
   if(heal){apply({hp:heal});lines.push('Mầm xuân hồi '+heal)}
 }
 function describe(i,showLocked=false){
   if(i>=13){
     const [,effect,from]=DaoChain.moves[i-7];
     return '<p>'+effect+'</p><small>Nối sau một trong các chiêu sau</small>'+
       from.map(n=>'<small>'+[n,n+7,n+13].map(name).join(' · ')+'</small>').join('')
   }
   if(i>fusion)return '<p>'+DaoChain.moves[i-7][1]+'</p><small>Ghép theo tinh chiêu đã dùng ngay trước đó.</small>';
   if(i===fusion)return '<small class="starOn">Hợp chiêu · Dùng chung lượt Tinh chiêu</small>'+DaoFusion.describe();
   const [left,right]=variants(i);
   return '<p>'+skills[i][1]+'</p>'+[left,right].map((on,k)=>on||showLocked?
     '<small class="'+(on?'starOn':'')+'">'+skills[i][k+2]+(on?'':' · Chưa học')+'</small>':'').join('')
 }
 function tree(i,k){
   if(k===4||k===10){
     const id=i+13;
     return '<div class="daoSkill"><b>'+name(id)+'</b><small>'+(knows(id)?'Đã mở':'Học sao này để mở chiêu')+'</small>'+describe(id)+'</div>'
   }
   if(k!==0&&k!==2&&k!==8)return '';
   const [left,right]=variants(i),on=k===0?knows(i):k===2?left:right;
   return '<div class="daoSkill"><b>'+name(i)+'</b><small>'+(!on?(k===0?'Học sơ tinh để mở chiêu':'Học sao này để mở biến chiêu'):'Đã mở '+(k===0?'tinh chiêu':'biến chiêu'))+'</small>'+
     (k===0?describe(i,true):'<p>'+skills[i][k===2?2:3]+'</p><b>Mở chiêu · '+name(i+7)+'</b>'+describe(i+7))+'</div>'
 }
 function button(b){
   const next=b.starCast?.next,used=cooldown(b);
   return btn('starSkills',used?'Tinh chiêu · '+used+' lượt':next===undefined?'Tinh chiêu':'Đòn kế · '+name(next),
     '', 'artOpen26 starOpen'+(next===undefined?'':' armed26'),used)
 }
 let selected;
 function menu(b,open=false){
   const available=known(),next=b.starCast?.next,auto=(s.auto?.star||0)-1;
   const wait=next===undefined&&knows(auto)&&s.auto.starTiming?'Tự dùng '+name(auto)+' · '+StarTiming.text(auto):'Sau khi dùng, chờ 3 lượt của mình. Uống đan giữ chiêu chờ.';
   const connects=i=>i>fusion&&DaoChain.linked(i-7,b.starCast?.used);
   const options=available.map(i=>'<button data-do="starView:'+i+'" aria-pressed="'+(i===selected)+'">'+(i===fusion?'Hợp chiêu · ':connects(i)?'Liên chiêu · ':'')+name(i)+'</button>').join('');
   dlg.innerHTML='<div class="spread modalHead"><h2>Tinh chiêu</h2>'+ib('close','close','Đóng')+'</div>'+
     (available.length?'<p class="artHint26">'+wait+'</p>'+
       '<div class="starOptions" aria-label="Chọn tinh chiêu">'+options+'</div><div class="starPick" aria-live="polite">'+
       '<h3>'+(connects(selected)?'Nối sau '+name(b.starCast.used)+' → ':'')+name(selected)+'</h3>'+describe(selected)+'</div><div class="starActions">'+
       btn('starQueue',next===selected?'Đã ghép vào đòn kế':'Ghép vào đòn kế tiếp','','primary',next===selected)+
       (next===undefined?'':btn('starCancel','Hủy chọn','',''))+'</div>':
       '<p class="artHint26">Học một sơ tinh trong Đạo đồ để mở tinh chiêu đầu tiên.</p>');
   if(open){dlg.showModal();dlg.scrollTop=0}
 }
 function go(id,i){
   if(!['starSkills','starView','starQueue','starCancel','autoStar','starTiming'].includes(id))return false;
   if(!alive())return true;
   if(id==='starTiming'){
     if(dlg.open&&modal==='battleSettings'&&s.auto?.star&&Number.isInteger(i)&&StarTiming.valid({starTiming:i})){
       s.auto.starTiming=i;save();render();Life.settings();
       dlg.querySelector('[data-do="starTiming:'+i+'"]')?.focus({preventScroll:true})
     }
     return true
   }
   if(id==='autoStar'){
     if(dlg.open&&modal==='battleSettings'&&(i===0||knows(i-1))){
       s.auto.star=i;
       save();render();Life.settings()
     }
     return true
   }
   const b=s.battle;
   if(!b||cooldown(b))return true;
   if(id==='starSkills'&&!dlg.open){
     selected=b.starCast?.next??known()[0];
     modal=id;menu(b,true)
   }else if(dlg.open&&modal==='starSkills'){
     if(id==='starView'&&knows(i)){
       selected=i;
       menu(b);
       dlg.querySelector('[data-do="starView:'+i+'"]').focus()
     }else if(id==='starCancel'||id==='starQueue'&&knows(selected)){
       if(id==='starCancel')delete b.starCast?.next;
       else (b.starCast??={}).next=selected;
       dlg.close();save();render();
       app.querySelector('[data-do=starSkills]')?.focus({preventScroll:true})
     }
   }
   return true
 }
 function settings(a,option){
   const learned=known();
   if(!learned.length)return '';
   const active=knows((a.star??0)-1)?a.star:0;
   return '<div class="autoField"><b>Tự dùng tinh chiêu</b><span>Chờ 3 lượt của mình</span></div>'+
     '<div class="autoSet">'+option('autoStar:0','Tắt',!active)+
     learned.map(i=>option('autoStar:'+(i+1),name(i),active===i+1)).join('')+'</div>'+
     (active?StarTiming.settings(active-1,option):'<p>Chọn chiêu bằng tay trong trận. Uống đan giữ chiêu chờ.</p>')
 }
 return {name,applyMove,follow,enemyEnd,locked,frost,valid,tree,button,go,settings}
})();

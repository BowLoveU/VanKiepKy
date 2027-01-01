'use strict';
const RareCombat=(()=>{
 const queued=(b,r=s)=>b.rareCast==='queued'?(b.rareIndex??ArtDeck.rare(r)[0]):-1;
 function delay(b,i){
   const art=RareArts.arts[i];
   if(b.offsets?.[i+7]!==undefined)return Math.max(0,b.offsets[i+7]-(b.flow22?.hero||0));
   if(!b.rareReady&&b.rareCast==='spent')return art.cooldown;
   return Math.max(0,(b.rareReady?.[i]??art.wait)-(b.flow22?.hero||0))
 }
 function valid(r){
   if(r.auto?.rare!==undefined&&typeof r.auto.rare!=='boolean')return false;
   return [r.battle,r.victory18?.b].every(b=>{
     if(b?.swordWill!==undefined&&!(sane(b.swordWill,6)&&b.swordWill>0&&b.flow22?.hero))return false;
     if(!b||b.rareCast===undefined&&b.rareReady===undefined&&b.rareIndex===undefined)return true;
     const main=ArtDeck.rare(r),hero=b.flow22?.hero||0;
     if(!main.length&&!b.exchange||b.rareCast!==undefined&&!['queued','spent'].includes(b.rareCast))return false;
     if(b.rareCast==='spent'&&!hero)return false;
     if(b.rareIndex!==undefined&&(b.rareCast!=='queued'||!main.includes(b.rareIndex)))return false;
     if(b.rareCast==='queued'&&delay(b,queued(b,r)))return false;
     if(b.rareReady===undefined)return true;
     return !!b.rareReady&&typeof b.rareReady==='object'&&!Array.isArray(b.rareReady)&&
       Object.entries(b.rareReady).every(([k,n])=>String(+k)===k&&(main.includes(+k)||b.exchange&&r.rareArts.main[b.exchange[0]]===+k+7)&&hero>0&&n>0&&sane(n,hero+RareArts.arts[k].cooldown+1))
   })
 }
 const support=()=>ArtDeck.reserves().map(a=>' Phụ · '+a.text+'.').join('');
 function automatic(b,main,ctx){
   if(!s.auto?.rare)return -1;
   // Use the first eligible prepared spell, saving healing for actual wounds.
   return main.find(i=>!delay(b,i)&&(i!==1||ctx.hp*100<=60*ctx.max)&&(i===24||RareCatalog.favored(i,ctx)))??-1
 }
 function modify(b,move,atk,hp,m,hit,factor,qi=b.qi,realm){
   // Spend only the sword intent held before the strike. New stacks carry forward.
   if(move===2)hit+=RareResonance.release(b,atk,m.notes);
   const main=ArtDeck.rare();
   if(!main.length)return [hit,factor];
   const turn=(b.flow22?.hero||0)+1;
   if(!b.rareReady&&b.rareCast==='spent'){
     b.rareReady={[main[0]]:turn-1+RareArts.arts[main[0]].cooldown}
   }
   if(move===3)return [hit,factor];
   const ctx={hp,max:s.max,foeHP:b.hp,foeMax:b.max,qi,turn,move,critical:m.critical,poison:m.poisonAtStrike??b.poison};
   const i=b.rareCast==='queued'?queued(b):automatic(b,main,ctx);
   if(!main.includes(i)||delay(b,i))return [hit,factor];
   const art=RareArts.arts[i],effect=RareCatalog.resolve(i,RareArts.rank(i),ctx);
   b.rareCast='spent';delete b.rareIndex;
   if(b.offsets)delete b.offsets[i+7];
   (b.rareReady??={})[i]=turn+art.cooldown;
   m.rareUsed=true;
   const mirror=b.flow22?.counter;
   if(art.effect==='shatter'&&RareCatalog.favored(i,ctx)&&mirror?.ready&&!gearSealed(b)){
     CombatEffects.lowerMirror(mirror);
     m.notes.push('Phá một lớp Kính Hồi Quang')
   }
   const extra=Math.floor(atk*effect.power/100),guard=effect.guard;
   const heal=Math.ceil(s.max*effect.heal/100);
   const excess=heal?DaoWard.recover(b,heal,m.notes):0;
   const gain=effect.qi?Math.min(effect.qi,5-b.qi):0;
   if(gain)b.qi+=gain;
   m.notes.push([art.name,extra?'+'+extra+' sát thương gốc':'',guard?'giảm '+guard+'% đòn kế':'',gain?'+'+gain+' khí':''].filter(Boolean).join(' · '));
   if(guard===100)CombatEffects.block(m,art.name);
   const more=RareResonance.damage(i,{b,c:ctx,m,notes:m.notes,atk,excess,overflow:effect.qi-gain,realm});
   return [hit+extra+more,factor*(100-guard)/100]
 }
 function button(b){
   const main=ArtDeck.rare();
   if(!main.length)return '';
   const on=queued(b),ready=main.filter(i=>!delay(b,i)).length;
   const title=on>=0?'Đòn kế · '+RareArts.arts[on].name:main.length===1?
    (ready?s.auto?.rare?'Tự dùng':'Dùng':'Hồi '+delay(b,main[0]))+' · '+RareArts.arts[main[0]].name:
    'Phép hiếm · '+ready+'/'+main.length;
   return btn('rareCast',title,'','artOpen26 rareCast'+(on>=0?' armed26':''),!ready&&main.length===1)
 }
 function settings(a,option){
   const main=ArtDeck.rare();
   if(!main.length)return '';
   return '<div class="autoField"><b>Tự dùng thần thông hiếm</b><span>'+main.length+' chiêu chính</span></div>'+
     '<div class="autoSet">'+option('autoRare:0','Tắt',!a.rare)+option('autoRare:1','Bật',!!a.rare)+'</div>'+
     '<p>Ưu tiên theo thứ tự đã chọn khi đủ điều kiện. Tam Châm Hóa Vụ có thể mở đầu chuỗi độc. Tịnh Liên Hộ Thể chờ tới khi còn tối đa 60% máu. Chọn tay được ưu tiên.'+support()+'</p>'
 }
 function go(id,i){
   if(id!=='rareCast'&&id!=='queueRare')return false;
   const b=s.battle,main=ArtDeck.rare();
   if(!alive()||!b||!main.length)return true;
   const selected=queued(b);
   if(id==='rareCast'&&!dlg.open){
     modal=id;
     const rows=main.map(n=>{
       const a=RareArts.arts[n],rank=RareArts.rank(n),left=delay(b,n);
       const label=left?'Chờ '+left+' lượt':selected===n?'Hủy chọn':'Ghép vào đòn kế tiếp';
       return '<section class="rareMove"><h3>'+a.name+' · Tầng '+rank+'</h3><p>'+RareArts.describe(n,rank)+'</p>'+
         '<small>'+RareCatalog.timing(a)+'</small>'+btn(main.length===1?'queueRare':'queueRare:'+n,label,'',left?'':'primary',!!left)+'</section>'
     }).join('');
     dlg.innerHTML='<div class="spread modalHead"><h2>Thần thông hiếm</h2>'+ib('close','close','Đóng')+'</div>'+
       '<p class="artHint26">Uống đan vẫn giữ chiêu. Chỉ tính lượt của ngươi.'+support()+'</p>'+rows;
     dlg.showModal();dlg.scrollTop=0
   }else if(id==='queueRare'&&dlg.open&&modal==='rareCast'){
     const n=main.length===1&&Number.isNaN(i)?main[0]:i;
     if(!main.includes(n)||delay(b,n))return true;
     if(selected===n){delete b.rareCast;delete b.rareIndex}
     else{b.rareCast='queued';b.rareIndex=n}
     dlg.close();save();render()
   }
   return true
 }
 return {valid,modify,button,settings,go,delay,support}
})();

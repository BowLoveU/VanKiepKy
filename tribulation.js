'use strict';
// A completed ritual only sets the opponent's strength. The duel owns its result.
const Tribulation=(()=>{
 const is=b=>b?.tag==='bookTrial'||b?.tag==='havenTrial';
 const reduction=defense=>Math.round(defense/2);
 function begin(book,cut,reason){
   const art=book!==undefined,rank=art?s.dao.books[book].r:s.phase27;
   const name=art?'Lôi ảnh · '+Dao.names[book]:'Lôi linh · Tiểu kiếp';
   const max=[108,176,282,422,665,980,1480][s.level]+rank*(48+30*s.level);
   const power=[12,18,25,35,48,65,92][s.level]+rank*(3+s.level);
   const b=s.battle={tag:art?'bookTrial':'havenTrial',book,name,max,hp:max,power,pattern:2,boss:false,turn:0,
     newFoe28:true,qi:2*has(9)+has(70),paused:true,rounds:[],note:reason,cut,
     origin21:{from21:art?'manual':'haven'}};
   Clash.state(b);
   b.max=b.hp=Math.max(1,Math.round(b.max*(100-cut)/100));
   b.power=Math.max(1,Math.round(b.power*(100-cut)/100));
   b.note+=' · '+(cut?'Máu và công −'+cut+'%':'Máu và công 100%');
   Soundscape.enter(b)
 }
 function manual(book,result){
   if(dlg.open)dlg.close();
   begin(book,result.won?40:0,result.total+'/500 điểm · '+(result.won?'Phá được lôi ấn':'Lôi ấn nguyên vẹn'));
   log('Quyết đấu · '+Dao.names[book],s.battle.note);
   Desk.refresh()
 }
 function resume(){
   const t=s.haven?.incoming;
   if(!t||!alive()||s.battle||s.victory18||s.outcome16||s.thunder27)return;
   begin(undefined,t.cut,'Hộ trận '+s.haven.ward+'/3 · Giữ Phúc địa');
   save()
 }
 function valid(r){
   const t=r.haven?.incoming,b=r.battle;
   if(t!==undefined&&(!t||!sane(t.cut,50)||!sane(t.hurt,11)||![12,15,18,21,24,30,36,42].includes(t.loss)))return false;
   if(!is(b))return true;
   if(b.tag==='havenTrial')return !!t&&b.cut===t.cut;
   const d=r.dao,a=d?.books?.[b.book];
   return sane(b.book,d?.books?.length||0)&&Array.isArray(d.support??[])&&Dao.active(d).includes(b.book)&&a?.g===3&&a.r<4&&[0,40].includes(b.cut)
 }
 function settle(b,won){
   if(!is(b)||s.battle!==b)return false;
   s.battle=null;
   if(!won)s.hp=1;
   if(b.tag==='havenTrial')Haven.resolveTrial(won);
   else Dao.resolveTrial(b.book,won);
   return true
 }
 return {is,reduction,manual,resume,valid,settle}
})();

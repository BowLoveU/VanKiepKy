'use strict';
const RareLibrary=(()=>{
 let owner=null,view=0;
 const active=()=>owner===s&&RareArts.unlocked();
 function select(on){owner=on?s:null;view=0}
 function page(i){
   if(!sane(i,RareCatalog.groups.length+2))return;
   view=i;render()
 }
 function choices(key,deck){
   const main=deck.main.includes(key),backup=deck.backup.includes(key);
   const act=key<=6?'rareRealm:'+key:'rareEquip:'+(key-7);
   return '<div class="rareActions">'+
    btn(act,main?'Gỡ chính':'Chọn chính','',main?'':'primary',!main&&deck.main.length>=6)+
    btn('rareBackup:'+key,backup?'Gỡ dự phòng':'Dự phòng +'+ArtDeck.bonus(key)+'%','','',!backup&&deck.backup.length>=2)+'</div>'
 }
 function tile(key,deck){
   const realm=key<=6,i=key-7,n=realm?1:RareArts.rank(i);
   const fight=realm||RareArts.combat(i),chosen=deck.main.includes(key),support=deck.backup.includes(key);
   const a=realm?Arts26.detail(key,s.path):RareArts.arts[i];
   const shape=!realm&&TechniqueArt.effect(a.effect);
   const mark=realm?TechniqueArt.art(key,s.path):TechniqueArt.tile(shape[0],TechniqueArt.paint(shape));
   const tag=chosen?'Chiêu chính':support?'Dự phòng':fight?'Giao đấu':n?'Có hiệu lực':i===2?'Tu luyện':'Địa đồ';
   const level=realm?'Cảnh giới':n?'Tầng '+n+'/3':'Chưa lĩnh ngộ';
   const text=realm?a.text:n||i>=4?RareArts.describe(i,n||1):a.hint;
   let action='';
   if(n&&fight)action=choices(key,deck);
   if(!realm&&n&&n<3){
     const cost=RareArts.price(n);
     action+='<div class="rareCost"><small>'+n+' Đạo mặc · '+cost+' linh thạch</small>'+
       btn('rareRaise:'+i,'Nâng tầng','','',s.rareArts.ink<n||s.coin<cost)+'</div>'
   }
   if(!realm&&!n&&i>=4){
     const v=s.rareArts?.trial;
     action=v?.i===i?'':btn('rareLearn:'+i,'Khai thông · '+RareTrial.fee+' linh thạch','','primary',!!v||s.coin<RareTrial.fee)
   }
   return '<article class="rareTile '+(chosen||support?'chosen':'')+' '+(n?'':'unknown')+'">'+
     '<header>'+mark+'<div><small>'+tag+' · '+level+'</small><h3>'+a.name+'</h3></div></header>'+
     '<p>'+text+'</p>'+(fight?'<small>'+RareCatalog.timing(a)+'</small>':'')+action+'</article>'
 }
 function list(deck,label,limit,keys){
   const names=keys.map(n=>{
     const title=n<=6?Arts26.detail(n,s.path).name:RareArts.arts[n-7].name;
     const action=keys===deck.backup?'rareBackup:'+n:n<=6?'rareRealm:'+n:'rareEquip:'+(n-7);
     return btn(action,title+' ×','','',false,'Gỡ '+title)
   }).join('');
   return '<div class="rareSlots"><b>'+label+' '+keys.length+'/'+limit+'</b>'+names+'</div>'
 }
 function panel(){
   if(!RareArts.unlocked())return Dao.panel();
   const on=active(),x=s.rareArts,count=x?.ranks.filter(Boolean).length||0;
   const tabs='<div class="rareSwitch" role="group" aria-label="Tàng thư">'+
     '<button data-do="rareShelf:0" aria-pressed="'+!on+'">'+icon('book')+'Công pháp</button>'+
     '<button data-do="rareShelf:1" aria-pressed="'+on+'">'+icon('shard')+'Thần thông · '+count+'</button></div>';
   if(!on)return tabs+Dao.panel();
   const deck=ArtDeck.slots(),v=x?.trial;
   const picks=(text,i)=>'<button data-do="rarePage:'+i+'" aria-pressed="'+(view===i)+'">'+text+'</button>';
   const groups=view>=2?'<div class="rareGroups">'+RareCatalog.groups.map((name,j)=>picks(name,j+2)).join('')+'</div>':'';
   const keys=view>=2?Array.from({length:5},(_,i)=>11+5*(view-2)+i):view===1?[7,8,9,10]:
     [...RareArts.arts.flatMap((a,i)=>RareArts.rank(i)?[ArtDeck.rareKey(i)]:[]),...Array.from({length:s.level},(_,i)=>i+1)];
   return tabs+'<section class="rareShelf">'+
     '<header><h2>Thần thông</h2><b>'+(x?.ink||0)+' Đạo mặc</b></header>'+
     list(deck,'Chính',6,deck.main)+list(deck,'Dự phòng',2,deck.backup)+
     '<p>'+(deck.main.length===6?'Gỡ một chiêu để đổi. ':'')+'Dự phòng chỉ trợ lực cho chiêu chính'+(deck.backup.length?' (+'+ArtDeck.boost()+'%).':'.')+'</p>'+
     (v?btn('rareLearn:'+v.i,'Giải tiếp · '+RareArts.arts[v.i].name+' · '+v.moves+' lượt','','primary'):'')+
     '<details><summary>Cách học và trợ lực</summary><p>Đặt chung chiêu cảnh giới và phép hiếm. Mỗi đòn có thể ghép một chiêu mỗi loại. Dự phòng tăng phần công, hồi máu và giảm đòn, tối đa chặn trọn đòn. Chọn lại để gỡ. Hai phép tu luyện và đi đường luôn có hiệu lực.</p>'+
     '<p>Tìm bốn phép truyền thừa khi du ngoạn, bế quan, hoàn thành ủy thác hoặc theo dấu truyền thừa. Gặp lại phép đã biết, nhận một giọt Đạo mặc để nâng tầng. Khai thông 50 phép khác bằng trận đồ.</p></details>'+
     '<div class="rareSwitch">'+picks('Đã học',0)+picks('Truyền thừa',1)+'<button data-do="rarePage:2" aria-pressed="'+(view>=2)+'">Khai thông</button></div>'+groups+
     (view>=2?'<p>'+s.coin+' linh thạch · '+(v?'Hoàn thành trận đang giải trước.':s.coin<RareTrial.fee?'Cần thêm '+(RareTrial.fee-s.coin)+' để khai thông.':'Tắt hết đèn trong 7 lượt.')+'</p>':'')+
     '<div class="rareGrid">'+keys.map(n=>tile(n,deck)).join('')+'</div></section>'
 }
 return {active,select,panel,page}
})();

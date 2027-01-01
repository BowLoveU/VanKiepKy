'use strict';
const RareLibrary=(()=>{
 let owner=null,view=0,secrets=false,laws=false;
 const active=()=>owner===s&&!secrets&&!laws&&RareArts.unlocked();
 function select(on,study=false,insight=false){owner=on||study||insight?s:null;secrets=study;laws=insight;view=0}
 function page(i){
   if(!sane(i,RareCatalog.groups.length+2))return;
   view=i;render()
 }
 const learned=()=>[...RareArts.arts.flatMap((a,i)=>RareArts.rank(i)?[ArtDeck.rareKey(i)]:[]),...Array.from({length:s.level},(_,i)=>i+1)];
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
 function panel(){
   const opened=RareArts.unlocked(),study=owner===s&&secrets;
   const on=active(),x=s.rareArts,count=x?.ranks.filter(Boolean).length||0;
   const hasLaws=s.level>=5,learning=hasLaws&&owner===s&&laws;
   const tabs='<div class="manualSwitch'+(opened?' rareSwitch':'')+(hasLaws?' withLaws':'')+'" role="group" aria-label="Tàng thư">'+
     '<button data-do="'+(opened?'rareShelf:0':'secretShelf:0')+'" aria-pressed="'+(!on&&!study&&!learning)+'">'+icon('book')+'Công pháp</button>'+
     '<button data-do="secretShelf:1" aria-pressed="'+study+'">'+icon('atk')+'Bí Pháp</button>'+
     (opened?'<button data-do="rareShelf:1" aria-pressed="'+on+'">'+icon('shard')+'Thần thông · '+count+'</button>':'')+
     (hasLaws?'<button data-do="rareShelf:2" aria-pressed="'+learning+'">'+icon('compass')+'Pháp tắc · <span class="lawCount">'+LawInsight.learned().length+'</span></button>':'')+'</div>';
   if(learning)return tabs+LawInsight.panel();
   if(study)return tabs+SecretStudy.panel();
   if(!on)return tabs+Dao.panel();
   const deck=ArtDeck.slots(),v=x?.trial;
   const picks=(text,i)=>'<button data-do="rarePage:'+i+'" aria-pressed="'+(view===i)+'">'+text+'</button>';
   const groups=view>=2?'<div class="rareGroups">'+RareCatalog.groups.map((name,j)=>picks(name,j+2)).join('')+'</div>':'';
   const keys=view>=2?Array.from({length:5},(_,i)=>11+5*(view-2)+i):view===1?[7,8,9,10]:learned();
   return tabs+'<section class="rareShelf">'+
     '<header><h2>Thần thông</h2><b>'+(x?.ink||0)+' Đạo mặc</b></header>'+
     '<div class="rareSummary"><span>Chính '+ArtDeck.count(deck.main)+'/6 · Dự phòng '+ArtDeck.count(deck.backup)+'/2</span>'+btn('rareSetup','Thiết lập ra trận','atk','primary')+'</div><button data-duel-school="open">Vào võ đài · Diễn luyện</button>'+
     (v?btn('rareLearn:'+v.i,'Giải tiếp · '+RareArts.arts[v.i].name+' · '+v.moves+' lượt','','primary'):'')+
     '<details><summary>Cách học và trợ lực</summary><p>Đặt chung chiêu cảnh giới và phép hiếm. Mỗi đòn có thể ghép một chiêu mỗi loại. Thần thông phụ trợ lực một lần mỗi đòn có dùng chiêu chính. Nếu trùng loại, chỉ lấy mức cao nhất đủ điều kiện. Hai phép tu luyện và đi đường luôn có hiệu lực.</p>'+
     '<p>Tìm bốn phép truyền thừa khi du ngoạn, bế quan, hoàn thành ủy thác hoặc theo dấu truyền thừa. Gặp lại phép đã biết, nhận một giọt Đạo mặc để nâng tầng. Khai thông 50 phép khác bằng trận đồ.</p>'+
     '<p>Thử ghép Vén Sương Khai Mạch với Thiên Lôi Ấn để tích rồi xả Kiếm ý. Hoặc gieo độc bằng Tam Châm Hóa Vụ, chờ Hủ Liên Bạo Nhụy nở. Ô Phụ chỉ cho trợ lực ghi trên thẻ.</p></details>'+
     '<div class="rareSwitch">'+picks('Đã học',0)+picks('Truyền thừa',1)+'<button data-do="rarePage:2" aria-pressed="'+(view>=2)+'">Khai thông</button></div>'+groups+
     (view>=2?'<p>'+s.coin+' linh thạch · '+(v?'Hoàn thành trận đang giải trước.':s.coin<RareTrial.fee?'Cần thêm '+(RareTrial.fee-s.coin)+' để khai thông.':'Tắt hết đèn trong 7 lượt.')+'</p>':'')+
     '<div class="rareGrid">'+keys.map(n=>tile(n,deck)).join('')+'</div></section>'
 }
 return {active,select,panel,page,learned}
})();

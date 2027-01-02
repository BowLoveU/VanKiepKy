'use strict';
// A study is local to an open formation. Neither side writes through to the equipped deck.
const FormationStudy=(()=>{
 let drafts=null,side=0,filter=0;
 const copy=x=>({main:x.main.slice(),backup:x.backup.slice()});
 const deck=()=>drafts?drafts[side]:ArtDeck.slots();
 function reset(){drafts=null;side=0;filter=0}
 function start(){
   drafts=[copy(deck()),copy(deck())];
   side=1
 }
 function select(i){if(drafts&&sane(i,2))side=i}
 function apply(){
   if(!drafts)return false;
   if(!tradeOnce(()=>{
     const target=RareArts.state();
     Object.assign(target,copy(deck()));
     target.equipped=RareArts.arts[ArtDeck.rare()[0]]?.id??null;
     return true
   },'Chưa lưu được bộ chiêu. Hai bộ thử vẫn ở đây, hãy thử lại.'))return false;
   reset();render();return true
 }
 function place(key,group,index){
   if(!drafts)ArtDeck.place(key,group,index);
   else if(RareLibrary.learned().includes(key)&&(key<=6||RareArts.combat(key-7)))ArtDeck.move(deck(),key,group,index)
 }
 const label=['Tất cả chiêu','Ít máu','Phá khiên','Hồi khí','Hồi máu','Giảm đòn','Địch trúng độc'];
 function reason(key,backup){
   if(!filter)return '';
   const a=key<=6?Arts26.detail(key,s.path):RareArts.arts[key-7];
   const text=backup?RareCatalog.support(key).text:key<=6?a.text:RareArts.describe(key-7,RareArts.rank(key-7));
   if(filter===2)return !backup&&a.effect==='shatter'?'Đủ điều kiện sẽ phá một lớp Kính Hồi Quang trước đòn.':'';
   const re=[null,/máu còn tối đa|khi còn tối đa nửa máu|tỉ lệ máu thấp hơn địch/,null,/\+\d+ khí/,/hồi \d+%/i,/giảm \d+% sức|−\d+% sức|chặn đòn/i,/độc/][filter];
   return text.split('. ').find(part=>re.test(part))||''
 }
 function tools(){
   return '<div class="formationTools">'+(drafts?[0,1].map(i=>'<button data-do="studySide:'+i+'" aria-pressed="'+(side===i)+'">Bộ '+(i?'B':'A')+'</button>').join('')+
     btn('studyApply','Dùng '+(side?'B':'A'))+btn('studyClose','Hủy'):btn('studyOpen','Thử A/B'))+
     '<select aria-label="Tìm theo tác dụng" class="studyFilter">'+label.map((v,i)=>'<option value="'+i+'"'+(i===filter?' selected':'')+'>'+v+'</option>').join('')+'</select></div>'
 }
 function compare(draw){
   if(!drafts)return draw(deck());
   return '<div class="studyCompare">'+drafts.map((x,i)=>'<section class="studySide" data-view="'+i+'" data-chosen="'+(i===side)+'"><b>Bộ '+(i?'B':'A')+'</b>'+draw(x)+'</section>').join('')+'</div>'
 }
 function overlaps(a,b){
   const [testA,testB]=[a,b].map(x=>x.condition?.[1]);
   if(!testA||!testB)return true;
   // Bẻ Dòng Sinh Tức requires strictly less HP than the foe, even below the 25% finish threshold.
   for(const hp of [1,30,50,100])for(const foeHP of [25,50,75,100])
     for(const qi of [0,1,4])for(const move of [0,1,2])for(let turn=1;turn<=12;turn++){
       const c={hp,max:100,foeHP,foeMax:100,qi,move,turn,critical:true,poison:3};
       if(testA(c)&&testB(c))return true
     }
   return false
 }
 function conflict(keys){
   const [a,b]=keys.map(k=>k&&RareCatalog.support(k));
   if(!a||!b)return '';
   const same=a.kind===b.kind,overlap=same&&overlaps(a,b);
   const skip=overlap?(a.rate>=b.rate?1:0):-1;
   return '<div class="supportStudy">'+[a,b].map((v,i)=>'<span>Phụ '+(i+1)+' · '+v.text+(i===skip?' <b>Không cộng khi cả hai cùng đủ</b>':'')+'</span>').join('')+
    (same&&!overlap?'<b>Hai điều kiện không thể cùng xảy ra.</b>':'')+'</div>'
 }
 return {deck,reset,start,select,apply,place,tools,compare,reason,conflict,show:key=>!filter||reason(key,false),filtered:()=>!!filter,
   setFilter:i=>{filter=sane(i,label.length)?i:0},different:(id,i)=>drafts&&drafts[0][id][i]!==drafts[1][id][i]}
})();

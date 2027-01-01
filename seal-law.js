'use strict';
// IDs are appended to the stable 0–40 catalogue. Never use the damage multiplier for a seal.
const SealLaw=(()=>{
 const entries=[
   [1,'Khô Mạch','Giảm 50% máu địch hồi, kể cả hút máu. Không cộng dồn với vết thương từ Tuyệt kỹ.'],
   [1,'Bạc Giáp','Giảm 50% điểm khiên địch tạo mới. Giữ nguyên khiên đang có.'],
   [1,'Cấm Hồi Huyết','Cấm địch hồi máu và hút máu. Không cấm hồi sinh. Sinh Mạch ngang bậc trở lên hóa giải.'],
   [1,'Cấm Kết Giáp','Cấm địch tạo hoặc bồi thêm khiên. Hộ Giáp ngang bậc trở lên hóa giải.'],
   [2,'Sinh Mạch','Hóa giải giảm và cấm hồi máu thường không cao hơn bậc luật này, kể cả vết thương bậc 1.'],
   [2,'Hộ Giáp','Hóa giải giảm và cấm tạo khiên thường không cao hơn bậc luật này.'],
   [1,'Tuyệt Sinh Cơ','Cấm tuyệt đối địch hồi máu khi còn tối đa ⅓ máu. Hồi sinh vẫn xét riêng.'],
   [1,'Tuyệt Hộ Thân','Cấm tuyệt đối địch tạo khiên khi còn ít nhất ⅔ máu. Không phá khiên cũ.'],
   [1,'Song Tuyệt','Cấm tuyệt đối địch hồi máu và tạo khiên ở vòng 3, 6, 9… Mỗi vòng gồm một lượt mỗi bên.'],
   [1,'Tĩnh Phản','Cấm tuyệt đối địch phản sát thương và tích công từ phản chấn. Không bỏ tác dụng đỡ đòn.']
 ].map(([group,name,text],i)=>({id:i+41,group,name,text}));
 function valid(b){
   const rows=b?.seals24;
   if(rows===undefined)return true;
   return b.mandate22===true&&Array.isArray(rows)&&rows.length<=entries.length&&
     rows.every(x=>x&&Number.isInteger(x.id)&&x.id>=41&&x.id<=50&&Number.isSafeInteger(x.rank)&&x.rank>0)&&
     new Set(rows.map(x=>x.id)).size===rows.length
 }
 // A newly challenged prodigy carries one predictable seal. Older battles keep their old roster.
 function rival(npc,level){
   return level<5?[]:[{id:41+npc%entries.length,rank:level===6&&npc%entries.length<6?2:1}]
 }
 function preview(npc,level){
   const seal=rival(npc,level)[0];
   if(!seal)return '';
   const law=entries[seal.id-41];
   return '<p><b>'+law.name+(seal.id<47?' · Bậc '+seal.rank:'')+'</b> · '+law.text.replaceAll('địch','ngươi')+'</p>'
 }
 function limit(reduce,ban,guard,absolute,wound){
   const stopped=[],allowed=[];
   for(const x of [ban,reduce,wound]){
     if(!x)continue;
     (guard&&guard.rank>=x.rank?stopped:allowed).push(x)
   }
   const source=absolute||allowed[0];
   const cut=source?(absolute||source===ban?100:50):0;
   const why=source?source.name+(absolute?' · Tuyệt đối':''):
     stopped.length?guard.name+' hóa giải '+stopped.map(x=>x.name).join(', '):'';
   return [cut,why,source?.id??null,stopped.map(x=>x.id),guard?.name||'']
 }
 function state(b,side){
   const f=b?.flow22,round=1+Math.floor(((f?.hero||0)+(f?.foe||0))/2);
   const pair=b?.mandate22&&f?LawMandate.pair(b):[[],[]];
   const their=id=>pair[1-side].find(x=>x.id===id&&!x.reason);
   const own=id=>pair[side].find(x=>x.id===id&&!x.reason);
   const target=side?b:s;
   const next=their(49)?(3-round%3)%3:null;
   const both=next===0&&their(49);
   const low=both||(target&&3*target.hp<=target.max&&their(47));
   const high=both||(target&&3*target.hp>=2*target.max&&their(48));
   const wound=side&&f?.woundTurns&&{id:-1,rank:1,name:'Vết thương'};
   const [heal,healWhy,healSource,healStopped,healGuard]=limit(their(41),their(43),own(45),low,wound);
   const [shield,shieldWhy,shieldSource,shieldStopped,shieldGuard]=limit(their(42),their(44),own(46),high);
   const reflectWhy=their(50)?.name||'';
   return {round,next,heal,healWhy,healSource,healStopped,healGuard,shield,shieldWhy,shieldSource,shieldStopped,shieldGuard,reflect:reflectWhy?100:0,reflectWhy}
 }
 function scale(b,side,n,key){
   if(!(n>0))return 0;
   if(!b?.flow22)return Math.floor(n);
   const cut=state(b,side)[key];
   return cut===100?0:Math.floor(cut?n/2:n)
 }
 const heal=(b,side,n)=>scale(b,side,n,'heal');
 const shield=(b,side,n)=>scale(b,side,n,'shield');
 return {entries,valid,rival,preview,state,heal,shield}
})();
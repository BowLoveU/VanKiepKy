'use strict';
// The order is part of the save format. The first three roots also name the original star seals.
const RealmLaws=(()=>{
 const groups=['Căn nguyên','Công phạt','Hộ thân','Tu luyện','Sản vật','Sơn hà'];
 const entries=[];
 function add(group,root,name,text,rule){
   entries.push({id:entries.length,group,root,name,text,rule})
 }
 add(0,0,'Tuế nguyệt','Cây trồng lớn nhanh gấp đôi. Linh thú và lịch độ kiếp vẫn như cũ.');
 add(0,1,'Ngộ đạo','Bế quan thêm 20 tu vi mỗi năm. Chuyên tu thêm 8 kinh nghiệm cho mỗi bộ công pháp.');
 add(0,2,'Hộ giới','Khi vỡ trận, giảm một nửa tỉ lệ mất vật phẩm và sinh lực. Tu sửa nhanh hơn 1 năm trong giới.');
 // Both sides evaluate the same conditions on the attacker's own turn, before damage.
 add(1,1,'Khai thiên','Đòn chính ở lượt đầu mạnh thêm 35%.',a=>a.turn===1?35:0);
 add(1,0,'Tam điệp','Mỗi lượt thứ ba, đòn chính mạnh thêm 42%.',a=>a.turn%3===0?42:0);
 add(1,1,'Đoạn mệnh','Đòn chính mạnh thêm 34% khi đối thủ còn tối đa một phần ba máu.',(a,b)=>b.hp*3<=b.max?34:0);
 add(1,2,'Nghịch huyết','Đòn chính mạnh thêm 38% khi bản thân còn tối đa một phần ba máu.',a=>a.hp*3<=a.max?38:0);
 add(1,0,'Trường phong','Từ lượt thứ tư, đòn chính mạnh thêm 22%.',a=>a.turn>=4?22:0);
 add(1,1,'Phá ngọc','Đòn chính mạnh thêm 18% khi đối thủ còn trên nửa máu.',(a,b)=>b.hp*2>b.max?18:0);
 add(1,2,'Kiếm tâm','Đòn chính mạnh thêm 24% khi bản thân còn ít nhất 80% máu.',a=>a.hp*5>=a.max*4?24:0);
 add(1,0,'Triều dâng','Đòn chính mạnh thêm 5% mỗi lượt, tối đa 25%.',a=>Math.min(25,5*a.turn));
 add(1,1,'Phản thiên','Đòn chính mạnh thêm 20% khi tỉ lệ máu của mình thấp hơn đối thủ.',(a,b)=>a.hp*b.max<b.hp*a.max?20:0);
 add(2,2,'Kim chung','Giảm 45% sát thương đòn chính ở lượt đầu của đối thủ.',a=>a.turn===1?-45:0);
 add(2,0,'Lưu thủy','Giảm 22% sát thương đòn chính ở lượt chẵn của đối thủ.',a=>a.turn%2===0?-22:0);
 add(2,2,'Tàn đăng','Giảm 30% sát thương đòn chính khi còn tối đa một phần ba máu.',(a,b)=>b.hp*3<=b.max?-30:0);
 add(2,1,'Tịnh đài','Giảm 16% sát thương đòn chính khi còn trên nửa máu.',(a,b)=>b.hp*2>b.max?-16:0);
 add(2,0,'Trấn sơn','Từ lượt thứ tư của đối thủ, giảm 18% sát thương đòn chính.',a=>a.turn>=4?-18:0);
 add(2,2,'Phục ma','Giảm 24% sát thương đòn chính khi đối thủ còn tối đa nửa máu.',a=>a.hp*2<=a.max?-24:0);
 add(3,1,'Tụ khí','Mỗi năm bế quan thêm 28 tu vi, tối đa đến ngưỡng đột phá.');
 add(3,1,'Văn tâm','Mỗi năm chuyên tu thêm 18 kinh nghiệm cho mỗi bộ công pháp.');
 add(3,2,'Dưỡng nguyên','Mỗi năm bế quan thêm 12 tu vi và hồi 8% máu tối đa.');
 add(3,0,'Đan hà','Mỗi năm bế quan thêm 10 tu vi và luyện được 1 linh đan.');
 add(3,1,'Minh lý','Mỗi năm bế quan thêm 12 tu vi. Chuyên tu thêm 14 kinh nghiệm cho mỗi bộ công pháp.');
 add(3,2,'Hương hỏa','Mỗi năm bế quan thêm 14 tu vi và 3 nguyện lực, tối đa 30.');
 add(4,0,'Kim tuệ','Mỗi vụ mùa trong giới thu thêm 4 gạo linh.');
 add(4,1,'Bách thảo','Mỗi vụ mùa trong giới thu thêm 2 dược liệu.');
 add(4,2,'Mộc linh','Mỗi vụ mùa trong giới thu thêm 6 vật tư.');
 add(4,0,'Thú vương','Mỗi lứa linh thú được ăn đủ tại chuồng cho thêm 2 linh tủy.');
 add(4,1,'Tằm tơ','Mỗi lứa linh thú được ăn đủ tại chuồng cho thêm 5 vật tư và 1 dược liệu.');
 add(4,2,'Hồi xuân','Mỗi năm trong giới tu sửa thêm 1 năm suy giảm sản lượng.');
 add(5,0,'Túc thực','Các thôn dùng ít hơn 1 gạo linh mỗi năm trong giới, tối thiểu 0.');
 add(5,1,'Đồng tâm','Ngoài chợ phiên, mỗi thôn làm việc góp thêm 1 nguyện lực mỗi năm trong giới, tối đa 30.');
 add(5,2,'Sơn thần','Mỗi lần thôn đốn gỗ thu thêm 2 vật tư.');
 add(5,1,'Dược vương','Mỗi lần thôn hái thuốc thu thêm 2 dược liệu.');
 add(5,0,'Vân thương','Mỗi chuyến buôn trở về mang thêm 36 linh thạch và 3 linh tủy.');
 add(5,2,'Địa mạch','Thêm 10 điểm phòng thủ khi gặp kiếp, vẫn theo giới hạn cảnh giới.');
 const combat=entries.filter(e=>e.rule);
 const running=w=>[w?.law,w?.secondLaw].filter(Boolean);
 const active=(id,years=1)=>s?.level>=5&&(LawInsight.rank(id)>0||running(s.haven?.world).some(a=>a.id===id&&a.left>=years));
 const names=entries.map(e=>e.name);
 const canShift=(w,id)=>sane(id,entries.length)&&!!w.law&&w.law.left>1&&w.faith>=2&&!active(id);
 const retreat=(years=1)=>[[1,20],[18,28],[20,12],[21,10],[22,12],[23,14]].reduce((sum,[id,n])=>sum+(active(id,years)?n:0),LawStyles.quiet(years)?8:0);
 const study=(years=1)=>8*active(1,years)+18*active(19,years)+14*active(22,years)+6*LawStyles.quiet(years);
 const insight=()=>3*LawStyles.quiet();
 function meditate(){
   if(active(23)){
     const w=s.haven.world;w.faith=Math.min(30,w.faith+3)
   }
   return {hp:active(20)?Math.ceil(s.max*.08):0,pill:Number(active(21))}
 }
 function harvest(items,animal){
   if(animal){
     if(active(27))items[3]+=2;
     if(active(28)){items[0]+=5;items[2]++}
   }else{
     if(active(24))items[1]+=4;
     if(active(25))items[2]+=2;
     if(active(26))items[0]+=6
   }
   return items
 }
 // Five outside years per attunement. A stable name keeps the same rival on the same discipline in both arenas.
 function npc(name,level){
   if(level<5)return -1;
   let hash=0;
   for(const ch of name)hash=(hash*31+ch.codePointAt(0))>>>0;
   return combat[(hash+Math.floor((s.age-16)/5))%combat.length].id
 }
 function pair(enemy,style){
   const mine=s.level>=5?running(s.haven?.world).map(a=>entries[a.id]).filter(e=>e?.rule):[];
   const theirs=enemy>=0?[entries[enemy]]:[];
   LawStyles.pair(mine,theirs,enemy,style);
   return [mine,theirs]
 }
 function damage(value,a,b,notes){
   if(value<=0)return value;
   let {bonus,ward}=LawStyles.modifiers(a,b,notes);
   for(const law of a.laws){
     if(law.group!==1)continue;
     const n=law.rule(a,b);bonus+=n;
     if(n&&notes)notes.push(law.name+' +'+n+'%')
   }
   for(const law of b.laws){
     if(law.group!==2)continue;
     const n=law.rule(a,b);ward+=n;
     if(n&&notes)notes.push(law.name+' '+n+'%')
   }
   return bonus||ward?Math.max(1,Math.round(value*(100+bonus)*(100+ward)/10000)):value
 }
 function duel(b,value,hero,notes){
   if(b.law18===undefined)return value;
   const [mine,theirs]=b.mandate22?LawMandate.wards(LawMandate.pair(b),b.law18,b.style19):pair(b.law18,b.style19);
   const me={laws:mine,hp:s.hp,max:s.max,turn:b.flow22.hero+1};
   const foe={laws:theirs,hp:b.hp,max:b.max,turn:b.flow22.foe+1};
   return hero?damage(value,me,foe,notes):damage(value,foe,me,notes)
 }
 function banner(enemy,style){
   if(enemy===undefined)return '';
   const [mine,theirs]=pair(enemy,style);
   const text=[...mine.map(e=>'Ngươi · '+e.name+' — '+e.text),...theirs.map(e=>'Địch · '+e.name+' — '+e.text)];
   return text.length?'<section class="lawOmen" aria-label="Pháp tắc giao đấu">'+text.map(t=>'<small>'+t+'</small>').join('')+'</section>':''
 }
 function valid(b){
   if(!LawMandate.valid(b)||!LawStyles.valid(b?.style19))return false;
   return b?.law18===undefined||b.law18===-1||Number.isInteger(b.law18)&&!!entries[b.law18]?.rule
 }
 return {groups,entries,names,canShift,running,active,retreat,study,insight,meditate,harvest,npc,pair,damage,duel,banner,valid}
})();

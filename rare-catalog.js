'use strict';
const RareCatalog=(()=>{
 const arts=[
   {id:'thunder',name:'Thiên Lôi Ấn',effect:'retort',wait:0,cooldown:4,hint:'Trong tiếng sấm, có người từng nghe thấy lời truyền kiếm.'},
   {id:'lotus',name:'Tịnh Liên Hộ Thể',effect:'mend',wait:0,cooldown:5,hint:'Có đóa sen khép cánh quanh người bị thương.'},
   {id:'breath',name:'Tụ Khí Quy Nguyên',effect:'charge',hint:'Trong động vắng, một hơi thở dài như cả mùa xuân.'},
   {id:'wind',name:'Đạp Phong',effect:'rush',hint:'Trên mây còn in dấu chân của người mượn gió.'}
 ];
 const groups=['Khai trận','Cứu nguy','Thủ thế','Phá thế','Độc thuật','Truy kích','Tụ khí','Dưỡng thương','Hộ thân','Hợp kích'];
 const timing=a=>(a.wait?'Mở lượt '+(a.wait+1):'Dùng ngay')+' · Hồi '+a.cooldown+' lượt';
 const open=['hai lượt đầu',c=>c.turn<=2];
 const full=['máu đầy',c=>c.hp===c.max];
 const foeHigh=['địch còn trên 75% máu',c=>4*c.foeHP>3*c.foeMax];
 const hurt=['máu còn tối đa 50%',c=>c.hp*2<=c.max];
 const danger=['máu còn tối đa 30%',c=>10*c.hp<=3*c.max];
 const brace=['thủ thế',c=>c.move===1];
 const basic=['xuất chiêu',c=>c.move===0];
 const ult=['dùng tuyệt kỹ',c=>c.move===2];
 const critical=['đòn bạo kích',c=>c.critical];
 const poison=['địch trúng độc',c=>c.poison>0];
 const chase=['địch còn tối đa 50% máu',c=>c.foeHP*2<=c.foeMax];
 const finish=['địch còn tối đa 25% máu',c=>4*c.foeHP<=c.foeMax];
 const low=['trước đòn có 0–1 khí',c=>c.qi<2];
 const high=['trước đòn có ít nhất 4 khí',c=>c.qi>=4];
 const late=['từ lượt thứ 6',c=>c.turn>=6];
 const fourth=['mỗi lượt thứ 4',c=>c.turn%4===0];
 function add(name,effect,wait,cooldown,base,condition,extra,support){
   arts.push({id:'seal'+arts.length,name,effect,wait,cooldown,base,condition,extra,support})
 }
 add('Vén Sương Khai Mạch','rush',0,2,{power:65},open,{qi:2},['power',16]);
 add('Tảo Tinh Dẫn Lộ','plume',0,3,{power:80},foeHigh,{power:100},['power',14]);
 add('Thức Nhật Phù','sunlight',0,4,{power:95},full,{power:65,guard:30},['guard',10]);
 add('Minh Tức Ấn','incense',0,3,{guard:35},open,{guard:35,qi:1},['guard',11]);
 add('Thiên Môn Khai','shell',1,4,{power:110},open,{power:90,qi:1},['heal',13]);

 add('Huyết Kén','blood',0,5,{guard:30},danger,{guard:65,heal:12},['heal',26]);
 add('Tàn Mạch Kết Giáp','brace',1,4,{guard:40},hurt,{guard:30,power:80},['guard',16]);
 add('Xích Liên Hộ Tâm','mend',0,4,{heal:8},hurt,{heal:12,qi:1},['heal',17]);
 add('Tro Đỏ Bọc Hồn','ember',2,5,{power:120},danger,{power:160,heal:8},['power',32]);
 add('Mệnh Ti Cuốn Thân','rewind',1,3,{power:65,heal:4},hurt,{qi:2},['power',21]);

 add('Ảnh Trượt Qua Gương','siphon',0,2,{power:55},brace,{power:80},['power',18]);
 add('Bộ Rơi Ngoài Mộng','plume',0,4,{heal:7},brace,{heal:8,qi:1},['heal',18]);
 add('Vô Tích Hồi Phong','rush',1,3,{power:85},brace,{qi:2},['guard',16]);
 add('Yến Lẩn Mây Kim','plume',2,4,{power:100},brace,{power:110,heal:6},['power',23]);
 add('Ngoảnh Bóng Trả Đao','slash',3,5,{power:150},['thủ thế khi còn tối đa nửa máu',c=>brace[1](c)&&hurt[1](c)],{power:190},['power',38]);

 add('Toái Lưu Ly','shatter',1,3,{power:85},critical,{power:130},['power',28]);
 add('Bẻ Nhịp Linh Cơ','echo',0,3,{power:60},basic,{guard:45},['guard',12]);
 add('Trầm Chung Phá Bích','shatter',2,4,{power:120},high,{power:100},['power',17]);
 add('Đoạn Khắc Thủ','slash',1,2,{power:70},['lượt chẵn',c=>c.turn%2===0],{power:50},['power',18]);
 add('Nứt Vỏ Ngưng Luân','shell',2,5,{power:135},foeHigh,{power:140,guard:35},['guard',12]);

 add('Tam Châm Hóa Vụ','venom',0,2,{power:55},poison,{power:70},['power',19]);
 add('Lục Tủy Nở Hoa','incense',1,4,{heal:7},poison,{heal:10,guard:40},['heal',16]);
 add('Hủ Liên Bạo Nhụy','ember',2,5,{power:135},['địch còn ít nhất 2 lượt độc',c=>c.poison>=2],{power:155},['power',27]);
 add('Độc Tằm Bung Kén','venom',1,3,{guard:35},poison,{qi:2,power:40},['guard',15]);
 add('Thanh Yên Vỡ Mạch','rush',2,4,{power:100},['địch trúng độc và còn tối đa nửa máu',c=>poison[1](c)&&chase[1](c)],{power:155,heal:6},['heal',23]);

 add('Vọng Hồn Lưu Pháp','echo',0,3,{power:70},chase,{power:65,qi:1},['power',17]);
 add('Tàn Đăng Chiếu Ảnh','ember',2,4,{power:100},finish,{power:210},['power',31]);
 add('Dư Âm Kết Ấn','echo',1,3,{power:80},chase,{guard:50},['guard',13]);
 add('Mượn Bóng Qua Đò','siphon',1,4,{heal:8},chase,{power:125,heal:6},['heal',15]);
 add('Chiêu Linh Hồi Thức','rewind',3,5,{power:145},late,{power:110,qi:2},['power',24]);

 add('Tĩnh Tọa Gom Sao','charge',0,2,{power:50},low,{qi:1},['power',15]);
 add('Không Tức Dưỡng Phù','incense',0,4,{guard:40},['trước đòn không có khí',c=>c.qi===0],{qi:3},['guard',20]);
 add('Khép Mi Ngậm Sấm','retort',1,3,{power:90},low,{power:50,qi:1},['guard',14]);
 add('Thiền Uyên Tụ Khí','charge',0,3,{heal:6},low,{qi:2},['heal',14]);
 add('Lặng Sóng Nuôi Long','undertow',2,5,{power:125},ult,{qi:3},['power',26]);

 add('Hút Sương Qua Lá','mend',0,2,{heal:4},basic,{power:50},['heal',12]);
 add('Đảo Tuyền Nạp Khí','undertow',1,4,{heal:9},critical,{heal:6,qi:2},['heal',21]);
 add('Hồ Nguyệt Hứng Cam','blood',2,4,{heal:10},high,{heal:10},['heal',13]);
 add('Rễ Ngọc Uống Mưa','mend',2,5,{heal:12},late,{heal:10,guard:40},['heal',19]);
 add('Bẻ Dòng Sinh Tức','siphon',1,4,{power:85},['tỉ lệ máu thấp hơn địch',c=>c.hp*c.foeMax<c.foeHP*c.max],{heal:13},['power',18]);

 add('Neo Bóng Trấn Tâm','guard',0,2,{guard:30},full,{guard:25},['guard',17]);
 add('Thiết Liên Dẫn Nộ','shell',1,3,{guard:35},critical,{guard:50},['guard',18]);
 add('Sơn Ấn Gọi Phong','brace',2,4,{guard:50},ult,{power:120},['guard',14]);
 add('Đồng Chung Hứng Nhận','echo',3,5,{guard:55},fourth,{guard:45,power:85},['guard',23]);
 add('Hoán Lộ Chuyển Kiếp','rewind',2,5,{guard:50},['từ lượt 6 khi còn tối đa nửa máu',c=>late[1](c)&&hurt[1](c)],{guard:30,heal:18},['heal',26]);

 add('Lục Môn Vọng Ấn','shell',1,3,{power:85},ult,{power:70},['power',21]);
 add('Kính Tức Song Sinh','echo',2,4,{power:110},ult,{heal:11},['heal',17]);
 add('Nhị Vang Linh Mạch','retort',1,3,{power:70},['mỗi lượt thứ 3',c=>c.turn%3===0],{power:90,qi:1},['power',23]);
 add('Hồi Văn Soi Phách','rewind',3,5,{power:150},fourth,{power:125,heal:7},['heal',22]);
 add('Hư Luân In Bóng','sunlight',3,6,{power:180},['tuyệt kỹ khi địch còn tối đa nửa máu',c=>ult[1](c)&&chase[1](c)],{power:175,guard:35},['power',37]);

 // A reserve seal keeps the trigger of its active art.
 const fixed=[
   null,['power',10],['guard',8],['power',16,basic],['heal',14,brace],['power',22,chase],['guard',19,ult],
   ['power',12],['heal',10]
 ];
 function support(key){
   const art=arts[key-7];
   const [kind,base,condition=art?.condition]=fixed[key]||art.support;
   const rate=base+(key>6?2*(RareArts.rank(key-7)-1):0);
   const label={power:'công lực',heal:'máu đã mất',guard:'sức đòn kế'}[kind];
   const when=condition?.[0];
   const suffix=!when?'':when==='hai lượt đầu'?' trong hai lượt đầu':/^(từ |mỗi )/.test(when)?' '+when:' khi '+when;
   const text=(kind==='guard'?'−':kind==='heal'?'Hồi ':'+')+rate+'% '+label+suffix;
   return {kind,rate,text,condition}
 }
 const favored=(i,c)=>i<4||arts[i].condition[1](c);
 function base(i,rank){
   if(i===0)return {power:120+40*rank};
   if(i===1)return {heal:10+5*rank,guard:30+10*rank};
   const out={...arts[i].base};
   if(out.power)out.power+=25*(rank-1);
   else if(out.heal)out.heal+=4*(rank-1);
   else out.guard+=8*(rank-1);
   return out
 }
 function resolve(i,rank,c){
   const out={power:0,heal:0,guard:0,qi:0,...base(i,rank)};
   if(i>=4&&favored(i,c))for(const [k,n] of Object.entries(arts[i].extra))out[k]+=n;
   out.guard=Math.min(100,out.guard);
   return out
 }
 function line({power,guard,heal,qi}){
   return [power?'+'+power+'% công lực':'',heal?'hồi '+heal+'% máu tối đa':'',guard?'giảm '+guard+'% sức đánh đòn kế':'',qi?'+'+qi+' khí':''].filter(Boolean).join(', ')
 }
 function describe(i,rank){
   if(!i)return 'Cộng '+(120+40*rank)+'% công lực vào sát thương gốc.';
   if(i===1)return 'Hồi '+(10+5*rank)+'% máu tối đa và giảm '+(30+10*rank)+'% sức đánh của đòn địch kế tiếp.';
   const a=arts[i],text=line(base(i,rank));
   return text[0].toUpperCase()+text.slice(1)+'. Khi '+a.condition[0]+', thêm '+line(a.extra)+'.'+(a.effect==='shatter'?' Đủ điều kiện sẽ phá một lớp Kính Hồi Quang trước đòn.':'')
 }
 return {arts,groups,timing,support,favored,describe,resolve}
})();

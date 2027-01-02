'use strict';
// A former lineage keeps learned abilities and personal bonds, but cannot grant duties or promotions.
// One turn of the prototype is one in-game year, including travel and retreat.
const SonMon=(()=>{
const branches = {
  sword:['Kiếm Đường','Phá Trận','Tàng Phong','Hồi Lan','Vạn Kiếm Quy Khư'],
  medicine:['Dược Cốc','Dẫn Xuân','Thanh Chướng','Tục Mạch','Cửu Chuyển Hoàn Sinh'],
  wards:['Trận Các','Trấn Sơn','Dịch Vị','Chiếu Ảnh','Tinh La Hộ Giới']
};
const work = {
  ferry:{label:"Cứu người ở bến Vô Đăng",days:1,rep:2,stock:0,trust:1},
  herb:{label:"Mở vườn linh dược",days:1,rep:0,stock:3,trust:0},
  accord:{label:"Hòa giải tranh chấp linh tuyền",days:2,rep:3,stock:1,trust:2}
};
// [tên, tuổi, nghề, cảnh, thoại, lựa chọn A, lựa chọn B, lời mời tái ngộ]
// Mỗi lựa chọn gồm hành động, kết quả, biến động vật tư, mức thân thiết, uy danh.
const encounters = {
 bell: ["Tạ Vân Chi",24,"Thợ rèn linh khí","Mưa đá làm nứt chuông trước lễ khai phái. Vân Chi gõ nhẹ quanh vành, đánh dấu chỗ tiếng đồng đột ngột tắt.","Cha ta dặn, nghe hết tiếng chuông rồi mới nhấc búa. Ngươi đứng bên kia nghe giúp ta.",
 ["Góp hai phần vật tư đúc lại chuông","Vân Chi đúc thêm hai chuông nhỏ bằng phần đồng còn lại. Nàng thử từng chiếc rồi đưa ngươi chiếc có âm trầm.",-2,2,1],
 ["Gõ ba nhịp vào vành chuông nứt","Nhịp thứ ba xuống tới chân núi. Khi đệ tử tìm lên, Vân Chi đưa búa cho ngươi gõ lại để họ nhớ hiệu lệnh.",0,1,2],
 "Trước lễ ở sơn môn, Vân Chi để hai chiếc ghế bên giá chuông. Nàng hỏi ngươi có muốn ngồi lại sau hồi chuông đầu, nghe đến khi tiếng ngân dứt hẳn."],
 pulse: ["Mộc Thanh Nghi",27,"Y sư du phương","Giữa đèo, một đệ tử lên cơn mê. Thanh Nghi quỳ bên vệ đường giữ mạch, còn hòm thuốc nằm ngoài tầm với.","Gọi tên cậu ấy đi. Hỏi xem xuống núi muốn ăn gì. Ta cần cậu ấy còn sức trả lời.",
 ["Mở kho thuốc cứu người","Khi người bệnh đã ngủ yên, Thanh Nghi đặt hai cành thuốc cạnh nhau. Nàng bẻ cuống cho ngươi ngửi thứ nhựa đã khiến cậu ấy ngã bệnh.",-1,2,1],
 ["Thay nàng cõng người về trạm xá","Đến trạm, nàng đợi người bệnh uống xong mới đặt chậu nước xuống trước mặt ngươi. Bấy giờ ngươi mới thấy máu đã thấm qua giày.",0,1,2],
 "Mùa gieo thuốc, Thanh Nghi giữ một luống bạch chỉ sát cửa sổ. Nàng mang hai chiếc cuốc ra, hỏi ngươi muốn trồng thêm vị gì bên cạnh."],
 ink: ["Lục Hoài Sương",31,"Thủ thư","Hoài Sương chặn bản tâm pháp ngay trước buổi giảng. Trên trang sắp đem phát, có một nét móc quay về phía gáy sách.","Nhìn nét này. Chép xuôi thì đẹp hơn, nhưng thử dẫn khí theo nó xem chân khí sẽ dồn về đâu.",
 ["Đối chiếu bản khắc trong đêm","Đèn đã lụi một bấc khi hai người tìm ra chỗ sửa. Hoài Sương ghi cả nét sai bên lề để lần sau ai chép cũng nhận ra.",0,2,1],
 ["Dừng buổi giảng để thử lại từng thức","Sau khi đệ tử tập lại an toàn, Hoài Sương trao ngươi chìa khóa thư lâu. Nàng muốn lần đọc duyệt sau có đủ hai người.",0,1,2],
 "Ở cuối bản in mới, Hoài Sương đã đề tên mình. Nàng đẩy nghiên mực sang phía ngươi và giữ ngón tay trên dòng trống ngay bên dưới."],
 boat: ["Đoàn Nhạn Thu",26,"Sứ giả hòa giải","Nước dâng ở bến Vô Đăng. Người hai phái kéo dây buộc cùng một chiếc thuyền, mỗi bên một đầu.","Buông dây đã. Trên thuyền có mấy chỗ? Ai ở đây cần sang bờ trước?",
 ["Đóng bè chở hành lý","Hàng lên bè, người lên thuyền. Chuyến cuối chỉ còn bó dây ướt, Nhạn Thu ngồi giữ lái để ngươi có thể thả lỏng tay chèo.",-2,1,3],
 ["Nhường thuyền cho người bị thương","Hai người hong dây bên lửa. Nhạn Thu kể lần cuối mang kiếm tới một cuộc hòa giải, nàng đã phải dùng chính vỏ kiếm để nẹp chân cho người bị thương.",0,2,1],
 "Nhạn Thu gửi một tấm vé qua bến Vô Đăng, để trống ngày về. Nàng hỏi lần này ngươi có muốn sang bờ chỉ vì hai người còn chuyện để kể."],
 stone: ["Phan Tố Liên",29,"Người chép sử","Tố Liên đặt túi đục bên bia khai phái. Nàng lần tay qua một hàng chức tước, rồi chỉ xuống những bậc đá dẫn lên núi.","Tên người khai phái ở cả đây. Tìm giúp ta một người còn nhớ ai đã đục bậc đầu tiên.",
 ["Tìm con cháu thợ mở đường","Mỗi nhà nhớ một tên. Đến khuya, Tố Liên và ngươi còn ngồi ghép lời kể với gia phả, giữ nguyên cách gọi mà từng nhà đã dặn.",0,2,1],
 ["Dựng bia phụ dưới chân núi","Đệ tử tập khắc trên đá vụn trước khi chạm vào bia. Hôm dựng bia, dân làng mang trà đến và đọc từng tên cho đám trẻ nghe.",-2,1,3],
 "Tố Liên mang đến một quyển sổ chưa đề tựa. Nàng muốn cùng ngươi đi lại con đường lên núi, lần này ghi cả tên những người từng chỉ đường."],
 trail: ["Bùi Chiếu Ảnh",25,"Thợ săn linh thú","Hươu mẹ mắc dây trước cửa hang. Chiếu Ảnh hạ cung khi nghe một tiếng gọi non nớt từ phía khe nước.","Đứng xuôi gió. Để nó nghe tiếng con trước khi nghe tiếng chân mình.",
 ["Che mắt hươu để nàng gỡ bẫy","Hươu mẹ vừa thoát đã lần về khe nước. Chiếu Ảnh chờ ngươi nhìn thấy hai mẹ con từ xa rồi mới rủ quay về.",0,2,1],
 ["Rào lối mòn rồi tháo hết bẫy","Đệ tử lần từng sợi dây đến tận khe nước. Tối ấy Chiếu Ảnh gọt một chiếc còi gỗ để lần sau hai người gọi nhau mà khỏi làm động đàn hươu.",-1,1,2],
 "Mùa hươu thay gạc, Chiếu Ảnh rủ ngươi quay lại khe nước. Nàng đã tìm được một mô đá đủ chỗ cho hai người ngồi đợi trăng lên."]
};
// [hệ số sát thương theo công, hồi % máu tối đa, khiên % máu tối đa, chi phí Linh tức, hồi chiêu]
const moves = {
 sword:[[1.4,0,0,2,1],[1.15,0,12,2,2],[1.85,0,0,3,2],[2.85,0,0,6,5]],
 medicine:[[.6,10,0,2,2],[.85,8,6,3,2],[.55,20,0,4,3],[1.1,32,10,6,6]],
 wards:[[.7,0,14,2,2],[1.1,0,10,3,2],[1.3,0,18,4,3],[1.6,0,35,6,6]]
};
function cast(s,book,f,battle) {
 const group=Object.keys(branches).find(k=>branches[k].indexOf(book)>0);
 if(!group||!s.books.includes(book))throw Error('Chưa lĩnh ngộ.');
 const level=branches[group].indexOf(book);
 const [power,heal,guard,cost,delay]=moves[group][level-1];
 const {hp,maxHp,attack,qi,turn,enemyHp,shield=0,ready={}}=f;
 if(![hp,maxHp,attack,qi,turn,enemyHp,shield].every(n=>Number.isSafeInteger(n)&&n>=0)
    || !hp || hp>maxHp || !enemyHp || !attack) throw Error('Trận đấu không hợp lệ.');
 if(f.lastCast===turn||qi<cost||turn<(ready[book]??0))throw Error('Thiếu Linh tức hoặc chưa hồi chiêu.');
 const hit=Math.round(attack*power);
 const gain=Math.round(maxHp*heal/100),ward=Math.round(maxHp*guard/100);
 return {...f,lineage:group,hp:Math.min(maxHp,hp+(battle?SealLaw.heal(battle,0,gain):gain)),
   enemyHp:Math.max(0,enemyHp-hit),shield:Math.max(shield,battle?SealLaw.shield(battle,0,ward):ward),
   qi:qi-cost,lastCast:turn,ready:{...ready,[book]:turn+delay+1}};
}
const ranks=['Ngoại môn','Nội môn','Chân truyền','Trưởng lão'];
// Tạo trạng thái riêng cho thử nghiệm. Không ghi đè trạng thái nhân vật.
const fresh=()=>({version:1,standing:0,rank:0,day:0,rep:0,stock:0,trust:0,pupils:[],orders:[],halls:{},books:[],bonds:{},partner:null});
function act(src,evt) {
 const s=JSON.parse(JSON.stringify(src??fresh()));
 const {type,name,task,hall,id}=evt;
 const needs=(ok,reason)=>{if(!ok)throw new Error(reason)};
 const key=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const clean=v=>typeof v==='string'?v.trim().replace(/\s+/g,' ').normalize('NFC'):'';
 const title=clean(name);
 const valid=v=>/^[\p{L}][\p{L}\p{M} ]{1,29}$/u.test(v);
 const same=(a,b)=>clean(a).toLowerCase()===clean(b).toLowerCase();
 const teach=book=>{if(!s.books.includes(book))s.books.push(book)};
 if(type==='join'){
   needs(!s.name&&valid(title)&&key(branches,hall),'Chưa chọn tông môn hợp lệ.');
   s.name=title;s.path='member';s.lineage=hall;s.books.push(branches[hall][1]);return s;
 }
 if(type==='found'){
   needs(!s.name&&valid(title)&&key(branches,hall),'Chọn tên và truyền thừa hợp lệ.');
   s.name=title;s.path='founder'; s.halls[hall]=1; s.books.push(branches[hall][1]); return s;
 }
 needs(s.name,'Chưa nhập môn hoặc khai phái.');
 if(s.path==='member'){
   needs(!['recruit','send','build'].includes(type),'Đây là quyền của chưởng môn.');
   if(type==='establish'){
     needs(s.rank===ranks.length-1,'Cần đạt Trưởng lão để tự lập phái.');
     needs(s.orders.length===0,'Hãy hoàn thành nhiệm vụ của bản môn trước.');
     needs(valid(title)&&!same(title,s.name),'Hãy đặt tên mới cho môn phái.');
     needs(s.stock>=6,'Cần 6 vật tư để dựng sơn môn.');
     needs(evt.confirm===true,'Chưa xác nhận rời bản môn.');
     s.originSect={name:s.name,rank:s.rank,lineage:s.lineage,standing:s.standing};
     s.stock-=6;
     s.name=title;
     s.path='founder';
     s.halls[s.lineage]=1;
     s.rank=0;s.standing=0;
     return s;
   }
   if(type==='duty'){
     needs(key(work,task)&&!s.orders.length,'Đang làm nhiệm vụ hoặc nhiệm vụ không hợp lệ.');
     s.orders.push({task,due:s.day+work[task].days});return s;
   }
   if(type==='promote'){
     const target=[0,4,10,18][s.rank+1];
     needs(target&&s.standing>=target&&s.trust>s.rank,'Chưa đủ cống hiến hoặc lòng tin.');
     s.rank++;s.books.push(branches[s.lineage][s.rank+1]);return s;
   }
 }
 switch(type){
 case 'recruit':
  needs(valid(title)&&!s.pupils.some(p=>same(p,title))&&s.pupils.length<2+Math.floor(s.rep/5),'Không thể thu nhận đệ tử.');
  s.pupils.push(title);break;
 case 'send':{
  needs(s.pupils.includes(title)&&key(work,task)&&!s.orders.some(x=>x.name===title),'Đệ tử chưa sẵn sàng.');
  s.orders.push({name:title,task,due:s.day+work[task].days});break;}
 case 'tick':{
  needs(Number.isSafeInteger(evt.days)&&evt.days>0&&Number.isSafeInteger(s.day+evt.days),'Thời gian không hợp lệ.');
  s.day+=evt.days;
  for(const o of s.orders)if(o.due<=s.day){
   const t=work[o.task];if(s.path==='member')s.standing+=t.days;s.rep+=t.rep;s.stock+=t.stock;s.trust+=t.trust;
  }
  s.orders=s.orders.filter(o=>o.due>s.day);break;}
 case 'build':{
  needs(key(branches,hall),'Phân đường không hợp lệ.');
  const lvl=(s.halls[hall]||0)+1;
  needs(lvl<=4&&s.rep>=2*lvl&&s.stock>=lvl*2&&s.trust>=lvl-1,'Chưa đủ uy danh, vật tư hoặc lòng tin.');
  s.stock-=lvl*2;s.halls[hall]=lvl;teach(branches[hall][lvl]);break;}
 case 'meet':{
  needs(key(encounters,id)&&!s.bonds[id]&&[0,1].includes(evt.choice),'Cơ duyên không hợp lệ.');
  const [,result,cost,trust,rep]=encounters[id][5+evt.choice];
  needs(s.stock+cost>=0,'Thiếu vật tư.');
  s.stock+=cost;s.rep+=rep;
  s.bonds[id]={choice:evt.choice,trust,result,next:s.day+3,stage:'met'};break;}
 case 'visit':{
  const bond=s.bonds[id];
  needs(key(encounters,id)&&bond?.stage==='met'&&s.day>=bond.next,'Chưa tới ngày tái ngộ.');
  bond.trust++;bond.next=s.day+3;
  if(bond.trust>=3){bond.stage='invited';bond.result=encounters[id][7];}
  break;}
 case 'release':{
  needs(key(encounters,id)&&s.partner===id,'Chưa hẹn ước.');
  s.bonds[id].stage='friends';s.partner=null;break;}
 case 'reply':{
  const bond=s.bonds[id];
  needs(key(encounters,id)&&bond?.stage==='invited'&&typeof evt.accept==='boolean','Chưa có lời mời.');
  if(evt.accept){needs(!s.partner,'Đã hẹn ước.');s.partner=id;}
  bond.stage=evt.accept?'pledged':'friends';break;}
 default:throw new Error('Thao tác không hợp lệ.');
 }
 return s;
}

const keys=Object.keys(branches),people=Object.keys(encounters),tasks=Object.keys(work);
const library=keys.flatMap(k=>branches[k].slice(1));
const skills=keys.flatMap(k=>moves[k]);
// Each engraving shares a motif with its overlay in the arena's 480 × 280 viewBox.
const bookArt={
 'Phá Trận':{
  motif:'fracture',
  icon:`<path d="M29 7L39 12 42 24 36 35 25 40 16 34M29 13L33 20 28 24 34 29 29 34"/>
   <path fill="currentColor" d="M6 32L31 19 26 30Z"/><path d="M9 23L19 19M16 39L22 35M37 20l6-4m-4 14 5 3"/>`,
  fx:`<path fill="#9ceaff" fill-opacity=".3" d="M213 181Q291 147 355 141L310 163Z"/>
   <path fill="#f1ffff" d="M230 177L367 139 348 151 260 179Z"/>
   <path fill="#6bd0f2" fill-opacity=".25" stroke="#b8f8ff" d="M362 112L378 104 404 126 406 163 394 175 381 153 386 143 369 133 372 126Z M368 150L377 161 386 181 359 185 339 168Z"/>
   <path fill="#d2fbff" d="M411 116l13-11-4 16zm5 29 20 3-16 8zm-15 39 10 10-17-3zM343 110l-13-13 19 6z"/>`
 },
 'Tàng Phong':{
  motif:'hidden-edge',
  icon:`<path d="M24 6Q33 12 40 13V23Q39 34 24 42 9 34 8 23V13Q15 12 24 6Z" fill="currentColor" fill-opacity=".12"/>
   <path d="M15 33L32 15m-12 8 6 6M14 17q8-3 13 0m-13 4 8-1m5 13 6-7 1-8-6 4"/>`,
  fx:`<path fill="#438ba9" fill-opacity=".26" stroke="#aeedff" d="M105 87Q123 106 149 108Q148 155 105 185Q62 155 61 108Q86 106 105 87Z"/>
   <path fill="none" stroke="#e7fcff" d="M73 120Q107 114 136 102M80 141Q175 121 250 153Q303 174 344 155M137 148Q181 143 214 150"/>
   <path fill="#e7fcff" d="M83 156L127 113 140 107 134 121 95 162Z"/>
   <path fill="none" stroke="#fbe39c" d="M79 161l10-10m-3-1 13 13"/>`
 },
 'Hồi Lan':{
  motif:'returning-wave',
  icon:`<path d="M8 30C11 40 31 42 39 28C45 17 35 10 27 14C20 17 22 27 30 26C26 23 28 19 32 20C40 25 28 36 17 33Z" fill="currentColor" fill-opacity=".24"/>
   <path d="M8 23C10 14 19 8 28 9M6 33l3-3 4 1m26 2 3 3m-13 4 4 2"/>`,
  fx:`<path fill="#6ee1fb" fill-opacity=".35" stroke="#b8f7ff" d="M313 188C331 212 391 209 416 174C437 144 423 110 391 109C366 108 363 133 379 141C375 126 393 123 400 133C420 162 360 196 313 188Z"/>
   <path fill="#d2faff" d="M316 180C286 155 318 112 351 111C333 120 316 142 320 157Q323 170 344 164Q334 184 316 180Z"/>
   <path fill="none" stroke="#f3ffff" d="M330 189Q385 191 406 153M300 169Q299 156 304 147M421 122l6 6m-15 63 8-7"/>`
 },
 'Vạn Kiếm Quy Khư':{
  motif:'sword-rain',
  icon:`<path d="M8 13L16 18 24 35 11 22ZM40 13L37 22 24 35 32 18ZM24 6L28 13 24 32 20 13Z" fill="currentColor" fill-opacity=".45"/>
   <path d="M6 33L14 39 24 37 34 39 42 33M19 42h10"/>`,
  fx:`<path fill="#081626" stroke="#8ce8ff" d="M297 203L334 197 356 200 378 193 396 200 438 198 405 212 380 210 360 217 334 208Z"/>
   <g fill="#d3faff" stroke="#8ae6ff">
    <path d="M293 82L307 94 348 172 337 166 296 103Z M333 61L345 79 367 178 358 167 333 86Z M380 52L389 74 378 185 370 175 373 74Z M423 72L425 96 392 177 389 166 414 86Z M450 103L447 123 403 175 403 163 441 110Z"/>
   </g><path fill="none" stroke="#ffe6a4" d="M291 111l18-9m18-7 24-7m16-4 25 2m15 12 21 8m3 23 17 13"/>`
 },
 'Dẫn Xuân':{
  motif:'sprout',
  icon:`<path d="M24 37V23M24 29Q10 30 9 16Q22 16 24 29ZM24 24Q25 11 39 10Q39 23 24 24Z" fill="currentColor" fill-opacity=".2"/>
   <path d="M12 38Q24 32 36 38M17 41h14M8 9v6m-3-3h6"/>`,
  fx:`<path fill="none" stroke="#b0ffc5" d="M65 212Q105 196 146 212M99 208Q68 154 121 118M117 207Q152 169 128 148"/>
   <path fill="#73dc96" stroke="#ddffd2" d="M97 179Q66 176 59 145Q86 148 97 179ZM101 149Q105 119 144 116Q130 148 101 149ZM127 185Q139 163 167 168Q151 192 127 185Z"/>
   <path fill="#fff3a9" d="M75 121l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM153 100l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>`
 },
 'Thanh Chướng':{
  motif:'canopy',
  icon:`<path d="M5 24Q24 5 43 24L35 33 24 40 13 33Z" fill="currentColor" fill-opacity=".17"/>
   <path d="M5 24Q14 17 24 27Q34 17 43 24M24 27v13m0-29Q26 7 32 6q-1 7-8 8"/>
   <path d="M15 29v6m-3-3h6m15-5v6m-3-3h6"/>`,
  fx:`<path fill="#4ca88e" fill-opacity=".25" stroke="#bcffe4" d="M42 202Q43 106 110 103Q174 107 178 202L158 215H64Z"/>
   <path fill="none" stroke="#dcffd3" d="M47 175Q76 150 110 172Q144 150 175 175M110 172V110M52 204Q110 216 167 204"/>
   <path fill="#78efac" stroke="#d9ffbf" d="M110 105Q103 87 84 87Q88 107 110 105Q113 83 137 79Q134 101 110 105Z"/>
   <path fill="#ffed9b" d="M62 157h5v8h8v5h-8v8h-5v-8h-8v-5h8zM150 133h4v6h6v4h-6v6h-4v-6h-6v-4h6z"/>`
 },
 'Tục Mạch':{
  motif:'pulse',
  icon:`<path d="M24 42C18 37 7 31 7 19C7 10 17 7 24 15C31 7 41 10 41 19C41 31 30 37 24 42Z" fill="currentColor" fill-opacity=".13"/>
   <path d="M5 25h10l4-7 6 13 4-8 4 2h10"/>`,
  fx:`<path fill="none" stroke="#88ebae" stroke-opacity=".62" d="M43 164C44 132 75 129 103 149C128 127 159 133 163 157C170 180 141 199 103 219C67 200 44 185 43 164Z"/>
   <path fill="none" stroke="#76dfae" stroke-width="8" stroke-opacity=".42" d="M39 177H71L86 154 105 192 123 143 138 175H175"/>
   <path fill="none" stroke="#efffe2" d="M39 177H71L86 154 105 192 123 143 138 175H175"/>
   <circle cx="39" cy="177" r="4" fill="#dbffcc"/><circle cx="175" cy="175" r="4" fill="#dbffcc"/>`
 },
 'Cửu Chuyển Hoàn Sinh':{
  motif:'ninefold',
  icon:`<circle cx="24" cy="24" r="16" stroke-dasharray="6 3"/>
   ${Array.from({length:9},(_,i)=>`<path transform="rotate(${i*40} 24 24)" d="M24 5l2 3-2 3-2-3Z" fill="currentColor"/>`).join('')}
   <path fill="currentColor" fill-opacity=".23" d="M24 13Q36 25 24 34Q12 25 24 13Z"/><path d="M24 20v8m-4-4h8"/>`,
  fx:`<ellipse cx="104" cy="159" rx="67" ry="72" fill="#4eb48e" fill-opacity=".18" stroke="#9ef3be" stroke-dasharray="23 11"/>
   <g transform="translate(104 159)">
    ${Array.from({length:9},(_,i)=>`<path transform="rotate(${i*40})" d="M0 -45Q-16 -56 0 -67Q13 -56 0 -45Z" fill="#9cf8b7" stroke="#fff1af"/>`).join('')}
    <path fill="#e2ffc5" d="M-4 -22h8v13h13v8H4v13h-8V-1h-13v-8h13z"/>
   </g><path fill="none" stroke="#e0ffe1" d="M48 194Q103 224 160 194M39 146Q103 113 168 146"/>`
 },
 'Trấn Sơn':{
  motif:'mountain',
  icon:`<path fill="currentColor" fill-opacity=".21" d="M5 36L15 19 20 24 27 11 43 36Z"/>
   <path d="M20 24L26 21 30 25 33 22M9 40h30M25 7h4m-2-2v4M6 29v-7m36 7v-7"/>`,
  fx:`<path fill="#544678" fill-opacity=".58" stroke="#eed0ff" d="M34 205L64 152 80 165 105 115 134 159 147 148 177 204 151 223 62 222Z"/>
   <path fill="none" stroke="#ffdf9e" d="M71 182L105 142 127 172M43 211Q105 227 165 211M28 218Q106 247 183 218"/>
   <path fill="#ffe2ab" d="M48 177L43 165l-8 11 3 10zM158 169l8-15 7 15-7 6zM182 199l12-5-3 9zM27 202l-9-3 1 8z"/>`
 },
 'Dịch Vị':{
  motif:'paired-seals',
  icon:`<path fill="currentColor" fill-opacity=".18" d="M15 7L23 15 15 23 7 15ZM33 25L41 33 33 41 25 33Z"/>
   <path d="M27 11Q37 11 39 20l-5-2m5 2 3-5M21 37Q11 37 9 28l5 2m-5-2-3 5"/>`,
  fx:`<path fill="#67519c" fill-opacity=".22" stroke="#ead1ff" d="M98 135l48 56-48 36-48-36zM359 107l40 42-40 42-40-42z"/>
   <path fill="none" stroke="#ffde94" d="M98 160l27 31-27 19-27-19zM359 126l22 23-22 23-22-23zM143 174Q226 110 317 133l-10-13m10 13-16 3M322 172Q238 217 152 205l11 11m-11-11 15-5"/>`
 },
 'Chiếu Ảnh':{
  motif:'mirror',
  icon:`<path d="M28 6L42 24 28 42 15 24Z" fill="currentColor" fill-opacity=".2"/>
   <path d="M28 13L36 24 28 35 21 24ZM6 14L15 17M5 24h7m-6 10 9-3"/><path d="M28 17v14"/>`,
  fx:`<path fill="#9b80da" fill-opacity=".35" stroke="#efdaff" d="M136 90L176 145 136 203 96 145ZM136 104L165 145 136 188 107 145Z" fill-rule="evenodd"/>
   <path fill="#dec4ff" fill-opacity=".28" d="M137 144L324 118 379 139 176 153Z"/>
   <path fill="none" stroke="#fff0c5" d="M108 169l52-47M119 176l18-16m23-16 186-18m-170 25 148-6"/>
   <path fill="#f1d4ff" d="M357 104l4 14 15 5-15 4-4 15-5-15-14-4 14-5zM383 146l2 8 8 3-8 3-2 8-3-8-8-3 8-3z"/>`
 },
 'Tinh La Hộ Giới':{
  motif:'star-dome',
  icon:`<path fill="currentColor" fill-opacity=".17" d="M6 33L11 18 24 9 37 18 42 33 24 40Z"/>
   <path d="M6 33l18-9 18 9M11 18l13 6 13-6M24 9v31"/>
   <g fill="currentColor"><circle cx="24" cy="9" r="2"/><circle cx="11" cy="18" r="1.7"/><circle cx="37" cy="18" r="1.7"/><circle cx="24" cy="24" r="2.4"/><circle cx="6" cy="33" r="1.6"/><circle cx="42" cy="33" r="1.6"/></g>`,
  fx:`<path fill="#9074c5" fill-opacity=".22" stroke="#f1d8ff" d="M26 192L47 127 104 85 163 123 189 192 145 215 70 215Z"/>
   <path fill="none" stroke="#e4c2ff" d="M26 192L82 167 47 127 133 147 104 85 82 167 163 123 133 147 189 192 82 167 145 215 133 147 70 215Z"/>
   <g fill="#ffedba"><circle cx="26" cy="192" r="4"/><circle cx="47" cy="127" r="5"/><circle cx="104" cy="85" r="6"/><circle cx="163" cy="123" r="5"/><circle cx="189" cy="192" r="4"/><circle cx="82" cy="167" r="5"/><circle cx="133" cy="147" r="5"/></g>`
 }
};
// Inner SVG markup for the arena's .a28-bookFx group.
function flourish(book){
 if(typeof book!=='string'||!Object.hasOwn(bookArt,book))return '';
 const {motif,fx}=bookArt[book];
 return `<g data-motif="${motif}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${fx}</g>`
}
const titles=['Thanh Vân Kiếm Phái','Xuân Linh Cốc','Tinh La Các'];
const own=(o,k)=>Object.hasOwn(o,k);
const plain=o=>o&&typeof o==='object'&&!Array.isArray(o);
const number=(n,max=1000000)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
const named=t=>typeof t==='string'&&/^[\p{L}][\p{L}\p{M} ]{1,29}$/u.test(t);
const unique=a=>Array.isArray(a)&&new Set(a).size===a.length;
const local=()=>wMode()?s.w?.guild:s.order20;
const active=()=>!!s.sonMon&&!s.sonMon.retired&&!local()?.rank;
const status=()=>active()?s.sonMon.name+' · '+(s.sonMon.path==='member'?ranks[s.sonMon.rank]:'Chưởng môn'):'';
function reconcile(){
 // Before beta 0.2, local membership and a separate lineage could both be active.
 if(s.sonMon&&local()?.rank)s.sonMon.retired=true;
 if(active()&&!s.campaign&&s.sect===3)s.sect=0;
 if(active()&&wMode())local().view='hall'
}
function valid(r){
 const x=r.sonMon,b=r.battle?.sonArt;
 if(x===undefined)return b===undefined;
 if(!plain(x)||x.retired!==undefined&&typeof x.retired!=='boolean'||x.version!==1||!named(x.name)||!['member','founder'].includes(x.path)||
    ![x.day,x.rep,x.trust,x.stock,x.standing].every(n=>number(n))||!number(x.rank,3)||
    !unique(x.books)||x.books.length>12||!x.books.every(t=>library.includes(t))||
    !unique(x.pupils)||x.pupils.length>2+Math.floor(x.rep/5)||!x.pupils.every(named)||
    !Array.isArray(x.orders)||!plain(x.halls)||!plain(x.bonds))return false;
 const member=x.path==='member';
 if(member&&(!keys.includes(x.lineage)||x.pupils.length||Object.keys(x.halls).length||x.orders.length>1))return false;
 if(!member&&(!Object.keys(x.halls).length||x.rank!==0))return false;
 if(Object.entries(x.halls).some(([k,v])=>!keys.includes(k)||!number(v,4)||!v))return false;
 const earned=member?branches[x.lineage].slice(1,x.rank+2):keys.flatMap(k=>branches[k].slice(1,1+(x.halls[k]||0)));
 if(x.originSect!==undefined){
   const o=x.originSect;
   if(member||!plain(o)||!named(o.name)||!keys.includes(o.lineage)||o.rank!==3||!number(o.standing)||o.standing<18)return false;
   earned.push(...branches[o.lineage].slice(1))
 }
 if(x.books.length!==new Set(earned).size||earned.some(t=>!x.books.includes(t)))return false;
 if(x.orders.some(o=>!plain(o)||!tasks.includes(o.task)||!number(o.due)||o.due<=x.day||o.due>x.day+work[o.task].days||
    (member?o.name!==undefined:!x.pupils.includes(o.name)))||!unique(x.orders.map(o=>o.name)))return false;
 if(x.partner!==null&&(!people.includes(x.partner)||x.bonds[x.partner]?.stage!=='pledged'||HeartHouse.count(r.fate)>0))return false;
 for(const [k,a] of Object.entries(x.bonds)){
   if(!people.includes(k)||!plain(a)||!number(a.choice,1)||!number(a.trust,3)||!number(a.next)||
      !['met','invited','friends','pledged'].includes(a.stage)||(a.stage==='pledged')!==(x.partner===k)||
      typeof a.result!=='string'||a.result.length>500)return false
 }
 if(b!==undefined&&(!plain(b)||!number(b.shield,r.max)||!plain(b.ready)||
    (b.next!==null&&!x.books.includes(b.next))||
    Object.entries(b.ready).some(([t,n])=>!x.books.includes(t)||!number(n,100010))))return false;
 return true
}
function annual(){
 const x=s.sonMon;if(!x)return;
 if(!active()){x.day++;for(const o of x.orders)o.due++;return}
 const finished=x.orders.filter(o=>o.due===x.day+1);
 s.sonMon=act(x,{type:'tick',days:1});
 for(const o of finished)s.log[0].body+=' • '+(o.name||x.name)+' hoàn thành '+work[o.task].label+' · '+reward(o.task)
}
function reward(k){
 const t=work[k];return [[t.rep,'uy danh'],[t.stock,'vật tư'],[t.trust,'lòng tin']].filter(a=>a[0]).map(([n,l])=>'+'+n+' '+l).join(' · ')
}
function detail(t,compact=false){
 const [power,heal,guard,cost,delay]=skills[library.indexOf(t)];
 return 'Công ×'+power+(heal?' · Hồi '+heal+'% máu':'')+(guard?' · Khiên '+guard+'% máu':'')+(compact?'':' · '+cost+' linh tức')+' · Hồi chiêu '+delay+' lượt'
}
function bookLabel(t,compact=false){
 const {motif,icon}=bookArt[t];
 const school=keys[Math.floor(library.indexOf(t)/4)];
 return `<svg class="smBookIcon" data-school="${school}" data-motif="${motif}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"
   fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>
   <span class="smBookText"><b>${t}</b><small>${detail(t,compact)}</small></span>`
}
function available(b,t){
 if(!s.sonMon?.books.includes(t))return false;
 return (b.sonArt?.ready[t]||0)<=Clash.state(b).hero&&Spirit26.energy()>=skills[library.indexOf(t)][3]
}
function technique(b,atk,m,normal,visual){
 const a=b.sonArt,t=a?.next;if(!t)return normal;
 a.next=null;if(!available(b,t))return normal;
 const result=cast(s.sonMon,t,{hp:s.hp,maxHp:s.max,attack:Math.max(1,Math.floor(atk)),qi:Spirit26.energy(),turn:Clash.state(b).hero,enemyHp:b.hp,shield:a.shield,ready:a.ready},b);
 if(!Spirit26.spend(skills[library.indexOf(t)][3]))return normal;
 s.hp=result.hp;a.ready=result.ready;a.shield=result.shield;
 if(visual){visual.lineage=result.lineage;visual.book=t}
 m.sonMove=t+(a.shield?' · Khiên '+a.shield:'');
 return Math.round(Math.max(1,Math.floor(atk))*skills[library.indexOf(t)][0])
}
function artSheet(x,b){
 const qi=Spirit26.energy(),cap=Spirit26.cap();
 const rows=x.books.map((t,j)=>{
   const idx=library.indexOf(t),cost=skills[idx][3],turns=(b.sonArt?.ready[t]||0)-Clash.state(b).hero;
   const state=turns>0?'Còn '+turns+' lượt':cost>cap?'Cần nâng giới hạn linh tức lên '+cost:cost>qi?'Thiếu '+(cost-qi)+' linh tức':b.sonArt?.next===t?'Đã chọn':'';
   const label=bookLabel(t,true)+'<span class="smArtMeta"><span class="smCost">'+cost+' linh tức</span>'+
     (state?'<span class="smState">'+state+'</span>':'')+'</span>';
   return btn('smCast:'+j,label,'','smArt'+(b.sonArt?.next===t?' smQueued':''),!available(b,t))
 }).join('');
 return '<div class="modalHead spread"><h2>Truyền thừa</h2>'+ib('close','close','Đóng')+'</div><section class="sm37 smArts">'+
   meter('Linh tức',qi,cap)+'<p>Trận đấu đang tạm dừng. Chọn chiêu cho lượt tới.</p>'+
   (b.sonArt?.next?btn('smClear','Hủy chiêu đã chọn'):'')+'<div class="smArtList">'+rows+'</div></section>'
}
function fight(id,i){
 if(!['smArts','smCast','smClear'].includes(id))return false;
 const b=s.battle,x=s.sonMon;
 if(!b||!alive()||!x)return true;
 if(id==='smArts'&&!dlg.open){
  modal='smArts';
  dlg.innerHTML=artSheet(x,b);
  dlg.showModal();dlg.scrollTop=0
 }else if(dlg.open&&modal==='smArts'&&id!=='smArts'){
  if(id==='smCast'&&(!number(i,x.books.length-1)||!available(b,x.books[i])))return true;
  (b.sonArt??={next:null,ready:{},shield:0}).next=id==='smClear'?null:x.books[i];
  dlg.close();save();render()
 }
 return true
}
const views=new WeakMap();
const view=()=>{if(!views.has(s))views.set(s,{page:-1,focus:0,actions:[]});return views.get(s)};
function control(title,fn,off=false,cls=''){
 const actions=view().actions,n=actions.length;actions.push(off?null:fn);
 const markup=btn('smDo:'+n,title,'',cls,off);
 return /smBranch|smTabItem/.test(cls)?markup.replace('<button ','<button aria-pressed="'+cls.includes('smSelected')+'" '):markup
}
function openPage(page){
 const v=view();v.page=page;v.focus=0;render();
 const pane=document.querySelector('.deskBody');if(pane)pane.scrollTop=0
}
function commit(evt,msg){
 if((local()?.rank||s.sonMon?.retired)&&!['visit','reply','release'].includes(evt.type))throw Error('Hãy rời phái hiện tại trước.');
 const next=act(s.sonMon,evt);
 if(Free.active()&&next.path==='founder'){
   Houses.bind(next);
   if(evt.type==='recruit'&&next.pupils.length>=Houses.caps[next.size])throw Error('Sơn môn đã đủ người. Hãy thăng bậc trước.')
 }
 if(!valid({...s,sonMon:next}))throw Error('Không thể ghi thay đổi này.');
 s.sonMon=next;reconcile();log(next.name,msg);save();render()
}
function onAction(id,i,tab,ask){
 if(id==='smVisit'&&s.sonMon&&(tab==='manual'||tab==='heart')){
   if(!alive()||s.battle||s.victory18||s.outcome16||dlg.open||Road.compulsory())return true;
   const v=view();v.page=tab==='heart'?2:1;v.focus=tab==='heart'&&s.sonMon.partner?people.indexOf(s.sonMon.partner):0;
   Desk.go('tab-guild');return true
 }
 if(id!=='smDo')return false;
 if(tab!=='guild'||!alive()||s.battle||s.victory18||s.outcome16||dlg.open||Road.compulsory())return true;
 try{view().actions[i]?.(ask)}catch(e){const err=el('smError');if(err){err.textContent=e.message;const input=el('smName');if(input){input.setAttribute('aria-invalid','true');input.focus()}err.scrollIntoView({block:'nearest'})}else notify(e.message)}
 return true
}
// One landscape for the gate and the hall. It stays behind the text at narrow widths.
const ridge=`<svg class="smRidge" aria-hidden="true" viewBox="0 0 480 136" preserveAspectRatio="xMaxYMax meet">
 <circle cx="343" cy="55" r="40" fill="#f4ca7b" opacity=".12"/><circle cx="343" cy="55" r="32" fill="#ffdfa0"/>
 <path fill="#829d86" d="M0 132L65 86 109 96 189 43 203 53 238 31 292 76 340 55 387 85 455 21 480 34V136H0Z"/>
 <path fill="#486c63" d="M0 120L119 71 168 95 227 63 279 94 310 73 342 90 423 55 447 71 480 46V136H0Z"/>
 <path fill="#244e47" d="M0 110L100 88 175 112 242 85 287 108 358 72 404 88 480 53V136H0Z"/>
 <g fill="#092e2e">
 <path d="M0 136L109 99 158 120 237 99 286 115 335 98 359 94 370 85 417 85 438 74 468 82 480 74V136Z"/>
 <path d="M368 90V69h47v21zm4-25V51h39v14zm6-18V35h27v12zm12-35h3v15h-3z"/>
 <path d="M391 19Q384 32 364 32l9 6h37l9-6q-18 0-28-13m0 15q-11 13-36 12l13 8h47l13-8q-25 1-37-12m0 15q-14 14-44 15l16 8h57l16-8q-29 0-45-15"/>
 <path d="M451 75V29l-11 21h7l-14 14h9l-12 11zm3 0V35l10 18h-6l13 13h-9l11 10zM311 112V70l-10 19h6l-12 12h6l-8 10zm2-5V72l10 17h-6l12 12h-6l6 6z"/>
 </g>
 <path stroke="#ffe4a6" stroke-width="3" d="M383 40v4m8-4v4m8-4v4m-22 12v5m9-5v5m10-5v5m9-5v5m-30 13v8m11-8v8m10-8v8m11-8v8"/>
 <path d="M224 32q7 0 10 4 4-6 11-6m10-8q5 0 7 3 3-4 9-4m-14 24q4-1 7 2 3-4 9-3" stroke="#ffe6ab" fill="none" stroke-width="1.5"/>
 </svg>`;
const signs=['atk','leaf','shard'],traits=['Tấn công','Hồi phục','Hộ thân'];
function sealMark(j){return '<span class="smMark">'+icon(signs[j])+'</span>'}
function banner(title,rank,action=''){
 return '<header class="smBanner">'+ridge+'<div><span>'+rank+'</span><h2>'+esc(title)+'</h2></div>'+action+'</header>'
}
function meter(label,n,goal){
 return '<div class="smMeter"><span>'+label+'</span><b>'+n+' / '+goal+'</b><progress aria-label="'+label+'" max="'+goal+'" value="'+Math.min(n,goal)+'"></progress></div>'
}
function selectBranch(j){
 const input=el('smName'),name=input?.value;
 view().focus=j;render();
 if(name!=null&&el('smName'))el('smName').value=name;
 app.querySelector('.smBranch.smSelected')?.focus({preventScroll:true})
}
function enlist(){
 const v=view(),hall=keys[v.focus],school=titles[v.focus];
 const options=keys.map((k,j)=>control(sealMark(j)+'<b>'+branches[k][0]+'</b><small>'+traits[j]+'</small>',()=>selectBranch(j),false,'smBranch'+(v.focus===j?' smSelected':''))).join('');
 return banner('Chọn truyền thừa','Sơn môn')+'<div class="smBranches" role="group" aria-label="Truyền thừa">'+options+'</div>'+
  '<ul class="smBookList smPath" role="list" aria-live="polite">'+branches[hall].slice(1).map(t=>'<li class="smBookCard">'+bookLabel(t)+'</li>').join('')+'</ul>'+
  '<div class="smGrid smRoutes"><article><h3>Nhập môn</h3><p>Từ Ngoại môn tu đến Trưởng lão. Tích đủ 6 vật tư để lập phái riêng.</p><p class="smStarter">'+icon('book')+' Học '+branches[hall][1]+' ngay khi bái sư. Đổi bí kíp tu chính đầu tiên với 6 vật tư.</p>'+
  control('Gia nhập '+school,ask=>{
    const stat=[0,2,5][keys.indexOf(hall)],grace=SchoolExam.tolerance(Stats.values()[stat]);
    ask('Gia nhập '+school+'?', 'Vượt ba ải để học '+branches[hall][1]+'. '+Stats.names[stat]+' cho phép sai '+grace+' lần. Trượt mất tối đa 50 máu, giữ ít nhất 1.','Dự thi · 1 năm',()=>{
      if(s.sonMon||local()?.rank)return;
      SchoolExam.begin(school,grace,trial=>{
        if(s.sonMon||local()?.rank||!Desk.is('guild')||Road.compulsory())return;
        if(trial.win){
          s.sonMon=act(null,{type:'join',hall,name:school});
          reconcile()
        }
        Life.year((trial.win?'Bái nhập ':'Trượt khảo hạch · ')+school,trial.text+(trial.win?' Học '+branches[hall][1]+'.':''),{hp:-trial.loss});
        Desk.refresh(true)
      })
    },null,12)
  },false,'primary')+
  '</article><article><h3>Khai tông lập phái</h3>'+field('Tên môn phái','Thanh Vân Môn')+control('Tự lập phái',ask=>{
   const name=el('smName').value.trim();
   const evt={type:'found',name,hall};act(null,evt);
   ask('Khai lập '+name+'?', 'Ngươi sẽ làm chưởng môn và mở '+branches[hall][0]+'.','Khai phái',()=>commit(evt,'Khai phái · '+branches[hall][1]))
 })+'</article></div><p class="smHint">Mỗi người chỉ được theo một phái. Hãy rời phái hiện tại trước khi đổi môn.</p>'
}
function field(label,example){return '<label>'+label+'<input id="smName" aria-describedby="smError" autocomplete="off" maxlength="30" placeholder="'+example+'"></label><small>2–30 chữ cái và khoảng trắng</small>'}
function jobs(x,name){
 const pending=x.orders.find(o=>o.name===name);
 if(pending){
   const job=work[pending.task],left=pending.due-x.day;
   return '<div class="smActiveJob"><b>'+job.label+'</b><small>'+reward(pending.task)+'</small><strong>Còn '+left+' năm</strong></div>'
 }
 return tasks.map(task=>control('<span class="smDuration">'+work[task].days+' năm</span><b>'+work[task].label+'</b><small>'+reward(task)+'</small>',()=>commit({type:name?'send':'duty',name,task},(name||'Ngươi')+' nhận việc · '+work[task].label),false,'smChoice')).join('')
}
function manage(x){
 if(x.path==='member'){
   const n=x.rank,can=n===3&&!x.orders.length&&x.stock>=6;
   const rise=n<3?control('Thăng '+ranks[n+1],()=>commit({type:'promote'},'Thăng '+ranks[n+1]+' · Học '+branches[x.lineage][n+2]),x.standing<[4,10,18][n]||x.trust<=n,'primary'):
      field('Tên phái mới','Vân Sơn Các')+control('Tách phái · 6 vật tư',ask=>{
        const evt={type:'establish',name:el('smName').value.trim(),confirm:true};
        act(x,evt);ask('Rời '+x.name+'?', 'Dùng 6 vật tư lập '+evt.name+'. Giữ công pháp và tình duyên, rời chức Trưởng lão.','Xác nhận tách phái',()=>commit(evt,'Tách phái từ '+x.name))
      },!can,'primary');
   const progress=n<3?'<div class="smProgress">'+meter('Cống hiến',x.standing,[4,10,18][n])+meter('Lòng tin',x.trust,n+1)+'</div>'+'<p>Mỗi năm làm nhiệm vụ được 1 cống hiến.</p>':
     meter('Vật tư',x.stock,6)+'<p>'+(x.orders.length?'Hoàn thành nhiệm vụ trước khi tách phái.':x.stock<6?'Mỗi lần mở vườn nhận 3 vật tư.':'Đã đủ điều kiện tách phái.')+'</p>';
   const lesson=n<3?'<div class="smBookCard smNextBook">'+bookLabel(branches[x.lineage][n+2])+'</div>':'';
   return '<div class="smGrid smMember"><article><h3>'+(n<3?'Tiến tới '+ranks[n+1]:'Tách phái')+'</h3>'+progress+lesson+rise+'</article><article><h3>Nhiệm vụ bản môn</h3>'+jobs(x)+'</article></div>'
 }
 const cap=Math.min(2+Math.floor(x.rep/5),Free.active()?Houses.caps[x.size??0]-1:Infinity);
 return (Free.active()?Houses.founderPanel(x):'')+'<div class="smGrid"><article><h3>Đệ tử · '+x.pupils.length+'/'+cap+'</h3><p>Mỗi 5 uy danh thêm một chỗ. Cử đệ tử đi làm việc để mở phân đường.</p>'+field('Tên đệ tử','Thanh Tùng')+control('Thu nhận',()=>{
   const name=el('smName').value.trim();commit({type:'recruit',name},'Thu nhận đệ tử '+name)
 },x.pupils.length>=cap,'primary')+'</article>'+x.pupils.map(name=>'<article><h3>'+esc(name)+'</h3>'+jobs(x,name)+'</article>').join('')+'</div>'
}
function scrolls(x){
 const cards=keys.flatMap((hall,b)=>{
   const learned=branches[hall].slice(1).filter(t=>x.books.includes(t)).length;
   if(!learned)return [];
   return SchoolLibrary.lineageList(b).map(({id,cost,grade})=>{
     const t=branches[hall][grade+1];
     const reason=()=>Dao.owned().includes(id)?'Đã sở hữu':!x.books.includes(t)?'Cần học '+t:x.stock<cost?'Thiếu '+(cost-x.stock)+' vật tư':'';
     const title=Dao.names[id]+' · '+Dao.grades[grade]+' phẩm';
     const claim=ask=>ask('Đổi '+title+'?', 'Dùng '+cost+' vật tư để lấy bí kíp. Có thể chọn tu chính hoặc tu phụ trong Công pháp.','Đổi bí kíp',()=>{
       if(s.sonMon!==x||!active()||view().page!==1||!Desk.is('guild')||reason())return;
       x.stock-=cost;
       const note=Dao.findBook(id,grade);
       log('Đổi bí kíp · '+x.name,note);save();render();notify(note)
     });
     return '<article><h3>'+title+'</h3><p>'+esc(Dao.preview(id,grade))+'</p>'+control((reason()||'Đổi')+' · '+cost+' vật tư',claim,!!reason(),'primary')+'</article>'
   })
 });
 return '<h3>Bí kíp tu chính và tu phụ</h3><p>Mỗi chiêu mở 5 bí kíp cùng phẩm. Mở vườn linh dược để tích vật tư.</p><div class="smGrid">'+cards.join('')+'</div>'
}
function books(x){
 return (x.path==='founder'?'<div class="smGrid">'+keys.map(hall=>{
  const n=x.halls[hall]||0,l=n+1;
  return '<article><h3>'+branches[hall][0]+' · '+n+'/4</h3>'+(n===4?'<p>Đã viên mãn</p>':'<p>Cần '+(l*2)+' uy danh · '+(l-1)+' lòng tin</p>'+
    '<div class="smBookCard smNextBook">'+bookLabel(branches[hall][l])+'</div>'+
    control((n?'Nâng cấp':'Xây')+' · '+(l*2)+' vật tư',()=>commit({type:'build',hall},branches[hall][0]+' cấp '+l),x.rep<l*2||x.trust<l-1||x.stock<l*2,'primary'))+'</article>'
 }).join('')+'</div>':'')+scrolls(x)+'<h3>Chiêu đã học · '+x.books.length+'/12</h3><p>Khi giao đấu, mở Truyền thừa và chọn chiêu cho lượt kế tiếp. Chiêu dùng linh tức của nhân vật.</p><ul class="smBookList" role="list">'+x.books.map(t=>'<li class="smBookCard">'+bookLabel(t)+'</li>').join('')+'</ul>'
}
function bonds(x){
 const v=view(),id=people[v.focus],a=x.bonds[id],e=encounters[id],locked=!!x.partner||HeartHouse.count(s.fate)>0;
 let body='<h3>'+e[0]+' · '+e[1]+' tuổi · '+e[2]+'</h3>';
 if(!a){
   if(x.retired)return '<div class="smTabs">'+people.map((k,j)=>x.bonds[k]?control(encounters[k][0],()=>{v.focus=j;render()},false,'smTabItem'):'').join('')+'</div><p>Chọn một người quen cũ.</p>';
   body+='<p>'+e[3]+'</p><blockquote>“'+e[4]+'”</blockquote>'+[0,1].map(choice=>{
    const [title,result,cost,trust,rep]=e[5+choice];
    return control('<b>'+title+'</b><small>'+(cost?cost+' vật tư · ':'')+'+'+trust+' thân thiết · +'+rep+' uy danh</small>',()=>commit({type:'meet',id,choice},e[0]+' · '+result),x.stock+cost<0,'smChoice')
   }).join('')
 }else{
   body+='<p>'+esc(a.result)+'</p><b>Thân thiết · '+a.trust+'/3</b> ';
   if(a.stage==='met')body+=control(a.next>x.day?'Tái ngộ sau '+(a.next-x.day)+' năm':'Tái ngộ',()=>commit({type:'visit',id},'Tái ngộ '+e[0]),x.day<a.next);
   else if(a.stage==='invited')body+='<p>'+(locked?'Đã có người đồng hành. Hai người vẫn có thể làm bạn.':'Mỗi lúc chỉ có thể hẹn ước với một người.')+'</p>'+control('Hẹn ước',ask=>ask('Hẹn ước với '+e[0]+'?', 'Khi còn hẹn ước, ngươi không thể kết duyên với người khác.','Hẹn ước',()=>commit({type:'reply',id,accept:true},'Hẹn ước cùng '+e[0])),locked,'primary')+control('Làm bằng hữu',()=>commit({type:'reply',id,accept:false},'Kết bạn cùng '+e[0]));
   else if(a.stage==='pledged')body+='<p>Đã hẹn ước</p>'+control('Giải ước',ask=>ask('Giải ước với '+e[0]+'?', 'Hai người sẽ mãi là bằng hữu.','Giải ước',()=>commit({type:'release',id},'Giải ước với '+e[0])));
   else body+='<p>Đã kết bằng hữu</p>'
 }
 return '<div class="smTabs">'+people.map((k,j)=>control(encounters[k][0]+(x.partner===k?' ♥':x.bonds[k]?.stage==='met'?'<small>'+(x.bonds[k].next>x.day?'Còn '+(x.bonds[k].next-x.day)+' năm':'Đã tới hẹn')+'</small>':''),()=>{v.focus=j;render()},false,'smTabItem'+(j===v.focus?' smSelected':''))).join('')+'</div><article>'+body+'</article>'
}
function returnSeal(x){
 return control('Rời phái',ask=>ask('Rời '+x.name+'?', 'Nhiệm vụ và chức vị sẽ tạm dừng. Giữ công pháp và tình duyên. Có thể trở lại khi chưa theo phái khác.','Trả thẻ · 1 năm',()=>{
   if(s.sonMon!==x||!active()||!Desk.is('guild'))return;
   x.retired=true;view().page=-1;
   if(!s.campaign)s.sect=3;
   Life.year('Rời '+x.name,'Ngươi trao lại thẻ môn phái, gói những cuốn kinh đã học vào tay nải.',{});
   Desk.refresh(true)
 },null,12),s.age+1>=Stats.life(),'plain')
}
function archive(x,v){
 const restore=local()?.rank?'<p>Rời phái hiện tại trước khi trở lại.</p>':control('Trở lại '+esc(x.name),ask=>ask('Nhận lại thẻ '+x.name+'?', 'Tiếp tục chức vị và nhiệm vụ trước đây.','Trở lại · 1 năm',()=>{
   if(s.sonMon!==x||!x.retired||local()?.rank||!Desk.is('guild'))return;
   delete x.retired;reconcile();v.page=0;
   Life.year('Trở lại '+x.name,'Dưới mái hiên cũ, một tấm thẻ vẫn đợi ngươi.',{});Desk.refresh(true)
 },null,12),s.age+1>=Stats.life(),'primary');
 const heading=banner(x.name,'Đã rời phái');
 if(v.page===2)return heading+(Object.keys(x.bonds).length?bonds(x):'<p>Ngươi chưa kết giao với ai tại đây.</p>');
 if(v.page===1)return heading+'<h3>Chiêu vẫn dùng được khi giao đấu</h3><ul class="smBookList">'+x.books.map(t=>'<li class="smBookCard">'+bookLabel(t)+'</li>').join('')+'</ul>';
 return heading+'<article><h3>'+(x.path==='member'?ranks[x.rank]:'Chưởng môn')+' · '+x.stock+' vật tư</h3><p>Nhiệm vụ và chức vị đã tạm dừng. Những chiêu đã học vẫn dùng được.</p>'+restore+'</article>'
}
function panel(original){
 const v=view(),x=s.sonMon;v.actions=[];
 if(active()&&v.page<0)v.page=0;
 if(!x&&local()?.rank)return original();
 if(v.page<0){
  const member=local();
  const label=x?esc(x.name):'Mở Sơn Môn';
  const entry=control('<b>'+label+'</b><span>'+(x?'Phái cũ':'Bái sư hoặc tự lập phái')+' ›</span>',()=>openPage(0),false,'smGate');
  const body=original();
  if(member?.rank){
   if(member.hall29?.page)return body;
   return body+'<div class="smEntry secondaryGate">'+entry+'</div>'
  }
  return '<div class="smEntry"><h2>Tông môn</h2>'+entry+'</div>'+body
 }
 const tabs=x?.retired?['Phái cũ','Công pháp','Tình duyên']:['Sơn môn','Phân đường & công pháp','Tình duyên'];
 const nav=(active()?'':control('‹ Tông môn',()=>openPage(-1),false,'smReturn'))+(x?tabs.map((n,j)=>control(n,()=>openPage(j),false,'smTabItem'+(v.page===j?' smSelected':''))).join(''):'');
 if(x?.retired)return '<section class="sm37"><nav class="smTabs">'+nav+'</nav>'+archive(x,v)+'</section>';
 let head='';
 if(x){
   const advance=control('Qua 1 năm',()=>{
     Life.year('Sơn môn · '+x.name,'Ngươi khép sổ việc cuối năm, để lại một trang trắng cho việc đầu tiên sau hồi chuông sáng.',{});save();render()
   },s.age+1>=Stats.life(),'primary');
   head=banner(x.name,(x.path==='member'?ranks[x.rank]:'Chưởng môn')+' · Năm thứ '+(x.day+1),advance)+
     '<div class="smLedger">'+[['Uy danh',x.rep,'crown'],['Vật tư',x.stock,'bag'],['Lòng tin',x.trust,'pair']].map(([l,n,k])=>'<div>'+icon(k)+'<span>'+l+'</span><b>'+n+'</b></div>').join('')+'</div>';
   const dates=people.filter(id=>x.bonds[id]?.stage==='met').map(id=>[id,x.bonds[id].next-x.day]).sort((a,b)=>a[1]-b[1]);
   if(dates.length&&v.page!==2){
     const [id,left]=dates[0];
     head+=control(icon('letter')+'<span>'+encounters[id][0]+' · '+(left>0?'Hẹn sau '+left+' năm':'Đã tới hẹn')+'</span>'+icon('next'),()=>{v.page=2;v.focus=people.indexOf(id);render()},false,'smAppointment')
   }
 }
 return '<section class="sm37"><nav class="smTabs" aria-label="Sơn môn">'+nav+'</nav>'+head+'<div role="alert" id="smError"></div>'+(!x?enlist():v.page===1?books(x):v.page===2?bonds(x):(Free.active()&&x.path==='founder'?'':WarTable.panel())+manage(x))+
   (x?'<p class="smHint">Nhiệm vụ và cuộc hẹn vẫn tiến triển khi tu luyện hoặc đi đường.</p>'+(v.page===0?returnSeal(x):''):'')+'</section>'
}
function shortcut(heart=false){
 const x=s.sonMon;if(!x)return '';
 const label=heart?(x.partner?'Hẹn ước · '+encounters[x.partner][0]:'Gặp gỡ tại Sơn môn'):'Truyền thừa · '+x.books.length+' chiêu';
 return '<div class="smEntry">'+btn('smVisit','<b>'+esc(x.name)+'</b><span>'+label+' ›</span>','','smGate')+'</div>'
}
return {titles,valid,active,status,reconcile,annual,panel,onAction,fight,technique,shortcut,flourish}
})();

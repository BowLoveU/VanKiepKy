'use strict';
// Companions belong to a single local sect membership. Page 6 belongs to Sơn hà.
const Peers=(()=>{
 const roster=[
  {name:'Tạ Vân',role:'Người đưa thư',glyph:'book',effect:'Ủy thác',stories:[
    ['Lá thư để trống','Tạ Vân dốc túi thư xuống bàn. Một phong không đề tên cứ trượt về phía ngươi. “Năm nào ta cũng để dành một lá cho người mới. Muốn gửi lời về nhà chăng?”',
      ['Viết thư bên bếp','Ngươi viết ba lần mới xong một câu. Vân hơ phong thư trên than, đợi mực khô rồi khâu nó vào lớp áo trong.'],
      ['Đi giao thư cùng Vân','Hai người lội qua bốn con suối. Ở trạm cuối, người nhận chỉ xin một mẩu giấy trắng để tập viết tên con.']],
    ['Con dấu của ai?',[
      'Có thư hồi âm. Ngoài bì in dấu ngón tay quen thuộc, bên trong là tấm bản đồ vẽ bằng than. Vân chỉ vào vệt đứt giữa con đèo. “Họ đang chờ mình ở đây.”',
      'Người ở trạm cuối đã viết được tên con. Bức thư đầu tiên của ông chỉ có hai chữ ấy. Vân nhận ra trên phong thư có dấu của trạm đã bị tuyết vùi.'],
      ['Mở đường thư riêng','Ngươi và Vân chôn từng ống trúc ở chỗ khuất gió. Từ ấy, tin trên đèo thường về trước cả người đưa tin.'],
      ['Dựng trạm chung','Vân đẽo một con dấu gỗ, giao cho đứa nhỏ nhất ở trạm. Đứa bé đóng thử lên bàn tay mình.']]
  ]},
  {name:'Mộc Miên',role:'Y sư',glyph:'leaf',effect:'Đệ tử xuất hành',stories:[
    ['Chuông trong giỏ thuốc','Có tiếng chuông leng keng ở sân sau. Mộc Miên buộc một chiếc vào từng giỏ thuốc. “Hồi trước ta từng tìm một đứa học trò suốt ba đêm. Nó nằm ngay bên kia bụi trúc.”',
      ['Cùng đan giỏ mới','Ngươi lót cỏ vào đáy giỏ, chừa một khe cho tiếng chuông lọt ra. Miên khoác thử rồi chạy một mạch xuống dốc.'],
      ['Dạy cách gọi nhau','Ba tiếng ngắn, một tiếng dài. Hôm ấy trong rừng, đám học trò chơi trốn tìm đến tận lúc đom đóm bay lên.']],
    ['Tiếng thứ tư',[
      'Một chiếc giỏ nằm giữa đường mưa. Cỏ lót đáy giỏ khô nguyên. Miên bảo ngươi im lặng. Phía dưới cầu có tiếng chuông khẽ đáp.',
      'Ba tiếng ngắn vọng xuống từ đỉnh núi. Đám học trò chờ mãi chưa nghe tiếng thứ tư. Miên buộc gọn tay áo, kéo ngươi đi.'],
      ['Lập đội tìm người','Hai người tìm được cậu bé đang bó chân cho bạn. Sau này chính cậu dẫn đội cứu viện đầu tiên xuống khe núi.'],
      ['Mở lớp cứu thương','Miên đưa băng vải cho từng người. Cuối buổi, cả sân ngồi ngay ngắn với một cánh tay treo trước ngực, cười vang.']]
  ]},
  {name:'Kỷ Hoài',role:'Kiếm khách',glyph:'atk',effect:'Luận kiếm',stories:[
    ['Một đường phấn','Kỷ Hoài dùng phấn kẻ một đường quanh chân ngươi. “Giữ cho phấn còn nguyên, ta mời ngươi ăn mì.” Hắn tra kiếm vào vỏ. Trên tay hắn chỉ còn một chiếc đũa.',
      ['Thử đỡ bằng vỏ kiếm','Đũa gõ ba tiếng. Ngươi đỡ được cả ba, đến khi cúi xuống mới thấy gót mình đã giẫm lên đường phấn.'],
      ['Đợi Hoài bước tới','Ngươi đứng yên đến khi hắn sốt ruột. Gió thổi phấn bay trắng cả vạt áo hai người. Hắn đành chịu thua.']],
    ['Bát mì nguội',[
      'Hoài đặt bát mì xuống, lấy đũa gõ lại ba tiếng lên bàn. Lần này ngươi nghe ra tiếng thứ hai đến sớm hơn nửa nhịp.',
      'Chủ quán bưng lên hai bát mì, hỏi sao năm nào Hoài cũng dẫn một người tới đây. Hắn cúi mặt thổi bát mì đã nguội.'],
      ['Luyện cách nghe kiếm','Hai người bịt mắt, thay nhau gõ đũa. Ra tới cửa, ngươi nghe rõ tiếng dây buộc kiếm bên hông hắn vừa trượt khỏi nút.'],
      ['Mời cả sân cùng luyện','Từ hôm ấy quán dành riêng một bàn dài cho đám đệ tử. Cứ mỗi lần có người tiến bộ, Hoài lại gọi thêm một bát.']]
  ]}
 ];
 const fresh=()=>({focus:0,ally:-1,changed:0,paths:[[],[],[]]});
 const state=x=>x.peers||fresh();
 function valid(v){
   if(v===undefined)return true;
   return !!v&&sane(v.focus,3)&&sane(v.changed,2100)&&Array.isArray(v.paths)&&v.paths.length===3&&
    v.paths.every(a=>Array.isArray(a)&&a.length<=2&&a.every(k=>sane(k,2)))&&
    (v.ally===-1?v.changed===0:sane(v.ally,3)&&v.paths[v.ally].length>0&&v.changed>0)
 }
 function bonus(x,i){
   const v=x.peers;
   if(v?.ally!==i)return 0;
   const path=v.paths[i];
   return path.length===1?4:path[1]===0?10:8
 }
 const progress=x=>x.jobs||x.lessons||x.build.some(Boolean);
 const unlocked=(x,n)=>n===0||n===1&&!!progress(x);
 const firstInvite=x=>x?.peers?.ally===-1&&x.peers.paths.some(a=>a.length);
 const ready=x=>!!x&&(firstInvite(x)||state(x).paths.some(a=>unlocked(x,a.length))&&Calendar22.ageAfter(Calendar22.cost.visit)<Stats.life());
 const strength=(i,n)=>i===2?'Công lực đối thủ luận kiếm −'+n+'%':roster[i].effect+' +'+n+' điểm %';
 function summary(x){
   const v=state(x),i=v.ally;
   return i===-1?'Chưa mời ai đồng hành':roster[i].name+' · '+strength(i,bonus(x,i))
 }
 function entry(x){
   const count=state(x).paths.filter(a=>a.length).length;
   return btn('peerOpen:0','<span><b>Đồng môn · '+count+'/3</b><small>'+summary(x)+'</small></span><span aria-hidden="true">›</span>','pair','peerEntry')
 }
 function journal(x){
   return state(x).paths.map((a,i)=>a.length?'<p><b>'+roster[i].name+'</b> · '+roster[i].stories[a.length-1][a.at(-1)+2][1]+'</p>':'').join('')
 }
 function panel(x){
   const v=state(x),i=v.focus,p=roster[i],a=v.paths[i],n=a.length,active=v.ally===i;
   const tabs=roster.map((r,j)=>`<button data-do="peerView:${j}" aria-pressed="${i===j}">
    ${icon(r.glyph)}<b>${r.name}</b><small>${['Sơ giao','Thân hữu','Tri kỷ'][v.paths[j].length]}</small></button>`).join('');
   const support=active?'Đang đồng hành':!n?'Gặp gỡ để kết thân':v.changed===s.age?'Đổi vào năm sau':'Mời đồng hành';
   const previous=a.map((k,j)=>'<p><b>'+p.stories[j][2+k][0]+'</b> · '+p.stories[j][2+k][1]+'</p>').join('');
   const next=p.stories[n];
   let story='<h3>Tri kỷ · '+p.name+'</h3>'+previous;
   if(next){
     const copy=n?next[1][a[0]]:next[1];
     const choices=[0,1].map(k=>{
       const extra=n?(strength(i,k?8:10)+(k?' · Lòng người +6':'')):(k?'Lòng người +3':'Kho −4 · Lòng người +7');
       const lock=locked(x,n,k);
       return btn('peerAct:'+(i*4+n*2+k),'<b>'+next[k+2][0]+'</b><small>'+extra+' · 2 tháng</small>'+(lock?'<small>'+lock+'</small>':''),'','peerChoice',!!lock)
     }).join('');
     story='<h3>'+next[0]+'</h3><p>'+copy+'</p>'+(unlocked(x,n)?
      '<small>Chọn cách kết bạn. Đồng môn chỉ giúp sức khi đi cùng.</small><div class="peerChoices">'+choices+'</div>':'<p class="peerLock">Để mở hồi sau, hãy làm thành công một ủy thác, học một bài với sư phụ hoặc nâng cấp một công trình.</p>')
   }
   return `<section class="peerHouse">
     <header><div><small>ĐỒNG MÔN · ${v.paths.flat().length}/6 HỒI</small><strong>Đình nghe mưa</strong></div>${btn('hallPage:0','Đại điện','back')}</header>
     <div class="peerRoster">${tabs}</div>
     <div class="peerBond"><div><b>${p.role} · ${p.name}</b><small>${strength(i,n===2?(a[1]?8:10):4)}${n<2?(i===2?' → −8% hoặc −10%':' → +8 hoặc +10 điểm %'):''}</small></div>
     ${btn('peerInvite:'+i,support,'','',!n||active||v.changed===s.age)}</div>
     <div class="peerStory">${story}</div>
     <footer>Kho ${x.stock} · Lòng người ${x.spirit}/100 · Mỗi năm chỉ mời một người. ${summary(x)}.</footer>
     ${n===1?'<details><summary>Chuyện đã qua</summary>'+previous+'</details>':''}
   </section>`
 }
 function locked(x,n,k){
   if(Calendar22.ageAfter(Calendar22.cost.visit)>=Stats.life())return 'Không đủ thọ nguyên';
   if(!n&&!k&&x.stock<4)return 'Thiếu vật tư';
   return ''
 }
 function go(x,id,key,ask,current){
   if(id==='peerOpen'&&key===0&&x.page===0){
     x.peers??=fresh();x.page=7;save();render();return
   }
   if(x.page!==7)return;
   const v=x.peers,i=v.focus,p=roster[i],a=v.paths[i],n=a.length;
   if(id==='peerView'&&sane(key,3)){v.focus=key;save();render();return}
   const age=s.age;
   const same=()=>current()&&x.page===7&&v.focus===i&&a.length===n&&s.age===age;
   if(id==='peerInvite'&&key===i&&n&&v.ally!==i&&v.changed!==age){
     ask('Mời '+p.name+' đồng hành?',summary(x)+'. Người mới sẽ thay người cũ ngay. Năm sau mới có thể đổi tiếp.','Mời đồng hành',()=>{
       if(!same()||v.changed===age||v.ally===i)return;
       v.ally=i;v.changed=age;log('Đồng môn',summary(x));save();render();notify(summary(x))
     });
     return
   }
   const k=key-i*4-n*2;
   if(id!=='peerAct'||!sane(k,2)||!unlocked(x,n)||locked(x,n,k))return;
   const [label,result]=p.stories[n][2+k];
   ask(label+'?',(!n&&!k?'Dùng 4 vật tư trong kho. ':'')+'Việc này mất hai tháng. Lựa chọn sẽ được ghi lại trong tình bạn với '+p.name+'.','Cùng đi · 2 tháng',()=>{
     if(!same()||locked(x,n,k)||!unlocked(x,n))return;
     const old=x.spirit;
     if(!n&&!k)x.stock-=4;
     x.spirit=Math.min(100,old+(n?(k?6:0):(k?3:7)));
     a.push(k);
     const details=(!n&&!k?' · Kho −4':'')+(x.spirit>old?' · Lòng người +'+(x.spirit-old):'');
     Life.year(p.name+' · '+label,result+details+' · '+(n?'Tri kỷ':'Thân hữu')+' · Khi đồng hành, '+strength(i,n?(k?8:10):4),{},Calendar22.cost.visit);
     Desk.refresh(true)
   },null,Calendar22.cost.visit)
 }
 return {valid,bonus,ready,firstInvite,entry,panel,go,journal,summary,unlocked}
})();

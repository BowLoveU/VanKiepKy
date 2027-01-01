'use strict';
// Deadlines use exact quarter-years. Recurring harvests run on integral inner years.
const SeasonHome=(()=>{
 const fresh=()=>({mail:[],unread:0,fruit:null,guest:null,isle:null,nest:null,dark:false,lit:0});
 const year=h=>Math.floor(h.clock.elapsed/4);
 const time=HavenClock.fmt;
 const openCell=(h,i)=>sane(i,15)&&(h.sky?.cells[i]??-1)<0&&SkyLand.open(h.sky||SkyLand.empty(),i);
 const reserve=(h,i)=>h.seasons?.nest?.cell===i?'Tổ chim':h.seasons?.isle?.cell===i?'Trại khách':'';
 const empty=h=>Array.from({length:15},(_,i)=>i).find(i=>openCell(h,i)&&!reserve(h,i));
 const due=(h,v)=>v.ripe?Math.ceil((v.target-h.clock.elapsed)/HavenClock.quality().rate)+s.age:v.date;
 function valid(r){
  const h=r.haven,v=h.seasons;if(v===undefined)return true;
  if(!v||!h.clock||!Array.isArray(v.mail)||v.mail.length>24||!sane(v.unread,v.mail.length+1)||typeof v.dark!=='boolean'||!sane(v.lit,100000))return false;
  if(v.posted!==undefined&&typeof v.posted!=='boolean')return false;
  const {fruit:f,isle:a,nest:n,guest:g}=v;
  const free=i=>sane(i,15)&&(h.sky?.cells[i]??-1)<0&&(Haven.grade(r.level,r.phase27??0)>=SkyLand.unlockAt(i)||h.sky?.opened.includes(i));
  return (!f||sane(f.date,100000)&&f.date>0&&sane(f.target,100000)&&typeof f.ripe==='boolean')&&
   (!a||sane(a.end,year(h)+4)&&a.end>year(h)&&(a.cell===-1||free(a.cell)))&&
   (!n||sane(n.start,year(h)+1)&&free(n.cell)&&n.cell!==a?.cell)&&
   (!g||sane(g.at,r.age+1)&&sane(g.start,h.clock.elapsed+1))&&
   v.mail.every(m=>m&&sane(m.age,r.age+1)&&sane(m.at,h.clock.elapsed+1)&&typeof m.text==='string'&&m.text.length<200)
 }
 function letter(h,text,at=h.clock.elapsed){
  const v=h.seasons??=fresh();
  v.mail.unshift({age:s.age,at,text});v.mail.length=Math.min(24,v.mail.length);
  v.unread=Math.min(v.mail.length,v.unread+1);
  v.posted=false
 }
 function add(h,k,n){const count=Math.min(n,999999-h.store[k]);h.store[k]+=count;return count}
 function crop(h){
  const v=h.seasons;if(!v)return;
  if(v.dark){
   v.dark=false;
   const count=add(h,2,3);v.lit+=count;
   letter(h,'Đã thắp đèn. Bướm đêm đậu '+count+' quả thuốc. Hoãn thu Thiên cảnh và ủ đan một mùa.')
  }
  const {isle:a,nest:n}=v;
  if(a&&year(h)>=a.end){
   const trade=a.cell<0;
   const n=add(h,trade?2:0,trade?6:12);
   letter(h,'Đảo trôi rời bến. '+(trade?'Giống quý vào kho, +'+n+' dược liệu.':'Trả ô '+(a.cell+1)+', +'+n+' vật tư từ trại khách.'));
   v.isle=null
  }
  if(n&&year(h)>=n.start+2){
   const site=Road.all().find((_,i)=>i!==Road.here()&&!s.places20?.includes(i));
   const count=add(h,2,4);
   letter(h,'Chim rời tổ ô '+(n.cell+1)+', mang hạt '+(site?'từ '+site:'từ rừng xa')+'. +'+count+' dược liệu.');
   v.nest=null
  }
 }
 function annual(h){
  const v=h.seasons,f=v?.fruit;if(!f||due(h,f)>s.age)return;
  const left=f.target-h.clock.elapsed;
  const type=left>0?'còn xanh':left<=-10?'quá lứa':'vừa chín';
  const n=add(h,2,left>0?1:left<=-10?2:4);
  letter(h,'Khách tới, quả '+type+' · +'+n+' dược liệu.');v.fruit=null
 }
 const agePair=(h,g)=>[18+Math.floor((h.clock.elapsed-g.start)/4),18+s.age-g.at];
 const pair=([a,b])=>'Người ở trong '+a+' tuổi · người ở ngoài '+b+' tuổi';
 function act(h,id,i){
  if(!id.startsWith('hvSeason'))return false;
  const v=h.seasons||fresh(),cell=empty(h),a=year(h),rate=HavenClock.quality().rate;
  switch(id.slice(8)){
   case 'Book':
    if(v.fruit||!sane(i,2))return false;
    v.fruit={date:s.age+Math.ceil(20/rate),target:h.clock.elapsed+20,ripe:!!i};break;
   case 'Keep':
    if(!v.fruit||!sane(i,2)||!i&&v.fruit.date<=s.age||i&&v.fruit.target<=h.clock.elapsed)return false;
    v.fruit.ripe=!!i;break;
   case 'Island':
    if(v.isle||!sane(i,2)||!i&&cell===undefined||i&&h.store[1]<3)return false;
    if(i)h.store[1]-=3;
    v.isle={cell:i?-1:cell,end:a+3};break;
   case 'Nest':
    if(v.nest||cell===undefined)return false;
    v.nest={cell,start:a};break;
   case 'Reap':
    if(!v.nest||a<=v.nest.start)return false;
    letter(h,'Thu tổ, +'+add(h,0,5)+' vật tư.');v.nest=null;break;
   case 'Welcome':
    if(v.guest||h.store[1]<4)return false;
    h.store[1]-=4;v.guest={at:s.age,start:h.clock.elapsed};break;
   case 'Return':{
    if(!v.guest)return false;
    const ages=agePair(h,v.guest),trained=ages[0]>=21;
    letter(h,pair(ages)+(trained?'. Đã học nghề mộc, +'+add(h,0,8)+' vật tư.':'. Về đoàn viên trước khi thành nghề.'));
    v.guest=null;break
   }
   case 'Dark':if(v.dark)return false;v.dark=true;break;
   case 'Read':if(!v.unread)return false;v.unread=0;break;
   default:return false
  }
  h.seasons=v;return true
 }
 function calendar(h,harvest){
  const rate=HavenClock.quality().rate,v=h.seasons;
  const events=[];
  function add(age,text,at=h.clock.elapsed+(age-s.age)*rate){events.push({age,text,at})}
  const next=(n,text)=>add(s.age+Math.ceil((4*n-h.clock.elapsed)/rate),text,n*4);
  const until=year(h)+harvest;
  next(until,'Gặt '+['gạo linh','tử sâm','thanh trúc'][h.crop]);
  for(const e of s.pack?.eggs||[])if(e.since!==null&&e.since+(e.years??1)>s.age)add(e.since+(e.years??1),'Trứng '+Gear.items[e.id][0]+' nở');
  if(v?.fruit)add(due(h,v.fruit),'Khách tới vườn');
  if(s.pack?.winter)add(s.pack.winter.at+2,'Gieo lại hạt qua mùa đông');
  if(v?.isle)next(v.isle.end,'Đảo rời bến');
  if(v?.nest)next(v.nest.start+2,'Chim rời tổ');
  if(v?.dark)next(year(h)+1,'Thắp lại đèn');
  add(s.age+HavenClock.remaining(),HavenClock.event(),h.clock.elapsed+4*HavenClock.left());
  events.sort((a,b)=>a.age-b.age||a.at-b.at);
  return events
 }
 const cmd=(key,label,off)=>btn('hvSeason'+key,label,'','',!!off);
 const group=(title,note,actions)=>'<section><b>'+title+'</b><p>'+note+'</p><div>'+actions+'</div></section>';
 function orchard(h,v){
  const f=v.fruit,date=f?due(h,f):s.age+Math.ceil(20/HavenClock.quality().rate);
  let note='Quả chín sau 5 năm trong giới. Khách dự kiến tới lúc '+date+' tuổi.';
  if(f)note='Hẹn ban đầu lúc '+f.date+' tuổi · chín năm '+time(f.target/4)+' trong giới. Khách tới lúc '+date+' tuổi, '+(f.ripe?'giữ độ chín.':'giữ ngày hẹn.');
  const code=f?'Keep':'Book';
  return group('Vườn quả hẹn khách',note+' Quả xanh, vừa chín hoặc quá lứa 2,5 năm lần lượt cho 1, 4 hoặc 2 dược liệu.',
   cmd(code+':0','Giữ ngày hẹn',f&&(!f.ripe||f.date<=s.age))+cmd(code+':1','Giữ độ chín',f&&(f.ripe||f.target<=h.clock.elapsed)))
 }
 function settlement(h,v){
  const {isle:a,nest:n,guest:g}=v,cell=empty(h),free=cell===undefined?'Cần một ô Thiên cảnh trống.':'Dùng ô '+(cell+1)+'.';
  const camp=a?'Đảo rời bến năm '+a.end+'. '+(a.cell<0?'Đang đổi giống quý.':'Đang dựng trại ở ô '+(a.cell+1)+'.'):free+' Sau 3 mùa, khách trả đất và gửi vật tư hoặc đổi giống thành dược liệu.';
  const visitors=g?pair(agePair(h,g))+'. '+(agePair(h,g)[0]>=21?'Đã học nghề mộc.':'Học nghề khi tròn 21 tuổi.'):pair([18,18])+'. Sau 3 năm trong giới, người học mộc gửi 8 vật tư khi về. Năm tới hai người lần lượt '+(18+Math.floor(HavenClock.quality().rate/4))+' và 19 tuổi.';
  return group('Đảo trôi ghé bến',camp,a?'':cmd('Island:0','Dựng trại · +12 vật tư',cell===undefined)+cmd('Island:1','Đổi 3 gạo lấy 6 dược liệu',h.store[1]<3))+
   group('Tổ trên vách núi',n?'Giữ ô '+(n.cell+1)+' đến năm '+(n.start+2)+' để nhận 4 dược liệu.':free+' Sau một mùa có thể thu tổ. Đợi mùa thứ hai để chim mang hạt về.',
    n?cmd('Reap','Thu tổ · +5 vật tư',year(h)===n.start):cmd('Nest','Dành ô trống',cell===undefined))+
   group('Người lánh nạn',visitors,g?cmd('Return','Đưa về đoàn viên'):cmd('Welcome','Đón vào · 4 gạo linh',h.store[1]<4))+
   group('Đêm tắt linh đăng','Hoãn thu Thiên cảnh và ủ đan một mùa để bướm đêm thụ phấn. Đã thu '+v.lit+' quả thuốc.',cmd('Dark',v.dark?'Đang chờ thắp lại đèn':'Tắt đèn · +3 dược liệu',v.dark))
 }
 const arriving=new WeakSet();
 // Persist delivery with the action that opens the calendar. Reading is separate.
 function preparePost(h){
  const v=h?.seasons;
  if(!v?.unread||v.posted||SkyLand.showing(h))return;
  v.posted=true;
  arriving.add(v.mail[0])
 }
 function post(v){
  if(!v.unread)return '';
  const latest=v.mail[0],play=arriving.delete(latest);
  const face='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 3v2M3 12h2M19 12h2M12 19v2"/><path class="postHand" d="M12 12V5" style="--mark:'+(latest.at%4)*90+'deg"/></svg>';
  return '<span class="homePost'+(play?' newPost':'')+'">'+face+'<span>Năm '+time(latest.at/4)+' trong giới</span><em aria-hidden="true">✉</em><span>'+latest.age+' tuổi · '+v.unread+' thư mới</span></span>'
 }
 function panel(h,harvest){
  const v=h.seasons||fresh();
  const letterIcon=post(v);
  const mail=v.mail.map(m=>'<p><b>'+m.age+' tuổi · năm '+time(m.at/4)+'</b> '+esc(m.text)+'</p>').join('');
  const dates=calendar(h,harvest).map(({age,text,at})=>'<details><summary><b>'+age+' tuổi</b><i aria-hidden="true"></i><span>Năm '+time(at/4)+'</span></summary><small>'+text+' · '+age+' tuổi, năm '+time(at/4)+' trong giới</small></details>').join('');
  return '<details class="seasonHome" data-home="estate"><summary>Lịch hai giới và mùa vụ '+letterIcon+'</summary>'+
    '<p>Hiện tại '+s.age+' tuổi · năm '+time(h.clock.elapsed/4)+' trong giới. Dự tính theo tốc độ hiện tại. Chọn mốc để xem việc.</p><div class="homeDates">'+dates+'</div>'+
    (mail?'<details data-home="mail"><summary>Đọc thư từ đảo · '+v.mail.length+'</summary>'+mail+(v.unread?cmd('Read','Đánh dấu đã đọc'):'')+'</details>':'')+
    '<div class="homeGrid">'+orchard(h,v)+settlement(h,v)+'</div></details>'
 }
 const visitor=h=>h.seasons?.fruit?due(h,h.seasons.fruit):Infinity;
 return {valid,act,annual,crop,reserve,panel,calendar,letter,visitor,preparePost}
})();

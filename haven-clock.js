'use strict';
// Quarter-years keep accumulated time exact when equipment or proficiency changes.
const HavenClock=(()=>{
 const rates=[4,5,8,10],names=['Linh','Huyền','Địa','Thiên'],brews=[3,9,18];
 const major=(r=s)=>r.level===6||r.phase27===2;
 const span=(r=s)=>major(r)?100:50;
 const event=()=>major()?'Đại kiếp':'Tiểu kiếp';
 const fmt=n=>String(n).replace('.',',');
 function init(h){
   // A legacy estate keeps its lived years. Only time within its current period counts.
   const age=s.age-h.born;
   return h.clock??={elapsed:age*4,progress:age%span()*4,passed:false,miss:0,brewed:0}
 }
 function valid(r){
   const c=r.haven.clock;
   if(c===undefined)return true;
   const age=r.age-r.haven.born;
   return !!c&&sane(c.elapsed,age*10+1)&&c.elapsed>=age*4&&sane(c.progress,4*span(r))&&
    c.progress<=c.elapsed&&typeof c.passed==='boolean'&&(!c.passed||c.elapsed>=4*span(r))&&
    sane(c.miss,7)&&sane(c.brewed,19)
 }
 function quality(extraStudy=0){
   const art=s.dao.books[s.dao.main]?.g??0;
   const count=s.haven.clock.brewed,book=brews.filter(n=>count>=n).length;
   const base=Stats.base(s);
   const score=extraStudy+[2,3,5].reduce((n,i)=>n+base[i]+s.chron.study[i]+(s.points27?.[i]||0),0);
   const talent=[30,45,60].filter(n=>score>=n).length;
   const rank=Math.floor((art+book+talent)/3);
   return {art,book,count,talent,score,rank,rate:rates[rank]}
 }
 const left=()=>span()-s.haven.clock.progress/4;
 const remaining=()=>Math.ceil(left()*4/quality().rate);
 function advance(h,produce,strike){
   const c=h.clock,rate=quality().rate;
   for(let i=0;i<rate;i++){
     c.elapsed++;c.progress++;
     if(c.elapsed%4===0)produce(h,c.elapsed/4);
     if(c.progress===4*span()){
       c.progress=0;
       const won=strike(h,major());
       if(won!==undefined)settle(h,won)
     }
   }
 }
 function settle(h,won){
   const c=h.clock;
   c.miss=won?0:Math.min(6,c.miss+1);
   if(won&&s.level<6)c.passed=true
 }
 function reset(h){
   const c=h.clock;
   c.progress=0;c.passed=false;c.miss=0
 }
 function brew(h){h.clock.brewed=Math.min(brews.at(-1),h.clock.brewed+1)}
 function manual(){
   const {count,book}=quality();
   return RiverJobs.manual()+'<p><b>Đan điển · '+names[book]+' phẩm</b>　'+(book===3?'Đã viên mãn.':'Đã luyện '+count+'/'+brews[book]+' mẻ. Luyện thêm '+(brews[book]-count)+' mẻ linh đan tại đây để lên '+names[book+1]+' phẩm.')+'</p>'
 }
 function panel(h,progress){
   const {art,talent,book,rank,rate,score}=quality();
   return `<details class="hvClock"><summary>${names[rank]} phẩm · ×${fmt(rate/4)} · ${fmt(h.clock.elapsed/4)} năm trong giới</summary>
    <p>Khai mở ${s.age-h.born} năm bên ngoài · Cảnh giới ${s.level+1}/7</p>${progress}
    <p>Mỗi khi ngươi thêm 1 tuổi, trong giới đã qua ${fmt(rate/4)} năm. Mùa vụ, đàn thú, dân cư, tu sửa và kiếp nạn theo lịch trong giới. Thời gian đi buôn, hiệu lực pháp tắc và trận Tam tài tính theo năm bên ngoài.</p>
    <p>Tu chính · ${s.dao.main<0?'Chưa chọn':names[art]} (+${art})　Đan điển · ${names[book]} (+${book})　Tư chất · ${names[talent]} (+${talent})</p>
    <p>Tổng Căn cơ, Ngộ tính và Thần thức là ${score} điểm, gồm điểm gốc, rèn luyện và điểm tự do. Tư chất tăng ở các mốc 30, 45 và 60 điểm. Luyện 3, 9, 18 mẻ linh đan ở Công phòng để nâng Đan điển.</p>
    <p>Tổng ${art+book+talent}/9. Mốc 0, 3, 6, 9 lần lượt cho tốc độ ×1, ×1,25, ×2, ×2,5. Đổi tốc độ chỉ ảnh hưởng các năm sau.</p></details>`
 }
 return {init,valid,quality,remaining,left,advance,settle,reset,major,event,span,fmt,panel,manual,brew}
})();

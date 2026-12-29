'use strict';
const Vow=(()=>{
 // Milestones only increase in one life. Replaying the ending never settles a reward.
 const vows=[
   {name:'Thắng thêm 3 trận',need:3,count:r=>r.won,
    ending:'Sau trận thắng thứ ba, ngươi tháo sợi chỉ buộc nơi chuôi kiếm. Ba nút thắt nhỏ đã in hằn trên gỗ.'},
   {name:'Đột phá thêm 1 lần',need:1,count:r=>r.level*3+r.phase27,limit:20,
    ending:'Ngày vượt qua cửa ải tu hành, ngươi về thắp một nén hương. Lời nguyện năm xưa vừa tròn khi làn khói tan.'},
   {name:'Ghi địa chí thêm 3 miền',need:3,count:r=>r.campaign===3?r.free?.marks?.length:undefined,limit:16,
    ending:'Ghi xong miền thứ ba, ngươi gấp địa đồ. Nếp giấy cũ đưa ba miền xa lạ về nằm kề nhau.'}
 ];
 // finish() prepends this life to the book. Always compare against the preceding life.
 function choices(r,book){
   const prior=Journeys.previous(r,book);
   if(!Number.isInteger(prior?.level)||prior.level<0||prior.level>=6)return vows;
   const target=prior.level+1;
   return [...vows,{
     name:'Vượt bóng tiền kiếp · đạt bậc '+(target+1)+'/7',
     need:target,count:run=>run.level,absolute:true,
     ending:prior.origin===r.origin?
       'Từ mái nhà cũ, ngươi lại ra bến soi mặt xuống nước. Bóng người năm ấy đưa tay vén cành liễu để ngươi đi tiếp.':
       'Bóng dưới nước mặc áo của một người xa lạ. Ngươi nhận ra mình ở cách người ấy xắn tay áo trước khi qua sông.'
   }]
 }
 function available(v,r){
   if(v.absolute)return v.count(r)<v.need;
   return Number.isSafeInteger(v.count(r))&&v.count(r)+v.need<=(v.limit??Number.MAX_SAFE_INTEGER)
 }
 function valid(r,book=meta.book){
   if(r.lifeVow===undefined)return true;
   const {id,from}=r.lifeVow||{};
   if(!Number.isInteger(id))return false;
   const v=choices(r,book)[id];
   if(v?.absolute)return from===0;
   return !!v&&Number.isSafeInteger(from)&&from>=0&&from<=v.count(r)&&from+v.need<=(v.limit??Number.MAX_SAFE_INTEGER)
 }
 const progress=v=>Math.min(v.need,v.count(s)-s.lifeVow.from);
 const complete=v=>progress(v)===v.need;
 function panel(){
   const list=choices(s,meta.book),v=list[s.lifeVow?.id];
   const prompt=list.length>vows.length&&available(list[3],s)?'Thử vượt bóng tiền kiếp':'Chọn lời nguyện cho kiếp này';
   const status=v?v.name+' · '+(complete(v)?'Đã viên nguyện':v.absolute?'Hiện tại '+(s.level+1)+'/7':progress(v)+'/'+v.need):prompt;
   const actions=v?(complete(v)?'':btn('vowLeave','Buông nguyện')):
     list.map((choice,i)=>available(choice,s)?btn('vowTake:'+i,choice.name):'').join('');
   return `<details class="lifeVow"><summary><b>Đạo nguyện</b> · ${status}</summary>
     <p>${v&&complete(v)?'Hồi ký kiếp này sẽ kể lại lời nguyện của ngươi.':'Hoàn thành để ghi thêm một đoạn hồi ký. Có thể buông nguyện mà không mất công đức.'}</p>
     ${actions?'<div class="row wrap">'+actions+'</div>':''}</details>`
 }
 function go(id,i){
   if(id!=='vowTake'&&id!=='vowLeave')return false;
   if(mode!=='play'||!s||!alive()||s.battle||s.victory18||!Desk.is('hero')||dlg.open)return true;
   if(id==='vowTake'){
     const v=choices(s,meta.book)[i];
     if(s.lifeVow||!Number.isInteger(i)||!v||!available(v,s))return true;
     s.lifeVow={id:i,from:v.absolute?0:v.count(s)}
   }else{
     if(!s.lifeVow||complete(choices(s,meta.book)[s.lifeVow.id]))return true;
     delete s.lifeVow
   }
   save();render();
   app.querySelector('.lifeVow summary')?.focus();
   return true
 }
 function review(){
   const v=choices(s,meta.book)[s.lifeVow?.id];
   return v&&complete(v)?'<p>'+esc(v.ending)+'</p>':''
 }
 return {valid,panel,go,review}
})();

'use strict';
// Turn counters and battle-local marks keep predictions pure, including after a reload.
const SkyPowers=(()=>{
 const skills=[
  ['Phản sơn','Mỗi đòn địch còn sát thương sau phòng thủ có 35% cơ hội quay lại đánh chính họ.'],
  ['Mù sương','Làm trượt đòn đầu tiên có sức đánh gốc từ 1,5 lần công địch và còn gây sát thương.'],
  ['Hươu dẫn lối','Một lần mỗi trận, nếu đang có ít nhất nửa máu, đòn chí tử để lại 1 máu.'],
  ['Dệt giáp','Lần Thủ thế đầu tiên trong trận chặn hẳn đòn kế tiếp.'],
  ['Dội âm','Ghi lại đòn chính đầu tiên chạm địch. Đòn đánh trúng kế tiếp phát lại một nửa sát thương ấy.'],
  ['Đò trăng','Mỗi kỳ dấu vết được đi thẳng đến một Thiên cảnh vô chủ. Không tốn năm, linh thạch hay linh tức.'],
  ['Trúc phản kích','Sau khi né, đòn đánh kế tiếp chắc chắn bạo kích. Uống đan vẫn giữ thế.'],
  ['Đoạt tiên cơ','Luôn ra tay trước khi mở trận, kể cả khi Thân pháp thấp hơn.'],
  ['Bước lên trời','Lần đầu bị đánh từ nửa máu trở lên xuống dưới nửa máu, nạp đầy 5 khí.'],
  ['Đổi dòng','Cướp lượng máu pháp bảo và pháp khí định hồi cho địch để chữa cho ngươi nếu còn sống.'],
  ['Lan tái sinh','Lần uống đan đầu trong trận không phải chờ hồi. Vẫn tiêu hao đan.'],
  ['Giấc mây','Địch ngủ quên ở lượt thứ ba của họ, bỏ cả đòn đánh lẫn chiêu trang bị.'],
  ['Mồi lửa','Bạo kích đốt mục tiêu. Hai đòn đánh trúng tiếp theo kích hoạt Cháy.'],
  ['Nghịch lưu','Tung tuyệt kỹ ngay sau khi trúng đòn để hồi lại lượng máu vừa mất, tối đa một phần tư máu tối đa.'],
  ['Luân mùa','Mỗi lượt của ngươi đổi mùa. Xuân thêm 1 khí, hạ gây Cháy, thu xóa chờ đan, đông chặn đòn tới.']
 ];
 const has=id=>SkyLand.placed(id);
 const mark=b=>b.skyPower??={};
 const note=(log,id,text)=>log.push(SkyLand.names[id]+' · '+text);
 function valid(b){
   const a=b?.skyPower;
   if(a===undefined)return true;
   return !!a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).every(k=>
     ['echo','wound'].includes(k)?Number.isSafeInteger(a[k])&&a[k]>=0:['mist','deer','guard','bamboo','peak','orchid'].includes(k)&&a[k]===true)
 }
 const sleep=b=>has(11)&&b.flow22.foe===2;
 const mist=(b,attack,raw)=>attack>0&&has(1)&&!b.skyPower?.mist&&raw>=b.power*1.5;
 function receive(b,amount,dodge,lines){
   if(dodge&&has(6)){mark(b).bamboo=true;note(lines,6,'chờ phản kích')}
   if(amount>=s.hp&&s.hp*2>=s.max&&has(2)&&!LawMandate.blocked(b,0)&&!b.skyPower?.deer){
     mark(b).deer=true;amount=s.hp-1;note(lines,2,'giữ 1 máu')
   }
   if(s.hp*2>=s.max&&(s.hp-amount)*2<s.max&&has(8)&&!b.skyPower?.peak){
     mark(b).peak=true;b.qi=5;note(lines,8,'nạp đầy khí')
   }
   if(has(13)&&amount)mark(b).wound=amount;
   return amount
 }
 function steal(heal,lines){
   if(!heal||!has(9)||!s.hp)return false;
   const before=s.hp;apply({hp:heal});
   note(lines,9,'cướp '+heal+' máu, hồi '+(s.hp-before));return true
 }
 function prepare(b,i,m){
   const f=b.flow22,a=b.skyPower;
   if(!f.hero&&has(7))note(m.notes,7,'giành lượt đầu');
   if(a?.wound){
     if(i===2&&has(13)){
       const before=s.hp;apply({hp:Math.min(a.wound,Math.ceil(s.max/4))});
       note(m.notes,13,'hồi '+(s.hp-before))
     }
     delete a.wound
   }
   if(i!==3&&a?.bamboo){delete a.bamboo;m.critical=true;note(m.notes,6,'phản kích')}
 }
 function technique(b,i,m,factor){
   const f=b.flow22;
   if(i===1&&has(3)&&!b.skyPower?.guard){
     mark(b).guard=true;factor=CombatEffects.block(m,SkyLand.names[3]);note(m.notes,3,'dệt khiên')
   }
   if(i===3&&has(10)&&!b.skyPower?.orchid){
     mark(b).orchid=true;f.pillWait=0;note(m.notes,10,'có thể uống tiếp')
   }
   if(has(14)){
     const season=f.hero%4;
     if(!season)b.qi=Math.min(5,b.qi+1);
     if(season===1)b.burn37=2;
     if(season===2)f.pillWait=0;
     if(season===3){factor=CombatEffects.block(m,SkyLand.names[14])}
     note(m.notes,14,['xuân nạp khí','hạ bén lửa','thu giải đan','đông hộ thân'][season])
   }
   return factor
 }
 function strike(b,m,hit,room){
   if(m.critical&&has(12)&&hit<room){b.burn37=2;note(m.notes,12,'gây Cháy')}
   if(!has(4))return hit;
   const a=mark(b);
   if(a.echo===undefined){
     a.echo=Math.floor(Math.min(room,hit)/2);note(m.notes,4,'giữ '+a.echo+' sát thương')
   }else if(a.echo){
     const extra=a.echo;hit+=extra;a.echo=0;
     note(m.notes,4,'dội âm +'+extra)
   }
   return hit
 }
 return {skills,valid,sleep,mist,receive,steal,prepare,technique,strike}
})();

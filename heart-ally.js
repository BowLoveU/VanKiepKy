'use strict';
// A partner joins only by invitation. The same partner cannot sacrifice twice, even after revival.
const HeartAlly=(()=>{
 const rank=a=>a.rank??1;
 const pledge=a=>a.soulSpent?'Đã một lần đổi mạng. Người ấy vẫn có thể trợ chiến.':'Nếu ngươi hết cách tự cứu, đạo lữ sẽ chết thay một lần, giúp ngươi hồi 30% sinh lực và đánh tiếp.';
 const price=a=>800+200*rank(a);
 const skill=a=>a.stance===1?'Hợp kích +'+(10+3*rank(a))+'% sát thương'+HeartTrips.summary(a):'Hộ thân giảm '+(12+3*rank(a))+'% sát thương phải chịu';
 const training=a=>80*rank(a);
 const windowYears=3;
 const deadline=a=>a?.fallen===undefined?Infinity:a.fallen+windowYears;
 function valid(a,r){
   if(!HeartTrips.valid(a))return false;
   if(a.step!==4)return [a.rank,a.study,a.stance,a.fallen,a.soulSpent].every(x=>x===undefined);
   return (a.soulSpent===undefined||a.soulSpent===true)&&sane(rank(a),8)&&rank(a)>0&&a.rank!==null&&sane(a.study??0,3)&&a.study!==null&&
    sane(a.stance??0,3)&&a.stance!==null&&
    (a.fallen===undefined||sane(a.fallen,r.age+1)&&a.fallen>=a.since&&r.age<=a.fallen+windowYears&&!a.stance&&!a.ready)
 }
 function panel(a,n){
   if(a.fallen!==undefined){
     const cost=price(a),due=deadline(a);
     return '<article class="heartSoul"><h3>'+n+' đã tử trận</h3><p>Ba nén hương bên đầu giường vẫn cháy. Ngươi còn có thể hồi sinh '+n+' đến hết năm ngươi '+due+' tuổi. Qua hạn, hai người sẽ không gặp lại.</p>'+
      btn('fateRevive','Mua và dùng Hoàn Hồn Đan · '+cost+' linh thạch','','primary',s.coin<cost)+
      '<p>'+(s.coin<cost?'Còn thiếu '+(cost-s.coin)+' linh thạch. ':'')+'Sau khi hồi sinh, đạo lữ giữ nguyên bậc tu và độ tin cậy. Muốn cùng ra trận, hãy mời lại.</p></article>'
   }
   const l=rank(a),studies=a.study||0,ready=studies===2,fee=training(a);
   const reason=a.trust<40?'Cần 40 tin cậy':Calendar22.ageAfter(Calendar22.cost.pair)>=Stats.life()?'Không đủ thọ nguyên':'';
   return '<article class="heartSoul" data-reading-frame><h3>Đồng tu · Bậc '+l+'/7</h3>'+
    '<p>'+(l===7?'Đã đạt bậc cao nhất':'Cảm ngộ '+studies+'/2')+' · Song tu nhận tối đa '+(10+2*l)+' tu vi và +'+Math.min(4,100-a.trust)+' tin cậy, chưa tính phần thưởng hằng năm.</p>'+
    btn('fateTrain',reason||'Song tu · 6 tháng','leaf','',!!reason)+
    (l<7?btn('fateRise','Đột phá lên bậc '+(l+1)+' · '+fee+' linh thạch'+(!ready?' · Cần 2 cảm ngộ':''),'shard','',!ready||s.coin<fee):'')+
    '<h3>Cùng ra trận</h3><p>'+(a.stance&&a.trust>=40?skill(a):'Đang ở nhà')+'. '+pledge(a)+'</p>'+
    '<p>Cần 40 tin cậy để cùng ra trận. Nếu đạo lữ tử trận, ngươi có 3 năm để mua Hoàn Hồn Đan với giá '+price(a)+' linh thạch và hồi sinh người ấy.</p>'+
    ['Ở nhà','Hợp kích +'+(10+3*l)+'%','Hộ thân −'+(12+3*l)+'%'].map((t,i)=>
     '<button data-do="fateStance:'+i+'" aria-pressed="'+((a.stance||0)===i)+'" '+(i&&a.trust<40?'disabled':'')+'>'+t+'</button>').join('')+HeartTrips.panel(a)+'</article>'
 }
 function action(a,n,id,i,ask){
   const current=()=>s.fate?.active===a&&alive()&&Desk.is('heart')&&!s.battle&&!s.outcome16&&!s.victory18;
   if(a.fallen!==undefined){
     const cost=price(a),due=deadline(a);
     if(id==='fateRevive'&&s.coin>=cost&&s.age<=due)ask('Gọi '+n+' trở về?','Dùng ngay Hoàn Hồn Đan. Còn '+(s.coin-cost)+' linh thạch. Không tốn năm.','Hồi sinh · '+cost,()=>{
       if(!current()||a.fallen===undefined||s.coin<cost||s.age>due)return;
       s.coin-=cost;delete a.fallen;
       a.note='“Ta nghe ngươi gọi suốt dọc đường. Lần này, để ta nắm tay ngươi trước.”';
       log('Hoàn Hồn Đan',n+' hồi sinh · −'+cost+' linh thạch.');Desk.refresh()
     });
     return true
   }
   if(HeartTrips.action(a,n,id,i,ask))return true;
   if(id==='fateStance'&&sane(i,3)&&i!==(a.stance||0)){
     if(!i){a.stance=0;save();render()}
     else if(a.trust>=40)ask('Mời '+n+' cùng ra trận?',skill({...a,stance:i})+' cho đến khi chọn Ở nhà. '+pledge(a)+' Ngươi có 3 năm để hồi sinh người ấy với giá '+price(a)+' linh thạch.','Cùng ra trận',()=>{
       if(!current()||a.trust<40||a.fallen!==undefined)return;
       a.stance=i;save();render()
     });
     return true
   }
   if(id==='fateTrain'&&a.trust>=40&&Calendar22.ageAfter(Calendar22.cost.pair)<Stats.life()){
     ask('Song tu cùng '+n+'?','Tốn 6 tháng. Hai người cùng luyện công. Ngươi nhận tối đa '+(10+2*rank(a))+' tu vi'+(rank(a)<7&&a.study!==2?' và '+n+' nhận 1 cảm ngộ':'')+'.','Song tu · 6 tháng',()=>{
       if(!current()||Calendar22.ageAfter(Calendar22.cost.pair)>=Stats.life()||a.fallen!==undefined)return;
       if(rank(a)<7)a.study=Math.min(2,(a.study||0)+1);
       a.trust=Math.min(100,a.trust+4);
       year('Song tu cùng '+n,'Một luồng khí ấm đi hết vòng tiểu chu thiên. Khi mở mắt, hai người vẫn thở cùng một nhịp.',{xp:20+4*rank(a)},0,Calendar22.cost.pair);
       Desk.refresh(true)
     },null,Calendar22.cost.pair);
     return true
   }
   if(id==='fateRise'&&a.study===2&&rank(a)<7&&s.coin>=training(a)){
     const cost=training(a);
     ask('Giúp '+n+' đột phá?','Dùng 2 cảm ngộ và '+cost+' linh thạch, tăng một bậc. Không tốn năm.','Đột phá',()=>{
       if(!current()||a.study!==2||rank(a)>=7||s.coin<cost||a.fallen!==undefined)return;
       s.coin-=cost;a.study=0;a.rank=rank(a)+1;
       log(n+' đột phá','Bậc '+rank(a)+'/7 · −'+cost+' linh thạch.');Desk.refresh()
     });
     return true
   }
   return false
 }
 function partner(b){
   const a=s.fate?.active;
   return a?.step===4&&a.stance&&a.trust>=40&&a.fallen===undefined&&!['exercise','promise30'].includes(b.tag)?a:null
 }
 function power(b,hit,notes){
   const a=partner(b);
   if(a?.stance!==1||!hit)return hit;
   const add=Math.ceil(hit*(10+3*rank(a)+HeartTrips.bonus(a,b,notes))/100);
   notes.push(Fate.name(a)+' hợp kích +'+add);
   return hit+add
 }
 function guard(b){
   const a=partner(b);
   return a?.stance===2?1-(12+3*rank(a))/100:1
 }
 function sacrifice(b,lines){
   const a=partner(b);
   if(!a||a.soulSpent||s.hp>0||!b.hp||['realmKeeper','skyRival','bookTrial','havenTrial'].includes(b.tag))return;
   if(has(5)&&!s.revived||s.carry===0&&!s.spent||Spirit26.canRevive())return;
   a.soulSpent=true;
   s.hp=Math.ceil(s.max*.3);
   a.fallen=s.age;a.stance=0;a.ready=false;
   if(s.order20?.hall29?.task?.prep===3)s.order20.hall29.task.prep=0;
   const message=Fate.name(a)+' đã đỡ đòn và tử trận thay ngươi. Hồi '+s.hp+' sinh lực. Vào Tình duyên hồi sinh chậm nhất năm '+(s.age+windowYears)+' tuổi.';
   lines.push(message);log('Hồn đăng chưa tắt',message)
 }
 function banner(b){
   const a=partner(b);
   if(!a)return '';
   const safe=['realmKeeper','skyRival','bookTrial','havenTrial'].includes(b.tag);
   return '<div class="allyBattle">'+Fate.portrait(a)+'<span><b>'+Fate.name(a)+'</b> · '+skill(a)+'<br>'+(safe?'Trận này không mất mạng':a.soulSpent?'Đã từng đỡ đòn chí tử':'Có thể đỡ đòn chí tử một lần')+'</span></div>'
 }
 function figure(b){
   const a=partner(b);
   if(!a)return '';
   const person=a.id>=8?HeartRoster.model(a,a.gender||Fate.match()):Avatar24.draw(Array(9).fill(-1),0,Gear.items,false,false,0,0,a.gender||Fate.match(),0)
     .replaceAll('#ebe1c7',['#83d5bd','#bb9de2','#d66b79','#87c4e1'][a.id%4]);
   const model=person.replaceAll('silk24','allySilk').replaceAll('lover'+a.id,'allySilk').replace('<svg ','<svg x="-42" y="128" width="84" height="123" ');
   return '<g class="heartCompanion" transform="translate(42 0)"><ellipse cy="242" rx="35" ry="5" fill="#0d172b" opacity=".6"/><g transform="scale(-1 1)">'+model+'</g></g>'
 }
 return {valid,panel,action,power,guard,sacrifice,banner,figure,deadline,expired:a=>s.age>deadline(a)}
})();

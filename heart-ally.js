'use strict';
// A partner joins only by invitation. Guard points last for one battle.
const HeartAlly=(()=>{
 const rank=a=>a.rank??1;
 const lives=a=>3+Math.floor(rank(a)/2);
 const price=a=>800+200*rank(a);
 const skill=a=>a.stance===1?'Hợp kích +'+(10+3*rank(a))+'% sát thương':'Hộ thân −'+(12+3*rank(a))+'% sát thương nhận';
 const training=a=>80*rank(a);
 const windowYears=3;
 function valid(a,r){
   if(a.step!==4)return [a.rank,a.study,a.stance,a.fallen].every(x=>x===undefined);
   return sane(rank(a),8)&&rank(a)>0&&a.rank!==null&&sane(a.study??0,3)&&a.study!==null&&
    sane(a.stance??0,3)&&a.stance!==null&&
    (a.fallen===undefined||sane(a.fallen,r.age+1)&&a.fallen>=a.since&&r.age<=a.fallen+windowYears&&!a.stance&&!a.ready)
 }
 function panel(a,n){
   if(a.fallen!==undefined){
     const cost=price(a),due=a.fallen+windowYears;
     return '<article class="heartSoul"><h3>'+n+' đã tử trận</h3><p>Ba nén hương bên đầu giường vẫn cháy. Hồn phách còn đợi ngươi đến hết năm '+due+' tuổi. Qua hạn sẽ vĩnh biệt.</p>'+
      btn('fateRevive','Mua và dùng Hoàn Hồn Đan · '+cost+' linh thạch','','primary',s.coin<cost)+
      '<p>'+(s.coin<cost?'Còn thiếu '+(cost-s.coin)+' linh thạch. ':'')+'Hồi sinh giữ bậc tu và tin cậy. Cần mời lại để ra trận.</p></article>'
   }
   const l=rank(a),studies=a.study||0,ready=studies===2,fee=training(a);
   const reason=a.trust<40?'Cần 40 tin cậy':s.age+1>=Stats.life()?'Không đủ thọ nguyên':'';
   return '<article class="heartSoul" data-reading-frame><h3>Đồng tu · Bậc '+l+'/7</h3>'+
    '<p>'+(l===7?'Đã viên mãn':'Cảm ngộ '+studies+'/2')+' · Song tu nhận tối đa '+(10+2*l)+' tu vi và +'+Math.min(4,100-a.trust)+' tin cậy, chưa tính hiệu ứng qua năm.</p>'+
    btn('fateTrain',reason||'Song tu · 1 năm','leaf','',!!reason)+
    (l<7?btn('fateRise','Đột phá lên bậc '+(l+1)+' · '+fee+' linh thạch'+(!ready?' · Cần 2 cảm ngộ':''),'shard','',!ready||s.coin<fee):'')+
    '<h3>Cùng ra trận</h3><p>'+(a.stance&&a.trust>=40?skill(a):'Đang ở nhà')+' · Mỗi trận có '+lives(a)+' điểm hộ mệnh. Mỗi đòn địch khiến ngươi mất máu trừ 1 điểm. Hết điểm, '+n+' sẽ tử trận.</p>'+
    '<p>Hồi sinh trong 3 năm bằng Hoàn Hồn Đan · '+price(a)+' linh thạch. Cần 40 tin cậy để ra trận.</p>'+
    ['Ở nhà','Hợp kích +'+(10+3*l)+'%','Hộ thân −'+(12+3*l)+'%'].map((t,i)=>
     '<button data-do="fateStance:'+i+'" aria-pressed="'+((a.stance||0)===i)+'" '+(i&&a.trust<40?'disabled':'')+'>'+t+'</button>').join('')+'</article>'
 }
 function action(a,n,id,i,ask){
   const current=()=>s.fate?.active===a&&alive()&&Desk.is('heart')&&!s.battle&&!s.outcome16&&!s.victory18;
   if(a.fallen!==undefined){
     const cost=price(a),due=a.fallen+windowYears;
     if(id==='fateRevive'&&s.coin>=cost&&s.age<=due)ask('Gọi '+n+' trở về?','Dùng ngay Hoàn Hồn Đan. Còn '+(s.coin-cost)+' linh thạch. Không tốn năm.','Hồi sinh · '+cost,()=>{
       if(!current()||a.fallen===undefined||s.coin<cost||s.age>due)return;
       s.coin-=cost;delete a.fallen;
       a.note='“Ta nghe ngươi gọi suốt dọc đường. Lần này, để ta nắm tay ngươi trước.”';
       log('Hoàn Hồn Đan',n+' hồi sinh · −'+cost+' linh thạch.');Desk.refresh()
     });
     return true
   }
   if(id==='fateStance'&&sane(i,3)&&i!==(a.stance||0)){
     if(!i){a.stance=0;save();render()}
     else if(a.trust>=40)ask('Mời '+n+' cùng ra trận?',skill({...a,stance:i})+' trong các trận giao đấu đến khi chọn Ở nhà. Mất '+lives(a)+' điểm hộ mệnh trong một trận sẽ tử trận. Hồi sinh trong 3 năm tốn '+price(a)+' linh thạch.','Cùng ra trận',()=>{
       if(!current()||a.trust<40||a.fallen!==undefined)return;
       a.stance=i;save();render()
     });
     return true
   }
   if(id==='fateTrain'&&a.trust>=40&&s.age+1<Stats.life()){
     ask('Song tu cùng '+n+'?','Tốn 1 năm. Hai người cùng điều tức, nhận tối đa '+(10+2*rank(a))+' tu vi cho ngươi'+(rank(a)<7&&a.study!==2?' và 1 cảm ngộ cho '+n:'')+'.','Song tu · 1 năm',()=>{
       if(!current()||s.age+1>=Stats.life()||a.fallen!==undefined)return;
       if(rank(a)<7)a.study=Math.min(2,(a.study||0)+1);
       a.trust=Math.min(100,a.trust+4);
       year('Song tu cùng '+n,'Một luồng khí ấm đi hết vòng tiểu chu thiên. Khi mở mắt, hai người vẫn thở cùng một nhịp.',{xp:20+4*rank(a)});
       Desk.refresh(true)
     });
     return true
   }
   if(id==='fateRise'&&a.study===2&&rank(a)<7&&s.coin>=training(a)){
     const cost=training(a);
     ask('Hộ pháp cho '+n+'?','Dùng 2 cảm ngộ và '+cost+' linh thạch, tăng một bậc. Không tốn năm.','Đột phá',()=>{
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
   const add=Math.ceil(hit*(10+3*rank(a))/100);
   notes.push(Fate.name(a)+' hợp kích +'+add);
   return hit+add
 }
 function guard(b){
   const a=partner(b);
   return a?.stance===2?1-(12+3*rank(a))/100:1
 }
 function wound(b,lines){
   const a=partner(b);
   if(!a)return;
   b.heartHits=(b.heartHits||0)+1;
   if(b.heartHits<lives(a)){lines.push(Fate.name(a)+' còn '+(lives(a)-b.heartHits)+' hộ mệnh');return}
   a.fallen=s.age;a.stance=0;a.ready=false;
   if(s.order20?.hall29?.task?.prep===3)s.order20.hall29.task.prep=0;
   const message=Fate.name(a)+' đã tử trận. Vào Tình duyên hồi sinh chậm nhất năm '+(s.age+windowYears)+' tuổi.';
   lines.push(message);log('Hồn đăng chưa tắt',message)
 }
 function banner(b){
   const a=partner(b);
   if(!a)return '';
   const max=lives(a),left=max-(b.heartHits||0);
   return '<div class="allyBattle'+(left===1?' lastWard':'')+'">'+Fate.portrait(a)+
     '<span><b>'+Fate.name(a)+'</b> · '+skill(a)+'<br>Hộ mệnh '+left+'/'+max+(left===1?' · Đòn trúng tiếp sẽ tử trận':'')+'</span></div>'
 }
 return {valid,panel,action,power,guard,wound,banner,expired:a=>s.age>a.fallen+windowYears}
})();

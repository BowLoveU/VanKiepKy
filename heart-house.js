'use strict';
const HeartHouse=(()=>{
 const resting=f=>Array.isArray(f?.contacts)?f.contacts.filter(c=>c?.person?.step===4):[];
 const count=f=>resting(f).length+Number(f?.active?.step===4);
 const canLeave=a=>a?.step===4&&a.fallen===undefined&&a.trust>=60;
 function blocked(f,p){
   const a=f.active;
   if(a?.fallen!==undefined)return 'Hãy hồi sinh đạo lữ trước khi đổi người.';
   if(a?.step===4&&(!f.house||!canLeave(a)))return 'Cần 60 tin cậy với đạo lữ đang đồng hành.';
   return p?.step===4&&!canLeave(p)?'Gửi thư để tăng tin cậy lên 60 trước khi mời.':''
 }
 function annual(f){
   if(!f.house)return;
   const companions=resting(f);
   const n=companions.filter(c=>c.person.trust>=40).length;
   if(n){
     const benefit=apply({xp:n*6});
     if(benefit)s.log[0].body+=' · Thư luận đạo '+benefit
   }
   for(const {person:a} of companions)if((s.age-a.since)%5===0)a.trust=Math.max(0,a.trust-2)
 }
 function panel(f){
   const a=f.active;
   if(!f.house&&a?.step!==4)return '';
   const locked=a?.fallen!==undefined;
   const action=f.house?btn('fateRest','Về phủ · Gặp người mới','pair','',!canLeave(a)||locked):
     btn('fateHouse','Lập hậu cung','pair','primary',!canLeave(a)||locked);
   const list=resting(f).map(({person:p})=>'<div class="border09"><b>'+Fate.name(p)+' · '+p.trust+'/100</b><div class="row">'+
     btn('fateMeet:'+p.id,p.trust<60?'Cần 60 tin cậy':'Mời đồng hành','pair','',!!blocked(f,p))+
     btn('fateLetter:'+p.id,'Gửi thư · 12 linh thạch · +8','letter','',p.trust===100||p.written===s.age||s.coin<12)+'</div></div>').join('');
   return '<details class="path09 household09" data-reading-frame><summary>Hậu cung · '+(f.house?count(f)+' đạo lữ':'Lập lời ước chung')+'</summary>'+
    '<p>Hai người cùng thuận khi đã kết đạo lữ và tin cậy đạt 60. Mời một người đồng hành để song tu, trợ chiến và nhận quà. Chọn Về phủ để giữ duyên và tiếp tục gặp gỡ. Khi đổi người, cả hai đạo lữ cần đạt 60 tin cậy.</p>'+
    (a?.step===4?'<b>Đồng hành · '+Fate.name(a)+'</b><div>'+action+'</div>':'')+
    (f.house?'<small>Mỗi người ở phủ có ít nhất 40 tin cậy giúp thêm 3 tu vi mỗi năm. Mỗi 5 năm kể từ ngày kết duyên giảm 2 tin cậy khi ở phủ. Gửi thư mỗi người một lần mỗi năm.</small>'+list+
      (count(f)<=1&&!resting(f).length?btn('fateCloseHouse','Trở về một mối duyên'):''):'')+'</details>'
 }
 function go(id,i,f,ask){
   if(!['fateHouse','fateRest','fateLetter','fateCloseHouse'].includes(id))return false;
   const a=f.active;
   const done=msg=>{log('Hậu cung',msg);save();render();const panel=app.querySelector('.household09');if(panel)panel.open=true;notify(msg)};
   if(id==='fateHouse'&&!f.house&&canLeave(a)&&s.age>=18){
     ask('Lập hậu cung?',Fate.name(a)+' đồng ý cùng lập lời ước chung. Chỉ một đạo lữ đồng hành mỗi lần. Có thể trở về một mối duyên khi không còn ai ở phủ.','Cùng lập ước',()=>{
       if(f===s.fate&&a===f.active&&canLeave(a)){f.house=true;done('Đã lập ước cùng '+Fate.name(a)+'.')}
     })
   }else if(f.house){
     if(id==='fateRest'&&canLeave(a)){
       (f.contacts??=[]).push({person:a,next:f.next});f.active=null;f.next=s.age+1;done(Fate.name(a)+' đã về phủ.')
     }else if(id==='fateLetter'){
       const p=resting(f).find(c=>c.person.id===i)?.person;
       if(p&&p.written!==s.age&&p.trust<100&&s.coin>=12){
         s.coin-=12;p.trust=Math.min(100,p.trust+8);p.written=s.age;done('Thư đã đến tay '+Fate.name(p)+' · Tin cậy '+p.trust+'.')
       }
     }else if(id==='fateCloseHouse'&&!resting(f).length){delete f.house;done('Đã khép lời ước chung.')}
   }
   return true
 }
 return {annual,panel,go,count,canLeave,blocked}
})();

'use strict';
const LampPanel=(()=>{
 const pages=['Đèn tâm','Hành nguyện','Hộ thân','Tiên lộ'];
 let page=0,owner;
 const group=(entries,key)=>entries.find(x=>x.buttons.some(b=>b.key===key));
 const available=()=>mode==='play'&&alive()&&!Road.compulsory()&&!s.wander?.scene24&&!s.outcome16&&!s.victory18&&!s.thunder27&&!gamePrompt.open;
 function bridge(trail){
   const steps=Array.from({length:5},(_,i)=>{
     const value=trail[i],label=(value==='-'?'−':value||'')+(i+1);
     const kind=value?(value==='-'?'yin':'yang'):i===trail.length?'next':'';
     return '<span class="'+kind+'">'+label+'</span>'
   });
   return '<div class="starBridge" role="img" aria-label="Các nhịp đã đi · '+(trail?[...trail].map((v,i)=>(v==='-'?'Âm ':'Dương ')+(i+1)).join(', '):'Chưa bước lên cầu')+'">'+
     '<svg viewBox="0 0 300 74" preserveAspectRatio="none" aria-hidden="true"><path d="M0 62Q150 -27 300 62 M0 65Q150 -24 300 65"/><path d="M30 64H77m3 0h21m80-8h42m4 0h20M103 49h63m-46 9h26" opacity=".55"/></svg>'+steps.join('')+'</div>'
 }
 function candles(z){
   const lit=z.rank===3?9:9-SkyCandles.remaining(z);
   return '<div class="skyRiver" role="img" aria-label="'+SkyCandles.phases.map((p,i)=>p+' '+Math.max(0,Math.min(3,lit-i*3))+'/3 nến').join(', ')+'">'+
     '<svg viewBox="0 0 520 94" preserveAspectRatio="none" aria-hidden="true"><path fill="#30535a" d="M0 18 38 42 71 34 106 56 131 42 181 74 263 80 347 63 388 33 418 53 483 26 520 37V94H0Z"/><path fill="#102c31" d="M0 36 71 61 95 56 187 80H339L420 54 441 60 520 40V94H0Z"/><path fill="none" stroke="#e2c88b" opacity=".45" d="M2 79h455m-211 4h44m-24 4h36m-32 4h8M27 48h15m-8-3h27M449 29h23m-12-4h46"/></svg>'+
     SkyCandles.phases.map((name,i)=>'<span class="'+(lit>=3*i?'awake':'')+'">'+
       Array.from({length:3},(_,j)=>'<i class="'+(i*3+j<lit?'alight':'')+'"></i>').join('')+
       '<b>'+name+'</b></span>').join('')+'</div>'
 }
 function show(note='',key=''){
   const z=ImmortalRoad.current(),entries=ImmortalRoad.actions(z,page);
   const y=key?dlg.scrollTop:0;
   modal='lampRoad';owner=s;
   dlg.innerHTML='<article class="lampRoad"><header><div><small>'+(Desk.is('haven')?'PHÚC ĐỊA':'TU HÀNH')+'　/　'+s.age+' TUỔI</small><h2>'+pages[page]+'</h2></div>'+
     ib('close','close','Đóng')+'</header><div class="lampMeter"><b>'+z.oil+' / 9 dầu đèn</b><span aria-hidden="true">'+
     Array.from({length:9},(_,i)=>'<i class="'+(i<z.oil?'lit':'')+'"></i>').join('')+'</span><b>'+Spirit26.energy()+' linh tức</b></div>'+
     '<nav aria-label="Sổ tu hành">'+pages.map((t,i)=>'<button data-do="lampPage:'+i+'" aria-pressed="'+(i===page)+'">'+t+'</button>').join('')+'</nav>'+
     '<output role="status">'+esc(note||['Chắt dầu hoặc gõ chuông để thắp đèn.','Hãy mang một lời hẹn theo khi rời núi.','Chọn trước cách giữ mình khi gặp nạn.','Tán Tiên → Địa Tiên → Thiên Tiên'][page])+'</output>'+
     entries.map(({title,detail,buttons,id})=>'<section class="lampEntry" data-lamp="'+id+'"><h3>'+esc(title)+'</h3>'+(id==='progress'?bridge(z.bridge):id==='candles'?candles(z):'')+'<p>'+esc(detail)+'</p>'+
       (buttons.length?'<div>'+buttons.map(a=>btn('lampAct:'+a.key,a.label,'',a.key==='rise'||id==='candles'&&a===buttons.at(-1)?'primary':'',!!a.lock)).join('')+'</div>':'')+
       (id==='candles'?'<details class="skyTale"><summary>Vì sao thắp chín nến?</summary><p>Ngày ngươi rời bến, dân thôn lấy dầu nhà mình góp thành chín ngọn nến. Cứ ba ngọn soi một tiểu cảnh, đủ chín ngọn thì thấy đường lên Cầu sao. Qua mỗi cầu, ngọn lửa cũ vẫn còn. Thắp đủ 27 nến được thêm 27% sát thương.</p><p>Phúc địa cấp 1, 5, 9 và 13 cho 1, 2, 3 và 4 dầu nến mỗi năm trong giới. Mỗi thôn, mỗi sao và mỗi lần đổi hình thái từ Tinh vân thêm 1. Dầu đèn dùng riêng để qua cầu và nuôi Đèn tâm.</p></details>':'')+
       (id==='bridge'&&s.level===6&&s.spirit26.fruit<0?btn('lampDao','Mở Đạo đồ','shard','primary'):'')+'</section>').join('')+'</article>';
   if(!dlg.open)dlg.showModal();
   dlg.scrollTop=y;
   const focus=dlg.querySelector('[data-do="lampAct:'+key+'"]:enabled')||(key.startsWith('wick')&&dlg.querySelector('[data-lamp=candles] button:enabled'))||dlg.querySelector('[aria-pressed=true]');
   focus.focus({preventScroll:true})
 }
 function active(){return available()&&owner===s&&dlg.open&&modal==='lampRoad'}
 function run(key,confirmed=false){
   if(!active())return;
   const z=ImmortalRoad.current(),g=group(ImmortalRoad.actions(z,page),key);
   const a=g?.buttons.find(b=>b.key===key);
   if(!a||a.lock)return;
   if(a.ask&&!confirmed){
     const current=s;
     askGame(a.label,a.ask,'Xác nhận',()=>{if(current===s)run(key,true)});
     return
   }
   s.lamp=z;
   const note=a.run();
   log(key==='rise'?'Đột phá · '+ImmortalRoad.name():g.title,note);
   save();render();show(note,key)
 }
 function go(id,i,key){
   if(id==='lampOpen'){
     if(!dlg.open&&available()&&['hero','train','haven'].includes(Desk.currentTab())){page=Stage27.last()||Desk.is('haven')?3:0;show()}
     return true
   }
   if(!active())return false;
   if(id==='lampPage'&&sane(i,pages.length)){page=i;show();return true}
   if(id==='lampDao'){dlg.close();modal='';Spirit26.open(s.level);return true}
   if(id==='lampAct'){run(key);return true}
   return false
 }
 function button(){
   const t=Stage27.last()?'Tiên lộ':'Đèn tâm';
   return btn('lampOpen',t+' · '+(s.lamp?.oil||0)+' dầu','moon','grimoire27')
 }
 return {go,button}
})();

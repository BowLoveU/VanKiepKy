'use strict';
const WarTable=(()=>{
 const selected=new WeakMap();
 // Stable travel sites on the Tam vực chart. Compact campaigns use the four passes.
 const pins=[[42,41],[16,80],[7,55],[85,67],[7,88],[65,76],[30,19],[64,40],
   [15,65],[9,29],[17,44],[58,13],[81,15],[92,32],[32,87],[93,84]];
 const passes=[[15,28],[39,63],[62,30],[86,67]];
 function marker(z,x,y){
   const label=z.title+' · '+z.kind+' · '+z.owner+(WarCouncil.guard(z.i)?' · Có quân phòng thủ':'');
   const active=selected.get(s)===z.i;
   const armed=!!WarCouncil.guard(z.i);
   return '<button type="button" data-do="borderSite:'+z.i+'" class="warPin'+(z.ours?' warOurs':'')+'" aria-pressed="'+active+'" title="'+label+'" aria-label="'+label+'" style="left:'+x+'%;top:'+y+'%">'+icon(z.glyph)+(armed?'<sup aria-hidden="true">✦</sup>':'')+'</button>'
 }
 function actions(z,rank){
   const elder=rank===3,leader=rank===4;
   if(!leader&&!elder)return '<p>Chỉ Tông chủ ra lệnh. Trưởng lão được bỏ phiếu.</p>';
   const vote=WarCouncil.opinion(z);
   const options=z.choices.map(key=>{
     const q=WarCouncil.option(z,key),picked=elder&&vote===key;
     const lock=elder?picked||s.frontier?.last===s.age:!!q.reason;
     const label=(picked?'Đã chọn · ':elder?'Bỏ phiếu · ':'')+q.label;
     return btn('border'+(elder?'Vote':'')+key+':'+z.i,'<span><b>'+label+'</b><small>'+q.fee+' linh thạch · '+q.effect+'</small>'+(!elder&&q.reason?'<small>'+q.reason+'</small>':'')+'</span>',q.glyph,'warOrder',lock)
   }).join('');
   return '<div class="warOrders">'+options+'</div><small>Phiếu Trưởng lão · '+WarCouncil.tally(z)+'</small>'+
    (elder?'<small>Một ý kiến mỗi năm. Bỏ phiếu lại để đổi ý, không tốn linh thạch.</small>':'')
 }
 function detail(z){
   const rank=WarCouncil.rank();
   const info=z.post?' · '+Domains.name(z.post.h.region):z.ours?' · Bản môn'+z.defence:
      ' · Hảo cảm '+z.bond+' · '+(Frontier.risk(z.i)?'Phục kích '+Frontier.risk(z.i)+'%':'Đường yên');
   const gather=z.post?.own?btn('domClaim:'+z.post.key,z.post.reason||'Khai thác · '+z.yield,'bag','',!!z.post.reason):'';
   return '<div class="warDetail" aria-live="polite"><b>'+icon(z.glyph)+esc(z.title)+' · '+z.owner+'</b>'+
      '<small>'+z.kind+' · '+z.yield+info+'</small>'+gather+actions(z,rank)+'</div>'
 }
 function panel(){
   const land=Road.all().map((_,i)=>WarCouncil.site(i));
   const home=land.find(z=>z.ours);
   const posts=Houses.mine()?[0,1].map(k=>WarCouncil.site(land.length+k)):[];
   const options=land.concat(posts);
   const current=options[selected.get(s)]||options.find(WarCouncil.opinion)||home||land[0];
   selected.set(s,current.i);
   const chart=Free.active()?DomainArt.sheet(null,'war18').replace('xMidYMid meet','none'):
     '<svg class="seaSilk" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 8Q15 15 23 7L50 19 70 8 100 22V79L83 89 58 77 30 91 0 73Z" fill="#576244" stroke="#baa572"/><path fill="none" stroke="#e9cc8e" stroke-dasharray="2 2" d="M15 28L39 63 62 30 86 67"/></svg>';
   const marks=land.map(z=>marker(z,...(Free.active()?pins:passes)[z.i])).join('')+
     posts.map((z,k)=>marker(z,k?48:33,k?79:65)).join('');
   const local=posts.map(z=>'<button class="warPost" data-do="borderSite:'+z.i+'" aria-pressed="'+(current===z)+'">'+icon(z.glyph)+'<span>'+z.kind+'<small>'+(z.ours?'Bản môn':z.owner)+'</small></span></button>').join('');
   const count=land.filter(z=>z.ours).length;
   const voted=options.find(WarCouncil.opinion);
   const ballot=voted?'<small>Đã trình · '+esc(voted.title)+' · '+WarCouncil.option(voted,WarCouncil.opinion(voted)).label+'</small>':'';
   return '<section class="warTable" aria-label="Bản đồ thế lực"><header><h3>Thế lực · '+count+' vùng</h3><small>'+(s.frontier?.last===s.age?'Đã ra lệnh năm nay':'Một lệnh mỗi năm')+'</small></header>'+
     '<div class="warChart">'+chart+marks+'</div><div class="warKey"><span>'+icon('mountain')+' Mỏ</span><span>'+icon('hall')+' Cửa ải</span><span>◆ Bản môn</span></div>'+
     ballot+(local?'<div class="warPosts">'+local+'</div>':'')+detail(current)+
     (s.frontier?.report?'<small>'+esc(s.frontier.report)+'</small>':'')+
     '<details><summary>Quân tình và địa tô</summary><p>Chọn mốc để xem chủ đất. Mỗi ba năm có thể giao tranh. Tỉ lệ mất đất khi bị đánh là 45% trước khi điều quân. Hảo cảm từ 30 ngăn tranh chấp tự phát, từ −20 trở xuống có thể bị phục kích.</p></details></section>'
 }
 function select(i){
   const box=app.querySelector('.warTable');
   selected.set(s,i);
   for(const b of box.querySelectorAll('[data-do^="borderSite:"]'))b.setAttribute('aria-pressed',b.dataset.do==='borderSite:'+i);
   box.querySelector('.warDetail').outerHTML=detail(WarCouncil.site(i))
 }
 return {panel,select}
})();

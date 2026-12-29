'use strict';
// The same bends are used for permanent roads and the route under the pointer.
const Landscape=(()=>{
 const wide=matchMedia('(min-width:981px)');
 const order=()=>Free.active()?Free.layout:[0,1,2,3];
 const tone=i=>Free.active()?Free.sites[i][1]:i;
 const colors=['#8ce6db','#d7b9ff','#b1df87','#ffb773'];
 const points=()=>!Free.active()?(wide.matches?[[15,65],[35,23],[61,70],[84,30]]:[[18,63],[34,18],[63,81],[82,35]]):wide.matches?[
   [34,12],[56,18],[76,11],[90,31],
   [15,22],[36,36],[58,42],[78,55],
   [10,49],[27,55],[48,61],[67,78],
   [14,79],[32,80],[50,87],[86,86]
 ]:[
   [13,14],[37,11],[61,15],[86,12],
   [15,39],[38,35],[63,40],[87,36],
   [12,61],[36,58],[60,65],[85,60],
   [14,87],[39,84],[64,89],[87,84]
 ];
 function road(a,b){
   const p=points(),sites=order(),[x,y]=p[sites.indexOf(a)],[u,v]=p[sites.indexOf(b)];
   return Array.from({length:13},(_,i)=>{
     const t=i/12,bend=Math.sin(t*Math.PI)*(a>b?-1:1)*((a+b)%3===1?.14:-.09);
     return [(x+(u-x)*t+(v-y)*bend).toFixed(2),(y+(v-y)*t-(u-x)*bend).toFixed(2)]
   })
 }
 function path(i){
   if(!sane(i,Road.all().length))return '';
   const coords=[];
   let from=Road.here();
   while(from!==i){
     const to=Free.active()?Free.next(i,from):from+Math.sign(i-from);
     coords.push(...road(from,to));from=to
   }
   return coords.join(' ')
 }
 function terrain(layer){
   const sites=order(),p=points();
   let trails='',zones='';
   sites.forEach((i,k)=>{
     const [x,y]=p[k],tint=colors[layer===1?Frontier.owner(i).id%4:tone(i)];
     const [w,h]=Free.active()?[8,8]:[13,15];
     const zone=[[0,-1],[1,-.46],[1,.51],[0,1],[-1,.5],[-1,-.54]].map(([dx,dy])=>[x+w*dx,y+h*dy]).join(' ');
     zones+='<polygon data-site="'+i+'" points="'+zone+'" fill="'+tint+'" stroke="'+tint+'"/>';
     for(let j=0;j<k;j++)if(Road.length(i,sites[j])===1)trails+='M'+road(i,sites[j]).join('L')
   });
   const route=Seasons.mapRoute(layer);
   const thread=route?'<path class="seasonThread" data-season="'+s.season+'" d="M'+road(0,route.to).join('L')+'"/>':'';
   const active=s.roadTarget==null?'':path(s.roadTarget);
   return '<svg class="land21" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="trailShade" d="'+trails+'"/><path d="'+trails+'"/>'+zones+thread+'<polyline points="'+active+'"/></svg>'
 }
 function picture(i){
   return Free.active()?Free.sites[i][8]:(wMode()?'atlas':seaMode()?'tidePic':'')+' l'+i
 }
 const compass='<svg class="roseAtlas" viewBox="-50 -50 100 100" fill="none" stroke="currentColor" aria-hidden="true"><circle r="34"/><circle r="29" stroke-dasharray="1 4"/><path d="M0-45 7-7 44 0 7 7 0 45-7 7-44 0-7-7Z"/><path fill="currentColor" d="M0-45V0L7-7ZM44 0H0L7 7ZM0 45V0L-7 7ZM-44 0H0L-7-7Z"/><circle r="4" fill="#402a16"/></svg>';
 function view(layer,stories){
   const a=Road.all(),p=points(),trade=VanBao.bulletin();
   const visitors=SkyRace.roster(),route=Seasons.mapRoute(layer);
   const areas=order().map((i,k)=>{
     const here=i===Road.here(),f=Frontier.owner(i),x=stories.find(t=>t.i===i&&!t.done),mail=Orders.target()===i,gate=HiddenRealms.marker(i);
     const sky=SkyRace.wild().find(t=>t.site===i);
     const sub=sky&&(layer===0||layer===2)?'✦ '+SkyLand.names[sky.id]:layer===1?f.name:layer===2&&x?x.title:here?'Đang ở đây':mail?'Giao thư':gate?'Có bí cảnh':s.roadTarget===i?'Đang đi tới':(layer===2&&Free.active()?Free.stamped(i)?'Đã ghi':'Địa chí':Road.length(Road.here(),i)+' chặng');
     const guests=visitors.filter(r=>r.site===i);
     const stop=route&&(i===0||i===route.to);
     const tip=[a[i],sub,stop&&route.name,...guests.map(r=>'Thiên kiêu '+r.name),here&&'Đang ở đây',mail&&'Giao thư',x?.title,gate&&'Có bí cảnh',trade.site===i&&'Tin thương lộ'].filter(Boolean);
     const pin=here?'pin':layer===1?'hall':['boat','mountain','leaf','atk'][tone(i)];
     return `<button data-do="trip:${i}" data-site="${i}" ${stop?'data-season="'+s.season+'"':''} class="area21 ${here?'here21':''} ${mail?'mail20':''} ${s.places20.includes(i)?'been21':''} ${gate?'gateAtlas':''} ${i===s.roadTarget?'targetAtlas':''}" style="left:${p[k][0]}%;top:${p[k][1]}%;--tint:${colors[tone(i)]}" aria-label="${esc([...new Set(tip)].join(' · '))}">
       ${Free.active()?'':'<span aria-hidden="true" class="siteArt '+picture(i)+'"></span>'}
       <i>${icon(pin)}</i><b>${a[i]}</b><small>${sub}</small>
       ${trade.site===i?'<span class="tradeDot" title="'+esc(VanBao.newsText())+'">'+icon('store')+'</span>':''}
       ${mail||x?'<em title="'+(mail?'Thư cần giao':x.title)+'">'+icon(mail?'letter':x.glyph)+'</em><span class="signal23"></span>':''}
       ${guests.length?'<span class="rivalMarker" aria-hidden="true">'+icon('crown')+(guests.length>1?guests.length:'')+'</span>':''}
       ${sky?'<span class="skyMarker">'+SkyArt.seal(sky.id)+'</span>':''}${gate?'<span class="gateMark" title="Có bí cảnh">'+icon('moon')+'</span>':''}</button>`
   }).join('');
   return `<div class="atlas21 atlas23"><div class="heading21"><h2>Địa đồ</h2><span>${['Làng Dâu','Biển Vong Triều','Tứ Châu','Tu tiên tự do'][s.campaign||0]} · Đã đến ${s.places20.length}/${a.length}</span>${HiddenRealms.launcher()}</div>
   <div class="pan21"><div data-layer="${layer}" class="scene21 ${Free.active()?'':'few21'}">${compass}${terrain(layer)}${areas}</div></div>
   <div class="legend21"><b>${icon('pin')} ${Road.at()}</b>${btn('skyRace','<span>Bảng Thiên kiêu<small>'+esc(SkyContest.preview(visitors))+'</small></span>','crown','skyBoard21')}<span class="tradeKey">${icon('store')} Tin thương lộ</span></div></div>`
 }
 wide.addEventListener('change',()=>{
   const scene=document.querySelector('.atlas23 .scene21');
   if(!scene)return;
   const p=points();
   scene.querySelector('.land21').outerHTML=terrain(+scene.dataset.layer);
   scene.querySelectorAll('.area21').forEach((button,k)=>{
     button.style.left=p[k][0]+'%';button.style.top=p[k][1]+'%'
   })
 });
 function show(i){
   const line=document.querySelector('.land21 polyline');
   if(!line)return;
   line.setAttribute('points',i==null?'':path(i));
   document.querySelectorAll('.area21').forEach(el=>el.classList.toggle('inspectAtlas',i===+el.dataset.site))
 }
 document.addEventListener('click',e=>{if(e.target.matches?.('.land21 polygon[data-site]'))window.go('trip:'+e.target.dataset.site)});
 for(const type of ['pointerover','focusin'])document.addEventListener(type,e=>{
   const el=e.target.closest?.('.d-map [data-site]');
   if(!el&&!document.querySelector('.d-map .inspectAtlas'))return;
   show(el?+el.dataset.site:s.roadTarget)
 });
 return {view,picture,wide}
})();

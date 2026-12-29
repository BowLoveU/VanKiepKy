'use strict';
const VanityArt=(()=>{
 const {scenes,robes,halos}=SilkCollection;
 const names=[['Mặc định','Huyết Dương Các','Bích Trúc Lâm','Tinh Hà Cốc'],['Mặc định','Chu Tước','Thanh Liên','Tinh Vân']];
 names[0].push(...scenes.map(item=>item.name));
 names[1].push(...robes.map(item=>item.name));
 names.push(['Không dùng',...halos.map(item=>item.name)],SilkWomen.names);
 const fabrics=['','#a51f39','#11665d','#35286f'];
 const mirror=part=>part+'<g transform="translate(300 0) scale(-1 1)">'+part+'</g>';
 const mantles=[
  '',
  '<path fill="#701634" d="M149 172L120 115 61 96 82 130 57 124 87 159 74 163 107 179 118 200 149 204Z"/><path fill="#f44d30" d="M133 166L73 109 94 138 79 137 114 164 98 161 128 184Z"/><path fill="#ffcc66" d="M147 193L127 164 117 124 132 142Z"/>',
  '<path fill="#a5efe0" d="M150 190Q111 184 67 153Q96 127 118 127Q119 95 150 177Z"/><path fill="#227d7f" d="M145 174Q119 120 87 116Q88 151 145 174"/><path fill="#efffdf" d="M135 179Q98 152 61 181Q118 196 135 179"/>',
  '<path fill="#221946" d="M150 175L115 112 78 119 53 170 86 153 112 199 150 204Z"/><path fill="#8778e7" d="M144 185L102 124 75 144 102 138Z"/><path fill="#fff3a9" d="M101 142L105 154 116 158 105 162 101 174 97 162 86 158 97 154Z"/>'
 ];
 const hems=[
  '',
  '<path fill="#58182e" d="M125 220Q65 292 29 376L76 347 66 378 111 353Z"/><path fill="#f06332" d="M111 266Q97 334 51 357L83 322 61 333Z"/><path fill="#ffd573" d="M112 294L97 346 77 357Z"/>',
  '<path fill="#3ca798" d="M124 219Q75 238 32 339Q112 324 124 219Z"/><path fill="#c8ffdc" d="M120 254Q62 324 92 391Q126 354 120 254Z"/><path fill="none" d="M121 234L51 321M115 282L96 371"/>',
  '<path fill="#211744" d="M117 218L43 347 102 390 133 219Z"/><path fill="none" d="M119 225L67 339 99 366 117 263"/><path fill="#fff9d4" d="M93 288L100 312 116 319 98 324 91 345 87 324 71 319 87 312Z"/>'
 ];
 fabrics.push(...robes.map(item=>item.color));
 mantles.push(...robes.map(item=>item.mantle));
 hems.push(...robes.map(item=>item.hem));
 function halo(i){
  if(!i)return '';
  return '<g data-halo="'+i+'" transform="translate(150 151) scale(1.55)" stroke="none" fill="none">'+halos[i-1].svg+'</g>'
 }
 function costume(i,sitting){
  if(!i)return '';
  const hem=sitting?'<path d="M70 258L112 270 95 251M207 255L185 268 229 259" fill="'+fabrics[i]+'"/>':mirror(hems[i]);
  return '<g data-costume="'+i+'" stroke="'+(i===2?'#e1ffcd':'#ffd78d')+'" stroke-width="2.6">'+mirror(mantles[i])+hem+'</g>'
 }
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
 const tower='<path fill="#391c30" d="M-22 0V-95H22V0Z"/>'+repeat(3,i=>`<g transform="translate(0 ${-39-i*32}) scale(${1-i*.12})"><path fill="#ffba56" d="M-16-2H16V12H-16Z"/><path stroke="#522332" stroke-width="4" d="M-9-2V12M0-2V12M9-2V12"/><path fill="#32192c" stroke="#ffad59" d="M-50-6Q-31 0 0-30Q31 0 50-6L32 1H-32Z"/></g>`);
 const sunset=`<circle cx="278" cy="95" r="69" fill="#ffdf89"/>
  <path fill="#cc5450" d="M0 56L80 116 115 99 210 158 345 116 378 135 480 85V230H0Z"/>
  <path fill="#ffe6a8" opacity=".6" d="M0 54L279 63 89 66ZM480 92L237 97 412 100ZM158 101H227L100 106Z"/>
  <g transform="translate(125 181)">${tower}</g><g transform="translate(404 169) scale(.7)">${tower}</g>
  <path fill="#461c30" d="M0 121Q162 200 480 127V225H0Z"/>
  ${repeat(10,i=>`<path fill="#33172b" d="M${i*53} 155h7v44h-7Z"/>`)}
  <path d="M0 164H480M0 177H480" stroke="#401c2e" stroke-width="6"/>
  <path fill="#2f1829" stroke="#ffad63" d="M0 198H480V285H0Z"/>
  <path stroke="#954349" d="M0 211H480M0 234H480M0 269H480M130 198L38 280M350 198L442 280M240 198V280"/>`;
 const grove=`<path fill="#559f8b" d="M0 25L79 107 156 27 196 111 247 134 301 48 356 106 407 20 480 91V280H0Z"/>
  <path fill="#e5ffcc" opacity=".7" d="M29 121L366 94 177 117 480 104V141L0 158Z"/>
  <path fill="#19534f" d="M0 102Q142 229 480 87V280H0Z"/>
  ${repeat(14,i=>`<g transform="translate(${i<7?i*23:480-(i-7)*23} 207) rotate(${(i<7?-1:1)*(4+i%3*7)})" fill="${i%2?'#20695e':'#0c423e'}">
    <path d="M-7 0L-4-265H6L8 0Z"/><path stroke="#96bd7a" stroke-width="3" d="M-7-51H8M-7-113H8M-6-175H7"/>
    <path d="M0-113Q18-133 63-122Q31-121 0-113M9-118Q33-123 39-91ZM0-175Q-37-165-61-185ZM0-174Q-8-141-37-136ZM0-175Q46-205 56-193Z"/>
  </g>`)}
  <path fill="#163d3a" stroke="#91c782" d="M0 189Q166 207 480 191V280H0Z"/>
  ${repeat(24,i=>`<path fill="#a5cd78" opacity=".7" transform="translate(${(i*71+i*i*11)%479} ${201+(i*17+i*i*3)%79}) rotate(${i*73%180})" d="M-11 0Q4-7 11 0Q1 4-11 0"/>`)}`;
 const stars=`${repeat(72,i=>`<circle fill="#fff4dd" cx="${(i*113+i*i*7)%479}" cy="${(i*43+i*i*13)%151}" r="${i%4===0?1.6:.8}"/>`)}
  <path fill="#ffe4a6" d="M270 21A49 49 0 1 0 310 85A47 47 0 0 1 270 21"/>
  <path fill="#b6ceff" opacity=".8" d="M383 0L114 116 133 104ZM421 36L322 80 336 70ZM192 3L12 92 33 78Z"/>
  <path fill="#534880" d="M0 134L65 77 103 122 141 86 212 151 271 111 304 129 411 46 480 132V216H0Z"/>
  <path fill="#bad5fc" d="M369 79L411 46 456 102 406 63 407 75 397 66ZM113 111L141 86 176 118 143 101 139 109 134 101Z"/>
  <path fill="#171937" d="M0 74L105 143 187 159 230 175 383 128 480 99V280H0Z"/>
  <path fill="#453d71" stroke="#a5c8f9" d="M0 208L78 194H417L480 210V248L420 273H59L0 252Z"/>
  <path fill="none" stroke="#a5c8f9" d="M0 226L151 211 237 248 270 213 397 234 480 221M151 211L171 194M237 248L213 273M397 234L408 273"/>`;
 const landscapes=['',sunset,grove,stars,...scenes.map(item=>item.svg)];
 function background(i){
  if(!i)return '<div class="a28-moon"></div>'+Arena28.landscape;
  const style=i>=4?' style="background:'+scenes[i-4].sky+'"':'';
  return '<svg class="a28-land vanityLand"'+style+' viewBox="0 0 480 280" preserveAspectRatio="none">'+landscapes[i]+'</svg>'
 }
 function thumb(k,i){
   if(!i)return '<span class="silkThumb basicThumb" aria-hidden="true">◇</span>';
   const art=k===3?SilkWomen.thumb(i):k===0?background(i):k===1?'<svg viewBox="20 85 260 300">'+costume(i,false)+'<path d="M105 158L150 180L195 158L216 328L150 364L84 328Z" fill="'+fabrics[i]+'" stroke="#f4d2a0" stroke-width="6"/><path d="M107 162L183 219M193 162L117 224M101 255H199" stroke="#f4d2a0" stroke-width="11" fill="none"/></svg>':'<svg viewBox="-100 -100 200 200">'+halos[i-1].svg+'</svg>';
   return '<span class="silkThumb" data-scene="'+(k===0?i:0)+'" aria-hidden="true">'+art+'</span>'
 }
 function preview(bg,skin,ring,dress,gender){
  const worn=Array(9).fill(-1);
  const avatar=Avatar24.draw(worn,s?.race||0,Gear.items,false,false,skin,ring,gender,dress).replaceAll('silk24','shopSilk');
  return `<div class="vanityStage" data-scene="${bg}" aria-hidden="true">${background(bg)}
   <svg class="vanityFloor" viewBox="0 0 480 280">${Arena28.terrace.replaceAll('jadeStone28','shopStone')}</svg>${avatar}</div>`
 }
 return {names,fabrics,costume,halo,thumb,background,preview}
})();


'use strict';
// Coordinates share one chart. The coast is cut once; borders reuse the same vertices.
const DomainArt=(()=>{
 const coast=[
 'M410 223Q420 187 468 187L514 170 550 179 565 211 587 237 604 274 629 303 601 331 596 370 571 398 545 405 504 384 453 363 406 338 436 305 428 270 402 249Z M323 119L346 99 404 95 438 128 406 169 353 166 321 151Z M398 72L416 39 445 54 443 78 415 87Z M284 110L296 82 319 91 310 119Z',
 'M0 175L43 174 52 148 97 139 132 89 144 120 186 153 237 185 269 235 242 279 251 355 290 423 263 458 171 442 124 429 103 371 81 332 0 293Z',
 'M0 293L81 332 103 371 124 429 171 442 145 463 119 465 92 505 0 512Z',
 'M0 512L92 505 119 465 145 463 171 442 228 452 259 507 258 544 210 585 248 680H0Z',
 'M228 452L263 458 290 423 343 425 405 432 419 465 392 514 421 555 529 566 562 581 598 650 568 680H248L210 585 258 544 259 507Z',
 'M540 96Q572 47 635 0H922L905 39 913 91 866 131 815 135 767 186 686 180 583 198 592 162Z',
 'M922 0H1240V289L1205 281 1139 327 1093 314 1044 296 997 291 986 224 918 207 866 131 913 91 905 39Z',
 'M583 198L686 180 767 186 815 135 866 131 918 207 986 224 997 291 1044 296 1029 353 950 372 846 363 790 375 728 407 681 343 633 296 580 240Z',
 'M728 407L790 375 846 363 911 369 955 448 966 490 930 558 960 624 927 637 837 618 738 625 655 539 591 514 609 485 715 448Z',
 'M911 369L950 372 1029 353 1044 296 1093 314 1139 327 1205 281 1240 289V680H1165L1115 647 1003 604 960 624 930 558 966 490 955 448Z'
 ];
 const spots=[[512,277],[153,257],[56,399],[90,577],[346,598],[715,82],[1083,127],[797,258],[805,504],[1125,483]];
 const boxes=[[255,15,410,413],[-4,74,310,392],[-6,272,198,266],[-6,415,285,285],[182,392,440,316],[518,-18,432,247],[840,-25,427,382],[566,111,496,316],[571,339,424,333],[892,250,373,445]];
 // Seats are drawn inland, even when the label needs to sit outside a narrow coast.
 const seats=[
  [[510,287],[477,208],[558,255],[465,319],[558,366],[518,346]],
  [[155,272],[135,141],[217,236],[233,375],[153,389],[75,245]],
  [[65,409],[45,342],[100,415],[119,457],[49,479],[17,394]],
  [[115,572],[157,487],[232,520],[201,633],[75,632],[43,551]],
  [[353,561],[339,456],[391,496],[496,612],[310,636],[272,527]],
  [[733,96],[735,28],[863,75],[767,149],[645,150],[594,100]],
  [[1074,143],[1093,50],[1186,112],[1146,244],[1041,249],[957,142]],
  [[803,269],[851,169],[930,257],[896,326],[752,352],[684,244]],
  [[811,498],[832,401],[930,473],[890,568],[768,576],[688,505]],
  [[1099,466],[1080,340],[1202,390],[1180,619],[1019,566],[997,413]]
 ];
 function pin(r,j){
   const [left,top,w,h]=boxes[r],[x,y]=seats[r][j];
   const scale='min('+(100/w)+'cqw,'+(100/h)+'cqh)';
   return '--pin-x:calc(50cqw + '+(x-left-w/2)+' * '+scale+');--pin-y:calc(50cqh + '+(y-top-h/2)+' * '+scale+')'
 }
 const hills=[[449,221,1],[532,350,.7],[161,170,.95],[215,359,.6],[58,329,.6],[175,594,.95],[345,474,.66],[452,620,.6],[652,119,.75],[824,66,1],[980,95,.8],[1137,236,1],[727,236,1],[899,310,.9],[752,554,.86],[889,449,.65],[1057,407,.72],[1169,553,1.2]];
 const lines=['M165 125Q202 213 193 236T163 330T201 463Q191 519 219 566','M914 42Q990 99 980 157T1025 246Q1103 252 1141 321','M731 210Q771 308 870 308T940 379Q879 413 895 492T819 631','M420 215Q498 192 476 291T576 393','M240 506Q280 511 341 588T562 608'];
 const color=r=>r===0?'#c298e5':r<5?'#edc052':'#df6755';
 const point=r=>spots[r];
 function sheet(r,uid,count){
   const zoom=r!==null,box=zoom?boxes[r]:[0,0,1240,680];
   const link=k=>'url(#'+uid+k+')';
   const land=zoom?coast[r]:coast.join(' ');
   const paths=coast.map((d,i)=>zoom&&i!==r?'':'<path '+(zoom?'':'data-region="'+i+'" ')+'d="'+d+'" fill="'+color(i)+'" stroke="#676460" stroke-width="5" stroke-linejoin="round"/>').join('');
   const mountains=hills.map(([x,y,k])=>'<g transform="translate('+x+' '+y+') scale('+k+')"><path fill="#53382f" d="M-68 24L-38-22L-22-9L0-58L32-16L45-30L80 24L28 11L2 18L-29 11Z"/><path fill="#fff0bf" d="M-68 24L-38-22L-47 6L-22-9L0-58L-12-6L-3-18L2 18L-29 11ZM22-2L45-30L40 7L52 2L80 24L28 11Z"/><path fill="none" stroke="#674134" stroke-width="2" d="M-65 29Q-24 17-8 23T66 28M-16 33Q3 29 32 33"/></g>').join('');
   const rivers=lines.map(d=>'<path d="'+d+'"/>').join('');
   return `<svg class="seaSilk" viewBox="${box.join(' ')}" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <defs>
     <pattern id="${uid}wave" width="60" height="23" patternUnits="userSpaceOnUse"><path d="M0 12Q15 0 30 12T60 12M0 17Q15 5 30 17T60 17" fill="none" stroke="#97d7cf" stroke-width="1.5" opacity=".16"/></pattern>
     <pattern id="${uid}grain" width="64" height="56" patternUnits="userSpaceOnUse"><g fill="none" stroke="#452812" opacity=".16" stroke-width="1.1"><path d="M1 12L18 1M25 50L44 38M14 41l11-9m25-1l11-9M37 18l8-6"/><circle cx="20" cy="15" r="1"/><circle cx="49" cy="43" r="2"/></g></pattern>
     <linearGradient id="${uid}vellum" x2=".25" y2="1"><stop stop-color="#fff6c6" stop-opacity=".26"/><stop offset=".45" stop-color="#ffd284" stop-opacity="0"/><stop offset="1" stop-color="#341510" stop-opacity=".34"/></linearGradient>
     <clipPath id="${uid}coast"><path d="${land}"/></clipPath>
    </defs>
    <rect x="-600" y="-300" width="2500" height="1400" fill="${link('wave')}"/>
    <path d="${land}" fill="none" stroke="#7fd9c2" stroke-width="25" stroke-linejoin="round" opacity=".28"/>
    <path d="${land}" fill="none" stroke="#cfdfb4" stroke-width="12" opacity=".85"/>
    ${paths}
    <g clip-path="${link('coast')}">
      <rect width="1240" height="680" fill="${link('vellum')}"/><rect width="1240" height="680" fill="${link('grain')}"/>
      <g fill="none" stroke="#743b22" stroke-width="1.8" stroke-dasharray="5 5" opacity=".45"><path d="M63 394Q47 503 95 586Q218 674 357 556M152 258L70 373M798 268Q836 125 731 94L1083 143L1101 472L815 504L811 268"/></g>
      <g fill="none" stroke="#fbebbb" stroke-width="9" opacity=".65">${rivers}</g><g fill="none" stroke="#337a79" stroke-width="4">${rivers}</g>
      <g opacity=".52">${mountains}</g>
      ${zoom?DomainScenery.draw(r,uid,box,seats[r].slice(0,count),rivers):''}
    </g>
    ${zoom?'':`<g stroke="#e9d5a2" fill="none" transform="translate(348 300)"><circle r="36"/><circle r="31" stroke-dasharray="2 3" stroke-width="3"/><path d="M0-49L8-7L43 0L8 7L0 49L-8 7L-43 0L-8-7Z"/><path fill="#ffe2a3" d="M0-49V0L-8-7ZM0 49V0L8 7Z"/></g>
    <g transform="translate(518 479)" stroke="#edd5a1" stroke-width="3" fill="none"><path fill="#edcc84" d="M-38-7H30L18 3H-23Z"/><path d="M-3-7V-60M-10-53L-30-15H-9ZM3-53Q33-37 22-15H3ZM-53 10Q-30 6-8 10T53 10"/></g>
    <path d="M363 138Q454 99 505 274" fill="none" stroke="#ffeac3" stroke-width="3" stroke-dasharray="6 10"/>`}
   </svg>`
 }
 return {sheet,point,pin}
})();

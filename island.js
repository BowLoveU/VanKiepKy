'use strict';
// The landscape is drawn from the same crop, buildings and settlement state as the controls.
const Island=(()=>{
 // Detached tabs have no SVG. Pause all running island animations while the page is hidden.
 function syncVisibility(){document.documentElement.toggleAttribute('data-island-asleep',document.hidden)}
 document.addEventListener('visibilitychange',syncVisibility);
 syncVisibility();
 function pine(x,y,k){
   return `<g transform="translate(${x} ${y}) scale(${k})"><path stroke="#6b5134" stroke-width="5" d="M0 0L3-24-4-47"/>
    <path fill="#164a42" d="M-25-11Q-14-19-13-26L-20-25Q-8-37-8-43L-14-42-2-67 13-44 8-45 20-29 14-30Q15-22 27-14L6-15 2-10Z"/>
    <path fill="#5fa66b" d="M-25-11Q-14-19-13-26L-20-25Q-8-37-8-43L-14-42-2-67 2-50-6-42 1-44-6-32 1-32-7-25-3-24Z"/></g>`
 }
 function hall(x,y,k,roofs=1){
   const roof=`<path d="M-53-27Q-25-26-9-48H9Q26-26 53-27L41-18H-41Z" fill="#163c44" stroke="#e2bb6e" stroke-width="1.6"/>
   <path d="M-35-24Q-18-29-5-44M-22-24L-3-44M22-24L3-44M35-24Q18-29 5-44" fill="none" stroke="#4a8882" stroke-width="2"/>
   <path d="M-32-18H32V0H-32Z" fill="#ae5530"/><path d="M-27-16H27V-2H-27Z" fill="#ffda83"/>
   <path d="M-21-17V-1M-14-17V-1M14-17V-1M21-17V-1M-30-9H30" stroke="#864331" stroke-width="2"/>
   <path d="M-8 0V-16H8V0Z" fill="#522f26"/>`;
   return `<g transform="translate(${x} ${y}) scale(${k})"><path fill="#e2c891" d="M-39 0H39L44 6H-44Z"/>
    ${Array.from({length:roofs},(_,i)=>`<g transform="translate(0 ${-i*34}) scale(${1-i*.12})">${roof}</g>`).join('')}
    <path stroke="#d4a551" stroke-width="3" d="M0 ${-46-29*(roofs-1)}v-12"/></g>`
 }
 function field(h){
   const plants=[
    '<path d="M0 0Q-4-17-12-18L-2-11-6-32 3-9Q6-22 11-20L3 0Z" fill="#e6c450"/><path d="M-5-26q8-9 13 0" fill="none" stroke="#ffe499" stroke-width="4"/>',
    '<path d="M0 0Q-21-9-12-18L-3-7Q-8-29 0-24L3-8Q15-23 17-14L6-1Z" fill="#81db88"/><path d="M0-4V-26" stroke="#ddd779" stroke-width="2"/><g fill="#dc99ee" stroke="#ffe4ed"><circle cy="-26" r="6"/><circle cx="-5" cy="-21" r="4"/><circle cx="5" cy="-21" r="4"/></g>',
    '<path d="M-4 0L-7-44M4 0L8-34" stroke="#a7d36e" stroke-width="4"/><path fill="#56bb89" d="M-7-39L-20-50Q-8-49-7-39L6-50Q5-40-7-39M6-27L18-35Q18-28 6-27L-3-36Q-5-28 6-27M-5-16L-17-28Q-16-17-5-16Z"/>'
   ];
   const size=.75+h.ticks[0]*.16;
   const rows=Array.from({length:3},(_,i)=>`<g transform="translate(${146+i*28} ${165+i*15})"><path d="M-16 3L95-21" stroke="#906439" stroke-width="12" stroke-linecap="round"/>
     ${Array.from({length:5},(_,j)=>`<g transform="translate(${j*23} ${-5*j}) scale(${size})">${plants[h.crop]}</g>`).join('')}</g>`).join('');
   return `<g class="islandField" data-crop="${h.crop}" data-growth="${h.ticks[0]}">${rows}</g>`
 }
 function herd(id){
   const flock=[
    '<path fill="#f1ddb3" d="M-14-14H11L13-23 23-18 15-12 10-7 9 0H6L4-7H-7L-9 0H-12Z"/><path d="M17-21L12-30M14-20L8-25" stroke="#553a32" stroke-width="2"/>',
    '<path d="M-7-8L-6 2M1-9L2 2" stroke="#623a2c" stroke-width="2"/><path fill="#f1efe5" d="M-20-17Q3-6 6-26Q12-34 15-25L9-23Q5 4-20-17"/><path d="M13-25l12 3-12-1" fill="#ee9854"/>',
    '<path d="M-18-7q7-12 14-3t15-6" fill="none" stroke="#fff3ca" stroke-width="9" stroke-linecap="round"/><circle cx="13" cy="-17" r="2" fill="#483532"/>'
   ];
   return `<g transform="translate(385 174) scale(1.22)">${flock[id]}<g transform="translate(40 -5) scale(.72)">${flock[id]}</g></g>`
 }
 function panel(h,crop,beast,projects){
   const built=(i,art)=>Haven.built(h,i)?`<g data-project="${i}">${art}</g>`:'';
   const houses=(h.world?.homes||[]).map((_,i)=>hall(245+36*i,143+i*5,.46)).join('');
   const status=[crop[0],beast[0],...projects].join(' · ');
   return `<figure class="islandView" data-quarters="${h.clock.elapsed}" style="--tide:-${h.clock.elapsed%8/4}s">
    <svg role="img" aria-label="Đảo nổi · ${status}" viewBox="50 16 500 300" xmlns="http://www.w3.org/2000/svg">
     <defs>
      <linearGradient id="isleCliff" x2="0" y2="1"><stop stop-color="#6a8062"/><stop offset=".33" stop-color="#355556"/><stop offset="1" stop-color="#122d38"/></linearGradient>
      <linearGradient id="isleGrass" x2="0" y2="1"><stop stop-color="#4a8774"/><stop offset=".58" stop-color="#91ad69"/><stop offset="1" stop-color="#46785c"/></linearGradient>
      <linearGradient id="isleFalls" x2="0" y2="1"><stop stop-color="#caf5ea"/><stop offset="1" stop-color="#83e2e7" stop-opacity="0"/></linearGradient>
     </defs>
     <circle cx="447" cy="66" r="48" fill="#ffde9c" opacity=".11"/><circle cx="447" cy="66" r="37" fill="#ffe8b4"/>
     <path d="M5 153L78 75 95 107 162 49 229 145 401 148 502 51 525 87 543 72 595 149Z" fill="#689b98" opacity=".25"/>
     <path d="M9 221Q61 205 82 212T195 193M475 226Q559 197 595 205M58 81Q97 62 137 70M459 44Q506 30 553 39" fill="none" stroke="#b7e2d9" stroke-width="6" opacity=".28"/>
     <g class="islandRock">
      <path fill="url(#isleCliff)" d="M83 149L94 187 120 203 130 223 166 226 175 244 202 243 231 285 239 271 271 288 290 311 312 279 340 279 364 248 393 266 426 229 455 228 468 208 489 204 517 156Z"/>
      <path fill="#203e42" d="M124 188L167 224 139 210 144 220 130 217ZM186 192L239 265 228 277 213 244ZM284 206L292 302 325 241 311 257 340 211ZM367 212L391 259 415 218 385 232ZM438 189L446 222 472 195Z"/>
      <path fill="#739384" opacity=".55" d="M168 193L192 233 191 214 220 242 205 200ZM228 210L239 260 252 249 280 285 267 215ZM325 265L367 220 338 269ZM403 239L430 203 422 222Z"/>
      <path d="M83 149Q107 107 189 111L252 83 375 95 415 115Q484 107 517 156Q498 186 455 192L416 206 354 204 316 221 218 211 154 205Z" fill="url(#isleGrass)" stroke="#c5ce8e" stroke-width="3"/>
      <path d="M164 144Q222 114 319 129T465 151M318 129Q330 159 304 191L335 210" stroke="#e7c588" stroke-width="9" fill="none" opacity=".86"/>
      ${[0,1,2,3,4,5].map(i=>pine(120+25*i,143-i*6,.58+(i%3)*.23)).join('')}
      ${[0,1,2,3].map(i=>pine(409+23*i,127+6*i,.81-i*.12)).join('')}
      ${built(3,'<g fill="none" stroke="#ffdd93" stroke-width="2"><circle cx="379" cy="58" r="29"/><ellipse cx="379" cy="58" rx="12" ry="29" transform="rotate(35 379 58)"/><path d="M379 29v67M352 57h54"/></g>'+hall(379,114,.55))}
      ${hall(295,116,.92,2)}
      ${built(0,hall(214,130,.62))}${built(1,hall(458,149,.51))}${built(2,hall(145,144,.56,2))}
      ${built(4,'<path d="M102 152Q122 127 147 152L144 165 132 293 112 258 122 169Z" fill="url(#isleFalls)"/><path d="M109 153Q122 145 146 151M123 163l-4 62M137 166l-6 94" stroke="#e4ffff" fill="none" stroke-width="3" stroke-dasharray="17 6" class="islandWater"/>')}
      ${houses}${field(h)}
      ${built(5,'<path d="M352 157L380 141 443 152 461 174M356 174L411 189 461 174" fill="none" stroke="#70492e" stroke-width="5"/><path d="M354 179v-15M376 184v-15M410 196v-20M436 186v-15M460 178v-15" stroke="#f5d59a" stroke-width="4"/>')}
      ${herd(h.animal)}
      ${built(6,'<path d="M339 146h28l-4 10q15 21-10 24-25-3-10-24Z" fill="#87432a" stroke="#f3ba64" stroke-width="3"/><path d="M353 172q-9-5 1-17 9 15-1 17" fill="#ffdd77"/>')}
      ${built(7,'<path d="M301 159l17 24-17 19-16-19Z" fill="#47acaa" stroke="#ffe59a" stroke-width="3"/><path d="M301 160v40l-11-17Z" fill="#c6fbe3"/>')}
      ${Array.from({length:h.ward},(_,i)=>`<ellipse cx="300" cy="${157-i*8}" rx="${226+i*10}" ry="${62+i*9}" fill="none" stroke="#ffe799" stroke-width="2" stroke-dasharray="26 5 3 5" opacity=".87"/>`).join('')}
      ${h.hurt?'<path d="M224 201l19-16-3-12 19-15M242 183l17 2M363 199l-7-12 27-7" stroke="#7a332e" stroke-width="5" fill="none"/>':''}
     </g>
     <path d="M17 257Q62 236 99 243T203 236M333 298Q400 274 452 282T569 269" stroke="#daede0" opacity=".35" stroke-width="5" stroke-linecap="round" fill="none"/>
    </svg>
    <figcaption><span><b>${crop[0]}</b> · ${h.ticks[0]}/${crop[1]} năm trong giới</span><b>${beast[0]}</b></figcaption>
   </figure>`
 }
 return {panel}
})();

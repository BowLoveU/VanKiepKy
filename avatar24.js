'use strict';
// The avatar is drawn from equipped item IDs only. No separate appearance save.
const Avatar24=(()=>{
 const gold='#f1cd80',ink='#161826';
 const colors=['#8ee2bb','#99ccff','#eb9bff','#ffb552','#ffe890'];
 const palette={22:'#91c5bc',23:'#af8458',24:'#47b6ae',25:'#ff6544',26:'#658bdd',27:'#efbb5c',53:'#639eca',54:'#fff2a2',55:'#ef4932',56:'#62cbff',57:'#92db58',58:'#ff6530',59:'#6ddaff',60:'#68dd85',61:'#ff592e',62:'#ffc455',83:'#deb977',84:'#b7acff',85:'#ff7043',86:'#80db92',87:'#68ccff'};
 function engraving(i){return Gear.gem?.(null,i)?.match(/<path[^>]+>/)?.[0]||'<path d="M22 2L34 22 22 42 10 22Z"/>'}
 // Centered artwork shared by the portrait and independent arena actors.
 function charm(i,x=0,y=0){
   const c=palette[i]||gold;
   const disc='<circle r="19" fill="'+c+'" stroke="'+gold+'"/>';
   const loop='<path d="M-4 -17C-15 -33 15 -33 4 -17" fill="none"/>';
   const bottle='<path d="M-7 -22H7Q3 -10 11 -6C32 23 -32 23 -11 -6Q-3 -10 -7 -22Z"/>';
   const details={
    22:'<path d="M0 10V31" stroke-width="6"/><circle cy="-5" r="18"/><path d="M-12 -3L1 -14M-3 4L11 -8"/>',
    23:'<path d="M-12 9L-16 22M12 9L16 22M-20 -6Q-21 28 0 14Q21 28 20 -6L11 -11H-11ZM-15 -11Q0 -26 15 -11Z"/><path d="M0 -19Q-15 -28 4 -33" fill="none" stroke="#ddd"/>',
    24:'<path d="M-17 27L-11 -29M-12 -21Q-3 -28 18 -17L23 9Q3 0 -15 9Z"/><path d="M-9 1q6-7 11 0t12 0" fill="none"/>',
    25:loop+'<rect x="-16" y="-18" width="32" height="34" rx="10"/><path d="M0 16V29M-10 -18H10M-10 16H10" stroke-width="4"/><ellipse rx="8" ry="13" fill="#ffb448"/>',
    26:disc+'<path d="M0 -18V18M-18 0H18M-12 -12L12 12M-12 12L12 -12"/><circle r="9" fill="none"/>',
    27:'<circle cy="-11" r="10"/><ellipse cy="9" rx="16" ry="14"/><path d="M-9 -2H9L18 17" stroke="#b23a2c" stroke-width="4"/>',
    53:'<path d="M-14 22V-2L0 -29 14 -2V22Z" fill="#255174"/><path d="M0 -29L-13 -12H13ZM0 -14L-18 2H18ZM0 0L-22 17H22Z"/>',
    54:'<path d="M0 14Q-22 8 -23 -10L-6 -4 0 -21 7 -4 23 -10Q22 8 0 14Z"/><path d="M-25 5Q0 8 0 17Q0 8 25 5Q0 30 -25 5Z" fill="#f9ae46"/>',
    55:'<rect x="-13" y="-23" width="26" height="44" rx="4"/><path d="M0 12Q-10 8 1 -15L1 -3 8 -7Q10 9 0 12" fill="#ffc05c"/>',
    56:bottle+'<path d="M-13 4Q0 -3 12 5M-6 -18H6" fill="none" stroke="#dbffff"/>',
    57:'<g transform="rotate(31)" stroke="#385d32"><rect x="-5" y="-32" width="10" height="64" rx="3" fill="#85cb4e"/><path d="M-6 -25H6M-6 24H6" stroke="#f2d97a" stroke-width="4"/><path d="M0 -16V19" stroke="#182e19" stroke-width="3.6" stroke-dasharray="1 6"/><path d="M-5 -20Q-18 -27 -20 -10L-5 -20M-5 -20Q-15 -9 -9 -3ZM5 15Q12 0 21 2Z"/><path d="M6 -25Q20 -20 17 -8L22 4 13 1 17 -8" fill="#b8ed87"/></g>',
    58:'<circle r="18" fill="none" stroke="#ff6327" stroke-width="7"/>'+[0,60,120].map(a=>'<path transform="rotate('+a+')" d="M0 -18V18M-7 -16L-1 -28 2 -18M7 16L1 28 -2 18"/>').join(''),
    59:'<path d="M-14 9L-17 20M14 9L17 20M-22 -8H22L15 12H-15Z"/><path d="M-14 -10L-9 -22 -4 -14 3 -28 6 -13 15 -20 13 -10Z" stroke="#b9f5ff"/>',
    60:'<path d="M-11 29L6 -16" stroke="#ac8748" stroke-width="7"/><circle cx="6" cy="-16" r="11"/><path d="M5 -18L-13 -25 -6 -12 7 -14 22 -23 16 -9 8 -9Z"/>',
    61:disc+'<ellipse rx="27" ry="9" transform="rotate(-24)" fill="none" stroke-width="3"/><circle cx="-6" cy="-7" r="5" fill="#fff5a4"/>',
    62:'<path d="M-12 29L7 -14" stroke-width="6"/><path d="M1 -4Q-17 -19 9 -21L3 -29 20 -22 23 -14 9 -14 14 -6 -3 4Z" fill="#b77725"/><path d="M-3 4L4 24" stroke="#f64" stroke-width="4"/>'
   };
   const art=i>=83?'<g transform="translate(-22 -22)" fill="none" stroke="'+c+'">'+engraving(i)+'</g>':details[i]||disc;
   return `<g transform="translate(${x} ${y})" stroke="${gold}" fill="${c}" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"><circle r="24" opacity=".14"/>${art}</g>`
 }
 function draw(w,r,items,sitting=false,petOnly=false){
  const [weapon,robe,left,right,relic,pet,halo,bao,khi]=w;
  const color=i=>colors[items[i]?.[2]]||gold;
  const layer=(j,shape)=>!items[w[j]]?'':'<g data-worn="'+j+'" data-item="'+w[j]+'"><title>'+items[w[j]][0]+'</title>'+shape+'</g>';
  const fabric=({6:'#ab7752',7:'#a1d9e7',8:'#dd889b',9:'#745743',10:'#b28de2',11:'#d38733',44:'#be4d47',45:'#738598',46:'#2ca9ac',47:'#354996',74:'#a19a58',75:'#799251',76:'#bccbdf',77:'#387275',78:'#695092',79:'#bc5243'})[robe]||'#ebe1c7';
  const trim=[9,11,45,47,75,77].includes(robe);
  const hair=['#222337','#503d62','#713a32','#e3e9f0'][r];
  const skin=['#f9d1ac','#e2c9eb','#f5c095','#ffe1c0'][r];
  const sigil=['#78ebc3','#ca82fa','#ff7752','#7dd9ff','#ffe78b'][Gear.aura()]||gold;
  const glow=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="28" fill="'+c+'" opacity=".12" stroke="none"/>';
  function hand(i){
   if(i>=68&&i<=73)return '<g transform="translate(65 219) rotate(22) scale(2.1 3) translate(-15 -29)" fill="none" stroke="'+['#bfe9dd','#eabb78','#d6acff','#d5bcf7','#95e496','#8de4ff'][i-68]+'">'+engraving(i)+'</g>';
   if(i===5)return '<g transform="translate(65 193)"><path d="M0 32V-30" stroke="'+gold+'" stroke-width="6"/><path d="M0 -28Q42 -90 -34 -102Q4 -116 23 -84Q43 -49 0 -28Z" fill="#c695ef"/></g>';
   const c=({0:'#8eebc6',40:'#91eb89',41:'#b069de',38:'#ff7046',39:'#81d8ff',42:'#bd83ed',43:'#fff19b'})[i]||color(i);
   const blade='<path d="M-4 -24L-4 -124 0 -143 5 -123 4 -24Z" fill="'+c+'"/><path d="M0 -24V-137L5 -123 4 -24" fill="#efffff" stroke="none"/>';
   const head=i===1?'<path d="M0 -5L-37 -65Q0 -100 37 -65Z" fill="#fff0d0"/><path d="M0 -5L-20 -75M0 -5V-80M0 -5L20 -75" stroke="#c08c46"/>':
    i===3?'<rect x="-15" y="-105" width="30" height="148" rx="10" fill="#9a4f33"/><path d="M-6 -95V33M0 -95V33M6 -95V33" stroke="'+gold+'"/>':
    i===4?'<rect x="-16" y="-52" width="32" height="29" rx="4" fill="'+gold+'"/><path d="M-4 -58L8 -70 2 -56H10L-5 -38 0 -52Z" fill="#fff4b5"/>':
    i===39?'<path d="M0 -27V-121" stroke="#94754d" stroke-width="6"/><path d="M0 -163L-10 -115 0 -121 10 -115Z" fill="'+c+'"/><path d="M-2 -118L-15 -83 1 -98 7 -77 5 -117" fill="#cf5032"/>':
    i===41?'<path d="M0 0V-77" stroke="#bd8a43" stroke-width="8"/><rect x="-24" y="-88" width="48" height="30" fill="'+c+'" rx="4"/><path d="M4 -84L-8 -70H4L-5 -58" stroke="#fff" fill="none"/>':
    i===5||i===42?'<path d="M-6 -20Q-26 -108 14 -142Q-2 -111 9 -20Z" fill="'+c+'"/><path d="M0 -20Q-14 -99 12 -139" stroke="#fff" fill="none"/>':
    i===40?'<g transform="scale(.92 .62)">'+blade+'<g transform="rotate(-19)">'+blade+'</g>'+'</g>':blade;
   return '<g transform="translate(65 219) rotate(-12)"><path d="M0 25V-22" stroke="#a26b40" stroke-width="8"/>'+head+'<path d="M-14 -25Q0 -19 14 -25M-3 22H3" stroke="'+gold+'" stroke-width="5" fill="none"/></g>'
  }
  function ornament(i,j){
   const x=j===2?125:174,c=({17:'#c189ef',20:'#f09a38',21:'#5bbcef',12:'#f35d53',15:'#ef7062',14:'#75ebb1',50:'#d39aff',48:gold})[i]||color(i);
   if(i===49)return '<path transform="translate('+x+' 44)" d="M-20 -8L-9 0 0 -16 9 0 20 -8 16 6H-16Z" fill="#647690" stroke="#c3dcf6"/>';
   if(i===50||i===66)return '<g transform="translate('+(j===2?126:174)+' 46)"><path d="M-13 2L18 -5" stroke="'+gold+'" stroke-width="4"/><path d="M0 0Q-24 -24 -15 -2Q-20 14 0 2Q17 12 14 -4Q19 -24 0 0" fill="'+c+'"/></g>';
   const shape=[13,18,19,48,65].includes(i)?'<circle r="8" stroke="'+c+'" fill="none" stroke-width="5"/>':i===16?'<path d="M-10 4Q-8 -16 0 -11Q8 -16 10 4Z" fill="'+gold+'"/>':i===12||i===15?'<path d="M0 0Q-22 -14 -8 2L0 10 8 2Q22 -14 0 0L0 -9Z" stroke="'+c+'" fill="none" stroke-width="4"/>':'<path d="M0 -12L9 0 0 12 -9 0Z" fill="'+c+'"/>';
   return '<g transform="translate('+(sitting?(j===2?78:222):x)+' '+(sitting?186:239)+')"><path d="M0 -30V22" stroke="'+gold+'" stroke-width="2"/><path d="M0 8L-5 38 0 35 5 38Z" fill="'+c+'"/>'+shape+'</g>'
  }
  function companion(i){
    const c=({28:'#faf2e6',29:'#f15e37',30:'#fff9ec',31:'#afbada',32:'#43c6b4',33:'#678579',51:'#ff8237',52:'#f4b44f'})[i];
    const horns='<path d="M-11 -19L-19 -39V-29L-29 -37M4 -19L15 -40V-30L24 -36" fill="none" stroke="'+gold+'" stroke-width="4"/>';
    let animal;
    if(i===28){
      animal='<path d="M17 3L32 -10Q34 0 23 6L23 16L29 29H21L12 16L-9 17L-14 29H-21L-18 13L-22 -13L-12 -13L-7 0Q6 -5 17 3Z"/>'+
       '<path d="M-22 -22L-37 -28Q-35 -16 -24 -15M-14 -22L-1 -29Q0 -21 -10 -15"/>'+
       '<g transform="translate(-16 -3) scale(.72)">'+horns+'</g>'+
       '<path d="M-11 -23Q-31 -30 -30 -12L-36 -6Q-29 2 -17 -5Q-6 -11 -11 -23Z"/>'+
       '<circle cx="-25" cy="-15" r="2.4" fill="'+ink+'"/><path d="M-35 -7L-32 -6" stroke-width="4"/>'+
       '<path d="M-5 6L1 5M7 9L13 8M11 3L16 4" stroke="'+gold+'" stroke-width="3"/>';
    }else if(i===30||i===51){
      animal=(i===51?'<path d="M5 2Q11 23 41 28Q10 32 -3 13Q-6 32 19 41Q-23 41 -12 3Z" fill="#e93c20"/>':'<path d="M0 4L6 33 14 36M6 2L15 30 25 32" stroke="'+gold+'" fill="none"/>')+
       '<path d="M-5 4Q-34 0 -44 -35L-29 -25 -33 -37Q-7 -24 1 -9Q20 -38 41 -40L33 -26 43 -32Q27 9 9 4L23 17Q-15 13 -20 -13Q-29 -27 -16 -29Q-9 -29 -11 -15Z"/><path d="M-24 -25L-42 -20 -23 -19Z" fill="'+gold+'"/><circle cx="-19" cy="-26" r="2" fill="'+ink+'"/>';
    }else if(i===33){
      animal='<path d="M-27 13L-34 27 -17 20M15 17L26 27 25 11M24 10L39 6 28 15"/><circle cx="-28" cy="2" r="11"/><circle cx="-32" r="2" fill="'+ink+'"/><path d="M-24 12Q1 -39 30 12Q8 28 -24 12Z" fill="#344c50" stroke="'+gold+'"/><path d="M-22 11H28L7 -10 -6 11M-15 0L17 1" fill="none" stroke="'+gold+'"/>';
    }else{
      const tail=i===32?'<path d="M-1 -6C59 -30 -2 48 37 5Q29 53 1 23Q-7 16 13 3L-5 9Z"/><path d="M-12 -16L-28 -23 -21 -8 -37 -3 -17 1 4 12 17 -17Z"/>'+horns:
       (i===29?'<path d="M11 23Q4 -5 22 -36L26 -12 41 -24Q40 13 11 23Z"/>':'')+
       '<path d="M5 12Q34 13 32 -22Q47 28 6 28M-14 26Q-24 -6 0 -7Q23 -2 18 26Z"/>'+
       (i===52?'<circle cx="-17" cy="-21" r="7"/><circle cx="9" cy="-21" r="7"/>':'<path d="M-17 -8L-23 -33 -3 -19 16 -34 14 -9Z"/>');
      animal=tail+'<ellipse cx="-4" cy="-9" rx="16" ry="14"/><path d="M-13 -9L-9 -8M1 -8L5 -9" stroke="'+ink+'" stroke-width="3"/><path d="M-9 -4H-3L-6 -1Z" fill="'+ink+'"/>'+
       (i===52?'<path d="M-12 -22L-10 -14 -6 -23 -3 -13 2 -22 3 -14 8 -19M-17 -4L-11 -1M10 -5L4 -2M16 9L6 12M18 17L8 19" fill="'+ink+'" stroke-width="3"/>':'');
    }
    return '<g transform="translate('+(sitting?'281 250':'236 341')+')" fill="'+c+'">'+glow(0,0,c)+animal+'</g>'
  }
  if(petOnly)return '<g transform="scale(-.53 .53) translate(-236 -341)" stroke="'+ink+'" stroke-width="2" stroke-linejoin="round">'+layer(5,companion(pet))+'</g>';
  return `<svg class="avatar24" data-pose="${sitting?'sitting':'standing'}" viewBox="${sitting?'-30 0 360 310':'0 0 300 440'}" role="img" aria-label="Tu sĩ 2D · ${w.filter(i=>i>=0).map(i=>items[i][0]).join(' · ')}" stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
  <defs><linearGradient id="silk24" x2=".92" y2=".28"><stop stop-color="${fabric}"/><stop offset=".45" stop-color="${fabric}"/><stop offset="1" stop-color="#171e31"/></linearGradient></defs>
  ${sitting?'':`<ellipse cx="150" cy="407" rx="125" ry="19" fill="#10111a" stroke="#957342"/>
  <ellipse cx="150" cy="407" rx="109" ry="14" fill="none" stroke="#b99a57" opacity=".35"/>
  `}${layer(6,`<g fill="none" stroke="${sigil}"><circle cx="150" cy="158" r="116" stroke-width="14" opacity=".18"/><circle cx="150" cy="158" r="116" stroke-width="3"/><circle cx="150" cy="158" r="106" stroke-dasharray="2 9" stroke-width="5"/>${Array.from({length:8},(_,k)=>'<path transform="rotate('+k*45+' 150 158)" d="M150 24L158 42 150 60 142 42Z" fill="'+sigil+'"/>').join('')}</g>`)}
  <path d="M111 77Q114 30 150 37Q192 33 188 112Q194 171 251 210Q212 198 194 178Q208 235 251 255Q202 253 166 227L96 271Q122 205 109 170Q78 218 62 212Q110 156 111 77Z" fill="${hair}"/>
  ${sitting?'':`<path d="M108 351L105 392Q81 393 79 407H125L144 359M157 351L173 409H222Q218 396 194 389L190 347" fill="#292333"/>
  <path d="M113 173Q102 266 58 361L132 393 153 370 184 397 253 370Q202 310 190 176Z" fill="#293645"/>
  `}<path d="M107 130L146 108 195 130 179 209 121 210Z" fill="#f8ebd3"/>
  <g ${robe>=0?'data-worn="1" data-item="'+robe+'"':''} fill="url(#silk24)">
    ${sitting?'':`<path d="M105 129L130 116 155 160 176 116 203 135 183 211Q219 321 240 361L177 386 146 243 123 379 62 355Q101 278 115 207Z"/>
    <path d="M113 125Q91 127 82 166L50 216 69 283 104 235 121 158M187 123Q220 133 214 181L237 239 200 288 185 211 175 154"/>
    `}${sitting?`<path d="M105 129L130 116 155 160 176 116 203 135 183 211 193 255 103 255 115 207Z"/>
   <path d="M112 210C84 198 52 199 35 227Q19 258 75 275L166 290 221 277Q281 265 266 226Q247 197 193 211L151 241Z" fill="#242b3d"/>
   <path d="M94 207Q44 194 35 233C14 276 116 282 188 278L204 253Q140 234 94 207Z"/>
   <path d="M191 248Q216 235 233 241Q246 249 230 256L193 267Z" fill="#313849" stroke="${gold}"/>
   <path d="M202 207Q253 192 267 232C280 264 204 287 108 287L96 263Q149 241 202 207Z"/>
   <path d="M99 262Q73 242 55 250Q45 264 99 278Z" fill="#313849" stroke="${gold}"/>
   <path d="M42 244Q60 233 121 253M108 274Q171 277 254 235M139 278Q181 279 220 261" stroke="${robe<0?'#64798c':gold}" fill="none" stroke-width="3"/>
   <path d="M110 125Q83 125 76 164L61 210Q53 239 108 242L141 222 123 195 102 200 121 152M190 125Q217 125 224 164L239 210Q247 239 192 242L159 222 177 195 198 200 179 152"/>
   <path d="M87 227Q91 211 128 201M213 227Q209 211 172 201" fill="none" stroke="${gold}" stroke-width="4"/>`:''}
    <path d="M132 117L157 156 180 116 189 122 137 205H122L149 165 122 122Z" fill="${robe<0?'#506477':'#e4d5b2'}"/>
    ${sitting?'':`<path d="M115 220L75 351 115 367M178 216Q194 290 222 357L183 373M58 216L75 260 97 225M195 241L201 266 228 237" fill="none" stroke="${robe<0?'#607787':gold}" stroke-width="3"/>
    `}${trim?'<path d="M84 151L100 123 127 131 117 158ZM176 130L204 123 222 151 185 160ZM115 154L151 177 186 154 181 201H117Z" fill="#394053" stroke="'+gold+'"/><path d="M123 171L150 187 179 171M121 182L150 198 179 182" fill="none" stroke="'+gold+'"/>':''}
  </g>
  <path d="M116 200L184 196 188 214 112 218Z" fill="#243043" stroke="${gold}"/><path d="M150 196L161 206 150 217 139 206Z" fill="#78cbb4" stroke="${gold}"/>
  ${sitting?'':`<path d="M136 211Q135 294 113 338L133 331 152 216M155 216L169 303 184 317 170 211" fill="#793b37"/>
  `}<path d="M136 98L136 124 153 146 167 122 164 98Z" fill="${skin}"/>
  <ellipse cx="151" cy="32" rx="22" ry="21" fill="${hair}"/>
  <path d="M122 58Q106 42 139 39L144 29 152 42 164 28 170 41 190 44 171 55Z" fill="${gold}"/>
  <path d="M113 66Q135 31 180 59L180 85 176 106Q169 118 150 124Q119 110 118 93Z" fill="${skin}"/>
  <path d="M110 127C113 92 86 35 151 40Q198 40 184 118L165 60Q158 81 132 84L145 64Q130 84 118 86Z" fill="${hair}"/>
  <path d="M126 87L139 89M158 89L171 86${sitting?'M125 94Q132 99 140 94M158 94Q165 99 172 94':'M127 94L137 96M160 96L170 93'}" fill="none" stroke-width="3"/>
  <path d="M150 95L147 103H151M145 111H154" stroke="#a05f54" fill="none"/>
  ${r===1||r===2?'<path d="M114 67L96 34 126 51M180 48L205 31 185 70" fill="'+(r===1?'#a37bab':'#b56442')+'"/>':r===3?'<path d="M150 75L155 81 150 88 145 81Z" fill="#669cc1"/>':''}
  ${sitting?`<g transform="translate(-19 3) rotate(3 65 219)">${layer(0,hand(weapon))}</g>
  <path d="M121 200L138 216 125 237 107 220ZM179 200L162 216 175 237 193 220Z" fill="#273748" stroke="${gold}"/>
  <g fill="${skin}"><path d="M125 218Q134 210 149 204L155 207 145 215 167 214Q166 227 135 226Z"/><path d="M175 218Q166 210 152 204L147 207 155 215 134 218Q139 232 165 226Z"/></g>`:layer(0,hand(weapon))}
  ${sitting?'':`<path d="M54 212Q64 204 73 216L70 230 58 232Q51 222 54 212M211 228Q219 215 228 226L223 244 212 242Z" fill="${skin}"/>
  `}${layer(2,ornament(left,2))}${layer(3,ornament(right,3))}${layer(4,charm(relic,247,132))}
  ${layer(5,companion(pet))}${layer(7,charm(bao,sitting?1:30,sitting?96:300))}${layer(8,charm(khi,sitting?294:268,sitting?172:220))}
  </svg>`
 }
 return {draw,charm}
})();

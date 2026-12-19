'use strict';
// The avatar is drawn from equipped item IDs only. No separate appearance save.
const Avatar24=(()=>{
 const gold='#f1cd80',ink='#161826';
 const colors=['#8ee2bb','#99ccff','#eb9bff','#ffb552','#ffe890'];
 function draw(w,r,items,sitting=false,petOnly=false){
  const [weapon,robe,left,right,relic,pet,halo,bao,khi]=w;
  const color=i=>colors[items[i]?.[2]]||gold;
  const layer=(j,shape)=>w[j]<0?'':'<g data-worn="'+j+'" data-item="'+w[j]+'"><title>'+items[w[j]][0]+'</title>'+shape+'</g>';
  const fabric=({6:'#ab7752',7:'#a1d9e7',8:'#dd889b',9:'#398d7c',10:'#a8aedf',11:'#d38733',44:'#be4d47',45:'#738598',46:'#2ca9ac',47:'#7859b6'})[robe]||'#ebe1c7';
  const trim=[9,11,45,47].includes(robe);
  const hair=['#222337','#503d62','#713a32','#e3e9f0'][r];
  const skin=['#f9d1ac','#e2c9eb','#f5c095','#ffe1c0'][r];
  const sigil=['#78ebc3','#ca82fa','#ff7752','#7dd9ff','#ffe78b'][Gear.aura()]||gold;
  const glow=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="28" fill="'+c+'" opacity=".12" stroke="none"/>';
  function hand(i){
   const c=({0:'#8eebc6',38:'#ff7046',39:'#81d8ff',42:'#bd83ed',43:'#fff19b'})[i]||color(i);
   const blade='<path d="M-4 -24L-4 -124 0 -143 5 -123 4 -24Z" fill="'+c+'"/><path d="M0 -24V-137L5 -123 4 -24" fill="#efffff" stroke="none"/>';
   const head=i===1?'<path d="M0 -5L-37 -65Q0 -100 37 -65Z" fill="#fff0d0"/><path d="M0 -5L-20 -75M0 -5V-80M0 -5L20 -75" stroke="#c08c46"/>':
    i===3?'<rect x="-15" y="-105" width="30" height="148" rx="10" fill="#9a4f33"/><path d="M-6 -95V33M0 -95V33M6 -95V33" stroke="'+gold+'"/>':
    i===4?'<rect x="-16" y="-52" width="32" height="29" rx="4" fill="'+gold+'"/><path d="M-4 -58L8 -70 2 -56H10L-5 -38 0 -52Z" fill="#fff4b5"/>':
    i===39?'<path d="M0 -27V-121" stroke="#94754d" stroke-width="6"/><path d="M0 -163L-10 -115 0 -121 10 -115Z" fill="'+c+'"/><path d="M-2 -118L-15 -83 1 -98 7 -77 5 -117" fill="#cf5032"/>':
    i===41?'<path d="M0 0V-77" stroke="#bd8a43" stroke-width="8"/><rect x="-24" y="-88" width="48" height="30" fill="'+c+'" rx="4"/><path d="M4 -84L-8 -70H4L-5 -58" stroke="#fff" fill="none"/>':
    i===5||i===42?'<path d="M-6 -20Q-26 -108 14 -142Q-2 -111 9 -20Z" fill="'+c+'"/><path d="M0 -20Q-14 -99 12 -139" stroke="#fff" fill="none"/>':
    i===40?'<g transform="scale(.92 .62)">'+blade+blade.replace('<path','<path transform="rotate(-20)"')+'</g>':blade;
   return '<g transform="translate(65 219) rotate(-12)"><path d="M0 25V-22" stroke="#a26b40" stroke-width="8"/>'+head+'<path d="M-14 -25Q0 -19 14 -25M-3 22H3" stroke="'+gold+'" stroke-width="5" fill="none"/></g>'
  }
  function ornament(i,j){
   const x=j===2?125:174,c=({12:'#f35d53',15:'#ef7062',14:'#75ebb1',50:'#d39aff',48:gold})[i]||color(i);
   if(i===50||i===49)return '<g transform="translate('+(j===2?126:174)+' 46)"><path d="M-13 2L18 -5" stroke="'+gold+'" stroke-width="4"/><path d="M0 0Q-24 -24 -15 -2Q-20 14 0 2Q17 12 14 -4Q19 -24 0 0" fill="'+c+'"/></g>';
   const shape=[13,18,19,48].includes(i)?'<circle r="8" stroke="'+c+'" fill="none" stroke-width="5"/>':i===16?'<path d="M-10 4Q-8 -16 0 -11Q8 -16 10 4Z" fill="'+gold+'"/>':i===12||i===15?'<path d="M0 0Q-22 -14 -8 2L0 10 8 2Q22 -14 0 0L0 -9Z" stroke="'+c+'" fill="none" stroke-width="4"/>':'<path d="M0 -12L9 0 0 12 -9 0Z" fill="'+c+'"/>';
   return '<g transform="translate('+(sitting?(j===2?78:222):x)+' '+(sitting?186:239)+')"><path d="M0 -30V22" stroke="'+gold+'" stroke-width="2"/><path d="M0 8L-5 38 0 35 5 38Z" fill="'+c+'"/>'+shape+'</g>'
  }
  function companion(i){
    const c=({28:'#faf2d6',29:'#ee8353',30:'#f3e5cc',31:'#a4c4d9',32:'#70ddd0',33:'#7aba74',51:'#ff7b37',52:'#eab251'})[i];
    const bird=i===30||i===51;
    return '<g transform="translate('+(sitting?'281 250':'236 341')+')" fill="'+c+'">'+glow(0,0,c)+
     (bird?'<path d="M-2 2Q-35 3 -47 -39Q-16 -32 0 -11Q10 -33 35 -47Q34 -5 8 2L20 35 0 20 -9 35Z"/><path d="M-12 -12L-35 -8 -10 -4Z" fill="'+gold+'"/>':
     '<path d="M5 12Q34 13 32 -22Q47 28 6 28M-14 26Q-24 -6 0 -7Q23 -2 18 26Z"/>'+
     (i===28||i===32?'<path d="M-10 -20L-20 -42V-32L-27 -38M6 -20L18 -42V-32L27 -38" fill="none" stroke="'+gold+'" stroke-width="4"/>':i===33?'<ellipse cy="11" rx="24" ry="16" fill="#537040"/>':'<path d="M-17 -8L-23 -33 -3 -19 16 -34 14 -9Z"/>'))+
     '<ellipse cx="-4" cy="-9" rx="16" ry="14"/><path d="M-13 -9L-9 -8M1 -8L5 -9" stroke="'+ink+'" stroke-width="3"/><path d="M-9 -4H-3L-6 -1Z" fill="'+ink+'"/></g>'
  }
  if(petOnly)return '<g transform="scale(-.53 .53) translate(-236 -341)" stroke="'+ink+'" stroke-width="2" stroke-linejoin="round">'+layer(5,companion(pet))+'</g>';
  function charm(i,x,y){
    const c=color(i),shape=[24,55].includes(i)?'M-12 -23L13 -19 9 22 -13 16Z':[27,56,23,59].includes(i)?'M-5 -21H5Q3 -11 12 -6Q24 19 0 19Q-24 19 -12 -6Q-3 -11 -5 -21Z':[60,62,57].includes(i)?'M-3 -31L5 -31 4 34 -3 34Z':i===53?'M0 -24L-14 -8H-7L-19 5H-10L-22 17H22L10 5H19L7 -8H14Z':i===54?'M0 15Q-24 10 -23 -7L-9 -2 0 -21 9 -2 23 -7Q24 10 0 15Z':'M-16 0A16 16 0 1 0 16 0A16 16 0 1 0 -16 0';
    return '<g transform="translate('+x+' '+y+')">'+glow(0,0,c)+'<path d="'+shape+'" fill="'+c+'" stroke="'+gold+'"/><path d="M0 -10L6 0 0 10 -6 0Z" fill="#523752" stroke="'+gold+'"/></g>'
  }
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
  ${layer(5,companion(pet))}${layer(7,charm(bao,25,sitting?186:294))}${layer(8,charm(khi,260,sitting?182:213))}
  </svg>`
 }
 return {draw}
})();

'use strict';

function journeyArt(method){
 function avatar(){
  // The equipment screen can still be mounted underneath the travel scene.
  let svg=Avatar24.draw(s.pack.worn,s.race||0,Gear.items)
   .replaceAll('silk24','ja-silk')
   .replace('<svg ','<svg x="166" y="10" width="108" height="158.4" ');
  if(method==='walk'){
   // Avatar24 draws both boots in a single path. Move each subpath independently.
   svg=svg.replace(/<path d="(M108 351[^M"]+)(M157 351[^"]+)" fill="#292333"\/>/,
    '<g fill="#322e43" stroke="#a49072"><path class="ja-left" d="$1"/><path class="ja-right" d="$2"/></g>');
  }
  return svg;
 }
 function wake(x,y){
  return `<g transform="translate(${x} ${y})" fill="none" stroke-linecap="round">
   <path class="ja-wind" d="M0 0Q-29 6 -116 3M-23 -23Q-55 -18 -87 -21" stroke="#93dce8"/>
   <path class="ja-wind ja-late" d="M-10 -10Q-66 -5 -145 -9M-28 11H-78" stroke="#ffe0a3"/>
   <path class="ja-wind" d="M-30 -38Q-81 -34 -136 -38M-70 15H-99" stroke="#86b4ca" stroke-width=".6"/>
  </g>`;
 }
 function walk(){
  if(method==='air')return `<g class="ja-ship ja-air">
   <g class="ja-float">
    ${wake(195,124)}
    <path d="M98 161Q182 158 272 151L304 151L274 157Z" fill="#c3f4fc"/>
    <path d="M144 155L150 164M119 160L144 159" stroke="#e9bd76" stroke-width="3"/>
    ${avatar()}
   </g></g>`;
  return `<path d="M28 159Q220 156 412 159Q220 161 28 159" fill="#dfbd78" opacity=".28"/>
   <g class="ja-walker">
    <ellipse cx="220" cy="158" rx="42" ry="4" fill="#dfbd78" opacity=".22"/>
    ${wake(204,143)}
    <g class="ja-stride">${avatar()}</g>
   </g>`;
 }
 function sail(x,scale){
  return `<g transform="translate(${x} 127) scale(${scale})">
   <path d="M0 2V-109" stroke="#e6b570" stroke-width="3"/>
   <path d="M0 -108Q-13 -110 -31 -104L-19 -104L-24 -100L0 -102Z" fill="#d56241"/>
   <path d="M-7 -96Q6 -102 23 -93Q56 -64 46 -22L-8 -12Q2 -50 -7 -96Z" fill="url(#ja-sail)" stroke="#ffc880"/>
   <path d="M-5 -85Q13 -91 32 -81M-3 -71Q18 -77 40 -68M-2 -57Q22 -62 46 -53M-3 -42Q18 -47 48 -39M-5 -27L47 -30" stroke="#89472c" stroke-width="1.6" fill="none"/>
   <path d="M0 -97V-14" stroke="#884c36" stroke-width="2"/>
  </g>`;
 }
 function boat(){
  return `<defs>
   <linearGradient id="ja-sail" x2=".96" y2=".28">
    <stop stop-color="#ac4931"/><stop offset=".32" stop-color="#f48c47"/><stop offset=".75" stop-color="#ffcf78"/><stop offset="1" stop-color="#d07138"/>
   </linearGradient>
   <linearGradient id="ja-wood" x2="0" y2="1">
    <stop stop-color="#bb7043"/><stop offset="1" stop-color="#47232b"/>
   </linearGradient>
  </defs>
  <g class="ja-ship">
   <g class="ja-float" stroke-linejoin="round">
    ${wake(166,143)}
    <path d="M125 118L157 53L209 21L271 61L326 108M157 53L183 132M209 21L245 132M271 61L294 127" fill="none" stroke="#caab7b" opacity=".72"/>
    ${sail(157,.7)}${sail(209,1)}${sail(271,.63)}
    <path d="M127 113H172V128H131Z" fill="#78402c" stroke="#e8b471"/>
    <path d="M133 114V125M142 114V125M151 114V125M160 114V125M169 114V125" stroke="#efba6b" stroke-width="3"/>
    <path d="M112 115Q141 105 149 104Q160 110 183 114L167 118H126Z" fill="#28595d" stroke="#efbf72"/>
    <path d="M110 117Q238 144 334 105Q302 153 261 157H159Q130 150 110 117Z" fill="url(#ja-wood)" stroke="#e0a454" stroke-width="2"/>
    <path d="M122 129Q227 152 318 123M133 140Q222 160 303 136M152 151H280" fill="none" stroke="#d59050"/>
    <path d="M113 118Q238 146 331 108" stroke="#ffe3a4" stroke-width="3" fill="none"/>
    <path d="M211 141Q180 141 140 128L164 149L153 148Q176 173 211 141ZM284 135L248 146L254 153Z" fill="#45828a" stroke="#ffda92" stroke-width="1.5"/>
    <path d="M160 139L203 143L171 151" fill="none" stroke="#b1edf0"/>
    <path d="M205 138L212 143L205 148L198 143Z" fill="#e2ffff" stroke="#c99046"/>
   </g>
  </g>`;
 }
 function gate(){
  return `<defs>
   <linearGradient id="ja-light">
    <stop stop-color="#a8efff" stop-opacity=".08"/><stop offset=".09" stop-color="#9adeff"/>
    <stop offset=".15" stop-color="#78ccff" stop-opacity=".4"/><stop offset=".5" stop-color="#edffff" stop-opacity=".75"/>
    <stop offset=".85" stop-color="#78ccff" stop-opacity=".4"/><stop offset=".91" stop-color="#9adeff"/>
    <stop offset="1" stop-color="#a8efff" stop-opacity=".08"/>
   </linearGradient>
  </defs>
  <g transform="translate(220 156) scale(1 .29)" fill="none" stroke="#adf1ff">
   <g class="ja-seal">
    <circle r="101" fill="#57c1ff" fill-opacity=".16" stroke-width="2"/>
    <circle r="94" stroke-dasharray="2 5" stroke-width="6"/>
    <circle r="86" stroke-width="2"/>
    <path d="M0 -86L74.5 43H-74.5ZM0 86L74.5 -43H-74.5Z" stroke-width="3"/>
    <circle r="39" stroke-width="2"/>
   </g>
  </g>
  <g class="ja-vanish">${avatar()}</g>
  <g class="ja-beam">
   <path d="M158 0H282V156Q220 172 158 156Z" fill="url(#ja-light)"/>
   <path class="ja-rise" d="M171 33V14M244 86V45M258 155V136M201 143V104M188 106V80M231 54V38M264 45V30" stroke="#efffff" stroke-width="2"/>
  </g>`;
 }
 return `<svg class="journey-art" width="100%" height="100%" viewBox="0 0 440 190" aria-hidden="true">${method==='boat'?boat():method==='gate'?gate():walk()}</svg>`;
}

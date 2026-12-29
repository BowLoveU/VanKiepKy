'use strict';
// The same figure is used on the equipment screen, at rest, and inside arena SVG.
const SilkWomen=(()=>{
 const names=['Dùng áo chung','Mai Đỏ Bình Minh','Trúc Thanh Vân','Tuyết Vô Ngân','Hồ Điệp Nguyệt Ảnh',
   'Phượng Hoàng Ly Hỏa','Tinh Hà Lưu Quang','Sen Ngọc Tịnh Tâm','Mây Tím Hoàng Hôn'];
 const accent=['','#ff8186','#8de3a3','#c1edff','#ecb8ff','#ff9e49','#8ea8ff','#f799bc','#cfa1fe'];
 const pair=art=>art+'<g transform="translate(300 0) scale(-1 1)">'+art+'</g>';
 const flower=(x,y,color)=>'<g transform="translate('+x+' '+y+')" stroke-width="1.4">'+
   Array.from({length:5},(_,k)=>'<ellipse transform="rotate('+(k*72)+')" cy="-6" rx="4" ry="5.6" fill="'+color+'"/>').join('')+
   '<circle r="3.7" fill="#ffe383"/></g>';
 function face(hair,skin,sitting,dress){
   const gem=accent[dress]||'#ef8492';
   return `<g>
    <path fill="${hair}" d="M121 58Q104 32 125 20Q138 8 150 25Q167 8 178 22Q193 34 177 56Z"/>
    <path d="M116 73Q113 52 147 49Q183 48 184 79L178 103Q169 119 150 124Q127 116 121 102Z" fill="${skin}"/>
    <path fill="${hair}" d="M107 147C112 115 89 76 117 47Q129 31 155 39C190 33 202 66 191 92C184 111 186 131 195 146Q171 127 177 83Q164 76 159 60Q150 78 133 81L141 68Q129 79 120 81Q129 122 107 147Z"/>
    <path d="M121 51Q150 29 177 51M132 38L102 31M168 38L198 31" fill="none" stroke="#efc574" stroke-width="4"/>
    <path d="M108 38V72M195 38V66" fill="none" stroke="#ffdf96"/>
    <g fill="${gem}"><path d="M150 36L156 45L150 56L144 45Z"/><circle cx="108" cy="72" r="4"/><circle cx="195" cy="66" r="4"/></g>
    ${flower(115,43,gem)}${flower(185,43,gem)}
    ${pair(`<path d="M125 86Q131 82 140 86" fill="none" stroke="${hair}" stroke-width="2.5"/>
       ${sitting?'<path d="M125 93Q133 100 140 94" fill="none" stroke-width="3"/>':'<path d="M124 89Q133 92 140 92Q138 101 130 99Z" fill="#28233b"/><circle cx="135" cy="94" r="1.8" fill="#ffffee" stroke="none"/>'}
       <ellipse cx="132" cy="104" rx="6" ry="2.3" stroke="none" fill="#ee8384" opacity=".5"/>
       <path d="M119 103L123 123L119 132L115 123Z" fill="${gem}" stroke="#ffde92"/>`)}
    <path d="M150 97L148 103H151" stroke="#a66855" fill="none"/><path d="M143 111Q150 117 157 111Z" fill="#a23e50" stroke="#a23e50"/>
   </g>`
 }
 function gown(dress){
   const trim=dress?SilkMotifs[dress-1].trim:'#ffdd9d';
   return `<path d="M130 116L105 129Q85 130 83 167L48 212Q54 267 93 278L119 171L119 203Q102 308 40 374Q150 421 260 374Q195 306 181 203L181 171L207 278Q246 267 252 212L217 167Q215 130 195 129L170 116L150 158Z"/>
    ${pair(`<path d="M105 135L119 205Q105 308 40 374L81 385Q128 318 138 210Z" fill="#17192c" opacity=".24" stroke="none"/>
      <path d="M56 205Q63 231 99 241M75 380Q124 300 132 217" stroke="${trim}" fill="none" stroke-width="4"/>
      <path d="M109 380Q137 309 140 249Q138 350 136 391Z" fill="#fffbdb" stroke="none" opacity=".22"/>`)}
    <path d="M47 367Q150 411 253 367" fill="none" stroke="${trim}" stroke-width="4"/>`
 }
 function embroidery(i,sitting){
   const {trim,svg,cloth}=SilkMotifs[i-1];
   const edge=accent[i];
   const sleeves=[
    'M112 125Q71 131 69 181Q95 160 113 194L132 152Z',
    'M113 127Q85 116 64 155Q91 149 77 183L116 169L126 145Z',
    'M116 127Q90 128 72 147L56 178L94 156L84 174L116 162L134 148Z',
    'M111 132Q38 74 68 145Q51 173 111 185L133 162Z'
   ];
   const tail=i%2?'M126 217Q89 287 30 339L66 338L48 363Q115 345 126 217Z':'M126 217Q104 314 62 377L94 391Q124 340 136 215Z';
   const pattern=(x,y,scale)=>'<g fill="none" stroke="none" stroke-width="1" transform="translate('+x+' '+y+') scale('+scale+')">'+svg+'</g>';
   return `<g data-dress="${i}" stroke="${trim}" stroke-width="2.5">
     ${pair(`${sitting?'':`<path d="${sleeves[(i-1)%4]}" fill="${edge}"/>`}
       <path d="M117 134Q99 139 80 153Q110 144 120 175L136 166Z" fill="${cloth}"/>
       <path d="M123 122L151 165L149 178L111 126Z" fill="${edge}"/>
       ${sitting?'':`<path d="${tail}" fill="${edge}"/><path d="M124 228Q97 333 65 348" fill="none"/>`}`)}
     ${sitting?pattern(128,233,1.1):pattern(106,265,2.2)}
   </g>`
 }
 function thumb(i){
   const {cloth,svg}=SilkMotifs[i-1];
   return '<svg viewBox="0 0 40 48" style="background:'+cloth+'">'+svg+'</svg>'
 }
 return {names,face,gown,embroidery,thumb}
})();

'use strict';
// District drawings use the atlas coordinates, so the coast, roads and settlements stay aligned.
const DomainScenery=(()=>{
 // Terrain, landmark, town sites and wooded ridges. Town order follows Domains.siteLinks.
 const districts=[
   ['#c2a7cb','pier',[[510,351],[377,134]],[[432,219],[485,254],[533,231],[563,311],[474,343]]],
   ['#e2d3ac','gate',[[152,197],[195,332]],[[57,238],[196,229],[131,307],[234,406]]],
   ['#b3c788','grove',[[49,374],[89,445]],[[12,324],[27,410],[80,383],[128,445],[51,474]]],
   ['#d4b466','bridge',[[67,561],[157,604]],[[47,622],[123,519],[202,561],[171,652]]],
   ['#c89e66','forge',[[390,592]],[[310,489],[320,568],[440,607],[499,646]]],
   ['#d0b09e','tower',[[798,95]],[[622,145],[694,99],[824,39],[886,80]]],
   ['#e3a090','bloom',[[1003,101],[1125,192]],[[950,81],[1007,173],[1155,61],[1215,211]]],
   ['#dc9a76','stars',[[858,229]],[[654,241],[757,230],[800,336],[967,309],[868,277]]],
   ['#db9362','forge',[[760,470]],[[697,504],[801,429],[862,530],[816,588]]],
   ['#c0b58b','pier',[[1087,392],[1149,556]],[[1000,423],[1185,383],[1043,540],[1132,628]]]
 ];
 const huts='<path fill="#ffe9ae" d="M-9 0H9V9H-9Z"/><path fill="#285454" d="M-13 1L-6-6H6L13 1Z"/><path stroke="#513723" stroke-width="3" d="M0 3V9"/>';
 const crown='<path fill="#244741" d="M-16 0Q-6-1 0-9Q6-1 16 0L11 3H-11Z"/><path fill="#f5d892" d="M-10 3H10V11H-10Z"/><path stroke="#883e25" stroke-width="2" d="M-7 3V11M0 3V11M7 3V11"/>';
 function symbol(type){
   switch(type){
    case 'stars':return '<g fill="none" stroke="#ffe7a2" stroke-width="1.6"><circle r="17" fill="#203c50"/><ellipse rx="7" ry="17" transform="rotate(32)"/><ellipse rx="19" ry="6" transform="rotate(-24)"/><path d="M0-21V21M-21 0H21"/></g><circle r="3" fill="#fff6bd"/>';
    case 'pier':return '<path stroke="#7b4829" stroke-width="5" d="M-20 10H19M3 10V-9"/><path fill="#fff2ca" d="M-5-20V4H-19ZM0-15V4H12Z"/>';
    case 'gate':return '<path fill="#ad6845" d="M-20 9V-9H20V9H7V0A7 7 0 0 0-7 0V9Z"/><path fill="#244741" d="M-24-9L-12-16H12L24-9Z"/>';
    case 'forge':return '<path fill="#64544a" d="M-15 9L-9-7V-17H-1V-7L4-11H10V-4L16 9Z"/><path fill="#ffbb43" d="M-7 9Q-6-1 1-4L8 9Z"/>';
    case 'bridge':return '<path fill="#e9d9ab" d="M-24 6Q0-21 24 6V13Q0-11-24 13Z"/><path fill="none" stroke="#8e4931" stroke-width="2" d="M-24 1Q0-26 24 1"/>';
    default:return crown+'<g transform="translate(0 -10) scale(.75)">'+crown+'</g>'
   }
 }
 function draw(r,id,box,places,rivers){
   const [ground,type,towns,woods]=districts[r], [x,y,w,h]=box;
   const unit=Math.min(w,h)/310;
   const use=(key,x,y,k=1)=>'<use href="#'+id+key+'" transform="translate('+x+' '+y+') scale('+k*unit+')"/>';
   const defs='<defs><g id="'+id+'hut">'+huts+'</g><g id="'+id+'hall">'+crown+'</g>'+
    '<g id="'+id+'tree"><path d="M0-15L-6-4H-3L-9 3H9L3-4H6Z" fill="'+(type==='bloom'?'#b74659':'#24655a')+'"/><path d="M0-15L-6-4H-3L-9 3H-3Z" fill="#143e39" opacity=".5"/><path d="M0 3V7" stroke="#5b3426" stroke-width="2"/></g>'+
    '<g id="'+id+'ridge"><path fill="#97724d" d="M-29 9L-13-11-9-7 1-24 12-9 17-13 32 9Z"/><path fill="#f4d7a0" d="M-29 9L-13-11-17 1-8-7 1-24-4 4 1-1 10 9Z"/><path fill="#fff4d6" d="M-7-11L1-24 9-12 2-16-2-11-1-16Z"/></g></defs>';
   const [hub]=places;
   const trails=places.slice(1).concat(towns).map(([a,b],i)=>{
     const [cx,cy]=hub,mid=(a+cx)/2;
     return 'M'+cx+' '+cy+'Q'+mid+' '+(cy+(i%2?15:-15))+' '+mid+' '+(cy+b)/2+'T'+a+' '+b
   }).join('');
   const groves=woods.map(([a,b],j)=>use('ridge',a-9,b-11,j%2?.85:1.16)+
     Array.from({length:9},(_,i)=>use('tree',a+((i*17+j*4)%49-21)*unit,b+((i*7)%19)*unit,(i%3)*.16+.61)).join('')).join('');
   const terraces=towns.map(([a,b])=>'<g transform="translate('+a+' '+b+') scale('+unit+')" fill="none" stroke="#f9e4a7" stroke-width="1.6">'+
     [0,5,10,15].map(k=>'<path d="M-36 '+(k+3)+'q16 15 40 13t37 5"/>').join('')+'</g>').join('');
   const villages=towns.map(([a,b],i)=>use('hut',a-23*unit,b+5*unit,.85)+use('hut',a+21*unit,b-8*unit,.84)+use('hut',a+27*unit,b+6*unit,.75)+
     '<g data-town="'+i+'" transform="translate('+a+' '+b+') scale('+unit+')" stroke="#503321" stroke-width=".9">'+symbol(type)+'<circle r="19" fill="transparent" stroke="none"/></g>').join('');
   return '<g class="districtLand" data-landscape="'+type+'" stroke-linejoin="round">'+defs+
    '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+ground+'" opacity=".86"/>'+terraces+groves+
    '<g fill="none" stroke="#ffefbc" stroke-width="8">'+rivers+'</g><g fill="none" stroke="#368a8c" stroke-width="5">'+rivers+'</g>'+
    '<path d="'+trails+'" stroke="#956438" stroke-width="5" fill="none"/><path d="'+trails+'" stroke="#ffe6aa" stroke-width="3" fill="none"/>'+
    villages+places.map(([a,b],j)=>use('hall',a,b-7,j?.9:1.3)).join('')+'</g>'
 }
 return {draw}
})();

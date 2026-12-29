'use strict';
const VillageFaces=(()=>{
 // Cloth, headwear, hair, complexion and age follow the resident, not the current region.
 const people=[
   ['#467461','band','#352c2a',2,'beard'],['#376887','hat','#655953',2,'beard'],
   ['#447f78','pin','#2c2436',0],['#b0523b','wrap','#452a24',1,'moustache'],
   ['#5675a0','bun','#2a303e',0],['#985035','band','#211f29',2,'moustache'],
   ['#566178','cap','#88756a',1,'beard'],['#52955f','pin','#292231',1],
   ['#aa574d','wrap','#41212b',0],['#8b693a','hat','#302422',1],
   ['#92608d','flower','#242039',0],['#827b3e','hat','#79665c',2,'moustache'],
   ['#226b7c','wrap','#201d2a',2],['#995667','bun','#2d2735',1],
   ['#58687a','cap','#393337',2,'moustache'],['#724462','flower','#54434b',1]
 ];
 const head={
   hat:'<path fill="#ad703a" d="M4 32 48 5 92 32 Q74 40 48 37T4 32Z"/><path d="M12 30Q45 25 84 30M24 26 48 8 72 26" fill="none" stroke="#ffd886"/>',
   band:'<path d="M24 26 3 16 22 34 8 36 23 40Z"/><path d="M21 24Q48 18 75 26L74 34Q50 27 21 33Z"/><path d="M25 27Q47 22 69 28" stroke="#fed898" fill="none"/>',
   cap:'<path d="M20 32 24 13Q47 6 72 13L76 32Q44 25 20 32Z"/><path fill="#342d38" d="M19 26Q48 18 77 26V34Q46 27 19 34Z"/><path fill="#ffe28d" d="M48 21 53 26 48 30 43 26Z"/>',
   bun:'<ellipse cx="49" cy="12" rx="14" ry="10"/><path d="M34 18H65" stroke="#ffd680" stroke-width="4"/>',
   wrap:'<path d="M18 35Q16 5 48 7T79 31Q53 17 18 35Z"/><path d="M20 26Q43 11 72 23" fill="none" stroke="#ffdca8"/>',
   pin:'<path d="M19 8 44 23" stroke="#ffe8aa" stroke-width="3"/><path d="M20 9V36" stroke="#ffe6a3"/><circle fill="#8cd7b7" cx="20" cy="38" r="3"/><circle fill="#fbe7ab" cx="20" cy="9" r="5"/>',
   flower:'<g fill="#f4a096"><circle cx="69" cy="18" r="6"/><circle cx="77" cy="23" r="6"/><circle cx="68" cy="27" r="6"/><circle fill="#ffdf9a" cx="71" cy="23" r="3"/></g>'
 };
 function draw(id){
   const [cloth,style,hair,tone,beard]=people[id];
   const skin=['#ffdcb5','#edbd94','#dba37a'][tone];
   const long=['pin','flower','bun'].includes(style);
   return `<svg class="villageFace" viewBox="0 0 96 96" aria-hidden="true" stroke="#291e27" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
    <path fill="${cloth}" opacity=".3" d="M0 0H96V96H0Z"/><circle fill="#f0ce88" cx="48" cy="45" r="38" stroke="none"/>
    <path fill="${hair}" d="M20 51Q10 12 46 12T77 49L${long?'83 88H13':'70 61H24'}Z"/>
    <path fill="${cloth}" d="M4 100Q8 73 36 69H60Q88 73 92 100Z"/>
    <path fill="${skin}" d="M39 57 36 70 48 82 60 70 57 57Z"/>
    <path fill="#fff0c5" d="M36 68 48 80 60 68 68 72 44 98 37 98 44 86 28 72Z"/>
    <path fill="${skin}" d="M24 39Q13 36 18 48L25 52Q27 65 48 70Q68 65 71 52Q85 43 76 37L71 39 68 25H28Z"/>
    <path fill="${hair}" d="M23 48Q10 17 44 13Q78 8 74 47L68 39 63 28Q55 35 40 36L49 28Q43 33 27 35Z"/>
    <path fill="none" d="M30 40L41 ${tone===2?42:38}M55 ${tone===2?42:38}L66 40M33 46Q37 44 40 46M56 46Q59 44 64 46M43 59Q48 62 53 59"/>
    <path stroke-width="3" d="M37 46V49M59 46V49"/>
    <path d="M48 50 46 54 49 55M29 53H35M61 53H67" fill="none" stroke="#bc6957"/>
    ${beard?'<path fill="'+hair+'" d="M47 56Q38 53 32 62L46 58 48 57 62 62Q57 54 47 56Z"/>':''}
    ${beard==='beard'?'<path fill="'+hair+'" d="M27 53Q48 76 69 53L64 67 48 79 31 67Z"/>':''}
    <g fill="${style==='bun'?hair:cloth}">${head[style]}</g>
   </svg>`
 }
 return {draw}
})();

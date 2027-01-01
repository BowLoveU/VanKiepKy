'use strict';
// Visual direction. The arena owns the actors, timing and damage.
const SecretSignature=(()=>{
 const originals=[
   [9,5],[4,3],[2,10],[3,10],[9,2],[5,7],[2,9],[7,1],[10,4],[4,8],
   [0,2],[4,6],[5,7],[2,2],[1,3],[6,6],[9,9],[2,2],[2,6],[2,9],
   [1,5],[7,4],[3,9],[5,0],[8,3],[2,7],[0,5],[1,3],[3,6],[6,9]
 ];
 // A primary emblem and a supporting approach for each element.
 const emblems=['scBlade','scSeal','scLotus','scVine','scDrop','scWave','scSun','scCrow','scRock','scFurnace'];
 const approaches=[0,2,5,8,26,11,13,17,10,23];
 const cadence=[5,13,11,1,7,12,14,4,29,0];
 function design(id){
   if(id<30){
     const [scene,end]=originals[id];
     return {scene,end,size:id<25?2:id-23,score:id}
   }
   const {size,pair,path:lane}=SecretArts.chains[id-25];

   const main=2*Math.floor(pair/5)+lane%2,sub=2*(pair%5)+Math.floor(lane/2);
   const rhythm=(size-2)*2+(pair+lane)%2;
   // The two independent cycles keep emblems and approach paths from
   // repeating the same scenery or ending when the rhythm changes.
   return {size,scene:(main+sub+rhythm)%11,end:(main+2*sub+3*rhythm)%11,
     score:cadence[rhythm],pair,glyph:emblems[main],route:approaches[sub]}
 }
 const repeat=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
 const radial=(count,d)=>repeat(count,i=>'<path transform="rotate('+i*360/count+')" d="'+d+'"/>');
 const mirror=d=>'<path d="'+d+'"/><path transform="scale(-1 1)" d="'+d+'"/>';
 // All plates are centred on (300,175) of the battle's 600×350 viewBox.
 const landscapes=[
   ()=>'<circle cx="-146" cy="-41" r="59" fill="currentColor" fill-opacity=".45"/>'+
     repeat(11,i=>'<path transform="translate('+(i%2*42)+' '+(49+i*10)+')" d="M-310 0Q-255 -8 -161 0T-22 0M0 -1H165M186 1H275"/>'),
   ()=>mirror('M-305 158V-142L-244-85 -223-113 -152 31 -138 17 -52 158ZM-241-70L-213 5 -230-7 -152 112M-209-36L-177 60 -192 33 -143 119'),
   ()=>repeat(23,i=>'<path transform="translate('+(i*33-290)+' '+((i*61)%142-210)+')" d="M0 0L-109 247M-12 98L-99 297"/>'),
   ()=>'<circle r="142"/><circle r="154" stroke-dasharray="1 6" stroke-width="6"/>'+radial(8,'M0-142L84 0 0 142-84 0Z'),
   ()=>mirror('M-297-164Q-257 21-118 17Q-65 19-75-21Q-81-44-100-38Q-122-27-105-16M-213-22Q-103-128-81-70Q-69-42-92-51M-266-85Q-221 127-136 99T-59 110Q-54 126-73 126M-189 89Q-155 135-157 174'),
   ()=>repeat(7,i=>'<g transform="translate('+(i*83-249)+' '+((i*67)%93-119)+')"><path d="M0-95V-21M-11-21H11M-11 21H11M0 21V62M-4 21V54M4 21V54"/><ellipse rx="18" ry="21"/><ellipse rx="7" ry="21"/></g>'),
   ()=>'<path stroke-dasharray="4 4" d="M-233 47L-205-43 -125-78 -84-28 45-74 139-65 229-119"/>'+
     [[-233,47],[-205,-43],[-125,-78],[-84,-28],[45,-74],[139,-65],[229,-119]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="currentColor"/>').join(''),
   ()=>'<g transform="translate(0 136)">'+repeat(19,i=>'<path transform="rotate('+(i*8-72)+')" d="M0 0L-15-246Q0-258 15-246ZM-10-196H10"/>')+'</g>',
   ()=>'<path d="M0-160V-122M-72 142V-6H72V142M-44-60V-100H44V-60"/>'+
     repeat(3,i=>'<path transform="translate(0 '+(i*74-123)+') scale('+(1+.55*i)+' 1)" d="M-65 18Q-23 17 0-10Q23 17 65 18L46 32H-46Z"/>'),
   ()=>radial(18,'M0-164L8-135 0-64-8-135ZM0-148V-92'),
   ()=>mirror('M-294 156Q-224 120-236 10Q-179 55-212 88Q-167 67-156-59Q-91 9-152 64Q-91 49-76-15Q-33 29-42 143M-157 154Q-163 119-102 71Q-123 124-88 141')
 ];
 const endings=[
   ()=>radial(16,'M0-18L4-45 0-117-4-45Z'),
   ()=>repeat(5,i=>'<ellipse cy="'+(i*12-15)+'" rx="'+(48+i*18)+'" ry="'+(8+i*3)+'"/>'),
   ()=>mirror('M-105-90L-21-27 84 87-15 10Z'),
   ()=>repeat(7,i=>'<path transform="translate('+(i*24-72)+' 0)" d="M0-150L5-35 0 81-5-35Z"/>'),
   ()=>'<path d="M0-91L80-45 80 45 0 91-80 45-80-45ZM0-91L80 45H-80ZM0 91L80-45H-80Z"/>',
   ()=>radial(7,'M25-26L35-68 63-98 41-43ZM-8-28L-15-75 0-56Z'),
   ()=>radial(8,'M0 0Q-42-64 0-99Q42-64 0 0M0 0V-71'),
   ()=>mirror('M0 16Q-31-56-135-75Q-81-12-38-9L-108-29Q-84 11-30 16L-81 17Q-69 40-14 34Z'),
   ()=>radial(3,'M0 0C-93-18-48-121 43-106C-58-82-26-8 0 0Z'),
   ()=>mirror('M0 73L-47 26-39-6-67-42-63-19-102-59-88-18-49 7-72-64-49-91-51-64-32-24-24 22ZM-36 33L-79 16-99-10-98 6-64 39Z'),
   ()=>'<circle r="83" stroke-width="6"/><circle r="99" stroke-dasharray="2 7"/><path d="M-143 0L0-6 143 0 0 6Z"/>'
 ];
 function backdrop(id){
   const {scene,size}=design(id);
   const stars=repeat(size*4,i=>{
     const x=(i*83+41)%512-256,y=(i*i*7+43*i)%277-133;
     return '<path transform="translate('+x+' '+y+') scale('+(.5+i%4*.22)+')" d="M0-6L1-1 5 0 1 1 0 6-1 1-5 0-1-1Z"/>'
   });
   return '<svg class="sfScenery" aria-hidden="true" viewBox="0 0 600 350"><g transform="translate(300 175)">'+
     '<g class="sfPlate">'+landscapes[scene]()+'</g><g class="sfSparks">'+stars+'</g></g></svg>'
 }
 function finale(id){
   const {end,size}=design(id);
   const traces=repeat(size-2,i=>'<g transform="rotate('+(i*19)+')"><g class="sfTrace" style="--lag:'+(i*97)+'ms">'+
     radial(4,'M0-53L3-69 0-93-3-69Z')+'</g></g>');
   return '<g transform="translate(490 210)"><g class="sfFinale">'+endings[end]()+'</g>'+traces+'</g>'
 }
 return {design,backdrop,finale}
})();


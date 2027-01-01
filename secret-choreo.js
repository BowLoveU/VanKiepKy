'use strict';
// Choreography definitions and SVG assembly for the Secret Arts (excluding id 3).
const SecretChoreo=(()=>{
 const pPal=[
   ['#ffe59a','#2c2638'],['#74f5be','#112c24'],['#82dcff','#0c243a'],
   ['#ff8652','#381713'],['#eab97a','#2a1f16']
 ];
 const sPal=['#fff2be','#6ef7b2','#7ee0ff','#ff7b54','#e4b378'];

 const DEFS=
   '<g id="scBlade"><path d="M0-85L6-68 4-1 0 7-4-1-6-68Z" fill="#f3ffff" stroke="currentColor" stroke-width="1.5"/><path d="M0-76L2-60 0-8Z" fill="#527b96"/><path d="M-16-6L-6-3 0-8 6-3 16-6 10 0 3 3 2 24 0 30-2 24-3 3-10 0Z" fill="#462e28" stroke="currentColor" stroke-width="1.5"/></g>'+
   '<g id="scKnife"><path fill="currentColor" d="M0-54Q11-22 7 18L0 36-7 18Q-11-22 0-54Z"/><path d="M0-44V26" stroke="#18342d" stroke-width="2"/></g>'+
   '<g id="scSeal"><path fill="currentColor" opacity=".88" d="M-24-36H24V14L0 32-24 14Z"/><path fill="none" stroke="#fff4d0" stroke-width="2" d="M-15-26H15V7L0 19-15 7ZM0-26V18"/><path fill="#f7ffff" d="M0-68L7-36H-7Z"/></g>'+
   '<g id="scPetal"><path fill="currentColor" d="M0-46Q20-16 12 20L0 32-12 20Q-20-16 0-46Z"/><path fill="#fff3de" opacity=".45" d="M0-30Q8-8 0 18Q-8-8 0-30Z"/></g>'+
   '<g id="scLotus"><use href="#scPetal" transform="scale(.9)"/><use href="#scPetal" transform="rotate(-32 0 16) scale(.78)"/><use href="#scPetal" transform="rotate(32 0 16) scale(.78)"/></g>'+
   '<g id="scLeaf"><path fill="currentColor" d="M0-48Q18-18 11 20L0 32-11 20Q-18-18 0-48Z"/><path d="M0-38V24M0-8L-8-18M0 6L8-4" stroke="#0d3d2f" stroke-width="2" fill="none"/></g>'+
   '<g id="scVine"><path fill="currentColor" d="M-5 44Q-15 10-2-18Q8-36 0-56Q15-30 7-10Q15 14 7 44Z"/></g>'+
   '<g id="scDrop"><path fill="currentColor" d="M0-48Q22-8 18 14A18 18 0 1 1-18 14Q-22-8 0-48Z"/><path fill="#e7fbff" opacity=".55" d="M-7 2Q-12 18 4 21Q-4 24-11 16Q-14 8-7 2Z"/></g>'+
   '<g id="scWave"><path fill="currentColor" opacity=".82" d="M-74 16Q-32-30 22-10Q56 4 74-20Q44 24-8 20Q-48 18-74 16Z"/><path fill="#e6faff" opacity=".45" d="M-56 12Q-24-16 20-2Q48 8 66-10Q38 14-8 14Z"/></g>'+
   '<g id="scMoon"><path fill="currentColor" d="M-40-22A42 42 0 1 1-40 22A31 31 0 1 0-40-22Z"/></g>'+
   '<g id="scSun"><circle r="28" fill="currentColor" opacity=".32"/><circle r="20" fill="currentColor"/><circle r="11" fill="#fff6d4" opacity=".8"/></g>'+
   '<g id="scCrow"><circle r="24" fill="currentColor" opacity=".28"/><circle r="16" fill="currentColor"/><path fill="#2d120c" d="M-12-2Q-3-11 0-2Q3-11 12-2Q4 2 0 11Q-4 2-12-2Z"/></g>'+
   '<g id="scFeather"><path fill="currentColor" d="M0-52Q20-24 11 16L0 34-11 16Q-20-24 0-52Z"/><path fill="#fff1c4" opacity=".65" d="M0-28Q8-8 0 18Q-8-8 0-28Z"/></g>'+
   '<g id="scBolt"><path fill="#fff8d6" stroke="currentColor" stroke-width="2" d="M6-62L-16-10H4L-11 44L22-12H2Z"/></g>'+
   '<g id="scRock"><path fill="currentColor" d="M0-56L30-8 24 28H-24L-30-8Z"/><path fill="#2c1d15" opacity=".45" d="M0-56L6-6-10 28H24L30-8Z"/></g>'+
   '<g id="scFurnace"><path fill="currentColor" d="M-28-22H28L35 14 20 34H-20L-35 14Z"/><path fill="none" stroke="#ffe5a3" stroke-width="2" d="M-34-12H-26M26-12H34M-20-6H20"/><path fill="#ffefb5" opacity=".75" d="M-12-4H12L8 18H-8Z"/></g>'+
   '<g id="scRing"><circle r="30" fill="none" stroke="currentColor" stroke-width="4"/><circle r="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="9 4"/></g>'+
   '<path id="scTrail" fill="currentColor" opacity=".28" d="M0-46L5 0 0 165-5 0Z"/>';

 // Each entry: [cry, glyph, sub, m2Preset, m2Vars, a3Preset, i5Preset]
 // m2Vars: '--sc-dx' / '--sc-dy' / '--sc-rot' for Scene 2 differentiation
 const ARTS={
   0:['PHÂN!','scBlade','scSun','split','--sc-dx:95px','orbit',{k:'splitDrop',n:11}],
   1:['KHAI!','scBlade','scPetal','bloom','--sc-rot:45deg','orbit',{k:'pathBloom',n:9}],
   2:['ĐOẠN!','scBlade','scWave','slash','--sc-rot:-38deg;--sc-dx:-60px','orbit',{k:'cleave',ang:145}],
   4:['TRẤN!','scSeal','scRock','slam','--sc-dy:-110px','pillars',{k:'slam',seal:'scSeal'}],
   5:['PHI!','scKnife','scBlade','spin','--sc-rot:540deg','orbit',{k:'dualArc',n:24}],
   6:['SINH!','scVine','scLeaf','rise','--sc-dy:110px','cage',{k:'vineGrow',n:10}],
   7:['TỊNH!','scLotus','scDrop','bloom','--sc-rot:20deg','orbit',{k:'dewLotus',n:8}],
   8:['NIẾT!','scLotus','scFeather','flare','--sc-dy:60px','orbit',{k:'arcLotus',n:9}],
   9:['CỐ!','scVine','scRock','rise','--sc-dy:90px','cage',{k:'rootLock',n:10}],
  10:['TÀNG!','scBlade','scRing','pulse','--sc-rot:180deg','mirror',{k:'mirrorUp',n:11}],
  11:['TẨY!','scDrop','scLeaf','rise','--sc-dy:85px','orbit',{k:'spiralFlow',n:20}],
  12:['PHÚC!','scWave','scDrop','pulse','--sc-dx:55px','vortex',{k:'doubleWave',n:6}],
  13:['OANH!','scBolt','scDrop','slash','--sc-rot:22deg;--sc-dx:35px','crown',{k:'rainBolt',n:24}],
  14:['NGƯNG!','scRing','scRock','pulse','--sc-dx:45px','mirror',{k:'shieldPush',n:6}],
  15:['TRẢM!','scCrow','scMoon','slash','--sc-rot:-28deg;--sc-dx:-75px','crown',{k:'crowMoon',n:7}],
  16:['PHẦN!','scFeather','scLeaf','flare','--sc-rot:30deg','orbit',{k:'sSweep',n:12}],
  17:['CHUYỂN!','scRing','scFeather','spin','--sc-rot:360deg','vortex',{k:'twinWheel',n:6}],
  18:['THIÊU!','scSun','scFeather','orb','--sc-rot:24deg','crown',{k:'nineSuns',n:9}],
  19:['PHÁ!','scRock','scFurnace','rise','--sc-dy:95px','cage',{k:'lavaErupt',n:12}],
  20:['XUẤT!','scBlade','scRock','rise','--sc-dy:120px','pillars',{k:'earthSwords',n:16}],
  21:['HỘ!','scSeal','scVine','slam','--sc-dy:-95px','pillars',{k:'woodGate',n:6}],
  22:['ĐẢO!','scRock','scWave','spin','--sc-rot:180deg','vortex',{k:'invertCrash',n:8}],
  23:['LUYỆN!','scFurnace','scFeather','slam','--sc-dy:-90px','cage',{k:'furnaceClamp',n:10}],
  24:['TỊNH!','scRock','scSeal','slam','--sc-dy:-100px','pillars',{k:'stupaDrop',n:5}],
  25:['HỒI!','scFeather','scSun','split','--sc-dx:64px','orbit',{k:'swallows'}],
  26:['DẪN!','scDrop','scWave','rise','--sc-dy:125px','mirror',{k:'springs'}],
  27:['KHÓA!','scSeal','scRock','slam','--sc-dy:-84px','pillars',{k:'fourPillars'}],
  28:['PHẦN!','scLotus','scSun','bloom','--sc-rot:72deg','crown',{k:'fiveLights'}],
  29:['HỢP!','scMoon','scBlade','spin','--sc-rot:720deg','vortex',{k:'sixGates'}]
 };

 // Position the glyph separately from its animated transform.
 function drawGlyph(id,transform='',motion='',style=''){
   const use='<use href="#'+id+'"'+(motion?' class="'+motion+'"':'')+(style?' style="'+style+'"':'')+'/>';
   return transform?'<g transform="'+transform+'">'+use+'</g>':use
 }
 const dir=(sx,sy,tx,ty)=>{
   const dx=tx-sx,dy=sy-ty;
   return {deg:(Math.atan2(dx,dy)*180/Math.PI).toFixed(1),dist:Math.round(Math.hypot(dx,dy))};
 };

 function proj(sx,sy,tx,ty,glyph,scale,delay,dur,subColor=false,trail=true){
   const d=dir(sx,sy,tx,ty);
   return '<g transform="translate('+tx+' '+ty+') rotate('+d.deg+')">'+
     '<g class="scProj" style="--from:'+d.dist+'px;--to:8px;--sc-s:'+scale+';--delay:'+delay+'ms;--dur:'+dur+'ms'+(subColor?';color:var(--sf-s)':'')+'">'+
     (trail?'<use href="#scTrail"/>':'')+drawGlyph(glyph)+'</g></g>';
 }

 function ringArr(r,count,glyph,size,ccw,subGlyph){
   const items=Array.from({length:count},(_,i)=>{
     const a=(360*i/count).toFixed(1),g=subGlyph&&i%2?subGlyph:glyph;
     return drawGlyph(g,'rotate('+a+') translate(0 -'+r+') scale('+size+')','',subGlyph&&i%2?'color:var(--sf-s)':'');
   }).join('');
   return '<circle r="'+r+'" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-dasharray="12 5 2 5"/>'+
     '<g class="'+(ccw?'scOrbitCcw':'scOrbitCw')+'">'+items+'</g>';
 }

 function buildMain(art){
   const [,g,sub,motion,vars]=art;
   if(motion==='split'){
     return '<g class="scMain scM2-split" style="'+vars+'">'+
       drawGlyph(sub,'scale(2.1)','','opacity:.45;color:var(--sf-s)')+
       '<g class="scSplitA">'+drawGlyph(g,'scale(1.85)')+'</g>'+
       '<g class="scSplitB">'+drawGlyph(g,'scale(1.85)')+'</g></g>';
   }
   return '<g class="scMain scM2-'+motion+'" style="'+vars+'">'+
     drawGlyph(sub,'scale(1.85)','','opacity:.75;color:var(--sf-s)')+drawGlyph(g,'scale(1.95)')+'</g>';
 }

 function buildAscend(art){
   const [,g,sub,,,formation]=art;
   if(formation==='pillars'){
     const xs=[-145,-75,75,145];
     return '<g transform="translate(300 175) scale(1 .55)">'+ringArr(136,12,g,.36,false,sub)+'</g>'+
       xs.map((x,i)=>drawGlyph(i%2?sub:g,'translate('+(300+x)+' 250) scale(.9)','scPillar','--delay:'+(i*70)+'ms'+(i%2?';color:var(--sf-s)':''))).join('');
   }
   if(formation==='crown'){
     return '<g transform="translate(300 175) scale(1 .55)">'+ringArr(142,10,sub,.32,true)+'</g>'+
       Array.from({length:7},(_,i)=>{
         const a=-72+i*24,rad=a*Math.PI/180,x=Math.round(300+Math.sin(rad)*155),y=Math.round(135-Math.cos(rad)*95);
         return drawGlyph(i%2?sub:g,'translate('+x+' '+y+') rotate('+a+') scale(.58)','scCrown','--delay:'+(i*55)+'ms');
       }).join('');
   }
   if(formation==='cage'){
     return '<g transform="translate(300 185) scale(1 .55)">'+ringArr(138,14,g,.38,false,sub)+'</g>'+
       [-110,-48,48,110].map((x,i)=>drawGlyph(g,'translate('+(300+x)+' 275) rotate('+(x>0?-14:14)+') scale(.95)','scCage','--delay:'+(i*65)+'ms')).join('');
   }
   if(formation==='vortex'){
     return '<g transform="translate(300 176) scale(1 .57)">'+
       ringArr(165,14,g,.38,false)+ringArr(108,10,sub,.34,true,sub)+'</g>';
   }
   if(formation==='mirror'){
     return '<g transform="translate(300 198) scale(1 .46)">'+
       '<ellipse rx="168" ry="118" fill="currentColor" fill-opacity=".14" stroke="var(--sf-s)" stroke-width="2"/>'+
       ringArr(142,14,g,.36,false,sub)+'</g>';
   }
   return '<g transform="translate(300 175) scale(1 .57)">'+ringArr(145,16,g,.38,false,sub)+'</g>';
 }

 // First contact on the SVG timeline, shared by the reaction, flash and damage text.
 const contacts={
   splitDrop:6600,pathBloom:6640,cleave:6400,slam:6570,dualArc:6660,
   vineGrow:6460,dewLotus:6600,arcLotus:6670,rootLock:6450,mirrorUp:6650,
   spiralFlow:6680,doubleWave:6630,rainBolt:6590,shieldPush:6540,crowMoon:6550,
   sSweep:6660,twinWheel:6708,nineSuns:6740,lavaErupt:6460,earthSwords:6590,
   woodGate:6530,invertCrash:6400,furnaceClamp:6580,stupaDrop:6740,
   swallows:6600,springs:6530,fourPillars:6630,fiveLights:6680,sixGates:6750
 };
 function buildImpact(art,hero,enemy){
   const [,g,sub,,,,impact]=art,tx=490,ty=210;
   let back='',front='',burst='<circle class="scBurstRing" r="44" fill="none" stroke="currentColor" stroke-width="4"/>';

   switch(impact.k){
     case 'swallows':
       // Two mirrored flocks cross at the lantern, then turn back.
       back=drawGlyph(sub,'translate(490 210) scale(2.4)','scErupt','--delay:320ms;color:var(--sf-s)');
       front=[-1,1].map(sign=>[0,1,2,3].map(k=>
         proj(125+22*k,ty+sign*(140-k*15),tx,ty-sign*8,g,.58,55*k,420,sign===1)+
         proj(tx,ty,300+k*37,ty-sign*(105+k*8),g,.32,490+40*k,380,sign<0,false)).join('')).join('');
       break;
     case 'springs':
       front=[240,360,490].map((x,i)=>
         drawGlyph(sub,'translate('+x+' 276) scale(1.45)','scErupt','--delay:'+i*125+'ms')+
         [-1,0,1].map(j=>proj(x,274,x+52*j,64+Math.abs(j)*58,g,.63,i*125,490,true,false)).join('')).join('');
       back=drawGlyph(sub,'translate(490 204) scale(2.1)','scWaveBand','--dx:-390px;--delay:125ms;color:var(--sf-s)');
       break;
     case 'fourPillars':
       back=drawGlyph(g,'translate(490 202) scale(2.6)','scClamp','--dy:-210px;--delay:40ms');
       front=[-76,-38,38,76].map((x,i)=>drawGlyph(sub,'translate('+(490+x)+' 230) scale(.64 2.4)','scClamp',
         '--dy:'+(i%2?-330:210)+'px;--delay:'+i*90+'ms;color:var(--sf-s)')).join('');
       break;
     case 'fiveLights':
       front=['scBlade','scLeaf','scDrop','scSun','scRock'].map((item,i)=>{
         const x=160+i*76,y=48+Math.abs(i-2)*34,color=['#ffda85','#65edb4','#75caff','#ff785a','#e8ad68'][i];
         return '<g style="color:'+color+'">'+drawGlyph(item,'translate('+x+' '+y+') scale(.88)','scCrown','--delay:'+i*45+'ms')+
           proj(x,y,tx,ty,item,.74,180+i*96,320)+'</g>'
       }).join('');
       burst+=drawGlyph(g,'scale(2.2)','scErupt','--delay:590ms');
       break;
     case 'sixGates':
       back='<g transform="translate(490 203)">'+ringArr(83,6,g,.52,true,sub)+'</g>';
       front=Array.from({length:6},(_,i)=>{
         const theta=Math.PI*i/3,x=tx+85*Math.cos(theta),y=ty+94*Math.sin(theta);
         return proj(x,y,tx,ty,sub,.85,70*i,570,i%2===0)+
           proj(115,190,x,y,g,.45,24*i,350,false,false)
       }).join('');
       burst+=[65,92,125].map((r,i)=>'<circle class="scBurstRing" r="'+r+'" style="--delay:'+135*i+'ms" stroke="var(--sf-s)" fill="none" stroke-width="2"/>').join('');
       break;
     case 'splitDrop':
       front=proj(tx,0,tx,ty,g,.95,0,420,false)+
         Array.from({length:impact.n},(_,i)=>{
           const a=(i-(impact.n-1)/2)*11;
           return proj(tx+a*2.6,-40,tx+a*1.1,ty,i%2?sub:g,.48,110+i*25,460,i%2===1);
         }).join('');
       break;
     case 'pathBloom':
       front=Array.from({length:impact.n},(_,i)=>{
         const px=155+i*38,py=195+Math.sin(i*1.1)*22;
         return drawGlyph(i%2?sub:g,'translate('+px+' '+py+') scale(.65)','scErupt','--delay:'+(i*45)+'ms'+(i%2?';color:var(--sf-s)':''))+
           proj(130,175,tx,ty,g,.5,i*40,460,false,i<4);
       }).join('');
       break;
     case 'cleave':
       front=drawGlyph(g,'translate(470 205) rotate('+impact.ang+') scale(2.1)','scSlash','--r0:-35deg;--r1:28deg;--delay:60ms')+
         drawGlyph(sub,'translate(490 212) scale(1.8 1)','scWaveBand','--dx:-180px;--delay:180ms;color:var(--sf-s)');
       break;
     case 'slam':
       back=drawGlyph(impact.seal,'translate(490 157) scale(2.6)','scClamp','--dy:-180px;--delay:40ms');
       front=[-72,72].map(dx=>proj(tx+dx,10,tx+dx,265,'scBlade',.8,160,420)).join('');
       burst+='<ellipse class="scBurstRing" rx="85" ry="28" cy="54" fill="none" stroke="var(--sf-s)" stroke-width="4"/>';
       break;
     case 'dualArc':
       front=Array.from({length:impact.n},(_,i)=>{
         const top=i%2===0,sy=top?55:315;
         return proj(135,sy,tx,ty+(top?-12:12),i%3?g:sub,.47,i*20,480,i%3===0);
       }).join('');
       break;
     case 'vineGrow':
       back=drawGlyph('scSun','translate(115 160) scale(1.9)','scErupt','--delay:40ms;opacity:.45;color:var(--sf-s)');
       front=Array.from({length:impact.n},(_,i)=>{
         const ox=435+(i%5)*26,ang=(i-4.5)*7;
         return drawGlyph(i%3?g:sub,'translate('+ox+' 310) rotate('+ang+') scale(.9)','scErupt','--delay:'+(i*42)+'ms'+(i%3?'':';color:var(--sf-s)'));
       }).join('');
       break;
     case 'dewLotus':
       front=Array.from({length:5},(_,i)=>proj(445+i*22,-20,455+i*18,225,sub,.46,i*55,420,true)).join('')+
         drawGlyph(g,'translate(490 250) scale(1.75)','scErupt','--delay:220ms');
       break;
     case 'arcLotus':
       front=Array.from({length:impact.n},(_,i)=>proj(130,245-i*18,tx,ty,i%2?sub:g,.56,i*42,490,i%2===1)).join('')+
         drawGlyph(g,'translate(490 245) scale(1.7)','scErupt','--delay:240ms');
       break;
     case 'rootLock':
       front=Array.from({length:impact.n},(_,i)=>{
         const ox=425+i*14,ang=(i-4.5)*-9;
         return drawGlyph(i%4?g:sub,'translate('+ox+' 293) rotate('+ang+') scale(1.05)','scErupt','--delay:'+(i*38)+'ms');
       }).join('');
       break;
     case 'mirrorUp':
       back='<ellipse cx="300" cy="300" rx="230" ry="30" fill="var(--sf-s)" fill-opacity=".18" stroke="currentColor" stroke-width="2"/>';
       front=Array.from({length:impact.n},(_,i)=>proj(150+i*24,305,tx,ty-10,i%2?g:sub,.52,i*38,470,i%2===1)).join('');
       break;
     case 'spiralFlow':
       front=Array.from({length:impact.n},(_,i)=>{
         const sy=45+Math.sin(i*.9)*75;
         return proj(155+i*9,sy,tx,ty,i%2?g:sub,.49,i*21,500,i%2===1);
       }).join('');
       break;
     case 'doubleWave':
       back=drawGlyph(g,'translate(340 220) scale(2.2 1.6)','scWaveBand','--dx:-260px;--delay:30ms');
       front=drawGlyph(g,'translate(380 238) scale(2.6 1.8)','scWaveBand','--dx:-280px;--delay:180ms;color:var(--sf-s)')+
         Array.from({length:impact.n},(_,i)=>proj(130,170+i*18,tx,ty,sub,.45,90+i*50,480,true,false)).join('');
       break;
     case 'rainBolt':
       front=Array.from({length:impact.n},(_,i)=>proj(160+i*14,-30,405+(i%5)*42,270,sub,.37,i*15,380,true)).join('')+
         [-26,0,28].map((dx,i)=>proj(tx+dx,-30,tx+dx,ty+15,g,1.15,120+i*90,290,false,false)).join('');
       break;
     case 'shieldPush':
       back=drawGlyph(g,'translate(175 185) scale(1.6 2.6)','scErupt','--delay:20ms;color:var(--sf-s)');
       front=Array.from({length:impact.n},(_,i)=>drawGlyph(i%2?sub:g,'translate(470 205) scale('+(1.1+i*.18)+')','scWaveBand','--dx:-290px;--delay:'+(i*75)+'ms')).join('');
       break;
     case 'crowMoon':
       front=proj(115,35,tx,ty,g,1.25,40,480,false)+
         drawGlyph(sub,'translate(485 205) scale(2.0)','scSlash','--r0:-60deg;--r1:25deg;--delay:210ms;color:var(--sf-s)');
       break;
     case 'sSweep':
       front=Array.from({length:impact.n},(_,i)=>proj(125,175+Math.sin(i*1.05)*85,tx,ty,i%2?g:sub,.56,i*36,480,i%2===1)).join('')+
         drawGlyph(g,'translate(490 250) scale(1.5)','scErupt','--delay:220ms;color:var(--sf-s)');
       break;
     case 'twinWheel':
       front='<g transform="translate(485 205)"><g class="scWheelCw" style="--dx:-340px;--dy:-115px;color:var(--sf-s)">'+drawGlyph(g,'scale(1.65)')+
         ringArr(49,8,sub,.32,false)+'</g><g class="scWheelCcw" style="--dx:-340px;--dy:95px">'+drawGlyph(g,'scale(1.65)')+
         ringArr(49,8,'scDrop',.32,true)+'</g></g>';
       break;
     case 'nineSuns':
       front=Array.from({length:impact.n},(_,i)=>{
         const sx=230+i*42,sy=24+Math.abs(i-4)*14;
         return drawGlyph(g,'translate('+sx+' '+sy+') scale(.65)','scCrown','--delay:'+(i*25)+'ms')+
           proj(sx,sy,tx,ty,sub,.46,120+i*38,440,true);
       }).join('');
       break;
     case 'lavaErupt':
       front=Array.from({length:impact.n},(_,i)=>{
         const ox=430+(i%6)*22;
         return drawGlyph(i%3?g:sub,'translate('+ox+' 315) scale(.9)','scErupt','--delay:'+(i*35)+'ms;color:var(--sf-s)')+
           proj(tx,260,tx+(i-5.5)*28,90,g,.42,160+i*25,420,false,false);
       }).join('');
       break;
     case 'earthSwords':
       back='<path class="scStreak" d="M125 276H490" stroke="var(--sf-s)" stroke-width="5" stroke-dasharray="28 12" fill="none"/>';
       front=Array.from({length:impact.n},(_,i)=>{
         const ox=421+i*9;
         return proj(ox,345,ox,155+(i%2)*25,g,.56,140+i*19,400,i%2===1);
       }).join('');
       break;
     case 'woodGate':
       back=drawGlyph('scRing','translate(115 170) scale(2.3)','scErupt','--delay:40ms;color:var(--sf-s)');
       front=[-46,46].map((dx,i)=>drawGlyph(sub,'translate('+(490+dx)+' 210) scale(.9 2.2)','scClamp','--dy:-210px;--delay:'+(i*80)+'ms')).join('')+
         drawGlyph(g,'translate(490 135) scale(1.6 .7)','scClamp','--dy:-160px;--delay:120ms');
       break;
     case 'invertCrash':
       front=drawGlyph(g,'translate(485 205) scale(1.9)','scSlash','--r0:-175deg;--r1:0deg;--delay:50ms')+
         drawGlyph(sub,'translate(485 215) scale(1.9)','scSlash','--r0:160deg;--r1:-15deg;--delay:140ms;color:var(--sf-s)');
       break;
     case 'furnaceClamp':
       back=drawGlyph(g,'translate(490 205) scale(2.9)','scClamp','--dy:-190px;--delay:50ms');
       front=Array.from({length:impact.n},(_,i)=>{
           const a=36*i,rad=a*Math.PI/180;
           return proj(tx+Math.cos(rad)*155,ty+Math.sin(rad)*125,tx,ty,sub,.48,140+i*28,390,true);
         }).join('');
       break;
     case 'stupaDrop':
       back=[-65,65,0].map((dx,i)=>drawGlyph(g,'translate('+(490+dx)+' 188) scale('+(i===2?3:1.8)+')','scClamp','--dy:-230px;--delay:'+(30+i*90)+'ms')).join('');
       front=drawGlyph(sub,'translate(490 108) scale(.85)','scClamp','--dy:-100px;--delay:230ms;color:var(--sf-s)');
       burst=[38,68,98].map((r,i)=>'<ellipse class="scBurstRing" rx="'+r+'" ry="'+Math.round(r*.36)+'" cy="48" fill="none" stroke="'+(i%2?'var(--sf-s)':'currentColor')+'" stroke-width="3.5" style="--delay:'+(i*150)+'ms"/>').join('');
       break;
   }

   return '<g class="scFxBack">'+back+'</g>'+
     '<g transform="translate(109 -19) scale(.85)"><g class="scHeroAnim">'+hero.replaceAll('filmSilk','launchSilk')+'</g></g>'+
     '<g transform="translate(490 57) scale(-1 1)"><g class="scEnemyAnim">'+enemy+'</g></g>'+
     '<g class="scFxFront">'+front+'<g transform="translate(490 212)">'+burst+'</g></g>';
 }

 const STROKES = [
    ['M-82-28L0-86 82-28 50 72H-50Z', 'M-96 0H96', 'M0-96V96'],
    ['M0 90Q-20 26 0-88', 'M-62 34Q-8 6 58-40', 'M-50-34Q8-4 60 38'],
    ['M-96 10Q-48-34 0 10T96 10', 'M-76-30Q0-66 76-30', 'M-68 48Q0 82 68 48'],
    ['M0 84Q-68 34-34-28Q-10-66 0-94Q10-66 34-28Q68 34 0 84Z', 'M-44 48Q0-20 44 48', 'M-72 18L0-56 72 18'],
    ['M-68-68H68V68H-68Z', 'M-92 44L-36-22 0 16 40-34 92 44', 'M-46-12H46']
  ];
 function palette(id){
   if(id<25)return Math.floor(id/5);
   return id<30?[3,2,4,1,0][id-25]:Math.floor(SecretSignature.design(id).pair/5)
 }
 function direction(id){
   if(id<30)return ARTS[id];
   const {pair,glyph,route}=SecretSignature.design(id);
   const [cry,,sub,motion,vars,formation]=ARTS[pair===3?18:pair];
   const shape=ARTS[route][6];
   return [cry,glyph,sub,motion,vars,formation,shape]
 }
 function sigil(id,art){
   const strokes=STROKES[palette(id)].map((d,i)=>
     '<path pathLength="1" style="--i:'+i+'" d="'+d+'"/>').join('');
   const count=id<25?5+id%5:SecretSignature.design(id).size;
   const orbit=Array.from({length:count},(_,i)=>drawGlyph(art[2],'rotate('+360*i/count+') translate(0 -123) scale(.38)')).join('');
   return '<g class="sfSigil" transform="translate(300 175)">'+
     '<g class="scScript"><circle r="122" pathLength="1" style="--i:0"/>'+strokes+'</g>'+
     '<g class="scSatellites">'+orbit+'</g><g class="scHeart">'+drawGlyph(art[1],'scale(1.36)')+'</g></g>'
 }
 function stage(id,hero,enemy){
   const art=direction(id);
   const impact=buildImpact(art,hero,enemy);
   return '<svg class="sfStage" viewBox="0 0 600 350" aria-hidden="true"><defs>'+DEFS+'</defs>'+
     '<g transform="translate(300 205) scale(.78)">'+buildMain(art)+'</g>'+
     '<g class="sfAscend">'+buildAscend(art)+
       '<g transform="translate(300 8) scale(1.15)">'+hero+'</g></g>'+
     '<g class="sfImpact" data-approach="'+art[6].k+'">'+impact+SecretSignature.finale(id)+'</g>'+sigil(id,art)+'</svg><strong class="sfCry">'+art[0]+'</strong>'
 }
 function style(layer,id){
   if(id===3)return 6700;
   const contact=contacts[direction(id)[6].k];
   layer.style.setProperty('--contact',contact+'ms');
   const [p,bg]=pPal[palette(id)];
   layer.classList.add('sfCustom');
   layer.style.setProperty('--sf-p',p);
   layer.style.setProperty('--sf-s',sPal[id<30?id%5:SecretSignature.design(id).pair%5]);
   layer.style.setProperty('--sf-bg',bg);
   return contact
 }

 return {stage,style};
})();

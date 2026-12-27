'use strict';
// Draw in local coordinates. A preview and a real cast use the same paths and never roll combat RNG.
const Signature=(()=>{
 const ice='#82e6ff',jade='#7effbf',gold='#ffd175',fire='#ff7646',violet='#c6a3ff',rose='#ff92ba',pearl='#ffedcb';
 // Ink outline, luminous inlay, and rotational symmetry for each design.
 const designs={
  0:[jade,'rise'],
  1:[jade,'fan','M0 36L-50-14Q0-64 50-14L0 36M-34-26L0 36L34-26M0-36V36','M-48-13Q0-47 48-13Q0-66-48-13M-14-20Q-22 0 0 12Q22 0 14-20Q0-11-14-20'],
  2:[ice,'dash','M-57 23Q-28-12 16-26T57-43M-49 42Q-31 19 7 15T44 0','M-52 16L53-21L22-2L-52 16'],
  3:[pearl,'ring','M-50-23Q-18 7 55-23M-50 0Q-18 30 55 0M-50 21Q-18 51 55 21M-10 7V-39L14-28','M-10 4a11 7 0 1 0 0 1M32-12l4-10 4 10-4 9Z'],
  4:[violet,'fall','M-39-9L-21-32H14L37-8M-34 13L-18 31H22L39 9','M10-53L-26 4H-5L-17 54L25-10H4Z'],
  5:[violet,'turn','M-43-24Q-6-55 33-28M-30 37Q12 54 42 18','M-10-43A44 44 0 0 0-6 44Q-62 4-10-43M6-25L13-4 34 2 13 7 6 24 0 6-19 2 0-5Z'],
  28:[pearl,'rise','M-1 39V9Q-27 3-28-23L-25-42M-1 9Q21 6 27-21L30-42M-25-8L-41-17-46-32M25-10L43-19 46-34M-12 5L-14-18M11 5L15-18','M0-41L7-27 0-13-7-27ZM-1 37Q-33 34-36 12Q-12 12-1 37M1 37Q32 34 36 12Q11 12 1 37'],
  29:[fire,'flare','M-34 38Q-59 16-35-17Q-33 7-22 4M33 38Q63 6 37-32Q43-2 22 1','M0 43Q-35 20-12-7Q8-24-4-50Q28-29 13-6L26-18Q39 17 0 43'],
  30:[ice,'fan','M-45-33Q-32-2-2 4L5 24M4 6Q38-8 48-40M-6 5L0-21L11-18','M0 9Q-34 22-55-21Q-42-9-26-12ZM5 9Q44 17 55-27Q38-8 27-15ZM0 16L-10 44 4 29 13 44Z'],
  31:[violet,'dash','M-37-23A43 43 0 0 1 27-36M42 4A42 42 0 0 1-15 40','M-32 26Q-20-18 0-44L-15 7ZM-14 36Q2-20 24-38L4 5ZM11 32Q26-12 43-18L25 11Z'],
  32:[ice,'turn','M-52 12Q-16 64 32 20T16-41M-28-15Q-18-35 5-26L29-40L19-23L41-10L13-1Q-27-7-13 20M16-15L22-13','M-44-36Q-55-5-19 4Q-2 10-6 33Q-61 11-44-36M-2-28L-32-45-22-24Z'],
  33:[jade,'ring','M0-44L38-23V23L0 44-38 23V-23ZM0-20L18-10V10L0 20-18 10V-10ZM0-20V-44M18-10L38-23M18 10L38 23M0 20V44M-18 10L-38 23M-18-10L-38-23','M0-11L9 0 0 11-9 0Z'],
  34:[gold,'rise','M-39 12V-8L-13-27L15-7V12M-4-13L17-34L43-13V12M-46 23Q-2 44 46 23','M-35-12L-12-39L20-10L-12-24ZM-18-1H-7V11H-18ZM20-8H31V7H20Z'],
  35:[violet,'turn','M-31 33C-63-8-17-18-32-42M32 31C57 1 12-13 34-41','M0-40Q24-16 13 0Q-9 22 9 45Q-28 24-14-1Z'],
  36:[fire,'fan','M0 46Q-13 4 0-41Q15-4 0 46','M0 23L-45 1-54-37-21-10-29-41 0-3L32-42 20-9 54-37 44 2Z'],
  37:[ice,'ring','M0-46L12-27 0-16-12-27ZM0-16V-5','M-12-46Q0-67 12-46L0-52Z',9],
  38:[fire,'flare','M-26 42Q-53 17-29-10L-31 11Q-5-15-9-44M15 38Q42 12 27-17','M-13 41L-9 9-19 13L21-52 9-8 25-16Z'],
  39:[ice,'fall','M0 0V-49M-15-32L0-21 15-32M-8-39L0-34 8-39','M0-58L-5-45 0-39 5-45Z',6],
  40:[jade,'dash','M-53-24Q-20-51 48-6M-37 36Q8 1 53 16','M-57 8Q-18-31 44-5Q-4-18-57 8M53 2Q9 38-47 28Q14 48 53 2'],
  41:[violet,'fall','M0-55L-13-30 7-31-4-12M-10-53L-20-37','M-13-15L-2-30 14-23 3-5Z',4],
  42:[rose,'turn','M-46 0A46 46 0 1 0 46 0M-25-33L0-44 25-33','M-22-22Q20-16 31 18Q13 46-25 29Q7 33-22-22'],
  43:[gold,'ring','M0-19L0-53M-6-22L0-14 6-22','M-3-30L0-60 3-30Z',12],
  51:[fire,'rise','M-7 46Q-47 13-16-8M3 49Q41 13 17-9M0 22L0-30L10-28','M0 14Q-48 0-53-48L-26-20-31-49 0-7 35-50 27-21 54-46Q46-2 0 14M0 16L-12 48 0 36 14 49Z'],
  52:[gold,'dash','M-45-4L-48-36-22-22M45-4L48-36 22-22M-27 14L-13 36 0 42 16 36 30 14','M-35-12L-9-5-15 2ZM35-12L9-5 15 2ZM-9 9H9L0 19ZM-18-36L-4-30 0-17 5-30 19-36Z'],
  53:[ice,'rise','M0-54V-37M-9-24V-12M9-24V-12M-17-4V9M17-4V9M-24 17V31M24 17V31M-43 39Q-2 29 43 39','M-23-23L0-41 23-23ZM-34-4L0-20 34-4ZM-47 17L0-1 47 17ZM-6 32V23H6V32Z'],
  54:[gold,'fan','M0 0Q-22-19 0-49Q22-19 0 0M0 0L0-35','M0-11Q-16-23-2-41L3-29Z',8],
  55:[fire,'fall','M-21-44L21-44V37L0 48-21 37ZM-10-29L10-29M-14 27H14M-34-32V-9M32 2V40','M-6-22H9L2-7H14L-10 21-3 1H-14Z'],
  56:[ice,'ring','M-34 22Q-57-7-29-36M34 22Q57-7 29-36M-30 29Q0 53 30 29','M0-49C-6-26-40 6-13 22Q0 32 14 22C41 6 8-28 0-49'],
  57:[jade,'rise','M-41 45Q-4 16 13-46M-28 35L-36 4M-9 12L27 5M3-15L-9-33','M-25 34Q-7 12 41 18Q15 34-25 34M-8 13Q-37-8-27-42L-8 13M5-14Q20-41 51-35L5-14'],
  58:[fire,'turn','M-4-17Q-29-36 0-53L10-33 4-17M0-10V-23','M-2-29Q14-33 5-54Q30-32-2-29',7],
  59:[ice,'fall','M0-16L0-50M-12-39L0-27 12-39M-16-16L0-23 16-16','M0-27L-7-47 0-58 7-47Z',5],
  60:[jade,'rise','M0 43Q-4-5 14-38M0 43Q11 35 32 43M-2 33L-27 43M-2 29L-29 7M5-6L31-17','M-3 23Q-47 16-42-19Q-17-19-3 23M7-10Q12-46 48-42Q37-9 7-10M-1-12Q-25-24-13-50Z'],
  61:[gold,'flare','M0-17L-7-27 2-46 7-27Z','M0-24L-4-37 0-59 4-37Z',8],
  62:[gold,'turn','M-32 41C-53 0 61 26 31-23L13-31 3-48 2-31-22-39-16-19-34-7-6-6 14-13M-9-23L-2-19M-8-6Q-49-4-52 14','M-30 43Q-19 13 45 12Q11 21 1 46L-5 31Z'],
  63:[ice,'turn','M-19-38H19L15-20-14 19-18 38H18L14 19-15-20ZM-25-46H25M-25 46H25','M-11-29H11L0-9ZM-11 31H11L0 19Z'],
  68:[jade,'dash','M-50 26L13-39M-40 36L48-13','M-55 38L47-46 28-10Z'],
  69:[pearl,'dash','M-52 0H42M-39-18H30M-39 18H30','M56 0L30-10 36 0 30 10ZM44-18L22-24 29-18 22-12ZM44 18L22 12 29 18 22 24Z'],
  70:[violet,'fall','M-24-40L18-40-14-22 33-15-13 9 21 23-24 36M-37-28L-46-2 1-5','M16-51L-13-8 3-12-10 48 27-21 5-17Z'],
  71:[rose,'turn','M-34 39L27-43M-27 37L36-43','M-46-12Q-9-60 44-39L46-19Q-11-42-46-12'],
  72:[jade,'fan','M-3-4Q-34-17-11-36Q7-53 13-26Q21-8 0 0','M0-6Q-20-25 0-35Q16-24 0-6',5],
  73:[ice,'rise','M-51 32Q-24 18 6 32T52 31M-49 42Q-18 31 7 42T49 40','M0-54L-11-21-3-25-3 17H3V-25L11-21ZM-37-9Q-33 18-5 22Q-44 33-37-9M37-9Q33 18 5 22Q44 33 37-9'],
  85:[fire,'fan','M0 35L-55-14Q0-68 55-14L0 35M0 35L-22-33M0 35L22-33','M0 21Q-23 2-6-17L-3-6Q9-12 5-33Q24-8 0 21'],
  86:[jade,'rise','M-20-42H22V43L0 30-20 43ZM-9-30H11M-38 4L-26-6M29-2L40-14','M-8 24Q-21-4 11-20Q22 11-8 24'],
  87:[ice,'ring','M-32 8Q-21 1-22-13A22 22 0 0 1 22-13Q21 1 32 8ZM-4-36V-47H4V-36M-43-16Q-56 3-39 20M43-16Q56 3 39 20M-34 27Q0 44 34 27','M-7 11H7A7 7 0 0 1-7 11M-25 36Q0 47 25 36L0 49Z']
 };
 // Emblems of defensive garments, keepsakes and relics are only shown on the equipment card.
 const ornaments={
   6:'M-21-9L-5-28 16-14M-23 3L-4-16 20-3M-21 16L0-3 23 10',
   7:'M0 0Q-17-6-14-26L0-40 14-26Q17-6 0 0M0 0V-34',
   8:'M0-5Q-24-28 0-38Q24-28 0-5M0-8V-28',
   9:'M0-10L-16-22-11-35 11-35 16-22ZM0-10V0',
   10:'M-18-28C12-42 26-19 12-13S-4-19 3-23M-16-12Q-5-7 0-11',
   11:'M-17-34Q-15-7 0-4Q15-7 17-34L0-23ZM0-6L-3-18 0-14 3-18Z',
   12:'M0 0L-11-21 0-33 11-21ZM0-10L-7-27 7-27Z',
   13:'M-10-9L-15-27 0-42 15-27 10-9ZM-15-27H15M0-9L-6-27 0-42 6-27Z',
   14:'M0 0L-7-42M-4-22Q17-23 12-38L-4-22M-4-11L-23-20',
   15:'M0-7C-44-28 12-62 7-23C4-5-15-22 0-27',
   16:'M-13-14Q-11-33 0-34Q11-33 13-14ZM-2-13V-8M0-38V-34',
   17:'M0 0L-11-19 0-43 13-21ZM0-4L-4-17 0-43',
   18:'M-7-4L-13-31 0-23 13-31 7-4ZM0-23V-42',
   19:'M8-39A20 20 0 1 0 16-10Q-11-18 8-39',
   20:'M0-4Q-24-18 0-41Q24-18 0-4M0-16L-5-24 0-29 5-24Z',
   21:'M-16-29A16 16 0 0 1 16-29M-19-21Q-12-3 0-16Q11-3 18-21',
   22:'M-14-22A14 14 0 1 1 14-22A14 14 0 0 1-14-22M-7-19L4-30M0-9V0',
   23:'M-18-23Q0-5 18-23M0-15V-6M0-24C-20-33 14-34-1-45',
   24:'M-9-5V-39L17-30-9-18M-2-31L6-29',
   25:'M-14-24Q-10-8 0-5Q10-8 14-24ZM0-23Q-9-30 3-44Q11-29 0-23',
   26:'M-18-30L-8-10 13-26 0-38-18-30M-6-22L4-23',
   27:'M0-11C-14-11-17-21-6-27Q-10-39 0-39Q10-39 6-27C17-21 14-11 0-11M-7-27H7',
   44:'M-5-4Q-22-28 7-41L10-19 4-24 4-10ZM-6-3L3-27',
   45:'M-13-33H13L8-18 0-11-8-18ZM0-33V-12',
   46:'M-7-3Q-14-17-7-32L9-39 0-19 7-24Q8-10-7-3',
   47:'M0 0L-15-25-9-42 0-34 9-42 15-25ZM0 0V-34',
   48:'M-15-24A15 15 0 1 1 15-24A15 15 0 1 1-15-24M-5-29H5V-19H-5Z',
   49:'M-14-19L-6-14 0-38 6-14 14-19M0-11L-6-4H6Z',
   50:'M0-8Q-26-1-17-29Q-3-30 0-8Q5-43 20-32Q30-10 0-8',
   64:'M0 0Q-18-9 0-35Q18-9 0 0M-1-10L0-16',
   65:'M-14-30Q3-47 12-30T0-18Q-12-22-2-28M-9-10H12',
   66:'M-14-32L7-17 13-32 0-41M-4-7L5-14 6-6',
   67:'M-17-20H17M-14-23A14 14 0 0 1 14-23M-9-14Q0-3 9-14',
   74:'M0-5L-18-30Q-4-27 0-5Q1-34 15-41Q14-15 0-5',
   75:'M-13-34L5-6M-4-39L12-14M-15-18L5-34M-3-13L12-26',
   76:'M-14-19Q-18-32-4-30Q5-47 13-26Q25-17 3-15H-8',
   77:'M-14-25L0-37 14-25 9-10H-9ZM0-37V-10',
   78:'M-21-19Q0-42 21-19Q0 4-21-19M-6-19A6 6 0 1 0 6-19A6 6 0 0 0-6-19',
   79:'M-16-10V-34H8V-16H-5V-24H17V-9',
   80:'M-16-27L-8-36 0-26 8-36 16-27 7-10H-7Z',
   81:'M-16-10L0-28 16-10M-9-27A11 11 0 0 1 9-27',
   82:'M-18-28L0-35 18-28Q18-13 0-5Q-18-13-18-28M0-32V-10',
   83:'M-17-9L-13-32 0-26 14-34 18-13 5-7-6-15ZM0-26L-6-15',
   84:'M-14-10V-36H14V-10ZM-8-28H7L-8-16H8'
 };
 const hues=[jade,gold,ice,pearl,rose,violet];
 // A static inventory illustration. The cast itself is a bamboo shoot, not the blade.
 function bambooBlade(){
   return `<svg class="bambooBlade" aria-hidden="true" viewBox="0 0 100 100" stroke-linejoin="round">
    <path fill="#397c65" d="M9 71Q7 42 40 18Q16 41 9 71M20 53Q27 27 65 12Q32 32 20 53M46 84Q71 69 78 47Q78 71 46 84"/>
    <g transform="translate(50 50) rotate(44)" stroke="#112630" stroke-width="2">
     <path fill="#e5fff2" d="M-7-26L-6 40 0 61 6 40 7-26Z"/>
     <path fill="#68d3b5" stroke="none" d="M0-25L0 55 5 39 6-25Z"/>
     <path stroke="#247c75" d="M0-22V36"/>
     <path stroke="#ffdf85" fill="#174b42" d="M-4-52H4V-24H-4Z"/>
     <path stroke="#d1ffe1" d="M-3-48L3-44-3-40 3-36-3-32"/>
     <path fill="#e9a847" stroke="#fff2ab" d="M0-60L6-54 3-49H-3L-6-54ZM-21-33Q-13-27 0-30Q13-27 21-33Q19-23 7-21L0-13-7-21Q-19-23-21-33Z"/>
     <path fill="#116b5e" stroke="#fffabd" d="M0-34L7-26 0-18-7-26Z"/>
     <path stroke="#ebca7a" fill="none" d="M4-54Q17-50 23-28"/>
     <path stroke="#a7f997" fill="#39b585" d="M23-31Q19-17 39-7L33-18 42-13Q37-26 23-31ZM-10-23Q-25-20-23-6Q-19-14-10-23Z"/>
    </g>
    <path fill="#fff9bf" d="M26 15L28 23 36 25 28 27 26 35 24 27 16 25 24 23ZM63 63L65 69 71 71 65 73 63 79 61 73 55 71 61 69Z"/>
   </svg>`
 }
 function bamboo(){
   return `<g class="bamboo39">
    <path fill="#2a9273" stroke="#afffd6" stroke-width="2" d="M-24 45L-18 13-13 1-8-22 7-51 4-20-1 3-6 14-12 46Z"/>
    <path stroke="#caffce" stroke-width="3" d="M-18 41L-13 14M-10 6L-3-17M0-25L6-45"/>
    <path stroke="#ffde8b" stroke-width="4" d="M-20 9L-4 13M-10-22L6-19"/>
    <g class="leaves39" stroke="#beffd4" stroke-width="1.7" fill="#56df9e">
     <path d="M-6 9Q21-24 54-12Q32-10-6 9M4 6Q34 0 43 25Q27 11 4 6"/>
     <path d="M-4-14Q-35-14-42-42Q-30-30-4-14M-9-12Q-29-18-48 3Q-28-5-9-12"/>
     <path fill="#cbffc0" d="M7-21Q14-43 36-45Q16-30 7-21"/>
    </g>
    <path fill="#ffdc88" d="M-55 20Q-36 41 27 31L6 38Q35 39 55 20Q42 51-22 44L-4 41Q-47 40-55 20"/>
   </g>`
 }
 function badge(id){
   return TechniqueArt.tile(ink(id)[0],motif(id))
 }
 function border(){
   return `<g class="rim39" fill="none">
    <circle r="64" stroke="currentColor" opacity=".45" stroke-width="1.5"/>
    <circle r="69" stroke="#e6bf77" stroke-width="2.2" stroke-dasharray="68 14 9 17.39" transform="rotate(-28)"/>
    <path fill="#ffe299" d="M0-76L5-68 0-61-5-68ZM0 76L5 68 0 61-5 68ZM-74 0L-68-4-62 0-68 4ZM74 0L68-4 62 0 68 4Z"/>
   </g><g class="gust39" fill="currentColor">
    <path d="M-52 24Q-69-20-18-54Q-61-16-52 24M52-24Q69 20 18 54Q61 16 52-24"/>
   </g>`
 }
 function ink(id){
   if(designs[id])return designs[id];
   if(Companions.isNew(id))return Companions.ink(id);
   if(id>=88)return TechniqueArt.effect(Heirlooms.effect(id));
   return [hues[id%6],'turn',ornaments[id],'',3+id%4]
 }
 function motif(id,heal=false){
   const design=ink(id),[color,motion,path,fill,n=1]=design;
   const inked=id===0?bamboo():id>=88&&!Companions.isNew(id)?TechniqueArt.paint(design):'<path d="'+path+'" stroke="'+color+'" stroke-width="4.5" fill="none"/>'+(fill?'<path d="'+fill+'" fill="'+color+'" stroke="#fff5d8" stroke-width="2"/>':'');
   const circle=n>1?'<circle r="12" fill="#171a31" stroke="'+color+'" stroke-width="2"/><circle r="6" fill="'+color+'"/>':'';
   return `<g class="insignia39 ${motion}39" fill="none" stroke-linejoin="round" stroke-linecap="round">
     ${Array.from({length:n},(_,k)=>'<g transform="rotate('+k*360/n+')">'+inked+'</g>').join('')}${circle}
     ${heal?'<path d="M-4-7V-16H4V-7H13V1H4V10H-4V1H-13V-7Z" fill="#a1ffd1" stroke="#18352c" stroke-width="2"/>':''}
   </g>`
 }
 function card(id){
   const it=Gear.items[id],active=id>=88||!!designs[id],title=active?'Xem chiêu':'Xem hoa văn';
   const [color]=ink(id);
   const isBound=[4,6,7].includes(it[1]);
   const face=id>=83?Gear.gem(0,id):isBound?Avatar24.emblem(id):'';
   return `<button type="button" data-do="gearShow:${id}" class="show39" aria-label="${title} · ${it[0]}" style="--tint39:${color}">
      <span class="art39" aria-hidden="true"><svg class="glyph39" viewBox="-76 -76 152 152">
       ${border()}${motif(id)}
      </svg>${face?'<span class="figure39">'+face+'</span>':''}</span>
      <span>${title} ↻</span></button>`
 }
 function replay(button){
   if(!button)return;
   if(FxQuality.tier()==='low'){
     button.classList.remove('playing39');
     button.classList.toggle('still39');
     return
   }
   button.classList.remove('still39','playing39');void button.offsetWidth;button.classList.add('playing39')
 }
 function companionMark(branch,heal){
   if(branch==='fang'&&!heal)return '<g class="fang39" fill="#ff963b" stroke="#fff2a8" stroke-width="2"><path d="M-62 -50Q-33 -32 -38 43Q-43 -18 -62 -50ZM62 -50Q33 -32 38 43Q43 -18 62 -50Z"/><path d="M-70 -20L-52 -7L-48 18ZM70 -20L52 -7L48 18Z"/></g>';
   if(branch==='guard'&&heal)return '<g class="guard39" fill="#39da9e" stroke="#c1ffe4" stroke-width="2"><path d="M0 51Q-54 42 -54 -16Q-36 21 0 51Q36 21 54 -16Q54 42 0 51Z"/><path d="M-47 -29Q-29 -50 -9 -46Q-33 -40 -47 -29ZM47 -29Q29 -50 9 -46Q33 -40 47 -29ZM0 -54L5 -46L0 -38L-5 -46Z"/></g>';
   return ''
 }
 function cast(stage,moving,id,x,y,heal=false,branch=''){
   if(!designs[id]&&!(id>=88&&Gear.items[id])||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const [color]=ink(id);
   const target=moving.querySelector('.a28-step,.a28-leap,.a28-orbit');
   const effect=document.createElementNS('http://www.w3.org/2000/svg','g');
   effect.setAttribute('class','cast39');
   effect.dataset.art=id;
   const pet=moving.classList.contains('a28-pet');
   effect.setAttribute('transform','translate('+(pet&&!heal?389:x)+' '+y+')'+(pet?' scale(.65)':''));
   effect.style.color=color;
   const mark=companionMark(branch,heal);
   effect.innerHTML=`<g class="flash39">
    <circle class="wave39" r="54" stroke="currentColor" stroke-width="1.6" fill="none" stroke-dasharray="56 9 14 6"/>
    ${Array.from({length:9},(_,i)=>'<g transform="rotate('+(40*i+9)+')"><path class="ray39" d="M-2-52L0-'+(i%2?63:76)+' 2-52Z" fill="currentColor"/></g>').join('')}
    ${mark?'<g transform="scale(.7)">'+motif(id,heal)+'</g>'+mark:motif(id,heal)}</g>`;
   if(pet)moving.prepend(effect);else moving.append(effect);
   if(target)moving.style.setProperty('--tint39',color);
   effect.addEventListener('animationend',e=>{if(e.target.classList.contains('flash39'))effect.remove()})
 }
 function icon(id){
   return designs[id]||id>=88&&Gear.items[id]?'<g transform="scale(.68)">'+motif(id)+'</g>':''
 }
 return {cast,card,replay,icon,bambooBlade,badge}
})();

'use strict';
// Shared silhouettes for the skill list, the equipment preview and the actual cast.
// Coordinates are centred on the signature's origin. The gold inlay stays legible at 36px.
const TechniqueArt=(()=>{
 const jade='#79f3bd',ice='#87e3ff',gold='#ffca66',fire='#ff815c',violet='#c4a1ff',rose='#ff95b6';
 const shapes={
  breath:[jade,'ring','M-46 7C-57-38-8-62 33-36Q-25-52-34 2Q-37 26-15 35Q-40 32-46 7M42-20C75 38-15 72-39 29Q26 61 42-20','M0-31L9-9 28 0 9 8 0 30-9 8-27 0-9-9Z'],
  guard:[ice,'rise','M0-51Q21-35 44-34Q43 25 0 52Q-43 25-44-34Q-21-35 0-51M0-36V38Q29 13 31-23Z','M0-24L15 0 0 22-15 0Z'],
  realm:[violet,'ring','M-46 26V-26L0-53 46-26V26L0 53ZM-34 18L0 39 34 18V-18L0-39-34-18Z','M0-32L9-9 25 0 9 9 0 32-9 9-25 0-9-9Z'],
  pursuit:[rose,'dash','M-50 38L20-35 49-46 39-16-36 48 14-13ZM-43 10L-19-33 5-36ZM-9 42L38 8 30 34Z','M-36 30L28-27-8 14ZM31-29L44-40 39-24Z'],
  sky:[gold,'fall','M0-55L9-32 5 34 0 51-5 34-9-32ZM-33-37L-19-20-11 34-29 9ZM33-37L19-20 11 34 29 9ZM-52-15L-37-5-25 29ZM52-15L37-5 25 29Z','M-31 18L0 30 31 18 14 34 0 39-14 34ZM0-45L4-28 0 10-4-28Z'],
  edge:[ice,'dash','M-29 14L24-40 50-50 40-25-14 29ZM-51-4Q-27-28-4-24ZM7 46Q43 16 48-6Q48 31 7 46','M-47 8L-24 16-13 26-6 48-23 35-29 29-44 48-51 41-33 22ZM-16 16L39-38-5 12Z'],
  blaze:[fire,'flare','M0 51C-55 39-47-3-28-22Q-30-4-20 1Q0-18-9-54Q23-42 21-7L34-22Q60 26 0 51','M0 45Q-24 35-16 11L-9 20 6-19Q34 26 0 45'],
  quake:[gold,'rise','M-42-19L-24-44 14-43 40-22 29 11 12 23-24 17ZM-50 22L-18 30-2 50ZM48 16L25 43 6 50Z','M-25-25L-8-31-4-7-13 2ZM1-32L19-27 14 1 4-6Z'],
  rune:[jade,'fall','M-27-48H27V32L0 51-27 32ZM-19-37V26L0 40 19 26V-37Z','M-13-29H13L2-8H15L-9 25-3 3H-16L-5-18H-13Z'],
  music:[rose,'ring','M-54-17Q-22-34 7-21T54-22Q39-2 6-12T-54-17M-52 8Q-23-9 6 2T52 2Q31 20 6 11T-52 8M-44 34Q-24 19 5 26T43 25Q32 43 4 36T-44 34','M-3-44L26-34 24-21 5-29V14C4 37-28 33-24 17Q-22 6-3 7Z'],
  shadow:[violet,'turn','M16-51C-51-43-56 40 6 50Q-30 24 16-51M-9 12Q36 3 48-35Q56 26-9 36Z','M-8 3L10-30 39-38 21-6ZM6-5L23-24 14-8Z'],
  gate:[gold,'ring','M-44-19L-19-44H19L44-19V19L19 44H-19L-44 19ZM-32-13V13L-13 32H13L32 13V-13L13-32H-13Z','M0-25L23 0 0 25-23 0ZM0-11L-10 0 0 11 10 0Z'],
  twin:[ice,'fan','M-49-43L-21-23-6-30-11 5-32 21-49 0-38-4ZM49-43L21-23 6-30 11 5 32 21 49 0 38-4Z','M-39-13L-17-6-24 3ZM39-13L17-6 24 3ZM0 2L14 24 0 49-14 24Z'],
  thunder:[violet,'fall','M7-53L-39 9-11 7-21 52 41-18 9-14 26-53Z','M6-38L-21 0 2-4-11 33 24-10 0-5Z'],
  butterfly:[rose,'fan','M-4 2Q-13-32-50-40Q-58-3-30 4Q-55 24-26 43Q-8 36-4 2M4 2Q13-32 50-40Q58-3 30 4Q55 24 26 43Q8 36 4 2','M0-19L6 3 0 35-6 3ZM-40-24L-17-4-34-9ZM40-24L17-4 34-9Z'],
  lotus:[jade,'rise','M0 36Q-52 32-52-12Q-33-12-16 4Q-22-25 0-50Q22-25 16 4Q33-12 52-12Q52 32 0 36','M0 26Q-15 3 0-30Q15 3 0 26M-42 1L-10 26Q-29 24-42 1M42 1L10 26Q29 24 42 1'],
  moon:[rose,'turn','M14-50C-59-48-62 55 21 47Q46 44 51 11Q-15 39 14-50','M25-38L32-23 48-16 32-10 25 6 19-10 4-16 19-23Z'],
  wind:[jade,'dash','M-55 9Q-7-46 49-29Q5-28-55 9M-41 25Q16-11 54-5C25 3 14 35-13 43L11 15Z','M-33 11L34-18-4 7Z']
 };
 const levels=[null,'breath','guard',null,'realm','pursuit','sky'];
 const branches=['edge','blaze','quake','rune','music','shadow','gate','twin','thunder','butterfly'];
 const effects={brace:'guard',incense:'lotus',blood:'moon',undertow:'wind',shell:'gate',shatter:'quake',rewind:'realm',sunlight:'sky',plume:'butterfly',leap:'pursuit',slash:'edge',siphon:'shadow',guard:'guard',mend:'lotus',ember:'blaze',venom:'rune',charge:'breath',echo:'music',retort:'thunder',rush:'wind'};
 function paint([color,,body,light]){
   return `<path d="${body}" fill="${color}" fill-rule="evenodd" stroke="#ffefbe" stroke-width="1.8"/>
    <path d="${light}" fill="#fff0ac" fill-rule="evenodd" stroke="#462e27" stroke-width="2"/>`
 }
 function tile(color,content){
   return `<svg class="techniqueArt" viewBox="-62 -62 124 124" aria-hidden="true" style="--ink:${color}" stroke-linejoin="round">
    <g class="techniqueInk">${content}</g></svg>`
 }
 function art(level,path){
   const shape=shapes[level===3?branches[path]||branches[0]:levels[level]];
   return tile(shape[0],paint(shape))
 }
 return {art,tile,paint,effect:key=>shapes[effects[key]]}
})();

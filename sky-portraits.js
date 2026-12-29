'use strict';
// The board and the dossier share the same drawing. Minis crop to the face.
const SkyPortraits=(()=>{
 const ink='#171722',gold='#ffdc90',light='#fff4da';
 const path=(d,fill=ink)=>`<path fill="${fill}" d="${d}"/>`;
 const line=(d,stroke=gold,w=1)=>`<path fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" d="${d}"/>`;
 const dot=(x,y,r,fill=gold)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
 const move=(t,art)=>`<g transform="${t}">${art}</g>`;
 const repeat=(n,draw)=>Array.from({length:n},(_,j)=>draw(j)).join('');
 const mirror=art=>move('translate(180 0) scale(-1 1)',art);
 const flower=(x,y,size,color)=>move(`translate(${x} ${y}) scale(${size})`,repeat(5,j=>move(`rotate(${72*j})`,path('M0 1Q-10 -11 0 -11Q10 -11 0 1',color)))+dot(0,0,2));
 const star=(x,y,size)=>move(`translate(${x} ${y}) scale(${size})`,path('M0 -7L1 -1L5 0L1 1L0 7L-1 1L-5 0L-1 -1',light));
 const accent='var(--rivalAccent)',robe='var(--silk)',hair='var(--tress)',shade='var(--strand)';
 function landscape(i){
   const mountains=path('M-15 135L24 54L36 76L51 65L85 104L152 44L204 132V208H-15','#17223077');
   const scenes=[
    ()=>mountains+repeat(4,j=>move(`translate(${j*33-8} ${134+j*9})`,line('M0 0Q38 -12 75 0T148 0M8 4Q39 -6 70 3',accent))),
    ()=>repeat(8,j=>move(`translate(${j*26-18} ${(j*47)%63})`,path('M0 134Q29 95 18 68Q14 95 6 88Q22 43 32 34Q10 48 0 91L-2 76Q-21 103 0 134','#ed582d99'))),
    ()=>repeat(2,j=>move(`translate(${j*132+24} ${34+j*27})`,line('M0 -70V37M-8 -14H8M-8 14H8')+dot(0,0,14,'#ff9442')+path('M0 -13Q-12 0 0 13Q12 0 0 -13',gold))),
    ()=>repeat(24,j=>move(`rotate(${j*15} 90 76)`,line('M90 12L90 -20M87 8L90 13L93 8','#ffe9aa99'))),
    ()=>repeat(10,j=>star((j*61)%170,8+(j*29)%112,j%2?.7:1.1))+line('M14 40L61 95L123 66L160 18L136 11','#fbd1f376'),
    ()=>mountains+repeat(35,j=>dot(j*109%175,j*37%150,j%3*.6+.6,'#ffffffbe')),
    ()=>repeat(5,j=>move(`translate(${j*38} 0) rotate(${j*8-15})`,path('M0 -20H5V210H0M1 56Q18 27 36 29L1 58Q-11 28 -25 35L1 60M1 96Q-21 58 -31 74L0 99','#163931a8'))),
    ()=>mountains+repeat(4,j=>move(`translate(${j*13} ${32+j*19})`,line('M-40 12Q27 14 49 2T112 0T205 -9','#ffedceaf',j===0?3:1))),
    ()=>line('M184 4L148 26L122 26L93 45M149 25L146 44L128 59M124 26L111 8',ink,4)+repeat(7,j=>flower([151,140,118,109,143,162,128][j],[27,41,25,10,22,16,58][j],.42+j*.06,'#f6a3bc')),
    ()=>repeat(3,j=>move(`rotate(${j*23} 90 76)`,line('M90 0L166 76L90 152L14 76Z','#b2e2fcaa')))+repeat(8,j=>move(`rotate(${j*45} 90 76)`,star(90,7,1)))
   ];
   return `<g opacity=".55">${dot(90,76,61,accent)}</g>`+scenes[i]();
 }
 function features(i){
   const closed=i===3||i===6, fierce=[1,5,7].includes(i);
   const eye=closed?path('M66 73Q75 78 85 74Q74 81 66 73'):
    path('M67 72Q77 70 85 76Q73 82 67 72',light)+dot(77,75,3.5,robe)+dot(77,74,2)+dot(78,74,.95,light)+
    path(fierce?'M63 68L85 75L70 74Z':'M64 70Q80 71 85 76Q78 73 70 74Z');
   const brow=path(fierce?'M64 60L86 68L84 70L68 65Z':'M65 67Q73 61 85 67Q73 64 65 67');
   const mouth=['M83 93Q90 97 96 93Q90 100 83 93','M82 94L97 91L94 93Z','M84 93Q90 94 98 91Q92 96 84 93','M84 93Q90 92 97 94L89 95Z'][i%4];
   return eye+brow+mirror(eye+brow)+path('M90 76L87 86L92 87L89 85','#cc8b75')+path(mouth,'#923e42');
 }
 function face(i){
   const skin=[1,3,5,7].includes(i)?'#eab287':'#ffddbd';
   const jaw=[1,5,7,9].includes(i)?'L111 96L96 108H86L68 96L61 81':'Q117 93 90 109Q62 94 61 81';
   const base=dot(61,79,7,skin)+dot(119,79,7,skin)+path('M61 81C46 10 134 12 119 81'+jaw,skin)+
    path('M61 81C46 10 134 12 119 81L111 54Q92 67 68 58Q61 89 87 106Q67 95 61 81','#80332136');
   const marks=[
    path('M90 54L93 60L90 65L87 60',robe),
    line('M107 60L102 82','#9c5048',1.4),
    dot(102,82,1,ink),
    dot(90,63,2,'#a52e14'),
    flower(90,58,.35,'#9c3565'),
    path('M60 71L82 87L64 81M61 67L73 71L60 76','#943731'),
    dot(73,83,1,'#b06c48')+dot(77,81,.8,'#b06c48')+dot(81,83,.8,'#b06c48'),
    path('M83 94L121 85L122 91',ink)+line('M93 93L145 86',gold,2),
    line('M67 81L78 84M113 81L102 84','#c33b58',1.5),
    path('M58 64L122 61L121 79L59 82')+line('M59 67L121 64M62 79L119 76')+star(90,72,1)
   ];
   return base+features(i)+marks[i];
 }
 function locks(i){
   const knot=dot(93,23,17,hair)+path('M78 18Q87 1 106 18L92 13L99 19Q84 14 78 18',shade)+line('M75 26H111M78 29H107',gold,2);
   const pin=line('M39 26L125 43',gold,2)+dot(40,26,4,accent)+line('M40 27V60M45 28V49')+dot(40,62,3,accent);
   const silk=path('M57 38Q43 53 50 80Q49 119 22 126Q41 125 49 116Q33 141 -1 141Q46 157 79 112L79 45',hair);
   const crest=path('M72 32L67 11L82 23L90 4L98 23L113 11L108 32',gold)+path('M78 32L90 15L102 32',robe)+dot(90,27,3,accent);
   const ear=path('M56 58Q39 42 39 8Q70 14 75 41',hair)+path('M55 45L44 16L68 38','#ed95a5');
   const backs=[
    silk+mirror(silk)+knot,
    path('M90 38Q50 -4 36 44L10 101L36 73L31 115Q68 67 71 27',hair)+line('M58 30Q24 60 6 60M57 27Q39 72 4 84',accent,3),
    silk+knot,
    '',
    silk+mirror(silk)+dot(59,34,17,hair)+dot(121,34,17,hair),
    path('M68 44L45 24L49 45L32 41L44 69L35 72L58 110L123 104L139 68L133 70L144 42L127 51L129 25L104 38',hair),
    silk+mirror(silk)+repeat(2,j=>dot(62+56*j,33,18,hair)),
    path('M94 34Q120 1 175 22L160 28L204 44Q158 43 131 29Q143 45 169 51Q124 47 94 34',hair),
    silk+mirror(silk)+ear+mirror(ear),
    silk+mirror(silk)+knot
   ];
   const middle=path('M90 42Q80 56 62 60L64 86Q56 79 49 90Q53 72 52 56Q56 25 90 25Z',hair)+
    path('M86 35Q61 41 56 62Q56 41 86 35M82 45Q70 58 58 58L71 54Z',shade);
   const swept=path('M126 81Q116 49 110 48Q92 69 59 70L73 59L46 73L54 45Q91 5 122 38L136 83Z',hair)+
    path('M107 38Q81 59 62 59Q85 51 92 39L67 48Q84 32 107 38',shade);
   const fringe=path('M55 78L49 49L62 28L113 26L127 47L124 85L113 60L104 62L105 47L99 62L73 60L70 53L68 62L61 63',hair)+
    path('M66 42Q81 34 103 40L94 42L112 48L87 43L90 46L76 43L78 47',shade);
   const loose=path('M56 58Q69 73 58 106Q69 94 66 73Q74 101 53 122Q59 112 50 128Q59 97 54 79',hair);
   const crown=path('M53 62C48 9 132 8 127 62L90 40',hair);
   const front=[
    middle+mirror(middle)+loose+pin+flower(57,43,1,accent)+flower(47,49,.52,light),
    swept+path('M45 63L33 56L57 45L45 42L68 31L62 16L85 26L80 12L102 27L119 19L119 39L88 34L61 51L67 47',hair)+
      path('M102 42L88 70L103 56L87 85L95 60L66 72',hair)+line('M60 45L103 30M62 40L86 30',accent,1.5),
    middle+mirror(middle)+crest+mirror(loose),
    repeat(3,j=>dot(82+j*8,42,1.7,'#9d5734'))+line('M57 81Q47 104 63 91',gold,3),
    fringe+loose+mirror(loose)+pin+mirror(pin)+star(59,41,1.8)+star(121,41,1.8),
    path('M48 79L48 50L37 34L65 40L57 18L80 30L90 12L98 24L123 13L116 36L140 33L124 81L111 47L87 59L95 47L68 55L73 47L59 58L61 85',hair)+
      path('M66 32L84 39L79 28L96 37L115 24L104 43L73 49L82 43',shade),
    fringe+flower(57,36,1.1,light)+flower(45,45,.6,gold)+mirror(loose)+path('M115 37Q131 11 144 24Q137 43 115 37',accent),
    mirror(swept)+loose+path('M45 52Q88 24 130 49L131 60Q99 38 44 60',robe)+line('M46 56Q91 31 129 54'),
    middle+mirror(middle)+mirror(loose)+flower(125,53,.95,robe)+flower(132,64,.52,light)+line('M128 57L131 93M132 63L136 85',gold,2),
    middle+mirror(middle)+loose+mirror(loose)+crest+star(90,46,1.7)
   ];
   return backs[i]+(i===3?'':crown)+face(i)+front[i];
 }
 function costume(i){
   const collar=path('M70 102L116 173L101 184L58 116',light)+path('M113 101L61 189H82L126 117',accent)+
    line('M61 114L94 164M123 113L77 190',gold,2);
   const drape=path('M78 93L76 109L31 125L1 197H179L155 134L103 109L101 94',robe)+
    path('M78 94V110L89 137L104 110L101 96','#bd7956')+path('M17 163L61 113L56 166L74 196H19M139 140L132 174L144 195H183L159 150','#1013255e')+collar;
   const pauldron=path('M122 115L168 123L187 167L148 162L121 138','#252838')+line('M125 121L165 127L182 161L149 154L125 136M136 134L161 132L171 149L153 147',accent,2);
   const fan=path('M142 195L48 156Q80 75 178 101L157 195',light)+
    repeat(9,j=>move(`rotate(${j*10-66} 142 191)`,line('M142 191V99','#ab7434',1.6)))+
    path('M46 156Q78 69 180 99L177 109Q80 84 55 160',gold)+line('M85 141L120 119L136 121L165 110',ink,2)+flower(116,122,.73,robe)+flower(134,119,.54,robe);
   const scarf=path('M49 97Q87 137 130 94L127 125L82 152L58 135',robe)+line('M58 110Q88 142 124 112M68 133Q93 139 119 125',accent);
   const shawl=path('M14 187L26 139L15 136L45 120L35 112L73 106L70 120L62 116L84 164L67 151L82 182L44 148L53 166L29 155',light);
   const props=[
    ()=>line('M42 192L52 147L48 120M51 152L31 142',accent,2)+flower(49,133,1.5,accent)+flower(31,142,.75,light)+path('M45 164Q14 137 10 162Q19 177 45 164',robe),
    ()=>pauldron+scarf+path('M-8 83L59 197L76 193L0 76',light)+line('M-4 81L65 193',accent,5)+line('M20 185L81 146',gold,6),
    ()=>fan,
    ()=>path('M132 113L173 134L171 197H42Q111 157 132 113','#923726')+line('M138 118Q124 152 57 190M144 121Q123 165 70 191',gold,3)+
      repeat(14,j=>{const x=48+j*6,y=119+53*Math.sin(j*Math.PI/13);return dot(x,y,6,'#46222a')+dot(x-1,y-2,1.8,gold)}),
    ()=>line('M27 129L83 183L155 132M47 120L85 171L133 117',accent)+star(84,172,2.6)+star(57,135,1)+star(120,142,1.2),
    ()=>pauldron+mirror(pauldron)+shawl+mirror(shawl)+path('M90 131L102 145L90 160L78 145',gold)+dot(90,145,6,robe),
    ()=>path('M15 193Q29 141 5 101Q24 113 27 147Q47 117 67 120Q43 145 27 151L26 166Q47 137 59 145Q51 164 26 172L21 193',accent)+flower(38,158,1.1,light),
    ()=>scarf+line('M19 119L170 189','#583121',10)+line('M19 117L170 187',gold,5)+repeat(6,j=>dot(47+j*18,131+j*8,2,ink)),
    ()=>shawl+mirror(shawl)+flower(75,151,1.2,robe)+flower(62,163,.66,accent)+line('M73 158L69 193M78 157L80 183',gold,2),
    ()=>repeat(2,j=>move(`translate(${j*81+32} 121) rotate(${j?18:-18})`,path('M0 0H14V58H0',gold)+line('M2 5L12 14L2 24L12 29L6 35L6 18M3 39H11M5 45H9',ink,1.7)))+star(90,145,2)
   ];
   return [drape,props[i]()];
 }
 // The same hair, accessories and palette are used on the map, in the profile and in combat.
 function palette(n){
   const r=SkyRoster.row(n);
   if(!r)return '';
   return ' style="--silk:'+r.silk+';--tress:'+r.tress+';--rivalAccent:'+r.accent+';--strand:'+r.strand+';--skyInk:#152733"'
 }
 function bust(n){
   const row=SkyRoster.row(n),i=row?.hair??n;
   const [body,prop]=costume(row?.item??n);
   const portrait=body+move(`rotate(${[-8,8,4,0,-5,-3,9,-9,6,0][i]} 90 103)`,locks(i))+prop;
   return [1,4,7,9].includes(i)?mirror(portrait):portrait;
 }
 function art(i,mini){
   const crop=mini?'32 15 116 116':'0 0 180 190';
   return `<svg aria-hidden="true" viewBox="${crop}">${landscape(SkyRoster.path(i))}${bust(i)}</svg>`;
 }
 const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 function hero(npc,name,subtitle){
   return `<div class="skyScroll p${npc}"${palette(npc)}>${art(npc,false)}<div class="skyInscription"><strong>${escape(name)}</strong><span>${escape(subtitle)}</span></div></div>`;
 }
 const mini=npc=>`<span class="skyMedal p${npc}"${palette(npc)}>${art(npc,true)}</span>`;
 // Arena28 places the feet at y=220 and mirrors the whole enemy group.
 function fighter(i){
   const boots=path('M-14 176L-34 211L-41 219H-17L3 187L16 219H41L30 211L17 174','#101320')+
     line('M-32 209L-19 211M15 212L28 209',gold,2);
   const skirt=path('M-22 141Q-29 173 -58 196L-27 202L-12 197L30 211L45 202L23 142',robe)+
     path('M-56 196Q-23 186 -10 156L-18 190L-7 184L19 204L-16 198','#13182d77')+
     path('M10 152L21 154L41 201L34 205',accent)+line('M-52 194L-27 199L-12 194L30 207L41 201',gold,1.5);
   const arms=path('M-19 121Q-41 143 -51 172L-33 183L-10 143M20 124L50 131L41 172L17 154',robe)+
     path('M-53 174L-49 166L-32 175L-34 183M45 130L51 131L42 174L36 170',accent)+dot(53,136,5,'#fed2a4')+dot(-47,181,5,'#fed2a4');
   const sash=path('M-24 149L25 146L26 157L-24 160',ink)+line('M-24 151L25 148M-24 158L26 155',gold)+
     path('M-8 155L0 146L8 154L0 162',gold)+dot(0,154,3,robe)+line('M0 159L-6 180',accent,2)+dot(-6,180,2);
   const tail=path('M-13 167Q-73 154 -66 87Q-91 136 -70 173L-80 166Q-66 201 -19 187',hair);
   const token=[flower(56,117,1,accent),path('M49 135L68 65L73 83L55 135',light)+line('M40 128L65 132',gold,4),
     dot(55,117,8,gold),star(55,114,1.8),star(54,110,2)+star(66,118,.8),
     line('M45 192L63 98',ink,4)+path('M55 102L68 67L70 105',accent),
     path('M51 126Q48 94 72 95Q72 112 51 126',accent),
     line('M45 170L66 87',gold,4),flower(54,117,1.1,accent),star(54,110,2)+line('M54 95L69 110L54 125L39 110Z',accent)];
   const upper=move('translate(-41 66) scale(.46)',bust(i));
   return `<g class="skyFighter p${i}"${palette(i)}>${boots}${i===8?tail:''}${skirt+arms+upper+sash+token[SkyRoster.row(i)?.item??i]}</g>`;
 }
 return {hero,mini,fighter,palette};
})();



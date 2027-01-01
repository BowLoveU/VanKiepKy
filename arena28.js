'use strict';
const Arena28=(()=>{
 // Each fighter faces right in its own half of the same coordinate space.
 const landscape=`<svg class="a28-land" viewBox="0 0 480 280" preserveAspectRatio="none">
   <path fill="#48626b" d="M0 48L38 80 63 60 124 129 156 95 169 103 193 75 231 122 257 98 274 112 305 70 347 115 418 46 480 93V214H0Z"/>
   <path fill="#c8d7d0" opacity=".32" d="M131 124L156 95 169 103 193 75 219 107 195 89 189 99 186 93 169 113 158 105ZM281 107L305 70 342 109 307 83 296 100 298 91Z"/>
   <path fill="#314854" d="M0 107L49 71 120 124 146 115 217 151 280 125 295 128 333 105 355 116 423 66 480 90V224H0Z"/>
   <path fill="#b3c4bd" opacity=".21" d="M5 119Q238 151 366 113L328 128 479 110V174H0ZM113 110Q197 119 290 110L214 120Z"/>
   <path fill="#243643" d="M0 72L80 126 125 146 141 143 232 181 320 153 348 155 480 83V230H0Z"/>
   <path fill="#15212c" d="M0 99L36 139 58 142 92 171 163 187 287 197 417 154 480 119V280H0Z"/>
   <g fill="#111a24">${[9,24,42,64,424,451,473].map((x,i)=>`<path transform="translate(${x} 187) scale(${[1.4,.98,1.1,.67,.8,1,1.5][i]})" d="M-3 0V-26L-23 -22 -10 -36 -18 -34 -6 -51 -14 -49 -1 -78 13 -50 7 -51 20 -33 10 -35 24 -21 3 -26V0Z"/>`).join('')}</g>
   <path fill="#1f3039" d="M0 202Q198 186 480 199V280H0Z"/>
   <path fill="#101924" d="M0 232L86 241 158 238 126 251 289 263 402 232 480 234V280H0Z"/>
   <path fill="none" stroke="#d3c090" opacity=".32" d="M0 217L87 212 137 218 199 213M80 235L137 218M401 235L357 217 460 211M200 245L259 236 320 241"/>
  </svg>`;
 const terrace=`<g class="a28-terrace">
   <defs>
    <linearGradient id="jadeStone28" x2="0" y2="1">
     <stop stop-color="#54858b"/><stop offset=".43" stop-color="#244653"/><stop offset="1" stop-color="#102332"/>
    </linearGradient>
   </defs>
   <path fill="#091822" d="M-200 208H680V239L490 282H-10L-200 239Z"/>
   <path fill="url(#jadeStone28)" stroke="#94c7b9" d="M-200 208L80 192H400L680 208V226L490 269H-10L-200 226Z"/>
   <g transform="translate(240 225) scale(1 .17)" stroke="#ecd69d" fill="none">
    <circle r="196" stroke-width="3"/><circle r="188" stroke-width="5" stroke-dasharray="42 7"/>
    <circle r="154" stroke-width="2"/><circle r="84" stroke-width="5"/>
    ${Array.from({length:16},(_,i)=>`<path transform="rotate(${i*22.5})" d="M-14 -164H14M-14 -173H-3M3 -173H14M0 -150L14 -115 0 -85 -14 -115Z" stroke-width="4"/>`).join('')}
    <path fill="#b5dfcd" d="M0 -75A75 75 0 0 0 0 75A37.5 37.5 0 0 0 0 0A37.5 37.5 0 0 1 0 -75"/>
    <circle cy="-37" r="10" fill="#b5dfcd"/><circle cy="37" r="10" fill="#163340"/>
   </g>
  </g>`;
 function player(){
   const worn=s.pack.worn.slice();
   worn[5]=worn[7]=worn[8]=-1;
   return Avatar24.draw(worn,s.race||0,Gear.items)
    .replaceAll('silk24','arenaSilk28')
    .replace('<svg ','<svg x="-56" y="69" width="112" height="164.27" ');
 }
 function enemy(name,outfit){
   if(!outfit&&/lang\b|sói|hồ ly|thú|lộc|hổ|báo/i.test(name)){
     const deer=/lộc/i.test(name);
     const coat=deer?'#d4bb8b':/hồ ly/i.test(name)?'#409890':'#667590';
     return `<g fill="${coat}" stroke="#111625" stroke-width="2" stroke-linejoin="round">
      <path fill="#364355" d="M-38 179L-44 206 -58 220H-35L-12 181M29 183L24 220H41L36 211 49 178"/>
      <path d="M-39 160Q-65 156 -77 130Q-94 159 -66 175L-74 178Q-54 185 -39 176Z"/>
      <path d="M-42 163L-26 154 7 158 21 132 35 126 35 106 54 124 68 111 63 138 79 150 74 158 53 163 54 180 45 176 56 216 61 221H40L22 188 12 193 -13 188 -25 205 -15 221H-36L-46 195Z"/>
      <path fill="#e3e6df" stroke="none" d="M19 143L36 156 49 152 78 150 74 157 50 162 52 175 42 169 42 184 30 175 29 180 12 163 27 167Z"/>
      <path d="M42 137L56 141 52 145 46 143Z" fill="#ffb876"/><path d="M72 148L80 150 77 155Z"/>
      ${deer?'<path d="M49 130Q20 109 26 74M30 102L11 94 4 82M25 87L39 75M58 126L70 99 69 81M71 97L85 82" stroke="#f5d596" stroke-width="5" fill="none"/>':''}</g>`;
   }
   if(!outfit&&/hạc|ưng|nha tinh|điểu|chim/i.test(name)){
    return `<g fill="${/lửa/i.test(name)?'#db7950':'#8394ab'}" stroke="#1d1e30" stroke-width="2">
     <path d="M-12 154Q-9 87 34 67L31 90 45 78 32 135M-36 154L-82 200 0 175"/>
     <path d="M-62 161Q-6 159 26 123Q47 106 61 128L40 137Q12 193 -62 161Z"/>
     <path d="M12 152L-64 131 -49 128 -80 105 -63 106 -81 83Q-12 92 12 152Z"/>
     <path stroke="#d8dbca" stroke-width="3" fill="none" d="M-54 101L-11 132M-30 127L-4 145M15 172L8 192 22 190"/>
     <path fill="#ffc06c" d="M51 124L79 136 49 134Z"/><circle cx="43" cy="124" fill="#fff2cf" r="3"/></g>`;
   }
   if(!outfit&&/xà|long|ngư|rắn|giao/i.test(name)){
    return `<path d="M-78 156Q-73 206 26 196Q-96 172 21 125" fill="none" stroke="#4e9797" stroke-width="28" stroke-linecap="round"/>
     <path d="M-75 164Q-52 211 21 205Q-86 177 21 132" stroke="#f6db9e" stroke-width="6" fill="none"/>
     <path d="M-22 137L-44 99 5 107 -18 73 34 109 60 116 79 141 54 146 30 139 12 148Z" fill="#4e9797" stroke="#153448" stroke-width="2"/>
     <path d="M23 116L48 123 42 129ZM64 146L61 156 57 144Z" fill="#ffdd94"/>`;
   }
   if(!outfit&&/khôi|mộc nhân|cự thần|thạch/i.test(name)){
    return `<g stroke="#171827" stroke-width="4" fill="#95765e">
      <path d="M-31 169L-43 220H-16L0 178 16 220H44L33 169ZM-27 124L-46 152 -65 134 -51 111ZM42 131L71 109 75 141 54 157Z"/>
      <path d="M-48 111L-17 95 28 95 52 121 31 176H-29ZM-23 96L-18 66 31 66 36 96Z"/>
      <path d="M2 111L17 139 2 164 -14 139ZM0 79H32V86H4Z" fill="#ffce73"/></g>`;
   }
   const blossom=/đào/i.test(name),wood=/trúc|tùng/i.test(name);
   const cloak=outfit?.cloak||(blossom?'#bf6076':wood?'#428274':'#824353');
   const cap=outfit?.cap||'M-26 107L-31 78 -8 92 35 100 21 123 2 130Z';
   return `<g stroke="#161b2c" stroke-width="2" stroke-linejoin="round">
     <path d="M-34 214L-28 181H28L41 219H11L2 191 -12 220H-39Z" fill="#101527"/>
     <path d="M-25 124Q-37 95 -6 74Q28 72 36 111L22 129 37 139 56 177 36 176 48 206 14 213 0 173 -56 199 -35 167 -55 171Z" fill="${cloak}"/>
     <path d="${cap}" fill="#182032"/>
     <path d="M-12 100L33 105 12 115 9 123 4 109Z" fill="#f7d4a2"/>
     <path d="M-15 128L18 151 30 130M-21 157L27 154M-40 188L-17 174" stroke="#d6a765" fill="none" stroke-width="4"/>
     ${blossom||wood?`<path d="M-30 129L-53 94 -46 62M-48 99L-69 92M-51 80L-30 65" stroke="#6e4734" stroke-width="6" fill="none"/>
       <g fill="${wood?'#88ccac':'#ffa3b6'}" stroke="none">${[[-53,61],[-35,68],[-70,91],[-25,84],[35,92]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 0Q-21 -24 2 -10Q20 -25 10 0Q21 15 2 10Q-18 19 -10 2Z"/>`).join('')}</g>`:
       '<path d="M44 157L64 78 67 92 52 159Z" fill="#e1ecee"/><path d="M33 149L63 157M47 155L44 170" stroke="#e7c578" stroke-width="5"/>'}
     </g>`;
 }
 function strike(id){
   const slash='M-49 -57Q47 -26 18 48Q23 -23 -49 -57Z';
   const marks={
    0:'M-47 -56L17 48 11 11Z',
    1:'M-56 -45Q8 -14 11 43M-44 -51Q19 -21 22 27M-22 -49Q23 -29 30 4',
    2:slash,
    3:'M-44 -28Q-5 0 -44 28M-22 -40Q22 0 -22 40M0 -50Q43 0 0 50',
    4:'M7 -81L-13 -9H4L-14 43 30 -19 9 -17 31 -79',
    5:'M-49 -38Q44 -2 -26 46Q13 -4 -49 -38Z',
    38:'M-24 -73Q23 -34 9 -19L21 -26Q32 15 -14 46Q14 -1 -24 -73Z',
    39:'M-103 11L48 -6 -100 1M-58 19L4 6',
    40:slash+'M-49 44Q42 10 11 -52Q14 6 -49 44Z',
    41:'M-42 21L-7 -23 18 2 44 -58M-45 -53L-9 -27 -3 27 34 49',
    42:'M-74 -28Q34 -59 26 30Q16 -35 -74 -28Z',
    43:slash+'M-39 -66Q66 -18 21 46Q57 -16 -39 -66Z',
    claw:'M-33 -39L7 24M-15 -45L19 13M-46 -23L-9 34'
   };
   return `<path class="a28-cut" d="${marks[id]||slash}" fill="${[1,3,41,'claw'].includes(id)?'none':'#fff'}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
 }
 function fighter(side,figure,id){
   return `<g class="a28-${side}" transform="${side==='enemy'?'translate(480 0) scale(-1 1)':''}">
      <g class="a28-step"><ellipse cx="102" cy="222" rx="57" ry="6" fill="#080c19" opacity=".62"/>
       <path class="a28-wake" d="M97 136L-72 145 106 143ZM97 162L-116 167 94 170ZM76 184L-49 191 87 188Z" fill="#fff"/>
       <g transform="translate(102 0)"><g class="a28-model">${figure}</g></g>
      </g>
      <g transform="translate(345 158)">${strike(id)}
        <g class="a28-spark" fill="#fff"><circle r="10"/>
        ${Array.from({length:9},(_,i)=>`<path transform="rotate(${i*40})" d="M-2 -9L0 -${i%2?28:46} 3 -10Z"/>`).join('')}</g>
      </g></g>`;
 }
 function boundActors(b){
   return Gear.duels(b).map(({slot,id,foeId:enemyId},j)=>{
     function unit(actor,item,mirror){
       if(!Gear.items[item])return '';
       const x=j?165:36,y=j?64:145;
       return `<g class="a28-${actor}" transform="${mirror?'translate(480 0) scale(-1 1)':''}">
        <g transform="translate(${x} ${y})"><g class="a28-orbit" style="--dx:${330-x}px;--dy:${155-y}px">
         <g transform="scale(.83)" data-worn="${slot}" data-item="${item}"><title>${Gear.items[item][0]}</title>${Avatar24.charm(item)}</g>
        </g></g>
        <g transform="translate(350 155)">${strike(j?4:3)}<circle class="a28-spark" r="36" stroke="#ffe2a2" stroke-width="5"/></g>
       </g>`
     }
     return unit(j?'khi':'bao',id,false)+unit(j?'enemyKhi':'enemyBao',enemyId,true)
   }).join('')
 }
 function draw(b){
   const pet=Clash.petChance(s.pack.worn[5])?Avatar24.draw(s.pack.worn,s.race||0,Gear.items,false,true):'';
   const rival=b.tag==='skyRival'&&SkyRace.names[b.rival];
   const ally=SkyRace.names.findIndex(name=>b.note?.includes(name+' trợ chiến +'));
   const assist=ally<0?'':'<div class="skyAssist">'+SkyPortraits.mini(ally)+'Hợp kích</div>';
   const scene=VanityShop.equipped(0);
   const guildFight=Free.active()&&b.contest29;
   return `<div class="arena28" data-scene="${scene}" aria-hidden="true">
     ${VanityArt.background(scene)}${LawDuel.opening(b)}
     <div class="a28-haze"></div>${SkyArt.presence(b)}
     <svg class="a28-fight" viewBox="0 0 480 280" preserveAspectRatio="xMidYMid meet">
       ${guildFight&&!b.houseFight?.hunt?HouseArena.stage():''}
       ${terrace}
       ${HeartAlly.figure(b)}
       ${fighter('player','<g transform="scale(-1 1)">'+player()+'</g>',s.pack.worn[0])}
       ${fighter('enemy',rival?SkyPortraits.fighter(b.rival):enemy(b.name,guildFight?HouseArena.fighterStyle(b):null),'claw')}
       ${boundActors(b)}
       <g class="a28-aid" stroke-linejoin="round" stroke-width="3">
        <g class="a28-heal" fill="#54eaa5" stroke="#e1ffdf"><path d="M-7 -23H7V-7H23V7H7V23H-7V7H-23V-7H-7Z"/><circle r="33" fill="none" stroke="#70fdb6" stroke-dasharray="43 9"/></g>
        <g class="a28-shield" fill="#458fe6" fill-opacity=".7" stroke="#ddf6ff"><path d="M0 -43Q15 -29 34 -28Q34 18 0 43Q-34 18 -34 -28Q-15 -29 0 -43Z"/><path d="M0 -21L14 0 0 21 -14 0Z" fill="#bdfaff"/></g>
       </g>
       <g class="a28-ward" stroke="#ffedae" stroke-width="2.4" stroke-linejoin="round">
        <path d="M143 94Q160 113 178 115Q179 180 143 203Q108 180 109 115Q126 113 143 94Z" fill="#116861" fill-opacity=".65"/>
        <path d="M143 108Q154 121 169 122Q169 169 143 191Q117 169 117 122Q132 121 143 108Z" opacity=".75"/>
        <path d="M143 126L156 146 143 170 130 146Z" fill="#fff5bb" fill-opacity=".4"/>
        <path d="M183 141l20-9m-18 18 25 2m-28 7 15 12" stroke-linecap="round"/>
       </g>
       <path class="a28-slip" d="M57 119Q95 121 143 133M49 154Q87 146 139 159M54 188Q74 178 124 182" stroke="#b1faff" stroke-width="3" stroke-linecap="round"/>
       ${pet?`<g class="a28-pet"><g transform="translate(${s.fate?.active?.stance?151:60} 205)"><g class="a28-leap">${pet}</g></g>
       <g transform="translate(349 160)">${strike('claw')}<circle class="a28-spark" r="33" fill="none" stroke="#9dfcf0" stroke-width="4"/></g></g>`:''}
     </svg>${assist}</div>`;
 }
 // A single three-point flash at the shoulder of the damage number.
 const rays='<path d="M3 16 6 2 14 12 29 5 22 18 34 18 14 30Z" fill="#ff5927" stroke="#3e1516" stroke-width="3" stroke-linejoin="round"/>'+
   '<path d="M3 16 6 2 14 12 29 5 22 18 34 18 14 30Z" fill="none" stroke="#ffdf74" stroke-width="1.8" stroke-linejoin="round"/>'+
   '<path d="M8 14 9 9 14 16 23 11 18 21 25 20 14 27Z" fill="#fff2a4"/>';
 const burst='<svg class="critMark28" viewBox="0 0 37 33" role="img" aria-label="Bạo kích">'+rays+'</svg>';
 function criticalHit(stage,value,ms){
   if(!/^\d+$/.test(value))return;
   const layer=stage.querySelector('.a28-fight');
   const width=value.length*32;
   // Use the sky above the 480×280 scene when the arena has extra height.
   const sky=Math.max(0,240*stage.clientHeight/Math.max(1,stage.clientWidth)-140);
   const roomy=sky>=126,scale=roomy?Math.min(1,160/width):Math.min(.74,86/width);
   layer.insertAdjacentHTML('beforeend',`<g transform="translate(${roomy?326:385} ${roomy?-38:71}) rotate(-9) scale(${scale})">
    <g class="a28-critical" style="--crit-time:${Math.min(920,ms)}ms">
     <defs><linearGradient id="critGold28" x2="0" y2="1"><stop stop-color="#fffbc9"/><stop offset=".48" stop-color="#ffda58"/><stop offset="1" stop-color="#ff762b"/></linearGradient></defs>
     <text text-anchor="middle" textLength="${width}" lengthAdjust="spacingAndGlyphs" fill="url(#critGold28)" stroke="#511916" stroke-width="8" stroke-linejoin="round" paint-order="stroke">${value}</text>
     <g transform="translate(${width/2-3} -53) scale(1.16)">${rays}</g>
    </g></g>`);
 }
 // The three schools share the attack clock. Their drawings live only on the casting row.
 const blade=`<path fill="#66dfff" d="M-207 0L-62 -5 -41 0 -62 5Z" opacity=".65"/>
   <path d="M-98 0H-66M-71 -12L-65 0 -71 12" stroke="#ffdd8b" stroke-width="4"/>
   <path fill="#eaffff" stroke="#8af4ff" stroke-width="2" d="M-65 -5H-19L0 0 -19 5H-65Z"/>
   <path fill="#40bce1" d="M-64 0H-6L-20 4H-64Z"/>`;
 const leaf='<path fill="#7befac" stroke="#e0ffc0" stroke-width="1.7" d="M0 0Q-2 -15 24 -17Q22 3 0 0Z"/><path stroke="#206d55" stroke-width="2" d="M0 0L16 -11"/>';
 const arts={
   sword:`<g transform="translate(345 158)">
     ${[-24,0,24].map(a=>`<g transform="rotate(${a})"><g class="a28-blade">${blade}</g></g>`).join('')}
     <g class="a28-edge" fill="#bcfaff">
       <path d="M-47 71Q70 6 13 -84Q95 14 -47 71Z"/>
       <path d="M-10 61Q69 7 37 -56Q83 11 -10 61Z"/>
     </g></g>`,
   medicine:`<g transform="translate(114 207)"><g class="a28-lotus" stroke="#e5ffd0" stroke-width="2.5">
     ${[-70,70,-36,36,0].map(a=>`<path transform="rotate(${a})" fill="${a?'#249c80':'#93ec94'}" d="M0 0Q-30 -24 0 -61Q30 -24 0 0Z"/>`).join('')}
     <circle r="7" fill="#ffdf83"/></g></g>
     <g class="a28-sprig">
      <path fill="#93ffbc" d="M92 198C185 230 219 84 349 154C232 103 187 241 92 198Z"/>
      ${[[143,194,-48],[169,180,51],[198,159,-37],[224,147,55],[256,137,-10],[305,142,26]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">${leaf}</g>`).join('')}
      <path fill="#fff3a3" d="M133 117l4 11 9 4-9 3-4 11-4-11-9-3 9-4ZM207 100l3 9 8 3-8 3-3 9-3-9-8-3 8-3Z"/>
     </g>`,
   wards:`<g transform="translate(128 149)" stroke="#ffda84" stroke-width="3">
     <g class="a28-array">
      <circle r="73" fill="#372b78" fill-opacity=".44"/>
      <circle r="65" stroke="#e2caff" stroke-dasharray="26 8"/>
      <path d="M0 -54L54 0 0 54 -54 0ZM-38 -38H38V38H-38Z" stroke="#e1c6ff"/>
      ${Array.from({length:8},(_,i)=>`<path transform="rotate(${45*i})" fill="#794a99" d="M0 -84L8 -73 0 -62 -8 -73Z"/>`).join('')}
     </g>
     <path class="a28-lock" fill="#ffdf91" d="M0 -26L6 -6 26 0 6 6 0 26 -6 6 -26 0 -6 -6Z"/>
   </g>`
 };
 function lineage(stage,branch,book){
   if(FxQuality.tier()==='low'||!Object.hasOwn(arts,branch))return;
   const layer=stage.querySelector('.a28-fight');
   const group=document.createElementNS(layer.namespaceURI,'g');
   group.setAttribute('class','a28-lineage');
   group.dataset.lineage=branch;
   group.innerHTML=arts[branch];
   layer.insertBefore(group,layer.querySelector('.a28-critical')?.parentNode||null);
   const accent=SonMon.flourish(book);
   if(accent)group.insertAdjacentHTML('afterend','<g class="a28-bookFx">'+accent+'</g>');
   group.addEventListener('animationend',e=>{
     if(e.target!==group)return;
     if(group.nextElementSibling?.matches('.a28-bookFx'))group.nextElementSibling.remove();
     group.remove()
   })
 }
 function play(actor,ms,hit,critical,kind='attack',visual={}){
   const stage=document.querySelector('.arena28');
   if(!stage||!['player','enemy','pet','bao','khi','enemyBao','enemyKhi'].includes(actor))return;
   BattleInk.clear(stage);
   const moving=stage.querySelector('.a28-'+actor);
   stage.querySelectorAll('.a28-lineage,.a28-bookFx,.cast39,.fxStrike,.fxOverhead,.fxSeals').forEach(n=>n.remove());

   stage.classList.remove('a28-hit','a28-miss');
   stage.querySelectorAll('.a28-acts').forEach(el=>el.classList.remove('a28-acts'));
   delete stage.dataset.kind;
   delete stage.dataset.actor;
   if(!moving)return;
   const aid=kind==='heal'||kind==='shield';
   const symbol=stage.querySelector('.a28-aid');
   stage.style.setProperty('--strike28',Math.min(ms,920)+'ms');
   const level=FxQuality.tier();
   if(level==='low'){
     if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
     const item=actor==='player'?visual.aura??visual.weapon:actor==='pet'?s.pack.worn[5]:Number(moving.querySelector('[data-item]')?.dataset.item);
     FxQuality.strike(stage,actor,kind,hit,critical,!aid&&hit&&Signature.icon(item),visual.lineage);
     return
   }
   moving.parentNode.append(moving);
   // Keep the impact layer above the attacker at the point of contact.
   if(aid){
     symbol.setAttribute('transform','translate('+(actor.startsWith('enemy')?378:102)+' 143)');
     moving.parentNode.append(symbol);
   }else if(stage.dataset.defense==='guard')moving.parentNode.append(stage.querySelector('.a28-ward'));
   void stage.offsetWidth;
   stage.dataset.actor=actor;
   stage.dataset.kind=aid?kind:'attack';
   if(!visual.technique)FxQuality.overhead(stage,actor,kind,hit,visual.lineage);
   if(level==='high'&&!visual.technique){
     FxQuality.strike(stage,actor,kind,hit,critical,null,visual.lineage);
     if(actor==='pet')moving.parentNode.append(moving)
   }
   moving.classList.add('a28-acts');
   if(actor==='player'){
     if(!visual.technique&&hit&&visual.weapon!==undefined)Signature.cast(stage,moving,visual.weapon,345,153);
     if(visual.aura!==undefined)Signature.cast(stage,moving,visual.aura,106,134);
   }else if(actor!=='enemy'&&(aid||hit)){
     const item=actor==='pet'?s.pack.worn[5]:Number(moving.querySelector('[data-item]')?.dataset.item);
     Signature.cast(stage,moving,item,aid?102:350,aid?142:155,kind==='heal',visual.branch)
   }
   if(aid)return;
   stage.classList.add(hit?'a28-hit':'a28-miss');
   if(hit&&!actor.startsWith('enemy')&&critical)criticalHit(stage,String(critical),ms);
 }
 function runes(ids,ms){
   const layer=document.querySelector('.arena28 .a28-fight');
   if(!layer||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   // Short and long rays share one origin. The damage number is drawn above the seals.
   const simple=FxQuality.tier()==='low';
   if(simple)layer.querySelector('.fxStrike')?.remove();
   const fan=simple?'':Array.from({length:12},(_,k)=>'<path transform="rotate('+k*30+')" d="M-1 -50Q-6 -68 1 -'+(k%3?78:102)+'L2 -62Z"/>').join('');
   const spacing=Math.min(96,344/ids.length);
   const scale=ids.length===1?1.05:spacing/123;
   const group=ids.map((id,j)=>{
     const x=240+spacing*(j-(ids.length-1)/2);
     return `<g transform="translate(${x} 133) scale(${scale})" data-seal="${id}" style="color:${Dao.color(id)}">
      <g class="seal37">
       ${simple?'':'<g class="seal37-rays" fill="currentColor" opacity=".45">'+fan+'</g>'+Dao.flourish(id)}
       <g class="seal37-ink" transform="translate(-60 -60)">
         <g stroke="#170f23" stroke-width="11" opacity=".72">${Dao.seal(id)}</g>
         <g stroke="currentColor" stroke-width="8">${Dao.seal(id)}</g>
         <g stroke="#fffad8" stroke-width="2.7">${Dao.seal(id)}</g>
       </g>
      </g></g>`;
   }).join('');
   layer.insertAdjacentHTML('beforeend','<g class="fxSeals" style="--seal-time:'+Math.min(950,ms)+'ms">'+group+'</g>');
   const crit=layer.querySelector('.a28-critical');
   if(crit)layer.append(crit.parentNode)
 }
 return {draw,play,burst,runes,lineage,landscape,terrace};
})();


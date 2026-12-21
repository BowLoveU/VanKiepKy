const ValleyMap = (selected, stages, active) => {
  const sites = [140, 420, 700];
  const flagX = [185, 465, 783];
  const trail = 'M140 197c45-6 72-32 115-23 38 8 58-1 89-2 35-2 56 4 76 25 32-25 63-27 92-16 24 9 55 5 80-5 36-14 62 6 108 21';
  const lamp = (index) => ['#a67b50', '#d09555', '#f4b96d', '#ffda8a'][stages[index]];
  const pine = (x, y, scale) => `
    <g transform="translate(${x} ${y}) scale(${scale})">
      <path d="M0 0q3-12 0-27m1 17-8-7m9 3 8-10" fill="none" stroke="#774e39" stroke-width="2"/>
      <path d="M-12-22q3-6 10-6 3-5 10-3 5 1 6 5-11 4-26 4Zm-9 9q6-8 13-7 9-3 15 3-12 6-28 4Zm19-4q6-9 17-8 6 0 9 5-10 5-26 3Z" fill="#143c36"/>
      <path d="M-9-23q7-5 17-5m-25 14q7-4 16-4m5 0q7-5 15-4" fill="none" stroke="#4b7a62" stroke-linecap="round"/>
    </g>`;
  const herbs = [[110,0],[120,1],[130,2],[140,0],[150,1],[160,2],[170,0],
    [95,1],[106,2],[117,0],[128,1],[139,2],[150,0],[161,1]].map(([x, type], index) => `
    <g transform="translate(${x} ${index < 7 ? 178 : 189})">
      <path d="M0 0q1-5-1-9m1 7q2-5 5-5m-5 5q-2-4-5-4" fill="none" stroke="#82ab70" stroke-width="1.15" stroke-linecap="round"/>
      <circle cx="-1" cy="-9" r="1.2" fill="${['#a7d39a','#e4b379','#b590af'][type]}"/>
    </g>`).join('');
  const auras = sites.map((x, index) => index === selected ? `
    <g transform="translate(${x} 153)">
      <ellipse rx="112" ry="67" fill="url(#v41-selection)"/>
      <ellipse cy="27" rx="73" ry="29" fill="url(#v41-selection)" opacity=".36"/>
    </g>` : '').join('');
  const siteMarks = sites.map((x, index) => `
    <g transform="translate(${x} 197)">
      ${index === selected ? '<ellipse rx="17" ry="5.5" fill="#eab766" fill-opacity=".15" stroke="#e8b971" stroke-opacity=".72"/>' : ''}
      ${index === active ? '<path d="M-9 0-5-3M5-3l4 3-4 3M-5 3l-4-3" fill="none" stroke="#9be7ce" stroke-linecap="round"/>' : ''}
      <path d="M0-3.4 3.4 0 0 3.4-3.4 0Z" fill="${index === active ? '#b9f5de' : lamp(index)}" stroke="#142827" stroke-width=".85"/>
    </g>
    ${stages[index] === 3 ? `
    <g transform="translate(${flagX[index]} 164)">
      <circle cy="-14" r="19" fill="url(#v41-lantern)"/>
      <path d="M0 13v-32" stroke="#513b2b" stroke-width="3"/>
      <path d="M0 12v-30" stroke="#c79d60" stroke-width="1"/>
      <path d="M1-18q9-4 18 0l-5 4 4 4q-9-4-17 0Z" fill="#ba6138" stroke="#f4bf70" stroke-width="1" stroke-linejoin="round"/>
      <path d="M5-15l2-2 2 2-2 2Z" fill="#ffe5a8"/>
      <rect x="-3" y="-7" width="6" height="7" rx="1.5" fill="#ffda83" stroke="#a76536" stroke-width="1"/>
    </g>` : ''}
  `).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="100%" height="100%" viewBox="0 0 840 292" preserveAspectRatio="none">
  <defs>
    <linearGradient id="v41-sky" x2="0" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#101925"/><stop offset=".44" stop-color="#203839"/><stop offset=".73" stop-color="#304e48"/><stop offset="1" stop-color="#101c22"/>
    </linearGradient>
    <radialGradient id="v41-moon-halo">
      <stop stop-color="#c9dec1" stop-opacity=".42"/><stop offset="1" stop-color="#9dc8ae" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="v41-moon" x2=".7" y2="1">
      <stop stop-color="#f7e9bb"/><stop offset="1" stop-color="#9bbfad"/>
    </linearGradient>
    <linearGradient id="v41-far" x2="0" y2="1">
      <stop stop-color="#355652"/><stop offset="1" stop-color="#53736a" stop-opacity=".58"/>
    </linearGradient>
    <linearGradient id="v41-ridge" x2=".2" y2="1">
      <stop stop-color="#345751"/><stop offset=".56" stop-color="#223f3e"/><stop offset="1" stop-color="#192c32"/>
    </linearGradient>
    <linearGradient id="v41-water" x2="0" y2="1">
      <stop stop-color="#2b544e"/><stop offset=".51" stop-color="#214a47"/><stop offset="1" stop-color="#152a31"/>
    </linearGradient>
    <linearGradient id="v41-falls" x2="0" y2="1">
      <stop stop-color="#8eb4a4" stop-opacity=".9"/><stop offset=".72" stop-color="#a6d9c3" stop-opacity=".79"/><stop offset="1" stop-color="#d5e7c7" stop-opacity=".22"/>
    </linearGradient>
    <linearGradient id="v41-mist">
      <stop stop-color="#c0dbc5" stop-opacity="0"/><stop offset=".33" stop-color="#c0dbc5" stop-opacity=".27"/><stop offset=".68" stop-color="#accec0" stop-opacity=".17"/><stop offset="1" stop-color="#accec0" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="v41-ember">
      <stop stop-color="#ee9163" stop-opacity=".55"/><stop offset="1" stop-color="#9a4636" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="v41-lantern">
      <stop stop-color="#ffd595" stop-opacity=".62"/><stop offset="1" stop-color="#ffab53" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="v41-selection">
      <stop stop-color="#f6c47e" stop-opacity=".48"/><stop offset=".56" stop-color="#ebad61" stop-opacity=".22"/><stop offset="1" stop-color="#ebad61" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="v41-sail" x1="0" y1="0" x2="1" y2=".9">
      <stop stop-color="#f6d69e"/><stop offset=".6" stop-color="#c59f72"/><stop offset="1" stop-color="#87614e"/>
    </linearGradient>
    <linearGradient id="v41-footer" x2="0" y2="1">
      <stop stop-color="#101c22" stop-opacity="0"/><stop offset=".29" stop-color="#101c22" stop-opacity=".58"/><stop offset="1" stop-color="#101c22"/>
    </linearGradient>
  </defs>
  <rect width="840" height="292" fill="url(#v41-sky)"/>
  <ellipse cx="610" cy="51" rx="86" ry="70" fill="url(#v41-moon-halo)"/>
  <circle cx="610" cy="49" r="19" fill="url(#v41-moon)"/>
  <path d="M595 53q5 2 10 0t10 0m-16 6q6 1 11-1m6-20 4 1" fill="none" stroke="#7eaa9c" stroke-opacity=".48" stroke-linecap="round"/>
  <path d="M22 39h1m53 9h1m91-23h1m63 23h1m47-34h1m69 26h1m116-18h1m44 29h1m153-20h1m52 19h1m45-30h1m41 35h1" stroke="#d9dfba" stroke-opacity=".64" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M588 67q22-9 42-7t34-6m-62 17q28-6 49-5m-556-3q23-13 53-10t56-7m-92 24q19-6 47-6" fill="none" stroke="#a6c3b2" stroke-opacity=".22" stroke-width="1.3" stroke-linecap="round"/>

  <path d="M0 112 26 87l12-3 17-18 10 7 14-13 23 26 16 4 22 17 32-29 13-2 30-37 9-4 13 18 16 7 25 42 23-17 12 4 28-33 11-2 16 19 17 12 22 27 30-21 12 5 36-42 8-3 21 24 13 5 38 36 22-6 25-25 16 4 24-17 27 25 18 7 53-64 10-5 16 17 13 6 33 36 29 11v40H0Z" fill="url(#v41-far)"/>
  <path d="m141 109 35-27 10-2 27-35 10-10-8 25 8 2-17 28-22 15m269 5 32-47 10-10-6 20-13 11-3 14-15 9m259 6 41-58 15-9-10 18-15 14-4 17" fill="#8bad9a" opacity=".17"/>
  <path d="M0 145 28 117l17-7 26-37 12-7 17 12 11 24 15 7 24 36 21 8 27-8 35-47 11-5 19 16 12-1 25 26 19 5 27-24 23-12 16-30 19 3 13-5 13 5 16 24 29 23 26 13 28-4 28-27 19-10 19 14 26 10 22 15 26-7 32-26 18 2 28-22 14 8 31 34 27 19v53H0Z" fill="url(#v41-ridge)"/>
  <path d="M0 163 29 131l17-2 21-41 16-22-3 29-12 15-4 25-17 18-10 24Zm214-12 14-22 7-22 9-14 1 27-12 18-1 17Zm354-6 17-18 13-22 19-10-13 20-8 24-18 14Zm169 1 19-18 22-39-12 24 4 8-16 25-13 7Z" fill="#142f32" opacity=".7"/>
  <path d="M9 160 39 139l13-25 10-2m-17 52 20-25 7-21m136 36 13-17m29-19 15 15 19 3m245 12 19-8 17-16m175 19 19-14m28-15 13 13 15 5" fill="none" stroke="#6c9280" stroke-opacity=".42" stroke-linecap="round"/>
  <path d="M0 96q45 5 91 0t111 2q41 5 84-1-51 14-119 9T0 112Zm477 6q42-5 77-3t72-3q33-6 78 0-42 0-80 9t-82 1-65-4ZM0 146q41 6 73 2 41-7 88-3 48 5 101-4-61 19-135 12-64-5-127 5Zm476-15q61 3 97 4 31 2 65-6t91-4q61 6 111-4v10q-54 11-103 5-52-7-102 2t-90 4-69-11Z" fill="url(#v41-mist)"/>

  <ellipse cx="409" cy="78" rx="62" ry="43" fill="url(#v41-ember)"/>
  <path d="M374 108 387 82l9-8 13 3 13-5 22 28 17 16-20-6-8-10-7 2-14-11-6-8-7 9-7-3-8 15Z" fill="#2e3536"/>
  <path d="m392 78 9 4 8-5 13-5 9 11-12-5-10 7-10-2-13 8Z" fill="#805448"/>
  <path d="m395 79 10 2 6-3 10-2 6 5m-15 2 6 10-2 7 13 12 4 11m-32-36-5 10 1 8-12 12" fill="none" stroke="#cf7953" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M409 72q-15-8-4-14 11-5 7-11-4-5-20-7 29-4 32 9 3 7-9 12-7 4 4 10Zm-1-34q-26 2-45-8 19 5 44 4 18-1 25 7-10-5-24-3Z" fill="#ac8871" opacity=".25"/>
  <path d="m402 68 1-4m18 2 2-3m-8 3 1-2m-20 3 1-2" stroke="#f2ad68" stroke-opacity=".74" stroke-linecap="round"/>
  <path d="M0 183q34 7 62-3t62-11q42 0 76 9 30 8 77-2 55-13 114-8 37 3 84 12 38 8 84-4 43-12 85-8 28 2 53-3 67-18 143 1v49H0Z" fill="url(#v41-water)"/>
  <path d="M0 179q33-2 66-15 29-12 70-9 42 0 86 15 22 5 61-2 51-12 101-11 38 0 77 11 57 16 111 0 16-5 34-5l10 8q-29 7-44 13-45 17-107 4-46-13-88-13-52 0-93 13-36 10-71 4-34-9-79-10-39 0-69 10-39 13-65 5Z" fill="#162f31"/>
  <path d="M743 166q38-16 97-10v24q-48-9-83 1l-24-3Z" fill="#183635"/>
  <path d="M0 192q40 4 73-7 24-7 50-7m-52 20q42-12 86-10m62 8q35 5 64-2m10 8q30-6 57-7m96 1q50 14 110-3m-26 12q53-6 77-16m-8 11q41-12 84-9m35-4q38-3 54-9m-52 19q41-6 83-4m-22 7q37-5 63 1" fill="none" stroke="#81b3a1" stroke-opacity=".36" stroke-linecap="round"/>
  <path d="M80 94q7-4 18-1-2 20 2 39 3 14 15 29-14 5-28 1 5-13-2-28-6-18-5-40Z" fill="url(#v41-falls)"/>
  <path d="M84 97q-1 27 6 42 3 6 1 16m4-57q-1 19 3 39 3 10 10 18m-27-12q2 9-1 14" fill="none" stroke="#cee6d4" stroke-opacity=".71" stroke-linecap="round"/>
  <path d="M52 161q16-4 31-3 11-4 25-1 17-2 27 4-15-1-25 4-24 4-58-4Zm10 7q13-2 28 0t31-1q-12 5-27 5t-32-4Z" fill="#b2d9c8" opacity=".48"/>
  <path d="M3 158q9-12 25-12l16 4-15 11Zm44 9 18-11 16 2-8 9Zm201 9 16-13 23 4-5 8Zm230 5 15-7 19 6-7 6Zm314-6 15-10 33 4v12Z" fill="#233f3c"/>
  ${pine(29, 168, 1.46)}${pine(57, 147, .83)}${pine(183, 167, 1.28)}${pine(210, 161, .76)}
  ${pine(308, 163, .92)}${pine(335, 166, .67)}${pine(505, 167, 1.15)}${pine(535, 168, .77)}
  ${pine(575, 164, .88)}${pine(777, 173, 1.21)}${pine(816, 165, 1.12)}
  ${auras}
  <path d="${trail}" fill="none" stroke="#142d2c" stroke-width="4.2" stroke-linecap="round"/>
  <path d="${trail}" fill="none" stroke="#d8b77a" stroke-opacity=".9" stroke-width="1.55" stroke-dasharray="4 5" stroke-linecap="round"/>

  <!-- Waterfall pavilion and herb terraces -->
  <g stroke-linejoin="round">
    <path d="M113 162h51l11 5-10 4h-63Z" fill="#526154" stroke="#8a8b68"/>
    <path d="M107 166h64m-61 3h54m-41-5h35" stroke="#9c9570" stroke-opacity=".65"/>
    <path d="M119 139h42v23h-42Z" fill="#4f392f" stroke="#9b7655"/>
    <path d="M123 143h13v17h-13Zm22 0h12v17h-12Z" fill="${lamp(0)}"/>
    <path d="M126 143v17m4-17v17m3-17v17m15-17v17m3-17v17m3-17v17m-31-10h13m9 0h12" stroke="#76503a" stroke-width=".85"/>
    <path d="M136 162v-19h9v19m-27-1v-23m43 23v-23" fill="none" stroke="#ba8f61" stroke-width="1.3"/>
    <path d="M103 141q13-5 19-14h36q5 8 19 14-11-2-17 0h-40q-6-2-17 0Z" fill="#20443e" stroke="#88a48a" stroke-width="1.15"/>
    <path d="M112 136q7-4 10-9h36q5 5 10 9m-50 2h44m-33-10-5 9m12-9-2 9m10-9 2 9m5-9 5 9" fill="none" stroke="#5f8574" stroke-width=".8"/>
    <path d="M128 120h24v9h-24Z" fill="#6a5140" stroke="#b2895e"/>
    <path d="M133 121h14v5h-14Z" fill="${lamp(0)}"/>
    <path d="M136 121v5m4-5v5m4-5v5" stroke="#75523a" stroke-width=".8"/>
    <path d="M119 122q10-4 15-11l6-1 7 1q5 7 14 11-7-2-12 0h-18q-6-2-12 0Z" fill="#30574d" stroke="#a5b795" stroke-width="1.1"/>
    <path d="M126 119q8-2 14-8 6 6 14 8m-14-9v-4" fill="none" stroke="#c5b481"/>
    <circle cx="114" cy="146" r="12" fill="url(#v41-lantern)" opacity=".6"/>
    <circle cx="166" cy="146" r="12" fill="url(#v41-lantern)" opacity=".6"/>
    <path d="M114 140v4m52-4v4" stroke="#bb9b69"/>
    <path d="M112 144h4v5h-4Zm52 0h4v5h-4Z" fill="${lamp(0)}" stroke="#916044" stroke-width=".75"/>
    <path d="M106 174q30-5 72-1l-7 8q-40-2-71 3Zm-15 11q38-6 79-2l-9 10q-43-3-81 3Z" fill="#3b583d" stroke="#7a8b61" stroke-width=".85"/>
    <path d="M103 180q32-5 64-3m-78 14q34-6 72-4" fill="none" stroke="#182f2c" stroke-width="1.8" stroke-linecap="round"/>
    ${herbs}
  </g>

  <!-- Forge, working chimney and ore cart -->
  <g stroke-linejoin="round">
    <ellipse cx="419" cy="155" rx="64" ry="39" fill="url(#v41-ember)" opacity=".69"/>
    <path d="M438 127v-23h12v24Z" fill="#634839" stroke="#aa805e"/>
    <path d="M437 103h14v4h-14Zm2 9h10m-10 6h9" fill="none" stroke="#b48964" stroke-width="1.2"/>
    <path d="M442 102q-8-6-2-10 7-4 3-8 11 4 4 10-5 3-1 8Z" fill="#b39882" opacity=".38"/>
    <path d="M387 148h54l17-10v28l-18 8h-53Z" fill="#513b35" stroke="#a18165"/>
    <path d="m441 149 17-10v27l-17 8Z" fill="#362e2d" stroke="#785f54"/>
    <path d="M387 159h15m-15 8h15m31-8h7m-7 8h7m2-12 14-8m-14 16 14-7m-5-3v8m-57-10v8m3 0v7" fill="none" stroke="#876b56" stroke-width=".9"/>
    <path d="M401 174v-12a13 13 0 0 1 26 0v12Z" fill="#2a2b28" stroke="#c2986e" stroke-width="2"/>
    <path d="M405 173v-11a9 9 0 0 1 18 0v11Z" fill="${lamp(1)}"/>
    <path d="M408 172q-4-5 3-9-1 4 2 4-1-5 3-8-1 5 3 7 2 2 1 6Z" fill="#fff0ac"/>
    <path d="M381 148q12-5 20-18h35l13-6q7 10 19 14l-25 12h-47Z" fill="#302d31" stroke="#ba9475" stroke-width="1.15"/>
    <path d="m401 130 8-7 40 1-13 6Zm35 0q5 11 12 16l20-8q-11-4-19-14Z" fill="#58504b" stroke="#95745f"/>
    <path d="M388 146h51m-42-4h41m-37-6h34m-28-3-10 14m17-14-6 14m13-14-2 14m9-14 2 14m12-14 13 8m-9-11 14 8" fill="none" stroke="#936f5d" stroke-width=".85"/>
    <path d="M380 174h74l-8 5h-71Z" fill="#545046" stroke="#846f57"/>
    <path d="M403 179q-9 4-24 13m31-13-23 16m-5-6 9 2m-5-5 8 2m-2-5 8 2" fill="none" stroke="#a18162" stroke-opacity=".85" stroke-width="1.2"/>
    <path d="m362 175 7-7 6 3 3-5 7 7 1 3Z" fill="#687b75" stroke="#a4aaa0" stroke-width=".8"/>
    <path d="M360 174h27l-5 10h-17Z" fill="#54413a" stroke="#ae8355"/>
    <path d="M365 178h17" stroke="#b18761"/>
    <circle cx="366" cy="185" r="2.4" fill="#302a29" stroke="#9c7b54"/>
    <circle cx="381" cy="185" r="2.4" fill="#302a29" stroke="#9c7b54"/>
  </g>

  <!-- Arched bridge, riverside gate and junk -->
  <g stroke-linejoin="round">
    <path d="M599 179q43-46 94-6l-2 8-15-1q-29-33-61 6l-15 2Z" fill="#475a51" stroke="#9ca18a" stroke-width="1.15"/>
    <path d="M602 180q44-42 89-6m-77 11q32-39 64-5m-72-17q40-32 82-2m-84 19v-15m10 7v-15m10 10v-16m11 12v-16m12 14v-16m12 16v-15m12 18v-14m11 20v-15" fill="none" stroke="#a99f81" stroke-width="1.35" stroke-linecap="round"/>
    <path d="M607 177l4 7m9-16 4 7m12-16 2 8m11-9v7m13-6-3 8m14-3-4 8m14-1-4 7" stroke="#2a413c" stroke-width=".9"/>
    <path d="M675 165h22l11 8h-40Z" fill="#665a47" stroke="#8e8063"/>
    <path d="M676 137h24v28h-24Z" fill="#50362d" stroke="#9e7656"/>
    <path d="M682 145h12v19h-12Z" fill="${lamp(2)}"/>
    <path d="M684 147h8v17h-8Z" fill="#694c38"/>
    <path d="M688 148v15m-4-10h8" stroke="#b58d60" stroke-width=".8"/>
    <path d="M667 141q10-5 16-15l5-2 5 2q5 8 16 15-5-1-11 0h-19q-6-2-12 0Z" fill="#2c4d49" stroke="#a3a78a" stroke-width="1.1"/>
    <path d="M674 138q8-5 14-12 6 8 14 12m-22 0 5-9m11 9-5-9m-13 35v-23m21 23v-23" fill="none" stroke="#ad906a" stroke-width=".9"/>
    <circle cx="666" cy="156" r="11" fill="url(#v41-lantern)" opacity=".78"/>
    <path d="M666 169v-22h7" fill="none" stroke="#bf9b68"/>
    <rect x="664" y="152" width="4" height="6" rx="1" fill="${lamp(2)}" stroke="#906445" stroke-width=".75"/>
    <path d="M696 174h28l11 6h-37m4 0v8m23-8v7m-20-10h20" fill="#635748" stroke="#a28d69" stroke-width="1"/>
    <path d="M706 189q25 4 63-2m-59 9q26 3 50-2m-30 9q18 0 38-3" fill="none" stroke="#adbb93" stroke-opacity=".53" stroke-linecap="round"/>
    <path d="M731 183v-61m17 62v-43m-17-17 24 56m-24-56-18 58" fill="none" stroke="#a78a61" stroke-width="1.25"/>
    <path d="M733 125q3 21 20 44-16 7-32 4 10-20 12-48Z" fill="url(#v41-sail)" stroke="#e5c793"/>
    <path d="M749 143q7 20 19 29-10 4-24 2 6-12 5-31Z" fill="#ac8966" stroke="#d9b689"/>
    <path d="M731 135q4 5 9 5m-10 3q5 6 13 5m-15 4q6 5 19 4m-22 5q9 5 26 3m-28 5q12 3 27-2m0-14 6 3m-7 4 11 4m-12 3 16 1" fill="none" stroke="#835f47" stroke-opacity=".82" stroke-width=".9"/>
    <path d="M732 123q8-4 14 0-8 1-14 3Z" fill="#a15f4a" stroke="#d3a371" stroke-width=".7"/>
    <path d="M713 180q20 5 58-1l3-4q2 7-10 14-24 6-46-2Z" fill="#503b32" stroke="#b9976c" stroke-width="1.1"/>
    <path d="M719 185q20 5 47-2" fill="none" stroke="#d3ad76" stroke-opacity=".78"/>
  </g>

  ${siteMarks}
  <rect y="203" width="840" height="7" fill="url(#v41-footer)"/>
  <path d="M0 210h840v82H0Z" fill="#101c22"/>
</svg>`;
};

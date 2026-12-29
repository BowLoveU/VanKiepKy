'use strict';
const SilkCollection = (() => {
  const f = n => +n.toFixed(1);
  const aStr = o => Object.entries(o).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => `${k}="${v}"`).join(' ');
  const el = (t, o, b = '') => b ? `<${t} ${aStr(o)}>${b}</${t}>` : `<${t} ${aStr(o)}/>`;
  const P = (d, fill, stroke, sw, op, ex = {}) => el('path', { d, fill: fill || 'none', stroke, 'stroke-width': sw, opacity: op, ...ex });
  const C = (cx, cy, r, fill, stroke, sw, op, ex = {}) => el('circle', { cx: f(cx), cy: f(cy), r: f(r), fill: fill || 'none', stroke, 'stroke-width': sw, opacity: op, ...ex });
  const rad = (n, r, rot = 0, cx = 0, cy = 0) => Array.from({ length: n }, (_, i) => {
    const a = (rot + i * 360 / n - 90) * Math.PI / 180;
    return [f(cx + r * Math.cos(a)), f(cy + r * Math.sin(a))];
  });
  const poly = pts => 'M' + pts.map(p => p.join(' ')).join('L') + 'Z';
  const star = (n, r1, r2, rot = 0, cx = 0, cy = 0) => {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (rot + i * 180 / n - 90) * Math.PI / 180, r = i % 2 ? r2 : r1;
      pts.push([f(cx + r * Math.cos(a)), f(cy + r * Math.sin(a))]);
    }
    return poly(pts);
  };
  const arc = (r, a1, a2, cx = 0, cy = 0) => {
    const p1 = [(a1 - 90) * Math.PI / 180, (a2 - 90) * Math.PI / 180];
    const [x1, y1, x2, y2] = [cx + r * Math.cos(p1[0]), cy + r * Math.sin(p1[0]), cx + r * Math.cos(p1[1]), cy + r * Math.sin(p1[1])];
    return `M${f(x1)} ${f(y1)}A${f(r)} ${f(r)} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 >= a1 ? 1 : 0} ${f(x2)} ${f(y2)}`;
  };
  const petal = (r1, r2, ang, w = 0.35, cx = 0, cy = 0) => {
    const a = (ang - 90) * Math.PI / 180, l = a - w, rt = a + w, rm = (r1 + r2) * 0.56;
    return `M${f(cx + r1 * Math.cos(a))} ${f(cy + r1 * Math.sin(a))}Q${f(cx + rm * Math.cos(l))} ${f(cy + rm * Math.sin(l))} ${f(cx + r2 * Math.cos(a))} ${f(cy + r2 * Math.sin(a))}Q${f(cx + rm * Math.cos(rt))} ${f(cy + rm * Math.sin(rt))} ${f(cx + r1 * Math.cos(a))} ${f(cy + r1 * Math.sin(a))}Z`;
  };
  const moon = (cx, cy, r, c, glow, cres = 0) => {
    let s = C(cx, cy, r * 2.1, glow, null, null, 0.12) + C(cx, cy, r * 1.45, glow, null, null, 0.22);
    s += cres ? P(`M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx} ${cy + r}A${f(r * 0.48)} ${r} 0 1 0 ${cx} ${cy - r}Z`, c) : C(cx, cy, r, c);
    return s;
  };
  const ridge = (pts, fill, op = 1) => P(`M0 280L${pts.map(p => p.join(' ')).join('L')}L480 280Z`, fill, null, null, op);
  const mist = (y, h, c, op = 0.22) => P(`M0 ${y}Q120 ${y - h} 240 ${y}T480 ${y}L480 ${y + h * 1.8}Q360 ${y + h * 0.9} 240 ${y + h * 1.6}T0 ${y + h * 1.4}Z`, c, null, null, op);
  const river = (xTop, xBot, y0, c1, c2) => {
    let s = P(`M${xTop - 16} ${y0}Q${xTop + 30} ${y0 + 35} ${xBot - 55} 280L${xBot + 78} 280Q${xTop + 55} ${y0 + 32} ${xTop + 14} ${y0}Z`, c1);
    for (let i = 0; i < 6; i++) {
      const y = y0 + 16 + i * 18, x = xTop + (xBot - xTop) * (i / 6);
      s += P(`M${f(x - 14 - i * 3)} ${y}Q${f(x + 4)} ${y - 2} ${f(x + 18 + i * 4)} ${y}`, null, c2, 1.2, 0.55 - i * 0.06, { 'stroke-linecap': 'round' });
    }
    return s;
  };
  const pagoda = (cx, y, tiers, w, h, c, trim) => {
    let s = '';
    for (let i = 0; i < tiers; i++) {
      const tw = w * (1 - i * 0.2), ty = y - i * h * 0.72, ey = ty - h * 0.45;
      s += P(`M${f(cx - tw * 0.34)} ${ty}L${f(cx - tw * 0.3)} ${ey}L${f(cx + tw * 0.3)} ${ey}L${f(cx + tw * 0.34)} ${ty}Z`, c);
      s += P(`M${f(cx - tw * 0.62)} ${ey + 3}Q${f(cx - tw * 0.3)} ${ey - 4} ${cx} ${ey - h * 0.38}Q${f(cx + tw * 0.3)} ${ey - 4} ${f(cx + tw * 0.62)} ${ey + 3}Q${f(cx + tw * 0.25)} ${ey + 1} ${cx} ${ey + 2}Q${f(cx - tw * 0.25)} ${ey + 1} ${f(cx - tw * 0.62)} ${ey + 3}Z`, c, trim, 0.9);
    }
    const top = y - tiers * h * 0.72 - h * 0.52;
    return s + P(`M${cx} ${top}L${cx} ${top - 12}`, null, trim, 1.6);
  };
  const bridge = (x1, x2, y, arch, c, trim) => {
    const mx = (x1 + x2) / 2;
    return P(`M${x1} ${y + 26}Q${mx} ${y - arch} ${x2} ${y + 26}L${x2} ${y + 38}Q${mx} ${y - arch + 14} ${x1} ${y + 38}Z`, c, trim, 1) +
      P(`M${x1} ${y + 22}Q${mx} ${y - arch - 5} ${x2} ${y + 22}`, null, trim, 1.4);
  };
  const crane = (x, y, s, c) => P(`M${x - 10 * s} ${y - 3 * s}Q${x - 4 * s} ${y - 9 * s} ${x} ${y - 2 * s}Q${x + 6 * s} ${y - 10 * s} ${x + 12 * s} ${y - 2 * s}Q${x + 4 * s} ${y - 1 * s} ${x + 1 * s} ${y + 2 * s}L${x - 6 * s} ${y + 4 * s}Q${x - 2 * s} ${y} ${x - 10 * s} ${y - 3 * s}Z`, c);
  const lotus = (x, y, s, c1, c2) => {
    let r = el('ellipse', { cx: x, cy: y + 3 * s, rx: 11 * s, ry: 3.5 * s, fill: c2, opacity: 0.85 });
    for (let a = -50; a <= 50; a += 25) r += P(petal(0, 9 * s, a, 0.28, x, y + 2 * s), c1, c2, 0.5);
    return r;
  };
  const plum = (x, y, s, c1, c2) => {
    let r = '';
    for (let i = 0; i < 5; i++) r += P(petal(0.5 * s, 5.5 * s, i * 72, 0.42, x, y), c1);
    return r + C(x, y, 1.3 * s, c2);
  };
  const tree = (kind, x, y, s, c1, c2) => {
    let r = '';
    if (kind === 'pine') {
      r += P(`M${x} ${y}Q${x - 8 * s} ${y - 26 * s} ${x + 4 * s} ${y - 54 * s}`, null, c1, 3.2 * s, 1, { 'stroke-linecap': 'round' });
      for (const [dx, dy, rw] of [[-12, -28, 18], [10, -40, 16], [2, -56, 22]]) r += el('ellipse', { cx: f(x + dx * s), cy: f(y + dy * s), rx: f(rw * s), ry: f(6.5 * s), fill: c2 });
    } else if (kind === 'willow') {
      r += P(`M${x} ${y}Q${x + 6 * s} ${y - 30 * s} ${x - 4 * s} ${y - 56 * s}`, null, c1, 3 * s);
      for (let i = -3; i <= 3; i++) r += P(`M${x - 4 * s + i * 6 * s} ${y - 52 * s}Q${x + i * 9 * s} ${y - 26 * s} ${x + i * 10 * s} ${y - 6 * s}`, null, c2, 1.4, 0.78);
    } else if (kind === 'plum') {
      r += P(`M${x} ${y}Q${x - 10 * s} ${y - 24 * s} ${x + 14 * s} ${y - 46 * s}M${x - 4 * s} ${y - 28 * s}Q${x - 20 * s} ${y - 38 * s} ${x - 28 * s} ${y - 44 * s}`, null, c1, 2.8 * s, 1, { 'stroke-linecap': 'round' });
      for (const [bx, by, bs] of [[14, -46, 0.9], [4, -38, 0.8], [-16, -37, 0.85], [-28, -44, 0.75], [22, -40, 0.7]]) r += plum(x + bx * s, y + by * s, bs * s, c2, '#f9e39c');
    } else {
      for (const dx of [-6, 0, 7]) r += P(`M${x + dx * s} ${y}Q${x + (dx + 3) * s} ${y - 35 * s} ${x + (dx - 2) * s} ${y - 68 * s}`, null, c1, 1.8 * s);
      for (let i = 0; i < 4; i++) r += P(petal(0, 12 * s, -45 + i * 30, 0.14, x + (i - 1.5) * 5 * s, y - 54 * s), c2);
    }
    return r;
  };
  const dais = (y, c1, c2, trim) =>
    P(`M24 ${y}L456 ${y}L480 280L0 280Z`, c1) +
    P(`M42 ${y}L438 ${y}L432 ${y + 10}L48 ${y + 10}Z`, c2, trim, 1.1) +
    P(`M110 ${y}m-26 0h52M370 ${y}m-26 0h52`, null, trim, 1.8, 0.75);

  const scenes = [
    {
      name: 'Huyền Kim Cổ Đàn',
      sky: 'linear-gradient(180deg,#090a14 0%,#1d192b 58%,#6b4c26 100%)',
      svg: [
        moon(335, 62, 26, '#f6d88c', '#f5b942'),
        ridge([[0, 146], [70, 108], [150, 134], [240, 96], [340, 130], [430, 102], [480, 136]], '#121320', 0.85),
        ridge([[0, 168], [95, 136], [190, 162], [295, 128], [400, 158], [480, 142]], '#1e1c29', 0.92),
        mist(146, 12, '#d9a441', 0.16),
        river(245, 250, 162, '#171926', '#f2c86b'),
        pagoda(240, 166, 3, 74, 24, '#15141e', '#dfb15b'),
        tree('pine', 54, 195, 1.1, '#121118', '#2a2a24'),
        tree('pine', 428, 195, 1.0, '#121118', '#2a2a24'),
        dais(195, '#191720', '#2b2530', '#dfb15b'),
        crane(170, 74, 0.9, '#f6d88c')
      ].join('')
    },
    {
      name: 'Bạch Lam Vân Hà',
      sky: 'linear-gradient(180deg,#12294a 0%,#356a9c 56%,#cbe4f7 100%)',
      svg: [
        moon(142, 58, 22, '#f2f9ff', '#9cd3ff'),
        ridge([[0, 150], [80, 112], [175, 140], [260, 100], [365, 138], [480, 114]], '#274f78', 0.7),
        ridge([[0, 174], [110, 144], [220, 166], [335, 134], [480, 162]], '#4378a8', 0.85),
        mist(152, 14, '#ffffff', 0.3),
        river(230, 260, 164, '#5fa1d4', '#eef8ff'),
        bridge(175, 305, 160, 22, '#b8d7f0', '#ffffff'),
        pagoda(392, 178, 2, 56, 22, '#2d5882', '#e8f4ff'),
        tree('willow', 68, 195, 1.05, '#2b4764', '#86c0e8'),
        tree('willow', 442, 195, 0.95, '#2b4764', '#86c0e8'),
        dais(195, '#cde4f5', '#9fc7e6', '#ffffff')
      ].join('')
    },
    {
      name: 'Bạch Hạc Tùng Khê',
      sky: 'linear-gradient(180deg,#13212d 0%,#2e4d5c 55%,#c5d5d2 100%)',
      svg: [
        moon(356, 60, 24, '#f8f5ea', '#b8dcd2', 1),
        crane(150, 56, 1.1, '#f7f4eb'),
        crane(192, 72, 0.75, '#e8e4d8'),
        ridge([[0, 142], [95, 92], [185, 148], [285, 98], [390, 136], [480, 108]], '#213845', 0.8),
        ridge([[0, 170], [130, 136], [240, 168], [350, 134], [480, 164]], '#32515c', 0.92),
        river(240, 232, 158, '#4a7a85', '#f5f2e6'),
        pagoda(96, 166, 2, 52, 20, '#1e303a', '#e6dfc8'),
        tree('pine', 42, 195, 1.15, '#192229', '#2f4f4a'),
        tree('pine', 425, 195, 1.1, '#192229', '#2f4f4a'),
        mist(180, 10, '#f2efe4', 0.25),
        dais(195, '#46585e', '#657a7e', '#ece6d4')
      ].join('')
    },
    {
      name: 'Thanh Liên Nguyệt Đàm',
      sky: 'linear-gradient(180deg,#082026 0%,#164b4d 58%,#7abaa6 100%)',
      svg: [
        moon(240, 56, 25, '#f2fff8', '#7ce0c3'),
        ridge([[0, 154], [90, 122], [200, 148], [305, 118], [410, 144], [480, 128]], '#123638', 0.78),
        mist(150, 12, '#a7f0d8', 0.2),
        river(210, 270, 160, '#1b5b5c', '#c8fff0'),
        pagoda(366, 172, 2, 62, 22, '#143c3d', '#9be3c8'),
        tree('willow', 60, 195, 1.0, '#123332', '#4da38b'),
        lotus(185, 232, 1.1, '#f7b8cc', '#2e7d67'),
        lotus(295, 248, 1.25, '#fad0de', '#2e7d67'),
        lotus(242, 212, 0.85, '#f7b8cc', '#2e7d67'),
        dais(195, '#25615e', '#3e857e', '#d6f7ea')
      ].join('')
    },
    {
      name: 'Hàn Mai Tuyết Giản',
      sky: 'linear-gradient(180deg,#1a1f36 0%,#485478 54%,#e8dbe4 100%)',
      svg: [
        moon(128, 60, 23, '#fff7fb', '#d9d8f5'),
        ridge([[0, 148], [85, 102], [175, 142], [275, 96], [375, 138], [480, 106]], '#333e5c', 0.82),
        P('M85 102L112 120L66 118ZM275 96L305 116L252 114Z', '#f3eff7', null, null, 0.78),
        mist(156, 11, '#ffffff', 0.35),
        river(248, 225, 162, '#2d4666', '#eef3ff'),
        pagoda(240, 164, 2, 58, 22, '#272c42', '#e85a78'),
        bridge(150, 330, 168, 16, '#c7cedb', '#ffffff'),
        tree('plum', 58, 195, 1.15, '#261e29', '#ea5b7d'),
        tree('plum', 426, 195, 1.1, '#261e29', '#ea5b7d'),
        dais(195, '#d9dfe8', '#b8c3d4', '#f26b8a')
      ].join('')
    },
    {
      name: 'Tử Tiêu Kiếm Khê',
      sky: 'linear-gradient(180deg,#120b24 0%,#33215c 56%,#8a67a8 100%)',
      svg: [
        moon(342, 58, 24, '#f5e4b8', '#a67dff'),
        C(342, 58, 34, null, '#e8c97a', 0.9, 0.55),
        ridge([[0, 152], [65, 98], [135, 146], [220, 88], [310, 144], [405, 96], [480, 140]], '#21153d', 0.88),
        river(228, 246, 162, '#251c4a', '#e8c97a'),
        pagoda(120, 166, 3, 60, 22, '#1c1433', '#d4b26a'),
        tree('bamboo', 54, 195, 1.0, '#2a224a', '#8c75bf'),
        tree('bamboo', 432, 195, 1.05, '#2a224a', '#8c75bf'),
        mist(174, 10, '#c7a8ff', 0.22),
        dais(195, '#281d45', '#42306b', '#e8c97a')
      ].join('')
    }
  ];

  const mantleBase = 'M130 140Q96 112 60 110Q62 158 92 184Q112 197 130 200Z';
  const hemBase = 'M120 225Q98 286 54 365Q92 362 122 356L120 225Z';

  const robes = [
    {
      name: 'Huyền Kim Đạo Bào',
      color: '#1b1922',
      mantle: P(mantleBase, '#1b1922', '#dfb15b', 1.5) +
        P('M126 144Q96 122 68 118Q72 146 98 172', null, '#f5d487', 1.3, 0.9) +
        P('M130 140L118 196L130 200Z', '#2d2638', '#dfb15b', 0.9),
      hem: P(hemBase, '#1b1922', '#dfb15b', 1.5) +
        P('M114 236Q96 292 64 358M104 248Q92 298 84 354', null, '#dfb15b', 1.2, 0.85) +
        P('M60 354Q88 351 118 346', null, '#f7df9c', 2.2)
    },
    {
      name: 'Bạch Lam Tiên Y',
      color: '#dcecf7',
      mantle: P(mantleBase, '#dcecf7', '#589ad1', 1.4) +
        P('M130 146Q98 122 66 118Q76 154 114 188', '#a8d1f0', '#4888bf', 0.9, 0.85) +
        P('M60 110Q78 134 102 148', null, '#ffffff', 1.6, 0.9),
      hem: P(hemBase, '#dcecf7', '#589ad1', 1.4) +
        P('M118 232Q98 296 76 360L121 356Z', '#b9dcf5', null, null, 0.75) +
        P('M108 242Q88 302 60 360', null, '#ffffff', 1.5, 0.85)
    },
    {
      name: 'Tiên Hạc Vũ Y',
      color: '#f2f0ea',
      mantle: P('M130 140Q95 112 60 110Q64 134 78 150Q66 164 90 176Q108 194 130 200Z', '#f2f0ea', '#435b66', 1.4) +
        P('M124 146Q94 128 70 124M122 162Q98 148 76 150M124 180Q104 174 92 176', null, '#647f8c', 1.1, 0.85) +
        crane(94, 152, 0.85, '#c94c4c'),
      hem: P(hemBase, '#f2f0ea', '#435b66', 1.4) +
        P('M116 238Q92 298 62 360M114 274Q98 318 88 358', null, '#435b66', 1.1, 0.8) +
        crane(92, 326, 1.15, '#2b3d47')
    },
    {
      name: 'Thanh Liên Đạo Thường',
      color: '#244c49',
      mantle: P(mantleBase, '#244c49', '#9be3c8', 1.4) +
        P('M128 142Q100 122 68 118Q76 152 104 178', '#336b66', '#f2b8cb', 1, 0.9) +
        lotus(92, 158, 0.75, '#f5c2d3', '#8fd6be'),
      hem: P(hemBase, '#244c49', '#9be3c8', 1.4) +
        P('M58 356Q80 338 96 354Q108 338 120 350', '#336b66', '#f2b8cb', 1.1, 0.9) +
        lotus(88, 318, 1.1, '#f7c8d8', '#8fd6be')
    },
    {
      name: 'Hàn Mai Sương Bào',
      color: '#f5eef2',
      mantle: P(mantleBase, '#f5eef2', '#473e4f', 1.4) +
        P('M128 142Q102 152 72 130', null, '#3b2b36', 1.8, 0.9) +
        plum(96, 144, 1.0, '#e85a78', '#f7d58b') + plum(76, 128, 0.75, '#f2859f', '#f7d58b'),
      hem: P(hemBase, '#f5eef2', '#473e4f', 1.4) +
        P('M116 244Q96 294 64 352', null, '#3b2b36', 1.6, 0.85) +
        plum(88, 304, 1.2, '#e85a78', '#f7d58b') + plum(72, 336, 0.95, '#f2859f', '#f7d58b')
    },
    {
      name: 'Tử Tiêu Huyền Y',
      color: '#2d2240',
      mantle: P(mantleBase, '#2d2240', '#e3c072', 1.5) +
        P('M126 142L80 120L98 158L68 144L124 192', null, '#b694f5', 1.3, 0.9),
      hem: P(hemBase, '#2d2240', '#e3c072', 1.5) +
        P('M116 232L86 294L104 298L64 360', null, '#b694f5', 1.4, 0.88) +
        P('M58 352L90 342L120 350', null, '#e3c072', 1.8)
    }
  ];

  const halos = [
    {
      name: 'Huyền Kim Thái Cực Trận',
      svg: [
        C(0, 0, 88, '#dfb15b', '#dfb15b', 1.2, 0.14),
        C(0, 0, 82, null, '#f5d487', 1.6, 0.85),
        C(0, 0, 62, null, '#dfb15b', 1.1, 0.75, { 'stroke-dasharray': '5 4' }),
        P(star(8, 78, 52, 0), null, '#f7df9c', 1.2, 0.8),
        P(poly(rad(4, 48, 45)), null, '#dfb15b', 1.2, 0.75),
        ...[-35, 55, 145, 235].map(a => P(arc(88, a, a + 52), null, '#fff0bf', 3.2, 0.65, { 'stroke-linecap': 'round' })),
        ...rad(8, 82).map(([x, y]) => C(x, y, 2.3, '#fff0bf'))
      ].join('')
    },
    {
      name: 'Bạch Lam Lưu Quang Trận',
      svg: [
        C(0, 0, 88, '#7cc4ff', null, null, 0.12),
        C(0, 0, 80, null, '#b8e3ff', 1.4, 0.85),
        P(poly(rad(6, 76, 0)), null, '#8fd0ff', 1.1, 0.75),
        P(poly(rad(6, 76, 30)), null, '#eef8ff', 1.1, 0.75),
        C(0, 0, 44, null, '#9cd8ff', 1.2, 0.8),
        ...[0, 90, 180, 270].map(a => P(arc(86, a - 28, a + 28), null, '#ffffff', 3, 0.75, { 'stroke-linecap': 'round' }) + P(arc(68, a + 10, a + 62), null, '#6db9f7', 2.4, 0.65, { 'stroke-linecap': 'round' })),
        ...rad(12, 80).map(([x, y]) => C(x, y, 1.8, '#ffffff'))
      ].join('')
    },
    {
      name: 'Vân Hạc Thần Quang Trận',
      svg: [
        C(0, 0, 86, '#dcebe6', null, null, 0.12),
        P(arc(84, -145, -15) + ' ' + arc(84, 35, 165), null, '#f5f2e6', 2.8, 0.82, { 'stroke-linecap': 'round' }),
        P(arc(72, -160, 10) + ' ' + arc(72, 20, 190), null, '#9bc2bf', 1.6, 0.75, { 'stroke-linecap': 'round' }),
        ...Array.from({ length: 12 }, (_, i) => P(petal(46, 86, i * 30, 0.11), '#f7f5ed', '#7aa3a0', 0.7, 0.72)),
        P(star(6, 62, 34, 0), null, '#ffffff', 1.2, 0.8),
        crane(0, -68, 0.9, '#ffffff'),
        crane(0, 68, 0.9, '#ffffff')
      ].join('')
    },
    {
      name: 'Cửu Phẩm Liên Hoa Trận',
      svg: [
        C(0, 0, 88, '#7ce0c3', null, null, 0.12),
        ...Array.from({ length: 9 }, (_, i) => P(petal(38, 86, i * 40, 0.24), '#a8f0da', '#e6fff6', 0.9, 0.55)),
        ...Array.from({ length: 9 }, (_, i) => P(petal(26, 66, i * 40 + 20, 0.22), '#f7c8d8', '#ffffff', 0.8, 0.65)),
        C(0, 0, 50, null, '#ffffff', 1.3, 0.8),
        P(poly(rad(6, 48, 0)), null, '#d6fff2', 1.1, 0.85),
        ...[20, 140, 260].map(a => P(arc(88, a, a + 68), null, '#e6fff6', 2.8, 0.65, { 'stroke-linecap': 'round' }))
      ].join('')
    },
    {
      name: 'Hàn Mai Ngạo Tuyết Trận',
      svg: [
        C(0, 0, 86, '#f29cb3', null, null, 0.1),
        C(0, 0, 78, null, '#eef3ff', 1.4, 0.8),
        P(poly(rad(5, 82, 0)), null, '#f7b2c4', 1.3, 0.85),
        P(star(10, 72, 42, 0), null, '#ffffff', 1, 0.65),
        ...rad(5, 78, 0).map(([x, y]) => plum(x, y, 1.35, '#ea5b7d', '#fff1b8')),
        ...[18, 90, 162, 234, 306].map(a => P(arc(88, a - 16, a + 16), null, '#ffffff', 2.6, 0.72, { 'stroke-linecap': 'round' }))
      ].join('')
    },
    {
      name: 'Chu Thiên Tinh Đấu Trận',
      svg: [
        C(0, 0, 88, '#9b78e8', null, null, 0.13),
        C(0, 0, 82, null, '#e8c97a', 1.5, 0.85),
        C(0, 0, 68, null, '#c7a8ff', 1.1, 0.75, { 'stroke-dasharray': '2 5' }),
        P(poly(rad(3, 76, 0)), null, '#e8c97a', 1.3, 0.85),
        P(poly(rad(3, 76, 180)), null, '#d4bdff', 1.3, 0.85),
        ...rad(12, 82).map(([x, y], i) => C(x, y, i % 3 ? 1.5 : 2.8, i % 3 ? '#d4bdff' : '#fff0bf')),
        ...[0, 120, 240].map(a => P(arc(88, a - 25, a + 35), null, '#fff0bf', 3, 0.68, { 'stroke-linecap': 'round' }))
      ].join('')
    }
  ];

  return { scenes, robes, halos };
})();

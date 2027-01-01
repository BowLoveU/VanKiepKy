const ValleySeasons = (() => {
  'use strict';

  const SEASONS = ['Xuân', 'Hạ', 'Thu', 'Đông'];

  const WINGS = [
    { key: 'east', name: 'Khu Đông · Tháp Chuông', reward: { ore: 10 }, desc: 'chuông đồng cổ và vỉa huyền thiết' },
    { key: 'center', name: 'Khu Trung · Điện Cát', reward: { herb: 8 }, desc: 'hạt linh thảo khô ngàn năm' },
    { key: 'west', name: 'Khu Tây · Kho Cổ', reward: { coin: 30 }, desc: 'túi linh thạch niêm phong' }
  ];

  const MANAGERS = {
    guild: {
      name: 'Thương hội',
      visitorsPerSeason: 36,
      theftRate: 0.22,
      feePerVisitor: 2,
      note: 'Đông khách vãng lai, thu nhập cao nhưng dễ lơi lỏng nạn móc túi.'
    },
    militia: {
      name: 'Dân phòng địa phương',
      visitorsPerSeason: 24,
      theftRate: 0.06,
      feePerVisitor: 1.5,
      note: 'Tuần tra chặt chẽ, ít mất hàng, lượng khách ổn định.'
    },
    sect: {
      name: 'Đệ tử tông môn',
      visitorsPerSeason: 30,
      theftRate: 0.03,
      feePerVisitor: 1.8,
      note: 'Uy tín cao, gần như triệt tiêu trộm cắp và tăng khách qua từng năm.'
    }
  };

  function escHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function intVal(val, fallback) {
    return typeof val === 'number' && Number.isFinite(val) ? Math.trunc(val) : fallback;
  }

  function normSeason(val) {
    const n = intVal(val, 0);
    return ((n % 4) + 4) % 4;
  }

  function getHeroInfo(hero) {
    const h = hero && typeof hero === 'object' ? hero : {};
    return {
      age: intVal(h.age, 18),
      level: intVal(h.level, 1),
      job: h.job ? String(h.job) : 'Tán tu',
      sect: h.sect ? String(h.sect) : 'Tự do',
      name: h.name ? String(h.name) : 'Đạo hữu',
      season: normSeason(h.season),
      coin: typeof h.coin === 'number' && Number.isFinite(h.coin) ? h.coin : null
    };
  }

  function readTime(state, heroInfo) {
    const s = state && typeof state === 'object' ? state : {};
    const baseSeason = s.baseSeason != null ? normSeason(s.baseSeason) : heroInfo.season;
    const baseAge = s.baseAge != null ? intVal(s.baseAge, heroInfo.age) : heroInfo.age;
    const seasonsPassed = intVal(s.seasonsPassed, 0);
    const yearsGranted = intVal(s.yearsGranted, 0);
    const curSeasonIdx = (baseSeason + seasonsPassed) % 4;
    const nextSeasonIdx = (curSeasonIdx + 1) % 4;
    const localYear = 1 + Math.floor(seasonsPassed / 4);
    const seasonInYear = seasonsPassed % 4;
    const displayAge = Math.max(heroInfo.age, baseAge + yearsGranted);
    return {
      baseSeason,
      baseAge,
      seasonsPassed,
      yearsGranted,
      curSeasonIdx,
      curSeasonName: SEASONS[curSeasonIdx],
      nextSeasonName: SEASONS[nextSeasonIdx],
      localYear,
      seasonInYear,
      displayAge
    };
  }

  function initState(id, state, heroInfo) {
    if (state.id == null) state.id = id;
    if (state.baseSeason == null) state.baseSeason = heroInfo.season;
    if (state.baseAge == null) state.baseAge = heroInfo.age;
    if (state.seasonsPassed == null) state.seasonsPassed = 0;
    if (state.yearsGranted == null) state.yearsGranted = 0;
  }

  function advanceSeasons(state, count, heroInfo) {
    initState(state.id, state, heroInfo);
    const step = Math.max(1, intVal(count, 1));
    state.seasonsPassed += step;
    const newTotalYears = Math.floor(state.seasonsPassed / 4);
    const deltaYears = newTotalYears - state.yearsGranted;
    state.yearsGranted = newTotalYears;
    return deltaYears;
  }

  function checkCoin(state, heroInfo, cost) {
    if (cost <= 0 || heroInfo.coin === null) return true;
    if (heroInfo.coin >= cost) return true;
    state.result = `Không đủ linh thạch (cần ${cost}, hiện có ${heroInfo.coin}).`;
    return false;
  }

  function buildDelta(parts) {
    const out = {};
    for (const k of ['coin', 'ore', 'herb', 'years']) {
      const v = intVal(parts[k], 0);
      if (v !== 0) out[k] = v;
    }
    return out;
  }

  function btn(key, label, disabled) {
    return `<button type="button" data-tale="${escHtml(key)}"${disabled ? ' disabled' : ''}>${escHtml(label)}</button>`;
  }

  function oneSeason(time, label) {
    return label + (time.seasonInYear === 3 ? ' · 1 năm' : '');
  }

  function seasonButtons(time, includeYearSkip) {
    let html = btn('next_season', oneSeason(time, `Qua mùa (sang ${time.nextSeasonName})`));
    if (includeYearSkip) {
      html += btn('pass_year', 'Đợi 1 năm (+4 mùa)');
    }
    return html;
  }

  function renderHeader(title, time, heroInfo) {
    const status = `${heroInfo.name} · ${heroInfo.sect}`;
    return `<h3>${escHtml(title.replace(/^\d+ · /, ''))}</h3>
<div class="vs-meta-bar">
  <span class="vs-meta-chip">Mùa địa phương: <strong>${escHtml(time.curSeasonName)}</strong> (Năm ${time.localYear}, ${time.seasonInYear}/4 mùa)</span>
  <span class="vs-meta-chip">Tuổi: <strong>${time.displayAge}</strong></span>
  <span class="vs-meta-chip">${escHtml(status)}</span>
</div>`;
  }

  function wrapView(title, time, heroInfo, bodyHtml, buttonsHtml, detailsTitle, detailsBody) {
    return `<div class="vs-tale">
${renderHeader(title, time, heroInfo)}
${bodyHtml}
<div class="fate-grid">${buttonsHtml}</div>
<details><summary>${escHtml(detailsTitle)}</summary><p>${escHtml(detailsBody)}</p></details>
</div>`;
  }

  /* 374: Bờ cát hiện đường (hỗ trợ cả bản đồ lẫn khung cảnh đối thoại) */
  function renderShorelineSvg(discoveredTargets, caption) {
    const targets = Array.isArray(discoveredTargets) ? discoveredTargets.slice(0, 2) : [];
    const labels = targets.map((t, i) => {
      const y = i ? 80 : 43;
      const track = i ? 'M22 74 Q70 72 94 62 Q124 54 148 80' : 'M22 74 Q70 72 94 62 Q124 53 148 43';
      return `<path class="vs-mud-path" pathLength="1" d="${track}"/>
<circle class="vs-route-node" cx="148" cy="${y}" r="5"/>
<text class="vs-route-label" x="160" y="${y + 5}">${escHtml(t)}</text>`;
    }).join('');
    const steps = targets.length ? [[42,71],[61,72],[83,64],[117,55]] : [];
    if (targets.length > 1) steps.push([118,64]);
    const feet = steps.map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i===4?20:-12})">
      <path class="vs-footprint vs-footprint-${i+1}" d="M-4 -2Q-2 -3 1 -2Q6 -3 6 0Q6 3 1 2Q-2 1 -4 2Z"/></g>`).join('');

    return `<div class="vs-map-layer vs-shore-reveal" data-effect="374" aria-label="Bờ cát hiện đường khi nước rút">
  <svg class="vs-map-svg" viewBox="0 0 320 112" role="img" aria-label="Hai nét bờ cũ mới và dấu chân trên bùn ướt">
    <path class="vs-shore-old" d="M 16 24 Q 110 18 205 26 T 304 22" />
    <path class="vs-shore-new" d="M 16 86 Q 112 78 208 96 T 304 92" />
    ${labels}${feet}
    <text class="vs-route-label" x="18" y="16">Mức nước cũ</text>
    <text class="vs-route-label" x="18" y="106">Mức nước mới</text>
  </svg>
  <div class="vs-map-caption">${escHtml(caption || 'Nước rút lộ đường bùn ướt từ gần ra xa; dấu chân chỉ hướng tới nơi đã khám phá.')}</div>
</div>`;
  }

  /* 377: Đàn hạc báo mùa — chỉ bay một lượt khi mở bản đồ sau biến cố */
  function renderCraneFlightSvg(animateFlight) {
    if (!animateFlight) {
      return `<div class="vs-map-layer vs-crane-settled" data-effect="377-settled">Đàn hạc đã qua cửa sông và đậu bên hồ mới.</div>`;
    }
    return `<div class="vs-map-layer vs-crane-flight" data-effect="377" data-crane-flight="once" aria-label="Đàn hạc tách đôi ở cửa sông rồi nhập lại về hướng hồ mới">
  <svg class="vs-map-svg" viewBox="0 0 320 112" role="img" aria-label="Đội hình đàn hạc tách đôi ở cửa sông rồi nhập lại">
    <path class="vs-crane-guide" d="M 36 56 Q 120 22 204 40 T 276 56" />
    <path class="vs-crane-guide" d="M 36 56 Q 120 90 204 72 T 276 56" />
    <circle class="vs-route-node" cx="36" cy="56" r="4" />
    <circle class="vs-route-node" cx="276" cy="56" r="4" />
    <text class="vs-route-label" x="20" y="76">Cửa sông</text>
    <text class="vs-route-label" x="252" y="76">Hồ mới</text>
    <g class="vs-crane-flock-north">
      <path class="vs-crane-wing" d="M 30 56 L 38 50 L 46 56 M 42 48 L 49 43 L 56 48" />
    </g>
    <g class="vs-crane-flock-south">
      <path class="vs-crane-wing" d="M 30 56 L 38 62 L 46 56 M 42 64 L 49 69 L 56 64" />
    </g>
  </svg>
  <div class="vs-map-caption">Đàn hạc tách đôi ở cửa sông rồi nhập lại theo hướng hồ mới.</div>
</div>`;
  }

  /* ================== 279: Đàn hạc đổi đường bay ================== */
  const tale279 = {
    view(state, heroInfo, time) {
      const choice = state.choice || null;
      const elapsedAfter = choice ? time.seasonsPassed - intVal(state.choiceSeason, 0) : 0;
      const readyInspect = Boolean(choice) && elapsedAfter >= 2;
      const names = {
        shelter: 'Dựng nơi trú ở bến cũ',
        guards: 'Thuê người canh thượng nguồn',
        follow: 'Theo đàn tìm hồ mới'
      };
      let body = '<p>Thợ săn ở thượng nguồn khiến đàn hạc đổi đường bay. Hãy xử lý biến cố rồi chờ đủ hai mùa để kiểm tra cả nơi hạc rời đi lẫn nơi chúng đến.</p>';
      if (choice) {
        body += `<div class="vs-panel">
<p>Quyết định: <strong>${escHtml(names[choice])}</strong> · Đã trôi <strong>${elapsedAfter}/2 mùa</strong> sau biến cố.</p>
<p>Nơi hạc rời đi: ${state.originChecked ? escHtml(state.originReport) : 'Chưa kiểm tra'}.</p>
<p>Nơi hạc đến: ${state.destChecked ? escHtml(state.destReport) : 'Chưa kiểm tra'}.</p>
</div>`;
      }
      let buttons = '';
      if (!choice) {
        buttons += btn('shelter', 'Dựng nơi trú (-35 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 35);
        buttons += btn('guards', 'Thuê người canh (-50 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 50);
        buttons += btn('follow', oneSeason(time, 'Theo đàn tìm hồ mới (+1 mùa)'));
      } else {
        if (!state.originChecked) {
          buttons += btn('inspect_origin', readyInspect ? 'Kiểm tra nơi hạc rời đi' : 'Kiểm tra nơi rời đi (đợi đủ 2 mùa)', !readyInspect);
        }
        if (!state.destChecked) {
          buttons += btn('inspect_dest', readyInspect ? 'Kiểm tra nơi hạc đến' : 'Kiểm tra nơi đến (đợi đủ 2 mùa)', !readyInspect);
        }
      }
      buttons += seasonButtons(time, false);
      return wrapView(
        '279 · Đàn hạc đổi đường bay',
        time,
        heroInfo,
        body,
        buttons,
        'Ghi chú biến đổi hai đầu tuyến bay',
        'Khi đàn hạc đổi trú, mở bản đồ sẽ thấy đội hình tách đôi ở cửa sông rồi nhập lại về hồ mới đúng một lượt. Chỉ sau hai mùa mới kiểm chứng đủ cả bến cũ và hồ mới.'
      );
    },
    act(state, key, heroInfo) {
      if (key === 'next_season') {
        const years = advanceSeasons(state, 1, heroInfo);
        const time = readTime(state, heroInfo);
        state.result = `Thời tiết chuyển sang mùa ${time.curSeasonName} (năm ${time.localYear}).`;
        return buildDelta({ years });
      }
      if (!state.choice && (key === 'shelter' || key === 'guards' || key === 'follow')) {
        const cost = key === 'shelter' ? 35 : key === 'guards' ? 50 : 0;
        if (!checkCoin(state, heroInfo, cost)) return {};
        state.choice = key;
        state.craneMoved = true;
        let years = 0;
        if (key === 'follow') {
          years = advanceSeasons(state, 1, heroInfo);
          state.choiceSeason = state.seasonsPassed - 1;
          state.result = 'Ngươi men theo cánh hạc vượt cửa sông tìm hồ mới, mất một mùa lần dấu.';
        } else {
          state.choiceSeason = state.seasonsPassed;
          state.result = key === 'shelter'
            ? 'Đã dựng bãi lau trú ẩn ở bến cũ; một nửa đàn hạc vẫn tách hướng bay về hồ mới.'
            : 'Đã thuê người canh gác thượng nguồn đuổi thợ săn; đàn hạc tạm ổn định tuyến mới.';
        }
        return buildDelta({ coin: -cost, years });
      }
      const elapsed = state.choice ? state.seasonsPassed - intVal(state.choiceSeason, 0) : 0;
      if (state.choice && elapsed >= 2 && (key === 'inspect_origin' || key === 'inspect_dest')) {
        let delta = {};
        if (key === 'inspect_origin' && !state.originChecked) {
          state.originChecked = true;
          state.originReport = state.choice === 'guards'
            ? 'Thượng nguồn vắng bẫy săn, hạc non quay lại kiếm ăn.'
            : state.choice === 'shelter'
              ? 'Bãi trú nhân tạo giữ lại được mấy cặp hạc già.'
              : 'Bến cũ vắng hạc nhưng lau sậy bắt đầu hồi xanh.';
          state.result = `Kiểm tra nơi hạc rời đi: ${state.originReport}`;
          if (state.choice === 'guards') delta = { coin: 20 };
        } else if (key === 'inspect_dest' && !state.destChecked) {
          state.destChecked = true;
          state.destReport = state.choice === 'follow'
            ? 'Hồ ẩn giữa khe núi tụ đàn đông đúc, ven bờ mọc nhiều linh thảo.'
            : 'Đàn hạc lập bầy an toàn tại hồ mới phía hạ lưu.';
          state.result = `Kiểm tra nơi hạc đến: ${state.destReport}`;
          if (state.choice === 'follow') delta = { herb: 12 };
          else if (state.choice === 'shelter') delta = { coin: 15 };
          else delta = { herb: 6 };
        }
        if (state.originChecked && state.destChecked && !state.won) {
          state.won = true;
          state.result += ' Đã kiểm chứng trọn vẹn cả nơi rời đi lẫn nơi đàn hạc định cư.';
        }
        return buildDelta(delta);
      }
      state.result = 'Chưa đủ điều kiện thực hiện lựa chọn này.';
      return {};
    }
  };

  /* ================== 280: Tro núi lửa ================== */
  const VOLCANO_PLANS = {
    harvest_early: { label: 'Thu non ngay', cost: 0, h1: 8, h2: 6, note: 'Cứu gấp vụ đầu nhưng gốc thảo suy yếu.' },
    cover_fields: { label: 'Che ruộng chắn tro', cost: 25, h1: 16, h2: 18, note: 'Giữ được phần lớn vụ đầu, vụ sau vừa phải.' },
    let_settle: { label: 'Để tro lắng xuống đất', cost: 0, h1: 2, h2: 42, note: 'Hy sinh vụ đầu để tro giàu khoáng nuôi vụ sau bội thu.' }
  };

  const tale280 = {
    view(state, heroInfo, time) {
      const planKey = state.plan || null;
      const plan = planKey ? VOLCANO_PLANS[planKey] : null;
      const elapsed = plan ? time.seasonsPassed - intVal(state.planSeason, 0) : 0;
      const canSecond = Boolean(plan) && !state.secondHarvested && elapsed >= 2;

      let body = '<p>Tro núi lửa che nắng khiến dược thảo ngừng lớn ở vụ đầu, nhưng lớp tro sẽ biến thành đất màu cho vụ sau.</p>';
      if (plan) {
        body += `<div class="vs-panel">
<p>Cách xử lý vụ đầu: <strong>${escHtml(plan.label)}</strong> · Thu vụ đầu: <strong>+${plan.h1} dược thảo</strong>.</p>
<p>Tiến độ tới vụ sau: <strong>${Math.min(2, elapsed)}/2 mùa</strong>.</p>`;
        if (state.secondHarvested) {
          const rows = Object.values(VOLCANO_PLANS).map(option => {
            const {label, h1, h2} = option;
            const choice = option === plan ? '<strong>' + label + ' (đã chọn)</strong>' : label;
            return `<tr><th scope="row">${choice}</th><td>${h1}</td><td>${h2}</td><td>${h1 + h2}</td></tr>`;
          });
          body += `<table class="vs-table" aria-label="Sản lượng dược thảo">
<tr><th scope="col">Phương án</th><th scope="col">Vụ đầu</th><th scope="col">Vụ sau</th><th scope="col">Tổng hai vụ</th></tr>
${rows.join('')}</table>`;
        }
        body += '</div>';
      }

      let buttons = '';
      if (!plan) {
        buttons += btn('harvest_early', 'Thu non ngay (+8 thảo vụ đầu)');
        buttons += btn('cover_fields', 'Che ruộng chắn tro (-25 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 25);
        buttons += btn('let_settle', 'Để tro lắng xuống đất (chờ vụ sau)');
      } else if (!state.secondHarvested) {
        buttons += btn('harvest_second', canSecond ? 'Thu hoạch vụ sau' : 'Thu hoạch vụ sau (đợi đủ 2 mùa)', !canSecond);
      }
      buttons += seasonButtons(time, false);
      return wrapView(
        '280 · Tro núi lửa',
        time,
        heroInfo,
        body,
        buttons,
        'Đánh giá theo tổng sản lượng hai vụ',
        'Đừng chỉ nhìn vụ đầu ít hay nhiều; hãy chờ qua hai mùa để so tổng sản lượng cả hai vụ.'
      );
    },
    act(state, key, heroInfo) {
      if (key === 'next_season') {
        const years = advanceSeasons(state, 1, heroInfo);
        const time = readTime(state, heroInfo);
        state.result = `Lớp tro tiếp tục lắng qua mùa ${time.curSeasonName} (năm ${time.localYear}).`;
        return buildDelta({ years });
      }
      if (!state.plan && VOLCANO_PLANS[key]) {
        const p = VOLCANO_PLANS[key];
        if (!checkCoin(state, heroInfo, p.cost)) return {};
        state.plan = key;
        state.planSeason = state.seasonsPassed;
        state.firstYield = p.h1;
        state.result = `${p.label}: thu vụ đầu +${p.h1} dược thảo. ${p.note}`;
        return buildDelta({ coin: -p.cost, herb: p.h1 });
      }
      const elapsed = state.plan ? state.seasonsPassed - intVal(state.planSeason, 0) : 0;
      if (key === 'harvest_second' && state.plan && !state.secondHarvested && elapsed >= 2) {
        const p = VOLCANO_PLANS[state.plan];
        state.secondHarvested = true;
        state.secondYield = p.h2;
        state.totalYield = p.h1 + p.h2;
        state.won = true;
        state.result = `Thu hoạch vụ sau +${p.h2} dược thảo. Tổng hai vụ đạt ${state.totalYield} dược thảo.`;
        return buildDelta({ herb: p.h2 });
      }
      state.result = 'Cần chờ đủ hai mùa sau biến cố để thu hoạch vụ sau.';
      return {};
    }
  };

  /* ================== 281: Con sông đổi dòng ================== */
  const tale281 = {
    view(state, heroInfo, time) {
      const choice = state.choice || null;
      const discovered = Array.isArray(state.discovered) ? state.discovered : [];
      let body = '<p>Một trận lở núi tạo nhánh sông mới, làm cạn bến cũ. Khi nước rút, đường bùn ướt lộ dần lối sang bờ bên kia.</p>';
      if (choice) {
        body += `<div class="vs-panel">
<p>Công trình đã mở: <strong>${choice === 'salvage_boats' ? 'Vớt thuyền giữ đường chợ cũ' : 'Khai bến mới gần mỏ'}</strong>.</p>
<p>Lối bản đồ Đường Chợ Cũ → Mục tiêu: <strong>${state.oldRouteOk ? 'Thông suốt' : 'Chưa kiểm chứng'}</strong>.</p>
<p>Lối bản đồ Bến Mỏ Mới → Mục tiêu: <strong>${state.newRouteOk ? 'Thông suốt' : 'Chưa kiểm chứng'}</strong>.</p>
</div>`;
        body += renderShorelineSvg(discovered, 'Mức nước cũ và mới hiện rõ; dấu chân dẫn tới tuyến đường đã khảo sát.');
      }
      let buttons = '';
      if (!choice) {
        buttons += btn('salvage_boats', 'Vớt thuyền giữ đường chợ cũ (-20 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 20);
        buttons += btn('open_mine_dock', 'Khai bến mới gần mỏ (-30 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 30);
      } else {
        if (!state.oldRouteOk) buttons += btn('check_old_route', 'Khảo sát lối bản đồ Đường Chợ Cũ');
        if (!state.newRouteOk) buttons += btn('check_new_route', 'Khảo sát lối bản đồ Bến Mỏ Mới');
      }
      buttons += seasonButtons(time, false);
      return wrapView(
        '281 · Con sông đổi dòng',
        time,
        heroInfo,
        body,
        buttons,
        'Hai tuyến bản đồ và bờ cát hiện đường',
        'Dù chọn vớt thuyền hay khai bến mỏ, cả hai bản đồ sau biến cố đều phải còn lối thông đến mục tiêu cốt truyện.'
      );
    },
    act(state, key, heroInfo) {
      if (key === 'next_season') {
        const years = advanceSeasons(state, 1, heroInfo);
        const time = readTime(state, heroInfo);
        state.result = `Phù sa bồi lắng thêm qua mùa ${time.curSeasonName}.`;
        return buildDelta({ years });
      }
      if (!state.choice && (key === 'salvage_boats' || key === 'open_mine_dock')) {
        const cost = key === 'salvage_boats' ? 20 : 30;
        if (!checkCoin(state, heroInfo, cost)) return {};
        state.choice = key;
        state.waterReceded = true;
        state.discovered = key === 'salvage_boats' ? ['Đường Chợ Cũ'] : ['Bến Mỏ Mới'];
        const ore = key === 'open_mine_dock' ? 12 : 0;
        state.result = key === 'salvage_boats'
          ? 'Đã vớt thuyền mắc cạn, khơi thông lạch chợ cũ; bờ cát lộ lối bước đầu.'
          : 'Đã đóng cọc mở bến mới gần mỏ (+12 quặng); bờ cát lộ lối quanh ghềnh đá.';
        return buildDelta({ coin: -cost, ore });
      }
      if (state.choice && (key === 'check_old_route' || key === 'check_new_route')) {
        if (!Array.isArray(state.discovered)) state.discovered = [];
        if (key === 'check_old_route' && !state.oldRouteOk) {
          state.oldRouteOk = true;
          if (!state.discovered.includes('Đường Chợ Cũ')) state.discovered.push('Đường Chợ Cũ');
          state.result = 'Đã xác nhận bản đồ Đường Chợ Cũ vẫn nối thông tới mục tiêu cốt truyện.';
        } else if (key === 'check_new_route' && !state.newRouteOk) {
          state.newRouteOk = true;
          if (!state.discovered.includes('Bến Mỏ Mới')) state.discovered.push('Bến Mỏ Mới');
          state.result = 'Đã xác nhận bản đồ Bến Mỏ Mới có lối vượt bãi bùn tới mục tiêu cốt truyện.';
        }
        if (state.oldRouteOk && state.newRouteOk && !state.won) {
          state.won = true;
          state.result += ' Cả hai bản đồ đều thông suốt và thương nhân gửi thêm +15 linh thạch tạ lễ.';
          return buildDelta({ coin: 15 });
        }
        return {};
      }
      state.result = 'Hãy xử lý nhánh sông trước khi khảo sát hai tuyến bản đồ.';
      return {};
    }
  };

  /* ================== 282: Rừng thiếu thú săn ================== */
  function stepEcosystem(state, yearsToAdd) {
    if (!state.policy) return;
    for (let i = 0; i < yearsToAdd; i += 1) {
      state.ecoYears = intVal(state.ecoYears, 0) + 1;
      if (state.policy === 'release_wolves') {
        state.wolves = Math.min(14, Math.max(2, intVal(state.wolves, 2) + (state.ecoYears <= 4 ? 2 : 1)));
        state.rabbits = Math.max(36, Math.round(intVal(state.rabbits, 120) * 0.84));
        state.crops = Math.min(96, intVal(state.crops, 25) + 8);
      } else if (state.policy === 'relocate_rabbits') {
        state.wolves = 0;
        if (state.ecoYears <= 3) {
          state.rabbits = Math.max(45, intVal(state.rabbits, 120) - 22);
          state.crops = Math.min(72, intVal(state.crops, 25) + 10);
        } else {
          state.rabbits = Math.min(135, intVal(state.rabbits, 50) + 14);
          state.crops = Math.max(35, intVal(state.crops, 60) - 5);
        }
      } else {
        state.wolves = 0;
        state.rabbits = state.ecoYears <= 5 ? Math.min(150, intVal(state.rabbits, 120) + 6) : Math.max(70, intVal(state.rabbits, 140) - 10);
        state.crops = Math.min(62, Math.max(40, intVal(state.crops, 25) + (state.ecoYears <= 3 ? 11 : -2)));
      }
    }
  }

  // Older saves counted complete local years and carried the route's partial year.
  function observedSeasons(state) {
    return state.ecoSeasons ?? (intVal(state.ecoYears, 0) * 4 + intVal(state.seasonsPassed, 0) % 4);
  }

  const tale282 = {
    view(state, heroInfo, time) {
      const policy = state.policy || null;
      const wolves = state.wolves != null ? state.wolves : 0;
      const rabbits = state.rabbits != null ? state.rabbits : 120;
      const crops = state.crops != null ? state.crops : 25;
      const ecoYears = intVal(state.ecoYears, 0);
      const observed = policy ? observedSeasons(state) : 0;
      const policyLabel = {
        build_fence: 'Dựng rào chắn ruộng',
        relocate_rabbits: 'Chuyển đàn thỏ đi nơi khác',
        release_wolves: 'Thả lại cặp lang đã thuần'
      }[policy] || 'Chưa chọn';

      let body = `<p>Lang yêu bị diệt sạch khiến đàn thỏ sinh sôi phá ruộng. Hãy chọn biện pháp rồi cho thế giới vận hành đủ 10 năm để xem quần thể tự hồi phục.</p>
<div class="vs-panel">
<p>Biện pháp: <strong>${escHtml(policyLabel)}</strong> · Thời gian theo dõi: <strong>${ecoYears}/10 năm${policy && !state.won ? ' (' + observed + '/40 mùa)' : ''}</strong></p>
<p>Lang: <strong>${wolves}</strong> · Thỏ: <strong>${rabbits}</strong> · Độ phủ ruộng & rừng: <strong>${crops}%</strong></p>
</div>`;

      let buttons = '';
      if (!policy) {
        buttons += btn('build_fence', 'Dựng rào chắn ruộng (-25 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 25);
        buttons += btn('relocate_rabbits', 'Chuyển đàn thỏ đi nơi khác (-10 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 10);
        buttons += btn('release_wolves', 'Thả lại cặp lang đã thuần (-35 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 35);
      } else if (!state.won && observed <= 28) {
        buttons += btn('pass_three_years', 'Quan sát 3 năm (+12 mùa)');
      }
      if (!state.won) buttons += seasonButtons(time, Boolean(policy) && observed <= 36);
      return wrapView(
        '282 · Rừng thiếu thú săn',
        time,
        heroInfo,
        body,
        buttons,
        'Cân bằng sinh thái mười năm',
        'Rào chắn hay chuyển thỏ chỉ giảm hại tạm thời; thả lại cặp lang thuần giúp thiên địch tự điều chỉnh quần thể qua 10 năm.'
      );
    },
    act(state, key, heroInfo) {
      if (state.won) return {};
      if (!state.policy && (key === 'build_fence' || key === 'relocate_rabbits' || key === 'release_wolves')) {
        const cost = key === 'build_fence' ? 25 : key === 'relocate_rabbits' ? 10 : 35;
        if (!checkCoin(state, heroInfo, cost)) return {};
        state.policy = key;
        state.ecoYears = 0;
        state.ecoSeasons = 0;
        state.wolves = key === 'release_wolves' ? 2 : 0;
        state.rabbits = key === 'relocate_rabbits' ? 75 : 120;
        state.crops = key === 'build_fence' ? 50 : 30;
        state.result = key === 'release_wolves'
          ? 'Đã thả cặp lang đã thuần vào bìa rừng. Cần quan sát đủ 10 năm.'
          : key === 'relocate_rabbits'
            ? 'Đã di dời bớt đàn thỏ sang thung lũng lân cận.'
            : 'Đã dựng rào tre đá quanh ruộng thuốc.';
        return buildDelta({ coin: -cost });
      }
      const seasonStep = key === 'next_season' ? 1 : key === 'pass_year' ? 4 : key === 'pass_three_years' ? 12 : 0;
      if (seasonStep > 0) {
        const observed = observedSeasons(state);
        if (!state.policy && seasonStep > 1 || state.policy && observed + seasonStep > 40) return {};
        const years = advanceSeasons(state, seasonStep, heroInfo);
        if (state.policy) {
          state.ecoSeasons = observed + seasonStep;
          stepEcosystem(state, Math.floor(state.ecoSeasons / 4) - Math.floor(observed / 4));
        }
        let herb = 0;
        if (state.policy && intVal(state.ecoYears, 0) >= 10 && !state.won) {
          state.won = true;
          herb = state.policy === 'release_wolves' ? 20 : 8;
          state.result = `Sau ${state.ecoYears} năm: Lang ${state.wolves}, Thỏ ${state.rabbits}, Rừng/ruộng hồi phục ${state.crops}%. Thu hoạch +${herb} dược thảo.`;
        } else {
          const time = readTime(state, heroInfo);
          state.result = `Đã qua sang mùa ${time.curSeasonName} (năm ${time.localYear}). Quần thể đang biến đổi.`;
        }
        return buildDelta({ years, herb });
      }
      state.result = 'Hãy chọn một biện pháp sinh thái trước.';
      return {};
    }
  };

  /* ================== 283: Thành phố dưới cát ================== */
  function getSandState(state) {
    const step = intVal(state.seasonsPassed, 0);
    const openIdx = step % 3;
    const altIdx = (step + 1) % 3;
    const nextOpenIdx = (step + 1) % 3;
    const buried = state.buriedWing != null ? intVal(state.buriedWing, -1) : -1;
    const dug = state.dug && typeof state.dug === 'object' ? state.dug : {};
    return { openIdx, altIdx, nextOpenIdx, buried, dug };
  }

  const tale283 = {
    view(state, heroInfo, time) {
      const sand = getSandState(state);
      const prevWind = time.seasonsPassed > 0
        ? `Dấu gió hôm trước thổi bạt cồn cát nên mùa này ${WINGS[sand.openIdx].name} lộ rõ cửa vào.`
        : 'Dấu gió hôm qua vừa quét sạch bậc thềm đầu tiên ở Khu Đông.';
      const nextWind = `Gió hôm nay đang xoáy về phía đối diện, báo trước mùa sau sẽ thổi lộ cửa ${WINGS[sand.nextOpenIdx].name}.`;

      let body = `<p>Gió sa mạc đẩy cồn cát qua ba khu phế tích. Đào một khu hôm nay sẽ khiến cát sụt lấp lối vào khu kế bên cho tới mùa sau.</p>
<div class="vs-panel">
<p><strong>Dấu gió:</strong> ${escHtml(prevWind)} ${escHtml(nextWind)}</p>
<ul>`;
      for (let i = 0; i < 3; i += 1) {
        const w = WINGS[i];
        const done = Boolean(sand.dug[w.key]);
        let st = 'Bị cồn cát vùi (chờ gió mùa sau)';
        if (done) st = 'Đã khai quật xong';
        else if (sand.buried === i) st = 'Vừa bị cát sụt lấp do đào khu kế bên (chờ Qua mùa)';
        else if (i === sand.openIdx || i === sand.altIdx) st = 'Đang lộ cửa vào';
        body += `<li><strong>${escHtml(w.name)}</strong>: ${escHtml(st)}</li>`;
      }
      body += '</ul></div>';

      let buttons = '';
      for (let i = 0; i < 3; i += 1) {
        const w = WINGS[i];
        const done = Boolean(sand.dug[w.key]);
        const reachable = !done && sand.buried !== i && (i === sand.openIdx || i === sand.altIdx);
        buttons += btn(`dig_${w.key}`, `Đào ${w.name}`, !reachable);
      }
      buttons += seasonButtons(time, false);
      return wrapView(
        '283 · Thành phố dưới cát',
        time,
        heroInfo,
        body,
        buttons,
        'Đọc dấu gió để chọn thứ tự đào',
        'Đào khu hiện tại sẽ làm lấp khu kế bên tới hết mùa. Quan sát dấu gió hôm trước giúp biết cửa nào sắp lộ ở mùa kế tiếp.'
      );
    },
    act(state, key, heroInfo) {
      if (key === 'next_season') {
        const years = advanceSeasons(state, 1, heroInfo);
        state.buriedWing = null;
        const sand = getSandState(state);
        const time = readTime(state, heroInfo);
        state.result = `Gió mùa ${time.curSeasonName} thổi dạt cát đúng như dự báo, lộ cửa ${WINGS[sand.openIdx].name}.`;
        return buildDelta({ years });
      }
      const idx = WINGS.findIndex((w) => `dig_${w.key}` === key);
      if (idx >= 0) {
        const sand = getSandState(state);
        const w = WINGS[idx];
        if (sand.dug[w.key]) {
          state.result = `${w.name} đã được khai quật rồi.`;
          return {};
        }
        if (sand.buried === idx || (idx !== sand.openIdx && idx !== sand.altIdx)) {
          state.result = `Cửa ${w.name} đang bị cát lấp, cần chờ qua mùa theo chiều gió.`;
          return {};
        }
        if (!state.dug) state.dug = {};
        state.dug[w.key] = true;
        const nextBuried = (idx + 1) % 3;
        state.buriedWing = nextBuried;
        const allDone = WINGS.every((item) => state.dug[item.key]);
        if (allDone) state.won = true;
        state.result = `Khai quật ${w.name}, thu được ${w.desc}! Cát sụt tạm lấp lối ${WINGS[nextBuried].name} tới mùa sau.`
          + (allDone ? ' Đã khám phá trọn vẹn cả ba khu phế tích dưới cát.' : '');
        return buildDelta(w.reward);
      }
      state.result = 'Lựa chọn không hợp lệ tại phế tích.';
      return {};
    }
  };

  /* ================== 284: Đường hành hương ================== */
  function stepPilgrimSeason(state, seasonIdx) {
    const m = MANAGERS[state.manager];
    if (!m) return;
    const peak = seasonIdx === 0 || seasonIdx === 2 ? 1.25 : 0.9;
    const season = intVal(state.pilgrimSeasons, 0) + 1;
    const sectBoost = state.manager === 'sect' ? 1 + Math.min(0.4, season * 0.03) : 1;
    const visitors = Math.round(m.visitorsPerSeason * peak * sectBoost);
    const thefts = Math.max(0, Math.round(visitors * m.theftRate * 0.25));
    const gross = Math.round(visitors * m.feePerVisitor);
    const loss = thefts * 6;
    const net = Math.max(4, gross - loss);

    state.visitors = intVal(state.visitors, 0) + visitors;
    state.thefts = intVal(state.thefts, 0) + thefts;
    state.income = intVal(state.income, 0) + net;
    state.pilgrimSeasons = season;
  }

  const tale284 = {
    view(state, heroInfo, time) {
      const mgr = state.manager ? MANAGERS[state.manager] : null;
      const pSeasons = intVal(state.pilgrimSeasons, 0);
      const pYears = Math.floor(pSeasons / 4);
      let body = '<p>Mở trạm nghỉ dọc đường hành hương. Trạm đông kéo theo hàng quán lẫn kẻ móc túi; hãy chọn người quản lý và theo dõi số liệu qua ba năm.</p>';
      if (mgr) {
        body += `<div class="vs-panel">
<p>Quản lý hiện tại: <strong>${escHtml(mgr.name)}</strong> (${escHtml(mgr.note)})</p>
<p>Tiến độ: <strong>${pYears}/3 năm</strong> (${pSeasons}/12 mùa)</p>
<p>Khách ghé: <strong>${intVal(state.visitors, 0)}</strong> · Vụ mất hàng: <strong>${intVal(state.thefts, 0)}</strong> · Thu nhập ròng: <strong>${intVal(state.income, 0)} linh thạch</strong></p>
</div>`;
      }
      let buttons = '';
      if (!state.won) {
        buttons += btn('assign_guild', 'Giao Thương hội quản lý', state.manager === 'guild');
        buttons += btn('assign_militia', 'Giao Dân phòng địa phương', state.manager === 'militia');
        buttons += btn('assign_sect', 'Giao Đệ tử tông môn (-20 linh thạch)', state.manager === 'sect' || heroInfo.coin !== null && heroInfo.coin < 20);
        buttons += seasonButtons(time, Boolean(mgr) && pSeasons <= 8);
      }
      return wrapView(
        '284 · Đường hành hương',
        time,
        heroInfo,
        body,
        buttons,
        'Sổ sách trạm hành hương ba năm',
        'Thương hội kéo khách mạnh nhưng dễ mất hàng; Dân phòng và Đệ tử tông môn giữ trật tự tốt hơn. Sau đủ 3 năm sẽ tất toán thu nhập.'
      );
    },
    act(state, key, heroInfo) {
      if (state.won) return {};
      if (key === 'assign_guild' || key === 'assign_militia' || key === 'assign_sect') {
        const mgrKey = key.replace('assign_', '');
        if (mgrKey === state.manager) return {};
        const cost = mgrKey === 'sect' ? 20 : 0;
        if (!checkCoin(state, heroInfo, cost)) return {};
        state.manager = mgrKey;
        state.result = `Đã giao trạm nghỉ cho ${MANAGERS[mgrKey].name}.`;
        return buildDelta({ coin: -cost });
      }
      const step = key === 'next_season' ? 1 : key === 'pass_year' ? 4 : 0;
      if (step === 4 && (!state.manager || intVal(state.pilgrimSeasons, 0) > 8)) return {};
      if (step > 0) {
        const startSeason = readTime(state, heroInfo).curSeasonIdx;
        const years = advanceSeasons(state, step, heroInfo);
        if (state.manager) {
          for (let i = 0; i < step; i += 1) {
            stepPilgrimSeason(state, (startSeason + i) % 4);
          }
        }
        let bonusCoin = 0;
        if (state.manager && intVal(state.pilgrimSeasons, 0) >= 12 && !state.won) {
          state.won = true;
          bonusCoin = Math.max(15, Math.round(state.income / 10));
          state.result = `Tổng kết 3 năm hành hương: ${state.visitors} lượt ghé, ${state.thefts} vụ mất hàng, thu nhập ròng ${state.income} (chia lợi tức +${bonusCoin} linh thạch).`;
        } else {
          const time = readTime(state, heroInfo);
          state.result = state.manager
            ? `Qua mùa ${time.curSeasonName}: khách ghé ${state.visitors}, mất hàng ${state.thefts}, thu nhập ${state.income}.`
            : `Qua mùa ${time.curSeasonName}, trạm nghỉ vẫn chờ chọn người quản lý.`;
        }
        return buildDelta({ years, coin: bonusCoin });
      }
      state.result = 'Lựa chọn không hợp lệ tại trạm hành hương.';
      return {};
    }
  };

  /* ================== 285: Vết thương trên núi ================== */
  const tale285 = {
    view(state, heroInfo, time) {
      const braced = Boolean(state.braced);
      const evacuated = Boolean(state.evacuated);
      const dug = Boolean(state.dug);
      const collapsed = Boolean(state.collapsed);

      const riskLevel = braced || evacuated ? 'safe' : 'danger';
      const riskText = braced || evacuated
        ? 'Làng đã an toàn. Đào sâu thu được 28 linh quặng' + (braced && evacuated ? ' và 15 linh thạch tạ lễ.' : '.')
        : 'Vách đá sẽ sập. Chỉ thu được 10 linh quặng, cứu hộ tốn tối đa 25 linh thạch.';

      let body = `<p>Khai thác sâu làm sườn núi nứt toác, để lộ hang linh quặng hiếm ngay phía trên Làng Chân Núi.</p>
<div class="vs-panel vs-risk" data-level="${riskLevel}">
<p><strong>Rủi ro trước khi đào quyết định:</strong> ${escHtml(riskText)}</p>
<p><strong>Đường cứu hiện có:</strong> Chống hầm (${braced ? 'Đã làm' : 'Chưa'}) · Dời dân làng (${evacuated ? 'Đã dời lên gò an toàn' : 'Chưa dời'})</p>
</div>`;

      if (dug) {
        body += `<div class="vs-panel"><p>${collapsed
          ? 'Mỏ đã sập một phần khi đào vội không có đường cứu!'
          : 'Đã khai thác hang quặng hiếm mà không gây hại cho Làng Chân Núi.'}</p></div>`;
      }

      let buttons = '';
      if (!dug) {
        if (!braced) buttons += btn('brace_tunnel', 'Chống hầm bằng trụ đá (-30 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 30);
        if (!evacuated) buttons += btn('evacuate', 'Dời dân lên gò an toàn (-20 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 20);
        buttons += btn('deep_dig', braced || evacuated ? 'Đào vào hang quặng hiếm (An toàn)' : 'Đào liều ngay (sập hầm)');
      } else if (collapsed && !state.won) {
        const rescueCost = heroInfo.coin !== null ? Math.min(25, Math.max(0, heroInfo.coin)) : 25;
        buttons += btn('rescue_aftermath', `Cứu hộ & gia cố sườn núi (-${rescueCost} linh thạch)`);
      }
      buttons += seasonButtons(time, false);
      return wrapView(
        '285 · Vết thương trên núi',
        time,
        heroInfo,
        body,
        buttons,
        'Lời dặn của thợ mỏ',
        'Chống hầm hoặc dời dân trước khi đào là đủ cứu làng. Làm cả hai việc, dân làng tạ lễ thêm 15 linh thạch.'
      );
    },
    act(state, key, heroInfo) {
      if (key === 'next_season') {
        const years = advanceSeasons(state, 1, heroInfo);
        const time = readTime(state, heroInfo);
        state.result = `Mạch đá trên núi lắng lại qua mùa ${time.curSeasonName}.`;
        return buildDelta({ years });
      }
      if (!state.dug && key === 'brace_tunnel' && !state.braced) {
        if (!checkCoin(state, heroInfo, 30)) return {};
        state.braced = true;
        state.result = 'Đã dựng trụ đá chống hầm. Giờ có thể đào sâu an toàn.';
        return buildDelta({ coin: -30 });
      }
      if (!state.dug && key === 'evacuate' && !state.evacuated) {
        if (!checkCoin(state, heroInfo, 20)) return {};
        state.evacuated = true;
        state.result = 'Đã dời toàn bộ dân Làng Chân Núi lên gò cao an toàn.';
        return buildDelta({ coin: -20 });
      }
      if (!state.dug && key === 'deep_dig') {
        state.dug = true;
        if (state.braced || state.evacuated) {
          state.won = true;
          const bonusCoin = state.braced && state.evacuated ? 15 : 0;
          state.result = `Đào mở hang hiếm thành công (+28 linh quặng), Làng Chân Núi bình an vô sự${bonusCoin ? ' và dân làng tạ lễ +15 linh thạch' : ''}.`;
          return buildDelta({ ore: 28, coin: bonusCoin });
        }
        state.collapsed = true;
        state.result = 'Đào sâu khi chưa chống hầm hay dời dân: vách đá nứt sập! Chỉ thu được +10 quặng và phải cứu hộ gấp.';
        return buildDelta({ ore: 10 });
      }
      if (state.collapsed && !state.won && key === 'rescue_aftermath') {
        const cost = heroInfo.coin !== null ? Math.min(25, Math.max(0, heroInfo.coin)) : 25;
        state.won = true;
        state.result = 'Đã huy động cứu hộ kịp thời và gia cố lại vết nứt chân núi.';
        return buildDelta({ coin: -cost });
      }
      state.result = 'Hành động không còn phù hợp lúc này.';
      return {};
    }
  };

  /* ================== 286: Chuyến đò cuối mùa ================== */
  const tale286 = {
    view(state, heroInfo, time) {
      const waterLevel = state.waterLevel != null ? intVal(state.waterLevel, 3) : 3;
      const savedPeople = intVal(state.savedPeople, 0);
      const ferriedHerbs = intVal(state.ferriedHerbs, 0);
      const ferriedWood = intVal(state.ferriedWood, 0);
      const waitingPeople = state.waitingPeople != null ? intVal(state.waitingPeople, 24) : 24;
      const waitingHerbs = state.waitingHerbs != null ? intVal(state.waitingHerbs, 20) : 20;
      const waitingWood = state.waitingWood != null ? intVal(state.waitingWood, 1) : 1;
      const enteredNewSeason = Boolean(state.enteredNewSeason);

      let body = `<p>Nước sông cạn dần qua từng chuyến đò. Mỗi chuyến chỉ chở được một loại người hoặc vật tư; phần để lại sẽ chịu ảnh hưởng khi sang mùa khô.</p>
<div class="vs-panel">
<p>Mực nước còn lại: <strong>${waterLevel}/3 chuyến</strong> · Trạng thái mùa: <strong>${enteredNewSeason ? 'Đã bước sang mùa mới' : 'Chuyến cuối trước mùa khô'}</strong></p>
<p>Đã qua sông: Dân <strong>${savedPeople}</strong> người · Dược liệu <strong>${ferriedHerbs}</strong> bó · Gỗ sửa cầu <strong>${ferriedWood}</strong> xe.</p>
<p>Còn kẹt lại bờ cũ: Dân <strong>${waitingPeople}</strong> · Dược liệu <strong>${waitingHerbs}</strong> · Gỗ <strong>${waitingWood}</strong>.</p>
</div>`;

      if (state.waterReceded) {
        body += renderShorelineSvg(['Bến đò sang bờ mới'], 'Nước cạn dần làm lộ dải bùn ướt dọc theo lối cập bến.');
      }

      let buttons = '';
      if (!enteredNewSeason && waterLevel > 0) {
        buttons += btn('ferry_people', 'Chuyến đò chở dân (+12 người)', waitingPeople <= 0);
        buttons += btn('ferry_herbs', 'Chuyến đò chở dược liệu (+10 bó)', waitingHerbs <= 0);
        buttons += btn('ferry_wood', 'Chuyến đò chở gỗ sửa cầu (+1 xe)', waitingWood <= 0);
      }
      if (enteredNewSeason && !state.won) {
        buttons += btn('verify_arrival', 'Kiểm tra người được cứu & vật tư tới nơi');
      }
      buttons += seasonButtons(time, false);
      return wrapView(
        '286 · Chuyến đò cuối mùa',
        time,
        heroInfo,
        body,
        buttons,
        'Kiểm chứng sau khi qua mùa mới',
        'Khi bấm Qua mùa, phần gỗ sửa cầu giúp cứu vớt một phần người và vật tư còn sót; dược liệu để lại không che chắn sẽ hao hụt vì hạn.'
      );
    },
    act(state, key, heroInfo) {
      if (state.waterLevel == null) state.waterLevel = 3;
      if (state.waitingPeople == null) state.waitingPeople = 24;
      if (state.waitingHerbs == null) state.waitingHerbs = 20;
      if (state.waitingWood == null) state.waitingWood = 1;

      if (!state.enteredNewSeason && state.waterLevel > 0 && (key === 'ferry_people' || key === 'ferry_herbs' || key === 'ferry_wood')) {
        state.waterLevel -= 1;
        state.waterReceded = true;
        if (key === 'ferry_people' && state.waitingPeople > 0) {
          const take = Math.min(12, state.waitingPeople);
          state.waitingPeople -= take;
          state.savedPeople = intVal(state.savedPeople, 0) + take;
          state.result = `Chở thành công ${take} người dân qua sông. Mực nước còn ${state.waterLevel}/3 chuyến.`;
        } else if (key === 'ferry_herbs' && state.waitingHerbs > 0) {
          const take = Math.min(10, state.waitingHerbs);
          state.waitingHerbs -= take;
          state.ferriedHerbs = intVal(state.ferriedHerbs, 0) + take;
          state.result = `Chở được ${take} bó dược liệu sang bờ. Mực nước còn ${state.waterLevel}/3 chuyến.`;
        } else if (key === 'ferry_wood' && state.waitingWood > 0) {
          state.waitingWood -= 1;
          state.ferriedWood = intVal(state.ferriedWood, 0) + 1;
          state.result = `Đã chở gỗ sửa cầu sang bờ mới. Mực nước còn ${state.waterLevel}/3 chuyến.`;
        }
        return {};
      }
      if (key === 'next_season') {
        const years = advanceSeasons(state, 1, heroInfo);
        if (!state.enteredNewSeason) {
          state.enteredNewSeason = true;
          state.waterReceded = true;
          state.waterLevel = 0;
          if (intVal(state.ferriedWood, 0) >= 1 && state.waitingPeople > 0) {
            const bridgeSaved = Math.min(state.waitingPeople, 8);
            state.waitingPeople -= bridgeSaved;
            state.savedPeople = intVal(state.savedPeople, 0) + bridgeSaved;
            state.bridgeFixed = true;
          }
          state.drySpoiledHerbs = Math.ceil(state.waitingHerbs * 0.5);
          state.result = 'Đã qua mùa mới, nước sông rút cạn. Có thể kiểm tra người được cứu và vật tư thực sự tới nơi.';
        } else {
          const time = readTime(state, heroInfo);
          state.result = `Bãi bồi tiếp tục khô ráo sang mùa ${time.curSeasonName}.`;
        }
        return buildDelta({ years });
      }
      if (key === 'verify_arrival' && state.enteredNewSeason && !state.won) {
        state.won = true;
        const arrivedHerbs = intVal(state.ferriedHerbs, 0);
        const rescued = intVal(state.savedPeople, 0);
        const coinReward = Math.max(5, Math.round(rescued * 0.8) + (state.bridgeFixed ? 8 : 0));
        state.result = `Kiểm tra thực tế: ${rescued} người tới nơi an toàn, ${arrivedHerbs} dược liệu nguyên vẹn`
          + (state.bridgeFixed ? ', cầu gỗ đã dựng lại kịp thời' : '')
          + (state.drySpoiledHerbs > 0 ? `, ${state.drySpoiledHerbs} bó thảo để lại bị héo khô.` : '.')
          + ` Nhận +${arrivedHerbs} thảo, +${coinReward} linh thạch.`;
        return buildDelta({ herb: arrivedHerbs, coin: coinReward });
      }
      state.result = 'Hãy chở chuyến cuối hoặc bấm Qua mùa để sang mùa mới.';
      return {};
    }
  };

  /* ================== 287: Mưa gọi nấm đêm ================== */
  const tale287 = {
    view(state, heroInfo, time) {
      const rains = intVal(state.unseasonalRains, 0);
      const bloomed = rains >= 2;
      const method = state.method || null;
      const postSeasons = intVal(state.postSeasons, 0);
      const forestCover = state.forestCover != null ? intVal(state.forestCover, 40) : 40;
      const mushrooms = intVal(state.mushrooms, 0);

      let body = `<p>Nấm Đêm hiếm chỉ mọc sau hai trận mưa trái mùa. Chờ đủ hai trận mưa, chọn hái sạch hay chừa cụm mẹ rồi theo dõi ba mùa.</p>
<div class="vs-panel">
<p>Mưa trái mùa: <strong>${Math.min(2, rains)}/2 trận</strong> · Độ phủ rừng: <strong>${forestCover}%</strong> · Tổng nấm đã thu: <strong>${mushrooms}</strong></p>`;
      if (method) {
        body += `<p>Cách hái: <strong>${method === 'leave_mother' ? 'Chừa cụm mẹ để lan vùng sát bên' : 'Hái sạch một lần'}</strong> · Đã theo dõi: <strong>${Math.min(3, postSeasons)}/3 mùa</strong>.</p>`;
      }
      if (postSeasons >= 3) {
        body += `<table class="vs-table">
<tr><th>Cách hái</th><th>Độ phủ rừng sau 3 mùa</th><th>Tổng nấm sau 3 mùa</th></tr>
<tr><td>Hái sạch một lần</td><td>40%</td><td>18</td></tr>
<tr><td>Chừa cụm mẹ</td><td>78%</td><td>38</td></tr>
</table>`;
      }
      body += '</div>';

      let buttons = '';
      if (bloomed && !method) {
        buttons += btn('harvest_all', 'Hái sạch một lần (+18 nấm)');
        buttons += btn('leave_mother', 'Chừa cụm mẹ để lan sang vùng sát bên (+8 nấm đầu)');
      }
      buttons += seasonButtons(time, false);
      return wrapView(
        '287 · Mưa gọi nấm đêm',
        time,
        heroInfo,
        body,
        buttons,
        'So sánh sau ba mùa',
        'Hái sạch một lần chỉ ăn xổi một đợt; chừa cụm mẹ giúp bào tử lan qua vùng rừng sát bên, nâng độ phủ lên 78% sau 3 mùa.'
      );
    },
    act(state, key, heroInfo) {
      if (key === 'next_season') {
        const years = advanceSeasons(state, 1, heroInfo);
        const time = readTime(state, heroInfo);
        if (intVal(state.unseasonalRains, 0) < 2) {
          state.unseasonalRains = intVal(state.unseasonalRains, 0) + 1;
          state.result = state.unseasonalRains >= 2
            ? `Trận mưa trái mùa thứ hai trút xuống trong mùa ${time.curSeasonName}: Nấm Đêm đã đồng loạt mọc sáng!`
            : `Mùa ${time.curSeasonName} có trận mưa trái mùa đầu tiên (1/2).`;
          return buildDelta({ years });
        }
        if (state.method && intVal(state.postSeasons, 0) < 3) {
          state.postSeasons = intVal(state.postSeasons, 0) + 1;
          let extraHerb = 0;
          if (state.method === 'leave_mother') {
            const growth = [8, 10, 12][state.postSeasons - 1] || 0;
            const coverStep = [52, 65, 78][state.postSeasons - 1] || 78;
            state.forestCover = coverStep;
            state.mushrooms = intVal(state.mushrooms, 0) + growth;
            extraHerb = growth;
          }
          if (state.postSeasons >= 3 && !state.won) {
            state.won = true;
            state.result = `Sau 3 mùa theo dõi (${state.method === 'leave_mother' ? 'Chừa cụm mẹ' : 'Hái sạch'}): Độ phủ rừng ${state.forestCover}%, tổng số nấm thu được ${state.mushrooms}.`;
          } else {
            state.result = state.method === 'leave_mother'
              ? `Mùa ${time.curSeasonName}: cụm mẹ lan bào tử sang vùng bên (+${extraHerb} nấm, độ phủ ${state.forestCover}%).`
              : `Mùa ${time.curSeasonName}: đất rừng trống trơn vì đã hái sạch cụm mẹ.`;
          }
          return buildDelta({ years, herb: extraHerb });
        }
        state.result = `Mùa ${time.curSeasonName} trôi qua yên ả.`;
        return buildDelta({ years });
      }
      if (intVal(state.unseasonalRains, 0) >= 2 && !state.method && (key === 'harvest_all' || key === 'leave_mother')) {
        state.method = key;
        state.postSeasons = 0;
        if (state.forestCover == null) state.forestCover = 40;
        const initial = key === 'harvest_all' ? 18 : 8;
        state.mushrooms = initial;
        state.result = key === 'harvest_all'
          ? 'Đã hái sạch toàn bộ Nấm Đêm (+18 dược thảo). Hãy qua 3 mùa để đối chiếu độ phủ rừng.'
          : 'Đã hái 8 nấm và chừa lại cụm mẹ. Hãy qua 3 mùa để xem rừng lan sang vùng sát bên.';
        return buildDelta({ herb: initial });
      }
      state.result = 'Cần chờ đủ hai trận mưa trái mùa trước khi hái Nấm Đêm.';
      return {};
    }
  };

  /* ================== 288: Làng không còn trên bản đồ ================== */
  const SHELTERS = [
    { key: 'visit_dock', field: 'dock', label: 'Tìm ở Bến Đò Cũ', info: 'Gặp nhóm thợ rèn và ghe chài đang dựng lều tạm bên bến.' },
    { key: 'visit_cliff', field: 'cliff', label: 'Tìm ở Triền Đá Trắng', info: 'Tìm thấy bô lão giữ gia phả làng và nhóm trồng thảo dược.' },
    { key: 'visit_market', field: 'market', label: 'Tìm ở Chợ Sườn Đồi', info: 'Gặp thợ gốm và tiểu thương cũ đang bán hàng rong.' }
  ];

  // The village stall has one of each item. Its ceramic stays with this story.
  function stall(fate) {
    const home = fate === 'rebuild';
    return [
      ['1 dược thảo', home ? 12 : 18, 'herb'],
      ['1 khoáng thô', home ? 15 : 20, 'ore'],
      [home ? 'gốm mộc' : 'gốm tinh xảo', home ? 8 : 24, null]
    ];
  }

  const tale288 = {
    view(state, heroInfo, time) {
      const found = state.found && typeof state.found === 'object' ? state.found : {};
      const foundCount = SHELTERS.filter((s) => found[s.field]).length;
      const fate = state.fate || null;
      const settled = Boolean(state.settled);

      let body = `<p>Ngôi làng cũ không còn trên bản đồ. Hãy lần tìm dân làng ở ba nơi tạm cư rồi chọn dựng lại làng hay đưa nghề cũ hòa vào thị trấn mới.</p>
<div class="vs-panel">
<p>Đã tìm thấy dân làng: <strong>${foundCount}/3 nơi tạm cư</strong>.</p>`;
      for (const s of SHELTERS) {
        body += `<p>${escHtml(s.label)}: ${found[s.field] ? escHtml(s.info) : 'Chưa ghé'}</p>`;
      }
      if (fate) {
        const homeName = fate === 'rebuild' ? 'Làng Cũ Tái Thiết' : 'Phố Nghề Thị Trấn Mới';
        const merchant = fate === 'rebuild'
          ? 'Lão Chu — Sạp Làng Cũ (bán tại nền làng được dựng lại)'
          : 'Phu nhân Tô — Thương Hội Thị Trấn Mới (mở sạp giữa phố lớn)';
        const prices = stall(fate).map(([label, price]) => {
          const name = label.replace(/^1 /, '');
          return name[0].toUpperCase() + name.slice(1) + ': ' + price + ' linh thạch';
        }).join(' · ');
        const dialogue = fate === 'rebuild'
          ? '“Khói bếp lại bay lên trên mái ngói cũ rồi, khách quen ghé mua lúc nào cũng có phần ưu đãi.”'
          : '“Nghề gốm với nghề thuốc vào thị trấn bán chạy gấp đôi, dù giá cả phải theo lệ chợ lớn.”';

        if (settled && state.won) body = '<div class="vs-panel">';
        body += `<p>Hướng đi: <strong>${escHtml(homeName)}</strong> (${settled ? 'Dân đã an cư' : 'Chờ 1 mùa ổn định'})</p>`;
        if (settled) {
          body += `<p><strong>Thương nhân:</strong> ${escHtml(merchant)}</p>
<details><summary>Giá hàng và chuyện dân làng</summary><p>${escHtml(prices)}</p><p>${escHtml(dialogue)}</p></details>`;
        }
      }
      body += '</div>';

      let buttons = '';
      for (const s of SHELTERS) {
        if (!found[s.field]) buttons += btn(s.key, s.label);
      }
      if (foundCount === 3 && !fate) {
        buttons += btn('rebuild_village', 'Góp sức dựng lại làng cũ (-40 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 40);
        buttons += btn('merge_town', 'Đưa nghề cũ hòa vào thị trấn mới (-15 linh thạch)', heroInfo.coin !== null && heroInfo.coin < 15);
      }
      if (settled && !state.won) {
        buttons += btn('check_settlement', 'Thăm chợ & đối chiếu đời sống mới');
      }
      if (settled && state.won) {
        body += '<p>Mỗi món chỉ có một phần. Gốm được giữ làm kỷ vật trong chuyện này.</p>';
        stall(fate).forEach(([name, cost], i) => {
          if (state.bought & (1 << i)) body += '<p>Đã mua ' + name + '.</p>';
          else buttons += btn('stall' + i, 'Mua ' + name + ' · ' + cost + ' linh thạch', heroInfo.coin < cost);
        });
      }
      buttons += seasonButtons(time, false);
      return wrapView(
        '288 · Làng không còn trên bản đồ',
        time,
        heroInfo,
        body,
        buttons,
        'Thương nhân, giá hàng và lời thoại theo nơi sống thật',
        'Tùy lựa chọn dựng lại làng cũ hay hòa vào thị trấn mới, thương nhân, bảng giá hàng và lời thoại sau khi an cư sẽ đi theo đúng nơi dân thực sự sinh sống.'
      );
    },
    act(state, key, heroInfo) {
      if (key === 'next_season') {
        const years = advanceSeasons(state, 1, heroInfo);
        const time = readTime(state, heroInfo);
        if (state.fate && !state.settled) {
          state.settled = true;
          state.result = `Sang mùa ${time.curSeasonName}, dân làng đã an cư tại ${state.fate === 'rebuild' ? 'Làng Cũ Tái Thiết' : 'Thị Trấn Mới'}.`;
        } else {
          state.result = `Dấu chân người di cư đổi hướng theo mùa ${time.curSeasonName}.`;
        }
        return buildDelta({ years });
      }
      const shelter = SHELTERS.find((s) => s.key === key);
      if (shelter) {
        if (!state.found) state.found = {};
        if (!state.found[shelter.field]) {
          state.found[shelter.field] = true;
          state.result = `${shelter.label}: ${shelter.info}`;
        }
        return {};
      }
      const foundCount = state.found ? SHELTERS.filter((s) => state.found[s.field]).length : 0;
      if (foundCount === 3 && !state.fate && (key === 'rebuild_village' || key === 'merge_town')) {
        const cost = key === 'rebuild_village' ? 40 : 15;
        if (!checkCoin(state, heroInfo, cost)) return {};
        state.fate = key === 'rebuild_village' ? 'rebuild' : 'town';
        state.result = key === 'rebuild_village'
          ? 'Đã góp sức dựng lại làng cũ. Hãy Qua mùa để dân chuyển về ổn định.'
          : 'Đã đưa nghề cũ hòa vào thị trấn mới. Hãy Qua mùa để phố nghề ổn định.';
        return buildDelta({ coin: -cost });
      }
      if (state.won && state.settled && /^stall[012]$/.test(key)) {
        const i = Number(key.at(-1));
        const [name, cost, resource] = stall(state.fate)[i];
        if ((state.bought & (1 << i)) || !checkCoin(state, heroInfo, cost)) return {};
        state.bought = (state.bought || 0) | (1 << i);
        state.result = 'Đã mua ' + name + ' · −' + cost + ' linh thạch.';
        return resource ? { coin: -cost, [resource]: 1 } : { coin: -cost };
      }
      if (key === 'check_settlement' && state.settled && !state.won) {
        state.won = true;
        if (state.fate === 'rebuild') {
          state.result = 'Thương nhân Lão Chu đã dọn về Làng Cũ với giá bình ổn; dân làng tặng +10 dược thảo tri ân.';
          return buildDelta({ herb: 10 });
        }
        state.result = 'Phu nhân Tô mở sạp nghề cổ tại Thị Trấn Mới; giao thương sầm uất đem lại +30 linh thạch.';
        return buildDelta({ coin: 30 });
      }
      state.result = 'Cần tìm đủ ba nơi tạm cư hoặc chờ qua mùa để hoàn tất bước tiếp theo.';
      return {};
    }
  };

  const TALES = {
    279: tale279,
    280: tale280,
    281: tale281,
    282: tale282,
    283: tale283,
    284: tale284,
    285: tale285,
    286: tale286,
    287: tale287,
    288: tale288
  };

  function resolveMapContexts(state) {
    if (!state || typeof state !== 'object') return { crane: null, river: null, ferry: null };
    const crane = state[279] || state['279'] || (state.id === 279 || state.craneMoved !== undefined ? state : null);
    const river = state[281] || state['281'] || (state.id === 281 || state.discovered !== undefined || (state.id == null && state.waterReceded !== undefined) ? state : null);
    const ferry = state[286] || state['286'] || (state.id === 286 || state.waterLevel !== undefined ? state : null);
    return { crane, river, ferry };
  }

  // Map navigation saves before it paints. Only this live chapter should play the flight.
  const pendingFlights = new WeakSet();
  function prepareMap(state) {
    const { crane } = resolveMapContexts(state);
    if (crane?.craneMoved && !crane.craneMapFlown) {
      crane.craneMapFlown = true;
      pendingFlights.add(crane);
    }
  }

  return {
    prepareMap,
    view(id, state, hero) {
      const taleId = intVal(Number(id), -1);
      const tale = TALES[taleId];
      const safeState = state && typeof state === 'object' ? state : {};
      const heroInfo = getHeroInfo(hero);
      const time = readTime(safeState, heroInfo);
      if (!tale) {
        return `<div class="vs-tale"><h3>Kỳ duyên chưa khai mở (${escHtml(id)})</h3><p>Chưa có dữ liệu tuyến truyện cho mục này.</p><div class="fate-grid"></div><details><summary>Thông tin</summary><p>Hỗ trợ các mục 279–288.</p></details></div>`;
      }
      return tale.view(safeState, heroInfo, time);
    },

    act(id, state, key, hero) {
      const taleId = intVal(Number(id), -1);
      const tale = TALES[taleId];
      if (!tale || !state || typeof state !== 'object') {
        return {};
      }
      const heroInfo = getHeroInfo(hero);
      initState(taleId, state, heroInfo);
      return tale.act(state, String(key || ''), heroInfo);
    },

    map(state) {
      const ctx = resolveMapContexts(state);
      const layers = [];

      if (ctx.crane && ctx.crane.craneMoved) {
        prepareMap(state);
        layers.push(renderCraneFlightSvg(pendingFlights.delete(ctx.crane)));
      }

      const waterReceded = Boolean((ctx.river && ctx.river.waterReceded) || (ctx.ferry && ctx.ferry.waterReceded));
      if (waterReceded) {
        const targets = ctx.river && Array.isArray(ctx.river.discovered) && ctx.river.discovered.length
          ? ctx.river.discovered
          : ['Bến đò sang bờ mới'];
        layers.push(renderShorelineSvg(targets));
      }

      if (!layers.length) return '';
      return `<div class="vs-map-effects">${layers.join('')}</div>`;
    }
  };
})();

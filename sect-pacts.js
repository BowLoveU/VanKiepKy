'use strict';

const SectPacts = (() => {
  const SEASONS = ['Xuân', 'Hạ', 'Thu', 'Đông'];

  function esc(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHero(hero) {
    const h = hero && typeof hero === 'object' ? hero : {};
    const rawAge = Number(h.age);
    const rawLevel = Number(h.level);
    const rawSeason = Number(h.season);
    const rawCoin = Number(h.coin);
    const season = Number.isFinite(rawSeason) ? ((Math.floor(rawSeason) % 4) + 4) % 4 : 0;
    return {
      age: Number.isFinite(rawAge) ? Math.max(0, Math.floor(rawAge)) : 18,
      level: Number.isFinite(rawLevel) ? Math.max(1, Math.floor(rawLevel)) : 1,
      job: typeof h.job === 'string' && h.job.trim() ? h.job.trim() : 'Luyện đan',
      won: h.won || 0,
      sect: typeof h.sect === 'string' && h.sect.trim() ? h.sect.trim() : 'Thanh Vân Tông',
      name: typeof h.name === 'string' && h.name.trim() ? h.name.trim() : 'Đạo hữu',
      season,
      seasonName: SEASONS[season],
      coin: Number.isFinite(rawCoin) ? Math.floor(rawCoin) : 0
    };
  }

  function readState(state) {
    return state && typeof state === 'object' ? state : {};
  }

  function btn(key, label, cls, disabled) {
    const c = cls ? ' class="' + esc(cls) + '"' : '';
    const d = disabled ? ' disabled' : '';
    return '<button type="button" data-tale="' + esc(key) + '"' + c + d + '>' + esc(label) + '</button>';
  }

  function grid(buttons) {
    const list = (buttons || []).filter(Boolean);
    if (!list.length) return '';
    return '<div class="fate-grid">' + list.join('') + '</div>';
  }

  function metaHtml(h, extras) {
    const parts = [
      'Tuổi: ' + h.age,
      'Cảnh giới: ' + h.level,
      'Mùa: ' + h.seasonName,
      'Tông môn: ' + esc(h.sect),
      'Linh thạch: ' + h.coin
    ];
    if (Array.isArray(extras)) {
      for (let i = 0; i < extras.length; i++) {
        if (extras[i]) parts.push(esc(extras[i]));
      }
    }
    return '<div class="sp-meta">' + parts.map((p) => '<span class="sp-badge">' + p + '</span>').join('') + '</div>';
  }

  /* =========================================================
   * 359 · Theo dấu đại từ ("người ấy")
   * Giữ kín danh tính trước khi truyện tiết lộ; chỉ mở khi đã nhận diện.
   * ========================================================= */
  function pronounSpan(npcKey) {
    return '<button type="button" class="sp-pronoun" aria-controls="witnessNote" aria-expanded="false" data-tale="peek:' + esc(npcKey) + '">người ấy</button>';
  }

  const witnessNote = '<div id="witnessNote" class="sp-pronoun-box" role="status" hidden></div>';

  function witness(id, state, npcKey, hero) {
    const entry = SectWitnesses[id]?.[npcKey];
    if (!entry) return '';
    const arrived = hero.age >= state.targetAge;
    const visible = entry.isRevealed(state) || arrived && (id === 294 || id === 295);
    if (!visible) return 'Danh tính của “người ấy” vẫn còn ẩn giấu.';
    const seen = typeof entry.lastSeen === 'function' ? entry.lastSeen(state) : entry.lastSeen;
    return entry.name + ' · Lần gặp gần nhất: ' + seen + '.';
  }

  /* =========================================================
   * Shared Multi-Year Gate Helper (dùng hero.age + years hoặc quay lại sau)
   * ========================================================= */
  function waitSectionHtml(s, h, cfg) {
    const targetAge = Number.isFinite(Number(s.targetAge)) ? Number(s.targetAge) : h.age + (cfg.defaultYears || 3);
    const remain = Math.max(0, targetAge - h.age);
    const lines = [
      '<div class="sp-card">',
      '<p><strong>' + esc(cfg.title) + '</strong></p>',
      '<p>' + esc(cfg.desc) + '</p>',
      '<p>Tuổi hiện tại: <strong>' + h.age + '</strong> · Mốc thời gian hẹn: <strong>' + targetAge + ' tuổi</strong>' + (remain > 0 ? ' (còn ' + remain + ' năm).</p>' : ' — Đã đến hạn!</p>'),
      grid([
        btn(cfg.waitKey, remain > 0 ? ('Chờ tới năm ' + targetAge + ' tuổi (+' + remain + ' năm)') : 'Tiếp tục diễn biến đã chín muồi'),
        remain > 0 ? btn(cfg.deferKey, 'Quay lại sau') : ''
      ]),
      '</div>'
    ];
    return lines.join('');
  }

  function handleWaitGate(s, h, key, cfg) {
    const targetAge = Number.isFinite(Number(s.targetAge)) ? Number(s.targetAge) : h.age + (cfg.defaultYears || 3);
    if (key === cfg.waitKey) {
      const remain = Math.max(0, targetAge - h.age);
      s.stage = cfg.nextStage;
      s.arrivedAge = Math.max(h.age, targetAge);
      s.result = cfg.arrivedMsg;
      return remain > 0 ? { years: remain } : {};
    }
    if (key === cfg.deferKey) {
      s.deferred = true;
      s.result = 'Bạn tạm gác việc sang một bên, hẹn tới năm ' + targetAge + ' tuổi sẽ quay lại chứng kiến kết cục.';
      return {};
    }
    return null;
  }

  /* =========================================================
   * 289 · Hai người cùng xin nhập môn
   * ========================================================= */
  function view289(s, h) {
    const stage = s.stage || 'intro';
    const isWinter = h.season === 3;
    let body = '<h3>Hai người cùng xin nhập môn</h3>' + metaHtml(h, [stage === 'intro' ? 'Còn 1 suất đệ tử' : 'Đã nhận đệ tử']);

    if (stage === 'intro') {
      body += '<div class="sp-card">'
        + '<p>Trước sơn môn ' + esc(h.sect) + ' chỉ còn duy nhất một suất nhập môn. Hai kẻ cầu đạo cùng quỳ trước thềm đá'
        + (isWinter ? ' giữa tiết Đông rét buốt báo hiệu mùa đói cận kề.' : '.') + '</p>'
        + '<p><strong>Sở Hành</strong> kiếm cốt xuất chúng nhưng đang bị ' + pronounSpan('so_creditor') + ' đòi món nợ 60 linh thạch. '
        + '<strong>Lâm Cúc</strong> tư chất bình thường nhưng am hiểu thủy thổ địa phương, nắm mạch ruộng khe núi giúp tông môn vượt qua mùa đói.</p>'
        + witnessNote
        + '</div>';

      if (s.inspectedSo) {
        body += '<p class="sp-note">Hồ sơ Sở Hành: kiếm pháp sắc bén, nhưng nếu không trả bớt 40 linh thạch tiền nợ ngay, chủ nợ Hắc Thị sẽ còn bám riết tới ngoại sơn.</p>';
      }
      if (s.inspectedLam) {
        body += '<p class="sp-note">Hồ sơ Lâm Cúc: quen thuộc các bến đò và kho thóc thôn dã; nếu thu nạp, có thể gom ngay 12 phần linh thảo cứu đói.</p>';
      }

      body += grid([
        btn('inspect_so', 'Tra xét nợ của Sở Hành'),
        btn('inspect_lam', 'Hỏi thăm kế vượt mùa đói của Lâm Cúc'),
        btn('pick_so_free', 'Thu nạp Sở Hành (để y tự gánh nợ)'),
        btn('pick_so_pay', 'Thu nạp Sở Hành & trả giúp 40 linh thạch (-40 linh thạch)', '', h.coin < 40),
        btn('pick_lam', 'Thu nạp Lâm Cúc (ổn định lương thực)')
      ]);

      body += '<details><summary>Ghi chú tông môn</summary><p>Dù chọn ai, sau 3 năm cả người được nhận lẫn người bị từ chối đều sẽ tự mở đường đời riêng và quay lại giao cắt với ' + esc(h.sect) + '.</p></details>';
      return '<div class="sp-wrap">' + body + '</div>';
    }

    if (stage === 'wait_3y') {
      const targetAge = Number.isFinite(Number(s.targetAge)) ? Number(s.targetAge) : h.age + 3;
      if (h.age < targetAge) {
        body += waitSectionHtml(s, h, {
          title: 'Thời gian thử thách ba năm',
          desc: s.chosen === 'so'
            ? 'Sở Hành đã nhập môn; Lâm Cúc lặng lẽ rời núi mang theo gùi hạt giống.'
            : 'Lâm Cúc đã nhập môn lo kho lương; Sở Hành ôm kiếm quay lưng xuống dốc núi.',
          waitKey: 'wait_3y',
          deferKey: 'defer_3y',
          defaultYears: 3
        });
        return '<div class="sp-wrap">' + body + '</div>';
      }
      // Nếu người chơi quay lại sau khi tuổi đã đủ mốc -> hiển thị ngay diễn biến 3 năm sau!
    }

    if (stage === 'wait_3y' || stage === 'three_years_later') {
      body += '<div class="sp-card">';
      if (s.chosen === 'so') {
        body += '<p><strong>Ba năm sau:</strong> Sở Hành (người được chọn) đã đột phá trở thành chủ lực ngoại viện'
          + (s.paidDebt ? ', nhờ được trả nợ sớm nên tâm cảnh vững vàng.' : ', nhưng chủ nợ cũ vẫn liên tục gây khó dễ cho xe hàng của tông môn.') + '</p>'
          + '<p>Còn <strong>Lâm Cúc</strong> (người bị từ chối) không nản chí: y đã dựng nên <strong>Phường Cứu Tế</strong> dưới chân núi, nắm đầu mối lương thảo toàn vùng.</p>'
          + '</div>';
        if (!s.won) {
          body += grid([
            btn('resolve_ally', 'Lập khế ước mua lương từ phường của Lâm Cúc (-15 linh thạch, +15 thảo dược)', '', h.coin < 15),
            btn('resolve_self', 'Để Sở Hành dẫn đội hộ tống tự mở tuyến đường mới (+15 quặng)')
          ]);
        }
      } else {
        body += '<p><strong>Ba năm sau:</strong> Lâm Cúc (người được chọn) đã giữ vững kho lương qua ba mùa giáp hạt, giúp ' + esc(h.sect) + ' no ấm.</p>'
          + '<p>Trong khi đó, <strong>Sở Hành</strong> (người bị từ chối) đã lăn lộn ở Hắc Thị để tự trả sạch nợ nần, nay mang danh kiếm khách tán tu trở lại bái sơn luận đạo.</p>'
          + '</div>';
        if (!s.won) {
          body += grid([
            btn('resolve_guest', 'Mời Sở Hành làm khách khanh ngoại viện (+25 linh thạch hoa hồng)'),
            btn('resolve_duel', 'Đấu giao hữu một trận giữ đúng môn quy rồi tiễn biệt (+12 quặng)')
          ]);
        }
      }
      if (s.won) {
        body += '<p class="sp-note"><strong>Kết cục đã định:</strong> Cả người nhập môn lẫn người năm xưa ra đi đều có chỗ đứng riêng trên giang hồ.</p>';
      }
      body += '<details><summary>Tổng kết hai đường đời</summary><p>Người được chọn: '
        + (s.chosen === 'so' ? 'Sở Hành thành kiếm thủ chủ lực.' : 'Lâm Cúc thành trụ cột hậu cần.')
        + ' Người bị từ chối: '
        + (s.chosen === 'so' ? 'Lâm Cúc lập Phường Cứu Tế chân núi.' : 'Sở Hành tự trả nợ và thành danh tán tu.')
        + '</p></details>';
      return '<div class="sp-wrap">' + body + '</div>';
    }

    return '<div class="sp-wrap">' + body + '</div>';
  }

  function act289(s, h, key) {
    const stage = s.stage || 'intro';
    if (stage === 'intro') {
      if (key === 'inspect_so') {
        s.inspectedSo = true;
        s.result = 'Bạn tra ra chủ nợ đứng sau Sở Hành là Khâu Tam ở Hắc Thị, đòi món nợ 60 linh thạch.';
        return {};
      }
      if (key === 'inspect_lam') {
        s.inspectedLam = true;
        s.result = 'Lâm Cúc trình ra bản đồ các thôn trang và nguồn linh cốc đủ nuôi tông môn qua mùa đói.';
        return {};
      }
      if (key === 'pick_so_pay') {
        if (h.coin < 40) {
          s.result = 'Chưa đủ 40 linh thạch để trả giúp Sở Hành.';
          return {};
        }
        s.chosen = 'so';
        s.paidDebt = true;
        s.targetAge = h.age + 3;
        s.stage = 'wait_3y';
        s.result = 'Bạn thu nạp Sở Hành và xuất 40 linh thạch dẹp bớt nợ Hắc Thị; hẹn ba năm sau xem thành tựu.';
        return { coin: -40 };
      }
      if (key === 'pick_so_free') {
        s.chosen = 'so';
        s.paidDebt = false;
        s.targetAge = h.age + 3;
        s.stage = 'wait_3y';
        s.result = 'Bạn thu nạp Sở Hành nhưng yêu cầu y tự gánh nợ cũ; Lâm Cúc lặng lẽ xuống núi.';
        return {};
      }
      if (key === 'pick_lam') {
        s.chosen = 'lam';
        s.targetAge = h.age + 3;
        s.stage = 'wait_3y';
        s.result = 'Bạn chọn Lâm Cúc để giữ mạch lương thảo qua mùa đói; Sở Hành ôm kiếm rời sơn môn.';
        return { herb: 12 };
      }
    }

    if (stage === 'wait_3y') {
      const waitRes = handleWaitGate(s, h, key, {
        waitKey: 'wait_3y',
        deferKey: 'defer_3y',
        nextStage: 'three_years_later',
        defaultYears: 3,
        arrivedMsg: 'Ba năm đã trôi qua: cả hai nhân vật năm xưa nay đều có chỗ đứng mới.'
      });
      if (waitRes) return waitRes;
    }

    if ((stage === 'three_years_later' || (stage === 'wait_3y' && h.age >= (s.targetAge || h.age + 3))) && !s.won) {
      if (s.chosen === 'so' && key === 'resolve_ally') {
        if (h.coin < 15) {
          s.result = 'Không đủ 15 linh thạch để ký khế ước với Phường Cứu Tế.';
          return {};
        }
        s.stage = 'three_years_later';
        s.won = true;
        s.result = 'Bạn ký khế ước lương thảo với Phường Cứu Tế của Lâm Cúc; Sở Hành cũng gỡ được thế kẹt.';
        return { coin: -15, herb: 15 };
      }
      if (s.chosen === 'so' && key === 'resolve_self') {
        s.stage = 'three_years_later';
        s.won = true;
        s.result = 'Sở Hành dẫn đội mở tuyến mỏ mới bù đắp thiếu hụt, còn Lâm Cúc giữ vững phường cứu tế ở chân núi.';
        return { ore: 15 };
      }
      if (s.chosen === 'lam' && key === 'resolve_guest') {
        s.stage = 'three_years_later';
        s.won = true;
        s.result = 'Lâm Cúc lo trọn kho lương, còn Sở Hành nhận lời làm khách khanh sau khi tự trả sạch nợ.';
        return { coin: 25 };
      }
      if (s.chosen === 'lam' && key === 'resolve_duel') {
        s.stage = 'three_years_later';
        s.won = true;
        s.result = 'Sở Hành và tông môn giao hữu giữ trọn lễ nghĩa trước khi mỗi bên đi tiếp con đường riêng.';
        return { ore: 12 };
      }
    }
    return {};
  }

  /* =========================================================
   * 290 · Hội đồng có quyền bác bỏ
   * ========================================================= */
  function view290(s, h) {
    const stage = s.stage || 'propose';
    const promises = s.promises || {};
    const promisedCount = ['warehouse', 'people', 'territory'].filter((k) => promises[k]).length;
    let body = '<h3>Hội đồng có quyền bác bỏ</h3>' + metaHtml(h, ['Ủng hộ: ' + promisedCount + '/3 trưởng lão']);

    if (stage === 'propose') {
      body += '<div class="sp-card">'
        + '<p>Bạn muốn đổi quy định của ' + esc(h.sect) + ' nhưng Hội đồng Trưởng lão có quyền bác bỏ nếu không thuyết phục được ít nhất <strong>2/3 vị</strong> bằng nhượng bộ cụ thể.</p>'
        + '<p>Quy định dự kiến: <strong>' + (s.reform === 'open' ? 'Mở rộng tuyển đồ bất kể xuất thân' : s.reform === 'share' ? 'Mở kho bí tịch cho ngoại môn' : 'Chưa chọn đề án') + '</strong>.</p>'
        + '<ul>'
        + '<li><strong>Trưởng lão Tạ Uyên (Kho):</strong> ' + (promises.warehouse ? 'Đã hứa trích kho ' + (promises.warehouse === 'coin' ? '35 linh thạch' : '15 quặng') : 'Chưa nhượng bộ') + '</li>'
        + '<li><strong>Trưởng lão Hứa Nghiêm (Người):</strong> ' + (promises.people ? 'Đã hứa điều 2 đệ tử sang Chấp pháp' : 'Chưa nhượng bộ') + '</li>'
        + '<li><strong>Trưởng lão Bạch Chỉ (Lãnh địa):</strong> ' + (promises.territory ? 'Đã hứa nhượng đỉnh Tây Sơn trồng thảo' : 'Chưa nhượng bộ') + '</li>'
        + '</ul></div>';

      body += grid([
        btn('reform_open', 'Đề án: Mở rộng tuyển đồ'),
        btn('reform_share', 'Đề án: Mở kho bí tịch ngoại môn'),
        btn('promise_wh_coin', 'Hứa kho: Trích 35 linh thạch'),
        btn('promise_wh_ore', 'Hứa kho: Trích 15 quặng'),
        btn('promise_people', 'Hứa người: Điều 2 đệ tử cho Chấp pháp'),
        btn('promise_territory', 'Hứa lãnh địa: Nhượng đỉnh Tây Sơn'),
        btn('vote_council', 'Đưa ra Hội đồng biểu quyết', '', !s.reform || promisedCount < 2)
      ]);
      body += '<details><summary>Quy tắc Hội đồng</summary><p>Phải có đề án và tối thiểu 2 lời hứa cụ thể (về kho, người hoặc lãnh địa) mới đủ phiếu thông qua. Sau khi thông qua, Hội đồng sẽ kiểm tra việc thực thi lời hứa.</p></details>';
      return '<div class="sp-wrap">' + body + '</div>';
    }

    if (stage === 'fulfill') {
      const exec = s.exec || {};
      const activePromises = ['warehouse', 'people', 'territory'].filter((k) => promises[k]);
      const allHandled = activePromises.every((k) => exec[k] === 'kept' || exec[k] === 'broken');
      const keptCount = activePromises.filter((k) => exec[k] === 'kept').length;
      const brokenCount = activePromises.filter((k) => exec[k] === 'broken').length;

      body += '<div class="sp-card">'
        + '<p>Quy định mới đã được thông qua trên giấy. Nay ba vị trưởng lão tới <strong>kiểm tra thực thi lời hứa</strong>:</p>'
        + '<ul>';
      if (promises.warehouse) {
        body += '<li><strong>Kho (Tạ Uyên):</strong> ' + (exec.warehouse ? (exec.warehouse === 'kept' ? 'Đã giao đủ.' : 'ĐÃ THẤT HỨA — Tạ Uyên niêm phong kho!') : 'Chờ thực thi (' + (promises.warehouse === 'coin' ? '35 linh thạch' : '15 quặng') + ')') + '</li>';
      }
      if (promises.people) {
        body += '<li><strong>Người (Hứa Nghiêm):</strong> ' + (exec.people ? (exec.people === 'kept' ? 'Đã điều 2 đệ tử sang Chấp pháp.' : 'ĐÃ THẤT HỨA — Hứa Nghiêm treo ấn bác bỏ!') : 'Chờ điều 2 đệ tử (tốn 1 năm sắp xếp)') + '</li>';
      }
      if (promises.territory) {
        body += '<li><strong>Lãnh địa (Bạch Chỉ):</strong> ' + (exec.territory ? (exec.territory === 'kept' ? 'Đã bàn giao đỉnh Tây Sơn.' : 'ĐÃ THẤT HỨA — Bạch Chỉ rút lui khỏi nghị sự!') : 'Chờ giao đỉnh Tây Sơn (-10 thảo dược)') + '</li>';
      }
      body += '</ul></div>';

      if (!s.won) {
        const btns = [];
        if (promises.warehouse && !exec.warehouse) {
          if (promises.warehouse === 'coin') {
            btns.push(btn('keep_wh', 'Thực thi kho (-35 linh thạch)', '', h.coin < 35));
          } else {
            btns.push(btn('keep_wh', 'Thực thi kho (-15 quặng)'));
          }
          btns.push(btn('break_wh', 'Thất hứa phần kho'));
        }
        if (promises.people && !exec.people) {
          btns.push(btn('keep_people', 'Thực thi điều người (+1 năm)'));
          btns.push(btn('break_people', 'Thất hứa phần điều người'));
        }
        if (promises.territory && !exec.territory) {
          btns.push(btn('keep_territory', 'Thực thi giao đỉnh Tây Sơn (-10 thảo dược)'));
          btns.push(btn('break_territory', 'Thất hứa phần lãnh địa'));
        }
        if (allHandled) {
          btns.push(btn('close_council', brokenCount > 0 ? 'Chịu phán quyết bác bỏ / phạt uy tín' : 'Ban hành quy định mới hoàn chỉnh'));
        }
        body += grid(btns);
      } else {
        body += '<p class="sp-note">' + (keptCount >= 2 && brokenCount === 0
          ? 'Tân quy được thực thi trọn vẹn; uy tín trước Hội đồng tăng cao.'
          : 'Vì có thất hứa (' + brokenCount + ' mục), Hội đồng đã kích hoạt quyền bác bỏ và thu hồi một phần quyền hành.') + '</p>';
      }

      body += '<details><summary>Phản ứng của Hội đồng</summary><p>Giữ trọn tất cả lời hứa giúp tân quy đi vào ổn định. Nếu thất hứa dù chỉ một mục, trưởng lão bị nuốt lời sẽ lập tức phản kháng và có thể bác bỏ nghị quyết.</p></details>';
      return '<div class="sp-wrap">' + body + '</div>';
    }

    return '<div class="sp-wrap">' + body + '</div>';
  }

  function act290(s, h, key) {
    const stage = s.stage || 'propose';
    if (!s.promises) s.promises = {};
    if (!s.exec) s.exec = {};

    if (stage === 'propose') {
      if (key === 'reform_open') {
        s.reform = 'open';
        s.result = 'Bạn chọn đề án mở rộng tuyển đồ bất kể xuất thân.';
        return {};
      }
      if (key === 'reform_share') {
        s.reform = 'share';
        s.result = 'Bạn chọn đề án mở kho bí tịch cho đệ tử ngoại môn.';
        return {};
      }
      if (key === 'promise_wh_coin') {
        s.promises.warehouse = 'coin';
        s.result = 'Bạn hứa trích 35 linh thạch vào kho dự phòng để thuyết phục Trưởng lão Tạ Uyên.';
        return {};
      }
      if (key === 'promise_wh_ore') {
        s.promises.warehouse = 'ore';
        s.result = 'Bạn hứa trích 15 phần quặng vào kho để thuyết phục Trưởng lão Tạ Uyên.';
        return {};
      }
      if (key === 'promise_people') {
        s.promises.people = true;
        s.result = 'Bạn hứa điều 2 đệ tử tinh nhuệ sang đội Chấp pháp của Trưởng lão Hứa Nghiêm.';
        return {};
      }
      if (key === 'promise_territory') {
        s.promises.territory = true;
        s.result = 'Bạn hứa nhượng đỉnh Tây Sơn làm vườn thảo dược cho Trưởng lão Bạch Chỉ.';
        return {};
      }
      if (key === 'vote_council') {
        const count = ['warehouse', 'people', 'territory'].filter((k) => s.promises[k]).length;
        if (!s.reform || count < 2) {
          s.result = 'Cần chọn đề án và thuyết phục ít nhất 2/3 trưởng lão trước khi biểu quyết.';
          return {};
        }
        s.stage = 'fulfill';
        s.result = 'Hội đồng bỏ phiếu tán thành (' + count + '/3), nhưng yêu cầu nghiệm thu từng lời hứa đã chốt.';
        return {};
      }
    }

    if (stage === 'fulfill' && !s.won) {
      if (key === 'keep_wh' && s.promises.warehouse && !s.exec.warehouse) {
        if (s.promises.warehouse === 'coin') {
          if (h.coin < 35) {
            s.result = 'Không đủ 35 linh thạch để thực thi lời hứa với Tạ Uyên.';
            return {};
          }
          s.exec.warehouse = 'kept';
          s.result = 'Bạn giao đủ 35 linh thạch vào kho; Tạ Uyên gật đầu hài lòng.';
          return { coin: -35 };
        }
        s.exec.warehouse = 'kept';
        s.result = 'Bạn nhập đủ 15 quặng vào kho; Tạ Uyên xác nhận giữ lời.';
        return { ore: -15 };
      }
      if (key === 'break_wh' && s.promises.warehouse && !s.exec.warehouse) {
        s.exec.warehouse = 'broken';
        s.result = 'Bạn nuốt lời phần kho! Trưởng lão Tạ Uyên nổi giận niêm phong ấn tín và đòi dùng quyền bác bỏ.';
        return {};
      }
      if (key === 'keep_people' && s.promises.people && !s.exec.people) {
        s.exec.people = 'kept';
        s.result = 'Bạn mất 1 năm bàn giao 2 đệ tử tinh nhuệ sang đội Chấp pháp đúng hẹn với Hứa Nghiêm.';
        return { years: 1 };
      }
      if (key === 'break_people' && s.promises.people && !s.exec.people) {
        s.exec.people = 'broken';
        s.result = 'Bạn từ chối điều người như đã hứa! Hứa Nghiêm lập tức tuyên bố phản đối nghị quyết.';
        return {};
      }
      if (key === 'keep_territory' && s.promises.territory && !s.exec.territory) {
        s.exec.territory = 'kept';
        s.result = 'Bạn bàn giao đỉnh Tây Sơn cùng giống thảo dược cho Bạch Chỉ đúng cam kết.';
        return { herb: -10 };
      }
      if (key === 'break_territory' && s.promises.territory && !s.exec.territory) {
        s.exec.territory = 'broken';
        s.result = 'Bạn giữ lại đỉnh Tây Sơn không giao! Bạch Chỉ phất tay áo bỏ họp Hội đồng.';
        return {};
      }
      if (key === 'close_council') {
        const active = ['warehouse', 'people', 'territory'].filter((k) => s.promises[k]);
        const broken = active.filter((k) => s.exec[k] === 'broken').length;
        const kept = active.filter((k) => s.exec[k] === 'kept').length;
        s.won = true;
        if (broken === 0 && kept >= 2) {
          s.result = 'Lời hứa được thực thi trọn vẹn: quy định mới chính thức có hiệu lực và Hội đồng trao thêm bổng lộc (+20 linh thạch).';
          return { coin: 20 };
        }
        s.result = 'Do thất hứa ' + broken + ' cam kết, Hội đồng kích hoạt quyền bác bỏ tạm hoãn tân quy và phạt kho (-10 linh thạch nếu có).';
        return h.coin >= 10 ? { coin: -10 } : {};
      }
    }
    return {};
  }

  /* =========================================================
   * 291 · Đệ tử giỏi hơn thầy
   * ========================================================= */
  function view291(s, h) {
    const stage = s.stage || 'choose';
    const craft = esc(h.job);
    let body = '<h3>Đệ tử giỏi hơn thầy</h3>' + metaHtml(h, ['Nghề: ' + h.job]);

    if (stage === 'choose') {
      body += '<div class="sp-card">'
        + '<p>Đệ tử chân truyền <strong>Vệ Khanh</strong> đã tinh thông nghề <strong>' + craft + '</strong> vượt xa phương pháp cũ của bạn.</p>'
        + '<p>Lựa chọn của bạn lúc này sẽ quyết định <strong>ai nắm quyền truyền nghề cho thế hệ kế tiếp</strong>:</p>'
        + '</div>';
      body += grid([
        btn('path_coauthor', '1. Làm đồng tác giả soạn tân phổ (+25 linh thạch, +10 thảo dược)'),
        btn('path_branch', '2. Để Vệ Khanh mở chi nhánh riêng (-15 linh thạch vốn)', '', h.coin < 15),
        btn('path_branch_credit', '2b. Để Vệ Khanh mở chi nhánh tự lập (không xuất vốn)'),
        btn('path_relearn', '3. Cúi mình xin học lại tân pháp từ trò (+1 năm)')
      ]);
      body += '<details><summary>Ảnh hưởng truyền thừa</summary><p>Đồng tác giả giữ quyền đồng ký; mở chi nhánh chia đôi quyền truyền bản bộ/chi nhánh; xin học lại trao hẳn ấn Chưởng giáo nghề cho trò.</p></details>';
      return '<div class="sp-wrap">' + body + '</div>';
    }

    if (stage === 'wait_lineage') {
      const targetAge = Number.isFinite(Number(s.targetAge)) ? Number(s.targetAge) : h.age + 2;
      if (h.age < targetAge) {
        body += waitSectionHtml(s, h, {
          title: 'Chờ lứa đệ tử kế cận trưởng thành',
          desc: 'Sau quyết định với Vệ Khanh, cần hai năm để lứa tiểu đồ đệ mới bước vào lễ nhận ấn truyền nghề.',
          waitKey: 'wait_2y',
          deferKey: 'defer_2y',
          defaultYears: 2
        });
        return '<div class="sp-wrap">' + body + '</div>';
      }
    }

    const lineageDesc = s.path === 'coauthor'
      ? '<strong>Đồng tác giả:</strong> Quyền truyền nghề thuộc về <em>Ấn Song Danh (Thầy & Vệ Khanh cùng ký)</em> — không ai được tự tiện sửa gốc nếu thiếu chữ ký người kia.'
      : s.path === 'branch'
        ? '<strong>Mở chi nhánh:</strong> Quyền truyền nghề tách làm hai nhánh độc lập — <em>Bản bộ giữ cổ pháp, Chi nhánh do Vệ Khanh toàn quyền truyền tân pháp</em>.'
        : '<strong>Xin học lại từ trò:</strong> Quyền truyền nghề chính thức <em>chuyển giao toàn bộ sang Vệ Khanh</em> làm Chưởng giáo thế hệ mới, bạn lui về làm Cố vấn Thái thượng.';

    body += '<div class="sp-card">'
      + '<p><strong>Thế hệ kế tiếp đã đến:</strong> Ba vị tiểu đồ đệ quỳ trước từ đường nghề <strong>' + craft + '</strong> chờ xác nhận người giữ ấn truyền nghề.</p>'
      + '<p>' + lineageDesc + '</p>'
      + '</div>';

    if (!s.won) {
      body += grid([
        btn('sign_lineage', 'Đóng ấn xác lập quyền truyền nghề thế hệ kế')
      ]);
    } else {
      body += '<p class="sp-note">Ấn truyền nghề đã sang trang mới theo đúng con đường bạn chọn.</p>';
    }
    body += '<details><summary>Đối chiếu ba cách truyền nghề</summary><p>Đồng tác giả: song quyền · Mở chi nhánh: phân quyền hai ngả · Xin học lại: truyền ấn trọn vẹn cho đệ tử.</p></details>';
    return '<div class="sp-wrap">' + body + '</div>';
  }

  function act291(s, h, key) {
    const stage = s.stage || 'choose';
    if (stage === 'choose') {
      if (key === 'path_coauthor') {
        s.path = 'coauthor';
        s.lineageHolder = 'song_danh';
        s.targetAge = h.age + 2;
        s.stage = 'wait_lineage';
        s.result = 'Bạn cùng Vệ Khanh làm đồng tác giả tân phổ ' + h.job + ', thu về danh tiếng và nhuận bút.';
        return { coin: 25, herb: 10 };
      }
      if (key === 'path_branch') {
        if (h.coin < 15) {
          s.result = 'Chưa đủ 15 linh thạch cấp vốn mở chi nhánh.';
          return {};
        }
        s.path = 'branch';
        s.lineageHolder = 'split_branch';
        s.targetAge = h.age + 2;
        s.stage = 'wait_lineage';
        s.result = 'Bạn cấp 15 linh thạch cho Vệ Khanh mở chi nhánh ' + h.job + ' ngoài sơn môn.';
        return { coin: -15 };
      }
      if (key === 'path_branch_credit') {
        s.path = 'branch';
        s.lineageHolder = 'split_branch';
        s.targetAge = h.age + 2;
        s.stage = 'wait_lineage';
        s.result = 'Bạn trao lệnh bài cho Vệ Khanh tự lực mở chi nhánh ngoài sơn môn.';
        return {};
      }
      if (key === 'path_relearn') {
        s.path = 'relearn';
        s.lineageHolder = 've_khanh';
        s.targetAge = h.age + 3;
        s.stage = 'wait_lineage';
        s.result = 'Bạn cất bỏ tôn nghiêm sư trưởng, mất 1 năm xin học lại tân pháp từ Vệ Khanh.';
        return { years: 1 };
      }
    }

    if (stage === 'wait_lineage') {
      const waitRes = handleWaitGate(s, h, key, {
        waitKey: 'wait_2y',
        deferKey: 'defer_2y',
        nextStage: 'lineage',
        defaultYears: 2,
        arrivedMsg: 'Lứa đệ tử kế cận đã tề tựu trước từ đường để nhận ấn truyền nghề.'
      });
      if (waitRes) return waitRes;
    }

    if (!s.won && key === 'sign_lineage' && (stage === 'lineage' || (stage === 'wait_lineage' && h.age >= (s.targetAge || h.age + 2)))) {
      s.stage = 'lineage';
      s.won = true;
      if (s.path === 'coauthor') {
        s.result = 'Quyền truyền nghề thuộc về Hội đồng Đồng tác giả (Thầy & Vệ Khanh).';
        return { ore: 10 };
      }
      if (s.path === 'branch') {
        s.result = 'Quyền truyền nghề được chia rạch ròi giữa Bản bộ và Chi nhánh Vệ Khanh.';
        return { coin: 30 };
      }
      s.result = 'Vệ Khanh chính thức tiếp quản ấn truyền nghề thế hệ kế; bạn thành Cố vấn Thái thượng.';
      return { herb: 15, ore: 10 };
    }
    return {};
  }

  /* =========================================================
   * 292 · Hòa ước có điều khoản
   * ========================================================= */
  function view292(s, h) {
    const transit = s.transit || 'shared';
    const seasons = Number(s.seasons) || 2;
    const custodian = s.custodian || 'neutral';

    const transitLabel = transit === 'exclusive' ? 'Độc quyền ta đi lại' : transit === 'shared' ? 'Hai phái đi lại chung' : 'Thu lệ phí qua đường';
    const custLabel = custodian === 'ours' ? 'Ta giữ kho vật chứng' : custodian === 'neutral' ? 'Trung lập (Bách Bảo Các) giữ' : 'Thiết Sơn giữ kho vật chứng';

    let body = '<h3>Hòa ước có điều khoản</h3>' + metaHtml(h, ['Mùa hiện tại: ' + h.seasonName]);

    body += '<div class="sp-card">'
      + '<p>Sau tranh chấp mỏ Linh Thiết, đại diện <strong>Quách Thiết (Thiết Sơn Phái)</strong> ngồi vào bàn hòa ước. Ba điều khoản cần chốt gồm: <em>Quyền đi lại</em>, <em>Số mùa khai thác/năm</em> và <em>Người giữ kho vật chứng</em>.</p>'
      + '<p><strong>Dự thảo hiện tại:</strong> Đi lại: <em>' + transitLabel + '</em> · Khai thác: <em>' + seasons + ' mùa/năm</em> · Giữ kho vật chứng: <em>' + custLabel + '</em>.</p>'
      + '</div>';

    if (s.lastRejection) {
      body += '<p class="sp-note"><strong>Phản đối của Thiết Sơn:</strong> ' + esc(s.lastRejection) + '</p>';
    }

    if (!s.won) {
      body += '<div class="sp-card"><p><strong>Tùy chỉnh từng điều khoản:</strong></p>'
        + grid([
          btn('transit_exclusive', 'Đi lại: Độc quyền ta'),
          btn('transit_shared', 'Đi lại: Chung hai phái'),
          btn('transit_tolled', 'Đi lại: Thu lệ phí'),
          btn('seasons_1', 'Khai thác: 1 mùa'),
          btn('seasons_2', 'Khai thác: 2 mùa'),
          btn('seasons_3', 'Khai thác: 3 mùa'),
          btn('cust_ours', 'Kho vật chứng: Ta giữ'),
          btn('cust_neutral', 'Kho vật chứng: Trung lập'),
          btn('cust_rival', 'Kho vật chứng: Thiết Sơn giữ')
        ])
        + '<p><strong>Hoặc chọn nhanh gói hòa ước mẫu:</strong></p>'
        + grid([
          btn('pack_a', 'Gói A: Đi lại chung · 2 mùa · Trung lập giữ kho'),
          btn('pack_b', 'Gói B: Thu phí đường · 3 mùa · Thiết Sơn giữ kho'),
          btn('propose_treaty', 'Ký hòa ước' + (custodian === 'neutral' && seasons === 3 ? ' · Phí trung lập 15 linh thạch' : ''))
        ])
        + '</div>';
    } else {
      body += '<p class="sp-note"><strong>Hòa ước đã ký theo ' + esc(s.signedPackName || 'điều khoản thỏa thuận') + ':</strong> Hai phái đình chiến và khai thác mỏ theo đúng văn bản.</p>';
    }

    body += '<details><summary>Điều kiện của đối thủ</summary><p>Quách Thiết giữ một lằn ranh đỏ không nhượng: Thiết Sơn Phái không bao giờ ký nếu mất quyền đi lại trên tuyến mỏ (Độc quyền ta đi lại bị bác bỏ ngay). Ngoài ra, muốn khai thác 3 mùa thì Thiết Sơn đòi giữ kho vật chứng hoặc phải bù phí trung lập.</p></details>';
    return '<div class="sp-wrap">' + body + '</div>';
  }

  function act292(s, h, key) {
    if (s.won) return {};
    if (!s.transit) s.transit = 'shared';
    if (!s.seasons) s.seasons = 2;
    if (!s.custodian) s.custodian = 'neutral';
    if (/^(transit|seasons|cust)_/.test(key)) s.lastRejection = '';

    if (key === 'transit_exclusive') { s.transit = 'exclusive'; s.result = 'Chọn quyền đi lại: Độc quyền ta đi lại.'; return {}; }
    if (key === 'transit_shared') { s.transit = 'shared'; s.result = 'Chọn quyền đi lại: Hai phái đi lại chung.'; return {}; }
    if (key === 'transit_tolled') { s.transit = 'tolled'; s.result = 'Chọn quyền đi lại: Thu lệ phí qua đường.'; return {}; }
    if (key === 'seasons_1') { s.seasons = 1; s.result = 'Chọn thời hạn: 1 mùa khai thác mỗi năm.'; return {}; }
    if (key === 'seasons_2') { s.seasons = 2; s.result = 'Chọn thời hạn: 2 mùa khai thác mỗi năm.'; return {}; }
    if (key === 'seasons_3') { s.seasons = 3; s.result = 'Chọn thời hạn: 3 mùa khai thác mỗi năm.'; return {}; }
    if (key === 'cust_ours') { s.custodian = 'ours'; s.result = 'Chọn giữ kho vật chứng: Ta giữ.'; return {}; }
    if (key === 'cust_neutral') { s.custodian = 'neutral'; s.result = 'Chọn giữ kho vật chứng: Bách Bảo Các trung lập giữ.'; return {}; }
    if (key === 'cust_rival') { s.custodian = 'rival'; s.result = 'Chọn giữ kho vật chứng: Thiết Sơn giữ.'; return {}; }

    if (key === 'pack_a') {
      s.transit = 'shared';
      s.seasons = 2;
      s.custodian = 'neutral';
      s.lastRejection = '';
      s.result = 'Đã nạp Gói A (Đi lại chung · 2 mùa · Trung lập giữ kho). Bấm ký hòa ước để chốt.';
      return {};
    }
    if (key === 'pack_b') {
      s.transit = 'tolled';
      s.seasons = 3;
      s.custodian = 'rival';
      s.lastRejection = '';
      s.result = 'Đã nạp Gói B (Thu phí đường · 3 mùa · Thiết Sơn giữ kho). Bấm ký hòa ước để chốt.';
      return {};
    }

    if (key === 'propose_treaty') {
      // Điều không nhượng của đối thủ
      if (s.transit === 'exclusive') {
        s.lastRejection = 'Quách Thiết đập bàn: “Điều không nhượng của Thiết Sơn là quyền đi lại tuyến mỏ! Tuyệt đối không ký độc quyền.”';
        s.result = s.lastRejection;
        return {};
      }
      if (s.seasons === 3 && s.custodian === 'ours') {
        s.lastRejection = 'Quách Thiết bác bỏ: “Các hạ đòi khai thác 3 mùa lại còn đòi tự giữ kho vật chứng thì quá tham lam!”';
        s.result = s.lastRejection;
        return {};
      }
      if (s.seasons === 3 && s.custodian === 'neutral' && h.coin < 15) {
        s.lastRejection = 'Thuê trung lập giữ kho cho 3 mùa cần 15 linh thạch lệ phí ký quỹ.';
        s.result = s.lastRejection;
        return {};
      }
      s.lastRejection = '';
      s.won = true;
      if (s.custodian === 'rival') {
        const toll = s.transit === 'tolled';
        s.signedPackName = 'Gói Nhượng kho – ' + (toll ? 'Thu phí' : 'Chung đường') + ' (' + s.seasons + ' mùa)';
        const ore = 10 * s.seasons;
        s.result = 'Thiết Sơn giữ kho vật chứng. Ta nhận ' + ore + ' quặng' +
          (toll ? ' và 15 linh thạch phí đường.' : '. Hai phái đi chung đường.');
        return toll ? { ore, coin: 15 } : { ore };
      }
      if (s.custodian === 'ours') {
        s.signedPackName = 'Gói Ta giữ kho (' + s.seasons + ' mùa)';
        s.result = 'Hòa ước ký thành công! Ta giữ kho vật chứng nhưng chỉ khai thác ' + s.seasons + ' mùa để cân bằng.';
        return { ore: 10 * s.seasons };
      }
      s.signedPackName = 'Gói Trung lập chia mùa (' + s.seasons + ' mùa)';
      s.result = 'Hòa ước ký thành công! Bách Bảo Các giữ kho vật chứng, hai bên đi lại an toàn trong ' + s.seasons + ' mùa.';
      const fee = s.seasons === 3 ? -15 : 0;
      return fee ? { ore: 12 * s.seasons, coin: fee } : { ore: 12 * s.seasons };
    }
    return {};
  }

  /* =========================================================
   * 293 · Bảng truy nã hai mặt (+ 359 Theo dấu đại từ)
   * ========================================================= */
  function view293(s, h) {
    let body = '<h3>Bảng truy nã hai mặt</h3>' + metaHtml(h, s.verdict ? ['Phán quyết: ' + s.verdictLabel] : []);

    body += '<div class="sp-card">'
      + '<p>Trên bảng niêm yết xuất hiện lệnh kép kỳ lạ: ' + pronounSpan('fugitive')
      + ' vừa bị <strong>Xích Huyết Môn</strong> treo thưởng 70 linh thạch truy nã, vừa được <strong>Thanh Liên Đường</strong> phát lệnh bảo hộ bí mật.</p>'
      + witnessNote
      + '</div>';

    if (s.revealedIdentity) {
      body += '<p class="sp-note"><strong>Hồ sơ giải mã:</strong> Người trên lệnh truy nã là <strong>Kỷ Vô Trần</strong> — giữ bản sao khế ước minh oan cho Thanh Liên Đường nhưng bị Xích Huyết Môn vu tội trộm ấn.</p>';
    }

    if (!s.won) {
      body += grid([
        !s.revealedIdentity ? btn('inspect_bounty', 'Soi ấn giáp lai để lộ danh tính') : '',
        btn('take_bounty', 'Giao nộp cho Xích Huyết Môn nhận thưởng (+70 linh thạch)'),
        btn('public_trial', 'Mở phiên xét xử công khai hai phái (+12 thảo dược)'),
        btn('escort_escape', 'Dẫn trốn qua biên giới (+1 năm, +15 quặng, công giải cứu)')
      ]);
    } else {
      body += '<p class="sp-note"><strong>Kết cục bất khả nghịch:</strong> ' + esc(s.finalSummary || s.result) + '</p>';
    }

    body += '<details><summary>Nguyên tắc phân xử</summary><p>Không thể vừa nhận tiền thưởng truy nã của Xích Huyết Môn vừa nhận công giải cứu của Thanh Liên Đường. Chỉ được chọn một ngả duy nhất.</p></details>';
    return '<div class="sp-wrap">' + body + '</div>';
  }

  function act293(s, h, key) {
    if (key === 'inspect_bounty' && !s.revealedIdentity) {
      s.revealedIdentity = true;
      s.result = 'Bạn soi ấn giáp lai và nhận ra “người ấy” chính là Kỷ Vô Trần của Thanh Liên Đường.';
      return {};
    }

    if (s.won) return {};

    if (key === 'take_bounty') {
      s.won = true;
      s.verdict = 'bounty';
      s.verdictLabel = 'Nhận tiền truy nã';
      s.bountyPaid = true;
      s.rescueCredited = false;
      s.finalSummary = 'Bạn đã giao nộp ' + (s.revealedIdentity ? 'Kỷ Vô Trần' : 'người bị truy nã') + ' để lĩnh 70 linh thạch tiền thưởng; Thanh Liên Đường cắt đứt giao hảo và từ chối công giải cứu.';
      s.result = s.finalSummary;
      return { coin: 70 };
    }
    if (key === 'public_trial') {
      s.won = true;
      s.verdict = 'trial';
      s.verdictLabel = 'Xét xử công khai';
      s.bountyPaid = false;
      s.rescueCredited = false;
      s.finalSummary = 'Bạn đưa vụ án ra xét xử công khai trước hai phái; không lĩnh tiền truy nã cũng không lén giải cứu, giữ trọn công đạo.';
      s.result = s.finalSummary;
      return { herb: 12 };
    }
    if (key === 'escort_escape') {
      s.won = true;
      s.verdict = 'rescue';
      s.verdictLabel = 'Công giải cứu';
      s.bountyPaid = false;
      s.rescueCredited = true;
      s.finalSummary = 'Bạn dẫn ' + (s.revealedIdentity ? 'Kỷ Vô Trần' : 'người ấy') + ' vượt biên giới an toàn, bỏ lại tiền truy nã để nhận trọn công giải cứu từ Thanh Liên Đường.';
      s.result = s.finalSummary;
      return { ore: 15, years: 1 };
    }
    return {};
  }

  /* =========================================================
   * 294 · Một ngày làm phàm nhân (+ 359 Theo dấu đại từ + ảnh hưởng nhiều năm sau)
   * ========================================================= */
  function view294(s, h) {
    const stage = s.stage || 'mortal_day';
    let body = '<h3>Một ngày làm phàm nhân</h3>' + metaHtml(h, s.hobby === 'pottery_tea' ? ['Sở thích đã lộ: Gốm thô & trà bếp củi'] : []);

    if (stage === 'mortal_day') {
      body += '<div class="sp-card">'
        + '<p>Giữa tiết ' + h.seasonName + ', ' + pronounSpan('companion') + ' rủ bạn tạm cất hết phi kiếm và pháp bảo vào túi trữ vật, sống trọn một ngày như phàm nhân không linh lực.</p>'
        + witnessNote
        + '</div>';
      body += grid([
        btn('let_companion_pick', 'Nhường người ấy tự quyết định việc muốn làm'),
        btn('pick_market_self', 'Chủ động rủ đi dạo chợ đêm ăn bánh ngắm đèn')
      ]);
      body += '<details><summary>Lời khuyên đồng hành</summary><p>Nhường đạo lữ tự chọn việc bình thường sẽ hé lộ một sở thích thầm kín có ích trong cuộc gặp nhiều năm sau.</p></details>';
      return '<div class="sp-wrap">' + body + '</div>';
    }

    if (stage === 'wait_reunion') {
      const targetAge = Number.isFinite(Number(s.targetAge)) ? Number(s.targetAge) : h.age + 5;
      if (h.age < targetAge) {
        body += waitSectionHtml(s, h, {
          title: 'Xa cách nhiều năm giữa hồng trần',
          desc: s.hobby === 'pottery_tea'
            ? 'Ngày hôm đó, Diệp Tịch chọn ngồi nặn chén gốm thô và pha trà bên bếp củi — sở thích thầm kín nay đã được bạn ghi nhớ.'
            : 'Hai người dạo phố đèn lồng rồi chia tay; bạn vẫn chưa biết sở thích thực sự ẩn sau nụ cười của người ấy.',
          waitKey: 'wait_5y',
          deferKey: 'defer_5y',
          defaultYears: 5
        });
        return '<div class="sp-wrap">' + body + '</div>';
      }
    }

    body += '<div class="sp-card">'
      + '<p><strong>Năm năm sau gặp lại:</strong> ' + pronounSpan('companion') + ' nay giữ vai trò sứ giả trọng yếu nắm giữ chìa khóa mở mật thất cổ. Xung quanh đông người quan sát, cần một tín vật không lộ dấu tu vi để nhận người quen cũ.</p>'
      + witnessNote
      + '</div>';

    if (!s.won) {
      const btns = [];
      if (s.hobby === 'pottery_tea') {
        btns.push(btn('reunion_tea', 'Đặt chén gốm thô & mời trà bếp củi đúng sở thích năm xưa (+15 thảo dược, không tốn phí)'));
      }
      btns.push(btn('reunion_gift', 'Gửi lễ vật ngoại giao đúng nghi thức (-25 linh thạch, +10 quặng)', '', h.coin < 25));
      btns.push(btn('reunion_formal', 'Trao bái thiếp tông môn xin hội đàm chính thức (+1 năm)'));
      body += grid(btns);
    } else {
      body += '<p class="sp-note">' + esc(s.result) + '</p>';
    }

    body += '<details><summary>Dấu vết sở thích cũ</summary><p>'
      + (s.hobby === 'pottery_tea'
        ? 'Vì năm xưa bạn đã nhường Diệp Tịch chọn làm gốm thô & trà bếp củi, hôm nay lựa chọn riêng bằng tín vật trà gốm đã mở khóa!'
        : 'Vì năm xưa bạn tự quyết đi dạo chợ nên sở thích gốm trà của Diệp Tịch chưa từng được hé lộ; nay chỉ có thể dùng nghi thức thông thường.')
      + '</p></details>';
    return '<div class="sp-wrap">' + body + '</div>';
  }

  function act294(s, h, key) {
    const stage = s.stage || 'mortal_day';
    if (stage === 'mortal_day') {
      if (key === 'let_companion_pick') {
        s.hobby = 'pottery_tea';
        s.revealedHobby = true;
        s.targetAge = h.age + 5;
        s.stage = 'wait_reunion';
        s.result = 'Bạn nhường Diệp Tịch chọn: hai người cùng nặn gốm thô và nấu trà bếp củi — sở thích thầm kín của nàng đã được hé lộ.';
        return {};
      }
      if (key === 'pick_market_self') {
        s.hobby = 'lantern_market';
        s.revealedHobby = false;
        s.targetAge = h.age + 5;
        s.stage = 'wait_reunion';
        s.result = 'Bạn tự chọn dạo chợ đèn lồng; buổi đi chơi vui vẻ nhưng sở thích riêng của người ấy vẫn chưa được mở lời.';
        return {};
      }
    }

    if (stage === 'wait_reunion') {
      const waitRes = handleWaitGate(s, h, key, {
        waitKey: 'wait_5y',
        deferKey: 'defer_5y',
        nextStage: 'reunion',
        defaultYears: 5,
        arrivedMsg: 'Sau năm năm xa cách, bạn gặp lại Diệp Tịch giữa hội đàm.'
      });
      if (waitRes) return waitRes;
    }

    if (!s.won && (stage === 'reunion' || (stage === 'wait_reunion' && h.age >= (s.targetAge || h.age + 5)))) {
      if (key === 'reunion_tea' && s.hobby === 'pottery_tea') {
        s.stage = 'reunion';
        s.won = true;
        s.usedHobbyChoice = true;
        s.result = 'Nhìn thấy chén gốm thô và mùi trà bếp củi đúng sở thích cũ, Diệp Tịch mỉm cười trao thẳng chìa khóa mật thất cho bạn!';
        return { herb: 15, coin: 20 };
      }
      if (key === 'reunion_gift') {
        if (h.coin < 25) {
          s.result = 'Chưa đủ 25 linh thạch chuẩn bị lễ vật.';
          return {};
        }
        s.stage = 'reunion';
        s.won = true;
        s.result = 'Bạn dùng lễ vật 25 linh thạch để giữ thể diện hội đàm; Diệp Tịch nhận lễ và làm đúng công vụ.';
        return { coin: -25, ore: 10 };
      }
      if (key === 'reunion_formal') {
        s.stage = 'reunion';
        s.won = true;
        s.result = 'Không có mật tín sở thích cũ, bạn mất thêm một năm chờ xếp lịch hội đàm chính thức mới xong việc.';
        return { years: 1 };
      }
    }
    return {};
  }

  /* =========================================================
   * 295 · Kẻ thù giữ lời (+ 359 Theo dấu đại từ + xử lý khi bạn đã mất)
   * ========================================================= */
  function view295(s, h) {
    const stage = s.stage || 'defeat';
    let body = '<h3>Kẻ thù giữ lời</h3>' + metaHtml(h);
    if (s.won && s.targetAge == null) {
      return '<div class="sp-wrap">' + body + '<p>Món nợ đã trả ngay trên đài. Hai người từ biệt tại đây.</p></div>';
    }

    if (stage === 'defeat') {
      body += '<div class="sp-card">'
        + '<p>Sau trận tỷ thí tại Đài Luận Kiếm, ' + pronounSpan('rival') + ' bại dưới tay bạn và phải nhận một món nợ danh dự.</p>'
        + '<p>Ngoài ra, bằng hữu đồng môn ' + pronounSpan('friend') + ' sắp đi áp tải qua hẻm Phong Khẩu nhiều bất trắc.</p>'
        + witnessNote
        + '</div>';
      body += grid([
        btn('let_rival_choose', 'Để đối thủ tự chọn cách trả nợ về sau (cảnh báo bạn đi cẩn trọng)'),
        btn('let_rival_no_warn', 'Để đối thủ tự chọn cách trả nợ (giữ kín không báo tin cho bạn)'),
        btn('take_treasure_now', 'Đòi ngay bảo vật chiến lợi phẩm tại chỗ (+15 quặng)')
      ]);
      body += '<details><summary>Ghi chú ân oán</summary><p>Nếu cho đối thủ tự chọn cách trả nợ, nhiều năm sau họ sẽ quay lại trả bằng hành động tương xứng với hoàn cảnh lúc đó.</p></details>';
      return '<div class="sp-wrap">' + body + '</div>';
    }

    if (stage === 'wait_years') {
      const targetAge = Number.isFinite(Number(s.targetAge)) ? Number(s.targetAge) : h.age + 4;
      if (h.age < targetAge) {
        body += waitSectionHtml(s, h, {
          title: 'Lời hẹn trả nợ sau bốn năm',
          desc: 'Mặc Thương lập huyết thề giữ lời rồi rời đi. Bốn năm biến cố trôi qua tại hẻm Phong Khẩu.',
          waitKey: 'wait_4y',
          deferKey: 'defer_4y',
          defaultYears: 4
        });
        return '<div class="sp-wrap">' + body + '</div>';
      }
    }

    body += '<div class="sp-card">'
      + '<p><strong>Bốn năm sau:</strong> ' + pronounSpan('rival') + ' (Mặc Thương) quay lại đúng hẹn để thanh toán món nợ năm xưa.</p>';
    if (!s.friendLost) {
      body += '<p>Bằng hữu ' + pronounSpan('friend') + ' (Cố Thanh) đang bị vây khốn tại hẻm Phong Khẩu. Mặc Thương đề nghị <strong>trả nợ bằng việc tự thân xông vào cứu Cố Thanh</strong> thay vì nộp bảo vật.</p>';
    } else {
      body += '<p>Nhưng biến cố đã xảy ra: bằng hữu ' + pronounSpan('friend') + ' (Cố Thanh) <strong>đã tử nạn từ mùa trước</strong> khi không nhận được cảnh báo! Không thể trả nợ bằng việc cứu người đã khuất, Mặc Thương đặt kiếm xuống chờ bạn định đoạt cách kết thúc món nợ hợp tình hợp lý.</p>';
    }
    body += witnessNote + '</div>';

    if (!s.won) {
      if (!s.friendLost) {
        body += grid([
          btn('accept_rescue', 'Chấp thuận để Mặc Thương đi cứu Cố Thanh để xóa nợ (+12 thảo dược)'),
          btn('insist_treasure', 'Từ chối, bắt nộp bảo vật đúng giao kèo (+20 quặng)')
        ]);
      } else {
        body += grid([
          btn('repay_tomb', 'Để Mặc Thương canh mộ & trồng linh thảo cho Cố Thanh 1 năm (+20 thảo dược)'),
          btn('repay_oath', 'Chuyển món nợ thành lời thề bảo hộ sư đệ của Cố Thanh (+18 quặng)'),
          btn('repay_forgive', 'Đốt khế ước trước bia mộ Cố Thanh, giải trừ ân oán')
        ]);
      }
    } else {
      body += '<p class="sp-note">' + esc(s.result) + '</p>';
    }

    body += '<details><summary>Đạo lý giữ lời</summary><p>Khi người bạn vẫn còn sống, cứu bạn là cách trả nợ đắc nhân tâm. Nếu người bạn đã mất, vẫn có ba cách khép lại món nợ hợp lý mà không ép buộc vô nghĩa.</p></details>';
    return '<div class="sp-wrap">' + body + '</div>';
  }

  function act295(s, h, key) {
    const stage = s.stage || 'defeat';
    if (stage === 'defeat') {
      if (key === 'let_rival_choose') {
        s.inspectedOath = true;
        s.friendLost = false;
        s.targetAge = h.age + 4;
        s.stage = 'wait_years';
        s.result = 'Bạn để Mặc Thương tự chọn cách trả nợ về sau và kịp gửi phù hộ mệnh nhắc Cố Thanh đề phòng.';
        return {};
      }
      if (key === 'let_rival_no_warn') {
        s.inspectedOath = true;
        s.friendLost = true;
        s.targetAge = h.age + 4;
        s.stage = 'wait_years';
        s.result = 'Bạn để Mặc Thương tự chọn cách trả nợ nhưng không báo tin phòng bị cho Cố Thanh.';
        return {};
      }
      if (key === 'take_treasure_now') {
        s.inspectedOath = true;
        s.won = true;
        s.stage = 'repay_years_later';
        s.result = 'Bạn đòi ngay bảo vật chiến lợi phẩm tại chỗ; món nợ kết thúc gọn nhưng không có giao tình về sau.';
        return { ore: 15 };
      }
    }

    if (stage === 'wait_years') {
      const waitRes = handleWaitGate(s, h, key, {
        waitKey: 'wait_4y',
        deferKey: 'defer_4y',
        nextStage: 'repay_years_later',
        defaultYears: 4,
        arrivedMsg: s.friendLost
          ? 'Bốn năm sau, Mặc Thương tìm tới thì hay tin Cố Thanh đã tử nạn tại hẻm Phong Khẩu.'
          : 'Bốn năm sau, Mặc Thương quay lại đúng hẹn khi Cố Thanh đang gặp nguy ở hẻm Phong Khẩu.'
      });
      if (waitRes) return waitRes;
    }

    if (!s.won && (stage === 'repay_years_later' || (stage === 'wait_years' && h.age >= (s.targetAge || h.age + 4)))) {
      s.stage = 'repay_years_later';
      if (!s.friendLost) {
        if (key === 'accept_rescue') {
          s.won = true;
          s.result = 'Mặc Thương xông vào vòng vây cứu được Cố Thanh bình an; món nợ cũ hóa thành nghĩa khí.';
          return { herb: 12 };
        }
        if (key === 'insist_treasure') {
          s.won = true;
          s.result = 'Mặc Thương giữ lời nộp đủ bảo vật rồi xoay người biến mất trong sương mù.';
          return { ore: 20 };
        }
      } else {
        if (key === 'repay_tomb') {
          s.won = true;
          s.result = 'Mặc Thương giữ lời theo cách mới: dựng lều canh mộ và trồng vườn linh thảo cho Cố Thanh trọn một năm, món nợ được thanh toán hợp tình.';
          return { herb: 20, years: 1 };
        }
        if (key === 'repay_oath') {
          s.won = true;
          s.result = 'Mặc Thương nhận lời thề bảo hộ sư đệ của Cố Thanh thay cho món nợ đã khuất, tặng lại 18 quặng hộ thân.';
          return { ore: 18 };
        }
        if (key === 'repay_forgive') {
          s.won = true;
          s.result = 'Bạn đốt khế ước trước bia mộ Cố Thanh; Mặc Thương cúi đầu bái tạ rồi khép lại ân oán.';
          return {};
        }
      }
    }
    return {};
  }

  /* =========================================================
   * 296 · Môn phái không chưởng môn (+ 357 Lịch trực đồng môn)
   * ========================================================= */
  const ROSTER_MEMBERS_296 = [
    { id: 'tan', name: 'Sư tỷ Tần Lam', role: 'Dược & Tiếp tân' },
    { id: 'luc', name: 'Trưởng sự Lục Hành', role: 'Hộ sơn & Kho' },
    { id: 'chu', name: 'Đệ tử Chu Mặc', role: 'Tuần tra & Kho' },
    { id: 'on', name: 'Khách khanh Ôn Kiều', role: 'Ngoại giao' }
  ];

  const INITIAL_SLOTS_296 = [
    { id: 'tan_y1', member: 'tan', year: 1, task: 'Giữ Lò Dược', conflictGroup: null },
    { id: 'luc_y1a', member: 'luc', year: 1, task: 'Trực Hộ sơn trận (TRÙNG)', conflictGroup: 'y1_luc' },
    { id: 'luc_y1b', member: 'luc', year: 1, task: 'Kiểm kho dược (TRÙNG)', conflictGroup: 'y1_luc' },
    { id: 'chu_y1', member: 'chu', year: 1, task: 'Tuần tra nhẹ (có thể đổi)', conflictGroup: null, swappableWith: 'luc_y1b' },
    { id: 'on_y1', member: 'on', year: 1, task: 'Chép công văn', conflictGroup: null },

    { id: 'tan_y2a', member: 'tan', year: 2, task: 'Luyện đan cứu dịch (TRÙNG)', conflictGroup: 'y2_tan' },
    { id: 'tan_y2b', member: 'tan', year: 2, task: 'Tiếp sứ Bắc Vực (TRÙNG)', conflictGroup: 'y2_tan' },
    { id: 'luc_y2', member: 'luc', year: 2, task: 'Sửa tường thành', conflictGroup: null },
    { id: 'chu_y2', member: 'chu', year: 2, task: 'Hái thuốc sườn Đông', conflictGroup: null },
    { id: 'on_y2', member: 'on', year: 2, task: 'Ngồi trực trà thất (có thể đổi)', conflictGroup: null, swappableWith: 'tan_y2b' },

    { id: 'tan_y3', member: 'tan', year: 3, task: 'Tổng kết đan phương', conflictGroup: null },
    { id: 'luc_y3', member: 'luc', year: 3, task: 'Bàn giao ấn kho', conflictGroup: null },
    { id: 'chu_y3', member: 'chu', year: 3, task: 'Giữ cổng sơn môn', conflictGroup: null },
    { id: 'on_y3', member: 'on', year: 3, task: 'Hộ tống lễ vật', conflictGroup: null }
  ];

  const MATTERS_296 = [
    {
      id: 0,
      title: '1. Hộ sơn đại trận rò linh khí',
      dissenter: 'Trưởng sự Lục Hành',
      voteText: 'Biểu quyết: họp đủ 3 nhánh phân công sửa chậm mà chắc',
      decreeText: 'Tự quyết: ép Lục Hành tăng ca vá trận ngay',
      sidelineReason: 'bạn tự quyết ép tăng ca vá trận mà gạt đề xuất chia ca của Lục Hành'
    },
    {
      id: 1,
      title: '2. Kho dược cứu dịch thiếu hụt',
      dissenter: 'Sư tỷ Tần Lam',
      voteText: 'Biểu quyết: trích đều hai kho có chữ ký giám sát',
      decreeText: 'Tự quyết: điều thẳng kho thảo dược không qua Tần Lam',
      sidelineReason: 'bạn tự quyết mở kho dược gạt bỏ phương án điều phối của Tần Lam'
    },
    {
      id: 2,
      title: '3. Tiếp đón sứ giả Bắc Vực',
      dissenter: 'Khách khanh Ôn Kiều',
      voteText: 'Biểu quyết: lập đoàn tiếp đón theo lệ cũ',
      decreeText: 'Tự quyết: cắt giảm nghi lễ để giữ kín nội tình',
      sidelineReason: 'bạn tự quyết cắt lễ nghi khiến Ôn Kiều mất mặt trước sứ giả'
    }
  ];

  function getSlots296(s) {
    const swaps = s.swaps || {};
    return INITIAL_SLOTS_296.map((slot) => {
      const copy = Object.assign({}, slot);
      if (swaps.y1 && copy.id === 'luc_y1b') {
        copy.member = 'chu';
        copy.task = 'Kiểm kho dược (đã đổi cho Chu Mặc)';
        copy.conflictGroup = null;
      }
      if (swaps.y1 && copy.id === 'chu_y1') {
        copy.member = 'luc';
        copy.task = 'Tuần tra nhẹ (Lục Hành kiêm)';
      }
      if (swaps.y1 && copy.id === 'luc_y1a') {
        copy.task = 'Trực Hộ sơn trận (hết trùng)';
        copy.conflictGroup = null;
      }
      if (swaps.y2 && copy.id === 'tan_y2b') {
        copy.member = 'on';
        copy.task = 'Tiếp sứ Bắc Vực (đã đổi cho Ôn Kiều)';
        copy.conflictGroup = null;
      }
      if (swaps.y2 && copy.id === 'on_y2') {
        copy.member = 'tan';
        copy.task = 'Ngồi trực trà thất (đã đổi)';
      }
      if (swaps.y2 && copy.id === 'tan_y2a') {
        copy.task = 'Luyện đan cứu dịch (hết trùng)';
        copy.conflictGroup = null;
      }
      return copy;
    });
  }

  function analyzeSwap296(s, aId, bId) {
    if (!aId || !bId || aId === bId) return null;
    const pair = [aId, bId].sort().join('+');
    if (pair === 'luc_y1a+luc_y1b' || pair === 'chu_y1+luc_y1b' || pair === 'chu_y1+luc_y1a') {
      const done = Boolean(s.swaps && s.swaps.y1);
      const ready = Boolean(s.condY1);
      return {
        key: 'y1',
        done,
        ready,
        canSwap: true,
        who: 'Đệ tử Chu Mặc có thể nhận “Kiểm kho dược (Năm 1)” thay Trưởng sự Lục Hành.',
        missing: ready ? 'Đã đủ điều kiện đổi phiên.' : 'Điều kiện còn thiếu: Cần cấp 10 linh thạch lộ phí đổi phiên (hoặc ký giấy miễn phí).'
      };
    }
    if (pair === 'tan_y2a+tan_y2b' || pair === 'on_y2+tan_y2a' || pair === 'on_y2+tan_y2b') {
      const done = Boolean(s.swaps && s.swaps.y2);
      const ready = Boolean(s.condY2);
      return {
        key: 'y2',
        done,
        ready,
        canSwap: true,
        who: 'Khách khanh Ôn Kiều có thể nhận “Tiếp sứ Bắc Vực (Năm 2)” thay Sư tỷ Tần Lam.',
        missing: ready ? 'Đã đủ điều kiện đổi phiên.' : 'Điều kiện còn thiếu: Cần ký lệnh tạm trao quyền Khách khanh cho Ôn Kiều.'
      };
    }
    return {
      key: 'invalid',
      canSwap: false,
      who: 'Hai việc vừa chọn không cùng năm trùng lịch hoặc không hợp sở trường để đổi.',
      missing: 'Hãy chọn hai việc trùng của cùng một người hoặc ghép việc trùng với việc có thể đổi trong năm đó.'
    };
  }

  function renderRoster357(s, h) {
    const slots = getSlots296(s);
    const isList = s.rosterMode === 'list';
    const selA = s.slotA || '';
    const selB = s.slotB || '';

    const slotButton = (slot) => {
      const isSelected = slot.id === selA || slot.id === selB;
      const cls = 'sp-slot-btn' + (slot.conflictGroup ? ' is-conflict' : '') + (isSelected ? ' is-selected' : '');
      return btn('pick_slot:' + slot.id, slot.task, cls);
    };

    // Bảng người theo hàng × năm theo cột
    let tableHtml = '<table class="sp-roster-table"><thead><tr><th>Đồng môn</th><th>Năm 1</th><th>Năm 2</th><th>Năm 3</th></tr></thead><tbody>';
    for (let m = 0; m < ROSTER_MEMBERS_296.length; m++) {
      const mem = ROSTER_MEMBERS_296[m];
      tableHtml += '<tr><th>' + esc(mem.name) + '<br><small>' + esc(mem.role) + '</small></th>';
      for (let yr = 1; yr <= 3; yr++) {
        const cellSlots = slots.filter((sl) => sl.member === mem.id && sl.year === yr);
        tableHtml += '<td>' + (cellSlots.length ? cellSlots.map(slotButton).join(' ') : '<em>Trống</em>') + '</td>';
      }
      tableHtml += '</tr>';
    }
    tableHtml += '</tbody></table>';

    // Danh sách theo năm (cho màn hẹp hoặc khi bật chế độ danh sách)
    let listHtml = '<div class="sp-roster-list">';
    for (let yr = 1; yr <= 3; yr++) {
      const yrSlots = slots.filter((sl) => sl.year === yr);
      listHtml += '<div class="sp-card"><strong>Năm ' + yr + '</strong><div class="fate-grid">';
      for (let i = 0; i < yrSlots.length; i++) {
        const sl = yrSlots[i];
        const mem = ROSTER_MEMBERS_296.find((x) => x.id === sl.member);
        const isSelected = sl.id === selA || sl.id === selB;
        const cls = 'sp-slot-btn' + (sl.conflictGroup ? ' is-conflict' : '') + (isSelected ? ' is-selected' : '');
        listHtml += btn('pick_slot:' + sl.id, (mem ? mem.name : sl.member) + ': ' + sl.task, cls);
      }
      listHtml += '</div></div>';
    }
    listHtml += '</div>';

    let swapInfo = '';
    const analysis = analyzeSwap296(s, selA, selB);
    if (analysis) {
      swapInfo += '<div class="sp-note">'
        + '<p><strong>Phân tích hai việc đang chọn:</strong> ' + esc(analysis.who) + '</p>'
        + '<p>' + esc(analysis.missing) + '</p>';
      const actionBtns = [];
      if (analysis.canSwap && !analysis.done) {
        if (!analysis.ready && analysis.key === 'y1') {
          actionBtns.push(btn('cond_y1_coin', 'Cấp lộ phí đổi phiên (-10 linh thạch)', '', h.coin < 10));
          actionBtns.push(btn('cond_y1_free', 'Ký giấy ghi nợ công quỹ (miễn linh thạch)'));
        }
        if (!analysis.ready && analysis.key === 'y2') {
          actionBtns.push(btn('cond_y2', 'Ký lệnh trao quyền Khách khanh cho Ôn Kiều'));
        }
        if (analysis.ready) {
          actionBtns.push(btn('swap_slots:' + analysis.key, 'Đổi phiên trực ngay'));
        }
      }
      swapInfo += grid(actionBtns) + '</div>';
    }

    return '<div class="sp-roster-box' + (isList ? ' is-list' : '') + '">'
      + '<div class="sp-card"><p><strong>Lịch trực đồng môn</strong> · Chọn hai việc trùng lịch để tìm người đổi phiên.</p>'
      + grid([btn('toggle_roster_mode', isList ? 'Chuyển sang bảng Người × Năm' : 'Chuyển sang danh sách theo Năm')])
      + tableHtml + listHtml + swapInfo + '</div></div>';
  }

  function view296(s, h) {
    const stage = s.stage || 'steward';
    const decisions = s.decisions || {};
    const decidedCount = [0, 1, 2].filter((idx) => decisions[idx]).length;
    let body = '<h3>Môn phái không chưởng môn</h3>' + metaHtml(h, ['Việc khẩn đã xử: ' + decidedCount + '/3']);

    if (stage === 'steward') {
      body += '<div class="sp-card"><p>Chưởng môn ' + esc(h.sect) + ' đang khuyết vị. Bạn tạm điều hành <strong>3 việc khẩn</strong> bằng <em>Biểu quyết</em> hoặc <em>Tự quyết</em>, đồng thời sắp lại <strong>Lịch trực đồng môn</strong> đang trùng phiên.</p></div>';
      body += renderRoster357(s, h);

      for (let i = 0; i < MATTERS_296.length; i++) {
        const m = MATTERS_296[i];
        const chosen = decisions[i];
        body += '<div class="sp-card"><p><strong>' + esc(m.title) + '</strong> — Trạng thái: '
          + (chosen === 'vote' ? 'Đã biểu quyết đồng thuận' : chosen === 'decree' ? 'Đã tự quyết (đã gạt ý kiến của ' + esc(m.dissenter) + ')' : 'Chờ xử lý')
          + '</p>';
        if (!chosen) {
          body += grid([
            btn('vote_' + i, m.voteText),
            btn('decree_' + i, m.decreeText)
          ]);
        }
        body += '</div>';
      }

      if (decidedCount === 3) {
        body += grid([btn('meet_successor', 'Đón tân chưởng môn về tiếp quản & đối chất')]);
      }
      body += '<details><summary>Lưu ý trách nhiệm</summary><p>Ai từng bị gạt ý kiến lúc bạn tự quyết sẽ nêu rõ lý do khi ủng hộ hoặc phản đối trước tân chưởng môn. Giải quyết trùng lịch trực bằng Lịch trực đồng môn sẽ giúp họ bớt bất bình.</p></details>';
      return '<div class="sp-wrap">' + body + '</div>';
    }

    // stage === 'audit'
    const swaps = s.swaps || {};
    body += '<div class="sp-card"><p><strong>Tân chưởng môn đã tới tiếp quản</strong> và mở phiên thẩm định ba việc khẩn vừa qua:</p><ul>';
    for (let i = 0; i < MATTERS_296.length; i++) {
      const m = MATTERS_296[i];
      const d = decisions[i];
      if (d === 'decree') {
        const mitigated = (i === 0 && swaps.y1) || (i === 2 && swaps.y2);
        body += '<li><strong>' + esc(m.dissenter) + ':</strong> '
          + (mitigated
            ? '“Tôi từng bị gạt ý kiến khi ' + esc(m.sidelineReason) + ', nhưng vì bạn đã kịp đổi phiên trực bớt quá tải nên tôi tạm đồng ý ủng hộ có điều kiện.”'
            : '“Tôi <strong>phản đối</strong> nhận xét khen thưởng vì ở việc này ' + esc(m.sidelineReason) + '!”')
          + '</li>';
      } else {
        body += '<li><strong>' + esc(m.dissenter) + ':</strong> “Bạn đã đưa ra biểu quyết công bằng nên tôi hoàn toàn ủng hộ phương án vừa rồi.”</li>';
      }
    }
    body += '</ul></div>';

    if (!s.won) {
      body += grid([
        btn('finish_audit_merit', 'Nộp sổ sách nhận trách nhiệm trước tân chưởng môn')
      ]);
    } else {
      body += '<p class="sp-note">' + esc(s.result) + '</p>';
    }
    body += '<details><summary>Tổng kết nhiệm kỳ lâm thời</summary><p>Mỗi sự ủng hộ hay phản đối của đồng môn đều gắn trực tiếp với việc bạn từng tôn trọng hay gạt ý kiến họ trong thời gian khuyết vị.</p></details>';
    return '<div class="sp-wrap">' + body + '</div>';
  }

  function act296(s, h, key) {
    if (!s.swaps) s.swaps = {};
    if (!s.decisions) s.decisions = {};
    const stage = s.stage || 'steward';

    if (key === 'toggle_roster_mode') {
      s.rosterMode = s.rosterMode === 'list' ? 'table' : 'list';
      s.result = s.rosterMode === 'list' ? 'Đã chuyển Lịch trực đồng môn sang dạng danh sách theo năm.' : 'Đã chuyển Lịch trực đồng môn sang dạng bảng Người × Năm.';
      return {};
    }
    if (typeof key === 'string' && key.startsWith('pick_slot:')) {
      const slotId = key.slice(10);
      if (!s.slotA || (s.slotA && s.slotB)) {
        s.slotA = slotId;
        s.slotB = '';
        s.result = 'Đã chọn ô lịch trực thứ nhất; hãy chọn thêm ô thứ hai để kiểm tra đổi phiên.';
      } else if (s.slotA === slotId) {
        s.slotA = '';
        s.result = 'Đã bỏ chọn ô lịch trực.';
      } else {
        s.slotB = slotId;
        const an = analyzeSwap296(s, s.slotA, s.slotB);
        s.result = an ? (an.who + ' ' + an.missing) : 'Đã chọn cặp ô lịch trực.';
      }
      return {};
    }
    if (key === 'cond_y1_coin') {
      if (s.condY1 || s.swaps.y1) return {};
      if (h.coin < 10) {
        s.result = 'Không đủ 10 linh thạch lộ phí đổi phiên.';
        return {};
      }
      s.condY1 = true;
      s.result = 'Đã cấp 10 linh thạch lộ phí; nay có thể bấm Đổi phiên trực ngay.';
      return { coin: -10 };
    }
    if (key === 'cond_y1_free') {
      s.condY1 = true;
      s.result = 'Bạn đã ký giấy ghi nợ công quỹ; nay có thể bấm Đổi phiên trực ngay.';
      return {};
    }
    if (key === 'cond_y2') {
      s.condY2 = true;
      s.result = 'Bạn đã ký lệnh tạm trao quyền Khách khanh cho Ôn Kiều; nay có thể bấm Đổi phiên trực ngay.';
      return {};
    }
    if (key === 'swap_slots:y1' && s.condY1) {
      s.swaps.y1 = true;
      s.slotA = '';
      s.slotB = '';
      s.result = 'Đã đổi phiên Năm 1 thành công: Chu Mặc nhận Kiểm kho dược thay Lục Hành!';
      return {};
    }
    if (key === 'swap_slots:y2' && s.condY2) {
      s.swaps.y2 = true;
      s.slotA = '';
      s.slotB = '';
      s.result = 'Đã đổi phiên Năm 2 thành công: Ôn Kiều nhận Tiếp sứ Bắc Vực thay Tần Lam!';
      return {};
    }

    if (stage === 'steward') {
      for (let i = 0; i < 3; i++) {
        if (key === 'vote_' + i && !s.decisions[i]) {
          s.decisions[i] = 'vote';
          s.result = 'Bạn mở biểu quyết cho việc "' + MATTERS_296[i].title + '", tốn công hòa giải nhưng được đồng thuận.';
          return i === 0 ? { years: 1 } : {};
        }
        if (key === 'decree_' + i && !s.decisions[i]) {
          s.decisions[i] = 'decree';
          s.result = 'Bạn tự quyết nhanh việc "' + MATTERS_296[i].title + '", nhưng đã gạt ý kiến của ' + MATTERS_296[i].dissenter + '.';
          return i === 1 ? { herb: 10 } : { ore: 10 };
        }
      }
      if (key === 'meet_successor' && [0, 1, 2].every((idx) => s.decisions[idx])) {
        s.stage = 'audit';
        s.result = 'Tân chưởng môn đã tới tiếp quản và mời các đồng môn nhận xét từng quyết định cũ.';
        return {};
      }
    }

    if (stage === 'audit' && !s.won && key === 'finish_audit_merit') {
      const decrees = [0, 1, 2].filter((idx) => s.decisions[idx] === 'decree');
      const unmitigated = decrees.filter((idx) => !((idx === 0 && s.swaps.y1) || (idx === 2 && s.swaps.y2))).length;
      s.won = true;
      if (unmitigated === 0) {
        s.result = 'Tân chưởng môn ghi nhận công lao điều hành vẹn toàn trong lúc khuyết vị (+25 linh thạch thưởng).';
        return { coin: 25 };
      }
      s.result = 'Có ' + unmitigated + ' người bị gạt ý kiến lên tiếng phản đối; bạn vẫn hoàn tất bàn giao nhưng bị khấu trừ phần thưởng công vụ.';
      return { coin: 10 };
    }
    return {};
  }

  /* =========================================================
   * 297 · Cùng phá một lời nguyền (+ 359 Theo dấu đại từ)
   * ========================================================= */
  function view297(s, h) {
    const stage = s.stage || 'choose_route';
    let body = '<h3>Cùng phá một lời nguyền</h3>' + metaHtml(h, s.trust ? ['Độ tin cậy sau cùng: ' + s.trust] : []);

    if (stage === 'choose_route') {
      body += '<div class="sp-card">'
        + '<p>Hai Thiên kiêu đối địch — <strong>Thẩm Du</strong> (giữ nửa Dương Văn) và <strong>Bùi Tuyết</strong> (giữ nửa Âm Ấn) — cùng mắc chung một lời nguyền cổ. Chỉ có ' + pronounSpan('envoy') + ' biết họ từng giữ nửa ấn nào trước khi rạn nứt.</p>'
        + witnessNote
        + '<p>Bạn có hai cách đưa hai nửa câu giải hợp lại:</p>'
        + '</div>';
      body += grid([
        btn('inspect_envoy', 'Hỏi thăm tung tích người giữ ấn trung gian'),
        btn('choose_meet', 'Đưa cả hai Thiên kiêu gặp mặt trực tiếp (-15 linh thạch thuê trận địa)', '', h.coin < 15),
        btn('choose_meet_pledge', 'Đưa cả hai gặp mặt trực tiếp (tự đứng ra làm bảo chứng, không tốn tiền)'),
        btn('choose_relay', 'Mang lời nhắn qua lại giữa hai bên (mỗi lượt chỉ truyền ĐÚNG MỘT Ý)')
      ]);
      body += '<details><summary>Khác biệt hai con đường</summary><p>Gặp mặt trực tiếp dễ xung đột ban đầu nhưng xây dựng được lòng tin cao. Mang lời nhắn từng ý một an toàn hơn nhưng sự nghi kỵ vẫn còn lại sau khi giải nguyền.</p></details>';
      return '<div class="sp-wrap">' + body + '</div>';
    }

    if (stage === 'meet') {
      body += '<div class="sp-card"><p><strong>Gặp mặt trực tiếp:</strong> Thẩm Du và Bùi Tuyết mặt đối mặt, kiếm khí căng như dây đàn. Cần giữ nhịp đọc chung hai nửa câu giải cùng lúc.</p></div>';
      if (!s.won) {
        body += grid([
          btn('meet_sync', 'Điều phối hai người đồng thanh đọc trọn Dương Văn & Âm Ấn')
        ]);
      }
      return '<div class="sp-wrap">' + body + '</div>';
    }

    if (stage === 'relay') {
      const step = s.relayStep || 1;
      const log = s.relayLog || [];
      body += '<div class="sp-card">'
        + '<p><strong>Chuyển lời nhắn (Lượt ' + Math.min(step, 3) + '/3):</strong> Mỗi lần chạy qua lại, hai bên chỉ cho phép bạn truyền <strong>duy nhất một ý</strong>.</p>'
        + (log.length ? '<ul>' + log.map((line) => '<li>' + esc(line) + '</li>').join('') + '</ul>' : '')
        + '</div>';
      if (!s.won) {
        if (step === 1) {
          body += grid([
            btn('relay_1_chant', 'Lượt 1 — Truyền 1 ý cho Bùi Tuyết: 3 chữ mở đầu Dương Văn'),
            btn('relay_1_taboo', 'Lượt 1 — Truyền 1 ý cho Bùi Tuyết: điều kiêng kỵ giữ mạch máu')
          ]);
        } else if (step === 2) {
          body += grid([
            btn('relay_2_seal', 'Lượt 2 — Truyền 1 ý về Thẩm Du: nhịp hạ Âm Ấn'),
            btn('relay_2_timing', 'Lượt 2 — Truyền 1 ý về Thẩm Du: canh giờ kích hoạt lúc giao mùa')
          ]);
        } else {
          body += grid([
            btn('relay_3_finish', 'Lượt 3 — Truyền ý chốt cuối cùng để hợp nhất câu giải')
          ]);
        }
      }
      return '<div class="sp-wrap">' + body + '</div>';
    }

    // stage === 'done'
    body += '<div class="sp-card">'
      + '<p><strong>Lời nguyền đã được hóa giải!</strong></p>'
      + '<p>Con đường đã đi: <strong>' + (s.route === 'meet' ? 'Gặp mặt trực tiếp' : 'Truyền lời nhắn từng ý') + '</strong> · '
      + 'Mức tin cậy sau cùng: <strong>' + esc(s.trust) + '</strong>.</p>'
      + '<p>' + esc(s.result) + '</p>'
      + '</div>';
    body += '<details><summary>Đánh giá mức tin cậy</summary><p>Gặp mặt trực tiếp cho mức tin cậy Cao (sẵn sàng liên thủ sau này). Truyền từng ý một vẫn giải được nguyền nhưng mức tin cậy chỉ dừng ở Thận trọng.</p></details>';
    return '<div class="sp-wrap">' + body + '</div>';
  }

  function act297(s, h, key) {
    const stage = s.stage || 'choose_route';
    if (key === 'inspect_envoy') {
      s.revealedAlly = true;
      s.result = 'Bạn tra ra người ấy là Sứ giả Tạ Minh đang giữ ấn trung lập tại trạm dịch.';
      return {};
    }

    if (stage === 'choose_route') {
      if (key === 'choose_meet') {
        if (h.coin < 15) {
          s.result = 'Chưa đủ 15 linh thạch thuê trận địa trung lập.';
          return {};
        }
        s.route = 'meet';
        s.stage = 'meet';
        s.result = 'Bạn chi 15 linh thạch dựng trận địa trung lập đưa Thẩm Du và Bùi Tuyết gặp mặt.';
        return { coin: -15 };
      }
      if (key === 'choose_meet_pledge') {
        s.route = 'meet';
        s.stage = 'meet';
        s.result = 'Bạn tự lấy danh dự bảo chứng để đưa hai Thiên kiêu đối mặt nhau.';
        return {};
      }
      if (key === 'choose_relay') {
        s.route = 'relay';
        s.stage = 'relay';
        s.relayStep = 1;
        s.relayLog = [];
        s.result = 'Bạn chọn làm người đưa tin qua lại, mỗi lượt chỉ truyền đúng một ý.';
        return {};
      }
    }

    if (stage === 'meet' && !s.won && key === 'meet_sync') {
      s.stage = 'done';
      s.won = true;
      s.trust = 'Cao (Đồng minh tin cậy)';
      s.result = 'Hai Thiên kiêu tận mắt thấy đối phương không giấu nghề; lời nguyền tan biến và độ tin cậy đạt mức Cao!';
      return { coin: 25, herb: 10 };
    }

    if (stage === 'relay' && !s.won) {
      if (!s.relayLog) s.relayLog = [];
      if (s.relayStep === 1 && (key === 'relay_1_chant' || key === 'relay_1_taboo')) {
        s.relayLog.push(key === 'relay_1_chant' ? 'Lượt 1: Đã truyền 3 chữ mở đầu Dương Văn.' : 'Lượt 1: Đã truyền điều kiêng kỵ giữ mạch.');
        s.relayStep = 2;
        s.result = 'Đã truyền 1 ý ở lượt 1; Bùi Tuyết chỉ gật đầu lạnh nhạt rồi đưa lại 1 ý.';
        return {};
      }
      if (s.relayStep === 2 && (key === 'relay_2_seal' || key === 'relay_2_timing')) {
        s.relayLog.push(key === 'relay_2_seal' ? 'Lượt 2: Đã truyền nhịp hạ Âm Ấn.' : 'Lượt 2: Đã truyền canh giờ giao mùa.');
        s.relayStep = 3;
        s.result = 'Đã truyền 1 ý ở lượt 2; Thẩm Du nghi ngại nhưng vẫn chịu đọc nốt câu cuối.';
        return {};
      }
      if (s.relayStep === 3 && key === 'relay_3_finish') {
        s.relayLog.push('Lượt 3: Đã truyền ý chốt hợp nhất.');
        s.stage = 'done';
        s.won = true;
        s.trust = 'Thận trọng (Dè chừng)';
        s.result = 'Lời nguyền đã giải qua 3 lượt truyền tin đơn lẻ, nhưng vì không gặp mặt trực tiếp nên hai bên chỉ giữ mức tin cậy Thận trọng.';
        return { ore: 15, years: 1 };
      }
    }
    return {};
  }

  /* =========================================================
   * 298 · Chiếc ghế trống trong tiệc (+ 358 Sơ đồ ân oán)
   * ========================================================= */
  const GUESTS_298 = {
    ta: 'Tạ Hàn',
    lieu: 'Liễu Thanh',
    mo: 'Mộ Dung Sách',
    ky: 'Kỷ Vân',
    ha: 'Hạ Chiêu',
    on: 'Ôn Nhu',
    __empty__: 'Ghế trống'
  };

  const RELATIONS_298 = [
    {
      id: 'ta_lieu',
      a: 'ta',
      b: 'lieu',
      kind: 'reconcile',
      verbTag: 'Cứu & Nợ (hai chiều)',
      dirText: 'Tạ Hàn từng cứu Liễu Thanh khỏi trận pháp (nên Liễu Thanh nợ Tạ Hàn 1 mạng); ngược lại Liễu Thanh từng tặng thuốc giải cho Tạ Hàn (nên Tạ Hàn nợ Liễu Thanh 1 ân tình dược liệu).',
      originTitle: 'Sự kiện gốc: Đêm sập trận ở Hắc Sơn & bình thuốc giải',
      originDetail: 'Ba năm trước tại Hắc Sơn, Tạ Hàn liều mình kéo Liễu Thanh ra khỏi trận pháp sập, nhưng cũng trúng độc. Sau đó Liễu Thanh dùng hết bình thuốc giải quý cứu Tạ Hàn. Hai bên cùng có ân tình nhưng ngại mở lời.',
      reactionLabel: 'Ngồi cạnh mở cơ hội hòa giải (cùng nhắc lại hai ân tình cũ)'
    },
    {
      id: 'ta_ky',
      a: 'ta',
      b: 'ky',
      kind: 'walkout',
      verbTag: 'Tranh chấp',
      dirText: 'Tạ Hàn và Kỷ Vân tranh chấp trực diện về bản đồ cổ thất lạc trong kho Thiết Sơn.',
      originTitle: 'Sự kiện gốc: Vụ mất bản đồ kho cổ Thiết Sơn',
      originDetail: 'Kỷ Vân nghi Tạ Hàn tự ý chép bản đồ; Tạ Hàn trách Kỷ Vân vu khống không chứng cứ.',
      reactionLabel: 'Ngồi cạnh gây xung đột khiến một người bỏ tiệc'
    },
    {
      id: 'mo_ha',
      a: 'mo',
      b: 'ha',
      kind: 'reconcile',
      verbTag: 'Cứu → Nợ',
      dirText: 'Hạ Chiêu từng cứu em trai Mộ Dung Sách (nên Mộ Dung Sách nợ Hạ Chiêu một lời hứa trọng đại).',
      originTitle: 'Sự kiện gốc: Tuyết Sơn cứu đệ',
      originDetail: 'Mùa Đông năm xưa trên Tuyết Sơn, Hạ Chiêu cõng em trai Mộ Dung Sách qua bão tuyết. Mộ Dung Sách còn nợ một lời tạ ơn chính thức.',
      reactionLabel: 'Ngồi cạnh mở cơ hội hòa giải & tri ân'
    },
    {
      id: 'mo_ky',
      a: 'mo',
      b: 'ky',
      kind: 'walkout',
      verbTag: 'Tranh chấp',
      dirText: 'Mộ Dung Sách và Kỷ Vân tranh chấp quyền khai thác mỏ Hàn Thiết.',
      originTitle: 'Sự kiện gốc: Tranh chấp mỏ Hàn Thiết',
      originDetail: 'Hai bên từng rút kiếm trước cửa mỏ Hàn Thiết và thề không ngồi chung một mâm.',
      reactionLabel: 'Ngồi cạnh gây cãi vã khiến một người bỏ tiệc'
    },
    {
      id: 'lieu_ha',
      a: 'lieu',
      b: 'ha',
      kind: 'walkout',
      verbTag: 'Tranh chấp',
      dirText: 'Liễu Thanh và Hạ Chiêu tranh chấp gốc Tử Linh Thảo trăm năm.',
      originTitle: 'Sự kiện gốc: Tranh thảo dược trong cốc Thanh Khê',
      originDetail: 'Liễu Thanh định hái về luyện đan cứu người, Hạ Chiêu lại giật lấy bán đổi lộ phí.',
      reactionLabel: 'Ngồi cạnh khiến Liễu Thanh lạnh mặt bỏ tiệc'
    },
    {
      id: 'ky_on',
      a: 'ky',
      b: 'on',
      kind: 'reconcile',
      verbTag: 'Che chở → Nợ',
      dirText: 'Ôn Nhu từng giấu thư mật giúp Kỷ Vân thoát kiểm tra (nên Kỷ Vân nợ Ôn Nhu ân che chở).',
      originTitle: 'Sự kiện gốc: Đêm trà lâu giấu mật thư',
      originDetail: 'Khi Chấp pháp đường lục soát trà lâu, Ôn Nhu giữ kín mật thư cho Kỷ Vân.',
      reactionLabel: 'Ngồi cạnh giữ hòa khí nhờ ơn che chở'
    },
    {
      id: 'ta_on',
      a: 'ta',
      b: 'on',
      kind: 'calm',
      verbTag: 'Giúp đỡ → Nợ nhỏ',
      dirText: 'Ôn Nhu từng cho Tạ Hàn trú mưa tại trà lâu (Tạ Hàn nợ một chén trà tạ lễ).',
      originTitle: 'Sự kiện gốc: Chén trà đêm mưa',
      originDetail: 'Không có xung đột; chỉ là giao tình nhẹ giữa khách quen và chủ quán trà.',
      reactionLabel: 'Ngồi cạnh giữ lễ hòa nhã'
    }
  ];

  const DEFAULT_SEATS_298 = ['ta', 'ky', 'mo', 'ha', 'lieu', 'on', '__empty__'];

  function findRel298(g1, g2) {
    if (!g1 || !g2 || g1 === '__empty__' || g2 === '__empty__') return null;
    return RELATIONS_298.find((r) => (r.a === g1 && r.b === g2) || (r.a === g2 && r.b === g1)) || null;
  }

  function adjacentPairs298(seats) {
    const pairs = [];
    const seen = {};
    for (let i = 0; i < seats.length; i++) {
      const a = seats[i];
      const b = seats[(i + 1) % seats.length];
      const rel = findRel298(a, b);
      if (rel && !seen[rel.id]) {
        seen[rel.id] = true;
        pairs.push({ a, b, rel });
      }
    }
    return pairs;
  }

  function renderGraph358(s) {
    const center = s.centerPerson || 'ta';
    const textOnly = Boolean(s.textOnlyGraph);
    const directRels = RELATIONS_298.filter((r) => r.a === center || r.b === center);

    let html = '<div class="sp-card">'
      + '<p><strong>Sơ đồ ân oán</strong> · Chọn một người làm tâm để xem các quan hệ trực tiếp.</p>'
      + grid([
        btn('focus:ta', 'Tâm: Tạ Hàn'),
        btn('focus:lieu', 'Tâm: Liễu Thanh'),
        btn('focus:mo', 'Tâm: Mộ Dung Sách'),
        btn('focus:ky', 'Tâm: Kỷ Vân'),
        btn('focus:ha', 'Tâm: Hạ Chiêu'),
        btn('focus:on', 'Tâm: Ôn Nhu'),
        btn('toggle_text_graph', textOnly ? 'Thoát chế độ chỉ chữ' : 'Bật chế độ chỉ chữ')
      ]);

    html += '<p>Đang lấy <strong>' + esc(GUESTS_298[center]) + '</strong> làm tâm (' + directRels.length + ' liên kết trực tiếp):</p>';
    html += '<div class="sp-graph-edges">';
    for (let i = 0; i < directRels.length; i++) {
      const r = directRels[i];
      const otherId = r.a === center ? r.b : r.a;
      html += '<div class="sp-edge-row' + (textOnly ? ' is-text-only' : '') + '">'
        + '<div><strong>' + esc(GUESTS_298[center]) + ' ↔ ' + esc(GUESTS_298[otherId]) + '</strong> '
        + '<span class="sp-badge">' + esc(r.verbTag) + '</span>'
        + '<p>' + esc(r.dirText) + '</p></div>'
        + btn('open_origin:' + r.id, 'Mở sự kiện gốc')
        + '</div>';
    }
    html += '</div>';

    if (s.openOrigin) {
      const orig = directRels.find((r) => r.id === s.openOrigin);
      if (orig) {
        html += '<div class="sp-note"><p><strong>' + esc(orig.originTitle) + '</strong></p><p>' + esc(orig.originDetail) + '</p></div>';
      }
    }
    html += '</div>';
    return html;
  }

  function view298(s, h) {
    const stage = s.stage || 'arrange';
    const seats = Array.isArray(s.seats) && s.seats.length === 7 ? s.seats : DEFAULT_SEATS_298;
    const pairs = adjacentPairs298(seats);
    let body = '<h3>Chiếc ghế trống trong tiệc</h3>' + metaHtml(h, ['Ghế tròn: 6 khách + 1 ghế trống']);

    body += renderGraph358(s);

    body += '<div class="sp-card"><p><strong>Sơ đồ bàn tiệc (xếp vòng tròn — ghế số 7 nối liền ghế số 1):</strong> '
      + (stage === 'arrange' ? 'Chọn hai ghế để đổi chỗ. Có thể đặt ghế trống giữa hai người đang tranh chấp.' : 'Bàn tiệc đã khai màn.')
      + '</p><div class="sp-banquet-ring">';
    for (let i = 0; i < seats.length; i++) {
      const gid = seats[i];
      const isEmpty = gid === '__empty__';
      const isSel = s.pickSeat === i;
      const cls = (isEmpty ? 'sp-seat-empty ' : '') + (isSel ? 'is-selected' : '');
      if (stage === 'arrange') {
        body += btn('pick_seat:' + i, 'Ghế ' + (i + 1) + ': ' + GUESTS_298[gid], cls);
      } else {
        body += '<div class="sp-card' + (isEmpty ? ' sp-seat-empty' : '') + '">Ghế ' + (i + 1) + ': <strong>' + esc(GUESTS_298[gid]) + '</strong></div>';
      }
    }
    body += '</div></div>';

    if (stage === 'arrange') {
      body += grid([
        btn('preset_peace', 'Xếp nhanh kiểu Hòa giải tối đa'),
        btn('start_banquet', 'Khai tiệc & quan sát phản ứng từng cặp')
      ]);
      body += '<details><summary>Mẹo sắp chỗ</summary><p>Hai người bị ngăn bởi “Ghế trống” sẽ không ngồi cạnh nhau. Để hai người từng cứu/nợ nhau ngồi cạnh sẽ mở cơ hội hòa giải; để cặp đang tranh chấp ngồi cạnh sẽ khiến một người bỏ tiệc.</p></details>';
      return '<div class="sp-wrap">' + body + '</div>';
    }

    // stage === 'review' or won
    const explained = s.explained || {};
    body += '<div class="sp-card"><p><strong>Phản ứng thực tế bên bàn tiệc & Giải thích theo sự kiện trước:</strong></p>';
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      const r = p.rel;
      const exp = explained[r.id];
      body += '<div class="sp-card">'
        + '<p><strong>' + esc(GUESTS_298[p.a]) + ' — ' + esc(GUESTS_298[p.b]) + ':</strong> '
        + (r.kind === 'walkout' ? 'Bùng phát tranh cãi, một người đứng dậy bỏ tiệc!' : r.kind === 'reconcile' ? 'Mở cơ hội hòa giải, cùng nâng chén!' : 'Giữ lễ hòa nhã.')
        + '</p>';
      if (!exp && !s.won) {
        const other = RELATIONS_298.find(link => link.id !== r.id && [link.a, link.b].includes(p.a));
        const choices = [
          btn('explain:' + r.id + ':' + r.kind, r.originTitle),
          btn('explain:' + r.id + ':wrong', other.originTitle)
        ];
        body += '<p>Cuộc gặp nào dẫn tới phản ứng này?</p>' + grid(i % 2 ? choices : choices.reverse());
      } else if (exp) {
        body += '<p class="sp-note">Đã giải thích: ' + esc(r.dirText) + '</p>';
      }
      body += '</div>';
    }
    body += '</div>';

    const allExplained = pairs.every((p) => explained[p.rel.id]);
    if (!s.won) {
      body += grid([
        btn('finish_banquet', 'Kết thúc yến tiệc', '', !allExplained)
      ]);
    } else {
      body += '<p class="sp-note">' + esc(s.result) + '</p>';
    }
    body += '<details><summary>Tổng kết ân oán</summary><p>Bằng Sơ đồ ân oán (chọn tâm và mở sự kiện gốc), người chơi giải thích rành mạch phản ứng của từng cặp ngồi cạnh.</p></details>';
    return '<div class="sp-wrap">' + body + '</div>';
  }

  function act298(s, h, key) {
    if (!Array.isArray(s.seats) || s.seats.length !== 7) {
      s.seats = DEFAULT_SEATS_298.slice();
    }
    if (!s.explained) s.explained = {};

    if (typeof key === 'string' && key.startsWith('focus:')) {
      const target = key.slice(6);
      if (GUESTS_298[target] && target !== '__empty__') {
        s.centerPerson = target;
        delete s.openOrigin;
        s.result = 'Sơ đồ ân oán đang đặt ' + GUESTS_298[target] + ' làm tâm, chỉ hiển thị người liên quan trực tiếp.';
      }
      return {};
    }
    if (key === 'toggle_text_graph') {
      s.textOnlyGraph = !s.textOnlyGraph;
      s.result = s.textOnlyGraph ? 'Đã bật chế độ chỉ chữ cho Sơ đồ ân oán.' : 'Đã tắt chế độ chỉ chữ.';
      return {};
    }
    if (typeof key === 'string' && key.startsWith('open_origin:')) {
      const rid = key.slice(12);
      const orig = RELATIONS_298.find((r) => r.id === rid);
      if (orig) {
        s.openOrigin = rid;
        s.result = orig.originTitle + ': ' + orig.originDetail;
      }
      return {};
    }

    const stage = s.stage || 'arrange';
    if (stage === 'arrange') {
      if (typeof key === 'string' && key.startsWith('pick_seat:')) {
        const idx = Number(key.slice(10));
        if (!Number.isInteger(idx) || idx < 0 || idx > 6) return {};
        if (s.pickSeat === undefined || s.pickSeat === null || s.pickSeat === -1) {
          s.pickSeat = idx;
          s.result = 'Đã chọn Ghế ' + (idx + 1) + ' (' + GUESTS_298[s.seats[idx]] + '); chọn ghế khác để đổi chỗ.';
        } else if (s.pickSeat === idx) {
          s.pickSeat = -1;
          s.result = 'Đã bỏ chọn ghế.';
        } else {
          const other = s.pickSeat;
          const tmp = s.seats[other];
          s.seats[other] = s.seats[idx];
          s.seats[idx] = tmp;
          s.pickSeat = -1;
          s.result = 'Đã đổi chỗ giữa Ghế ' + (other + 1) + ' và Ghế ' + (idx + 1) + '.';
        }
        return {};
      }
      if (key === 'preset_peace') {
        s.seats = ['__empty__', 'ky', 'on', 'ta', 'lieu', 'mo', 'ha'];
        s.pickSeat = -1;
        s.result = 'Đã xếp bàn kiểu hòa giải tối đa: dùng Ghế trống ngăn các cặp tranh chấp và ghép Tạ–Liễu, Mộ–Hạ ngồi cạnh.';
        return {};
      }
      if (key === 'start_banquet') {
        s.stage = 'review';
        s.pickSeat = -1;
        const pairs = adjacentPairs298(s.seats);
        const walkouts = pairs.filter((p) => p.rel.kind === 'walkout').length;
        const reconciles = pairs.filter((p) => p.rel.kind === 'reconcile').length;
        s.result = 'Yến tiệc khai màn: có ' + reconciles + ' cặp mở cơ hội hòa giải và ' + walkouts + ' cặp tranh chấp bỏ tiệc.';
        return {};
      }
    }

    if (stage === 'review' && !s.won) {
      if (typeof key === 'string' && key.startsWith('explain:')) {
        const parts = key.split(':');
        const rid = parts[1];
        const guess = parts[2];
        const rel = adjacentPairs298(s.seats).find(pair => pair.rel.id === rid)?.rel;
        if (!rel || s.explained[rid]) return {};
        if (guess !== rel.kind) {
          s.result = 'Chưa đúng. Hãy xem lại cuộc gặp của ' + GUESTS_298[rel.a] + ' và ' + GUESTS_298[rel.b] + ' trên sơ đồ ân oán.';
          return {};
        }
        s.explained[rid] = true;
        s.result = 'Giải thích chuẩn xác (' + rel.originTitle + '): ' + rel.dirText;
        return {};
      }
      if (key === 'finish_banquet') {
        const pairs = adjacentPairs298(s.seats);
        if (!pairs.every((p) => s.explained[p.rel.id])) {
          s.result = 'Hãy giải thích hết phản ứng của các cặp ngồi cạnh trước khi kết thúc tiệc.';
          return {};
        }
        const walkouts = pairs.filter((p) => p.rel.kind === 'walkout').length;
        const reconciles = pairs.filter((p) => p.rel.kind === 'reconcile').length;
        s.won = true;
        if (walkouts === 0) {
          s.result = 'Yến tiệc viên mãn! Không ai bỏ tiệc và ' + reconciles + ' cặp đã hóa giải được ân oán (+30 linh thạch, +12 thảo dược).';
          return { coin: 30, herb: 12 };
        }
        s.result = 'Yến tiệc khép lại với ' + walkouts + ' người bỏ tiệc vì ngồi cạnh đối thủ, nhưng bạn đã hiểu rõ ân oán từng cặp (+10 linh thạch).';
        return { coin: 10 };
      }
    }
    return {};
  }

  /* =========================================================
   * Dispatch Table (289–298)
   * ========================================================= */
  const TALES = {
    289: { view: view289, act: act289 },
    290: { view: view290, act: act290 },
    291: { view: view291, act: act291 },
    292: { view: view292, act: act292 },
    293: { view: view293, act: act293 },
    294: { view: view294, act: act294 },
    295: { view: view295, act: act295 },
    296: { view: view296, act: act296 },
    297: { view: view297, act: act297 },
    298: { view: view298, act: act298 }
  };

  return {
    witness,
    view(id, state, hero) {
      const tale = TALES[Number(id)];
      const h = safeHero(hero);
      const s = readState(state);
      if (!tale) {
        return '<div class="sp-wrap"><h3>Kỳ duyên chưa mở</h3><p>Không tìm thấy sự kiện mã ' + esc(id) + '.</p></div>';
      }
      return tale.view(s, h);
    },
    act(id, state, key, hero) {
      const tale = TALES[Number(id)];
      if (!state || typeof state !== 'object') return {};
      const h = safeHero(hero);
      if (!tale || typeof key !== 'string') {
        state.result = 'Hành động không hợp lệ.';
        return {};
      }
      const res = tale.act(state, h, key);
      if (!state.result) {
        state.result = 'Đã ghi nhận lựa chọn.';
      }
      return res && typeof res === 'object' ? res : {};
    }
  };
})();

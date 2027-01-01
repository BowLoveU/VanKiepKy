const WanderingLore = (function () {
  'use strict';
  const {SEASONS,PROFESSIONS,MASTERS_269,PAIRS_270,SETS_271,REGIONS_272,CAUSE_RX,MAP_273,OWNERS_273,RUMORS_274,BOOKS_275,SITUATIONS_276,ENCOUNTERS_276,SPOTS_277,NPCS_278}=LoreCatalog;

  function esc(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readHero(hero) {
    const h = hero && typeof hero === 'object' ? hero : {};
    const rawSeason = Number(h.season);
    const season = Number.isFinite(rawSeason) ? ((Math.floor(rawSeason) % 4) + 4) % 4 : 0;
    const rawAge = Number(h.age);
    const rawLevel = Number(h.level);
    const rawCoin = Number(h.coin);
    return {
      age: Number.isFinite(rawAge) ? Math.max(0, Math.floor(rawAge)) : 18,
      level: Number.isFinite(rawLevel) ? Math.max(1, Math.floor(rawLevel)) : 1,
      job: Number.isInteger(h.job) ? (['Hải thương','Dược sư','Khí sư','Đấu giả','Du sĩ','Ẩn tu'][h.job] || 'Tán tu') : String(h.job || 'Tán tu'),
      won: Boolean(h.won),
      sect: h.sect ? String(h.sect) : 'Vô môn vô phái',
      name: h.name ? String(h.name) : 'Đạo hữu',
      season: season,
      coin: Number.isFinite(rawCoin) ? Math.floor(rawCoin) : 0
    };
  }

  function btn(key, label, disabled) {
    return (
      '<button type="button" data-tale="' +
      esc(key) +
      '"' +
      (disabled ? ' disabled' : '') +
      '>' +
      esc(label) +
      '</button>'
    );
  }

  function grid(items) {
    return '<div class="fate-grid">' + items.join('') + '</div>';
  }

  function detailsBox(summary, bodyHtml) {
    return '<details><summary>' + esc(summary) + '</summary>' + bodyHtml + '</details>';
  }

  function makeDelta(coin, ore, herb, years) {
    const out = {};
    if (coin) out.coin = coin;
    if (ore) out.ore = ore;
    if (herb) out.herb = herb;
    if (years) out.years = years;
    return Object.keys(out).length ? out : null;
  }

  function matchProfessionIndex(jobText) {
    const lower = String(jobText || '').toLowerCase();
    if (lower.indexOf('rèn') >= 0 || lower.indexOf('khí') >= 0) return 0;
    if (/đan|ẩn tu/.test(lower)) return 2;
    if (/y sư|dược|thuốc/.test(lower)) return 1;
    if (/đò|thủy|hải thương/.test(lower)) return 3;
    if (lower === 'du sĩ') return 4;
    if (lower.indexOf('mộc') >= 0 || lower.indexOf('khắc') >= 0 || lower.indexOf('ấn') >= 0) return 4;
    return 0;
  }

  // =========================================================================
  // 269 · Mười hai bậc thầy ẩn cư
  // =========================================================================

  function view269(state, hero) {
    const passed = Array.isArray(state.passed) ? state.passed : [];
    const activeIdx = typeof state.active === 'number' ? state.active : -1;
    let html = '<h3>Mười hai bậc thầy ẩn cư</h3>';
    html +=
      '<p>Chào ' +
      esc(hero.name) +
      ' (' +
      esc(hero.job) +
      '). Mỗi bậc thầy ở đây chỉ dạy một bài học đi ngược thói quen thường ngày. Đã lĩnh ngộ: <strong>' +
      passed.length +
      '/12</strong>.</p>';

    if (state.won) {
      html += '<p>Ngươi đã ghi nhớ tâm đắc từ các bậc ẩn sĩ và bái biệt sơn cốc.</p>';
      html += detailsBox(
        'Danh sách bài học đã qua (' + passed.length + '/12)',
        '<p>' +
          (passed.length
            ? passed
                .map(function (i) {
                  return esc(MASTERS_269[i].title + ' ' + MASTERS_269[i].name);
                })
                .join(', ')
            : 'Chưa ghi nhận.') +
          '</p>'
      );
      return html;
    }

    if (activeIdx >= 0 && MASTERS_269[activeIdx]) {
      const m = MASTERS_269[activeIdx];
      html += '<p><strong>' + esc(m.title + ' · ' + m.name) + '</strong> — <em>' + esc(m.habit) + '</em>.</p>';
      html += '<p>' + esc(m.prompt) + '</p>';
      // Keep each choice key stable when the player returns to a lesson.
      const first = [1,0,2,2,0,1,0,2,1,2,1,0][activeIdx];
      const choices = m.choices.slice(first).concat(m.choices.slice(0, first));
      html += grid(choices.map(c => btn(c.key, c.label)));
      html += '<p>' + btn('back', 'Chọn bậc thầy khác') + '</p>';
    } else {
      html += '<p>Chọn một bậc thầy để nhận bài thử trái sở trường:</p>';
      html += grid(
        MASTERS_269.map(function (m, idx) {
          const mark = passed.indexOf(idx) >= 0 ? ' ✓' : '';
          return btn('pick:' + idx, (idx + 1) + '. ' + m.title + ' ' + m.name + mark, false);
        })
      );
      if (passed.length > 0) {
        html += '<p>' + btn('finish', 'Thu tâm đắc & kết thúc kỳ duyên (' + passed.length + ' bài)') + '</p>';
      }
    }

    html += detailsBox(
      'Ghi chú kiểm chứng 12 bài học',
      '<p>' +
        MASTERS_269.map(function (m, i) {
          return (i + 1) + '. ' + esc(m.name) + ': ' + esc(m.habit);
        }).join('<br>') +
        '</p>'
    );
    return html;
  }

  function act269(state, key) {
    if (state.won) {
      state.result = 'Ngươi đã hoàn tất cuộc vấn đạo với các bậc thầy ẩn cư.';
      return null;
    }
    if (!Array.isArray(state.passed)) state.passed = [];

    if (key.indexOf('pick:') === 0) {
      const idx = Number(key.slice(5));
      if (!MASTERS_269[idx]) return null;
      state.active = idx;
      state.result =
        'Ngươi bước tới trước ' + MASTERS_269[idx].title + ' ' + MASTERS_269[idx].name + ' để xin thụ giáo.';
      return null;
    }

    if (key === 'back') {
      state.active = -1;
      state.result = 'Ngươi tạm lùi ra sân đá, cân nhắc xem nên bái phỏng vị nào tiếp.';
      return null;
    }

    if (key === 'finish') {
      if (state.passed.length < 1) {
        state.result = 'Cần lĩnh ngộ ít nhất một bài học trước khi rời sơn cốc.';
        return null;
      }
      state.won = true;
      const bonus = state.passed.length >= 3 ? 20 : 8;
      state.result =
        'Ngươi thu lại ' +
        state.passed.length +
        ' bài học trái sở trường, nhận thêm ' +
        bonus +
        ' linh thạch tâm đắc.';
      return makeDelta(bonus, 0, 0, 0);
    }

    if (key.indexOf('c:') === 0 && typeof state.active === 'number' && MASTERS_269[state.active]) {
      const m = MASTERS_269[state.active];
      const choiceIdx = Number(key.slice(2));
      const choice = m.choices[choiceIdx];
      if (!choice) return null;
      state.result = choice.msg;
      const already = state.passed.indexOf(state.active) >= 0;
      if (choice.ok) {
        if (!already) state.passed.push(state.active);
        state.active = -1;
        if (state.passed.length >= MASTERS_269.length) {
          state.won = true;
          state.result += ' Cả mười hai bậc thầy đều gật đầu, kỳ duyên viên mãn!';
        }
        return already ? null : makeDelta(...choice.delta);
      }
      return makeDelta(choice.delta[0], choice.delta[1], choice.delta[2], choice.delta[3]);
    }
    return null;
  }

  // =========================================================================
  // 270 · Hai mươi bốn dị thú theo cặp (12 cặp, mỗi cặp >= 2 địa điểm)
  // =========================================================================

  function view270(state, hero) {
    const pairIdx = typeof state.pair === 'number' ? state.pair : -1;
    const stage = typeof state.stage === 'number' ? state.stage : 0;
    let html = '<h3>Hai mươi bốn dị thú theo cặp</h3>';
    html +=
      '<p>Tiết trời <strong>' +
      esc(SEASONS[hero.season]) +
      '</strong>. Mười hai cặp dị thú cùng tổ tiên nhưng tập tính trái ngược; mỗi cặp đều dẫn qua hai địa điểm buộc ngươi phải đổi bạn đồng hành.</p>';

    if (state.won) {
      const donePair = PAIRS_270[pairIdx >= 0 ? pairIdx : 0];
      html +=
        '<p>Chuyến thám hiểm cùng cặp <strong>' +
        esc(donePair.a.name) +
        ' &amp; ' +
        esc(donePair.b.name) +
        '</strong> đã hoàn tất, ngươi hiểu rõ khi nào nên đổi thú dẫn đường.</p>';
      return html;
    }

    if (pairIdx >= 0 && PAIRS_270[pairIdx]) {
      const p = PAIRS_270[pairIdx];
      const spot = p.spots[Math.min(stage, 1)];
      html +=
        '<p><strong>' +
        esc(p.ancestor) +
        '</strong> · Chặng ' +
        (stage + 1) +
        '/2: <strong>' +
        esc(spot.place) +
        '</strong></p>';
      html += '<p>' + esc(spot.clue) + '</p>';
      html += grid([
        btn('lead:a', 'Dẫn ' + p.a.name + ' (' + p.a.trait + ')'),
        btn('lead:b', 'Dẫn ' + p.b.name + ' (' + p.b.trait + ')'),
        btn('lead:self', 'Tự dò đường không dùng thú')
      ]);
      html += '<p>' + btn('reset_pair', 'Đổi cặp dị thú khác') + '</p>';
      html += detailsBox(
        'Hồ sơ cặp dị thú (' + p.a.name + ' / ' + p.b.name + ')',
        '<p><strong>' +
          esc(p.a.name) +
          ':</strong> ' +
          esc(p.a.trait) +
          '<br><strong>' +
          esc(p.b.name) +
          ':</strong> ' +
          esc(p.b.trait) +
          '</p>'
      );
      return html;
    }

    html += '<p>Chọn 1 trong 12 cặp dị thú (24 con) để xuất hành:</p>';
    html += grid(
      PAIRS_270.map(function (p, idx) {
        return btn('pair:' + idx, (idx + 1) + '. ' + p.a.name + ' ↔ ' + p.b.name);
      })
    );
    html += detailsBox(
      'Bảng 24 dị thú theo 12 cặp tổ tiên',
      '<p>' +
        PAIRS_270.map(function (p, i) {
          return (
            (i + 1) +
            '. <strong>' +
            esc(p.ancestor) +
            ':</strong> ' +
            esc(p.a.name) +
            ' (' +
            esc(p.a.trait) +
            ') / ' +
            esc(p.b.name) +
            ' (' +
            esc(p.b.trait) +
            ')'
          );
        }).join('<br>') +
        '</p>'
    );
    return html;
  }

  function act270(state, key) {
    if (state.won) {
      state.result = 'Chuyến dẫn đường cùng cặp dị thú đã kết thúc.';
      return null;
    }
    if (key.indexOf('pair:') === 0) {
      const idx = Number(key.slice(5));
      if (!PAIRS_270[idx]) return null;
      state.pair = idx;
      state.stage = 0;
      state.switched = false;
      state.lastBeast = '';
      state.result =
        'Ngươi nhận nuôi tạm cặp ' + PAIRS_270[idx].a.name + ' và ' + PAIRS_270[idx].b.name + ', khởi hành tới chặng 1.';
      return null;
    }
    if (key === 'reset_pair') {
      state.pair = -1;
      state.stage = 0;
      state.result = 'Ngươi trả cặp dị thú về chuồng để chọn một cặp khác.';
      return null;
    }
    if (key.indexOf('lead:') === 0 && typeof state.pair === 'number' && PAIRS_270[state.pair]) {
      const p = PAIRS_270[state.pair];
      const stage = typeof state.stage === 'number' ? state.stage : 0;
      const spot = p.spots[stage];
      if (!spot) return null;
      const pick = key.slice(5);
      if (state.lastBeast && state.lastBeast !== pick && (pick === 'a' || pick === 'b')) {
        state.switched = true;
      }
      state.lastBeast = pick;

      if (pick === spot.need) {
        if (stage === 0) {
          state.stage = 1;
          state.result = spot.okMsg + ' Ngươi tiến tới chặng thứ hai.';
          if (state.firstAward) return null;
          state.firstAward = true;
          return makeDelta(6, 0, 0, 0);
        }
        state.won = true;
        state.result =
          spot.okMsg +
          (state.switched ? ' Nhờ biết đổi con dẫn đường đúng lúc, ngươi thu trọn bảo vật!' : ' Hành trình hoàn tất.');
        return makeDelta(p.reward[0], p.reward[1], p.reward[2], p.reward[3]);
      }

      if (pick === 'self') {
        if (stage === 0) {
          state.stage = 1;
          state.result = 'Ngươi tự mình mở lối qua ' + spot.place + ', mất thêm một năm nhưng vẫn tới được chặng sau.';
          return makeDelta(-4, 0, 0, 1);
        }
        state.won = true;
        state.result = 'Ngươi tự lực vượt chặng cuối mà không cậy thú, tốn sức nhưng vẫn hoàn tất chuyến đi.';
        return makeDelta(4, 0, 0, 1);
      }

      state.result = spot.badMsg + ' Hãy đổi sang con còn lại trong cặp để qua ' + spot.place + '.';
      return makeDelta(-5, 0, 0, 0);
    }
    return null;
  }

  // =========================================================================
  // 271 · Tám bộ pháp khí khuyết (mỗi bộ 4 món, bỏ 1 mang 3)
  // =========================================================================

  function view271(state) {
    const setIdx = typeof state.set === 'number' ? state.set : -1;
    const dropped = typeof state.dropped === 'number' ? state.dropped : -1;
    let html = '<h3>Tám bộ pháp khí khuyết</h3>';
    html += '<p>Mỗi bộ cổ bảo gồm bốn món nhưng ngươi chỉ mang nổi ba. Món để lại quyết định lời nguyền được gỡ và chiêu thức mất đi.</p>';

    if (state.won && SETS_271[setIdx] && dropped >= 0) {
      const s = SETS_271[setIdx];
      const d = s.items[dropped];
      html +=
        '<p>Ngươi đã mang ba món còn lại của <strong>' +
        esc(s.name) +
        '</strong>, bỏ lại <strong>' +
        esc(d.name) +
        '</strong> (' +
        esc(d.curse) +
        ', ' +
        esc(d.lose) +
        ').</p>';
      return html;
    }

    if (setIdx >= 0 && SETS_271[setIdx]) {
      const s = SETS_271[setIdx];
      if (dropped < 0) {
        html += '<p><strong>' + esc(s.name) + '</strong> — Chọn 1 món để bỏ lại trên bệ đá:</p>';
        html += grid(
          s.items.map(function (it, idx) {
            return btn('drop:' + idx, 'Bỏ ' + it.name + ' (' + it.curse + ' / ' + it.lose + ')');
          })
        );
        html += '<p>' + btn('back', 'Chọn bộ pháp khí khác') + '</p>';
      } else {
        const d = s.items[dropped];
        const kept = s.items
          .filter(function (_, i) {
            return i !== dropped;
          })
          .map(function (it) {
            return it.name;
          })
          .join(', ');
        html += '<p>Đã giữ: <strong>' + esc(kept) + '</strong>. Đã bỏ: <strong>' + esc(d.name) + '</strong>.</p>';
        html += '<p>' + esc(d.curse) + ', nhưng ' + esc(d.lose) + '. Hợp nhất với lối đánh: <strong>' + esc(d.style) + '</strong>.</p>';
        html += '<p>Chọn lối đánh để thử uy lực bộ ba vừa ghép:</p>';
        html += grid(
          s.styles.map(function (st, idx) {
            return btn('fight:' + idx, 'Vận bộ ba theo lối ' + st);
          })
        );
        html += '<p>' + btn('redrop', 'Chọn lại món bỏ') + '</p>';
      }
      html += detailsBox(
        'Đối chiếu cả 4 cách bỏ của ' + s.name,
        '<p>' +
          s.items
            .map(function (it) {
              return (
                '• Bỏ <strong>' +
                esc(it.name) +
                '</strong>: ' +
                esc(it.curse) +
                '; ' +
                esc(it.lose) +
                ' → Hợp lối <em>' +
                esc(it.style) +
                '</em>'
              );
            })
            .join('<br>') +
          '</p>'
      );
      return html;
    }

    html += '<p>Chọn 1 trong 8 bộ pháp khí khuyết:</p>';
    html += grid(
      SETS_271.map(function (s, idx) {
        return btn('set:' + idx, (idx + 1) + '. ' + s.name);
      })
    );
    return html;
  }

  function act271(state, key) {
    if (state.won) {
      state.result = 'Bộ pháp khí khuyết đã được định hình và mang theo.';
      return null;
    }
    if (key.indexOf('set:') === 0) {
      const idx = Number(key.slice(4));
      if (!SETS_271[idx]) return null;
      state.set = idx;
      state.dropped = -1;
      state.result = 'Ngươi mở hộp ' + SETS_271[idx].name + ', bốn món pháp khí rung nhẹ trên đệm nhung.';
      return null;
    }
    if (key === 'back') {
      state.set = -1;
      state.dropped = -1;
      state.result = 'Ngươi đậy nắp hộp, xem sang bộ pháp khí khác.';
      return null;
    }
    if (key === 'redrop') {
      state.dropped = -1;
      state.result = 'Ngươi đặt cả bốn món lại lên bàn để chọn lại món bỏ.';
      return null;
    }
    if (key.indexOf('drop:') === 0 && typeof state.set === 'number' && SETS_271[state.set]) {
      const idx = Number(key.slice(5));
      const it = SETS_271[state.set].items[idx];
      if (!it) return null;
      state.dropped = idx;
      state.result =
        'Ngươi bỏ lại ' + it.name + ': ' + it.curse + ', đổi lại ' + it.lose.toLowerCase() + '.';
      return null;
    }
    if (
      key.indexOf('fight:') === 0 &&
      typeof state.set === 'number' &&
      SETS_271[state.set] &&
      typeof state.dropped === 'number' &&
      state.dropped >= 0
    ) {
      const s = SETS_271[state.set];
      const d = s.items[state.dropped];
      const styleIdx = Number(key.slice(6));
      const chosenStyle = s.styles[styleIdx];
      if (!chosenStyle) return null;
      state.won = true;
      if (chosenStyle === d.style) {
        state.result =
          'Dùng lối ' +
          chosenStyle +
          ' khớp hoàn toàn với ba món giữ lại! Ngươi phá tan khôi lỗi trấn điện và thu được tinh thiết.';
        return makeDelta(18, 2, 0, 0);
      }
      state.result =
        'Lối ' +
        chosenStyle +
        ' bị khuyết phần kỹ năng vừa bỏ (' +
        d.lose +
        '), ngươi vẫn qua ải nhưng hao hụt ít linh lực.';
      return makeDelta(6, 1, 0, 1);
    }
    return null;
  }

  // =========================================================================
  // 272 · Mười sáu y án địa phương (4 vùng × 4 ca, >= 2 dấu hiệu kiểm chứng)
  // =========================================================================

  function view272(state) {
    const rIdx = typeof state.region === 'number' ? state.region : -1;
    const cIdx = typeof state.caseIdx === 'number' ? state.caseIdx : -1;
    const checked = Array.isArray(state.checked) ? state.checked : [];

    let html = '<h3>Mười sáu y án địa phương</h3>';
    html += '<p>Bốn vùng, mỗi vùng bốn ca bệnh. Nhiều ca cùng triệu chứng nhưng khác gốc bệnh; phải kiểm chứng ít nhất hai dấu hiệu trước khi kê đơn.</p>';

    if (state.won && REGIONS_272[rIdx] && REGIONS_272[rIdx].cases[cIdx]) {
      const ca = REGIONS_272[rIdx].cases[cIdx];
      html +=
        '<p>Đã chữa dứt điểm ca <strong>' +
        esc(ca.patient) +
        '</strong> tại ' +
        esc(REGIONS_272[rIdx].region) +
        ' (Chẩn đoán: ' +
        esc(CAUSE_RX[ca.cause].name) +
        ').</p>';
      return html;
    }

    if (rIdx >= 0 && cIdx >= 0 && REGIONS_272[rIdx] && REGIONS_272[rIdx].cases[cIdx]) {
      const reg = REGIONS_272[rIdx];
      const ca = reg.cases[cIdx];
      html += '<p><strong>' + esc(reg.region + ' · ' + ca.patient) + '</strong></p>';
      html += '<p>Triệu chứng: ' + esc(ca.symptom) + '</p>';
      html += '<p>Bước 1 — Khám dấu hiệu kiểm chứng (đã soi <strong>' + checked.length + '/3</strong>, cần ≥ 2):</p>';
      html += grid([
        btn('clue:0', (checked.indexOf(0) >= 0 ? '✓ ' : '') + 'Bắt mạch & nhìn sắc thân'),
        btn('clue:1', (checked.indexOf(1) >= 0 ? '✓ ' : '') + 'Soi nguồn nước & quanh nhà'),
        btn('clue:2', (checked.indexOf(2) >= 0 ? '✓ ' : '') + 'Kiểm tra tàn đan & vật lạ')
      ]);

      if (checked.length > 0) {
        html += detailsBox(
          'Dấu hiệu đã ghi nhận (' + checked.length + ')',
          '<p>' +
            checked
              .map(function (i) {
                return '• ' + esc(ca.signs[i]);
              })
              .join('<br>') +
            '</p>'
        );
      }

      const ready = checked.length >= 2;
      html += '<p>Bước 2 — Kê đơn' + (ready ? ' (đã đủ 2 dấu hiệu đối chiếu):' : ' (hãy kiểm chứng đủ 2 dấu hiệu trước):') + '</p>';
      html += grid([
        btn('rx:water', CAUSE_RX.water.label, !ready),
        btn('rx:demon', CAUSE_RX.demon.label, !ready),
        btn('rx:pill', CAUSE_RX.pill.label, !ready)
      ]);
      html += '<p>' + btn('back_case', 'Chọn y án khác') + '</p>';
      return html;
    }

    if (rIdx >= 0 && REGIONS_272[rIdx]) {
      const reg = REGIONS_272[rIdx];
      html += '<p>Đang ở <strong>' + esc(reg.region) + '</strong> — Chọn một trong 4 ca bệnh:</p>';
      html += grid(
        reg.cases.map(function (ca, idx) {
          return btn('case:' + idx, (idx + 1) + '. ' + ca.patient);
        })
      );
      html += '<p>' + btn('back_reg', 'Chọn vùng khác') + '</p>';
      return html;
    }

    html += '<p>Chọn 1 trong 4 vùng (tổng 16 y án):</p>';
    html += grid(
      REGIONS_272.map(function (reg, idx) {
        return btn('reg:' + idx, reg.region + ' (4 ca)');
      })
    );
    return html;
  }

  function act272(state, key) {
    if (state.won) {
      state.result = 'Y án đã hoàn tất, bệnh nhân đang hồi phục.';
      return null;
    }
    if (key.indexOf('reg:') === 0) {
      const idx = Number(key.slice(4));
      if (!REGIONS_272[idx]) return null;
      state.region = idx;
      state.caseIdx = -1;
      state.checked = [];
      state.result = 'Ngươi dừng chân tại ' + REGIONS_272[idx].region + ', mở sổ y án địa phương.';
      return null;
    }
    if (key === 'back_reg') {
      state.region = -1;
      state.caseIdx = -1;
      state.checked = [];
      state.result = 'Ngươi quay lại bảng phân vùng bệnh án.';
      return null;
    }
    if (key === 'back_case') {
      state.caseIdx = -1;
      state.checked = [];
      state.result = 'Ngươi gấp hồ sơ lại để xem ca khác trong vùng.';
      return null;
    }
    if (key.indexOf('case:') === 0 && typeof state.region === 'number' && REGIONS_272[state.region]) {
      const cIdx = Number(key.slice(5));
      const ca = REGIONS_272[state.region].cases[cIdx];
      if (!ca) return null;
      state.caseIdx = cIdx;
      state.checked = [];
      state.result = 'Ngươi tiếp nhận ca ' + ca.patient + ': ' + ca.symptom;
      return null;
    }
    if (
      key.indexOf('clue:') === 0 &&
      typeof state.region === 'number' &&
      typeof state.caseIdx === 'number' &&
      REGIONS_272[state.region] &&
      REGIONS_272[state.region].cases[state.caseIdx]
    ) {
      const clueIdx = Number(key.slice(5));
      const ca = REGIONS_272[state.region].cases[state.caseIdx];
      if (clueIdx < 0 || clueIdx > 2) return null;
      if (!Array.isArray(state.checked)) state.checked = [];
      if (state.checked.indexOf(clueIdx) < 0) state.checked.push(clueIdx);
      state.result = 'Dấu hiệu ghi nhận: ' + ca.signs[clueIdx];
      return null;
    }
    if (
      key.indexOf('rx:') === 0 &&
      typeof state.region === 'number' &&
      typeof state.caseIdx === 'number' &&
      REGIONS_272[state.region] &&
      REGIONS_272[state.region].cases[state.caseIdx]
    ) {
      const checked = Array.isArray(state.checked) ? state.checked : [];
      if (checked.length < 2) {
        state.result = 'Chưa đủ hai dấu hiệu kiểm chứng, không thể kê đơn liều lĩnh!';
        return null;
      }
      const rx = key.slice(3);
      if (!CAUSE_RX[rx]) return null;
      const ca = REGIONS_272[state.region].cases[state.caseIdx];
      if (rx === ca.cause) {
        state.won = true;
        state.result =
          'Kê đúng đơn "' +
          CAUSE_RX[rx].name +
          '" cho ' +
          ca.patient +
          '! Bệnh trạng thuyên giảm ngay trong ngày, dân làng tạ lễ linh thảo.';
        return makeDelta(12, 0, 2, 0);
      }
      state.result =
        'Đơn "' + CAUSE_RX[rx].name + '" chưa trúng căn nguyên! Hãy đọc lại các dấu hiệu vừa soi để đổi đơn.';
      return makeDelta(-4, 0, -1, 0);
    }
    return null;
  }

  // =========================================================================
  // 273 · Sáu chủ nhân Bí cảnh (cùng sơ đồ 4 phòng, luật khác tạo hành trình khác)
  // =========================================================================

  function view273(state) {
    const ownerIdx = typeof state.owner === 'number' ? state.owner : -1;
    let html = '<h3>Sáu chủ nhân Bí cảnh</h3>';
    html +=
      '<p>Cùng một sơ đồ bốn phòng (' +
      esc(MAP_273.join(' → ')) +
      '), nhưng quy luật của từng chủ nhân làm thay đổi toàn bộ hành trình.</p>';

    if (state.won && OWNERS_273[ownerIdx]) {
      html +=
        '<p>Dưới luật của <strong>' +
        esc(OWNERS_273[ownerIdx].name) +
        '</strong>, ngươi đã giải đúng quy tắc và mang truyền thừa rời Bí cảnh.</p>';
      return html;
    }

    if (ownerIdx >= 0 && OWNERS_273[ownerIdx]) {
      const ow = OWNERS_273[ownerIdx];
      const room = typeof state.room === 'number' ? state.room : 0;
      const treasureRoom = typeof state.treasureRoom === 'number' ? state.treasureRoom : 3;
      const lights = state.lights !== false;
      const chill = typeof state.chill === 'number' ? state.chill : 0;
      const inverted = Boolean(state.inverted);
      const rituals = typeof state.rituals === 'number' ? state.rituals : 0;

      html += '<p><strong>Chủ nhân: ' + esc(ow.name) + '</strong> — ' + esc(ow.rule) + '</p>';
      html +=
        '<p>Vị trí hiện tại: <strong>' +
        esc(MAP_273[room]) +
        '</strong> (Phòng ' +
        (room + 1) +
        '/4) · Bảo vật cảm ứng ở: <strong>' +
        esc(MAP_273[treasureRoom]) +
        '</strong> · Đèn: <strong>' +
        (lights ? 'Sáng' : 'Tắt') +
        '</strong> · Hàn khí: <strong>' +
        chill +
        '</strong> · Lễ: <strong>' +
        rituals +
        '/3</strong>.</p>';

      html += grid([
        btn('act:sneak', 'Đi nhẹ tiến sang phòng kế'),
        btn('act:break', 'Phá mạnh cửa tiến bước'),
        btn('act:back', 'Lùi một phòng / đi ngược'),
        btn('act:toggle', lights ? 'Dập tắt đèn hành lang & sưởi lửa' : 'Thắp đèn & sưởi ấm'),
        btn('act:loot', state.looted ? 'Đã nhặt đồ phụ dọc đường' : 'Nhặt vật phụ trên kệ đá', state.looted),
        btn('act:ritual', 'Hành lễ / khắc chú tại phòng này'),
        btn('act:open', 'Mở rương bảo vật tại đây')
      ]);
      html += '<p>' + btn('switch_owner', 'Thử lại sơ đồ dưới chủ nhân khác') + '</p>';
      return html;
    }

    html += '<p>Chọn 1 trong 6 chủ nhân để bước vào cùng sơ đồ 4 phòng:</p>';
    html += grid(
      OWNERS_273.map(function (ow, idx) {
        return btn('owner:' + idx, (idx + 1) + '. ' + ow.name);
      })
    );
    html += detailsBox(
      'Sơ đồ chung và 6 quy luật',
      '<p>' +
        OWNERS_273.map(function (ow, i) {
          return (i + 1) + '. <strong>' + esc(ow.name) + ':</strong> ' + esc(ow.rule);
        }).join('<br>') +
        '</p>'
    );
    return html;
  }

  function act273(state, key) {
    if (state.won) {
      state.result = 'Ngươi đã thoát khỏi Bí cảnh với bảo vật trong tay.';
      return null;
    }
    if (key.indexOf('owner:') === 0) {
      const idx = Number(key.slice(6));
      if (!OWNERS_273[idx]) return null;
      state.owner = idx;
      state.room = 0;
      state.treasureRoom = 3;
      state.lights = true;
      state.chill = 0;
      state.greed = false;
      state.inverted = false;
      state.rituals = 0;
      state.result = 'Bí cảnh mở ra dưới quy luật của ' + OWNERS_273[idx].name + '. Ngươi đang ở Tiền Sảnh.';
      return null;
    }
    if (key === 'switch_owner') {
      state.owner = -1;
      state.result = 'Sơ đồ đặt lại từ đầu để ngươi thử dưới một chủ nhân khác.';
      return null;
    }

    const ownerIdx = typeof state.owner === 'number' ? state.owner : -1;
    if (ownerIdx < 0 || !OWNERS_273[ownerIdx]) return null;

    if (typeof state.room !== 'number') state.room = 0;
    if (typeof state.treasureRoom !== 'number') state.treasureRoom = 3;
    if (typeof state.lights !== 'boolean') state.lights = true;
    if (typeof state.chill !== 'number') state.chill = 0;
    if (typeof state.rituals !== 'number') state.rituals = 0;

    if (ownerIdx === 4 && key !== 'act:toggle') {
      state.chill += 1;
    }

    if (key === 'act:sneak') {
      const dir = state.inverted ? -1 : 1;
      const next = Math.max(0, Math.min(3, state.room + dir));
      if (ownerIdx === 5 && next === 3 && state.rituals < 3) {
        state.room = 0;
        state.result = 'Chưa đủ 3 lần hành lễ, Chú Ngữ Đạo Tôn đẩy ngươi quay về Tiền Sảnh!';
        return makeDelta(0, 0, 0, 0);
      }
      state.room = next;
      state.result = 'Ngươi nhẹ bước tới ' + MAP_273[state.room] + '.';
      return null;
    }

    if (key === 'act:break') {
      if (ownerIdx === 0) {
        state.treasureRoom = (state.treasureRoom + 3) % 4;
        state.room = Math.min(3, state.room + 1);
        state.result =
          'Tiếng phá cửa vang dội khiến Tĩnh Mặc Chân Nhân dịch chuyển bảo vật sang ' +
          MAP_273[state.treasureRoom] +
          '!';
        return makeDelta(-3, 0, 0, 0);
      }
      if (ownerIdx === 3) {
        state.inverted = !state.inverted;
        state.room = Math.max(0, state.room - 1);
        state.result = 'Cú phá cửa kích hoạt Đảo Ảnh Ma Quân: chiều lối đi đảo ngược!';
        return null;
      }
      if (ownerIdx === 5 && state.room + 1 === 3 && state.rituals < 3) {
        state.room = 0;
        state.result = 'Chưa làm đủ lễ mà dám phá cửa Bảo Khố, bị truyền tống về Tiền Sảnh!';
        return null;
      }
      state.room = Math.min(3, state.room + 1);
      state.result = 'Ngươi đạp tung cánh cửa tiến vào ' + MAP_273[state.room] + '.';
      return null;
    }

    if (key === 'act:back') {
      if (ownerIdx === 3 && state.inverted) {
        state.room = Math.min(3, state.room + 1);
        state.result = 'Nhờ đi ngược trong không gian đảo ảnh, ngươi tiến được tới ' + MAP_273[state.room] + '!';
        return null;
      }
      state.room = Math.max(0, state.room - 1);
      state.result = 'Ngươi lùi lại ' + MAP_273[state.room] + '.';
      return null;
    }

    if (key === 'act:toggle') {
      state.lights = !state.lights;
      if (ownerIdx === 4) {
        state.chill = 0;
        state.result = 'Ngươi nhóm hỏa phù xua tan hoàn toàn hàn khí (hàn khí về 0).';
        return null;
      }
      state.result = state.lights
        ? 'Đèn trong hành lang sáng rực.'
        : 'Đèn vừa tắt, những vết khắc ẩn sau bóng tối bắt đầu hiện rõ.';
      return null;
    }

    if (key === 'act:loot') {
      if (state.looted) return null;
      state.looted = true;
      state.greed = true;
      if (ownerIdx === 2) {
        state.result = 'Ngươi nhặt 6 linh thạch trên kệ, nhưng Trọng Tín Cổ Tu đã âm thầm khóa chặt Bảo Khố!';
        return makeDelta(6, 0, 0, 0);
      }
      state.result = 'Ngươi thu thêm ít quặng vụn ven tường rồi bước tiếp.';
      return makeDelta(0, 1, 0, 0);
    }

    if (key === 'act:ritual') {
      if (ownerIdx === 3) {
        state.inverted = true;
        state.result = 'Ấn chú vừa khắc khiến chiều không gian trong Bí cảnh đảo ngược (cần đi ngược để tiến)!';
        return null;
      }
      if (state.rituals < 3) state.rituals += 1;
      state.result = 'Ngươi cung kính hành lễ tại ' + MAP_273[state.room] + ' (đã đủ ' + state.rituals + '/3 lễ).';
      return null;
    }

    if (key === 'act:open') {
      if (state.room !== state.treasureRoom) {
        state.result = 'Phòng này trống không, bảo vật đang ở ' + MAP_273[state.treasureRoom] + '!';
        return null;
      }
      if (ownerIdx === 1 && state.lights) {
        state.room = 0;
        state.result = 'Đèn vẫn sáng nên rương trước mặt là ảo ảnh gương! Ngươi bị đẩy về Tiền Sảnh.';
        return null;
      }
      if (ownerIdx === 2 && state.greed) {
        state.won = true;
        state.result =
          'Vì đã tham nhặt đồ phụ dọc đường, đại rương Trọng Tín khóa cứng; ngươi đành tay trắng rời Bí cảnh.';
        return makeDelta(0, 0, 0, 1);
      }
      if (ownerIdx === 4 && state.chill >= 3) {
        state.result = 'Hàn khí quá nặng (' + state.chill + ') làm tay đóng băng, hãy sưởi ấm trước khi mở khóa!';
        return null;
      }
      if (ownerIdx === 5 && state.rituals < 3) {
        state.room = 0;
        state.result = 'Chưa đủ 3 lễ, rương báu bật ngược đẩy ngươi về Tiền Sảnh!';
        return null;
      }
      state.won = true;
      state.result =
        'Phá giải đúng quy luật của ' +
        OWNERS_273[ownerIdx].name +
        ', ngươi mở rương thu trọn bảo vật Bí cảnh!';
      return makeDelta(22, 2, 1, 0);
    }
    return null;
  }

  // =========================================================================
  // 274 · Ba mươi tin chợ (10 bộ ba = 30 lời kể; bỏ 1 lời kể đổi độ chắc chắn)
  // =========================================================================

  function calcMarketCertainty(ep, keptFlags) {
    let score = 15;
    for (let i = 0; i < 3; i += 1) {
      if (!keptFlags[i]) continue;
      const src = ep.sources[i];
      if (src.target === ep.best) score += src.weight;
      else score += Math.floor(src.weight * 0.6);
    }
    return Math.min(98, score);
  }

  function view274(state) {
    const epIdx = typeof state.ep === 'number' ? state.ep : -1;
    const kept = Array.isArray(state.kept) ? state.kept : [true, true, true];
    let html = '<h3>Ba mươi tin chợ</h3>';
    html += '<p>Mười phiên chợ với ba mươi lời kể (Người bán, Người mua, Người chở hàng). Giữ hay bỏ từng lời kể sẽ làm thay đổi độ chắc chắn của dự đoán.</p>';

    if (state.won && RUMORS_274[epIdx]) {
      html += '<p>Chuyến hàng tại <strong>' + esc(RUMORS_274[epIdx].topic) + '</strong> đã khóa sổ.</p>';
      return html;
    }

    if (epIdx >= 0 && RUMORS_274[epIdx]) {
      const ep = RUMORS_274[epIdx];
      const cert = calcMarketCertainty(ep, kept);
      html += '<p><strong>' + esc(ep.topic) + '</strong> — Độ chắc chắn dự đoán hiện tại: <strong>' + cert + '%</strong></p>';
      ep.sources.forEach(function (src, idx) {
        html +=
          '<p>[' +
          (kept[idx] ? 'Đang tin' : 'Đã bỏ') +
          '] <strong>' +
          esc(src.role) +
          ':</strong> “' +
          esc(src.text) +
          '”</p>';
      });
      html += grid(
        ep.sources.map(function (src, idx) {
          return btn('tog:' + idx, (kept[idx] ? 'Bỏ lời ' : 'Lấy lại lời ') + src.role);
        })
      );
      html += '<p>Chốt món mang tới phiên sau (phí nhập hàng 10 linh thạch):</p>';
      html += grid(
        ep.goods.map(function (g, idx) {
          return btn('ship:' + idx, 'Chở ' + g);
        })
      );
      html += '<p>' + btn('back', 'Xem phiên chợ khác') + '</p>';
      return html;
    }

    html += '<p>Chọn 1 trong 10 bộ tin chợ (tổng 30 lời kể):</p>';
    html += grid(
      RUMORS_274.map(function (ep, idx) {
        return btn('ep:' + idx, (idx + 1) + '. ' + ep.topic);
      })
    );
    html += detailsBox(
      'Tổng hợp 30 tin từ 10 phiên chợ',
      '<p>' +
        RUMORS_274.map(function (ep, i) {
          return (
            (i + 1) +
            '. <strong>' +
            esc(ep.topic) +
            ':</strong> ' +
            ep.sources
              .map(function (s) {
                return esc(s.role + ': ' + s.text);
              })
              .join(' | ')
          );
        }).join('<br>') +
        '</p>'
    );
    return html;
  }

  function act274(state, key, hero) {
    if (state.won) {
      state.result = 'Phiên buôn đã chốt lãi lỗ.';
      return null;
    }
    const h = readHero(hero);
    if (key.indexOf('ep:') === 0) {
      const idx = Number(key.slice(3));
      if (!RUMORS_274[idx]) return null;
      state.ep = idx;
      state.kept = [true, true, true];
      const cert = calcMarketCertainty(RUMORS_274[idx], state.kept);
      state.result = 'Ngươi gom đủ 3 lời kể ở ' + RUMORS_274[idx].topic + ' (độ chắc chắn ' + cert + '%).';
      return null;
    }
    if (key === 'back') {
      state.ep = -1;
      state.result = 'Ngươi quay ra xem bảng tin các phiên chợ khác.';
      return null;
    }
    if (key.indexOf('tog:') === 0 && typeof state.ep === 'number' && RUMORS_274[state.ep]) {
      const idx = Number(key.slice(4));
      if (idx < 0 || idx > 2) return null;
      if (!Array.isArray(state.kept)) state.kept = [true, true, true];
      state.kept[idx] = !state.kept[idx];
      const ep = RUMORS_274[state.ep];
      const cert = calcMarketCertainty(ep, state.kept);
      state.result =
        (state.kept[idx] ? 'Đã tính thêm lời ' : 'Đã bỏ lời ') +
        ep.sources[idx].role +
        '. Độ chắc chắn dự đoán đổi thành ' +
        cert +
        '%.';
      return null;
    }
    if (key.indexOf('ship:') === 0 && typeof state.ep === 'number' && RUMORS_274[state.ep]) {
      if (h.coin < 10) {
        state.result = 'Không đủ 10 linh thạch để nhập hàng mang tới phiên sau.';
        return null;
      }
      const gIdx = Number(key.slice(5));
      const ep = RUMORS_274[state.ep];
      if (!ep.goods[gIdx]) return null;
      const kept = Array.isArray(state.kept) ? state.kept : [true, true, true];
      const cert = calcMarketCertainty(ep, kept);
      state.won = true;
      if (gIdx === ep.best) {
        const profit = cert >= 75 ? 28 : 18;
        state.result =
          'Đoán trúng món thiếu "' +
          ep.goods[gIdx] +
          '" với độ chắc chắn ' +
          cert +
          '%! Sau 1 năm mở sạp, ngươi lãi ròng ' +
          (profit - 10) +
          ' linh thạch.';
        return makeDelta(profit - 10, 0, 0, 1);
      }
      state.result =
        'Chở nhầm "' + ep.goods[gIdx] + '" vốn đang dư hàng trên chợ (thiếu thực sự là ' + ep.goods[ep.best] + '), lỗ nhẹ 4 linh thạch.';
      return makeDelta(-4, 0, 0, 1);
    }
    return null;
  }

  // =========================================================================
  // 275 · Chín cuốn sách viết dở + 373 · Kinh văn tự sửa
  // =========================================================================

  function buildSelfChapter(bookIdx, profIdx) {
    const b = BOOKS_275[bookIdx];
    const p = PROFESSIONS[profIdx];
    const endings = [
      'Ngươi dùng kinh nghiệm ' + p.name + ' (' + p.chapterTone + ') viết tiếp vào khoảng giấy trắng của ' + b.title + '.',
      'Lời chữ cũ lùi nhẹ sang mép trái, nhường chỗ cho khẩu quyết “' + p.skillTag + '” mang dấu ấn riêng của kiếp này.'
    ];
    return {
      opening: LoreCatalog.opening(bookIdx,profIdx).text,
      title: b.title + ' · Bản ' + p.name,
      text: '“…' + b.variants[p.id] + '”',
      summary: endings.join(' '),
      reward:
        profIdx === 0
          ? [14, 2, 0, 0]
          : profIdx === 1 || profIdx === 2
          ? [12, 0, 2, 0]
          : [20, 1, 0, 0]
    };
  }

  function chapterEffect(profIdx, chapter) {
    const [coin, ore, herb] = chapter.reward;
    const gains = [coin + ' linh thạch'];
    if (ore) gains.push(ore + ' quặng');
    if (herb) gains.push(herb + ' sen');
    return PROFESSIONS[profIdx].skillTag + ' · ' + gains.join(', ') + ' · Khai trận ' + chapter.opening;
  }

  function view275(state, hero) {
    if (state.stroke) return view373(state, hero);
    const bookIdx = typeof state.book === 'number' ? state.book : -1;
    const defaultProf = matchProfessionIndex(hero.job);
    const profIdx = typeof state.prof === 'number' ? state.prof : defaultProf;

    let html = '<h3>Chín cuốn sách viết dở</h3>';
    if(bookIdx<0)html+='<p>Mỗi cổ thư khuyết một chương. Nhờ tác giả viết nốt hoặc tự chép theo nghề để chọn khẩu quyết khai trận.</p>';

    if (state.won && BOOKS_275[bookIdx]) {
      const book = BOOKS_275[bookIdx];
      html += '<p><strong>' + esc(book.title) + '</strong> · Bản ' + esc(book.author) + '</p>';
      html += '<p><em>' + esc(book.oldPrefix) + '</em> <strong>' + esc(book.authorEnding) + '</strong></p>';
      const move=LoreCatalog.opening(bookIdx);
      return html+'<p>'+esc(move.name)+' · Khai trận '+esc(move.text)+'</p>';
    }

    if (bookIdx >= 0 && BOOKS_275[bookIdx]) {
      const b = BOOKS_275[bookIdx];
      const selfCh = buildSelfChapter(bookIdx, profIdx);
      html += '<p><strong>' + esc(b.title) + '</strong> (Tác giả: ' + esc(b.author) + ')</p>';
      html += '<p><em>' + esc(b.oldPrefix) + '</em> — ' + esc(b.missingHint) + '</p>';
      html += '<p>Chọn nghề để tự chép chương cuối.</p>';
      html += grid(
        PROFESSIONS.map(function (p, idx) {
          return btn('prof:' + idx, (idx === profIdx ? '✓ ' : '') + p.name);
        })
      );
      html += '<p>Khẩu quyết có hiệu lực ở lượt đầu của ngươi mỗi trận. Uống đan ở lượt ấy sẽ bỏ qua khẩu quyết.</p>';
      html += grid([
        btn('write:author', 'Nhờ ' + b.author + ' viết nốt (tốn 8 linh thạch) · Khai trận '+LoreCatalog.opening(bookIdx).text),
        btn('write:self', 'Tự chép · ' + chapterEffect(profIdx, selfCh))
      ]);
      html += '<p>' + btn('back', 'Chọn cuốn sách khác') + '</p>';
      html += detailsBox(
        'Đối chiếu tác dụng nếu hai nghề tự chép cùng cuốn ' + b.title,
        '<p><strong>Theo tác giả:</strong> ' +
          esc(b.authorEffect)+' · Khai trận '+esc(LoreCatalog.opening(bookIdx).text) +
          '<br>' +
          PROFESSIONS.map(function (p, idx) {
            const c = buildSelfChapter(bookIdx, idx);
            return '• <strong>' + esc(p.name) + ':</strong> ' + esc(c.text) + ' → <em>' + esc(chapterEffect(idx, c)) + '</em>';
          }).join('<br>') +
          '<br><em>Bản đang chọn (' +
          esc(selfCh.title) +
          '):</em> ' +
          esc(selfCh.summary) +
          '</p>'
      );
      return html;
    }

    html += '<p>Chọn 1 trong 9 cuốn sách viết dở:</p>';
    html += grid(
      BOOKS_275.map(function (b, idx) {
        return btn('book:' + idx, (idx + 1) + '. ' + b.title);
      })
    );
    return html;
  }

  function act275(state, key, hero) {
    if (state.stroke) return key.startsWith('stroke:') ? act373(state, key, hero) : null;
    if (state.won) {
      state.result = 'Cuốn sách đã hoàn thiện, không thể ghi đè lần hai.';
      return null;
    }
    const h = readHero(hero);
    if (key.indexOf('book:') === 0) {
      const idx = Number(key.slice(5));
      if (!BOOKS_275[idx]) return null;
      state.book = idx;
      if (typeof state.prof !== 'number') state.prof = matchProfessionIndex(h.job);
      state.result = 'Ngươi mở "' + BOOKS_275[idx].title + '" — ' + BOOKS_275[idx].missingHint;
      return null;
    }
    if (key === 'back') {
      state.book = -1;
      state.result = 'Ngươi khép sách lại để xem các bản thảo khuyết khác.';
      return null;
    }
    if (key.indexOf('prof:') === 0) {
      const pIdx = Number(key.slice(5));
      if (!PROFESSIONS[pIdx]) return null;
      state.prof = pIdx;
      state.result = 'Ngươi đặt mình vào tâm thế của ' + PROFESSIONS[pIdx].name + ' để chuẩn bị viết chương cuối.';
      return null;
    }
    if (key === 'write:author' && typeof state.book === 'number' && BOOKS_275[state.book]) {
      if (h.coin < 8) {
        state.result = 'Không đủ 8 linh thạch lễ tạ để nhờ tác giả hoàn thiện.';
        return null;
      }
      const b = BOOKS_275[state.book];
      state.won = true;
      state.result =
        b.author + ' hạ bút điền nốt: ' + b.authorEnding + ' Ngươi nhận thành quả: ' + b.authorEffect + '.';
      const [coins, ore, herb] = b.reward;
      return makeDelta(coins - 8, ore, herb, 0);
    }
    if (key === 'write:self' && typeof state.book === 'number' && BOOKS_275[state.book]) {
      return act373(state,'stroke:start',h);
    }
    return null;
  }

  // =========================================================================
  // 373 · Kinh văn tự sửa (gắn với mục 275, bỏ qua vẫn hoàn chỉnh & không cấp lần hai)
  // =========================================================================
  function view373(state, hero) {
    const bookIdx = typeof state.book === 'number' ? state.book : 0;
    const profIdx = typeof state.prof === 'number' ? state.prof : matchProfessionIndex(hero.job);
    const stroke = typeof state.stroke === 'number' ? state.stroke : 0;
    const b = BOOKS_275[bookIdx] || BOOKS_275[0];
    const p = PROFESSIONS[profIdx] || PROFESSIONS[0];
    const selfCh = buildSelfChapter(bookIdx, profIdx);

    let html = '<section class="inkPage" data-reading-frame><h3>Kinh văn tự sửa</h3>';
    if (state.won || state.bookGranted) {
      html +=
        '<p><strong>' +
        esc(selfCh.title) +
        '</strong> · Đã đóng ấn.</p>';
      html += '<p><em>' + esc(b.oldPrefix) + '</em> <strong>' + esc(selfCh.text) + '</strong></p>';
      html += '<p>Đã nhận · ' + esc(chapterEffect(profIdx, selfCh)) + '</p>';
      html += detailsBox('Xem lại dấu ấn nét bút đã khóa', '<p>' + esc(selfCh.summary) + '</p>');
      return html+'</section>';
    }

    if (stroke === 0) {
      html += '</section>';
      html +=
        '<p>Đặt bút lên khoảng giấy thiếu của <strong>' +
        esc(b.title) +
        '</strong> trong vai <strong>' +
        esc(p.name) +
        '</strong>. Chữ cũ sẽ tự lùi nhẹ để nhường chỗ cho lời của ngươi.</p>';
      html += '<p>Chọn cuốn sách &amp; nghề để bắt đầu hạ bút:</p>';
      html += grid(
        BOOKS_275.map(function (bk, idx) {
          return btn('book:' + idx, (idx === bookIdx ? '✓ ' : '') + bk.title);
        })
      );
      html += grid(
        PROFESSIONS.map(function (pr, idx) {
          return btn('prof:' + idx, (idx === profIdx ? '✓ ' : '') + pr.name);
        })
      );
      html += '<p>' + btn('stroke:start', 'Chấm mực bắt đầu hạ bút') + '</p>';
      return html;
    }

    const words = selfCh.text.split(' ');
    const cut = n => Math.ceil(n * words.length / 3);
    const prior = words.slice(0, cut(stroke-1)).join(' ');
    const written = words.slice(cut(stroke-1),cut(stroke)).join(' ');

    html += '<p>Nét ' + stroke + '/3 · ' + esc(b.title) + '</p>';
    html += '<div class="inkChapter"><em>' + esc(b.oldPrefix) + '</em><strong>' + esc(prior) + (prior?' ':'') + '<span>' + esc(written) + '…</span></strong></div></section>';
    html += grid([
      btn('stroke:next', stroke >= 2 ? 'Hoàn thành nét cuối & đóng sách' : 'Viết tiếp nét kế'),
      btn('stroke:skip', 'Bỏ qua nét bút — Hiện ngay bản hoàn chỉnh')
    ]);
    return html;
  }

  function act373(state, key, hero) {
    if (state.won || state.bookGranted) {
      state.result = 'Kinh văn đã hoàn chỉnh và cấp sách một lần duy nhất, không cấp lần hai.';
      return null;
    }
    const h = readHero(hero);
    if (typeof state.book !== 'number') state.book = 0;
    if (typeof state.prof !== 'number') state.prof = matchProfessionIndex(h.job);
    if (typeof state.stroke !== 'number') state.stroke = 0;

    if (key.indexOf('book:') === 0 && state.stroke === 0) {
      const idx = Number(key.slice(5));
      if (!BOOKS_275[idx]) return null;
      state.book = idx;
      state.result = 'Chọn cuốn "' + BOOKS_275[idx].title + '" để đặt bút tự sửa.';
      return null;
    }
    if (key.indexOf('prof:') === 0 && state.stroke === 0) {
      const pIdx = Number(key.slice(5));
      if (!PROFESSIONS[pIdx]) return null;
      state.prof = pIdx;
      state.result = 'Đổi góc viết sang nghề ' + PROFESSIONS[pIdx].name + '.';
      return null;
    }
    if (key === 'stroke:start' && state.stroke === 0) {
      state.stroke = 1;
      state.result = 'Chữ cũ lùi nhẹ sang mép giấy, nét bút đầu tiên vừa chạm vào khoảng trống.';
      return null;
    }
    if ((key === 'stroke:next' || key === 'stroke:skip') && state.stroke >= 1) {
      if (key === 'stroke:next' && state.stroke < 2) {
        state.stroke += 1;
        state.result = 'Nét bút thứ hai nối tiếp mạch chữ cũ mà không chồng nét.';
        return null;
      }
      state.stroke = 3;
      state.won = true;
      state.bookGranted = true;
      const c = buildSelfChapter(state.book, state.prof);
      state.result = 'Đã chép xong ' + c.title + '.';
      return makeDelta(c.reward[0], c.reward[1], c.reward[2], c.reward[3]);
    }
    return null;
  }

  // =========================================================================
  // 276 · Hai mươi lăm cuộc gặp trái nghề (5 nghề × 5 tình huống)
  // =========================================================================

  // Nội dung xử lý không cần lặp lại tên nghề vẫn nhận ra ngay nghề qua thao tác.

  function view276(state, hero) {
    const jobIdx = typeof state.jobIdx === 'number' ? state.jobIdx : -1;
    const sitIdx = typeof state.sitIdx === 'number' ? state.sitIdx : -1;

    let html = '<h3>Hai mươi lăm cuộc gặp trái nghề</h3>';
    html += '<p>Ghép năm nghề với năm tình huống bất ngờ (25 cuộc gặp). Ngươi có thể nhập vai từng nghề để xử lý theo đúng bản năng nghề nghiệp.</p>';

    if (state.won && ENCOUNTERS_276[jobIdx] && ENCOUNTERS_276[jobIdx][sitIdx]) {
      html +=
        '<p>Cuộc gặp tại <strong>' +
        esc(SITUATIONS_276[sitIdx]) +
        '</strong> trong vai <strong>' +
        esc(PROFESSIONS[jobIdx].name) +
        '</strong> đã xử lý trọn vẹn.</p>';
      return html;
    }

    if (jobIdx < 0) {
      html += '<p>Bước 1 — Chọn nghề để nhập vai (nghề hiện tại của ' + esc(hero.name) + ': ' + esc(hero.job) + '):</p>';
      html += grid(
        PROFESSIONS.map(function (p, idx) {
          return btn('job:' + idx, (idx + 1) + '. Nhập vai ' + p.name);
        })
      );
      return html;
    }

    const p = PROFESSIONS[jobIdx];
    if (sitIdx < 0) {
      html += '<p>Đang nhập vai: <strong>' + esc(p.name) + '</strong> (' + esc(p.style) + ').</p>';
      html += '<p>Bước 2 — Chọn một trong 5 tình huống bất ngờ:</p>';
      html += grid(
        SITUATIONS_276.map(function (s, idx) {
          return btn('sit:' + idx, (idx + 1) + '. ' + s);
        })
      );
      html += '<p>' + btn('back_job', 'Đổi nghề nhập vai khác') + '</p>';
      return html;
    }

    const enc = ENCOUNTERS_276[jobIdx][sitIdx];
    html += '<p><strong>Tình huống: ' + esc(SITUATIONS_276[sitIdx]) + '</strong> (Vai: ' + esc(p.name) + ')</p>';
    html += '<p>' + esc(enc.scene) + '</p>';
    html += grid(
      enc.options.map(function (op, idx) {
        return btn('act:' + idx, op.label);
      })
    );
    html += '<p>' + btn('back_sit', 'Chọn tình huống khác') + ' ' + btn('back_job', 'Đổi nghề khác') + '</p>';
    return html;
  }

  function act276(state, key) {
    if (state.won) {
      state.result = 'Cuộc gặp trái nghề đã khép lại.';
      return null;
    }
    if (key.indexOf('job:') === 0) {
      const idx = Number(key.slice(4));
      if (!PROFESSIONS[idx]) return null;
      state.jobIdx = idx;
      state.sitIdx = -1;
      state.result = 'Ngươi nhập vai ' + PROFESSIONS[idx].name + ': ' + PROFESSIONS[idx].style;
      return null;
    }
    if (key === 'back_job') {
      state.jobIdx = -1;
      state.sitIdx = -1;
      state.result = 'Ngươi quay lại chọn nghề nhập vai.';
      return null;
    }
    if (key === 'back_sit') {
      state.sitIdx = -1;
      state.result = 'Ngươi quay lại chọn một tình huống bất ngờ khác.';
      return null;
    }
    if (key.indexOf('sit:') === 0 && typeof state.jobIdx === 'number' && PROFESSIONS[state.jobIdx]) {
      const idx = Number(key.slice(4));
      if (!SITUATIONS_276[idx]) return null;
      state.sitIdx = idx;
      state.result = 'Bước vào tình huống: ' + SITUATIONS_276[idx] + '.';
      return null;
    }
    if (
      key.indexOf('act:') === 0 &&
      typeof state.jobIdx === 'number' &&
      typeof state.sitIdx === 'number' &&
      ENCOUNTERS_276[state.jobIdx] &&
      ENCOUNTERS_276[state.jobIdx][state.sitIdx]
    ) {
      const opIdx = Number(key.slice(4));
      const op = ENCOUNTERS_276[state.jobIdx][state.sitIdx].options[opIdx];
      if (!op) return null;
      state.won = true;
      state.result = op.msg;
      return makeDelta(op.delta[0], op.delta[1], op.delta[2], op.delta[3]);
    }
    return null;
  }

  // =========================================================================
  // 277 · Bốn mùa của năm thắng cảnh (5 nơi × 4 mùa = 20 cặp + dự báo mùa)
  // =========================================================================

  // The hall already advances its season by one for each billed year.
  function seasonShift(state) {
    const elapsed = state.seasonOffset || 0;
    return elapsed - Math.floor(elapsed / 4);
  }
  function view277(state, hero) {
    const offset = seasonShift(state);
    const curSeason = (hero.season + offset) % 4;
    const spotIdx = typeof state.spot === 'number' ? state.spot : -1;
    const waitLabel = 'Chờ mùa ' + SEASONS[(curSeason + 1) % 4] + ((state.seasonOffset || 0) % 4 === 3 ? ' · 1 năm' : '');

    let html = '<h3>Bốn mùa của năm thắng cảnh</h3>';
    html +=
      '<p>Thời tiết hiện tại: <strong>Mùa ' +
      esc(SEASONS[curSeason]) +
      '</strong>. Năm thắng cảnh biến đổi theo bốn mùa, mở ra hai mươi hành động riêng biệt.</p>';

    if (state.won && SPOTS_277[spotIdx]) {
      html +=
        '<p>Ngươi đã hoàn thành cuộc du ngoạn tại <strong>' +
        esc(SPOTS_277[spotIdx].name) +
        '</strong>' +
        (SEASONS[state.visitedSeason] ? ' trong mùa <strong>' + esc(SEASONS[state.visitedSeason]) + '</strong>' : '') +
        '.</p>';
      return html;
    }

    if (spotIdx >= 0 && SPOTS_277[spotIdx]) {
      const sp = SPOTS_277[spotIdx];
      const sc = sp.seasons[curSeason];
      html += '<p><strong>' + esc(sp.name) + ' · Mùa ' + esc(SEASONS[curSeason]) + '</strong></p>';
      html += '<p>' + esc(sc.desc) + '</p>';
      html += grid([
        btn('do_spot', sc.action),
        btn('wait_season', waitLabel),
        btn('back', 'Chọn thắng cảnh khác')
      ]);
      html += detailsBox(
        'Lịch bốn mùa tại ' + sp.name + ' (biết trước lúc nên quay lại)',
        '<p>' +
          sp.seasons
            .map(function (item, i) {
              return (
                '• <strong>Mùa ' +
                esc(SEASONS[i]) +
                ':</strong> ' +
                esc(item.desc) +
                ' → <em>' +
                esc(item.action) +
                '</em>'
              );
            })
            .join('<br>') +
          '</p>'
      );
      return html;
    }

    html += '<p>Chọn 1 trong 5 thắng cảnh để ghé thăm trong mùa ' + esc(SEASONS[curSeason]) + ':</p>';
    html += grid(
      SPOTS_277.map(function (sp, idx) {
        return btn('spot:' + idx, (idx + 1) + '. ' + sp.name);
      })
    );
    html += '<p>' + btn('wait_season', waitLabel) + '</p>';
    html += detailsBox(
      'Dự báo 20 cặp địa điểm × mùa (Lịch nên quay lại)',
      '<p>' +
        SPOTS_277.map(function (sp) {
          return (
            '<strong>' +
            esc(sp.name) +
            ':</strong> ' +
            sp.seasons
              .map(function (s, i) {
                return esc(SEASONS[i] + ' (' + s.action + ')');
              })
              .join(' | ')
          );
        }).join('<br>') +
        '</p>'
    );
    return html;
  }

  function act277(state, key, hero) {
    if (state.won) {
      state.result = 'Chuyến thưởng ngoạn thắng cảnh theo mùa đã hoàn tất.';
      return null;
    }
    const h = readHero(hero);
    if (typeof state.seasonOffset !== 'number') state.seasonOffset = 0;

    if (key.indexOf('spot:') === 0) {
      const idx = Number(key.slice(5));
      if (!SPOTS_277[idx]) return null;
      state.spot = idx;
      const curSeason = (h.season + seasonShift(state)) % 4;
      state.result = 'Ngươi tới ' + SPOTS_277[idx].name + ' giữa mùa ' + SEASONS[curSeason] + '.';
      return null;
    }
    if (key === 'back') {
      state.spot = -1;
      state.result = 'Ngươi rời khỏi thắng cảnh hiện tại để xem bốn nơi còn lại.';
      return null;
    }
    if (key === 'wait_season') {
      state.seasonOffset += 1;
      const yearPassed = state.seasonOffset % 4 === 0 ? 1 : 0;
      const curSeason = (h.season + seasonShift(state) + yearPassed) % 4;
      state.result =
        'Thời gian trôi sang mùa ' +
        SEASONS[curSeason] +
        '. Cảnh vật tại năm thắng cảnh đã đổi khác.';
      return makeDelta(0, 0, 0, yearPassed);
    }
    if (key === 'do_spot' && typeof state.spot === 'number' && SPOTS_277[state.spot]) {
      const curSeason = (h.season + seasonShift(state)) % 4;
      const sp = SPOTS_277[state.spot];
      const sc = sp.seasons[curSeason];
      state.won = true;
      state.visitedSeason = curSeason;
      state.result =
        'Trong mùa ' + SEASONS[curSeason] + ' tại ' + sp.name + ', ngươi thực hiện "' + sc.action + '" thành công mỹ mãn!';
      return makeDelta(sc.reward[0], sc.reward[1], sc.reward[2], sc.reward[3]);
    }
    return null;
  }

  // =========================================================================
  // 278 · Mười đoạn kết cho người ở lại (chỉ đủ thời gian tiễn 1 người)
  // =========================================================================

  function view278(state) {
    const npcIdx = typeof state.npc === 'number' ? state.npc : -1;
    let html = '<h3>Mười đoạn kết cho người ở lại</h3>';
    html += '<p>Xe ngựa sắp rời vùng đất cũ. Trước khi đi, thời gian chỉ đủ để ngươi ghé tiễn đúng một người từng gắn bó.</p>';

    if (state.won && NPCS_278[npcIdx]) {
      const n = NPCS_278[npcIdx];
      html +=
        '<p>Ngươi đã tiễn biệt <strong>' +
        esc(n.name) +
        '</strong> (' +
        esc(n.role) +
        '). Câu chuyện của họ vẫn tiếp nối sau khi ngươi rời bước.</p>';
      return html;
    }

    if (npcIdx >= 0 && NPCS_278[npcIdx]) {
      const n = NPCS_278[npcIdx];
      html += '<p><strong>' + esc(n.name) + '</strong> (' + esc(n.role) + ')</p>';
      html += '<p>Kỷ niệm chung: <em>' + esc(n.deed) + '</em>.</p>';
      html += '<p>Chọn cách tiễn biệt cuối cùng (sau khi chọn sẽ rời vùng ngay):</p>';
      html += grid([
        btn('bid:gift', 'Tiễn biệt và nhận chút quà kỷ niệm'),
        btn('bid:word', 'Chỉ để lại một lời dặn nhẹ rồi lên đường')
      ]);
      html += '<p>' + btn('back', 'Cân nhắc tiễn người khác') + '</p>';
      return html;
    }

    html += '<p>Chọn 1 trong 10 người ở lại để tới gặp mặt tiễn biệt:</p>';
    html += grid(
      NPCS_278.map(function (n, idx) {
        return btn('npc:' + idx, (idx + 1) + '. ' + n.name + ' (' + n.role + ')');
      })
    );
    html += detailsBox(
      'Ký ức về mười người ở lại',
      '<p>' +
        NPCS_278.map(function (n, i) {
          return (i + 1) + '. <strong>' + esc(n.name) + ':</strong> nhớ ' + esc(n.deed);
        }).join('<br>') +
        '</p>'
    );
    return html;
  }

  function act278(state, key) {
    if (state.won) {
      state.result = 'Ngươi đã rời vùng đất cũ, chỉ kịp tiễn một người trước giờ khởi hành.';
      return null;
    }
    if (key.indexOf('npc:') === 0) {
      const idx = Number(key.slice(4));
      if (!NPCS_278[idx]) return null;
      state.npc = idx;
      state.result =
        'Ngươi rẽ vào gặp ' +
        NPCS_278[idx].name +
        ' (' +
        NPCS_278[idx].role +
        '), nhớ lại ' +
        NPCS_278[idx].deed +
        '.';
      return null;
    }
    if (key === 'back') {
      state.npc = -1;
      state.result = 'Ngươi dừng bước nhìn lại danh sách mười người quen cũ.';
      return null;
    }
    if ((key === 'bid:gift' || key === 'bid:word') && typeof state.npc === 'number' && NPCS_278[state.npc]) {
      const n = NPCS_278[state.npc];
      state.won = true;
      if (key === 'bid:gift') {
        state.result = n.endingGift;
        return makeDelta(12, 1, 1, 1);
      }
      state.result = n.endingWord;
      return makeDelta(16, 0, 0, 1);
    }
    return null;
  }

  // =========================================================================
  // Bảng điều phối các tuyến chơi
  // =========================================================================
  const HANDLERS = {
    269: { view: view269, act: act269 },
    270: { view: view270, act: act270 },
    271: { view: view271, act: act271 },
    272: { view: view272, act: act272 },
    273: { view: view273, act: act273 },
    274: { view: view274, act: act274 },
    275: { view: view275, act: act275 },
    276: { view: view276, act: act276 },
    277: { view: view277, act: act277 },
    278: { view: view278, act: act278 },
    373: { view: view373, act: act373 }
  };

  function view(id, state, hero) {
    const h = readHero(hero);
    const s = state && typeof state === 'object' ? state : {};
    const entry = HANDLERS[Number(id)];
    if (!entry) {
      return '<h3>Kỳ duyên chưa mở</h3><p>Chưa có dữ liệu cho mục ' + esc(id) + '.</p>';
    }
    return entry.view(s, h);
  }

  function act(id, state, key, hero) {
    if (!state || typeof state !== 'object') return null;
    if (state.won || state.bookGranted) return null;
    const h = readHero(hero);
    const entry = HANDLERS[Number(id)];
    if (!entry) {
      state.result = 'Không tìm thấy tuyến kỳ duyên tương ứng.';
      return null;
    }
    return entry.act(state, String(key || ''), h);
  }

  return {
    view: view,
    act: act
  };
})();

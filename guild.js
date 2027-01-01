const Guild = (() => {
  const lands = ['Vân Kinh', 'Trúc Hải', 'Lò Thiên Sơn', 'Đầm Mộng'];
  const titles = ['Tán tu', 'Ngoại môn', 'Nội môn', 'Chấp sự', 'Chưởng môn'];
  const sects = [
    {
      name: 'Thủy Kính Đường',
      origin: 'Một mùa lũ, hai bờ cùng giữ đúng giao ước mà kho lương vẫn chìm. Người lái đò chỉ ra rằng hai bên tính giờ mở cống theo hai chiếc chuông khác nhau. Từ ấy, ông được mời đọc điều khoản đầu tiên.',
      creed: 'Giao ước của Thủy Kính Đường được đọc thành tiếng trước người hai bờ. Người chèo đò cũng có quyền hỏi lại một điều khoản.',
      study: 'Đọc thủy văn', studyText: 'Sư huynh lấy vạch rêu trên cột đá làm mốc rồi bảo ngươi tính lại giờ mở cống. “Sai một khắc, người chèo thuyền phải gánh thay.”',
      duty: 'Hộ tống thuyền lương', dutyText: 'Nước vừa rút dưới vạch rêu, ngươi ra hiệu cho đoàn thuyền lương lần lượt qua cống. Người giữ bến phía bên kia đếm đủ từng bao mới đóng sổ.',
      reward: {coin: 35, xp: 14}, passive: {coin: 2}, evidence: {coin: 76},
      proof: 'Bảo lãnh kho lương', record: 'Sổ luân chuyển lương qua mùa nước',
      leadership: 'Mở cống cho ghe buôn nhỏ',
    },
    {
      name: 'Trúc Tâm Các',
      origin: 'Một đứa trẻ khỏi bệnh nhờ người mẹ lỡ sắc thuốc loãng hơn đơn. Thầy thuốc đi bộ ba ngày về tận xóm xin bà chỉ lại mực nước. Nét than bà vạch trên thành nồi trở thành dòng đầu tiên trong dược phổ.',
      creed: 'Dược phổ của Trúc Tâm Các đi từ làng này sang làng khác. Người dùng thuốc để lại một dòng cho người đến sau.',
      study: 'Tĩnh tâm dưới rừng trúc', studyText: 'Thầy bảo ngươi ngồi yên cho đến khi nghe được tiếng lá trúc chạm đất. Đến lúc ấy, ngươi mới nhận ra mình đã thôi nín thở.',
      duty: 'Đi hái thuốc cho các xóm', dutyText: 'Ở căn nhà cuối xóm, người mẹ còn thức chờ thang thuốc. Ngươi ngồi bên bếp chỉ nàng cách nhận ra lúc nước sắc vừa đủ.',
      reward: {herb: 4, hp: 14, xp: 16}, passive: {hp: 2}, evidence: {herb: 4},
      proof: 'Dâng dược liệu cho y quán', record: 'Dược phổ ghi rõ từng người góp thuốc',
      leadership: 'Chia giống thuốc cho các làng',
    },
    {
      name: 'Lô Vân Kiếm Môn',
      origin: 'Ngày nhận đơn rèn ngự kiếm, thợ cả dành hết thép tốt cho lưỡi kiếm, lấy sắt thừa làm đinh neo. Trận bão ấy cuốn cả người đưa kiếm xuống vực. Trong lò còn một chiếc đinh cong đặt trên giá kiếm.',
      creed: 'Ở Lô Vân, đinh neo giữ người qua đèo được tôi kỹ như lưỡi kiếm. Gặp bão cứ gõ cửa lò, dù ngươi đeo thẻ phái nào.',
      study: 'Luyện thế kiếm bên lò', studyText: 'Thợ cả kê một mẩu than lên sống kiếm của ngươi. “Giữ cổ tay cho yên. Khi nó rơi, tự nghe xem mình đã vội ở đâu.”',
      duty: 'Tu sửa chốt giữ đèo', dutyText: 'Ngươi thay chiếc đinh neo đã cong rồi tự kéo thử cả sợi dây. Lúc xuống đèo, ngươi đem theo giỏ quặng đủ cho mẻ đinh kế tiếp.',
      reward: {ore: 4, xp: 21}, passive: {atk: 1}, evidence: {ore: 4},
      proof: 'Góp quặng sửa lò công', record: 'Bản kiểm đếm các chốt giữ đèo',
      leadership: 'Mở lò mùa đông cho khách đường xa',
    },
    {
      name: 'Mộng Đăng Phái',
      origin: 'Người lập phái thắp đèn chờ con suốt mười năm. Một đêm bà tắt đèn để chịu tang, ngoài đầm liền vang tiếng người gọi lạc. Sáng ra bà mới biết bao nhiêu người đã mượn đường về của con mình.',
      creed: 'Ở Đầm Mộng có bến chỉ hiện khi sương xuống. Người giữ đèn chờ đến khi nghe tiếng mái chèo cuối cùng mới khép cửa.',
      study: 'Giữ đèn qua canh ba', studyText: 'Bóng đèn trên mặt nước vỡ ra theo từng gợn sóng. Qua canh ba, ngươi đã có thể nghe tiếng người gọi ngoài sương mà tay vẫn giữ đèn yên.',
      duty: 'Đưa người lạc qua bãi sình', dutyText: 'Ngươi cắm đèn cách nhau vừa một tiếng gọi. Tới bờ khô, cả đoàn đứng chờ cho đến khi người cuối cùng gọi vọng lên.',
      reward: {xp: 34, coin: 10}, passive: {xp: 2}, evidence: {herb: 2, coin: 34},
      proof: 'Góp dầu và cỏ thơm cho trạm đèn', record: 'Địa đồ các bến đã được thắp đèn',
      leadership: 'Dựng trạm đèn ở các bãi lở',
    },
  ];
  const attributes = {coin: 'linh thạch', herb: 'sen', ore: 'quặng'};
  const diplomacy = ['đối địch', 'ngờ vực', 'trung lập', 'giao hảo', 'kết minh'];
  const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
  const gates = [null, {merit: 70, level: 0}, {merit: 155, level: 1}, {merit: 290, level: 2}];
  const g = () => s.w.guild;
  const rank = () => g().rank;
  const bounded = (value, min, max) => Math.min(max, Math.max(min, value));
  const current = () => sects[g().member];
  const field = (i, land = s.land) => g().influence[i][land];
  const changeField = (i, land, n) => {
    g().influence[i][land] = bounded(field(i, land) + n, 0, 100);
  };
  const relationIndex = (i, j) => pairs.findIndex(([a, b]) => (a === i && b === j) || (a === j && b === i));
  const relation = (i, j) => g().ties[relationIndex(i, j)];
  const changeTie = (i, j, n) => {
    const index = relationIndex(i, j);
    g().ties[index] = bounded(g().ties[index] + n, -2, 2);
  };
  const order = (land) => [0, 1, 2, 3].sort((a, b) => field(b, land) - field(a, land) || a - b);
  const influence = (land) => order(land)[0];

  function init() {
    s.w.guild = {
      member: -1, rank: 0, merit: 0, view: 'hall', target: 0,
      ties: [0, -1, 0, 0, 1, -1],
      influence: [[54, 22, 16, 32], [27, 56, 21, 24], [24, 20, 58, 15], [21, 26, 19, 55]],
      standing: [0, 0, 0, 0], served: 0, pledges: 0, peak: [0, 0, 0, 0], works: 0,
    };
  }

  function credit(n) {
    if (rank() && Number.isSafeInteger(n)) g().merit = bounded(g().merit + n, 0, 500);
  }

  function bonus() {
    const result = {xp: 0, coin: 0, hp: 0, atk: 0};
    if (!rank()) return result;
    for (const [stat, value] of Object.entries(current().passive)) {
      result[stat] = value + Number(rank() >= 3);
    }
    if (rank() >= 2 && influence(s.land) === g().member) result.xp += 2;
    if (rank() === 4) result.coin += 2;
    return result;
  }

  function tick() {
    if (s.age % 5 !== 0) return;
    const land = wRoll(4);
    const [leader, challenger] = order(land);
    const gap = field(leader, land) - field(challenger, land);
    const tie = relation(leader, challenger);
    if (tie >= 1) {
      s.w.region[land] += 2 + tie;
      changeField(challenger, land, 2);
    } else if (tie <= -1 && gap <= 24) {
      s.w.region[land] -= 3 - tie;
      changeField(leader, land, -3);
      changeField(challenger, land, 2);
    } else {
      changeField(challenger, land, gap >= 10 ? 4 : 2);
    }
    if (influence(land) !== leader) {
      log('Thế lực đổi ngôi', sects[influence(land)].name + ' dẫn đầu ở ' + lands[land] + '.');
    }

    const [a, b] = pairs[wRoll(pairs.length)];
    const before = relation(a, b);
    const homeTug = field(a, b) >= 36 || field(b, a) >= 36;
    const shift = homeTug ? (wRoll(4) ? -1 : 1) : (wRoll(3) ? 1 : -1);
    changeTie(a, b, shift);
    const after = relation(a, b);
    if (before === after) return;
    if (after === 2 || before === 2 || after === -2) {
      const news = after === 2 ? 'Kết minh' : before === 2 ? 'Liên minh rạn nứt' : 'Hiềm khích bùng lên';
      log(news, sects[a].name + ' và ' + sects[b].name + ' chuyển sang ' + diplomacy[after + 2] + '.');
    }
  }

  const go = (view) => { g().view = view; };
  const link = (t, sub, view) => ({t, sub, opportunity: view === 'trial' && promotion(), cmd: () => go(view)});
  const back = () => link('Về sảnh tông môn', '', 'hall');
  const payText = (cost) => Object.entries(cost).map(([k, amount]) => amount + ' ' + attributes[k]).join(', ');
  const canPay = (cost) => Object.entries(cost).every(([k, amount]) => s[k] >= amount);
  const take = (cost) => Object.fromEntries(Object.entries(cost).map(([k, amount]) => [k, -amount]));
  const payLock = (cost) => canPay(cost) ? '' : 'Cần ' + payText(cost) + '.';

  function join(i,trial) {
    const state = g();
    if(state.rank||state.view!=='charter'||state.target!==i)return;
    if(!trial||Admission.lock(i))return;
    if(!trial.win){go('hall');wYear('Trượt khảo hạch · '+sects[i].name,trial.text,{hp:-trial.loss});return}
    state.member = i;
    state.rank = 1;
    state.merit = 0;
    state.served = 0;
    state.pledges = 0;
    state.peak[i] = Math.max(1, state.peak[i]);
    state.standing[i] = Math.max(0, state.standing[i]);
    go('hall');
    s.w.renown += 1;
    wYear('Bái nhập ' + current().name, trial.text+' Ngươi đọc lời thề. Ba người làm chứng lần lượt xưng tên trước khi trao thẻ ngoại môn.', {xp: 18});
  }

  function withdraw() {
    const state = g();
    const name = current().name;
    state.standing[state.member] = Math.max(-4, state.standing[state.member] - 2);
    delete state.hall29;
    state.member = -1;
    state.rank = 0;
    state.merit = 0;
    state.served = 0;
    state.pledges = 0;
    go('hall');
    wYear('Trả thẻ tông môn', 'Ngươi đặt lại ấn tín của ' + name + ' trên bàn nghị sự. Khi tiếng gọi người vào họp vang lên, ngươi đã đi hết bậc đá cuối.', {xp: 12});
  }

  function serve() {
    const state = g();
    state.served++;
    state.standing[state.member] = bounded(state.standing[state.member] + 1, -4, 12);
    credit(13);
    changeField(state.member, s.land, state.member === s.land ? 3 : 5);
    s.w.region[s.land] += 2;
    s.w.renown += 1;
    wYear(current().duty, current().dutyText + ' Chuyện ấy được kể lại trong phiên chợ ở ' + lands[s.land] + '.', current().reward);
  }

  function study() {
    credit(7);
    wYear(current().study, current().studyText, {xp: 30, hp: 5});
  }

  function securePledge() {
    const state = g();
    state.pledges++;
    state.standing[state.member] = bounded(state.standing[state.member] + 2, -4, 12);
    changeField(state.member, s.land, 5);
    s.w.region[s.land] += 3;
    credit(17);
    wYear('Ghi tên người bảo trợ', 'Người bảo trợ đọc rõ tên mình trước hội đồng vùng ' + lands[s.land] + '. Một thư lại chấm son rồi đóng dấu vào ' + current().record.toLowerCase() + '.', {coin:-51, xp: 10});
  }

  function promote(fought) {
    const state = g();
    const stage = state.rank;
    credit(-gates[stage].merit);
    state.rank++;
    state.peak[state.member] = Math.max(state.rank, state.peak[state.member]);
    state.standing[state.member] = bounded(state.standing[state.member] + 2, -4, 12);
    state.served = 0;
    state.pledges = 0;
    changeField(state.member, s.land, state.rank === 4 ? 12 : 6);
    s.w.renown += 2 * state.rank;
    go('hall');
    const acceptance = state.rank === 4
      ? 'Hội đồng tuyên thệ trước dân trong vùng. Khi nhận ấn chưởng môn của ' + current().name + ', ngươi đọc lời thề chậm như buổi đầu nhận thẻ.'
      : 'Thư lại mở sổ ' + titles[state.rank].toLowerCase() + ' của ' + current().name + ' và hỏi ngươi cách viết tên mình.';
    const tale = fought ? 'Người giữ ấn thu kiếm, tự tay ký nhận kết quả trận đấu. ' : 'Các trưởng lão đọc từng việc ngươi đã làm rồi chuyền tay con dấu. ';
    const cost = fought || stage === 3 ? {} : take(current().evidence);
    wYear('Thăng lên ' + titles[state.rank], tale + acceptance, {xp: 28 + state.rank * 4, ...cost});
  }

  function votes() {
    const state = g();
    return state.standing[state.member] + state.pledges * 2 + Number(influence(s.land) === state.member) * 3;
  }

  function campaign(i, open) {
    const state = g();
    const prior = relation(state.member, i);
    if (open) {
      changeTie(state.member, i, 1);
      changeField(state.member, s.land, 4);
      changeField(i, s.land, 3);
      s.w.region[s.land] += 4;
      credit(10);
      wYear('Hòa đàm với ' + sects[i].name, 'Hai bên trải bản đồ chợ và bến trên cùng một bàn, ký tên bên cạnh những nơi sẽ cùng bảo vệ. Quan hệ hiện là ' + diplomacy[relation(state.member, i) + 2] + '.', {xp: 16, coin:-34});
      return;
    }
    changeTie(state.member, i, prior >= 1 ? -3 : -1);
    changeField(state.member, s.land, 10);
    changeField(i, s.land, -7);
    s.w.region[s.land] -= prior >= 1 ? 6 : 3;
    state.standing[state.member] = bounded(state.standing[state.member] + (prior >= 1 ? -2 : 1), -4, 12);
    credit(15);
    wYear('Tranh quyền với ' + sects[i].name, (prior >= 1 ? 'Ngươi xé bản giao ước ngay trước mặt những người từng làm chứng rồi cho lấy lại các trạm thu phí. ' : 'Đệ tử đến đổi người giữ trạm trước khi phiên chợ mở. ') + 'Đến chiều, mấy người buôn đã buộc lại hàng để tìm bến khác.', {xp: 16, coin: 20});
  }

  function steward() {
    const state = g();
    state.works++;
    state.standing[state.member] = bounded(state.standing[state.member] + 2, -4, 12);
    changeField(state.member, s.land, 9);
    s.w.region[s.land] += 8;
    s.w.renown += 3;
    credit(20);
    wYear(current().leadership, 'Đến phiên chợ đầu tiên, ngươi giao chìa khóa cho những người góp công ở ' + lands[s.land] + '. Họ tự chia phiên trông nom cho đến hết năm.', {coin:-76, xp: 22, good: 1});
  }

  function hall() {
    if (!rank()) {
      return {
        title: 'Tông môn',
        body: 'Bốn tông môn tuyển người ở đây. Mỗi phái giữ một nghề, một địa bàn gốc và một đường tu.',
        options: [
          ...sects.map((sect, i) => ({
            t: sect.name, sub: Admission.faction(i)+'\n'+lands[i]+' · '+benefit(i)+'\n'+Dao.names[Admission.book(i)]+' +19 · '+Admission.score(i)+'\n'+Admission.readiness(i),
            cmd: () => { g().target = i; go('charter'); },
          })),
          link('Xem thế lực trong vùng', lands[s.land], 'council'),
        ],
      };
    }
    const state = g();
    return {
      title: current().name + ' • ' + titles[rank()],
      body: current().creed + '\nCông trạng ' + state.merit + ' • Uy tín nội môn ' + state.standing[state.member] + ' • ' + lands[s.land],
      options: [
        {t: current().study, sub: '+15 tu vi, +5 sinh lực, +7 công trạng • 1 năm', cmd: study},
        {t: current().duty, sub: '+13 công trạng, thêm ảnh hưởng và thịnh vượng địa phương • 1 năm', cmd: serve},
        rank() < 4 ? link('Xét thăng môn vị', 'Điều kiện và cách hoàn thành khảo hạch', 'trial')
          : {t: current().leadership, sub: '−76 linh thạch, +8 thịnh vượng, +3 danh vọng • 1 năm', lock: payLock({coin: 76}), cmd: steward},
        link('Nghị sự địa phương', 'Ảnh hưởng, hòa đàm và tranh quyền', 'council'),
        link('Xin rời tông môn', 'Xem điều kiện trả ấn', 'leave'),
      ],
    };
  }

  function benefit(i) {
    const [stat, amount] = Object.entries(sects[i].passive)[0];
    const display = {xp: 'tu vi mỗi năm', coin: 'linh thạch mỗi năm', hp: 'sinh lực mỗi năm', atk: 'công kích khi giao đấu'};
    return '+' + (stat==='xp'?xpGain(amount):stat==='coin'?income(amount):amount) + ' ' + display[stat];
  }

  function charter() {
    const i = g().target;
    const sect = sects[i];
    return {
      title: sect.name + ' • ' + lands[i],
      body: sect.origin + '\n' + sect.creed + '\nNgoại môn · ' + benefit(i) + '.\nCông việc thường niên · ' + sect.duty + '.\n'+Admission.info(i),
      options: [{t: 'Khảo hạch nhập môn', sub: 'Đỗ để nhận thẻ ngoại môn • 1 năm', lock:Admission.lock(i), cmd: trial => join(i,trial)}, back()],
    };
  }

  function trial() {
    if (rank() === 0 || rank() === 4) return hall();
    const state = g();
    const stage = rank();
    const need = gates[stage];
    const gate = s.level < need.level ? 'Cần cảnh giới bậc ' + need.level + '.'
      : state.merit < need.merit ? 'Cần ' + need.merit + ' công trạng.' : '';
    const serviceLock = state.served < stage*2 ? 'Cần hoàn thành ' + stage*2 + ' lần nhiệm vụ kể từ lúc nhận chức.' : '';
    const title = 'Khảo hạch ' + titles[stage + 1].toLowerCase();
    const body = 'Công trạng ' + state.merit + '/' + need.merit + ' • Nhiệm vụ kỳ này ' + state.served + '/' + (stage*2)
      + (need.level ? ' • Cảnh giới yêu cầu bậc ' + need.level : '');
    if (stage === 3) {
      return {
        title, body: body + '\nCần 15 phiếu của hội đồng. Số phiếu tùy vào uy tín, người bảo trợ và thế lực trong vùng. Hiện có ' + votes() + ' phiếu.',
        options: [
          {t: 'Trình công trạng trước hội đồng', sub: 'Tiêu công trạng theo yêu cầu, nhận ấn chưởng môn • 1 năm',
            lock: gate || serviceLock || (votes() < 15 ? 'Cần 15 phiếu tín nhiệm.' : ''), opportunity: true, cmd: () => promote(false)},
          {t: 'Gặp người bảo trợ', sub: '−51 linh thạch, +17 công trạng, tăng phiếu tín nhiệm • 1 năm',
            lock: payLock({coin: 51}), cmd: securePledge},
          back(),
        ],
      };
    }

    const options = [
      {t: current().proof, sub: 'Nộp ' + payText(current().evidence) + ', tiêu công trạng theo yêu cầu • 1 năm',
        lock: gate || serviceLock || payLock(current().evidence), opportunity: true, cmd: () => promote(false)},
    ];
    if (typeof wDuel === 'function') {
      const enemy = stage === 1 ? [80, 10] : [148, 15];
      const foe = wOpponent(...enemy);
      options.push({
        t: 'Tỷ thí với người giữ ấn',
        sub: foe.hp + ' sinh lực, ' + foe.power + ' công kích. Thất trận mất mạng.',
        lock: gate, opportunity: true, cmd: () => wDuel('Người giữ ấn • ' + current().name, enemy[0], enemy[1], 'guild:trial' + stage),
      });
    }
    return {title, body: body + '\nNộp vật chứng hoặc thắng người giữ ấn để lên chức.', options: [...options, back()]};
  }

  function council() {
    const state = g();
    const ordered = order(s.land);
    const pageTitle = 'Nghị sự • ' + lands[s.land];
    const body = 'Thịnh vượng ' + s.w.region[s.land] + '/100. Dẫn đầu là ' + sects[ordered[0]].name + '.\n'
      + ordered.map(i => sects[i].name + ' ' + field(i) + ' ảnh hưởng'
        + (rank() && i !== state.member ? ' • ' + diplomacy[relation(state.member, i) + 2] : '')).join('\n');
    const options = ordered.filter(i => i !== state.member).map(i => ({
      t: 'Xem quan hệ với ' + sects[i].name, sub: lands[i] + ' • ' + sects[i].creed,
      cmd: () => { state.target = i; go('envoy'); },
    }));
    return {title: pageTitle, body, options: [...options, back()]};
  }

  function envoy() {
    const state = g();
    const i = state.target;
    if (i === state.member) return council();
    const pageTitle = 'Sứ quán • ' + sects[i].name;
    const standing = sects.map((sect, j) => i === j ? '' : sect.name + ' • ' + diplomacy[relation(i, j) + 2]).filter(Boolean);
    const options = [link('Về nghị sự địa phương', '', 'council')];
    if (rank()) {
      const tie = relation(state.member, i);
      const authority = rank() < 2 ? 'Nội môn trở lên mới có quyền điều đình.' : '';
      options.unshift(
        {t: 'Mở hòa đàm', sub: '−34 linh thạch, tăng thịnh vượng và ảnh hưởng của hai phái • 1 năm',
          lock: authority || (tie === 2 ? 'Hai bên đã kết minh.' : payLock({coin: 34})), cmd: () => campaign(i, true)},
        {t: tie >= 1 ? 'Xé giao ước, tiếp quản các trạm thu phí' : 'Tranh quyền thu phí',
          sub: '+16 linh thạch, tăng ảnh hưởng tông môn, giảm thịnh vượng và quan hệ • 1 năm',
          lock: authority || (field(i) < 7 ? 'Đối phương còn quá ít ảnh hưởng tại đây.' : ''), cmd: () => campaign(i, false)},
      );
    }
    return {title: pageTitle, body: sects[i].creed + '\n' + standing.join('\n'), options};
  }

  function page() {
    switch (g().view) {
      case 'charter': return rank() ? hall() : charter();
      case 'trial': return trial();
      case 'council': return council();
      case 'envoy': return envoy();
      case 'leave': return rank() ? {
        title: 'Trả thẻ ' + current().name,
        body: 'Hoàn ấn sẽ chấm dứt chức vị và xóa công trạng hiện tại. Sử sách giữ lại môn vị cao nhất bạn từng đạt.',
        options: [{t: 'Hoàn ấn và rời đi', sub: 'Trở thành tán tu • 1 năm', cmd: withdraw}, back()],
      } : hall();
      default: return hall();
    }
  }

  function win(tag) {
    if (rank() > 0 && rank() < 3 && tag === 'guild:trial' + rank()) promote(true);
  }

  function summary() {
    const lead = sects[influence(s.land)].name;
    return (rank() ? titles[rank()] + ' ' + current().name : SonMon.status()||'Tán tu') + ' • ' + lead + ' dẫn đầu tại đây';
  }

  function chronicle() {
    const state = g();
    const milestones = state.peak.flatMap((peak, i) => peak ? [sects[i].name + ' • Từng đạt ' + titles[peak].toLowerCase() + '.'] : []);
    if (state.works) milestones.push('Đã mở ' + state.works + ' công trình dưới ấn chưởng môn.');
    return milestones;
  }

  function valid(w) {
    const state = w?.guild;
    if (!state || typeof state !== 'object') return false;
    const int = (n, lo, hi) => Number.isSafeInteger(n) && n >= lo && n <= hi;
    const list = (xs, len, test) => Array.isArray(xs) && xs.length === len && Array.from(xs).every(test);
    if (!int(state.member, -1, 3) || !int(state.rank, 0, 4)
      || (state.member === -1) !== (state.rank === 0)
      || !int(state.merit, 0, 500) || !int(state.target, 0, 3)
      || !['hall', 'charter', 'trial', 'council', 'envoy', 'leave'].includes(state.view)
      || !list(state.ties, 6, n => int(n, -2, 2))
      || !list(state.influence, 4, xs => list(xs, 4, n => int(n, 0, 100)))
      || !list(state.standing, 4, n => int(n, -4, 12))
      || !list(state.peak, 4, n => int(n, 0, 4))) return false;
    return (state.member < 0 || state.peak[state.member] >= state.rank)
      && [state.served, state.pledges, state.works].every(n => int(n, 0, Number.MAX_SAFE_INTEGER));
  }

  function promotion(){
    const stage=rank();
    if(stage<1||stage>3)return false;
    const choices=trial().options;
    return !choices[0].lock||(stage<3&&typeof wDuel==='function'&&!choices[1].lock)
  }
  return {schoolNames:()=>sects.map(x=>x.name),duty:()=>({title:current().duty,reward:current().reward,rate:13,run:serve}),promotion,leading:land=>{const id=influence(land);return {id,name:sects[id].name,home:id===land,ours:g().member===id}},init, tick, page, summary, valid, chronicle, credit, rank, bonus, win};
})();

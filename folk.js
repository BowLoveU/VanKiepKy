const Folk = (() => {
  'use strict';

  const regions = ['Vân Kinh', 'Trúc Hải', 'Lò Thiên Sơn', 'Đầm Mộng'];
  const cast = [
    {
      name: 'Mộc Miên', age: 23, home: 0, road: 3, work: 'thầy thuốc ven kênh',
      intro: 'Miên lấy tiền khám của người giàu để nuôi nhà thuốc miễn phí. Trong ngăn bàn có một chồng đơn chưa giao cho những người đã dọn đi.',
      visit: ['Sắc thuốc ở bến chợ', 'Hai người dồn sức cứu một chuyến thuyền về giữa mùa sốt. Miên giữ lại chiếc ấm sứ sứt vòi của người lái thuyền.', { hp: 32, herb: 3, xp: 15 }],
      issue: 'Phường thuốc muốn cấp tiền mở bệnh xá với điều kiện Miên giao sổ bệnh nhân. Nhiều người trong sổ đang trốn chủ nợ.',
      choices: [
        ['Góp 38 linh thạch giữ riêng sổ bệnh', 'Miên lập quỹ bằng tiền góp tự nguyện. Tên người bệnh được khóa lại, còn sổ thu chi treo ngay cửa.', { coin:-38, good: 2, xp: 35 }, 4],
        ['Dạy các nhà tự lập tủ thuốc', 'Miên sao chép những phương thuốc an toàn và tự đi dạy. Những nhà chưa có người biết chữ được phát thẻ hình.', { herb: 3, hp: 25, xp: 35 }, 2]
      ],
      initiative: 'chuyển một gian kho thành chỗ nghỉ cho người đi chữa bệnh',
      gift: { hp: 2 }
    },
    {
      name: 'Đỗ Khả', age: 26, home: 0, road: 2, work: 'người vẽ bản đồ đường bộ',
      intro: 'Khả chừa một khoảng trắng trên mọi bản đồ. Anh nói đó là chỗ cho con đường mà người xem sẽ tự tìm ra.',
      visit: ['Đo đạc con đường mùa lũ', 'Khả dùng lau sậy đánh dấu mực nước. Cuối ngày, hai người vẽ lại đường qua đồi cho những đoàn gánh hàng.', { coin: 24, xp: 22 }],
      issue: 'Một chủ bến giữ độc quyền vận tải muốn mua tấm bản đồ có đường tránh trạm thu phí. Khả còn nợ tiền in cả một mùa.',
      choices: [
        ['Góp 32 linh thạch khắc ván in chung', 'Khả giao ván cho ba làng để họ tự in. Mỗi bản bán được trích một phần trả người đo đường.', { coin:-32, good: 2, xp: 44 }, 4],
        ['Bán bản đồ kèm quyền sao chép', 'Khả ký giao kèo ngay trước cửa bến. Bản đồ được treo cho mọi người chép và tiền bán đủ trả nhà in.', { coin: 45, xp: 25 }, 2]
      ],
      initiative: 'lập các cột chỉ đường có dấu sờ được trong sương',
      gift: { coin: 3 }
    },
    {
      name: 'Tạ Lam', age: 31, home: 1, road: 2, work: 'người giữ đàn và thư khố',
      intro: 'Lam kê hòm sách dưới đàn để chân đàn đứng vững. Hòm chứa những dị bản người chép trước đó từng định đốt.',
      visit: ['Chép nhạc cho người hái trúc', 'Lam cho người hái trúc hát trước rồi mới hỏi bài hát có tên gì. Hai người giữ nguyên cả nhịp chân lúc nghỉ.', { xp: 32, hp: 10 }],
      issue: 'Hai dòng họ tranh quyền hát một khúc đưa tang. Bản chép sớm nhất đề tên một phụ nữ đã rời cả hai họ.',
      choices: [
        ['Đọc tên tác giả ở lễ chung', 'Lam dành ghế đầu cho người nhà của tác giả, để hai họ cùng nghe họ kể đời bà.', { mind: 1, xp: 30, good: 1 }, 3],
        ['Thu lại từng dị bản của hai họ', 'Lam ghi chú mỗi nơi đổi lời vì chuyện gì. Các gia đình nhận bản phổ để tự giữ giọng hát của mình.', { xp: 50, coin: 22 }, 2]
      ],
      initiative: 'mở thư khố vào buổi tối cho những người làm thuê học chữ',
      gift: { xp: 3 }
    },
    {
      name: 'Nguyễn Vân Châu', age: 34, home: 1, road: 3, work: 'người coi ruộng giống',
      intro: 'Châu giữ giống lúa bằng cách gửi từng túi nhỏ cho mỗi nhà. Dưới nắp túi bao giờ cũng có tên người trồng vụ trước.',
      visit: ['Chọn giống sau trận rét', 'Châu đánh dấu luống hồi xanh sớm nhất. Hai người mang thóc giống sang nơi nước rút muộn.', { herb: 5, hp: 16, xp: 14 }],
      issue: 'Thóc giống chịu úng sắp cạn. Một nhà buôn nhận nuôi cả kho nếu Châu cho mình quyền định giá giống vụ sau.',
      choices: [
        ['Gửi 4 dược thảo đổi giống ở vùng lân cận', 'Châu nhận giống từ nhiều xóm. Các nhà đã góp giống cùng đứng tên chìa khóa kho.', { herb: -4, good: 2, xp: 40 }, 5],
        ['Lập ruộng giống ngay trong thôn', 'Châu bỏ một vụ thu hoạch để nhân giống. Các nhà sát ruộng cùng nhận phần giống đã chia trước.', { hp: -8, xp: 37, herb: 3 }, 2]
      ],
      initiative: 'ghi lại mùa gieo và mực nước trên cửa kho giống',
      gift: { hp: 2, xp: 1 }
    },
    {
      name: 'Chu Tầm', age: 38, home: 2, road: 0, work: 'thợ rèn chuông báo tuyết',
      intro: 'Tầm đúc chuông bằng hợp kim cũ. Anh ghi dưới vành chuông tên những người từng nhặt được từng mẩu kim loại.',
      visit: ['Thử chuông ở đèo băng', 'Tầm gọi từ bên này dốc và đợi tiếng vọng phía chân núi. Hai người tìm được một yên ngựa khuất gió.', { ore: 5, xp: 18, hp: -3 }],
      issue: 'Mỏ đóng cửa sau một vụ sập hầm. Đội cứu hộ muốn nấu lại chuông cũ để đúc cái mới, còn người nhà thợ mỏ xin giữ nguyên.',
      choices: [
        ['Góp 5 quặng đúc một chuông mới', 'Tầm treo hai chuông cạnh nhau. Chuông cứu hộ mới ngân trên dốc, chuông cũ được mang xuống nhà tưởng niệm.', { ore: -5, good: 2, xp: 42 }, 4],
        ['Đục bia từ khuôn chuông cũ', 'Tên những người đã mất được khắc vào đá trước khi đúc. Tầm mời gia đình họ đánh tiếng chuông đầu tiên.', { xp: 31, coin: 35, good: 1 }, 2]
      ],
      initiative: 'đưa lò rèn xuống chân đèo để đỡ tốn than vận chuyển',
      gift: { atk: 2 }
    },
    {
      name: 'Lê Nhạn', age: 25, home: 2, road: 1, work: 'người dẫn đường qua núi',
      intro: 'Nhạn từng bỏ đoàn giữa bão để quay lại tìm khách lạc. Bây giờ cô bắt mỗi người đi núi học cách đọc dây thừng bằng tay.',
      visit: ['Dẫn đoàn theo cọc tuyết', 'Nhạn giao dây đầu cho người mới. Hai người tập quay cả đoàn khi gió đổi và không mất một kiện hàng nào.', { coin: 32, xp: 19 }],
      issue: 'Đường núi đã thông nhưng một đoàn lái buôn đòi xóa biển cảnh báo để giành chuyến sớm. Dân vận chuyển cần tiền trước mùa rét.',
      choices: [
        ['Bảo lãnh 44 linh thạch cho trạm gác', 'Nhạn thuê ngay những người vận chuyển đang thiếu việc trông trạm. Họ tự định ngày mở đèo dựa trên mốc tuyết.', { coin:-44, good: 2, xp: 42 }, 4],
        ['Đi thử lối khuất gió cùng Nhạn', 'Hai người gõ cọc suốt tuần. Đoàn chỉ chở hàng nhẹ qua tuyến mới cho đến khi trạm gác có đủ người.', { hp: -8, xp: 40, coin: 20 }, 2]
      ],
      initiative: 'dựng mái trú gió ở nơi hai tuyến qua đèo gặp nhau',
      gift: { atk: 1, hp: 1 }
    },
    {
      name: 'Phạm Diệp', age: 29, home: 3, road: 0, work: 'người chèo đò qua đầm',
      intro: 'Diệp nghe tiếng nước đập vào cọc để đo độ sâu. Dưới mũi đò buộc một chiếc mõ đổi lấy lời hứa chở khách miễn phí khi nước dâng.',
      visit: ['Gõ mõ đưa khách qua sương', 'Diệp đợi một khách quay lại lấy bình tro của chị mình. Hai người cập bờ muộn, đúng lúc đèn bếp vừa lên.', { coin: 31, xp: 21 }],
      issue: 'Bến mới thuận đường nhưng đào kênh vào đó sẽ làm cạn một vạt đầm sống. Các thuyền nhỏ hiện đã phải neo xa chợ.',
      choices: [
        ['Góp 25 linh thạch đóng sàn nổi', 'Diệp ghép sàn theo con nước. Các thuyền chở hàng tự phân ngày cập để chừa lối cho đò khách.', { coin:-25, good: 2, xp: 38 }, 4],
        ['Mở chuyến đò ghép cho các thuyền nhỏ', 'Diệp thử ba tuần chở chung và để từng chủ thuyền giữ sổ hàng của mình.', { coin: 38, xp: 28 }, 2]
      ],
      initiative: 'lập bảng giờ đò công khai và một chuyến sớm cho người bán cá',
      gift: { coin: 3 }
    },
    {
      name: 'Bùi Mộng Chi', age: 42, home: 3, road: 1, work: 'người chép giấc mộng',
      intro: 'Chi ghi cả điều người nằm mộng tưởng là vụn vặt. Chị để sẵn một con dấu trắng cho những người muốn đổi tên mình trong bản chép.',
      visit: ['Gom lời kể bên đèn', 'Chi bỏ trang đầu cho nhân chứng tự đặt câu mở chuyện. Khi nghe cùng một câu kể lần thứ ba, hai người nhận ra nó đã đổi theo từng nhà.', { xp: 34, hp: 12 }],
      issue: 'Có người muốn trả của để biết tên người kể một giấc mộng. Người kể chính là một người mất nhà sau vụ tranh đất.',
      choices: [
        ['Mời người kể biên tập bản công khai', 'Họ giữ kín tên và chọn công khai những chi tiết có thể đối chiếu với sổ đất.', { xp: 42, good: 2 }, 4],
        ['Bù 32 linh thạch để lập kho kín', 'Chi mời từng người gửi mộng viết quy tắc mở hòm. Họ có thể đến lấy bản của mình bất cứ lúc nào.', { coin:-32, xp: 44, mind: 1 }, 2]
      ],
      initiative: 'đem kho bản chép lên gác cao trước mùa nước lớn',
      gift: { xp: 3 }
    }
  ];

  const heirs = [
    { name: 'An Nhiên', age: 21, work: 'người học nghề thuốc', intro: 'An Nhiên muốn đi học thêm để lập tủ thuốc ở nơi mình từng làm thuê.', art: 'viên thuốc hoàn đầu tiên do chính tay mình chế', gift: { hp: 2 } },
    { name: 'Trình Vũ', age: 24, work: 'thợ đúc tập sự', intro: 'Trình Vũ muốn học khắc tên thợ vào khuôn và truyền nghề cho người từng làm chung lò.', art: 'một chiếc khuôn có tên tất cả những người làm ra nó', gift: { atk: 2 } },
    { name: 'Từ Tâm', age: 22, work: 'người học việc ở nhà in', intro: 'Từ Tâm xin giữ quyền về thăm người thầy đã dạy mình xếp chữ.', art: 'một tập sách nhỏ về những năm đầu học việc', gift: { xp: 3 } }
  ];

  const friendsAt = 65;
  const partnerAt = 85;
  const get = () => s.w.folk;
  const name = i => cast[i]?.name || '';
  const score = i => get().people[i]?.bond ?? 0;
  const best = () => get().people.filter(person => person.bond >= friendsAt).length;
  const family = () => get().partner !== -1 || get().heir !== null;
  const beside = i => get().people[i].road ? cast[i].road : cast[i].home;

  function init() {
    s.w.folk = {
      view: -1,
      partner: -1,
      home: -1,
      household: 0,
      lastHome: 0,
      heir: null,
      people: cast.map(() => ({ bond: 8, age: 0, story: 0, road: false, legacy: 0, visits: 0 }))
    };
  }

  function bond(i, delta) {
    const person = get().people[i];
    if (!Number.isInteger(i) || !person || !Number.isInteger(delta)) return;
    person.bond = Math.min(100, Math.max(0, person.bond + delta));
  }

  function tick() {
    const f = get();
    for (const [i, person] of f.people.entries()) {
      const npc = cast[i];
      person.age++;
      const season = (person.age + 2 * i) % 12;
      if (season === 4) person.road = true;
      if (season === 6) person.road = false;
      if (person.age === 11 + 3 * i || person.age === 36 + 2 * i) {
        person.legacy++;
        s.w.region[npc.home] += 2;
        if (person.bond >= 36) {
          const body = person.legacy === 1
            ? npc.name + ' ' + npc.initiative + '.'
            : npc.name + ' giao công việc mình gây dựng cho một nhóm người học nghề ở ' + regions[npc.home] + '.';
          log('Thư từ ' + regions[npc.home], body);
        }
      }
    }
    if (f.heir) {
      f.heir.years++;
      if (f.heir.years === 2) {
        log('Tin từ nhà', heirs[f.heir.id].name + ' gửi về ' + heirs[f.heir.id].art + '.');
      }
    }
  }

  function visit(i) {
    const npc = cast[i];
    const person = get().people[i];
    const letter = beside(i) !== s.land;
    const first = person.visits === 0;
    person.visits++;
    bond(i, (letter ? 13 : first ? 24 : 19)+4*Number(s.job===4)+4*has(28));
    if (letter) {
      wYear('Thư gửi ' + npc.name, 'Hai người trao đổi chuyện nghề và chép lại những việc còn dang dở. Thư hồi đáp đến trước mùa cuối năm.', { xp: 24, hp: 10 });
      return;
    }
    const [title, outcome, effects] = npc.visit;
    wYear(title, outcome, effects);
  }

  function story(i, choice) {
    const [title, outcome, effects, prosperity] = cast[i].choices[choice];
    get().people[i].story = choice + 1;
    bond(i, 29);
    s.w.region[s.land] += prosperity;
    s.w.renown += 2;
    wYear(title, outcome, effects);
  }

  function pledge(i) {
    const f = get();
    f.partner = i;
    if (f.home === -1) f.home = s.land;
    f.lastHome = s.age;
    bond(i, 10);
    s.w.renown += 2;
    wYear('Kết đạo lữ với ' + name(i), 'Hai người chọn một mái nhà tại ' + regions[f.home] + ' và hẹn dùng ngày đầu xuân để hỏi nhau có cần đổi lời hứa nào không.', { xp: 25, hp: 35, good: 1 });
  }

  function adopt(id) {
    const f = get();
    if (f.home === -1) f.home = s.land;
    f.heir = { id, years: 0, taught: false };
    f.lastHome = s.age;
    s.w.renown += 2;
    wYear('Nhận ' + heirs[id].name + ' làm con nuôi', 'Người trưởng thành ấy tự ghi tên vào gia phả và giữ họ cũ. Hai người thống nhất rằng việc nối nghề và việc thừa kế do cả hai cùng quyết định.', { coin:-51, xp: 32, good: 2 });
  }

  function homeWork(inherit) {
    const f = get();
    f.lastHome = s.age;
    if (inherit) {
      f.heir.taught = true;
      s.w.region[f.home] += 4;
      const h = heirs[f.heir.id];
      wYear('Giao sổ nghề cho ' + h.name, h.name + ' xin thêm trang đầu để ghi tên những người đã cùng mình học nghề. Sau vụ này, cửa nhà mở cho cả người tới xin học.', { xp: 48, mind: 1, good: 2 });
      return;
    }
    f.household++;
    s.w.region[f.home] += 2;
    const partner = name(f.partner);
    if (f.partner !== -1) bond(f.partner, 6);
    const activity = f.household % 2
      ? 'Bữa cơm kéo dài đến tắt đèn. Những người ghé thăm đem về địa chỉ của nhau và số thóc đủ qua mùa.'
      : 'Mọi người mang đồ nghề ra sân sửa cho nhau. Cuối ngày chỉ còn một chiếc ghế gãy được để lại cho mùa sau.';
    wYear('Mở cửa nhà ở ' + regions[f.home], (partner ? partner + ' đứng ra đón khách. ' : '') + activity, { hp: 42, xp: 23, good: 1 });
  }

  const option = (t, sub, cmd, lock = '') => ({ t, sub, cmd, lock });
  const open = view => () => { get().view = view; };
  const back = () => option('Về danh sách nhân duyên', '', open(-1));
  const maturity = i => cast[i].age + get().people[i].age;
  const threshold = (value, needed, label) => value < needed ? label + ' ' + value + '/' + needed + '.' : '';

  function resourceLock(effects) {
    if (effects.coin < 0) return threshold(s.coin, -effects.coin, 'Linh thạch');
    if (effects.herb < 0) return threshold(s.herb, -effects.herb, 'Dược thảo');
    if (effects.ore < 0) return threshold(s.ore, -effects.ore, 'Quặng');
    if (effects.hp < 0 && s.hp <= -effects.hp) return 'Cần hơn ' + (-effects.hp) + ' sinh lực.';
    return '';
  }

  function personPage(i) {
    const f = get();
    const p = f.people[i];
    const npc = cast[i];
    const local = beside(i) === s.land;
    const partner = f.partner === i;
    const status = partner ? 'Đạo lữ' : p.bond >= friendsAt ? 'Tri kỷ' : 'Hảo cảm';
    const seen = p.story ? npc.choices[p.story - 1][1] : '';
    const news = p.legacy === 2
      ? ' Công việc người ấy gây dựng nay do một nhóm người học nghề cùng phụ trách.'
      : p.legacy === 1 ? ' Tin gần đây: ' + npc.name + ' ' + npc.initiative + '.' : '';
    const visitLock = local ? resourceLock(npc.visit[2]) : '';
    const storyLock = threshold(p.bond, 36, 'Cần hảo cảm') || (!local ? 'Hẹn gặp ở ' + regions[beside(i)] + '.' : '');
    const pledgeLock = f.partner !== -1 ? 'Ngươi đã có đạo lữ.'
      : !p.story ? 'Cùng giải quyết tâm sự của người ấy trước.'
      : threshold(p.bond, partnerAt, 'Cần hảo cảm') || (!local ? 'Hẹn gặp ở ' + regions[beside(i)] + '.' : '');
    const options = [
      local
        ? option(npc.visit[0], 'Một năm cùng làm việc · tăng hảo cảm', () => visit(i), visitLock)
        : option('Viết thư cho ' + npc.name, 'Một năm thư từ · tăng hảo cảm', () => visit(i))
    ];
    if (!p.story) {
      npc.choices.forEach(([title, , effects, prosperity], choice) => {
        const cost = effects.coin < 0 ? ' · Tốn ' + (-effects.coin) + ' linh thạch'
          : effects.herb < 0 ? ' · Tốn ' + (-effects.herb) + ' dược thảo'
          : effects.ore < 0 ? ' · Tốn ' + (-effects.ore) + ' quặng'
          : effects.hp < 0 ? ' · Tốn ' + (-effects.hp) + ' sinh lực' : '';
        options.push(option(title, 'Tâm sự · Thịnh vượng +' + prosperity + cost, () => story(i, choice), storyLock || resourceLock(effects)));
      });
    }
    if (!partner) options.push(option('Ngỏ lời kết đạo lữ', 'Cùng lập nhà và chia sẻ công việc', () => pledge(i), pledgeLock));
    if (family()) options.push(option('Xem gia phả', '', open(-2)));
    options.push(back());
    return {
      title: npc.name + ' · ' + maturity(i) + ' tuổi',
      body: npc.work[0].toUpperCase() + npc.work.slice(1) + ' ở ' + regions[npc.home] + '. Hiện tại: ' + regions[beside(i)] + '. ' + status + ' ' + p.bond + '/100.\n\n' + npc.intro + '\n\n' + (seen || npc.issue) + news,
      options
    };
  }

  function housePage() {
    const f = get();
    const h = f.heir ? heirs[f.heir.id] : null;
    const body = [];
    const options = [];
    const homeLock = f.home >= 0 && s.land !== f.home ? 'Về nhà ở ' + regions[f.home] + '.' : '';
    if (f.home >= 0) body.push('Nhà ở ' + regions[f.home] + '.');
    if (f.partner !== -1) body.push('Đạo lữ của ngươi là ' + name(f.partner) + '.');
    if (h) {
      body.push(h.name + ' · ' + (h.age + f.heir.years) + ' tuổi, ' + h.work + '. ' + h.intro);
      if (f.heir.taught) body.push(h.name + ' đã nhận sổ nghề và đang nhận người tới học.');
      else options.push(option('Truyền sổ nghề', 'Truyền lại kinh nghiệm và mở cửa nhận học trò', () => homeWork(true), homeLock || threshold(f.heir.years, 2, 'Số năm đã học cùng nhau')));
    } else {
      body.push('Những người học nghề dưới đây đều đã trưởng thành và đang tìm một nhà để nối nghề. Mỗi người có một hướng đi riêng.');
      const adoptLock = homeLock || threshold(s.age, 25, 'Tuổi của ngươi')
        || (f.partner === -1 && best() < 2 ? 'Cần hai tri kỷ hoặc một đạo lữ để làm chứng.' : '')
        || threshold(s.coin, 51, 'Linh thạch');
      heirs.forEach((person, id) => options.push(option(
        'Nhận ' + person.name + ' làm con nuôi',
        person.age + ' tuổi · ' + person.work + ' · Nối nghề · Tốn 51 linh thạch',
        () => adopt(id), adoptLock
      )));
    }
    if (family()) options.push(option(
      'Họp mặt trong nhà', 'Hồi sinh lực và giúp người trong vùng', () => homeWork(false),
      homeLock || (s.age - f.lastHome < 3 ? 'Hẹn sau năm ' + (f.lastHome + 3) + ' tuổi.' : '')
    ));
    options.push(back());
    return { title: 'Gia phả', body: body.join('\n\n'), options };
  }

  function page() {
    const f = get();
    if (f.view === -2) return housePage();
    if (f.view >= 0) return personPage(f.view);
    return {
      title: 'Nhân duyên',
      body: 'Gặp người đang ở cùng vùng hoặc gửi thư khi họ đi xa. Hảo cảm từ ' + friendsAt + ' trở lên thành tri kỷ. Chuyện riêng của mỗi người có thể đổi vận một vùng. Sau khi gỡ chuyện ấy, hảo cảm ' + partnerAt + ' cho phép ngỏ lời kết đạo lữ.',
      options: cast.map((npc, i) => option(
        npc.name + ' · ' + regions[beside(i)],
        npc.work + ' · ' + f.people[i].bond + '/100 · ' + (beside(i) === s.land ? 'có thể gặp' : 'gửi thư'),
        open(i)
      )).concat(option('Gia phả và truyền nhân', '', open(-2)))
    };
  }

  function bonus() {
    const f = get();
    const total = { xp: Math.min(4, best()), coin: 0, hp: 0, atk: 0 };
    const add = effects => {
      for (const [key, n] of Object.entries(effects)) total[key] += n;
    };
    if (f.partner !== -1) add(cast[f.partner].gift);
    if (f.heir?.taught) add(heirs[f.heir.id].gift);
    return total;
  }

  function summary() {
    const f = get();
    const parts = [best() + ' tri kỷ'];
    if (f.partner !== -1) parts.push('Đạo lữ: ' + name(f.partner));
    if (f.heir) parts.push('Truyền nhân: ' + heirs[f.heir.id].name);
    return parts.join(' · ');
  }

  function details() {
    return cast.map((npc, i) => ({
      name: npc.name,
      age: maturity(i),
      bond: get().people[i].bond,
      desc: npc.work + ' · ' + regions[beside(i)]
    }));
  }

  function chronicle() {
    const f = get();
    const notes = f.people.flatMap((p, i) => {
      const npc = cast[i];
      if (p.story) return [npc.name + ' · ' + npc.choices[p.story - 1][1]];
      if (p.bond >= friendsAt) return [npc.name + ' · Tri kỷ ở ' + regions[npc.home] + '.'];
      return [];
    });
    if (f.partner !== -1) notes.push('Cùng ' + name(f.partner) + ' kết đạo lữ, lập nhà ở ' + regions[f.home] + '.');
    if (f.heir) {
      const h = heirs[f.heir.id];
      notes.push(h.name + ' vào gia phả.' + (f.heir.taught ? ' Người ấy đã nhận sổ nghề và tự đứng lớp.' : ''));
    }
    return notes;
  }

  function valid(w) {
    const f = w?.folk;
    const int = (n, min, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(n) && n >= min && n <= max;
    const obj = value => value !== null && typeof value === 'object' && !Array.isArray(value);
    if (!obj(f) || !int(f.view, -2, 7) || !int(f.partner, -1, 7) ||
        !int(f.home, -1, 3) || !int(f.household, 0) || !int(f.lastHome, 0) ||
        !Array.isArray(f.people) || f.people.length !== cast.length) return false;
    if (!f.people.every(p => obj(p) && int(p.bond, 0, 100) && int(p.age, 0) &&
        int(p.story, 0, 2) && typeof p.road === 'boolean' &&
        int(p.legacy, 0, 2) && int(p.visits, 0))) return false;
    if (f.heir !== null && (!obj(f.heir) || !int(f.heir.id, 0, heirs.length - 1) ||
        !int(f.heir.years, 0) || typeof f.heir.taught !== 'boolean' ||
        (f.heir.taught && f.heir.years < 2))) return false;
    return (f.partner !== -1 || f.heir !== null) === (f.home !== -1);
  }

  return { init, tick, page, summary, details, valid, chronicle, bond, name, score, best, family, bonus };
})();

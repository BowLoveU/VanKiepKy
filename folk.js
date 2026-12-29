const Folk = (() => {
  'use strict';

  const regions = ['Vân Kinh', 'Trúc Hải', 'Lò Thiên Sơn', 'Đầm Mộng'];
  const cast = [
    {
      name: 'Mộc Miên', age: 23, home: 0, road: 3, work: 'thầy thuốc ven kênh',
      intro: 'Miên thu của ông chủ hiệu một đồng, kê luôn ba đơn. “Ông ấy uống một. Hai đơn kia cho người khuân hàng.” Ngăn kéo đầy những đơn chưa kịp giao vì người bệnh đã dọn đi trong đêm.',
      visit: ['Sắc thuốc ở bến chợ', 'Thuyền vừa ghé, người sốt nằm kín khoang. Ngươi rót, Miên đỡ từng cái đầu. Nàng xin lại chiếc ấm sứt vòi. “Cái này rót chậm, người yếu khỏi sặc.”', { hp: 32, herb: 3, xp: 15 }],
      issue: 'Phường thuốc chịu dựng bệnh xá nếu được xem sổ bệnh. Miên lật đến tên người khuân hàng. Bên mép giấy đã có dấu móng tay chủ nợ bấm vào.',
      choices: [
        ['Góp 38 linh thạch giữ riêng sổ bệnh', 'Miên treo sổ thu chi ở cửa, cất sổ bệnh dưới đáy hòm. Ông chủ hiệu tìm đỏ mắt chỉ thấy tên mình ở mục góp tiền.', { coin:-38, good: 2, xp: 35 }, 4],
        ['Dạy các nhà tự lập tủ thuốc', 'Miên vẽ trăng và mặt trời lên từng ngăn tủ thuốc. Bà cụ mù chữ cuối ngõ là người đầu tiên bắt lỗi nàng dán ngược.', { herb: 3, hp: 25, xp: 35 }, 2]
      ],
      initiative: 'chuyển một gian kho thành chỗ nghỉ cho người đi chữa bệnh',
      gift: { hp: 2 }
    },
    {
      name: 'Đỗ Khả', age: 26, home: 0, road: 2, work: 'người vẽ bản đồ đường bộ',
      intro: 'Đỗ Khả vẽ bản đồ đẹp nhất ở những chỗ bỏ trắng. “Chỗ ấy ta chưa đi. Ngươi có tin ta đến mấy cũng đừng đặt chân xuống.”',
      visit: ['Đo đạc con đường mùa lũ', 'Khả cắm lau dọc bãi. Nước ngập đến đâu, ngươi lùi lên đến đấy. Tối về, hai người nối được một lối gánh hàng qua đồi.', { coin: 24, xp: 22 }],
      issue: 'Chủ bến ngỏ giá vừa khít món nợ nhà in. Đổi lại, đường tránh trạm thu phí sẽ chỉ còn trên đúng một tờ bản đồ treo trong nhà ông.',
      choices: [
        ['Góp 32 linh thạch khắc ván in chung', 'Ba làng thay nhau giữ ván in. Khả khắc thêm tên người đo đường ở góc để mỗi bản bán ra còn biết gửi tiền về đâu.', { coin:-32, good: 2, xp: 44 }, 4],
        ['Bán bản đồ kèm quyền sao chép', '“Ông mua tờ giấy. Đường vẫn của người đi.” Khả đợi chủ bến ký cho sao chép rồi mới nhận tiền trả nợ. Ngoài cửa đã có người mài mực.', { coin: 45, xp: 25 }, 2]
      ],
      initiative: 'lập các cột chỉ đường có dấu sờ được trong sương',
      gift: { coin: 3 }
    },
    {
      name: 'Tạ Lam', age: 31, home: 1, road: 2, work: 'người giữ đàn và thư khố',
      intro: 'Tạ Lam giữ đàn bên cửa thư khố. Ai đến xin xem bản nhạc cổ đều bị hỏi có thuộc điệu ru nào ở quê nhà để đổi không.',
      visit: ['Chép nhạc cho người hái trúc', 'Lam bắt ngươi chép cả tiếng chân người hái trúc nghỉ giữa dốc. “Bỏ khoảng ấy đi, sang câu sau họ lấy hơi ở đâu?”', { xp: 32, hp: 10 }],
      issue: 'Hai họ cãi nhau đến lỡ giờ đưa tang. Lam lật mặt sau bản nhạc cổ nhất. Người viết khúc tiễn đưa đã bỏ cả hai họ từ lâu.',
      choices: [
        ['Đọc tên tác giả ở lễ chung', 'Lam đọc tên người viết nhạc. Hai họ còn đang ngẩn ra thì bà con của người ấy đã ngồi xuống hàng đầu và cất giọng.', { mind: 1, xp: 30, good: 1 }, 3],
        ['Thu lại từng dị bản của hai họ', 'Mỗi nhà hát một lượt. Lam chép đủ các cách xuống câu, ghi cả tên người đã đổi một tiếng cho vừa giọng con mình.', { xp: 50, coin: 22 }, 2]
      ],
      initiative: 'mở thư khố vào buổi tối cho những người làm thuê học chữ',
      gift: { xp: 3 }
    },
    {
      name: 'Nguyễn Vân Châu', age: 34, home: 1, road: 3, work: 'người coi ruộng giống',
      intro: 'Nguyễn Vân Châu đeo túi thóc ngay thắt lưng. Mỗi túi thêu ngày gieo, ngày rét và tên nhà từng cho hạt giống.',
      visit: ['Chọn giống sau trận rét', 'Ngươi đánh dấu luống hồi xanh đầu tiên. Châu gánh thóc sang ruộng trũng. “Chịu được rét rồi. Giờ xem có chịu được ngập không.”', { herb: 5, hp: 16, xp: 14 }],
      issue: 'Châu đếm đi đếm lại số hạt chịu úng. Nhà buôn chịu nuôi cả kho qua mùa thiếu, miễn vụ sau được tự ra giá. “Đến lúc ấy chính ta cũng chưa chắc mua nổi.”',
      choices: [
        ['Gửi 4 dược thảo đổi giống ở vùng lân cận', 'Dược thảo đi bốn ngả, hạt giống theo về đủ màu. Châu giao mỗi xóm góp giống một chìa khóa, hẹn nhau ngày mở kho.', { herb: -4, good: 2, xp: 40 }, 5],
        ['Lập ruộng giống ngay trong thôn', 'Cả thôn nhịn một vụ gặt. Trên bờ, Châu đóng cọc ghi sẵn tên từng nhà nhận giống, nhà sát ruộng trũng đứng đầu.', { hp: -8, xp: 37, herb: 3 }, 2]
      ],
      initiative: 'ghi lại mùa gieo và mực nước trên cửa kho giống',
      gift: { hp: 2, xp: 1 }
    },
    {
      name: 'Chu Tầm', age: 38, home: 2, road: 0, work: 'thợ rèn chuông báo tuyết',
      intro: 'Chu Tầm thử tiếng chuông bằng lưng áp vào vách đá. “Tai thợ mỏ nào còn thính. Phải để xương sườn họ nghe được.”',
      visit: ['Thử chuông ở đèo băng', 'Ngươi đổi chỗ đứng trên đèo, Tầm lần theo tiếng vọng. Ở yên núi khuất gió, một tiếng chuông xuống tận chân dốc vẫn rõ.', { ore: 5, xp: 18, hp: -3 }],
      issue: 'Đội cứu hộ cần đồng đúc chuông báo sập. Chiếc chuông cũ đủ cân, nhưng trên vành còn dấu tay những người chưa ra khỏi hầm. Người nhà của họ đang ngồi quanh lò.',
      choices: [
        ['Góp 5 quặng đúc một chuông mới', 'Quặng góp vừa đủ. Tầm treo hai chuông cách nhau một sải. “Cái trầm để nhớ. Nghe cái thanh thì chạy.”', { ore: -5, good: 2, xp: 42 }, 4],
        ['Đục bia từ khuôn chuông cũ', 'Tầm ép khuôn lên bia, đục từng tên theo dấu cũ. Người nhà sờ thử mặt đá rồi mới chịu cho nhóm lò.', { xp: 31, coin: 35, good: 1 }, 2]
      ],
      initiative: 'đưa lò rèn xuống chân đèo để đỡ tốn than vận chuyển',
      gift: { atk: 2 }
    },
    {
      name: 'Lê Nhạn', age: 25, home: 2, road: 1, work: 'người dẫn đường qua núi',
      intro: 'Lê Nhạn đếm người từ cuối đoàn. Có lần nàng bỏ cả chuyến hàng để quay lại đón một người chậm chân. Từ ấy chủ hàng tự đi sau chót.',
      visit: ['Dẫn đoàn theo cọc tuyết', 'Nhạn giao đầu dây cho lính mới. Gió vừa trở, nàng hô quay. Cậu ta dẫn cả đoàn về đủ, kể cả gói trà nhỏ buộc ngoài kiện.', { coin: 32, xp: 19 }],
      issue: 'Lái buôn hứa trả gấp nếu gỡ biển cảnh báo để vượt trước tuyết. Sau lưng Nhạn, người gùi hàng đang tính xem tiền chuyến này mua được mấy áo bông.',
      choices: [
        ['Bảo lãnh 44 linh thạch cho trạm gác', 'Nhạn thuê đội gùi hàng gác trạm. Họ tự sơn vạch tuyết đóng đèo ngang đầu gối người thấp nhất đoàn.', { coin:-44, good: 2, xp: 42 }, 4],
        ['Đi thử lối khuất gió cùng Nhạn', 'Hai người đóng cọc kín lối khuất gió. Nhạn cân thử từng gùi. Hàng nặng vẫn phải đợi trạm đủ người.', { hp: -8, xp: 40, coin: 20 }, 2]
      ],
      initiative: 'dựng mái trú gió ở nơi hai tuyến qua đèo gặp nhau',
      gift: { atk: 1, hp: 1 }
    },
    {
      name: 'Phạm Diệp', age: 29, home: 3, road: 0, work: 'người chèo đò qua đầm',
      intro: 'Phạm Diệp chèo đò trong sương, nhớ từng khúc quanh bằng tiếng mõ dội về. Tới đoạn nước im nhất, ông luôn chèo chậm lại.',
      visit: ['Gõ mõ đưa khách qua sương', 'Một khách chạy về lấy bình tro của chị. Diệp bảo ngươi giữ chỗ. “Khách đi hai, phải đón cho đủ.” Đò cập bến khi bếp vừa đỏ.', { coin: 31, xp: 21 }],
      issue: 'Muốn đò con cập sát chợ phải đào kênh xuyên vạt đầm cá đẻ. Diệp chống sào xuống bùn. Cá con dạt ra đen cả bóng thuyền.',
      choices: [
        ['Góp 25 linh thạch đóng sàn nổi', 'Diệp ghép sàn nổi lên xuống theo triều. Thuyền hàng bốc thăm ngày cập, riêng bậc thấp nhất luôn dành cho khách.', { coin:-25, good: 2, xp: 38 }, 4],
        ['Mở chuyến đò ghép cho các thuyền nhỏ', 'Ba tuần đi ghép, người chèo thuyền nhỏ chỉ phải gánh hàng từ cầu tàu. Diệp trả sổ cho từng chủ. “Chung đò thôi, nợ ai người ấy tính.”', { coin: 38, xp: 28 }, 2]
      ],
      initiative: 'lập bảng giờ đò công khai và một chuyến sớm cho người bán cá',
      gift: { coin: 3 }
    },
    {
      name: 'Bùi Mộng Chi', age: 42, home: 3, road: 1, work: 'người chép giấc mộng',
      intro: 'Bùi Mộng Chi ngồi chép mộng dưới đèn. Ai kể đến đoạn “hình như” là nàng mài thỏi mực nhạt hơn. “Để ngày mai họ còn sửa.”',
      visit: ['Gom lời kể bên đèn', 'Chi để người kể tự viết câu đầu. Qua ba nhà, cùng một giấc mơ đã có ba người khác nhau nhận mình là kẻ mở cửa.', { xp: 34, hp: 12 }],
      issue: 'Khách lạ đặt túi tiền lên trang mộng, hỏi tên người kể. Chi nhận ra dấu nhà buôn vừa chiếm mảnh đất trong mơ. Người mất nhà vẫn đang trốn.',
      choices: [
        ['Mời người kể biên tập bản công khai', 'Người kể tự tay bôi tên, giữ lại số thửa và ngày sang đất. Bản treo ngoài chợ đủ cho người biết việc tìm đúng trang địa bạ.', { xp: 42, good: 2 }, 4],
        ['Bù 32 linh thạch để lập kho kín', 'Chi mua hòm, phát chìa cho người gửi mộng. Mỗi người tự ghi ai được đọc và có thể đến lấy lại cả giấc mơ.', { coin:-32, xp: 44, mind: 1 }, 2]
      ],
      initiative: 'đem kho bản chép lên gác cao trước mùa nước lớn',
      gift: { xp: 3 }
    }
  ];

  const heirs = [
    { name: 'An Nhiên', age: 21, work: 'người học nghề thuốc', intro: '“Chỗ con làm thuê hồi ấy, muốn xin thuốc phải đi hai ngày.” An Nhiên xin học thêm để về lập tủ thuốc.', art: 'viên thuốc hoàn đầu tiên do chính tay mình chế', gift: { hp: 2 } },
    { name: 'Trình Vũ', age: 24, work: 'thợ đúc tập sự', intro: 'Trình Vũ chìa đôi tay đen muội. “Con muốn khắc tên cả kíp thợ lên khuôn. Học được rồi con về chỉ lại cho họ.”', art: 'một chiếc khuôn có tên tất cả những người làm ra nó', gift: { atk: 2 } },
    { name: 'Từ Tâm', age: 22, work: 'người học việc ở nhà in', intro: 'Từ Tâm xếp thử tên mình bằng chữ chì. “Vào nhà rồi, con vẫn được về thăm thầy dạy nghề chứ?”', art: 'một tập sách nhỏ về những năm đầu học việc', gift: { xp: 3 } }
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
            : npc.name + ' trao lại chùm chìa khóa cho những người học nghề ở ' + regions[npc.home] + '.';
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
      wYear('Thư gửi ' + npc.name, 'Thư về kín cả hai mặt giấy. Ngay chỗ ngươi hỏi thăm việc còn dang dở, có một dấu tay lấm mực và lời hẹn ngày gặp lại.', { xp: 24, hp: 10 });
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
    wYear('Kết đạo lữ với ' + name(i), 'Hai người dọn về ' + regions[f.home] + ' giữa lúc đào trổ nụ. “Sang xuân mình đọc lại lời thề nhé. Có điều nào khó giữ thì cùng sửa, đừng giấu nhau.”', { xp: 25, hp: 35, good: 1 });
  }

  function adopt(id) {
    const f = get();
    if (f.home === -1) f.home = s.land;
    f.heir = { id, years: 0, taught: false };
    f.lastHome = s.age;
    s.w.renown += 2;
    wYear('Nhận ' + heirs[id].name + 'Người con đã trưởng thành tự viết họ cũ vào gia phả. Hai người chừa trống phần nối nghề và chia gia sản, hẹn hôm nào cùng thuận mới điền.', 'Người trưởng thành ấy tự ghi tên vào gia phả và giữ họ cũ. Hai người thống nhất rằng việc nối nghề và việc thừa kế do cả hai cùng quyết định.', { coin:-51, xp: 32, good: 2 });
  }

  function homeWork(inherit) {
    const f = get();
    f.lastHome = s.age;
    if (inherit) {
      f.heir.taught = true;
      s.w.region[f.home] += 4;
      const h = heirs[f.heir.id];
      wYear('Giao sổ nghề cho ' + h.name, h.name + ' lật sổ về trang đầu, chép thêm tên bạn học. Từ vụ ấy, trước cửa nhà có thêm hàng guốc của những người đến xin học nghề.', { xp: 48, mind: 1, good: 2 });
      return;
    }
    f.household++;
    s.w.region[f.home] += 2;
    const partner = name(f.partner);
    if (f.partner !== -1) bond(f.partner, 6);
    const activity = f.household % 2
      ? 'Đèn cạn dầu mà nồi cơm vẫn chuyền tay. Khách ra về mang theo thóc đủ qua mùa và địa chỉ người vừa ngồi cạnh.'
      : 'Cả sân rộn tiếng bào đục. Khách chữa xong đồ cho nhau, hẹn mùa sau trở lại vì còn một chiếc ghế ba chân.';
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
      : !p.story ? 'Hãy cùng người ấy giải quyết chuyện riêng trước.'
      : threshold(p.bond, partnerAt, 'Cần hảo cảm') || (!local ? 'Hẹn gặp ở ' + regions[beside(i)] + '.' : '');
    const options = [
      local
        ? option(npc.visit[0], 'Cùng làm việc một năm để tăng hảo cảm', () => visit(i), visitLock)
        : option('Viết thư cho ' + npc.name, 'Viết thư qua lại trong một năm để tăng hảo cảm', () => visit(i))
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
      else options.push(option('Truyền sổ nghề', 'Truyền lại kinh nghiệm rồi nhận học trò', () => homeWork(true), homeLock || threshold(f.heir.years, 2, 'Số năm đã học cùng nhau')));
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
      homeLock || (s.age - f.lastHome < 3 ? 'Có thể họp mặt lại từ năm ' + (f.lastHome + 3) + ' tuổi.' : '')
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
      body: 'Gặp người ở cùng vùng hoặc gửi thư cho người ở xa. Đạt ' + friendsAt + ' hảo cảm, hai người trở thành tri kỷ. Giúp họ giải quyết chuyện riêng có thể thay đổi cuộc sống trong vùng. Sau đó, khi đạt ' + partnerAt + ' hảo cảm, ngươi có thể ngỏ lời kết đạo lữ.',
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

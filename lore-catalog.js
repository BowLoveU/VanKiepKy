'use strict';
// Story choices, encounter clues and their outcomes, grouped by chapter.
const LoreCatalog=(()=>{
  const SEASONS = ['Xuân', 'Hạ', 'Thu', 'Đông'];

  const PROFESSIONS = [
    {
      id: 'smith',
      name: 'Thợ Rèn',
      style: 'Lấy lửa lò, thớ thép và tiếng búa gõ định tính khí vật.',
      chapterTone: 'nện búa giữ tủy thép, mài cạnh sắc qua trăm lượt tôi lạnh',
      skillTag: 'Thiết Cốt Chú'
    },
    {
      id: 'healer',
      name: 'Y Sư',
      style: 'Bắt nhịp mạch, nhìn sắc da, ngửi hơi dược và chọn lúc ngừng tay.',
      chapterTone: 'điều hòa kinh mạch bằng sự tiết chế, biết chỗ nào không được chạm',
      skillTag: 'Tĩnh Mạch Quyết'
    },
    {
      id: 'alchemist',
      name: 'Luyện Đan Sư',
      style: 'Đo độ tro tàn, điều tiết văn vũ hỏa và gạn bỏ tạp chất.',
      chapterTone: 'ép dược tính tan đều trong văn hỏa, thu cặn thành linh châu',
      skillTag: 'Ngưng Đan Pháp'
    },
    {
      id: 'ferryman',
      name: 'Người Đưa Đò',
      style: 'Đọc dòng nước xoáy, nút dây sào, chiều gió và vệt bùn bến cũ.',
      chapterTone: 'nương con nước ròng mà rẽ sào, không cưỡng sóng dữ đầu ghềnh',
      skillTag: 'Thuận Lưu Bộ'
    },
    {
      id: 'carver',
      name: 'Thợ Mộc Khắc Ấn',
      style: 'Soi thớ gỗ, giữ thăng bằng mộng ghép và chừa đường cho mũi đục.',
      chapterTone: 'khớp mộng âm dương không cần đinh sắt, để thớ gỗ tự khóa nhau',
      skillTag: 'Ẩn Mộng Ấn'
    }
  ];

  const MASTERS_269 = [
    {
      name: 'Vô Phong Cư Sĩ',
      title: 'Kiếm Ẩn',
      habit: 'Thói quen tuốt kiếm mỗi khi thấy sát khí',
      prompt: 'Cư sĩ đặt một cành trúc ngang gối, buộc ngươi thắng chiêu đoạt cành mà mũi kiếm không được rời vỏ.',
      choices: [
        {
          key: 'c:0',
          label: 'Dùng vỏ kiếm gõ trật nhịp cổ tay đối phương',
          ok: true,
          msg: 'Ngươi giữ nguyên dây buộc vỏ kiếm, chỉ điểm vỏ gỗ vào huyệt Khúc Trì khiến cành trúc tự rơi. Vô Phong gật đầu: không lộ mũi nhọn mới thấy đường lui.',
          delta: [18, 1, 0, 0]
        },
        {
          key: 'c:1',
          label: 'Theo phản xạ rút nửa tấc kiếm để ép lui',
          ok: false,
          msg: 'Ánh thép vừa ló nửa tấc, cành trúc đã gãy làm đôi. Cư sĩ lắc đầu: thói quen cậy kiếm khiến ngươi mất mắt nhìn thế thủ.',
          delta: [-8, 0, 0, 1]
        },
        {
          key: 'c:2',
          label: 'Buông hẳn kiếm xuống đất, tay không bắt gió',
          ok: false,
          msg: 'Ngươi thả kiếm quá vội, bị thân trúc quất trúng vai. Bỏ khí giới không phải là thắng mà là tự tước thế cân bằng.',
          delta: [-5, 0, 0, 0]
        }
      ]
    },
    {
      name: 'Bạch Thảo Ông',
      title: 'Dược Tôn',
      habit: 'Thói quen hễ thấy người rên xiết liền bốc thuốc ngay',
      prompt: 'Hai kẻ cùng ôm ngực quỳ trước hiên: một kẻ mạch phù mà lưỡi sạch, kẻ kia môi thâm mà giấu đoản đao sau lưng.',
      choices: [
        {
          key: 'c:0',
          label: 'Từ chối kê đơn kẻ giấu đao, chỉ giữ người kia uống nước ấm',
          ok: true,
          msg: 'Tên giả bệnh hoảng hốt bỏ chạy, người còn lại chỉ trúng gió nhẹ nên qua cơn sau chén nước gừng. Bạch Thảo Ông khen: Y tu giỏi phải biết khi nào không được rút kim.',
          delta: [12, 0, 2, 0]
        },
        {
          key: 'c:1',
          label: 'Bốc vội hai thang giải độc chia đều cho cả hai',
          ok: false,
          msg: 'Thuốc quý bị đổ nửa chén làm lộ mồi nhử, kẻ kia cướp mất túi thảo dược rồi tẩu thoát.',
          delta: [-10, 0, -1, 0]
        },
        {
          key: 'c:2',
          label: 'Châm kim thử độc ngay trước mặt cả hai',
          ok: false,
          msg: 'Ngươi quá tay làm người trúng gió choáng váng. Lòng nóng vội cứu người đã hại chính bệnh nhân thật.',
          delta: [0, 0, 0, 1]
        }
      ]
    },
    {
      name: 'Tàn Cờ Lão Nhân',
      title: 'Trận Sư',
      habit: 'Thói quen bịt kín mọi lỗ hổng trên trận đồ',
      prompt: 'Lão nhân bày một bát quái trận sắp vỡ ở góc Đông Nam, bảo ngươi giữ trận trụ qua ba nhịp gió.',
      choices: [
        {
          key: 'c:0',
          label: 'Cố ý chừa góc Đông Nam làm cửa thoát khí dẫn gió vòng',
          ok: true,
          msg: 'Luồng cuồng phong chui qua cửa hở rồi tự triệt tiêu ở trung cung. Tàn Cờ cười lớn: trận sống nhờ chỗ khuyết, bịt kín chỉ làm nổ bàn cờ.',
          delta: [16, 1, 0, 0]
        },
        {
          key: 'c:1',
          label: 'Đặt thêm ba khối linh thạch bịt chặt góc Đông Nam',
          ok: false,
          msg: 'Áp lực dồn ngược làm bảy viên đá trận nứt toác. Ngươi đã trả giá cho thói quen cầu toàn quá mức.',
          delta: [-12, 0, 0, 0]
        },
        {
          key: 'c:2',
          label: 'Nhấc bỏ quân chủ giữa bàn để giảm tải',
          ok: false,
          msg: 'Mất trục giữa, cả bàn trận sụp đổ ngay nhịp gió đầu tiên.',
          delta: [0, 0, 0, 1]
        }
      ]
    },
    {
      name: 'Lãnh Lô Tử',
      title: 'Luyện Khí Sư',
      habit: 'Thói quen thúc lửa thật gắt khi thấy phôi thép nguội',
      prompt: 'Thanh đoản kích trong lò đang ngả màu tím sậm, thợ bình thường đều thổi bễ tăng hỏa.',
      choices: [
        {
          key: 'c:0',
          label: 'Rút khỏi than hồng, nhúng nhanh vào băng thủy ba lần',
          ok: true,
          msg: 'Hơi lạnh ép kết cấu kim khí se khít, tiếng ngân vang trong veo. Lãnh Lô Tử gật đầu: nóng quá hóa giòn, biết hạ hỏa mới giữ được hồn khí.',
          delta: [10, 2, 0, 0]
        },
        {
          key: 'c:1',
          label: 'Đạp bễ hết sức để rèn xuyên màu tím',
          ok: false,
          msg: 'Phôi thép chảy xệ mất sống mũi, biến thành cục sắt vụn.',
          delta: [-10, 0, 0, 0]
        },
        {
          key: 'c:2',
          label: 'Để nguyên trên đe chờ nguội tự nhiên tới sáng',
          ok: false,
          msg: 'Linh khí tản hết theo sương đêm, lưỡi kích mất hết độ bén.',
          delta: [0, 0, 0, 1]
        }
      ]
    },
    {
      name: 'Mặc Đỉnh Cô',
      title: 'Đan Sư',
      habit: 'Thói quen nhồi thêm dược liệu quý để tăng phẩm chất đan',
      prompt: 'Nồi đan Thanh Tâm đã có bảy vị, trên khay còn nhánh Huyết Sâm trăm năm tỏa hương nồng.',
      choices: [
        {
          key: 'c:0',
          label: 'Cất Huyết Sâm đi, thậm chí gạt bớt một lá bạc hà thừa',
          ok: true,
          msg: 'Lò đan bỗng êm ru, kết thành ba viên Thanh Tâm mượt như ngọc. Mặc Đỉnh Cô mỉm cười: bớt một phần tham mới giữ trọn đạo đan.',
          delta: [12, 0, 2, 0]
        },
        {
          key: 'c:1',
          label: 'Thả cả nhánh Huyết Sâm vào để nâng lên cực phẩm',
          ok: false,
          msg: 'Dược tính xung đột khiến nắp đỉnh bật tung, tro đen phủ đầy tay áo.',
          delta: [-10, 0, -1, 0]
        },
        {
          key: 'c:2',
          label: 'Đập vụn nửa nhánh sâm hòa với nước lạnh đổ thêm',
          ok: false,
          msg: 'Nước lạnh làm đan dịch vón cục, cả mẻ thuốc biến thành bã đắng.',
          delta: [-6, 0, 0, 0]
        }
      ]
    },
    {
      name: 'Đoạn Bút Tiên',
      title: 'Phù Sư',
      habit: 'Thói quen tô kín từng nét bùa không chừa khe hở',
      prompt: 'Lá bùa Tị Lôi chỉ còn nét khóa vòng ngoài, nhưng mực chu sa trong nghiên vừa vơi sát đáy.',
      choices: [
        {
          key: 'c:0',
          label: 'Nhấc bút bỏ trống nét khóa để thiên khí tự khép vòng',
          ok: true,
          msg: 'Luồng điện ngoài trời tự nối qua khoảng giấy trắng làm lá bùa sáng rực. Đoạn Bút Tiên khen: chừa khoảng thở cho trời đất mới là đại phù.',
          delta: [16, 0, 1, 0]
        },
        {
          key: 'c:1',
          label: 'Pha thêm nước lã cho đủ mực để vẽ kín nét cuối',
          ok: false,
          msg: 'Mực loãng làm linh văn đứt mạch, lá bùa cháy xém góc.',
          delta: [-6, 0, 0, 0]
        },
        {
          key: 'c:2',
          label: 'Cắn ngón tay lấy máu vẽ đè hai lớp cho chắc',
          ok: false,
          msg: 'Huyết khí xung với lôi phù khiến cổ tay tê dại suốt nửa năm.',
          delta: [0, 0, 0, 1]
        }
      ]
    },
    {
      name: 'Thạch Kiên',
      title: 'Thể Tu',
      habit: 'Thói quen lấy thân cứng đối cứng trước mọi cú đánh',
      prompt: 'Thạch Kiên tung nắm đấm nặng như đá tảng ép ngươi đứng trên phiến băng trơn.',
      choices: [
        {
          key: 'c:0',
          label: 'Thả lỏng vai, xoay hông nương đà đấm trượt qua sườn',
          ok: true,
          msg: 'Cú đấm nện hụt xuống mặt băng, còn ngươi vẫn đứng vững như liễu rủ. Thạch Kiên vỗ đùi: thân sắt cũng cần học mềm như nước.',
          delta: [15, 1, 0, 0]
        },
        {
          key: 'c:1',
          label: 'Gồng hết gân cốt giơ hai cẳng tay đỡ trực diện',
          ok: false,
          msg: 'Chân trượt trên băng, cả người bị đẩy văng vào vách đá.',
          delta: [-8, 0, 0, 0]
        },
        {
          key: 'c:2',
          label: 'Lao đầu húc thẳng vào vai đối thủ trước khi quyền tới',
          ok: false,
          msg: 'Vai lão cứng như đồng đúc, ngươi choáng váng mất nửa ngày hồi thần.',
          delta: [0, 0, 0, 1]
        }
      ]
    },
    {
      name: 'Huyền Cầm Nữ',
      title: 'Âm Tu',
      habit: 'Thói quen dồn tiếng đàn dày đặc để áp đảo đối thủ',
      prompt: 'Trong sân tĩnh mịch, nàng gảy một khúc Phá Trận và bảo ngươi dùng ba tiếng đàn đáp lại.',
      choices: [
        {
          key: 'c:0',
          label: 'Gảy hai tiếng thưa rồi giữ nguyên một nhịp lặng dài',
          ok: true,
          msg: 'Khoảng lặng hút trọn dư âm sát phạt của khúc Phá Trận. Huyền Cầm Nữ khẽ cúi đầu: biết im đúng lúc mới nghe được tiếng lòng đối thủ.',
          delta: [18, 0, 1, 0]
        },
        {
          key: 'c:1',
          label: 'Vẩy năm ngón liên thanh át hẳn dây đàn của nàng',
          ok: false,
          msg: 'Âm sóng dội ngược làm dây tơ đứt phựt, đầu ngón tay rớm máu.',
          delta: [-8, 0, 0, 0]
        },
        {
          key: 'c:2',
          label: 'Bịt dây cho âm tắt ngấm rồi đứng dậy rời chiếu',
          ok: false,
          msg: 'Cắt ngang không tạo được nhịp đối đáp, sát âm vẫn quanh quẩn trong đình.',
          delta: [0, 0, 0, 1]
        }
      ]
    },
    {
      name: 'Miên Linh Tử',
      title: 'Ngự Thú Sư',
      habit: 'Thói quen ra lệnh bằng uy áp hoặc mồi thơm',
      prompt: 'Con hạc tuyết bị thương rụt cổ trong góc lồng, hễ thấy tay giơ lên liền mổ tới.',
      choices: [
        {
          key: 'c:0',
          label: 'Quay lưng ngồi thấp xuống, đợi hạc tự bước lại gần',
          ok: true,
          msg: 'Một khắc sau, hạc tuyết tự rúc mỏ vào tay áo ngươi. Miên Linh Tử mỉm cười: bỏ quyền sai khiến, thú hoang mới chịu giao lưng.',
          delta: [14, 0, 2, 0]
        },
        {
          key: 'c:1',
          label: 'Phóng linh áp ép nó cúi đầu nhận chủ',
          ok: false,
          msg: 'Hạc tuyết giãy nảy đâm vào nan tre gãy hai chiếc lông cánh.',
          delta: [-10, 0, 0, 0]
        },
        {
          key: 'c:2',
          label: 'Tung vội cá linh vào trước mỏ nó',
          ok: false,
          msg: 'Nó hất đổ bát mồi rồi bay vọt lên xà nhà tránh mặt.',
          delta: [-5, 0, 0, 0]
        }
      ]
    },
    {
      name: 'Tố Bàn Quân',
      title: 'Thương Khách',
      habit: 'Thói quen giấu giá vốn và nói thách để phòng hờ',
      prompt: 'Một tiểu môn phái đang thiếu gạo thuốc sắp đứt mạch, chỉ còn đúng ba mươi linh thạch.',
      choices: [
        {
          key: 'c:0',
          label: 'Mở sổ ghi rõ giá vốn hai mươi tám, chỉ lấy hai đồng công chở',
          ok: true,
          msg: 'Cả chợ truyền tai nhau chữ tín của ngươi, hai thương hội lớn tự tìm tới ký khế ước dài hạn. Tố Bàn Quân gật đầu: có lúc minh bạch lại là vốn liếng đắt nhất.',
          delta: [24, 0, 0, 0]
        },
        {
          key: 'c:1',
          label: 'Hét giá năm mươi rồi giả vờ giảm xuống ba mươi lăm',
          ok: false,
          msg: 'Họ lặng lẽ bỏ sang sạp khác, ngươi mất mối lớn chỉ vì thói quen mặc cả.',
          delta: [-8, 0, 0, 0]
        },
        {
          key: 'c:2',
          label: 'Tặng không toàn bộ rồi đòi ghi tên lên bia công đức',
          ok: false,
          msg: 'Sự phô trương khiến trưởng môn họ ngại nợ ân tình, từ chối nhận hàng.',
          delta: [-10, 0, 0, 1]
        }
      ]
    },
    {
      name: 'Vô Văn Đạo Nhân',
      title: 'Thủ Tàng Giả',
      habit: 'Thói quen gặp bí tịch là chép sạch từng chữ không sót',
      prompt: 'Lão đặt trước mặt ngươi quyển cổ thư sắp mục nát, chỉ cho phép mang đi đúng một dòng ghi chép.',
      choices: [
        {
          key: 'c:0',
          label: 'Chỉ chép một câu trái ngược hẳn sở học hiện tại của bản thân',
          ok: true,
          msg: 'Chữ cũ trên giấy lập tức tan thành bụi sáng, còn câu trái chiều ấy mở ra góc nhìn mới trong tâm thức ngươi.',
          delta: [16, 1, 1, 0]
        },
        {
          key: 'c:1',
          label: 'Cố viết thật nhỏ để nhồi cả trang mở đầu vào một dòng',
          ok: false,
          msg: 'Mực nhòe thành vệt đen, quyển sách tự đóng sập không cho xem tiếp.',
          delta: [0, 0, 0, 1]
        },
        {
          key: 'c:2',
          label: 'Chép câu khẩu quyết quen thuộc nhất để khỏi quên',
          ok: false,
          msg: 'Giữ cái đã biết thì cần gì vào tàng thư các. Đạo nhân lặng lẽ thu sách về.',
          delta: [-5, 0, 0, 0]
        }
      ]
    },
    {
      name: 'Hấp Tinh Lão',
      title: 'Khí Tu',
      habit: 'Thói quen gồng đan điền hút tụ linh khí không nhả',
      prompt: 'Trong động linh mạch bạo phát, kinh mạch ngươi căng phồng như sắp nứt dưới áp suất.',
      choices: [
        {
          key: 'c:0',
          label: 'Mở lòng bàn tay xả ngược ba phần linh lực ra vách đá',
          ok: true,
          msg: 'Dòng khí thông suốt từ đầu tới chân, phần còn lại tự kết tinh thuần khiết hơn hẳn. Hấp Tinh Lão vỗ tay: biết xả bớt mới chứa được biển lớn.',
          delta: [15, 0, 2, 0]
        },
        {
          key: 'c:1',
          label: 'Nén chặt đan điền cố nuốt trọn luồng linh mạch',
          ok: false,
          msg: 'Kinh mạch nghẽn tắc, ngươi phải ngồi điều tức mất trọn một năm.',
          delta: [0, 0, 0, 1]
        },
        {
          key: 'c:2',
          label: 'Đóng kín toàn bộ lỗ chân lông không cho khí vào nữa',
          ok: false,
          msg: 'Khí ngoài dội đập làm ngươi bật ngửa, mất sạch cơ hội hấp thu.',
          delta: [-8, 0, 0, 0]
        }
      ]
    }
  ];

  const PAIRS_270 = [
    {
      ancestor: 'Cổ Dực Tộc',
      a: { name: 'Nhật Dực Cáo', trait: 'Chỉ mở mắt dò đường khi nắng gắt ban trưa' },
      b: { name: 'Dạ Quang Hồ', trait: 'Mù mắt giữa nắng nhưng thấy rõ hơi đá lúc nửa đêm' },
      spots: [
        {
          place: 'Đỉnh Phơi Nắng giữa ngọ',
          clue: 'Ánh nắng chói chang hắt xuống phiến thạch anh, mọi cái bóng biến mất.',
          need: 'a',
          okMsg: 'Nhật Dực Cáo nheo mắt nhìn tia phản quang, dẫn ngươi vượt vách đá trắng an toàn.',
          badMsg: 'Dạ Quang Hồ lóa mắt trượt chân trên đá nóng, ngươi phải tốn sức dìu nó qua.'
        },
        {
          place: 'Hầm Rễ Cây lúc canh ba',
          clue: 'Bóng tối đặc quánh nuốt sạch ánh đuốc, gió lạnh thổi ngược từ khe đất.',
          need: 'b',
          okMsg: 'Dạ Quang Hồ đánh hơi tia ẩm lạnh, luồn thẳng qua rễ cổ thụ tìm ra lối ra.',
          badMsg: 'Nhật Dực Cáo co rúm trong bóng tối, ngươi mất nửa buổi mò mẫm.'
        }
      ],
      reward: [16, 1, 1, 0]
    },
    {
      ancestor: 'Băng Hỏa Quy Tộc',
      a: { name: 'Xích Lân Quy', trait: 'Lội dòng dung nham, sợ nước lạnh buốt' },
      b: { name: 'Hàn Giáp Quy', trait: 'Bơi dưới sông băng, gặp khí nóng liền rụt mai' },
      spots: [
        {
          place: 'Suối Tro Sôi',
          clue: 'Bùn đỏ bốc hơi nóng rát, đá cuội nứt ra từng vệt lửa.',
          need: 'a',
          okMsg: 'Xích Lân Quy đạp vảy đỏ rẽ lớp tro nóng, mở đường sang bờ bên kia.',
          badMsg: 'Hàn Giáp Quy rụt đầu vào mai vì hơi nóng, không nhúc nhích nổi.'
        },
        {
          place: 'Ghềnh Băng Ngầm',
          clue: 'Nước suối đóng váng sương trắng, chạm vào liền đóng đá.',
          need: 'b',
          okMsg: 'Hàn Giáp Quy chở ngươi trượt êm trên mặt băng mỏng không một vết nứt.',
          badMsg: 'Xích Lân Quy bị lạnh cóng tứ chi, phải tốn linh thạch sưởi ấm mới đi tiếp.'
        }
      ],
      reward: [14, 2, 0, 0]
    },
    {
      ancestor: 'Phong Thạch Tước Tộc',
      a: { name: 'Nghịch Phong Yến', trait: 'Càng gió bão mạnh càng bay thẳng, tĩnh gió lại mất hướng' },
      b: { name: 'Lặng Thạch Cưu', trait: 'Chỉ nghe được tiếng đá rỗng khi trời lặng gió' },
      spots: [
        {
          place: 'Hẻm Cuồng Phong',
          clue: 'Gió hú rít qua khe núi, bụi đá bay mù mịt không thấy đường.',
          need: 'a',
          okMsg: 'Nghịch Phong Yến rẽ luồng gió xoáy, chỉ đúng khe đá khuất sau cơn lốc.',
          badMsg: 'Lặng Thạch Cưu bị tiếng gió át mất thính giác, bay lạc vòng quanh.'
        },
        {
          place: 'Thạch Thất Không Gió',
          clue: 'Không khí đứng im như ao tù, sau bảy bức tường đá chỉ có một bức rỗng.',
          need: 'b',
          okMsg: 'Lặng Thạch Cưu gõ mỏ nhẹ lên tường, nghe tiếng vọng tìm ngay cửa mật.',
          badMsg: 'Nghịch Phong Yến mất đà trong phòng kín, đập cánh loạn xạ.'
        }
      ],
      reward: [18, 1, 0, 0]
    },
    {
      ancestor: 'Thấp Cao Viên Tộc',
      a: { name: 'Vân Tiêu Hầu', trait: 'Chuyền ngọn cây cao, ghét đặt chân xuống sình lầy' },
      b: { name: 'Nê Đầm Miêu', trait: 'Lội bùn sình nhận biết hố sụt, sợ leo cành cao' },
      spots: [
        {
          place: 'Đầm Bùn Cỏ Lác',
          clue: 'Mặt đầm phẳng lặng nhưng dưới lớp bèo đầy hố sụt không đáy.',
          need: 'b',
          okMsg: 'Nê Đầm Miêu giẫm nhẹ từng mô đất cứng, dẫn ngươi vượt đầm không dính bùn.',
          badMsg: 'Vân Tiêu Hầu không chịu xuống đất, phóng nhầm vào bụi lau sụt lún.'
        },
        {
          place: 'Rừng Tùng Ngàn Trượng',
          clue: 'Dưới gốc toàn gai độc, chỉ có thể đi qua mạng dây leo trên ngọn cây.',
          need: 'a',
          okMsg: 'Vân Tiêu Hầu tung mình kéo dây mây, đưa ngươi qua tán rừng nhẹ tênh.',
          badMsg: 'Nê Đầm Miêu bám chặt gốc cây run rẩy, không dám leo lên cao.'
        }
      ],
      reward: [14, 0, 2, 0]
    },
    {
      ancestor: 'Tĩnh Động Lộc Tộc',
      a: { name: 'Tĩnh Ảnh Lộc', trait: 'Chỉ thấy lối ảo ảnh khi đứng im không nhúc nhích' },
      b: { name: 'Phi Bước Linh', trait: 'Phải chạy nước rút mới giữ được cầu sương khỏi tan' },
      spots: [
        {
          place: 'Rừng Gương Sương Mù',
          clue: 'Bảy lối rẽ thay đổi mỗi khi có tiếng bước chân động.',
          need: 'a',
          okMsg: 'Tĩnh Ảnh Lộc đứng bất động nửa khắc, đợi sương tan lộ ra con đường thật.',
          badMsg: 'Phi Bước Linh chạy vội làm gương sương vỡ vụn, lối đi xoay vòng lại chỗ cũ.'
        },
        {
          place: 'Cầu Mây Sắp Đứt',
          clue: 'Sương dưới chân đang rã ra từng mảng, chậm một nhịp là rơi xuống vực.',
          need: 'b',
          okMsg: 'Phi Bước Linh tung vó như chớp, kéo ngươi sang bờ bên kia trước khi cầu tan.',
          badMsg: 'Tĩnh Ảnh Lộc cứ đứng yên quan sát khiến mặt cầu sụt mất nửa đoạn.'
        }
      ],
      reward: [16, 0, 1, 0]
    },
    {
      ancestor: 'Khô Thủy Xà Tộc',
      a: { name: 'Sa Mạc Bích Xà', trait: 'Ngửi thấy mạch nước ngầm dưới cát khô' },
      b: { name: 'Vũ Lâm Thanh Xà', trait: 'Chỉ dẫn đường khi trời đổ mưa rào rửa sạch mùi' },
      spots: [
        {
          place: 'Bãi Cát Trắng Khô Cháy',
          clue: 'Không một giọt sương, người thường đi ba dặm là kiệt nước.',
          need: 'a',
          okMsg: 'Sa Mạc Bích Xà trườn theo vệt cát mát, đào đúng mạch nước ngọt dưới cồn.',
          badMsg: 'Vũ Lâm Thanh Xà khô vảy, cuộn tròn không thể dò hướng.'
        },
        {
          place: 'Rừng Mưa Trút Nước',
          clue: 'Mưa xối xả xóa sạch dấu chân và mùi thú dữ trong thung lũng.',
          need: 'b',
          okMsg: 'Vũ Lâm Thanh Xà nương theo độ rung giọt mưa trên lá, tránh gọn bầy rết độc.',
          badMsg: 'Sa Mạc Bích Xà sặc nước mưa, bò lạc vào vũng lầy.'
        }
      ],
      reward: [12, 0, 2, 0]
    },
    {
      ancestor: 'Kim Mộc Giáp Tộc',
      a: { name: 'Thực Thiết Tê', trait: 'Đánh hơi mỏ quặng sắt và bẫy cơ quan bằng đồng' },
      b: { name: 'Thưởng Mộc Thú', trait: 'Nhận biết cây cổ thụ rỗng thân và độc thảo' },
      spots: [
        {
          place: 'Hành Lang Cơ Quan Cổ',
          clue: 'Nền lát đá xanh ẩn đầy dây đồng và mũi tên sắt chờ bật.',
          need: 'a',
          okMsg: 'Thực Thiết Tê gõ sừng xuống từng phiến đá có lõi đồng, tránh toàn bộ bẫy ngầm.',
          badMsg: 'Thưởng Mộc Thú không ngửi ra mùi sắt nguội, suýt chạm dây kích hoạt.'
        },
        {
          place: 'Vườn Cây Ăn Thịt',
          clue: 'Hương hoa ngọt lịm che giấu những gốc cây biết khép cành.',
          need: 'b',
          okMsg: 'Thưởng Mộc Thú nhai lá giải hương, chỉ đúng đường giữa những thân cây đang ngủ.',
          badMsg: 'Thực Thiết Tê húc bừa làm dây leo siết chặt bốn chân.'
        }
      ],
      reward: [14, 2, 1, 0]
    },
    {
      ancestor: 'Thanh Trọc Ngư Tộc',
      a: { name: 'Minh Thủy Lý', trait: 'Chỉ bơi ở tầng nước trong soi đáy, sợ bùn đục' },
      b: { name: 'Huyền Nê Ngư', trait: 'Phát sáng trong nước đục, chói mắt ở hồ trong' },
      spots: [
        {
          place: 'Hồ Ngọc Trong Vắt',
          clue: 'Nước trong như gương nhưng đáy hồ đầy lưới tơ vô hình.',
          need: 'a',
          okMsg: 'Minh Thủy Lý nhìn thấu sợi tơ phản chiếu ánh trời, lượn qua khe hở dễ dàng.',
          badMsg: 'Huyền Nê Ngư lóa mắt dưới nắng xuyên đáy hồ, đâm thẳng vào lưới.'
        },
        {
          place: 'Cống Ngầm Bùn Đen',
          clue: 'Nước đặc quánh màu mực tàu, ánh đèn lồng không rọi quá nửa thước.',
          need: 'b',
          okMsg: 'Huyền Nê Ngư bật râu phát sáng xanh lục, soi đường qua cống ngầm.',
          badMsg: 'Minh Thủy Lý sặc bùn đục, nổi ngửa bụng phải vội vớt lên.'
        }
      ],
      reward: [16, 0, 1, 0]
    },
    {
      ancestor: 'Vị Giác Thử Tộc',
      a: { name: 'Cam Lộ Thử', trait: 'Nhận biết nước ngọt linh tuyền, sợ mùi đắng chát' },
      b: { name: 'Khổ Thảo Thử', trait: 'Gặm rễ thuốc đắng để chỉ đường thoát khỏi chướng khí' },
      spots: [
        {
          place: 'Động Sáu Giếng Nguồn',
          clue: 'Năm giếng chứa độc vô sắc, chỉ một giếng ngọt lành chảy thông ra ngoài.',
          need: 'a',
          okMsg: 'Cam Lộ Thử chấm râu thử nước, nhảy thẳng vào mạch nước ngọt dẫn ra cửa hang.',
          badMsg: 'Khổ Thảo Thử chê nước nhạt, chạy loạn làm ngươi mất dấu.'
        },
        {
          place: 'Thung Lũng Sương Đắng',
          clue: 'Khói tím bốc lên cay xè mũi, chỉ cây thuốc đắng mọc dọc đường sống.',
          need: 'b',
          okMsg: 'Khổ Thảo Thử men theo dãy cây hoàng liên đắng ngắt đưa ngươi thoát chướng khí.',
          badMsg: 'Cam Lộ Thử choáng váng vì mùi hăng, cuộn tròn trong tay áo.'
        }
      ],
      reward: [12, 0, 2, 0]
    },
    {
      ancestor: 'Thanh Âm Trùng Tộc',
      a: { name: 'Chung Minh Thiền', trait: 'Hát hòa nhịp với tiếng chuông cổ để mở cửa đá' },
      b: { name: 'Vô Thanh Nga', trait: 'Hấp thụ mọi tiếng động, đi qua bẫy chuông báo động' },
      spots: [
        {
          place: 'Phòng Chuông Báo Động',
          clue: 'Hàng trăm chuông nhỏ treo dày đặc, khẽ vang một tiếng là sập cửa.',
          need: 'b',
          okMsg: 'Vô Thanh Nga rải phấn cánh nuốt âm, giúp ngươi đi xuyên qua rừng chuông êm ru.',
          badMsg: 'Chung Minh Thiền cất tiếng gáy làm cả phòng chuông rung ầm ầm.'
        },
        {
          place: 'Cổng Đá Cộng Hưởng',
          clue: 'Cửa đá khắc khóa âm luật, cần đúng cao độ mới chịu nhả chốt.',
          need: 'a',
          okMsg: 'Chung Minh Thiền rung cánh đúng cung Vũ, chốt đá tự tách đôi.',
          badMsg: 'Vô Thanh Nga làm âm thanh tắt lịm, cổng đá đứng trơ không nhúc nhích.'
        }
      ],
      reward: [18, 1, 0, 0]
    },
    {
      ancestor: 'Lôi Vân Khuyển Tộc',
      a: { name: 'Tích Lịch Khuyển', trait: 'Hút sét trên đỉnh cao, hoảng sợ khi đi qua vùng tĩnh lặng' },
      b: { name: 'Thổ Trầm Ngao', trait: 'Truyền chấn động xuống đất tìm hang ẩn, sợ sét đánh' },
      spots: [
        {
          place: 'Sống Núi Gọi Sét',
          clue: 'Mây đen sà sát đỉnh đầu, tia sét đánh xuống ba nhịp một lần.',
          need: 'a',
          okMsg: 'Tích Lịch Khuyển ngửa cổ nuốt tia chớp lạc, dẫn ngươi vượt sống núi bình yên.',
          badMsg: 'Thổ Trầm Ngao cụp đuôi nằm bẹp vì tiếng sấm, không chịu bước.'
        },
        {
          place: 'Bãi Đá Phẳng Lặng',
          clue: 'Mặt đất phẳng lì nhưng dưới lớp đá vôi giấu hầm thông sang chân núi.',
          need: 'b',
          okMsg: 'Thổ Trầm Ngao giậm chân dò âm rỗng, đào đúng nắp hầm bí mật.',
          badMsg: 'Tích Lịch Khuyển chạy lung tung tìm tia lửa điện, làm mất dấu hầm.'
        }
      ],
      reward: [16, 2, 0, 0]
    },
    {
      ancestor: 'Hương Thần Điệp Tộc',
      a: { name: 'Bách Hoa Điệp', trait: 'Theo hương phấn hoa ban ngày, lạc lối khi trời mưa đêm' },
      b: { name: 'Hủ Diệp Nga', trait: 'Theo mùi lá mục và nấm đêm, chùn bước giữa vườn hoa thơm' },
      spots: [
        {
          place: 'Vườn Trăm Hoa Dẫn Hồn',
          clue: 'Hương hoa gây ngủ ngào ngạt, chỉ có một luồng phấn sạch dẫn lối ra.',
          need: 'a',
          okMsg: 'Bách Hoa Điệp phân biệt đúng luồng phấn thanh, bay vẽ đường thoát khỏi mê trận.',
          badMsg: 'Hủ Diệp Nga say phấn hoa ngã xuống cỏ.'
        },
        {
          place: 'Rừng Nấm Đêm Mục',
          clue: 'Không hoa không nắng, thảm lá mục dày che lấp lối mòn cổ.',
          need: 'b',
          okMsg: 'Hủ Diệp Nga men theo mùi gỗ mục trăm năm chỉ đúng cây cầu đá cũ.',
          badMsg: 'Bách Hoa Điệp không tìm thấy một cánh hoa nào, đậu yên trên mũ ngươi.'
        }
      ],
      reward: [14, 0, 2, 0]
    }
  ];

  const SETS_271 = [
    {
      name: 'Bộ Tứ Tượng Tàn Kiếm',
      items: [
        { name: 'Thanh Long Mũi Nhọn', curse: 'Gỡ nguyền mù mắt sương', lose: 'Mất kỹ năng Đâm Xuyên', style: 'Thủ Bền' },
        { name: 'Bạch Hổ Vỏ Sắt', curse: 'Gỡ nguyền nặng vai chậm bước', lose: 'Mất kỹ năng Hộ Thân Đỡ Đòn', style: 'Đánh Nhanh' },
        { name: 'Chu Tước Chuôi Lửa', curse: 'Gỡ nguyền bỏng kinh mạch', lose: 'Mất kỹ năng Thiêu Khí', style: 'Kiểm Soát' },
        { name: 'Huyền Vũ Đeo Lưng', curse: 'Gỡ nguyền đóng băng chân', lose: 'Mất kỹ năng Phản Chấn', style: 'Đánh Nhanh' }
      ],
      styles: ['Đánh Nhanh', 'Thủ Bền', 'Kiểm Soát']
    },
    {
      name: 'Bộ Tứ Âm Cổ Đàn',
      items: [
        { name: 'Dây Băng Tơ', curse: 'Gỡ nguyền đứt gân tay', lose: 'Mất khúc Sóng Lạnh', style: 'Ám Sát' },
        { name: 'Phím Ngọc Đen', curse: 'Gỡ nguyền ù tai mất nhịp', lose: 'Mất khúc Phá Giáp', style: 'Hỗ Trợ' },
        { name: 'Thùng Gỗ Ngô Đồng', curse: 'Gỡ nguyền trầm cảm mê hồn', lose: 'Mất khúc Trấn Áp', style: 'Ám Sát' },
        { name: 'Chốt Đồng Vàng', curse: 'Gỡ nguyền lệch âm tán khí', lose: 'Mất khúc Hồi Khí', style: 'Hỗ Trợ' }
      ],
      styles: ['Ám Sát', 'Hỗ Trợ', 'Trực Diện']
    },
    {
      name: 'Bộ Tứ Đỉnh Luyện Hồn',
      items: [
        { name: 'Nắp Đồng Ba Tai', curse: 'Gỡ nguyền nghẹt khói độc', lose: 'Mất chiêu Ép Khí', style: 'Đánh Nhanh' },
        { name: 'Chân Vạc Đá Hỏa', curse: 'Gỡ nguyền sập bộ pháp', lose: 'Mất chiêu Trụ Trận', style: 'Áp Chế' },
        { name: 'Muôi Bạc Gạn Tro', curse: 'Gỡ nguyền lẫn tạp khí', lose: 'Mất chiêu Hút Tinh', style: 'Đánh Nhanh' },
        { name: 'Vòng Xích Giữ Lò', curse: 'Gỡ nguyền trói tay chân', lose: 'Mất chiêu Khóa Địch', style: 'Thủ Bền' }
      ],
      styles: ['Đánh Nhanh', 'Thủ Bền', 'Áp Chế']
    },
    {
      name: 'Bộ Tứ Phù Hành Giả',
      items: [
        { name: 'Bút Lông Sói', curse: 'Gỡ nguyền run tay vẽ lệch', lose: 'Mất phù Tốc Họa', style: 'Phòng Thủ' },
        { name: 'Nghiên Đá Mực Đỏ', curse: 'Gỡ nguyền khô cạn huyết khí', lose: 'Mất phù Độc Bạo', style: 'Thân Pháp' },
        { name: 'Giấy Vàng Cổ Thụ', curse: 'Gỡ nguyền rách lá chắn', lose: 'Mất phù Hộ Phù', style: 'Thân Pháp' },
        { name: 'Ấn Gỗ Đào Sét', curse: 'Gỡ nguyền tà ma ám bóng', lose: 'Mất phù Trừ Tà', style: 'Phòng Thủ' }
      ],
      styles: ['Thân Pháp', 'Phòng Thủ', 'Bạo Công']
    },
    {
      name: 'Bộ Tứ Thú Ngọc Bội',
      items: [
        { name: 'Ngọc Hươu Trắng', curse: 'Gỡ nguyền bước nặng như chì', lose: 'Mất bước Tật Phong', style: 'Cận Chiến' },
        { name: 'Ngọc Rùa Đen', curse: 'Gỡ nguyền giáp vỡ giữa trận', lose: 'Mất chiêu Mai Đá', style: 'Đánh Xa' },
        { name: 'Ngọc Ưng Xám', curse: 'Gỡ nguyền mờ mắt đêm', lose: 'Mất chiêu Nhắm Xa', style: 'Cận Chiến' },
        { name: 'Ngọc Rắn Lục', curse: 'Gỡ nguyền thấm độc vào tim', lose: 'Mất chiêu Độc Châm', style: 'Đánh Xa' }
      ],
      styles: ['Cận Chiến', 'Đánh Xa', 'Thủ Bền']
    },
    {
      name: 'Bộ Tứ Hải Châu Trận',
      items: [
        { name: 'Châu Bọt Sóng', curse: 'Gỡ nguyền ngạt thở dưới nước', lose: 'Mất chiêu Đẩy Sóng', style: 'Bạo Công' },
        { name: 'Châu Mắt Bão', curse: 'Gỡ nguyền xoay mòng mất hướng', lose: 'Mất chiêu Hút Xoáy', style: 'Thủ Bền' },
        { name: 'Châu San Hô Đỏ', curse: 'Gỡ nguyền chảy máu không cầm', lose: 'Mất chiêu Gai Độc', style: 'Bạo Công' },
        { name: 'Châu Đá Đáy Biển', curse: 'Gỡ nguyền chìm xuống bùn sâu', lose: 'Mất chiêu Đè Nặng', style: 'Thân Pháp' }
      ],
      styles: ['Bạo Công', 'Thân Pháp', 'Thủ Bền']
    },
    {
      name: 'Bộ Tứ Bút Đạo Đồ',
      items: [
        { name: 'Thước Gỗ Đo Trời', curse: 'Gỡ nguyền sai cự ly chiêu', lose: 'Mất chiêu Cắt Không', style: 'Khống Chế' },
        { name: 'La Bàn Bát Quái', curse: 'Gỡ nguyền lạc phương trong sương', lose: 'Mất chiêu Đổi Vị', style: 'Trực Diện' },
        { name: 'Gương Đồng Soi Bóng', curse: 'Gỡ nguyền hoa mắt phân thân', lose: 'Mất chiêu Phản Quang', style: 'Khống Chế' },
        { name: 'Chuông Gió Bốn Góc', curse: 'Gỡ nguyền ngủ mê giữa trận', lose: 'Mất chiêu Trấn Tâm', style: 'Trực Diện' }
      ],
      styles: ['Khống Chế', 'Trực Diện', 'Ám Sát']
    },
    {
      name: 'Bộ Tứ Chùy Lôi Động',
      items: [
        { name: 'Đầu Chùy Búa Sét', curse: 'Gỡ nguyền tê liệt cánh tay', lose: 'Mất chiêu Nện Sấm', style: 'Linh Hoạt' },
        { name: 'Cán Gỗ Sét Đánh', curse: 'Gỡ nguyền phản lôi cháy ngực', lose: 'Mất chiêu Dẫn Điện', style: 'Phá Giáp' },
        { name: 'Dây Lụa Bọc Tay', curse: 'Gỡ nguyền trượt vũ khí', lose: 'Mất chiêu Quăng Chùy', style: 'Phá Giáp' },
        { name: 'Vòng Đồng Tiêu Lôi', curse: 'Gỡ nguyền nổ khí đan điền', lose: 'Mất chiêu Tụ Lôi', style: 'Linh Hoạt' }
      ],
      styles: ['Linh Hoạt', 'Phá Giáp', 'Thủ Bền']
    }
  ];

  const REGIONS_272 = [
    {
      region: 'Bến Đá Vôi',
      cases: [
        {
          patient: 'Lão Ngư Ông ho khan',
          symptom: 'Môi tím, ho ra bọt trắng và run tay mỗi sáng.',
          cause: 'water',
          signs: [
            'Mạch đập chậm đều, không có hàn khí tím ở móng tay.',
            'Nồi nước đun giếng làng đóng lớp cặn chì trắng dưới đáy.',
            'Ông chưa từng uống đan dược tu tiên nào trong đời.'
          ]
        },
        {
          patient: 'Thợ Đập Đá phát sốt',
          symptom: 'Mặt đỏ bừng, khát nước liên tục và nói sảng ban đêm.',
          cause: 'demon',
          signs: [
            'Sau gáy có vết trầy lạnh buốt không rỉ máu.',
            'Nước giếng trong sạch, cả nhà uống chung không ai sốt.',
            'Mùi tro tanh thoảng ra mỗi lần bệnh nhân thở gấp.'
          ]
        },
        {
          patient: 'Thiếu Nữ Luyện Khí sưng phù',
          symptom: 'Hai chân phù nhẹ, mắt vàng và tức ngực khi ngồi thiền.',
          cause: 'pill',
          signs: [
            'Dưới gối còn nửa lọ Dưỡng Khí Đan rẻ tiền mua ở chợ đêm.',
            'Giếng nước nhà sạch, hàng xóm đều khỏe mạnh.',
            'Đầu lưỡi đóng màng đắng màu gỉ đồng đúng vị tạp dược.'
          ]
        },
        {
          patient: 'Đứa Trẻ Vớt Rong run rẩy',
          symptom: 'Co giật nhẹ sau bữa tối, đau quặn bụng quanh rốn.',
          cause: 'water',
          signs: [
            'Bụng ấm bình thường, không có vết tà khí hay sưng hạch.',
            'Suối đầu nguồn vừa chảy qua bãi thải quặng đồng sau trận mưa.',
            'Cả hai con vịt uống nước mương cùng buổi chiều đều lả đi.'
          ]
        }
      ]
    },
    {
      region: 'Thung Lũng Sương Đỏ',
      cases: [
        {
          patient: 'Thợ Săn Ho Ra Máu Bầm',
          symptom: 'Ho khan, tức ngực và mất ngủ ba đêm liền.',
          cause: 'demon',
          signs: [
            'Vết bầm quanh cổ tay hình dấu ngón tay lạnh ngắt.',
            'Nước suối trên lán thử với kim bạc không đổi màu.',
            'Chuông đồng treo cửa kêu rè mỗi lúc người bệnh trở mình.'
          ]
        },
        {
          patient: 'Tán Tu Mất Tiếng Nói',
          symptom: 'Cổ họng khô rát, giọng khàn đặc và nổi mẩn đỏ ở ngực.',
          cause: 'pill',
          signs: [
            'Túi áo còn vỏ giấy gói Tụ Hỏa Đan quá hạn bốc mùi hắc.',
            'Mạch đập nóng gấp nhưng không có âm hàn ngoại nhập.',
            'Nước uống đựng trong bình riêng lấy từ tuyết tan trên đỉnh.'
          ]
        },
        {
          patient: 'Bà Lão Trồng Dâu Mờ Mắt',
          symptom: 'Mắt kéo mây trắng, tê đầu ngón tay và hay chóng mặt.',
          cause: 'water',
          signs: [
            'Máng tre dẫn nước thấm nhựa cây sơn độc mọc ven bờ suối.',
            'Không dùng bất kỳ viên đan hay bột thuốc nào.',
            'Vải nhúng nước giếng nhà phơi khô ngả màu xám đục.'
          ]
        },
        {
          patient: 'Đao Khách Ngủ Li Bì',
          symptom: 'Ngủ mê mệt ban ngày, mồ hôi lạnh đổ ướt áo.',
          cause: 'pill',
          signs: [
            'Hắn vừa nuốt hai viên Cầm Huyết Đan trộn rễ ma túy để ép lành vết thương.',
            'Không có dấu vết yêu khí quanh vết sẹo.',
            'Đồng đội dùng chung bi đông nước không hề buồn ngủ.'
          ]
        }
      ]
    },
    {
      region: 'Trấn Mây Mù',
      cases: [
        {
          patient: 'Thư Sinh Run Chữ',
          symptom: 'Tay run không cầm nổi bút, tim đập loạn nhịp.',
          cause: 'water',
          signs: [
            'Ấm trà pha từ nước mưa đọng trên mái ngói quét chì cũ.',
            'Thư phòng yên tĩnh, không dấu tích tà vật hay bùa chú.',
            'Con mèo liếm nước đĩa thừa cũng bỏ ăn.'
          ]
        },
        {
          patient: 'Phu Xe Đêm Lạnh Cóng',
          symptom: 'Giữa trưa nắng vẫn đắp ba lớp chăn và răng đánh lập cập.',
          cause: 'demon',
          signs: [
            'Hơi thở phả ra làn khói xám tan chậm trong phòng kín.',
            'Đêm qua xe chạy ngang miếu đổ có bóng trắng nhảy lên mui.',
            'Chưa từng đụng tới đan dược hay rượu thuốc.'
          ]
        },
        {
          patient: 'Môn Đồ Đau Nhói Đan Điền',
          symptom: 'Đan điền nóng rực như kim châm, mạch chạy dội ngược.',
          cause: 'pill',
          signs: [
            'Uống liền ba viên Phá Cảnh Đan khi căn cơ chưa vững.',
            'Nước uống trong tông môn lấy từ linh tuyền đã lọc.',
            'Không có vết bầm hay khí lạnh ngoại lai.'
          ]
        },
        {
          patient: 'Chủ Quán Trà Đắng Miệng',
          symptom: 'Ăn món nào cũng thấy đắng, da mặt sạm đen từng mảng.',
          cause: 'water',
          signs: [
            'Giếng sau bếp đào trúng mạch lưu huỳnh ngầm mới mở sau động đất.',
            'Chính lão pha trà uống nhiều nhất nên phát bệnh nặng nhất.',
            'Cửa tiệm treo bùa bình an còn nguyên linh quang.'
          ]
        }
      ]
    },
    {
      region: 'Chợ Đá Đen',
      cases: [
        {
          patient: 'Thợ Rèn Ảo Giác',
          symptom: 'Mắt đỏ ngầu, luôn nghe tiếng thì thầm từ lò than.',
          cause: 'demon',
          signs: [
            'Một mảnh xương thú khắc chú lẫn trong đống than đá vừa mua.',
            'Nước uống vẫn ngọt, không đổi màu khi thử phèn chua.',
            'Ngọn lửa lò chuyển xanh lục mỗi lúc tiếng thì thầm vang lên.'
          ]
        },
        {
          patient: 'Nữ Hiệp Phát Ban Tím',
          symptom: 'Nổi vết tím dọc cánh tay phải, thở ngắn và vã mồ hôi.',
          cause: 'pill',
          signs: [
            'Vừa bôi cao Tráng Cốt mua vội có chứa bột thạch tín quá liều.',
            'Chỉ cánh tay bôi cao bị tím, vùng khác da dẻ hồng hào.',
            'Chạm vào lá ngải cứu không bị rát bỏng như trúng yêu khí.'
          ]
        },
        {
          patient: 'Người Gác Kho Nôn Mửa',
          symptom: 'Nôn khan sau mỗi bữa cơm, choáng đầu khi đứng dậy.',
          cause: 'water',
          signs: [
            'Thùng nước gỗ cũ mục mọc lớp rêu xanh độc ở khe đáy.',
            'Cơm nấu từ nước thùng này có mùi hăng nhẹ.',
            'Mạch không mang hỏa độc của đan hay hàn khí của yêu.'
          ]
        },
        {
          patient: 'Đạo Đồng Mộng Du',
          symptom: 'Đêm nào cũng đứng dậy đi vòng quanh sân rồi ngã lăn ra ngủ.',
          cause: 'demon',
          signs: [
            'Dưới gầm giường giấu chiếc lục lạc đồng bám tơ nhện âm.',
            'Bàn chân lạnh ngắt và có vết bùn nghĩa địa dù cửa đóng kín.',
            'Sư huynh cùng ăn cùng uống nước một nồi không sao.'
          ]
        }
      ]
    }
  ];

  const CAUSE_RX = {
    water: { label: 'Kê đơn lọc thủy độc (Trục độc nguồn nước)', name: 'Nhiễm độc nguồn nước' },
    demon: { label: 'Kê đơn khu tà an thần (Trừ yêu khí)', name: 'Nhiễm yêu khí' },
    pill: { label: 'Kê đơn giải dược tính (Tác dụng phụ của đan)', name: 'Tác dụng phụ của đan' }
  };

  const MAP_273 = ['Tiền Sảnh', 'Hành Lang Đèn', 'Thư Các', 'Bảo Khố'];

  const OWNERS_273 = [
    {
      name: 'Tĩnh Mặc Chân Nhân',
      rule: 'Ghét tiếng động: mỗi lần phá cửa mạnh, bảo vật lập tức nhảy sang phòng khác; chỉ đi rón rén mới giữ yên kho báu.'
    },
    {
      name: 'Nghịch Quang Chủ Nhân',
      rule: 'Đảo sáng tối: bảo vật chỉ hiện hình khi Hành Lang Đèn bị dập tắt; để đèn sáng sẽ bị gương lừa quay vòng.'
    },
    {
      name: 'Trọng Tín Cổ Tu',
      rule: 'Trừng phạt tham lam: nhặt đồ phụ dọc đường làm khóa chặt Bảo Khố; nhịn lòng tham mới mở được đại rương.'
    },
    {
      name: 'Đảo Ảnh Ma Quân',
      rule: 'Đảo chiều lối đi: một khi đặt dấu ấn phá trận, cửa tiến lại đưa lùi về sau; phải lùi ngược mới chạm được Bảo Khố.'
    },
    {
      name: 'Hàn Độc Phu Nhân',
      rule: 'Khí lạnh lan dần: qua mỗi phòng băng sương tăng dày; phải vận hỏa sưởi ấm trước khi chạm khóa Bảo Khố.'
    },
    {
      name: 'Chú Ngữ Đạo Tôn',
      rule: 'Nhớ thứ tự lễ: phải hành lễ đúng ở ba phòng đầu trước khi mở Bảo Khố, bước vượt cấp sẽ bị đẩy ngược về Tiền Sảnh.'
    }
  ];

  const RUMORS_274 = [
    {
      topic: 'Phiên Trấn Đá Mài',
      goods: ['Đá Mài Kiếm', 'Muối Mỏ', 'Lụa Sống'],
      best: 0,
      sources: [
        { role: 'Người bán', text: 'Kho đá mài ở núi Bắc vừa sạt đường, sáng mai không có hàng mới.', weight: 32, target: 0 },
        { role: 'Người mua', text: 'Hai võ quán lớn vừa tuyển thêm hai mươi đệ tử cần mài kiếm.', weight: 30, target: 0 },
        { role: 'Người chở hàng', text: 'Xe thồ muối vừa quay đầu vì gặp mưa ở đèo Nam.', weight: 23, target: 1 }
      ]
    },
    {
      topic: 'Phiên Bến Đò Cũ',
      goods: ['Nhựa Trám Thuyền', 'Giấy Vàng', 'Bột Sắt'],
      best: 0,
      sources: [
        { role: 'Người bán', text: 'Cả tuần nay bến đóng năm chiếc thuyền mới, thùng nhựa trám cạn đáy.', weight: 34, target: 0 },
        { role: 'Người mua', text: 'Đội thuyền đánh cá hẹn mai tập trung tu sửa vỏ gỗ trước mùa lũ.', weight: 28, target: 0 },
        { role: 'Người chở hàng', text: 'Thấy một gánh giấy vàng đi qua nhưng bán chậm ở đầu chợ.', weight: 22, target: 1 }
      ]
    },
    {
      topic: 'Phiên Núi Khói Lam',
      goods: ['Than Bạch Đàn', 'Mật Ong Rừng', 'Chu Sa'],
      best: 2,
      sources: [
        { role: 'Người bán', text: 'Phường vẽ bùa vừa đặt hết hàng chu sa dự trữ tháng này.', weight: 33, target: 2 },
        { role: 'Người mua', text: 'Tháng bảy âm khí nặng, nhà nào cũng tìm mua bùa bình an.', weight: 29, target: 2 },
        { role: 'Người chở hàng', text: 'Đội đốt than nói lò mới vừa ra mẻ lớn, giá than sắp hạ.', weight: 24, target: 0 }
      ]
    },
    {
      topic: 'Phiên Cổng Thành Tây',
      goods: ['Lá Ngải Khô', 'Dây Thừng Gai', 'Đèn Dầu'],
      best: 1,
      sources: [
        { role: 'Người bán', text: 'Kho dây gai bị ẩm mốc gần nửa sau trận mưa dầm.', weight: 31, target: 1 },
        { role: 'Người mua', text: 'Đoàn thương buôn sắp lên núi cần dây buộc hàng loại dày.', weight: 31, target: 1 },
        { role: 'Người chở hàng', text: 'Lá ngải khô từ làng bên chở về đầy ba xe bò.', weight: 21, target: 0 }
      ]
    },
    {
      topic: 'Phiên Thung Lũng Tuyết',
      goods: ['Gừng Già', 'Băng Tằm Ty', 'Quặng Đồng'],
      best: 0,
      sources: [
        { role: 'Người bán', text: 'Đợt rét sớm làm nhà nào cũng vét sạch gừng già nấu nước uống.', weight: 35, target: 0 },
        { role: 'Người mua', text: 'Các lò nấu rượu thuốc trả giá gấp đôi cho gừng núi.', weight: 27, target: 0 },
        { role: 'Người chở hàng', text: 'Đường vào hang quặng đồng vừa thông, xe quặng xuống phố rất đông.', weight: 25, target: 2 }
      ]
    },
    {
      topic: 'Phiên Đầm Bông Lau',
      goods: ['Sậy Đan Chiếu', 'Cá Khô', 'Phèn Chua'],
      best: 2,
      sources: [
        { role: 'Người bán', text: 'Nước lũ làm giếng làng đục ngầu, sạp phèn chua hết veo từ trưa.', weight: 33, target: 2 },
        { role: 'Người mua', text: 'Mỗi hộ dân đang tìm mua hai cân phèn lọc nước sinh hoạt.', weight: 30, target: 2 },
        { role: 'Người chở hàng', text: 'Thuyền cá khô cập bến nhiều hơn thường ngày.', weight: 20, target: 1 }
      ]
    },
    {
      topic: 'Phiên Lò Rèn Mới',
      goods: ['Đá Bọt Đánh Bóng', 'Da Trâu Thuộc', 'Mỡ Bò'],
      best: 1,
      sources: [
        { role: 'Người bán', text: 'Thợ làm bễ lò đang thiếu da trâu thuộc vá ống thổi gió.', weight: 32, target: 1 },
        { role: 'Người mua', text: 'Xưởng giáp binh vừa nhận đơn lớn, cần da trâu làm dây buộc.', weight: 28, target: 1 },
        { role: 'Người chở hàng', text: 'Mỡ bò chở từ đồng bằng tới vẫn còn ế hai thùng.', weight: 22, target: 2 }
      ]
    },
    {
      topic: 'Phiên Rừng Dược Thảo',
      goods: ['Bình Sứ Kín Nắp', 'Rễ Cam Thảo', 'Hương Trầm'],
      best: 0,
      sources: [
        { role: 'Người bán', text: 'Lò gốm bị nứt vòm, tháng này không ra nổi một mẻ bình sứ nào.', weight: 34, target: 0 },
        { role: 'Người mua', text: 'Đan sư thu hái xong đợt thuốc thu nhưng không có bình đựng kín hơi.', weight: 31, target: 0 },
        { role: 'Người chở hàng', text: 'Gùi cam thảo đầy ắp khắp chợ, giá hạ một nửa.', weight: 23, target: 1 }
      ]
    },
    {
      topic: 'Phiên Ải Đá Xám',
      goods: ['Cỏ Khô Nuôi Ngựa', 'Móng Sắt', 'Rượu Gạo'],
      best: 1,
      sources: [
        { role: 'Người bán', text: 'Đoàn kỵ binh tuần ải mòn sạch móng sắt sau đoạn đường đá dăm.', weight: 30, target: 1 },
        { role: 'Người mua', text: 'Trạm dịch vừa treo thưởng cho ai giao đủ trăm bộ móng sắt sớm nhất.', weight: 33, target: 1 },
        { role: 'Người chở hàng', text: 'Xe cỏ khô chở từ thảo nguyên về xếp cao như núi ở cổng Đông.', weight: 24, target: 0 }
      ]
    },
    {
      topic: 'Phiên Sân Đấu Giá Nhỏ',
      goods: ['Hộp Gỗ Trắc', 'Mực Tàu', 'Gương Đồng'],
      best: 0,
      sources: [
        { role: 'Người bán', text: 'Khách đấu giá ngại mang pháp khí trần về nhà, tìm mua hộp gỗ kín.', weight: 31, target: 0 },
        { role: 'Người mua', text: 'Ba hội buôn vừa mua cổ vật nhưng thiếu hộp lót nhung.', weight: 32, target: 0 },
        { role: 'Người chở hàng', text: 'Sạp gương đồng hôm qua bán chậm, còn nguyên hai hòm.', weight: 21, target: 2 }
      ]
    }
  ];

  const BOOKS_275 = [
    {
      title: 'Tàn Kiếm Lục',
      variants: {
        smith: 'hãy nghe sống kiếm rung. Nương lúc thép bật lại, lật lưỡi kiếm lướt ngang.',
        healer: 'hãy giữ khuỷu tay mềm qua một nhịp mạch rồi dẫn mũi kiếm thấp xuống.',
        alchemist: 'hãy thu luồng hỏa khí ở đầu kiếm về chuôi, để hơi nóng nâng kiếm chếch lên.',
        ferryman: 'hãy nghiêng mặt kiếm như mái chèo rẽ nước, mượn gió đẩy lưỡi thép ra ngoài.',
        carver: 'hãy giữ chuôi làm trục như chốt cửa, để mũi thép vẽ nửa vòng cung.'
      },
      author: 'Cố Kiếm Tử',
      oldPrefix: '“Kiếm chưa xuất vỏ, khí đã định trước ba phần; nhưng khi mũi thép chạm gió ngược…”',
      missingHint: 'Thiếu chương IX: Cách chuyển hướng giữa đòn.',
      authorEnding: '“…thì thu lực về cổ tay, lấy bước chân xoay chuyển làm đường kiếm thứ hai.”',
      reward:[18,0,0],authorEffect: 'Kiếm Chiêu Hồi Phong (+18 linh thạch)'
    },
    {
      title: 'Bách Thảo Khuyết Chương',
      variants: {
        smith: 'hãy đánh thức linh hỏa nơi đe đồng, giữ một đốm sáng trong lò đến bình minh.',
        healer: 'hãy thả một sợi linh tơ vào mạch đèn, đợi ánh xanh trở lại mới thu tay.',
        alchemist: 'hãy hạ lửa dưới đỉnh để giữ giọt sương hoàn hồn cuối cùng trên nắp.',
        ferryman: 'hãy chèo thuyền giấy đón hồn qua bến mộng trước khi sương tan.',
        carver: 'hãy khắc tên người lên thẻ gỗ đào để hồn nhận lối về.'
      },
      author: 'Lục Dược Bà',
      oldPrefix: '“Lấy rễ hàn hòa lá ôn trong nước mưa đầu hạ; riêng lúc bệnh nhân tắt mạch…”',
      missingHint: 'Thiếu chương VII: Cách giữ hơi tàn trước bình minh.',
      authorEnding: '“…thì ngừng mọi vị bổ, chỉ hơ ấm lòng bàn chân đợi dương khí tự quay lại.”',
      reward:[10,0,2],authorEffect: 'Dược Pháp Giữ Mạch (+2 sen, +10 linh thạch)'
    },
    {
      title: 'Hỏa Đỉnh Dư Ngôn',
      variants: {
        smith: 'hãy gõ chân đỉnh tìm chỗ rung nhất rồi mở van đồng bên ấy cho khí thoát.',
        healer: 'hãy dò mạch lửa dọc thân đỉnh rồi rút kim phong khí ở điểm đang đập dồn.',
        alchemist: 'hãy dẫn hơi thuốc sang bình phụ, đợi mặt đan se lại mới nhóm lửa.',
        ferryman: 'hãy dẫn nước lạnh men theo rãnh xoắn ngoài lò, chừa cửa cho hơi bốc lên.',
        carver: 'hãy tháo chốt mộng ở chân bệ, hạ khay than cho xa đáy lò.'
      },
      author: 'Xích Lô Đạo Nhân',
      oldPrefix: '“Văn hỏa nuôi hương, vũ hỏa ép chất; song đến khắc lò kêu rít như sáo vỡ…”',
      missingHint: 'Thiếu chương VI: Cách cứu lò sắp nổ.',
      authorEnding: '“…thì mở hé khe tro đáy, nhả đúng một phần ba khói trắng ra ngoài.”',
      reward:[12,0,2],authorEffect: 'Đan Quyết Xả Hỏa (+2 sen, +12 linh thạch)'
    },
    {
      title: 'Thủy Lộ Trường Ca',
      variants: {
        smith: 'hãy buông xích sắt bên mạn ngoài để đuôi thuyền xoay khỏi tâm xoáy.',
        healer: 'hãy nghe nhịp nước vỗ vào mạn. Quãng lặng giữa hai nhịp là lúc đẩy thuyền ra.',
        alchemist: 'hãy rắc phấn phù nổi trên mặt sông, theo vệt phấn thoát khỏi vòng xoáy.',
        ferryman: 'hãy xoay mũi đò theo nhánh nước bạc rồi chống sào nơi cát vừa nổi.',
        carver: 'hãy dựng ván lái phụ bằng mộng chéo, ghì thuyền men theo mép nước xiết.'
      },
      author: 'Bạch Đầu Thuyền Công',
      oldPrefix: '“Qua ba ghềnh đá ngầm chớ nhìn sóng trắng; tới khúc sông đổi màu bùn đỏ…”',
      missingHint: 'Thiếu chương V: Cách vượt xoáy nước ngầm.',
      authorEnding: '“…thì thả sào theo vòng xoáy hai nhịp rồi mới bật ngược ra bờ nông.”',
      reward:[16,0,0],authorEffect: 'Thủy Bộ Thuận Lưu (+16 linh thạch)'
    },
    {
      title: 'Mộng Ấn Tàn Thư',
      variants: {
        smith: 'hãy dát một lá đồng lên vết sứt, gò thành mắt dẫn lôi.',
        healer: 'hãy nối hai đường linh mạch đứt bằng tơ bạc, thắt nút ở góc khuyết.',
        alchemist: 'hãy nhỏ một giọt đan sa vào vết sứt, lấy hạt kết tinh làm tâm trận.',
        ferryman: 'hãy xẻ lạch cho mực son chảy về góc khuyết, lấy nơi tụ nước làm mắt trận.',
        carver: 'hãy ghép thêm một mộng gỗ đào có thể xoay, lấy chốt mộng làm trục trận.'
      },
      author: 'Khắc Thạch Ông',
      oldPrefix: '“Một nhát đục thừa làm rạn cả khối ấn; nhưng lỡ tay sứt góc Đông Bắc…”',
      missingHint: 'Thiếu chương VIII: Cách biến vết sứt thành trận mắt.',
      authorEnding: '“…thì đục đối xứng góc Tây Nam để đường khí tự thông thành hai cực.”',
      reward:[12,2,0],authorEffect: 'Ấn Pháp Bổ Khuyết (+2 quặng, +12 linh thạch)'
    },
    {
      title: 'Phong Vân Hành Ký',
      variants: {
        smith: 'hãy gõ vòng sắt vào vách núi, tìm phía tiếng vọng xa nhất để lần ra cửa đèo.',
        healer: 'hãy lần theo hương ngải non. Ven suối phía nam mới có loài ngải ấy.',
        alchemist: 'hãy đốt hương chỉ lộ, trông màu khói đổi khi gặp gió từ cửa hang.',
        ferryman: 'hãy thả lá khô xuống khe, men theo chiều lá trôi về bến cũ.',
        carver: 'hãy sờ dấu đục trên thân tùng, đi về phía mũi tên lõm dưới lớp rêu.'
      },
      author: 'Du Sơn Khách',
      oldPrefix: '“Lên núi nhìn rễ tùng, qua đèo nghe tiếng sỏi lăn; gặp màn sương không bóng…”',
      missingHint: 'Thiếu chương IV: Cách tìm phương hướng trong sương mù.',
      authorEnding: '“…thì nằm áp tai xuống mặt đá lạnh nghe mạch nước chảy về Đông.”',
      reward:[18,0,0],authorEffect: 'Thân Pháp Dò Địa (+18 linh thạch)'
    },
    {
      title: 'Thanh Tâm Tự Chép',
      variants: {
        smith: 'đếm tiếng búa từ lò xa, để mỗi tiếng rơi xuống mang theo một ý nghĩ.',
        healer: 'lắng nghe nhịp tim mình cho tới lúc mặt hồ in trọn một vầng trăng.',
        alchemist: 'hình dung bụi trong đỉnh dần lắng, chỉ chừa hương đan quanh miệng lò.',
        ferryman: 'thả từng ý nghĩ lên một chiếc đò rồi nhìn chúng rời bến.',
        carver: 'nhìn từng lớp vân gỗ hiện ra sau mỗi nhát bào trong tâm tưởng.'
      },
      author: 'Tịnh Nguyệt Ni',
      oldPrefix: '“Khi tạp niệm dấy lên như sóng, đừng chém bỏ sóng mà hãy nhìn xuống đáy hồ…”',
      missingHint: 'Thiếu chương III: Cách giữ tâm khi bế quan.',
      authorEnding: '“…nơi bùn lắng yên tự làm mặt nước trên cao phẳng lặng theo.”',
      reward:[14,0,1],authorEffect: 'Tâm Pháp An Tĩnh (+1 sen, +14 linh thạch)'
    },
    {
      title: 'Thương Đạo Bị Mất',
      variants: {
        smith: 'là chia sắt cho các lò theo số lưỡi cày từng làng còn thiếu.',
        healer: 'là gửi thảo dược đến trạm cứu tế trước, phần còn lại mới chia ra quầy.',
        alchemist: 'là đổi tro lò lấy củi vụ sau, chừa cho mỗi bạn hàng một mẻ đan giống.',
        ferryman: 'là chia thóc lên nhiều chuyến đò để một lần lật thuyền không làm cả bến đói.',
        carver: 'là khắc đôi thẻ chia phần, để người vắng phiên vẫn lĩnh được gạo của mình.'
      },
      author: 'Vạn Kim Lão Giả',
      oldPrefix: '“Chợ đông chưa chắc lời, chợ vắng chưa hẳn lỗ; điều giữ thương hội qua mùa đói…”',
      missingHint: 'Thiếu chương II: Cách chia hàng cho bạn buôn.',
      authorEnding: '“…là chừa lại một phần gạo giống cho kẻ mua chứ không vét cạn đồng cuối.”',
      reward:[22,0,0],authorEffect: 'Thương Quyết Tín Nghĩa (+22 linh thạch)'
    },
    {
      title: 'Dị Thú Khuyết Ký',
      variants: {
        smith: 'hãy tháo chuông sắt khỏi thắt lưng rồi gõ nhịp gọi đàn lên đá.',
        healer: 'hãy để túi cỏ thơm ở đầu gió và đợi nó tự đến gần.',
        alchemist: 'hãy hong quả rừng trên lửa nhỏ, lần theo dấu chân tìm chỗ đặt quả.',
        ferryman: 'hãy buộc đò vào bãi cạn, để nó nghe tiếng đồng loại gọi từ bờ đối diện.',
        carver: 'hãy đẽo một chiếc còi gỗ mô phỏng tiếng con non rồi lùi sau gốc cây.'
      },
      author: 'Lâm Dã Tử',
      oldPrefix: '“Thú dữ gầm là sợ, thú lặng mới là sắp vồ; nhưng khi gặp dị thú mất đàn…”',
      missingHint: 'Thiếu chương IX: Cách kết giao linh thú hoang.',
      authorEnding: '“…thì đặt bát nước sạch rồi bước lùi ba bước thay vì giơ dây cương.”',
      reward:[12,0,2],authorEffect: 'Ngự Thú Tâm Ngữ (+2 sen, +12 linh thạch)'
    }
  ];

  const SITUATIONS_276 = [
    'Đám cưới giữa cơn mưa rào',
    'Phiên tòa làng tranh chấp gia sản',
    'Đêm hội thả đèn bên bến cổ',
    'Bữa cỗ tang gia trong phủ họ lớn',
    'Lò gốm hoang bỗng bốc khói lạ'
  ];

  const ENCOUNTERS_276 = [
    // 0: Thợ Rèn × 5 tình huống
    [
      {
        scene: 'Trong rạp cưới mưa tạt, chiếc trâm bạc của tân nương gãy làm đôi, khách khứa xôn xao điềm gở.',
        options: [
          {
            label: 'Hơ nóng đầu vết gãy trên than hồng, gõ nhẹ hai nhát giữ nguyên hoa văn',
            msg: 'Vết hàn liền khít không sẹo, tiện tay ngươi nhận ra ký hiệu búa mượn của một đồng môn mất tích in mặt sau trâm.',
            delta: [16, 1, 0, 0]
          },
          {
            label: 'Đo độ uốn cong của chốt trâm rồi truy hỏi người đưa quà hồi môn',
            msg: 'Cú bẻ không phải tai nạn mà do kẹp kìm sắt ép gãy; ngươi lần ra kẻ tráo trâm giả giữa đoàn rước dâu.',
            delta: [18, 0, 0, 0]
          }
        ]
      },
      {
        scene: 'Hai anh em giành nhau chiếc rương đồng gia bảo, đều nói chìa khóa của mình là thật.',
        options: [
          {
            label: 'Gõ sống dao lên cạnh ổ khóa và soi dũa mòn trên hai chiếc chìa',
            msg: 'Chiếc chìa mới dũa còn vệt giũa tươi lộ tẩy ngay, bản chính có lớp gỉ đồng ăn khớp rãnh sâu.',
            delta: [15, 1, 0, 0]
          },
          {
            label: 'Cân trọng lượng rương và gõ nghe độ rỗng đáy đồng hai lớp',
            msg: 'Đáy rương giấu khế ước đất thật bị hàn kín bằng thiếc nguội, phân xử xong ngay trước sân đình.',
            delta: [18, 0, 0, 0]
          }
        ]
      },
      {
        scene: 'Đêm thả đèn bên bến cổ, xích sắt neo thuyền hoa bỗng kêu lách tách sắp đứt.',
        options: [
          {
            label: 'Đập bẹp một vòng móc thừa rồi khóa chéo vào cọc đá bờ',
            msg: 'Thuyền hoa giữ yên giữa dòng nước xiết, tránh được cảnh đâm vào cầu gỗ.',
            delta: [14, 1, 0, 0]
          },
          {
            label: 'Nhặt mảnh xích đứt xem độ giòn tinh thể sắt',
            msg: 'Sắt bị tôi quá nhiệt do có kẻ cố tình đốt lửa dưới neo; ngươi chỉ điểm bắt được kẻ phá hoại.',
            delta: [16, 0, 0, 0]
          }
        ]
      },
      {
        scene: 'Trong phủ tang gia, chiếc đỉnh đồng thắp hương bỗng nứt toác làm tro bay tung.',
        options: [
          {
            label: 'Cặp kẹp sắt rút lõi đồng nóng ra khỏi chân đế nứt',
            msg: 'Ngươi giữ trọn tàn hương khỏi tắt và phát hiện bên trong chân đỉnh giấu mũi tên thép tẩm độc.',
            delta: [16, 1, 0, 0]
          },
          {
            label: 'Dùng búa gỗ gõ dọc đường nứt xem dấu hàn nguội mới đắp',
            msg: 'Đỉnh bị cưa giấu mật thư trước lễ viếng; gia chủ hậu tạ ngươi vì kịp ngăn vụ đổ oan.',
            delta: [18, 0, 0, 0]
          }
        ]
      },
      {
        scene: 'Lò gốm hoang giữa trưa bỗng phụt ra luồng khói xanh mùi sắt nung.',
        options: [
          {
            label: 'Bịt bớt ống gió, nhìn màu ngọn lửa đoán nhiệt độ nấu quặng lậu',
            msg: 'Bên trong đang nấu trộm huyền thiết bằng than đá; ngươi thu gọn một thỏi quặng tinh trước khi bọn chúng bỏ chạy.',
            delta: [12, 2, 0, 0]
          },
          {
            label: 'Đo độ nóng của vách gạch rồi hắt nước lạnh phá ống bễ',
            msg: 'Ống thổi nổ tắt ngấm lửa lò, phá tan sào huyệt đúc vũ khí lậu.',
            delta: [16, 1, 0, 0]
          }
        ]
      }
    ],
    // 1: Y Sư × 5 tình huống
    [
      {
        scene: 'Giữa tiệc cưới rộn ràng, chú rể bỗng choáng váng ngã gục bên mâm rượu mừng.',
        options: [
          {
            label: 'Bắt mạch cổ tay và vạch mí mắt xem đồng tử co giãn',
            msg: 'Không phải say rượu mà trúng phấn hoa mê trên cổ áo; ngươi ấn huyệt Nhân Trung và rửa sạch cổ áo giúp chàng tỉnh ngay.',
            delta: [15, 0, 1, 0]
          },
          {
            label: 'Ngửi chén rượu cưới rồi nhỏ một giọt lên mu bàn tay thử tê',
            msg: 'Rượu sạch, độc nằm ở món gỏi rau rừng nấu nhầm lá; cả họ tránh được một phen ngộ độc.',
            delta: [14, 0, 2, 0]
          }
        ]
      },
      {
        scene: 'Giữa sân tòa làng, người làm chứng ôm ngực thề độc bị đánh gãy xương sườn hôm qua.',
        options: [
          {
            label: 'Ấn nhẹ dọc xương sườn và nhìn vết bầm vàng viền xanh',
            msg: 'Vết bầm đã ngả vàng ít nhất bảy ngày trước, lời khai bị đánh hôm qua lập tức bị bác bỏ.',
            delta: [16, 0, 1, 0]
          },
          {
            label: 'Nghe nhịp thở nông sâu và nhìn đầu ngón tay vàng khói thuốc',
            msg: 'Hắn chỉ ho mãn tính chứ không hề gãy xương, phiên xử sáng tỏ trong chớp mắt.',
            delta: [18, 0, 0, 0]
          }
        ]
      },
      {
        scene: 'Đêm hội thả đèn, hai đứa trẻ hái hoa ven bờ bỗng nổi mẩn đỏ khắp cổ.',
        options: [
          {
            label: 'Rửa ngay bằng nước bùn mát và đắp lá mã đề giã nát',
            msg: 'Nọc sâu róm dại dịu xuống trong nửa khắc, phụ huynh cảm tạ túi thuốc quý.',
            delta: [12, 0, 2, 0]
          },
          {
            label: 'Soi dưới ánh đèn lồng xem dấu răng chích hay vết trầy nhựa cây',
            msg: 'Là nhựa cây sơn dại chứ không phải rắn cắn, tránh được màn rạch thịt hút máu oan uổng.',
            delta: [16, 0, 1, 0]
          }
        ]
      },
      {
        scene: 'Trong bữa cỗ tang gia, bà cụ ngồi đầu bàn bỗng cứng hàm không nuốt nổi ngụm cháo.',
        options: [
          {
            label: 'Day huyệt Giáp Xa và kiểm tra mùi hương nến trong phòng kín',
            msg: 'Khói hương trộn hoa cà độc dược làm co cơ hàm; mở cửa thông gió và bấm huyệt giúp cụ qua cơn nguy.',
            delta: [16, 0, 2, 0]
          },
          {
            label: 'Đặt cụ nằm nghiêng thông đường thở, gạt bớt đồ cay nóng khỏi mâm',
            msg: 'Cụ chỉ sặc gió lạnh sau khi khóc lâu; xử lý đúng cách giúp cả phủ yên lòng.',
            delta: [14, 0, 1, 0]
          }
        ]
      },
      {
        scene: 'Lò gốm hoang bốc khói tím làm ba người đi ngang hoa mắt nôn nao.',
        options: [
          {
            label: 'Thấm khăn ướt che mũi miệng, kéo cả ba ra chỗ ngược gió',
            msg: 'Khói chứa hơi thủy ngân từ men gốm cổ; sơ cứu kịp thời cứu mạng ba tiều phu.',
            delta: [14, 0, 2, 0]
          },
          {
            label: 'Sắc nhanh ấm cam thảo đậu xanh từ túi mang theo cho họ uống',
            msg: 'Độc hơi tán sạch, họ tặng lại ngươi bó linh thảo hái được trên núi.',
            delta: [10, 0, 3, 0]
          }
        ]
      }
    ],
    // 2: Luyện Đan Sư × 5 tình huống
    [
      {
        scene: 'Mưa tạt làm ướt sạch pháo lễ và đèn dầu ngoài cổng rạp cưới, khách đứng chờ trong tối.',
        options: [
          {
            label: 'Trộn một nhúm bột lưu huỳnh với nhựa thông khô nhóm ngọn lửa xanh ấm',
            msg: 'Ánh lửa cháy bền không tắt trước mưa, soi rực cả rạp cưới khiến hai họ trầm trồ.',
            delta: [16, 0, 1, 0]
          },
          {
            label: 'Rắc muối khô và bột vỏ quýt vào chậu than hồng xua hơi ẩm',
            msg: 'Mùi hương thanh dịu lan khắp sân, rượu cưới tự nhiên dậy mùi thơm lạ.',
            delta: [14, 0, 2, 0]
          }
        ]
      },
      {
        scene: 'Hai bên tranh cãi bức thư di chúc bị ố vàng: một bên bảo chữ cổ, bên kia bảo giả mới viết.',
        options: [
          {
            label: 'Hơ nhẹ góc giấy trên ngọn nến nhỏ và ngửi mùi hồ dán',
            msg: 'Giấy mới dùng phèn chua nhuộm vàng gặp nhiệt liền sủi bọt trắng, kẻ làm giả hết đường chối.',
            delta: [18, 0, 0, 0]
          },
          {
            label: 'Chấm giọt giấm loãng lên vết mực kiểm tra độ ngấm cặn tro',
            msg: 'Mực giả tan loang ngay viền giọt nước, trả lại sự thật cho nguyên đơn.',
            delta: [16, 0, 1, 0]
          }
        ]
      },
      {
        scene: 'Đêm thả đèn bên bến cổ, khói dầu từ trăm chiếc đèn bay đọng mù cả mặt sông.',
        options: [
          {
            label: 'Thả viên than hoạt tính pha hương bạc hà vào chậu nước giữa bến',
            msg: 'Khói dầu lắng xuống, làn gió mát làm sáng bừng cả mặt nước đêm hội.',
            delta: [14, 0, 2, 0]
          },
          {
            label: 'Điều chỉnh tỷ lệ bấc bông và sáp ong cho từng đèn sắp thả',
            msg: 'Đèn bay cao thẳng tắp không còn nhỏ giọt dầu nóng xuống đầu người xem.',
            delta: [16, 0, 1, 0]
          }
        ]
      },
      {
        scene: 'Trong bếp phủ tang gia, nồi canh thuốc bồi bổ cho thân quyến bỗng chuyển màu đen kịt.',
        options: [
          {
            label: 'Nếm hơi nước bốc lên và thả lát gừng tươi cùng đậu đen thử phản ứng',
            msg: 'Không phải độc mà do đầu bếp nấu hoa hòe trong nồi sắt; đổi sang nồi đất là giữ được cả mâm.',
            delta: [14, 0, 2, 0]
          },
          {
            label: 'Vớt lớp bọt đầu, gạn lọc phần nước trong qua vải xô ba lớp',
            msg: 'Tạp chất được tách sạch, vị canh trở lại ngọt thanh đúng chuẩn.',
            delta: [16, 0, 1, 0]
          }
        ]
      },
      {
        scene: 'Lò gốm hoang bỗng rít lên tiếng hú chói tai và nhả tàn lửa trắng.',
        options: [
          {
            label: 'Nhìn màu khói đoán đúng vị thuốc đang quá lửa rồi mở cửa gió trên',
            msg: 'Áp suất trong lò hạ êm ru, ngươi thu được ba viên tàn đan kết tinh còn sót lại.',
            delta: [12, 0, 3, 0]
          },
          {
            label: 'Rải cát khô bịt chân lò thay vì tạt nước dễ gây nổ hơi',
            msg: 'Ngọn lửa tắt gọn không sập vòm lò, giữ nguyên được mẻ gốm cổ bên trong.',
            delta: [18, 1, 0, 0]
          }
        ]
      }
    ],
    // 3: Người Đưa Đò × 5 tình huống
    [
      {
        scene: 'Cơn mưa rào làm con suối trước nhà gái dâng ngập cầu gỗ, kiệu hoa kẹt cứng bên bờ.',
        options: [
          {
            label: 'Cắm sào đo độ sâu dòng chảy, buộc dây thừng hai bờ kéo bè ghép qua',
            msg: 'Chiếc bè vượt đúng dải nước êm giữa hai tảng đá ngầm, kiệu hoa qua sông không ướt gấu áo.',
            delta: [18, 0, 0, 0]
          },
          {
            label: 'Nhìn vệt bọt xoay nhận ra khúc sông nông cạn cách hạ lưu trăm bước',
            msg: 'Cả đoàn rước dâu lội qua bãi sỏi cạn an toàn trước khi lũ về.',
            delta: [15, 0, 1, 0]
          }
        ]
      },
      {
        scene: 'Tại tòa làng, bị đơn khai đêm qua trời lặng gió, thuyền không thể trôi tới bãi sậy.',
        options: [
          {
            label: 'Chỉ ra vệt rong bám ngược chiều ở đáy mạn thuyền và nút dây thừng tháo vội',
            msg: 'Con nước ròng lúc nửa đêm tự kéo thuyền xuôi về bãi sậy; bằng chứng trên mạn gỗ khiến kẻ gian cúi đầu.',
            delta: [16, 0, 0, 0]
          },
          {
            label: 'Đo độ ẩm bùn dưới đế giày bị đơn so với đất phù sa bến hạ lưu',
            msg: 'Bùn đỏ bến dưới khác hẳn cát trắng bến trên, vạch trần lời khai dối trá.',
            delta: [18, 0, 0, 0]
          }
        ]
      },
      {
        scene: 'Đêm hội thả đèn, con nước thủy triều bất ngờ đổi chiều cuốn trôi hàng đèn hoa về phía cọc nhọn.',
        options: [
          {
            label: 'Chống sào đẩy ngang mạn ba thuyền lớn tạo thành dải chắn dòng',
            msg: 'Dòng nước tẽ sang hai bên, hàng trăm chiếc đèn hoa trôi bình yên ra giữa sông.',
            delta: [16, 0, 1, 0]
          },
          {
            label: 'Buộc dây neo lơi theo nhịp sóng để thuyền tự xoay mũi đón gió',
            msg: 'Không một chiếc thuyền nào va đập, lễ hội kéo dài trọn vẹn tới khuya.',
            delta: [14, 0, 0, 0]
          }
        ]
      },
      {
        scene: 'Phủ tang gia nằm bên sông muốn đưa linh cữu qua cồn cát nhưng nước đang rút cạn.',
        options: [
          {
            label: 'Canh đúng hai khắc nữa khi con nước hồi nhẹ rồi đặt ván lót bùn',
            msg: 'Thuyền tang lướt nhẹ qua cồn cát đúng giờ lành, không hề mắc cạn.',
            delta: [18, 0, 0, 0]
          },
          {
            label: 'Tháo bớt tải trọng hai bên mũi, dồn nặng về lái cho mũi thuyền ngóc lên',
            msg: 'Thuyền vượt qua bãi cạn êm ru, gia chủ tặng riêng bạc tạ lễ.',
            delta: [16, 1, 0, 0]
          }
        ]
      },
      {
        scene: 'Lò gốm hoang cạnh bờ sông bốc khói, tro bay ngược vào hướng miếu làng.',
        options: [
          {
            label: 'Ngửa tay đón gió đêm từ mặt sông rồi đào rãnh dẫn hơi nước làm ẩm bãi cỏ',
            msg: 'Ngọn lửa không lan sang bụi lau khô, giữ yên cả dải bờ sông.',
            delta: [14, 0, 2, 0]
          },
          {
            label: 'Lần theo dấu bùn ướt của chiếc xuồng nhỏ giấu sau bụi sậy',
            msg: 'Ngươi tìm ra thuyền chở hàng lậu của bọn nung trộm đang neo sát mép lau.',
            delta: [18, 1, 0, 0]
          }
        ]
      }
    ],
    // 4: Thợ Mộc Khắc Ấn × 5 tình huống
    [
      {
        scene: 'Mưa lớn làm cột cổng rạp cưới nghiêng hẳn sang một bên, sắp đè trúng bàn lễ.',
        options: [
          {
            label: 'Chêm hai nêm gỗ hình tam giác ngược chiều vào chân mộng cột',
            msg: 'Khung cổng đứng thẳng tắp không cần một chiếc đinh, còn phát hiện mảnh gỗ khắc dấu cũ dưới đế cột.',
            delta: [16, 1, 0, 0]
          },
          {
            label: 'Tháo chốt xà ngang đổi trọng tâm khung mái sang vách tường đá',
            msg: 'Cả mái rạp vững chãi suốt cơn giông, họ hàng hai bên vỗ tay khen tài.',
            delta: [15, 0, 1, 0]
          }
        ]
      },
      {
        scene: 'Tranh chấp gia sản xoay quanh cây xà nhà khắc tên người thừa kế bị nghi đã đục sửa.',
        options: [
          {
            label: 'Soi chiều thớ gỗ và độ sâu vết đục ở nét chữ đầu tiên',
            msg: 'Nét chữ mới đục cắt ngang thớ gỗ khô chứ không thuận tay như chữ cũ từ lúc gỗ còn tươi; sự thật phơi bày.',
            delta: [18, 0, 0, 0]
          },
          {
            label: 'Tháo mộng gỗ ẩn dưới cột chính để lộ ngăn bí mật nguyên bản',
            msg: 'Trong hốc mộng giấu bức gia phả gốc chưa từng bị sửa nét.',
            delta: [16, 1, 0, 0]
          }
        ]
      },
      {
        scene: 'Đêm hội thả đèn, chiếc cầu gỗ dẫn ra đài ngắm trăng rung lắc mạnh dưới chân khách.',
        options: [
          {
            label: 'Khóa lại hai thanh giằng chéo dưới gầm cầu bằng chốt gỗ mít',
            msg: 'Cầu hết rung ngay lập tức, bảo đảm an toàn cho cả đêm hội.',
            delta: [16, 0, 1, 0]
          },
          {
            label: 'Nhận ra nhịp ván bị tháo trộm chốt, dựng rào chắn tạm dẫn vòng',
            msg: 'Ngăn kịp tai nạn sập cầu khi đoàn rước đèn bước lên.',
            delta: [14, 1, 0, 0]
          }
        ]
      },
      {
        scene: 'Trong phủ tang gia, nắp quan tài bằng gỗ quý bị vênh nhẹ không khép kín mộng.',
        options: [
          {
            label: 'Bào mỏng hai ly ở góc chịu lực và xoa sáp ong vào rãnh âm dương',
            msg: 'Nắp gỗ trượt vào khớp êm ru không một tiếng động lớn, giữ trọn sự trang nghiêm.',
            delta: [18, 0, 0, 0]
          },
          {
            label: 'Đo độ cong thớ gỗ phát hiện vết đục gài chốt ngầm bên trong',
            msg: 'Có kẻ giấu gia ấn vào khe gỗ định đánh tráo; gia chủ cảm kích thưởng lớn.',
            delta: [20, 0, 0, 0]
          }
        ]
      },
      {
        scene: 'Lò gốm hoang bốc khói từ đống khung gỗ mục chất đầy quanh vòm gạch.',
        options: [
          {
            label: 'Rút đúng hai thanh dầm chịu lực để mái gỗ sập úp dập tắt ngọn lửa',
            msg: 'Đống gỗ tự sụp đè tắt lửa chỉ trong ba nhịp, không lan sang rừng thông.',
            delta: [15, 1, 0, 0]
          },
          {
            label: 'Nhìn dấu đục trên thanh gỗ cháy dở lần ra xưởng chế tác gần đó',
            msg: 'Kiểu mộng đuôi én này chỉ một kẻ buôn lậu dùng; ngươi thu được manh mối quý.',
            delta: [16, 0, 1, 0]
          }
        ]
      }
    ]
  ];

  const SPOTS_277 = [
    {
      name: 'Hàn Đầm Cổ Kính',
      seasons: [
        { desc: 'Băng vừa tan thành từng tảng trôi lờ đờ.', action: 'Thả bè gỗ tìm cổ vật chìm dưới đáy nông', reward: [18, 1, 0, 0] },
        { desc: 'Sen độc nở rộ phủ kín mặt nước xanh biếc.', action: 'Chèo thuyền nhẹ hái nhụy sen luyện đan', reward: [10, 0, 3, 0] },
        { desc: 'Nước đầm rút cạn để lộ bãi bùn ánh bạc.', action: 'Đãi bùn nhặt hạt linh thiết', reward: [12, 2, 0, 0] },
        { desc: 'Mặt đầm đóng băng dày như đá hoa cương.', action: 'Đi bộ thẳng tới đảo đá giữa hồ mở bia cổ', reward: [20, 0, 0, 0] }
      ]
    },
    {
      name: 'Thác Ngàn Bậc',
      seasons: [
        { desc: 'Mưa xuân đẩy thác cuồn cuộn, hơi nước dựng cầu vồng bảy sắc.', action: 'Đứng sau màn nước luyện thân dưới áp lực thác', reward: [15, 1, 0, 0] },
        { desc: 'Hồ dưới chân thác trong vắt và ấm áp.', action: 'Lặn sâu tìm đá phát sáng dưới đáy vực', reward: [16, 2, 0, 0] },
        { desc: 'Dòng thác thu lại còn ba dải lụa mảnh, lộ hang sau vách đá.', action: 'Lách vào động sau màn thác chép khẩu quyết cũ', reward: [20, 0, 1, 0] },
        { desc: 'Thác hóa thành cột băng khổng lồ treo lơ lửng.', action: 'Đục lấy lõi băng ngàn năm giữ mùi thanh', reward: [14, 0, 2, 0] }
      ]
    },
    {
      name: 'Rừng Trúc Tím',
      seasons: [
        { desc: 'Măng non trồi lên khỏi lớp lá mục dày.', action: 'Đào măng ngọc vừa ngon vừa bổ kinh mạch', reward: [12, 0, 2, 0] },
        { desc: 'Ve sầu ẩn mình kêu vang làm rung cả thân trúc.', action: 'Ngồi thiền bắt đúng nhịp rung luyện âm công', reward: [18, 0, 0, 0] },
        { desc: 'Gió thu thổi rụng hết lá trúc, để lộ mê cung lối mòn.', action: 'Nhặt thân trúc khô làm sáo định hướng', reward: [14, 1, 1, 0] },
        { desc: 'Tuyết phủ trắng ngọn trúc uốn cong chạm đất.', action: 'Thu giọt sương đóng đá trên đầu lá trúc', reward: [16, 0, 2, 0] }
      ]
    },
    {
      name: 'Mỏm Đá Vọng Hải',
      seasons: [
        { desc: 'Đàn hạc di cư bay ngang sát tầm tay.', action: 'Gửi theo cánh hạc một phong thư hẹn đạo hữu', reward: [18, 0, 0, 0] },
        { desc: 'Sương muối bốc lên dày đặc từ mặt biển.', action: 'Dựng chảo đồng hứng sương muối luyện khí', reward: [12, 2, 0, 0] },
        { desc: 'Trời thu trong vắt nhìn thấu đảo xa ngoài chân trời.', action: 'Vẽ hải đồ mới dẫn tới bãi đá ngầm nhiều ngọc', reward: [22, 1, 0, 0] },
        { desc: 'Sóng gió gầm thét đập tung bọt trắng lên tận đỉnh đá.', action: 'Nhặt mảnh vỏ trai khổng lồ bị sóng đánh dạt', reward: [16, 1, 1, 0] }
      ]
    },
    {
      name: 'Vườn Tro Tàn Cổ',
      seasons: [
        { desc: 'Mầm hoa lửa nảy chồi xanh giữa lớp tro xám.', action: 'Tưới nước suối nuôi hoa kết nụ đầu mùa', reward: [14, 0, 2, 0] },
        { desc: 'Đất tro nóng rực như lò nung tự nhiên.', action: 'Vùi quặng thô xuống đất rèn tự nhiên qua trưa', reward: [12, 3, 0, 0] },
        { desc: 'Tro nguội đóng vảy lộ hoa văn trận pháp cổ.', action: 'Dùng chổi lông quét sạch tro sao chép trận đồ', reward: [20, 0, 0, 0] },
        { desc: 'Tuyết rơi chạm mặt đất ấm liền hóa thành sương mù.', action: 'Ngồi giữa làn hơi ấm điều tức thông mạch', reward: [16, 0, 1, 0] }
      ]
    }
  ];

  const NPCS_278 = [
    {
      name: 'Bà Tư Bán Cháo',
      role: 'Đầu chợ Đá',
      deed: 'chiếc bát sứt bà từng làm rơi được ngươi hàn lại bằng đường chỉ đồng',
      endingGift: 'Bà gói vội nắm gạo rang đặt vào tay áo ngươi; sau ngày ngươi đi, quán cháo dùng chính chiếc bát hàn đồng ấy làm biển hiệu giữ khách.',
      endingWord: 'Ngươi dặn bà giữ ấm gối lúc trở trời; nhiều năm sau bà vẫn kể cho trẻ nhỏ nghe về vị khách vá chiếc bát sứt năm nào.'
    },
    {
      name: 'Tiểu Mộc Thợ Đẽo Gỗ',
      role: 'Xưởng cuối dốc',
      deed: 'con dao cùn được ngươi mài lại góc vát ba mươi độ',
      endingGift: 'Cậu tặng con chim gỗ đầu tiên tự đẽo; nhờ lưỡi dao ngươi mài chuẩn góc ngày trước, cậu mở được tiệm chạm khắc nổi tiếng cả vùng.',
      endingWord: 'Ngươi vỗ vai khích lệ; từ buổi tiễn hôm ấy, cậu giữ mãi thói quen kiểm tra góc dao ngươi từng chỉ.'
    },
    {
      name: 'Lão Phu Đò Sông Lục',
      role: 'Bến Cỏ Mây',
      deed: 'ngọn đèn dầu ngươi từng chừa lại nửa bầu trên cọc tre đêm bão',
      endingGift: 'Lão trao chiếc sào tre đánh dấu mực nước; suốt mười năm sau, trên cọc tre vẫn treo ánh đèn giống hệt đêm ngươi nhường dầu.',
      endingWord: 'Hai người lặng lẽ uống chén trà nhạt bên bến; lão hứa sẽ giữ ngọn đèn cọc tre sáng mãi để nhớ đêm ngươi nhường nửa bầu dầu.'
    },
    {
      name: 'Cô Nương Hái Thuốc Mù',
      role: 'Sườn đồi Thông',
      deed: 'ba vòng dây chuông nhỏ ngươi từng buộc quanh bụi cỏ độc giúp nàng tránh chạm',
      endingGift: 'Nàng đưa túi lá thơm tự phơi; những vòng dây chuông ngươi buộc năm xưa giờ được nàng nhân rộng thành lối đi an toàn cho cả làng.',
      endingWord: 'Ngươi buộc thêm một nút chuông mới ở gốc thông; nàng mỉm cười nghe tiếng leng keng quen thuộc của ngày đầu gặp mặt.'
    },
    {
      name: 'Thằng Bé Gác Chuông',
      role: 'Miếu Cổ Sơn Cốc',
      deed: 'ba chữ “An · Tĩnh · Minh” ngươi từng lấy que củi viết trên tro dạy em đọc',
      endingGift: 'Em tặng mảnh đồng vụn đánh bóng; nhờ ba chữ viết trên tro ngày ấy, em tự học đọc hết kệ kinh cổ và trở thành người giữ thư tịch.',
      endingWord: 'Ngươi viết thêm chữ “Đi” lên bậc thềm đất; em gật đầu bảo sẽ thuộc nằm lòng như ba chữ đầu tiên ngươi dạy.'
    },
    {
      name: 'Thợ Rèn Què Chân',
      role: 'Lò Gió Bắc',
      deed: 'tấm đệm da ngươi từng cắt lót dưới chân đe đỡ dội lực',
      endingGift: 'Ông dúi vào tay ngươi thỏi tinh thiết nguội; tấm đệm da ngươi cắt giúp ông đỡ đau khớp suốt chục năm rèn thêm hàng trăm nông cụ.',
      endingWord: 'Ngươi chỉnh lại nếp buộc tấm đệm da một lần cuối trước khi đi; tiếng búa phía sau vang lên đều đặn và vững hơn xưa.'
    },
    {
      name: 'Thư Sinh Thi Trượt',
      role: 'Quán Trà Cũ',
      deed: 'mẩu than chì ngươi từng đưa khi mực của chàng đóng băng giữa mùa đông',
      endingGift: 'Chàng tặng tập thơ chép tay; đoạn văn viết bằng mẩu than chì năm nào được quan chủ khảo chấm đỗ đầu kỳ thi mùa thu.',
      endingWord: 'Ngươi chúc chàng giữ nét chữ cứng cỏi như mẩu than mùa đông ấy; sau khi ngươi đi, chàng mở lớp dạy học miễn phí tại quán trà.'
    },
    {
      name: 'Lão Săn Chim Mất Chó',
      role: 'Rừng Sồi Đỏ',
      deed: 'chiếc áo tơi lá ngươi từng nhường che ổ chó con ướt mưa',
      endingGift: 'Lão gửi con chó con khỏe mạnh nhất bầy; từ lứa chó sống sót dưới chiếc áo tơi năm xưa, lão gầy dựng lại cả đàn dẫn đường nổi danh.',
      endingWord: 'Ngươi xoa đầu bầy chó nhỏ; lão đứng nhìn theo cho đến khi bóng ngươi khuất sau rặng sồi.'
    },
    {
      name: 'Bà Lão Giữ Giếng',
      role: 'Ngõ Đá Xanh',
      deed: 'bậc thềm đá trơn được ngươi đục thêm sáu rãnh thoát nước',
      endingGift: 'Bà múc cho ngươi bầu nước mát đầu nguồn; sáu rãnh đá ngươi đục giúp cả ngõ không còn ai trượt ngã mỗi mùa mưa.',
      endingWord: 'Ngươi kiểm tra lại mép thềm đá một lượt; bà lão dặn đi xa nhớ quay lại uống gáo nước giếng cũ.'
    },
    {
      name: 'Đạo Đồng Nhặt Củi',
      role: 'Cổng Núi Phía Đông',
      deed: 'sợi dây thừng buộc bó củi bị đứt được ngươi nối bằng nút thắt khóa đôi',
      endingGift: 'Cậu tặng bó linh thảo giấu dưới đáy gùi; nút thắt khóa đôi ngươi dạy giúp cậu không bao giờ làm rơi gánh củi xuống vực nữa.',
      endingWord: 'Ngươi siết chặt lại dây gùi cho cậu trước giờ lên đường; cậu đứng trên bậc đá vẫy tay mãi tới khi sương xuống.'
    }
  ];
  // Chapter 275 affects only the hero's opening action. No extra save flag.
  const authorMoves = [
    {hit:5}, {heal:7}, {qi:1}, {guard:15}, {hit:2,heal:3},
    {hit:3,guard:5}, {heal:3,guard:10}, {hit:4,heal:1}, {hit:1,guard:12}
  ];
  const craftMoves = [{hit:6}, {heal:8}, {qi:1}, {guard:20}, {hit:3,heal:4}];
  function opening(book,prof){
    if(!Number.isInteger(book)||!BOOKS_275[book])return null;
    const self=prof!==undefined;
    if(self&&(!Number.isInteger(prof)||!PROFESSIONS[prof]))return null;
    const name=self?PROFESSIONS[prof].skillTag:BOOKS_275[book].authorEffect.split(' (')[0];
    const {hit=0,heal=0,qi=0,guard=0}=self?craftMoves[prof]:authorMoves[book];
    const text=[hit&&'sức đòn +'+hit,heal&&'hồi '+heal+' máu',qi&&'+'+qi+' khí',guard&&'giảm '+guard+'% sức đòn tới'].filter(Boolean).join(', ');
    return {name,hit,heal,qi,guard,text}
  }
  return {opening,SEASONS,PROFESSIONS,MASTERS_269,PAIRS_270,SETS_271,REGIONS_272,CAUSE_RX,MAP_273,OWNERS_273,RUMORS_274,BOOKS_275,SITUATIONS_276,ENCOUNTERS_276,SPOTS_277,NPCS_278};
})();

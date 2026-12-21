'use strict';

const ValleyTales = [
  {
    name: 'Dược Cốc',
    person: 'Tầm Nhài',
    role: 'Người giữ lò sấy thuốc',
    title: 'Mạch Nước Đắng',
    chapters: [
      {
        title: 'Vị đắng đầu sương',
        body: 'Sương tan, lá cam thảo rũ xuống như vừa nhúng nước sôi. Tầm Nhài nhấc ấm khỏi lò, nếm giọt còn đọng trên vòi rồi nhổ ngay vào tro. “Nước giếng có vị đồng. Bà con dưới dốc vẫn đang đun cháo bằng nước ấy.” Cô kéo tấm phên sau lò, để lộ rãnh cạn đầy vảy gỉ.',
        follow: [],
        choices: [
          ['Mở kho cấp nước', 'Ngươi mở kho lấy nước nguồn dự trữ và cấp củi cho các nhà dưới dốc nấu lại nồi cháo. Nhài rót nước cho đứa bé đang khản giọng rồi cầm đèn trở lại bên rãnh.'],
          ['Gánh nước qua dốc', 'Ngươi gánh nước từ khe cao đến khi vai áo ướt sẫm, vết quai hằn tím trên da. Bếp dưới dốc có cháo mới. Nhài đề nghị gánh nốt, rồi thấy ngươi đã cúi nhặt đèn bên rãnh.'],
          ['Đổi nước lấy dược liệu', 'Ngươi cấp nước kho cho những nhà nộp rễ thuốc khô. Dược liệu đầy thêm trong tủ tông môn. Bà lão gánh vò về bỏ lại lời chào giữa chừng. Nhài lặng lẽ cầm đèn về phía rãnh.'],
        ],
      },
      {
        title: 'Chốt sắt trong bùn',
        body: 'Dưới chân rãnh, Nhài cạy phiến đá có khắc hình lá ngải. Sau phiến đá là cửa chia nước, chốt sắt đã mục gần hết. Nước từ máng rửa quặng rỉ qua khe rồi thấm về giếng. Nhài vét bùn bằng tay. “Mẹ tôi vẫn tra mỡ chỗ này. Tôi cứ tưởng bà giữ cửa để giấu vườn thuốc.”',
        follow: [
          'Khi dưới dốc đã nổi lửa nấu cháo, Nhài dùng đèn soi những vảy gỉ lấp lánh dọc bờ rãnh.',
          'Vai còn rát vì quai gánh, ngươi chống tay lên vách đá và theo Nhài lần xuống chân rãnh.',
          'Tiếng đặt vò ngoài sân thưa dần, Nhài cầm đèn đi trước, chỉ cho ngươi vệt gỉ chạy ngược về chân rãnh.',
        ],
        choices: [
          ['Xuất gỗ kê máng', 'Ngươi lấy gỗ kho kê máng tạm, hứng dòng nước gỉ khỏi lối dẫn về giếng. Dân dưới dốc khiêng ván tới phụ, nhờ vậy Nhài rút được cái chốt mục mà phiến cửa vẫn đứng yên.'],
          ['Tự giữ phiến cửa', 'Ngươi ghì vai giữ phiến cửa cho Nhài luồn máng xuống. Dòng lạnh quất ngang sườn đến tê buốt, hơi thở phải ngắt quãng. Khi nước đổi dòng, cô đỡ ngươi ngồi xuống rồi nhặt cái chốt mục.'],
          ['Thu củi để ngăn dòng', 'Ngươi buộc các nhà góp củi mới cho dùng ván kho dẫn nước gỉ đi. Phần củi dư được chuyển về lò tông môn. Cửa đã khô chân, Nhài rút chốt giữa sân vắng tiếng người phụ việc.'],
        ],
      },
      {
        title: 'Dấu búa bên giếng',
        body: 'Dưới lớp bùn, phiến cửa lộ hình lá ngải bên ngả về giếng và dấu búa phía máng đá. Nhài xoay cái chốt mục, thấy đầu chốt cũng mang dấu búa. “Mẹ tôi nhận giữ cửa cho cả thợ mỏ lẫn người trong cốc.” Cô chỉ lối máng men dốc, nơi người thợ rèn từng xuống thay chốt.',
        follow: [
          'Bà con giữ ván cho Nhài sục rửa phiến cửa, để những nét đục cũ nổi dần dưới ánh đèn.',
          'Nhài đặt chốt lên đầu gối ngươi rồi dùng tay áo lau bùn trên mặt đá.',
          'Khi chuyến củi cuối rời sân, Nhài lấy nước tráng phiến cửa và gọi ngươi lại xem vết đục.',
        ],
        choices: [
          ['Cấp ống cho xóm', 'Ngươi xuất ống tre và dây buộc để dân đưa nước nguồn về giếng trong lúc chờ chốt rèn. Nhài chà sạch cặn ở đáy vò rồi gói cái chốt cũ vào lá ngải, gửi theo lối lên mỏ.'],
          ['Kéo máng lên vai', 'Ngươi tự kéo máng sạch qua bãi đá trơn. Vết hằn trên vai lại rớm máu, nhưng giếng đã nhận dòng nước trong. Nhài dìu ngươi về lò rồi đặt cái chốt cũ cạnh đèn để gửi lên mỏ.'],
          ['Giữ kho giống đổi nước', 'Ngươi nhận giống thuốc tốt vào kho tông môn để đổi lấy quyền lấy nước sạch. Giếng chảy lại, người đến múc giấu túi giống sâu trong áo. Nhài buộc chốt cũ vào giỏ hàng chuyển lên mỏ.'],
        ],
      },
    ],
    endings: [
      'Dược Cốc mở lại. Nhài treo thẻ chia phiên bên giếng, dân dưới dốc giữ máng sạch còn tông môn gửi vật tư mỗi mùa nước lớn. Chủ lò rèn trên mỏ xin xem cái chốt mục để rèn lại theo đúng khuôn. Mẻ cam thảo đầu vụ, Nhài để phần thơm nhất cho người mang chốt về.',
      'Dược Cốc mở lại. Ngươi nhận trông cửa chia nước, mỗi đợt mưa đều xuống rãnh trước khi nhóm lò. Vai trở trời vẫn buốt, Nhài đặt sẵn áo khô trên phiến đá cạnh cửa. Cái chốt cũ được gửi lên mỏ để rèn lại. Hôm đường trơn, dân hỏi Nhài chừng nào ngươi mới chịu lên nghỉ.',
      'Dược Cốc mở lại dưới quyền giữ nước của tông môn. Kho thuốc đầy qua các mùa, người dưới dốc quen nhìn thẻ phép trước khi đặt vò. Nhài ghi sổ đúng từng lượt rồi xin người chuyển hàng mang chốt cũ lên mỏ. Chiều nào cô cũng đợi khách cuối về mới ra giếng rửa ấm.',
    ],
  },
  {
    name: 'Mỏ Huyền Thiết',
    person: 'Vạc Sầm',
    role: 'Thợ dò vách mỏ',
    title: 'Tiếng Gõ Trong Đá',
    chapters: [
      {
        title: 'Vách đá trả lời',
        body: 'Cái chốt từ Dược Cốc vừa đặt lên đe, trong vách mỏ đã vọng ra tiếng gõ. Vạc Sầm ngậm cán thìa đồng, áp lòng bàn tay lên đá cho đến khi tiếng ấy tắt. “Cha tôi gõ thế để gọi người kéo lên. Đường lò đó lấp từ mùa đá lở.” Dưới ủng ông, bụi quặng rung thành vệt.',
        follow: [],
        choices: [
          ['Xuất gỗ chống lò', 'Ngươi cấp gỗ chống và dầu đèn cho thợ đứng gần vách. Họ dựng được chỗ tựa rồi lùi khỏi đường đá rơi. Sầm giữ ngọn đèn sát đất, chỉ ngươi xem bụi quặng nhảy theo từng tiếng gõ.'],
          ['Đội xà bằng vai', 'Ngươi tự đội xà nghiêng cho thợ bò khỏi chân vách. Bắp tay run vì gắng sức, lưng ướt lạnh khi đặt được xà xuống. Sầm đưa nước, chờ ngươi thở đều mới chỉ vào vệt bụi.'],
          ['Đòi quặng để chống lò', 'Ngươi cho lấy gỗ chống với điều kiện thợ giao quặng tuyển vào kho tông môn. Gỗ được chèn vừa kịp, thợ bước qua ngươi với mắt nhìn xuống. Sầm khom người bên vệt bụi, ra hiệu giữ yên.'],
        ],
      },
      {
        title: 'Chỗ cha để búa',
        body: 'Vệt bụi dẫn tới hốc búa khoét ngang đầu gối. Sầm thọc thìa đồng vào nghe thử, rút ra thấy cán dính cặn đỏ. Ông cạy tảng đá mỏng, lộ cán búa buộc vào lưỡi máng bằng dây da. Nước dâng làm máng lật, cán búa gõ vào vách. Dây da còn in dấu răng cha ông từng cắn để thắt nút.',
        follow: [
          'Dưới đà chống mới, Sầm thắp đèn thấp sát nền rồi lần tới chỗ vệt bụi mất hút.',
          'Đợi tay ngươi hết run, Sầm đưa thìa đồng cho ngươi áp vào vách ở cuối vệt bụi.',
          'Thợ đem quặng đi cân, chỉ còn Sầm ngồi bên vách đợi vệt bụi rung lên lần nữa.',
        ],
        choices: [
          ['Cấp dây kéo bùn', 'Ngươi cấp dây thừng và sọt, thợ mỏ chuyền bùn ra đến tận cửa lò. Nước trong hốc hạ dần. Sầm đón cái búa khỏi tay người cuối hàng rồi đưa đèn xuống chỗ vừa lộ ở đáy.'],
          ['Tự nạo lòng máng', 'Ngươi nằm sấp vét bùn vì cổ máng chỉ vừa tầm tay. Đá cào rách khuỷu, ngực tức đến khó lấy hơi. Sầm nhấc búa khỏi dây da rồi giữ cánh tay ngươi lúc nước rút khỏi hốc.'],
          ['Giữ quặng dưới máng', 'Ngươi cho nạo máng với lệnh chuyển phần quặng lắng dưới bùn về kho tông môn. Thợ gạt riêng từng cục quặng rồi lặng lẽ ra ngoài. Sầm giữ lại cái búa và rọi đèn xuống đáy hốc.'],
        ],
      },
      {
        title: 'Đường nước qua mỏ',
        body: 'Dưới lòng máng có rãnh thoát về phía sông. Sầm lau vách, đọc dòng chữ cha đục cạnh hình lá ngải và mái chèo. “Búa gõ thì mở cống dưới bến. Cha lấp đường người đi để thợ khỏi chui vào chỗ đá bở, chừa đường cho nước đi.” Miệng rãnh bị vảy gỉ bít kín, nước lại dềnh ngang chân.',
        follow: [
          'Khi sọt bùn được chuyền ra khỏi hốc, ánh đèn của Sầm soi tới vết đục cũ trên vách đá.',
          'Sầm kê áo gấp dưới khuỷu tay trầy của ngươi ngay khi lớp cặn cuối trôi khỏi chân vách.',
          'Tiếng cân quặng vọng vào hốc, nơi Sầm đang đưa đèn ngang những vết chữ vừa lộ.',
        ],
        choices: [
          ['Cấp sắt cho thợ', 'Ngươi xuất sắt và ván để thợ thông rãnh, kê chắc cửa lò rồi rèn chốt gửi về Dược Cốc. Sầm dập hình mái chèo lên mảnh sắt thừa, nhờ thuyền hàng chuyển xuống bến báo đường nước đã thông.'],
          ['Tự khơi miệng rãnh', 'Ngươi tự đục lớp gỉ chắn cửa thoát. Nước bật ra làm ngươi đập gối xuống đá, chân đau đến khuỵu khi đứng dậy. Sầm đỡ ngươi ngồi rồi cắt mảnh sắt mang dấu mái chèo gửi xuống bến.'],
          ['Thu quặng giữ cửa lò', 'Ngươi giao người tông môn giữ cửa, thu quặng tốt đổi lấy dụng cụ thông rãnh. Nước rút, thợ im lặng chia phần quặng vụn. Sầm vẫn gửi xuống bến mảnh sắt có hình mái chèo để báo mở cống.'],
        ],
      },
    ],
    endings: [
      'Mỏ Huyền Thiết mở lại. Thợ thay phiên nghe vách, tông môn tiếp gỗ đúng mùa sạt lở, còn người giữ lò rèn nhận sửa chốt cho Dược Cốc mỗi khi nước đổi vị. Sầm giữ búa của cha ngay cửa lò để ai cũng nghe được. Hễ nghe búa gõ, người trực đem tin xuống bến.',
      'Mỏ Huyền Thiết mở lại. Ngươi nhận trấn cửa rãnh, ngồi nghe búa lúc thợ đi sâu trong lò. Sầm đẽo chiếc ghế thấp để chân đau của ngươi có chỗ duỗi. Mỗi đợt nước dềnh, chính tay ngươi mở máng cho nước rút và trao dấu mái chèo cho chuyến hàng xuống bến.',
      'Mỏ Huyền Thiết mở lại. Người tông môn giữ cả sổ quặng lẫn cửa thoát, ai giao đủ phần mới được xuống lò. Quặng tốt về kho đều đặn, thợ cũ chuyển dần sang nhặt đá ngoài bãi. Sầm dạy người mới nghe búa. Họ đợi lính gác gật đầu rồi mới đem tin xuống bến.',
    ],
  },
  {
    name: 'Bến Vân Giang',
    person: 'Mến Lạt',
    role: 'Người vá buồm kiêm giữ bến',
    title: 'Chuông Dưới Sàn',
    chapters: [
      {
        title: 'Mảnh sắt trong tay áo',
        body: 'Mến Lạt luồn mảnh sắt dấu mái chèo vào tay áo, cắn đứt sợi chỉ vá buồm rồi áp tai xuống sàn. Chuông ngân dưới chân cọc, dù xà ngang treo chuông đã gãy từ lâu. “Mấy nhà cuối bãi hễ nghe là dắt trẻ lên đê. Người ở trên đê cứ bảo họ nghe nhầm.” Nàng đưa đèn về phía ván cập thuyền.',
        follow: [],
        choices: [
          ['Cấp ván đưa dân lên', 'Ngươi lấy ván kho bắc lối khô và gửi dầu thắp đèn dọc triền đê. Người cuối bãi dắt trẻ đi qua, để lại áo ướt trên lan can. Mến nâng đèn soi mép ván cập đang nhấp nhô.'],
          ['Cõng trẻ qua bãi', 'Ngươi lội cõng lũ trẻ lên đê, chân lún sâu đến mức phải chống tay mới rút được gót. Lúc ngươi quay về, Mến thấy môi ngươi tái đi vì lạnh. Nàng đưa đèn rồi ghì mép ván cập.'],
          ['Thu hàng để mở lối', 'Ngươi dùng cầu kho đưa dân lên đê sau khi nhận những kiện hàng khô về tông môn. Dân ôm trẻ qua cầu, người bán gạo thôi nhờ ngươi trông quầy. Mến chờ lối trống rồi lần tới ván cập.'],
        ],
      },
      {
        title: 'Dây chuông căng nước',
        body: 'Mến cạy ván, để lộ quả chuông nhỏ giấu trong lòng cọc rỗng. Dây chuông chạy xuống phao gỗ trong ngách đá. Nước dâng, phao nổi, dây giật lưỡi chuông vào thành. Mến vò sợi dây giữa ngón tay. “Nút này của má tôi. Bà vá buồm xong thường xuống gầm sàn, nói là đi nhặt kim.”',
        follow: [
          'Khi lũ trẻ đã lên đến đê, Mến kê đèn trên tấm ván khô và thò tay tìm chốt sàn.',
          'Mến khoác áo vá buồm lên vai ngươi rồi mượn ánh đèn tìm chốt dưới mép ván.',
          'Chân người đã thưa trên cầu kho, Mến cúi tìm chốt sàn ngay chỗ tiếng chuông còn ngân.',
        ],
        choices: [
          ['Cấp thừng giữ cầu', 'Ngươi cấp thừng và nêm để người bến ghìm cầu, giữ cho ngách đá khỏi bị ván ép kín. Mến nhấc phao lên, để lộ dòng nước đục đang tuôn từ khe đá vào ngách.'],
          ['Ngâm mình lần phao', 'Ngươi bám cọc lặn xuống gỡ phao khỏi đám lục bình. Nước lạnh khiến ngực thắt lại, khi nổi lên ngươi phải vịn mép cầu mới thở được. Mến đón chiếc phao, nhìn dòng nước đục cuộn qua chân ngươi.'],
          ['Lấy gạo đổi dây neo', 'Ngươi nhận gạo của thuyền buôn trước khi cấp dây ghìm cầu. Họ giao bao gạo rồi rút sang ghềnh, mặc cho Mến phải tự nhấc phao. Nàng rọi đèn xuống vệt nước đục vừa hiện dưới gầm ván.'],
        ],
      },
      {
        title: 'Cửa cống dưới đê',
        body: 'Nước đục rỉ qua cửa cống bị chèn bằng đá xây đê. Bên then có hình búa và mái chèo sứt mũi. Mến lấy mảnh sắt từ mỏ ra, thấy dấu mái chèo sứt đúng chỗ ấy. “Má giấu chuông từ ngày họ lấp lối xả. Bà bảo nghe chuông thì chạy lên đê.” Nước dưới sàn đã chạm bậc trên cùng.',
        follow: [
          'Cầu đã ghìm chắc, Mến đặt phao lên ván rồi lần theo dòng nước đục về chân đê.',
          'Đợi ngươi lấy lại hơi, Mến vén đám lục bình để tìm chỗ nước đục đang trào ra.',
          'Khi những thuyền buôn đã dạt sang ghềnh, Mến rọi đèn về khe đá đang phun nước dưới chân đê.',
        ],
        choices: [
          ['Cấp gỗ mở cống', 'Ngươi đưa gỗ kê và đòn bẩy cho dân bến. Họ gỡ đá chèn, nâng then rồi đón nước vào lạch cũ, qua khỏi những mái nhà thấp. Mến buộc lại dây chuông, gọi sang xóm bên báo nước đã rút.'],
          ['Tự nâng cửa cống', 'Ngươi ngâm mình dưới cửa, dồn sức nâng then cho nước tràn vào lạch cũ. Đầu gối va bậc đá, lúc đứng lên phải bám vào cọc. Mến vòng dây quanh lưng ngươi rồi kéo lên sàn.'],
          ['Thu gỗ giữ cống', 'Ngươi nhận gỗ thuyền buôn về kho để đổi quyền qua bến, rồi đặt người tông môn giữ then. Họ mở cống, nước xuống khỏi mái nhà. Mến vớt phao lên giữa tiếng dân cãi nhau ngoài trạm gác.'],
        ],
      },
    ],
    endings: [
      'Bến Vân Giang mở lại. Thợ mỏ báo trước mỗi đợt xả, người Dược Cốc gửi dầu đèn, dân bến giữ lạch thông qua mùa mưa. Mến mắc chuông lên ngang mái, nối dây phao dài để ai cũng nghe. Buổi nước lên, xóm cuối bãi đem ghế ra đê ngồi đợi người trực thay ca.',
      'Bến Vân Giang mở lại. Ngươi nhận trấn cửa cống, theo tiếng chuông mà trở dậy ngay cả khi mưa xóa hết dấu nước trên cọc. Mến vá thêm lớp vải ở đầu gối quần lội của ngươi. Chuyến quặng xuống, chuyến thuốc lên đều ghé sàn gác, hỏi nước rồi mới tháo dây neo.',
      'Bến Vân Giang mở lại. Tông môn giữ then cống và thu hàng qua trạm, nhờ vậy kho có gỗ vá cầu sau mùa lũ. Dân cuối bãi dắt nhau đi vòng sang ghềnh khi cần qua sông. Mến vẫn nghe chuông mỗi đêm và gõ cửa trạm cho đến khi người giữ then dậy.',
    ],
  },
];

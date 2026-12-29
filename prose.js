'use strict';
// Read-only narrative expansion. Original text, including all numeric reports, stays intact.
const LongTale = (() => {
  const retreat = [
    'Ngồi chưa ấm chiếu, ngươi đã thuộc tiếng guốc của từng người ngoài ngõ. Đến lượt bà bán đậu đi qua lần thứ hai, ngươi mới nhớ mình vào đây để đếm hơi thở. Lần này ngươi bắt đầu từ một.',
    'Sợ quên khẩu quyết, ngươi chép kín cả hai tay. Lúc vận khí, mồ hôi hoà mực đen sì. May sao câu khó nhất lại là câu tự bật ra khi ngươi nhắm mắt.',
    'Một con dế gáy dưới chân giường. Ngươi mất nửa đêm tìm nó, nửa đêm còn lại thử điều tức theo tiếng nó. Gần sáng dế ngừng, hơi thở ngươi vẫn đều.',
    'Chiếu lõm vừa hai đầu gối. Đổi đầu chiếu, ngươi mới biết bấy lâu vai mình lệch hẳn sang bên. Luồng khí theo cái nghiêng rất khẽ ấy mà đi vòng suốt mấy năm.',
    'Giở sổ cũ, ngươi bật cười vì thuở trước cứ qua một vòng khí lại vạch một que. Tối nay ngươi thử đếm lại. Than vẽ còn nguyên, trời đã sáng từ lúc nào.',
    'Người ngoài ngõ thay phiên nhau bán đủ một mùa quả. Qua khe cửa, mùi hồng chín lẫn vào hương trầm. Ngươi thu công, thấy vị ngọt còn đọng dưới lưỡi.',
    'Hồi trẻ, ngươi sợ nhất đang nhập định lại ngủ quên. Nay xương gối trở trời đánh thức ngươi trước cả tiếng gà. Ngươi kê thêm áo, thong thả dẫn khí qua chỗ đau.',
    'Ngón tay cứng đến nỗi buộc rèm cũng khó. Ngươi ngồi xoa từng đốt, để hơi ấm lan dần lên cánh tay. Khi rèm buộc xong, một vòng công phu cũng vừa trọn.',
    'Dưới đáy rương còn chiếc áo rộng từng mặc ngày mới tu. Ngươi gấp làm đệm. Mùi long não gợi lại câu nhập môn, lần này đọc chậm mới nghe ra chỗ cần ngắt.',
    'Hơi thở vừa chìm xuống đan điền, bụi trên xà đã kết thành vòng. Ngươi hé cửa một tấc. Bụi theo gió ra ngoài, vòng khí trong người vẫn nguyên.',
    'Ngươi lần lượt bỏ đi những ấn quyết đã quen tay. Đến khi hai bàn tay nằm ngửa trên gối, dòng linh khí mới tự tìm được lối qua cửa ải cuối.',
    'Giữa lúc thần thức trải xa đến tận bến sông, có tiếng mọt nghiến trong chân ghế. Ngươi thu cả bến sông về một điểm nhỏ bằng đầu kim, ngồi nghe cho tới sáng.',
  ];
  const studies = [
    'Tờ giấy trúc mỏng đến nỗi hai mặt chữ chồng lên nhau. Ngươi vô tình soi qua đèn, thấy đường vận khí ở trang sau nối vừa khít với nét bỏ lửng trang trước.',
    'Một chữ “dẫn” bị tay áo mài mất nửa. Ngươi thử cả đẩy lẫn kéo, càng gắng càng tắc. Sau cùng chỉ khẽ mở đường, khí đã theo về.',
    'Ở lề sách có ai vẽ một người ngồi lệch vai. Ngươi cười nét vẽ vụng, rồi nhìn bóng mình trên vách. Phải sửa tư thế đến lần thứ ba cái bóng mới khác hình kia.',
    'Buổi sáng đọc đến đâu ngươi cũng thấy dễ. Chiều gấp sách làm thử, mới qua hai câu đã phải mở ra. Lần này ngươi lấy chính chỗ vấp làm đầu bài.',
    'Thức khó nhất được ngươi tách ra tập bên ấm nước. Nước chưa kịp reo đã sai ba lượt. Đến khi rót trà, cổ tay lại vô tình xoay đúng thế vừa tìm.',
    'Hai bản chép cãi nhau ở một chữ. Ngươi chia đôi buổi tập, thử theo từng bản. Tối đến bèn ghi thêm vào lề một dòng cho người sau biết bản nào hợp lúc khí suy.',
  ];
  const work = [
    'Đầu đoàn có bác đánh xe hay hát sai lời. Ngươi nhận ca sớm, đi cạnh bác suốt mấy dặm mới biết cứ đến ổ gà là bác đổi giọng báo người phía sau.',
    'Sắp lên đường, ngươi kéo thử từng mối buộc. Một nút trông đẹp nhất lại tuột ngay. Bác đánh xe cười, chìa bàn tay thiếu ngón út ra dạy ngươi thắt bằng bốn ngón.',
    'Người mới cứ ngoái lại đếm hàng. Ngươi nhường cho cậu đi giữa, nhận lấy đoạn đường bụi nhất cuối đoàn. Đến trưa cậu lùi lại, đưa ngươi nửa khăn che mặt.',
    'Xong việc, cả bọn ngồi vá quai sọt quanh bếp. Bác đánh xe kể đến đoạn gay cấn thì ngủ gật. Ngươi đành vừa đan nốt vừa tự nghĩ đoạn kết.',
  ];
  const harvest = [
    'Cứ qua ngã rẽ ngươi lại thắt một nút cỏ. Đến bìa rừng chợt thấy nút của người đi trước đã trổ bông. Lối cũ hẳn bỏ lâu rồi, ngươi lấy gậy dò từng bước.',
    'Mưa xoá dấu mòn, để lộ dưới đất một vệt quặng mảnh. Lần theo vệt ấy, ngươi tìm lại được cả gốc cây từng hong giỏ lẫn mạch đá ăn sâu dưới rễ.',
    'Hai chiếc sọt treo hai đầu đòn, một đựng đá, một đựng lá. Qua nửa sườn đồi vai đã lệch, ngươi ngồi bên khe chia lại từng nắm cho cân.',
    'Ở mép suối, ngươi gặp vạt cây vừa lên lứa non. Ngươi vòng lên cao hái phần đã già. Lúc xuống, dưới tán lá chừa lại có con chim đang tha rơm về tổ.',
  ];
  const ships = [
    'Boong chòng chành, bác thuỷ thủ già vẫn rót trúng cái chén bé bằng hạt mít. Ngươi nhìn mãi mới thấy đầu gối bác nhún theo sóng. Đến lượt mình, ngươi chỉ làm đổ nửa chén.',
    'Vải dầu vừa phủ kín hàng thì mưa quất ngang. Ngươi cùng bạn thuyền ghì bốn góc đến tê tay. Tạnh mưa, mở ra thấy con mèo tàu ngủ khô ráo trên cùng.',
    'Thuyền đứng gió. Bác lái lấy cọng rơm thả xuống, bảo ngươi cứ nhìn. Mặt biển tưởng im mà rơm đã trôi về phía luồng sâu. Cả tàu trở mái chèo.',
  ];
  const healing = [
    'Ngươi quen cắn răng chịu đau, đến uống cháo cũng nghiến cả thìa. Người thay băng đưa cho chiếc thìa gỗ. Ba ngày sau, đầu thìa mới thôi in thêm dấu răng.',
    'Thuốc đắng, dưới khay lại có viên kẹo nhỏ gói trong lá. Ngươi để dành đến lúc thay băng. Khi sực nhớ ra, cơn đau đã qua từ lâu.',
    'Đi được tới cửa, ngươi vịn khung gỗ nghỉ một lát rồi quay vào. Chiều thử lại, bóng ngươi đã chạm bậc thềm bên dưới. Ngày mai có lẽ xuống được sân.',
  ];
  const training = {
    'Nhục thân': 'Đòn gánh cứ nảy lên đập vai. Ngươi tập chùng gối theo nhịp nước dồn trong thùng. Hôm gánh về đầy đến miệng, vạt áo sau lưng ướt đẫm mà giày vẫn khô.',
    'Thân pháp': 'Ngươi rải sỏi quanh sân, bước lướt qua từng kẽ. Sau mưa, một vệt bùn mảnh tố gót chân quét đất lúc xoay. Ngươi tập riêng bước ấy đến khi sân khô.',
    'Căn cơ': 'Dưới chân cột có mảnh gỗ chêm. Ngươi chợt nghĩ tới cái gót vẫn nhấc lên mỗi khi đề khí. Đặt cả bàn chân xuống, ngươi tập lại từ thế đứng đầu tiên.',
    'Ngộ tính': 'Ngươi dạy đứa trẻ đang dẫn nước vào ruộng cách dẫn khí. Nó lấy chân gạt bờ bùn, hỏi sao khí phải vòng xa thế. Ngươi ngồi xuống cùng nó vạch lại đường đi.',
    'Khí vận': 'Bà bán trầu cứ ngẩng nhìn đầu núi dù cân vẫn đang treo. Ngươi theo mắt bà, thấy chim rừng bay thấp, bèn nán dưới mái quán. Mưa trút xuống vừa lúc trà lên.',
    'Thần thức': 'Nhắm mắt lại, ngươi lần theo tiếng gió qua đồ vật trong phòng. Có một khoảng im rất lạ bên nghiên. Mở mắt ra, con mèo đã cuộn tròn đúng chỗ ấy.',
  };
  const social = [
    'Đang kể đến nửa chừng, người ấy chợt im. Ngươi rót thêm trà, đẩy đĩa hạt dưa sang. Đến khi vỏ vun thành đống, câu chuyện mới chạm vào điều khó nói nhất.',
    'Hai người cùng đứng dậy từ lúc bóng nắng còn trên vách. Ra đến cửa lại nhớ thêm một chuyện. Khi thật sự chia tay, phải giơ cao đèn mới thấy đường về.',
  ];
  const repairs = [
    'Bác thợ cả gõ hai tiếng ngắn một tiếng dài. Ngươi cùng mọi người dồn vai đúng tiếng cuối, khúc gỗ nặng nhích dần vào chỗ. Có đứa nhỏ đứng ngoài cũng gồng theo.',
    'Mối ghép vừa xong đã rịn nước. Ngươi tháo ra làm lại, lần này nhờ cậu bé tay nhỏ luồn dây qua kẽ hẹp. Cậu nhất định đòi tự thắt nút cuối.',
  ];
  const contracts = [
    'Dưới ánh đèn, ngươi đọc lại những điều hai bên đã hẹn. Chủ hàng ngại ngùng xin ghi thêm một dòng ở cuối, dặn lúc dỡ hàng nhớ để mặt có vẽ con chim hướng lên trên.',
    'Người nhận kiểm tra dấu niêm phong rồi mới gọi cả nhà ra phụ. Thấy vệt dây hằn trên vai ngươi, bà kéo ghế, bảo cứ ngồi nghỉ cho đến khi trà nguội bớt.',
  ];
  return (title, body) => {
    if (typeof title !== 'string' || typeof body !== 'string' || !body || body.includes('\n\n')) return body;
    const state = typeof s !== 'undefined' && s ? s : {};
    const age = Number.isFinite(state.age) ? state.age : 16;
    const realm = Number.isFinite(state.level) ? state.level : 0;
    const pick = list => list[Math.abs(age + realm * 3 + (state.campaign || 0)) % list.length];
    let extra = '';
    if (title === 'Bế quan') {
      const stage = realm >= 4 ? 3 : age >= 60 ? 2 : age >= 30 ? 1 : 0;
      extra = retreat[stage * 3 + Math.abs(age + realm) % 3];
    } else if (title.startsWith('Chuyên tu · ') && !/^Chuyên tu · \d+ năm$/.test(title)) extra = pick(studies);
    else if (title === 'Làm việc' || title === 'Hộ tống') extra = pick(work);
    else if (title === 'Thu hái' || title === 'Thu hái và khai khoáng' || title.startsWith('Thu hái ở ')) extra = pick(harvest);
    else if (/^Chuyến tàu thứ \d+$/.test(title)) extra = pick(ships);
    else if (title === 'Dưỡng thương') extra = pick(healing);
    else if (title.startsWith('Rèn ')) extra = training[title.slice(4)] || '';
    else if (title.startsWith('Đồng hành cùng ') || title.startsWith('Thăm ')) extra = pick(social);
    else if (['Tu sửa bến cảng', 'Tu bổ đê điều', 'Dựng trạm cứu tế'].includes(title)) extra = pick(repairs);
    else if (title.startsWith('Nhận đơn tới ')) extra = contracts[0];
    else if (title.startsWith('Giao hàng tại ')) extra = contracts[1];
    else if (title === 'Luận đạo cùng môn sinh') extra = 'Ngươi đem lần luyện hỏng nhất ra giảng. Một môn sinh ngồi cuối đứng dậy hỏi đúng câu năm xưa ngươi từng ngại hỏi thầy. Ngươi đặt phấn vào tay trò, xắn tay áo bước xuống sân. “Nào, con đọc từng câu, ta làm. Sai đâu thì bảo ta dừng.”';
    return extra ? body + '\n\n' + extra : body;
  };
})();

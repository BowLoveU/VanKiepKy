'use strict';
// Only reveal a witness once their scene has identified them.
  const SectWitnesses = {
    289: {
      so_creditor: {
        isRevealed: (s) => Boolean(s.inspectedSo || s.stage === 'three_years_later' || s.won),
        name: 'Chủ nợ Khâu Tam (chưởng quỹ Hắc Thị)',
        lastSeen: 'Đêm trước tại cổng Ngoại Sơn khi đưa giấy nợ cho Sở Hành'
      }
    },
    293: {
      fugitive: {
        isRevealed: (s) => Boolean(s.revealedIdentity),
        name: 'Kỷ Vô Trần (cựu đệ tử Thanh Liên Đường)',
        lastSeen: 'Đêm mưa lớn ở Trấn Biên Quan năm ngoái'
      }
    },
    294: {
      companion: {
        isRevealed: (s) => Boolean(s.revealedHobby || s.stage === 'reunion' || s.won),
        name: 'Diệp Tịch (đạo lữ cũ)',
        lastSeen: s=>s.hobby === 'pottery_tea'
          ? 'Bên lò gốm thô & ấm trà bếp củi'
          : 'Dưới dãy đèn lồng phố chợ đêm năm xưa'
      }
    },
    295: {
      rival: {
        isRevealed: (s) => Boolean(s.inspectedOath || s.stage === 'wait_years' || s.stage === 'repay_years_later' || s.won),
        name: 'Mặc Thương (đối thủ bại trận tại Đài Luận Kiếm)',
        lastSeen: 'Trận tỷ thí ba thu trước dưới chân đài đá'
      },
      friend: {
        isRevealed: (s) => Boolean(s.revealedFriend || s.stage === 'repay_years_later' || s.won),
        name: 'Cố Thanh (bằng hữu đồng môn)',
        lastSeen: s=>s.friendLost
          ? 'Tin báo tử truyền về từ hẻm Phong Khẩu'
          : 'Lần trao phù hộ mệnh tại dịch trạm Đông Lĩnh'
      }
    },
    297: {
      envoy: {
        isRevealed: (s) => Boolean(s.revealedAlly || s.won),
        name: 'Tạ Minh (sứ giả giữ ấn trung lập)',
        lastSeen: 'Trạm dịch Hắc Thạch trước lúc phong ấn lời nguyền'
      }
    }
  };


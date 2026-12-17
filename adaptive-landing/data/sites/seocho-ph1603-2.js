// 서초 PH1603-2 (서초ph1603-2.addupapt.kr) — 서초 PH1603(seocho-ph1603) 복제 추가 링크(2026-12-11).
// 화면·문구·이미지는 원본 그대로, 다른 점:
//   - 단지 대표번호(화면에 보이는 번호·전화 연결) 1555-1257(2026-12-17 변경, 2026-12-11엔 1577-1257, 처음엔 010-4369-2474),
//     DB 번호(상담 접수 알림 수신) 010-4369-2474 — 2026-12-11 사용자 전달값.
//   - 진입 팝업(이미지 팝업 2장 + 이어 뜨는 방문예약 폼 팝업) 모두 없음 — 2026-12-11 요청 '팝업창 다 지워줘'.
//   - 위치안내 아래 '주변 개발이슈' 섹션(devIssues, 브리핑북 캡처 7장) 없음 — 2026-12-11 요청 '개발이슈도 다 지워줘'.
// 푸터 '광고 운영·관리 대행사 전화번호 1666-1755'는 대행사(더블루파트너스) 번호라 원본과 같게 둠.
import original from './seocho-ph1603'

// 단지 대표번호 — 화면 표기·전화 연결(DB 알림 번호는 아래 adminPhones)
const TEL = '1555-1257'
// popup·devIssues를 빼고 나머지 signature만 사용(둘 다 없으면 해당 팝업·섹션이 렌더링되지 않음)
const { popup: _noPopup, devIssues: _noDevIssues, ...sig } = original.signature

const config = {
  ...original,
  slug: 'seocho-ph1603-2',
  // 서초ph1603-2.addupapt.kr → /apt/seocho-ph1603-2 (middleware.js)
  subdomain: '서초ph1603-2',
  telNumber: TEL,
  // 상담신청 알림(DB) 수신번호
  adminPhones: ['01043692474'],
  sheetTab: '서초PH1603-2',

  signature: {
    ...sig,
    header: {
      ...sig.header,
      phone: TEL,
      mobileQuick: { ...sig.header.mobileQuick, phoneDisplay: '1555.1257' },
    },
    quickMenu: { ...sig.quickMenu, phone: TEL },
    footer: { ...sig.footer, csPhone: TEL },
  },
}

export default config

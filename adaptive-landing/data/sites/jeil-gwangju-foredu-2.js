// 제일풍경채 광주 포에듀(2차 분양팀용) — jeil-gwangju-foredu.js를 그대로 가져와 번호·도메인만 바꾼 사이트.
// 콘텐츠·이미지(public/apt/jeil-gwangju-foredu/)는 원본과 동일하게 공유 — 원본 상단 주석 참고.
//
// 이 사이트만의 차이점(2026-12-07 사용자 요청):
//   - subdomain: 제일풍경채포에듀.addupapt.kr (원본 제일풍경채광주포에듀와 별도 도메인)
//   - telNumber: 1844-1608 (헤더·하단 고정바 등 전화 버튼 전체)
//   - projectName: 내부 구분용 "...2"(SMS/알림톡·시트 탭), 고객에게 보이는 제목(metaTitle)은 원본과 동일
//   - adminPhones: 상담 접수 알림 수신번호 010-7688-9610(2026-12-08 변경, 이전 010-8552-3715, 카카오 알림톡·실패 시 SMS — 원본과 동일 방식)
import original, { withInterestFree, withDecEventPopup } from './jeil-gwangju-foredu'

// 2026-12-08: 중도금 이자 후불제 → 중도금 무이자(분양조건 카드·팝업 이미지 2장) — 원본 하단 withInterestFree 참고
// 2026-12-08: 팝업 1번 → 12월 연말 감사 대축제 전단, 4번 청약 체크리스트 제외 — 원본 하단 withDecEventPopup 참고
const withPopups = withDecEventPopup(withInterestFree(original))

// 2026-12-09: 히어로 우측 '11.13 GRAND OPEN' 원형 제거(2차 요청) — open이 없으면 SignatureJeilOfficial이 원을 렌더하지 않음
const { open: _grandOpen, ...heroWithoutOpen } = withPopups.signature.jeil.hero
// 2026-12-16: 인트로(bandIntro) 제거 + 진입 팝업 순서 '방문예약상담 폼 → 기존 이미지 팝업 3종'(popup.formFirst)
const { bandIntro: _bandIntro, ...signatureWithoutIntro } = withPopups.signature
const base = {
  ...withPopups,
  signature: {
    ...signatureWithoutIntro,
    jeil: {
      ...withPopups.signature.jeil,
      hero: heroWithoutOpen,
      popup: { ...withPopups.signature.jeil.popup, formFirst: true },
    },
  },
}

const config = {
  ...base,
  slug: 'jeil-gwangju-foredu-2',
  // 제일풍경채포에듀.addupapt.kr → /apt/jeil-gwangju-foredu-2 (middleware.js)
  subdomain: '제일풍경채포에듀',
  projectName: '제일풍경채 광주 포에듀2',
  metaTitle: '제일풍경채 광주 포에듀',
  telNumber: '1844-1608',
  // 상담신청 알림 수신번호(2차 분양팀 전용)
  adminPhones: ['01076889610'],
  sheetTab: '제일풍경채광주포에듀2',
}

export default config

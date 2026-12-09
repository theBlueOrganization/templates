// 제일풍경채 광주 포에듀(3차 분양팀용) — jeil-gwangju-foredu.js를 그대로 가져와 번호·도메인만 바꾼 사이트.
// 콘텐츠·이미지(public/apt/jeil-gwangju-foredu/)는 원본과 동일하게 공유 — 원본 상단 주석 참고.
//
// 이 사이트만의 차이점(2026-12-07 사용자 요청):
//   - subdomain: 제일풍경채광주포에듀v.addupapt.kr (원본·2차와 별도 도메인)
//   - telNumber: 1555-1623 (헤더·하단 고정바 등 전화 버튼 전체)
//   - adminPhones: 상담 접수 알림 수신번호 010-3786-9308(카카오 알림톡·실패 시 SMS — 원본과 동일 방식)
//   - projectName: 내부 구분용 "...3"(SMS/알림톡·시트 탭), 고객에게 보이는 제목(metaTitle)은 원본과 동일
import original, { withInterestFree, withDecEventPopup } from './jeil-gwangju-foredu'

// 2026-12-08: 중도금 이자 후불제 → 중도금 무이자(분양조건 카드·팝업 이미지 2장) — 원본 하단 withInterestFree 참고
// 2026-12-08: 팝업 1번 → 12월 연말 감사 대축제 전단, 4번 청약 체크리스트 제외 — 원본 하단 withDecEventPopup 참고
const withPopups = withDecEventPopup(withInterestFree(original))

// 2026-12-09: 히어로 우측 GRAND OPEN 원형 날짜 11.13 → 12.11(3차 요청)
const base = {
  ...withPopups,
  signature: {
    ...withPopups.signature,
    jeil: {
      ...withPopups.signature.jeil,
      hero: {
        ...withPopups.signature.jeil.hero,
        open: { ...withPopups.signature.jeil.hero.open, date: '12.11' },
      },
    },
  },
}

const config = {
  ...base,
  slug: 'jeil-gwangju-foredu-3',
  // 제일풍경채광주포에듀v.addupapt.kr → /apt/jeil-gwangju-foredu-3 (middleware.js)
  subdomain: '제일풍경채광주포에듀v',
  projectName: '제일풍경채 광주 포에듀3',
  metaTitle: '제일풍경채 광주 포에듀',
  telNumber: '1555-1623',
  // 상담신청 알림 수신번호(3차 분양팀 전용)
  adminPhones: ['01037869308'],
  sheetTab: '제일풍경채광주포에듀3',
}

export default config

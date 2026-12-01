/**
 * 광고비 신청 페이지 현장 등록부 — /adfund/[slug]
 * 분양 랜딩(siteRegistry.js)과는 별개. 새 현장 추가: CLAUDE.md "광고비 신청 페이지" 참고.
 *
 * 현장 파일 필드 (data/adfund/[slug].js)
 *  slug         URL 경로 (/adfund/[slug])
 *  projectName  화면에 표시되는 현장명
 *  driveFolder  드라이브 "광고비 신청" 아래 현장 폴더 이름 — 철자까지 같아야 함(폴더가 먼저 있어야 접수됨)
 *  rate         지원 비율 (0.5 = 신청 금액의 50%)
 *  vatIncluded  신청 금액 기준 — false면 "VAT 별도"(견적서 공급가액으로 자동 입력)
 *  org          { 본부: [팀, ...] } — 신청자 조직 선택지
 *  media        매체 선택 칩 목록 (패키지 칩은 자동으로 붙음)
 *  autoFill     서류 자동 입력 엔진 — "google"(기본, 무료) | "claude"(유료) | false(끔)
 *  contactTel   (선택) 완료 화면에 보여줄 문의처 전화번호(전화 문의만 안내). 없으면 접수번호를 표시
 *  gasUrl       (선택) 이 현장만 다른 Apps Script 웹앱을 쓸 때. 없으면 ADFUND_GAS_URL
 */
import hyangnamGroveSwitzen from "./hyangnam-grove-switzen";

// 광고비 신청 접수 웹앱(mobile-scroll/gas/adfund-apply.gs) — 모든 현장 공용, 배포 URL(…/exec)
export const ADFUND_GAS_URL =
  "https://script.google.com/macros/s/AKfycbyUX1fEuTnXPwxgw8bH1C4uMUhvraLh3e3L64bhfcvj0ak4tZwI8qeo3zXkHk39BD2U/exec";

const adfundSites = [hyangnamGroveSwitzen];

export const getAdfundSite = (slug) => {
  const site = adfundSites.find((s) => s.slug === slug);
  return site ? { ...site, gasUrl: site.gasUrl || ADFUND_GAS_URL } : null;
};

export const getAdfundSlugs = () => adfundSites.map((s) => s.slug);

export default adfundSites;

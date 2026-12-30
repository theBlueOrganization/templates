/**
 * 현장 레지스트리
 * ─────────────────────────────────────────────────────────
 * 새 현장을 추가할 때:
 *   1. data/sites/[slug].js 파일 생성
 *   2. 아래 import + sites 배열에 추가
 *   3. public/apt/[slug]/ 폴더에 이미지 추가
 *   4. git push → 배포 완료
 * ─────────────────────────────────────────────────────────
 *
 * @typedef {Object} SiteConfig
 * @property {string}   slug
 * @property {string}   [subdomain] - addupapt.kr 한글 서브도메인 노출용 (선택, 없으면 기존 /apt/[slug] 경로로만 접근)
 * @property {"mobile-scroll"|"adaptive-landing"} [template] - 이 현장을 렌더링할 템플릿 프로젝트 (선택, 미지정 시 기존과 동일하게 "mobile-scroll"로 처리).
 *   "adaptive-landing"이면 middleware.js가 이 앱이 아니라 adaptive-landing 프로젝트로 요청을 프록시함 (Multi-Zone 구조, 자세한 설명은 middleware.js 참고)
 * @property {string}   projectName
 * @property {string}   shortName
 * @property {string}   telNumber
 * @property {string}   ogImage
 * @property {string}   [favicon] - 브라우저 탭 파비콘 경로 (선택, 없으면 기본 파비콘 없음)
 * @property {{ name: string, bizNumber: string, email: string }} company
 * @property {string[]} visitTimeOptions
 * @property {{ label: string, target: string }[]} navItems
 * @property {{ hero: Object, overview: Object, floorplan: Object }} sections
 * @property {string}   privacyText
 */

import doosanCheonan   from "./sites/sujainroicent-inha.js";
import hanlaJakjeon    from "./sites/hanla-jakjeon.js";
import sujainPungmu2   from "./sites/gimpo-pungmu-sujain2.js";
import sujainPungmu2b  from "./sites/gimpo-pungmu-sujain2-2.js";
import suguiRaonSkyve from "./sites/sungui-raon-private-skyve.js";
import suguiRaonPrivate2 from "./sites/sungui-raon-private-2.js";
import gyeongsanHobanSummit1  from "./sites/gyeongsan-hobansummit-1.js";
import cheonwangMoaelgaTreview  from "./sites/cheonwang-moaelga-treview.js";
import hillstateSiheungTheclass  from "./sites/hillstate-siheung-theclass.js";
import forenaTheshopIncheonCityhall  from "./sites/forena-theshop-incheon-cityhall.js";
import osanHeritageXi  from "./sites/osan-heritage-xi.js";
import osanHeritageXi2  from "./sites/osan-heritage-xi-2.js";
import osanHeritageXi3  from "./sites/osan-heritage-xi-3.js";
import harringtonPlaceNowonCentral  from "./sites/harrington-place-nowon-central.js";
import dongtanHeriumCentral  from "./sites/dongtan-herium-central.js";
import centrevilleGeoje  from "./sites/centreville-geoje.js";
import jeonjuArtiemLaterrace  from "./sites/jeonju-artiem-laterrace.js";
import cityOciel9M  from "./sites/city-ociel-9-m.js";
import sangokXiHillstateHanulche  from "./sites/sangok-xi-hillstate-hanulche.js";
import eumseongPrugioCenterpeak  from "./sites/eumseong-prugio-centerpeak.js";
import acmerDongtan  from "./sites/acmer-dongtan.js";
import cheongnaArkonePrugioM  from "./sites/cheongna-arkone-prugio-m.js";


/** @type {SiteConfig[]} */
const sites = [
  doosanCheonan,
  hanlaJakjeon,
  sujainPungmu2,
  sujainPungmu2b,
  suguiRaonSkyve,
  suguiRaonPrivate2,
  gyeongsanHobanSummit1,
  cheonwangMoaelgaTreview,
  hillstateSiheungTheclass,
  forenaTheshopIncheonCityhall,
  osanHeritageXi,
  osanHeritageXi2,
  osanHeritageXi3,
  harringtonPlaceNowonCentral,
  dongtanHeriumCentral,
  centrevilleGeoje,
  jeonjuArtiemLaterrace,
  cityOciel9M,
  sangokXiHillstateHanulche,
  eumseongPrugioCenterpeak,
  acmerDongtan,
  // 청라 아크원 푸르지오 mobile-scroll 버전(2026-12-28) — 한글도메인 m청라아크원푸르지오.addupapt.kr
  cheongnaArkonePrugioM,
];

// adaptive-landing 프로젝트가 실제로 렌더링하는 현장의 "포인터" 항목 — 이 앱은 이 현장들을
// 직접 렌더링하지 않고 middleware.js가 subdomain으로 인식해서 adaptive-landing으로 프록시하는
// 용도로만 사용함. 그래서 slug/subdomain/template 외의 필드(hero, sections, company 등)는
// 없어도 되고, getAllSlugs()(정적 경로 생성용)에서는 반드시 제외해야 함 — 안 그러면 이 앱이
// 빌드 시 이 슬러그들도 자기 것인 줄 알고 /apt/[slug]를 만들려다 필드 누락으로 빌드가 깨짐.
// 실제 현장 데이터는 adaptive-landing/data/sites/[slug].js에 있음
const adaptiveLandingPointers = [
  { slug: "eupseong-prugio", subdomain: "업성푸르지오레이크시티", template: "adaptive-landing" },
  { slug: "wonjongyeok-world-meridian-fore", subdomain: "원종역월드메르디앙포레", template: "adaptive-landing" },
  { slug: "the-sharp-songdo-grand-terre", subdomain: "더샵송도그란테르", template: "adaptive-landing" },
  { slug: "the-sharp-geomdan-lakepark", subdomain: "더샵검단레이크파크", template: "adaptive-landing" },
  { slug: "the-sharp-geomdan-lakepark-2", subdomain: "더샵검단레이크파크T", template: "adaptive-landing" },
  { slug: "the-sharp-geomdan-lakepark-3", subdomain: "더샵검단레이크파크p", template: "adaptive-landing" },
  { slug: "the-sharp-geomdan-lakepark-4", subdomain: "더샵검단레이크파크q", template: "adaptive-landing" },
  { slug: "dalseo-xi-genic", subdomain: "달서자이제니크", template: "adaptive-landing" },
  { slug: "dalseo-xi-genic-2", subdomain: "달서xi제니크", template: "adaptive-landing" },
  { slug: "deokso-doubleview-hangang", subdomain: "덕소역더블뷰한강", template: "adaptive-landing" },
  { slug: "hanyang-iclass-yangju", subdomain: "한양아이클래스양주", template: "adaptive-landing" },
  { slug: "hanyang-iclass-yangju-2", subdomain: "H한양아이클래스양주", template: "adaptive-landing" },
  { slug: "doosan-wevethezenith-bucheon", subdomain: "두산위브더제니스부천", template: "adaptive-landing" },
  // 기존 mobile-scroll의 osan-heritage-xi(/-2/-3)와 slug·서브도메인 충돌을 피하기 위해 'x' 접미사
  // 사용(2026-09-14 사용자 확인) — adaptive-landing 쪽 metaTitle은 접미사 없이 '오산헤리티지자이'
  { slug: "osan-heritage-xi-x", subdomain: "오산헤리티지자이x", template: "adaptive-landing" },
  { slug: "osan-heritage-xi-xi", subdomain: "오산헤리티지자이xi", template: "adaptive-landing" },
  { slug: "osan-heritage-xi-xi-2", subdomain: "오산헤리티지자이-xi-2", template: "adaptive-landing" },
  { slug: "osan-heritage-xi-xi-3", subdomain: "오산헤리티지자이-xi-3", template: "adaptive-landing" },
  { slug: "osan-heritage-xi-xi-3-s", subdomain: "오산헤리티지자이3-s", template: "adaptive-landing" },
  { slug: "osan-heritage-xi-xi-4", subdomain: "오산헤리티지자이-xi-4", template: "adaptive-landing" },
  { slug: "osan-heritage-xi-xi-5", subdomain: "오산헤리티지자이-xi-5", template: "adaptive-landing" },
  { slug: "osan-heritage-xi-xi1", subdomain: "오산헤리티지자이xi1", template: "adaptive-landing" },
  { slug: "cheongna-arkone-prugio", subdomain: "청라아크원푸르지오", template: "adaptive-landing" },
  { slug: "cheongna-arkone-prugio-2", subdomain: "청라아크원푸르지오2", template: "adaptive-landing" },
  { slug: "cheongna-arkone-prugio-3", subdomain: "청라아크원푸르지오c", template: "adaptive-landing" },
  // 청라 아크원 푸르지오c2(2026-11-24) — 청라아크원푸르지오c 복제 추가 링크, 한글도메인 청라아크원푸르지오c2.addupapt.kr
  { slug: "cheongna-arkone-prugio-3-2", subdomain: "청라아크원푸르지오c2", template: "adaptive-landing" },
  // 청라 아크원 푸르지오4(2026-11-22) — 한글도메인 청라아크원푸르지오d.addupapt.kr
  { slug: "cheongna-arkone-prugio-4", subdomain: "청라아크원푸르지오d", template: "adaptive-landing" },
  // 청라 아크원 푸르지오d2(2026-12-03) — 청라아크원푸르지오d 복제 추가 링크, 한글도메인 청라아크원푸르지오d2.addupapt.kr
  { slug: "cheongna-arkone-prugio-4-2", subdomain: "청라아크원푸르지오d2", template: "adaptive-landing" },
  // 청라 아크원 푸르지오5(2026-12-08) — 한글도메인 청라아크원푸르지오e.addupapt.kr
  { slug: "cheongna-arkone-prugio-5", subdomain: "청라아크원푸르지오e", template: "adaptive-landing" },
  { slug: "forena-incheon-hagik", subdomain: "포레나인천학익", template: "adaptive-landing" },
  { slug: "city-ociel-9", subdomain: "시티오씨엘9단지", template: "adaptive-landing" },
  { slug: "city-ociel-9-2", subdomain: "c시티오씨엘9단지", template: "adaptive-landing" },
  { slug: "pungmu-sujain-gracent-2", subdomain: "풍무수자인그라센트2차", template: "adaptive-landing" },
  { slug: "chumdan3-hoban-summit", subdomain: "첨단3지구호반써밋", template: "adaptive-landing" },
  // 호반써밋 첨단3지구 별도 분양팀 사이트(2026-10-02) — 한글도메인 호반써밋첨단3지구.addupapt.kr
  { slug: "chumdan3-hoban-summit-2", subdomain: "호반써밋첨단3지구", template: "adaptive-landing" },
  { slug: "buk-osan-xi-deforet", subdomain: "북오산자이드포레", template: "adaptive-landing" },
  { slug: "buk-osan-xi-deforet-2", subdomain: "북오산자이드포레-2", template: "adaptive-landing" },
  { slug: "buk-osan-xi-deforet-3", subdomain: "북오산자이드포레-3", template: "adaptive-landing" },
  { slug: "cheongna-theliv-tiamo-casa", subdomain: "청라더리브티아모까사", template: "adaptive-landing" },
  { slug: "cheongna-theliv-tiamo-casa-2", subdomain: "청라더리브티아모casa", template: "adaptive-landing" },
  // 파주 호반써밋 이스트파크(2026-10-02) — 한글도메인 호반써밋이스트파크.addupapt.kr
  { slug: "paju-hoban-summit-eastpark", subdomain: "호반써밋이스트파크", template: "adaptive-landing" },
  // 용인 고림 동문 디 이스트(2026-10-08) — 한글도메인 용인고림동문디이스트.addupapt.kr
  { slug: "yongin-gorim-dongmun-the-east", subdomain: "용인고림동문디이스트", template: "adaptive-landing" },
  // 용인 고림 동문 디 이스트2(2026-10-23, 별도 분양팀 1522-9540) — 한글도메인 용인고림동문디이스트y.addupapt.kr
  { slug: "yongin-gorim-dongmun-the-east-2", subdomain: "용인고림동문디이스트y", template: "adaptive-landing" },
  // 영종국제도시 신일 비아프 크레스트(2026-10-11) — 한글도메인 영종신일비아프크레스트.addupapt.kr
  { slug: "yeongjong-shinil-viaaf-crest", subdomain: "영종신일비아프크레스트", template: "adaptive-landing" },
  // 양산자이 파크팰리체(2026-10-13) — 한글도메인 양산자이파크팰리체.addupapt.kr
  { slug: "yangsan-xi-park-paliche", subdomain: "양산자이파크팰리체", template: "adaptive-landing" },
  { slug: "yangsan-xi-park-paliche-2", subdomain: "양산자이파크팰리체-2", template: "adaptive-landing" },
  // 엘리프 검단 포레듀(2026-11-05) — 한글도메인 엘리프검단포레듀.addupapt.kr
  { slug: "elif-geomdan-foredu", subdomain: "엘리프검단포레듀", template: "adaptive-landing" },
  // 검단 센트레빌 에듀시티(2026-11-09) — 한글도메인 검단센트레빌에듀시티.addupapt.kr
  { slug: "geomdan-centreville-educity", subdomain: "검단센트레빌에듀시티", template: "adaptive-landing" },
  // 의정부역 펠리스타워 양우내안愛(2026-11-10) — 한글도메인 양우펠리스타워.addupapt.kr
  { slug: "uijeongbu-feliztower-yangwoo", subdomain: "양우펠리스타워", template: "adaptive-landing" },
  // 남성역 헤머튼(2026-11-10, 2026-11-30 남성역 헤르니티에서 현장명·한글도메인 변경) — 한글도메인 남성역헤머튼.addupapt.kr
  { slug: "namseong-hernity", subdomain: "남성역헤머튼", template: "adaptive-landing" },
  // 남성역 헤르니티 재오픈(2026-12-18) — 헤머튼과 별도 현장, 한글도메인 남성역헤르니티.addupapt.kr
  { slug: "namseong-hernity-2", subdomain: "남성역헤르니티", template: "adaptive-landing" },
  // 여월 중앙하이츠 아르비채(2026-11-16) — 한글도메인 여월중앙하이츠아르비채.addupapt.kr
  { slug: "yeowol-jungang-heights-arbiche", subdomain: "여월중앙하이츠아르비채", template: "adaptive-landing" },
  // 서초 PH1603(2026-11-17) — 한글도메인 서초ph1603.addupapt.kr
  { slug: "seocho-ph1603", subdomain: "서초ph1603", template: "adaptive-landing" },
  // 서초 PH1603-2(2026-12-11) — 서초ph1603 복제 추가 링크(단지·DB 번호 010-4369-2474), 한글도메인 서초ph1603-2.addupapt.kr
  { slug: "seocho-ph1603-2", subdomain: "서초ph1603-2", template: "adaptive-landing" },
  // 덕은 DMC 에일린의 뜰 3차(2026-11-22) — 한글도메인 덕은dmc에일린의뜰3차.addupapt.kr
  { slug: "deokeun-dmc-eileens-garden-3", subdomain: "덕은dmc에일린의뜰3차", template: "adaptive-landing" },
  // 덕은 DMC 에일린의 뜰 한강 3차(2026-11-24) — 3차 복제 별도 분양팀, 한글도메인 덕은dmc에일린의뜰한강3차.addupapt.kr
  { slug: "deokeun-dmc-eileens-garden-3-2", subdomain: "덕은dmc에일린의뜰한강3차", template: "adaptive-landing" },
  // 제일풍경채 광주 포에듀(2026-11-24) — 한글도메인 제일풍경채광주포에듀.addupapt.kr
  { slug: "jeil-gwangju-foredu", subdomain: "제일풍경채광주포에듀", template: "adaptive-landing" },
  // 제일풍경채 광주 포에듀 2차 분양팀(2026-12-07) — 대표번호 1844-1608, 한글도메인 제일풍경채포에듀.addupapt.kr
  { slug: "jeil-gwangju-foredu-2", subdomain: "제일풍경채포에듀", template: "adaptive-landing" },
  // 제일풍경채 광주 포에듀 3차 분양팀(2026-12-07) — 대표번호 1555-1623, 한글도메인 제일풍경채광주포에듀v.addupapt.kr
  { slug: "jeil-gwangju-foredu-3", subdomain: "제일풍경채광주포에듀v", template: "adaptive-landing" },
  // 제일풍경채 광주 포에듀 4차 분양팀(2026-12-08) — 대표번호 1833-6561, 한글도메인 제일풍경채광주포에듀4.addupapt.kr
  { slug: "jeil-gwangju-foredu-4", subdomain: "제일풍경채광주포에듀4", template: "adaptive-landing" },
  // 이안 강서(2026-11-25) — 한글도메인 이안강서.addupapt.kr
  { slug: "iaan-gangseo", subdomain: "이안강서", template: "adaptive-landing" },
  // 더 클라브 60(2026-12-01) — 한글도메인 더클라브60.addupapt.kr
  { slug: "theclav60", subdomain: "더클라브60", template: "adaptive-landing" },
  // 신분평 에피트 더웨이시티(2026-12-03) — 한글도메인 신분평에피트더웨이시티.addupapt.kr
  { slug: "sinbunpyeong-efete-thewaycity", subdomain: "신분평에피트더웨이시티", template: "adaptive-landing" },
  // 아크메르 동탄 단지마커용 PC·MO 페이지(2026-12-09) — 한글도메인 아크메르동탄-2.addupapt.kr, 대표번호 1555-0913
  { slug: "acmer-dongtan-2", subdomain: "아크메르동탄-2", template: "adaptive-landing" },
  // 시화MTV 푸르지오 디오션(2026-12-14) — 한글도메인 시화mtv푸르지오.addupapt.kr
  { slug: "sihwa-mtv-prugio-the-ocean", subdomain: "시화mtv푸르지오", template: "adaptive-landing" },
  // 향남역 그로브 스위첸(2026-12-15) — 한글도메인 향남역그로브스위첸.addupapt.kr, 대표번호 1833-7608
  { slug: "hyangnam-grove-switzen", subdomain: "향남역그로브스위첸", template: "adaptive-landing" },
  // 한강 푸르지오 리버프론트(2026-12-17) — 한글도메인 한강푸르지오리버프론트.addupapt.kr, 대표번호 1668-4968
  { slug: "hangang-prugio-riverfront", subdomain: "한강푸르지오리버프론트", template: "adaptive-landing" },
  // 천왕역 모아엘가 트레뷰(2026-12-30) — 한글도메인 천왕역모아엘가트레뷰.addupapt.kr, 대표번호 1688-0814
  { slug: "cheonwang-moaelga-treview-2", subdomain: "천왕역모아엘가트레뷰", template: "adaptive-landing" },
];

const allSites = [...sites, ...adaptiveLandingPointers];

// ─── 유틸 함수 ────────────────────────────────────────────

/** slug로 단일 현장 조회 (이 앱이 직접 렌더링하는 현장만 — adaptive-landing 현장은 여기서 제외됨) */
export function getSiteBySlug(slug) {
  return sites.find((s) => s.slug === slug) ?? null;
}

/** 등록된 모든 slug 목록 (정적 경로 생성용 — 이 앱이 직접 렌더링하는 현장만) */
export function getAllSlugs() {
  return sites.map((s) => s.slug);
}

/** middleware.js 전용 — subdomain 라우팅에 필요한 모든 현장(adaptive-landing 포인터 포함) */
export function getAllSitesForRouting() {
  return allSites;
}

export default sites;
